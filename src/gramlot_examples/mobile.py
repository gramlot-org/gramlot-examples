"""Mount the optional Capacitor module from the deployment's shared folder."""
import importlib
import json
import os
from pathlib import Path
import sys

from gramlot.server import PageNotFound
from gramlot_examples.gallery.modules import registered_modules

MOUNT = "mobile-application"


def mobile_root():
    shared = os.environ.get("GRAMLOT_GALLERY_SHARED")
    if not shared:
        return None
    root = Path(shared).resolve() / "public-module" / "mobile_application"
    if not root.is_dir():
        return None
    return root


def mobile_paths(root):
    # The independent device pages import mobile_application.page.
    if str(root.parent) not in sys.path:
        sys.path.append(str(root.parent))
    catalog = json.loads((root / "catalog.json").read_text(encoding="utf-8"))
    module, = registered_modules([dict(catalog=catalog, mount="/" + MOUNT,
                                       integration=f"/{MOUNT}/device-provider.js")])
    return {entry["id"] for entry in module["entries"]} | {"index"}


def mobile_classes(adapter):
    class MobileServer(adapter.server_class):
        def __init__(self, *args, **kwargs):
            root = mobile_root()
            if root is None:
                raise RuntimeError("Missing mobile module")
            self.allowed_pages = mobile_paths(root)
            super().__init__(*args, **kwargs)

        def locate_page(self, path):
            if (path.strip("/") or "index") not in self.allowed_pages:
                raise PageNotFound("Unknown mobile page")
            return super().locate_page(path)

    class MobileApplication(adapter):
        server_class = MobileServer

    return MobileApplication


def mobile_application(server):
    root = mobile_root()
    if root is None:
        return None
    mobile_paths(root)
    if server == "kajenn":
        from gramlot_examples.kajenn_gallery import MobileApplication
    else:
        name = "Application" if server in ("kajenn", "uvicorn") else "Pages"
        adapter = getattr(importlib.import_module(f"gramlot_py_server.{server}"), name)

        MobileApplication = mobile_classes(adapter)

    assets = {"/" + name: {"file": str(root / "assets" / name), "type": media}
              for name, media in (("device-provider.js", "text/javascript"),
                                  ("barcode-test.png", "image/png"), ("barcode-test-code128.png", "image/png"))}
    assets["/catalog.json"] = {"file": str(root / "catalog.json"), "type": "application/json"}
    return dict(code="mobile_application", mount=MOUNT, app_class=MobileApplication, pages=root / "pages", assets=assets)
