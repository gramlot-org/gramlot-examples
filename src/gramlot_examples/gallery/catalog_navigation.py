"""The navigation tree of a gallery, from its catalogue."""
import json
from pathlib import Path

from genro_bag import Bag


def catalog_navigation(catalog, lessons=None):
    """Return the navigation Bag of an ``IndexPage`` from the file ``catalog.json`` of a gallery.

    Each family of the catalogue is one branch; each lesson is one item with its ``title`` and its ``url``.
    The ``url`` is the path of the lesson below the pages folder of the gallery. ``lessons`` is the list of
    the paths to show; ``None`` shows all the lessons. A family with no lesson to show gives no branch.
    """
    navigation = Bag()
    for family in json.loads(Path(catalog).read_text())["families"]:
        branch = Bag()
        for example in family["examples"]:
            url = f"{family['folder']}/{example['folder']}"
            if lessons is None or url in lessons:
                branch.set_item(example["key"], None, title=example["title"], url=url)
        if len(branch):
            navigation.set_item(family["key"], branch, title=family["title"])
    return navigation
