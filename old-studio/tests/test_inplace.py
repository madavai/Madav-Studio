"""One way to rename: every name typed where it stands (step EN4, observation 459, "Type in place").

One rule, templates/inplace.js (`PORTAL.inplace`); tools/check-inplace.mjs checks it against a stand-in page. That no script makes a
field of its own for a name is held by the core engine's guard (tests/test_core_engine.py). This holds that the rule passes, that every
place asks it, that what the places had before is gone, and that its words are said in three languages."""
import os
import re
import shutil
import subprocess
import unittest
from tests import moved

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# the places that name a thing, and how many times each asks the rule (the editing screen four times: the name of a built-in page's tile,
# typed in its strip, left with step CL8)
PLACES = {"views/home.js": 1, "present/deck.js": 1, "editor/steps.js": 1, "editor/gestures.js": 1, "editor/screen.js": 4, "editor/looks.js": 1,
          "views/lib/widgets/svpanel.js": 1, "views/lib/widgets/kpi.js": 2, "shell/themes.js": 1, "icons.js": 1}


def read(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


class InPlace(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rule(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-inplace.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)

    def test_every_place_asks_it(self):
        for f, n in PLACES.items():
            self.assertEqual(len(re.findall(r"\binplace\.(?:edit|field)\(", read("templates", *f.split("/")) + (read("templates", "keeping-app-alone.js") + read("templates", "icons-unpacking.js") if f == "icons.js" else moved.left() if f == "shell/themes.js" else ""))), n, f)

    def test_what_was_there_is_gone(self):
        self.assertNotIn("fa-typing", read("templates", "views", "home.js") + read("templates", "styles", "portal.css"))
        self.assertNotIn("fd-rn", read("templates", "views", "home.js") + read("templates", "styles", "portal.css"))
        decks = read("templates", "shell", "decks.js")      # (the window of a built-in page's tile, `docRename`, left with the pages: step CL8)
        self.assertNotIn("docRename", decks)
        self.assertNotIn("PORTAL.win.open", decks[decks.index("function dkRename("):decks.index("function dkRename(") + 400], "a presentation is named on its tile, never in a window")

    def test_said_in_three_languages(self):
        words = read("templates", "shell", "languages.js")
        for w in ("A name cannot be empty.", "The Name field in its panel gives back its place name.", "The Title in its panel gives back its own.", "Change the name", "This name cannot be changed in this copy."):
            self.assertRegex(words, re.escape('["%s", "' % w) + r'[^"]+", "[^"]+"\]')


if __name__ == "__main__":
    unittest.main()
