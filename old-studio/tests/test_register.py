"""The self-updating register (step RG1; the owner's observations 156 and 157): every capability of sections 17 and 19 describes itself
once as values in templates/register.json; templates/register.js (PORTAL.register) makes from the descriptions the library of every valid
combination, the sentence that explains a thing (both ways) and the suggestion rules. tools/check-register.mjs reads it alone, in Node,
with the guard that fails when a capability the code lists has no description; this holds that it passes, and that the page carries it."""
import json
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class Register(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_every_capability_is_described_and_the_library_is_made_from_it(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-register.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)

    def test_the_register_is_values_in_three_languages(self):
        with open(os.path.join(ROOT, "templates", "register.json"), encoding="utf-8") as f:
            reg = json.load(f)
        ids = [c["id"] for c in reg["caps"]]
        self.assertEqual(len(ids), len(set(ids)), "an id described twice")
        for c in reg["caps"]:
            for lang in ("en", "fr", "es"):
                self.assertTrue(c["words"][lang]["name"], c["id"] + " has no name in " + lang)

    def test_the_page_carries_the_register(self):
        page = __import__("engine.build.split", fromlist=["built"]).built()
        self.assertIn('id="shell-register"', page)
        self.assertIn('"controller:slider"', page)
        self.assertIn("PORTAL.register.take(", page)


if __name__ == "__main__":
    unittest.main()
