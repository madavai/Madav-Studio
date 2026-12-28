"""What compares two periods ranks each of them by itself (step R-Filter-3, the point F684).

tools/apiece-check.js puts every form that takes a calculation, by every comparison, period and filter that ranks, on small sheets with ties, a month without rows,
a member seen once and figures below nought, works each answer out from the rows by itself and reads the tile in the app, in the page it writes, on another
dashboard and on a slide, before and after a press. The unit suite runs a part of each (`--short`, about a minute); the whole by hand (`--part 1/12` and so on, side by side).
tools/check-sofar.mjs holds the year so far at every period of an axis (`running`, templates/filters.js) against the rows, and that it walks them once."""
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class Apiece(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_every_change_is_what_the_rows_of_its_two_periods_say(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "apiece-check.js"), "--short"], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("each says what its rows say", run.stdout)

    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_year_so_far_runs_along_in_one_pass(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-sofar.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("a row is asked for its period once", run.stdout)


if __name__ == "__main__":
    unittest.main()
