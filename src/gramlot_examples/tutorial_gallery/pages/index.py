from pathlib import Path

from gramlot_examples.gallery import GalleryIndexPage, catalog_navigation

# The lessons of the first trial of the new galleries.
LESSONS = ("01-customer-directory/01-customer_name", "01-customer-directory/02-addresses")


class Page(GalleryIndexPage):
    title = "Tutorial"
    navigation = catalog_navigation(Path(__file__).resolve().parents[1] / "catalog.json", LESSONS)
