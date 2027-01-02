"""The company's settings in the page (templates/brand.js) follow the same rules as the build (engine/company.py): the brand colour
gives the same colours, the words of the trade and the blocks of Ops KPIs are cleaned the same way and the emblem is shown the same.

And the page's own reader of a presentation slide (templates/brand.js, the Reader: what a cover or a closing slide of a theme's own is
drawn from, `one`) draws by general rules that name no shape and no company. Plan step D2 deleted the slide template and the build's
reader of it (engine/build/draw.py); its drawings of the test files were frozen first as goldens (tests/templates/golden/), and the
page's reader is held to them here. Needs Node; skipped without it."""
import io
import json
import os
import re
import shutil
import subprocess
import tempfile
import unittest
import zipfile

from engine import company, theme
from engine.build import frontpage
from tests.decks import FORMS, again, first, forms, order, other, sample, small

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TOOL = os.path.join(ROOT, "tools", "check-template.mjs")
GOLDEN = os.path.join(ROOT, "tests", "templates", "golden")
TESTED = ("Focus", "Midnightblue", "Beehive", "Forms", "Animated")


_THEME = []


def page(*args):
    if not _THEME:                                                    # what the build leaves of the theme, as the page has it
        f = tempfile.NamedTemporaryFile("w", suffix=".json", delete=False, encoding="utf-8")
        json.dump(theme.page(), f)
        f.close()
        _THEME.append(f.name)
    run = subprocess.run(["node", TOOL] + list(args), capture_output=True, text=True, cwd=ROOT, env=dict(os.environ, PORTAL_THEME=_THEME[0]))
    if run.returncode:
        raise AssertionError(run.stdout + run.stderr)
    return json.loads(run.stdout)


def golden(name):
    with io.open(os.path.join(GOLDEN, name + ".json"), encoding="utf-8") as f:
        return json.load(f)


def renamed(z):
    """The same file with every shape of its slides, layouts and masters given one name"""
    def change(name, raw):
        if re.search(r"ppt/(slides|slideLayouts|slideMasters)/[^/]+\.xml$", name):
            raw = re.sub(r'(<p:cNvPr id="\d+" name=")[^"]*"', r'\1x"', raw.decode("utf-8")).encode("utf-8")
        return name, raw
    return again(z, change)


def svg_of(d):
    return "".join(i.get("svg", "") for i in d["items"])


@unittest.skipUnless(shutil.which("node"), "Node is not installed")
class Brand(unittest.TestCase):
    def setUp(self):
        self.dir = tempfile.mkdtemp()

    def tearDown(self):
        shutil.rmtree(self.dir, ignore_errors=True)

    def write(self, name, z):
        f = os.path.join(self.dir, name)
        with zipfile.ZipFile(f, "w") as out:
            for n in z.namelist():
                out.writestr(n, z.read(n))
        return f

    def test_the_page_s_reader_draws_the_test_files_as_the_goldens(self):
        """Each test file's first slide as an uploaded cover (its title and presenter's roles) and as a closing slide, and its last
        slide as a closing slide, drawn by the page's reader exactly as engine/build/draw.py drew them before it was deleted."""
        for name in TESTED:
            g, f = golden(name), os.path.join(ROOT, "tests", "templates", name + ".pptx")
            with zipfile.ZipFile(f) as z:
                self.assertEqual(g["first"], first(z), name)
                self.assertEqual(g.get("last"), order(z)[-1] if len(order(z)) > 1 else None, name)
            self.assertEqual(page("special", f, "first", "cv", "roles"), g["cover"], name + " as a cover")
            self.assertEqual(page("special", f, "first", "cl"), g["closing"], name + " as a closing slide")
            if g.get("last"):
                self.assertEqual(page("special", f, g["last"], "cl"), g["end"], name + "'s last slide")
        self.assertEqual(golden("Midnightblue")["end"]["plain"], [])                    # its callout is drawn as itself
        self.assertEqual(golden("Forms")["cover"]["plain"], ["a chart", "moon"])        # a chart and a form not known are named

    def test_every_shape_renamed_gives_the_same_drawing(self):
        """No rule reads a shape's name: every shape of a file renamed, the page's reader draws the same slide (on the test files,
        and on the owner's own file, which the walk uploads as a cover)."""
        for name in TESTED:
            g = golden(name)
            f = self.write("Renamed-" + name + ".pptx", renamed(other(name)))
            self.assertEqual(page("special", f, "first", "cv", "roles"), g["cover"], name)
            self.assertEqual(page("special", f, "first", "cl"), g["closing"], name)

    def test_no_rule_names_a_slide_file_or_a_shape(self):
        src = io.open(os.path.join(ROOT, "templates", "brand.js"), encoding="utf-8").read() + io.open(os.path.join(ROOT, "..", "packages", "ground-words", "src", "brand-names-words-colours.ts"), encoding="utf-8").read() + io.open(os.path.join(ROOT, "templates", "brand-names-words-colours.js"), encoding="utf-8").read() + io.open(os.path.join(ROOT, "..", "packages", "ground-values", "src", "brand-cleaner-drawings.ts"), encoding="utf-8").read() + "".join(io.open(os.path.join(ROOT, "..", "packages", "ground-reading", "src", n), encoding="utf-8").read() for n in sorted(os.listdir(os.path.join(ROOT, "..", "packages", "ground-reading", "src"))) if n.startswith("brand-"))
        self.assertIsNone(re.search(r"slides/slide\d+\.xml", src), "a slide is found by the presentation's order")
        self.assertIsNone(re.search(r'cNvPr[^\n]*get\("name"\)', src), "no rule reads a shape's name")

    def test_a_file_of_nobody_s_is_drawn_by_the_same_rules(self):
        """A file made here, with other shapes, colours and places: a placeholder without a place of its own stands where its layout
        puts it and its look comes down a presentation program's chain; what lies outside the slide and what the layout hides are left out."""
        f = self.write("Small.pptx", small())
        cover = page("special", f, "ppt/slides/slide1.xml", "cv", "roles")
        self.assertEqual((cover["w"], cover["h"]), (720.0, 405.0))
        self.assertEqual(cover["ground"], {"color": "#FFFFFF"})                      # the master's ground, a theme colour written out
        texts = dict((i["role"], i["text"]) for i in cover["items"] if "text" in i and i.get("role"))
        title, by = texts["title"], texts["by"]
        self.assertEqual((title["x"], title["y"]), (round(600000 / 12700.0, 2), round(1000000 / 12700.0, 2)))
        run = title["paras"][0]["runs"][0]
        self.assertEqual((run["t"], run["pt"], run["c"], run["f"], run.get("b"), title["paras"][0]["al"]), ("A title", 40, "#223344", "Georgia", 1, "center"))
        self.assertEqual((by["paras"][0]["runs"], by["paras"][0]["look"]["pt"], by["paras"][0]["look"]["f"]), ([], 16, "Verdana"))
        svg = svg_of(cover)
        self.assertTrue('fill="#C2410C"' in svg)                                     # the ellipse, in the theme's accent
        self.assertFalse("#FF0000" in svg)                                           # wholly outside the slide: left out
        self.assertFalse("#0000AA" in svg)                                           # the layout hides the master's shapes
        self.assertEqual(cover["plain"], [])                                         # the star is drawn as itself (audit 2.3)
        self.assertTrue("M19.685 0 L" in svg)                                        # its first point, at the top of its box
        closing = page("special", f, "ppt/slides/slide3.xml", "cl")
        svg = svg_of(closing)
        self.assertFalse("#0000AA" in svg)                                           # the master's mark, covered whole by a box of the ground's colour
        self.assertFalse('fill="#FFFFFF"' in svg)                                    # and the box itself
        self.assertEqual([i["text"]["paras"][0]["runs"][0]["t"] for i in closing["items"] if "text" in i], ["Thank you"])
        x = page("one", f, "cover")["slide"]["xml"]                                  # the cover's title and presenter's line found by kind
        self.assertEqual((x.count("@@TITLE@@"), x.count("@@BYLINE@@")), (1, 1))
        self.assertFalse("A title" in x)

    def test_common_forms_are_drawn_as_themselves(self):
        """Audit 2.3: every common preset form is a path of its own (templates/canvas.js, `preset`); a form the reader does not know
        and a chart are named."""
        f = self.write("Forms.pptx", forms())
        cover = page("special", f, "first", "cv", "roles")
        self.assertEqual(cover["plain"], ["a chart", "moon"])
        box = "M0 0 H40.94 V29.9 H0 Z"
        got = page("preset", json.dumps([[k, 40.94, 29.9, {}] for k in FORMS[:-1]]))
        for kind, g in zip(FORMS[:-1], got):                                       # each its own outline, never its box (the last is a rounded box)
            self.assertTrue(g and all(d and d.strip() != box for d, fl, e in g), kind)
        star, star0, donut, arc, tip, tip0, pieD, pie, pie0, moon, flat = page("preset", json.dumps([
            ["star5", 100, 100, {}], ["star5", 100, 100, {"adj": 19098}], ["donut", 100, 100, {}], ["arc", 100, 50, {}],
            ["wedgeRectCallout", 100, 60, {"adj1": 70000, "adj2": 0}], ["wedgeRectCallout", 100, 60, {}], ["pie", 100, 100, {}], ["pie", 100, 100, {"adj2": 0}],
            ["pie", 100, 100, {"adj2": 0, "adj1": 0}], ["moon", 100, 100, {}], ["star5", 0, 100, {}]]))
        self.assertEqual(star[0][0].count("L"), 9)                                   # ten points
        self.assertEqual(star, star0)                                                # its own adjustment when the file gives none
        self.assertTrue(donut[0][0].count("M") == 2 and 'fill-rule="evenodd"' in svg_of(cover))      # a ring: two outlines, the inner one a hole
        self.assertEqual([(a[1], a[2]) for a in arc], [(True, False), (False, True)])      # an arc: its wedge filled, only its curve drawn
        self.assertIn("V10 L120 30 L100 25", tip[0][0])                             # the right side's second to fifth twelfth, to the tip
        self.assertIn("H41.667 L29.167 67.5 L16.667 60", tip0[0][0])                # as inserted: down, left of the middle
        self.assertNotEqual(pieD, pie)                                               # an adjustment the file gives is read...
        self.assertEqual(pie, pie0)                                                  # ...and one it leaves out is the presentation format's own
        self.assertIsNone(moon)
        self.assertIsNone(flat)

    def test_a_picture_or_a_pattern_fills_its_form(self):
        f = self.write("Forms.pptx", forms())
        svg = svg_of(page("special", f, "first", "cv", "roles"))
        clip = re.search(r'<image data-part="ppt/media/forms1.png" x="([-\d.]+)" y="0" width="([\d.]+)" height="[\d.]+" preserveAspectRatio="none" clip-path="url\(#(cv-c\d+)\)"/>', svg)
        self.assertTrue(clip, "the picture is cut to the heart")
        self.assertIn('<clipPath id="%s"><path d="M' % clip.group(3), svg)
        self.assertAlmostEqual(float(clip.group(2)), 900000 / 12700.0 / .8, places=2)  # cut 10% each side: drawn wider, as a presentation program does
        pat = re.search(r'<pattern id="(cv-p\d+)" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#FFFFFF"/><path d="M0 6 L6 0', svg)
        self.assertTrue(pat, "a pattern of lines up the diagonal, in its two colours")
        self.assertIn('fill="url(#%s)"' % pat.group(1), svg)

    def test_four_files_made_for_the_tests(self):
        """Round step R5 (the owner's observation 40.2), on files the repository makes (tools/make-richdecks.py; the owner's own left
        the repository by observation 61): read as a cover, the half frame is drawn as itself; the photograph in it stays upright as
        the form turns (rotWithShape="0"), filling the box round the turned form; the agenda's 36 effects are one step that plays by
        itself as the slide begins (its timeline starts on the slide's own beginning, every effect "with the one before" at its own
        delay); every file is 13.33 by 7.5 inches, and its things stand scaled to fit the theme's 10 by 5.63 inch slide, centred."""
        own = os.path.join(ROOT, "tests", "templates")
        cs = page("one", os.path.join(own, "Corner.pptx"), "cover")
        self.assertEqual(cs["screen"]["plain"], [])
        pic = [it["svg"] for it in cs["screen"]["items"] if "<image" in it.get("svg", "")][0]
        self.assertIn("rotate(45 ", pic)                                             # the form turns...
        self.assertRegex(pic, r'<g clip-path="url\(#cv-c\d+\)"><image [^>]*transform="rotate\(-45 ')     # ...its picture is turned back inside the cut
        ag = page("one", os.path.join(own, "Agenda.pptx"), "cover")["screen"]["anim"]
        self.assertEqual([(st["on"], len(st["fx"])) for st in ag["steps"]], [("auto", 36)])
        self.assertEqual(max(f["at"] + f["dur"] for f in ag["steps"][0]["fx"]), 7250)
        self.assertEqual(sum(1 for f in ag["steps"][0]["fx"] if f["rep"] == 0), 14)       # the ones that grow and shrink for ever
        for name in ("Dial", "Corner", "Collage", "Agenda"):
            d = page("one", os.path.join(own, name + ".pptx"), "cover")
            self.assertEqual(d["size"], [13.3333, 7.5], name)

    def test_a_table_is_drawn_by_its_own_style(self):
        f = self.write("Forms.pptx", forms())
        svg = svg_of(page("special", f, "first", "cv", "roles"))
        table = re.search(r'<g transform="translate\(212\.598 271\.654\)">(.*?)</g>(?=<g transform="translate\([^)]*\)">|$)', svg)
        self.assertTrue(table, "the table stands where its frame is")
        cells = re.findall(r'<rect x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="[\d.]+" fill="(#[0-9A-F]{6})"/>', svg)
        heads = [c for c in cells if c[1] == "0"]
        self.assertEqual(len(heads), 3)                                              # the first row: the accent itself
        self.assertEqual(len(set(c[3] for c in heads)), 1)
        bands = [c[3] for c in cells if abs(float(c[1]) - 300000 / 12700.0) < .01]
        last = [c for c in cells if abs(float(c[1]) - 600000 / 12700.0) < .01]
        self.assertTrue(bands and last and bands[0] != last[0][3] != heads[0][3])      # a banded row, then the table's own fill
        self.assertEqual(round(float(last[0][2]), 2), round(2400000 / 12700.0, 2))   # a cell over two columns is one cell
        self.assertEqual(len(last), 2)
        for words in ("Region", "Sites", "People", "North", "120", "South and West", "85"):
            self.assertIn(">%s</tspan>" % words, svg)
        self.assertIn('font-weight="700" fill', svg.split(">Region<")[0].rsplit("<tspan", 1)[1] + ' fill')       # the first row's words in bold
        self.assertIn('stroke-width="2"', svg)                                       # the style's bottom line

    def test_sample_words_in_a_cover_s_presenter_line_give_way(self):
        """A file whose cover leaves no placeholder empty beside its title: its subtitle's sample words give way to the presenter and
        the date, and the line keeps the look the file gave them; an empty placeholder is still preferred to one that holds words."""
        got = page("one", self.write("Sample.pptx", sample()), "cover")
        x = got["slide"]["xml"]
        self.assertEqual(x.count("@@BYLINE@@"), 1)
        for gone in (">Presenter<", "> name<", "Date of the talk"):
            self.assertNotIn(gone, x)
        run = re.search(r"<a:r>((?!</a:r>).)*@@BYLINE@@", x, flags=re.S).group(0)
        self.assertIn('typeface="DejaVu Sans"', run, "the line keeps the look the file gave its sample words")
        by = [i for i in got["screen"]["items"] if i.get("role") == "by"]
        self.assertEqual(len(by), 1)
        self.assertEqual(by[0]["text"]["paras"][0]["runs"][0]["t"], "Presenter")
        plain = page("one", os.path.join(ROOT, "tests", "templates", "Focus.pptx"), "cover")
        self.assertEqual(plain["slide"]["xml"].count("@@BYLINE@@"), 1)

    def test_the_first_slide_is_the_presentation_s_first_not_its_file_s(self):
        """A cover or a closing slide of a theme's own is its file's first slide in the presentation's own order: every slide file
        renamed so that their names sort the other way round, the same slide is taken."""
        z0 = other("Focus")
        names = order(z0)
        to = dict((n, "ppt/slides/%s.xml" % "zyxwvutsrq"[i]) for i, n in enumerate(names))
        rel = lambda n: n.replace("slides/", "slides/_rels/") + ".rels"

        def change(name, raw):
            for old, new in to.items():
                if name == old:
                    return new, raw
                if name == rel(old):
                    return rel(new), raw
            if name.endswith(".rels") or name == "[Content_Types].xml":
                text = raw.decode("utf-8")
                for old, new in to.items():
                    text = text.replace(old.split("/")[-1] + '"', new.split("/")[-1] + '"')
                return name, text.encode("utf-8")
            return name, raw
        z = again(z0, change)
        self.assertEqual(order(z), [to[n] for n in names])
        f = self.write("Sorted.pptx", z)
        a, b = page("one", f, "cover"), page("one", os.path.join(ROOT, "tests", "templates", "Focus.pptx"), "cover")
        self.assertEqual((a["slide"]["xml"], a["screen"], a["of"]), (b["slide"]["xml"], b["screen"], b["of"]))

    def test_a_file_that_is_no_presentation_is_refused_in_words(self):
        f = os.path.join(self.dir, "x.pptx")
        with open(f, "wb") as out:
            out.write(b"not a zip at all")
        got = page("one", f, "cover")
        self.assertTrue(got.get("words") and ".pptx" in got["error"] and "template" not in got["error"], got)

    def test_the_colours_follow_the_same_rules(self):
        for given in ({}, {"brand": "#3366FF"}, {"brand": "#3dcd58"}, {"brand": "#FFD400"}, {"brand": "#101010"}, {"brand": "#3DCD58", "strong": "#009530", "deep": "#0A2F24"},
                      {"brand": "nope", "ink": "#123456"}):
            self.assertEqual(page("colours", json.dumps(given)), company.colours(given), given)
        # the tokens, with the words on a fill of the brand and the brand as the dark face shows it (observation 464, "Mend the rule"):
        # a middle brand, the house's own accent, two pale ones and two very dark ones
        for brand in ("#C2410C", (theme.settings().get("accent") or "#C2410C").upper(), "#FFE066", "#FFD400", "#101820", "#0B2A5B"):
            with unittest.mock.patch.object(company, "settings", lambda: {"colours": company.colours({"brand": brand})}):
                self.assertEqual(page("css", json.dumps({"brand": brand})), company.css(), brand)
        house = company.colours({})
        self.assertEqual(company.on_accent(house["brand"], house["deep"]), theme.settings().get("onAccent", "#FFFFFF").upper(), "the house's accent keeps its own words")
        self.assertEqual(company.lit(house["brand"]), house["brand"], "the house's accent is itself in the dark face")
        self.assertEqual(company.lit_shade(house["brand"], house["strong"]), house["strong"], "and so is its strong shade, to the letter")
        pale, dark = company.colours({"brand": "#FFE066"}), company.colours({"brand": "#101820"})
        self.assertEqual(company.on_accent(pale["brand"], pale["deep"]), pale["deep"], "on a pale brand the words are its dark shade")
        self.assertEqual(company.lit(pale["brand"]), pale["brand"])
        panel = tuple(int(v) for v in theme.rgba(theme.settings()["faces"]["dark"]["panel2"])[:3])
        lit = company.lit(dark["brand"])
        self.assertTrue(lit != dark["brand"] and company.contrast(company._rgb(lit), panel) >= 4.5 and company.on_accent(dark["brand"], dark["deep"]) == "#FFFFFF", lit)
        self.assertEqual(company.lit_shade(dark["brand"], dark["strong"]), lit, "a brand shown lightened gives its strong marks that colour")

    def test_the_company_s_words_follow_the_same_rules(self):
        cases = ({}, {"coe": "Practice", "chr": "Change"}, {"coe": "CoE", "chr": {"one": "CHR", "many": "CHRs", "fr": {"one": "CHR"}}},
                 {"coe": {"one": "Business unit", "fr": {"one": "Unité"}, "es": {"one": "Unidad"}}, "cluster": "Service line", "workId": "Charge code"},
                 {"coe": {"fr": {"one": "Pôle"}}, "chr": {"es": {"one": "Cambio", "many": "Cambios"}}},
                 {"personId": "Employee number", "projectId": "Project code", "chr": {"one": "Change", "many": "Changes", "fr": {"one": "Changement"}, "es": {"one": "Cambio"}}},
                 {"coe": "Body", "chr": "Fix", "cluster": "Box", "workId": "Branch", "personId": "Key", "projectId": "Lab"},
                 {"coe": " ", "chr": 12, "nope": "x", "cluster": {"one": ""}, "workId": "<i>{coe}</i> code", "personId": {"one": "x" * 80}}, json.loads(json.dumps(company.settings()["terms"])))
        texts = ["{coe}", "{coe+}", "{_coe}", "{_coe+}", " {coe+}", "By {coe}", "{coe} leader", "Tickets by {coe} and year", "{chr+} deployed, ",
                 "Showing every {chr}. Then {chr+} again.", "One line per {chr}, of every year. Click a value to show only its {chr+}.",
                 "{workId}", "Cost by {workId}, ", "{personId}", "{projectId}", "{cluster}", "{_cluster+}", "{unknown} stays", "{3} too"]
        neutral = json.dumps(company.terms({}))                       # what the build gives a company that names none: the page lays an editor's words over it
        for given in cases:
            self.assertEqual(page("terms", json.dumps(given), neutral), company.terms(given), given)
            got = page("words", json.dumps(given), json.dumps([[t, l] for t in texts for l in ("en", "fr", "es")]), neutral)
            t = company.terms(given)
            self.assertEqual(got, [company.words(x, l, t) for x in texts for l in ("en", "fr", "es")], given)

    def test_the_blocks_of_ops_kpis_follow_the_same_rules(self):
        cases = [None, "team", [], ["team", "projects", "chrs", "run"], ["run", "TEAM", " chrs ", "run", "nope", 3],
                 [{"name": "Assets", "join": "workId", "column": "WBS element"}, "team", {"name": "Assets"}, {"name": "Team"}, {"name": "Summary"}],
                 [{"name": "<b>Sales</b> {coe}", "id": "My Sales!", "join": "personId", "column": " Employee  number "}, {"name": " "}, {"name": 12}, {"id": "x"}],
                 [{"name": "Orders", "join": "projectId", "column": "Code"}, {"name": "x" * 70}, {"name": "Ïé", "join": "workId"}, {"name": "R", "id": "run"}],
                 [{"name": "N%d" % i} for i in range(12)], [{"name": "Long " * 10, "id": "a" * 30}, {"name": "Long " * 10, "id": "a" * 30}, {"name": "Long " * 10, "id": "a" * 30}]]
        self.assertEqual(page("ops", json.dumps(cases)), [company.ops(c) for c in cases])
        self.assertIsNone(company.ops(None))
        self.assertEqual(company.ops([{"name": "Assets", "join": "workId", "column": "WBS"}, "run"]), [{"id": "assets", "name": "Assets", "join": "workId", "column": "WBS"}, "run"])
        self.assertEqual(len([b for b in company.ops([{"name": "N%d" % i} for i in range(12)]) if isinstance(b, dict)]), 8)

    def test_the_emblem_is_shown_the_same_way(self):
        f = company.path("emblem")
        if f is None:
            self.skipTest("no emblem is plugged in")
        self.assertEqual(page("mark", str(f)), frontpage.mark())


import unittest.mock  # noqa: E402

if __name__ == "__main__":
    unittest.main()
