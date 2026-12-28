"""Checks on a data source, the rules (plan step DA5a of docs/plan-data.md, Part A; the owner's rule of 20 December 2026: a data core capability).

What a column should hold, the checks proposed from the one profile and the rows where a check does not hold are one rule
(templates/datarules.js, PORTAL.datarules): values in, values out, no page, no screen, no store, no clock. tools/check-datarules.mjs
reads that part alone, in Node, on a small table, on the sample company's files and the untidy files of tests/messy.py, and holds
that it asks the one profile and that the page carries it once, between the app's marks."""
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class DataRules(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_checks_on_a_data_source(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-datarules.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)


if __name__ == "__main__":
    unittest.main()
