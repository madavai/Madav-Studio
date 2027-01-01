"""Ideas offered without annoying (plan step RG2 of docs/plan-editor.md, section 17; the owner's observations 156 and 157).

Which ideas a tile or a slide's thing is offered, in which order and with which reason, what applying one changes, what is kept as
looked at or dismissed, the search by meaning and a tile's sentence are pure rules in templates/ideas.js (PORTAL.ideas), made only
from the register (templates/register.json). tools/check-ideas.mjs checks them in Node. This holds that it passes, that the rules stay
pure and list no capability of their own, that the page carries them, and that the screens ask them (never a rule of their own)."""
import os
import re
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


class Ideas(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rules(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-ideas.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)

    def test_pure_and_made_from_the_register(self):
        code = re.sub(r"^\s*//.*$", "", read("templates", "ideas.js"), flags=re.M)
        for word in ("document", "window.", "Date", "Math.random", "fetch(", "XMLHttpRequest", "localStorage", "setTimeout"):
            self.assertNotIn(word, code, word)
        # no chart form, recipe, controller or reason is written in the rules: they are the register's descriptions
        for word in ('"bars"', '"map"', '"grow"', '"slider"', "Your data has"):
            self.assertNotIn(word, code, word)
        self.assertIn("P.register.suggest(", code)
        self.assertIn("R.library(reg)", code)
        self.assertIn("PH.words(", code)      # the phrase box's own fold and stem, never a second

    def test_the_page_carries_them_and_the_screens_ask_them(self):
        self.assertIn('<script id="shell-ideas">\n/*@include ideas.js*/', read("templates", "shell.html"))
        box = read("templates", "ideabox.js")
        for ask in ("P.ideas.top(", "P.ideas.find(", "meet: P.ideas.meet,", "mark: P.ideas.mark,", "cleanKept: P.ideas.cleanKept,"):
            self.assertIn(ask, box, ask)
        kept = read("..", "packages", "ground-keeping", "src", "ideabox-kept-this-device.ts")
        for ask in ("ask.rules.meet(", "ask.rules.mark(", "ask.rules.cleanKept("):
            self.assertIn(ask, kept, ask)
        heads = read("templates", "views", "lib", "widgets", "heads.js")
        self.assertIn("PORTAL.ideas.forThing(", heads)              # a tile's chart ideas as a slide's chart's (step AF-I, audit AU3 F7)
        self.assertNotIn("PORTAL.ideas.forTile(", heads)
        self.assertIn("PORTAL.ideas.tileTo(", heads)
        ed = read("templates", "editor", "ideas.js")
        self.assertIn("P.ideas.forThing(", ed)
        self.assertIn("P.ideas.thingTo(", ed)
        # the three capabilities RG2 adds are described in the register
        reg = read("templates", "register.json")
        for cap in ("idea:marker", "idea:list", "idea:sentence"):
            self.assertIn('"id": "%s"' % cap, reg)


if __name__ == "__main__":
    unittest.main()
