"""The sheet engine's rules, first part (step DA4a1 of docs/plan-data.md, Part A, A7; the owner, 20 December 2026: "Let's use a single
engine. If there is more to be added, let's upgrade the existing table engine"; 21 December 2026: "Allow this one move").

The formula rules stand in one file, templates/formula.js (PORTAL.formula), moved word for word out of templates/canvas/tables.js and
joined first into the canvas, so they are read before it wherever it is read; the table keeps its names as thin calls. A handmade
sheet's own acts are pure rules (templates/cells.js, PORTAL.cells) that ask that one engine and hold none of its rules.
tools/check-cells.mjs runs every act on small sheets with known results and at 5,000 rows by 200 columns under a count of cell visits.

Step DA4a3 (the owner, 22 December 2026: "No ceiling, 250,000 fast"): how a sheet is held is the rules' own (bands of rows, a plain
cell its words); every other file asks the rules what a sheet holds, and a formula is worked out by the one engine when its cell is
asked (PORTAL.formula.live), never the whole sheet at each act."""
import json
import os
import re
import shutil
import subprocess
import unittest
from tests import moved

from engine import parts

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
read = lambda *p: open(os.path.join(ROOT, *p), encoding="utf-8").read()
code = lambda t: re.sub(r"^\s*//.*$", "", t, flags=re.M)
RULES = code("\n".join(read("..", "packages", *p) for p in (("ground-figures", "src", "cells-figures-dates.ts"), ("ground-values", "src", "cells-cleaners.ts"), ("ground-sheet", "src", "cells-table-rules.ts"))))      # a table's rules, where they have moved
SHEET = code(read("..", "packages", "ground-sheet", "src", "cells.ts"))      # and the sheet itself, the half a downloaded file carries
ALONE = code(read("..", "packages", "ground-sheet", "src", "cells-app-alone.ts"))      # and the half a downloaded file leaves out


class Cells(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_sheets_rules(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-cells.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)

    def test_the_formula_rules_are_one_file_read_first(self):
        self.assertEqual(parts.names("canvas.js")[0], "../formula.js", "the formula rules are the canvas's first part")
        self.assertTrue(parts.read("canvas.js").startswith(read("templates", "formula.js")))
        f = code(read("templates", "formula.js") + read("..", "packages", "ground-formulas", "src", "formula.ts") + read("..", "packages", "ground-reading", "src", "formula-file-taken.ts") + read("..", "packages", "ground-reading", "src", "formula-language-workbook-writes.ts") + read("..", "packages", "ground-links", "src", "formula-term-names-another.ts"))
        self.assertIn("G.PORTAL.formula = {", f)
        self.assertFalse(re.search(r"\b(document|localStorage|querySelector|addEventListener|setTimeout|fetch)\b", f), "the formula rules name no page and no store")

    def test_the_table_holds_none_of_them(self):
        t = code(read("templates", "canvas", "tables.js"))
        for rule in ("var FNS", "function fmTree", "function fCrit", "function fmFollow", "var FERR"):
            self.assertFalse(rule in t, "templates/canvas/tables.js holds a formula rule again: %s" % rule)
        self.assertIn("G.PORTAL.formula.reads(", t)
        for name in ("tcalc", "tres", "tput", "fmShift", "fmKnown", "colAZ", "colNo", "numSay"):
            self.assertRegex(t, r"function %s\([^)]*\) \{ return FORMULA\.\w+\(" % name, "%s is a thin call of PORTAL.formula" % name)

    def test_no_second_formula_engine(self):
        for f in ("templates/cells.js", "templates/grid-pasted-text-split.js", "templates/grid.js", "templates/gridsheet.js", "templates/sources.js", "../packages/ground-counting/src/sources-columns-changes-headings.ts", "../packages/ground-formulas/src/sources-workbook-formulas.ts", "templates/sources-columns-changes-headings.js", "templates/profile.js", "../packages/ground-counting/src/profile.ts", "../packages/ground-words/src/gridsheet-french-spanish.ts", "../packages/ground-words/src/profile-findings-facts-said.ts", "templates/gridsheet-french-spanish.js", "templates/profile-findings-facts-said.js"):
            t = code(read(*f.split("/"))) + (RULES + SHEET + ALONE + code(re.sub(r"\n  // packages/ground-(?:formulas/src/formula|reading/src/[\w-]+)\.ts\n.*?(?=\n  // packages/)", "", read("templates", "cells-table-rules.js"), flags=re.S)) + code(read("templates", "cells-app-alone.js")) if f == "templates/cells.js" else "")
            self.assertFalse(re.search(r"\bFNS(?:: [^=\n]+)?\s*=|function fmTree|function tcalc", t), "%s holds a formula engine of its own" % f)
        for f in ("tabletools-pasted-cells.ts", "formula-file-taken.ts", "formula-language-workbook-writes.ts"):
            self.assertFalse(re.search(r"\bFNS(?:: [^=\n]+)?\s*=(?! ask\.engine\.FNS\b)|function fmTree|function tcalc", code(read("..", "packages", "ground-reading", "src", f))), "%s holds a formula engine of its own" % f)
        self.assertIn("PORTAL.formula", code(read("templates", "cells.js")))

    def test_how_a_sheet_is_held_is_the_rules_own(self):
        cells = code(read("templates", "cells.js"))
        for name in ("rows", "cols", "cell", "raw", "look", "shows", "result", "width", "height", "has", "rich", "table", "sheet", "said", "more", "letters", "colId"):
            self.assertRegex(cells, r"\b%s: %s\b" % (name, name), "PORTAL.cells answers %s" % name)
        edit = code(read("templates", "gridsheet.js")) + code(read("templates", "gridsheet-french-spanish.js")) + code(read("..", "packages", "ground-keeping", "src", "gridsheet-small-choices-kept.ts"))
        self.assertFalse(re.search(r"\bs\.(rows|bands|cw|rh|co|at)\b", edit), "the grid reads a sheet through PORTAL.cells, never how it is held")
        self.assertFalse(re.search(r"\btcalc\(", edit), "the grid works no sheet out whole: a cell's result is asked when it is drawn (PORTAL.cells.shows)")
        for f in ("templates/views/data.js", "templates/shell/documents.js", "../packages/ground-keeping/src/documents-backup.ts", "../packages/ground-links/src/documents-formulas-across-sources.ts", "templates/sources.js", "../packages/ground-keeping/src/sources-parts.ts", "../packages/ground-links/src/sources-who-reads-joins.ts", "../packages/ground-counting/src/sources-columns-changes-headings.ts", "../packages/ground-formulas/src/sources-workbook-formulas.ts", "templates/grid-pasted-text-split.js", "templates/grid.js", "templates/gridsheet.js", "../packages/ground-words/src/gridsheet-french-spanish.ts", "templates/gridsheet-french-spanish.js"):
            t = code(read(*f.split("/")))
            self.assertFalse(re.search(r"\.bands\b|sheet\(\)\.rows\b|cellsOf\([^)]*\)\.rows\b", t), "%s reads how a sheet is held" % f)

    def test_a_sheet_cleans_nothing_by_itself(self):
        """step TE1b: what a sheet holds beyond words is cleaned by the table's one rule, and the lists a record keeps are named once"""
        cells = code(read("templates", "cells.js"))
        own = SHEET + ALONE + cells[:cells.index("function tableRules(")]
        for ask in ("TR().cellOf(", "TR().tkeys("):
            self.assertIn(ask, own)
        self.assertFalse(re.search(r"\bLIMITS\.(rows|cols)\b|\.fmt\(c\.f\)|function (nfOf|edgeOf|cvOf|flOf|dvOf|tkeys)\(", own), "a sheet reads no limit of a table's rows and columns and holds no cleaner of its own")
        kinds = re.search(r"var KINDS = (\[[^\]]*\])", own).group(1)
        lists = re.search(r"var SHEET_LISTS = (\[[^\]]*\])", code(read("..", "packages", "ground-keeping", "src", "sources-parts.ts"))).group(1)
        self.assertTrue(set(json.loads(kinds)) - {"wide"} <= set(json.loads(lists)), "every kind a cell can hold is a list the store's one rule of parts cuts (wide, step FN2, is no kept kind: a formula's own shape says it)")
        self.assertNotRegex(own, r"\.wide = ", "nothing is written on a cell for it")
        self.assertIn("ask.sources().SHEET_LISTS", code(read("..", "packages", "ground-keeping", "src", "ingest-browser-store-unsaved.ts")))
        self.assertIn("SHEET_LISTS: S.SHEET_LISTS", code(read("templates", "ingest.js")))

    def test_a_save_hands_on_every_list_by_the_one_list(self):
        """step TE1c: what a record keeps of a sheet is handed on by PORTAL.sources.SHEET_LISTS and by the sheet's own rule, no list by its name"""
        d = code(read("templates", "shell", "documents.js"))
        lists = d[d.index("function pgLists("):d.index("function pgTotal(")]      # what stands beside the words, for a save and for a newer file under a total row (step SV1)
        keep, back = d[d.index("function pgBeside("):d.index("function pgRefresh(")] + lists, d[d.index("function pgSheet("):d.index("function pgSlices(")]
        self.assertEqual((d + moved.left()).count("pgLists("), 3, "one function writes them, asked by the two")
        self.assertIn("S.SHEET_LISTS", keep)
        self.assertIn("X.more(sh, a, b - 1, word || pgWord)", keep)      # a file's sheet that stands as it does in its file keeps its words as they are (step WB1)
        self.assertEqual((back.count("Object.assign({}, k && k.v === 2 ? k : null, { rows: "), back.count("pgStands(k, X.sheet(pgLaid(k, ")), (1, 1), "laid in one place (step SV1)")
        # and asked in one place since step WB1b (`pgStood`): Edit, the page's view, the total row a newer file keeps and what a formula of another sheet reads all have the very sheet
        self.assertEqual(back.count("pgStood(id, ") - back.count("function pgStood(id, "), 4, "one function lays a record's sheet, and whoever needs it asks that one")
        self.assertIn("c.sh = pgStood(id, d)", d)
        self.assertEqual(back.count("plain: 1, own: pgBase(id) }"), 1, "whose sheet it is goes along (step FS2)")
        for name in ("nf", "bd", "runs", "mg", "hr", "tb", "wr"):
            self.assertFalse(re.search(r"\bk\.%s\b|\bq\.%s\b" % (name, name), keep + back), "a save names the list %s: a later one would be lost" % name)

    def test_the_acts_ask_the_tables_rules(self):
        """step TE1c: a sheet's acts and what a cell shows ask the table's rules; colour by value's facts stand in the rules file alone"""
        cells, slides = code(read("templates", "cells.js")), code(read("templates", "canvas", "slides.js"))
        own = SHEET + ALONE[:ALONE.index("var PLANS")] + cells[:cells.index("function tableRules(")]
        for ask in ("TR().tword(", "R.cvLit(", "R.sparkAt(", "TR().flTest(", "R.tgcell(", "TR().tmatch(", "TR().treplOne(", "R.nfOf(", "TR().edgeOf(", "C().order(", "ask.page.grid().order(", "F().sorted("):
            self.assertIn(ask, own, "a sheet asks %s" % ask)
        self.assertFalse(re.search(r"localeCompare|Intl\.|toLocale|new RegExp\(", own), "a sheet has no order and no search of its own")
        self.assertIn("var sparkCols = TRULES.sparkCols;", slides)
        self.assertIn("TRULES.tcv(q)", slides)
        self.assertFalse(re.search(r"\btnum\(|\btdate\(|function sparkCols", slides), "the drawing works out no fact of colour by value")

    def test_a_sheet_has_no_ceiling_and_no_sentence_of_one(self):
        """Step DA4a3 (the owner, 22 December 2026: "No ceiling, 250,000 fast"): the limit of 5,000 rows by 200 columns and its sentences are
        gone from the code, the three languages and the Help."""
        self.assertFalse(re.search(r"\bLIMIT\b", code(read("templates", "cells.js")) + RULES + SHEET + ALONE), "PORTAL.cells holds no limit of a sheet's own")
        for f in ("../packages/ground-values/src/grid-pasted-text-split.ts", "templates/grid-pasted-text-split.js", "templates/grid.js", "templates/gridsheet.js", "../packages/ground-words/src/gridsheet-french-spanish.ts", "templates/gridsheet-french-spanish.js", "templates/views/data.js", "templates/shell/documents.js", "../packages/ground-keeping/src/documents-backup.ts", "../packages/ground-links/src/documents-formulas-across-sources.ts", "templates/sources.js", "../packages/ground-keeping/src/sources-parts.ts", "../packages/ground-links/src/sources-who-reads-joins.ts", "../packages/ground-counting/src/sources-columns-changes-headings.ts", "../packages/ground-formulas/src/sources-workbook-formulas.ts", "templates/shell/languages.js", "templates/help/manual.json"):
            t = read(*f.split("/"))
            self.assertFalse(re.search(r"cells\.LIMIT|X\.LIMIT|COPY_LIMIT|A sheet holds up to|larger than a sheet holds|ds-fig-limit|cp-why", t), "%s still carries the sheet's limit or its sentence" % f)

    def test_a_save_never_holds_the_page(self):
        d, i = code(read("templates", "shell", "documents.js")), code(read("templates", "ingest.js"))
        self.assertIn("function pgSlices(", d)
        self.assertIn('retyped: job("retyped"', i)
        self.assertIn("IN.retyped(", d)
        fn = d[d.index("function pgBeside("):d.index("function pgRefresh(")] + d[d.index("function pgLists("):d.index("function pgTotal(")]
        self.assertFalse(re.search(r"X\.table\(|X\.said\(sh\)|IN\.page\.align\(", fn), "a save writes no table of a cell each, reads no sheet whole in one go and aligns nothing on the page")
        self.assertIn("X.more(", fn)

    def test_one_engine_works_a_sheet_out_when_asked(self):
        f, cells = code(read("templates", "formula.js") + read("..", "packages", "ground-formulas", "src", "formula.ts")), code(read("templates", "cells.js")) + RULES + SHEET + ALONE
        self.assertIn("live: on(fmLive)", f)
        self.assertIn("moved: on(fmMoved)", f)
        self.assertRegex(f, r"function tcalc\(q: Loose\) \{\s*var R = [^\n]*\n\s*var go = function \(left\?: Loose\) \{ var K = fmLive\(", "the table's tcalc is the same rules, asked for every cell")
        self.assertIn("F().live(", cells)
        self.assertIn("F().moved(", cells)
        self.assertFalse(re.search(r"\b(?:F|formula)\(\)\.(tcalc|tres|follow|snap)\(", cells), "the sheet's rules work no sheet out whole and ask no cell where it went")

    def test_the_picks_and_words_of_a_formula_work_nothing_out(self):
        """step FS2: templates/fpicks.js, read with the card after the first screen, asks the one engine for what it needs (`inner`)
        and holds no rule that works a formula out; the engine holds none of its picks."""
        p, f, shell = code(read("templates", "fpicks.js") + read("..", "packages", "ground-formulas", "src", "fpicks.ts") + read("..", "packages", "ground-words", "src", "fpicks-functions-do-examples.ts") + read("templates", "fpicks-functions-do-examples.js")), code(read("templates", "formula.js") + read("..", "packages", "ground-formulas", "src", "formula.ts") + read("..", "packages", "ground-reading", "src", "formula-file-taken.ts") + read("..", "packages", "ground-reading", "src", "formula-language-workbook-writes.ts") + read("..", "packages", "ground-links", "src", "formula-term-names-another.ts")), read("templates", "shell.html")
        self.assertFalse(re.search(r"\bFNS(?:: [^=\n]+)? = \{|function (fmLex|fmTree|fmLive|tcalc)\b", p), "a second formula engine")
        self.assertFalse(re.search(r"\b(document|localStorage|querySelector|addEventListener|setTimeout|fetch)\b", p), "it names no page and no store")
        self.assertFalse(re.search(r"\bCARDS(?:: [^=\n]+)? = |function pk[A-Z]", f), "the engine holds a pick again")
        self.assertIn("/*@include fpicks.js*/\n/*@include fcard-headings-values-part.js*/\n/*@include fcard-first-rows-tried.js*/\n/*@include fcard.js*/", shell)

    def test_the_card_that_builds_a_formula_is_one_file(self):
        """Step FC1: the card stands in templates/fcard.js alone; the sheet, a slide's table and a dashboard's table are its hosts; it
        holds no formula rule of its own and names no place."""
        c = code(read("templates", "fcard.js") + read("..", "packages", "ground-formulas", "src", "fcard-headings-values-part.ts") + read("..", "packages", "ground-formulas", "src", "fcard-first-rows-tried.ts") + read("templates", "fcard-headings-values-part.js") + read("templates", "fcard-first-rows-tried.js"))
        self.assertIn("PORTAL.fcard = function (H)", c)
        self.assertFalse(re.search(r"\bFNS\s*=|\bCARDS\s*=|function fmTree|function tcalc|function pkRead|function pkWrite", c), "templates/fcard.js holds a formula rule of its own")
        self.assertFalse(re.search(r"\bSH\.|\bE\.tb|tbDo\(|PORTAL\.shell|PORTAL\.grid|PORTAL\.core", c), "the card asks its host, never a place by name")
        # since step FS1 its sentences read the sheet the host hands over by the sheet's own pure rules; what changes it is the host's act alone
        self.assertFalse(re.search(r"(PORTAL\.cells|\bX)\.(act|sheet|table|select)\(", c), "the card reads the sheet it is handed, never changes it nor makes one")
        for ask in ("H.cur()", "H.ask(", "H.shows(", "H.would(", "H.put(", "H.paint("):
            self.assertIn(ask, c, "the card asks its host: %s" % ask)
        data, tools = code(read("templates", "views", "data.js")), code(read("templates", "editor", "tabletools.js") + read("..", "packages", "ground-formulas", "src", "tabletools-formula-typed-said.ts"))
        self.assertEqual(data.count("PORTAL.fcard("), 1, "the sheet is a host of the one card")
        self.assertEqual(tools.count("P.fcard("), 1, "a slide's and a dashboard's table are a host of the one card")
        for f in (data, tools, code(read("templates", "editor", "pane.js")), code(read("templates", "editor", "dashtable.js"))):
            self.assertFalse(re.search(r"function fcSec|function fcWait|function fcNext|function fcPrev|PORTAL\.formula\.cards|formula\.told\(", f), "a second copy of the card that builds a formula")
        h = read("templates", "shell.html")
        self.assertEqual(h.count("/*@include fcard.js*/"), 1)
        self.assertLess(h.index("/*@include canvas.js*/"), h.index("/*@include fcard.js*/"))
        self.assertLess(h.index("/*@include fcard.js*/"), h.index("/*@include editor.js*/"))

    def test_the_card_that_tidies_is_one_file(self):
        """Step TL1: the card stands in templates/tidy.js alone, asks its host and PORTAL.cells, holds no rule of tidying and names no
        place; the look-alikes are the profile's one rule."""
        c, data, cells = code(read("templates", "tidy.js")), code(read("templates", "views", "data.js")), code(read("templates", "cells.js"))
        self.assertFalse(re.search(r"\bSH\.|PORTAL\.shell|PORTAL\.grid|PORTAL\.core|PORTAL\.profile|toUpperCase|toLowerCase|\.split\(", c), "the card asks its host and the rules")
        for ask in ("H.sheet()", "H.cols()", "H.act(", "H.paint()", "X.ahead(", "X.why("):
            self.assertIn(ask, c, "the card asks: %s" % ask)
        self.assertEqual(data.count("PORTAL.tidy("), 1, "the sheet is a host of the one card")
        self.assertIn("G.PORTAL.profile.alike(", cells); self.assertIn("ask.page.alike(", ALONE)
        self.assertIn("G.PORTAL.ledger.mix(", cells); self.assertIn("P.mix(", ALONE)
        self.assertEqual(read("templates", "shell.html").count("/*@include tidy.js*/"), 1)

    def test_the_cards_of_a_table_are_one_file(self):
        """Step TE3: the six cards stand in templates/tcards.js alone, ask their host and PORTAL.cells, name no place and hold no rule of
        a table; the menu and the tiles read one list of words."""
        c, data = code(read("templates", "tcards.js") + read("..", "packages", "ground-words", "src", "tcards-french-spanish-words.ts") + read("templates", "tcards-french-spanish-words.js")), code(read("templates", "views", "data.js"))
        self.assertFalse(re.search(r"\bSH\.|PORTAL\.(shell(?!\.lang\.more)|grid|core|history)|toLocaleLowerCase|function (tnum|tfmt|nfOf|cvOf|cellOf|edgeOf)\b", c), "the cards ask their host and the rules")
        for ask in ("H.sheet()", "H.chosen()", "H.act(", "H.paint()", "X.worn(", "X.why(", "X.draws(", "X.tells(X.act("):
            self.assertIn(ask, c, "the cards ask: %s" % ask)
        self.assertEqual(data.count("PORTAL.tcards("), 1, "the sheet is a host of the one set of cards")
        self.assertNotIn("Insert a column to the left", data, "the menu's words are the cards'")
        self.assertEqual(read("templates", "shell.html").count("/*@include tcards.js*/"), 1)

    def test_a_table_on_a_page_is_a_place_of_the_one_set_of_cards(self):
        """Step TE4a: a slide's and a dashboard's table are the second and third place of PORTAL.tcards, PORTAL.tidy and PORTAL.findbar, as of
        PORTAL.fcard: one host in the editing screen (`tbHost`), which hands the table as a sheet through the one seam and lays the sheet an
        act gives in the table's place as one step of Undo; the screen's own cards of a table's look and the acts they made are gone; what
        each did is recorded and the cards are held to it (tools/check-cells.mjs parts 16 and 28)."""
        ed = code(parts.read("editor.js") + parts.read("editor-tabletools-formula-typed-said.js"))
        for ask, n in (("P.tcards(tbHost())", 1), ("P.tidy({", 1), ("P.findbar({", 1), ("P.fcard({", 1), ("P.cells.sheet(q, [C.LIMITS.rows, C.LIMITS.cols])", 1), ("P.cells.table(s)", 1)):
            self.assertEqual(ed.count(ask), n, ask)
        for gone in ("tbFset", "tbFget", "tbEdge", "tbGallery", "tbThumb", "tbCvSet", "tbDvSet", "tbHide(", "tbGroup(", "tbTotals", "tbMerge", "tbEven", "tbAct(", "tbCan(", "tbInsRow", "tbInsCol", "tbDelRow(", "tbDelCol(", "tbMoveRow", "tbMoveCol", "tbFindRows", "ed-tb-styles", "E.fcSheet"):
            self.assertNotIn(gone, ed, "the editing screen's own %s is deleted" % gone)
        self.assertNotRegex(ed, r"C\.(tlook|trepl|tfind|order|tgroups)\(", "the screen asks no rule of a table's look, order, groups or search itself")
        row = re.search(r'\n    table: \["lookin", ([^\]]*), "stepsin"\]\.concat\(TAIL\)', read("templates", "views", "lib", "widgets", "cards.js")).group(1)
        self.assertEqual(json.loads("[" + row + "]"), ["tlook", "tnumber", "tcst", "tvalue", "tstyle", "tlines", "tcells", "ttidy", "tfc", "table", "fx", "size"], "the one card table names the cards of every table of cells, then the one card Table; Appears after them (step PS1)")
        rec = json.loads(read("tests", "table-acts-before.json"))
        self.assertGreater(len(rec), 400); self.assertEqual(len({r["name"] for r in rec}), 29, "what every card of before did is recorded, by kind")
        self.assertTrue(all(set(r) >= {"name", "press", "sel", "q", "was", "w"} for r in rec))
    def test_a_figure_is_asked_of_its_cell(self):
        """step TE3b: where the cell is at hand its figure is `tfig`'s, so words under Text are no figure and a duration is one, whoever asks: no
        rule reads a cell's words by `tnum` past it; the ways to write a figure stand in the rules file alone"""
        cells = code(read("templates", "cells.js")) + RULES + SHEET + ALONE
        rest = [l.strip()[:120] for l in cells.split("\n") if re.search(r"\btnum\((c|x|q|y|cell|R\[i\]\[j\])\.t\)", l)]
        ok = ("function tfig(", "WORKS.kin =", "function isPerCol", "function tper", "var out: Read[] = []; for (var i = B[0]")
        self.assertEqual([l for l in rest if not l.startswith(ok) and "var k = c.nf && c.nf.k, x = k ===" not in l], [])
        for f in ("templates/canvas/tabletools.js", "templates/canvas/sheetbook.js", "templates/grid-pasted-text-split.js", "templates/grid.js", "../packages/ground-reading/src/tabletools-pasted-cells.ts", "../packages/ground-reading/src/sheetbook-workbook-read.ts", "../packages/ground-values/src/tabletools-chart-cleaner.ts"):
            self.assertFalse(re.search(r"\btnum\((c|q|r\[k\])\.t\)", code(read(*f.split("/")))), "%s reads a cell's words past its form" % f)
        for f, t in self.scripts().items():
            if f not in ("templates/cells-table-rules.js", "templates/canvas/tabletools.js", "templates/canvas/sheetbook.js", "templates/tcards.js"):      # (sheetbook.js: the workbook's reader, moved out of tabletools.js by step WB1, not a line changed)
                self.assertNotRegex(t, r"k === \"(acc|sci|frac|dur)\"", "%s decides how a figure is written" % f)
        self.assertNotRegex(SHEET + code(read("..", "packages", "ground-formulas", "src", "formula.ts") + read("..", "packages", "ground-reading", "src", "formula-file-taken.ts") + read("..", "packages", "ground-reading", "src", "formula-language-workbook-writes.ts") + read("..", "packages", "ground-reading", "src", "wordsin-copied-words.ts")), r"k === [\"'](acc|sci|frac|dur)[\"']", "the sheet or the formula engine decides how a figure is written")
        self.assertEqual(len(re.findall(r"\bfunction laid\(", read("templates", "canvas", "tables.js"))), 1, "accounting and an angle are laid by one rule")

    def test_the_rules_file_is_read_with_the_canvas(self):
        """step TE1a: the one rules file is the canvas's part right after the formula rules, so the app, a downloaded file and every
        check that reads the canvas have it; the page reads it nowhere else"""
        self.assertEqual(parts.names("canvas.js")[:2], ["../formula.js", "../cells.js"])
        self.assertTrue(parts.read("canvas.js").startswith(read("templates", "formula.js") + read("templates", "cells.js")))
        h = read("templates", "shell.html")
        self.assertNotIn("/*@include cells.js*/", h, "the page reads the rules file with the canvas, never a second time")
        self.assertLess(h.index("/*@include canvas.js*/"), h.index("/*@include grid.js*/"))
        cells = code(read("templates", "cells.js"))
        top = cells[:cells.index("function tableRules(")] + cells[cells.index("G.PORTAL.cells = {"):]
        self.assertFalse(re.search(r"^  var [^\n]*\bG\.PORTAL\.(canvas|grid|formula)\b", top, flags=re.M), "its reads of the canvas, the formula engine and the grid stay lazy")
        self.assertFalse(re.search(r"^  var (?:[^\n]*\bask\.(?:canvas|formula|page\.grid)\(|(?![^\n]*\bfunction\b)[^\n]*(?:\bask\.(?:rules|page\.\w+)\(|\b(?:C|F|TR)\(\)))", SHEET, flags=re.M), "and so do those of the half that has moved")
        self.assertFalse(re.search(r"^  var (?:[^\n]*\bask\.(?:canvas|formula|page\.grid)\(|(?![^\n]*\bfunction\b)[^\n]*(?:\bask\.(?:rules|page\.\w+)\(|\b(?:C|F|TR)\(\)))", ALONE, flags=re.M), "and those of the app alone")

    # the table's rules that stand in the rules file (step TE1a): functions whose name is the table's alone, functions whose name other
    # parts of the page use for a thing of their own, and values
    T_OWN = ("nfOf", "cvOf", "dvOf", "flOf", "thid", "tcover", "moneySigns", "tnum", "tfig", "tkey", "roundUp", "apartBy3", "curSign", "tfmt", "tdate", "tdfmt", "tdOf",
             "tbody", "ttick", "tsay", "tshow", "tview", "tgroups", "tvals", "tfind", "trepl", "tkeep")
    T_SHARED = ("edgeOf", "cellOf", "table", "monthOf", "dayNo")
    T_VALUES = ("TMIN", "TPAD", "HAIR", "FIRM", "RULE", "TSTYLES", "TSTYLE", "TPARTS", "CELL_F", "SIDES", "NFS", "CVS", "NF_P", "NF_NG", "NF_FR", "CV_OP", "FLS", "MON", "DAY0")

    def scripts(self):
        out = {}
        for d, _, names in os.walk(os.path.join(ROOT, "templates")):
            for n in names:
                if n.endswith(".js"):
                    p = os.path.join(d, n)
                    out[os.path.relpath(p, ROOT).replace(os.sep, "/")] = code(read(p))
        out["../packages/ground-links/src/formula-term-names-another.ts"] = code(read("..", "packages", "ground-links", "src", "formula-term-names-another.ts"))
        return out

    def second(self, src):
        """what holds a table's rule a second time: the canvas's two files read every name from the rules and define none, no other script
        defines the table's own names"""
        out, canvas = [], src["templates/canvas/tables.js"] + src["templates/canvas/tabletools.js"]
        cells, pasted = src["templates/cells.js"], code(read("..", "packages", "ground-reading", "src", "tabletools-pasted-cells.ts") + read("..", "packages", "ground-values", "src", "tabletools-chart-cleaner.ts"))
        self.assertIn("return G.PORTAL.cutCellsTableRules.cellsTableRules({", cells)
        rules, left = RULES, cells[cells.index("function tableRules("):cells.index("G.PORTAL.cells = {")]
        for name in self.T_OWN + self.T_SHARED:
            if len(re.findall(r"^  function %s\(" % name, rules, flags=re.M)) != 1:
                out.append("%s is not one rule of PORTAL.cells.rules" % name)
            if re.search(r"\bfunction %s\(" % name, left):
                out.append("templates/cells.js holds a second %s" % name)
            if not re.search(r"\b%s: on\((?:figures\.|cleaners\.)?%s\)" % (name, name), rules):
                out.append("PORTAL.cells.rules does not answer %s" % name)
            if len(re.findall(r"\b%s = TRULES\.%s\b" % (name, name), canvas)) != 1:
                out.append("the canvas does not read %s from PORTAL.cells.rules" % name)
            if re.search(r"\bfunction %s\(" % name, canvas) or re.search(r"\bfunction %s[(<]" % name, pasted):
                out.append("the canvas holds a second %s" % name)
        for name in self.T_OWN:
            for f in sorted(src):
                if f not in ("templates/cells-table-rules.js", "templates/canvas/tables.js", "templates/canvas/tabletools.js") and re.search(r"\bfunction %s\(" % name, src[f]):
                    out.append("%s holds a second %s" % (f, name))
            if re.search(r"\bfunction %s[(<]" % name, code(read("..", "packages", "ground-formulas", "src", "formula.ts"))):
                out.append("packages/ground-formulas/src/formula.ts holds a second %s" % name)
            for f in ("formula-file-taken.ts", "formula-language-workbook-writes.ts", "sheetbook-workbook-read.ts", "wordsin-copied-words.ts"):
                if re.search(r"\bfunction %s[(<]" % name, code(read("..", "packages", "ground-reading", "src", f))):
                    out.append("packages/ground-reading/src/%s holds a second %s" % (f, name))
            if re.search(r"\bfunction %s\(" % name, SHEET):
                out.append("packages/ground-sheet/src/cells.ts holds a second %s" % name)
            if re.search(r"\bfunction %s\(" % name, ALONE):
                out.append("packages/ground-sheet/src/cells-app-alone.ts holds a second %s" % name)
        for name in self.T_VALUES:
            if not re.search(r"\b%s: (?:figures\.|cleaners\.|ask\.)?%s\b" % (name, name), rules) or len(re.findall(r"\b%s = TRULES\.%s\b" % (name, name), canvas)) != 1:
                out.append("%s is not a value of PORTAL.cells.rules that the canvas reads there" % name)
            if re.search(r"\b%s = (?!TRULES\.)" % name, canvas) or re.search(r"\b%s(?:: [^=\n]+)? = " % name, pasted):
                out.append("the canvas holds a second %s" % name)
        return out

    def test_the_table_holds_none_of_its_rules(self):
        """step TE1a: a table's rules stand in the one rules file; the canvas keeps every name, read from there, and hands in what they ask"""
        src = self.scripts()
        self.assertEqual(self.second(src), [])
        t = src["templates/canvas/tables.js"]
        self.assertEqual(t.count("TRULES.reads("), 1)
        self.assertIn("var TRULES = G.PORTAL.cells.rules;", t)
        for kept in ("function tcols(q) {", "G.PORTAL.formula.reads("):
            self.assertIn(kept, t)
        cells = src["templates/cells.js"]
        self.assertEqual((cells + ALONE).count("function tableRules("), 1)
        self.assertIn("rules: tableRules()", cells)
        hand = re.search(r"TRULES\.reads\(function \(\) \{ return \{ ([^}]*) \}; \}\);", t).group(1)
        asked = re.findall(r"\bgiven\.(\w+) = H\.\1;", RULES)
        self.assertEqual([x.split(":")[0] for x in hand.split(", ")], asked, "the canvas hands in exactly what the rules ask of it")
        # planted: a rule written back into the canvas, a second copy in another script, a value of the canvas's own
        for f, text, said in (("templates/canvas/tabletools.js", "\n  function tshow(q, fl) { var n = 0; return { rows: [], n: n }; }\n", "the canvas holds a second tshow"),
                              ("templates/grid.js", "\n  function tfmt(n, nf) { return String(n); }\n", "templates/grid.js holds a second tfmt"),
                              ("templates/canvas/tables.js", "\n  var CVS = [\"scale\"];\n", "the canvas holds a second CVS")):
            got = self.second(dict(src, **{f: src[f] + text}))
            self.assertTrue(any(said in g for g in got), "the planted case was not found: %s (%s)" % (said, got))


if __name__ == "__main__":
    unittest.main()
