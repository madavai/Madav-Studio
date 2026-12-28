"""When a thing appears (step PS1, docs/briefs/PS1.md; the points P69, P70 and P71 of tests/points.json).

One pure rule of the canvas, PORTAL.canvas.appears (templates/canvas/appears.js): With the slide, On the next press, After the one
before and Point by point written as ordinary steps of the slide, kept out of sight where it has no strip. tools/check-appears.mjs
checks it in Node, and that a presentation file carries it. This holds that it passes, that the rule is a part of the canvas, and
that the editing screen asks it and writes no step of its own."""
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


class Appears(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rule(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-appears.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)

    def test_a_part_of_the_canvas(self):
        parts = read("templates", "canvas", "parts.txt")
        self.assertLess(parts.index("appears.js"), parts.index("guides.js"))

    def test_the_screen_asks_the_rule(self):
        s = read("templates", "editor", "appear.js")
        self.assertIn("C.appears.set(", s)
        self.assertIn("C.appears.points(", s)
        self.assertNotIn("steps.push(", s)

    def test_one_count(self):
        """The numbers of a presentation's slides are counted once (P27): no other file adds the cover up."""
        self.assertIn("function slCount(", read("templates", "shell", "decks.js"))
        for f in ("pages.js", "mode.js", "pview.js"):
            self.assertIn("shownNo()", read("templates", "present", f), f)


if __name__ == "__main__":
    unittest.main()
