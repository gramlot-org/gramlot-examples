"""The site of the new galleries, on each server of gramlot-py-server.

The site has one application for each gallery of ``GALLERIES`` and one for the start page. The start page is
at the site root. Each gallery has its name in the URL and serves its pages folder of the package
``gramlot_examples``. The application class of a gallery adds its
own storage mount. The mounts share the site icon settings directory outside the package.

The command ``gramlot-gallery`` of the package starts the site. The default server is Kajenn::

    gramlot-gallery --port 8790
    gramlot-gallery --server flask --port 8790

Each server needs its extra of the package: ``pip install "gramlot-examples[kajenn]"``.

With ``--remote-edit`` the Code panel of a lesson saves the Python file of the lesson in the package.
"""
import argparse
import importlib
import json
import os
from importlib.resources import files
from pathlib import Path

from gramlot_examples.mobile import mobile_application
from gramlot_examples.gallery import catalog_navigation
from gramlot_examples.gallery.gallery_application import gallery_application_class

EXAMPLES = Path(str(files("gramlot_examples")))
START = EXAMPLES / "start"
# The galleries of the site: the code of the application and its pages folder in the package.
GALLERIES = {"tutorial_gallery": "tutorial_gallery/pages", "gallery": "pages", "chart_gallery": "chart_gallery/pages",
             "asqueel_gallery": "asqueel_gallery/pages", "advanced_gallery": "advanced_gallery/pages", "examples_gallery": "examples_gallery/pages",
             "documentation_gallery": "documentation_gallery/pages"}
# The servers of gramlot-py-server that have the WebSocket channel of a PageStore. On them every
# application has the channel (owner decision, 2026-12-11): a level-0 page opens it, and its iframe
# pages use it with their own page ID.
WEBSOCKET_SERVERS = ("kajenn", "uvicorn")
# The servers of gramlot-py-server: the name of the module and the name of its adapter class.
ADAPTERS = {"kajenn": "Application", "uvicorn": "Application", "django": "Pages", "flask": "Pages",
            "fastapi": "Pages"}


def applications(server, remote_edit=False):
    """Return the applications of the site on ``server``.

    Each item has the keys of an application of a Kajenn site recipe. ``create_site`` and ``serve_site``
    of the modules ``uvicorn``, ``django``, ``flask`` and ``fastapi`` take the same list. A gallery has no
    ``mount``: its mount is its ``code``. ``remote_edit=True`` lets the index page of a gallery save the
    Python file of a lesson: use it only on a local server.

    Every application has ``websocket=True`` on a server of ``WEBSOCKET_SERVERS``. On the other servers
    the lessons with a PageStore do not work: those servers have no WebSocket channel. Flask and Django
    refuse to open a lesson whose PageStore has ``on_startup``.
    """
    adapter = getattr(importlib.import_module(f"gramlot_py_server.{server}"), ADAPTERS[server])
    gallery = gallery_application_class(adapter)
    mobile = mobile_application(server)
    navigation = {}
    invoices = server == "kajenn" and os.environ.get("PGDATABASE")

    class CatalogGallery(gallery):
        def add_storage_mount(self):
            super().add_storage_mount()
            host = self.gramlot_server
            catalog = host.pages_dir.parent / "catalog.json"
            families = json.loads(catalog.read_text())["families"]
            lessons = [f"{family['folder']}/{example['folder']}"
                       for family in families for example in family["examples"]]
            available = [path for path in lessons if host.supports_page(host.resolve_page(path))]
            self.hosted_navigation = catalog_navigation(catalog, available)
            navigation[self.code] = self.hosted_navigation

    class InvoiceGallery(CatalogGallery):
        async def on_startup(self):
            from gramlot_py_server.gallery.base.service import InvoiceServices

            shared = Path(os.environ.get("GRAMLOT_GALLERY_SHARED", "/gallery-shared"))
            self.invoices = InvoiceServices(shared / "chart-data")
            await super().on_startup()

        async def on_remove(self):
            self.invoices.close()
            await super().on_remove()

    class Start(adapter):
        gallery_navigation = navigation
        show_mobile = mobile is not None

    mounts = []
    for code, folder in GALLERIES.items():
        app = gallery
        if code in ("asqueel_gallery", "chart_gallery"):
            app = InvoiceGallery if invoices else CatalogGallery
        mounts.append(dict(code=code, pages=EXAMPLES / folder, app_class=app, remote_edit=remote_edit))
    if mobile is not None:
        mounts.append(mobile)
    mounts.append(dict(code="start", mount="", pages=START, app_class=Start))
    if server in WEBSOCKET_SERVERS:
        for mount in mounts:
            mount["websocket"] = True
    state = Path(os.environ.get("XDG_STATE_HOME", Path.home() / ".local" / "state"))
    directory = os.environ.get("GRAMLOT_SITE_ICON_DIRECTORY", str(state / "gramlot" / "newgallery" / "icons"))
    for mount in mounts:
        mount["site_icon_directory"] = directory
    return mounts


def kajenn_site(remote_edit=False):
    """Return the configuration class of the Kajenn site."""
    from kajenn.config.templates import DefaultConfiguration

    class Site(DefaultConfiguration):
        def applications_section(self, cfg):
            if os.environ.get("PGDATABASE"):
                from gramlot_py_server.gallery.base.service import invoice_model
                from kajenn_db.asqueel import AsqueelDbHandler

                cfg.databases(handler_class=AsqueelDbHandler).database(code="default", source=invoice_model())
            section = cfg.applications()
            for application in applications("kajenn", remote_edit):
                section.application(**application).request(body="raw")

    return Site


def main():
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--server", choices=list(ADAPTERS), default="kajenn")
    parser.add_argument("--host", default="127.0.0.1")
    parser.add_argument("--port", type=int, default=8790)
    parser.add_argument("--remote-edit", action="store_true", help="let the galleries save the Python file of a lesson")
    options = parser.parse_args()
    print(f"New galleries ({options.server}): http://{options.host}:{options.port}/", flush=True)
    if options.server == "kajenn":
        from kajenn import AsgiServer
        AsgiServer(config=kajenn_site(options.remote_edit)).serve(host=options.host, port=options.port)
    else:
        serve_site = importlib.import_module(f"gramlot_py_server.{options.server}").serve_site
        serve_site(applications(options.server, options.remote_edit), host=options.host, port=options.port)


if __name__ == "__main__":
    main()
