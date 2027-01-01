"""The small things made one by step EN11 (observation 459; the engines' audit, rows 20, 21, 22 and 26).

A picture brought in is read, checked and made to fit by one rule, templates/pictures.js (`PORTAL.pictures`), checked against stand-ins by
tools/check-pictures.mjs; every place that takes one asks it. The browser's database is opened by templates/dbopen.js alone. That no script
makes a second one of these is held by the core engine's guard (tests/test_core_engine.py)."""
import os
import re
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PLACES = {"editor/typing.js": ("slide", "theme"), "editor/panel.js": ("slide", "theme", "slidelogo"), "editor/dashpanel.js": ("slide",), "editor/ends.js": ("theme",),
          "editor/ground.js": ("ground",), "editor/blocks.js": ("block",), "icons.js": ("icon",), "shell/themes.js": ("band",),
          "shell/templates.js": ("file",), "deckread.js": ("deck",), "opendeck.js": ("file",)}


def read(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


class Pictures(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rule(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-pictures.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)

    def test_every_place_asks_it(self):
        keeps = set(re.findall(r"^    (\w+): \{", read("templates", "pictures.js") + read("..", "packages", "ground-reading", "src", "pictures-brought-in.ts"), re.M))
        used = set()
        for f, names in PLACES.items():
            s = read("templates", *f.split("/"))
            self.assertIn(".pictures", s, f)
            for n in names:
                self.assertIn('"%s"' % n, s, f + ": " + n)
                used.add(n)
        self.assertEqual(used, keeps, "every rule of what a place keeps has its place")

    def test_bring_in_asks_it(self):
        s = read("templates", "bringin.js")
        self.assertIn("var PICS = P.pictures.ACCEPT, PIC_SAID = P.pictures.TAKES", s)
        for make in ("pic", "icon", "shape"):
            self.assertRegex(s, r"    %s: \{[^\n]*accept: PICS, takes: PIC_SAID \}" % make)

    def test_its_words_in_three_languages(self):
        s, words = read("templates", "pictures.js") + read("..", "packages", "ground-reading", "src", "pictures-brought-in.ts"), read("templates", "shell", "languages.js")
        said = re.findall(r'(?:BAD = |LARGE = |big: |Error\()"([^"]+)"', s) + ["This file is larger than 20 MB. Choose a lighter one.", "PNG, JPEG, WebP, GIF or SVG", "Choose a picture."]
        for w in said:
            self.assertIn('["%s", ' % w, words)

    def test_the_database_opened_by_one(self):
        for f in ("ingest.js", "shell/watched.js", "shell/settings.js", "shell/views.js", "shell/slides.js"):
            self.assertEqual((read("templates", *f.split("/")) + ("".join(read("..", "packages", "ground-reading", "src", g) for g in ("ingest-cells.ts", "ingest-figures.ts", "ingest-tables.ts", "ingest.ts")) if f == "ingest.js" else "")).count(".dbOpen("), 1, f)
        self.assertEqual(read("..", "packages", "ground-keeping", "src", "ingest-browser-store-unsaved.ts").count("ask.open("), 1, "the store asks the one opener once")
        self.assertEqual((read("..", "packages", "ground-keeping", "src", "views-answers-kept-between.ts").count("ask.open("), read("templates", "shell-keeping-rules.js").count(".dbOpen(")), (1, 0), "a page's answers ask it once, and nothing else the shell keeps does")
        self.assertIn('id="shell-dbopen" data-part', read("templates", "shell.html"), "a copy of the portal carries it")


if __name__ == "__main__":
    unittest.main()
