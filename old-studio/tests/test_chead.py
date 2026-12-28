"""A chart's head and its three dots as values (plan step U5 of docs/plan-editor.md; the owner's observations
90, 91 and 108).

What a chart's head shows (its form and the forms that can show it, Measure, By), what its three dots offer and in which order, where its
source arrow leads and whether the filter icon shows, and what a change made in the head gives are
rules of values in one part of the KPI engine, templates/views/lib/widgets/chead.js (PORTAL.chead), which names no page and no screen.
tools/check-chead.mjs reads it alone, in Node; this holds that it passes, and that a dashboard's tile and a chart on a slide ask it."""
import os
import shutil
import subprocess
import unittest

from engine import parts

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class ChartHead(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rules_of_the_head_are_values(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-chead.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)

    def test_both_places_ask_the_one_rule(self):
        self.assertIn("chead.js", parts.names("views/lib/widgets.js"))
        eng = parts.read("views/lib/widgets.js")
        self.assertIn("PORTAL.farNode.head = PORTAL.headDraw.head;", eng, "since step HD1 the app's head is the one drawer a file carries too")
        head = eng.split("PORTAL.headDraw = (function () {")[1].split("\n  function dots(node, c) {")[0]
        self.assertIn("PORTAL.chead.head(", head, "the one head is drawn from the rule's values")
        self.assertIn("PORTAL.chead.change(", head, "a change made in the head goes through the rule")
        self.assertIn("PORTAL.chead.dots(", eng.split("function quickTools(")[1].split("\n  function nudge(")[0], "a dashboard's tile asks the rule for its three dots")
        self.assertIn("PORTAL.chead.dots(", eng.split("PORTAL.farNode = function")[1].split("\n};\n")[0], "a chart on a slide asks the same rule")


if __name__ == "__main__":
    unittest.main()


class ChartsOnSlides(unittest.TestCase):
    """Plan step NF3 (the owner's observation 150, faults 13 and 14): a live chart on a slide asks PORTAL.chead.parts which of its parts
    it shows (no head, no three dots, no source arrow), and the "What changed" bridge writes its figures by the engine's one number rule."""

    def test_a_chart_drawn_far_asks_which_parts_it_shows(self):
        eng = parts.read("views/lib/widgets.js")
        far = eng.split("PORTAL.farNode = function")[1].split("\n};\n")[0]
        self.assertIn("PORTAL.chead.parts(", far)
        self.assertIn("arrow: PT.arrow", far, "the source arrow follows the rule")
        self.assertIn("PT.dots &&", far, "the three dots follow the rule")

    def test_the_bridge_writes_its_figures_by_the_one_number_rule(self):
        eng = parts.read("views/lib/widgets.js")
        bridge = eng.split("function bridge(def, id, title, rows)")[1].split("\n  }\n")[0]
        self.assertIn("m = eff(def)", bridge, "the bridge's figures keep the tile's millions, thousands and decimals")
        fcast = eng.split("function fcast(def, title, rows)")[1].split("\n  }\n")[0]
        self.assertIn("m = eff(def)", fcast, "so do the forecast's")
