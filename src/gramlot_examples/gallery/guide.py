"""Teaching order is independent of the physical catalogues and lesson URLs."""
import json
from pathlib import Path

from genro_bag import Bag

from .catalog_navigation import lesson_url

ROOT = Path(__file__).resolve().parents[1]
GUIDE = json.loads((ROOT / "gallery/guide.json").read_text())


def section_caption(section):
    title = section["title"]
    return f"{title}::[en/{section['titleContext']}]" if "titleContext" in section else title


ADVANCED = section_caption(next(s for s in GUIDE if s["mount"] == "advanced_gallery"))


def lesson_index():
    result = {}
    for mount in ("gallery", "tutorial_gallery", "chart_gallery", "advanced_gallery", "asqueel_gallery"):
        folder = ROOT if mount == "gallery" else ROOT / mount
        for family in json.loads((folder / "catalog.json").read_text())["families"]:
            for item in family["examples"]:
                path = f"{mount}/{family['folder']}/{item['folder']}"
                result[item["key"]] = dict(key=item["key"], title=item["title"], path=path, tags=item.get("tags", []))
    for path in json.loads((ROOT / "gallery/introductions.json").read_text()):
        item = json.loads((ROOT / "pages" / (path + ".json")).read_text())
        result[item["key"]] = dict(key=item["key"], title=item["title"], path="gallery/" + path)
    return result


LESSONS = lesson_index()


def navigation(mount, unavailable=(), titles=None):
    section = next(x for x in GUIDE if x["mount"] == mount)
    tree = Bag()
    tree.set_item("overview", None, title="Overview", url=f"#{mount}",
                  intro=section["intro"], heading=section["title"])
    for group in section["groups"]:
        branch = Bag()
        branch.set_item("overview", None, title="Overview", url=f"#{mount}-{group['key']}",
                        intro=group["intro"], heading=group["title"])
        for page in group["pages"]:
            variants = [dict(key=k, title=LESSONS[k]["title"], tags=LESSONS[k].get("tags", []), url=lesson_url("/" + LESSONS[k]["path"]))
                        for k in page["variants"] if LESSONS[k]["path"] not in unavailable]
            if variants:
                if titles is not None:
                    for variant in variants:
                        titles[variant["url"]] = page["title"]
                branch.set_item(variants[0]["key"], None, title=page["title"], url=variants[0]["url"],
                                tags=" ".join(tag for v in variants for tag in LESSONS[v["key"]].get("tags", [])),
                                variants=json.dumps(variants, ensure_ascii=False), hint=page.get("hint", ""),
                                server=page.get("server", False))
        if len(branch) > 1:
            tree.set_item(group["key"], branch, title=group["title"])
    return tree if len(tree) > 1 else Bag()
