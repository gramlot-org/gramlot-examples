"""Catalogue navigation for the galleries."""
from gramlot import IndexPage
from .settings import gallery_settings

from .catalog_navigation import INDEX, lesson_url


class GalleryIndexPage(IndexPage):
    """A gallery index selects a catalogue URL, including requests from a lesson link."""

    sidebar_tools = ()
    top = None
    index_url = lesson_url(INDEX)
    js_requires = "gallery_index_page"
    css_requires = "tree-inset"
    js_auto_requires = "{page}_aux"

    def left(self, pane):
        super().left(pane)
        tools = pane.menu(presentation="bar", aria_label="Gallery tools",
                          hidden="^index.standalone:=!{}")
        tools.menuline(id="index-settings-button", caption="Settings", icon="settings",
                       checked="^.settingsOpen", action="gramlot_index.indexToggleSettings")

    def center(self, pane):
        if self.navigation_selection != "overview":
            return super().center(pane)
        # Keep IndexPage's pane address and selection, with the tree as sole navigator.
        pane.stackContainer(node_label="tabs", height="100%", selectedPage="^.active")

    def settings(self, options):
        _, fields = gallery_settings(options)
        return fields

    def behavior(self, shell):
        shell.value.get_node("frame.left.tree").set_attr(**{"class": "tree-inset", "searchAttributes": "tags"})
        if self.navigation_selection == "overview":
            shell.dataController(func="gramlot.gallery_index.mountGuide", _onStart=True)
        else:
            super().behavior(shell)
        shell.dataController(func="gramlot.gallery_index.closePhoneDrawer", active="^.active", _onStart=True)
        shell.dataController(func="gramlot.gallery_index.openLesson", subscribe_galleryOpen=True,
                             navigation="=.navigation", tree=shell.value.get_node("frame.left.tree"))
