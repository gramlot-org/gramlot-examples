"""Synchronize declared lesson metadata and page messages after index generation."""
import json
from pathlib import Path

import gramlot
from gramlot_examples.gallery.guide import section_caption
from gramlot.localization import build

ROOT = Path(__file__).resolve().parents[1] / "src/gramlot_examples"


def declarations():
    for pattern in ("catalog.json", "*/catalog.json", "trials/*/catalog.json",
                    "base/selection-trial-catalog.json"):
        for path in sorted(ROOT.glob(pattern)):
            families = json.loads(path.read_text(encoding="utf-8"))["families"]
            if path == ROOT / "catalog.json":
                # The stack lesson indexes every other demo in the primary catalog.
                keys = [demo["key"] for family in families for demo in family["examples"]]
                if "l08" in keys:
                    yield "l08", f"Demo index (0–{len(keys) - 2})"
            for family in families:
                for item in [family, *family["examples"]]:
                    for field in ("title", "description"):
                        if item.get(field):
                            yield str(path), item[field]
    labels = Path(__file__).with_name("guide-labels.json")
    for text in json.loads(labels.read_text(encoding="utf-8")):
        yield str(labels), text
    guide = ROOT / "gallery/guide.json"
    for section in json.loads(guide.read_text(encoding="utf-8")):
        yield str(guide), section_caption(section)
        if section.get("intro"):
            yield str(guide), section["intro"]
        for group in section["groups"]:
            yield str(guide), group["title"]
            if group.get("intro"):
                yield str(guide), group["intro"]
            for page in group["pages"]:
                for field in ("title", "hint"):
                    if page.get(field):
                        yield str(guide), page[field]


if __name__ == "__main__":
    reference = Path(gramlot.__file__).parent / "resources/localization/localization.jsonl"
    raise SystemExit(build(ROOT, declarations=declarations(), references=[reference]))
