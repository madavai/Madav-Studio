"""The gallery of templates (piece 8 of the studio, "Templates"; engine/build/gallery.py and templates/gallery.js).

A template is a description, never code. The build has no template of its own (step OL-SD, the owner's observations 286 and 292:
the built-in ones and their folder are deleted from the codebase): these checks read templates as people save them and as a company's
folder holds them,
compare the build's cleaning rule with the page's on each of them and on untidy and hostile ones, and check that a template
names no colour, font or company, that it holds no ground (its slides wear the theme chosen: plan step S15) and its transition is
the show's own, and that a figure never travels in it."""
import copy
import json
import re
import shutil
import subprocess
import tempfile
import unittest
from pathlib import Path
from unittest import mock

from engine import company, parts
from engine.build import gallery

ROOT = Path(__file__).resolve().parent.parent


def own_template():
    """A company's own template, as its settings' folder would hold one (a deck of three slides)."""
    return {"kind": "portal.template", "v": 1, "id": "hub-review", "name": "Hub review", "group": "Reviews", "for": "deck",
            "about": "A company's own template: the month, its figures and what comes next.",
            "look": {"ground": "sky", "move": "push", "dir": "l"},
            "slides": [{"title": "The month", "say": "Open with the headline.", "parts": [{"kind": "quote", "w": 12, "text": "The month in one sentence."}]},
                       {"title": "Figures", "say": "Three figures, each against its goal.", "parts": [{"kind": "fig", "w": 4, "title": "Volume"}, {"kind": "fig", "w": 4, "title": "Time"}, {"kind": "fig", "w": 4, "title": "Quality"}]},
                       {"title": "Next", "say": "What comes next.", "parts": [{"kind": "list", "w": 12, "title": "Next steps"}]}]}


def own_dashboard():
    """A dashboard saved as a template: its tiles over roles, never a column or a figure."""
    return {"kind": "portal.template", "v": 1, "id": "cost-look", "name": "Cost look", "for": "dashboard", "about": "A dashboard someone saved: the figure that leads, by month and by its first grouping.",
            "tiles": [{"form": "spark", "m": "m0", "w": 3, "chg": True}, {"form": "trend", "m": "m0", "dims": ["month"], "w": 6}, {"form": "by", "m": "m1", "dims": ["g0"], "top": 5, "w": 6}, {"form": "table", "m": "m0", "dims": "rows", "w": 12}]}


PRESENT = parts.read("present.js")
TR = PRESENT[PRESENT.index("var TR = ["):PRESENT.index("var TRG")]
MOVES = dict((m.group(1), m.group(2)) for m in re.finditer(r'\["([a-z]*)", "[^"]+", "[sem]", "([a-z0-9]*)"\]', TR))
DIRS = {"": "", "4": "rltb", "hv": "vh", "io": "io", "lr": "rl", "cw": "ca", "sh": "cdpx"}

# untidy and hostile templates: the two rules must clean each one alike
MESSY = [
    {"kind": "portal.template", "v": 1, "id": "  Weird ID !! ", "name": "  A   name \t with\nspaces ", "for": "deck", "about": 42,
     "group": "  Reviews ", "look": {"ground": "NIGHT", "move": "push", "dir": "rr", "secs": 9},
     "slides": [{"title": "One", "lead": "\u0007lead\u0001", "say": "line\r\nline", "parts": [
         {"kind": "fig", "title": "Revenue", "value": "€12.5m", "w": 3},
         {"kind": "fig", "title": "Plain", "value": "on track", "w": 40},
         {"kind": "list", "text": "a\n\n\n\nb\r\nc", "w": 1},
         {"kind": "script", "text": "<script>alert(1)</script>"},
         {"kind": "chart", "w": 6, "title": "By month", "code": "fetch('x')"}]}]},
    {"kind": "portal.template", "id": "x", "name": "Tiles", "for": "dashboard", "tiles": [
        {"form": "spark", "m": "m0", "w": 3, "chg": True}, {"form": "spark", "m": "m9"}, {"form": "evil", "m": "m0"},
        {"form": "by", "m": "m1", "dims": ["g0", "nope", "month"], "top": 7, "w": "6"}, {"form": "table", "m": "m0", "dims": "rows", "w": 12},
        {"form": "columns", "m": "m2", "dims": ["g1"], "split": "gs", "chg": 1}, {"form": "line", "m": "m0", "chg": "yes"}]},
    {"kind": "something-else", "name": "Not a template", "for": "deck", "slides": [{"title": "x", "parts": []}]},
    {"kind": "portal.template", "name": "", "for": "deck", "slides": [{"title": "x"}]},
    {"kind": "portal.template", "name": "No slides", "for": "deck", "slides": []},
    {"kind": "portal.template", "name": "Wrong kind", "for": "page", "slides": [{"title": "x"}]},
    {"kind": "portal.template", "name": "Own ground", "for": "deck", "look": {"ground": "#A1B2C3", "move": "zoom", "dir": "i", "secs": 0.44},
     "slides": [{"title": "T" * 300, "parts": [{"kind": "table", "text": "A | B\n1 | 2\nx | 3,5 %"}, {"kind": "quote", "text": "We grew 40% in 2026."}]}] * 40},
    None, 5, "text", [],
    # a slide file's template (round step R7): its canvases' shape is kept alike by both rules; what is no object is left out
    {"kind": "portal.template", "name": "Designed", "for": "deck", "design": 1, "look": {"move": "fade"},
     "slides": [{"title": "Agenda", "parts": [{"kind": "head", "title": "dropped"}], "canvas": {"objs": [{"id": "o0000001f", "k": "text", "x": 1, "y": 1, "w": 2, "h": 1, "paras": [{"t": "30%"}], "f": {"c": "#123456"}}, 5, None, "x", [1]] * 100, "bg": "#F2F2F2", "pic": {"src": "data:image/png;base64,AAAA", "fit": "stretch"}, "own": {"title": {"hide": 1}}, "evil": "<script>"}},
                {"title": "", "canvas": None}, {"title": "", "canvas": {"objs": [], "bg": "x" * 41}}, {"title": "Only words", "canvas": "nope"}, 7]},
    {"kind": "portal.template", "name": "Designed nothing", "for": "deck", "design": True, "slides": [{"title": "", "canvas": {"objs": []}}]},
    {"kind": "portal.template", "name": "Designed edges", "for": "deck", "design": 1, "slides": [{"title": "", "canvas": {"objs": [], "pic": {}}}, {"title": "Wide ground", "canvas": {"objs": [], "bg": "\U0001F600" * 21}}, {"title": "", "canvas": {"objs": [], "bg": "\U0001F600" * 41}}]},
]


def js_clean(items):
    """templates/gallery.js's clean on each item, in Node."""
    prog = ("global.window = {}; require(process.argv[1]); const G = window.PORTAL.gallery;"
            "const items = JSON.parse(require('fs').readFileSync(0, 'utf8'));"
            "process.stdout.write(JSON.stringify(items.map((x) => G.clean(x[0], x[1]))));")
    run = subprocess.run(["node", "-e", prog, str(ROOT / "templates" / "gallery.js")], input=json.dumps(items), capture_output=True,
                         text=True, encoding="utf-8")
    if run.returncode:
        raise AssertionError(run.stderr)
    return json.loads(run.stdout)


def strings(v):
    if isinstance(v, str):
        yield v
    elif isinstance(v, dict):
        for x in v.values():
            yield from strings(x)
    elif isinstance(v, list):
        for x in v:
            yield from strings(x)


class Gallery(unittest.TestCase):
    def setUp(self):
        self.list = [gallery.clean(own_template(), "company"), gallery.clean(own_dashboard(), "yours")]

    def test_the_build_has_no_template_of_its_own(self):
        self.assertFalse((ROOT / "gallery").exists(), "the built-in templates' folder is deleted from the codebase (step OL-SD)")
        self.assertFalse((ROOT / "tools" / "make-slide-templates.mjs").exists())
        self.assertFalse(hasattr(gallery, "built"))
        with mock.patch.object(company, "settings", return_value={}):
            self.assertEqual(gallery.data(), {"templates": []})
        for t in self.list:
            self.assertIsNotNone(t)
            self.assertIn(t["from"], ("company", "yours"))
            self.assertEqual(t, gallery.clean(copy.deepcopy(t), t["from"]), "cleaning a clean template changes nothing: " + t["id"])
        self.assertEqual(gallery.clean(own_template(), "built")["from"], "yours", "nothing is a built-in template any more")
        page = (ROOT / "templates" / "shell" / "templates.js").read_text(encoding="utf-8") + (ROOT / "templates" / "gallery.js").read_text(encoding="utf-8")
        self.assertNotIn('"built"', page)
        self.assertNotIn("paintChips", page, "no category of templates")

    def test_a_template_names_no_company_colour_or_font_and_carries_no_figure(self):
        co = company.settings()
        names = [n for n in (co.get("name"), co.get("short"), co.get("product")) if n and len(n) > 2]
        for t in self.list:
            if t.get("design"):
                continue                                      # a slide file's template is its file's own design, as the owner chose (round step R7)
            for s in strings({k: v for k, v in t.items() if k != "look"}):
                self.assertNotRegex(s, r"#[0-9A-Fa-f]{6}\b", t["id"])
                self.assertNotRegex(s, r"(?i)\b(poppins|segoe|arial|font-family)\b", t["id"])
                for n in names:
                    self.assertNotIn(n.lower(), s.lower(), t["id"])
            for sl in t.get("slides", []):
                for p in sl["parts"]:
                    if p["kind"] == "fig":
                        self.assertNotRegex(p.get("value", ""), r"\d", (t["id"], sl["title"]))

    def test_every_look_is_a_transition_of_the_show_and_no_ground(self):
        self.assertIn("push", MOVES)
        for t in self.list:
            lk = t.get("look") or {}
            if t["for"] == "dashboard":
                continue
            self.assertNotIn("ground", lk, (t["id"], "a template brings its layout and words only: its slides wear the theme chosen, its ground too"))
            m = lk.get("move")
            if m is not None:
                self.assertIn(m, MOVES, t["id"])
                if lk.get("dir"):
                    self.assertIn(lk["dir"], DIRS[MOVES[m]], (t["id"], m))

    def test_a_dashboards_tiles_stand_on_roles_never_on_a_column(self):
        for t in self.list:
            for x in t.get("tiles", []):
                self.assertIn(x["form"], gallery.FORMS)
                self.assertRegex(x["m"], r"^m[0-7]$")
                dims = x.get("dims", [])
                if dims != "rows":
                    for d in dims:
                        self.assertRegex(d, gallery.ROLE.pattern, t["id"])
                self.assertTrue(2 <= x["w"] <= 12)

    def test_untidy_and_hostile_templates_are_cleaned_by_fixed_rules(self):
        deck = gallery.clean(copy.deepcopy(MESSY[0]))
        self.assertEqual(deck["id"], "weird-id")
        self.assertEqual(deck["name"], "A name with spaces")
        self.assertEqual(deck["look"], {"move": "push"}, "a ground is left out (the theme chosen gives it); a direction the transition does not have too")
        parts = deck["slides"][0]["parts"]
        self.assertEqual(parts[0]["value"], gallery.DASH, "a figure gives way to a dash")
        self.assertEqual(parts[1]["value"], "on track")
        self.assertEqual([p["kind"] for p in parts], ["fig", "fig", "list", "chart"], "a kind the page does not know is left out")
        self.assertNotIn("code", parts[3])
        dash = gallery.clean(copy.deepcopy(MESSY[1]))
        self.assertEqual([x["form"] for x in dash["tiles"]], ["spark", "spark", "by", "table", "columns", "line"], "a form the engine does not know is left out")
        self.assertEqual(dash["tiles"][1]["m"], "m0", "a figure that is no role is the figure that leads")
        self.assertEqual(dash["tiles"][2]["dims"], ["g0", "month"], "a grouping that is no role is left out")
        for bad in MESSY[2:6] + MESSY[7:11] + MESSY[12:13]:
            self.assertIsNone(gallery.clean(copy.deepcopy(bad)), bad)
        long = gallery.clean(copy.deepcopy(MESSY[6]))
        self.assertEqual(len(long["slides"]), gallery.MAXS)
        self.assertNotIn("ground", long["look"], "a template kept with a ground of its own is read without it")
        self.assertEqual(long["look"]["move"], "zoom")

    def test_a_slide_files_template_keeps_its_canvases_shape(self):
        d = gallery.clean(copy.deepcopy(MESSY[-3]))
        self.assertEqual(d["design"], 1)
        self.assertEqual([s["title"] for s in d["slides"]], ["Agenda", "Only words"], "a slide with neither a name nor a canvas is no slide")
        cv = d["slides"][0]["canvas"]
        self.assertEqual(len(cv["objs"]), gallery.MAXO, "what is no object is left out, 80 things at most")
        self.assertEqual(sorted(cv), ["bg", "objs", "own", "pic"])
        self.assertEqual(d["slides"][0]["parts"], [], "a slide of its own design has no parts")
        self.assertIsNone(gallery.clean(copy.deepcopy(MESSY[-2])))
        e = gallery.clean(copy.deepcopy(MESSY[-1]))
        self.assertEqual([s["title"] for s in e["slides"]], ["Wide ground"], "an empty picture is no picture; a ground of more than 40 letters, counted as letters, is none")

    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_page_cleans_every_template_as_the_build_does(self):
        raw = [own_template(), own_dashboard()]
        items = [[x, frm] for x in raw for frm in ("yours", "company", "built")] + [[copy.deepcopy(x), frm] for x in MESSY for frm in ("yours", "company")]
        page = js_clean(items)
        self.assertEqual(len(page), len(items))
        for (x, frm), got in zip(items, page):
            self.assertEqual(got, gallery.clean(copy.deepcopy(x), frm), (x if not isinstance(x, dict) else x.get("name"), frm))

    def test_the_companys_folder_is_read_and_a_file_that_is_no_template_is_left_out(self):
        with tempfile.TemporaryDirectory(prefix=".tpl-", dir=str(ROOT)) as d:      # inside the repository, as a company's folder is
            folder = Path(d)
            (folder / "a-review.json").write_text(json.dumps(own_template()), encoding="utf-8")
            (folder / "b-not-one.json").write_text(json.dumps({"kind": "something else"}), encoding="utf-8")
            with mock.patch.object(company, "settings", return_value={"templates": folder.name}):
                d = gallery.data()
        first = d["templates"][0]
        self.assertEqual(first["from"], "company")
        self.assertEqual(first["id"], own_template()["id"])
        self.assertEqual([t["from"] for t in d["templates"]].count("company"), 1)
        with mock.patch.object(company, "settings", return_value={"templates": "tests/no-such-folder"}):
            self.assertEqual(gallery.data()["templates"], [])
        with mock.patch.object(company, "settings", return_value={}):
            self.assertEqual(gallery.data()["templates"], [])

    def test_the_built_page_carries_the_companys_templates_alone(self):
        html = __import__("engine.build.split", fromlist=["built"]).built()
        m = re.search(r'<script type="application/json" id="tp-data"[^>]*>(.*?)</script>', html, re.S)
        self.assertIsNotNone(m)
        j = json.loads(m.group(1))
        self.assertEqual([t["id"] for t in j["templates"]], [t["id"] for t in gallery.data()["templates"]])
        self.assertIn('id="shell-gallery"', html)


if __name__ == "__main__":
    unittest.main()
