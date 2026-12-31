"""A board to decide at (plan step TD6 of docs/plan-editor.md, section 17; the owner's observation 176, T6).

One rule, templates/board.js; tools/check-board.mjs checks it in Node. This holds that it passes, that the page carries the rule, that the
engine draws it on both surfaces (one code), that it is kept in this browser and never in the shared store, and that the core table
switches it."""
import json
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


class Board(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rule(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-board.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)

    def test_carried_and_drawn(self):
        self.assertIn("/*@include board.js*/", read("templates", "shell.html"))
        forms = read("templates", "views", "lib", "widgets", "forms.js")
        for name in ("function boardForm(", '"portal.boards"', 'coreOk("board")', "B.figs(", "B.decision("):
            self.assertIn(name, forms)
        self.assertIn("boardForm(def, id, q)", read("templates", "views", "lib", "widgets", "kpi.js"))
        self.assertNotIn("portal.boards", read("functions", "api", "store.js"))

    def test_the_switch(self):
        core = json.loads(read("..", "packages", "ground-switchboard", "src", "register-table.json"))["core"]["rows"]
        row = [r for r in core if r["id"] == "board"]
        self.assertEqual(len(row), 1)
        self.assertEqual((row[0]["slides"], row[0]["dashboards"]), ("on", "on"))


if __name__ == "__main__":
    unittest.main()
