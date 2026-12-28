"""The panel's rows in a window and its grids of tiles (step EN8; templates/panel.js, `PORTAL.panel.rows`), checked in a browser by
tools/check-panel.mjs with a caller of its own, and that every window of rows asks the panel for them."""
import os
import subprocess
import unittest

from engine import parts
from tests.test_chooser import ROOT, browser


class PanelRows(unittest.TestCase):
    @unittest.skipUnless(browser(), "no browser to build the rows in")
    def test_a_caller_of_its_own(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-panel.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)

    def test_every_window_of_rows_asks_the_panel(self):
        for f in ("chooser.js", "icons.js", "bringin.js", "anywhere.js", "present/deck.js", "present/shapes.js", "editor/drawing.js", "shell/decks.js",
                  "shell/documents.js", "shell/templates.js"):
            self.assertIn("panel.rows(", parts.read(f), f)


if __name__ == "__main__":
    unittest.main()
