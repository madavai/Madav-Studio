"""How a formula works, in plain words (step FV1 of the one table engine; the owner, 23 December 2026: "details on how to use that formula, even more
friendly"). The words and the rules that read them are one list, templates/fhow.js (PORTAL.formula.how), read after the first screen; tools/check-fhow.mjs
holds that every sentence and every function has them in three languages and that no step names a part its sentence has not."""
import os
import re
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*parts):
    with open(os.path.join(ROOT, *parts), encoding="utf-8") as f:
        return f.read()


class HowAFormulaWorks(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_words_and_their_rules(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-fhow.mjs")], capture_output=True, text=True, encoding="utf-8", cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)

    def test_one_list_after_the_first_screen_and_one_card(self):
        """The list stands once, with the card in `shell-tcards`; the card and the sheet hold no words of how a formula works; the sheet draws what a formula in
        hand would give and never writes it."""
        shell, card, data, grid = read("templates", "shell.html"), read("templates", "fcard.js") + read("..", "packages", "ground-formulas", "src", "fcard-headings-values-part.ts") + read("..", "packages", "ground-formulas", "src", "fcard-first-rows-tried.ts"), read("templates", "views", "data.js"), read("templates", "gridsheet.js")
        self.assertEqual(shell.count("/*@include fhow.js*/"), 1)
        late = shell[shell.index('<script id="shell-tcards">'):]
        self.assertIn("/*@include fhow.js*/", late[:late.index("</script>")])
        for text in (card, data):
            self.assertNotIn("like a phone book", text)
        self.assertEqual(data.count("PORTAL.fcard("), 1, "the panel for formulas is the one card, never a second one")
        draw = grid[grid.index("function aimMarks()"):grid.index("function spot(")]
        self.assertFalse(re.search(r"\bact\(|LINE\.|became\(", draw), "what is shown ahead is written into the sheet")


if __name__ == "__main__":
    unittest.main()
