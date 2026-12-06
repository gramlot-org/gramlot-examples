"""The Kajenn application class of a gallery."""
from gramlot_py_server.filesystem import FileSystemPageMixin
from gramlot_py_server.kajenn import Application


class GalleryApplication(Application):
    """A gallery as a Kajenn application.

    The application adds its storage mount to the server at startup. The name of the mount is the ``code``
    of the application. The folder of the mount is the pages folder of the application. The site recipe
    declares the application and nothing about its storage.

    ``GalleryPage`` reads the card and the start data of a lesson from this mount.

    The attribute ``remote_edit=True`` of the application in the site recipe lets the index page save the
    Python file of a lesson. It is an option of the site, not a preference of the browser. Use it only on
    a local server: the saved file is Python code that the server runs. The default is ``False``.

    Import the class from this module. The package ``gramlot_examples.gallery`` does not export it: a lesson
    imports ``GalleryPage`` from the package and must not need Kajenn.
    """

    def __init__(self, pages, *, remote_edit=False, **options):
        # The server imports the page again at each request: a saved lesson runs at once.
        if remote_edit:
            options["reload"] = True
        super().__init__(pages, **options)
        self.remote_edit = remote_edit

    async def on_startup(self):
        await super().on_startup()
        self.storage.add_mount({"name": self.code, "protocol": "local", "base_path": self.pages_root})

    @property
    def pages_root(self):
        """The pages folder of the gallery, as an absolute path."""
        return str(self.gramlot_server.pages_dir.resolve())

    @property
    def lesson_files(self):
        """The file service of the server, with the pages folder of the gallery as its only root.

        The service refuses a path outside the root and a symbolic link. It saves only when ``remote_edit``
        is true."""
        service = FileSystemPageMixin()
        service.filesystem_roots = (self.pages_root,)
        service.remote_edit = self.remote_edit
        return service

    def lesson_document(self, lesson):
        """Return the Python file of ``lesson``: its ``content``, its ``revision`` and ``writable``.

        ``lesson`` is the path of the lesson below the pages folder, without extension."""
        return self.lesson_files.document_read(self.pages_root, f"{lesson}.py")

    def lesson_save(self, lesson, content, revision):
        """Save ``content`` as the Python file of ``lesson``; return the new revision.

        ``revision`` is the revision that the browser read. The service refuses the text when the file on
        the disk has another revision, and when the text has a Python syntax error."""
        return self.lesson_files.document_save(self.pages_root, f"{lesson}.py", content, revision)["revision"]
