from gramlot_examples.gallery import GalleryIndexPage
from gramlot_examples.gallery.guide import ADVANCED, navigation as guide_navigation


class Page(GalleryIndexPage):
    title = ADVANCED
    index_url = None
    navigation_selection = "overview"
    navigation = guide_navigation("advanced_gallery")

    def main(self, root):
        hosted = getattr(self.application, "gallery_navigation", {})
        self.navigation = hosted.get("advanced_gallery", type(self).navigation)
        super().main(root)
