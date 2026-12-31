"""A dashboard you dive into (group FR-O: plan row F24).

One rule, templates/dive.js; tools/check-dive.mjs checks its pure rules in Node. This holds that it passes, that the page carries the
rule, that a dashboard and a slide lend it (`_cvDive`) and watch for the double click, that the show asks it, and that it is one row of
the core engine's table on both surfaces."""
import json
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


class Dive(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rule(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-dive.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)

    def test_lent_and_asked(self):
        self.assertIn("/*@include dive.js*/", read("templates", "shell.html"))
        self.assertIn('id: "wg-dive"', read("templates", "views", "lib", "widgets", "heads.js"))
        reading = read("templates", "views", "lib", "widgets", "reading.js")
        self.assertIn("root.host._cvDive = function", reading)
        self.assertIn("PORTAL.dive.watch(root", reading)
        slide = read("templates", "views", "lib", "slide.js")
        self.assertIn("host._cvDive = function", slide)
        self.assertIn("PORTAL.dive.watch(root", slide)
        see = read("templates", "present", "see.js")
        self.assertIn('id: "pz-dive"', see)
        self.assertIn("PORTAL.dive.shut()", see)

    def test_the_stage_wears_the_view_look(self):
        dive = read("templates", "dive.js")
        self.assertIn('document.getElementById("css-portal")', dive)
        self.assertIn(".dvs-card{", read("templates", "styles", "portal.css"))
        self.assertIn(".dvs{position:fixed", read("templates", "shell.css"))

    def test_the_core_row(self):
        reg = json.loads(read("..", "packages", "ground-switchboard", "src", "register-table.json"))
        row = [r for r in reg["core"]["rows"] if r["id"] == "dive"][0]
        self.assertEqual((row["slides"], row["dashboards"]), ("on", "on"))
        self.assertEqual(row["caps"], ["deck:dive", "dash:dive"])


if __name__ == "__main__":
    unittest.main()
