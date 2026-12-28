"""How a thing comes in on its step and goes out after it, and when (plan step ST1 of docs/plan-editor.md, section 17; the owner's
observations 174 and 191).

What a thing's entrance and exit are as values (`se`), how they are cleaned, what a thing does before its first step and after its
last, when each thing of a step starts and the frames of each way are pure rules of the canvas (templates/canvas/), on the motion
engine's own easing; tools/check-enter.mjs checks them in Node. This holds that it passes, that the rules stand outside the app's marks
(a downloaded file plays them), that the editing screen, the dashboard and the presentation file ask the one rule, that every way has
its description in the register and its words in French and Spanish, and that the Help covers it."""
import json
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


class Enter(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rules_are_values(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-enter.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)

    def test_one_rule_outside_the_apps_marks(self):
        guides, model = read("templates", "canvas", "guides.js"), read("templates", "canvas", "model.js")
        marks = guides.index("/*app<*/")
        for name in ("function enterRead(", "function enterTimes(", "function enterKeys(", "function enterPlay("):
            self.assertIn(name, guides)
            self.assertLess(guides.index(name), marks, name + " stands outside the app's marks")
        self.assertIn('var ENTERS = ["fade", "fly", "wipe", "zoom", "type", "split", "rise", "draw"]', model)
        pure = guides[guides.index("  function enterRead("):guides.index("  // the answer laid on a node, on the screen")]
        self.assertNotRegex(pure, r"\b(document|window|PORTAL|querySelector|setTimeout|Date|Math\.random)\b", "the rules name no page, no screen and no clock")
        self.assertIn("M.curve(", guides, "the frames stand on the motion engine's own easing")
        self.assertNotIn("cubic-bezier", guides[guides.index("  function enterKeys("):guides.index("  //   stepper({ root, change, go })")])

    def test_everyone_asks_the_one_rule(self):
        self.assertIn('C.enterClean(se, x.tile ? "tile" : x.k)', read("templates", "editor", "steps.js"))      # one line for a slide's thing and a dashboard's tile (plan step AF-B)
        self.assertIn("C().enterClean(se, \"tile\")", read("templates", "views", "lib", "widgets", "dsteps.js"))
        kpi = read("templates", "views", "lib", "widgets", "kpi.js")      # a dashboard's tiles come in by the canvas's one drawer of a step (plan step AF-B2): nothing of an entrance is played by the engine itself
        self.assertNotIn("enterPlay(", kpi)
        self.assertIn("CV.stepper({ root: function () { return BOARD; }, tile: STILE", kpi)
        self.assertIn("enterPlay(n, ses[id], false, tms.at[id]", read("templates", "canvas", "guides.js"))
        deck = read("templates", "deckfile.js")
        self.assertIn("C.enterTimes(", deck)
        self.assertIn('nodeType="mainSeq"', deck)
        self.assertIn("enter: !at && !fr", read("templates", "present", "export.js"), "a slide per step holds no entrance of the file's own")

    def test_described_and_spoken(self):
        reg = json.loads(read("templates", "register.json"))
        ids = [c["id"] for c in reg["caps"] if c.get("step") == "ST1"]
        self.assertEqual(ids, ["enter:" + w for w in ("fade", "fly", "wipe", "zoom", "type", "split", "rise", "draw")] + ["follow:after", "follow:lap"])
        words = read("templates", "shell", "languages.js")
        for w in ("Comes in", "Goes out", "Towards", "Waits", "Fly", "Typewriter", "Inside a step", "Its things come", "Together", "One after another", "Overlapping"):
            self.assertIn('["' + w + '", "', words, w)
        manual = json.loads(read("templates", "help", "manual.json"))
        self.assertEqual([e["id"] for e in manual["entries"] if e.get("step") == "ST1"], ["step-enter", "step-timing"])
        self.assertTrue(json.loads(read("tests", "help_steps.json"))["steps"]["ST1"])


if __name__ == "__main__":
    unittest.main()
