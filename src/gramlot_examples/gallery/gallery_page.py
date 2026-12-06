"""The page class of the lessons of the galleries."""
import json
import sys
from pathlib import Path

from genro_tytx import from_tytx
from gramlot import Page


class GalleryPage(Page):
    """The common behaviour of the lessons of the galleries.

    A lesson is ``class Page(GalleryPage)`` and writes its ``main``. The introduction of a folder,
    ``00-index.py``, is a ``GalleryPage`` too. The lesson ``foo.py`` has these files beside it:

    - ``foo.js`` and ``foo.rs``: the same page in the other languages;
    - ``foo_aux.js``: the browser file of the lesson, loaded without declaration;
    - ``foo.css``: the style sheet of the lesson, loaded without declaration;
    - ``foo.json``: the card of the lesson;
    - ``foo_data.tytx``: the start data of the lesson.

    ``GalleryPage`` has ``main_wrapper``: the server calls it in place of the ``main`` of the lesson. It reads
    the card and the start data from the storage mount of the gallery (``lesson_root``), then it calls ``main``.
    The application class of the gallery adds that mount: its name is the ``code`` of the application.
    The page above the lesson sends its settings: they arrive below ``_gramlot.settings`` in the Data of the
    lesson. The label position (``lbl_position``) is the default of the fields of the lesson. The touch mode
    (``touchMode``) goes to the browser method ``gramlot.gallery.setTouchMode`` (``gallery_page.js``).
    """

    # The file ``foo.js`` is the JavaScript version of the lesson: the browser file is ``foo_aux.js``.
    js_auto_requires = "{page}_aux"
    js_requires = "gallery_page"
    css_requires = "gallery_page"

    def main_wrapper(self, root):
        """The server calls this method in place of ``main``: prepare the lesson, then call its ``main``."""
        return self.main(self.lesson_root(root))

    def lesson_root(self, root):
        """Write the start data and the controller of the touch mode; return the element that receives the lesson.

        A page with no application, or an application with no storage mount of its own, gets ``root``
        with no change: the lesson then works as a plain page.
        """
        if self.application is None or not self.storage.has_mount(self.application.code):
            return root
        root.dataController(func="gramlot.gallery.setTouchMode", mode="^_gramlot.settings.touchMode")
        data = self.lesson_file("_data.tytx")
        if data.exists():
            for node in from_tytx(data.read_text()).nodes:
                root.dataSetter(node.label, node.value)
        card = self.lesson_file(".json")
        # The introduction of a folder, ``00-index.py``, can be without a card.
        if card.exists() and json.loads(card.read_text()).get("presentation") == "content":
            return root.main(class_="example-page stack")
        return root

    def lesson_file(self, suffix):
        """The storage node of the file ``foo<suffix>`` beside the file ``foo.py`` of the lesson."""
        application = self.application
        page_file = Path(sys.modules[type(self).__module__].__file__).resolve()
        lesson = page_file.relative_to(application.gramlot_server.pages_dir.resolve()).with_suffix("").as_posix()
        return self.storage.node(f"{application.code}:{lesson}{suffix}")
