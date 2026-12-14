from pathlib import Path

from gramlot_examples.gallery import GalleryIndexPage, catalog_navigation


class Page(GalleryIndexPage):
    title = "Documentation"
    navigation = catalog_navigation(Path(__file__).resolve().parents[1] / "catalog.json")
