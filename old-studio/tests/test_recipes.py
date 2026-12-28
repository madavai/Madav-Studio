"""Recipes, "When ... then ...": On click grown into When and Then, several a thing (plan step L2 of docs/plan-editor.md, section 17;
the owner's observations 97 and 143).

A thing's recipes as values and how they are cleaned, what each thing shows given what happened and the time since (recipes chained by
"after another recipe ends" resolved by rule), and the presentation file's twin (click recipes as the format's own triggers, the rest
finished, said) are pure rules in templates/recipes.js (PORTAL.recipes), beside the motion engine and naming no screen;
tools/check-recipes.mjs checks them in Node. This holds that it passes, that the rules stay pure and travel in a downloaded file, and
that the canvas, the live drawing, the editing screen's card and the presentation file ask the one rule."""
import os
import re
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


class Recipes(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rules_are_values(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-recipes.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("All checks passed", run.stdout)

    def test_pure_and_carried_in_a_file(self):
        src = read("templates", "recipes.js")
        code = re.sub(r"^\s*//.*$", "", src, flags=re.M)
        for word in ("document", "window.", "Date.now", "performance", "setTimeout", "requestAnimationFrame", "querySelector"):
            self.assertNotIn(word, code, word)
        self.assertNotIn("/*app<*/", src)
        self.assertRegex(read("templates", "shell.html"), r'<script id="shell-recipes" data-part>\s*/\*@include recipes\.js\*/\s*</script>')

    def test_one_rule_asked_everywhere(self):
        self.assertIn("RC.clean(o.rc", read("templates", "canvas", "objects.js"))
        self.assertIn("PORTAL.recipes.held(out)", read("templates", "canvas", "objects.js"))
        self.assertIn("RC.state(things, drive", read("templates", "canvas", "moving.js"))
        self.assertIn("RCT.twin(list", read("templates", "deckfile.js"))
        editor = read("templates", "editor", "recipes.js")
        self.assertIn("RCP.clean(", editor)
        self.assertIn("RCP.presets(", editor)
        self.assertIn("recipes.js", read("templates", "editor", "parts.txt"))
        # S14c's on stays its own value: the card's first line, its rows unchanged
        steps = read("templates", "editor", "steps.js")
        self.assertIn('key: "on.do", label: "On click"', steps)
        self.assertIn('title: "When … then"', steps)


if __name__ == "__main__":
    unittest.main()
