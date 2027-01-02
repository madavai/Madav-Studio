"""The theme (engine/theme.py): the app is always the Madav house theme (the owner, 9 December 2026: "as an application it
always stays as per Madav house theme"), one set of values that every stylesheet and script reads. A step is named after the
value it has in that theme, so its value is its name. A company's settings and a design theme set in the app change the brand
colour and the slides, never these values."""
import json
import re
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path
from unittest import mock

from engine import company, theme
from engine.build import portal

ROOT = Path(__file__).resolve().parent.parent


def tokens(css):
    """The steps and tokens of the block's first rule, by name."""
    first = css.split("\n")[1]
    return dict(d.split(":", 1) for d in first[first.index("{") + 1:first.rindex("}")].split(";") if d.startswith("--"))


class Theme(unittest.TestCase):
    def test_the_house_theme_is_the_one_look_and_holds_every_part(self):
        self.assertEqual(sorted(f.name for f in theme.THEMES.glob("*.json")), ["house.json"])      # no other look to choose
        t = theme.settings()
        self.assertEqual(t["name"], json.loads((theme.THEMES / "house.json").read_text(encoding="utf-8"))["name"])
        for part in ("accent", "faces", "fonts", "sizes", "weights", "corners", "control", "motion", "shadowSteps"):
            self.assertIn(part, t)
        for face in ("light", "dark"):
            for key, _ in theme.FACE:
                self.assertIn(key, t["faces"][face], (face, key))

    def test_every_step_is_the_value_it_is_named_after(self):
        t = theme.settings()
        got = tokens(theme.css())
        n = 0
        for name, value in got.items():
            m = re.fullmatch(r"--(rd|fz|fw|du)-([\d_]+)", name)
            if not m:
                continue
            n += 1
            num = float(m.group(2).replace("_", "."))
            self.assertAlmostEqual(float(re.sub(r"[a-z]+$", "", value)), num, places=3, msg=name)
        self.assertGreater(n, 30)      # 35 since step CL8: the steps only the built-in pages' rules asked for left with them (65 before)
        self.assertEqual(got["--rd-pill"], "%gpx" % t["corners"]["pill"])
        self.assertEqual(got["--ctl"], "%gpx" % t["control"]["height"])
        for key, text in t["shadowSteps"].items():
            if "--sd-" + key in got:
                self.assertEqual(got["--sd-" + key], text)
        self.assertEqual(got["--cl-dc3b2a"] if "--cl-dc3b2a" in got else "#dc3b2a", "#dc3b2a")      # a colour step is its colour
        self.assertFalse([k for k in got if k.startswith("--lf-")])     # the house theme lifts nothing under the pointer

    def test_the_values_are_the_yardstick_s(self):
        """Step HT2 (docs/house-audit.md, section 3; docs/reference/house-principles.md): a touch control 44 (it was 36), a list
        and menu row 28, three weights, the gap scale by name, a focus ring beside the resting and floating shadows, the fourth
        part colour kept violet (only a chart's default series reads it; the owner's exception keeps charts as they are). Each reaches the page as a token at the head of the stylesheets and in PORTAL.theme."""
        t = theme.settings()
        self.assertEqual(t["control"], {"height": 32, "row": 28, "touch": 44})
        self.assertEqual(sorted(t["weights"].values()), [400, 500, 600])
        self.assertEqual(sorted(t["space"].values()), [4, 8, 12, 16, 24, 32])
        got = tokens(theme.css())
        self.assertEqual((got["--ctl-row"], got["--ctl-touch"]), ("28px", "44px"))
        self.assertEqual([got["--sp-%d" % v] for v in (4, 8, 12, 16, 24, 32)], ["4px", "8px", "12px", "16px", "24px", "32px"])
        self.assertIn("--shadow-focus", got)
        for face in ("light", "dark"):
            self.assertEqual(t["faces"][face]["fourth"], {"light": "rgb(130,80,223)", "dark": "rgb(163,113,247)"}[face])
            self.assertEqual(t["faces"][face]["shadowFocus"], t["faces"]["light"]["shadowFocus"])
        page = theme.page()
        self.assertEqual((page["control"]["row"], page["control"]["touch"], page["space"]["m"]), (28, 44, 12))

    def test_every_shadow_a_stylesheet_asks_for_is_kept(self):
        kept = theme.settings()["shadowSteps"]
        for key in theme.steps_used().get("sd", ()):
            self.assertIn(key, kept)

    def test_no_stylesheet_writes_a_value_of_its_own(self):
        run = subprocess.run([sys.executable, str(ROOT / "tools" / "tokens.py"), "--check"], capture_output=True, text=True, cwd=str(ROOT))
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)

    def test_under_the_pointer_nothing_moves_and_the_edge_is_the_chosen_thing_s(self):
        """Step HT8: a hover or a press takes the tint; a lift, a growth, a glow, a shadow or an accent edge under the pointer is
        dropped or refused; the chosen thing and a kept stretch (a chart's part, the owner's exception) keep theirs."""
        sys.path.insert(0, str(ROOT / "tools"))
        import tokens as tk
        css = (".a:hover{background:var(--accent-tint);transform:translateY(-2px);box-shadow:var(--shadow)}.a:active{scale:.94}"
               ".b:hover{border-color:var(--acc)}.c:hover,.c:focus-visible{filter:brightness(1.1)}.d.on:hover{border-color:var(--acc)}"
               "/* @sizes kept: a chart's own drawing */.col:hover .sg{filter:brightness(1.08)}/* @sizes kept end */")
        calm = tk.calm(css)
        self.assertIn(".a:hover{background:var(--accent-tint)}", calm)
        self.assertIn(".a:active{}", calm)
        self.assertIn(".col:hover .sg{filter:brightness(1.08)}", calm)
        faults = []
        tk.calm(css, faults, "x.css")
        said = "\n".join(faults)
        self.assertIn("translateY(-2px)", said)
        self.assertIn("scale:.94", said)
        self.assertIn(".b:hover takes the accent edge", said)
        self.assertIn(".c:hover moves", said)
        self.assertNotIn(".d.on", said)
        self.assertNotIn("brightness(1.08)", said)
        left = []
        tk.calm(calm, left, "x.css")
        self.assertEqual(len(left), 2, left)          # the edge and the rule that also names a thing not under the pointer: by hand

    def test_no_stylesheet_and_no_script_names_the_theme(self):
        name = theme.settings()["name"].lower()
        for f in sorted(theme.TEMPLATES.rglob("*.css")) + sorted(theme.TEMPLATES.rglob("*.js")) + sorted(theme.TEMPLATES.rglob("*.html")):
            self.assertNotIn(name, f.read_text(encoding="utf-8").lower(), "%s names the theme %r" % (f.name, name))
        # every stylesheet starts with the theme; a block written once and put into two of them by shell.html (the one grid's
        # edit mode, step DA2b; the house's icon button, step TE2a) starts none: the theme stands in both
        for f in sorted(theme.TEMPLATES.rglob("*.css")):
            if f.name not in ("gridedit.css", "ib.css"):
                self.assertIn(theme.CSS_MARK, f.read_text(encoding="utf-8"), f.name)

    def test_the_page_carries_the_theme_twice(self):
        html = portal.compose()
        self.assertEqual(html.count("--theme:1;--font-read:"), 2)                # the shell's stylesheet and the one the views use (the Organization pages' own left with step CL8)
        self.assertNotIn(theme.CSS_MARK, html)
        m = re.search(r'theme: (\{.*?\}), (?:mark: "[^"]*", )?company: ', html, re.S)
        self.assertTrue(m)
        page = json.loads(m.group(1))
        self.assertEqual(page["name"], theme.settings()["name"])
        for gone in ("known", "ref", "steps", "tfonts", "shadowSteps", "house"):  # nothing to work another look out from
            self.assertNotIn(gone, page)
        self.assertNotIn("files", json.dumps(page["fonts"]))         # no path of the repository in the page
        for part in ("reading", "title"):
            f = theme.settings()["fonts"][part]
            self.assertTrue(page["fonts"][part]["carried"])
            self.assertIn('@font-face{font-family:"%s"' % f["family"], html)

    def test_the_house_slides_are_tokens_and_numbers_only(self):
        """The house's own Cover, Main and Closing (`slides`, handed to the page as PORTAL.theme.slides; templates/canvas.js reads
        them): places in inches within range, colours as the theme's tokens only, no words and no name, so any company's brand
        colours and logo dress them."""
        t = theme.settings()
        s = theme.slides(t["slides"])
        self.assertEqual(sorted(s), ["closing", "cover", "look", "main"])
        text = json.dumps(s)
        self.assertNotRegex(text, r"#[0-9A-Fa-f]{3}|rgba?\(")
        names = [t["name"]]
        co = json.loads((ROOT / "portal.config.json").read_text(encoding="utf-8")).get("company", {})
        names += [co.get(k) for k in ("name", "short", "product", "productShort") if co.get(k)]
        for name in names:
            self.assertNotIn(name.lower(), text.lower(), name)
        for which in ("cover", "main", "closing"):
            self.assertIn(s[which]["ground"]["c"], theme.SLIDE_TOKENS)
            for o in s[which]["objs"]:
                self.assertTrue(-30 <= o["x"] <= 60 and -30 <= o["y"] <= 60 and 0 < o["w"] <= 60 and 0 < o["h"] <= 60, o)
                self.assertFalse(o.get("t") or any(p.get("t") for p in o.get("paras") or []), o)
        main = {o["k"]: o for o in s["main"]["objs"]}
        self.assertEqual(sorted(main), ["logo", "main", "num", "subtitle", "title"])
        page = json.loads(re.search(r'theme: (\{.*?\}), (?:mark: "[^"]*", )?company: ', portal.compose(), re.S).group(1))
        self.assertEqual(page["slides"], s)                                  # the page carries them as they are

    def test_house_slides_that_could_not_be_meant_are_refused(self):
        good = theme.settings()["slides"]
        for change, said in (
                (lambda s: s["main"]["objs"][0]["f"].update(c="#00FF00"), "token"),
                (lambda s: s["cover"]["objs"].append({"id": "oxxxxxx1", "k": "text", "x": 1, "y": 1, "w": 1, "h": 1, "paras": [{"t": "Words"}]}), "no words"),
                (lambda s: s["main"]["objs"][0].update(x=99), "number"),
                (lambda s: s["closing"]["objs"].append({"id": "oxxxxxx2", "k": "main", "x": 1, "y": 1, "w": 1, "h": 1}), "cannot stand"),
                (lambda s: s["look"].update(fonts={"heading": "Anything"}), "fonts"),
                (lambda s: s["main"]["ground"].update(c="none"), "ground"),
                (lambda s: s.update(extra=1), "nothing else")):
            s = json.loads(json.dumps(good))
            change(s)
            with self.assertRaisesRegex(ValueError, said):
                theme.slides(s)

    def test_a_company_without_a_brand_colour_wears_the_house_accent(self):
        self.assertEqual(company.colours({})["brand"], theme.settings()["accent"].upper())
        self.assertEqual(company.colours({"strong": "#123456"})["strong"], company.colours({})["strong"])      # a shade alone, with no brand, is no brand

    def test_another_company_wears_the_house_theme_with_its_own_brand_colour(self):
        mine = theme.css()
        with tempfile.TemporaryDirectory() as d:
            f = Path(d) / "portal.config.json"
            f.write_text(json.dumps({"company": {"name": "Another company", "colours": {"brand": "#C2410C"}}}), encoding="utf-8")
            with mock.patch.object(company, "CONFIG", f):
                self.assertEqual(theme.css(), mine)                                  # the app's look is the house theme's for every company
                self.assertEqual(company.settings()["colours"]["brand"], "#C2410C")      # its own brand colour stays the app's accent

    def test_a_theme_saved_before_changes_nothing_of_the_app(self):
        """What an older page kept of a theme's look ({ base, parts } under `theme`, a template's fonts under `tfonts`) is read
        without it: the page's rules for it are gone (templates/brand.js) and the store keeps none (functions/api/store.js)."""
        brand = (ROOT / "templates" / "brand.js").read_text(encoding="utf-8") + (ROOT.parent / "packages" / "ground-values" / "src" / "brand-cleaner-drawings.ts").read_text(encoding="utf-8") + (ROOT.parent / "packages" / "ground-words" / "src" / "brand-names-words-colours.ts").read_text(encoding="utf-8") + "".join(p.read_text(encoding="utf-8") for p in sorted((ROOT.parent / "packages" / "ground-reading" / "src").glob("brand-*.ts")))
        for gone in ("tCss", "tOf", "tStep", "tShadow", "tClean", "tSound", "themeTexts", "tfGather", "famNow", "plFeed"):
            self.assertIsNone(re.search(r"\b%s\b" % gone, brand), gone)
        store = (ROOT / "functions" / "api" / "store.js").read_text(encoding="utf-8")
        self.assertNotIn("out.theme", store)
        self.assertNotIn("out.tfiles", store)
        self.assertNotIn("out.fonts", store)


if __name__ == "__main__":
    unittest.main()
