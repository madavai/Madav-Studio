"""A list printed page by page: a line that says the whole line of names again is no row, and nothing else is left out (step R-Read-3, the point D107; docs/reference/ingest.md, "A list printed page by page").

tools/check-printed.mjs holds files worked out on paper, ordinary files read beside the reader without the rule, lists printed on pages beside the list alone, and that each condition of the rule taken out turns it red.
This holds that it passes, so it runs with every suite."""
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class Printed(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_a_line_of_names_said_again_is_no_row(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-printed.mjs")], capture_output=True, text=True, cwd=ROOT, encoding="utf-8")
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)


if __name__ == "__main__":
    unittest.main()
