"""Wrong figures on a dashboard (plan step NF1 of docs/plan-editor.md; the owner's observations 108 and 150).

Which figure a group's label shows and how an average treats an empty cell are rules of values in one part of the KPI engine,
templates/views/lib/widgets/figures.js (PORTAL.figures), which names no page and no screen. tools/check-figures.mjs reads that part
alone, in Node; this holds that it passes."""
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class Figures(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_label_and_averaging_rules_are_values(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-figures.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)


if __name__ == "__main__":
    unittest.main()
