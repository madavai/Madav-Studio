"""The phrase box: a few words read by fixed rules into a block (plan step L6 of docs/plan-editor.md, section 17; the owner's
observations 97, 156 and 157).

The reader is a pure rule in templates/phrase.js (PORTAL.phrase): words in, a reading out (the block or chart form, the measure, the
groupings, the period, a target; what was not understood, said), no model, no page, the same words always giving the same reading. Its
vocabulary is the register's (every living block's and chart form's names and synonyms, the small words of a sentence, in three
languages) and the data's own names. tools/check-phrase.mjs checks it in Node. This holds that it passes, that the reader stays pure,
that it holds no word list of its own, and that the editing screen asks it from the Blocks gallery."""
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


class Phrase(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_reading_rules(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-phrase.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)

    def test_pure_no_model_no_list_of_its_own(self):
        src = read("templates", "phrase.js")
        code = re.sub(r"^\s*//.*$", "", src, flags=re.M)
        # "month" stands in it only as the engine's key of the months grouping (the data's own)
        for word in ("document", "window.", "Date", "Math.random", "fetch(", "XMLHttpRequest", "localStorage", "setTimeout"):
            self.assertNotIn(word, code, word)
        # the words it reads by are the register's: no quoted word of a sentence stands in the code
        for word in ('"racing', '"flow"', '"par"', '"por"', '"cost'):
            self.assertNotIn(word, code, word)
        self.assertIn('<script id="shell-phrase">\n/*@include phrase.js*/', read("templates", "shell.html"))

    def test_the_register_holds_its_words(self):
        reg = json.loads(read("templates", "register.json"))
        reg["phrase"] = json.loads(subprocess.run(["node", "-e", "import('../packages/ground-words/src/register-json-sentence-patterns-names.ts').then((m) => console.log(JSON.stringify(m.REGISTER_PHRASE)))"], cwd=ROOT, capture_output=True, text=True, encoding="utf-8").stdout)
        for lang in ("en", "fr", "es"):
            for k in ("by", "of", "in", "last", "target", "top", "mo", "skip"):
                self.assertTrue(reg["phrase"][lang][k], lang + " " + k)
        self.assertTrue(any(c["id"] == "phrase:box" and c["step"] == "L6" for c in reg["caps"]))

    def test_the_gallery_asks_the_reader(self):
        ed = read("templates", "editor", "phrase.js")
        self.assertIn("P.phrase.read(", ed)
        self.assertIn("P.phrase.hints(", ed)
        self.assertIn('id: "ed-blk-say"', read("templates", "editor", "blocks.js"))
        self.assertIn("phrase.js", read("templates", "editor", "parts.txt"))


if __name__ == "__main__":
    unittest.main()
