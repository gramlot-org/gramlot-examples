"""The page class of the lessons of the galleries."""
import json
import os
import sys
from pathlib import Path

from genro_tytx import from_tytx
from genro_bag import Bag
from gramlot import Page, endpoint

from .catalog_navigation import INDEX, lesson_url
from .localized import markdown_path
from .source_icons import LOGO, SOURCE_ICONS


SAVED = "window.location.reload()"
SAVE_ERROR = "this.SET('.status', error.message)"
REVERT = "this.SET('.python', saved); this.SET('.status', 'The last saved text is back.')"
INSPECT = "this.SET('.panel', 'example'); gramlot.dev.openInspector()"


class GalleryPage(Page):
    """The common behaviour of the lessons of the galleries.

    A lesson is ``class Page(GalleryPage)`` and writes its ``main``. The introduction of a folder,
    ``00-index.py``, is a ``GalleryPage`` too. The lesson ``foo.py`` has these files beside it:

    - ``foo.js`` and ``foo.rs``: the same page in the other languages;
    - ``foo_aux.js``: the browser file of the lesson, loaded without declaration;
    - ``foo.css``: the style sheet of the lesson, loaded without declaration;
    - ``foo.json``: the card of the lesson;
    - ``foo_data.tytx``: the start data of the lesson.

    The index selects ``data,gallery``. The first wrapper loads initial Data. The second
    prepares the surrounding controls and passes the example container to the next stage.
    Each gallery folder owns a storage mount named after its section.
    The page above the lesson sends its settings: they arrive below ``_gramlot.settings`` in the Data of the
    lesson. The label position (``lbl_position``) is the default of the fields of the lesson. The touch mode
    (``touchMode``) goes to the browser method ``gramlot.gallery.setTouchMode`` (``gallery_page.js``).
    """

    # The file ``foo.js`` is the JavaScript version of the lesson: the browser file is ``foo_aux.js``.
    js_auto_requires = "{page}_aux"
    js_requires = "gallery_page,editorial,gallery_view"
    css_requires = "tree-inset"

    # The files of the Code panel: the title of the tab, the suffix of the file and the language of the text.
    code_files = (("Python", ".py", "gramlot-py"), ("JavaScript", ".js", "gramlot-js"), ("Rust", ".rs", "gramlot-rs"),
                  ("Logic", "_aux.js", "javascript"), ("CSS", ".css", "css"),
                  ("Data", "_data.tytx", "text"))

    @property
    def lesson_gallery(self):
        return self.application.lesson_gallery(Path(sys.modules[type(self).__module__].__file__).resolve())

    def lesson_path(self):
        """The extensionless path below the gallery mount."""
        page_file = Path(sys.modules[type(self).__module__].__file__).resolve()
        return page_file.relative_to(Path(self.lesson_gallery.pages_root)).with_suffix("").as_posix()

    def wrapper_data(self, root, next):
        lesson = self.lesson_path()
        data = self.storage.node(f"{self.lesson_gallery.code}:{lesson}_data.tytx")
        if data.exists():
            for node in from_tytx(data.read_text()).nodes:
                root.dataSetter(node.label, node.value)
        return next(root)

    def wrapper_gallery(self, root, next):
        lesson = self.lesson_path()
        root.dataController(func="gramlot.gallery.setTouchMode", mode="^_gramlot.settings.touchMode")
        if lesson == INDEX:
            root = self.introduction(root)
        elif not lesson.endswith("/" + INDEX):
            root = self.example_pane(root, lesson)
        return next(root)

    def example_pane(self, root, lesson):
        """Build the lesson frame without assigning a Data scope to the example."""
        card = json.loads(self.storage.node(f"{self.lesson_gallery.code}:{lesson}.json").read_text())
        texts = self.lesson_texts(lesson)
        # Keep the demo mounted while the selected pane changes.
        texts.set_item("panel", "example")
        summary = card["description"]
        body = (texts["explanation"] or "").strip()
        body = body.removeprefix("# " + card["title"] + "\n").strip()
        for prefix in ("**Try this:** ", ""):
            if body.startswith(prefix + summary):
                body = body[len(prefix + summary):].strip()
        texts.set_item("explanation", body or "Open Code to compare the source with the result in Example.")
        approved = os.getenv("GRAMLOT_EDITORIAL_KEYS")
        keys = approved or os.getenv("GRAMLOT_LIVE_LESSONS", "")
        live = bool(card.get("key")) and (approved == "*" or card["key"] in keys.split(","))
        if live:
            texts.set_item("liveKey", card["key"])
            if approved:
                texts.set_item("approvedOnly", True)
                texts.set_item("editorialBundle", approved == "*")
            elif os.getenv("GRAMLOT_LIVE_CODE") == "1":
                texts.set_item("liveHost", "python")
            texts.set_item("summary", summary)
        helpers = []
        if "sourceFiles" in card:
            from gramlot_examples import resolve_source_files, source_root

            directory = source_root(Path(self.lesson_gallery.pages_root).parent, [card])
            helpers = resolve_source_files(directory, card["sourceFiles"])
            for index, path in enumerate(helpers):
                texts.set_item(f"helper_{index}", path.read_text())
        direct = lesson_url(f"/{self.lesson_gallery.code}/{lesson}")
        title = getattr(self.application, "gallery_titles", {}).get(direct, card["title"])
        if live:
            texts.set_item("heading", title)
            texts.set_item("variantTitle", card["title"])
        root.dataSetter("_gramlot.gallery", texts)
        root.dataController("gramlot.gallery_view?.mount()",
                            _init=True)
        frame = root.borderContainer(class_="gramlot-gallery-frame", height="100dvh")
        header = frame.contentPane(region="top", datapath="_gramlot.gallery").header(
            class_="gallery-lesson-header", border_bottom="1px solid var(--gramlot-border)")
        bar = header.div(role="toolbar", aria_label="Lesson", display="flex", align_items="center",
                         flex_wrap="wrap", gap="0.35rem 0.75rem", padding="6px 0.75rem")
        bar.h2("^.heading" if live else title + "::[en]", title="^.variantTitle" if live else card["title"] + "::[en]", margin="0", font_size="1.08rem", line_height="1.3", overflow_wrap="anywhere")
        actions = bar.div(class_="gallery-lesson-actions", display="flex", align_items="center",
                          gap="0.25rem", margin_left="auto", style="--gramlot-button-padding:4px")
        header.p("^.summary" if live else summary + "::[en]", margin="0", padding="0.5rem 0.75rem", line_height="1.45",
                 background="var(--gramlot-surface-subtle)", border_top="1px solid var(--gramlot-border)")
        actions.a(id="gallery-direct-link", href=direct, target="_blank", rel="noopener", hidden=True)
        actions.button(aria_label="Direct link", icon="link", title="Open this variant in a new tab",
                       action="document.getElementById('gallery-direct-link').click()")
        actions.button(icon="tree", aria_label="Inspector", title="Open Inspector", action=INSPECT)
        tabs = frame.contentPane(region="center").tabContainer(
            tabMode="underline", height="100%", selectedPage="^_gramlot.gallery.panel")
        example = tabs.contentPane(title="Example", pageName="example", height="100%", overflow="auto",
                                   detachable=True)
        self.gallery_explanation(tabs.contentPane(title="Description", pageName="explanation", height="100%",
                                              datapath="_gramlot.gallery", overflow="auto", detachable=True))
        code = tabs.contentPane(title="Code", pageName="code", height="100%", detachable=True,
                                datapath="_gramlot.gallery")
        files = code.tabContainer(id="gallery-sources", tabMode="underline", height="100%",
                                  selectedPage="^.sourceLanguage")
        for caption, _, language in self.code_files:
            name = caption.lower()
            if name not in texts:
                continue
            file = files.contentPane(title=caption, pageName=name, height="100%",
                                     icon=SOURCE_ICONS.get(name, ""), icon_size=16)
            if name == "python" and self.lesson_gallery.remote_edit:
                self.python_editor(file, lesson, language)
            else:
                file.codeMirror(value=f"^.{name}", language=language, readonly=True, height="100%", box_height="100%")

        if (not live or approved) and not self.lesson_gallery.remote_edit:
            from .serverless import downloads
            offline = downloads(f"{self.lesson_gallery.code}/{lesson}")[0].get(f"{self.lesson_gallery.code}/{lesson}")
            if offline:
                stem, source = offline
                pane = files.contentPane(title="Serverless", pageName="serverless", icon=LOGO, icon_size=16,
                                         overflow="auto",
                                         padding="12px", height="100%")
                actions.a(id="gallery-offline-file", href=f"/serverless/{stem}.html",
                          download=card["key"] + ".html", hidden=True)
                download = "document.getElementById('gallery-offline-file').click()"
                actions.button(aria_label="Download HTML", icon="download", action=download,
                               title="Download the serverless example for offline use")
                pane.button("Download serverless example", margin_right="0.5rem", action=download)
                pane.a("Download .grmlt", href=f"/serverless/{stem}.grmlt", download=card["key"] + ".grmlt")
                pane.p("Open the HTML file offline. The .grmlt file contains editable Source for Gramlot.")
                pane.pre(source, white_space="pre-wrap", overflow_wrap="anywhere", user_select="text")

        for index, path in enumerate(helpers):
            language = next(lang for _, suffix, lang in self.code_files if suffix == path.suffix)
            file = files.contentPane(title=path.name, pageName=f"helper_{index}", height="100%")
            file.codeMirror(value=f"^.helper_{index}", language=language, readonly=True, height="100%", box_height="100%")
        if card.get("presentation") == "content":
            return example.main(class_="example-page stack")
        return example

    def introduction(self, root):
        """Markdown folders share the welcome page. The URL fragment selects an authored text."""
        texts = Bag()
        pages = Path(self.lesson_gallery.pages_root)
        for path in sorted(pages.rglob(f"*/{INDEX}.md")):
            # Translated resources are not folders of the gallery.
            if any(part.endswith("_localized") for part in path.relative_to(pages).parts[:-1]):
                continue
            key = path.relative_to(pages).with_suffix("").as_posix()
            resource = markdown_path(pages, f"{key}.md", self.language)
            text = self.storage.node(f"{self.lesson_gallery.code}:{resource}").read_text()
            texts.set_item(key, self.lesson_gallery.lesson_links(key, text))
        if not texts:
            return root
        root.dataSetter("_gramlot.gallery.overviews", texts)
        welcome = root.div(hidden="^_gramlot.gallery.overview", height="100%")
        pane = root.div(datapath="_gramlot.gallery", hidden="^.overview:=!{}", height="100%", overflow="auto")
        pane.dataController(func="gramlot.gallery.overview", texts="=.overviews", _onStart=True)
        self.gallery_explanation(pane)
        return welcome

    def gallery_explanation(self, pane):
        text = pane.div(class_="example-page")
        pane.dataController(func="gramlot.gallery.showExplanation", text="^.explanation", lesson=self.lesson_path(),
                            target=text, _onBuilt=True)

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
        frame.contentPane(region="center").codeMirror(value="^.python", language=language, height="100%", box_height="100%")

    @endpoint
    def lesson_save(self, lesson, content, revision, **kwargs):
        """Save ``content`` as the Python file of ``lesson``; return the new revision of the file.

        The application refuses the call when its ``remote_edit`` is false."""
        if lesson != self.lesson_path():
            raise ValueError("A lesson can only save its own file")
        return self.lesson_gallery.lesson_save(lesson, content, revision)

    def lesson_texts(self, lesson):
        """Return the texts of the files of ``lesson`` that exist, from the storage mount of the gallery.

        ``lesson`` is the path of the lesson below the pages folder, without extension. The Bag has
        ``explanation`` for ``foo.md`` and one item for each file of ``code_files``."""
        texts = Bag()
        files = (("explanation", ".md"), *((caption.lower(), suffix) for caption, suffix, _ in self.code_files))
        for name, suffix in files:
            resource = lesson + suffix
            if suffix == ".md":
                resource = markdown_path(self.lesson_gallery.pages_root, resource, self.language)
            file = self.storage.node(f"{self.lesson_gallery.code}:{resource}")
            if file.exists():
                texts.set_item(name, file.read_text())
        if "explanation" in texts:
            texts.set_item("explanation", self.lesson_gallery.lesson_links(lesson, texts["explanation"]))
        if self.lesson_gallery.remote_edit:
            texts.set_item("saved", texts["python"])
            texts.set_item("revision", self.lesson_gallery.lesson_document(lesson)["revision"])
            texts.set_item("status", "")
        return texts
