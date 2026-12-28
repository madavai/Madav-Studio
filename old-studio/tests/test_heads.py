"""One head and one card (house rules 1, 5, 6 and 7, step HT9): a page's title, a section's heading, a name and a card take one
shared rule, written word for word in both stylesheets (the document's and the views' roots), and the scripts that build heads and
cards wear its classes."""
import unittest
from pathlib import Path
from engine import parts

ROOT = Path(__file__).resolve().parent.parent
TEMPLATES = ROOT / "templates"
MARK = "/* ---- one head and one card (house rules 1, 5, 6 and 7, step HT9"
END = "/* ---- end of one head and one card */"


def block(f):
    t = parts.read(f)
    i = t.index(MARK)
    return t[i:t.index(END, i) + len(END)].strip()


class Heads(unittest.TestCase):
    def test_the_one_rule_is_one_block_in_both_stylesheets(self):
        a, b = block("shell.css"), block("styles/portal.css")
        self.assertEqual(a, b)
        for part in (".pg-t{font-size:var(--fz-30);font-weight:var(--fw-500)", ".sc-t{font-size:var(--fz-16);font-weight:var(--fw-600)",
                     "font-size:var(--fz-16);font-weight:var(--fw-500)", "font-family:var(--font-title)", "font-family:var(--font-read)",
                     ".cd{", "border-radius:var(--rd-9)", "box-shadow:var(--shadow)", "-webkit-line-clamp:2", ":where(.cd-f)", ".cd-row"):
            self.assertIn(part, a)

    def test_the_block_stands_last_so_its_type_wins(self):
        for f in ("shell.css", "styles/portal.css"):
            t = parts.read(f).rstrip()
            self.assertTrue(t.endswith(END), f)

    def test_every_head_and_card_wears_it(self):
        """The dashboards' head (kpihost.js, sheet.js, viewer.js); the home's documents and its section heads;
        the Design themes cards (a card each since step DT2, no longer a card as a row), Settings' head and the windows' lines (shell.js); the KPI engine's
        tile head (widgets.js)."""
        want = {
            "views/lib/kpihost.js": ['"xp-head hd"', '"xp-headmain hd-m"'],
            "views/sheet.js": ['"xp-title pg-t"'],
            "viewer.js": ['"xp-title pg-t"'],
            "views/home.js": ['"doc own cd"', '"cd-n"', '"doc-foot cd-f"', 'cls: "docs-pnow sc-t"', '"sec-head hd"', '"pg-t"'],
            "shell.js": ['"th-name cd-n"', '"th-row cd"', '"set-hd hd"', '"set-ht cd-n"', '"hd-m"', '"hd-l"'],
            "views/lib/widgets.js": ['classList.add("sc-t")'],
        }
        for f, bits in want.items():
            t = parts.read(f)
            for p in bits:
                self.assertIn(p, t, "%s: %s" % (f, p))

    def test_no_family_writes_its_own_name_type_again(self):
        css = (TEMPLATES / "shell.css").read_text(encoding="utf-8") + (TEMPLATES / "styles" / "portal.css").read_text(encoding="utf-8")
        for gone in (".tp-card .tp-name{", ".set-ht{", ".docs-path h2{", ".doc.hero h2{", ':host([data-look="brand"]) .sec-head h2{',
                     ".br-top p{", "font-weight:var(--fw-400);color:var(--acc-ink);letter-spacing:-.01em}"):
            self.assertNotIn(gone, css)


if __name__ == "__main__":
    unittest.main()
