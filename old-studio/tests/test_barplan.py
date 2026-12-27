"""The top bar's plan (templates/barplan.js, plan step U7): the same icons in the same order on every page, since U14 every one on
the bar itself (no More), and the home's one row, checked against a stand-in browser by tools/check-barplan.mjs. Needs Node; skipped without it."""
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class BarPlan(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_bar_is_the_same_on_every_page(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-barplan.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("All checks passed", run.stdout)

    def test_the_bar_asks_the_plan(self):
        with open(os.path.join(ROOT, "templates", "shell", "bar.js"), encoding="utf-8") as f:
            bar = f.read()
        self.assertIn("PORTAL.barplan.plan(", bar)
        with open(os.path.join(ROOT, "templates", "shell.html"), encoding="utf-8") as f:
            self.assertIn("/*@include barplan.js*/", f.read())

    def test_every_row_asks_the_one_rule(self):
        """Plan step U16 (observations 124, 131): the screen helper of every row of controls (templates/rowfit.js) only measures and
        applies the pure rule PORTAL.barplan.fit; it is part of the app, and the home's row has no rule or helper of its own."""
        with open(os.path.join(ROOT, "templates", "rowfit.js"), encoding="utf-8") as f:
            helper = f.read()
        self.assertIn("R.fit(", helper)
        self.assertNotIn("function plan(", helper)
        with open(os.path.join(ROOT, "templates", "shell.html"), encoding="utf-8") as f:
            self.assertIn("/*@include rowfit.js*/", f.read())
        with open(os.path.join(ROOT, "templates", "views", "home.js"), encoding="utf-8") as f:
            home = f.read()
        self.assertNotIn("R.row(", home)
        self.assertNotIn("rowFitNow", home)


if __name__ == "__main__":
    unittest.main()
