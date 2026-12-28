"""The total of a column of one's own that is one division is the total of what stands over the line divided by the total of what stands under it, both over the counted rows in which the
column itself has a figure; and a figure of a joined source is averaged where its own source averages it (step R-Total-3, the points F421 and F325, decisions 10262 to 10264).

tools/check-divided.mjs counts every order of up to three acts through on seven small sources, each beside the plain answer worked out from the rows and, wherever nobody touched what the
step is for, beside what main says of the very same order (tests/divided_main.json)."""
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class Divided(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_every_order_of_the_acts(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-divided.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)


if __name__ == "__main__":
    unittest.main()
