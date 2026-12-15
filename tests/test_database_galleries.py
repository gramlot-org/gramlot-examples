"""Database lessons remain portable Source declarations with environment collections."""
import asyncio
from importlib.resources import files
from pathlib import Path

import pytest
from genro_tytx import to_tytx
from gramlot.documents import read_answer
from gramlot.collection import page_collections
from gramlot.server import GramlotFileServer
from gramlot.page import db_capabilities
from gramlot_examples import build_gallery, navigation_directory
from gramlot_examples.gallery.collections import collections
from gramlot.collection import standard_collections


def source_wire(server, route):
    """Open the page ``route`` of ``server`` and return its main Source as .tytxl text."""
    class Application:
        db_capabilities = db_capabilities(base=True, extended=True)

    application = Application()
    server.application = application

    async def main_source():
        opened = await server.open_page("/" + route)
        request = to_tytx({"id": "1", "pageId": opened.page_id, "contentType": "source", "name": "main", "params": {}})
        response, blocks = read_answer(await server.call(request))
        server.close_page(opened.page_id)
        assert "error" not in response
        return "".join(blocks[0].to_tytxl())
    return asyncio.run(main_source())


@pytest.mark.parametrize(("route", "endpoint", "field", "target"), [
    ("87-db-selection/01-customer_list", "load_customers", "selection-state", "customer-list-grid"),
    ("88-db-record/01-customer_record", "load_customer", "record-customer", "record-name"),
    ("89-invoice-relations/01-invoice_relations", "load_invoice_relations", "relations-customer", "invoice-relations-grid"),
])
def test_read_only_lessons_use_native_selection_and_clear_empty_results(route, endpoint, field, target):
    pages = Path(str(files("gramlot_examples"))) / "asqueel_gallery/pages"
    server = GramlotFileServer(pages, collections=collections())
    page = server.resolve_page(route)()
    wire = source_wire(server, route)
    for token in ("dbSelect", "dataRpc", endpoint, field, target):
        assert token in wire
    empty = getattr(page, endpoint)(None)
    if endpoint == "load_customer":
        assert len(empty) == 0
    else:
        assert empty["count"] == len(empty["rows"]) == 0


@pytest.mark.parametrize(('name', 'key'), [('base', 'base-01')])
def test_database_page_builds_with_environment_collections(name, key):
    root = Path(str(files('gramlot_examples'))) / name
    gallery = build_gallery([(root / 'catalog.json', root / 'pages')])
    route = gallery['routes'][key]
    server = GramlotFileServer(route['page'].parent, collections=collections())
    cls = server.resolve_page(route['page'].stem)
    declared = server.page_collections(cls)
    assert not page_collections(cls)
    assert {collection.name for collection in declared} == {c.name for c in (*standard_collections(), *collections())}
    wire = source_wire(server, route['page'].stem)
    assert 'dbSelect' in wire and 'dbComboBox' in wire
    assert '@state.name' in wire
    assert route['page'].is_file()
    assert all(asset['file'].is_file() for asset in gallery['assets'].values())


def test_local_candidate_excludes_application_gallery():
    root = Path(str(files('gramlot_examples')))
    assert not (root / 'application').exists()


def test_asqueel_state_customer_lesson_builds_only_with_explicit_catalog():
    root = Path(str(files('gramlot_examples'))) / 'base'
    common = [(root / 'catalog.json', root / 'pages')]
    assert 'base-asqueel-01' not in build_gallery(common)['routes']
    root = root.parent / 'asqueel_gallery'
    gallery = build_gallery([(root / 'catalog.json', root / 'pages')])
    route = gallery['routes']['base-asqueel-01']
    server = GramlotFileServer(route['page'].parent, collections=collections())
    wire = source_wire(server, route['page'].stem)
    for value in ('dbSelect', 'invc.state', 'invc.customer', '$state=:state',
                  'condition_state', '^.state', 'weakCondition', '^.weak',
                  'caption_field', '^.state_caption', 'name:Full name,code:Code'):
        assert value in wire


def test_asqueel_catalog_is_reachable_from_gallery_navigation():
    root = Path(str(files('gramlot_examples'))) / 'asqueel_gallery'
    catalogs = [(root / 'catalog.json', root / 'pages')]
    tree = navigation_directory(catalogs=catalogs)
    assert next(node for node in tree.nodes if node.attr.get('directory') == 'database-demos').attr['url'] == 'groups/database-demos'
    group = navigation_directory('database-demos', catalogs=catalogs)
    branch = next(node for node in group.nodes if node.attr.get('directory') == '81-asqueel')
    assert branch.attr['url'] == 'pages/81-asqueel/00-index'
    children = navigation_directory('81-asqueel', catalogs=catalogs)
    assert children.get_node('base-asqueel-01').attr['url'] == 'pages/81-asqueel/01-state_customers'
