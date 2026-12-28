"""Which row of a file is its row of names (step HF3, points F337 and F338; docs/reference/ingest.md, "The row of names of a file").

The rule is `namesAt` of templates/ingest.js, the fullest row; `twoHeads` leaves it only where the file itself proves it wrong, and asks where both readings hold.
tools/check-headrow.mjs holds that no file is read worse without the question being shown: a made family of files, the same every time, read beside the reader as it was, and red
with each condition of the rule taken out. This holds that it passes, so it runs with every suite."""
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class HeadRow(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_no_file_is_read_worse_than_before(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-headrow.mjs")], capture_output=True, text=True, cwd=ROOT, encoding="utf-8")
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)
