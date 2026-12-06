"""The first trial of the new galleries: ``GalleryPage``, the index pages and the Kajenn site of the trial."""
import asyncio
import importlib.util
import json
import re
from contextlib import asynccontextmanager
from pathlib import Path
from uuid import uuid4

import pytest
from genro_tytx import to_tytx
from gramlot import GramlotBuilder, IndexPage, MultiFramePage
from gramlot.collection import standard_collections

from gramlot_examples.gallery import GalleryPage, catalog_navigation

REPOSITORY = Path(__file__).resolve().parents[1]
EXAMPLES = REPOSITORY / "src" / "gramlot_examples"
GRAMMARS = [json.loads(item.verify()[item.grammar]) for item in standard_collections()]
RPC_HEADERS = {"content-type": "application/json"}


def module_of(path):
    """Load a Python file of the repository as a module."""
    spec = importlib.util.spec_from_file_location(f"new_gallery_{uuid4().hex}", path)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


def tags(page):
    """The tags of the first level of the Source that ``main`` writes."""
    builder = GramlotBuilder(collections=GRAMMARS)
    page.main(builder.root)
    return [node.node_tag for node in builder.source.nodes]


def test_the_lessons_of_the_trial_are_gallery_pages():
    for lesson in ("tutorial_gallery/pages/01-customer-directory/01-customer_name.py",
                   "tutorial_gallery/pages/01-customer-directory/02-addresses.py",
                   "pages/03-controllers/01-logic/03-named_logic.py", "pages/04-rpc/01-server_calls/01-endpoint.py"):
        page_class = module_of(EXAMPLES / lesson).Page
        assert issubclass(page_class, GalleryPage), lesson
        assert page_class.js_auto_requires == "{page}_aux"


def test_a_lesson_with_no_application_writes_only_its_main():
    lesson = module_of(EXAMPLES / "tutorial_gallery/pages/01-customer-directory/01-customer_name.py").Page()
    assert lesson.application is None
    assert tags(lesson) == ["formlet"]
    # The server calls ``main_wrapper``: with no application it gives the same Source.
    builder = GramlotBuilder(collections=GRAMMARS)
    lesson.main_wrapper(builder.root)
    assert [node.node_tag for node in builder.source.nodes] == ["formlet"]


def test_catalog_navigation_gives_the_families_and_the_lessons_to_show():
    lessons = ("03-controllers/01-logic/03-named_logic", "04-rpc/01-server_calls/01-endpoint")
    navigation = catalog_navigation(EXAMPLES / "catalog.json", lessons)
    assert [node.label for node in navigation.nodes] == ["controllers", "rpc"]
    lesson = navigation.get_node("controllers.c03")
    assert lesson.attr == {"title": "Organize behavior in a Logic class", "url": lessons[0]}
    assert navigation.get_node("controllers").attr["title"] == "Logic, actions and events"
    everything = catalog_navigation(EXAMPLES / "tutorial_gallery/catalog.json")
    assert len(everything.get_node("tutorial-customers").value) > 2


def test_the_index_pages_and_the_start_page():
    for folder, title in (("tutorial_gallery/pages", "Tutorial"), ("pages", "Base")):
        page_class = module_of(EXAMPLES / folder / "index.py").Page
        assert issubclass(page_class, IndexPage)
        assert page_class.title == title
    # The tutorial gallery shows the two lessons of the trial; the base gallery shows all its catalogue.
    shown = lambda folder: sum(len(node.value) for node in module_of(EXAMPLES / folder / "index.py").Page.navigation.nodes)
    assert shown("tutorial_gallery/pages") == 2
    assert shown("pages") == sum(len(family["examples"]) for family in json.loads((EXAMPLES / "catalog.json").read_text())["families"])
    start = module_of(REPOSITORY / "deploy/new_gallery/start/index.py").Page
    assert issubclass(start, MultiFramePage)
    page = start()
    builder = GramlotBuilder(collections=GRAMMARS)
    page.main(builder.root)
    assert [(frame["caption"], frame["url"]) for frame in page.frames] == [
        ("Tutorial", "/tutorial_gallery/"), ("Base", "/gallery/")]
    text = builder.to_tytx()
    assert "^_gramlot.settings.lbl_position" in text and "^_gramlot.settings.touchMode" in text


@asynccontextmanager
async def running(server):
    """Start the Kajenn site and wait for its applications."""
    incoming, outgoing = asyncio.Queue(), asyncio.Queue()
    lifespan = asyncio.create_task(server({"type": "lifespan"}, incoming.get, outgoing.put))
    try:
        await incoming.put({"type": "lifespan.startup"})
        assert (await asyncio.wait_for(outgoing.get(), 30))["type"] == "lifespan.startup.complete"
        async with asyncio.timeout(30):
            while not all(server.is_enabled(code) for code in server.applications):
                await asyncio.sleep(0.01)
        yield server
        await incoming.put({"type": "lifespan.shutdown"})
        await asyncio.wait_for(lifespan, 30)
    finally:
        if not lifespan.done():
            lifespan.cancel()
        await asyncio.gather(lifespan, return_exceptions=True)


async def opened(client, url):
    """Open the page ``url``; return its HTML, the answer to its ``main`` as text and the id of the page."""
    document = await client.get(url)
    assert document.status_code == 200, url
    page_id = re.search(r'"pageId":"([^"]+)"', document.text).group(1)
    mount = "/" + url.strip("/").split("/")[0] if url.strip("/") else ""
    response = await client.post(f"{mount}/gramlot/rpc", headers=RPC_HEADERS, content=to_tytx(
        {"id": uuid4().hex, "pageId": page_id, "contentType": "source", "name": "main", "params": {}}))
    assert response.status_code == 200 and '"error"' not in response.text, response.text
    return document.text, response.text, page_id


@pytest.mark.asyncio
async def test_the_site_of_the_trial_serves_the_start_page_the_galleries_and_the_lessons():
    httpx = pytest.importorskip("httpx")
    pytest.importorskip("kajenn")
    pytest.importorskip("gramlot_py_server")
    from kajenn import AsgiServer
    site = module_of(REPOSITORY / "deploy/new_gallery/site.py")
    server = AsgiServer(config=site.Site)
    transport = httpx.ASGITransport(app=server, raise_app_exceptions=False)
    async with running(server), httpx.AsyncClient(transport=transport, base_url="http://test") as client:
        # Each gallery adds its own storage mount; the site recipe declares no mount for them.
        assert server.storage.has_mount("tutorial_gallery") and server.storage.has_mount("gallery")
        assert not server.storage.has_mount("start")
        assert server.storage.node("gallery:03-controllers/01-logic/03-named_logic_data.tytx").exists()
        html, answer, _ = await opened(client, "/")
        assert "/gramlot/requires/gramlot.page.multi_frame_page/multi_frame_page.js" in html
        assert "/tutorial_gallery/" in answer and "/gallery/" in answer
        for gallery in ("/tutorial_gallery/", "/gallery/"):
            html, answer, _ = await opened(client, gallery)
            assert f"{gallery}index_aux.js" in html
        # A lesson with the presentation ``content``: GalleryPage gives it the container.
        html, answer, _ = await opened(client, "/tutorial_gallery/01-customer-directory/01-customer_name")
        assert "example-page stack" in answer
        assert "/tutorial_gallery/gramlot/requires/gramlot_examples.gallery.gallery_page/gallery_page.js" in html
        assert "/tutorial_gallery/gramlot/requires/gramlot_examples.gallery.gallery_page/gallery_page.css" in html
        assert "_aux.js" not in html
        # A lesson with start data and a browser file: the data comes from the storage mount of the gallery.
        html, answer, _ = await opened(client, "/gallery/03-controllers/01-logic/03-named_logic")
        assert "/gallery/03-controllers/01-logic/03-named_logic_aux.js" in html
        assert "dataSetter" in answer and "price" in answer
        browser_file = await client.get("/gallery/03-controllers/01-logic/03-named_logic_aux.js")
        assert "gramlot.addProxy('logic'" in browser_file.text
        # A lesson that calls the server.
        html, answer, page_id = await opened(client, "/gallery/04-rpc/01-server_calls/01-endpoint")
        response = await client.post("/gallery/gramlot/rpc", headers=RPC_HEADERS, content=to_tytx(
            {"id": uuid4().hex, "pageId": page_id, "contentType": "data", "name": "with_vat",
             "params": {"price": 12.5, "rate": 22}}))
        assert json.loads(response.text)["value"] == 15.25


def catalogue_lessons():
    """The path of each lesson of the base gallery, from its catalogue."""
    catalogue = json.loads((EXAMPLES / "catalog.json").read_text())
    return [f"{family['folder']}/{example['folder']}" for family in catalogue["families"] for example in family["examples"]]


def test_a_lesson_that_is_not_a_gallery_page_has_a_logic_class():
    """The lessons move to ``GalleryPage`` in two steps: a lesson with a Logic class in ``foo.js`` moves in the second."""
    moved = 0
    for lesson in catalogue_lessons():
        if issubclass(module_of(EXAMPLES / "pages" / f"{lesson}.py").Page, GalleryPage):
            moved += 1
        else:
            # ``export class Logic`` or the Logic of the core with another name: ``export {VisualEditorLogic as Logic}``.
            assert re.search(r"^export (class Logic\b|\{[^}]*\bas Logic\})", (EXAMPLES / "pages" / f"{lesson}.js").read_text(), re.M), lesson
    assert moved > 90


@pytest.mark.asyncio
async def test_the_base_gallery_opens_each_lesson_that_is_a_gallery_page():
    httpx = pytest.importorskip("httpx")
    pytest.importorskip("kajenn")
    pytest.importorskip("gramlot_py_server")
    from kajenn import AsgiServer
    site = module_of(REPOSITORY / "deploy/new_gallery/site.py")
    server = AsgiServer(config=site.Site)
    transport = httpx.ASGITransport(app=server, raise_app_exceptions=False)
    async with running(server), httpx.AsyncClient(transport=transport, base_url="http://test") as client:
        for lesson in catalogue_lessons():
            if not issubclass(module_of(EXAMPLES / "pages" / f"{lesson}.py").Page, GalleryPage):
                continue
            html, answer, _ = await opened(client, f"/gallery/{lesson}")
            assert "/gallery/gramlot/requires/gramlot_examples.gallery.gallery_page/gallery_page.js" in html, lesson
            # The start data of the lesson come from the storage mount of the gallery.
            if (EXAMPLES / "pages" / f"{lesson}_data.tytx").exists():
                assert "dataSetter" in answer, lesson
