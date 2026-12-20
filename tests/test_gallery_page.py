"""The gallery specializes the frame regions and uses ordinary Page Logic."""

import unittest
from pathlib import Path
from tempfile import TemporaryDirectory

from gramlot_examples.gallery.page import Page
from gramlot_examples.gallery.collections import collections
from gramlot.collection import grammar_document, standard_collections

GRAMMARS = [grammar_document(item.verify()[item.grammar]) for item in (*standard_collections(), *collections())]


def sources(page):
    """Build ``main`` as the server does and return the ``src`` of each Source node by tag."""
    builder = page.source_builder("main", collections=GRAMMARS)
    page.main(builder.root)

    def walk(bag):
        for node in bag.nodes:
            yield node
            if hasattr(node.value, "nodes"):
                yield from walk(node.value)

    return {node.node_tag: node.attr["src"] for node in walk(builder.source) if node.attr.get("src")}


class GalleryPageTests(unittest.TestCase):
    def test_code_languages_follow_the_files_of_each_lesson(self):
        page = Page()
        drawers = page.gallery_item("l04")

        def language_titles(example):
            builder = page.source_builder("main", collections=GRAMMARS)
            page.code_panel(builder.root, example)
            # The shared Logic and CSS tabs sit at the end of the bar; they are not language versions.
            return [node.attr["title"] for node in builder.source.nodes if node.attr.get("tab_align") != "end"]

        self.assertEqual(language_titles(drawers), ["Python", "JavaScript", "Rust"])
        with TemporaryDirectory() as directory:
            folder = Path(directory)
            module = folder / "sample.js"
            example = dict(drawers, path=folder, folder="sample", logic=module)
            module.write_text("export class Logic { calculate() {} }")
            self.assertEqual(language_titles(example), ["Python"])
            module.write_text("export class Page extends BasePage {}")
            self.assertEqual(language_titles(example), ["Python", "JavaScript"])

    def test_a_tool_lesson_is_a_full_page_frame(self):
        # No lesson of the catalogue is a tool: the visual editor lesson is not catalogued.
        page = Page()
        builder = page.source_builder("main", collections=GRAMMARS)
        page.example_panel(builder.root, {"key": "visual_source", "title": "Visual editor", "presentation": "tool"})
        nodes = builder.source.nodes
        self.assertEqual(len(nodes), 1)
        self.assertEqual(nodes[0].node_tag, "iframe")
        self.assertEqual(nodes[0].attr["class_"], "gallery-tool")
        self.assertEqual(nodes[0].attr["height"], "100%")

    def test_settings_omit_serverless_download(self):
        for url in (None, "/downloads/gallery.zip"):
            page = Page()
            page.serverless_download_url = url
            builder = page.source_builder("main", collections=GRAMMARS)
            page.settings(builder.root)
            links = [node for node in builder.source.nodes if node.node_tag == "a"]
            self.assertEqual(links, [])

    def test_mobile_controls_are_source_authored(self):
        page = Page()
        builder = page.source_builder("main", collections=GRAMMARS)
        page.main(builder.root)
        def walk(bag):
            for node in bag.nodes:
                yield node
                if hasattr(node.value, "nodes"):
                    yield from walk(node.value)
        ids = {node.attr.get("id"): node for node in walk(builder.source)}
        self.assertNotIn("gallery-mobile-menu", ids)
        self.assertNotIn("index-navigation-toggle", ids)
        self.assertNotIn("index-code-toggle", ids)
        self.assertEqual(ids["gallery-inspector"].node_tag, "menuline")
        self.assertNotIn("gallery-view-inspector", ids)

    def test_default_urls(self):
        self.assertEqual(sources(Page()), {"img": "/assets/branding/svg/gramlot-horizontal-primary.svg", "iframe": "pages/00-index"})

    def test_theme_choices_and_sidebar_separator(self):
        page = Page()
        builder = page.source_builder("main", collections=GRAMMARS)
        page.main(builder.root)

        def walk(bag):
            for node in bag.nodes:
                yield node
                if hasattr(node.value, "nodes"):
                    yield from walk(node.value)

        nodes = list(walk(builder.source))
        controls = {node.attr["id"]: node for node in nodes if node.attr.get("id")}
        scheme = controls["index-theme"]
        base = controls["index-baseTheme"]
        palette = controls["index-palette"]
        self.assertLess(nodes.index(scheme), nodes.index(base))
        self.assertLess(nodes.index(base), nodes.index(palette))
        self.assertEqual(controls["gallery-settings"].attr["datapath"], "galleryIndex")
        self.assertEqual(scheme.attr["value"], "^.theme")
        self.assertEqual(base.attr["value"], "^.name")
        self.assertEqual(base.attr["values"], "^.names")
        self.assertEqual(palette.attr["value"], "^.palette")
        self.assertIn("default:", palette.attr["values"])
        self.assertEqual(palette.attr["hidden"], "^.locked.palette")
        self.assertEqual(controls["gallery-settings"].node_tag, "floatingPane")
        self.assertEqual(palette.parent_node.node_tag, "formlet")
        self.assertEqual(controls["index-sidebar"].attr["drawer_display"], "none")
        self.assertEqual(controls["gallery-settings"].attr["open"], "^.settingsOpen")
        self.assertEqual(controls["gallery-toolbar-position"].attr["value"], "^galleryIndex.toolbarPosition")
        self.assertEqual(controls["gallery-toolbar-position"].attr["default"], "auto")
        self.assertEqual(controls["gallery-toolbar-position"].attr["values"], "auto:Automatic,left:Left,bottom:Bottom")
        self.assertNotIn("popover", controls["gallery-settings"].attr)
        self.assertNotIn("gallery-settings-toggle", controls)
        self.assertEqual(controls["gallery-label-position"].attr["value"], "^galleryIndex.labelPosition")
        self.assertEqual(controls["gallery-regions"].node_tag.lower(), "bordercontainer")
        for id_, region in (("index-sidebar", "left"),):
            self.assertEqual(controls[id_].attr["region"], region)
            self.assertTrue(controls[id_].attr["splitter"])
            self.assertTrue(controls[id_].attr["drawer"])
        self.assertNotIn("index-code", controls)
        pages = controls["index-pages"]
        self.assertEqual(pages.node_tag.lower(), "tabcontainer")
        self.assertEqual(pages.attr["selectedPage"], "^.active")
        self.assertTrue(any(n.attr.get("datapath") == "galleryIndex" for n in nodes))
        self.assertIsNone(pages.value)
        self.assertNotIn("panel-l04", controls)
        self.assertNotIn("codepane-l04", controls)
        self.assertEqual([n.attr["src"] for n in nodes if n.node_tag == "iframe"], ["pages/00-index"])
        self.assertTrue(pages.attr["hidden"])

    def test_lesson_builds_only_selected_content(self):
        page = Page()
        for view, expected in (("example", "frame-l04"), ("code", "code-l04"), ("description", "readme-l04")):
            builder = page.source_builder("lesson", collections=GRAMMARS)
            page.lesson(builder.root, "l04", view)
            def walk(bag):
                for node in bag.nodes:
                    yield node
                    if hasattr(node.value, "nodes"):
                        yield from walk(node.value)
            ids = {n.attr.get("id") for n in walk(builder.source)}
            self.assertIn(expected, ids)
            self.assertNotIn("frame-w01", ids)
            if view == "example":
                self.assertNotIn("readme-l04", ids)
                self.assertNotIn("code-l04", ids)
                self.assertIn("description-l04", ids)
        with self.assertRaises(ValueError):
            page.lesson(builder.root, "../unknown")
        with self.assertRaises(ValueError):
            page.lesson(builder.root, "l04", "unknown")

    def test_subclass_sets_the_urls(self):
        class MountedPage(Page):
            logoUrl = "/py/assets/branding/svg/gramlot-horizontal-primary.svg"

        self.assertEqual(sources(MountedPage()), {"img": "/py/assets/branding/svg/gramlot-horizontal-primary.svg", "iframe": "pages/00-index"})


    def test_icon_rail_is_a_single_framepane_toolbar(self):
        page = Page()
        builder = page.source_builder("main", collections=GRAMMARS)
        page.main(builder.root)
        def walk(bag):
            for node in bag.nodes:
                yield node
                if isinstance(node.value, type(bag)):
                    yield from walk(node.value)
        nodes = list(walk(builder.source))
        controls = {node.attr["id"]: node for node in nodes if node.attr.get("id")}
        self.assertEqual(controls["gallery-frame"].node_tag, "framePane")
        self.assertEqual(controls["gallery-rail-region"].attr["region"], "left")
        rail = controls["gallery-rail"]
        self.assertEqual(rail.node_tag, "menu")
        self.assertEqual(rail.attr["orientation"], "vertical")
        self.assertEqual([n.node_tag for n in rail.value.nodes], ["menuline", "spacer", "menuline", "menuline"])
        self.assertEqual(rail.value.nodes[1].attr["flex"], 1)
        for name in ("navigation", "settings"):
            button = controls[f"gallery-{name}-button"]
            self.assertEqual(button.attr["icon"], name)
            self.assertNotIn("overflowable", button.attr)


if __name__ == "__main__":
    unittest.main()
