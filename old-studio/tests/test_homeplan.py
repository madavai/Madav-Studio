"""The home's pure rules (plan step U15 of docs/plan-editor.md; the owner's observations 121, 128 and 129): which tiles show and in what
order with nothing fixed, a tile switched off and moved, a block's look on a home tile and the count up of a figure. The rules are
templates/homeplan.js (PORTAL.homeplan), which names no page and no screen; tools/check-homeplan.mjs reads them alone, in Node. This
holds that it passes and that the home and the window "Arrange Home Page" ask them, and that the old Folders window is gone."""
import os
import shutil
import subprocess
import unittest

from engine import parts
from tests import moved

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class HomePlan(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rules_are_values(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-homeplan.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)

    def test_every_place_asks_the_one_rule(self):
        home = parts.read("views/home.js")
        for ask in ("HPL.tiles(", "HPL.turn(", "HPL.move(", 'HPL.look("far")', "HPL.count(", "HPL.at("):
            self.assertIn(ask, home)
        shell = parts.read("shell.js")
        self.assertIn('eyesOpen({ title: "Arrange Home Page"', shell)      # the one eye list since plan step U15d
        self.assertIn("PORTAL.shell.arrange", shell)
        with open(os.path.join(ROOT, "templates", "shell.html"), encoding="utf-8") as f:
            self.assertIn("/*@include homeplan.js*/", f.read())

    def test_the_folders_window_is_gone(self):
        """Its new section, "Your slides and pages" and the hidden pages' Put back are deleted from its code (observation 121, "Out, still
        reachable"); "Manage" left the folder row."""
        shell, home = moved.shell(), parts.read("views/home.js")
        for gone in ("secOpen", "sx-new-name", "Your slides and pages", "sx-off", "PORTAL.shell.sections"):
            self.assertNotIn(gone, shell)
        for gone in ("docs-folders", "fd-manage", "PORTAL.shell.sections"):
            self.assertNotIn(gone, home)


if __name__ == "__main__":
    unittest.main()
