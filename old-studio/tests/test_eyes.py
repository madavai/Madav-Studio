"""The eye list everywhere (plan step U15d of docs/plan-editor.md; the owner's observation 133).

One list rule for the three places (a dashboard as it reads, the home's "Arrange Home Page", a presentation's slides): the rows, each with
its name, its eye and its place; hide, show and move as operations that never change the value they are given; which items are drawn and
which slides are presented. They are PORTAL.cards (templates/views/lib/widgets/cards.js: rows, eye, place, drawn, shown), U3's own part,
beside its list; the home's operations stay PORTAL.homeplan's. tools/check-eyes.mjs reads them alone, in Node; this holds that it passes
and that the three places and the one window ask them."""
import os
import shutil
import subprocess
import unittest

from engine import parts
from tests import moved

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class Eyes(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rules_are_values(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-eyes.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)

    def test_every_place_asks_the_one_rule_and_the_one_window(self):
        shell = parts.read("shell.js")
        self.assertIn("PORTAL.shell.eyes = { open: eyesOpen }", shell)
        self.assertEqual(moved.shell().count("function eyesOpen("), 1)
        self.assertIn('PORTAL.cards.rows("home"', shell)
        self.assertIn("PORTAL.cards.eye(slideList", shell)
        self.assertIn("PORTAL.cards.shown(", shell)
        eng = parts.read("views/lib/widgets.js") + parts.read("../../packages/ground-words/src/plot-whether-less-measure.ts") + parts.read("../../packages/ground-counting/src/ledger.ts") + parts.read("views/lib/widgets-ledger-figure-asked-once.js") + parts.read("../../packages/ground-counting/src/columns.ts") + parts.read("views/lib/widgets-columns-lines-added.js") + parts.read("../../packages/ground-counting/src/figures.ts") + parts.read("views/lib/widgets-figures-rules-right.js") + parts.read("../../packages/ground-counting/src/order.ts") + parts.read("views/lib/widgets-order-members-stand.js") + parts.read("views/lib/widgets-plot-whether-less-measure.js") + "".join(parts.read("../../packages/ground-counting/src/" + f + ".ts") + parts.read("views/lib/widgets-" + f + ".js") for f in ("beside-figures-several-measures", "dctl-does-line-pass", "dctl-press-mark", "fillmap-name-matched-country", "goal-borders-change-same", "lines-let-through-sums", "noted-period-over-whether", "tablook-totals-averages-changes", "times-period-line"))
        self.assertIn("LOOKS.eye(layout", eng)
        self.assertIn("LOOKS.place(layout", eng)
        # since step PT1 (observation 304) the dashboard's list is opened from the top bar: its editor's `eyes()` hands the source
        self.assertIn("return eyeSrc();", eng)
        self.assertNotIn('id: "wg-eyes"', eng)
        with open(os.path.join(ROOT, "templates", "views", "home.js"), encoding="utf-8") as f:
            home = f.read()
        self.assertIn('PORTAL.cards.rows("deck"', home)
        # plan step DT1 (observation 234): a presentation's eye list on the top bar before the pencil, the page saying what it opens
        self.assertIn('eyes: function () {', home)
        self.assertIn('deckEyes("deck-" + m[1])', home)
        self.assertIn("else if (src && PORTAL.shell.eyes) PORTAL.shell.eyes.open(src);", shell)      # a source may open its own window (the home, step PT1)
        self.assertIn("PORTAL.cards.ICON", shell)      # the one icon, drawn by the top bar on every page that has a list (step PT1)
        pres = parts.read("present.js")
        self.assertIn("S.decks.shows(", pres)
        self.assertIn('show="0"', pres)

    def test_no_new_icon_on_the_top_bar(self):
        # since step PT1 (observation 304: "on the top row in slides, on the homepage, and on the dashboards page"; "After the download
        # icon") the one eye icon stands right after Download on a presentation's page, a dashboard and the home; no new icon besides
        with open(os.path.join(ROOT, "templates", "barplan.js"), encoding="utf-8") as f:
            plan = f.read()
        self.assertIn('eyes: ["deck", "dashboard", "home"]', plan)
        self.assertIn('"present", "save", "eyes", "views",', plan)


if __name__ == "__main__":
    unittest.main()
