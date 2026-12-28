"""The check of every cell of a workbook brought in (step WB1, docs/briefs/WB1.md): `node tools/check-workbook.mjs`. Its second reader shares
nothing with the app; it reads every cell of every made-up book as the book was written (no browser); with a browser each book is brought
in through the app's own window and compared cell by cell, held against the list of what differs today (tests/workbooks.json), which a
count may only fall under."""
import json
import tempfile
import os
import re
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
KINDS = {"missing", "extra", "figure", "word", "spaces", "day", "dead", "result"}


def read(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


def browser():
    if not shutil.which("node"):
        return False
    return subprocess.run(["node", "-e", "require('playwright')"], capture_output=True, cwd=ROOT).returncode == 0


class Workbook(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "no node")
    def test_the_second_reader_reads_what_was_written(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-workbook.mjs"), "--self"], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)

    def test_the_reader_is_its_own(self):
        # nothing of the app reads the file for the check: no part of templates/ is loaded, and the app's reader is asked nothing outside the browser
        tool = read("tools", "check-workbook.mjs")
        before = tool.split("// ---- the app's side")[0]
        self.assertNotIn("templates", before)
        self.assertNotIn("PORTAL", before)
        self.assertNotIn("templates", read("tools", "workbooks.mjs"))

    def test_the_list_holds_only_what_the_check_counts(self):
        d = json.loads(read("tests", "workbooks.json"))
        names = set(re.findall(r'add\("([a-z0-9-]+)"', read("tools", "workbooks.mjs")))
        self.assertTrue(names)
        for book, sheets in d["books"].items():
            self.assertTrue(book.replace(".xlsx", "") in names | {"large"} or book.startswith("bare-") or os.path.exists(os.path.join(ROOT, "tests", "workbooks", book)), book)      # (`bare-`: the lists without addresses, step HF5)
            for sheet, kinds in sheets.items():
                for k, n in kinds.items():
                    self.assertIn(k, KINDS, (book, sheet, k))
                    if k == "result":      # held cell by cell, each with the file's figure and the app's (step WB1b): a count alone would let any other cell pass
                        self.assertTrue(isinstance(n, dict) and n, (book, sheet, k))
                        for at, two in n.items():
                            self.assertRegex(at, r"^[A-Z]{1,3}[0-9]+$")
                            self.assertTrue(isinstance(two, list) and len(two) == 2 and all(isinstance(t, str) and t for t in two) and two[0] != two[1], (book, sheet, at, two))
                        continue
                    self.assertGreater(n, 0, (book, sheet, k))      # a count of nought is not written: the sheet is the same there
        self.assertTrue(all(isinstance(v, str) and v for v in d["why"].values()))      # every kind that waits says for which step

    def test_every_listed_result_has_its_reason_on_paper(self):
        # (step WB1b) a formula whose figure here is not the file's is on the list only where it stands on a half on paper, or reads such a cell: tools/check-halves.mjs,
        # which reads the file by itself (no part of the app). A cell planted on the list that has no such reason is red, as is the file's figure said wrong
        tool = os.path.join(ROOT, "tools", "check-halves.mjs")
        self.assertNotIn("templates", read("tools", "check-halves.mjs"))
        self.assertNotIn("PORTAL", read("tools", "check-halves.mjs"))
        run = subprocess.run(["node", tool], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout[-3000:] + run.stderr[-2000:])
        self.assertIn("All checks passed", run.stdout)
        d = json.loads(read("tests", "workbooks.json"))
        cells = d["books"]["01-budget-groups.xlsx"]["Budget FY27"]["result"]
        self.assertEqual(len(cells), 38)
        for at, two, says in (("C6", ["35192", "35193"], "neither stands on a half"), ("H11", ["15886", "15888"], "the file holds 15887"), ("E17", ["7893", "7892"], "on paper 15785/2")):
            planted = json.loads(json.dumps(d))
            planted["books"]["01-budget-groups.xlsx"]["Budget FY27"]["result"][at] = two
            with tempfile.NamedTemporaryFile("w", suffix=".json", delete=False, encoding="utf-8") as f:
                json.dump(planted, f)
            try:
                run = subprocess.run(["node", tool, "--list", f.name], capture_output=True, text=True, cwd=ROOT)
            finally:
                os.unlink(f.name)
            self.assertEqual(run.returncode, 1, (at, run.stdout[-800:]))
            self.assertIn(says, run.stdout, at)

    @unittest.skipUnless(browser(), "no browser to bring a workbook in with")
    def test_no_sheet_differs_more_than_the_list_holds(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-workbook.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout[-3000:] + run.stderr[-2000:])
        self.assertIn("all passed", run.stdout)


if __name__ == "__main__":
    unittest.main()
