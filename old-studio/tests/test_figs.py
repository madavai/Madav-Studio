"""Live figures in sentences (plan step Y1 of docs/plan-editor.md, section 17; the owner's observation 95, idea B, and observation 158:
"Any dashboard's").

One rule, PORTAL.figs (templates/figs.js): a figure in the words is a run that keeps its page and its KPI's description (`fg`), read
live by that page's engine under that page's filters. tools/check-figs.mjs checks the pure rules in Node. This holds that it passes,
that the page carries the rule, that the canvas's run cleaner and renderer ask it, and that the editing screen offers it once for a
slide and a dashboard, switched by the core engine's row `figin`."""
import json
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


class Figs(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rule(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-figs.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)

    def test_carried_and_asked(self):
        self.assertIn('<script id="shell-figs" data-part>\n/*@include figs.js*/', read("templates", "shell.html"))
        self.assertIn("FG.clean(r.fg)", read("templates", "canvas", "model.js"))
        self.assertIn("figLive([p])", read("templates", "canvas", "renderer.js"))
        self.assertIn("FGS.live(ps, FGS.now)", read("templates", "deckfile.js"))
        self.assertIn("figin.js", read("templates", "editor", "parts.txt"))

    def test_one_switch(self):
        core = json.loads(read("..", "packages", "ground-switchboard", "src", "register-table.json"))["core"]["rows"]
        row = [r for r in core if r["id"] == "figin"]
        self.assertEqual(len(row), 1)
        self.assertEqual((row[0]["slides"], row[0]["dashboards"]), ("on", "on"))
        self.assertIn('coreOn("figin")', read("templates", "editor", "figin.js"))


if __name__ == "__main__":
    unittest.main()
