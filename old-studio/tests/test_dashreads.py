"""A dashboard only reads (plan step DA3g of docs/plan-data.md, A8; decision 9063). The owner, 20 December 2026: "Dashboards cannot edit
data or modify data. Data modification is always in Data Factory. ... The dashboard is just a KPI view of playing data and presenting
it. ... absolutely zero options to modify data."

The guard fails when a dashboard's own code offers a data act. It reads, as text, the view of a dashboard made from a file
(templates/views/sheet.js) and the KPI engine that draws it (templates/views/lib/), for (the portal's own KPI pages, read here until then,
left the code with step CL8):

  id       a tool of a dashboard that changes data or brings a file in: sheet-column, sheet-link, sheet-kinds, sheet-newer, sheet-watch,
           sheet-drive, sheet-figures
  shell    one of the shell's acts on a source asked from there: column, link, drop, kinds, rename, unname, retype, refresh, pick, bring, make
  figures  a chart's own Edit the figures asked (a call of `openFigures`): since step DA4h a dashboard's chart leads to the data source's
           page with its sheet open (`figsLead`); the window stands in the engine as a slide's (`SLIDES`: its own body is not read as a
           dashboard's), handed on by the engine's `figures` without a call, which a slide's editing screen alone asks
           (templates/editor/drawing.js); `Lead` holds that nothing else names it
  upload   the shell's Upload asked for a page (`uploads.offer` with a kind, `uploads.tile`, `uploads.pick`, `uploads.choose`)
  restore  the shell's Restore or Remove of a source's file asked from there (`uploads.restore`, or the same through its short name `U`:
           since step DA3c4c Restore and Remove stand on the source's own page alone, `#ds-restore`)
  tools    the shell's line of a page's source asked with acts (`pages.here` given `acts`: since step DA3c4b it draws "Open in Data
           Factory" and "Figures from: …" alone, and takes no acts)
  watch    a folder or a drive asked (`shell.watch`, `shell.drive`)
  bringin  the one way to bring data in (`PORTAL.bringin`)

Choosing is not changing: filters, groupings, sorting, a tile's measure and form, saved views, notes, the arrangement and the template
are a dashboard's and are not looked for. The data source's own page (views/data.js) and the home (views/home.js) are no dashboard.
The Organization pages are kept by hand and are no dashboard either. The window Bring your figures (`brOpen` of
templates/shell/documents.js) is the Data Factory's own bring-in since step DA3d2 (the owner's D-3, "A dash": its Upload, Folder and
Drive ask the column Data Factory whatever is made, by the one rule `ways` of templates/bringin.js) and is read no longer; New
dashboard's start window has no Upload card of its own (its first row "From your data" picks a source).

Data first, strict (step DA3d3, the owner's D-19, 22 December 2026: "Asking the user to always create a data source first, and then
dashboards can only be created using ... an existing data source"): no dashboard-maker reads a file. The second guard (`makers`)
reads the shell (templates/shell/), the bring-in engine, the home and the Help's view for what would make a dashboard from a file:

  make     a make `dash` in the engine's table, or asked by a place (`makes: [... "dash" ...]`)
  api      the shell's acts that opened the window on a file for a dashboard (`pages.pick`, `pages.bring`, `pgPick`)
  card     a card of the start window or of a template's window that brings a file in (`file:dashboard`, `up:dashboard`, `tp-bring`)
  kept     a file read in the window New data source (`brOpen`, `pgSheets`) kept as anything but a source by itself (`alone: true`)
  asked    the window opened for a dashboard (a folder handed in) without a source that exists (`{ of: ... }`)
  described  rows of a description kept as a dashboard's own source (`pgQuiet` given a description's rows as CSV)

One maker is left, named here (`MAKER_LEFT`) with its reason and the step that decides it: the assistant's "make a dashboard" from
a description that carries its own rows (templates/shell/shared.js). An entry that excuses nothing fails.

What it lets stand is ONE file, tests/dashreads_allowed.json, each entry with its reason and the step that removes it; the names of
its entries are held here (`ALLOWED`), so an entry added to the file alone fails, and one that excuses nothing any more fails until it
is deleted."""
import json
import os
import re
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VIEWS = ("sheet.js",)
SHELL = "templates/shell/documents.js"
ALLOWED = ()      # "budget" and "own-pages" deleted by step DA3c4b, "start" by step DA3d2, "chart-figures" by step DA4h
ACTS = (
    ("id", re.compile(r"sheet-(?:column|link|kinds|newer|watch|drive|figures)\b")),
    ("shell", re.compile(r"\b(?:P|pages)\.(?:column|link|drop|kinds|rename|unname|retype|refresh|pick|bring|make)\(")),
    ("figures", re.compile(r"\bopenFigures\(")),
    ("upload", re.compile(r"uploads\.(?:tile|pick|choose)\(|uploads\.offer\((?![^;\n]*,\s*null\))")),
    ("restore", re.compile(r"\b(?:uploads|U)\.restore\(")),
    ("tools", re.compile(r"pages\.here\([^;\n]*\bacts:")),
    ("watch", re.compile(r"shell\.(?:watch|drive)\.\w+\(")),
    ("bringin", re.compile(r"\bbringin\.\w+\(")),
)


MAKERS = (
    ("make", re.compile(r"makes:\s*\[[^\]\n]*\"dash\"|^\s*dash:\s*\{\s*name:", re.M)),
    ("api", re.compile(r"\b(?:P|PG|pages)\.(?:pick|bring)\(|\bpick:\s*pgPick\b|\bbring:\s*brOpen\b|function pgPick\(")),
    ("card", re.compile(r"file:dashboard|up:dashboard|#tp-bring\b|id: \"tp-bring\"")),
    ("described", re.compile(r"\bpgQuiet\([^;\n]*\.csv\(")),
)
MAKER_LEFT = {
    ("templates/shell/shared.js", "described"): "the assistant's dashboard from a description that carries its own rows: no file and no window, the assistant's "
                                                "interface (docs/assistant-interface.md); left by step DA3d3 on the coordinator's word (the owner's D-19 names files); "
                                                "step: the assistant's interface, to decide",
}
ENTRY = re.compile(r"var p = \{ id: id, title:[^\n;]*?\};")      # the entry a file read in the window is listed by
ASKED = re.compile(r"\bbrOpen\(([^;\n]*)\);")


def read(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


# what the engine holds for a slide alone (step DA4h): a chart's own window Edit the figures, its body to its closing brace
SLIDES = {"templates/views/lib/widgets/window.js": re.compile(r"\n  function openFigures\(.*?\n  \}\n", re.S)}


def tree():
    """a dashboard's own code, by file (what is a slide's alone left out)"""
    src = {}
    for v in VIEWS:
        src["templates/views/" + v] = read("templates", "views", v)
    lib = os.path.join(ROOT, "templates", "views", "lib")
    for d, _, files in sorted(os.walk(lib)):
        for f in sorted(files):
            if f.endswith(".js"):
                p = os.path.join(d, f)
                src[os.path.relpath(p, ROOT).replace(os.sep, "/")] = read(p)
    for f, rx in SLIDES.items():
        src[f], n = rx.subn("\n", src[f])
        assert n == 1, "the window of a slide is read where it stands: " + f
    return src


def found(src):
    """every data act a dashboard's code offers: (file, act) -> the first text that shows it"""
    out = {}
    for f, t in src.items():
        for act, rx in ACTS:
            m = rx.search(t)
            if m:
                out[(f, act)] = m.group(0)
    return out


def excused(raw):
    return {(x["file"], x["act"]) for e in raw["entries"] for x in e.get("finds", [])}


def offers(src, raw):
    ok = excused(raw)
    return ["%s offers a data act (%s): %s" % (f, act, text) for (f, act), text in sorted(found(src).items()) if (f, act) not in ok]


def unused(src, raw):
    got = found(src)
    return ["%s: %s (%s)" % (e["id"], x["file"], x["act"]) for e in raw["entries"] for x in e.get("finds", []) if (x["file"], x["act"]) not in got]


def shell():
    """what could make a dashboard: the shell, the bring-in engine, the home and the Help's view, by file"""
    src = {}
    d = os.path.join(ROOT, "templates", "shell")
    for f in sorted(os.listdir(d)):
        if f.endswith(".js") and f != "languages.js":
            src["templates/shell/" + f] = read(d, f)
    for f in ("shell-keeping-rules.js", "bringin.js", "helpview.js", "views/home.js"):
        src["templates/" + f] = read("templates", *f.split("/"))
    return src


def makers(src):
    """every way a dashboard would be made from a file: "<file> (<what>): <the text that shows it>"""
    out = []
    for f, t in sorted(src.items()):
        for what, rx in MAKERS:
            m = rx.search(t)
            if m and (f, what) not in MAKER_LEFT:
                out.append("%s (%s): %s" % (f, what, m.group(0).strip()))
        if f == SHELL:
            a, b = t.find("function pgSheets("), t.find("function pgBase(")
            for m in ENTRY.finditer(t[a:b] if 0 <= a < b else ""):
                if "alone: true" not in m.group(0):
                    out.append("%s (kept): %s" % (f, m.group(0)[:80]))
        for m in ASKED.finditer(t):
            args = [x.strip() for x in m.group(1).split(",")]
            into = args[1] if len(args) > 1 else "null"      # brOpen(given, into, pickNow, via, as): `how` left with Paste and Type in (step NE1), a template with Save as (NW1, FX29)
            if into != "null" and "{ of:" not in m.group(1):
                out.append("%s (asked): %s" % (f, m.group(0)[:80]))
    return out


class Guard(unittest.TestCase):
    """the guard on the code as it stands: nothing found"""

    @classmethod
    def setUpClass(cls):
        cls.src = tree()
        cls.raw = json.loads(read("tests", "dashreads_allowed.json"))

    def test_a_dashboard_offers_no_data_act(self):
        self.assertEqual(offers(self.src, self.raw), [], "a dashboard only reads: the act belongs on the data source's page (templates/views/data.js)")

    def test_the_allow_list_is_closed(self):
        self.assertEqual(sorted(e["id"] for e in self.raw["entries"]), sorted(ALLOWED), "an entry of the allow-list is named in the guard itself: none is added in the file alone")
        for e in self.raw["entries"]:
            self.assertTrue(len(e.get("why", "")) > 40 and e.get("step") and e.get("finds"), "%s: each entry says why it stands, what it excuses and the step that removes it" % e["id"])
        self.assertEqual(unused(self.src, self.raw), [], "an entry that excuses nothing any more is deleted")

    def test_the_start_window_has_no_upload_card_of_its_own(self):
        start = read("templates", "shell", "templates.js")
        self.assertNotIn("up:dashboard", start, "New dashboard's start has no card Upload of its own (step DA3d2)")
        self.assertIn('"src:" + t.id', start, "its first row, From your data, holds a card a data source")
        self.assertIn("Make a data source first: a dashboard is drawn from one.", start, "with no data source it says so, and offers New data source (step DA3d3)")
        self.assertRegex(read(*SHELL.split("/")), r"function brOpen\(", "the window stands, as the Data Factory's own bring-in and as Make a dashboard asked of a source")

    def test_no_dashboard_maker_reads_a_file(self):
        self.assertEqual(makers(shell()), [], "data first, strict (step DA3d3): a file makes a data source; a dashboard is made from a source that exists")
        doc = read(*SHELL.split("/"))
        a = doc.index("function pgDash(")
        dash = doc[a:doc.index("\n  function ", a)]
        self.assertNotRegex(dash, r"\bIN\.(?:any|sheets)\(|bringin\.", "the one maker of a dashboard from a source reads no file")
        self.assertRegex(dash, r"var own = \{ of: id,", "and what it keeps draws from the source: it copies no row")

    def test_the_one_maker_left_is_named(self):
        src = shell()
        for (f, what), why in MAKER_LEFT.items():
            rx = dict(MAKERS)[what]
            self.assertTrue(rx.search(src[f]), "%s (%s) excuses nothing any more: delete the entry" % (f, what))
            self.assertTrue(len(why) > 40 and "step:" in why)
        self.assertEqual(sorted(MAKER_LEFT), [("templates/shell/shared.js", "described")], "an entry is added on the owner's word alone")

    def test_the_two_tools_of_step_DA3g_are_gone(self):
        sheet = self.src["templates/views/sheet.js"] + read("..", "packages", "ground-counting", "src", "sheet-joined-source.ts") + read("templates", "views", "lib", "sheet-joined-source.js")
        for word in ("sheet-column", "sheet-link", "P.column(", "P.link(", "P.drop(", "sh-own", "sh-chip"):
            self.assertNotIn(word, sheet, "a dashboard drawn from another source has no Add a column, no Link with another file and no line of its own")


class Planted(unittest.TestCase):
    """the guard shown a data act, planted in a copy of the code held in memory: each is found"""

    @classmethod
    def setUpClass(cls):
        cls.src = tree()
        cls.raw = json.loads(read("tests", "dashreads_allowed.json"))

    def finds(self, f, text, act):
        src = dict(self.src)
        src[f] = src[f] + "\n" + text + "\n"
        got = offers(src, self.raw)
        self.assertTrue(any(f in g and "(" + act + ")" in g for g in got), "the planted case was not found: " + "\n".join(got))

    def test_a_tool_that_adds_a_column(self):
        self.finds("templates/views/sheet.js", 'acts.appendChild(tool("sheet-column", "Add a column", "", "", function () { P.column(id); }));', "id")
        self.finds("templates/views/sheet.js", "P.column(id);", "shell")

    def test_a_link_a_kind_and_a_figure_typed(self):
        self.finds("templates/views/sheet.js", "P.link(id);", "shell")
        self.finds("templates/views/lib/kpihost.js", "PORTAL.shell.pages.retype(id, cells);", "shell")
        self.finds("templates/views/sheet.js", "openFigures(key);", "figures")
        self.finds("templates/views/lib/kpihost.js", 'b.id = "sheet-kinds";', "id")

    def test_a_file_brought_in_from_a_dashboard_s_page(self):
        self.finds("templates/views/sheet.js", 'PORTAL.bringin.go("up", { where: "dashboards" });', "bringin")
        self.finds("templates/views/lib/kpihost.js", 'PORTAL.bringin.zone(box, { where: "dashboards", take: take });', "bringin")
        self.finds("templates/views/sheet.js", 'PORTAL.shell.uploads.choose("budget");', "upload")
        self.finds("templates/views/sheet.js", "PORTAL.shell.watch.button(id, true);", "watch")
        self.finds("templates/views/sheet.js", "PORTAL.shell.pages.here({ page: key, board: b, acts: true });", "tools")

    def test_a_file_restored_or_removed_from_a_dashboard_s_page(self):
        self.finds("templates/views/lib/kpihost.js", 'if (backBtn) backBtn.addEventListener("click", function () { U.restore(); });', "restore")
        self.finds("templates/views/sheet.js", 'PORTAL.shell.uploads.restore("budget");', "restore")

    def test_a_dashboard_made_from_a_file(self):
        """step DA3d3: each way a file would make a dashboard, planted in the shell's code held in memory"""
        src = shell()

        def plant(f, text, what, at=None):
            s = dict(src)
            s[f] = s[f].replace(at, at + text, 1) if at else s[f] + "\n" + text + "\n"
            self.assertNotEqual(s[f], src[f])
            got = makers(s)
            self.assertTrue(any(f in g and "(" + what + ")" in g for g in got), "the planted case was not found: " + what + "\n" + "\n".join(got))

        self.assertEqual(makers(src), [])
        plant("templates/bringin.js", '    dash: { name: "A dashboard", icon: IC.dash, where: "dashboards", accept: DATA, takes: "A spreadsheet" },', "make")
        plant("templates/shell/templates.js", 'bringWin({ from: "deck", makes: ["slides", { id: "dash", accept: ".csv" }], done: take });', "make")
        plant("templates/shell/documents.js", 'var BR = { from: "figures", where: "dashboards", makes: ["dash", "slides"] };', "make")
        plant("templates/shell/shared.js", "if (P && P.can()) P.pick(f, into);", "api")
        plant("templates/helpview.js", 'PG.bring(null, null, "file");', "api")
        plant("templates/views/home.js", "add.push({ id: \"page-new\", fn: function () { P.pick(); } });", "api")
        plant("templates/shell/themes.js", "PORTAL.shell.pages.more = { pick: pgPick, bring: brOpen };", "api")
        plant("templates/shell/templates.js", 'return [{ k: "file:dashboard", name: "Bring a file in" }];', "card")
        plant("templates/shell/templates.js", 'var br = el("button", { type: "button", class: "dn-opt", id: "tp-bring" });', "card")
        plant("templates/shell/documents.js", " var p = { id: id, title: d.title, file: file, when: now }; l.push(p);", "kept", "    function make() {\n")
        plant("templates/shell/templates.js", 'brOpen(null, into, false, tt);', "asked")
        plant("templates/shell/documents.js", 'return pgQuiet(name + ".csv", new TextEncoder().encode(AS.csv(rows)), name);', "described")

    def test_what_stands_is_not_found(self):
        got = found(self.src)
        self.assertNotIn(("templates/views/sheet.js", "tools"), got, "Open in Data Factory (the shell's line, which takes no acts since step DA3c4b) is no data act")
        self.assertNotIn(("templates/views/sheet.js", "id"), got)
        self.assertNotIn(("templates/views/sheet.js", "shell"), got)

    def test_an_entry_that_excuses_nothing(self):
        raw = {"entries": [{"id": "x", "step": "x", "why": "x", "finds": [{"file": "templates/views/sheet.js", "act": "bringin"}]}]}
        self.assertTrue(unused(self.src, raw))

    def test_a_chart_s_figures_asked_again_from_a_dashboard(self):
        self.finds("templates/views/lib/widgets/heads.js", 'else if (k === "figures") openFigures(it.from);', "figures")
        self.finds("templates/views/lib/widgets/hand.js", "figures: function () { openFigures(layout[x].from); },", "figures")


class Lead(unittest.TestCase):
    """step DA4h: a dashboard chart's figures are edited in the Data Factory; a slide keeps its window"""

    @classmethod
    def setUpClass(cls):
        cls.src = tree()

    def test_a_dashboard_leads_to_the_sheet(self):
        w = self.src["templates/views/lib/widgets/window.js"]
        self.assertRegex(w, r"function figsLead\(key\) \{[^\n]*P\.sources\(m\[1\], \{ edit: true, back: ")
        self.assertIn('else if (k === "factory") figsLead(it.from);', self.src["templates/views/lib/widgets/heads.js"])
        self.assertIn("factory: far1 && !!figsOf(it.from)", self.src["templates/views/lib/widgets/heads.js"])
        self.assertRegex(self.src["templates/views/lib/widgets/hand.js"], r"figures: function \(\) \{[^\n]*figsLead\(layout\[x\]\.from\)")
        self.assertIn('factory: "Edit the figures in Data Factory"', self.src["templates/views/lib/widgets/chead.js"])

    def test_the_window_is_a_slide_s(self):
        calls = [f for f, t in self.src.items() if re.search(r"\bopenFigures\b", re.sub(r"^\s*/\* DOOR\b[\s\S]*?\*/\n", "", t)) and f != "templates/views/lib/widgets/reading.js"]
        self.assertEqual(calls, [], "the window is named at its definition and handed on as the engine's `figures` alone")
        self.assertIn("figures: openFigures,", self.src["templates/views/lib/widgets/reading.js"])
        self.assertIn("e.figures(x.from", read("templates", "editor", "drawing.js"), "a slide chart's Edit the figures opens its window as before")

    def test_the_page_opens_its_sheet_and_leads_back(self):
        page, shell = read("templates", "views", "data.js"), read("templates", "shell", "documents.js")
        self.assertRegex(shell, r"function srcLead\(id, o\)")
        self.assertRegex(shell, r"function srcAsked\(id\)")
        self.assertIn("P.asked(id)", page)
        self.assertIn('id: "ds-back"', page)


if __name__ == "__main__":
    unittest.main()
