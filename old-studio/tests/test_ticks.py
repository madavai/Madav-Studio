"""One list of values to tick (step EN5, observation 459, "Make lists one"): templates/ticks.js (`PORTAL.ticks`), checked against a
stand-in page by tools/check-ticks.mjs. That no script makes a second one is the guard's (tests/test_core_engine.py)."""
import shutil
import subprocess
import unittest
from pathlib import Path
from engine import parts

ROOT = Path(__file__).resolve().parent.parent


class Ticks(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_list(self):
        run = subprocess.run(["node", str(ROOT / "tools" / "check-ticks.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)

    def test_every_place_asks_it(self):
        self.assertIn("PORTAL.kpiHost.pop = function (o) { return PORTAL.ticks.box(o); };", parts.read("views/lib/kpihost.js"))      # a page filter's list, the model
        # (step EN7) the right panel's rows and the window "A new chart" are one maker now, PORTAL.optRows: one call for both
        for f, what in (("views/lib/widgets/optrows.js", "P.ticks.open({ by: b"), ("views/lib/widgets/headdraw.js", "PORTAL.ticks.open({ by: fl")):
            self.assertIn(what, parts.read(f), f)

    def test_what_the_old_lists_left_is_gone(self):
        whole = "".join(parts.read(f) for f in ("views/lib/widgets.js", "../../packages/ground-words/src/plot-whether-less-measure.ts", "../../packages/ground-counting/src/ledger.ts", "views/lib/widgets-ledger-figure-asked-once.js", "../../packages/ground-counting/src/columns.ts", "views/lib/widgets-columns-lines-added.js", "../../packages/ground-counting/src/figures.ts", "views/lib/widgets-figures-rules-right.js", "../../packages/ground-counting/src/order.ts", "views/lib/widgets-order-members-stand.js", "../../packages/ground-counting/src/beside-figures-several-measures.ts", "../../packages/ground-counting/src/dctl-does-line-pass.ts", "../../packages/ground-counting/src/dctl-press-mark.ts", "../../packages/ground-counting/src/fillmap-name-matched-country.ts", "../../packages/ground-counting/src/goal-borders-change-same.ts", "../../packages/ground-counting/src/lines-let-through-sums.ts", "../../packages/ground-counting/src/noted-period-over-whether.ts", "../../packages/ground-counting/src/tablook-totals-averages-changes.ts", "../../packages/ground-counting/src/times-period-line.ts", "editor.js", "editor-tabletools-formula-typed-said.js", "shell.css", "styles/portal.css"))
        for gone in ("wg-fbox", "wg-opts", "wg-f-fq", "wg-f-fdone", "ed-chk"):
            self.assertNotIn(gone, whole)


if __name__ == "__main__":
    unittest.main()
