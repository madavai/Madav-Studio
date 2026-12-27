"""How a chart's table looks (step GF1b of the data build; points B55 and B56 of tests/points.json).

Its Total row and its colours by value, By goal among them, are rules of values in templates/views/lib/widgets/tablook.js (PORTAL.tablook) and
templates/cells.js, read by the app and a downloaded file. tools/check-tablook.mjs reads them in Node; this holds that it passes."""
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class TableLook(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rules_are_values(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-tablook.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)


if __name__ == "__main__":
    unittest.main()
