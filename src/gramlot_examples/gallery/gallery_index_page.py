"""The index page class of the galleries."""
from genro_bag import Bag
from gramlot import IndexPage


class GalleryIndexPage(IndexPage):
    """The index page of a gallery: the navigation of the lessons and the tab of each lesson.

    A gallery folder has ``index.py`` with ``class Page(GalleryIndexPage)``. The page gives its ``title`` and
    its ``navigation``: ``catalog_navigation`` makes the navigation from the catalogue of the gallery.

    A lesson opens in a tab of the index. The tab has three panels:

    - ``Example``: the page of the lesson, in a frame;
    - ``Explanation``: the file ``foo.md`` of the lesson ``foo.py``;
    - ``Code``: the files of the lesson, one tab for each file that exists.

    The page reads the files from the storage mount of the gallery, which ``GalleryApplication`` adds. The texts
    are in the Data of the index page, below ``lessons`` at the page ``datapath``. The page of the lesson has
    only the example: it does not receive these texts.
    """

    sidebar_tools = ("navigation",)
    # In a gallery folder ``index.js`` is the JavaScript version of the page: the browser file is ``index_aux.js``.
    js_auto_requires = "{page}_aux"
    # The files of the Code panel: the title of the tab, the suffix of the file and the language of the text.
    code_files = (("Python", ".py", "gramlot-py"), ("JavaScript", ".js", "gramlot-js"), ("Rust", ".rs", "gramlot-rs"),
                  ("Logic", "_aux.js", "javascript"), ("CSS", ".css", "css"))

    def panel(self, pane, node):
        """Write the tab of the lesson of ``node``: the example, the explanation and the code.

        A page with no application, or an application with no storage mount of its own, writes only the frame
        of the lesson, as ``IndexPage`` does."""
        if self.application is None or not self.storage.has_mount(self.application.code):
            return super().panel(pane, node)
        lesson, title = node.attr["url"], node.attr.get("title", node.label)
        texts = self.lesson_texts(lesson)
        pane.dataSetter(f".lessons.{node.label}", texts, datapath=self.datapath)
        tabs = pane.tabContainer(tabMode="underline", height="100%", datapath=f"{self.datapath}.lessons.{node.label}")
        example = tabs.contentPane(title="Example", pageName="example", height="100%", overflow="hidden",
                                   detachable=True)
        self.openframe(example, caption=title, url=lesson)
        if "explanation" in texts:
            explanation = tabs.contentPane(title="Explanation", pageName="explanation", height="100%",
                                           overflow="auto", detachable=True)
            explanation.markdownPreview(value="^.explanation", allowHtml=True, height="100%")
        code = tabs.contentPane(title="Code", pageName="code", height="100%", detachable=True)
        files = code.tabContainer(tabMode="underline", height="100%")
        for caption, _, language in self.code_files:
            name = caption.lower()
            if name in texts:
                files.contentPane(title=caption, pageName=name, height="100%").codeMirror(
                    value=f"^.{name}", language=language, readonly=True, height="100%")

    def lesson_texts(self, lesson):
        """Return the texts of the files of ``lesson`` that exist, from the storage mount of the gallery.

        ``lesson`` is the path of the lesson below the pages folder, without extension. The Bag has
        ``explanation`` for ``foo.md`` and one item for each file of ``code_files``."""
        texts = Bag()
        files = (("explanation", ".md"), *((caption.lower(), suffix) for caption, suffix, _ in self.code_files))
        for name, suffix in files:
            file = self.storage.node(f"{self.application.code}:{lesson}{suffix}")
            if file.exists():
                texts.set_item(name, file.read_text())
        return texts
