"""What the right panels of a picture, an icon, a logo, a live object, a title, a page number, a box and a file's own things held before they took the new
form (step PN2b; the owner, 24 December 2026: "the right panel that we developed for data source has a similar theme. That is something that we will extend
to the rest of the right panels."; no option of today is lost).

tests/panel-pictures-before.json was read once from the app as it stood on main: every card, row and choice of forty-two things chosen (on a slide, a design
theme's page, the home's band, a dashboard's tile, and of a presentation taken in as a theme's cover), what stands inside each custom row, and what a press of
every choice, switch, figure, colour, field, file and menu item kept. tools/panel-before.js finds and presses each again on the checks' page, and holds each
press to one Undo and one Redo. In two halves, about three minutes each, in a browser: tests/test_panel_before.py holds the text's and the shapes'."""
import json
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class PanelPictures(unittest.TestCase):
    def test_the_list_holds_the_panels(self):
        with open(os.path.join(ROOT, "tests", "panel-pictures-before.json"), encoding="utf-8") as f:
            was = json.load(f)
        states = {k: v for k, v in was.items() if k != "about"}
        self.assertEqual([len(states), sum(len(v["acts"]) for v in states.values())], [42, 1585])
        self.assertEqual({v["of"] for v in states.values()} - {""}, {"pic", "picplace", "icon", "logo", "html", "head", "num", "foot", "box", "main",
                         "fshape", "fpic", "fline", "filepic", "fileline", "fileshape", "fileart", "filewords"})
        for name, card in (("a picture in a window", "shwin"), ("a picture with a look in hand", "lookin"), ("a file's words that are animated", "anim")):
            self.assertIn(card, [c["id"] for c in states[name]["cards"]])
        # a file that is refused says why in the same words
        self.assertEqual(states["a picture"]["acts"]["pic|pic|ed-pic refused"], [["said", None, "This file does not fit here. This place takes: PNG, JPEG, WebP, GIF or SVG."]])

    def half(self, which):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "panel-before.js"), "--set", "pictures", "--half", which, "--quiet"], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn(" presses: all passed; the panes of pictures, icons, logos", run.stdout)

    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_panels_still_hold_and_do_all_of_it(self):
        self.half("a")

    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_other_half_of_them_too(self):
        self.half("b")


if __name__ == "__main__":
    unittest.main()
