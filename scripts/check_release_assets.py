"""Check the files the hosted and static galleries need in release archives."""
import sys
import tarfile
import zipfile
from pathlib import Path

SHARED = (
    "catalog.json",
    "pages/03-controllers/01-logic/03-named_logic.js",
    "pages/00-html_svg/03-svg/03-canvas_svg.js",
    "gallery/dist/revision.json",
    "gallery/guide_labels.js",
    "start/guide_labels_aux.js",
    "gallery/gallery.css",
    "gallery/tree-inset.css",
)
STATIC = ("gallery/gallery-worker.js", "gallery/gallery-start.js", "gallery/settings.js")


def check(directory):
    wheel, = directory.glob("*.whl")
    npm, = directory.glob("*.tgz")
    with zipfile.ZipFile(wheel) as archive:
        for name in (*SHARED, "py.typed", "pages/00-html_svg/03-svg/03-canvas_svg.py"):
            archive.getinfo("gramlot_examples/" + name)
    with tarfile.open(npm) as archive:
        for name in (*SHARED, *STATIC):
            archive.getmember("package/src/gramlot_examples/" + name)


if __name__ == "__main__":
    check(Path(sys.argv[1]))
