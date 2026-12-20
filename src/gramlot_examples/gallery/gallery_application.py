"""The application class of a gallery, for each adapter of gramlot-py-server."""
import posixpath
import re

from gramlot_py_server.filesystem import FileSystemPageMixin

from .catalog_navigation import INDEX, lesson_url
from .collections import collections as gallery_collections

# A Markdown link to a ``.md`` file with a relative path: ``](01-formula.md)`` or ``](../README.md#part)``.
MARKDOWN_FILE_LINK = re.compile(r"\]\((?![a-z][a-z0-9+.-]*:|/)(?P<path>[^)\s#]+)\.md(?:#[^)\s]*)?\)", re.IGNORECASE)


def gallery_application_class(adapter_class):
    """Return the application class of a gallery for ``adapter_class``.

    ``adapter_class`` is the adapter class of a server of gramlot-py-server: ``Application`` of ``kajenn``
    or of ``uvicorn``, ``Pages`` of ``django``, ``flask`` or ``fastapi``. The class is ``GalleryApplicationMixin``
    on ``adapter_class``, and it adds the storage mount of the gallery. A Kajenn application gets its server
    after its construction: there the class adds the mount in ``on_startup``. The other adapters have their
    storage at construction: there the class adds the mount in ``__init__``.

    Call the function one time for each site: each call makes a new class.
    """
    if hasattr(adapter_class, "on_startup"):
        class GalleryApplication(GalleryApplicationMixin, adapter_class):
            async def on_startup(self):
                await super().on_startup()
                self.add_storage_mount()
    else:
        class GalleryApplication(GalleryApplicationMixin, adapter_class):
            def __init__(self, pages, **options):
                super().__init__(pages, **options)
                self.add_storage_mount()
    return GalleryApplication


class LessonFiles:
    """The files of one gallery, independent of the site's shared PageStore."""

    @property
    def lesson_files(self):
        """The file service of the server, with the pages folder of the gallery as its only root.

        The service refuses a path outside the root and a symbolic link. It saves only when ``remote_edit``
        is true."""
        service = FileSystemPageMixin()
        service.filesystem_roots = (self.pages_root,)
        service.remote_edit = self.remote_edit
        return service

    def lesson_links(self, lesson, text):
        """Return the Markdown ``text`` of ``lesson`` with the address of a lesson in each link to a lesson.

        A link of the text to the file ``bar.md`` of a lesson ``bar.py`` becomes the path of that lesson below
        the pages folder. The path of a link starts from the folder of ``lesson``. The file ``README.md`` of
        a folder is the text of the introduction ``00-index`` of that folder. A link to the Markdown file
        ``00-index.md`` of a folder is the path of that introduction. A link to another file does not change."""
        def address(link):
            path = posixpath.normpath(posixpath.join(posixpath.dirname(lesson), link["path"]))
            path = re.sub(r"(^|/)README$", rf"\g<1>{INDEX}", path)
            suffixes = (".py", ".md") if posixpath.basename(path) == INDEX else (".py",)
            if path.startswith("../") or not any(self.storage.node(f"{self.code}:{path}{suffix}").exists()
                                                 for suffix in suffixes):
                return link[0]
            if posixpath.basename(path) == INDEX and not self.storage.node(f"{self.code}:{path}.py").exists():
                path = f"{INDEX}#{path}"
            return f']({lesson_url(path)} "gallery")'
        return MARKDOWN_FILE_LINK.sub(address, text)

    def lesson_document(self, lesson):
        """Return the Python file of ``lesson``: its ``content``, its ``revision`` and ``writable``.

        ``lesson`` is the path of the lesson below the pages folder, without extension."""
        return self.lesson_files.document_read(self.pages_root, f"{lesson}.py")

    def lesson_save(self, lesson, content, revision):
        """Save ``content`` as the Python file of ``lesson``; return the new revision.

        ``revision`` is the revision that the browser read. The service refuses the text when the file on
        the disk has another revision, and when the text has a Python syntax error."""
        return self.lesson_files.document_save(self.pages_root, f"{lesson}.py", content, revision)["revision"]


class GalleryApplicationMixin(LessonFiles):
    """The gallery part of an application class: ``gallery_application_class`` puts it on an adapter class.

    The application has a storage mount of its own. The name of the mount is the ``code`` of the application.
    The folder of the mount is the pages folder of the application. The site declares the application and
    nothing about its storage.

    ``GalleryPage`` reads the card and the start data of a lesson from this mount.

    The option ``remote_edit=True`` of the application in the site lets the lesson page save the Python file
    of a lesson. It is an option of the site, not a preference of the browser. Use it only on a local
    server: the saved file is Python code that the server runs. The default is ``False``.

    The application knows the lessons of its pages folder. ``lesson_links`` changes the links of the text
    ``foo.md`` of a lesson: a link to the text of another lesson becomes the address of that lesson.

    Import the names from this module. The package ``gramlot_examples.gallery`` does not export them: a
    lesson imports ``GalleryPage`` from the package and must not need gramlot-py-server.
    """

    def __init__(self, pages, *, remote_edit=False, **options):
        # The server imports the page again at each request: a saved lesson runs at once.
        if remote_edit:
            options["reload"] = True
        # The server gets the collections of the gallery with the collections of the site.
        options["collections"] = [*gallery_collections(), *options.get("collections", ())]
        from .serverless import downloads
        _, assets = downloads()
        options["assets"] = {**assets, **options.get("assets", {})}
        super().__init__(pages, **options)
        self.remote_edit = remote_edit

    def add_storage_mount(self):
        """Add the storage mount of the gallery: its name is the ``code``, its folder is the pages folder."""
        self.storage.add_mount({"name": self.code, "protocol": "local", "base_path": self.pages_root})

    @property
    def pages_root(self):
        """The pages folder of the gallery, as an absolute path."""
        return str(self.gramlot_server.pages_dir.resolve())

    def lesson_gallery(self, filename):
        return self



class LessonFolder(LessonFiles):
    def __init__(self, application, code, pages):
        self.storage = application.storage
        self.remote_edit = application.remote_edit
        self.code = code
        self.pages_root = str(pages.resolve())
        self.storage.add_mount({"name": code, "protocol": "local", "base_path": self.pages_root})
