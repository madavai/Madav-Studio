"""The layouts of a slide (step SL1, observation 494: "Keep slide layouts"): one table, templates/layouts.js (`PORTAL.layouts`), read alone with the
page's canvas by tools/check-layouts.mjs; the card is the one chooser's, its places the canvas's own. That the card works on the page is the
walk's block "SL1" and the points P12 and P13."""
import shutil
import subprocess
import unittest
from pathlib import Path
from engine import parts
from tests import moved

ROOT = Path(__file__).resolve().parent.parent


class Layouts(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rules(self):
        run = subprocess.run(["node", str(ROOT / "tools" / "check-layouts.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)

    def test_one_card_and_one_rule(self):
        js, shell, page = parts.read("layouts.js"), moved.shell(), (ROOT / "templates" / "shell.html").read_text(encoding="utf-8")
        self.assertIn("P.chooser.open({ id: \"lay-win\"", js)
        self.assertIn("C().mini(", js)
        self.assertNotIn("Blank slide", shell)                                 # the ways the card took over are gone from the New screen
        self.assertNotIn("Empty white slide", shell)
        self.assertLess(page.index('id="shell-panel"'), page.index('id="shell-layouts"'))      # after the shell, with the panel and the chooser it stands on
        self.assertIn('<script id="shell-layouts">', page)                     # no `data-part`: a downloaded file holds slides, never a layout


if __name__ == "__main__":
    unittest.main()
