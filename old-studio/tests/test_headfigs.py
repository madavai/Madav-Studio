"""A line of figures is never taken for the names of the columns in silence (step FF1, points F537 and F538; docs/reference/ingest.md, "The row of names of a file").

tools/check-headfigs.mjs holds the shapes worked out on paper, a made family of files whose making says what each holds, a source read wrong before the step that meets a newer file, and that
each condition of the rule taken out turns it red. This holds that it passes, so it runs with every suite."""
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class HeadFigures(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_no_row_is_lost_to_the_names(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-headfigs.mjs")], capture_output=True, text=True, cwd=ROOT, encoding="utf-8")
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)
