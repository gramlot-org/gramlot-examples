"""Full-page applications use the original page URL without lesson middleware."""
import json
from pathlib import Path

from genro_bag import Bag
from gramlot_examples.gallery import GalleryIndexPage


def navigation():
    catalog = Path(__file__).resolve().parents[1] / "catalog.json"
    tree = Bag()
    for family in json.loads(catalog.read_text())["families"]:
        branch = Bag()
        for example in family["examples"]:
            branch.set_item(example["key"], None, title=example["title"], url=example["url"])
        tree.set_item(family["key"], branch, title=family["title"])
    return tree


class Page(GalleryIndexPage):
    title = "Examples"
    index_url = None
    navigation = navigation()
    navigation_selection = "tools.visual_source"
