"""The navigation tree of a gallery, from its catalogue."""
import json
import re
from pathlib import Path

from genro_bag import Bag
from gramlot.renderer.attributes import with_frame_query

# The name of the introduction of a folder: the file ``00-index.py`` or ``00-index.md``.
INDEX = "00-index"
# The title of the entry that opens the introduction of a folder.
OVERVIEW = "Overview"
# The groups of the families, in the order of the navigation.
GROUPS = Path(__file__).resolve().parents[1] / "groups.json"


def page_title(path):
    """Read gallery metadata first, then the page class or Markdown heading."""
    metadata = path.with_suffix(".json")
    if metadata.is_file():
        title = json.loads(metadata.read_text()).get("title")
        if title:
            return title
    if path.suffix == ".md":
        match = re.search(r"^# +(.+?)\s*#*\s*$", path.read_text(), re.MULTILINE)
        if match is None:
            raise ValueError(f"Markdown index requires a level-one heading: {path}")
        return match.group(1)
    from gramlot.server import GramlotFileServer
    return GramlotFileServer(path.parent).resolve_page(path.stem).title


def directory_index(folder):
    indexes = [folder / name for name in (f"{INDEX}.py", f"{INDEX}.md") if (folder / name).is_file()]
    if len(indexes) != 1:
        raise ValueError(f"Directory requires exactly one executable or Markdown index: {folder}")
    return indexes[0]


def catalog_navigation(catalog, lessons=None):
    """Return the navigation Bag of an ``IndexPage`` from the file ``catalog.json`` of a gallery.

    The pages folder of the gallery is the folder ``pages`` beside the catalogue. Each family of the catalogue
    is one branch. Each folder of lessons in a family is one branch in the branch of the family. Each lesson is
    one item with its ``title`` and its ``url``: the path of the lesson below the pages folder.

    A branch has no ``url``: a click on a branch only opens or closes it. The first item of a branch is the
    entry ``Overview``. It has the ``url`` of the introduction of the folder, the file ``00-index.py`` or
    ``00-index.md``. The branch of a folder has the title of that introduction.

    The families follow the order of their groups in ``groups.json``; a family with no group comes after them.
    The families of a group, and the items of a branch, follow the order of the names of their folders.

    ``lessons`` is the list of the paths to show; ``None`` shows all the lessons. A branch with no lesson to
    show is not in the navigation. A branch with only one lesson is not in the navigation: the lesson takes its
    place, with no entry ``Overview``.
    """
    pages = Path(catalog).parent / "pages"
    groups = [group["key"] for group in json.loads(GROUPS.read_text())]
    families = json.loads(Path(catalog).read_text())["families"]
    navigation = Bag()
    for family in sorted(families, key=lambda family: (groups.index(family["group"]) if "group" in family else len(groups),
                                                       family["folder"])):
        branch = Bag()
        for example in sorted(family["examples"], key=lambda example: example["folder"].split("/")):
            url = f"{family['folder']}/{example['folder']}"
            if lessons is not None and url not in lessons:
                continue
            *folders, _ = example["folder"].split("/")
            level, path = branch, [family["folder"]]
            for folder in folders:
                path.append(folder)
                label = re.sub(r"\W", "_", "_".join([family["key"], *path[1:]]))
                if level.get_node(label) is None:
                    level.set_item(label, Bag(), title=page_title(directory_index(pages.joinpath(*path))),
                                   url="/".join([*path, INDEX]))
                level = level[label]
            level.set_item(example["key"], None, title=example["title"], url=url)
        if len(branch):
            navigation.set_item(family["key"], branch, title=family["title"], url=f"{family['folder']}/{INDEX}")
    return with_overview(only_item(navigation), pages)


def only_item(branch):
    """Return ``branch`` with each branch of only one item replaced by that item, at each level."""
    result = Bag()
    for node in branch.nodes:
        value = node.value
        if isinstance(value, Bag):
            value = only_item(value)
            if len(value) == 1:
                node = value.nodes[0]
                value = node.value
        result.set_item(node.label, value, **node.attr)
    return result


def lesson_url(path):
    """Select both middleware before the optional Markdown fragment."""
    return with_frame_query(dict(src=path, src_wrapper="data,gallery"))["src"]


def with_overview(branch, pages):
    """Return ``branch`` with the entry ``Overview`` as the first item of each branch, at each level.

    The entry takes the ``url`` of its branch: the introduction of the folder. Its label is the label of the
    branch with the suffix ``_overview``."""
    result = Bag()
    for node in branch.nodes:
        value, attr = node.value, dict(node.attr)
        if isinstance(value, Bag):
            items = Bag()
            url = attr.pop("url")
            if (pages / f"{url}.md").is_file() and not (pages / f"{url}.py").is_file():
                url = f"{INDEX}#{url}"
            items.set_item(f"{node.label}_overview", None, title=OVERVIEW, url=lesson_url(url))
            for item in with_overview(value, pages).nodes:
                items.set_item(item.label, item.value, **item.attr)
            value = items
        else:
            attr["url"] = lesson_url(attr["url"])
        result.set_item(node.label, value, **attr)
    return result
