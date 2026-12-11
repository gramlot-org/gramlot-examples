"""Check where the hosted indexes list the Python filesystem tools."""
from runpy import run_path
from unittest.mock import Mock

import pytest

from galleries import (
    stage_advanced_gallery, stage_asqueel_gallery, stage_chart_gallery, stage_documentation_gallery,
    stage_site_catalogs, stage_tutorial_gallery,
)


@pytest.mark.parametrize(('name', 'stage_gallery'), [
    ('tutorial_gallery', stage_tutorial_gallery),
    ('gallery', lambda folder: stage_site_catalogs(folder, [], '/gallery')),
    ('chart_gallery', stage_chart_gallery),
    ('documentation_gallery', stage_documentation_gallery),
    ('advanced_gallery', stage_advanced_gallery),
    ('asqueel_gallery', stage_asqueel_gallery),
])
def test_filesystem_tools_keep_existing_links_outside_the_gallery_catalogs(tmp_path, name, stage_gallery):
    resources = stage_gallery(tmp_path)
    catalogs = run_path(str(tmp_path / 'index.py'))['Page'].catalogs
    assert all(catalog != str(tmp_path / '.gallery-tools/catalog.json') for catalog, _ in catalogs)
    for tool in ('index', '02-directory_tree'):
        for suffix in ('.py', '_aux.js'):
            path = f'pages/07-tools/{tool}{suffix}'
            assert (tmp_path / path).is_file()
            assert '/' + path in resources
    if name == 'gallery':
        assert (tmp_path / 'pages/07-tools/01-live_source.py').is_file()


def assert_selector_session(page_class, selectors, monkeypatch):
    page = page_class()
    access = Mock()
    monkeypatch.setattr(page, '_database_access', access)
    assert page.database is selectors.for_session.return_value
    access.db.assert_called_once_with('invoices')
    selectors.for_session.assert_called_with(access.db.return_value)


def test_advanced_wires_the_database_for_each_read_only_lesson(tmp_path, monkeypatch):
    from gramlot_py_server.gallery.base import service
    from gramlot_examples import navigation_directory
    from galleries import site_catalogs

    stage_advanced_gallery(tmp_path)
    configured = Mock()
    monkeypatch.setattr(service, 'database', configured, raising=False)
    for route in ('81-asqueel/01-state_customers', '81-asqueel/02-checkbox_customers',
                  '87-db-selection/01-customer_list',
                  '88-db-record/01-customer_record', '89-invoice-relations/01-invoice_relations'):
        page = run_path(str(tmp_path / 'pages' / f'{route}.py'))['Page']
        assert_selector_session(page, configured, monkeypatch)
    routes = (tmp_path / 'pages/81-asqueel').glob('*.py')
    assert sorted(page.stem for page in routes) == ['01-state_customers', '02-checkbox_customers']
    assert (tmp_path / 'pages/82-grid-database/02-invoice_rows.py').is_file()
    children = navigation_directory('81-asqueel', site_catalogs('advanced_gallery'))
    assert [node.label for node in children.nodes] == ['base-asqueel-01', 'base-asqueel-04']


def test_specialist_mount_has_its_own_welcome_and_database(tmp_path, monkeypatch):
    from gramlot_py_server.gallery.base import service
    from galleries import install_gallery_workspace

    stage_asqueel_gallery(tmp_path)
    install_gallery_workspace(tmp_path, 'asqueel_gallery')
    configured = Mock()
    monkeypatch.setattr(service, 'database', configured, raising=False)
    assert run_path(str(tmp_path / 'index.py'))['Page'].initial_gallery == 'asqueel_gallery'
    assert run_path(str(tmp_path / 'catalogue.py'))['Page'].workspace_gallery == 'asqueel_gallery'
    assert run_path(str(tmp_path / 'pages/00-index.py'))['Page'].title == 'Asqueel gallery'
    lesson = run_path(str(tmp_path / 'pages/89-invoice-relations/01-invoice_relations.py'))['Page']
    assert_selector_session(lesson, configured, monkeypatch)
    assert not (tmp_path / 'pages/87-db-selection').exists()


def test_relation_lessons_use_the_invoices_database(tmp_path, monkeypatch):
    from gramlot_py_server.gallery.base import service

    stage_advanced_gallery(tmp_path)
    monkeypatch.setattr(service, 'database', Mock(), raising=False)
    page = run_path(str(tmp_path / 'pages/89-invoice-relations/01-invoice_relations.py'))['Page']()
    page._database_access = Mock()
    page.db()
    page._database_access.db.assert_called_once_with('invoices')
    page.db('default')
    page._database_access.db.assert_called_with('default')


def test_one_pages_folder_holds_every_gallery_and_the_tab_page(tmp_path):
    from galleries import install_gallery_workspace, merge_galleries

    staged = {}
    for key, stage_gallery in (('tutorial_gallery', stage_tutorial_gallery),
                               ('documentation_gallery', stage_documentation_gallery)):
        (tmp_path / key).mkdir()
        staged[key] = stage_gallery(tmp_path / key)
    install_gallery_workspace(tmp_path / 'tutorial_gallery', 'tutorial_gallery')
    assets = merge_galleries(tmp_path, staged)
    # /<gallery>/ opens the folder page <gallery>/<gallery>.py.
    assert run_path(str(tmp_path / 'tutorial_gallery/tutorial_gallery.py'))['Page'].initial_gallery == 'tutorial_gallery'
    assert (tmp_path / 'tutorial_gallery/tutorial_gallery_aux.js').is_file()
    assert (tmp_path / 'tutorial_gallery/catalogue.py').is_file()
    assert (tmp_path / 'documentation_gallery/documentation_gallery.py').is_file()
    # The logic module of the gallery page: index.js or index_aux.js, by gramlot-py-server version.
    assert list((tmp_path / 'documentation_gallery').glob('documentation_gallery*.js'))
    assert not list(tmp_path.glob('*/index*'))
    assert (tmp_path / 'index.py').is_file() and (tmp_path / 'index.js').is_file()
    assert '/tutorial_gallery/pages/07-tools/index_aux.js' in assets
    assert '/documentation_gallery/gallery/dist/gallery.js' in assets
    assert all(url.split('/')[1] in staged for url in assets)


def write_page(folder, title):
    folder.mkdir(parents=True)
    (folder / f'{folder.name}.py').write_text(
        'from gramlot import Page as BasePage\n\n'
        f'class Page(BasePage):\n    title = {title!r}\n'
        '    def main(self, root):\n        root.div(self.title)\n', encoding='utf-8')


class DirectAccess:
    """The database access of the application, without the Kajenn operation."""

    async def _invoke_page(self, function, *args, **kwargs):
        return function(*args, **kwargs)


def test_every_page_announces_the_page_store_channel(tmp_path):
    import asyncio
    from galleries import GalleriesApplication, declare_application
    from gramlot_py_server.collection_resources import GramlotCollectionResources

    declared = {}

    class Recipe:
        def databases(self, **options):
            return Mock()

        def applications(self):
            return self

        def application(self, **options):
            declared.update(options)
            return Mock()

    declare_application(Recipe(), pages=tmp_path, assets={}, invoices_database=None)
    assert declared['websocket'] is True and declared['mount'] == ''
    for key in ('advanced_gallery', 'tutorial_gallery'):
        write_page(tmp_path / key, key)
    (tmp_path / 'index.py').write_text((tmp_path / 'tutorial_gallery/tutorial_gallery.py').read_text())
    # The server of the application as Application builds it with websocket=True.
    server = GalleriesApplication.server_class(
        tmp_path, collection_resources=GramlotCollectionResources(base_url='/gramlot/collections'),
        websocket_url='/gramlot/store')
    server._database_access = DirectAccess()
    server.initialize_collections()

    async def bootstrap(path):
        return (await server.open_page(path, owner='owner')).html

    for path in ('/', '/advanced_gallery/', '/tutorial_gallery/'):
        assert '"websocketUrl":"/gramlot/store"' in asyncio.run(bootstrap(path))


def test_a_gallery_without_its_final_slash_is_redirected(tmp_path):
    import asyncio
    from types import SimpleNamespace
    from galleries import GalleriesApplication
    from gramlot_py_server.base import Request

    write_page(tmp_path / 'advanced_gallery', 'Advanced')
    application = object.__new__(GalleriesApplication)
    application.gramlot_server = SimpleNamespace(pages_dir=tmp_path)

    async def body():
        return b''

    reply = asyncio.run(application.handle(Request(method='GET', path='/advanced_gallery', body=body, query='x=1')))
    assert reply.status == 301
    assert ('Location', '/advanced_gallery/?x=1') in reply.headers
