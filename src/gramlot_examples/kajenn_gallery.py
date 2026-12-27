"""Importable Kajenn entry points for the local site and the isolated worker trial."""
import os

from gramlot_py_server.kajenn import Application
from kajenn.config.templates import DefaultConfiguration

from .mobile import mobile_classes
from .site import applications, gallery_classes

_Galleries, _InvoiceGallery = gallery_classes(Application)


class Galleries(_Galleries):
    pass


class InvoiceGallery(_InvoiceGallery):
    pass


class MobileApplication(mobile_classes(Application)):
    pass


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
