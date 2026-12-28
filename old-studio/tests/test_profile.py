"""One profile of a table (plan step DA1a of docs/plan-data.md, Part A; the owner's rule of 20 December 2026: a data core capability).

The facts of a table's columns and what is off in it are one rule (templates/profile.js, PORTAL.profile): values in, values out, no
page, no screen, no store, no clock. tools/check-profile.mjs reads that part alone, in Node, on small tables, on the sample company's
files and the untidy files of tests/messy.py, and holds that About this data asks it and reads no table itself."""
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class Profile(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_one_profile_of_a_table(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-profile.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)


if __name__ == "__main__":
    unittest.main()
