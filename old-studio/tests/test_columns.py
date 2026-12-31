"""The engine on columns, with the ledger for dashboards (plan step PF4; the deep review's D1 and D2, observation 276).

The lines as columns (templates/views/lib/widgets/columns.js, PORTAL.columns) are a pure part; the engine's sums (`cube`) are asked once per
list of lines and question through a book of their own; the lists a filter lets through are made once per data and filters. Every figure
stays the same number: tools/perf/columns-check.js asks every tile of the walk's own dashboard (tools/walkdash.js; Chargeback, Projects
and People until step CL8 took the built-in pages out of the code) for its sums the new way and the old way (line by line, nothing kept)
under no filter, every member of each grouping, each month and each run of months, and compares every key, its order and every number
by Object.is (every tenth member alone: `node tools/perf/columns-check.js quick`)."""
import json
import os
import re
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


def browser():
    if not shutil.which("node"):
        return False
    run = subprocess.run(["node", "-e", "const { chromium } = require('playwright'); chromium.launch().then((b) => b.close()).then(() => process.exit(0), () => process.exit(1))"],
                         capture_output=True, text=True, cwd=ROOT, timeout=60)
    return run.returncode == 0


class Columns(unittest.TestCase):
    def test_the_part_is_pure_and_stands_in_the_engine(self):
        src = read("templates", "views", "lib", "widgets", "columns.js") + read("..", "packages", "ground-counting", "src", "columns.ts")
        code = re.sub(r"^\s*//.*$", "", src, flags=re.M)
        self.assertNotRegex(code, r"\b(document|window|localStorage|querySelector|addEventListener|Date|performance|setTimeout)\b")
        parts = read("templates", "views", "lib", "widgets", "parts.txt")
        self.assertRegex(parts, r"\nledger\.js\n[\s\S]*\ncolumns\.js\n[\s\S]*\nmodel\.js")
        # the engine's one step, `(a || 0) + x`, for every running sum: the same additions in the same order (way A)
        self.assertIn("all = (all || 0) + x;", src)
        self.assertIn("s1[a] = (s1[a] || 0) + x;", src)

    def test_the_engine_asks_once_and_keeps_one_loop(self):
        ln = read("templates", "views", "lib", "widgets", "lines.js")
        self.assertIn("var CUBES = PORTAL.ledger.book(", ln)
        ln += read("..", "packages", "ground-counting", "src", "lines-let-through-sums.ts")
        self.assertRegex(ln, r"function cube\(rows: Line\[\], def: Loose, keep1\?: number, keep2\?: number\): Cube \{[\s\S]{0,400}CUBES\.ask\(")
        self.assertRegex(ln, r"m\.join")                            # a measure joined from another page is never a kept sum
        self.assertEqual(len(re.findall(r"function cube0\(", ln)), 1)
        # plan step PF12: a block's measure is joined (never a kept sum) when it reads another page's data through `ids` alone
        self.assertIn("MEAS[k].join = !!m.ids;", read("templates", "views", "lib", "kpihost.js"))
        model = read("templates", "views", "lib", "widgets", "model.js")
        self.assertIn("colsum: C.amount", model)
        self.assertIn("colsum: C.hours", model)
        # the filters make the same list for the same filters (step CL8: a page's own list is the block's, in the host of a dashboard
        # made from a file; the built-in pages' `explore.js` left the code)
        self.assertIn("PASS.dctlKeep(rows, C, F, skip, PORTAL.ledger && PORTAL.ledger.once)", read("templates", "views", "lib", "widgets", "dctl.js"))
        self.assertIn("return once(rows, key, work);", read("..", "packages", "ground-counting", "src", "dctl-does-line-pass.ts"))
        self.assertIn('PORTAL.ledger.once(B.every, "page|"', read("templates", "views", "lib", "kpihost.js"))

    @unittest.skipUnless(browser(), "Node, Playwright or its browser is not installed")
    def test_every_figure_the_same_by_object_is(self):
        # step CL8: the walk's own dashboard, every member (no `quick`: ten tiles, 133 filters, two keeps)
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "perf", "columns-check.js")], capture_output=True, text=True, cwd=ROOT, timeout=270)
        got = json.loads(run.stdout.strip().splitlines()[-1])
        self.assertFalse(got.get("error"), got.get("error"))
        self.assertEqual(got["differ"], [], "\n".join(got["differ"][:10]))
        # the walk's dashboard since step CL8: 2,660 answers of 52,736 numbers (the test company's three pages gave 10,868 answers with
        # every tenth member, the real data over 30,000)
        self.assertGreater(got["answers"], 2500)
        self.assertGreater(got["numbers"], 50000)
        self.assertEqual(len(got["pages"]), 1)
        for k in got["pages"]:
            self.assertRegex(k, r"^page-")      # a dashboard made from a file
            self.assertGreater(got["pages"][k]["byColumns"], 0, k + ": no sum ran down the columns")
        self.assertGreater(got["again"]["read"], 0, "no answer was read back on a second visit")
        self.assertEqual(run.returncode, 0, run.stdout[-800:])


if __name__ == "__main__":
    unittest.main()
