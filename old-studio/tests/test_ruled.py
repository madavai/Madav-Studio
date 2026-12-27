# The mark a kept source remembers of the rules its formulas were worked out by (step DW1, the point F579, decision 10123): it stands in the page and follows every file that says what a formula answers.
import pathlib
import shutil
import tempfile
import unittest
from unittest import mock

from engine.build import portal

ROOT = pathlib.Path(__file__).resolve().parent.parent


class Ruled(unittest.TestCase):
    def test_the_mark_stands_in_the_page_and_follows_the_rules(self):
        mark = portal.rules()
        self.assertIn(mark, (ROOT / "site" / "index.html").read_text(encoding="utf-8"))
        with tempfile.TemporaryDirectory() as t:
            t = pathlib.Path(t)
            names = [n for n in portal.RULED if (ROOT / "templates" / n).exists()]
            self.assertIn("formula.js", names)
            for f in sorted((ROOT / "templates").glob("*.js")):      # a file that hands the engine rules of functions says what a formula answers (step FN2)
                if "formula.more(function" in f.read_text(encoding="utf-8"):
                    self.assertIn(f.name, names)
            for n in names:
                shutil.copy(ROOT / "templates" / n, t / n)
            with mock.patch.object(portal, "TEMPLATES", t):
                self.assertEqual(portal.rules(), mark)
                for n in names:
                    was = (t / n).read_text(encoding="utf-8")
                    (t / n).write_text(was + "\n// a mend", encoding="utf-8")
                    self.assertNotEqual(portal.rules(), mark, n)
                    (t / n).write_bytes(was.replace("\n", "\r\n").encode("utf-8"))      # a checkout with other line ends is the same rules
                    self.assertEqual(portal.rules(), mark, n)
                    (t / n).write_text(was, encoding="utf-8")


if __name__ == "__main__":
    unittest.main()
