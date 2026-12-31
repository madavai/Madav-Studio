"""A table on a dashboard as on a slide (plan step U3b of docs/plan-editor.md; the owner's observations 110, 91, 90 and 108).

How many rows and columns a drawn place holds (a click: three by three), and a dashboard tile's table carried to the canvas it is typed on
in place and back, are rules of values in one part of the KPI engine, templates/views/lib/widgets/tables.js (PORTAL.tables), which names
no page and no screen. tools/check-tables.mjs reads that part beside the canvas, in Node; this holds that it passes and that the slide's
editing screen, the dashboard's engine and the screen on a dashboard ask it instead of deciding again."""
import os
import shutil
import subprocess
import unittest

from engine import parts

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class DashTables(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rules_of_a_table_on_a_dashboard_are_values(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-tables.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)

    def test_a_slide_and_a_dashboard_ask_the_one_rule(self):
        self.assertIn("tables.js", parts.names("views/lib/widgets.js"))
        eng = parts.read("views/lib/widgets.js") + parts.read("../../packages/ground-words/src/plot-whether-less-measure.ts") + parts.read("../../packages/ground-counting/src/ledger.ts") + parts.read("views/lib/widgets-ledger-figure-asked-once.js") + parts.read("../../packages/ground-counting/src/columns.ts") + parts.read("views/lib/widgets-columns-lines-added.js") + parts.read("../../packages/ground-counting/src/figures.ts") + parts.read("views/lib/widgets-figures-rules-right.js") + parts.read("../../packages/ground-counting/src/order.ts") + parts.read("views/lib/widgets-order-members-stand.js") + parts.read("views/lib/widgets-plot-whether-less-measure.js") + "".join(parts.read("../../packages/ground-counting/src/" + f + ".ts") + parts.read("views/lib/widgets-" + f + ".js") for f in ("beside-figures-several-measures", "dctl-does-line-pass", "dctl-press-mark", "fillmap-name-matched-country", "goal-borders-change-same", "lines-let-through-sums", "noted-period-over-whether", "tablook-totals-averages-changes", "times-period-line"))
        self.assertIn("PORTAL.tables.drawn(", eng, "the dashboard's drawn table asks the one rule")
        self.assertNotIn("Math.round(hpx / 38)", eng, "no second rule of a drawn table in the engine")
        ed = parts.read("editor.js") + parts.read("editor-tabletools-formula-typed-said.js")
        self.assertIn("P.tables.drawn(", ed, "a slide's drawn table asks the one rule")
        self.assertIn("P.tables.inPlace(", ed, "the screen types a tile's table in place by the one rule")
        self.assertIn("PORTAL.tables.kept(", eng, "the engine keeps what is typed in place by the one rule")
        self.assertNotIn("Math.round(h / tbRow0())", ed, "no second rule of a drawn table in the screen")
        self.assertNotIn('mode: "tile"', eng, "a dashboard's table opens on the dashboard's own editing screen, never a separate one")
        self.assertNotIn("function tileSL", ed, "the separate table screen of a tile is gone")


class EveryTableCapability(unittest.TestCase):
    """Every table capability of a slide on a dashboard, one engine (plan step U3c; the owner's observation 112): the screen asks the one
    rule of a table's actions (PORTAL.tables.actions, has) instead of hiding a capability on a dashboard, and a linked chart's
    values are the one rule of a slide and a dashboard (PORTAL.tables.link, linkGet, linkPut, beside, linkTile, linkObjs)."""

    def test_no_table_capability_is_hidden_on_a_dashboard(self):
        ed = parts.read("editor.js") + parts.read("editor-tabletools-formula-typed-said.js") + parts.read("../../packages/ground-formulas/src/tabletools-formula-typed-said.ts")
        for gone in ("E.dt ? undefined", 'E.mode === "slide" && !E.dt', "when: function () { return !E.dt; }", "when: function () { return !!E.dt; }",
                     '!fixed && !main && !E.dt', '["size", "arrange", "click"].indexOf', "!E.pg && !E.dt && !E.dk"):
            self.assertNotIn(gone, ed, "a table capability held back on a dashboard by a check of its own: " + gone)
        # step AF-E1 (the audit's finding F3, row 13): one list of a table's actions, asked without a place; the second allowance
        # table (PORTAL.tables' OWN, TILE and cards) and the screen's second filter of cards (dtSecs, tbPlace) are deleted
        for asked in ('P.tables.has("lchart")', 'P.tables.has("dup")', 'P.tables.has("fd") && coreOn("filt")',
                      "P.tables.beside(", "P.tables.linkGet(", "O_DASH.api.linkMake(", "O_DASH.api.dup(", "O_DASH.api.tablePut("):
            self.assertIn(asked, ed, "the screen asks the one rule: " + asked)
        for gone in ("tbPlace(", "function dtSecs(", "P.tables.cards("):
            self.assertNotIn(gone, ed, "a table's second allowance is gone from the screen: " + gone)
        rule = parts.read("views/lib/widgets.js") + parts.read("../../packages/ground-words/src/plot-whether-less-measure.ts") + parts.read("../../packages/ground-counting/src/ledger.ts") + parts.read("views/lib/widgets-ledger-figure-asked-once.js") + parts.read("../../packages/ground-counting/src/columns.ts") + parts.read("views/lib/widgets-columns-lines-added.js") + parts.read("../../packages/ground-counting/src/figures.ts") + parts.read("views/lib/widgets-figures-rules-right.js") + parts.read("../../packages/ground-counting/src/order.ts") + parts.read("views/lib/widgets-order-members-stand.js") + parts.read("views/lib/widgets-plot-whether-less-measure.js") + "".join(parts.read("../../packages/ground-counting/src/" + f + ".ts") + parts.read("views/lib/widgets-" + f + ".js") for f in ("beside-figures-several-measures", "dctl-does-line-pass", "dctl-press-mark", "fillmap-name-matched-country", "goal-borders-change-same", "lines-let-through-sums", "noted-period-over-whether", "tablook-totals-averages-changes", "times-period-line"))
        for gone in ('OWN = { slide', 'TILE = { slide', "function cards(p, ids)"):
            self.assertNotIn(gone, rule, "a table's second allowance table is gone from its rule: " + gone)

    def test_a_linked_chart_is_the_canvas_chart_on_a_dashboard(self):
        eng = parts.read("views/lib/widgets.js")
        self.assertIn("PORTAL.tables.linkObjs(", eng)
        self.assertIn("PORTAL.canvas.chartTile(", eng)
        self.assertIn("PORTAL.tables.linkTile(", eng)
        self.assertIn("PORTAL.tables.link(d.lk)", eng, "a linked chart tile is cleaned by the one rule")
        cv = parts.read("canvas.js") + parts.read("cells-table-rules.js") + parts.read("cells-app-alone.js") + parts.read("../../packages/ground-figures/src/guides-units.ts") + parts.read("../../packages/ground-figures/src/model-rounding.ts") + parts.read("canvas-guides-units.js") + parts.read("canvas-model-rounding.js")
        self.assertIn("function chartTile(", cv)
        self.assertEqual(cv.count("function linkedOf("), 1, "one rule draws a chart from a table")
