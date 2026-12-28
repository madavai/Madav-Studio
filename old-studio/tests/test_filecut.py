"""A downloaded file holds what its own pages need, and nothing else (step SF1). What of the browser goes into an HTML file is one table of
names, each cut to the file's pages, templates/filecut.js (PORTAL.filecut): a name that is not in it stays out, so what a later step keeps is
in no file until it is written there. tools/check-filecut.mjs reads it alone, in Node; this holds that it passes, and that the page holds it."""
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class FileCut(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_a_file_holds_its_own_pages_alone(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-filecut.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("All checks passed", run.stdout)

    def test_a_file_carries_the_table_too(self):
        with open(os.path.join(ROOT, "templates", "shell.html"), encoding="utf-8") as f:
            self.assertIn('<script id="shell-filecut" data-part>\n/*@include filecut.js*/', f.read(), "a file downloaded from a file is cut by the same rule")


if __name__ == "__main__":
    unittest.main()
