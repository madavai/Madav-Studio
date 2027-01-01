"""The line that says what volume the app handles (plan step DA3p2d of docs/plan-data.md; the owner, 21 December 2026, D-9: "Where a
file is brought in"): one sentence from one function (PORTAL.bringin.volume), shown by the two windows that bring a file of figures
in, in the three languages, and the same words in the Help."""
import json
import os
import re
import unittest
from tests import moved

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


class VolumeLine(unittest.TestCase):
    def test_one_sentence_one_place(self):
        engine = read("templates", "bringin.js")
        m = re.search(r'var VOLUME = "([^"]+)";', engine)
        self.assertTrue(m, "templates/bringin.js holds the sentence once, as VOLUME")
        en = m.group(1)
        # the sentence is written once in the page code: every place asks the function
        for path in (("templates", "bringin.js"), ("templates", "shell", "documents.js"), ("templates", "views", "data.js")):
            self.assertLessEqual((read(*path) + (moved.left() if path[1] == "shell" else "")).count(en), 1 if path[1] == "bringin.js" else 0, "/".join(path))
        self.assertIn("volume()", read("templates", "shell", "documents.js"))
        # French and Spanish stand beside it in the languages' table
        row = re.search(r'\["' + re.escape(en) + r'", "([^"]+)", "([^"]+)"\]', read("..", "packages", "ground-words", "src", "languages.ts"))
        self.assertTrue(row, "the sentence has its French and its Spanish")
        # the Help says the same words, in each language
        book = json.loads(read("templates", "help", "manual.json"))
        entry = [e for e in book["entries"] if e["id"] == "bring-source"][0]
        for lang, words in (("en", en), ("fr", row.group(1)), ("es", row.group(2))):
            self.assertIn(words, entry["example"][lang], lang)
        # a figure, never a limit: the sentence names the guarded speed and says larger files are read too
        self.assertIn("250,000", en)
        self.assertIn("larger files are read too", en)


if __name__ == "__main__":
    unittest.main()
