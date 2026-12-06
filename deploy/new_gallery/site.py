"""The Kajenn site of the first trial of the new galleries.

The site has three applications. The start page is at the site root. Each gallery has its name in the URL
and serves its pages folder of the package ``gramlot_examples``. Each gallery is a ``GalleryApplication``: it
adds its own storage mount at startup. The site writes no file: each application reads the files of the
repository.

Run it from the folder of the repository::

    python deploy/new_gallery/site.py --port 8790

With ``--remote-edit`` the Code panel of a lesson saves the Python file of the lesson in the repository.
"""
import argparse
from importlib.resources import files
from pathlib import Path

from kajenn import AsgiServer
from kajenn.config.templates import DefaultConfiguration

from gramlot_examples.gallery.gallery_application import GalleryApplication
from gramlot_py_server.kajenn import Application

EXAMPLES = Path(str(files("gramlot_examples")))
START = Path(__file__).resolve().parent / "start"


class Site(DefaultConfiguration):
    # True lets the index page of a gallery save the Python file of a lesson. Use it only on a local server.
    remote_edit = False

    def applications_section(self, cfg):
        applications = cfg.applications()
        applications.application(code="tutorial_gallery", mount="tutorial_gallery", app_class=GalleryApplication,
                                 pages=EXAMPLES / "tutorial_gallery" / "pages",
                                 remote_edit=self.remote_edit).request(body="raw")
        applications.application(code="gallery", mount="gallery", app_class=GalleryApplication,
                                 pages=EXAMPLES / "pages", remote_edit=self.remote_edit).request(body="raw")
        applications.application(code="start", mount="", app_class=Application, pages=START).request(body="raw")


def main():
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--host", default="127.0.0.1")
    parser.add_argument("--port", type=int, default=8790)
    parser.add_argument("--remote-edit", action="store_true", help="let the galleries save the Python file of a lesson")
    options = parser.parse_args()
    site = type("Site", (Site,), {"remote_edit": options.remote_edit})
    print(f"New galleries: http://{options.host}:{options.port}/", flush=True)
    AsgiServer(config=site).serve(host=options.host, port=options.port)


if __name__ == "__main__":
    main()
