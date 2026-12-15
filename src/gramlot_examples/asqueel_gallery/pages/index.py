from pathlib import Path

from gramlot_examples.gallery import GalleryIndexPage, catalog_navigation


class Page(GalleryIndexPage):
    title = "Asqueel"
    navigation = catalog_navigation(Path(__file__).resolve().parents[1] / "catalog.json")

    def main(self, root):
        if self.application is not None:
            self.navigation = self.application.hosted_navigation
        super().main(root)
