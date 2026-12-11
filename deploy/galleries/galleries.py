"""Catalogue staging and mount configuration for the hosted Python galleries.

Kajenn gives a request to the application whose mount is its first path segment, without
that segment, and every other request to the application at the site root.
"""
import json
import os
from importlib.resources import files
from pathlib import Path

from kajenn_db.asqueel import AsqueelDbHandler

from gramlot_examples.gallery.workspace import GALLERIES
from gramlot_py_server.gallery import stage
from gramlot_py_server.gallery.base.service import wire_selector_page
from gramlot_py_server.kajenn import Application

EXAMPLES = Path(str(files('gramlot_examples')))
# The folder with chart-data, public-module and tab_page: the gallery images set it to
# /gallery-shared, where the deployment mounts the shared-files bundle. This folder holds the sources.
SHARED = Path(os.environ.get('GRAMLOT_GALLERY_SHARED', Path(__file__).resolve().parent))
TAB_PAGE = SHARED / 'tab_page'
GALLERY = 'gallery'
TUTORIAL_GALLERY = 'tutorial_gallery'
ADVANCED_GALLERY = 'advanced_gallery'
ASQUEEL_GALLERY = 'asqueel_gallery'
CHART_GALLERY = 'chart_gallery'
DOCUMENTATION_GALLERY = 'documentation_gallery'


def site_catalogs(gallery):
    """Read the catalogue and page roots in the site's shared order."""
    pairs = json.loads((EXAMPLES / gallery / 'catalogs.json').read_text())
    return [(EXAMPLES / catalog, EXAMPLES / pages) for catalog, pages in pairs]


def chart_catalogs():
    return site_catalogs(CHART_GALLERY)


def install_gallery_workspace(folder, key):
    """Keep the public entry URL and stage its catalogue as a retained child page."""
    index = folder / 'index.py'
    catalogue = folder / 'catalogue.py'
    index.rename(catalogue)
    title = GALLERIES[key][0]
    with catalogue.open('a', encoding='utf-8') as stream:
        stream.write(f"\nPage.workspace_gallery = {key!r}\nPage.title = {title!r}\n")
    (folder / 'index_aux.js').rename(folder / 'catalogue_aux.js')
    index.write_text("from gramlot_examples.gallery.workspace import GalleryWorkspace\n\n"
                     f"class Page(GalleryWorkspace):\n    initial_gallery = {key!r}\n", encoding='utf-8')
    (folder / 'index_aux.js').write_bytes((TAB_PAGE / 'index.js').read_bytes())


def stage_advanced_gallery(folder):
    """Stage the advanced services and provide the read-only database used by the selectors."""
    catalogs = site_catalogs(ADVANCED_GALLERY)
    resources = stage_site_catalogs(folder, catalogs, '/' + ADVANCED_GALLERY, remote_edit=False)
    for lesson in ('81-asqueel/01-state_customers', '81-asqueel/02-checkbox_customers',
                   '87-db-selection/01-customer_list',
                   '88-db-record/01-customer_record', '89-invoice-relations/01-invoice_relations'):
        wire_selector_page(folder, lesson)
    with (folder / 'index.py').open('a', encoding='utf-8') as stream:
        stream.write("\nPage.title = 'Advanced gallery'\n")
    return resources


def stage_asqueel_gallery(folder):
    resources = stage_site_catalogs(folder, site_catalogs(ASQUEEL_GALLERY), '/' + ASQUEEL_GALLERY,
                                   remote_edit=False)
    for lesson in ('81-asqueel/01-state_customers', '81-asqueel/02-checkbox_customers',
                   '87-db-selection/01-customer_list', '88-db-record/01-customer_record',
                   '89-invoice-relations/01-invoice_relations'):
        wire_selector_page(folder, lesson)
    for name in ('sales', 'australian_timeline'):
        with (folder / f'pages/85-chart-reports/{name}.py').open('a') as stream:
            stream.write('\nfrom gramlot_py_server.gallery.base.sales_charts import report_provider, report_geojson\nPage.provider = report_provider\nPage.geojson = report_geojson\n')
    with (folder / 'pages/85-chart-reports/australian_geography.py').open('a') as stream:
        stream.write('\nfrom gramlot_py_server.gallery.base.sales_charts import geography_provider\nPage.provider = geography_provider\nPage.geojson = geography_provider.states\n')
    with (folder / 'pages/84-cached-selection/01-invoice_rows.py').open('a') as stream:
        stream.write('\nfrom gramlot_py_server.gallery.base.service import cached_database\nPageStore.database = cached_database\n')
        stream.write('from public_database import CACHE_THRESHOLD\nPageStore.cache_threshold = CACHE_THRESHOLD\n')

    return resources


def stage_site_catalogs(folder, catalogs, prefix, **options):
    """Show only the site's chosen catalogues in the index, retaining the adapter's routes."""
    resources = stage(folder, catalogs, prefix, **options)
    listed = [(str(catalog), str(pages)) for catalog, pages in catalogs]
    with (folder / 'index.py').open('a', encoding='utf-8') as stream:
        stream.write(f"\nPage.catalogs = {listed!r}\n")
    return resources


def stage_tutorial_gallery(folder):
    return stage_site_catalogs(folder, site_catalogs(TUTORIAL_GALLERY), '/' + TUTORIAL_GALLERY, remote_edit=False)


def stage_chart_gallery(folder):
    """Write the pages of the chart gallery into ``folder``; return the assets to serve."""
    return stage_site_catalogs(folder, chart_catalogs(), '/' + CHART_GALLERY, remote_edit=False)


def stage_documentation_gallery(folder):
    """Stage the documentation gallery under its own public mount."""
    catalogs = [(EXAMPLES / 'documentation_gallery/catalog.json', EXAMPLES / 'documentation_gallery/pages')]
    return stage_site_catalogs(folder, catalogs, '/' + DOCUMENTATION_GALLERY, remote_edit=False)


def declare_applications(cfg, *, gallery_class, tutorial_pages, tutorial_assets, gallery_pages, gallery_assets, advanced_pages, advanced_assets, chart_pages, chart_assets, asqueel_pages, asqueel_assets, asqueel_database, documentation_pages, documentation_assets, gallery_websocket=True, customer_database=None):
    """Declare the applications in the ``applications`` section of a Kajenn site recipe."""
    databases = cfg.databases(handler_class=AsqueelDbHandler)
    databases.database(code='invoices', source=asqueel_database)
    if customer_database is not None:
        databases.database(code='default', source=customer_database)
    applications = cfg.applications()
    applications.application(code=TUTORIAL_GALLERY, mount=TUTORIAL_GALLERY, app_class=Application,
                             pages=tutorial_pages, assets=tutorial_assets).request(body='raw')
    applications.application(code=GALLERY, mount=GALLERY, app_class=gallery_class, pages=gallery_pages,
                             assets=gallery_assets, websocket=gallery_websocket).request(body='raw')
    applications.application(code=ADVANCED_GALLERY, mount=ADVANCED_GALLERY, app_class=Application,
                             pages=advanced_pages, assets=advanced_assets, db_name="invoices", websocket=True).request(body='raw')
    applications.application(code=CHART_GALLERY, mount=CHART_GALLERY, app_class=Application,
                             pages=chart_pages, assets=chart_assets).request(body='raw')
    asqueel = applications.application(code=ASQUEEL_GALLERY, mount=ASQUEEL_GALLERY, app_class=Application,
                                       pages=asqueel_pages, assets=asqueel_assets, db_name="invoices", websocket=True)
    asqueel.request(body='raw')
    applications.application(code=DOCUMENTATION_GALLERY, mount=DOCUMENTATION_GALLERY, app_class=Application,
                             pages=documentation_pages, assets=documentation_assets).request(body='raw')
    applications.application(code='tab_page', mount='', app_class=Application,
                             pages=TAB_PAGE).request(body='raw')
