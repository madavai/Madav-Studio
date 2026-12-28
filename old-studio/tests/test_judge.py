"""Business rules on a data source, the rules (plan step DA6r of docs/briefs/RULES3.md; DA6 of docs/briefs/DA.md; decisions 9983 to 9987).

A rule as values, the rules run over a table in their order, their three results, two data sources joined by the one rule of what can
be linked, a rule tried before it is kept and the sentence both ways in three languages are one part (templates/judge.js,
PORTAL.judge): values in, values out, no page, no screen, no store, no clock. tools/check-judge.mjs reads that part alone, in Node, on
a small table whose answers were worked out by hand, on the sample company's files and the untidy files of tests/messy.py and on
250,000 rows, and holds that no page reads it yet: rules built, screen to come."""
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class Judge(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_business_rules_on_a_data_source(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-judge.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)


if __name__ == "__main__":
    unittest.main()
