"""A lens you drag (group FR-O: plan rows F22 and FX2).

One rule, templates/glass.js; tools/check-glass.mjs checks its pure rules in Node. This holds that it passes, that the page carries the
rule, that a dashboard and a slide lend it (`_cvGlass`) and watch their charts, that the show asks it, and that it is one row of the core
engine's table on both surfaces."""
import json
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


class Glass(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rule(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-glass.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)

    def test_lent_and_asked(self):
        self.assertIn("/*@include glass.js*/", read("templates", "shell.html"))
        self.assertIn("function seeLend()", read("templates", "views", "lib", "widgets", "kpi.js"))
        self.assertIn('id: "wg-glass"', read("templates", "views", "lib", "widgets", "heads.js"))
        reading = read("templates", "views", "lib", "widgets", "reading.js")
        self.assertIn("root.host._cvGlass = function", reading)
        self.assertIn("PORTAL.glass.watch(grid", reading)
        slide = read("templates", "views", "lib", "slide.js")
        self.assertIn("host._cvGlass = function", slide)
        self.assertIn("PORTAL.glass.watch(layer", slide)
        self.assertIn("see.js", read("templates", "present", "parts.txt"))
        show = read("templates", "present", "show.js")
        self.assertIn("seeButtons()", show)
        self.assertIn("seeEnd();", show)

    def test_one_look_in_both_stylesheets(self):
        for sheet in (read("templates", "shell.css"), read("templates", "styles", "portal.css")):
            for rule in (".gl-layer{", ".gl-ring{", ".gl-say{"):
                self.assertIn(rule, sheet)

    def test_the_core_row(self):
        reg = json.loads(read("templates", "register.json"))
        row = [r for r in json.loads(read("..", "packages", "ground-switchboard", "src", "register-table.json"))["core"]["rows"] if r["id"] == "glass"][0]
        self.assertEqual((row["slides"], row["dashboards"]), ("on", "on"))
        self.assertEqual(row["caps"], ["deck:glass", "dash:glass"])
        ids = [c["id"] for c in reg["caps"]]
        self.assertIn("deck:glass", ids)
        self.assertIn("dash:glass", ids)


if __name__ == "__main__":
    unittest.main()
