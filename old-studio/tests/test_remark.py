"""The story finds itself and the real world feeds the slide (plan rows AL4 and AL8 of docs/plan-editor.md, section 17; group SC-G).

One pure rule, templates/remark.js; tools/check-remark.mjs checks it in Node with the canvas's one step rule and the steps made by a rule.
This holds that it passes, that the page carries it, that the editing screen, a slide read and a dashboard opened ask it, that the clock is
three drivers of the motion engine and a kind of live figure, and that both are rows of the core engine's table on both surfaces."""
import json
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


class Remark(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rule(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-remark.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)

    def test_carried_and_asked(self):
        self.assertIn("/*@include remark.js*/", read("templates", "shell.html"))
        ed = read("templates", "editor", "stepsby.js")
        for name in ("function sbByFigs(", "RM.stage(", "RM.steps(", 'by === "rem"'):
            self.assertIn(name, ed)
        self.assertIn("RM.stage(", read("templates", "views", "lib", "slide.js"))
        kpi = read("templates", "views", "lib", "widgets", "kpi.js")
        self.assertIn("function remStage(", kpi)
        self.assertIn("remFigs: function", read("templates", "views", "lib", "widgets", "hand.js"))
        self.assertIn('o.by === "rem"', read("templates", "canvas", "objects.js"))
        self.assertIn('"rs"', read("templates", "views", "lib", "widgets", "dsteps.js"))

    def test_the_clock(self):
        mo = read("templates", "motion.js")
        for name in ('"clock-min", "clock-day", "clock-year"', "function clockK(", 'm.by.d === "clock"'):
            self.assertIn(name, mo)
        self.assertIn("drive.now = wall()", read("templates", "canvas", "moving.js"))
        figs = read("templates", "figs.js")
        self.assertIn("function clock(", figs)
        self.assertLess(figs.index("function clock("), figs.index("// the one impure rule"))
        self.assertIn("function figClock(", read("templates", "editor", "figin.js"))

    def test_two_switches(self):
        core = json.loads(read("..", "packages", "ground-switchboard", "src", "register-table.json"))["core"]["rows"]
        for rid in ("remark", "clock"):
            row = [r for r in core if r["id"] == rid]
            self.assertEqual(len(row), 1)
            self.assertEqual((row[0]["slides"], row[0]["dashboards"]), ("on", "on"))


if __name__ == "__main__":
    unittest.main()
