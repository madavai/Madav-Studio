"""A story that forks, steps with a condition on the data, controllers wired by a formula (group SC-I: plan rows FX3, FX4, FX6).

Two rules, templates/forks.js and templates/wired.js; tools/check-forks.mjs and tools/check-wired.mjs check them in Node. This holds that
they pass, that the page carries both, that the strip's cleaning, the one drawer, the one player, the one mover and the file ask them, that
the editing screen offers their rows on both surfaces through the steps' one adapter and the controller's one card, and that each is one
row of the core engine's table."""
import json
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


class Forks(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rules(self):
        for tool in ("check-forks.mjs", "check-wired.mjs"):
            run = subprocess.run(["node", os.path.join(ROOT, "tools", tool)], capture_output=True, text=True, cwd=ROOT)
            self.assertEqual(run.returncode, 0, tool + "\n" + run.stdout + run.stderr)
            self.assertIn("all passed", run.stdout)

    def test_carried_and_asked(self):
        shell = read("templates", "shell.html")
        self.assertIn("/*@include forks.js*/", shell)
        self.assertIn("/*@include wired.js*/", shell)
        obj = read("templates", "canvas", "objects.js")
        self.assertIn("FK0.whClean(s.wh", obj)
        self.assertIn("FK1.fkClean(s.fk", obj)
        self.assertIn('"wh", "fk", "nx"', read("templates", "stepby.js"))
        self.assertIn("W.clean(o.wf", read("templates", "motion.js"))
        ren = read("templates", "canvas", "renderer.js")
        self.assertIn("FKS.skipped(sts, FGS.val)", ren)
        self.assertIn('data-fk', ren)
        guides = read("templates", "canvas", "guides.js")
        for name in ("function nextOf(", "function choices(", "FK.off(", "skip: skip"):
            self.assertIn(name, guides)
        self.assertIn("W.follow(cs, id, at, CV.tcalc)", read("templates", "canvas", "moving.js"))
        self.assertIn("if (isObj(ob.wf)) q.wf = ob.wf", read("templates", "views", "lib", "widgets", "dctl.js"))
        self.assertIn("all: { v: num(qa.total), s: wr(qa.total) }", read("templates", "views", "lib", "widgets", "reading.js"))      # the figure and its words; its colour by a KPI's ranges left the code with step CL7
        self.assertIn("val: val", read("templates", "figs.js"))
        self.assertIn("forks.js", read("templates", "editor", "parts.txt"))
        ed = read("templates", "editor", "forks.js")
        for name in ("function fkSec(", "function fkChoices(", "function fkFigMenu(", "function wfRows(", "function wfSync("):
            self.assertIn(name, ed)
        self.assertNotRegex(ed, r"(?m)^    var ")          # no var of its own after the screen's return api
        self.assertIn("fkSec(),", read("templates", "editor", "steps.js"))
        self.assertIn(".concat(wfRows())", read("templates", "editor", "motion.js"))
        exp = read("templates", "present", "export.js")
        self.assertIn("function heldOf(", exp)
        self.assertIn('"zfk-"', exp)

    def test_one_row_each(self):
        core = json.loads(read("..", "packages", "ground-switchboard", "src", "register-table.json"))["core"]["rows"]
        for rid in ("fork", "stepif", "wired"):
            row = [r for r in core if r["id"] == rid]
            self.assertEqual(len(row), 1, rid)
            self.assertEqual((row[0]["slides"], row[0]["dashboards"]), ("on", "on"), rid)


if __name__ == "__main__":
    unittest.main()
