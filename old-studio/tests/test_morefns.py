"""The functions still missing (step FN3; the owner, 23 December 2026: "I want all of those formulas. Except for really, really specialist ones"). Their rules are one file,
templates/morefns.js, read after the first screen and handed to the one engine; tools/check-morefns.mjs holds each by its cases (tests/formula_cases.json, `later`)."""
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*parts):
    with open(os.path.join(ROOT, *parts), encoding="utf-8") as f:
        return f.read()


class TheLaterFunctions(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_every_one_answers(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-morefns.mjs")], stdout=subprocess.PIPE, stderr=subprocess.STDOUT, universal_newlines=True, encoding="utf-8", cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout[-6000:])
        self.assertIn("all passed", run.stdout)

    def test_their_rules_come_after_the_first_screen(self):
        """The engine knows their names from the start (a cell keeps its words until the rules are there); the rules stand in a script of their own after the shell, which a
        downloaded file carries only where a formula of it asks."""
        shell, engine = read("templates", "shell.html"), read("templates", "formula.js") + read("..", "packages", "ground-formulas", "src", "formula.ts")
        self.assertEqual(shell.count("/*@include morefns.js*/"), 1)
        at = shell.index('<script id="shell-formulas" data-part>\n/*@include morefns.js*/\n/*@include morefns-handed.js*/\n/*@include fillfns.js*/\n/*@include fillfns-handed.js*/\n</script>')
        self.assertTrue(shell.index('<script id="shell-app" data-part>') < at < shell.index('<script id="shell-tcards">'), "after the shell, before the card that lists them")
        self.assertNotIn("morefns.js", read("templates", "canvas", "parts.txt"))
        self.assertIn("LATER.forEach(", engine)
        self.assertIn('RULESID = "shell-formulas"', engine, "the promise that they have come is asked of this script")
        self.assertIn("PORTAL.formula.ready()", read("templates", "shell", "documents.js"), "what shows is drawn again once they have come (tools/check-late.mjs)")


if __name__ == "__main__":
    unittest.main()
