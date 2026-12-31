"""A chart's options as rows of the one panel (step EN7, observation 459, row 7 of the audit; the owner: "Same cards as panel"): one
maker, templates/views/lib/widgets/optrows.js (`PORTAL.optRows`), checked against a stand-in page by tools/check-optrows.mjs. The editing
screen's panel and the window "A new chart" both ask it; the window's own fields, the standard tile's own list of forms and the second
answer to what a chart's page holds for its ideas are gone. That no script makes one again is the guard's (tests/test_core_engine.py,
`chart_twins`); that the window shows the panel's own cards on the page is the walk's block "EN7"."""
import shutil
import subprocess
import unittest
from pathlib import Path
from engine import parts

ROOT = Path(__file__).resolve().parent.parent


class OptRows(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rows(self):
        run = subprocess.run(["node", str(ROOT / "tools" / "check-optrows.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)

    def test_every_place_asks_it(self):
        for f, what in (("editor/drawing.js", "return P.optRows.rows(sec, chIo(nowOf, pre, idPre));"), ("editor/pane.js", "return P.optRows.cards(secs, chIo(nowOf, pre, idPre), first, secOf);"),
                        ("views/lib/widgets/options.js", "PORTAL.panel.build(cards, PORTAL.optRows.cards(SL, io, O.cards ? {} : null,")):
            self.assertIn(what, parts.read(f), f)

    def test_one_list_of_forms_and_one_answer_for_the_ideas(self):
        heads, draw, ideas = (parts.read("views/lib/widgets/" + f) for f in ("heads.js", "headdraw.js", "reading.js"))
        self.assertIn("PORTAL.headDraw.forms(b, {", heads)                     # the standard tile's chart icon opens the head's own list
        self.assertEqual(draw.count('cls: "wg-hpop wg-hforms"'), 1)            # made once, for a chart's form, a block's kind and a standard tile
        self.assertEqual(ideas.count("ideaAbout: function (A) {"), 1)
        for f in ("views/lib/widgets/heads.js", "editor/ideas.js"):
            self.assertIn(".ideaAbout(A)", parts.read(f), f)                   # a dashboard's tile and a slide's chart ask the engine's one answer

    def test_what_the_window_s_own_fields_left_is_gone(self):
        whole = "".join(parts.read(f) for f in ("views/lib/widgets.js", "../../packages/ground-words/src/plot-whether-less-measure.ts", "../../packages/ground-counting/src/ledger.ts", "views/lib/widgets-ledger-figure-asked-once.js", "../../packages/ground-counting/src/columns.ts", "views/lib/widgets-columns-lines-added.js", "../../packages/ground-counting/src/figures.ts", "views/lib/widgets-figures-rules-right.js", "../../packages/ground-counting/src/order.ts", "views/lib/widgets-order-members-stand.js", "views/lib/widgets-plot-whether-less-measure.js", *(p % f for f in ("beside-figures-several-measures", "dctl-does-line-pass", "dctl-press-mark", "fillmap-name-matched-country", "goal-borders-change-same", "lines-let-through-sums", "noted-period-over-whether", "tablook-totals-averages-changes", "times-period-line") for p in ("../../packages/ground-counting/src/%s.ts", "views/lib/widgets-%s.js")), "editor.js", "editor-tabletools-formula-typed-said.js", "shell.css", "styles/portal.css", "viewer.js"))
        for gone in ("wg-two", "wg-grp", "wg-deff", "wg-chips", "wg-miss", "wg-dimf", "wg-layer", "wg-scmore", "wg-pvmore", "wg-stp", "wg-stb", "wg-asis", "function stepped("):
            self.assertNotIn(gone, whole, gone)
        self.assertNotIn("wg-fpop", whole.replace(parts.read("viewer.js"), ""))


if __name__ == "__main__":
    unittest.main()
