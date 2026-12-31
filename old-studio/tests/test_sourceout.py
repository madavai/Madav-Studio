"""What of a data source leaves the app (step OUT; templates/sourceout.js, templates/sourcepaper.js): the rules by themselves, and that they stand once."""
import re
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def read(*p):
    return ROOT.joinpath("templates", *p).read_text(encoding="utf-8")


class SourceOut(unittest.TestCase):
    def test_the_rules(self):
        r = subprocess.run(["node", "tools/check-sourceout.mjs"], cwd=ROOT, capture_output=True, text=True, encoding="utf-8")
        self.assertEqual(r.returncode, 0, r.stdout[-3000:] + r.stderr[-2000:])

    def test_one_rule_of_what_shows(self):
        """The window asks the sheet what shows; it never works that out from how the page is filtered or sorted, and the page has no second way out."""
        out, page = read("sourceout.js"), read("views", "data.js")
        for name in ("api.state", ".filters", "F.shown("):
            self.assertNotIn(name, out + read("..", "..", "packages", "ground-words", "src", "sourceout-sentences-french-spanish.ts") + read("sourceout-sentences-french-spanish.js"))
        self.assertEqual(page.count("PORTAL.srcout.open("), 1)
        self.assertNotRegex(page, r"\bP\.sheet\(|\bpages\.sheet\(")

    def test_one_writer_of_text_with_commas(self):
        """Words that begin as a formula does are held back by the canvas's one rule, wherever text with commas is written for a source."""
        host = read("views", "lib", "kpihost.js")
        self.assertIn("PORTAL.canvas.csvText(v)", host)
        self.assertNotRegex(read("sourceout.js") + read("sourcepaper.js") + "".join(read("..", "..", "packages", "ground-words", "src", f) for f in ("sourceout-sentences-french-spanish.ts", "sourcepaper-sentences-french-spanish.ts")) + read("sourceout-sentences-french-spanish.js") + read("sourcepaper-sentences-french-spanish.js"), r'text/csv|join\(","\)')

    def test_words_in_three_languages(self):
        """Every sentence the window and the preview can say stands in the lists their files hand in."""
        app = read("shell", "languages.js")      # a sentence the app says elsewhere too stands there
        for f in ("sourceout.js", "sourcepaper.js"):
            code, handed = read(f).split("PORTAL.shell.lang.more(PORTAL.", 1)
            self.assertTrue(handed.startswith("cut%sSentencesFrenchSpanish." % f[:-3].capitalize()), "%s hands its own list to the dictionary" % f)
            words = (ROOT.parent / "packages" / "ground-words" / "src" / (f[:-3] + "-sentences-french-spanish.ts")).read_text(encoding="utf-8")
            said = set(re.findall(r'(?:\bt: |\? )"([A-Z][^"]{14,})"', code))
            said = {s for s in said if not s.startswith("One ") and s[-1:] in ".:"}
            self.assertTrue(said)
            for s in sorted(said):
                self.assertIn('["%s", ' % s, words + app, "%s says this in English alone: %s" % (f, s))


if __name__ == "__main__":
    unittest.main()
