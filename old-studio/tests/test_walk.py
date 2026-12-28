"""The browser walk's own lists, read without a browser (section 17, step CL5f)."""
import json
import os
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class TheAppPagesOwnList(unittest.TestCase):
    """tools/walk-app.json names each block by the start of its first line. A header reworded without its name in the list left
    that block out of the app page's walk as "(not found)", seen only when the whole list ran."""

    def test_every_name_begins_exactly_one_block(self):
        with open(os.path.join(ROOT, "tools", "check-served.js"), encoding="utf-8") as f:
            heads = [line[len("  // ---- "):] for line in f if line.startswith("  // ---- ")]
        with open(os.path.join(ROOT, "tools", "walk-app.json"), encoding="utf-8") as f:
            names = json.load(f)["blocks"]
        self.assertTrue(names)
        # a block runs up to the next one's header, so the last block of the walk cannot be named
        wrong = {name: n for name in names for n in [sum(h.startswith(name) for h in heads[:-1])] if n != 1}
        self.assertEqual(wrong, {}, "names of tools/walk-app.json that begin no block, or more than one")
        self.assertEqual(sorted(n for n in set(names) if names.count(n) > 1), [], "named twice")


if __name__ == "__main__":
    unittest.main()
