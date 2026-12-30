"""A word stands in the dictionary once (step WK-A, the full walk's fault A6, point F356; decision 10044).

The dictionary is asked by the English words alone (`templates/shell/languages.js`: `WORDS`, and what a part read after the first screen
hands in with `PORTAL.shell.lang.more`). The same English words written a second time with other French or Spanish words take the
first one's place, without a word, wherever the first was right: the Colours window said "Utilisés récemment" once the table's
panel had handed in its own "Used lately".

This reads every list as it is written. A word written twice with other words is a fault, unless it stands in
`tests/words_twice.json`: the pairs that stood on main when this check was made, each waiting for a step of its own. That list may
only become shorter: a word no longer written twice leaves it, and none is added."""
import collections
import json
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
T = ROOT / "templates"
TRIPLE = re.compile(r'\[\s*"((?:[^"\\\n]|\\.)*)",\s*"((?:[^"\\\n]|\\.)*)",\s*"((?:[^"\\\n]|\\.)*)"\s*\]')
HANDED = re.compile(r"\.lang\.more\(\[\n(.*?)\n\s*\]\s*[,)]", re.S)


def lists():
    """Each list of the dictionary as (where, its text, the line it begins at)."""
    out = []
    t = (T / "shell" / "languages.js").read_text(encoding="utf-8")
    a = t.index("  var WORDS = [")
    out.append(("shell/languages.js", t[a:t.index("\n  ];", a)], t.count("\n", 0, a) + 1))
    for p in sorted(T.rglob("*.js")):
        t = p.read_text(encoding="utf-8")
        for m in HANDED.finditer(t):
            out.append((p.relative_to(T).as_posix(), m.group(1), t.count("\n", 0, m.start(1)) + 1))
    for name in ("gridsheet-french-spanish.ts", "filterways-words-french-spanish.ts", "tcards-french-spanish-words.ts", "tguide-sentences-search-words.ts", "quickbar-sentences-three-languages.ts",
                 "sortcard-sentences-three-languages.ts", "sourceout-sentences-french-spanish.ts", "sourcepaper-sentences-french-spanish.ts", "versdiff-sentences-three-languages.ts"):      # moved into a part (steps 32 to 34): the first list of the file
        t = (ROOT.parent / "packages" / "ground-words" / "src" / name).read_text(encoding="utf-8")
        a = t.index(": readonly Said[] = [")
        out.append((name, t[a:t.index("\n];", a)], t.count("\n", 0, a) + 1))
    return out


def twice(found=None):
    """Every word written more than once with other words: { word: [(where, line, French, Spanish), ...] }."""
    by = collections.OrderedDict()
    for where, text, line in (found or lists()):
        for m in TRIPLE.finditer(text):
            by.setdefault(m.group(1), []).append((where, line + text.count("\n", 0, m.start()), m.group(2), m.group(3)))
    return collections.OrderedDict((k, v) for k, v in by.items() if len(set(x[2:] for x in v)) > 1)


class WordsOnce(unittest.TestCase):
    def test_the_reader_finds_a_word_written_twice_with_other_words(self):
        two = [("a.js", '  ["Used lately", "Utilisées récemment", "Usados hace poco"], ["Use it", "Utiliser", "Usar"],', 1),
               ("b.js", '  ["Used lately", "Utilisés récemment", "Usados hace poco"],\n  ["Use it", "Utiliser", "Usar"],', 1)]
        self.assertEqual(list(twice(two)), ["Used lately"], "the same words twice are no fault; other words are")
        self.assertEqual([x[:2] for x in twice(two)["Used lately"]], [("a.js", 1), ("b.js", 1)])

    def test_every_list_is_read(self):
        where = [w for w, _, _ in lists()]
        self.assertEqual(where[0], "shell/languages.js")
        for name in ("tcards-french-spanish-words.ts", "tguide-sentences-search-words.ts", "gridsheet-french-spanish.ts", "filterways-words-french-spanish.ts", "quickbar-sentences-three-languages.ts", "fwords.js"):
            self.assertIn(name, where, "a part's own words, handed in as it is read")
        self.assertGreater(sum(len(TRIPLE.findall(t)) for _, t, _ in lists()), 6000)

    def test_no_word_is_written_twice_with_other_words(self):
        known = json.loads((ROOT / "tests" / "words_twice.json").read_text(encoding="utf-8"))["words"]
        found = twice()
        for word, at in found.items():
            if word not in known:
                self.fail("the dictionary holds %r twice with other words: %s. The later one takes the place of the first everywhere: write it once."
                          % (word, "; ".join("%s line %d: %s | %s" % x for x in at)))
        gone = [w for w in known if w not in found]
        self.assertEqual(gone, [], "no longer written twice: take them out of tests/words_twice.json, which may only become shorter")


if __name__ == "__main__":
    unittest.main()
