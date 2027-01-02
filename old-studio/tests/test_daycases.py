"""A day is a day in every formula, and what only looks like one is not (step DY1, points F690 and F692; the rule: docs/briefs/DY1-rules.md). tools/check-daycases.mjs
holds it by the cases of tests/day_cases.json, worked out by hand before the code, and by what `main` said before of short, doubtful lists (tests/days_before.json)."""
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*parts):
    with open(os.path.join(ROOT, *parts), encoding="utf-8") as f:
        return f.read()


class ADayIsADay(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_every_case_holds(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-daycases.mjs")], stdout=subprocess.PIPE, stderr=subprocess.STDOUT, universal_newlines=True, encoding="utf-8", cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout[-6000:])
        self.assertIn("all passed", run.stdout)

    def test_one_question_for_what_is_a_day(self):
        """What goes to a spreadsheet file as a day is one rule for a data source's sheet and for a table of a page; whether words only look like a day is asked of the engine alone."""
        self.assertEqual((read("templates", "sources.js") + read("..", "packages", "ground-keeping", "src", "sources-parts.ts") + read("..", "packages", "ground-counting", "src", "sources-columns-changes-headings.ts") + read("..", "packages", "ground-formulas", "src", "sources-workbook-formulas.ts") + read("..", "packages", "ground-links", "src", "sources-who-reads-joins.ts")).count("function fileDays("), 1)
        for name in (("canvas", "tabletools.js"),):
            self.assertIn(".fileDays", read("templates", *name))
        text = read("templates", "formula.js") + read("..", "packages", "ground-formulas", "src", "formula.ts") + read("..", "packages", "ground-reading", "src", "formula-file-taken.ts") + read("..", "packages", "ground-reading", "src", "formula-language-workbook-writes.ts") + read("..", "packages", "ground-links", "src", "formula-term-names-another.ts")
        self.assertEqual(text.count("  var LOOKS"), 1)
        self.assertNotRegex(text, r"\bfunction fNames\b")      # a doubt is decided cell by cell, never by a share of the column


if __name__ == "__main__":
    unittest.main()
