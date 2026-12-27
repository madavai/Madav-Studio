"""A tile copied, by one function, whatever asks for it; a whole dashboard copied (step CD1; the points F196, F197, B13 and B17).

A copy used to keep the keys of its columns alone, which another data source gives to other columns: "Sales" copied to another dashboard
said that dashboard's Budget under the title Sales. What a copy is stands in templates/tilecopy.js (PORTAL.tilecopy), naming no screen;
tools/check-tilecopy.mjs checks it in Node. This holds that it passes and that every way a tile is copied asks it."""
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


def body(src, head):
    """A function of a script, from its head to the next function that stands as deep."""
    i = src.index(head)
    pad = src[src.rindex("\n", 0, i) + 1:i]
    j = src.find("\n" + pad + "function ", i + 1)
    return src[i:j if j > 0 else len(src)]


def browser():
    if not shutil.which("node"):
        return False
    return subprocess.run(["node", "-e", "require('playwright')"], capture_output=True, cwd=ROOT).returncode == 0


class TileCopy(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rules_are_values(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-tilecopy.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("All checks passed", run.stdout)

    @unittest.skipUnless(browser(), "no browser to open the page in")
    def test_the_list_of_a_tiles_keys_is_whole(self):
        """tests/tile_keys.json names every key the engine's own cleaner knows, by kind and place, and what a copy does with it; a key a later
        step adds to the cleaner fails here until the list says so."""
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-tilekeys.mjs")], capture_output=True, text=True, cwd=ROOT, timeout=400)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("All checks passed", run.stdout)

    def test_the_rules_name_no_screen(self):
        src = read("templates", "tilecopy.js")
        for word in ("document.", "querySelector", "localStorage", "indexedDB", "addEventListener"):
            self.assertNotIn(word, src, word)
        self.assertIn("/*@include tilecopy.js*/", read("templates", "shell.html"))

    def test_every_way_a_tile_is_copied_asks_the_one_rule(self):
        w = ("templates", "views", "lib", "widgets")
        heads, hand, model = read(*w, "heads.js"), read(*w, "hand.js"), read(*w, "model.js")
        self.assertIn("PORTAL.tilecopy.give(", body(heads, "function giveTo("))
        for src, head in ((heads, "function sendTo("), (hand, "function dupOf("), (hand, "function growSel("), (hand, "function pasteTiles(")):
            self.assertIn("giveTo(", body(src, head), head)
        self.assertIn("PORTAL.farTile(", body(hand, "function chartItem("))
        self.assertIn("T.give(", model[model.index("PORTAL.farTile = "):])
        self.assertIn("PORTAL.farTile(", body(read("templates", "shell", "templates.js"), "function hvTile("))
        self.assertIn("T.twin(", body(read("templates", "shell", "documents.js"), "function pgTwin("))

    def test_a_dashboard_is_copied_and_never_remixed(self):
        self.assertIn("pages.twin(d.key)", read("templates", "views", "home.js"))
        self.assertIn("P.twin(id)", read("templates", "views", "sheet.js"))
        for p in (("templates", "shell", "templates.js"), ("templates", "views", "home.js"), ("templates", "shell", "languages.js"), ("templates", "help", "manual.json")):
            for word in ("Make my own from this", "remix", "Show on "):
                self.assertNotIn(word, read(*p), "/".join(p) + ": " + word)


if __name__ == "__main__":
    unittest.main()
