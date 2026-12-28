"""Answers that fill several cells (step FN2; the owner, 23 December 2026: "I want all of those formulas"). Their rules are one file, templates/fillfns.js, read after the first
screen in the script of the later functions; tools/check-fillfns.mjs holds each function by its cases (tests/fill_cases.json), how an answer lies on a sheet and on a page's table, and
that a formula written before the step answers as it did (tests/formulas_before.json)."""
import json
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*parts):
    with open(os.path.join(ROOT, *parts), encoding="utf-8") as f:
        return f.read()


class AnswersOfSeveralCells(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_every_one_holds(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-fillfns.mjs")], stdout=subprocess.PIPE, stderr=subprocess.STDOUT, universal_newlines=True, encoding="utf-8", cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout[-6000:])
        self.assertIn("all passed", run.stdout)

    def test_their_rules_come_after_the_first_screen(self):
        shell = read("templates", "shell.html")
        self.assertEqual(shell.count("/*@include fillfns.js*/"), 1)
        self.assertNotIn("fillfns.js", read("templates", "canvas", "parts.txt"))

    def test_what_stood_before_is_recorded_by_the_engine_of_before(self):
        """Never written by the rules under check: the list says so, and holds enough of each kind."""
        kept = json.loads(read("tests", "formulas_before.json"))
        self.assertIn("recorded by that engine itself", kept["about"])
        self.assertGreater(len(kept["list"]), 1500)


if __name__ == "__main__":
    unittest.main()
