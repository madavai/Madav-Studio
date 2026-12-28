"""A diagram grown from a shape (plan step SH5 of docs/plan-editor.md, section 17; the owner's observations 172 and 216: "Grow a
diagram from a shape"; "Next free place"; "On every chosen shape"; "Half the shape's size").

One pure rule of the canvas, PORTAL.canvas.grow (templates/canvas/grow.js): the free sides of a shape, the site a line leaves from on
a side, and where the next shape stands. tools/check-grow.mjs checks it in Node. This holds that it passes, that the rule is a part
of the canvas, and that the editing screen asks it and lays the connector by the one joining rule (no rule of its own)."""
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


class Grow(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rule(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-grow.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)

    def test_a_part_of_the_canvas(self):
        self.assertIn("grow.js", read("templates", "canvas", "parts.txt"))
        self.assertIn("G.PORTAL.canvas.grow = grow;", read("templates", "canvas", "grow.js"))

    def test_the_screen_asks_the_rule(self):
        s = read("templates", "editor", "shapes.js")
        self.assertIn('C.grow({ op: "place"', s)
        self.assertIn('C.grow({ op: "sides"', s)
        self.assertNotIn("function growPlace(", s)


if __name__ == "__main__":
    unittest.main()
