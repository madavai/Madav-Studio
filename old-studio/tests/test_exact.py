"""Exact decimals (plan step PF9; the deep review's D6; the owner's choice Q2 of section 17.1, "Exactly right").

Every figure is added as whole ten-thousandths, so a sum is the exact decimal in any order and the page agrees with itself: the page's rule
(templates/exact.js, PORTAL.exact) and the build's twin (engine/exact.py) give the same figures. tools/check-exact.mjs holds the page's
rule in Node against whole-number sums; here the build's twin is held against exact fractions and against the page's rule on the same
list, and the home's figures are the exact sums written as the page writes whole units."""
import json
import os
import random
import shutil
import subprocess
import tempfile
import unittest
from fractions import Fraction

from engine import exact

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class Exact(unittest.TestCase):
    def test_the_sum_is_the_exact_decimal_in_any_order(self):
        rnd = random.Random(9)
        for dp in (1, 2, 4):
            xs = [round(rnd.uniform(-500, 3000), dp) for _ in range(20000)]
            truth = float(sum(Fraction(str(x)) for x in xs))
            for _ in range(4):
                rnd.shuffle(xs)
                self.assertEqual(exact.total(xs), truth)

    def test_a_figure_of_more_places_is_added_as_before(self):
        self.assertEqual(exact.add(1, 1 / 3), 1 + 1 / 3)
        self.assertEqual(exact.add(None, 0.5), 0.5)
        self.assertEqual(exact.add(0.1, 0.2), 0.3)

    def test_whole_units_as_the_page_writes_them(self):
        for v, w in ((2.5, 3), (-2.5, -3), (0.49999999999999994, 0), (-0.4, 0), (1234567.5, 1234568), (12345.5, 12346)):
            self.assertEqual(exact.whole(v), w, v)

    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_page_and_the_build_give_the_same_figures(self):
        with tempfile.TemporaryDirectory() as d:
            out = os.path.join(d, "exact.json")
            run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-exact.mjs"), "--json", out], capture_output=True, text=True, cwd=ROOT)
            self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
            self.assertIn("all passed", run.stdout)
            got = json.load(open(out, encoding="utf-8"))
        for k in ("cents", "tenths", "fourths", "mixed"):
            self.assertEqual(exact.total(got[k]["list"]), got[k]["sum"], k)
            self.assertEqual(exact.whole(exact.total(got[k]["list"])), got[k]["whole"], k)
        for v, w in got["halves"]:
            self.assertEqual(exact.whole(v), w, v)

    def test_the_reports_figures_are_the_exact_sums(self):
        # (the home's own figures until step CL8: the front page's builder worked these out; the report in short adds them up itself now)
        from engine import report
        path = os.path.join(ROOT, "data", "chargeback.json")
        if not os.path.exists(path):
            self.skipTest("no chargeback data")
        cb = json.load(open(path, encoding="utf-8"))
        col = {n: i for i, n in enumerate(cb["cols"])}
        by = {}
        for r in cb["rows"]:
            by[r[col["month"]]] = by.get(r[col["month"]], Fraction(0)) + Fraction(str(r[col["amount"]]))
        f = report.front()["chargeback"]
        self.assertEqual(f["monthly"], [exact.whole(float(by.get(m, 0))) for m in f["months"]])
        self.assertEqual(f["total"], exact.whole(float(sum(by.values()))))


if __name__ == "__main__":
    unittest.main()
