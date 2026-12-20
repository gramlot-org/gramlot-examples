"""Expose only prebuilt downloads matching the reviewed sources."""
import hashlib
import json
import os
from pathlib import Path

HERE = Path(__file__).parent
OUTPUT = Path(os.environ.get("GALLERY_SERVERLESS_DIR") or HERE.parents[2] / "build" / "serverless")


def downloads(only=None):
    lessons, assets = {}, {}
    if not OUTPUT.is_dir():
        return lessons, assets
    dependencies = json.loads((HERE / "serverless-dependencies.json").read_text())
    for path, digest in json.loads((HERE / "serverless.json").read_text()).items():
        if only is not None and path != only:
            continue
        mount, local = path.split("/", 1)
        base = HERE.parent / ("" if mount == "gallery" else mount) / "pages" / local
        files = [Path(f"{base}{ext}") for ext in (".js", ".py", ".json")]
        if base.with_suffix(".rs").is_file():
            files.insert(2, base.with_suffix(".rs"))
        files.extend(p for ext in ("_data.tytx", "_aux.js", ".css") if (p := Path(f"{base}{ext}")).exists())
        key = json.loads(base.with_suffix(".json").read_text())["key"]
        files.extend(HERE.parent / name for name in dependencies.get(key, []))
        if not all(file.is_file() for file in files):
            continue
        if hashlib.sha256(b"".join(file.read_bytes() for file in files)).hexdigest() != digest:
            continue
        stem = f"{key}-{digest[:12]}"
        source, html = (OUTPUT / (stem + ext) for ext in (".grmlt", ".html"))
        if source.is_file() and html.is_file():
            lessons[path] = (stem, source.read_text())
            for file in (source, html):
                assets["/serverless/" + file.name] = {"file": str(file), "type": "application/octet-stream"}
    return lessons, assets
