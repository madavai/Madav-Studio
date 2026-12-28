"""One field (observation 400, CS1): every place a user types on the app's own screens is the house's one field, one block written
word for word in both stylesheets (the document's and the views' roots); the families of fields keep only where they stand and how
wide; a folder's name field and its Enter are a field and the house's main button, never a tile."""
import re
import unittest
from pathlib import Path
from engine import parts

ROOT = Path(__file__).resolve().parent.parent
TEMPLATES = ROOT / "templates"
MARK = "/* ---- one field (observation 400, CS1"
END = "/* ---- end of one field */"


def block(f):
    t = parts.read(f)
    i = t.index(MARK)
    return t[i:t.index(END, i) + len(END)].strip()


class Fields(unittest.TestCase):
    def test_the_one_field_is_one_block_in_both_stylesheets(self):
        a, b = block("shell.css"), block("styles/portal.css")
        self.assertEqual(a, b)
        for part in ("input[type=text]", "input[type=search]", "input[type=number]", "input[type=date]", "textarea", ".pn-in",
                     "height:var(--ctl-h)", "border:1px solid var(--line-firm)", "border-radius:var(--rd-9)", "background:var(--panel)",
                     "color:var(--tx)", "font-family:var(--font-read)", "font-size:var(--fz-14)", "::placeholder{color:var(--tx2)",
                     ":focus{border-color:var(--acc)", "box-shadow:var(--shadow-focus);outline:none", ":is(:disabled,[readonly])",
                     ":where(:not([data-r],.cv :not(.slv-tile *)))", "prefers-reduced-motion"):
            self.assertIn(part, a)
        # it weighs nothing: every rule of it starts with :where, so a family's place and width win
        bare = re.sub(r"/\*.*?\*/", "", a, flags=re.S)
        rules = [r.strip() for r in re.findall(r"(?:^|\n|\{)([^{}\n]+)\{", bare) if not r.strip().startswith("@media")]
        self.assertTrue(rules and all(r.strip().startswith(":where(") for r in rules), rules)

    def test_no_family_writes_its_own_field_again(self):
        """The rules a family wrote over the house's field (round ends, the page's ground, a focus of its own) are gone."""
        css = (TEMPLATES / "shell.css").read_text(encoding="utf-8") + (TEMPLATES / "styles" / "portal.css").read_text(encoding="utf-8")
        for gone in (".up-name input{", ".br-name input{", ".wg-tin{", ".pn-in:focus{", ".pn-in::placeholder{", ".pz-notes textarea:focus{",
                     ".ac-form input:focus{", ".sh-row input:focus{", ".pz-opts textarea:focus{", ".as-wleft textarea:focus{", ".cz-find input:focus-visible{",
                     ".adm-tools input[type=search]:focus-visible{", "input[type=search]:hover{", "input[type=search]:focus{", ".wg-vnew input:focus,",
                     ".wg-pbox .wg-f textarea:focus,", "input[type=text]:not([data-r]):not(.wg-tin):not(.wg-tabin):not(.wg-titlein):not(.ed-input){height",
                     ".cw-num:hover{", ".fd-dot,.fd-ok{"):
            self.assertNotIn(gone, css)
        # no field family gives a field round ends again
        for m in re.finditer(r"([^{}]*)\{([^{}]*)\}", css):
            sel, body = m.group(1).split("*/")[-1].strip(), m.group(2)
            if "border-radius:var(--rd-pill)" in body and not re.search(r"type=(range|checkbox|radio|color|file)|::-", sel) and re.search(r"(?:^|[\s,>])(input|textarea)(?:[\s,:.\[]|$)", sel):
                self.fail("a field with round ends: " + sel)

    def test_the_folder_row_is_a_field_and_the_main_button(self):
        home = parts.read("views/home.js")
        self.assertIn('cls: "btn pri fd-ok", id: "fd-make"', home)
        self.assertIn('card.classList.add("fd-naming")', home)
        css = parts.read("styles/portal.css")
        self.assertIn(".fd-making,.fd-card.fd-naming{border-color:transparent;background:transparent;box-shadow:none}", css)
        self.assertIn(".btn.pri{", css)


if __name__ == "__main__":
    unittest.main()
