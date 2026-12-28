"""The line under a chart says what the chart's own rows say (step FF3; observation 553, point F698).

tools/notices-check.js brings made-up files in, stands every form with a line on a dashboard, on another dashboard under its filters, on a slide and in its show, and
holds each line, in the app, in the downloaded page, in French and Spanish, against the one it works out from the rows by a way that shares no code with the app."""
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class Notices(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_every_line_says_what_the_rows_say(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "notices-check.js")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("each says what the rows say", run.stdout)


if __name__ == "__main__":
    unittest.main()
