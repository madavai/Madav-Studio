"""Stickers (plan step TD4 of docs/plan-editor.md, section 17; the owner's observation 176, T3).

One rule, templates/stickers.js; tools/check-stickers.mjs checks it in Node. This holds that it passes, that the page carries the rule,
that the engine asks it on both surfaces (the labels drawn by the engine, the tray laid on by the place that holds a chart: a dashboard's
tile and a slide's chart), and that the core table switches it."""
import json
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


class Stickers(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rule(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-stickers.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)

    def test_carried_and_asked(self):
        self.assertIn("/*@include stickers.js*/", read("templates", "shell.html"))
        w = os.path.join("templates", "views", "lib", "widgets")
        self.assertIn("function skTray(", read(w, "model.js"))
        self.assertIn("PORTAL.farNode.stick = function", read(w, "model.js"))
        self.assertIn("PORTAL.farNode.stick(node, { e: E1, d: A1.d, where: \"dash\"", read(w, "heads.js"))
        self.assertIn("where: \"slide\"", read(w, "model.js"))
        self.assertIn("PORTAL.stickers.keep(d.sk, out)", read(w, "lines.js"))      # (no data handed along since step CL8: only Per person asked for a count of people)
        self.assertIn("function skLabels(", read(w, "kpi.js"))

    def test_the_switch(self):
        core = json.loads(read("..", "packages", "ground-switchboard", "src", "register-table.json"))["core"]["rows"]
        row = [r for r in core if r["id"] == "stick"]
        self.assertEqual(len(row), 1)
        self.assertEqual((row[0]["slides"], row[0]["dashboards"]), ("on", "on"))
        self.assertTrue(all(("sticker:" + k) in row[0]["caps"] for k in ("ly", "top", "share", "run")))


if __name__ == "__main__":
    unittest.main()
