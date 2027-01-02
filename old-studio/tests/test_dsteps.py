"""Steps on a dashboard as values (plan step U6 of docs/plan-editor.md; the owner's observations 94, 88, 90 and 108).

What a dashboard's strip of steps is, how it is handed as a thing and how what the slide's code changed on it is kept (plan step AF-B),
what a step chosen does to each tile and which tab it shows are rules of values in one part of the KPI engine, templates/views/lib/widgets/dsteps.js
(PORTAL.dsteps), which names no page and no screen and asks the canvas's one rule (`PORTAL.canvas.step`) for what a step does.
tools/check-dsteps.mjs reads that part beside the canvas, in Node; this holds that it passes and that the engine, the editing screen and
the panel's cards ask it instead of deciding again."""
import os
import shutil
import subprocess
import unittest

from engine import parts

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class DashSteps(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rules_of_steps_on_a_dashboard_are_values(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-dsteps.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)

    def test_the_engine_and_the_screen_ask_the_one_rule(self):
        names = parts.names("views/lib/widgets.js")
        self.assertIn("dsteps.js", names)
        self.assertLess(names.index("tabs.js"), names.index("dsteps.js"))
        eng = parts.read("views/lib/widgets.js")
        for ask in ("DS.strip(", "DS.show(", "DS.chips(", "DS.thing(", "DS.of(", "DS.keep(", "PORTAL.dsteps.shows("):
            self.assertIn(ask, eng, "the engine no longer asks %s" % ask)
        own = eng.split("PORTAL.dsteps = (function () {")[1].split("})();")[0]
        self.assertIn("C().step(", own, "what a step does to a tile is the canvas's one rule")
        self.assertNotIn('"Soon"', eng.split("var KINDS")[1].split("function low")[0].replace('"Ask Madav", soon: true', ""), "Steps on a dashboard's bar is live")
        ed = parts.read("editor.js") + parts.read("editor-tabletools-formula-typed-said.js") + parts.read("../../packages/ground-values/src/hero-band-kept.ts")
        self.assertIn("O_DASH.api.stepsStart()", ed)
        self.assertIn('P.cards.of("strip", { mode: "dash", where: "dash" }), thingCards([S.strip], S.strip, "strip")', ed)      # the one builder (plan step OL1), the slide's strip's own maker (plan step AF-B)
        self.assertNotIn("PORTAL.dsteps.", ed, "the screen decides nothing about steps: it asks the engine")

    def test_one_drawer_and_one_player(self):
        """Plan steps AF-B2 and AF-B3 (the audit's finding F1, rows 17 and 20; the owner's observations 249, 274 and 327): a dashboard's
        strip is drawn, a step laid, walked and played by the canvas's own code; the engine's second drawer and player stay deleted."""
        eng, cv, ed = parts.read("views/lib/widgets.js") + parts.read("../../packages/ground-words/src/plot-whether-less-measure.ts") + parts.read("../../packages/ground-counting/src/ledger.ts") + parts.read("views/lib/widgets-ledger-figure-asked-once.js") + parts.read("../../packages/ground-counting/src/columns.ts") + parts.read("views/lib/widgets-columns-lines-added.js") + parts.read("../../packages/ground-counting/src/figures.ts") + parts.read("views/lib/widgets-figures-rules-right.js") + parts.read("../../packages/ground-counting/src/order.ts") + parts.read("views/lib/widgets-order-members-stand.js") + parts.read("views/lib/widgets-plot-whether-less-measure.js") + "".join(parts.read("../../packages/ground-counting/src/" + f + ".ts") + parts.read("views/lib/widgets-" + f + ".js") for f in ("beside-figures-several-measures", "dctl-does-line-pass", "dctl-press-mark", "fillmap-name-matched-country", "goal-borders-change-same", "lines-let-through-sums", "noted-period-over-whether", "tablook-totals-averages-changes", "times-period-line")), parts.read("canvas.js") + parts.read("cells-table-rules.js") + parts.read("cells-app-alone.js") + parts.read("../../packages/ground-figures/src/guides-units.ts") + parts.read("../../packages/ground-figures/src/model-rounding.ts") + parts.read("canvas-guides-units.js") + parts.read("canvas-model-rounding.js"), parts.read("editor.js")
        for gone in ("function stepRow(", "function stepPaint(", "var FLOW", "function flowTick(", "function flowHalt(", "function flowMark(", "DS.spot(", "DS.walk(", "DS.secs(", "enterPlay(", "enterTimes("):
            self.assertNotIn(gone, eng, "the engine draws and plays nothing of the steps: %s" % gone)
        own = eng.split("PORTAL.dsteps = (function () {")[1].split("})();")[0]
        for gone in ("function spot(", "function walk(", "function secs("):
            self.assertNotIn(gone, own, "PORTAL.dsteps reads and keeps: %s is deleted" % gone)
        for ask in ("CV.stripTile(q, {", "CV.stepper({ root: function () { return BOARD; }, tile: STILE", "PORTAL.canvas.stepMarks(node,", "PORTAL.spotlight.round("):
            self.assertIn(ask, eng, "the engine asks the canvas: %s" % ask)
        for one in ("function stripDraw(", "function stripTile(", "function stepMarks(", "function stepShow(", "function stepper("):
            self.assertEqual(cv.count(one), 1, "%s is written once" % one)
        self.assertIn("function stripOf(n, q) { stripDraw(n, q, {", cv, "a slide's strip is the one drawer's")
        self.assertIn("SLR.round(bx,", cv, "a dashboard's light is the spotlight's own rule, asked where a step is laid")
        self.assertEqual(ed.count("function spSec("), 1, "the spotlight card is made once")
        self.assertIn('(q.tile || E.mode === "slide")', ed, "the card shows on a slide's strip and a dashboard's")

    def test_a_dashboards_steps_are_the_slides_steps(self):
        """Plan step AF-B (the audit's finding F1; the owner's observations 249, 250 and 274): the cards, the rows and every change of
        a dashboard's steps are the slide's own, made for the strip and the tiles handed as things; nothing is written a second time."""
        eng, ed = parts.read("views/lib/widgets.js") + parts.read("../../packages/ground-words/src/plot-whether-less-measure.ts") + parts.read("../../packages/ground-counting/src/ledger.ts") + parts.read("views/lib/widgets-ledger-figure-asked-once.js") + parts.read("../../packages/ground-counting/src/columns.ts") + parts.read("views/lib/widgets-columns-lines-added.js") + parts.read("../../packages/ground-counting/src/figures.ts") + parts.read("views/lib/widgets-figures-rules-right.js") + parts.read("../../packages/ground-counting/src/order.ts") + parts.read("views/lib/widgets-order-members-stand.js") + parts.read("views/lib/widgets-plot-whether-less-measure.js") + "".join(parts.read("../../packages/ground-counting/src/" + f + ".ts") + parts.read("views/lib/widgets-" + f + ".js") for f in ("beside-figures-several-measures", "dctl-does-line-pass", "dctl-press-mark", "fillmap-name-matched-country", "goal-borders-change-same", "lines-let-through-sums", "noted-period-over-whether", "tablook-totals-averages-changes", "times-period-line")), parts.read("editor.js") + parts.read("editor-tabletools-formula-typed-said.js")
        own = eng.split("PORTAL.dsteps = (function () {")[1].split("})();")[0]
        for gone in ("function start(", "function add(", "function rename(", "function remove(", "function drop(", "function order(", "function put(", "function set(",
                     "function pace(", "function colour(", "function enterPut(", "function part(", "function read(", "function track("):
            self.assertNotIn(gone, own, "PORTAL.dsteps reads and keeps: %s is the slide's code's to do" % gone)
        for gone in ("stepAdd:", "stepRename:", "stepRemove:", "stepsDrop:", "stepOrder:", "stepPut:", "stepSet:", "stepPace:", "stepColour:", "stepPart:", "stepRead:", "stepTrack:", "enterPut:"):
            self.assertNotIn("    " + gone + " function", eng, "the dashboard's doorway for the steps is one: stepsPut")
        self.assertIn("stepsPut: function (v, o)", eng)
        self.assertIn("stepThings: function ()", eng)
        for gone in ("function stripCards(", "function dStepRow(", "function dEnterRows(", "function dEnterNow(", "function dStepGet(", "function dStepSet(", '"ds.', "ed-ds-in", "ed-ds-se-", "ed-dsn-",
                     "api.stepAdd(", "api.stepSet(", "api.stepPut(", "api.enterPut(", "api.stepPace(", "api.stepColour(", "api.stepRename(", "api.stepRemove(", "api.stepsDrop(", "api.stepPart(", "A.enterPut(", "A.stepSet(", "A.stepPace(", "A.stepOrder("):
            self.assertNotIn(gone, ed, "a second writing of the steps on the editing screen: %s" % gone)
        for one in ("function stripOwn(", "function stepRow(i) {", "function showsSec(", "function enterRows(", "function enterNow(", "function stepCtxGet(", "function stepCtxSet(", "function tileSteps(", "function stepEdit("):
            self.assertEqual(ed.count(one), 1, "%s is written once" % one)
        self.assertIn("O_DASH.api.stepsPut(", ed)
        self.assertIn("O_DASH.api.stepThings()", ed)


if __name__ == "__main__":
    unittest.main()
