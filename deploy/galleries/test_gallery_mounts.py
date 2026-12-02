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
