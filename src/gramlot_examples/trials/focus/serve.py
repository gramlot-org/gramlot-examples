"""Serve the focus lab on Kajenn with the invoice database."""
from pathlib import Path

from gramlot_py_server.gallery.base.service import invoice_model
from gramlot_py_server.kajenn import Application
from kajenn import AsgiServer
from kajenn.config.templates import DefaultConfiguration
from kajenn_db.asqueel import AsqueelDbHandler


class Site(DefaultConfiguration):
    def applications_section(self, cfg):
        cfg.databases(handler_class=AsqueelDbHandler).database(code="default", source=invoice_model())
        cfg.applications().application(code="focus", mount="", app_class=Application, pages=Path(__file__).parent,
                                      websocket=True, library_source="local").request(body="raw")


if __name__ == "__main__":
    AsgiServer(config=Site).serve(host="127.0.0.1", port=8078)
