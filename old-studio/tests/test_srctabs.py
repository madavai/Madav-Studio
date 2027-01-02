"""One data source with several tabs, from a file of several sheets (step MS1a; decisions 9616 to 9631; the owner, 23 December 2026:
"within the data source, we have different tabs, which are nothing but multiple data sources inside a data source").

The rules are pure values in templates/sources.js (PORTAL.sources.tabs) and the table of cases is tests/sheets_cases.json;
tools/check-srctabs.mjs reads the table both ways in Node (each file made by tools/sheetsbook.mjs, read by the app's own reader, kept,
met by a newer file, written out again). This holds that it passes, and that there is no second way of anything: the row of tabs is one
small file that knows nothing of a source, the page asks the shell, the shell asks the rules."""
import json
import os
import re
import shutil
import subprocess
import unittest
from tests import moved

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


def code(text):
    return "\n".join(line for line in text.split("\n") if not line.strip().startswith("//"))


class SourceTabs(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_table_of_cases_holds(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-srctabs.mjs")], capture_output=True, text=True, encoding="utf-8", cwd=ROOT, timeout=300)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("All checks passed", run.stdout)

    def test_the_table_names_every_case_of_the_brief(self):
        cases = json.loads(read("tests", "sheets_cases.json"))["cases"]
        ids = [c["id"] for c in cases]
        for need in ("one", "two", "fifty", "full", "empty", "charts", "note", "hidden-sheet", "hidden-cells", "title", "merged", "total", "capitals", "long", "signs", "big",
                     "more", "fewer", "renamed", "order", "columns", "one-to-three", "three-to-one", "broken", "again",
                     # the owner, 23 December 2026: "a data source holds data alone, never a pivot or a chart"
                     "pivot", "pivot-outside", "pivot-beside", "chart-in", "chart-one", "pivot-newer", "pivot-kept",
                     "days-noughts",      # step SV1's reading holds in every sheet
                     # step MS1b: a workbook's formulas come in alive
                     "fm-own", "fm-shared", "fm-order", "fm-title", "fm-total", "fm-unknown", "fm-array", "fm-column", "fm-sheet", "fm-none"):
            self.assertIn(need, ids)
        for c in cases:
            self.assertTrue(c["does"].strip() and isinstance(c["said"], list) and c["expect"], c["id"])

    def test_the_row_of_tabs_knows_nothing_of_a_source(self):
        row = code(read("templates", "sheettabs.js"))
        for word in ("PORTAL.sources", "P.sources", "PORTAL.shell", "P.shell", "pagesData", "localStorage", "PORTAL.ingest"):
            self.assertNotIn(word, row)
        self.assertIn("P.inplace.edit(", row)      # a name is typed where it stands, by the one rule
        self.assertIn("P.menu.open(", row)         # a list is the one menu
        page = code(read("templates", "views", "data.js"))
        self.assertEqual(len(re.findall(r"PORTAL\.sheetTabs\(", page)), 1)
        self.assertEqual(read("templates", "shell.html").count("/*@include sheettabs.js*/"), 1)

    def test_one_way_of_everything(self):
        shell = code(read("templates", "shell", "documents.js") + moved.left())
        rules = code(read("templates", "sources.js"))
        # the window of sheets makes one data source; a source of each sheet stays, as its second choice
        self.assertIn('"One data source with a tab for each sheet you tick."', shell)
        self.assertIn('each.id = "page-each"', shell)
        self.assertNotIn("Each sheet that holds a table can become a data source of its own", shell)
        # the list asks the rules: a source once, whatever its tabs; nothing counts a tab against the sources kept
        self.assertIn("TB.heads(pgList())", shell)
        self.assertIn("PORTAL.sources.tabs.counted(pgApart())", shell)
        # a newer file is met by the one plan, by hand and by a watched folder alike
        self.assertEqual(len(re.findall(r"function tbMeet\(", shell)), 1)
        self.assertIn("tbMeet(id, function (map)", code(read("templates", "shell", "watched.js")))
        self.assertEqual(len(re.findall(r"\bTB\.plan\(", shell)), 1)
        # the rules name no screen and keep nothing
        block = rules[rules.index("var TAB_MAX"):rules.index("P.sources = {")]
        for word in ("document.", "localStorage", "location."):
            self.assertNotIn(word, block)
        # what a sheet holds beside its cells is read once, for the whole reader and its streamed twin, and said by one rule
        reader = code("".join(read("..", "packages", "ground-reading", "src", f) for f in ("ingest-cells.ts", "ingest-figures.ts", "ingest-tables.ts", "ingest.ts")) + read("..", "packages", "ground-keeping", "src", "ingest-browser-store-unsaved.ts") + read("templates", "ingest.js"))
        self.assertEqual(len(re.findall(r"function beside\(", reader)), 1)
        self.assertEqual(len(re.findall(r"\bbeside\(names[^,)]*, ", reader)), 3)      # its definition, the reader, the twin
        self.assertEqual(len(re.findall(r"function tabBeside\(", rules + code(read("..", "packages", "ground-keeping", "src", "sources-parts.ts") + read("..", "packages", "ground-counting", "src", "sources-columns-changes-headings.ts") + read("..", "packages", "ground-formulas", "src", "sources-workbook-formulas.ts") + read("..", "packages", "ground-links", "src", "sources-who-reads-joins.ts")))), 1)
        self.assertNotIn("is not brought in", shell)
        self.assertNotIn("A summary made from", shell)
        # the rows not counted are one sentence in a sheet's row, from the parts of the one rule; a tab in use offers the copy
        self.assertIn("brOutSaid(nt.out)", shell)
        self.assertIn("var l = brOut(out)", shell)
        self.assertIn('cp.id = "tab-used-copy"', shell)
        # cells not saved keep their tab: not left, not added to, not copied, not taken out
        page = code(read("templates", "views", "data.js"))
        paint = page[page.index("function tabsPaint()"):page.index("function tabOut(")]
        self.assertEqual(paint.count("held()"), 4)      # a press on another tab, the plus, Copy, Take out of the tab in hand
        # the one reader reads the sheets; no second one
        self.assertEqual(len(re.findall(r'job\("sheets"', reader)), 1)


class FileFormulas(unittest.TestCase):
    """Step MS1b: a workbook's formulas come in alive, by one rule and one way of keeping them."""

    def test_one_rule_and_one_way_of_keeping(self):
        rules = code(read("templates", "formula.js") + read("..", "packages", "ground-formulas", "src", "formula.ts") + read("..", "packages", "ground-reading", "src", "formula-file-taken.ts") + read("..", "packages", "ground-reading", "src", "formula-language-workbook-writes.ts") + read("..", "packages", "ground-links", "src", "formula-term-names-another.ts"))
        self.assertEqual(len(re.findall(r"function fmCome[(<]", rules)), 1)
        lines = json.loads(read("tests", "sheets_cases.json"))["formulas"]["lines"]
        self.assertGreaterEqual(len(lines), 22)
        for why in ("fn:", "name:", "sheet", "cell", "column", "read"):
            self.assertTrue(any(str(l[3]).startswith(why) for l in lines), why)
        src = code(read("templates", "sources.js") + read("..", "packages", "ground-keeping", "src", "sources-parts.ts") + read("..", "packages", "ground-counting", "src", "sources-columns-changes-headings.ts") + read("..", "packages", "ground-formulas", "src", "sources-workbook-formulas.ts") + read("..", "packages", "ground-links", "src", "sources-who-reads-joins.ts"))
        self.assertEqual(len(re.findall(r"\bF\.come\(", src)), 1)      # the one place a file's formula is said anew
        shell = code(read("templates", "shell", "documents.js") + moved.left())
        # (step WB1b) every sheet of a workbook at once: `pgFormulasAll` alone asks the rules, once for the sheets kept as they are (with the workbook round them), once for a table made of one
        self.assertEqual(len(re.findall(r"\bS\.formulasAll\(", shell)), 1)
        self.assertEqual(len(re.findall(r"\bS\.formulas\(", shell)), 1)
        self.assertNotIn("PORTAL.sources.formulas(", shell)
        self.assertEqual(len(re.findall(r"\bpgFormulasAll\(", shell)), 5)      # itself, each tab of a workbook, a data source of each sheet, one sheet (`pgFormulas`), a newer file's sheets (`pgFormulasFile`)
        self.assertEqual(len(re.findall(r"\bpgFormulas\(", shell)), 4)      # itself, a file of one sheet, a newer file's table (`pgFormulasNew`, and there the sheet kept as it is, step WB1)
        # a newer file's own formulas come alive as a first file's do: by hand (Replace, Add), and by a folder (a source of one sheet, of tabs): its sheets at once, so one reads another's tab
        self.assertEqual(len(re.findall(r"\bpgFormulasNew\(", shell)), 2)
        self.assertEqual(len(re.findall(r"\bpgFormulasFile\(", shell)), 2)
        watched = code(read("templates", "shell", "watched.js"))
        self.assertEqual(len(re.findall(r"\bpgFormulasNew\(", watched)), 1)
        self.assertEqual(len(re.findall(r"\bpgFormulasFile\(", watched)), 1)
        # the reader understands nothing of a formula: it names no function and asks the formula rules nothing
        reader = code("".join(read("..", "packages", "ground-reading", "src", f) for f in ("ingest-cells.ts", "ingest-figures.ts", "ingest-tables.ts", "ingest.ts")) + read("..", "packages", "ground-keeping", "src", "ingest-browser-store-unsaved.ts") + read("templates", "ingest.js"))
        self.assertNotIn("PORTAL.formula", reader)
        self.assertNotIn("P.formula", reader)
        # the page reads a workbook by the one way that finds its language (step MN2)
        self.assertEqual([len(re.findall(r"\bIN\.sheets\(", code(read("templates", "shell", f) + moved.left()))) for f in ("documents.js", "watched.js")], [0, 0])
        # the Python twin keeps no formula
        self.assertNotIn("<f", read("engine", "ingest", "table.py"))


class BetweenSheets(unittest.TestCase):
    """Step WB1b (points D97, D98, D99): formulas from one sheet of a workbook to another, by one rule and one term of the engine."""

    def test_one_term_one_rule_and_its_cases(self):
        rules = code(read("templates", "formula.js") + read("..", "packages", "ground-formulas", "src", "formula.ts") + read("..", "packages", "ground-reading", "src", "formula-file-taken.ts") + read("..", "packages", "ground-reading", "src", "formula-language-workbook-writes.ts") + read("..", "packages", "ground-links", "src", "formula-term-names-another.ts"))
        for one in ("function fmBeyond[(<]", "function fmTables[(<]", "function farHere[(<]", "function farAreas[(<]", r"var FAR_AT(?:: [^=\n]+)? ="):
            self.assertEqual(len(re.findall(one, rules)), 1, one)
        self.assertIn("AT.host.area(x.s, x.B, own, x.w || \"\")", rules)      # another sheet's cells are asked of the place that knows the sources, as a column is
        between = json.loads(read("tests", "sheets_cases.json"))["between"]
        self.assertGreaterEqual(len(between["lines"]), 44)
        for why in ("sheet:", "sheet", "circle", "name:", "cell", "read", "part:", "fn:"):
            self.assertTrue(any(str(l[3]) == why or (why.endswith(":") and str(l[3]).startswith(why)) for l in between["lines"]), why)
        src = code(read("templates", "sources.js") + read("..", "packages", "ground-keeping", "src", "sources-parts.ts") + read("..", "packages", "ground-counting", "src", "sources-columns-changes-headings.ts") + read("..", "packages", "ground-formulas", "src", "sources-workbook-formulas.ts") + read("..", "packages", "ground-links", "src", "sources-who-reads-joins.ts"))
        self.assertEqual(len(re.findall(r"function formulasAll\(", src)), 1)
        self.assertIn("tabs: o.tabs", src)      # a tab its own source's tabs read stays a draft: the one rule of what draws on a source is told the tabs
        cells = code(read("templates", "cells.js") + read("..", "packages", "ground-sheet", "src", "cells.ts"))
        for one in ("function area(", "function reread(", "s.rd"):
            self.assertIn(one, cells)
        shell = code(read("templates", "shell", "documents.js") + moved.left())
        for one in ("function farArea(", "function farMoved(", "area: farArea"):
            self.assertEqual(shell.count(one), 1, one)
        reader = code("".join(read("..", "packages", "ground-reading", "src", f) for f in ("ingest-cells.ts", "ingest-figures.ts", "ingest-tables.ts", "ingest.ts")) + read("templates", "ingest.js"))
        for one in ("function bookNames(", "tabled", "notes.book"):
            self.assertIn(one, reader)

    def test_the_made_up_workbooks_are_what_their_tool_writes(self):
        """tests/wb1b/*.xlsx and the two of tests/mn1/ (step MN2) are the presses' files (tests/points.json): each is byte for byte what tools/make-linkedbook.mjs writes."""
        import tempfile
        with tempfile.TemporaryDirectory() as d:
            for name in ("wb1b/budget", "wb1b/budget-newer", "wb1b/year", "wb1b/people", "wb1b/circle", "mn1/jours", "mn1/jours-newer"):
                out = os.path.join(d, os.path.basename(name) + ".xlsx")
                subprocess.run(["node", os.path.join(ROOT, "tools", "make-linkedbook.mjs"), out], check=True, cwd=ROOT, timeout=60)
                with open(out, "rb") as a, open(os.path.join(ROOT, "tests", *(name + ".xlsx").split("/")), "rb") as b:
                    self.assertEqual(a.read(), b.read(), name)


if __name__ == "__main__":
    unittest.main()
