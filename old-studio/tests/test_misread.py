"""A source an older version read wrong is asked which line holds its names, one that was read right never is (step R-Read-2, the point F538; docs/reference/ingest.md, "A source once misread is asked where its own names prove it").

tools/check-misread.mjs holds sources worked out on paper, a made family of ordinary files read beside the reader without the rule, and that each condition of the rule taken out turns it red.
This holds that it passes, so it runs with every suite."""
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class Misread(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_a_source_read_right_is_never_asked(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-misread.mjs")], capture_output=True, text=True, cwd=ROOT, encoding="utf-8")
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)


if __name__ == "__main__":
    unittest.main()
