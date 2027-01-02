"""An order to look at changes no figure (step FM2, points F713, F714 and F733; the rule: docs/briefs/FM2-rules.md). tools/check-keptorder.mjs holds it by the cases of
tests/order_cases.json, worked out by hand before the code, and by acts done in another order beside the same acts on a sheet written out so."""
import json
import os
import shutil
import subprocess
import unittest
from tests import moved

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*parts):
    with open(os.path.join(ROOT, *parts), encoding="utf-8") as f:
        return f.read()


class TheKeptOrder(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_every_case_holds(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-keptorder.mjs")], stdout=subprocess.PIPE, stderr=subprocess.STDOUT, universal_newlines=True, encoding="utf-8", cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout[-6000:])
        self.assertIn("all passed", run.stdout)

    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_hours_kinds_and_part_numbers_hold(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-hourcases.mjs")], stdout=subprocess.PIPE, stderr=subprocess.STDOUT, universal_newlines=True, encoding="utf-8", cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout[-6000:])
        self.assertIn("all passed", run.stdout)

    def test_an_order_to_look_at_never_reaches_the_engine(self):
        """The engine is handed the columns as the sheet is kept, in one place; what a formula reads as in the order that shows is said by one function."""
        text = read("templates", "cells.js") + read("..", "packages", "ground-sheet", "src", "cells.ts") + read("..", "packages", "ground-sheet", "src", "cells-app-alone.ts") + read("..", "packages", "ground-sheet", "src", "cells-table-rules.ts") + read("..", "packages", "ground-values", "src", "cells-cleaners.ts") + read("..", "packages", "ground-figures", "src", "cells-figures-dates.ts")
        self.assertEqual(text.count("F().live(") + text.count("formula().live("), 2)      # the sheet's calculator and that of a question asked meanwhile, both of `source`
        self.assertEqual(text.count("  function fmSeen("), 1)
        self.assertEqual(text.count("  function toKept("), 1)
        self.assertNotIn("farStands", read("templates", "shell", "documents.js") + moved.left())      # an order of another source's page takes no figure away

    def test_what_changed_of_the_answers_before_is_listed(self):
        since = json.loads(read("tests", "days_since.json"))
        self.assertEqual(sum(len(x) for x in since["form0"].values()), 13)
        self.assertEqual(2 * sum(len(x) for x in since["say"].values()), 12)


if __name__ == "__main__":
    unittest.main()
