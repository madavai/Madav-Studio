"""A chart's months as steps, a step that waits for a guess, record my pace (group SC-H: plan rows ST5, ST9, ST8).

One rule, templates/steptime.js; tools/check-steptime.mjs checks it in Node. This holds that it passes, that the page carries the rule,
that the strip's cleaning, the one drawer and the one player ask it, that the editing screen offers its rows on both surfaces through the
steps' one adapter, that a presentation file writes the rehearsed timings, and that each is one row of the core engine's table."""
import json
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


class Steptime(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rule(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-steptime.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)

    def test_carried_and_asked(self):
        self.assertIn("/*@include steptime.js*/", read("templates", "shell.html"))
        obj = read("templates", "canvas", "objects.js")
        self.assertIn('o.by === "months"', obj)
        self.assertIn("stepTime.wtClean(s.wt)", obj)
        self.assertIn("on(o.rp)", obj)
        self.assertIn('"mc", "rp", "r0"', read("templates", "views", "lib", "widgets", "dsteps.js"))
        self.assertIn('data-wt', read("templates", "canvas", "renderer.js"))
        guides = read("templates", "canvas", "guides.js")
        self.assertIn("function blocked(to)", guides)
        self.assertIn("ST.waits(", guides)
        self.assertIn("steptime.js", read("templates", "editor", "parts.txt"))
        ed = read("templates", "editor", "steptime.js")
        for name in ("function stTMonths(", "function stTWaitRows(", "function stTPaceGo("):
            self.assertIn(name, ed)
        self.assertNotRegex(ed, r"(?m)^    var ")          # no var of its own after the screen's return api
        self.assertIn("stTMonths(q)", read("templates", "editor", "stepsby.js"))
        self.assertIn("entDelay", read("templates", "deckfile.js"))
        self.assertIn("function advOn(", read("templates", "present", "export.js"))

    def test_one_row_each(self):
        core = json.loads(read("..", "packages", "ground-switchboard", "src", "register-table.json"))["core"]["rows"]
        for rid in ("msteps", "guess", "pace"):
            row = [r for r in core if r["id"] == rid]
            self.assertEqual(len(row), 1, rid)
            self.assertEqual((row[0]["slides"], row[0]["dashboards"]), ("on", "on"), rid)


if __name__ == "__main__":
    unittest.main()
