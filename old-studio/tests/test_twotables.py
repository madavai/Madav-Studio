"""A sheet that holds two tables is read by one of them, and one press reads the other (step R-Read-1, points D88 and F295; docs/reference/ingest.md, "A sheet that holds two tables").

tools/check-twotables.mjs holds the shapes worked out on paper, a made family of sheets of two tables and of lists with empty columns, what a Save and a newer file keep, and that each condition
that proves two taken out turns it red. This holds that it passes, so it runs with every suite."""
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class TwoTables(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_each_table_is_read_by_itself(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-twotables.mjs")], capture_output=True, text=True, cwd=ROOT, encoding="utf-8")
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("All checks passed", run.stdout)

    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_a_table_pressed_is_read_as_its_file_is(self):
        """"Count that table" on a source's page against the source made from the file with that table chosen, value by value, there and back, with a Save and a newer file in between (decision 10204)."""
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-tablepressed.mjs")], capture_output=True, text=True, cwd=ROOT, encoding="utf-8")
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("All checks passed", run.stdout)

    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_no_next_file_loses_a_column_that_its_source_has(self):
        """A source that stands, read again: the next file in every shape its list may have, a row deleted and saved, a press between them (decision 10202)."""
        runs = [subprocess.Popen(["node", os.path.join(ROOT, "tools", "check-nextfile.mjs")], stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, cwd=ROOT, encoding="utf-8", env=dict(os.environ, HALF=half)) for half in ("1", "2")]
        for run, said in [(run, run.communicate()[0]) for run in runs]:
            self.assertEqual(run.returncode, 0, said)
            self.assertIn("All checks passed", said)

    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_a_kind_chosen_goes_with_its_table(self):
        """A kind chosen by hand belongs to the reading it was chosen on, each table or the whole sheet (decisions 10239 and 10204): every order of acts beside the plain answer, never that of another reading's column of the same name."""
        runs = [subprocess.Popen(["node", os.path.join(ROOT, "tools", "check-kindpressed.mjs"), "", part], stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, cwd=ROOT, encoding="utf-8") for part in ("1/3", "2/3", "3/3")]
        for run, said in [(run, run.communicate()[0]) for run in runs]:
            self.assertEqual(run.returncode, 0, said)
            self.assertIn("All checks passed", said)
