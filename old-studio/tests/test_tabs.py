"""The tabs of a dashboard as values (plan step U1 of docs/plan-editor.md; the owner's observations 91, 92 and 108).

What a dashboard's tabs are, what adding, renaming, removing and reordering one gives, what a step of Undo keeps and what the editing
screen's strip holds are rules of values in one part of the KPI engine, templates/views/lib/widgets/tabs.js (PORTAL.tabs), which
names no page and no screen. tools/check-tabs.mjs reads that part alone, in Node; this holds that it passes, that the part is the
engine's first, and that the engine and the editing screen ask it instead of deciding again."""
import os
import shutil
import subprocess
import unittest

from engine import parts

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class Tabs(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rules_of_tabs_are_values(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-tabs.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)

    def test_the_engine_and_the_screen_ask_the_one_rule(self):
        self.assertEqual(parts.names("views/lib/widgets.js")[0], "tabs.js")
        eng = parts.read("views/lib/widgets.js")
        for ask in ("TABS.list(", "TABS.show(", "TABS.add(", "TABS.rename(", "TABS.remove(", "TABS.order(", "TABS.step(", "TABS.strip(", "TABS.clean("):
            self.assertIn(ask, eng, "the engine no longer asks %s" % ask)
        self.assertNotIn("LIVE.newtab[", eng + parts.read("../../packages/ground-words/src/plot-whether-less-measure.ts") + parts.read("../../packages/ground-counting/src/ledger.ts") + parts.read("views/lib/widgets-ledger-figure-asked-once.js") + parts.read("../../packages/ground-counting/src/columns.ts") + parts.read("views/lib/widgets-columns-lines-added.js") + parts.read("../../packages/ground-counting/src/figures.ts") + parts.read("views/lib/widgets-figures-rules-right.js") + parts.read("../../packages/ground-counting/src/order.ts") + parts.read("views/lib/widgets-order-members-stand.js") + parts.read("views/lib/widgets-plot-whether-less-measure.js") + "".join(parts.read("../../packages/ground-counting/src/" + f + ".ts") + parts.read("views/lib/widgets-" + f + ".js") for f in ("beside-figures-several-measures", "dctl-does-line-pass", "dctl-press-mark", "fillmap-name-matched-country", "goal-borders-change-same", "lines-let-through-sums", "noted-period-over-whether", "tablook-totals-averages-changes", "times-period-line")), "a new tab is kept by the rule of values, never held aside")
        ed = parts.read("editor.js")
        self.assertIn("function dashSL(", ed)
        self.assertIn("O_DASH.api.ctx()", ed)
        self.assertNotIn("TABS.", ed.split("function dashSL(")[1].split("function open(")[0], "the screen's stand-in decides nothing about tabs")


if __name__ == "__main__":
    unittest.main()
