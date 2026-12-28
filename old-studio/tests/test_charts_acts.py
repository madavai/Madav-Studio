"""Every choice a chart's panel offers changes that chart (point C43, step CP1b; the owner's list: "Every switch and choice a chart's panel shows
changes the chart as it says; one that has nothing to do on a form is not shown there").

tools/charts-acts.js presses every option of every form, each of its choices, in each way the form can be set up, and reads the drawing as an eye
does. It takes about half a minute, in a browser."""
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class ChartsAct(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_every_choice_acts(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "charts-acts.js")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("each does what it says", run.stdout)


if __name__ == "__main__":
    unittest.main()
