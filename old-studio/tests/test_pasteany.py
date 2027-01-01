"""Paste anything (plan step F18 of docs/plan-editor.md, section 22; the owner's observation 163, second round).

One rule, templates/pasteany.js; tools/check-pasteany.mjs checks it in Node. This holds that it passes, that the page carries the rule,
that the editing screen's one paste asks it for a slide and a dashboard alike, that the figures are read by the app's one reader (the
shell's `pages.make`, templates/ingest.js) and never by a reader of its own, and that the core table switches it."""
import json
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


class PasteAnything(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rule(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-pasteany.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)

    def test_carried_and_asked(self):
        self.assertIn("/*@include pasteany.js*/", read("templates", "shell.html"))
        files = read("templates", "editor", "files.js")
        for name in ("function paOn()", "function paMake(", "function paBlank()", "coreOn(\"pasteany\")", "P.shell.pages.make(\"Pasted figures.csv\"", "BLK.alive", "sheetPlace(res, null, true"):
            self.assertIn(name, files)
        paste = read("templates", "editor", "pastein.js")
        self.assertIn("var fig = paOn() && !E.dt && !words && !o.bare ? paRead(res, K.text) : null;", paste)
        self.assertNotIn("clipboardData", files, "one way in for a paste: editor/pastein.js")

    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_words_copied_elsewhere(self):
        """Step PC1 (points P41 and P39): the clipboard's words as a text's values, by the canvas's one rule, never put into the page."""
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-wordsin.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)
        paste, rule = read("templates", "editor", "pastein.js"), read("templates", "canvas", "wordsin.js") + read("..", "packages", "ground-reading", "src", "wordsin-copied-words.ts")
        for name in ("C.wordsIn(K.html, lim)", "P.pasteany.takes(", "picFile(f, at || (E.dash", "picReplace(q, f)"):
            self.assertIn(name, paste)
        for name in ("innerHTML", "DOMParser", "insertAdjacentHTML"):
            self.assertNotIn(name, paste + rule)

    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_keys(self):
        """Step PC1 (point P44): one table of the keys, asked by the screen and shown by the Help."""
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-slidekeys.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("P.slideKeys.of(e", read("templates", "editor", "steps.js"))
        self.assertIn("PORTAL.slideKeys.SHOWN", read("templates", "shell", "archive.js"))

    def test_the_one_reader(self):
        rule = read("templates", "pasteany.js")
        self.assertNotIn("ingest", rule.split("(function () {", 1)[1], "the rule reads no figures itself")
        self.assertIn("IN.any(name, bytes)", read("templates", "shell", "documents.js"))

    def test_the_switch(self):
        core = json.loads(read("..", "packages", "ground-switchboard", "src", "register-table.json"))["core"]["rows"]
        row = [r for r in core if r["id"] == "pasteany"]
        self.assertEqual(len(row), 1)
        self.assertEqual((row[0]["slides"], row[0]["dashboards"]), ("on", "on"))
        self.assertEqual(row[0]["caps"], ["deck:pasteany", "dash:pasteany"])


if __name__ == "__main__":
    unittest.main()
