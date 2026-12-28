"""Icons and shapes of one's own built in from the repository (round step R16; engine/build/yours.py, block yo-data)."""
import tempfile
import unittest
from pathlib import Path

from engine.build import yours


class Yours(unittest.TestCase):
    def test_a_file_in_the_folders_is_carried(self):
        with tempfile.TemporaryDirectory() as d:
            ic, sh = Path(d) / "icons", Path(d) / "shapes"
            ic.mkdir(); sh.mkdir()
            (ic / "My Mark.svg").write_text('<svg viewBox="0 0 24 24"><path d="M2 2h20v20z"/></svg>', encoding="utf-8")
            (ic / "dot.png").write_bytes(b"\x89PNG\r\n\x1a\n")
            (ic / "README.md").write_text("not a drawing", encoding="utf-8")
            (sh / "badge_shape.svg").write_text('<svg viewBox="0 0 2 1"><path d="M0 0H2L1 1Z"/></svg>', encoding="utf-8")
            was = yours.ICONS, yours.SHAPES
            yours.ICONS, yours.SHAPES = ic, sh
            try:
                out = yours.data()
            finally:
                yours.ICONS, yours.SHAPES = was
        self.assertEqual(sorted(i["n"] for i in out["icons"]), ["y-dot", "y-my-mark"])
        by = {i["n"]: i for i in out["icons"]}
        self.assertEqual(by["y-my-mark"]["t"], "My Mark")
        self.assertIn("<path", by["y-my-mark"]["svg"])
        self.assertTrue(by["y-dot"]["png"])
        self.assertEqual(out["shapes"], [{"id": "y-badge-shape", "t": "badge shape", "svg": '<svg viewBox="0 0 2 1"><path d="M0 0H2L1 1Z"/></svg>'}])

    def test_empty_folders_give_an_empty_block(self):
        with tempfile.TemporaryDirectory() as d:
            was = yours.ICONS, yours.SHAPES
            yours.ICONS, yours.SHAPES = Path(d) / "none", Path(d) / "none2"
            try:
                self.assertEqual(yours.data(), {})
            finally:
                yours.ICONS, yours.SHAPES = was

    def test_names_are_icon_names(self):
        import re
        for stem in ["A b", "  ", "Ünïcode mark", "x" * 80, "a--b__c"]:
            n = yours.slug(stem)
            self.assertTrue(len(n) <= 48 and re.match(r"^[a-z0-9]+(?:-[a-z0-9]+)*$", n), n)


if __name__ == "__main__":
    unittest.main()
