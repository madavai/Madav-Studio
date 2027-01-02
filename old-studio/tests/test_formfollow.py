"""A formula keeps its row where rows are added, is filled whole or not at all, and follows a column that turns figures or words (step R-Form-2, points F451, F452, F499).
tools/check-formfollow.mjs counts it through every order of three acts on small sheets, beside the same sheet worked out from nothing and a plain rule with no engine in it."""
import os
import shutil
import subprocess
import unittest
from tests import moved

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*parts):
    with open(os.path.join(ROOT, *parts), encoding="utf-8") as f:
        return f.read()


class AFormulaFollows(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_every_order_of_acts(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-formfollow.mjs")], stdout=subprocess.PIPE, stderr=subprocess.STDOUT, universal_newlines=True, encoding="utf-8", cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout[-6000:])
        self.assertIn("all passed", run.stdout)

    def test_one_rule_each(self):
        """What the whole column takes, and where a formula that stood goes, are asked in one place each."""
        self.assertEqual((read("templates", "sources.js") + read("..", "packages", "ground-keeping", "src", "sources-parts.ts") + read("..", "packages", "ground-counting", "src", "sources-columns-changes-headings.ts") + read("..", "packages", "ground-formulas", "src", "sources-workbook-formulas.ts") + read("..", "packages", "ground-links", "src", "sources-who-reads-joins.ts")).count("function stoodFm("), 1)
        self.assertEqual((read("templates", "fcard.js") + read("..", "packages", "ground-formulas", "src", "fcard-first-rows-tried.ts")).count("F.rise("), 1)
        self.assertEqual((read("templates", "shell", "documents.js") + moved.left()).count("S.stoodFm("), 1)
