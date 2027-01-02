"""A tile that lives anywhere (group FR-S: plan row F31).

One rule, templates/anywhere.js; tools/check-anywhere.mjs checks its pure rules in Node. This holds that it passes, that the page carries
the rule and shows a tile alone when its address asks, that a dashboard's tile (its three dots) and the Chart card of a slide's chart and
a dashboard's tile offer it by one code, and that it is one row of the core engine's table."""
import json
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


class Anywhere(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rule(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-anywhere.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)

    def test_carried_and_asked(self):
        self.assertIn("/*@include anywhere.js*/", read("templates", "shell.html"))
        rule = read("templates", "anywhere.js") + read("..", "packages", "ground-links", "src", "anywhere-description-cleaned-written.ts")
        self.assertIn("P.farNode(", rule)                     # the engine's one drawer, never a second one
        self.assertNotIn("innerHTML", rule)                   # values in, never markup
        self.assertIn('html[data-anywhere] body > *:not(#aw-host)', read("templates", "shell.css"))
        heads = read("templates", "views", "lib", "widgets", "heads.js")
        self.assertIn("function webOf(", heads)
        self.assertIn('k === "web"', heads)
        self.assertIn('on.web = !pres && !!t.web && allowed("anywhere", t.where)', read("templates", "views", "lib", "widgets", "chead.js"))
        self.assertIn("function awRows(", read("templates", "editor", "pane.js"))
        for f in ("dashpanel.js", "drawing.js"):
            self.assertIn("web: function ()", read("templates", "editor", f))
        row = [r for r in json.loads(read("..", "packages", "ground-switchboard", "src", "register-table.json"))["core"]["rows"] if r["id"] == "anywhere"]
        self.assertEqual(len(row), 1)
        self.assertEqual(row[0]["caps"], ["deck:anywhere", "dash:anywhere"])
