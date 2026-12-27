"""A figure and its goal (step GF1 of the data build; points B18 and B46 of tests/points.json).

How near a figure is to its goal, its colour, sign and words, and the months it is compared with are rules of values in one part,
templates/views/lib/widgets/goal.js (PORTAL.goal), read by the app and a downloaded file. tools/check-goal.mjs reads that part alone,
in Node; this holds that it passes."""
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class Goal(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rule_of_a_goal_is_values(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-goal.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)


if __name__ == "__main__":
    unittest.main()
