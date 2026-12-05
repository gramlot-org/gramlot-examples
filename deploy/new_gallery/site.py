"""The Kajenn site of the first trial of the new galleries.

The site has three applications. The start page is at the site root. Each gallery has its name in the URL
and serves its pages folder of the package ``gramlot_examples``. The site writes no file: each application
reads the files of the repository.

Run it from the folder of the repository::

    python deploy/new_gallery/site.py --port 8790
"""
import argparse
from importlib.resources import files
from pathlib import Path

from kajenn import AsgiServer
from kajenn.config.templates import DefaultConfiguration

from gramlot_examples.gallery.gallery_page import STORAGE_MOUNT
from gramlot_py_server.kajenn import Application

EXAMPLES = Path(str(files("gramlot_examples")))
START = Path(__file__).resolve().parent / "start"


class Site(DefaultConfiguration):
    def storage_mounts(self, section):
        super().storage_mounts(section)
        # ``GalleryPage`` reads the card and the start data of a lesson from this mount.
        section.local(name=STORAGE_MOUNT, base_path=str(EXAMPLES))

    def applications_section(self, cfg):
        applications = cfg.applications()
        applications.application(code="tutorial_gallery", mount="tutorial_gallery", app_class=Application,
                                 pages=EXAMPLES / "tutorial_gallery" / "pages").request(body="raw")
        applications.application(code="gallery", mount="gallery", app_class=Application,
                                 pages=EXAMPLES / "pages").request(body="raw")
        applications.application(code="start", mount="", app_class=Application, pages=START).request(body="raw")


def main():
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--host", default="127.0.0.1")
    parser.add_argument("--port", type=int, default=8790)
    options = parser.parse_args()
    print(f"New galleries: http://{options.host}:{options.port}/", flush=True)
    AsgiServer(config=Site).serve(host=options.host, port=options.port)


if __name__ == "__main__":
    main()
