"""What the right panels with nothing chosen held before they took the new form (step PN2d; the owner, 24 December 2026: "the right panel that we developed for
data source has a similar theme. That is something that we will extend to the rest of the right panels."; no option of today is lost): a slide of one's own, a
theme's cover, main and closing page, a presentation's own cover and closing, the home's band and a design theme's sections.

tests/panel-pages-before.json was read once from the app as it stood on main before the step: every card, row and choice, what stands inside each custom row, and
what a press of every choice, switch, figure, colour, stop, field, file and menu item kept, of everything the app keeps. tools/panel-before.js finds and presses
each again on the checks' page. In eight parts (`half` of tools/panelpages.js), in a browser."""
import json
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class PanelPages(unittest.TestCase):
    def test_the_list_holds_the_panels(self):
        with open(os.path.join(ROOT, "tests", "panel-pages-before.json"), encoding="utf-8") as f:
            was = json.load(f)
        states = {k: v for k, v in was.items() if k != "about"}
        self.assertEqual([len(states), sum(len(v["acts"]) for v in states.values())], [49, 541])
        self.assertEqual({k for k in states if k.startswith("a slide of the layout ")},
                         {"a slide of the layout " + k for k in ("text", "two", "chart", "chtext", "figs", "pic", "sect", "blank")})
        for name, card in (("a slide", "where"), ("a slide with looks", "looks"), ("a theme's cover", "pwords"), ("a theme's main page", "tiles"), ("a theme's closing", "move"),
                           ("a theme's cover from a file", "anim"), ("a presentation's cover", "end"), ("the band", "hsize"), ("a theme's Basics", "basics"),
                           ("a theme's Dashboards", "dcharts"), ("a theme's Data", "dtables"), ("a theme's Downloaded file with links", "dfoot-1"), ("a theme's section of a capability", "sx")):
            self.assertIn(card, [c["id"] for c in states[name]["cards"]])

    def part(self, *which):
        runs = [subprocess.Popen(["node", os.path.join(ROOT, "tools", "panel-before.js"), "--set", "pages", "--half", w, "--quiet"], stdout=subprocess.PIPE, stderr=subprocess.STDOUT, cwd=ROOT) for w in which]
        for run in runs:
            said = run.communicate()[0].decode("utf-8", "replace")
            self.assertEqual(run.returncode, 0, said)
            self.assertIn(" presses: all passed; the panes of a slide, a cover, a closing, the band and a design theme wear the new form", said)

    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_a_slide_still_does_all_of_it(self):
        self.part("a", "b", "c")

    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_a_themes_pages_still_do_all_of_it(self):
        self.part("d", "e", "f")

    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_band_and_the_sections_still_do_all_of_it(self):
        self.part("g", "h")


if __name__ == "__main__":
    unittest.main()
