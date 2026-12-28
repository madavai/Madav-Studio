"""A tile's place on a dashboard as values (plan step U4 of docs/plan-editor.md; the owner's observations 90, 91 and 108).

Where a tile stands in pixels and where a box lands (whole columns and rows with "Snap to columns" on, a quarter of each off), what
a moved tile lands on (tiles never lie on each other), an arrow's step and rows or canvas are rules of values in one part of the KPI
engine, templates/views/lib/widgets/places.js (PORTAL.places), which names no page and no screen; where a tile lines up is the canvas's
one rule, PORTAL.canvas.snap. tools/check-places.mjs reads both parts alone, in Node; this holds that it passes, and that the engine and
the editing screen ask them instead of deciding again."""
import os
import shutil
import subprocess
import unittest

from engine import parts

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class Places(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rules_of_placing_are_values(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-places.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)

    def test_the_engine_asks_the_one_rule(self):
        self.assertIn("places.js", parts.names("views/lib/widgets.js"))
        eng = parts.read("views/lib/widgets.js")
        grab = eng.split("function grab(")[1].split("\n  }\n")[0]
        self.assertIn("PORTAL.canvas.snap(", grab, "a tile is lined up by the canvas's one rule")
        self.assertIn("PL.at(", grab, "and lands where the rule of places says")
        self.assertIn("PL.settle(", eng.split("function place(")[1].split("\n  }\n")[0], "what a moved tile lands on moves down by the rule")
        self.assertIn("function atOf(a) { return PL.clean(a); }", eng)
        ed = parts.read("editor.js")
        self.assertIn('key: "d.lay"', ed, "rows or canvas is a row of the dashboard's panel")
        self.assertIn('"Snap to columns"', ed)
        self.assertIn("O_DASH.api.nudge(", ed)
        with open(os.path.join(ROOT, "templates", "shell", "bar.js"), encoding="utf-8") as f:
            self.assertNotIn("portal-lay", f.read(), "rows or canvas is no longer in the top bar")


if __name__ == "__main__":
    unittest.main()
