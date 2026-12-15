"""Mount the optional Capacitor module from the deployment's shared folder."""
import importlib
import json
import os
from pathlib import Path
import sys

from gramlot.server import PageNotFound
from gramlot_examples.gallery.modules import registered_modules

MOUNT = "mobile-application"


def mobile_application(server):
    shared = os.environ.get("GRAMLOT_GALLERY_SHARED")
    if not shared:
        return None
    root = Path(shared).resolve() / "public-module" / "mobile_application"
    if not root.is_dir():
        return None
    # The independent device pages import mobile_application.page.
    if str(root.parent) not in sys.path:
        sys.path.append(str(root.parent))
    catalog = json.loads((root / "catalog.json").read_text(encoding="utf-8"))
    module, = registered_modules([dict(catalog=catalog, mount="/" + MOUNT,
                                       integration=f"/{MOUNT}/device-provider.js")])
    paths = {entry["id"] for entry in module["entries"]} | {"index"}
    name = "Application" if server in ("kajenn", "uvicorn") else "Pages"
    adapter = getattr(importlib.import_module(f"gramlot_py_server.{server}"), name)

    class MobileServer(adapter.server_class):
        def locate_page(self, path):
            if (path.strip("/") or "index") not in paths:
                raise PageNotFound("Unknown mobile page")
            return super().locate_page(path)

    class MobileApplication(adapter):
        server_class = MobileServer

    assets = {"/" + name: {"file": str(root / "assets" / name), "type": media}
              for name, media in (("device-provider.js", "text/javascript"),
                                  ("barcode-test.png", "image/png"), ("barcode-test-code128.png", "image/png"))}
    assets["/catalog.json"] = {"file": str(root / "catalog.json"), "type": "application/json"}
    return dict(code="mobile_application", mount=MOUNT, app_class=MobileApplication, pages=root / "pages", assets=assets)
