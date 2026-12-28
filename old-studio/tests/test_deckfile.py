"""The portal's own presentation package (plan step S3 of docs/plan-editor.md, section 7): a deck needs no slide template. Its
master, layouts and theme are written by templates/deckfile.js (`pkg`), a canvas's objects as the presentation format's own shapes (`objects`),
every shape of a slide takes its id from one counter (`ids`). tools/check-deckfile.mjs builds a deck in Node from them, checks it
for what makes a presentation program ask to repair a file, and renders it with LibreOffice where the machine has it. Its checks need Node;
they are skipped without it."""
import re
import shutil
import subprocess
import unittest
from pathlib import Path
from tests.test_oldnames import WORDS
from engine import parts

ROOT = Path(__file__).resolve().parent.parent
TEMPLATES = ROOT / "templates"


class OwnPackage(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_a_deck_from_the_portal_s_own_package(self):
        run = subprocess.run(["node", str(ROOT / "tools" / "check-deckfile.mjs")], capture_output=True, text=True, cwd=str(ROOT), timeout=600)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)

    def test_the_writer_names_no_company_colour_or_typeface(self):
        """What the package and the shapes are written in is read from the theme, PORTAL.company and PORTAL.theme: no brand colour,
        no typeface and no company is typed in the writer (black and white aside, the last stand-ins of a colour that is missing)."""
        src = (TEMPLATES / "deckfile.js").read_text(encoding="utf-8")
        own = src[src.index("// ==== The portal's own presentation package"):]
        colours = set(c.upper() for c in re.findall(r"#([0-9A-Fa-f]{6})\b", own))
        self.assertLessEqual(colours, {"000000", "FFFFFF"}, colours)
        for word in ("Madav", "Source Serif", "Poppins", "Northwind", "Segoe") + tuple(WORDS):
            self.assertNotIn(word, own, word)

    def test_every_shape_of_a_slide_takes_its_id_from_one_counter(self):
        """No slide template (plan step D2): every deck is the portal's own package, and every shape of a slide (the theme's decoration,
        the title, the subtitle, the page number, the page's own shapes) takes its id from one counter; no id is typed."""
        present = parts.read("present.js")
        self.assertIn('textBox(tph, "Title", C.next()', present)
        self.assertNotIn('textBox(sph, "Subtitle"', present)      # a page's own subtitle left with the built-in pages (step CL8): a dashboard has a title alone
        # the page's place and how many there are: the number reads as the theme says (plan step S9), a slide per step counted (plan step S14b)
        self.assertIn("planNum(x, n + held.length - 1, ids.length + extra, ink, RFAM, C.next())", present)      # the slides held for the map (plan step AL7b) count
        self.assertIn("ids: C })", present)
        self.assertIn("PORTAL.deckfile.pkg(", present)
        for typed in (": 40,", ": 41,", ": 35)", ": 42)", "(id || 35)", "T.parts", "deckOf(T,"):
            self.assertNotIn(typed, present)

if __name__ == "__main__":
    unittest.main()
