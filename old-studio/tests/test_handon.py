"""A dashboard handed on (step HD1 of the ten; the owner's points B76, B77, B78 and B81): one rule cuts a tab into pages for the show, a
downloaded file's Present, the slides made from it and its print, and the sheets of its spreadsheet file have names a sheet may carry, none
twice, at 166 tiles too. tools/check-handon.mjs reads both rules alone, in Node; this holds that it passes, and that there is one rule."""
import os
import shutil
import subprocess
import unittest

from engine import parts
from tests import moved

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*names):
    with open(os.path.join(ROOT, "templates", *names), encoding="utf-8") as f:
        return f.read()


class HandOn(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rules(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-handon.mjs")], capture_output=True, text=True, encoding="utf-8", cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("All checks passed", run.stdout)

    def test_one_rule_cuts_a_tab(self):
        show = parts.read("present.js")
        self.assertIn("PORTAL.dashfit.tour(", show, "the show, the slides and the print ask the one tour")
        self.assertIn(".tour(", read("viewer.js"), "a downloaded file's Present too")
        for name, text in (("present", show), ("viewer", read("viewer.js")), ("shell", moved.shell())):
            self.assertNotIn("dashfit.pages(", text, name + " cuts no tab itself: `tour` does")

    def test_one_function_makes_a_tile_a_picture(self):
        self.assertIn("S.tilePicture = ", parts.read("present.js"))
        self.assertIn("PORTAL.shell.tilePicture(", read("views", "lib", "widgets", "heads.js"))


if __name__ == "__main__":
    unittest.main()
