"""A timeline of the steps (plan step ST3 of docs/plan-editor.md, section 17; the owner's observations 174, "S4 timeline", and 235, "A
band under the slide"), a step that points at a part (plan step ST2; observation 235, "Hide, come back") and a spotlight step (plan step
ST7; observation 174, "S9 spotlight").

What the steps' new order, reading order, a step's track, a part's name and what a step lights of it, and a spotlight's stop do are pure
rules (the canvas's `stepMove`, `stepRead`, `stepTrack`, asked for a dashboard's tiles as things since plan step AF-B); tools/check-stepsb.mjs checks them in Node.
This holds that it passes, that the band is one part of the editing screen asked by a slide and a dashboard alike, and that every new
word has its French and Spanish."""
import os
import re
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


class StepsB(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rules_are_values(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-stepsb.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)

    def test_one_band_for_a_slide_and_a_dashboard(self):
        tl = read("templates", "editor", "timeline.js")
        self.assertIn("timeline.js", read("templates", "editor", "parts.txt"))
        self.assertIn("C.stepTrack(", tl)
        self.assertIn("C.stepRead(", tl)
        self.assertIn("C.stepMove(", tl)
        self.assertNotIn("A.stepRead", tl, "one source for both since plan step AF-B: the dashboard's tiles are asked as things")
        self.assertIn("stepThings()", tl)
        self.assertIn("stepEdit(", tl)
        self.assertIn('tlRow("ed-sp-tl")', read("templates", "editor", "steps.js"))
        self.assertNotIn("tlRow(", read("templates", "editor", "dashpanel.js"), "the row is the slide's strip's own, also on a dashboard (plan step AF-B)")
        self.assertNotRegex(tl, r"(?m)^    var ", "no part-level value read before it is set")

    def test_one_naming_rule_for_a_part(self):
        lines = read("templates", "views", "lib", "widgets", "lines.js")
        self.assertIn("function mbOf(", lines)
        self.assertIn("return def.lit.indexOf(mbOf(def, k)) >= 0;", lines, "the lit member (S14b, L1's follower) asks the same name")
        self.assertIn("C0.partName", lines)
        forms = read("templates", "views", "lib", "widgets", "forms.js")
        self.assertIn("mark: mbOn,", forms, "columns, lines and areas, drawn by the one drawing (coldraw.js), say their member")
        self.assertEqual(read("templates", "views", "lib", "widgets", "coldraw.js").count("mark(c, def, a, v0)"), 1)
        self.assertEqual(forms.count("mbOn("), 2, "a ranked list's bars and slices say their member")
        for part in ("renderer.js", "moving.js"):
            self.assertIn("partName(", read("templates", "canvas", part))
        self.assertIn("C.partName(", read("templates", "editor", "stepparts.js"))
        self.assertIn("stepparts.js", read("templates", "editor", "parts.txt"))
        self.assertIn("ptPress(sq0.id, e)", read("templates", "editor", "gestures.js"))

    def test_one_spotlight_rule_with_y3(self):
        spot = read("templates", "spotlight.js")
        for f in ("function stopClean(", "function seed(", "function glide(", "function hole("):
            self.assertIn(f, spot)
        box = read("templates", "spotbox.js")
        self.assertIn("function dark(", box)
        self.assertIn("SL.glide(", box)
        guides = read("templates", "canvas", "guides.js")
        self.assertIn("SB.dark(holder", guides, "the canvas lays the one dark layer, never a second")
        self.assertNotIn("scale(", guides[guides.index("a spotlight step (plan step ST7"):guides.index("a spotlight step (plan step ST7") + 2500], "the light moves, it never enlarges")
        self.assertIn("PORTAL.spotlight.hole(", read("templates", "present", "export.js"))
        self.assertIn("spotstep.js", read("templates", "editor", "parts.txt"))

    def test_every_word_speaks_french_and_spanish(self):
        lang = read("templates", "shell", "languages.js")
        for w in ["Timeline", "Timeline of the steps", "Open the timeline", "Fold the timeline", "In reading order", "Step moved",
                  "The steps stand in reading order.", "Nothing shows in this step yet", "Seconds of step",
                  "A step points at a part", "Points at", "Point at the largest", "The whole thing", "The whole tile", "This step points at",
                  "Spotlight", "Spotlight of step", "Round its things", "The light is sized."]:
            self.assertRegex(lang, r'\["' + re.escape(w) + r'", "[^"]+", "[^"]+"\]', w)


if __name__ == "__main__":
    unittest.main()
