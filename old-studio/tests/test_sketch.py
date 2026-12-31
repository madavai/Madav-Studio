"""Sketch to slide (plan step F17 of docs/plan-editor.md, section 22; the owner's observation 163, second round).

One rule, templates/sketch.js; tools/check-sketch.mjs checks it in Node. This holds that it passes, that the page carries the rule, that
the editing screen asks it for a slide and a dashboard alike (the tool beside Freeform and Scribble, the gesture, the keys, a tile to
draw in), and that the core table switches it."""
import json
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


class Sketch(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rule(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-sketch.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)

    def test_carried_and_asked(self):
        self.assertIn("/*@include sketch.js*/", read("templates", "shell.html"))
        ed = os.path.join("templates", "editor")
        self.assertIn("sketch.js", read(ed, "parts.txt"))
        part = read(ed, "sketch.js")
        for name in ("function skOn()", "function skMake()", "function skTile(", "P.sketch.read(", "coreOn(\"sketch\")"):
            self.assertIn(name, part)
        self.assertNotIn("\n    var ", part, "a var of the part's own is never set: it stands after the editor's return")
        self.assertIn('E.preset === "sketch"', read(ed, "gestures.js"))
        self.assertIn("skMake(); return; }", read(ed, "steps.js"))
        self.assertIn('["sketch", "Sketch to slide"', read(ed, "insert.js"))
        self.assertIn('if (dp === "sketch") skArm();', read(ed, "dashtable.js"))

    def test_the_switch(self):
        core = json.loads(read("..", "packages", "ground-switchboard", "src", "register-table.json"))["core"]["rows"]
        row = [r for r in core if r["id"] == "sketch"]
        self.assertEqual(len(row), 1)
        self.assertEqual((row[0]["slides"], row[0]["dashboards"]), ("on", "on"))
        self.assertEqual(row[0]["caps"], ["deck:sketch", "dash:sketch"])


if __name__ == "__main__":
    unittest.main()
