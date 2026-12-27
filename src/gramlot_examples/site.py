"""One hosted gallery application. The start page and every gallery share the root protocol routes.

The command ``gramlot-gallery`` of the package starts the site. The default server is Kajenn::

    gramlot-gallery --port 8790
    gramlot-gallery --server flask --port 8790

Each server needs its extra of the package: ``pip install "gramlot-examples[kajenn]"``.

With ``--remote-edit`` the Code panel of a lesson saves the Python file of the lesson in the package.
"""
import argparse
import importlib
import json
from dataclasses import replace
import os
import re
from importlib.resources import files
from pathlib import Path

from gramlot.server import GramlotFileServer
from gramlot_examples.mobile import mobile_application
from gramlot_examples.gallery.guide import GUIDE, navigation as guide_navigation
from gramlot_examples.gallery.gallery_application import LessonFolder, gallery_application_class

EXAMPLES = Path(str(files("gramlot_examples")))
ALIAS_DEFAULTS = (EXAMPLES / "gallery" / "alias-defaults.js").read_text(encoding="utf-8")
LESSON_ALIASES = json.loads((EXAMPLES / "lesson-aliases.json").read_text(encoding="utf-8"))
START = EXAMPLES / "start"
# The galleries of the site: the public folder name and its pages folder in the package.
GALLERIES = {"database_gallery": "database_gallery/pages", "tutorial_gallery": "tutorial_gallery/pages", "gallery": "pages", "chart_gallery": "chart_gallery/pages",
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
    """Each section owns its files. The application owns the page IDs, RPC and channel."""
    editorial = os.getenv("GRAMLOT_EDITORIAL_KEYS")
    if editorial and (remote_edit or any(os.getenv(name) for name in
                                        ("GRAMLOT_LIVE_CODE", "GRAMLOT_LIVE_DIR", "GRAMLOT_LIVE_LESSONS"))):
        raise ValueError("Editorial mode cannot enable source editing or preview files")
    adapter = getattr(importlib.import_module(f"gramlot_py_server.{server}"), ADAPTERS[server])
    gallery = gallery_application_class(adapter)
    mobile = mobile_application(server)
    navigation = {}
    invoices = server == "kajenn" and os.environ.get("PGDATABASE")

    from gramlot_examples.gallery.localized import SOURCE_LANGUAGE, gallery_localizer

    class GalleryServer(adapter.server_class):
        sourceLanguage = SOURCE_LANGUAGE
        localizer = staticmethod(gallery_localizer)

        # Only the published page folders participate in lookup. The package itself is private.
        def __init__(self, *args, **kwargs):
            self.folders = {code: GramlotFileServer(EXAMPLES / folder) for code, folder in GALLERIES.items()}
            super().__init__(*args, **kwargs)

        async def open_page(self, path, *, owner=None, prefix=""):
            target = LESSON_ALIASES.get(path.strip("/"))
            if not target:
                return await super().open_page(path, owner=owner, prefix=prefix)
            page = await super().open_page("/" + target, owner=owner, prefix=prefix)
            if target == "gallery/07-tools/02-visual_source":
                return page
            script = f'<script nonce="{page.nonce}">{ALIAS_DEFAULTS}</script>'
            return replace(page, html=page.html.replace("</head>", script + "</head>", 1))

        def locate_page(self, path):
            route = path.strip("/")
            code, _, local = LESSON_ALIASES.get(route, route).partition("/")
            if code in self.folders:
                return self.folders[code].locate_page(local)
            return super().locate_page(path)

        def iter_page_classes(self):
            yield from super().iter_page_classes()
            for folder in self.folders.values():
                yield from folder.iter_page_classes()

        def companion_file(self, path):
            code, _, local = path.lstrip("/").partition("/")
            if code in self.folders:
                return self.folders[code].companion_file("/" + local)
            return super().companion_file(path)

        def url(self, filename):
            for code, folder in self.folders.items():
                if Path(filename).is_relative_to(folder.pages_dir):
                    return "/" + code + folder.url(filename)
            return super().url(filename)

    class Galleries(gallery):
        server_class = GalleryServer
        gallery_navigation = navigation
        show_mobile = mobile is not None

        def lesson_gallery(self, filename):
            return next(folder for folder in self.sections.values() if filename.is_relative_to(folder.pages_root))

        def add_storage_mount(self):
            self.sections = {code: LessonFolder(self, code, EXAMPLES / folder)
                             for code, folder in GALLERIES.items()}
            host = self.gramlot_server
            unavailable = set()
            for code in ("chart_gallery", "asqueel_gallery"):
                catalog = (EXAMPLES / GALLERIES[code]).parent / "catalog.json"
                families = json.loads(catalog.read_text())["families"]
                lessons = [f"{family['folder']}/{example['folder']}"
                           for family in families for example in family["examples"]]
                unavailable.update(f"{code}/{path}" for path in lessons
                                   if not host.supports_page(host.resolve_page(f"{code}/{path}")))
            self.gallery_titles = {}
            for section in GUIDE:
                code = section["mount"]
                navigation[code] = guide_navigation(code, unavailable, self.gallery_titles)

    class InvoiceGallery(Galleries):
        async def on_startup(self):
            from gramlot_py_server.gallery.base.service import InvoiceServices

            shared = Path(os.environ.get("GRAMLOT_GALLERY_SHARED", "/gallery-shared"))
            self.invoices = InvoiceServices(shared / "chart-data")
            await super().on_startup()

        async def on_remove(self):
            self.invoices.close()
            await super().on_remove()

    mounts = [dict(code="galleries", mount="", pages=START, app_class=InvoiceGallery if invoices else Galleries,
                   remote_edit=remote_edit)]
    if editorial:
        mounts[0]["reload"] = False
    elif os.getenv("GRAMLOT_LIVE_CODE") == "1":
        mounts[0]["reload"] = True
    if folder := os.getenv("GRAMLOT_LIVE_DIR"):
        mounts[0]["assets"] = {
            f"/gallery-live/{key}.json": {"file": Path(folder) / f"{key}.json", "type": "application/json"}
            for key in os.getenv("GRAMLOT_LIVE_LESSONS", "").split(",") if re.fullmatch(r"[a-zA-Z0-9_-]+", key)
        }
    if mobile is not None:
        mounts.append(mobile)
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
