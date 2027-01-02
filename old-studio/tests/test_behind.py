"""Figures and titles that stay behind (step R-Behind; points F535, F531, F721; decisions 10244 to 10247): a title the app made follows
the names its columns have and, on a living block, the figures chosen; one a person typed stays; a reader who goes on while a source is
being kept stays where they are, and what shows takes the new figures.

The rules are pure (PORTAL.sources.calledNext, calledBy; the engine's titleWay, titleSay, titled) and tools/check-behind.mjs reads them in
Node. This holds that it passes and that there is one place each. What a person sees stands in the presses of the three points."""
import os
import re
import shutil
import subprocess
import unittest
from tests import moved

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*p):
    with open(os.path.join(ROOT, "templates", *p), encoding="utf-8") as f:
        return f.read()


class Behind(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_whose_a_title_is(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-behind.mjs")], capture_output=True, text=True, encoding="utf-8", cwd=ROOT, timeout=120)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("All checks passed", run.stdout)

    def test_a_slides_title_is_worked_out_never_written_by_a_save(self):
        model, drawn, block = read("views", "lib", "widgets", "model.js"), read("canvas", "renderer.js"), read("editor", "blocks.js")
        self.assertIn("now = PORTAL.farTitled(now);", model, "a slide's chart is drawn under its title as it reads now")
        self.assertIn("G.PORTAL.farTitle(q)", drawn, "and so is a living block")
        self.assertIn("map(PORTAL.farTitled", read("shell", "slides.js"), "a downloaded page gets the words: it knows no earlier name")
        self.assertIn("blkTitles(q)", block, "the title of a block changes in the step of its figures")

    def test_the_names_are_taken_before_a_record_is_changed_in_its_place(self):
        docs = read("shell", "documents.js") + moved.left()
        self.assertEqual(len(re.findall(r"PORTAL\.sources\.calledNext\(", docs)), 1, "written where a source is kept, `pgSave`, and nowhere else here")
        for act in ("function pgName(", "function pgLook1("):
            body = docs[docs.index(act):][:2600]
            self.assertIn("pgWere[id] = PORTAL.sources.namesNow(d)", body, act)

    def test_whoever_went_on_stays_there(self):
        docs = read("shell", "documents.js") + moved.left()
        self.assertIn("if (from != null && location.hash !== from) { pgFresh(id);", docs)
        self.assertFalse(re.findall(r"then\(function \(\) \{ (?:w\.shut\(\); )?pgAgain\(", docs), "an act of a window says where it was asked (`pgThence`)")
        self.assertIn("api.figures = function", read("editor", "head.js"), "a slide's editing screen follows by its own rule")

    def test_a_dashboard_being_edited_is_drawn_by_its_screen(self):
        sheet, head, hand = read("views", "sheet.js"), read("editor", "head.js"), read("views", "lib", "widgets", "hand.js")
        self.assertIn("if (!ed || !ed.draws || !ed.draws(drawn)) drawn();", sheet, "every drawing of a dashboard asks its editing screen first")
        self.assertIsNone(re.search(r"(?<!function )\bdrawn\(\)", sheet.replace("ed.draws(drawn)) drawn();", "") + read("..", "..", "packages", "ground-counting", "src", "sheet-joined-source.ts") + read("views", "lib", "sheet-joined-source.js")), "and there is no way round it")
        self.assertIn("if (DASH) api.draws = dashDraws;", head)
        self.assertNotIn("A = D.api", head, "the screen asks the engine that stands now, never the one it opened with")
        for name in ("holds:", "stays:", "over:", "took:"):
            self.assertIn("    " + name + " function", hand, name)

    def test_the_hand_is_the_persons(self):
        dash, head, screen = read("editor", "dash.js"), read("editor", "head.js"), read("editor", "screen.js")
        self.assertIn("E.grip = handMade(window,", screen, "a dashboard's and a slide's editing screen hear the hand by the one rule")
        self.assertIn("if (E.grip) E.grip.off();", head, "and let go of it as they shut")
        for where, name in ((dash[dash.index("function dashHeld()"):][:400], "a dashboard"), (head[head.index("api.figures = function"):][:400], "a slide")):
            self.assertIn("E.grip && E.grip.held()", where, name + " waits for the hand before newer figures are drawn")


if __name__ == "__main__":
    unittest.main()
