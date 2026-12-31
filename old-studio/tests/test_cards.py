"""One panel and one formatting model on a dashboard (plan step U3 of docs/plan-editor.md; the owner's observations 90, 91 and 108).

Which cards a chosen thing's panel shows and in which order (a dashboard's tile of each kind, a slide's thing), a tile's look read into
the panel's values and written back, what Copy the look takes and gives, and the list of everything on a dashboard are rules of values in
one part of the KPI engine, templates/views/lib/widgets/cards.js (PORTAL.cards), which names no page and no screen.
tools/check-cards.mjs reads that part alone, in Node; this holds that it passes, and that the editing screen, the format ribbon's writer
and the engine ask it instead of deciding again."""
import os
import shutil
import subprocess
import unittest

from engine import parts

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class Cards(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rules_of_the_cards_the_look_the_brush_and_the_list_are_values(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-cards.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)

    def test_the_screen_and_the_engine_ask_the_one_rule(self):
        self.assertEqual(parts.names("views/lib/widgets.js")[:3], ["tabs.js", "inserts.js", "cards.js"])
        self.assertIn("dashpanel.js", parts.names("editor.js"))
        ed = parts.read("editor.js") + parts.read("editor-tabletools-formula-typed-said.js")
        # a slide's thing and a dashboard's tile are given their cards by ONE builder from ONE table (plan step OL1)
        self.assertIn("pane.js", parts.names("editor.js"))
        pane = ed.split("    function paneSecs(S) {")[1].split("\n    }\n")[0]
        self.assertEqual(pane.count("P.cards.of("), 8, "a tile, a tile's text or picture in hand, a dashboard's strip, a page with nothing chosen (observation 470), the home's band with nothing chosen (observation 458), a theme's section Downloaded file (observation 473), a canvas's things: each asks the one table")
        self.assertEqual(ed.count("P.cards.of("), 8, "and nothing else on the editing screen asks it or lists cards of its own (the fifth: the home's band, observation 458; the sixth: a page with nothing chosen, observation 470; the seventh: a theme's section Downloaded file, observation 473; the eighth: several tiles of a dashboard, step PC1b; all in paneSecs; a band of a dashboard, observation 441, left the code with step CL7)")
        for gone in ("function objSections", "function objSecs", "function dSecs", "function dStripSecs", "function chartSecs", "function linkSecs", "function blkSecs",
                     "function withClick", "function withMotion", "function withWords", "function ctlSecs", "function stripSecs"):
            self.assertNotIn(gone, ed, gone + " is deleted from the codebase")
        self.assertEqual(ed.count("function chartCard("), 1)
        self.assertEqual(ed.count("chartCard(CX)"), 2, "one Chart card: asked for a chart on a slide and for a chart tile")
        self.assertIn("paneSecs({ list: list })", ed)
        self.assertIn("paneSecs({ A: A })", ed)
        self.assertIn("paneSecs({ strip: stripObj() })", ed)      # the strip handed as a thing: the slide's strip's own cards (plan step AF-B)
        cards = (parts.read("views/lib/widgets.js")).split("PORTAL.cards = ")[1].split("PORTAL.places")[0]
        for old in ("var TILE", "var THING", "var STRIP"):
            self.assertNotIn(old, cards, "one table of cards")
        self.assertIn("P.cards.give(from, to.k)", ed.split("function lookFor(")[1].split("\n    }\n")[0])
        self.assertIn("P.cards.brush(q.k, q.f)", ed)
        # Copy the look is one copier for a slide and a dashboard (plan step OL2, observation 271): the look in hand is the screen's
        for gone in ("function dashBrush(", "dashBrushPaint", "api.brushing", "api.brush("):
            self.assertNotIn(gone, ed, gone + " is deleted from the codebase")
        self.assertEqual(ed.count("function brushTop("), 1)
        self.assertNotIn("E.dash", ed.split("function brushTop(")[1].split("\n    }\n")[0].split("say(E.dash ?")[0], "the one copier tests no surface")
        eng = parts.read("views/lib/widgets.js") + parts.read("../../packages/ground-words/src/plot-whether-less-measure.ts") + parts.read("../../packages/ground-counting/src/ledger.ts") + parts.read("views/lib/widgets-ledger-figure-asked-once.js") + parts.read("../../packages/ground-counting/src/columns.ts") + parts.read("views/lib/widgets-columns-lines-added.js") + parts.read("../../packages/ground-counting/src/figures.ts") + parts.read("views/lib/widgets-figures-rules-right.js") + parts.read("../../packages/ground-counting/src/order.ts") + parts.read("views/lib/widgets-order-members-stand.js") + parts.read("views/lib/widgets-plot-whether-less-measure.js") + "".join(parts.read("../../packages/ground-counting/src/" + f + ".ts") + parts.read("views/lib/widgets-" + f + ".js") for f in ("beside-figures-several-measures", "dctl-does-line-pass", "dctl-press-mark", "fillmap-name-matched-country", "goal-borders-change-same", "lines-let-through-sums", "noted-period-over-whether", "tablook-totals-averages-changes", "times-period-line"))
        # a tile's look is the canvas's own (plan step OL2, observation 287): one cleaner, one reader, one writer; PORTAL.cards keeps none
        self.assertIn("PORTAL.canvas.lookWrite(d.fx, n, val)", eng.split("function fxChange(")[1].split("\n  }\n")[0])
        self.assertIn("function fxClean(f) { return PORTAL.canvas.fmt(f); }", eng)
        self.assertIn("PORTAL.canvas.lookWrite(it.fx, k, v, base)", eng.split("function lookOne(")[1].split("\n  }\n")[0])
        for gone in ("function clean(", "function read(", "function write(", "COLOURS", "LOOKS.clean", "LOOKS.read", "LOOKS.write", "LOOKS.col"):
            self.assertNotIn(gone, cards + eng if gone.startswith("LOOKS") else cards, gone + " is deleted from the codebase: a look's rules are the canvas's")
        cv = parts.read("canvas.js") + parts.read("cells-table-rules.js") + parts.read("cells-app-alone.js") + parts.read("../../packages/ground-figures/src/guides-units.ts") + parts.read("../../packages/ground-figures/src/model-rounding.ts") + parts.read("canvas-guides-units.js") + parts.read("canvas-model-rounding.js")
        # one maker of the look cards and one drawing of a box's look, for a chart's tile and a chart on a slide (decision 2519)
        self.assertEqual(ed.count("function lookSecs("), 1)
        self.assertIn("lookSecs(tileLook()).forEach", ed, "a tile's Typography, Fill, Border and Effects are the one maker's")
        self.assertIn("function tileLookSecs(q) { return lookSecs(thingLook(q)); }", ed, "a slide chart's are the one maker's")
        for gone in ('S.typo = {', 'S.fill = {', 'S.border = {', 'S.fx = {', 'note: "The tile\'s title."', 'note: "The words drawn in it."'):
            self.assertNotIn(gone, ed, gone + ": a second set of look rows")
        self.assertEqual(cv.count("function boxStyle("), 1)
        self.assertIn("boxStyle(f, {", cv.split("function tileLook(n, f)")[1].split("\n    }\n")[0], "a slide chart is dressed by the one rule")
        self.assertIn("PORTAL.canvas.boxStyle(f, {", eng.split("function fxStyle(f, span)")[1].split("\n  }\n")[0], "a tile is dressed by the one rule")
        self.assertIn("st = fxStyle(f, ", eng.split("function fxOn(n, d)")[1].split("\n  }\n")[0], "on the screen, and in its page's file (step FX12)")
        self.assertEqual(cv.count("function lookWrite("), 1); self.assertEqual(cv.count("function lookRead("), 1)
        # a slide's chart keeps its own colours as values of its look, as a chart tile's (`acc`, `oth`, `oa`): `c1`, `c2`, `a2` are converted once
        self.assertIn('C.lookWrite(q.f, k === "c1" ? "acc" : "oth", t)', ed)
        self.assertNotRegex(cv, r"ink\(q\.c2\b|q\.a2 != null \? q\.a2")
        give = eng.split("function brushGive(")[1].split("\n  }\n")[0]
        self.assertEqual(give.count("LOOKS.give("), 2, "what a kind takes of a look is the one rule, for a chart's tile and for a tile of the one text or picture")
        for gone in ("FXBRUSH", "function brushOn(", "brushing:"):
            self.assertNotIn(gone, eng, gone + " is deleted from the codebase: a dashboard's engine keeps no look in hand")
        self.assertIn('LOOKS.rows("dash"', eng.split("function dashRows(")[1])      # U3's list, the eye list's rows since plan step U15d
        self.assertIn("dashRows()", eng.split("DASH = {")[1])
        self.assertIn("PORTAL.canvas.lookRead(it.fx, base)", eng.split("function aboutSel(")[1].split("\n  }\n")[0])

    def test_no_pane_is_docked_and_no_ribbon_stands_on_the_editing_screen(self):
        eng = parts.read("views/lib/widgets.js") + parts.read("../../packages/ground-words/src/plot-whether-less-measure.ts") + parts.read("../../packages/ground-counting/src/ledger.ts") + parts.read("views/lib/widgets-ledger-figure-asked-once.js") + parts.read("../../packages/ground-counting/src/columns.ts") + parts.read("views/lib/widgets-columns-lines-added.js") + parts.read("../../packages/ground-counting/src/figures.ts") + parts.read("views/lib/widgets-figures-rules-right.js") + parts.read("../../packages/ground-counting/src/order.ts") + parts.read("views/lib/widgets-order-members-stand.js") + "".join(parts.read("../../packages/ground-counting/src/" + f + ".ts") for f in ("beside-figures-several-measures", "dctl-does-line-pass", "dctl-press-mark", "fillmap-name-matched-country", "goal-borders-change-same", "lines-let-through-sums", "noted-period-over-whether", "tablook-totals-averages-changes", "times-period-line"))
        sel = eng.split("  function select(id) {")[1].split("\n  }\n")[0]
        self.assertIn("editOn()", sel, "a tile is chosen on the editing screen alone")
        self.assertNotIn("openWin(", sel, "choosing a tile opens no window: its options stand in the screen's panel")
        self.assertNotIn("wg-dock", eng, "no pane is docked anywhere since plan step D5")


if __name__ == "__main__":
    unittest.main()
