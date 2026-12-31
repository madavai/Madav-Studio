"""A handle on the chart, the chart that steers, a pour between marks (plan steps CT4, CT7, TD3 of docs/plan-editor.md, section 17).

One rule, templates/handle.js; tools/check-handle.mjs checks it in Node. This holds that it passes, that the page carries the rule, that
the engine's drawing asks it on both surfaces (one code: columns and bars of the KPI engine), and that the core table switches it."""
import json
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


class Handle(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rule(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-handle.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)

    def test_carried_and_asked(self):
        self.assertIn("/*@include handle.js*/", read("templates", "shell.html"))
        forms = read("templates", "views", "lib", "widgets", "forms.js")
        for name in ("function hdBind(", "function steerBind(", "PORTAL.handle.pour(", "PORTAL.handle.says(", 'coreOk("pour")', 'coreOk("handle")', 'coreOk("steer")'):
            self.assertIn(name.replace("PORTAL.handle.pour(", "H0.pour("), forms)
        self.assertIn("steered: steered,", read("templates", "views", "lib", "widgets", "lines.js"))
        self.assertIn("ask.steered(def, rows)", read("..", "packages", "ground-counting", "src", "lines-let-through-sums.ts"))
        self.assertIn("hdFigs(def, q)", read("templates", "views", "lib", "widgets", "kpi.js"))
        self.assertIn('"portal.plans"', forms)

    def test_three_switches(self):
        core = json.loads(read("..", "packages", "ground-switchboard", "src", "register-table.json"))["core"]["rows"]
        for rid in ("handle", "steer", "pour"):
            row = [r for r in core if r["id"] == rid]
            self.assertEqual(len(row), 1, rid)
            self.assertEqual((row[0]["slides"], row[0]["dashboards"]), ("on", "on"))


if __name__ == "__main__":
    unittest.main()
