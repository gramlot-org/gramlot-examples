"""Small file-level checks for the opt-in live gallery."""
import json
import shutil
import unittest
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from tempfile import TemporaryDirectory
from unittest.mock import patch

from scripts.live_lesson import Conflict, LESSONS, ROOT, activate, rollback, rust_runtime, snapshot


class LiveLessonTest(unittest.TestCase):
    def setUp(self):
        temp = TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name).resolve()
        (self.root / "gallery").mkdir()
        shutil.copyfile(ROOT / "gallery/guide.json", self.root / "gallery/guide.json")
        self.store = self.root / "store"
        self.public = self.store / "public/e01.json"
        path = Path("pages") / LESSONS["e01"]["path"].split("/", 1)[1]
        self.base = self.root / path
        self.base.parent.mkdir(parents=True)
        for suffix in (".md", ".json", ".py", ".js"):
            shutil.copyfile((ROOT / path).with_suffix(suffix), self.base.with_suffix(suffix))
        localized = path.parent / (path.name + "_md_localized") / "it" / (path.name + ".md")
        (self.root / localized).parent.mkdir(parents=True)
        shutil.copyfile(ROOT / localized, self.root / localized)
        self.data = snapshot("e01", self.root)

    def test_production_cannot_use_preview_or_remote_edit(self):
        from gramlot_examples.site import applications
        with patch.dict("os.environ", {"GRAMLOT_EDITORIAL_KEYS": "e01"}):
            with self.assertRaisesRegex(ValueError, "Editorial mode"):
                applications("uvicorn", remote_edit=True)
            for name in ("GRAMLOT_LIVE_CODE", "GRAMLOT_LIVE_DIR", "GRAMLOT_LIVE_LESSONS"):
                with patch.dict("os.environ", {name: "1"}), self.assertRaisesRegex(ValueError, "Editorial mode"):
                    applications("uvicorn")

    def test_published_translations(self):
        data = snapshot("e01")
        languages = set(json.loads((ROOT / "resources/localization/config.json").read_bytes())["languages"])
        self.assertEqual(set(data["texts"]), languages | {"en"})
        self.assertEqual(set(data["summaries"]), languages)
        self.assertEqual(set(data["index"]["labels"]["title"]), languages)
        self.assertNotEqual(data["texts"]["zh"], data["texts"]["en"])
        self.assertEqual(set(self.data["texts"]), {"en", "it"})

    def test_edit_and_rollback(self):
        self.assertEqual(activate(self.store, self.data, 0), 1)
        self.assertEqual(activate(self.store, self.data, 1), 1)
        self.base.with_suffix(".md").write_text("New text")
        edited = snapshot("e01", self.root)
        self.assertEqual(edited["texts"]["it"], self.data["texts"]["it"])
        self.assertEqual(edited["texts"]["en"], "New text")
        self.assertEqual(activate(self.store, edited, 1), 2)
        self.assertEqual(rollback(self.store, "e01", 2, 1), 3)
        self.assertEqual(json.loads(self.public.read_bytes()), dict(self.data, revision=3))
        self.assertEqual(list(self.public.parent.iterdir()), [self.public])

    def test_index_tracks_guide_and_card_without_reimport(self):
        guide = self.root / "gallery/guide.json"
        sections = json.loads(guide.read_bytes())
        page = next(page for section in sections for group in section["groups"]
                    for page in group["pages"] if "e01" in page["variants"])
        page["title"] = "Live heading"
        guide.write_text(json.dumps(sections))
        card = self.base.with_suffix(".json")
        before = json.loads(card.read_bytes())
        card.write_text(json.dumps(dict(before, title="Live title", tags=["unique"])))
        data = snapshot("e01", self.root)
        self.assertEqual(data["index"]["path"], self.data["index"]["path"])
        self.assertEqual(data["index"]["title"], "Live title")
        self.assertEqual(data["index"]["heading"], "Live heading")
        self.assertEqual(data["index"]["tags"], ["unique"])
        self.assertEqual(data["index"]["labels"]["heading"], {})
        activate(self.store, data, 0)
        card.write_text(json.dumps(dict(before, tags="invalid")))
        with self.assertRaises(ValueError):
            snapshot("e01", self.root)
        self.assertEqual(json.loads(self.public.read_bytes())["index"], data["index"])

    def test_racing_writers(self):
        def write(summary):
            try:
                return activate(self.store, dict(self.data, summary=summary), 0)
            except Conflict:
                return None
        with ThreadPoolExecutor(2) as pool:
            self.assertCountEqual(pool.map(write, ["one", "two"]), [1, None])

    def test_failed_replace_preserves_public_record(self):
        activate(self.store, self.data, 0)
        old = self.public.read_bytes()
        import os
        replace = os.replace

        def fail_public(source, target):
            if target == self.public:
                raise OSError("out of space")
            replace(source, target)
        with patch("scripts.live_lesson.os.replace", fail_public), self.assertRaises(OSError):
            activate(self.store, dict(self.data, summary="Lost"), 1)
        self.assertEqual(self.public.read_bytes(), old)
        self.assertEqual(activate(self.store, dict(self.data, summary="Retry"), 1), 2)

    def test_invalid_input_and_symlinks(self):
        with self.assertRaises(ValueError):
            snapshot("../e01", self.root)
        md = self.base.with_suffix(".md")
        md.unlink()
        md.symlink_to(self.base.with_suffix(".py"))
        with self.assertRaises(ValueError):
            snapshot("e01", self.root)

    def test_executable_sources_are_not_in_public_data(self):
        data = snapshot("e01", self.root, code=True)
        self.assertEqual(set(data["code"]), {"python", "javascript"})
        self.assertNotIn("class Page", json.dumps(data))
        activate(self.store, data, 0)
        self.base.with_suffix(".py").write_text("class Broken(")
        with self.assertRaises(SyntaxError):
            snapshot("e01", self.root, code=True)
        self.assertEqual(snapshot("e01", self.root), self.data)
        self.base.with_suffix(".py").write_text("pass")
        self.base.with_suffix(".js").write_text("const bad = ;")
        with self.assertRaises(SyntaxError):
            snapshot("e01", self.root, code=True)
        self.base.with_suffix(".js").write_text("export const valid = 1")
        activate(self.store, snapshot("e01", self.root, code=True), 1)
        with self.assertRaises(ValueError):
            rollback(self.store, "e01", 2, 1)

    def test_rust_runtime_is_separate(self):
        original = self.root / "runtime.json"
        before = {"files": {"/x": "/original"}, "profiles": {"a": 1}}
        original.write_text(json.dumps(before))
        output = rust_runtime(original, self.store, ["e01"])
        files = json.loads(output.read_bytes())["files"]
        self.assertEqual(files["/gallery-live/e01.json"], str(self.public))
        self.assertEqual(files["/x"], "/original")
        self.assertEqual(json.loads(original.read_bytes()), before)
