"""The index page class of the galleries."""
import json
import posixpath

from genro_bag import Bag
from gramlot import IndexPage, endpoint

from .catalog_navigation import INDEX

# The callbacks of the Save call and the action of Revert: inline code of the browser.
SAVED = "this.SET('.saved', content); this.SET('.status', 'Saved. The example starts again from its first state.')"
SAVE_ERROR = "this.SET('.status', error.message)"
REVERT = "this.SET('.python', saved); this.SET('.status', 'The last saved text is back.')"
# The action of the inspector symbol: show the example, then call the command of the page in the frame.
INSPECT = "this.SET('.panel', 'example'); frame.contentWindow.gramlot.dev.openInspector()"


class GalleryIndexPage(IndexPage):
    """The index page of a gallery: the navigation of the lessons and the tab of each lesson.

    A gallery folder has ``index.py`` with ``class Page(GalleryIndexPage)``. The page gives its ``title`` and
    its ``navigation``: ``catalog_navigation`` makes the navigation from the catalogue of the gallery.

    A lesson opens in a tab of the index. The tab starts with the title and the description of the lesson,
    from the card ``foo.json``. The symbol beside the title opens the inspector on the page of the lesson
    (``gramlot.dev.openInspector``). Below them the tab has three panels:

    - ``Example``: the page of the lesson, in a frame;
    - ``Explanation``: the file ``foo.md`` of the lesson ``foo.py``. A link of the text to another lesson
      opens that lesson in the index: the application gives the address of the lesson (``lesson_links``) and
      the browser method ``gramlot.gallery_index.showExplanation`` (``gallery_index_page.js``) writes the text;
    - ``Code``: the files of the lesson, one tab for each file that exists.

    The entry ``Overview`` of a branch of the navigation opens the introduction of its folder in a tab: the
    file ``00-index.py`` or ``00-index.md``. See ``introduction``.

    While no lesson is open, the center shows the introduction of the gallery: the page ``00-index.py`` of the
    pages folder (``index_url``).

    The page reads the files from the storage mount of the gallery, which the application class of the gallery adds. The texts
    are in the Data of the index page, below ``lessons`` at the page ``datapath``. The page of the lesson has
    only the example: it does not receive these texts.

    When the application has ``remote_edit`` true, the ``Python`` tab of ``Code`` has ``Save`` and ``Revert``.
    ``Save`` writes the file of the lesson on the server, then the example starts again. The other files are
    read-only. See ``GalleryApplicationMixin``.
    """

    sidebar_tools = ("navigation",)
    # The introduction of the gallery, ``00-index.py`` of its pages folder, fills the center while no lesson is open.
    index_url = INDEX
    # The files ``gallery_index_page.js`` and ``gallery_index_page.css``, beside this file.
    js_requires = "gallery_index_page"
    css_requires = "gallery_index_page"
    # In a gallery folder ``index.js`` is the JavaScript version of the page: the browser file is ``index_aux.js``.
    js_auto_requires = "{page}_aux"
    # The files of the Code panel: the title of the tab, the suffix of the file and the language of the text.
    code_files = (("Python", ".py", "gramlot-py"), ("JavaScript", ".js", "gramlot-js"), ("Rust", ".rs", "gramlot-rs"),
                  ("Logic", "_aux.js", "javascript"), ("CSS", ".css", "css"))

    def behavior(self, shell):
        super().behavior(shell)
        shell.dataController(func="gramlot.gallery_index.openLesson", subscribe_galleryOpen=True,
                             navigation="=.navigation", tree=shell.value.get_node("frame.left.tree"))

    def panel(self, pane, node):
        """Write the tab of the lesson of ``node``: the example, the explanation and the code.

        A page with no application, or an application with no storage mount of its own, writes only the frame
        of the lesson, as ``IndexPage`` does."""
        if self.application is None or not self.storage.has_mount(self.application.code):
            return super().panel(pane, node)
        lesson = node.attr["url"]
        if posixpath.basename(lesson) == INDEX:
            return self.introduction(pane, node)
        card = json.loads(self.storage.node(f"{self.application.code}:{lesson}.json").read_text())
        title = card["title"]
        texts = self.lesson_texts(lesson)
        pane.dataSetter(f".lessons.{node.label}", texts, datapath=self.datapath)
        frame = pane.borderContainer(height="100%", datapath=f"{self.datapath}.lessons.{node.label}")
        header = frame.contentPane(region="top", padding="8px 16px").header()
        heading = header.div(display="flex", align_items="center", gap="8px")
        heading.h2(title, margin="0", font_size="1.25rem")
        header.p("In this example: " + card["description"], margin="4px 0 0")
        tabs = frame.contentPane(region="center").tabContainer(
            tabMode="underline", height="100%", selectedPage="^.panel")
        example = tabs.contentPane(title="Example", pageName="example", height="100%", overflow="hidden",
                                   detachable=True)
        if self.application.remote_edit:
            # A new revision of the Python file changes the address of the frame: the example starts again.
            example.dataFormula(".frame_url", "lesson + '?gallery_revision=' + revision", lesson=lesson,
                                revision="^.revision", _init=True)
            lesson_frame = self.openframe(example, caption=title, url="^.frame_url")
        else:
            lesson_frame = self.openframe(example, caption=title, url=lesson)
        heading.button(icon="inspector", aria_label="Inspector", title="Inspector", action=INSPECT,
                       frame=lesson_frame.builder.reference(lesson_frame, kind="dom"))
        if "explanation" in texts:
            self.explanation(tabs.contentPane(title="Explanation", pageName="explanation", height="100%",
                                              overflow="auto", detachable=True))
        code = tabs.contentPane(title="Code", pageName="code", height="100%", detachable=True)
        files = code.tabContainer(tabMode="underline", height="100%")
        for caption, _, language in self.code_files:
            name = caption.lower()
            if name not in texts:
                continue
            file = files.contentPane(title=caption, pageName=name, height="100%")
            if name == "python" and self.application.remote_edit:
                self.python_editor(file, lesson, language)
            else:
                file.codeMirror(value=f"^.{name}", language=language, readonly=True, height="100%")

    def introduction(self, pane, node):
        """Write the tab of the introduction of a folder: ``node`` is the entry ``Overview`` of a branch.

        The file ``00-index.py`` of the folder is a page: the tab has that page in a frame. A folder with
        no ``00-index.py`` has the Markdown file ``00-index.md``: the tab has that text."""
        lesson = node.attr["url"]
        if self.storage.node(f"{self.application.code}:{lesson}.py").exists():
            return super().panel(pane, node)
        text = self.storage.node(f"{self.application.code}:{lesson}.md").read_text()
        pane.dataSetter(f".lessons.{node.label}.explanation", self.application.lesson_links(lesson, text),
                        datapath=self.datapath)
        self.explanation(pane.contentPane(height="100%", overflow="auto",
                                          datapath=f"{self.datapath}.lessons.{node.label}"))

    def explanation(self, pane):
        """Write in ``pane`` the Markdown text at ``explanation`` of the datapath of ``pane``.

        A click on a link to a lesson of the navigation opens that lesson in the index."""
        text = pane.div(class_="gallery-explanation")
        # ``_onBuilt``: the controller runs when the element of the text is in the page.
        pane.dataController(func="gramlot.gallery_index.showExplanation", text="=.explanation",
                            target=text.builder.reference(text, kind="dom"),
                            navigation=f"={self.datapath}.navigation",
                            selection=f"{self.datapath}.navigationSelection", _onBuilt=True)

    def python_editor(self, pane, lesson, language):
        """Write the Python file of ``lesson`` as a text that the user changes, with ``Save`` and ``Revert``.

        The Data of the lesson has the text in ``python``, the last saved text in ``saved`` and the revision
        of the file in ``revision``. ``Save`` writes the new revision."""
        pane.dataFormula(".unchanged", "python == saved", python="^.python", saved="^.saved", _init=True)
        frame = pane.borderContainer(height="100%")
        bar = frame.contentPane(region="top", padding="6px")
        bar.button("Save", disabled="^.unchanged").dataRpc(
            "lesson_save", result_path=".revision", lesson=lesson, content="=.python", revision="=.revision",
            _onResult=SAVED, _onError=SAVE_ERROR)
        bar.button("Revert", disabled="^.unchanged", saved="=.saved", action=REVERT, margin_left="6px",
                   ask=dict(title="Revert", msg="Discard the changes and go back to the last saved text?"))
        bar.span("^.status", role="status", margin_left="12px")
        frame.contentPane(region="center").codeMirror(value="^.python", language=language, height="100%")

    @endpoint
    def lesson_save(self, lesson, content, revision, **kwargs):
        """Save ``content`` as the Python file of ``lesson``; return the new revision of the file.

        The application refuses the call when its ``remote_edit`` is false."""
        return self.application.lesson_save(lesson, content, revision)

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
        if "explanation" in texts:
            texts.set_item("explanation", self.application.lesson_links(lesson, texts["explanation"]))
        if self.application.remote_edit:
            texts.set_item("saved", texts["python"])
            texts.set_item("revision", self.application.lesson_document(lesson)["revision"])
            texts.set_item("status", "")
        return texts
