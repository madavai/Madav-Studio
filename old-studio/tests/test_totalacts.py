"""A Kind is turned by a person's act on the whole column's form alone, and one chosen by hand is theirs (step R-Total-2, the point F459, decision 10235).

tools/check-totalacts.mjs counts every order of up to four acts through on six small sources, two of them kept by main's own code, each beside the plain answer and, where no act on the
column's form is among them, beside what main says of the very same order (tests/totalacts_main.json)."""
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class TotalActs(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_every_order_of_the_acts(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-totalacts.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)


if __name__ == "__main__":
    unittest.main()
