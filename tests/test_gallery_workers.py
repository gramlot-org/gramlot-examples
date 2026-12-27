"""Check the real Gallery mounts without exposing a network listener."""
import asyncio
from importlib import import_module
from contextlib import asynccontextmanager
import os
import secrets
import sys
import tempfile
from pathlib import Path

from genro_tytx import to_tytx
from gramlot.documents import read_answer
import httpx
import pytest
pytest.importorskip("gramlot_py_server.kajenn")
from kajenn import AsgiServer

from gramlot_examples.site import applications, kajenn_site
from test_new_gallery import opened, running


@pytest.mark.asyncio
@pytest.mark.parametrize("workers", [False, True])
async def test_gallery_workers(workers, monkeypatch, tmp_path):
    monkeypatch.delenv("PGDATABASE", raising=False)
    monkeypatch.setenv("GRAMLOT_SITE_ICON_DIRECTORY", str(tmp_path))
    monkeypatch.setenv("GRAMLOT_EDITORIAL_KEYS", "*")
    server = AsgiServer(config=kajenn_site(subprocess=workers))
    async with running(server), httpx.AsyncClient(
        transport=httpx.ASGITransport(app=server), base_url="http://test:8181"
    ) as client:
        _, answer, _ = await opened(client, "/", language="it")
        assert "Impostazioni" in answer
        assert "approvedOnly" in answer and "liveKeys" in answer
        for retired in ("/advanced_gallery/93-ai/02-visual_editor", "/gallery/07-tools/02-visual_source"):
            _, mount, rest = retired.split("/", 2)
            for path in (retired, f"/{mount}/pages/{rest}"):
                assert (await client.get(path)).status_code == 404, path
        await opened(client, "/gallery/07-tools/01-live_source")
        await opened(client, "/advanced_gallery/93-ai/01-chat")
        _, _, page = await opened(client, "/gallery/01-uploader/02-upload_queue")
        await verify_upload(client, page)
        if "mobile_application" in server.applications:
            server.disable_application("mobile_application")
            assert (await client.get("/mobile-application/")).status_code == 503
            await opened(client, "/gallery/")
            server.enable_application("mobile_application")
            _, _, mobile = await opened(client, "/mobile-application/")
            cookie = client.build_request("GET", "/mobile-application/").headers["cookie"]
            assert (await socket_handshake(server, page, cookie))["type"] == "websocket.close"
            assert (await socket_handshake(server, mobile, cookie))["type"] == "websocket.accept"
            assert (await client.get("/mobile-application/catalog.json")).status_code == 200
            assert (await client.get("/mobile-application/unknown")).status_code == 404
            await server.remove_live("mobile_application")
            assert "mobile_application" not in server.applications
            await opened(client, "/gallery/")
            root_cookie = client.build_request("GET", "/").headers["cookie"]
            accepted = await socket_handshake(server, page, root_cookie, prefix="")
            assert accepted["type"] == "websocket.accept"


@pytest.mark.asyncio
@pytest.mark.parametrize("workers", [False, True])
@pytest.mark.parametrize("immutable", [False, True])
async def test_mobile_only(workers, immutable, monkeypatch, tmp_path):
    monkeypatch.setenv("GRAMLOT_IMMUTABLE_CATALOG", "1" if immutable else "0")
    from gramlot_examples.mobile import mobile_root
    if mobile_root() is None:
        pytest.skip("Prepare the public mobile module for this integration test")
    monkeypatch.delenv("PGDATABASE", raising=False)
    monkeypatch.setenv("GRAMLOT_SITE_ICON_DIRECTORY", str(tmp_path))

    class MobileSite(kajenn_site(subprocess=workers)):
        def mounts(self):
            return [item for item in super().mounts() if item["code"] == "mobile_application"]

    server = AsgiServer(config=MobileSite)
    async with running(server), httpx.AsyncClient(
        transport=httpx.ASGITransport(app=server), base_url="http://test:8181"
    ) as client:
        from kajenn.kbus_service import PROTOCOL
        from kajenn.remote_application import RemoteApplication
        assert PROTOCOL == 2
        assert isinstance(server.applications["mobile_application"], RemoteApplication) == workers
        _, answer, page = await opened(client, "/mobile-application/")
        assert "Mobile application" in answer
        assert (await client.get("/mobile-application/catalog.json")).status_code == 200
        assert (await client.get("/mobile-application/unknown")).status_code == 404
        prefix = "/mobile-application/"
        data = (mobile_root() / "catalog.json").read_bytes()
        assert (await client.get(prefix + "catalog.json")).content == data
        header = await client.head(prefix + "catalog.json")
        assert header.status_code == 200 and not header.content
        assert (await client.post(prefix + "catalog.json")).status_code == 405
        if not workers:
            assert bool(server.applications["mobile_application"]._catalog) == immutable
        provider = prefix + "device-provider.js"
        head = await client.head(provider)
        assert head.status_code == 200 and not head.content
        assert int(head.headers["content-length"]) == (mobile_root() / "assets/device-provider.js").stat().st_size
        assert head.headers["cache-control"] == "no-store"
        assert head.headers["content-type"].startswith("text/javascript")
        assert (await client.post(provider)).status_code == 405
        for asset in ["device-provider.js", "barcode-test.png", "barcode-test-code128.png"]:
            assert (await client.get(prefix + asset)).content == (mobile_root() / "assets" / asset).read_bytes()
        entries = (await client.get(prefix + "catalog.json")).json()["entries"]
        assert entries
        for entry in entries:
            response = await client.get(prefix + entry["path"])
            assert response.status_code == (404 if entry["requires"] else 200), entry["id"]
        upload = await client.post(prefix + "gramlot/upload", content=b"test",
                                   headers={"content-type": "application/octet-stream"})
        assert upload.status_code == 403
        cookie = client.build_request("GET", prefix).headers["cookie"]
        async with httpx.AsyncClient(transport=httpx.ASGITransport(app=server), base_url="http://test:8181") as other:
            await opened(other, prefix)
            other_cookie = other.build_request("GET", prefix).headers["cookie"]
            assert other_cookie != cookie
            denied = await socket_handshake(server, page, other_cookie)
            assert denied["type"] == "websocket.close" and denied["code"] == 1008
        assert (await socket_handshake(server, page, cookie))["type"] == "websocket.accept"


async def socket_handshake(server, page, cookie, prefix="/mobile-application"):
    async with page_socket(server, page, cookie, prefix) as (answer, _, _):
        return answer


@asynccontextmanager
async def page_socket(server, page, cookie, prefix):
    path = prefix + "/gramlot/store"
    scope = dict(type="websocket", asgi={"version": "3.0"}, scheme="ws", http_version="1.1",
                 path=path, raw_path=path.encode(), root_path="", query_string=f"pageId={page}".encode(),
                 client=("127.0.0.1", 50000), server=("test", 8181), subprotocols=[],
                 headers=[(b"host", b"test:8181"), (b"origin", b"http://test:8181"),
                          (b"cookie", cookie.encode())])
    incoming, outgoing = asyncio.Queue(), asyncio.Queue()
    await incoming.put({"type": "websocket.connect"})
    async with asyncio.timeout(8):
        async with asyncio.TaskGroup() as group:
            group.create_task(server(scope, incoming.get, outgoing.put))
            answer = await outgoing.get()
            try:
                yield answer, incoming, outgoing
            finally:
                await incoming.put({"type": "websocket.disconnect", "code": 1000})


@pytest.mark.parametrize("invoices", [False, True])
def test_worker_recipe(invoices, monkeypatch, tmp_path):
    monkeypatch.setenv("GRAMLOT_GALLERY_SHARED", str(tmp_path))
    monkeypatch.setenv("GRAMLOT_EDITORIAL_KEYS", "*")
    if invoices:
        monkeypatch.setenv("PGDATABASE", "example")
    else:
        monkeypatch.delenv("PGDATABASE", raising=False)
    root, = applications("kajenn")
    assert root["code"] == "galleries" and root["mount"] == ""
    assert root["reload"] is False
    cls = root["app_class"]
    assert cls.__name__ == ("InvoiceGallery" if invoices else "Galleries")
    assert getattr(import_module(cls.__module__), cls.__qualname__) is cls
    with pytest.raises(ValueError):
        kajenn_site(remote_edit=True, subprocess=True)


async def verify_upload(client, page):
    data = b"\x00#198\xff"

    async def command(name, params):
        response = await client.post("/gramlot/rpc", headers={"content-type": "application/json"},
                                     content=to_tytx(dict(id=name, pageId=page, contentType="upload",
                                                          name=name, params=params)))
        assert response.status_code == 200
        result = read_answer(response.text)[0]
        assert "value" in result, result.get("error")
        return result["value"]

    params = dict(operation="inspect_file", metadata=dict(name="probe.bin", size=len(data),
                  mediaType="application/octet-stream", fields={}, context={}))
    grant = await command("prepare", params)
    headers = {"content-type": "application/octet-stream", "x-gramlot-page-id": page,
               "x-gramlot-transfer-id": grant["transferId"], "x-gramlot-upload-offset": "0",
               "x-gramlot-upload-token": grant["authorization"]}
    invalid = {**headers, "x-gramlot-upload-token": "invalid"}
    assert (await client.post("/gramlot/upload", headers=invalid, content=data)).status_code == 403
    response = await client.post("/gramlot/upload", headers=headers, content=data)
    assert response.status_code == 200
    status = await command("status", {"transferId": grant["transferId"]})
    assert status["state"] == "completed" and status["result"]["size"] == len(data)


@asynccontextmanager
async def platform_workers(folder, codes):
    """The test platform holds one disposable credential per mount."""
    processes = []
    credentials = {code: secrets.token_urlsafe(32) for code in codes}
    socket = folder / "bus.sock"

    class PreparedSite(kajenn_site(subprocess=True)):
        prepared_credentials = credentials

        def server_section(self, cfg):
            cfg.server().kbus(address=f"unix://{socket}")

    async def launch(code):
        credential = folder / code
        credential.write_text(credentials[code])
        credential.chmod(0o600)
        env = {"KAJENN_KBUS_PARENT": f"unix://{code}@{socket}",
               "KAJENN_WORKER_CREDENTIAL_FILE": str(credential),
               "GRAMLOT_GALLERY_SHARED": os.environ["GRAMLOT_GALLERY_SHARED"],
               "HOME": str(folder)}
        if code == "galleries":
            env["GRAMLOT_EDITORIAL_KEYS"] = os.environ["GRAMLOT_EDITORIAL_KEYS"]
        process = await asyncio.create_subprocess_exec(
            sys.executable, "-P", "-m", "kajenn.remote", "--wait", "--path",
            str(Path(__file__).resolve().parents[1] / "src"), env=env)
        processes.append(process)

    try:
        for code in codes:
            await launch(code)
        yield PreparedSite, processes, launch
    finally:
        for process in processes:
            if process.returncode is None:
                process.terminate()
            try:
                await asyncio.wait_for(process.wait(), 4)
            except TimeoutError:
                process.kill()
                await process.wait()


@pytest.mark.asyncio
@pytest.mark.parametrize("prepared", [False, True])
async def test_live_socket_during_mobile_removal(prepared, monkeypatch, tmp_path):
    from gramlot_examples.mobile import mobile_root
    from contextlib import AsyncExitStack
    if mobile_root() is None:
        pytest.skip("Prepare the public mobile module for this integration test")
    monkeypatch.delenv("PGDATABASE", raising=False)
    monkeypatch.setenv("GRAMLOT_SITE_ICON_DIRECTORY", str(tmp_path))
    monkeypatch.setenv("GRAMLOT_EDITORIAL_KEYS", "*")
    async with AsyncExitStack() as stack:
        recipe = kajenn_site(subprocess=True)
        if prepared:
            private = Path(stack.enter_context(tempfile.TemporaryDirectory()))
            recipe, processes, launch = await stack.enter_async_context(platform_workers(private, ["galleries", "mobile_application"]))
        server = AsgiServer(config=recipe)
        await stack.enter_async_context(running(server))
        client = await stack.enter_async_context(httpx.AsyncClient(
            transport=httpx.ASGITransport(app=server), base_url="http://test:8181"))
        await opened(client, "/mobile-application/")
        _, _, page = await opened(client, "/gallery/04-rpc/01-server_calls/01-endpoint")
        cookie = client.build_request("GET", "/").headers["cookie"]
        async with page_socket(server, page, cookie, "") as (answer, incoming, outgoing):
            assert answer["type"] == "websocket.accept"
            for step in range(6 if prepared else 4):
                if step == 1:
                    server.disable_application("mobile_application")
                    assert (await client.get("/mobile-application/")).status_code == 503
                if step == 2:
                    server.enable_application("mobile_application")
                    await opened(client, "/mobile-application/")
                if step == 3 and prepared:
                    processes[1].terminate()
                    await asyncio.wait_for(processes[1].wait(), 3)
                    while "mobile_application" in server.kbus_pids:
                        await asyncio.sleep(.02)
                    assert (await client.get("/mobile-application/")).status_code == 503
                elif step == 4 and prepared:
                    await launch("mobile_application")
                    while "mobile_application" not in server.kbus_pids:
                        await asyncio.sleep(.02)
                    await opened(client, "/mobile-application/")
                elif step >= 3:
                    await server.remove_live("mobile_application")
                    assert "mobile_application" not in server.applications
                wire = to_tytx(dict(id=str(step), pageId=page, contentType="data",
                                    name="with_vat", params=dict(price=100 + step, rate=20)))
                await incoming.put({"type": "websocket.receive", "text": wire})
                event = await outgoing.get()
                assert event["type"] == "websocket.send"
                reply = read_answer(event["text"])[0]
                assert reply["id"] == str(step) and reply["value"] == (100 + step) * 120 / 100
        await opened(client, "/", language="it")
