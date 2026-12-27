"""The Help, the application's user manual (plan step H1; observations 144 and 146): the pure rules (templates/help.js: the model and
its cleaner, search, a demonstration as values, the guard) checked in Node by tools/check-help.mjs; the guide document written from
the same values (tools/make-guide.mjs); the manual a part of the app, its content values alone, its icon placed by the bar's plan.
Needs Node for the first two; skipped without it."""
import json
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*parts):
    with open(os.path.join(ROOT, *parts), encoding="utf-8") as f:
        return f.read()


class Help(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_manuals_rules(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-help.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("All checks passed", run.stdout)

    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_guide_is_written_from_the_values(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "make-guide.mjs"), "--check"], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)

    def test_the_manual_is_values(self):
        """What the manual holds is one file of values: no markup, no script; every entry belongs to a chapter of the map."""
        raw = read("templates", "help", "manual.json")
        book = json.loads(raw)
        self.assertNotIn("<", raw)
        self.assertNotIn(">", raw)
        chapters = {c["id"] for c in book["chapters"]}
        for e in book["entries"]:
            self.assertIn(e["ch"], chapters, e["id"])
            for lang in ("en", "fr", "es"):
                self.assertTrue(e["title"].get(lang), e["id"] + " " + lang)

    def test_the_manual_is_a_part_of_the_app(self):
        shell = read("templates", "shell.html")
        for mark in ("/*@include help.js*/", "/*@include help/manual.json*/", "/*@include helpview.js*/"):
            self.assertIn(mark, shell)
        # since plan step PF6b the Help's book stands after the shell (the first screen does not need it); the shell offers it from the start
        self.assertGreater(shell.index("/*@include helpview.js*/"), shell.index("/*@include shell.js*/"))
        rules = "\n".join(l for l in read("templates", "help.js").splitlines() if not l.strip().startswith("//"))
        for word in ("document", "localStorage", "querySelector", "setTimeout", "innerHTML"):
            self.assertNotIn(word, rules)
        self.assertNotIn("innerHTML", read("templates", "helpview.js"))

    def test_no_icon_on_the_bar(self):
        """Step CS1 (observation 401, chosen "Off the bar on every page"; it replaces plan step H1's ? on the bar): no ? on the top bar, its
        phone sheet or the editing screen's top line; the manual opens from Settings' Help row ("How to"), the ? key and F1."""
        plan = read("templates", "barplan.js")
        self.assertIn('END = ["theme", "settings"]', plan)
        self.assertNotIn('"help"', plan)
        bar = read("templates", "shell", "bar.js")
        for gone in ('id: "portal-help"', "helpBtn", "CAN.help", "circle-question-mark"):
            self.assertNotIn(gone, bar)
        screen = read("templates", "editor", "screen.js")
        for gone in ("ed-help", "helpB"):
            self.assertNotIn(gone, screen)
        self.assertNotIn("portal-help", read("templates", "helpview.js"))
        self.assertIn("PORTAL.shell.help()", read("templates", "shell", "settings.js"))
        keys = read("templates", "shell", "archive.js")
        self.assertIn('e.key === "F1"', keys)

    def test_the_guards_list(self):
        steps = json.loads(read("tests", "help_steps.json"))["steps"]
        for s in ("L1", "L2", "H1"):
            self.assertIs(steps.get(s), True, s)
        # plan step H2: a line is true, or the reason the step adds nothing a user does; a bare false is refused
        for s, v in steps.items():
            self.assertTrue(v is True or (isinstance(v, str) and len(v.strip()) >= 20), s + ": true, or its reason")
        for s in ("SB", "NF1", "NF2", "NF3", "DR", "PH1"):
            self.assertIs(steps.get(s), True, s)

    def test_a_step_is_listed_once(self):
        """Step FX11: a key written twice is read as its last line alone, so the words of the first are lost without a word."""
        twice = []

        def once(pairs):
            keys = [k for k, _ in pairs]
            twice.extend(sorted({k for k in keys if keys.count(k) > 1}))
            return dict(pairs)
        json.loads(read("tests", "help_steps.json"), object_pairs_hook=once)
        self.assertEqual(twice, [])


if __name__ == "__main__":
    unittest.main()
