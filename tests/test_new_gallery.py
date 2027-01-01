"""The first trial of the new galleries: ``GalleryPage``, the index pages and the Kajenn site of the trial."""
import asyncio
import importlib.util
import json
import re
from contextlib import asynccontextmanager
from pathlib import Path
from urllib.parse import parse_qs, urlsplit
from uuid import uuid4

import pytest
from genro_bag import Bag
from genro_tytx import to_tytx
from gramlot import GramlotBuilder, IndexPage, MultiFramePage, PageStore
from gramlot.collection import grammar_document, standard_collections
from gramlot.documents import read_answer

from gramlot_examples.gallery import GalleryIndexPage, GalleryPage, catalog_navigation

REPOSITORY = Path(__file__).resolve().parents[1]
EXAMPLES = REPOSITORY / "src" / "gramlot_examples"
GRAMMARS = [grammar_document(item.verify()[item.grammar]) for item in standard_collections()]
RPC_HEADERS = {"content-type": "application/json"}
# The galleries of the site: the code of the application, its folder in the package and the title of its index page.
GALLERIES = {"tutorial_gallery": ("tutorial_gallery", "Tutorial"), "gallery": ("", "Base"),
             "chart_gallery": ("chart_gallery", "Charts"), "asqueel_gallery": ("asqueel_gallery", "Asqueel"), "advanced_gallery": ("advanced_gallery", "Advanced::[en/gallery-section]"),
             "documentation_gallery": ("documentation_gallery", "Documentation")}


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


def test_catalog_navigation_gives_the_families_the_folders_and_the_lessons_to_show():
    lessons = ("03-controllers/01-logic/01-formula", "03-controllers/01-logic/03-named_logic",
               "03-controllers/02-actions/01-button_controller", "04-rpc/01-server_calls/01-endpoint")
    navigation = catalog_navigation(EXAMPLES / "catalog.json", lessons)
    # A branch with only one item is not in the navigation: the lesson of ``04-rpc`` takes the place of its family.
    assert [node.label for node in navigation.nodes] == ["controllers", "c09"]
    assert navigation.get_node("c09").attr == {"title": "Define and call a server endpoint", "url": lessons[3] + "?wrapper=data,gallery"}
    # A family is a branch with no address; a folder of lessons is a branch in it. The first item of a branch
    # is the entry ``Overview`` with the address of the introduction.
    family = navigation.get_node("controllers")
    assert family.attr == {"title": "Logic, actions and events"}
    assert [node.label for node in family.value.nodes] == ["controllers_overview", "controllers_01_logic", "c06"]
    assert family.value.get_node("controllers_overview").attr == {"title": "Overview", "url": "00-index?wrapper=data,gallery#03-controllers/00-index"}
    folder = navigation.get_node("controllers.controllers_01_logic")
    assert folder.attr == {"title": "Formulas and page logic"}
    assert folder.value.nodes[0].attr == {"title": "Overview", "url": "03-controllers/01-logic/00-index?wrapper=data,gallery"}
    lesson = navigation.get_node("controllers.controllers_01_logic.c03")
    assert lesson.attr == {"title": "Organize behavior in a Logic class", "url": lessons[1] + "?wrapper=data,gallery"}
    # The families follow the order of their groups, then the names of their folders; the items follow the names.
    everything = catalog_navigation(EXAMPLES / "catalog.json")
    assert [node.label for node in everything.nodes][:3] == ["html_svg", "presentation", "components"]
    assert [node.label for node in everything.nodes][7:11] == ["layout", "menus", "grid", "charts"]
    assert [node.attr["url"] for node in everything.get_node("grid").value.nodes][:3] == [
        "00-index?wrapper=data,gallery#05-grid/00-index", "05-grid/01_basic?wrapper=data,gallery", "05-grid/02_attributes?wrapper=data,gallery"]
    assert [node.label for node in everything.get_node("rpc").value.nodes] == [
        "rpc_overview", "rpc_01_server_calls", "rpc_02_remote_data", "c17"]
    tutorial = catalog_navigation(EXAMPLES / "tutorial_gallery/catalog.json")
    assert len(tutorial.get_node("tutorial-customers").value) > 2


def test_the_index_pages_and_the_start_page():
    for folder, title in GALLERIES.values():
        page_class = module_of(EXAMPLES / folder / "pages/index.py").Page
        assert issubclass(page_class, GalleryIndexPage) and issubclass(page_class, IndexPage)
        assert page_class.title == title
    # Count teaching pages independently of variants. The entry ``Overview`` of a branch is not a lesson.
    lessons = lambda branch: sum(lessons(node.value) if isinstance(node.value, Bag) else node.attr["title"] != "Overview"
                                 for node in branch.nodes)
    shown = lambda folder: lessons(module_of(EXAMPLES / folder / "index.py").Page.navigation)
    assert [shown(f"{folder}/pages") for folder in ("tutorial_gallery", "chart_gallery", "advanced_gallery", "documentation_gallery")] == [4, 16, 11, 4]
    assert shown("pages") == 83
    start = module_of(REPOSITORY / "src/gramlot_examples/start/index.py").Page
    assert issubclass(start, MultiFramePage)
    assert start.show_tabs is False
    page = start()
    builder = GramlotBuilder(collections=GRAMMARS, page=page)
    page.main(builder.root)
    assert [(frame["caption"], frame["url"]) for frame in page.frames] == [
        ("Base", "/gallery/"), ("Charts", "/chart_gallery/"),
        ("Advanced::[en/gallery-section]", "/advanced_gallery/"), ("Examples", "/examples_gallery/")]
    for control in ("gallery-touch-mode", "gallery-softness", "gallery-tree-inset"):
        assert builder.source.get_node_by_attr("id", control) is None
    assert builder.source.get_node_by_attr("id", "multiframe-theme") is not None
    assert start.title == "Gallery Python"
    assert builder.source.get_node_by_attr("id", "gallery-title").value == "Gallery Python –"
    bar = builder.source.get_node_by_attr("id", "multiframe-menubar")
    assert [item.attr.get("id") or item.label.split("_")[0] for item in bar.value.nodes] == [
        "gallery-brand", "gallery-sections", "spacer", "gallery-search-group", "menuline", "multiframe-settings-button"]
    assert bar.value.nodes[-2].attr["icon"] == "globe"
    gear = bar.value.nodes[-1].attr
    assert gear["icon"] == "settings" and gear["tooltip"] == "Settings"
    assert not gear.get("caption")
    search = builder.source.get_node_by_attr("id", "gallery-search")
    assert search.label.startswith("callbackSelect") and search.attr["callback"] == "searchGalleries"
    assert "values" not in search.attr
    rows = builder.source.get_node_by_attr("destination_path", ".searchIndex").attr["value"].nodes
    keys = [row.attr["key"] for row in rows]
    assert {key.split("|")[0] for key in keys} == {frame["code"] for frame in page.frames}
    assert len(set(keys)) == len(keys)
    assert not any("02-visual_source" in key for key in keys)
    first = next(row for row in rows if row.attr.get("code") == "e01")
    assert "heading" in first.attr["tags"].split()
    assert first.value == "Hello, Gramlot!::[en]"
    assert first.attr["description"] == "A first page with text and lists::[en]"
    assert first.attr["trail"] == ["Base::[en]", "HTML and SVG::[en]"]
    for frame in page.frames:
        child = builder.source.get_node_by_attr("id", f"multiframe-{frame['code']}-iframe")
        assert child.attr["onStarted"] == f"this.SET('.ready.{frame['code']}', true)"
    density = builder.source.get_node_by_attr("id", "multiframe-density")
    if "point" in density.attr:
        assert density.attr["point"] == "^.spacing"
        for name in ("fontSize", "iconSize"):
            assert builder.source.get_node_by_attr("id", f"multiframe-{name}").attr["value"] == f"^.{name}"
    else:
        assert density.attr["value"] == "^.density" and density.attr["thin"]
    assert builder.source.get_node_by_attr("id", "multiframe-widget-position").attr["value"] == "^.lbl_position"
    assert builder.source.get_node_by_attr("id", "multiframe-widget-position").parent_node.attr["datapath"] == "_gramlot.settings"
    assert builder.source.get_node_by_attr("id", "gallery-label-position") is None
    text = builder.to_tytx()
    assert "^_gramlot.settings.touchMode" not in text


def test_the_index_page_of_a_gallery_shows_its_introduction_while_no_lesson_is_open():
    assert GalleryIndexPage.index_url == "00-index?wrapper=data,gallery"
    for folder in (EXAMPLES / folder / "pages" for folder, _ in GALLERIES.values()):
        page = module_of(folder / "index.py").Page()
        builder = GramlotBuilder(collections=GRAMMARS, page=page)
        page.main(builder.root)
        assert builder.source.get_node_by_attr("id", "index-rail") is None
        assert builder.source.get_node_by_attr("id", "index-navigation-search") is not None
        assert page.top is None
        drawer = builder.source.get_node_by_attr("nodeId", "indexNavigation")
        assert drawer.attr["drawer"] == "^.navigationDrawer" and drawer.attr["drawer_label"] == "Navigation"
        if page.navigation_selection == "overview":
            assert page.navigation.get_node("overview").attr["intro"]
            assert "gramlot.gallery_index.mountGuide" in builder.to_tytx()
            continue
        frame = builder.source.get_node_by_attr("id", "index-index")
        assert frame.node_tag == "iframe" and frame.attr["src"] == "00-index?wrapper=data,gallery"
        assert frame.attr["title"] == page.title and frame.attr["copy_paths"] == "_gramlot.settings"
        # The page of the introduction is in the pages folder of the gallery.
        assert (folder / "00-index.py").is_file()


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


async def opened(client, url, language=None):
    """Open the page ``url``; return its HTML, the answer to its ``main`` as text and the id of the page."""
    query = parse_qs(urlsplit(url).query, keep_blank_values=True)
    params = {"wrapper": query["wrapper"][0]} if "wrapper" in query else {}
    document = await client.get(url)
    assert document.status_code == 200, url
    page_id = re.search(r'"pageId":"([^"]+)"', document.text).group(1)
    config = json.loads(re.search(r"new PageBootstrap\((.+?)\)\.run\(", document.text, re.S)[1])["config"]
    response = await client.post(config["rpcUrl"], headers=RPC_HEADERS, content=to_tytx(
        {"id": uuid4().hex, "pageId": page_id, "contentType": "source", "name": "main", "params": params, **({"language": language} if language else {})}))
    # Only the envelope line reports an error: a lesson can have an attribute value "error".
    assert response.status_code == 200 and "error" not in read_answer(response.text)[0], response.text
    return document.text, response.text, page_id


@pytest.mark.asyncio
async def test_catalog_icon_selection_is_shared_across_kajenn_mounts(tmp_path, monkeypatch):
    httpx = pytest.importorskip("httpx")
    pytest.importorskip("gramlot_py_server.kajenn")
    from kajenn import AsgiServer
    from gramlot_examples import site

    monkeypatch.setenv("GRAMLOT_SITE_ICON_DIRECTORY", str(tmp_path))
    selection = {"sets": [], "names": ["bus"], "assets": {}}
    (tmp_path / "selection.json").write_text(json.dumps(selection))
    server = AsgiServer(config=site.kajenn_site())
    async with running(server), httpx.AsyncClient(transport=httpx.ASGITransport(app=server), base_url="http://test") as client:
        for path in ("/", "/gallery/06-editors/07-gramlot_catalog?wrapper=data,gallery"):
            html, _, _ = await opened(client, path)
            config = json.loads(re.search(r"new PageBootstrap\((.+?)\)\.run\(", html, re.S)[1])["config"]
            assert config["siteIcons"] == selection


@pytest.mark.asyncio
async def test_the_site_of_the_trial_serves_the_start_page_the_galleries_and_the_lessons():
    httpx = pytest.importorskip("httpx")
    pytest.importorskip("kajenn")
    pytest.importorskip("gramlot_py_server")
    from kajenn import AsgiServer
    site = module_of(REPOSITORY / "src/gramlot_examples/site.py")
    server = AsgiServer(config=site.kajenn_site())
    transport = httpx.ASGITransport(app=server, raise_app_exceptions=False)
    async with running(server), httpx.AsyncClient(transport=transport, base_url="http://test") as client:
        # Each gallery adds its own storage mount; the site recipe declares no mount for them.
        assert all(server.storage.has_mount(code) for code in GALLERIES)
        assert not server.storage.has_mount("start")
        assert server.storage.node("gallery:03-controllers/01-logic/03-named_logic_data.tytx").exists()
        html, localized, _ = await opened(client, "/", language="it")
        assert '"sourceLanguage":"en"' in html
        assert "Impostazioni" in localized and "Cerca in tutte le gallerie" in localized
        html, answer, _ = await opened(client, "/")
        assert "/gramlot/requires/gramlot.page.multi_frame_page/multi_frame_page.js" in html
        assert "/tutorial_gallery/" in answer and "/gallery/" in answer
        html, answer, _ = await opened(client, "/examples_gallery/")
        assert "/examples_gallery/index_aux.js" in html
        assert "02-visual_source" not in answer and "/tutorial_gallery/01-customer-directory/" in answer
        for gallery in (f"/{code}/" for code in GALLERIES):
            html, answer, _ = await opened(client, gallery)
            assert f"{gallery}index_aux.js" in html
            assert "/gramlot/requires/gramlot_examples.gallery.gallery_index_page/gallery_index_page.js" in html
            if gallery in ("/tutorial_gallery/", "/documentation_gallery/"):
                assert "index-index" in answer and "00-index" in answer
            else:
                assert "gramlot.gallery_index.mountGuide" in answer
            html, _, _ = await opened(client, f"{gallery}00-index?wrapper=data,gallery")
            # The introduction is a ``GalleryPage``: ``00-index.js`` is its JavaScript version, not its browser file.
            assert "/gramlot/requires/gramlot_examples.gallery.gallery_page/gallery_page.js" in html
            assert "00-index.js" not in html
        # A lesson with the presentation ``content``: GalleryPage gives it the container.
        html, answer, _ = await opened(client, "/tutorial_gallery/01-customer-directory/01-customer_name?wrapper=data,gallery")
        assert "example-page stack" in answer
        assert "/gramlot/requires/gramlot_examples.gallery.gallery_page/gallery_page.js" in html
        assert "/gramlot/requires/gramlot_examples.gallery.gallery_page/gallery_page.css" not in html
        assert "_aux.js" not in html
        # A lesson with start data and a browser file: the data comes from the storage mount of the gallery.
        html, answer, _ = await opened(client, "/gallery/03-controllers/01-logic/03-named_logic?wrapper=data,gallery")
        assert "/gallery/03-controllers/01-logic/03-named_logic_aux.js" in html
        assert "dataSetter" in answer and "price" in answer
        browser_file = await client.get("/gallery/03-controllers/01-logic/03-named_logic_aux.js")
        assert "gramlot.addProxy('logic'" in browser_file.text
        # A lesson that calls the server.
        html, answer, page_id = await opened(client, "/gallery/04-rpc/01-server_calls/01-endpoint")
        response = await client.post("/gramlot/rpc", headers=RPC_HEADERS, content=to_tytx(
            {"id": uuid4().hex, "pageId": page_id, "contentType": "data", "name": "with_vat",
             "params": {"price": 12.5, "rate": 22}}))
        assert read_answer(response.text)[0]["value"] == 15.25


def catalogue_lessons(gallery="gallery"):
    """The path of each lesson of ``gallery``, from its catalogue."""
    catalogue = json.loads((EXAMPLES / GALLERIES[gallery][0] / "catalog.json").read_text())
    return [f"{family['folder']}/{example['folder']}" for family in catalogue["families"] for example in family["examples"]]


def gallery_pages():
    """The gallery, the path and the pages folder of each lesson of the site that is a ``GalleryPage``."""
    for gallery, (folder, _) in GALLERIES.items():
        pages = EXAMPLES / folder / "pages"
        for lesson in catalogue_lessons(gallery):
            if issubclass(module_of(pages / f"{lesson}.py").Page, GalleryPage):
                yield gallery, lesson, pages


def test_the_introduction_of_each_folder_is_a_gallery_page():
    for folder, _ in GALLERIES.values():
        introductions = sorted((EXAMPLES / folder / "pages").rglob("00-index.py"))
        assert introductions, folder
        for introduction in introductions:
            assert issubclass(module_of(introduction).Page, GalleryPage), introduction


def test_all_catalogue_lessons_use_the_wrapper():
    pages = list(gallery_pages())
    for gallery in GALLERIES:
        assert [lesson for code, lesson, _ in pages if code == gallery] == catalogue_lessons(gallery)


@pytest.mark.asyncio
async def test_the_site_opens_each_lesson_that_is_a_gallery_page():
    httpx = pytest.importorskip("httpx")
    pytest.importorskip("kajenn")
    pytest.importorskip("gramlot_py_server")
    from kajenn import AsgiServer
    site = module_of(REPOSITORY / "src/gramlot_examples/site.py")
    server = AsgiServer(config=site.kajenn_site())
    transport = httpx.ASGITransport(app=server, raise_app_exceptions=False)
    async with running(server), httpx.AsyncClient(transport=transport, base_url="http://test") as client:
        for gallery, lesson, pages in gallery_pages():
            if gallery == "asqueel_gallery" or lesson in ("85-chart-reports/sales", "85-chart-reports/australian_timeline",
                                                          "85-chart-reports/australian_geography"):
                assert (await client.get(f"/{gallery}/{lesson}")).status_code == 404
                continue
            html, answer, _ = await opened(client, f"/{gallery}/{lesson}?wrapper=data,gallery")
            assert "/gramlot/requires/gramlot_examples.gallery.gallery_page/gallery_page.js" in html, lesson
            assert "_gramlot.gallery" in answer and "gramlot.dev.openInspector()" in answer, lesson
            assert "Example" in answer and "Code" in answer, lesson
            # The start data of the lesson come from the storage mount of the gallery.
            if (pages / f"{lesson}_data.tytx").exists():
                assert "dataSetter" in answer, lesson


async def lesson_source(client, gallery, path):
    """Exercise the original deep links after regrouping."""
    navigation = catalog_navigation(EXAMPLES / GALLERIES[gallery][0] / "catalog.json")
    url = navigation.get_node(path).attr["url"]
    _, answer, _ = await opened(client, f"/{gallery}/{url}")
    return answer


def pane_titles(answer):
    """The titles of the panes of the answer, in the order of the Source."""
    return re.findall(r'title\W+(Example|Description|Code|Python|JavaScript|Rust|Logic|CSS|Data)\b', answer)


def test_gallery_index_has_no_lesson_endpoint():
    assert not hasattr(GalleryIndexPage, "index_panel")
    assert not hasattr(GalleryIndexPage, "lesson_save")


@pytest.mark.asyncio
async def test_lesson_modes():
    httpx = pytest.importorskip("httpx")
    pytest.importorskip("kajenn")
    pytest.importorskip("gramlot_py_server")
    from kajenn import AsgiServer
    site = module_of(REPOSITORY / "src/gramlot_examples/site.py")
    server = AsgiServer(config=site.kajenn_site())
    transport = httpx.ASGITransport(app=server, raise_app_exceptions=False)

    async with running(server), httpx.AsyncClient(transport=transport, base_url="http://test") as client:
        for suffix, data, frame in [("", False, False), ("?wrapper=data", True, False),
                                    ("?wrapper=gallery", False, True), ("?wrapper=data,gallery", True, True)]:
            _, answer, _ = await opened(client, "/gallery/03-controllers/01-logic/03-named_logic" + suffix)
            assert "price" in answer
            assert bool(re.search(r"destination_path\W+cart\b", answer)) == data
            assert ("gramlot.dev.openInspector()" in answer) == frame
            assert ("gramlot-gallery-frame" in answer) == frame
            if frame:
                assert answer.count("box_height") == answer.count("codeMirror_") > 0


@pytest.mark.asyncio
async def test_lesson_wrapper_shows_example_explanation_and_code():
    httpx = pytest.importorskip("httpx")
    pytest.importorskip("kajenn")
    pytest.importorskip("gramlot_py_server")
    from kajenn import AsgiServer
    site = module_of(REPOSITORY / "src/gramlot_examples/site.py")
    server = AsgiServer(config=site.kajenn_site())
    transport = httpx.ASGITransport(app=server, raise_app_exceptions=False)

    async with running(server), httpx.AsyncClient(transport=transport, base_url="http://test") as client:
        _, _, page_id = await opened(client, "/gallery/")
        # A lesson with a browser file: the lesson owns the texts.
        answer = await lesson_source(client, "gallery", "controllers.controllers_01_logic.c03")
        assert "_gramlot.gallery" in answer and "index.lessons" not in answer
        assert pane_titles(answer) == ["Example", "Description", "Code", "Python", "JavaScript", "Rust", "Logic", "Data"]
        assert "cart" in answer and "iframe" not in answer
        # The tab starts with the title and the description of the card of the lesson.
        card = json.loads((EXAMPLES / "pages/03-controllers/01-logic/03-named_logic.json").read_text())
        assert card["title"] in answer and card["description"] in answer
        # The symbol beside the title opens the inspector on the same page.
        assert "gramlot.dev.openInspector()" in answer and "Inspector" in answer
        assert re.search(r'selectedPage\W+\^_gramlot\.gallery\.panel', answer)
        # The browser method of the gallery writes the explanation. A link to a lesson has the address of the lesson.
        assert "gramlot.gallery.showExplanation" in answer and "Organize behavior in a Logic class" in answer
        assert "[c01 · Formula](03-controllers/01-logic/01-formula?wrapper=data,gallery " in answer and "01-formula.md" not in answer
        assert answer.count("gramlot-code-mirror") == 5 and "gramlot-py" in answer and "gramlot-rs" in answer
        assert "class Page(GalleryPage)" in answer and "gramlot.addProxy(" in answer
        # The application knows the lessons: it gives the address of a lesson to each link to the text of a lesson.
        links = server.applications["galleries"].sections["gallery"].lesson_links
        lesson = "03-controllers/01-logic/03-named_logic"
        assert links(lesson, "[a](01-formula.md) [b](02-controller.md#part)") == (
            "[a](03-controllers/01-logic/01-formula?wrapper=data,gallery \"gallery\") [b](03-controllers/01-logic/02-controller?wrapper=data,gallery \"gallery\")")
        assert links(lesson, "[a](../../00-html_svg/01-html_basics/01-hello_world.md)") == "[a](00-html_svg/01-html_basics/01-hello_world?wrapper=data,gallery \"gallery\")"
        assert links(lesson, "[a](README.md)") == "[a](03-controllers/01-logic/00-index?wrapper=data,gallery \"gallery\")"
        # The introduction of a folder with no page is its Markdown file ``00-index.md``.
        assert links(lesson, "[a](../00-index.md) [b](../README.md)") == "[a](00-index?wrapper=data,gallery#03-controllers/00-index \"gallery\") [b](00-index?wrapper=data,gallery#03-controllers/00-index \"gallery\")"
        # A link to another file, a link out of the pages folder and a link to a site do not change.
        for text in ("[a](no_lesson.md)", "[a](../../../catalog.md)", "[a](https://example.org/page.md)", "[a](/page.md)"):
            assert links(lesson, text) == text
        # The entry ``Overview`` of a branch opens the introduction of its folder. The page ``00-index.py`` is in a frame.
        answer = await lesson_source(client, "gallery", "controllers.controllers_01_logic.controllers_01_logic_overview")
        assert pane_titles(answer) == [] and "Start with derived values" in answer and "iframe" not in answer
        # A folder with no ``00-index.py`` shows the text of ``00-index.md``, with the address of each lesson.
        answer = await lesson_source(client, "gallery", "controllers.controllers_overview")
        assert pane_titles(answer) == [] and "iframe" not in answer and "_gramlot.gallery.overviews" in answer
        assert "gramlot.gallery.showExplanation" in answer and "Logic, actions and events" in answer
        # A lesson with a style sheet has the CSS file too.
        answer = await lesson_source(client, "gallery", "components.w26")
        assert pane_titles(answer) == ["Example", "Description", "Code", "Python", "JavaScript", "Rust", "Logic", "CSS", "Data"]
        # A lesson with no browser file and no style sheet, in the other gallery.
        _, _, page_id = await opened(client, "/tutorial_gallery/")
        answer = await lesson_source(client, "tutorial_gallery", "tutorial-customers.tutorial-01")
        assert pane_titles(answer) == ["Example", "Description", "Code", "Python", "JavaScript", "Rust"]
        assert "_gramlot.gallery" in answer


INDEX_OF_ONE_LESSON = '''from genro_bag import Bag
from gramlot_examples.gallery import GalleryIndexPage

lessons = Bag()
lessons.set_item("hello", None, title="Hello", url="hello")
catalogue = Bag()
catalogue.set_item("family", lessons, title="Family")


class Page(GalleryIndexPage):
    navigation = catalogue
'''
LESSON = '''from gramlot_examples.gallery import GalleryPage as BasePage


class Page(BasePage):
    def main(self, root):
        root.div("{text}")
'''


def one_lesson_gallery(tmp_path):
    """Write a gallery of one lesson in ``tmp_path``; return its pages folder."""
    pages = tmp_path / "pages"
    pages.mkdir()
    (pages / "index.py").write_text(INDEX_OF_ONE_LESSON)
    (pages / "hello.py").write_text(LESSON.format(text="first text"))
    (pages / "hello.json").write_text(json.dumps({"title": "Hello", "description": "One text."}))
    return pages


async def check_remote_edit(client, pages, remote_edit):
    """Check the save of the Python file of the lesson of ``one_lesson_gallery``, served at ``/gallery/``."""
    from hashlib import sha256
    first, second = LESSON.format(text="first text"), LESSON.format(text="second text")
    revision = lambda text: sha256(text.encode()).hexdigest()
    _, panel, page_id = await opened(client, "/gallery/hello?wrapper=data,gallery")

    async def call(content_type, name, **params):
        response = await client.post("/gallery/gramlot/rpc", headers=RPC_HEADERS, content=to_tytx(
            {"id": uuid4().hex, "pageId": page_id, "contentType": content_type, "name": name, "params": params}))
        return response.text

    async def save(content, read_revision):
        return await call("data", "lesson_save", lesson="hello", content=content, revision=read_revision)

    assert '"error"' not in panel and "first text" in panel
    if not remote_edit:
        # The Python file is read-only and the server refuses a save.
        assert "lesson_save" not in panel and "frame_url" not in panel
        assert "Remote editing is disabled" in await save(second, revision(first))
        assert (pages / "hello.py").read_text() == first
        return
    # The Python tab has Save and Revert; a successful save reloads the lesson.
    assert "lesson_save" in panel and "Revert" in panel and "window.location.reload()" in panel and revision(first) in panel
    assert "only save its own file" in await call("data", "lesson_save", lesson="other", content=second,
                                                  revision=revision(first))
    assert read_answer(await save(second, revision(first)))[0]["value"] == revision(second)
    assert (pages / "hello.py").read_text() == second
    # The server imports the page again: the lesson gives the saved text.
    _, answer, _ = await opened(client, "/gallery/hello?wrapper=data,gallery")
    assert "second text" in answer
    # A save with the revision of an older read, and a text with a syntax error, change nothing.
    assert "File changed on disk" in await save(first, revision(first))
    assert "Python syntax error" in await save("class Page(:", revision(second))
    assert (pages / "hello.py").read_text() == second


@pytest.mark.asyncio
@pytest.mark.parametrize("remote_edit", [False, True])
async def test_remote_edit_saves_the_python_file_of_a_lesson(tmp_path, remote_edit):
    httpx = pytest.importorskip("httpx")
    pytest.importorskip("kajenn")
    pytest.importorskip("gramlot_py_server")
    from kajenn import AsgiServer
    from kajenn.config.templates import DefaultConfiguration
    from gramlot_examples.gallery.gallery_application import gallery_application_class
    from gramlot_py_server.kajenn import Application
    GalleryApplication = gallery_application_class(Application)
    pages = one_lesson_gallery(tmp_path)

    class Site(DefaultConfiguration):
        def applications_section(self, cfg):
            cfg.applications().application(code="gallery", mount="gallery", app_class=GalleryApplication, pages=pages,
                                           remote_edit=remote_edit).request(body="raw")

    server = AsgiServer(config=Site)
    transport = httpx.ASGITransport(app=server, raise_app_exceptions=False)
    async with running(server), httpx.AsyncClient(transport=transport, base_url="http://test") as client:
        await check_remote_edit(client, pages, remote_edit)


# The servers of gramlot-py-server with no Kajenn: ``create_site`` of the module of each serves the site.
SERVERS = ("uvicorn", "django", "flask", "fastapi")


class ThreadClient:
    """A synchronous HTTP client with ``get`` and ``post`` to await: each request runs in a worker thread."""

    def __init__(self, client):
        self.client = client

    async def get(self, url):
        return await asyncio.to_thread(self.client.get, url)

    async def post(self, url, **options):
        return await asyncio.to_thread(self.client.post, url, **options)


@asynccontextmanager
async def site_on(server, applications):
    """Serve the site of ``applications`` with ``server``; give an HTTP client and the applications by code."""
    httpx = pytest.importorskip("httpx")
    site = pytest.importorskip(f"gramlot_py_server.{server}").create_site(applications)
    if server in ("uvicorn", "fastapi"):
        built = site.applications if server == "uvicorn" else site.state.gramlot_pages.values()
        async with httpx.AsyncClient(transport=httpx.ASGITransport(app=site), base_url="http://test") as client:
            # ASGITransport does not run lifespan. Release the pages before the test loop ends.
            mounted = {application.code: application for application in built}
            try:
                yield client, mounted
            finally:
                for application in mounted.values():
                    application.shutdown()
    elif server == "flask":
        with httpx.Client(transport=httpx.WSGITransport(app=site), base_url="http://test") as client:
            yield ThreadClient(client), {application.code: application
                                         for application in site.extensions["gramlot_pages"].values()}
    else:
        import django
        from django.conf import settings
        from django.core.handlers.wsgi import WSGIHandler
        from django.test import override_settings
        if not settings.configured:
            settings.configure(SECRET_KEY="test-only", ALLOWED_HOSTS=["test"],
                               MIDDLEWARE=["django.middleware.csrf.CsrfViewMiddleware"])
            django.setup()
        with override_settings(ROOT_URLCONF=site), \
                httpx.Client(transport=httpx.WSGITransport(app=WSGIHandler()), base_url="http://test") as client:
            yield ThreadClient(client), {application.code: application for application in site.applications}


def test_every_application_has_the_websocket_channel_on_the_servers_that_have_it():
    pytest.importorskip("gramlot_py_server")
    site = module_of(REPOSITORY / "src/gramlot_examples/site.py")
    for server in site.ADAPTERS:
        applications = site.applications(server)
        with_channel = [application["code"] for application in applications if application.get("websocket")]
        # Owner decision, 2026-12-11: no rule for each gallery. Only Kajenn and uvicorn have the channel.
        expected = [application["code"] for application in applications] if server in ("kajenn", "uvicorn") else []
        assert with_channel == expected, server
        assert server not in ("kajenn", "uvicorn") or "galleries" in with_channel


@pytest.mark.asyncio
@pytest.mark.parametrize("server", SERVERS)
async def test_the_site_of_the_trial_works_on_each_server_with_no_kajenn(server):
    pytest.importorskip("gramlot_py_server")
    site = module_of(REPOSITORY / "src/gramlot_examples/site.py")
    async with site_on(server, site.applications(server)) as (client, applications):
        # Each gallery has its own storage mount; the start page has none.
        assert list(applications) == ["galleries"]
        app = applications["galleries"]
        assert app.mount_path == "" and not app.storage.has_mount("start")
        for code in GALLERIES:
            assert app.storage.has_mount(code)
        html, answer, _ = await opened(client, "/")
        assert "/gramlot/requires/gramlot.page.multi_frame_page/multi_frame_page.js" in html
        assert "/tutorial_gallery/" in answer and "/gallery/" in answer
        # A lesson with the presentation ``content``: GalleryPage gives it the container.
        _, answer, _ = await opened(client, "/tutorial_gallery/01-customer-directory/01-customer_name?wrapper=data,gallery")
        assert "example-page stack" in answer
        # A lesson with start data and a browser file: the data comes from the storage mount of the gallery.
        html, answer, _ = await opened(client, "/gallery/03-controllers/01-logic/03-named_logic?wrapper=data,gallery")
        assert "/gallery/03-controllers/01-logic/03-named_logic_aux.js" in html
        assert "dataSetter" in answer and "price" in answer
        # A lesson that calls the server.
        _, _, page_id = await opened(client, "/gallery/04-rpc/01-server_calls/01-endpoint")
        response = await client.post("/gramlot/rpc", headers=RPC_HEADERS, content=to_tytx(
            {"id": uuid4().hex, "pageId": page_id, "contentType": "data", "name": "with_vat",
             "params": {"price": 12.5, "rate": 22}}))
        assert read_answer(response.text)[0]["value"] == 15.25
        # The index page of a gallery: the lesson, its explanation with the address of each lesson, its code.
        html, answer, page_id = await opened(client, "/gallery/")
        assert "/gramlot/requires/gramlot_examples.gallery.gallery_index_page/gallery_index_page.js" in html
        assert "gramlot.gallery_index.mountGuide" in answer and "overview" in answer
        await opened(client, "/gallery/00-index?wrapper=data,gallery")
        answer = await lesson_source(client, "gallery", "controllers.controllers_01_logic.c03")
        assert pane_titles(answer) == ["Example", "Description", "Code", "Python", "JavaScript", "Rust", "Logic", "Data"]
        assert "Organize behavior in a Logic class" in answer and "class Page(GalleryPage)" in answer
        assert "[c01 · Formula](03-controllers/01-logic/01-formula?wrapper=data,gallery " in answer and "01-formula.md" not in answer
        # The introduction of a folder: the page ``00-index.py`` in a frame, or the text of ``00-index.md``.
        answer = await lesson_source(client, "gallery", "controllers.controllers_01_logic.controllers_01_logic_overview")
        assert pane_titles(answer) == [] and "Start with derived values" in answer and "iframe" not in answer
        answer = await lesson_source(client, "gallery", "controllers.controllers_overview")
        assert pane_titles(answer) == [] and "iframe" not in answer and "Logic, actions and events" in answer
        # The other gallery of the site.
        _, _, page_id = await opened(client, "/tutorial_gallery/")
        answer = await lesson_source(client, "tutorial_gallery", "tutorial-customers.tutorial-01")
        assert pane_titles(answer) == ["Example", "Description", "Code", "Python", "JavaScript", "Rust"]


@pytest.mark.asyncio
@pytest.mark.parametrize("server", SERVERS)
async def test_the_site_opens_each_gallery_page_on_each_server_with_no_kajenn(server, caplog):
    pytest.importorskip("gramlot_py_server")
    site = module_of(REPOSITORY / "src/gramlot_examples/site.py")
    async with site_on(server, site.applications(server)) as (client, _):
        refused = []
        for gallery, lesson, pages in gallery_pages():
            if gallery == "asqueel_gallery" or lesson in ("85-chart-reports/sales", "85-chart-reports/australian_timeline",
                                                          "85-chart-reports/australian_geography"):
                assert (await client.get(f"/{gallery}/{lesson}")).status_code == 404
                continue
            store = getattr(module_of(pages / f"{lesson}.py"), "PageStore", PageStore)
            if server in ("django", "flask") and store.on_startup is not PageStore.on_startup:
                # Flask and Django end the event loop with the request: they refuse a PageStore with ``on_startup``.
                caplog.clear()
                assert (await client.get(f"/{gallery}/{lesson}")).status_code == 500, lesson
                assert f"Uvicorn or Kajenn, not {server.capitalize()}" in caplog.text, lesson
                refused.append(lesson)
                continue
            if gallery == "asqueel_gallery" or lesson in ("85-chart-reports/sales", "85-chart-reports/australian_timeline",
                                                          "85-chart-reports/australian_geography"):
                assert (await client.get(f"/{gallery}/{lesson}")).status_code == 404
                continue
            html, answer, _ = await opened(client, f"/{gallery}/{lesson}?wrapper=data,gallery")
            assert "/gramlot/requires/gramlot_examples.gallery.gallery_page/gallery_page.js" in html, lesson
            assert "_gramlot.gallery" in answer and "gramlot.dev.openInspector()" in answer, lesson
            assert "Example" in answer and "Code" in answer, lesson
            # The start data of the lesson come from the storage mount of the gallery.
            if (pages / f"{lesson}_data.tytx").exists():
                assert "dataSetter" in answer, lesson
        assert refused == (["10-realtime/system_analysis"] if server in ("django", "flask") else [])


@pytest.mark.asyncio
@pytest.mark.parametrize("remote_edit", [False, True])
@pytest.mark.parametrize("server", SERVERS)
async def test_remote_edit_saves_the_python_file_of_a_lesson_on_each_server_with_no_kajenn(tmp_path, server, remote_edit):
    from gramlot_examples.gallery.gallery_application import gallery_application_class
    module = pytest.importorskip(f"gramlot_py_server.{server}")
    adapter = module.Application if server == "uvicorn" else module.Pages
    pages = one_lesson_gallery(tmp_path)
    declarations = [{"code": "gallery", "pages": pages, "app_class": gallery_application_class(adapter),
                     "remote_edit": remote_edit}]
    async with site_on(server, declarations) as (client, _):
        await check_remote_edit(client, pages, remote_edit)


def test_the_command_of_the_package_starts_the_site():
    import tomllib

    from gramlot_examples import site
    project = tomllib.loads((REPOSITORY / "pyproject.toml").read_text())["project"]
    assert project["scripts"] == {"gramlot-gallery": "gramlot_examples.site:main"}
    assert callable(site.main)
    # The start page is in the package: the site of an installed package has it.
    assert (site.START / "index.py").is_file()
    assert site.START == site.EXAMPLES / "start"
    # Each server of the site has its extra of the package.
    assert set(site.ADAPTERS) <= set(project["optional-dependencies"])


def test_lesson_url_preserves_query_and_fragment():
    from gramlot_examples.gallery.catalog_navigation import lesson_url

    assert lesson_url("a?lang=it%20IT&wrapper=old#b") == "a?lang=it%20IT&wrapper=data,gallery#b"


@pytest.mark.asyncio
async def test_invoice_gallery_uses_page_requirements_and_shows_all_sources():
    from types import SimpleNamespace
    from gramlot.page import db_capabilities as capabilities
    from gramlot_examples.site import applications

    mounts = applications("uvicorn")
    geo = {"type": "FeatureCollection", "features": []}
    for mount in mounts:
        if mount["code"] != "galleries":
            continue

        class InvoiceApplication(mount["app_class"]):
            db_capabilities = capabilities(base=True, extended=True)
            invoices = SimpleNamespace(geography=SimpleNamespace(states=geo), report_geojson=geo)

        mount["app_class"] = InvoiceApplication
    async with site_on("uvicorn", mounts) as (client, _):
        _, start, _ = await opened(client, "/")
        assert "/asqueel_gallery/" in start
        found = []
        for gallery, lesson, pages in gallery_pages():
            if gallery != "asqueel_gallery" and not lesson.startswith("85-chart-reports/"):
                continue
            card = json.loads((pages / f"{lesson}.json").read_text())
            assert "requires" not in card
            _, answer, _ = await opened(client, f"/{gallery}/{lesson}?wrapper=data,gallery")
            for source in card.get("sourceFiles", ()):
                assert re.search(r"title\W+" + re.escape(Path(source).name), answer)
            found.append(lesson)
        assert len(found) == len(set(found)) == 15
