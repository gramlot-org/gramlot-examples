import json
import unittest

from gramlot_examples.gallery.guide import GUIDE, LESSONS, navigation


class TestGuide(unittest.TestCase):
    def test_navigation(self):
        seen = set()
        for section in GUIDE:
            tree = navigation(section["mount"])
            self.assertEqual(tree.nodes[0].label, "overview")
            for group in section["groups"]:
                branch = tree[group["key"]]
                self.assertEqual(branch.nodes[0].label, "overview")
                for page, node in zip(group["pages"], branch.nodes[1:], strict=True):
                    if node.label == "sieve":
                        self.assertIn("crivello di Eratostene", node.attr["tags"])
                        self.assertIn("prime sieve", node.attr["tags"])
                    variants = json.loads(node.attr["variants"])
                    self.assertEqual([v["key"] for v in variants], page["variants"])
                    for variant in variants:
                        key = variant["key"]
                        self.assertNotIn(key, seen)
                        seen.add(key)
                        self.assertEqual(variant["url"], "/" + LESSONS[key]["path"] + "?wrapper=data,gallery")
        self.assertEqual(len(seen), 185)

    def test_unavailable(self):
        paths = {v["path"] for v in LESSONS.values()}
        for name in ("database_gallery", "asqueel_gallery"):
            self.assertFalse(len(navigation(name, paths)))
