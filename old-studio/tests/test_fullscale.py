"""The scale of a page in full screen (templates/fullscale.js, plan step U15e): the page takes the screen's whole width, enlarged on a
large screen, never below a laptop's size, with a ceiling; checked against a stand-in browser by tools/check-fullscale.mjs. Needs Node;
skipped without it."""
import os
import shutil
import subprocess
import unittest
from tests import moved

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class FullScale(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_full_screen_is_readable_on_any_screen(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-fullscale.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("All checks passed", run.stdout)

    def test_full_screen_asks_the_rule(self):
        with open(os.path.join(ROOT, "templates", "shell", "views.js"), encoding="utf-8") as f:
            views = f.read()
        self.assertIn("PORTAL.fullscale.scale(", views)
        self.assertNotIn("the whole page on one screen", (views + moved.left()).lower())
        with open(os.path.join(ROOT, "templates", "shell.html"), encoding="utf-8") as f:
            self.assertIn("/*@include fullscale.js*/", f.read())


if __name__ == "__main__":
    unittest.main()
