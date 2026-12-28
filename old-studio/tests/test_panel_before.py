"""What a right panel held before it took the new form (step PN1b for a text, step PN2a for a shape, a line, a connector and several things; the owner, 24 December 2026: "the right panel that we developed for
data source has a similar theme. That is something that we will extend to the rest of the right panels."; no option of today is lost).

docs/briefs/PN1-list.json is every card, row and choice of every panel as the one builder was asked for it by step PN-1; tests/panel-text-before.json
is what a listening cannot see, read once from the app as it stood on main: what stands inside each custom row and behind each + of a card's head,
and what a press of every choice, switch, figure, colour, field and menu item kept on the slide. tools/panel-before.js finds every entry of both
again on the checks' page for a text chosen on a slide, presses each, and holds each press to one Undo and one Redo. About three minutes, in a browser.
tests/panel-shapes-before.json is the same for twenty things of step PN2a (`--set shapes`), with every card, row and choice of each: about three minutes.
The pictures, icons, logos and a file's own things of step PN2b stand in tests/test_panel_pictures.py."""
import json
import os
import shutil
import subprocess
import tempfile
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class PanelBefore(unittest.TestCase):
    def test_the_list_holds_the_text_panel(self):
        with open(os.path.join(ROOT, "docs", "briefs", "PN1-list.json"), encoding="utf-8") as f:
            panels = json.load(f)["panels"]
        text = [p for p in panels if p["name"] == "Text box"]
        self.assertEqual(len(text), 1)
        self.assertEqual([text[0]["kind"], len(text[0]["cards"]), text[0]["rows"]], ["text", 18, 144])
        with open(os.path.join(ROOT, "tests", "panel-text-before.json"), encoding="utf-8") as f:
            was = json.load(f)
        for state in ("plain", "dressed"):
            self.assertTrue(was[state]["inside"] and was[state]["acts"], state)
        # the menus a listening cannot see, as the list's own worker met them (docs/briefs/PN1-list.md, section 8)
        self.assertEqual(was["plain"]["inside"]["stepsin|ap.way|ed-ap"]["items"], ["With the slide", "On the next press", "After the one before"])
        self.assertEqual(len(was["plain"]["inside"]["motion|mo.by|ed-mo-by"]["items"]), 11)
        self.assertEqual(len(was["dressed"]["inside"]["head|pn-add-click"]["items"]), 6)

    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_text_panel_still_holds_and_does_all_of_it(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "panel-before.js"), "--quiet"], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)
        self.assertIn("the text's pane wears the new form", run.stdout)

    def test_the_list_holds_the_panels_of_shapes_and_lines(self):
        with open(os.path.join(ROOT, "tests", "panel-shapes-before.json"), encoding="utf-8") as f:
            was = json.load(f)
        states = {k: v for k, v in was.items() if k != "about"}
        # (975 by name: of 990 pressed, slides that share a name in a menu of slides share a line)
        self.assertEqual([len(states), sum(len(v["acts"]) for v in states.values())], [20, 975])
        self.assertEqual({v["of"] for v in states.values()}, {"shape", "line", "many"})
        self.assertIn("dials", [c["id"] for c in states["a shape with dials"]["cards"]])
        self.assertIn("shwin", [c["id"] for c in states["a shape with a picture"]["cards"]])
        self.assertEqual(states["a shape dressed"]["acts"]['border|f.lw|ed-o-lw more'], [["a.f.lw", 1, 1.25]])

    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_panels_of_shapes_and_lines_still_hold_and_do_all_of_it(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "panel-before.js"), "--set", "shapes", "--quiet"], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn(" presses: all passed; the panes of shapes, lines and several things wear the new form", run.stdout)

    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_what_is_gone_is_named(self):
        # the planted case: a copy of each list that holds a row, a choice and a press the app never had, and a press said to keep something
        # else; the tool must name each of the four and fail (the card Typography alone, so it takes a minute)
        with open(os.path.join(ROOT, "docs", "briefs", "PN1-list.json"), encoding="utf-8") as f:
            lst = json.load(f)
        panel = [p for p in lst["panels"] if p["name"] == "Text box"][0]
        ref = [c for c in panel["cards"] if lst["cards"][c[0]][c[1]]["sec"]["id"] == "typo"][0]
        sec = lst["cards"][ref[0]][ref[1]]["sec"]
        [r for r in sec["rows"] if r.get("key") == "f.fw"][0]["opts"].append({"v": 950, "w": "Planted weight"})
        sec["rows"].append({"ctl": "num", "key": "f.planted", "label": "Planted row"})
        with open(os.path.join(ROOT, "tests", "panel-text-before.json"), encoding="utf-8") as f:
            was = json.load(f)
        press = 'typo|f.fw|ed-o-fw [data-v="300"]'
        self.assertIn(press, was["plain"]["acts"])
        was["plain"]["acts"][press] = [["text.f", None, {"fw": 301}]]
        was["plain"]["acts"]["typo|f.planted|ed-o-planted more"] = [["text.f", None, {"planted": 1}]]
        with tempfile.TemporaryDirectory() as tmp:
            a, b = os.path.join(tmp, "list.json"), os.path.join(tmp, "before.json")
            for path, what in ((a, lst), (b, was)):
                with open(path, "w", encoding="utf-8") as f:
                    json.dump(what, f)
            run = subprocess.run(["node", os.path.join(ROOT, "tools", "panel-before.js"), "--quiet", "--only", "typo", "--list", a, "--before", b],
                                 capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 1, run.stdout + run.stderr)
        for said in (r"a choice is gone: typo .*Planted weight", r"a row is gone: typo .*Planted row",
                     r"a press is gone \(plain\): typo\|f\.planted", r"a press keeps something else \(plain\): typo\|f\.fw\|ed-o-fw \[data-v=\"300\"\]"):
            self.assertRegex(run.stdout, said)
        self.assertRegex(run.stdout, r"\b4 failed")


if __name__ == "__main__":
    unittest.main()
