"""Where a chart's fields stand (step CP1; the owner, 23 December 2026: "like you did with the pivot table, make it so friendly to use:
drag, drop, click options"). The rules are values alone (templates/stand.js); tools/check-beside.mjs reads them in Node."""
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class Beside(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rules_are_values(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-beside.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)


if __name__ == "__main__":
    unittest.main()
