"""Names written differently, matched to one list (plan step DA8 of docs/briefs/DA.md, its rules first: step DA8r).

Which name of a list another name most likely is, why and how sure, what was accepted kept as values and played again on a newer
file, are one set of rules (templates/masters.js, PORTAL.masters): values in, values out, no page, no screen, no store, no clock.
tools/check-masters.mjs reads that part alone, in Node, with the one profile and the sources' rules it asks, on answers worked out
by hand, and holds that it asks the one rule of look-alikes and writes no second, and that no page reads it yet (rules built,
screen to come)."""
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class Masters(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_names_matched_to_one_list(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-masters.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)


if __name__ == "__main__":
    unittest.main()
