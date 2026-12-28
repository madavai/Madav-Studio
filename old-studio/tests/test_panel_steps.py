"""The second half of what tests/test_panel_living.py holds (step PN2c): the right panels of controllers of every kind, of the strips of steps, of motion and a
living sentence, and of a dashboard's steps and controllers, pressed choice by choice against tests/panel-living-before.json."""
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class PanelSteps(unittest.TestCase):
    def part(self, which):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "panel-before.js"), "--set", "living", "--half", which, "--quiet"], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn(" presses: all passed; the panes of living blocks, steps and controllers wear the new form", run.stdout)

    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_controllers_still_do_all_of_it(self):
        self.part("c")

    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_steps_and_motion_still_do_all_of_it(self):
        self.part("d")


if __name__ == "__main__":
    unittest.main()
