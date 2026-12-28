"""Before and after the step, a step's own seconds, a note for the presenter and a dashboard's steps played by themselves (plan step ST4
of docs/plan-editor.md, section 17; the owner's observation 174), and the Steps and Controllers windows (plan step SG1; observations 175
and 214).

What Trail and Build up do, a step's seconds and note as values, a dashboard's Play the flow, the file's notes pages and the galleries'
cards are pure rules (the canvas's `step`, PORTAL.dsteps, PORTAL.deckfile, PORTAL.register.gallery); tools/check-steps4.mjs checks them
in Node. This holds that it passes, that the screen asks those rules (the windows on the one chooser, never a window of their own), that
today's Controller menu is gone from the code, and that every card has its description and its words in French and Spanish."""
import json
import os
import re
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


class Steps4(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rules_are_values(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-steps4.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)

    def test_the_windows_stand_on_the_one_chooser(self):
        gal = read("templates", "editor", "stepgal.js")
        self.assertIn("P.chooser.open(", gal)
        self.assertIn("wide: true", gal)
        self.assertIn("P.register.gallery", gal.replace("R.gallery", "P.register.gallery"))
        self.assertNotRegex(gal, r"class: \"[^\"]*(pz-back|cz-card)", "no window of its own")
        self.assertIn("stepgal.js", read("templates", "editor", "parts.txt"))
        ins = read("templates", "editor", "insert.js")
        self.assertIn('sgWin("steps")', ins)
        self.assertIn('sgWin("controllers")', ins)

    def test_the_controller_menu_is_gone(self):
        ins, wid = read("templates", "editor", "insert.js"), read("templates", "views", "lib", "widgets", "inserts.js")
        self.assertNotIn('"ctl-" + ck', ins)
        self.assertNotIn("CTLS", wid)
        self.assertFalse("menu.slider" in read("templates", "help", "manual.json"), "the Help shows no menu of controllers")
        self.assertFalse('data-do="ctl-slider"' in read("tools", "check-served.js"), "no walkthrough uses the menu")

    def test_every_card_is_described_in_three_languages(self):
        reg = json.loads(read("templates", "register.json"))
        ids = {c["id"]: c for c in reg["caps"]}
        for i in ["out:trail", "out:build", "out:dim", "out:hide", "out:stay", "follow:together", "pace:secs", "pace:note", "pace:play", "dash:stepplay", "deck:steps", "deck:controllers"]:
            self.assertIn(i, ids)
            for lang in ("en", "fr", "es"):
                self.assertTrue(ids[i]["words"][lang].get("line"), i + " " + lang)
        words = read("templates", "shell", "languages.js")
        for w in ["Trail", "Build up", "Before and after the step", "Pace and notes", "Comes in like this", "As the strip", "By itself, once the dashboard is read"]:
            self.assertRegex(words, re.escape('["' + w + '", "'), w)


if __name__ == "__main__":
    unittest.main()
