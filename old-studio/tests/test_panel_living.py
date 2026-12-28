"""What the right panels of living blocks, a strip of steps and controllers held before they took the new form (step PN2c; the owner, 24 December 2026: "the
right panel that we developed for data source has a similar theme. That is something that we will extend to the rest of the right panels."; no option of today
is lost).

tests/panel-living-before.json was read once from the app as it stood before the step: of every kind of living block the rows that show in each card and the
lines of its own menus; of a block, its tile, the strips, every controller, motion and a living sentence every card, row and choice, what stands inside each
custom row, and what a press of every choice, switch, figure, colour, field, button and menu item kept. tools/panel-before.js finds and presses each again on
the checks' page, and holds each press to one Undo and one Redo. In four parts, a few minutes each, in a browser: the blocks here, the controllers and the
steps in tests/test_panel_steps.py."""
import json
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class PanelLiving(unittest.TestCase):
    def test_the_list_holds_the_panels(self):
        with open(os.path.join(ROOT, "tests", "panel-living-before.json"), encoding="utf-8") as f:
            was = json.load(f)
        states = {k: v for k, v in was.items() if k != "about"}
        kinds = [k for v in states.values() for k in v.get("kinds", {})]
        self.assertEqual([len(states), len(kinds), len(set(kinds))], [65, 134, 134])
        self.assertGreaterEqual(sum(len(v["acts"]) for v in states.values()), 1800)
        self.assertEqual({k for k in states if k.startswith("a controller: ")},
                         {"a controller: " + k for k in ("slider", "dial", "play", "chips", "switch", "stepper", "range", "drop", "list", "pad", "knob")})
        for name, card in (("a living block", "blko-filt"), ("a strip with a camera and a light", "spot"), ("a strip on a slide with looks", "steplk"),
                           ("a story that forks", "stepfx"), ("steps on a dashboard", "flow"), ("a controller's tile", "ctl")):
            self.assertIn(card, [c["id"] for c in states[name]["cards"]])

    def part(self, which):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "panel-before.js"), "--set", "living", "--half", which, "--quiet"], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn(" presses: all passed; the panes of living blocks, steps and controllers wear the new form", run.stdout)

    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_every_kind_of_block_still_shows_its_rows(self):
        self.part("a")

    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_blocks_still_do_all_of_it(self):
        self.part("b")


if __name__ == "__main__":
    unittest.main()
