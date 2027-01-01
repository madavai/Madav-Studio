"""The budgets on counts (plan step PF1 of docs/plan-editor.md; the deep review's D7): what one action on a slide runs, counted, held
under the ceilings of tools/perf/budgets.json, and every living block kind's figures and marks the same with the ledger on and off
(Object.is). tools/perf/budget.js runs the built page in a browser; where Node, Playwright or its browser is missing it is skipped and
says so (the hand-started job's three systems run the walkthrough's browser in a later step).

Since step CL8 (the built-in pages left the code) the dashboard every tool here measures is the walk's own small one, "Walk sales"
(tools/walkdash.js, a dashboard made from a file), where Chargeback, Projects, People and the Ops KPI blocks were measured before."""
import json
import os
import shutil
import subprocess
import unittest
from tests import moved

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def browser():
    if not shutil.which("node"):
        return False
    run = subprocess.run(["node", "-e", "const { chromium } = require('playwright'); chromium.launch().then((b) => b.close()).then(() => process.exit(0), () => process.exit(1))"],
                         capture_output=True, text=True, cwd=ROOT, timeout=60)
    return run.returncode == 0


class Budgets(unittest.TestCase):
    def test_the_ceilings_are_counts_with_their_reason(self):
        c = json.load(open(os.path.join(ROOT, "tools", "perf", "budgets.json"), encoding="utf-8"))
        self.assertIn("about", c)
        for step in ("slide.nudge", "slide.undo", "slide.addBlock", "slide.blockNudge", "slide.blockUndo"):
            self.assertIn(step, c["steps"])
        self.assertEqual(c["steps"]["slide.blockNudge"]["cube"], 0)
        self.assertLessEqual(c["steps"]["slide.blockNudge"]["made"], 1)
        self.assertLessEqual(c["steps"]["slide.addBlock"]["cube"], 150)
        # plan step PF2: a nudge lays no layer over the slide and builds no pane, reads next to nothing back, and a thing chosen again builds no pane
        for step in ("slide.nudge", "slide.undo"):
            self.assertEqual(c["steps"][step]["drawOver"], 0)
            self.assertEqual(c["steps"][step]["paneFrame"], 0)
            self.assertLessEqual(c["steps"][step]["readKB"], 2)
            self.assertLessEqual(c["steps"][step]["strKB"], 40)
        self.assertEqual(c["steps"]["slide.pickBack"]["paneFrame"], 0)
        # plan step PF4: a dashboard asks each question once; a filter taken off works nothing out; a block added there passes over
        # the lines a few times (5,525 calls of `cube` before)
        for step in ("dash.open", "dash.filter", "dash.unfilter", "dash.addBlock", "dash.blockUndo"):
            self.assertIn("cube0", c["steps"][step])
        self.assertEqual(c["steps"]["dash.unfilter"]["cube0"], 0)
        self.assertLessEqual(c["steps"]["dash.addBlock"]["cube0"], 30)
        # plan step PF12: a click at the top draws the tiles in view in its own task; a file's dashboard finds a filter put back in the book
        self.assertLess(c["steps"]["dash.filterTop"]["tileNow"], c["steps"]["dash.filterTop"]["tileDraw"])
        for step in ("file.unfilter", "file.refilter"):
            self.assertEqual(c["steps"][step]["cube0"], 0)
            self.assertEqual(c["steps"][step]["sums"], 0)
        # plan steps PF7 and PF8: a dashboard at rest runs nothing, a return to the home draws nothing again and reads next to nothing,
        # a screen or a window opened and shut leaves no timer, and the views wear one shared stylesheet, not a copy each
        self.assertEqual(c["steps"]["still.dashboard"], {"frames": 0, "timers": 0})
        self.assertEqual(c["steps"]["still.homeBack"]["redrawn"], 0)
        self.assertLessEqual(c["steps"]["still.homeBack"]["parsedKB"], 50)
        for step in ("leak.editor", "leak.dashedit", "leak.gallery"):
            self.assertEqual(c["steps"][step]["timers"], 0)
        self.assertLessEqual(c["steps"]["style.views"]["styleKB"], 400)
        # plan step PF5: one change on a dashboard's editing screen draws the tile it changed alone
        for step in ("dash.editForm", "dash.editWidth", "dash.editUndo"):
            self.assertLessEqual(c["steps"][step]["tileDraw"], 1)
        # plan step PF3b: a save writes the slide that changed, not the presentation
        self.assertLessEqual(c["steps"]["save.one"]["writeKB"], 8)

    def test_a_data_sources_page_passes_over_no_row_where_it_need_not(self):
        # plan step DA3p1 of the data build (the owner, 20 December 2026: 250,000 rows the guarded speed, never a ceiling): on the page
        # of a data source of 250,000 rows a scroll asks no column and no order, a sort is one order, a column's filter asks the
        # profile once, a tile of the list reads no row; the counts are the grid's own (`PORTAL.ledger.did`), never milliseconds
        c = json.load(open(os.path.join(ROOT, "tools", "perf", "budgets.json"), encoding="utf-8"))
        src = open(os.path.join(ROOT, "tools", "perf", "budget.js"), encoding="utf-8").read()
        known = json.loads(src.split("const KNOWN = ", 1)[1].split(";", 1)[0])
        grid = open(os.path.join(ROOT, "templates", "grid.js"), encoding="utf-8").read()
        for k in ("gridCol", "gridOrder"):
            self.assertIn(k, known)
            self.assertIn('.did("%s")' % k, grid, k + " is not counted by the grid")
        self.assertIn("profile", known)
        self.assertIn("250000, 12", src, "the data steps run at the owner's 250,000 rows")
        steps = c["steps"]
        for step in ("data.open", "data.scroll", "data.sort", "data.sortAgain", "data.filterOpen", "data.filterAgain", "data.search", "data.searchNext", "data.list"):
            self.assertIn(step, steps)
            self.assertIn(step, c["works"], step + " names no work it is known to do")
            for k in steps[step]:
                self.assertIn(k, known, step + ": " + k)
        for step in ("data.scroll", "data.filterAgain", "data.list"):
            self.assertEqual((steps[step]["gridCol"], steps[step]["gridOrder"], steps[step]["profile"]), (0, 0, 0))
            self.assertLess(steps[step]["called"], 250000, step + ": fewer calls than there are rows")
        for step in ("data.sort", "data.sortAgain", "data.searchNext"):
            self.assertEqual((steps[step]["gridCol"], steps[step]["gridOrder"]), (0, 1))
        # step DA3p2d: a column's filter asks its one column's facts, never the whole profile; a sort adds up no total's line
        self.assertEqual((steps["data.filterOpen"]["profile"], steps["data.filterOpen"]["profileCol"]), (0, 1))
        self.assertEqual((steps["data.open"]["gridFoot"], steps["data.sort"]["gridFoot"], steps["data.sortAgain"]["gridFoot"]), (1, 0, 0))
        self.assertEqual(steps["data.open"]["profile"], 0)
        # step DA3p2a: a save writes each part of a source once and reads none back; the store counts its own parts
        self.assertIn("data.keep", steps)
        self.assertIn("partPut", c["works"]["data.keep"])
        self.assertEqual(steps["data.keep"]["partGet"], 0)
        store = open(os.path.join(ROOT, "..", "packages", "ground-keeping", "src", "ingest-browser-store-unsaved.ts"), encoding="utf-8").read()
        for k in ("partPut", "partGet", "headGet"):
            self.assertIn(k, known)
            self.assertIn('ask.did("%s")' % k, store, k + " is not counted by the store")
        self.assertIn("did: didPart, touch:", open(os.path.join(ROOT, "templates", "ingest.js"), encoding="utf-8").read())
        # step DA3p2b: the app's start with ten sources kept reads their heads alone, no part; a source's page reads its parts once
        for step in ("data.start", "data.page", "data.pageAgain"):
            self.assertIn(step, steps)
            self.assertIn(step, c["works"], step + " names no work it is known to do")
        self.assertEqual(steps["data.start"]["partGet"], 0)
        self.assertIn("headGet", c["works"]["data.start"])
        self.assertIn("partGet", c["works"]["data.page"])
        self.assertEqual(steps["data.pageAgain"]["partGet"], 0)
        # no stop on a file's rows stands in the reader
        reader = open(os.path.join(ROOT, "templates", "ingest.js"), encoding="utf-8").read() + "".join(open(os.path.join(ROOT, "..", "packages", "ground-reading", "src", f), encoding="utf-8").read() for f in ("ingest-cells.ts", "ingest-figures.ts", "ingest-tables.ts", "ingest.ts")) + open(os.path.join(ROOT, "..", "packages", "ground-keeping", "src", "ingest-browser-store-unsaved.ts"), encoding="utf-8").read()
        self.assertNotIn("200000", reader)
        self.assertNotIn("Choose a smaller one", reader)

    def test_every_budget_is_counted_by_the_engines_never_by_a_name(self):
        # plan step PF11: the shrinker (PF10) shortens a function's inner name, so a count by name read 0 and passed without measuring;
        # each such count is the engine's own (`PORTAL.ledger.did`), and a step known to do the work must read more than 0
        c = json.load(open(os.path.join(ROOT, "tools", "perf", "budgets.json"), encoding="utf-8"))
        src = open(os.path.join(ROOT, "tools", "perf", "budget.js"), encoding="utf-8").read()
        self.assertNotIn("functionName", src)
        known = json.loads(src.split("const KNOWN = ", 1)[1].split(";", 1)[0])
        named = ("drawPart", "redrawOne", "drawStage", "drawOver", "paneFrame", "cube", "cube0", "figs0")
        tpl = ""
        for d, _, fs in os.walk(os.path.join(ROOT, "templates")):
            for f in fs:
                if f.endswith(".js"):
                    tpl += open(os.path.join(d, f), encoding="utf-8").read()
        for k in named:
            self.assertIn(k, known)
            self.assertIn('.did("%s")' % k, tpl, k + " is not counted by its engine")
        for step, ceil in c["steps"].items():
            if step.startswith(("slide.", "dash.")):
                for k in ceil:
                    self.assertIn(k, known, step + ": " + k)
        works = c["works"]
        for k in named:
            self.assertTrue(any(k in w for w in works.values()), k + " is known to do work in no step")
        for step, w in works.items():
            self.assertIn(step, c["steps"])
            for k in w:
                self.assertIn(k, known)
        self.assertIn("drawPart", works["slide.nudge"])
        self.assertIn("cube0", works["dash.open"])

    @unittest.skipUnless(browser(), "Node, Playwright or its browser is not installed")
    def test_one_change_asks_the_engine_once_and_every_figure_stays(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "perf", "budget.js")], capture_output=True, text=True, cwd=ROOT, timeout=480)
        out = (run.stdout.strip().splitlines() or ["{}"])[-1]
        self.assertEqual(run.returncode, 0, out + run.stderr[-2000:])
        r = json.loads(out)
        self.assertEqual(r["over"], [])
        self.assertGreater(r["exact"]["compared"], 1000)
        self.assertEqual(r["exact"]["differCount"], 0)

    @unittest.skipUnless(browser(), "Node, Playwright or its browser is not installed")
    def test_nothing_left_behind_nothing_moving_unseen(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "perf", "still.js")], capture_output=True, text=True, cwd=ROOT, timeout=400)
        out = (run.stdout.strip().splitlines() or ["{}"])[-1]
        self.assertEqual(run.returncode, 0, out + run.stderr[-2000:])
        r = json.loads(out)
        self.assertEqual(r["over"], [])
        self.assertEqual(r["errors"], [])

    @unittest.skipUnless(browser(), "Node, Playwright or its browser is not installed")
    def test_how_to_is_a_measured_case(self):
        # step SP5 (observation 476, cause 8): the example's largest dashboard in the app people open: its opening, a tab, an opening
        # again and its stillness held as counts, never as seconds
        c = json.load(open(os.path.join(ROOT, "tools", "perf", "budgets.json"), encoding="utf-8"))["steps"]
        self.assertEqual(c["big.still"], {"frames": 0, "timers": 0, "layouts": 0, "styles": 0})
        for step in ("big.first", "big.tabNew", "big.tabSeen", "big.again", "big.fresh", "big.freshTab", "big.reopened", "big.reopenedTab"):
            self.assertEqual((c[step]["boards"], c[step]["unseen"]), (1, 0), step)      # one draw an opening or a tab, none of a dashboard that does not show
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "perf", "large.js"), "hold"], capture_output=True, text=True, cwd=ROOT, timeout=400)
        out = (run.stdout.strip().splitlines() or ["{}"])[-1]
        self.assertEqual(run.returncode, 0, out + run.stderr[-2000:])
        r = json.loads(out)
        self.assertEqual(r["over"], [])
        self.assertEqual(set(r["steps"]), {k for k in c if k.startswith("big.")})

    @unittest.skipUnless(browser(), "Node, Playwright or its browser is not installed")
    def test_a_save_writes_the_slide_that_changed_alone(self):
        # plan step PF3b: on forty slides with pictures one change writes that slide alone (the whole presentation before), and the
        # presentation carried into the browser's database reads back the same (tools/check-cvstore.js)
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "perf", "save.js")], capture_output=True, text=True, cwd=ROOT, timeout=300)
        out = (run.stdout.strip().splitlines() or ["{}"])[-1]
        self.assertEqual(run.returncode, 0, out + run.stderr[-2000:])
        r = json.loads(out)
        self.assertEqual(r["over"], [])
        self.assertGreater(r["before"]["writeKB"], 50 * r["after"]["writeKB"])
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-cvstore.js")], capture_output=True, text=True, cwd=ROOT, timeout=300)
        self.assertEqual(run.returncode, 0, run.stdout[-3000:] + run.stderr[-2000:])
        self.assertIn("checks passed", run.stdout)

    @unittest.skipUnless(browser(), "Node, Playwright or its browser is not installed")
    def test_what_is_drawn_late_or_kept_reads_as_drawn_at_once(self):
        # plan step PF5 (the deep review's D3): tiles below the fold drawn late, and tiles kept on the editing screen, read the same as
        # every tile drawn at once: their words, classes and the figures a reader is handed; a long page leaves tiles for later
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "perf", "late-check.js"), "quick"], capture_output=True, text=True, cwd=ROOT, timeout=400)
        out = (run.stdout.strip().splitlines() or ["{}"])[-1]
        self.assertEqual(run.returncode, 0, out + run.stderr[-2000:])
        r = json.loads(out)
        self.assertEqual(r["differCount"], 0, out)
        self.assertGreater(r["compared"], 50)
        self.assertGreater(r["kept"]["form"], 4)
        self.assertGreater(r["late"].get("laptop:page-walkdash:filter", 0), 0, "plan step PF12: a click at the top leaves the tiles below the fold for later")

    @unittest.skipUnless(browser(), "Node, Playwright or its browser is not installed")
    def test_a_blocks_own_measures_through_the_book_read_the_same(self):
        # plan step PF12: a block's measures that read its own lines (a dashboard made from a file: the sample's largest file made into
        # one, and since step CL8 the walk's own dashboard where the Ops KPI blocks stood) asked through the engine's book: every tile's
        # words and the reader's figures the same with the book, the lists made once and the columns' way on and off
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "perf", "joined-check.js"), "quick"], capture_output=True, text=True, cwd=ROOT, timeout=480)
        out = (run.stdout.strip().splitlines() or ["{}"])[-1]
        self.assertEqual(run.returncode, 0, out + run.stderr[-2000:])
        r = json.loads(out)
        self.assertEqual(r["differCount"], 0, out)
        self.assertGreater(r["compared"], 40)
        self.assertEqual(sorted(r["kept"]), ["file", "walk"])
        for w, k in r["kept"].items():
            self.assertGreater(k[4], k[2], w + ": a filter put back is answered from the book")

    def test_a_large_save_and_copy_are_held_by_counts(self):
        # step HF8 (points F455 and F456; the owner, 24 December 2026, of his list of 93,781 rows: "[The app] can't make a copy. It's not fast." and "saving a datasource takes a
        # long time too"): the reader counts how often it works a cell's rule out, and a large text read on the page's own thread; a copy as a free sheet hands its text to the
        # reading worker; the ceilings stand in budgets.json and say about one rule a cell, nothing read on the page, no part read back
        c = json.load(open(os.path.join(ROOT, "tools", "perf", "budgets.json"), encoding="utf-8"))
        tool = open(os.path.join(ROOT, "tools", "perf", "bigsave.js"), encoding="utf-8").read()
        known = json.loads(tool.split("const KNOWN = ", 1)[1].split(";", 1)[0])
        reader = open(os.path.join(ROOT, "templates", "ingest.js"), encoding="utf-8").read()
        shell = open(os.path.join(ROOT, "templates", "shell", "documents.js"), encoding="utf-8").read()
        for k in ("cellRule", "cellAsk"):
            self.assertIn(k, known)
            self.assertIn("d." + k + " = ", reader, k + " is not counted by the reader")
        reading = open(os.path.join(ROOT, "..", "packages", "ground-reading", "src", "ingest.ts"), encoding="utf-8").read()
        self.assertEqual((reading.count('ask.did("readHere")'), reader.count("did: didPart, ruled: ruledDid,")), (2, 1), "a text read on the page is not counted, whole or in parts")
        self.assertIn("93781", tool, "the measure runs at the owner's 93,781 rows")
        cells = 93781 * 20
        for step in ("data.copyBig", "data.saveBig"):
            self.assertIn(step, c["steps"])
            for k in c["steps"][step]:
                self.assertIn(k, known, step + ": " + k)
            self.assertEqual((c["steps"][step]["readHere"], c["steps"][step]["partGet"]), (0, 0))
            self.assertLess(c["steps"][step]["cellRule"], 1.5 * cells, step + ": a cell's rule is worked out about once a cell")
            self.assertIn("cellRule", c["works"][step])
        self.assertIn('IN.copied("Typed figures.csv", new Blob(', shell, "a large copy's text is read by the reading worker")
        self.assertNotIn('IN.any("Typed figures.csv"', shell + moved.left(), "a copy is never read by the page's own job again")

    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_reader_finds_a_cell_in_a_few_looks_whatever_the_column(self):
        # step HF8 (decision 10018, found by its review): a column of a word, 47,000 figures, the same word, then codes had the reader walk the figures again for every code (a file read in 62 s for
        # 14); tools/perf/shapes.js counts the places looked at, on thirteen made shapes of column, under the one ceiling of budgets.json
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "perf", "shapes.js")], capture_output=True, text=True, cwd=ROOT, timeout=120)
        self.assertEqual(run.returncode, 0, run.stdout[-3000:] + run.stderr[-1000:])
        self.assertEqual(json.loads(run.stdout.strip().splitlines()[-1])["over"], [])

    @unittest.skipUnless(browser(), "Node, Playwright or its browser is not installed")
    def test_a_large_save_and_copy_read_each_cell_once_and_never_on_the_pages_thread(self):
        # step HF8: tools/perf/bigsave.js brings a made-up list of 93,781 rows by 20 columns in, makes a copy as A free sheet and saves one changed cell: the counts under their
        # ceilings, five different things said at least while each works, the sheet scrolled while the save worked, what was kept as it should be
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "perf", "bigsave.js")], capture_output=True, text=True, cwd=ROOT, timeout=900)
        out = (run.stdout.strip().splitlines() or ["{}"])[-1]
        self.assertEqual(run.returncode, 0, out + run.stderr[-2000:])
        r = json.loads(out)
        self.assertEqual(r["over"], [])
        self.assertEqual(set(r["steps"]), {"data.copyBig", "data.saveBig"})
        self.assertEqual(r["steps"]["data.saveBig"]["moved"], 1)


if __name__ == "__main__":
    unittest.main()
