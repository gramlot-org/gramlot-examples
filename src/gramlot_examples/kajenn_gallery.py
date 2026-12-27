"""Importable Kajenn entry points for the local site and the isolated worker trial."""
import asyncio
import os
from pathlib import Path

from gramlot_py_server.base import NO_STORE, Reply

from gramlot_py_server.kajenn import Application
from gramlot_py_server.collection_resources import _Asset
from kajenn.config.templates import DefaultConfiguration

from .mobile import mobile_classes
from .site import applications, gallery_classes

_Galleries, _InvoiceGallery = gallery_classes(Application)


class Galleries(_Galleries):
    pass


class InvoiceGallery(_InvoiceGallery):
    pass


class _Provider(_Asset):
    """Use fewer KBus frames without buffering the bundle."""

    async def async_chunks(self):
        if not self.head:
            with await asyncio.to_thread(self.source.open, "rb") as stream:
                while block := await asyncio.to_thread(stream.read, 256 * 1024):
                    yield block


class MobileApplication(mobile_classes(Application)):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self._catalog = None
        # Only a read-only image may take a snapshot for the worker lifetime.
        if os.environ.get("GRAMLOT_IMMUTABLE_CATALOG") == "1" and "/catalog.json" in self.assets:
            path = Path(self.assets["/catalog.json"]["file"])
            if path.stat().st_size <= 64 * 1024:
                self._catalog = (path, path.read_bytes())

    async def send_file(self, request, source, media_type, cache_control=NO_STORE):
        # Keep dispatch and permissions in Gramlot. Only stream the registered bundle.
        if (self._catalog and request.path == "/catalog.json" and source == self._catalog[0]
                and request.method == "GET"):
            data = self._catalog[1]
            return self.reply(200, data, media_type,
                              (("Content-Length", str(len(data))),), cache_control=cache_control)
        provider = self.assets.get("/device-provider.js")
        if (request.method not in ("GET", "HEAD") or request.path != "/device-provider.js"
                or not provider or source != Path(provider["file"])):
            return await super().send_file(request, source, media_type, cache_control)

        # Gramlot 0.7.1 uses this internal Reply adapter for collection resources.
        asset = _Provider(source, request.method == "HEAD")
        length = await asyncio.to_thread(asset.length)
        return Reply(200, b"", media_type,
                     (("Content-Length", str(length)), ("Cache-Control", cache_control)), asset)


class Site(DefaultConfiguration):
    remote_edit = False
    workers = False
    prepared_credentials = None

    def mounts(self):
        return applications("kajenn", self.remote_edit)

    def applications_section(self, cfg):
        if os.environ.get("PGDATABASE"):
            from gramlot_py_server.gallery.base.service import invoice_model
            from kajenn_db.asqueel import AsqueelDbHandler

            cfg.databases(handler_class=AsqueelDbHandler).database(code="default", source=invoice_model())
        section = cfg.applications()
        for spec in self.mounts():
            if self.workers:
                cls = spec["app_class"]
                names = ["GRAMLOT_GALLERY_SHARED"]
                if cls is MobileApplication:
                    names.append("GRAMLOT_IMMUTABLE_CATALOG")
                if cls is not MobileApplication:
                    names += ["GRAMLOT_EDITORIAL_KEYS"]
                spec.update(app_class=f"{cls.__module__}:{cls.__name__}", pages=str(spec["pages"]))
                if self.prepared_credentials is None:
                    spec.update(spawner="subprocess",
                                environment_names=[name for name in names if name in os.environ])
                else:
                    spec.update(spawner="prepared", worker_credential=self.prepared_credentials[spec["code"]])
            section.application(**spec).request(body="raw")


class EditingSite(Site):
    remote_edit = True


class WorkerSite(Site):
    workers = True
