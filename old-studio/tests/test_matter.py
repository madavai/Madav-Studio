"""Depth, weight and material (group FR-I: plan rows F15, AL1, AL2, BL1 and BL8).

One rule, templates/matter.js; tools/check-matter.mjs checks its pure rules in Node. This holds that it passes, that the page carries
the rule, that a slide's thing and chart and a dashboard's tile ask it, that a look keeps a height and a material, that the editing
screen offers its three cards, that a file writes the shadow, and that each is one row of the core engine's table on both surfaces."""
import json
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


class Matter(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rule(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-matter.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)

    def test_carried_and_asked(self):
        self.assertIn("/*@include matter.js*/", read("templates", "shell.html"))
        model = read("templates", "canvas", "model.js")
        self.assertIn("hz: [0, 5]", model)
        self.assertIn('mat: ["glass", "paper", "neon"]', model)
        renderer = read("templates", "canvas", "renderer.js")
        self.assertIn("MTR.lay(got", renderer)
        self.assertIn("MT0.dress(node, q.f", renderer)
        self.assertIn("G.PORTAL.matter.watch(root", renderer)
        reading = read("templates", "views", "lib", "widgets", "reading.js")
        self.assertIn("PORTAL.matter.lay(node", reading)
        self.assertIn("PORTAL.matter.dress(node, it.fx", reading)
        self.assertIn("mtPut: function", read("templates", "views", "lib", "widgets", "hand.js"))
        self.assertIn("PORTAL.matter.flat(f)", read("templates", "deckfile.js"))
        editor = read("templates", "editor", "matter.js")
        for fn in ("function mtrSec(", "function depthSec(", "function matlSec("):
            self.assertIn(fn, editor)
        self.assertNotRegex(editor, r"(?m)^    var ")      # a part's own `var` after the editor's `return api` is never set
        self.assertIn("matter.js", read("templates", "editor", "parts.txt"))

    def test_one_row_each(self):
        reg = json.loads(read("..", "packages", "ground-switchboard", "src", "register-table.json"))
        core = reg["core"]["rows"]
        for rid in ("depth", "matter", "weight", "liquid", "walk"):
            row = [r for r in core if r["id"] == rid]
            self.assertEqual(len(row), 1, rid)
            self.assertEqual((row[0]["slides"], row[0]["dashboards"]), ("on", "on"), rid)
            self.assertEqual(row[0]["caps"], ["deck:" + rid, "dash:" + rid], rid)


if __name__ == "__main__":
    unittest.main()
