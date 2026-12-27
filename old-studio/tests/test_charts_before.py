"""What every chart could do before step CP1 rebuilt its panel (the owner, 23 December 2026: "What I don't want to remove is the
functionalities that we have: 3D, look and feel, and all those capabilities").

tests/charts-before.json is the list, read once from the app as it stood; tools/charts-before.js finds every entry of it again on the
checks' page: each form in each way it can be set up, every option with every choice and what a choice does, the drawings, the marks that can
be pressed, the three dots, a downloaded page and a presentation file of every chart. It takes about a minute, in a browser."""
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class ChartsBefore(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_every_chart_still_does_what_it_did(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "charts-before.js")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)


if __name__ == "__main__":
    unittest.main()
