"""The downloaded page says what the app says (step CP1f; the owner, 23 December 2026: "priority is given to HTML first").

tools/charts-file.js draws every form of a chart in the app and in the downloaded page from the same made-up rows, with figures below zero
and without, as downloaded and after a filter pressed in both, and compares the kind of drawing, the figures, the names and what a chart
says it is drawn as. In a browser, about twenty seconds."""
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class ChartsFile(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_every_chart_of_the_downloaded_page_says_what_the_app_says(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "charts-file.js")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("each says the same", run.stdout)


if __name__ == "__main__":
    unittest.main()
