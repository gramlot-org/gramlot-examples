"""Gallery pages use the collections supplied by their environment."""
import asyncio
from pathlib import Path

from genro_tytx import to_tytx
from gramlot import Page
from gramlot.documents import read_answer
from gramlot.server import PageNotFound
from gramlot.collection import page_collections, standard_collections
from gramlot.server import GramlotFileServer
from gramlot_examples.gallery.page import Page as GalleryPage
from gramlot_examples.gallery.collections import collections
from gramlot.collection import standard_collections


def source_wire(server, route):
    """Open the page ``route`` of ``server`` and return its main Source as .tytxl text."""
    async def main_source():
        opened = await server.open_page("/" + route)
        request = to_tytx({"id": "1", "pageId": opened.page_id, "contentType": "source", "name": "main", "params": {}})
        response, blocks = read_answer(await server.call(request))
        server.close_page(opened.page_id)
        assert "error" not in response, (route, response)
        return "".join(blocks[0].to_tytxl())
    return asyncio.run(main_source())


def page_routes(server, root, suffix):
    """The route of each Page class below ``root``: one route for each class, in the order of the files."""
    routes, seen = [], set()
    for filename in sorted(root.rglob(f'*{suffix}'), key=lambda p: p.relative_to(root).as_posix()):
        logical = filename.relative_to(root).as_posix()[:-len(suffix)]
        if logical.endswith('_aux') or any(part.startswith(('_', '.')) for part in logical.split('/')):
            continue
        try:
            cls = server.resolve_page(logical)
        except PageNotFound:
            continue
        if isinstance(cls, type) and issubclass(cls, Page) and cls is not Page and cls not in seen:
            seen.add(cls)
            routes.append(logical)
    return routes


def test_all_pages_build_with_environment_collections():
    root = Path(__file__).parents[1] / 'src/gramlot_examples/pages'
    server = GramlotFileServer(root, collections=collections())
    routes = page_routes(server, root, '.py')
    for route in routes:
        assert source_wire(server, route)
    assert len(routes) >= 118, f'Discovered {len(routes)} pages'


def test_examples_do_not_repeat_environment_collection_imports():
    root = Path(__file__).parents[1] / 'src/gramlot_examples/pages'
    server = GramlotFileServer(root, collections=collections())
    textbox = server.resolve_page('01-inputs/01-text/01-textbox')
    assert not page_collections(textbox)
    assert {c.name for c in server.page_collections(textbox)} == {c.name for c in (*standard_collections(), *collections())}
    assert {c.name for c in page_collections(GalleryPage)} == {c.name for c in collections()}
    for source in root.rglob('*.py'):
        for collection in standard_collections():
            assert f'from gramlot.collections.{collection.name} ' not in source.read_text(), source


def test_qr_uses_standard_drawing_and_only_adds_barcodes():
    root = Path(__file__).parents[1] / 'src/gramlot_examples/pages'
    server = GramlotFileServer(root, collections=collections())
    lesson = server.resolve_page('06-editors/08-qr_barcodes')
    supplied = {c.name for c in server.collections}
    assert 'drawing' in supplied and 'barcodes' not in supplied
    assert [c.name for c in page_collections(lesson)] == ['barcodes']


def test_typst_is_declared_by_its_lesson_only():
    # typst is outside the standard set (gramlot-org/gramlot#84): the page that uses it declares it.
    root = Path(__file__).parents[1] / 'src/gramlot_examples/pages'
    server = GramlotFileServer(root, collections=collections())
    assert 'typst' not in {c.name for c in server.collections}
    typst = server.resolve_page('06-editors/05-typst')
    assert [c.name for c in page_collections(typst)] == ['typst']
    assert 'typst' in {c.name for c in server.page_collections(typst)}


def test_optional_chart_and_system_examples_use_environment_collections(monkeypatch):
    package = Path(__file__).parents[1] / 'src/gramlot_examples'
    from types import SimpleNamespace
    from gramlot.page import db_capabilities as capabilities

    class Application:
        db_capabilities = capabilities(base=True, extended=True)
        invoices = SimpleNamespace(geography=SimpleNamespace(states={"type": "FeatureCollection", "features": []}))

    application = Application()
    for pages, folder in [('chart_gallery/pages', '85-chart-reports'), ('advanced_gallery/pages', '10-realtime')]:
        root = package / pages
        server = GramlotFileServer(root, collections=collections())
        server.application = application
        sources = list((root / folder).glob('*.py'))
        assert sources, folder
        for source in sources:
            cls = server.resolve_page(str(source.relative_to(root).with_suffix('')))
            assert not page_collections(cls), source
            # Host-supplied report fixture.
            monkeypatch.setattr(cls, 'geojson', {'type': 'FeatureCollection', 'features': []}, raising=False)
            assert source_wire(server, str(source.relative_to(root).with_suffix('')))


def test_standard_imports_are_only_declared_in_gallery_environment():
    import ast
    root = Path(__file__).parents[1] / 'src/gramlot_examples'
    standard = {c.name for c in standard_collections()}
    for source in root.rglob('*.py'):
        if 'dist' in source.relative_to(root).parts:
            continue  # Generated collection packages are not authored pages.
        if source.relative_to(root).as_posix() in {'gallery/collections.py', 'base/selection_trial.py'}:
            continue  # Shared environment and the isolated experimental collection.
        for node in ast.walk(ast.parse(source.read_text())):
            if isinstance(node, ast.ImportFrom) and (node.module or '').startswith('gramlot.collections.'):
                # A page declares only collections outside the standard set.
                assert node.module.split('.')[2] not in standard, source
