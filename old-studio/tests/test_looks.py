"""Looks: the same things arranged more than once, the app moving between them (plan step L3 of docs/plan-editor.md, section 17; the
owner's observations 97 and 145).

A slide's looks as values and how they are cleaned, every thing's values in a look and in between two (on the motion engine's easing
and colour rule), where a slide goes (a step's, a click's and a controller's look by one rule) and a file's slides are pure rules in
templates/looks.js (PORTAL.looks), naming no screen; tools/check-looks.mjs checks them in Node. This holds that it passes, that the
rules stay pure and travel in a downloaded file, and that the canvas, the live drawing, the editing screen and the presentation file
ask the one rule."""
import os
import re
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


class Looks(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rules_are_values(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-looks.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)

    def test_pure_and_carried_in_a_file(self):
        src = read("templates", "looks.js")
        code = re.sub(r"^\s*//.*$", "", src, flags=re.M)
        for word in ("document", "window.", "Date.now", "performance", "setTimeout", "requestAnimationFrame", "querySelector"):
            self.assertNotIn(word, code, word)
        self.assertNotIn("/*app<*/", src)
        self.assertRegex(read("templates", "shell.html"), r'<script id="shell-looks" data-part>\s*/\*@include looks\.js\*/\s*</script>')

    def test_one_rule_asked_everywhere(self):
        objects = read("templates", "canvas", "objects.js")
        self.assertIn("LK.clean(s.looks, q.objs)", objects)
        self.assertIn("LK.held(q.objs, lks)", objects)
        moving = read("templates", "canvas", "moving.js")
        for ask in ("LK.goes(LKS, ev)", "LK.mix(lk.from[id]", "LK.at(raw, LKS, pos", "M.ease(lk.ease"):
            self.assertIn(ask, moving)
        self.assertIn("LKX.frames(lks", read("templates", "present", "export.js"))
        self.assertIn("p159:morph", read("templates", "present", "export.js"))
        self.assertIn("LK.stepLook(sp.steps, c.looks, at)", read("templates", "views", "lib", "slide.js"))
        editor = read("templates", "editor", "looks.js")
        for ask in ("P.looks.add(", "P.looks.turn(", "P.looks.between(", "P.looks.at("):
            self.assertIn(ask, editor)
        self.assertIn("looks.js", read("templates", "editor", "parts.txt"))
        self.assertIn("P.looks.norm(mine, c.looks)", read("templates", "editor", "head.js"))
        # L1's, L2's and the steps' values are untouched: a look is named beside them
        self.assertIn('if (o.lk === 1 && c.list) c.lk = 1;', read("templates", "motion.js"))
        self.assertIn('"show", "look"]', read("templates", "recipes.js"))


if __name__ == "__main__":
    unittest.main()
