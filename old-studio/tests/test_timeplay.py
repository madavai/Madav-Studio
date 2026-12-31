"""Play through time, one handle of time and the presenter's remote (group FR-B: plan rows Y4, F3 and LO2's remote).

One rule, templates/timeplay.js; tools/check-timeplay.mjs checks its pure rules in Node. This holds that it passes, that the page carries
the rule, that a slide's chart and a dashboard's tile ask it, that the editing screen offers its card, that the show holds the handle and
the remote, and that each is one row of the core engine's table on both surfaces."""
import json
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


class Timeplay(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rule(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-timeplay.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)

    def test_carried_and_asked(self):
        self.assertIn("/*@include timeplay.js*/", read("templates", "shell.html"))
        self.assertIn("TP.lay(got", read("templates", "canvas", "renderer.js"))
        self.assertIn("PORTAL.timePlay.lay(node", read("templates", "views", "lib", "widgets", "reading.js"))
        self.assertIn("function tpPut(", read("templates", "editor", "timeplay.js"))
        self.assertIn("timeplay.js", read("templates", "editor", "parts.txt"))
        self.assertIn("time.js", read("templates", "present", "parts.txt"))
        self.assertIn("host._cvTime", read("templates", "views", "lib", "slide.js"))
        self.assertIn("PORTAL.kpiHost.timeLend", read("templates", "views", "lib", "kpihost.js"))
        self.assertIn("hold: hold", read("templates", "canvas", "moving.js"))

    def test_one_row_each(self):
        core = json.loads(read("..", "packages", "ground-switchboard", "src", "register-table.json"))["core"]["rows"]
        for rid in ("tplay", "mh", "remote"):
            row = [r for r in core if r["id"] == rid]
            self.assertEqual(len(row), 1, rid)
            self.assertEqual((row[0]["slides"], row[0]["dashboards"]), ("on", "on"), rid)


if __name__ == "__main__":
    unittest.main()
