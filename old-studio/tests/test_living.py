"""A living sentence (plan step TD1 of docs/plan-editor.md, section 17).

One rule, templates/living.js; tools/check-living.mjs checks its pure rules in Node. This holds that it passes, that the page carries the rule,
that the drawing asks it, and that the editing screen offers it, switched by the core engine's row `lvs`."""
import json
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


class Living(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rule(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-living.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)

    def test_carried_and_asked(self):
        self.assertIn('/*@include living.js*/', read("templates", "shell.html"))
        here = read("templates", "canvas", "renderer.js") + read("templates", "views", "lib", "slide.js")
        self.assertIn("LV.wire(n, q.lv", here)
        self.assertIn("function lvPut(", read("templates", *"editor/living.js".split("/")))

    def test_one_switch(self):
        core = json.loads(read("..", "packages", "ground-switchboard", "src", "register-table.json"))["core"]["rows"]
        row = [r for r in core if r["id"] == "lvs"]
        self.assertEqual(len(row), 1)
        self.assertEqual((row[0]["slides"], row[0]["dashboards"]), ("on", "on"))


if __name__ == "__main__":
    unittest.main()
