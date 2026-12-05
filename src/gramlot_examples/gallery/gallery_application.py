"""The Kajenn application class of a gallery."""
from gramlot_py_server.kajenn import Application


class GalleryApplication(Application):
    """A gallery as a Kajenn application.

    The application adds its storage mount to the server at startup. The name of the mount is the ``code``
    of the application. The folder of the mount is the pages folder of the application. The site recipe
    declares the application and nothing about its storage.

    ``GalleryPage`` reads the card and the start data of a lesson from this mount.

    Import the class from this module. The package ``gramlot_examples.gallery`` does not export it: a lesson
    imports ``GalleryPage`` from the package and must not need Kajenn.
    """

    async def on_startup(self):
        await super().on_startup()
        self.storage.add_mount({"name": self.code, "protocol": "local",
                                "base_path": str(self.gramlot_server.pages_dir.resolve())})
