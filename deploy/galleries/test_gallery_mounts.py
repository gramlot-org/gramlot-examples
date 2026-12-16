"""Exercise the installed gallery site and the independent device application."""
import asyncio
import json
from pathlib import Path

import pytest

httpx = pytest.importorskip("httpx")
uvicorn = pytest.importorskip("gramlot_py_server.uvicorn")
from gramlot_examples.site import applications, GALLERIES

ROOT = Path(__file__).parent
MOUNT = "/mobile-application"


def test_optional_mobile(monkeypatch, tmp_path):
    monkeypatch.setenv("GRAMLOT_GALLERY_SHARED", str(tmp_path))
    monkeypatch.delenv("PGDATABASE", raising=False)
    assert {item["code"] for item in applications("uvicorn")} == {"galleries"}


def test_site(monkeypatch, tmp_path):
    monkeypatch.setenv("GRAMLOT_GALLERY_SHARED", str(ROOT))
    monkeypatch.setenv("GRAMLOT_SITE_ICON_DIRECTORY", str(tmp_path))
    monkeypatch.delenv("PGDATABASE", raising=False)
    mounts = applications("uvicorn")
    assert all(item["websocket"] for item in mounts)
    site = uvicorn.create_site(mounts)
    entries = json.loads((ROOT / "public-module/mobile_application/catalog.json").read_text())["entries"]

    async def verify():
        async with httpx.AsyncClient(transport=httpx.ASGITransport(app=site), base_url="http://test") as client:
            for path in ["", "/gallery", "/tutorial_gallery", "/advanced_gallery", MOUNT]:
                response = await client.get(path + "/")
                assert response.status_code == 200, path
                assert f'"websocketUrl":"{path if path == MOUNT else ""}/gramlot/store"' in response.text
            assert (await client.get(MOUNT + "/catalog.json")).json()["entries"] == entries
            for entry in entries:
                path = MOUNT + "/" + entry["id"]
                response = await client.get(path)
                assert response.status_code == (404 if entry["requires"] else 200), path
                if not entry["requires"]:
                    assert (await client.get(path + ".js")).status_code == 200
            for name in ("index.css", "index.js", "device-provider.js", "barcode-test.png", "barcode-test-code128.png"):
                assert (await client.get(MOUNT + "/" + name)).status_code == 200
            for gallery in ("advanced_gallery", "asqueel_gallery"):
                response = await client.get("/" + gallery + "/81-asqueel/01-state_customers")
                assert response.status_code == 404

    asyncio.run(verify())


def test_kajenn_accepts_mobile_as_a_top_level_application(monkeypatch, tmp_path):
    kajenn = pytest.importorskip("kajenn")
    from gramlot_examples.site import kajenn_site

    monkeypatch.setenv("GRAMLOT_GALLERY_SHARED", str(ROOT))
    monkeypatch.setenv("GRAMLOT_SITE_ICON_DIRECTORY", str(tmp_path))
    monkeypatch.delenv("PGDATABASE", raising=False)
    server = kajenn.AsgiServer(config=kajenn_site())
    assert server.application_at("mobile-application").code == "mobile_application"
    assert server.application_at("").code == "galleries"
    assert server.application_at("gallery") is None
