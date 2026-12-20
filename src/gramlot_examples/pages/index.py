from gramlot_examples.gallery import GalleryIndexPage
from gramlot_examples.gallery.guide import navigation as guide_navigation


class Page(GalleryIndexPage):
    title = "Base"
    index_url = None
    navigation_selection = "overview"
    navigation = guide_navigation("gallery")

    def main(self, root):
        hosted = getattr(self.application, "gallery_navigation", {})
        self.navigation = hosted.get("gallery", type(self).navigation)
        super().main(root)
