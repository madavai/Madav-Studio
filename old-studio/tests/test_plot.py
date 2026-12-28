"""What every drawn chart asks (step CP1f): the room for its figures, a rise's and a fall's colour, the whole with what finds no room. One part
for the app and a downloaded file (templates/views/lib/widgets/plot.js); tools/check-plot.mjs reads it alone, in Node."""
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class Plot(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_its_rules(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-plot.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)


if __name__ == "__main__":
    unittest.main()
