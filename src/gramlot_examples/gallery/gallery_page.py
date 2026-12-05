"""The page class of the lessons of the galleries."""
import json
import sys
from functools import wraps
from pathlib import Path

from genro_tytx import from_tytx
from gramlot import Page

# The folder of the package ``gramlot_examples``. The storage mount ``examples`` of a site has this folder.
PACKAGE = Path(__file__).resolve().parents[1]
STORAGE_MOUNT = "examples"


class GalleryPage(Page):
    """The common behaviour of the lessons of the galleries.

    A lesson is ``class Page(GalleryPage)`` and writes its ``main``. The lesson ``foo.py`` has these files
    beside it:

    - ``foo.js`` and ``foo.rs``: the same page in the other languages;
    - ``foo_aux.js``: the browser file of the lesson, loaded without declaration;
    - ``foo.css``: the style sheet of the lesson, loaded without declaration;
    - ``foo.json``: the card of the lesson;
    - ``foo_data.tytx``: the start data of the lesson.

    Before the ``main`` of the lesson, ``GalleryPage`` reads the card and the start data from the storage of
    the application (``lesson_root``). The browser file ``gallery_page.js`` receives the values of the page
    above the lesson with the publication ``parent_change``.
    """

    # The file ``foo.js`` is the JavaScript version of the lesson: the browser file is ``foo_aux.js``.
    js_auto_requires = "{page}_aux"
    js_requires = "gallery_page"
    css_requires = "gallery_page"

    def __init_subclass__(cls, **kwargs):
        super().__init_subclass__(**kwargs)
        lesson_main = vars(cls).get("main")
        if lesson_main is None:
            return

        @wraps(lesson_main)
        def main(self, root):
            return lesson_main(self, self.lesson_root(root))
        cls.main = main

    def lesson_root(self, root):
        """Write the start data of the lesson; return the element that receives the content of the lesson.

        A page with no application, or an application with no storage mount ``examples``, gets ``root``
        with no change: the lesson then works as a plain page.
        """
        if self.application is None or not self.storage.has_mount(STORAGE_MOUNT):
            return root
        data = self.lesson_file("_data.tytx")
        if data.exists():
            for node in from_tytx(data.read_text()).nodes:
                root.dataSetter(node.label, node.value)
        card = json.loads(self.lesson_file(".json").read_text())
        if card.get("presentation") == "content":
            return root.main(class_="example-page stack")
        return root

    def lesson_file(self, suffix):
        """The storage node of the file ``foo<suffix>`` beside the file ``foo.py`` of the lesson."""
        page_file = Path(sys.modules[type(self).__module__].__file__).resolve()
        lesson = page_file.relative_to(PACKAGE).with_suffix("").as_posix()
        return self.storage.node(f"{STORAGE_MOUNT}:{lesson}{suffix}")
