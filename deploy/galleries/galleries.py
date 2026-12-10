"""Catalogue staging and the application of the hosted Python galleries.

One Kajenn application at the site root serves every gallery. Its pages folder holds the tab
page as ``index.py`` and each gallery in the folder of its name: ``/<gallery>/`` opens the
folder page ``<gallery>/<gallery>.py``. Each gallery is staged with the prefix ``/<gallery>``.
"""
from contextvars import ContextVar
import json
import os
import shutil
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


WEBSOCKET_GALLERIES = (ADVANCED_GALLERY, ASQUEEL_GALLERY)


class GalleriesServer(Application.server_class):
    """The file server of the galleries. Only the pages of ``websocket_galleries`` get the PageStore WebSocket.

    The core reads ``websocket_url`` when it opens a page. ``open_page`` keeps the page path for
    the duration of the opening: ``websocket_url`` is ``None`` for a page outside
    ``websocket_galleries``. Outside an opening, ``websocket_url`` is the URL of the channel.
    """

    def __init__(self, pages, **options):
        self._opening = ContextVar('gramlot_gallery_opening', default=None)
        self.websocket_galleries = ()
        super().__init__(pages, **options)

    @property
    def websocket_url(self):
        path = self._opening.get()
        if path is not None and path.strip('/').split('/')[0] not in self.websocket_galleries:
            return None
        return self._websocket_url

    @websocket_url.setter
    def websocket_url(self, value):
        self._websocket_url = value

    async def open_page(self, path, **options):
        token = self._opening.set(path)
        try:
            return await super().open_page(path, **options)
        finally:
            self._opening.reset(token)


class GalleriesMixin:
    """The application of all the galleries, for a ``gramlot_py_server.kajenn.Application`` class.

    ``websocket_galleries`` names the galleries whose pages get the PageStore WebSocket.
    ``/<gallery>`` answers 301 to ``/<gallery>/`` when ``<gallery>/<gallery>.py`` is a folder page:
    the pages of a gallery link each other with relative URLs.
    """

    server_class = GalleriesServer

    def __init__(self, pages, *, websocket_galleries=(), **options):
        super().__init__(pages, websocket=bool(websocket_galleries), **options)
        self.gramlot_server.websocket_galleries = tuple(websocket_galleries)

    async def handle(self, request):
        name = request.path.removeprefix('/')
        if name and '/' not in name and (self.gramlot_server.pages_dir / name / f'{name}.py').is_file():
            location = request.path + '/' + (f'?{request.query}' if request.query else '')
            return self.reply(301, headers=(('Location', location),))
        return await super().handle(request)


class GalleriesApplication(GalleriesMixin, Application):
    """The Kajenn application of the hosted Python galleries."""


def merge_galleries(root, staged):
    """Put the staged galleries in the pages folder ``root``; return the assets of the application.

    ``staged`` maps each gallery to the assets that its staging returned. The staging writes
    ``root/<gallery>`` with the prefix ``/<gallery>``. The index files of the gallery become the
    folder page ``<gallery>.py`` and its companions. The tab page is the index page of ``root``.
    """
    assets = {}
    for key, gallery_assets in staged.items():
        folder = root / key
        for suffix in ('.py', '.js', '_aux.js'):
            index = folder / f'index{suffix}'
            if index.exists():
                index.rename(folder / f'{key}{suffix}')
        assets.update({f'/{key}{url}': asset for url, asset in gallery_assets.items()})
    for name in ('index.py', 'index.js'):
        shutil.copyfile(TAB_PAGE / name, root / name)
    return assets


def wire_invoice_database(folder):
    """Give the invoices database to the relation lessons that ask for the default database.

    The application of all the galleries has no default database for these lessons.
    """
    for page in sorted((folder / 'pages/89-invoice-relations').glob('*.py')):
        with page.open('a', encoding='utf-8') as stream:
            stream.write("\n\nclass Page(Page):\n    def db(self, name=None):\n"
                         "        return super().db(name or 'invoices')\n")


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
    wire_invoice_database(folder)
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
    wire_invoice_database(folder)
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


def declare_application(cfg, *, pages, assets, invoices_database, customer_database=None,
                        app_class=GalleriesApplication, websocket_galleries=WEBSOCKET_GALLERIES, reload=False):
    """Declare the databases and the one application of the galleries in a Kajenn site recipe.

    ``pages`` and ``assets`` come from ``merge_galleries``. ``customer_database`` is the
    ``default`` database, when the site has one. ``reload=True`` imports a page again at each opening.
    """
    databases = cfg.databases(handler_class=AsqueelDbHandler)
    databases.database(code='invoices', source=invoices_database)
    if customer_database is not None:
        databases.database(code='default', source=customer_database)
    cfg.applications().application(code='galleries', mount='', app_class=app_class, pages=pages, assets=assets,
                                   websocket_galleries=websocket_galleries, reload=reload).request(body='raw')
