"""The steps made by a rule: the script is the steps, the arrows are the steps (plan steps TD2 and TD5 of docs/plan-editor.md, section 22).

One pure rule, templates/stepby.js; tools/check-stepby.mjs checks it in Node with the phrase box's reader and the canvas's one step rule. This
holds that it passes, that the page carries the rule, that the editing screen asks it for a slide and a dashboard alike, and that each way is a
row of the core engine's table, on both surfaces."""
import json
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


class StepBy(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rule(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-stepby.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)

    def test_carried_and_asked(self):
        self.assertIn("/*@include stepby.js*/", read("templates", "shell.html"))
        ed = read("templates", "editor", "stepsby.js")
        for name in ("function sbByMake(", "SB.script(", "SB.arrows(", "SB.put(", "stepEdit("):
            self.assertIn(name, ed)
        self.assertIn("stepsby.js", read("templates", "editor", "parts.txt"))
        self.assertIn("sbByTidy();", read("templates", "editor", "head.js"))
        self.assertIn('o.by === "say" || o.by === "arrows"', read("templates", "canvas", "objects.js"))
        self.assertIn('"by"', read("templates", "views", "lib", "widgets", "dsteps.js"))

    def test_two_switches(self):
        core = json.loads(read("..", "packages", "ground-switchboard", "src", "register-table.json"))["core"]["rows"]
        for rid in ("script", "arrows"):
            row = [r for r in core if r["id"] == rid]
            self.assertEqual(len(row), 1)
            self.assertEqual((row[0]["slides"], row[0]["dashboards"]), ("on", "on"))


if __name__ == "__main__":
    unittest.main()
