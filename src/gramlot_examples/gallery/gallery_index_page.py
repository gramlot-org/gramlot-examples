"""Catalogue navigation for the galleries."""
from gramlot import IndexPage

from .catalog_navigation import INDEX, lesson_url


class GalleryIndexPage(IndexPage):
    """A gallery index selects a catalogue URL, including requests from a lesson link."""

    sidebar_tools = ()
    top = None
    index_url = lesson_url(INDEX)
    js_requires = "gallery_index_page"
    js_auto_requires = "{page}_aux"

    def behavior(self, shell):
        super().behavior(shell)
        shell.dataController(func="gramlot.gallery_index.closePhoneDrawer", active="^.active", _onStart=True)
        shell.dataController(func="gramlot.gallery_index.openLesson", subscribe_galleryOpen=True,
                             navigation="=.navigation", tree=shell.value.get_node("frame.left.tree"))
