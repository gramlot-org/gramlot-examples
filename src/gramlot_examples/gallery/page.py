"""Gallery content on Gramlot's reusable index page."""
import re

from gramlot_examples.gallery.collections import collections
from gramlot import IndexPage, source, endpoint
from genro_bag import Bag
from gramlot_examples import available_filters, build_gallery, navigation_directory, resolve_source_files
from gramlot_examples.gallery.guided_demo import guided_demo
from gramlot_examples.gallery.features import feature_index
from gramlot_examples.gallery.modules import module_bag, registered_modules


class Page(IndexPage):
    gramlots = collections()
    title = "Gramlot examples"
    installable = True
    app_icon = "/assets/branding/app-icon.png"
    css = (*IndexPage.css, "/gallery/gallery.css")
    theme_group = "gramlot-galleries"
    shell_id = "gallery"
    settings_id = "index"
    logoUrl = "/assets/branding/svg/gramlot-horizontal-primary.svg"
    datapath = "galleryIndex"
    catalogs = ()
    gallery_modules = ()
    serverless_download_url = None

    remote_edit = False
    workspace_gallery = None

    def command_bar(self, frame):
        if self.workspace_gallery is None:
            super().command_bar(frame)

    def toolbar(self, rail):
        super().toolbar(rail)
        rail.menuline(caption="Inspector", tooltip="Inspector — explore the current page’s Source and Data",
                      icon="inspector", checked=False, disabled=True,
                      id="gallery-inspector", width="36px", height="36px")

    @property
    def logo_url(self):
        return self.logoUrl

    @property
    def gallery(self):
        return build_gallery(self.catalogs)

    @property
    def groups(self):
        gallery = self.gallery
        return [{**family, "children": [
            {**item, "url": gallery["routes"][item["key"]]["url"], "path": family["path"],
             "logic": gallery["routes"][item["key"]]["logic"],
             **({"source_root": family["source_root"]} if "sourceFiles" in item else {})}
            for item in family["examples"]]} for family in gallery["families"]]

    @property
    def filters(self):
        """The filters that match at least one lesson of this host, the first one being the default."""
        return [] if self.workspace_gallery else available_filters(self.gallery)

    @property
    def navigation(self):
        return self.navigation_root()

    def navigation_root(self, filter=None):
        navigation = navigation_directory("", self.catalogs, filter)
        for section in navigation.get_nodes():
            if section.attr.get("category"):
                section.set_attr({"labelClass": "gallery-section-title"})
        navigation.set_item("features", None, {"title": "Features", "key": "features", "category": False})
        return navigation

    def left(self, pane):
        pane.set_attr({"id": "index-sidebar", "class": "index-sidebar", "nodeId": "galleryNavigation"})
        header = pane.header(class_="gallery-navigation-header")
        filters = self.filters
        if len(filters) > 1:
            show = header.div(class_="gallery-navigation-filter")
            show.html_label("Show", for_="gallery-filter")
            choice = show.select(value="^galleryIndex.filter", id="gallery-filter",
                                 title="Show the lessons that need this environment")
            for rule in filters:
                choice.option(rule["label"], value=rule["label"])
        field = header.div(class_="gallery-search-field", role="search")
        field.span(class_="gallery-search-icon", aria_hidden="true")
        field.input(type="search", value="^galleryIndex.search", default="", live=True,
                    placeholder="Search examples", aria_label="Search examples")
        field.html_button(type="button", class_="gallery-search-clear", aria_label="Clear search", title="Clear search",
                     hidden="^galleryIndex.search:={} === ''", connect_onclick="this.SET('galleryIndex.search', '')")
        super().left(pane)
        pane.set_attr({"drawer_minimize": True, "drawer_label": "", "drawer_display": "none"})
        tree_class = "gallery-navigation-tree"
        if self.workspace_gallery == "gallery":
            tree_class += " base-navigation-tree"
        pane.value.get_node("tree").set_attr({"id": "gallery-navigation-tree", "class": tree_class, "autoCollapse": "^.autoCollapse", "hideValues": True, "searchText": "^galleryIndex.search", "searchEager": True, "searchAttributes": "description,tags,component"})

    def center(self, pane):
        pane.set_attr({"id": "gallery-center", "overflow": "hidden"})
        super().center(pane)
        pane.value.get_node("tabs").set_attr({"id": "index-pages", "class": "index-main", "hidden": True})
        pane.div(id="gallery-single", height="100%", hidden=True)
        intro = pane.div(id="gallery-introduction", height="100%")
        if self.workspace_gallery == "gallery":
            self.introduction(intro)
        else:
            intro.iframe(src="pages/00-index", title="Example gallery", width="100%", height="100%", border=0)
        feature_index(pane, {item["key"]: {**item, "family": group["key"], "group": group.get("group"),
                                           "lessonPath": group["folder"] + "/" + item["folder"]}
                             for group in self.groups for item in group["children"]}, self.workspace_gallery or "gallery")

    def top(self, pane):
        pane.set_attr({"height": "var(--gallery-toolbar-size,42px)"})
        self.header(pane)

    @endpoint
    def navigation_section(self, directory, filter=None):
        if directory == "":
            return self.navigation_root(filter)
        return navigation_directory(directory, self.catalogs, filter)

    def introduction(self, intro):
        welcome = intro.main(class_="gallery-welcome")
        welcome.img(src=self.logo_url, alt="Gramlot", class_="gallery-welcome-logo")
        welcome.h1("Base component reference")
        welcome.p("Look up the control or layout you need. To build your first customer page step by step, choose Tutorial in the sidebar.")
        welcome.p("Open Navigation to search. In each lesson, try the Example, read the Explanation or compare the available implementations in Code.")
        if self.remote_edit:
            welcome.p("Remote editing is enabled. In Code, edit the Python source and save to try the updated example.")

    def group_panel(self, pane, group):
        pane.div((group["path"] / "README.md").read_text(), id=f"readme-{group['key']}")

    def settings(self, pane):
        settings = pane.div(class_="gallery-settings-content")
        fields = super().settings(settings)
        fields.filteringSelect(validate_notnull=True, lbl="Toolbar", id="gallery-toolbar-position",
                               value="^galleryIndex.toolbarPosition", default="auto",
                               values="auto:Automatic,left:Left,bottom:Bottom")
        fields.filteringSelect(validate_notnull=True, lbl="Label position", id="gallery-label-position", value="^galleryIndex.labelPosition",
                               values="example:As in the example,TL:Top left,TC:Top center,TR:Top right,L:Left,R:Right,BL:Bottom left,BC:Bottom center,BR:Bottom right")
        fields.checkbox(lbl="Pages", label="Multipage", id="gallery-multipage", value="^galleryIndex.multipage")
        fields.checkbox(lbl="Lessons", label="Keep view between examples", id="gallery-keep-view",
                        value="^galleryIndex.keepLessonView")
        fields.checkbox(lbl="Navigation", label="Auto-collapse branches", id="gallery-auto-collapse",
                        value="^galleryIndex.autoCollapse")
        fields.checkbox(lbl="Navigation", label="Keyboard shortcuts", id="keyboard-navigation",
                        value="^galleryIndex.keyboard")
        if self.gallery_modules:
            fields.checkbox(lbl="Examples", label="Show mobile examples", id="gallery-show-mobile",
                            value="^galleryIndex.showMobileExamples")
            settings.p("Mobile examples appear automatically on phones, tablets and in the native app. Enable this option to explore them on desktop; native device features still require the app.")
        settings.p("With Multipage off, examples share one iframe. Switching examples discards their unsaved state.")
        settings.p("Changes apply immediately. Colors do not change density; label position affects the example fields.")
        settings.p("Automatic uses the bottom in narrow, portrait windows and the left otherwise. Choose Left or Bottom to compare.")
        if self.installable:
            app = settings.details(class_="index-install")
            app.summary("Install app")
            app.html_button("Install", type="button", id="index-install-button", hidden=True)
            app.p("", id="index-install-status", role="status")
            app.p("Chrome: use Install page as app in the browser menu. "
                  "Safari on macOS Sonoma or later: File > Add to Dock.")
            app.p("Use HTTPS or localhost. For a static export, serve the directory; "
                  "direct file opening is not installable. Keep the server running for hosted pages.")

        return fields

    def header(self, shell):
        header = super().header(shell)
        header.set_attr({"class": "gramlot-index-header gallery-toolbar"})
        header.span("", id="gallery-load-status", role="status", aria_live="polite")

    def behavior(self, shell):
        shell.set_attr({"height": "100%"})
        shell.set_attr({"class": "frame-page index-shell gallery-containers"})
        shell.value.get_node("frame").set_attr({"id": "gallery-regions", "nodeId": "galleryRegions"})
        shell.section(id="gallery-inspector-panel", aria_label="Inspector")
        if self.gallery_modules:
            shell.dataSetter("galleryIndex.modules", module_bag(self.gallery_modules))
        if declared := self.filters:
            filters = Bag()
            for position, rule in enumerate(declared):
                filters.set_item(f"f{position}", None, label=rule["label"])
            shell.dataSetter("galleryIndex.filters", filters)
            shell.dataSetter("galleryIndex.filter", declared[0]["label"])
        shell.dataController(func="galleryInitialize", _onBuilt=True)
        shell.dataController(func="galleryMount", _onStart=True)
        if self.workspace_gallery:
            shell.dataController("this.SET('.navigationOpen', !this.GET('.navigationOpen'))",
                                 subscribe_galleryNavigation=True)
            shell.dataController("this.SET('.settingsOpen', !this.GET('.settingsOpen'))",
                                 subscribe_gallerySettings=True)
            shell.dataController(func="announceCatalogue", _onStart=True, key=self.workspace_gallery,
                                 position="^.toolbarPosition")
            shell.dataController(func="selectLinkedGallery", subscribe_galleryLink=True)

    def gallery_item(self, key):
        for family in self.groups:
            if family["key"] == key:
                return family
            for example in family["children"]:
                if example["key"] == key:
                    return example
        raise ValueError(f"Unknown gallery entry: {key}")

    @source
    def lesson(self, root, key, view="example", **kwargs):
        item = self.gallery_item(key)
        if view == "code" and "children" not in item:
            self.code_panel(root, item)
        elif view == "description" and "children" not in item:
            root.div((item["path"] / f"{item['folder']}.md").read_text(), id=f"readme-{key}")
        elif view == "example":
            if "children" in item:
                self.group_panel(root, item)
            else:
                self.example_panel(root, item)
        else:
            raise ValueError(f"Unknown gallery view: {key}/{view}")

    def panel(self, pane, node):
        if node.attr.get("module") is not None:
            for module in registered_modules(self.gallery_modules):
                for entry in module['entries']:
                    if module['id'] == node.attr['module'] and entry['id'] == node.attr.get('moduleEntry'):
                        content = pane.div(display="flex", flex_direction="column", height="100%", min_height=0)
                        content.p("Requires the native app for device features. Browser-compatible interactions remain available.",
                               hidden="^galleryIndex.nativeApplication", role="note", padding="6px 12px", margin=0)
                        content.iframe(src=entry['url'], title=entry['title'], width="100%",
                                       flex="1", min_height=0, border=0)
                        return
            raise ValueError("Unknown registered module entry")
        key = node.attr.get("key")
        if "markdown" in node.attr:
            pane.div(node.attr["markdown"], class_="gallery-directory-markdown", padding="24px")
        elif node.attr.get("category") or key is None:
            pane.iframe(src=node.attr["url"], title=node.attr.get("title", node.label),
                        width="100%", height="100%", border=0)
        else:
            self.example_panel(pane, self.gallery_item(key))

    @source
    def single_panel(self, root):
        self.example_panel(root, {"key": "single", "title": "", "description": ""}, shared=True)

    def example_panel(self, parent, example, shared=False):
        key = example["key"]
        if example.get("presentation") == "tool":
            parent.iframe(title=example["title"], name=f"example-{key}", id=f"frame-{key}",
                          width="100%", height="100%", border=0, class_="gallery-tool")
            return
        panel = parent.div(class_="gallery-panel-layout")
        header = panel.header(class_="gallery-explanation")
        header.h2(example["title"])
        header.p("In this example: " + example.get("description", ""))
        preview = panel.tabContainer(class_="gallery-preview", id=f"preview-{key}",
                                     tabMode="underline", height="100%", min_height=0,
                                     selectedPage=f"^galleryIndex.lessonViews.{key}",
                                     **({"nodeId": "galleryGuidePreview"} if key == "l04" or shared else {}))
        stage = preview.contentPane(title="Example", pageName="example", detachable=True,
                                    class_="gallery-preview-stage", id=f"preview-stage-{key}")
        if key == "l04" or shared:
            layout = stage.borderContainer(height="100%", id="gallery-guide-layout")
            stage = layout.contentPane(region="center", overflow="hidden")
            guided_demo(layout)
        stage.iframe(title=f"{example['title']} preview", name=f"example-{key}", id=f"frame-{key}")
        explanation = preview.contentPane(title="Explanation", pageName="explanation", detachable=True,
                                          class_="gallery-lesson", overflow="auto", id=f"description-{key}")
        explanation.p("Loading explanation…", role="status")
        code = preview.contentPane(title="Code", pageName="code", detachable=True,
                                   class_="gallery-codepane", id=f"codepane-{key}")
        code.tabContainer(id=f"code-tabs-{key}", class_="gallery-source-tabs", height="100%",
                          tabMode="underline").contentPane(title="Code").p("Loading code…", role="status")

    def source_document(self, key):
        """Read-only default; the serving integration supplies write authorization."""
        example = self.gallery_item(key)
        file = example["path"] / f"{example['folder']}.py"
        return dict(content=file.read_text(), revision=None, writable=False)

    def code_panel(self, parent, example):
        """Python, JavaScript and Rust are alternatives. The shared entries Logic and CSS sit at the
        end of the tab bar, with a green link icon and a green caption, as in lesson-code.js."""
        key = example["key"]
        folder = example["path"]
        stem = example["folder"]
        javascript = folder / f"{stem}.js"
        js_text = javascript.read_text() if javascript.is_file() else ""
        rust = folder / f"{stem}.rs"
        python = parent.contentPane(title="Python", pageName="python", id=f"code-panel-{key}")
        logic = example["logic"]
        companion = logic if logic is not None and logic != javascript else None
        logic_source = self.shared_logic(js_text, companion.read_text() if companion else None)
        helpers = (resolve_source_files(example["source_root"], example["sourceFiles"])
                   if "sourceFiles" in example else [])
        python_helpers = [path for path in helpers if path.suffix == ".py"]
        if python_helpers:
            files = python.tabContainer(tabMode="underline", height="100%", class_="gallery-source-files")
            pane = files.contentPane(title=f"{javascript.stem}.py", pageName="page")
            for index, path in enumerate(python_helpers):
                files.contentPane(title=path.name, pageName=f"source{index}").pre(tabindex=0).code(
                    path.read_text(), class_="language-python")
        else:
            pane = python
        self.python_source(pane, key)
        # Only a page module is a JavaScript implementation. A Logic-only module is a companion.
        if re.search(r"^export\s+class\s+Page\b", js_text, re.MULTILINE):
            self.comparison_source(parent, "JavaScript", javascript, js_text,
                                   [path for path in helpers if path.suffix == ".js"])
        if rust.is_file():
            self.comparison_source(parent, "Rust", rust, rust.read_text(),
                                   [path for path in helpers if path.suffix == ".rs"])
        shared = []
        if logic_source:
            shared.append(("Logic", "javascript", logic_source))
        stylesheet = folder / f"{stem}.css"
        if stylesheet.is_file():
            shared.append(("CSS", "css", stylesheet.read_text()))
        for title, language, text in shared:
            parent.contentPane(title=title, pageName=title.lower(), icon="link",
                               icon_color="var(--gramlot-success)",
                               caption_color="var(--gramlot-success)", tab_align="end").pre(tabindex=0).code(
                text, class_=f"language-{language}")

    @staticmethod
    def shared_logic(module, companion=None):
        """The Logic shown once for every language, as sharedLogic in logic-source.js: the whole
        companion when the lesson has one, otherwise the exported Logic class of the page module."""
        def logic_class(text):
            if re.fullmatch(r"""export \{\s*\w+ as Logic\s*\} from ['"][^'"]+['"];?""", text.strip()):
                return text.strip()
            found = re.search(r"^export class Logic\b.*", text, re.MULTILINE | re.DOTALL)
            if not found or re.fullmatch(r"export class Logic\s*\{\s*\}", found.group().strip()):
                return ""
            return found.group().strip()
        if companion is not None:
            return companion.strip() if logic_class(companion) else ""
        return logic_class(module) if module else ""

    def python_source(self, pane, key):
        document = self.source_document(key)
        scope = "galleryIndex.sourceDocuments.s_" + key.encode("utf-8").hex()
        body = pane.div(datapath=scope, height="100%", display="flex", flex_direction="column")
        for name, value in dict(content=document["content"], saved=document["content"],
                                revision=document["revision"], readonly=not document["writable"],
                                busy=False, saveDisabled=True, revertDisabled=True,
                                status="" if document["writable"] else "Read only: remote editing is disabled.").items():
            body.dataSetter(f".{name}", value)
        toolbar = body.div(display="flex", gap="6px", padding="6px", flex_shrink=0,
                           class_="gallery-code-toolbar", hidden="^.readonly")
        toolbar.button("Save", class_="button--quiet", disabled="^.saveDisabled").dataController(
            func="galleryCodeSave", key=key)
        toolbar.button("Revert", class_="button--quiet", disabled="^.revertDisabled").dataController(
            func="galleryCodeRevert", key=key)
        body.div("^.status", role="status", padding="6px", white_space="pre-wrap", flex_shrink=0,
                 id=f"code-status-{key}")
        body.codeMirror(value="^.content", language="gramlot-py", readonly="^.readonly", fontSize=12,
                        fontFamily="var(--gramlot-font-code)", box_flex="1", box_padding="3px", height="100%",
                        id=f"code-{key}", nodeId=f"galleryCodeEditor_{key}")
        body.dataController(func="galleryCodeMount", key=key, _onStart=True)
        body.dataController(func="galleryCodeSave", key=key, **{f"subscribe_galleryCodeEditor_{key}_save": True})

    @staticmethod
    def comparison_source(parent, title, path, text, helpers):
        language = title.lower()
        pane = parent.contentPane(title=title, pageName=language)
        body = pane.div(display="flex", flex_direction="column", height="100%", min_height=0)
        body.p("Running in Python", class_="gallery-source-runtime")
        if helpers:
            files = body.tabContainer(tabMode="underline", flex=1, min_height=0, class_="gallery-source-files")
            body = files.contentPane(title=path.name, pageName="page")
            for index, helper in enumerate(helpers):
                files.contentPane(title=helper.name, pageName=f"source{index}").pre(tabindex=0).code(
                    helper.read_text(), class_=f"language-{language}")
        body.pre(tabindex=0).code(text, class_=f"language-{language}")
