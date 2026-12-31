"""Hold to see the working (plan step TD7 of docs/plan-editor.md, section 22).

One rule, templates/working.js; tools/check-working.mjs checks its pure part in Node with the register's frames. This holds that it passes, that
the page carries it, that a dashboard and a slide ask it through their page's engine (`work` beside `figs`), and that it is a row of the core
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


class Working(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rule(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-working.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)

    def test_carried_and_asked(self):
        self.assertIn("/*@include working.js*/", read("templates", "shell.html"))
        rd = read("templates", "views", "lib", "widgets", "reading.js")
        self.assertIn("function workOf(", rd)
        self.assertIn("work: function (it, L) { return workOf(it, L); }", rd)
        self.assertIn("workHold(grid)", rd)
        self.assertIn("function workHold(", read("templates", "views", "lib", "slide.js"))

    def test_one_switch(self):
        core = json.loads(read("..", "packages", "ground-switchboard", "src", "register-table.json"))["core"]["rows"]
        row = [r for r in core if r["id"] == "work"]
        self.assertEqual(len(row), 1)
        self.assertEqual((row[0]["slides"], row[0]["dashboards"]), ("on", "on"))


if __name__ == "__main__":
    unittest.main()
