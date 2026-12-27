"""A file's dashboard downloaded keeps its what-if sliders (step FD3; the owner's observations 114 and 150). The what-if's product is one
rule of values, templates/fileplay.js (PORTAL.fileplay), asked by the file's viewer, which carries it. tools/check-fileplay.mjs reads it
alone, in Node; this holds that it passes."""
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class FilePlay(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_sliders_in_a_file_are_one_rule(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-fileplay.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)


if __name__ == "__main__":
    unittest.main()
