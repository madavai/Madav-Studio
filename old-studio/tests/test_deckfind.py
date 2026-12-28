"""Find and replace through a presentation (step PS1, docs/briefs/PS1.md; the point P37 of tests/points.json).

The app's one find bar (PORTAL.findbar) is asked for a whole presentation by templates/deckfind.js, whose rules are pure.
tools/check-deckfind.mjs checks them in Node. This holds that it passes, that no second bar was made and that what is replaced is one
step of the page of slides' Undo."""
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


class DeckFind(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rules(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-deckfind.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)

    def test_the_one_bar(self):
        s = read("templates", "deckfind.js")
        self.assertIn("P.findbar({", s)
        self.assertNotIn('createElement("input")', s)
        self.assertIn("slides.words(", s)
        self.assertIn("histDo(ctx, take", read("templates", "shell", "decks.js"))


if __name__ == "__main__":
    unittest.main()
