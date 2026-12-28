"""A presentation's own sections (templates/decksecs.js, plan step NF4; observation 150, fault 12): the pure rules checked against a
stand-in browser by tools/check-decksecs.mjs, kept with the presentation by the one rule that cleans it, and asked by the strip and
the slide panel. Needs Node for the first check; skipped without it."""
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


class DeckSections(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rules(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-decksecs.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("All checks passed", run.stdout)

    def test_kept_by_the_presentations_one_cleaner(self):
        decks = read("templates", "shell", "decks.js")
        self.assertIn("PORTAL.decksecs.clean(", decks)
        self.assertIn("/*@include decksecs.js*/", read("templates", "shell.html"))

    def test_the_screen_only_asks(self):
        for part in ("screen.js", "ends.js"):
            src = read("templates", "editor", part)
            self.assertIn("ops.section(", src, part)


if __name__ == "__main__":
    unittest.main()
