"""Days written with a month's name are never read as figures (step IN1).

A cell is a figure only where its digits stand together: letters between two groups of digits ("1 Jan 2026", "12 of 30") make it no
figure. The same cells (tests/days.json) are given to both readers: engine/ingest/table.py here, templates/ingest.js by
tools/check-days.mjs, which this runs."""
import json
import shutil
import subprocess
import unittest

from engine.ingest import table
from engine.paths import ROOT

CASES = json.loads((ROOT / "tests" / "days.json").read_text(encoding="utf-8"))


class Days(unittest.TestCase):
    def test_a_day_is_its_month_and_no_figure(self):
        for days, months in zip(CASES["days"], CASES["months"]):
            for day, month in zip(days, months):
                self.assertIsNone(table.number(day, False), day)
                self.assertIsNone(table.number(day, True), day)
                self.assertEqual(table.month(day, None, None), month, day)

    def test_two_numbers_are_no_figure(self):
        for w in CASES["words"] + CASES["short"]:
            self.assertIsNone(table.number(w, False), w)
        self.assertFalse(table.european(["1,5 to 2,5", "3,5 of 4"]))      # nor do they say how the column writes its decimals

    def test_one_figure_stays(self):
        for w, v in CASES["figures"]:
            self.assertEqual(table.number(w, table.european([w])), v, w)

    def test_a_nought_before_a_digit_names_a_thing(self):      # step SV1: "00012" is a SKU, never the figure 12
        for w in CASES["padded"]:
            self.assertTrue(table.padded(w), w)
        for w in CASES["bare"] + [12, 0, None]:
            self.assertFalse(table.padded(w), w)

    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_page_reads_the_same(self):
        run = subprocess.run(["node", str(ROOT / "tools" / "check-days.mjs")], stdout=subprocess.PIPE, stderr=subprocess.STDOUT, encoding="utf-8", cwd=str(ROOT))
        self.assertEqual(run.returncode, 0, run.stdout)


if __name__ == "__main__":
    unittest.main()
