"""The core engine's guard (plan step OL7 of docs/plan-editor.md, section 17; the owner's observation 250: "Yes, add the guard"): a check
that fails when a second implementation appears. The owner (observation 249): "I call this the core engine. Any capability works one
way. Now, whether we allow that capability on the dashboard, data sources, or slides can vary, but the codebase, the way the solution is
rendered on the screen, and the controls should be unified."

The guard reads the page code as text (`tree`), so each rule is a function of that text and can be shown a planted second
implementation without touching a file; what must be run (the table's own rules, the card table) is run in Node by
tools/check-core.mjs, part 7. The rules, by the letters of the step's brief:

  (a) the table and the code agree: a row the code asks by name is a row of the table; a row is asked on each surface it is on
  (b) no second single point: a component in two files, a second card table or a reader of it, a pane of the editing screen built
      from sections of its own, a stack of Undo, a picker outside the Bring in window, a menu's box made outside the one menu (step EN2);
      a row of a name and its choice outside the panel, a card to start from outside the chooser (step EN8);
      a list of values to tick made outside templates/ticks.js (step EN5),
      what the app says made outside templates/said.js (step EN9: the message at the foot, "click again" on a button, a notice at the corner); a thing put elsewhere in
      its list by a drag outside templates/reorder.js, a second maker of the rows of the pages to present (step EN10);
      a chart's option made a control outside PORTAL.optRows or as a field of the window's own, a tile's ideas asked past `forThing` or
      with an answer of a place's own to what the chart's page holds, a list of a chart's forms outside PORTAL.headDraw.forms (step EN7)
  (c) a surface decides no capability: a rule that asks the table never denies by the surface; a chart's own filter stands with
      the page's filters by one rule (the mark of a month laid on top is set and read in its homes alone)
  (d) no kind drawn by two code paths: a named drawer twice, a second table of drawers, the chart forms told apart outside the
      chart's homes, a page handing its own drawings to the host
  (e) built once, for every surface: a rail tool's row is held by a slide's and a dashboard's rail
  (f) every row of Admin Control a working switch on both surfaces: no state but `on`; a switch that starts off (`offAt`, step AF-E1)
      starts off only where its row is `on`
  (g) the third surface, Data (step DA0 of the data build, decision 9000; the owner, 20 December 2026: "Third column, but not all
      capabilities may be relevant for data"): there a row may be `none` (a dash), `later:DA<n>` or `on`, nothing else; it starts
      off there only where it is `on` there; and a row that is `on` there is asked there, as (a) holds for the two

Its limits, as the audit AU2 found them ("Why the guard did not see this"), taught in step AF-H (audit finding F11): the surface is
told by more than `E.dash` (`E.dt`, `q.tile`, `where === "dash"`, `sgDash()`, `tbPlace()`, `lkTiles()`: `SURFACE_TESTS`); a rule of a
capability by its name (`...Can`, `...On`, `...Ok`, `...able`, `...Fits`) that denies by the surface is found whether or not it asks the
table itself; `E.mode === "slide"` is true on a dashboard too, so it never stands for the surface slides (`MODE_AS_SURFACE`); a card made
by a dashboard's own maker under the id of a card made elsewhere; a row answered by a surface of its own outside the table's rules; a
tool held on a theme's rail whose kind the canvas keeps off a theme's pages; `coreOk` asking one surface whatever it draws for.

What it lets stand is ONE file, tests/core_engine_allowed.json, each entry with its reason; the names of its entries are held here
(`ALLOWED`), so an entry added to the file alone fails, and an entry that excuses nothing any more fails until it is deleted."""
import copy
import functools
import json
import os
import re
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
T = "templates/"
# Rules (a) to (f) are the rules of Dashboard and Slides (observation 275: every row a working switch on both; a `none` there only by
# an entry of the allow-list, on the owner's word). The third surface, Data (step DA0 of the data build, decision 9000), has its own
# rule, (g), on the owner's word of 20 December 2026: a dash where a row does not belong, "Later" until its step. No entry of the
# allow-list is made for the Data column.
SURFACES = ("slides", "dashboards")
THIRD = "data"
DATA_STATE = re.compile(r"^(none|on|later:DA\d{1,2}[a-z]?)$")

# the entries of the allow-list, by name: the owner's three choices (observations 271, 321, 322) and nothing else. The one difference
# that stood open (a chart's own filter with the page's filters) was closed by step OF1, and its entry went with it
ALLOWED = ("viewer", "logo-dashboards", "sections-dashboards",
           # step AF-H: the differences by nature or by the owner's choice the guard, taught its limits, found on main (audit finding F11)
           "slide-filters", "colour-kept", "tile-cards", "theme-rail", "chead-alone",
           # step DA3d2 of the data build (the owner's D-3, "A dash"): a dashboard only reads, the three ways to bring data in are the Data Factory's
           "up-dashboards", "fold-dashboards", "drive-dashboards",
           # step PV5 of the data build (the owner's standing word of 23 December 2026, for his review): the quick bar on data alone until step TE4b, which takes both out
           "quick-slides", "quick-dashboards")

# ---- the single points, as the guard knows them
CARDS = T + "views/lib/widgets/cards.js"
PANE = T + "editor/pane.js"
HISTORY = T + "history.js"
BRINGIN = T + "bringin.js"
CORE = T + "core.js"
INPLACE = T + "inplace.js"
REORDER = T + "reorder.js"
PAGELIST = T + "present/deck.js"      # the one list of pages to present, `pageList` (step EN10)
# the small things made one by step EN11 (rows 20, 21, 22 and 26 of the engines' audit, observation 459)
PICTURES = T + "pictures.js"
# where a picture's address is written from a drawing and no picture is brought in: a moving logo's still, the parts of a thing a
# presentation file cannot write, a file's own rasters, the flags of the Leadership page
DRAWN = (PICTURES, T + "logostill.js", T + "deckfile.js")      # (a page taken apart and the Leadership page's flags left with step CL8)
MARKCARD = T + "views/lib/kpihost.js"
SMALL = T + "views/lib/widgets/small.js"
DBOPEN = T + "dbopen.js"
SLIDEKEYS = T + "shell/templates.js"
# where words other than a name are typed on the page itself: a slide's texts and a table's cells, and the texts of the pages edited in
# place (rows 24 and 25 of the engines' audit, deleted by the code cleanup of observation 461)
WRITES = (T + "editor/typing.js", T + "editor/tables.js")
REGISTER = T + "register.json"
# the one menu (step EN2, observation 459; the owner: "Make menus one"): a box `.mn` is made there alone. The Help's pictures of menus are
# drawings, not menus; the downloaded file's own viewer is the entry `viewer` (observation 271)
MENU = T + "menu.js"
TICKS = T + "ticks.js"
# the table's own list of a column (`tfMenu`) is the data build's (the owner, 23 December 2026: "Data build owns it", the whole table
# engine): its step asks PORTAL.ticks (docs/briefs/EN5-build.md says how), and this name goes with it
TICKS_LATER = T + "canvas/tabletools.js"
MENU_ART = (T + "helpview.js",)
# a row of a name and its choice, and a card to start from (step EN8, observation 459; the owner: "Make rows one", "Small tiles"): the
# rows are made in the one panel alone (`build` and `rows` of PORTAL.panel), the cards in the one chooser. Not rows of the panel: the
# lists of Settings (the owner: Settings keeps its own list), Admin Control's table and Keep my work; and three switches that stand
# beside another control inside ONE field of a row the panel itself makes (a card's `custom` row)
PANEL = T + "panel.js"
CHOOSER = T + "chooser.js"
SWITCH_NOT = (T + "shell/admin.js", T + "shell/drive.js", T + "editor/timeplay.js", T + "editor/thennow.js", T + "editor/figart.js")
SELECT_IN = re.compile(r"^templates/(?:shell/|shell-keeping-rules\.js$|present/|editor/|(?:icons|icons-unpacking|bringin|anywhere|anywhere-description-cleaned-written|chooser|editor-tabletools-formula-typed-said)\.js$)")
ROW_WORDS = ("pn-row", "up-name", "mt-row", "pz-o-row", "pz-sw", "pz-stepsr", "pz-form", "icp-row", "cz-srow", "ed-rrow", "aw-row", "br-name")
START_WORDS = ("tp-tile", "tp-start", "cz-card")
# the one small card (step EN3, observation 459, rows 2, 3 and 11 of the audit EN1): a card that opens from a button is PORTAL.menu.card's.
# What hands itself to the closing rule and is none: the window, a phone's sheet and the slides' rail (kinds of their own), the band's panel
# and the two panels at the side (work panels), a mark's card and a filter's list (in the filters' own card), and the filter card of a
# table's column (the table engine's)
CARD_AWAY = {T + "win.js": 1, T + "shell/head.js": 1, T + "shell/rail.js": 1, T + "editor/hero.js": 1, T + "shell/archive.js": 1, T + "views/lib/kpihost.js": 2, T + "canvas/tabletools.js": 1}
# a dialog that is no window and no small card: the show's list of slides, a presented slide's bar of filters, the two panels at the side
CARD_ROLE = (T + "present/show.js", T + "views/lib/slide.js", T + "shell/archive.js")
CARD_DIALOG = re.compile(r"""\b(?:el|h|mk)\(\s*["']\w+["']\s*,\s*\{(?:(?![^{}]*aria-modal)[^{}]*|(?!(?:[^{}]|\{[^{}]*\})*aria-modal)(?:[^{}]|\{[^{}]*\})*)\brole["']?\s*:\s*["']dialog["']""")
# what has one maker each, by the class only it gives: the panel Saved views, the gallery of transitions
ONE_MAKER = (("wg-svr", T + "views/lib/widgets/svpanel.js", "the panel Saved views is PORTAL.sviews.open's"), ("pz-tr", T + "present/shapes.js", "the gallery of transitions is PORTAL.shell.present.look.gallery's"))
INSERTS = T + "views/lib/widgets/inserts.js"
# a line of Undo, made by PORTAL.history.make(): the editing screen, a dashboard's engine, the shell's slides; and, since step OL-6,
# the pages edited in place (the Leadership page, a hand-kept page) and the home (its band, Arrange Home Page)
LINES = (T + "editor/head.js", T + "shell/decks.js", T + "views/lib/widgets/kpi.js", T + "views/home.js",
         T + "gridsheet.js",      # a handmade sheet in the one grid's edit mode (step DA4a2): the line of the sheet in hand
         T + "views/data.js",      # a file's table worked as a look on a data source's page (step DA4e1): the line of the looks as they were
         T + "shell/documents.js")      # the acts on a data source's tabs (taken out, copied, moved, renamed; step MS1a, point D12): one line a source, for the message's Undo and Ctrl+Z alike
# a function that is a single point: defined once in the whole of the page code
ONCE = {"paneSecs": PANE, "lookSecs": PANE, "thingTile": T + "canvas/renderer.js", "boxStyle": T + "canvas/model.js",
        "lookRead": T + "canvas/model.js", "lookWrite": T + "canvas/model.js", "kpi0": T + "views/lib/widgets/kpi.js",
        "thDrop": T + "shell/templates.js",      # the one dropdown of themes (step EN2, row 12: "The dropdown everywhere")
        "coreOn": T + "editor/head.js", "coreOk": T + "views/lib/widgets/heads.js",
        "standK": T + "views/lib/widgets/options.js", "standCards": T + "views/lib/widgets/options.js",      # what the boxes of a chart ask the engine (step CP1a)
        "tableRules": T + "cells.js"}      # a table's rules (step TE1a, the one table engine): one scope of the one rules file, PORTAL.cells.rules
# the sections the editing screen's pane is built from: the one builder, and what shows with nothing chosen (a theme's look, its Basics,
# its sections Dashboards and Data, a slide, a cover or a closing, a dashboard)
SECTIONS = ("paneSecs(", "lookSections()", "basicsSections()", "sectSections()", "slideSections()", "endSections()", '[{ id: "dash"')
# where a chart's forms are told apart: the engine and its host, the canvas (a chart linked to a table), the living blocks, and the
# Templates screen (a saved template's tile said in words and sketched with no figures: nothing is drawn from data there)
CHART_HOMES = (T + "views/lib/widgets/", T + "views/lib/widgets-lines-let-through-sums.js", T + "views/lib/kpihost.js", T + "canvas/", T + "blocks.js", T + "shell/templates.js",
               T + "stand.js")      # where a chart's fields stand, form by form (step CP1a): it draws nothing
# one rule for a chart's own filter with the page's filters, on a slide as on a dashboard (step OF1): the mark of a month a controller
# lays on top for the moment is said by the motion engine's `wear`, carried by the engine's reading part (a pinned chart) and read by
# `apart` and `own` of the engine's lines; nowhere else does a chart combine its own filter with the page's in a way of its own
TOP_MARK = "_top"
TOP_SAYS = (T + "motion.js", T + "views/lib/widgets/reading.js")
TOP_READS = (T + "views/lib/widgets/lines.js", T + "views/lib/widgets-lines-let-through-sums.js", T + "views/lib/widgets/reading.js")
MARK = re.compile(r"(?<![\w$])" + re.escape(TOP_MARK) + r"\b")
MARK_SET = re.compile(r"(?<![\w$])" + re.escape(TOP_MARK) + r"\s*=(?!=)")
# the one window (step EN6, observation 459, rows 6 and 19 of the audit EN1): a window's veil, card, head and foot, a dialog that holds the
# page, the browser's top layer and a window handed to the closing rule are made in templates/win.js alone. What says `aria-modal` or stands
# in the top layer and is no window over the page: the editing screen, the Help and a theme's Preview (each the whole screen, no veil, no
# card) and a phone's sheet (the one sheet, PORTAL.phoneSheet)
WIN = T + "win.js"
WIN_NOT = {T + "editor/screen.js": "aria", T + "helpview.js": "aria", T + "shell/head.js": "aria", T + "editor/preview.js": "layer"}
WIN_MADE = re.compile(r"""(?:["']?class["']?|\bcls)\s*:\s*["'][^"']*(?<![\w-])(?:pz-(?:back|card|top|foot|dlg)|wg-win|win-b)(?![\w-])|className\s*=\s*["'][^"']*(?<![\w-])(?:pz-(?:back|card|top|foot|dlg)|wg-win)(?![\w-])""")
WIN_ARIA = re.compile(r"""aria-modal["']\s*[:,]\s*["']true|aria-modal["']\s*:\s*SLD""")
WIN_LAYER = re.compile(r"\.showModal\(")
WIN_AWAY = re.compile(r"away\.open\([^;]*?\bwin:\s*true")
# a table of drawers by kind
DRAW_HOMES = (T + "blocks.js",)
HOST = T + "views/lib/kpihost.js"


def read(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


def tree(root=ROOT):
    """the page code as text: every script and page of templates/ (the words of the languages left out), and the register"""
    out = {}
    base = os.path.join(root, "templates")
    for d, _, names in os.walk(base):
        for n in sorted(names):
            rel = os.path.relpath(os.path.join(d, n), root).replace(os.sep, "/")
            if (n.endswith(".js") or n.endswith(".html") or rel == REGISTER) and rel != T + "shell/languages.js":
                with open(os.path.join(d, n), encoding="utf-8") as f:
                    out[rel] = f.read()
    # the table's groups and rows stand in a part of their own (packages/ground-switchboard): laid back beside the descriptions, as the page lays them
    reg = json.loads(out[REGISTER])
    reg["core"] = dict(json.loads(read("..", "packages", "ground-switchboard", "src", "register-table.json"))["core"], **reg["core"])
    out[REGISTER] = json.dumps(reg, ensure_ascii=False)
    return out


def allow(raw=None):
    """the allow-list by its entries' names"""
    raw = json.loads(read("tests", "core_engine_allowed.json")) if raw is None else raw
    return dict((e["id"], e) for e in raw["entries"])


# ---- reading a script: its code with words, comments and patterns blanked, and its functions by their braces
TOKEN = re.compile(r"//[^\n]*|/\*.*?\*/|\"(?:\\.|[^\"\\\n])*\"?|'(?:\\.|[^'\\\n])*'?|`(?:\\.|[^`\\])*`?|/", re.S)
PATTERN = re.compile(r"/(?:\\.|\[(?:\\.|[^\]\\\n])*\]|[^/\\\n\[])+/")
BEFORE = re.compile(r"(?:^|[(,=:\[!&|?{};]|\breturn|\btypeof|\bcase)\s*$")


def blank(t):
    return t[0] + re.sub(r"[^\n]", " ", t[1:-1]) + t[-1] if len(t) > 1 else t


@functools.lru_cache(maxsize=None)
def code(s):
    """a script's code with its words, comments and patterns blanked, at the same length (so a place in one is a place in the other)"""
    out, at = [], 0
    while True:
        m = TOKEN.search(s, at)
        if not m:
            out.append(s[at:])
            return "".join(out)
        out.append(s[at:m.start()])
        t = m.group(0)
        if t == "/":
            p = PATTERN.match(s, m.start()) if BEFORE.search(s[max(0, m.start() - 12):m.start()]) else None
            t = p.group(0) if p else t
            out.append(blank(t) if p else t)
        elif t[0] == "/":
            out.append(re.sub(r"[^\n]", " ", t))
        else:
            out.append(blank(t))
        at = m.start() + len(t)


@functools.lru_cache(maxsize=None)
def functions(c):
    """(name, start, end) of every function of a script's code"""
    out = []
    for m in re.finditer(r"function\s*(\w*)\s*\([^)]*\)\s*\{", c):
        i, d = m.end(), 1
        while i < len(c) and d:
            d += (c[i] == "{") - (c[i] == "}")
            i += 1
        out.append((m.group(1) or "(a function with no name)", m.start(), i))
    return tuple(out)


def line(s, at):
    return s.count("\n", 0, at) + 1


def scripts(src, al):
    """the scripts the guard reads: every one but the downloaded file's own viewer (observation 271)"""
    skip = al["viewer"]["file"] if "viewer" in al else ""
    return [(f, src[f]) for f in sorted(src) if f.endswith(".js") and f != skip]


def table(src):
    return json.loads(src[REGISTER])["core"]["rows"]


def state_ok(al, row, surface, state):
    return any(e.get("row") == row and e.get("surface") == surface and e.get("state") == state for e in al.values())


# ---- (a) the table and the code agree
ASKS = (("coreOn", re.compile(r'\bcoreOn\("([a-z0-9-]+)"\)')), ("coreOk", re.compile(r'\bcoreOk\("([a-z0-9-]+)"\)')),
        ("allowed", re.compile(r'\.allowed\("([a-z0-9-]+)"\s*(?:,\s*([^)]*))?\)')))
NAMED = re.compile(r'(?:core|C0|P\.core|PORTAL\.core)\.(?:row|state|built|can|off)\("([a-z0-9-]+)"')
WHERE = {'"slides"': ("slides",), '"slide"': ("slides",), '"dashboards"': ("dashboards",), '"dash"': ("dashboards",), '"data"': (THIRD,)}


def values(text, name):
    """the words a small table of a script holds as values: `var NAME = { a: "x", ... }` or `var NAME = ["x", ...]`"""
    m = re.search(r"\b" + name + r"\s*=\s*([{\[][^;]*?[}\]])\s*[;,]\s*(?:\n|[A-Za-z_$])", text)
    if not m:
        return []
    body = m.group(1)
    return re.findall(r':\s*"([a-z0-9-]+)"', body) if body[0] == "{" else re.findall(r'"([a-z0-9-]+)"', body)


@functools.lru_cache(maxsize=None)
def asks(f, s, ok=SURFACES):
    """what one script asks the table: [(row, the surfaces asked, where)] and the rows it names otherwise (`ok`: the surfaces `coreOk`
    asks, read from its one definition)"""
    out, named = [], []
    for kind, rx in ASKS:
        for m in rx.finditer(s):
            arg = (m.group(2) or "").strip() if kind == "allowed" else ""
            out.append((m.group(1), ok if kind == "coreOk" else WHERE.get(arg, SURFACES), "%s:%d" % (f, line(s, m.start()))))
    for m in NAMED.finditer(s):
        named.append((m.group(1), "%s:%d" % (f, line(s, m.start()))))
    return tuple(out), tuple(named)


def ok_asks(src):
    """the surfaces `coreOk` (the engine's question, `views/lib/widgets/heads.js`) asks: those its one definition names. Before step AF-A
    it asked "dashboards" whatever it drew for, so a slide's chart was answered by the dashboards' switch (audit AU2)"""
    f = ONCE["coreOk"]
    m = re.search(r"function coreOk\([^)]*\)\s*\{[^\n]*", src.get(f, ""))
    return tuple(x for x in SURFACES if m and '"%s"' % x in m.group(0)) or SURFACES


def asked(src, al):
    """{ row: the surfaces the code asks it on }, and the rows it names: the three ways of asking, the rail, the card table, the ways in"""
    on, named = {}, {}
    ok = ok_asks(src)

    def put(row, surfaces, where):
        on.setdefault(row, set()).update(surfaces)
        named.setdefault(row, where)

    for f, s in scripts(src, al):
        if f == CORE:
            continue
        got, more = asks(f, s, ok)
        for row, surfaces, where in got:
            put(row, surfaces, where)
        for row, where in more:
            named.setdefault(row, where)
    cards = src.get(CARDS, "")
    for name in ("CARD", "ROW"):
        for r in values(cards, name):
            put(r, SURFACES, CARDS + " " + name)
    for r in values(src.get(BRINGIN, ""), "WAYS"):
        put(r, SURFACES, BRINGIN + " WAYS")
    if re.search(r"\bC\.rail\(", src.get(INSERTS, "")):
        for r in table(src):
            if r.get("tool") and r.get("rail"):
                at = r.get("at") or []
                put(r["id"], [s for s, k in (("slides", "slide"), ("dashboards", "dash")) if k in at], INSERTS + " rail")
    return on, named


def rule_a(src, al):
    rows = dict((r["id"], r) for r in table(src))
    on, named = asked(src, al)
    out = ["(a) the code asks for the capability `%s` (%s), which is no row of the core engine's table" % (k, named[k]) for k in sorted(named) if k not in rows]
    ok = ok_asks(src)
    if ok != SURFACES:
        out.append("(a) `coreOk` asks the table for %s whatever the surface it draws for: a slide's chart is answered by another surface's switch (audit AU2; step AF-A)" % " and ".join(ok))
    for k, r in rows.items():
        for s in SURFACES:
            if r.get(s) == "on" and s not in on.get(k, ()):
                out.append("(a) the row `%s` is `on` for %s and no code asks the table for it there: a switch that does nothing" % (k, s))
    return out


# ---- (e) and (f): built once for every surface; every row a working switch on both
MODEL = T + "canvas/model.js"


def stands(src):
    """{ kind: the pages of a slide's canvas it may stand on }, by the canvas's one rule of where a kind stands (`canvas/model.js` KINDS)"""
    s = src.get(MODEL, "")
    names = {"THEME": ("cover", "main", "closing"), "SPECIAL": ("cover", "closing")}
    names["EVERY"] = names["THEME"] + ("slide",)
    return dict((k, names[v] if v in names else tuple(re.findall(r'"(\w+)"', v))) for k, v in re.findall(r'(\w+): \{ where: (\[[^\]]*\]|THEME|EVERY|SPECIAL)', s))


def let_rows(al, key):
    return set(x for e in al.values() for x in e.get(key, []))


def rule_ef(src, al):
    out, where, held = [], stands(src), let_rows(al, "theme_rail")
    for r in table(src):
        for s in SURFACES:
            st = r.get(s, "none")
            if st != "on" and not state_ok(al, r["id"], s, st):
                out.append("(f) the row `%s` is `%s` for %s: every row of Admin Control is a working switch on both surfaces (observation 275)" % (r["id"], st, s))
        # a switch that starts off (step AF-E1): only on a surface of the two, and only where its row is a working switch
        for s in r.get("offAt") or []:
            if s == THIRD:
                continue                                                 # the third surface's own rule, (g)
            if s not in SURFACES or r.get(s) != "on":
                out.append("(f) the row `%s` starts off on `%s` (`offAt`), where it is no working switch: a switch starts off only where it is `on` (step AF-E1)" % (r["id"], s))
        # a tool held by a theme's rail whose kind the canvas keeps off a theme's pages: the rail and the canvas say two things (audit AU2)
        k = r.get("tool")
        if k and "theme" in (r.get("at") or []) and k in where and not set(where[k]) & set(("cover", "main", "closing")) and r["id"] not in held:
            out.append("(e) the rail tool `%s` is held on a theme's rail (`at`) and the canvas keeps its kind off a theme's pages (%s): the table and the canvas's rule of where a kind stands say two things" % (r["id"], MODEL))
        if r.get("tool") and r.get("rail"):
            for s, k in (("slides", "slide"), ("dashboards", "dash")):
                if k not in (r.get("at") or []) and not state_ok(al, r["id"], s, r.get(s, "none")):
                    out.append("(e) the rail tool `%s` is not held by a %s's rail: a capability is built once, for every surface (observation 274)" % (r["id"], k))
    return out


# ---- (g) the third surface, Data
def rule_g(src, al):
    out = []
    on, _ = asked(src, al)
    for r in table(src):
        st = r.get(THIRD, "none")
        if not isinstance(st, str) or not DATA_STATE.match(st):
            out.append("(g) the row `%s` is `%s` for data: on the third surface a row is `none` (a dash), `later:DA<n>` (its step) or `on` (decision 9000)" % (r["id"], st))
        if THIRD in (r.get("offAt") or []) and st != "on":
            out.append("(g) the row `%s` starts off on `data` (`offAt`), where it is no working switch: a switch starts off only where it is `on`" % r["id"])
        if st == "on" and THIRD not in on.get(r["id"], ()):
            out.append("(g) the row `%s` is `on` for data and no code asks the table for it there: a switch that does nothing" % r["id"])
    return out


# ---- (b) no second single point
ASSIGN = re.compile(r"^\s*(?:PORTAL|P|G\.PORTAL|window\.PORTAL)\.(\w+)\s*=(?!=)", re.M)
UNDO = (re.compile(r"\b(\w*(?:undo|redo)\w*)\s*[=:]\s*(?:\[\s*\]|new Array)", re.I), re.compile(r"\b(\w*(?:undo|redo)\w*)\.(?:push|pop|shift|unshift|splice)\(", re.I))
PICK = re.compile(r"type\s*[:=]\s*[\"']file[\"']|showDirectoryPicker\s*\(|showOpenFilePicker\s*\(|webkitdirectory")
LIST = re.compile(r"\[(?:\s*\"[\w@-]+\"\s*,?){4,}\]")


def card_names(src):
    """the cards of the one table, by their names (those no row of the allowance table and no kind of thing also bears)"""
    text = src.get(CARDS, "")
    a, b = text.find("var HEAD ="), text.find("var CARD =")
    names = set(n.split("@")[0] for n in re.findall(r'"([\w@-]+)"', text[a:b])) if 0 <= a < b else set()
    kinds = set(re.findall(r"\b(\w+): ", text[text.find("var KINDS ="):b])) if b > 0 else set()
    return names - kinds - set(r["id"] for r in table(src)) - set(("size", "look", "fill", "border", "line", "text", "words", "out", "many", "page", "box", "live", "html", "anim", "steps", "arrange"))


@functools.lru_cache(maxsize=None)
def b_file(f, s, cards):
    """one script against rule (b): what it assigns of PORTAL, its findings, the stacks of Undo it keeps [(name, line)]"""
    c, out, stacks, seen = code(s), [], [], set()
    made = tuple(sorted(set(m.group(1) for m in ASSIGN.finditer(s))))
    if f != CARDS:
        if re.search(r"\b(?:var|let|const) KINDS\s*=\s*\{(?:\{[^{}]*\}|[^}])*?\b(HEAD|TAIL|LOOK)\b", s):
            out.append("(b) %s holds a table of cards by kind (`KINDS`): the one card table is %s" % (f, CARDS))
        for m in LIST.finditer(s):
            hit = set(re.findall(r'"([\w-]+)', m.group(0))) & set(cards)
            if len(hit) >= 4 and c[m.start()] == "[":
                out.append("(b) %s:%d lists cards of the right pane (%s): which cards a thing shows stands in the one card table, %s" % (f, line(s, m.start()), ", ".join(sorted(hit)[:5]), CARDS))
    if f not in (CARDS, PANE):
        for m in re.finditer(r"\bcards\.of\(", c):
            out.append("(b) %s:%d reads the card table (`cards.of`): the one pane builder, `paneSecs` of %s, reads it alone" % (f, line(s, m.start()), PANE))
    if f.startswith((T + "editor/", T + "editor-tabletools-formula-typed-said.js")):
        for m in re.finditer(r"\bpanel\.build\(\s*\w+\s*,\s*", c):
            rest = s[m.end():m.end() + 60]
            if not any(x in rest for x in SECTIONS):
                out.append("(b) %s:%d builds a pane from sections of its own (`%s`): a chosen thing's cards come from `paneSecs` alone" % (f, line(s, m.start()), rest[:30].strip()))
    if f != HISTORY:
        for rx in UNDO:
            for m in rx.finditer(c):
                if m.group(1) not in seen:
                    seen.add(m.group(1))
                    stacks.append((m.group(1), line(s, m.start())))
        if re.search(r"\bhistory\.make\(", c) and f not in LINES:
            out.append("(b) %s makes a line of Undo: a document's line is the editing screen's, a dashboard's engine's or the shell's (name the new document in the guard's LINES)" % f)
    return made, tuple(out), tuple(stacks)


def windows(src, al):
    """a window made outside the one maker: its parts, a modal dialog, the top layer, or a window handed to the closing rule"""
    out = []
    for f in sorted(src):
        if f == WIN or f == REGISTER or f == al.get("viewer", {}).get("file"):
            continue
        for kind, pat in (("", WIN_MADE), ("aria", WIN_ARIA), ("layer", WIN_LAYER), ("", WIN_AWAY)):
            m = None if kind and WIN_NOT.get(f) == kind else pat.search(src[f])
            if m:
                out.append("(b) %s:%d makes a window of its own (`%s`): a window's veil, card, head and foot are made by PORTAL.win.open (%s)" % (f, line(src[f], m.start()), m.group(0)[:60], WIN))
    return out


def small_cards(f, s):
    """[(line, what)]: a small card a script opens by itself, or one of the two that have one maker each"""
    c, n = code(s), CARD_AWAY.get(f, 0)
    out = [(line(s, m.start()), "hands a card of its own to the closing rule") for m in list(re.finditer(r"\baway\.open\(", c))[n:]] if f != T + "away.js" else []
    out += [(line(s, m.start()), "puts a card of its own in the top layer") for m in re.finditer(r"\.showPopover\(", c)]
    if f not in CARD_ROLE:
        out += [(line(s, m.start()), "makes a small dialog of its own") for m in CARD_DIALOG.finditer(s) if c[m.start()] != " "]
    for cls, home, say in ONE_MAKER:
        if f != home:
            out += [(line(s, m.start()), "makes `%s`: %s" % (cls, say)) for m in re.finditer(r"""\b(?:class|cls)["']?\s*:\s*["'](?:[^"'\n]*\s)?%s(?=["'\s])""" % cls, s) if c[m.start()] != " "]
    return tuple(out)


SAID = T + "said.js"
SAYS = ((re.compile(r"""["'][^"'\n]*\bsd-m\b"""), "a message at the foot"), (re.compile(r"""["'](?:[^"'\n]*\s)?wt-notes?(?:\s[^"'\n]*)?["']"""), "a notice at the corner"),
        (re.compile(r"""dataset\.sure\b|classList\.(?:add|toggle)\(\s*["']sure["']|(?:textContent|innerText)\s*=\s*["'][^"'\n]*click again"""), "a second click"))
STATUS = re.compile(r"""role["']?\s*[:,]\s*["'](?:status|alert)["']""")


@functools.lru_cache(maxsize=None)
def says_own(f, s):
    """where a script makes one of the three itself: [(line, what)]. A message under another name is a line of status that a clock takes
    away again, made in one function"""
    out = [(line(s, m.start()), what) for rx, what in SAYS for m in rx.finditer(s)]
    c = code(s)
    for name, a, b in functions(c):
        if b - a < 2500 and "setTimeout(" in c[a:b] and STATUS.search(s[a:b]) and re.search(r"setTimeout\(\s*function\s*\(\)\s*\{[^}]*(?:\.remove\(\)|\.textContent\s*=|\.hidden\s*=)", c[a:b]):
            out.append((line(s, a), "a message that goes by itself (`%s`)" % name))
    return tuple(out)


# the browser's own drag of a thing (what a file dropped does is bringin.js's one drop zone), and a drag by the pointer that moves the
# rows or the tiles of a list itself: one put before another, the others making way, or a row marked as dragged
DRAGS = re.compile(r"""\bdataTransfer\.setData\(|\bsetDragImage\(|\bdraggable\s*=\s*(?:true|["']true)|\bdraggable["']?\s*[:,]\s*(?:\{[^{}\n]*\}|[^,}\n])*["']true["']|addEventListener\(\s*["']dragover["']""")
ROWS = re.compile(r"""translateY\(|classList\.(?:add|toggle)\(\s*["'](?:drag|over|over-[ab]|\w+-(?:drag|before|after))["']""")
PAGEROW = re.compile(r"""class:\s*["']pz-(?:row|drow|jump|nmb|dsec)\b""")


@functools.lru_cache(maxsize=None)
def movers(f, s):
    """(line, what) of every drag of a script's own that puts a thing elsewhere in its list"""
    c = code(s)
    out = [(line(s, m.start()), "makes a thing dragged by the browser") for m in DRAGS.finditer(s) if c[m.start()] != " " and not (f == BRINGIN and "dragover" in m.group(0))]
    for name, a, b in functions(c):
        if b - a < 4000 and re.search(r'"pointermove"', s[a:b]) and (".insertBefore(" in c[a:b] or ("forEach(" in c[a:b] and ROWS.search(s[a:b]))):      # a divider or a sheet dragged by itself is no list
            out.append((line(s, a), "moves a list's things by a drag of its own (`%s`)" % name))
    return tuple(out)


def rule_b(src, al):
    out, where = [], {}
    cards = tuple(sorted(card_names(src)))
    mine = set((x["file"], x["name"]) for x in al.get("undo-pages", {}).get("stacks", []))
    for f, s in scripts(src, al):
        made, got, stacks = b_file(f, s, cards)
        for name in made:
            where.setdefault(name, set()).add(f)
        out += got
        for nm, at in stacks:
            if (f, nm) not in mine:
                out.append("(b) %s:%d keeps a stack of Undo of its own (`%s`): one Undo, a line made by PORTAL.history.make() (%s)" % (f, at, nm, HISTORY))
    for name in sorted(where):
        if len(where[name]) > 1:
            out.append("(b) the component PORTAL.%s is made in %d files (%s): one central component per thing" % (name, len(where[name]), ", ".join(sorted(where[name]))))
    # a card made by a dashboard's own maker under the id of a card made elsewhere (audit AU2: `id: "out"` in steps.js and dashpanel.js)
    made = set((x["id"], x["file"]) for e in al.values() for x in e.get("cards", []))
    for cid, makers in sorted(card_makers(src, al).items()):
        dash = sorted(set(f for f, n in makers if tile_maker(f, n)))
        other = sorted(set("%s `%s`" % (f, n) for f, n in makers if not tile_maker(f, n)))
        for f in dash:
            if other and (cid, f) not in made:
                out.append("(b) %s makes the card `%s`, which %s also makes: a card is made by one maker on both surfaces" % (f, cid, ", ".join(other)))
    # a step's view walked outside the canvas's one walk (audit AU3 N2): the marks measured and carried by `viewWalk` alone
    for f, s in scripts(src, al):
        if f != WALK_HOME:
            c = code(s)
            m = re.search(r"\bmarkSizes\(", c)
            if m:
                out.append("(b) %s:%d measures the marks to carry them itself: a step's view is walked by the canvas's one walk, `viewWalk` (%s)" % (f, line(s, m.start()), WALK_HOME))
    # a row answered by a surface of its own, outside the table's rules (audit AU2: a second allowance table under another name)
    rows = "|".join(sorted((r["id"] for r in table(src)), key=len, reverse=True))
    own = re.compile(r'[\w.]+\s*[!=]==?\s*"(?:' + rows + r')"(?:\{[^;{}]*\}|[^;{}]){0,40}?"(?:slides|dashboards)"|"(?:slides|dashboards)"(?:\{[^;{}]*\}|[^;{}]){0,40}?[\w.]+\s*[!=]==?\s*"(?:' + rows + r')"')
    let = set(x["file"] for e in al.values() for x in e.get("answers", []))
    for f, s in scripts(src, al):
        if f != CORE and f not in let:
            out += ["(b) %s:%d answers a row of the table by a surface of its own (`%s`): where a capability stands is the table's (%s)" % (f, n, w, CORE) for n, w in own_answers(own.pattern, s)]
    # a menu's box made outside the one menu (step EN2)
    for f, s in scripts(src, al):
        if f != MENU and f not in MENU_ART:
            out += ["(b) %s:%d makes a menu's box of its own (`mn`): a menu, a dropdown or a list from a key is built, placed and driven by PORTAL.menu (%s)" % (f, n, MENU) for n in menu_boxes(s)]
    # the small cards, Saved views and the gallery of transitions (step EN3)
    for f, s in scripts(src, al):
        if f != MENU:
            out += ["(b) %s:%d %s: a small card from a button is opened by PORTAL.menu alone (%s)" % (f, n, what, MENU) for n, what in small_cards(f, s)]
    # a list of values to tick (step EN5): made in one file; a downloaded file's own drawing stays apart (observation 271)
    for f, s in scripts(src, al):
        if f not in (TICKS, TICKS_LATER, al.get("viewer", {}).get("file")):
            out += ["(b) %s:%d makes a list of values to tick of its own: PORTAL.ticks alone (%s)" % (f, n, TICKS) for n in tick_lists(s)]
    # naming in place (step EN4)
    for f, s in scripts(src, al):
        if f != INPLACE:
            out += ["(b) %s:%d %s: a name is typed where it stands by PORTAL.inplace alone (%s)" % (f, n, what, INPLACE) for n, what in namers(f, s)]
    # a row of a name and its choice, and a card to start from (step EN8)
    for f, s in scripts(src, al):
        out += ["(b) %s:%d makes %s: a row of a name and its choice is the panel's (PORTAL.panel, %s), a card to start from the chooser's (PORTAL.chooser, %s)" % (f, n, what, PANEL, CHOOSER) for n, what in rows_own(f, s)]
    # the small ones (step EN11)
    for f, s in scripts(src, al):
        out += ["(b) %s:%d %s (%s)" % (f, n, what, home) for n, what, home in smalls(f, s)]
    # one set of cards for every table of cells (step TE4a)
    for f, s in scripts(src, al):
        if f != TCARDS:
            out += ["(b) %s:%d %s: the cards of a table's look, numbers, values, style, rows and columns and cells are the one set of every table (PORTAL.tcards, %s)" % (f, n, what, TCARDS) for n, what in table_cards(f, s)]
    # a chart's options, a thing's ideas, the list of a chart's forms (step EN7)
    for f, s in scripts(src, al):
        out += ["(b) %s:%d %s (%s)" % (f, n, what, home) for n, what, home in chart_twins(f, s)]
    # the one window
    out += windows(src, al)
    # what the app says (step EN9): the message at the foot, "click again" on a button and a notice at the corner are made in one file
    for f, s in scripts(src, al):
        if f != SAID:
            out += ["(b) %s:%d makes %s of its own: what the app says is made in %s alone (PORTAL.said)" % (f, n, what, SAID) for n, what in says_own(f, s)]
    # one drag, one list of pages to present (step EN10)
    for f, s in scripts(src, al):
        if f != REORDER:
            out += ["(b) %s:%d %s: a thing is put elsewhere in its list by PORTAL.reorder alone (%s)" % (f, n, what, REORDER) for n, what in movers(f, s)]
        if f != PAGELIST or s.count('class: "pz-grip"') > 1:
            out += ["(b) %s:%d makes a row of the pages to present: one maker, `pageList` (%s)" % (f, line(s, m.start()), PAGELIST) for m in PAGEROW.finditer(s)][:1]
    # the Bring in window
    for f in sorted(src):
        if f != BRINGIN and f != al.get("viewer", {}).get("file") and f != REGISTER:
            at = picker(src[f])
            if at:
                out.append("(b) %s:%d makes a picker of its own: a file input, a folder chooser or a file chooser stands in %s alone" % (f, at, BRINGIN))
    return out


@functools.lru_cache(maxsize=None)
def rows_own(f, s):
    """(line, what) of every row of a name and its choice, and every card to start from, a script makes itself: a switch, a row's box under
    any name it had, a dropdown in a window that is no row's control, a card of a screen to start from"""
    c, out = code(s), []
    if f != PANEL and f not in SWITCH_NOT:
        out += [(line(s, m.start()), "a switch of its own") for m in re.finditer(r"""role["']?\s*[:,]\s*["']switch["']""", s)]
    for m in MENU_BOX.finditer(s):
        ws = re.split(r"[\s,'\"]+", next(g for g in m.groups() if g is not None))
        if c[m.start()] == " " and m.group(4) is None:
            continue
        if f != PANEL and any(w in ROW_WORDS for w in ws):
            out.append((line(s, m.start()), "a row of its own"))
        if f != CHOOSER and any(w in START_WORDS for w in ws):
            out.append((line(s, m.start()), "a card to start from of its own"))
    if SELECT_IN.match(f):
        fs = functions(c)
        for m in re.finditer(r"""\bel\(\s*["']select["']""", s):
            inside = [r for r in fs if r[1] < m.start() < r[2]]
            a, b = max((r[1], r[2]) for r in inside) if inside else (0, len(s))
            name = next((r[0] for r in inside if (r[1], r[2]) == (a, b)), "")
            asked = [s[max(0, x.start() - 200):x.start()] for x in re.finditer(r"\b" + re.escape(name) + r"\(", c)] if name else []
            if not re.search(r"\bctl: ", s[a:b]) and not any(re.search(r"\bctl: ", x) for x in asked):
                out.append((line(s, m.start()), "a list beside a name, no row of the panel"))
    return tuple(out)


MENU_BOX = re.compile(r"""\b(?:class|cls|className)\b["']?\s*[:=]\s*["']([^"'\n]*)["']|\bclassList\.(?:add|toggle)\(([^)\n]*)|\bsetAttribute\(\s*["']class["']\s*,\s*["']([^"'\n]*)|\bclass=\\?["']([^"'\\\n]*)""")


@functools.lru_cache(maxsize=None)
def menu_boxes(s):
    """the lines of one script that give a thing the menu's box, the class `mn` as a word of its own"""
    c = code(s)
    return tuple(line(s, m.start()) for m in MENU_BOX.finditer(s) if "mn" in re.split(r"[\s,'\"]+", next(g for g in m.groups() if g is not None)) and (c[m.start()] != " " or m.group(4) is not None))


TICK_LIST = re.compile(r"""["']aria-multiselectable["']|["']menuitemcheckbox["']|\b(?:class|cls|className)\b["']?\s*[:=]\s*["'](?:[^"'\n]* )?opts?[ "']""")


@functools.lru_cache(maxsize=None)
def tick_lists(s):
    """the lines of one script that make a list several values of which may be ticked: one that says so, the look of its rows, or lines of a
    menu that are ticked (one switch in a menu, a line with an id of its own, is none)"""
    return tuple(line(s, m.start()) for m in TICK_LIST.finditer(s)
                 if not ("menuitemcheckbox" in m.group(0) and re.search(r"""\bid: ?["'][\w-]+["'][^{}]*$""", s[max(0, m.start() - 160):m.start()])))


TCARDS = T + "tcards.js"
TABLE_ACTS = r"function tb(Fset|Fget|Show|Edge|Gallery|Thumb|CvSet|CvVal|DvSet|DvList|Hide|Group|Totals|Merge|Even|Act|Can|InsRow|InsCol|DelRow|DelCol|MoveRow|MoveCol|FindRows|FindNext|Replace)\("


@functools.lru_cache(maxsize=None)
def table_cards(f, s):
    """(line, what) of a second card of a table's look (step TE4a of the one table engine: a slide's and a dashboard's table are places of
    PORTAL.tcards, whose host hands a sheet, what is chosen and one act): a row of a panel keyed by a table's look, number format, colour
    by value, style, borders, lists or frozen lines; one of the editing screen's own acts on a table come back; the set made a second time"""
    c, out = code(s), []
    out += [(line(s, m.start()), "keys a row of a panel by a table's own value (`%s`)" % m.group(0)) for m in re.finditer(r'"tb\.(?:f|nf|cv|bd|pen|dv)\.[a-z0-9]+"|"tb\.(?:st|bd|fzr|fzc|head|band|total|fcol|lcol|bcol)"', s) if c[m.start()] != " "]
    out += [(line(s, m.start()), "makes an act on a table of its own (`%s`)" % m.group(0)[:-1]) for m in re.finditer(TABLE_ACTS, s) if c[m.start()] != " "]
    out += [(line(s, m.start()), "makes the set of a table's cards a second time") for m in re.finditer(r"PORTAL\.tcards\s*=", s) if c[m.start()] != " "]
    return tuple(out)


@functools.lru_cache(maxsize=None)
def namers(f, s):
    """(line, what) of every field a script makes for a name that stands: put where the name stood, kept by an end of its own (a blur, a
    change), or the name itself made writable. A field that names a thing not made yet (its label says "new") is none, nor is a row of a
    panel or a window, which keeps nothing by itself"""
    c, out = code(s), []
    ranges = functions(c)
    if f not in WRITES:
        out += [(line(s, m.start()), "makes a node writable") for m in re.finditer(r'setAttribute\("contenteditable",\s*"true"\)|\.contentEditable\s*=\s*"true"', s) if c[m.start()] != " "]
    for m in re.finditer(r'([\w.]+)\s*=\s*(?:el|h)\("input",\s*\{((?:\{[^{}]*\}|[^}])*)\}', s):
        if c[m.start()] == " " or re.search(r'type:\s*"(?!text)', m.group(2)):
            continue
        v, inside = re.escape(m.group(1)), [r for r in ranges if r[1] < m.start() < r[2]]
        a, b = max((r[1], r[2]) for r in inside) if inside else (0, len(s))
        body = s[a:b]
        says = re.findall(r'"aria-label":\s*((?:\{[^{}]*\}|[^,}])*)', m.group(2)) + re.findall(r"(?<![\w.])" + v + r'\.setAttribute\("aria-label",\s*([^;]*);', body)
        named = any(re.search(r"\b[Nn]ame\b", x) and not re.search(r"\bnew\b", x) for x in says)
        if re.search(r"\.(?:replaceWith|replaceChild)\(" + v + r"\b", body):
            out.append((line(s, m.start()), "puts a field of its own where a text stood (`%s`)" % m.group(1)))
        elif named and re.search(r"(?<![\w.])" + v + r'\.addEventListener\("(?:blur|change)"', body):
            out.append((line(s, m.start()), "keeps a name by a field of its own (`%s`)" % m.group(1)))
    return tuple(out)


@functools.lru_cache(maxsize=None)
def smalls(f, s):
    """(line, what, where it belongs) of every second builder of the small things step EN11 made one"""
    c, out = code(s), []

    def seen(rx, what, home, text=s):
        out.extend((line(s, m.start()), what, home) for m in re.finditer(rx, text) if c[m.start()] != " ")
    if f != PICTURES:
        seen(r"\breadAsDataURL\(", "reads a picture itself: one brought in is read by PORTAL.pictures alone", PICTURES, c)
    if f not in (BRINGIN, T + "pictures-brought-in.js"):      # its table holds the logo's own list (a web page too); that its pictures' list is the rule's: tests/test_pictures.py
        seen(r'(?:accept|ACCEPT|PICS)\w*\s*[:=]\s*"[^"]*\.jpe?g\b', "says which pictures a place takes by a list of its own: PORTAL.pictures.ACCEPT", PICTURES)
    if f not in DRAWN:
        seen(r"\.toDataURL\(", "makes a picture smaller itself: one brought in is made to fit by PORTAL.pictures alone", PICTURES, c)
    if f != MARKCARD:
        seen(r'(?:cls|class): "tip"', "makes a card over a chart's mark of its own: PORTAL.kpiHost.card is the one function", MARKCARD)
    if f == T + "views/home.js":
        seen(r'(?:cls|class): "(?:bars?|rows?|cols?|track|split|sg|rk|kp-bars?)[ "]', "draws a tile's small bars itself: they are the chart engine's (PORTAL.smallChart)", SMALL)
    if f != SMALL:
        seen(r'classList\.toggle\("wg-worn"', "lays a design theme on a dashboard's holder itself: PORTAL.smallChart.dress", SMALL)
    if f != DBOPEN:
        seen(r"\b(?:indexedDB|idb)\.open\(", "opens the browser's database itself: PORTAL.dbOpen", DBOPEN, c)
    if f != SLIDEKEYS:
        for name, a, b in functions(c):
            if '"PageDown"' in s[a:b] and re.search(r"\blocation\.hash\s*=(?!=)", c[a:b]):
                out.append((line(s, a), "leads through a presentation's slides by the arrow keys itself: one listener", SLIDEKEYS))
    return tuple(out)


# a chart's options, its ideas and its list of forms (step EN7, observation 459, rows 7 and 23 of the audit; the owner: "Same cards as
# panel", "Join all three"). An option is a row of `optsOf` (widgets/options.js) and becomes a control in ONE file, PORTAL.optRows: the
# right panel's cards and the window "A new chart" both ask it. The window's own fields carried ids `wg-f-<key>`; what is left of them is
# its three steps before the options (Figures from and what it says, the title). A thing's ideas are PORTAL.ideas.forThing's, a tile's
# too; what they are asked with about the chart's page is the engine's `ideaAbout` (its sign: the question whether a grouping can be
# drawn as a map). A chart's forms to choose from are one list, PORTAL.headDraw.forms (`wg-hforms`; the standard tile's `wg-fpop` is gone)
OPTROWS = T + "views/lib/widgets/optrows.js"
IDEAS = T + "ideas.js"
HEADDRAW = T + "views/lib/widgets/headdraw.js"
READING = T + "views/lib/widgets/reading.js"
OPT_KIND = re.compile(r'\.kind\s*===?\s*"(?:pick|multi)"')
OPT_FIELD = re.compile(r"""["']#?wg-f-(?!(?:from|said|title)["'])[a-z0-9][a-z0-9-]*["']""")
IDEA_TILE = re.compile(r"\bforTile\(")
IDEA_ABOUT = re.compile(r'\.as\(\{\s*form:\s*"bars"(?:[^{}]|\{[^{}]*\})*\}\s*,\s*"map"\)')
FORM_LIST = re.compile(r"""["'][^"'\n]*(?<![\w-])wg-(?:hforms|fpop)(?![\w-])""")


# the one window that adds a chart, a figure or a table of figures (step AC1, observation 493), and who else asks the builder it holds
CHARTWIN = T + "editor/drawing.js"
FARNEW = (CHARTWIN, T + "views/lib/widgets/model.js", T + "editor/blocks.js", T + "editor/shapes.js")
CHART_WIN = re.compile(r"""["'](?:ed-chart-win|ed-ch-way|@bring|One of its columns, by itself)["']""")
FAR_NEW = re.compile(r"\bfarNew\s*\(")


@functools.lru_cache(maxsize=None)
def chart_twins(f, s):
    """(line, what, where it belongs) of every second maker of what step EN7 made one"""
    c, out = code(s), []

    def seen(rx, what, home, text=s):
        out.extend((line(s, m.start()), what, home) for m in rx.finditer(text) if c[m.start()] != " ")
    if f != OPTROWS:
        seen(OPT_KIND, "makes a control from a chart's option itself: a row of `optsOf` is shown by PORTAL.optRows alone", OPTROWS)
    seen(OPT_FIELD, "makes a field of the window A new chart of its own: a chart's option is a row of `optsOf`, shown by PORTAL.optRows", OPTROWS)
    if f != IDEAS:
        seen(IDEA_TILE, "asks a tile's ideas by a way of its own: the ideas for a thing are PORTAL.ideas.forThing's", IDEAS, c)
    if f != READING:
        seen(IDEA_ABOUT, "says itself what a chart's page holds for its ideas: the engine's `ideaAbout`", READING)
    if f != CHARTWIN:
        seen(CHART_WIN, "opens a window of its own that adds a chart: the one is `chartWin` (step AC1, observation 493), for slides and dashboards", CHARTWIN)
    if f not in FARNEW:
        seen(FAR_NEW, "asks the builder of a chart itself: a chart is added in `chartWin`; a block's and a shape's figures alone ask it beside it", CHARTWIN, c)
    if f != HEADDRAW:
        seen(FORM_LIST, "makes a list of a chart's forms of its own: PORTAL.headDraw.forms", HEADDRAW)
    return tuple(out)


@functools.lru_cache(maxsize=None)
def own_answers(rx, s):
    c = code(s)
    return tuple((line(s, m.start()), m.group(0)[:50]) for m in re.finditer(rx, s) if c[m.start()] != " ")


# the dashboard's own makers of cards (a tile's cards); and the cards, `{ id: "…", title: … }`, by their makers
DASH_MAKERS = (T + "editor/dash",)
# a maker of a tile's card outside those files, by its name (audit AU3 F11: `wnTileSec` of editor/window.js passed)
TILE_MAKER = re.compile(r"[Tt]ile")
# the one walk of a step's view (step AF-I, audit AU3 N2)
WALK_HOME = T + "canvas/guides.js"


def tile_maker(f, n):
    return f.startswith(DASH_MAKERS) or bool(TILE_MAKER.search(n or ""))
CARD_MADE = re.compile(r'\{\s*id:\s*"([\w-]+)",\s*title:')


@functools.lru_cache(maxsize=None)
def cards_made(f, s):
    """the cards one script of the editing screen makes: ((id, the function that makes it), ...)"""
    fs, out = functions(code(s)), []
    for m in CARD_MADE.finditer(s):
        inner = None
        for nm, a, b in fs:
            if a <= m.start() < b and (inner is None or a > inner[1]):
                inner = (nm, a, b)
        out.append((m.group(1), inner[0] if inner else "-"))
    return tuple(out)


def card_makers(src, al):
    """{ a card's id: [(file, the function that makes it)] } over the editing screen"""
    out = {}
    for f, s in scripts(src, al):
        if f.startswith((T + "editor/", T + "editor-tabletools-formula-typed-said.js")):
            for cid, nm in cards_made(f, s):
                out.setdefault(cid, set()).add((f, nm))
    return out


@functools.lru_cache(maxsize=None)
def picker(s):
    m = PICK.search(s)
    return line(s, m.start()) if m else 0


# ---- (c) a surface decides no capability
ASK = re.compile(r"\bcoreOn\(|\bcoreOk\(|\.allowed\(")
# the other tests of the surface the code holds (audit AU2: `q.tile` in 53 places, `E.dt` in 72, ...); a double `!!` reads what a
# thing is, never a deny, and `q.tile || …` lets a tile in beside a slide's own thing
SURFACE_TESTS = (r"E\.dt", r"q\.tile", r"sgDash\(\)", r"tbPlace\(\)", r"lkTiles\(\)", r"(?:\w+\.)?where\s*===?\s*\"dash\"")
OTHER = "(?:" + "|".join(SURFACE_TESTS) + ")"
DENY_MORE = re.compile(r"(?<![!\w])!\s*(?:\(\s*" + OTHER + r"\s*\)|" + OTHER + r"(?![\w(]))|(?<![\w.])" + OTHER + r"\s*\?\s*(?:false|null|0|!1|\"\")\s*:|\bif\s*\(\s*" + OTHER + r"\s*\)\s*return\s*(?:false|null|0|!1|\"\")?\s*;")
# a rule of a capability by its name: it decides where a capability stands, whether it asks the table itself or one call away
RULE_NAME = re.compile(r"^\w+(?:Can|On|Ok|able|Fits)$")
# `E.mode === "slide"` is true on a dashboard too (the editing screen opens a dashboard with mode "slide"): never the surface slides
MODE_AS_SURFACE = re.compile(r'\bE\.mode\s*===?\s*"slide"\s*\?\s*"slides?"')
DENY = re.compile(r"!\s*E\.dash\b|\bE\.dash\s*\?\s*(?:false|null|0|!1|\"\")\s*:|\bif\s*\(E\.dash\)\s*return\s*(?:false|null|0|!1|\"\")?\s*;|\bE\.dash\s*\|\||\bE\.dash\s*===?\s*(?:false|true)|\bE\.dash\s*!==?")


@functools.lru_cache(maxsize=None)
def c_file(f, s):
    """one script against rule (c): its rules that ask the table, or are a capability's rule by their name, and also deny by the
    surface; `E.mode` read as the surface; the lines where the mark of a month laid on top is set, and where it is read"""
    c, out, seen = code(s), [], set()
    fs = functions(c)
    rules = [x for x in fs if RULE_NAME.match(x[0])]
    for m in ASK.finditer(c):
        inner = None
        for x in fs:
            if x[1] <= m.start() < x[2] and (inner is None or x[1] > inner[1]):
                inner = x
        if inner and inner not in rules:
            rules.append(inner)
    for inner in rules:
        if inner in seen:
            continue
        seen.add(inner)
        body = c[inner[1]:inner[2]]
        d = DENY.search(body)
        # the other tests are read in the script itself (a word such as "dash" is blanked in its code), never inside a comment or a word
        d2 = None if d else next((x for x in DENY_MORE.finditer(s, inner[1], inner[2]) if c[x.start()] == s[x.start()]), None)
        if d or d2:
            at, said = (inner[1] + d.start(), d.group(0)) if d else (d2.start(), d2.group(0))
            asks_here = "asks the table and also decides" if ASK.search(body) else "is a capability's rule and decides"
            out.append("(c) %s:%d `%s` %s by the surface (`%s`): where a capability is allowed stands in the table alone" % (f, line(s, at), inner[0], asks_here, said.strip()))
    for m in (x for x in MODE_AS_SURFACE.finditer(s) if c[x.start()] == s[x.start()]):
        inner = None
        for x in fs:
            if x[1] <= m.start() < x[2] and (inner is None or x[1] > inner[1]):
                inner = x
        if not inner or not re.search(r"\bE\.(?:dash|dt)\b", c[inner[1]:m.start()]):
            out.append("(c) %s:%d reads `E.mode === \"slide\"` as the surface slides: it is true on a dashboard too (audit AU2); ask `E.dash` first, or the screen's `barKind()`" % (f, line(s, m.start())))
    sets = tuple(sorted(set(line(s, m.start()) for m in MARK_SET.finditer(c))))
    reads = tuple(sorted(set(line(s, m.start()) for m in MARK.finditer(c)) - set(sets)))
    return tuple(out), sets, reads


def rule_c(src, al):
    out = []
    let = set((x["file"], x["name"]) for e in al.values() for x in e.get("rules", []))
    for f, s in scripts(src, al):
        if f == CORE:
            continue
        got, sets, reads = c_file(f, s)
        out += [g for g in got if not any(" `%s` " % n in g for a, n in let if a == f)]
        if sets and f not in TOP_SAYS:
            out.append("(c) %s:%d sets `%s`: how a chart's own filter stands with the page's filters is one rule (step OF1); the mark is said by %s alone" % (f, sets[0], TOP_MARK, " and ".join(TOP_SAYS)))
        if reads and f not in TOP_READS + TOP_SAYS:
            out.append("(c) %s:%d reads `%s`: a chart's own filter combined with the page's filters in a way of its own is a second logic; `apart` and `own` of %s decide it" % (f, reads[0], TOP_MARK, TOP_READS[0]))
    return out


# ---- (d) no kind drawn by two code paths
def forms(src):
    reg = json.loads(src[REGISTER])
    return sorted(set(c["id"].split(":")[1] for c in reg["caps"] if c["id"].startswith("form:")) - set(("text", "table")))


def board_draws(s):
    """the places of a script where its own drawings are handed to the host: `.board([ … draw: … ])`"""
    c, out = code(s), []
    for m in re.finditer(r"\.board\(\[", c):
        i, d = m.end(), 1
        while i < len(c) and d:
            d += (c[i] == "[") - (c[i] == "]")
            i += 1
        if re.search(r"\bdraw\s*:", c[m.end():i]):
            out.append(m.start())
    return out


DEFINED = re.compile(r"\bfunction (" + "|".join(sorted(ONCE)) + r")\(")


@functools.lru_cache(maxsize=None)
def d_file(f, s, fm):
    """one script against rule (d): the single points it defines, its findings, the line where it hands its own drawings to the host"""
    c, out = code(s), []
    defined = tuple(m.group(1) for m in DEFINED.finditer(c))
    for m in re.finditer(r"\b(?:var|let|const) DRAW\w*\s*=\s*\{", c):
        if f not in DRAW_HOMES:
            out.append("(d) %s:%d holds a table of drawers by kind: a kind has one drawer (the living blocks' is %s)" % (f, line(s, m.start()), DRAW_HOMES[0]))
    if not f.startswith(CHART_HOMES):
        told = set(m.group(1) for m in re.finditer(r'\bform\s*[!=]==?\s*"([\w-]+)"', s)) | set(m.group(1) for m in re.finditer(r"\b([\w-]+):\s*function", c))
        told &= set(fm)
        if len(told) >= 3:
            out.append("(d) %s tells the chart forms apart (%s): a chart is drawn by the one engine (%s)" % (f, ", ".join(sorted(told)[:5]), CHART_HOMES[0]))
    calls = [] if f == HOST else [m.start() for m in re.finditer(r"\bkpiHost\.block\(", c)] + board_draws(s)
    return defined, tuple(out), line(s, min(calls)) if calls else 0


def rule_d(src, al):
    out, where = [], {}
    fm = tuple(forms(src))
    for f, s in scripts(src, al):
        defined, got, own = d_file(f, s, fm)
        for name in defined:
            where.setdefault(name, []).append(f)
        out += got
        if own:      # (the four Ops KPI blocks, the one exception by observation 322, left the code with step CL8)
            out.append("(d) %s:%d hands its own drawings to the host (`kpiHost.block` or a board's `draw`): no page does" % (f, own))
    for name, home in sorted(ONCE.items()):
        hits = where.get(name, [])
        if hits != [home]:
            out.append("(d) `%s` is defined %d time(s) (%s): it is a single point of the core engine, defined once in %s" % (name, len(hits), ", ".join(sorted(set(hits))) or "nowhere", home))
    return out


RULES = (rule_a, rule_b, rule_c, rule_d, rule_ef, rule_g)


def found(src, al):
    out = []
    for r in RULES:
        out += r(src, al)
    return out


def unused(src, raw):
    """the entries that excuse nothing any more: with one taken out, the guard finds what it found before"""
    base = found(src, allow(raw))
    return [e["id"] for e in raw["entries"] if found(src, allow({"entries": [x for x in raw["entries"] if x["id"] != e["id"]]})) == base]


class Guard(unittest.TestCase):
    """the guard on the code as it stands: nothing found"""

    @classmethod
    def setUpClass(cls):
        cls.src = tree()
        cls.raw = json.loads(read("tests", "core_engine_allowed.json"))
        cls.al = allow(cls.raw)

    def test_a_the_table_and_the_code_agree(self):
        self.assertEqual(rule_a(self.src, self.al), [])

    def test_b_no_second_single_point(self):
        self.assertEqual(rule_b(self.src, self.al), [])

    def test_c_a_surface_decides_no_capability(self):
        self.assertEqual(rule_c(self.src, self.al), [])

    def test_d_no_kind_drawn_by_two_code_paths(self):
        self.assertEqual(rule_d(self.src, self.al), [])

    def test_e_f_every_row_a_working_switch_on_both_surfaces(self):
        self.assertEqual(rule_ef(self.src, self.al), [])
        self.assertEqual(rule_g(self.src, self.al), [])

    def test_the_allow_list_is_closed(self):
        ids = [e["id"] for e in self.raw["entries"]]
        self.assertEqual(sorted(ids), sorted(ALLOWED), "an entry of the allow-list is named in the guard itself: none is added in the file alone")
        for e in self.raw["entries"]:
            self.assertTrue(len(e.get("why", "")) > 40 and e.get("by"), "%s: each entry says why it stands and by whose word" % e["id"])
            for f in [e.get("file")] + list(e.get("files", [])) + [x["file"] for k in ("stacks", "rules", "cards", "answers") for x in e.get(k, [])]:
                self.assertTrue(f is None or f in self.src, "%s names %s, which is not there" % (e["id"], f))
        self.assertEqual(unused(self.src, self.raw), [], "an entry that excuses nothing any more is deleted")

    def test_the_part_that_runs_the_code(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-core.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("the guard, run", run.stdout)

    def test_a_rule_is_given_once(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-names.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertRegex(run.stdout, "all passed|skipped: no browser")


def plant(src, f, old, new, count=1):
    """a copy of the code with one thing changed in one file (a file of its own when `old` is None)"""
    out = dict(src)
    if old is None:
        out[f] = new
    else:
        assert old in out[f], "the planted case no longer finds its place in %s: %r" % (f, old[:60])
        out[f] = out[f].replace(old, new, count)
    return out


def row_set(src, row, **change):
    reg = json.loads(src[REGISTER])
    for r in reg["core"]["rows"]:
        if r["id"] == row:
            for k, v in change.items():
                if v is None:
                    r.pop(k, None)
                else:
                    r[k] = v
    out = dict(src)
    out[REGISTER] = json.dumps(reg)
    return out


class Planted(unittest.TestCase):
    """the guard shown a second implementation, planted in a copy of the code held in memory: each rule fails on its case"""

    @classmethod
    def setUpClass(cls):
        cls.src = tree()
        cls.raw = json.loads(read("tests", "core_engine_allowed.json"))
        cls.al = allow(cls.raw)

    def finds(self, src, rule, *words, **o):
        got = rule(src, o.get("al", self.al))
        self.assertTrue(got, "the planted case was not found")
        self.assertTrue(any(all(w in g for w in words) for g in got), "\n".join(got))
        return got

    # (a)
    def test_a_capability_asked_that_the_table_lacks(self):
        self.finds(plant(self.src, T + "editor/ideas.js", 'coreOn("words")', 'coreOn("hologram")'), rule_a, "`hologram`", "no row")
        self.finds(plant(self.src, T + "shell/rail.js", 'allowed("readadd", k)', 'allowed("beam", k)'), rule_a, "`beam`")

    def test_a_row_nobody_asks(self):
        src = json.loads(self.src[REGISTER])
        src["core"]["rows"].append(dict(src["core"]["rows"][-1], id="map", caps=[]))
        self.finds(dict(self.src, **{REGISTER: json.dumps(src)}), rule_a, "`map`", "a switch that does nothing")
        # a row on for slides that only a dashboard asks (what the guard found on main for Rename by a double click, mended in step OL-6;
        # since step AF-A the slides' screen asks it in three places, a presentation's name, a slide's and a section's; since step AF-E2
        # the list of everything too, for a slide and a dashboard alike: all taken out)
        # since step AF-H the engine's `coreOk` asks the surface it draws for (step AF-A), so the engine's own question is taken out too
        s0 = plant(self.src, T + "editor/screen.js", 'coreOn("dashname")', "true", -1)
        s0 = plant(s0, T + "views/lib/widgets/kpi.js", 'coreOk("dashname")', "true", -1)
        self.finds(plant(s0, T + "editor/gestures.js", 'coreOn("dashname")', "true", -1), rule_a, "`dashname`", "for slides")

    # (b)
    def test_b_a_component_made_twice(self):
        self.finds(plant(self.src, T + "editor/dashcards.js", None, "(function () {\n  PORTAL.cards = { of: function () { return []; } };\n})();\n"), rule_b, "PORTAL.cards", "2 files")
        self.finds(plant(self.src, T + "views/lib/undo2.js", None, "PORTAL.history = { make: function () {} };\n"), rule_b, "PORTAL.history")

    def test_b_a_second_card_table(self):
        self.finds(plant(self.src, T + "editor/dashpanel.js", "function dashPanel() {", 'var DCARDS = { chart: ["stepsin", "lookin", "typo", "fx", "motion"] };\n    function dashPanel() {'), rule_b, "lists cards", "dashpanel.js")
        self.finds(plant(self.src, T + "editor/dashpanel.js", "function dashPanel() {", "var KINDS = { chart: HEAD.concat([]) };\n    function dashPanel() {"), rule_b, "`KINDS`")
        self.finds(plant(self.src, T + "editor/dashpanel.js", "function dashPanel() {", 'function dashPanel() { var mine = P.cards.of("chart", { mode: "dash" });'), rule_b, "reads the card table")

    def test_b_a_second_pane_builder(self):
        self.finds(plant(self.src, T + "editor/dashpanel.js", 'if (A) E.panel = P.panel.build(body, paneWear(paneSecs({ A: A }), dof),', "if (A) E.panel = P.panel.build(body, dashSecs(A),"), rule_b, "sections of its own", "dashSecs")

    def test_b_a_second_undo(self):
        self.finds(plant(self.src, T + "editor/dashtable.js", None, self.src[T + "editor/dashtable.js"] + "\nvar dtUndo = [];\n"), rule_b, "stack of Undo", "dtUndo")
        self.finds(plant(self.src, T + "shell/admin.js", None, self.src[T + "shell/admin.js"] + "\nfunction admBack() { admRedo.push(1); }\n"), rule_b, "admRedo")
        self.finds(plant(self.src, T + "shell/admin.js", None, self.src[T + "shell/admin.js"] + "\nvar ADL = PORTAL.history.make();\n"), rule_b, "makes a line of Undo")
        # the four found on main and moved onto the one rule in step OL-6: each is found again the moment it comes back
        for f, mine in ((T + "views/home.js", "heroUndo.push(1);"), (T + "views/home.js", "var frUndo = [];")):
            self.finds(plant(self.src, f, None, self.src[f] + "\n" + mine + "\n"), rule_b, "stack of Undo", f)

    def test_b_a_window_outside_the_one_maker(self):
        f = T + "shell/watched.js"
        for own in ('var v = el("div", { class: "pz-back" });', 'var c = h("div", { cls: "wg-box pz-card" });', 'var c = el("div", { role: "dialog", "aria-modal": "true" });', 'dlg.showModal();', "PORTAL.away.open(card, { win: true, shut: shut });"):
            self.finds(plant(self.src, f, None, self.src[f] + "\n" + own + "\n"), rule_b, "a window of its own", f)

    def test_b_a_menu_made_outside_the_one_menu(self):
        self.finds(plant(self.src, T + "shell/admin.js", None, self.src[T + "shell/admin.js"] + '\nvar m = el("div", { class: "adm-more mn", role: "menu" });\n'), rule_b, "menu's box of its own", "admin.js")
        self.finds(plant(self.src, T + "editor/looks.js", None, self.src[T + "editor/looks.js"] + '\nM.classList.add("mn");\n'), rule_b, "menu's box of its own", "looks.js")
        self.finds(plant(self.src, T + "canvas/window.js", None, self.src[T + "canvas/window.js"] + '\nvar n = D.createElement("div"); n.className = "mn cv-mnu";\n'), rule_b, "menu's box of its own", "window.js")
        self.finds(plant(self.src, T + "shell/slides.js", None, self.src[T + "shell/slides.js"] + "\nfunction thDrop(o) { return null; }\n"), rule_d, "`thDrop`", "2 time(s)")

    def test_b_a_small_card_opened_by_itself(self):
        """step EN3 (observation 459): the ways main opened a card before it, each found again the moment it comes back"""
        for f, mine, say in (
                (T + "views/lib/widgets/heads.js", 'root.appendChild(box); PORTAL.away.open(box, { by: sb });', "closing rule"),
                (T + "present/see.js", 'seePop = el("div", { class: "pz-time pz-see", id: id, role: "dialog", "aria-label": label }, kids);', "a small dialog of its own"),
                (T + "views/lib/widgets/lines.js", 'var box = h("div", { cls: "wg-pal", role: "dialog", "aria-label": "The colour of " + nm });', "a small dialog of its own"),
                (T + "views/lib/kpihost.js", "PORTAL.away.open(card, { by: b });", "closing rule"),
                (T + "bringin.js", 'p.setAttribute("popover", "manual"); p.showPopover();', "top layer"),
                (T + "views/lib/slide.js", 'return h("div", { cls: "wg-svr" + (on ? " on" : "") }, kids);', "PORTAL.sviews.open"),
                (T + "editor/ends.js", 'var t = el("button", { type: "button", class: "pz-tr", "data-v": x.k }, []);', "look.gallery")):
            self.finds(plant(self.src, f, None, self.src[f] + "\n" + mine + "\n"), rule_b, "PORTAL.menu alone", say, f)

    def test_b_a_second_list_of_values_to_tick(self):
        # each as it stood on main before step EN5: "A new chart", a chart's funnel, the right panel
        for f, mine in ((T + "views/lib/widgets/options.js", 'var opts = h("div", { cls: "opts wg-opts", role: "listbox", "aria-multiselectable": "true" });'),
                        (T + "views/lib/widgets/headdraw.js", 'vals.forEach(function (x) { list.push({ role: "menuitemcheckbox", on: on, t: String(x[1]) }); });'),
                        (T + "editor/drawing.js", 'var it = el("button", { type: "button", role: multi ? "menuitemcheckbox" : "menuitem" });'), (T + "views/lib/kpihost.js", 'var b = h("button", { type: "button", cls: "opt mn-r" });')):
            self.finds(plant(self.src, f, None, self.src[f] + "\n" + mine + "\n"), rule_b, "values to tick of its own", f)
        self.assertTrue(tick_lists(self.src[TICKS_LATER]), "a table's column asks PORTAL.ticks now: take TICKS_LATER out of this file")

    def test_b_a_picker_outside_the_bring_in_window(self):
        self.finds(plant(self.src, T + "editor/files.js", None, self.src[T + "editor/files.js"] + '\nvar inp = el("input", { type: "file" });\n'), rule_b, "picker of its own", "editor/files.js")
        self.finds(plant(self.src, T + "shell/watched.js", None, self.src[T + "shell/watched.js"] + "\nfunction pick() { return window.showDirectoryPicker({}); }\n"), rule_b, "picker of its own")

    def test_b_a_name_typed_by_a_field_of_its_own(self):
        """step EN4 (observation 459): the ways main typed a name before it, each found again the moment it comes back"""
        for f, mine, say in (
                (T + "views/home.js", 'function a(b) { var inp = h("input", { type: "text", maxlength: "60" }); b.replaceWith(inp); inp.focus(); }', "where a text stood"),
                (T + "views/home.js", 'function a(h2) { h2.setAttribute("contenteditable", "true"); h2.focus(); }', "writable"),
                (T + "present/show.js", 'function a() { var nm = el("input", { type: "text", "aria-label": "Name of the page" }); nm.addEventListener("change", keep); }', "keeps a name"),
                (T + "editor/steps.js", 'function a() { var f = el("input", { type: "text", id: "x" }); f.setAttribute("aria-label", T("Name of step")); f.addEventListener("blur", end); }', "keeps a name")):
            self.finds(plant(self.src, f, None, self.src[f] + "\n" + mine + "\n"), rule_b, "PORTAL.inplace", say, f)
        self.finds(plant(self.src, T + "views/lib/name2.js", None, "PORTAL.inplace = { edit: function () {} };\n"), rule_b, "PORTAL.inplace", "2 files")

    def test_b_a_row_or_a_card_to_start_from_of_its_own(self):
        """step EN8 (observation 459, rows 10 and 13): the builders main had before it, each found again the moment it comes back"""
        for f, mine, what in (
                (T + "present/shapes.js", 'function a(on) { return el("button", { type: "button", role: "switch", class: "pz-x", "aria-checked": on }); }', "a switch of its own"),
                (T + "present/shapes.js", 'function a(t, c) { return el("div", { class: "pz-o-row" }, [el("span", { text: t }), c]); }', "a row of its own"),
                (T + "shell/decks.js", 'var l = el("label", { class: "up-name" }, [el("span", { text: "Name" }), n]);', "a row of its own"),
                (T + "icons.js", 'var r = el("div", { class: "icp-row", id: "x" });', "a row of its own"),
                (T + "shell/watched.js", 'function a(t) { return el("div", { class: "wt-pick" }, [el("span", { text: t }), el("select", { id: "x" })]); }', "a list beside a name"),
                (T + "shell/templates.js", 'var b = el("button", { type: "button", class: "tp-tile cd" });', "a card to start from")):
            self.finds(plant(self.src, f, None, self.src[f] + "\n" + mine + "\n"), rule_b, "PORTAL.panel", what, f)

    def test_b_a_second_card_of_a_table_s_look(self):
        """step TE4a (the owner, 23 December 2026: "one table engine ... it has to be one engine"): the editing screen's own cards and acts of
        a table, each found again the moment it comes back"""
        f = T + "editor/tabletools.js"
        for mine, say in (('function a() { return { ctl: "seg", key: "tb.f.al", label: "Align" }; }', "keys a row"), ('function a() { return { ctl: "switch", key: "tb.head", words: "Header row" }; }', "keys a row"),
                          ("function tbHide(k) { var q = tbNow(); q.hr = [1]; }", "an act on a table of its own"), ("function tbEdge(t, what) { t.rows[0][0].bd = {}; }", "an act on a table of its own")):
            self.finds(plant(self.src, f, None, self.src[f] + "\n" + mine + "\n"), rule_b, "PORTAL.tcards", say, f)
        self.finds(plant(self.src, T + "views/lib/tcards2.js", None, "PORTAL.tcards = function () {};\n"), rule_b, "PORTAL.tcards", "a second time")

    def test_b_the_small_ones_made_a_second_time(self):
        """step EN11 (observation 459): each way main read a picture, showed a mark's card, drew a tile's bars, led through the slides
        and opened the database, found again the moment it comes back"""
        for f, mine, say in (
                (T + "icons.js", "function a(f) { var rd = new FileReader(); rd.onload = go; rd.readAsDataURL(f); }", "reads a picture itself"),
                (T + "editor/typing.js", 'function a(im) { var c = document.createElement("canvas"); c.getContext("2d").drawImage(im, 0, 0); return c.toDataURL("image/png"); }', "smaller itself"),
                (T + "editor/files.js", 'var R = { make: "pic", accept: ".png,.jpg,.jpeg,.webp,.svg" };', "a list of its own"),
                (T + "views/home.js", 'function a() { return h("div", { cls: "tip", hidden: "" }); }', "over a chart's mark"),
                (T + "views/home.js", 'function a() { return h("div", { cls: "row" }, [h("span", { cls: "track" })]); }', "small bars"),
                (T + "views/lib/widgets/kpi.js", 'function a(n) { n.classList.toggle("wg-worn", true); }', "design theme"),
                (T + "shell/settings.js", 'function a() { return indexedDB.open("x", 1); }', "database"),
                (T + "views/home.js", 'function a(e) { if (e.key === "PageDown") { location.hash = "#next"; } }', "arrow keys")):
            self.finds(plant(self.src, f, None, self.src[f] + "\n" + mine + "\n"), rule_b, say, f)

    def test_b_a_chart_s_options_ideas_and_forms_made_a_second_time(self):
        """step EN7 (observation 459, rows 7 and 23): each as it stood on main before the step, found again the moment it comes back"""
        for f, mine, say in (
                (T + "editor/drawing.js", 'function chRowsB(sec) { return sec.rows.map(function (r) { return r.kind === "pick" ? chMenuRow(r.k) : null; }); }', "a control from a chart's option"),
                (T + "views/lib/widgets/options.js", 'function fieldB() { return field("Measure", h("select", { id: "wg-f-m" })); }', "a field of the window"),
                (T + "views/lib/widgets/hand.js", 'function capB(r) { return r.querySelector("#wg-f-top"); }', "a field of the window"),
                (T + "views/lib/widgets/heads.js", 'function ideaB(d, about, o) { return PORTAL.ideas.forTile(d, about, o); }', "a tile's ideas"),
                (T + "editor/ideas.js", 'function idAboutB(e, m0, p) { return e.as({ form: "bars", m: m0, dims: [p[0]] }, "map") ? p[0] : ""; }', "what a chart's page holds"),
                (T + "views/lib/widgets/heads.js", 'function formPopB(b) { return h("div", { cls: "wg-fpop", role: "menu" }); }', "a list of a chart's forms"),
                (T + "editor/window.js", 'function kindsB(b) { return P.menu.open({ by: b, cls: "wg-hpop wg-hforms" }); }', "a list of a chart's forms"),
                # step AC1: a second window that adds a chart, and a place that asks the builder by itself
                (T + "editor/insert.js", 'function chartWinB() { return P.chooser.open({ id: "ed-chart-win", title: "Add a chart" }); }', "opens a window of its own that adds a chart"),
                (T + "views/home.js", 'function newB(r) { PORTAL.farNew(r, function () {}, {}); }', "asks the builder of a chart itself")):
            self.finds(plant(self.src, f, None, self.src[f] + "\n" + mine + "\n"), rule_b, say, f)
        # the three steps before the options, and a tile kind's own word, are none
        self.assertFalse(chart_twins("x.js", 'var a = h("input", { id: "wg-f-title" }), b = "wg-f-from", c = "#wg-f-said", d = it.kind === "text";'))

    def test_b_a_second_maker_of_what_is_said(self):
        # each as it stood on main before step EN9
        for f, mine, what in ((T + "views/lib/widgets/headdraw.js", 'function sayB(t) { var w = h("p", { cls: "wg-hsay", role: "status" }); node.appendChild(w); w.textContent = t; w._t = setTimeout(function () { w.remove(); }, 4200); }', "goes by itself"),
                              (T + "shell/drive.js", 'var kdB = el("div", { class: "wt-notes", role: "status" });', "a notice at the corner"),
                              (T + "shell/templates.js", 'function rmB(rm) { if (!rm.dataset.sure) { rm.dataset.sure = "1"; rm.lastChild.textContent = "Remove it: click again"; } }', "a second click"),
                              (T + "panel.js", 'function pnB(btn) { btn.classList.add("sure"); }', "a second click"), (T + "sorter.js", 'var soB = el("div", { class: "sd-m" });', "a message at the foot")):
            self.finds(plant(self.src, f, None, self.src[f] + "\n" + mine + "\n"), rule_b, "of its own", f, what)

    def test_b_a_second_drag_in_a_list(self):
        # each as it stood on main before step EN10
        for f, mine, what in ((T + "sorter.js", 'function dragB(cell) { cell.draggable = true; }', "dragged by the browser"),
                              (T + "eyelist.js", 'function rowB(row) { row.addEventListener("dragover", function (e) { e.preventDefault(); row.classList.add("over"); }); }', "dragged by the browser"),
                              (T + "present/show.js", 'function rowS(p) { return el("li", { "data-id": p.id, draggable: p.deck ? "false" : "true" }); }', "dragged by the browser"),
                              (T + "views/home.js", 'function frDragB(box, it) { function mv(ev) { box.insertBefore(it, near(ev)); } window.addEventListener("pointermove", mv); }', "`frDragB`"),
                              (T + "editor/timeline.js", 'function tlDragB(g, rows) { function mv(ev) { rows.forEach(function (r) { r.style.transform = "translateY(8px)"; }); } g.addEventListener("pointermove", mv); }', "`tlDragB`"),
                              (T + "editor/gestures.js", 'function layDragB(L, li) { function move(ev) { li.classList.add("drag"); sibs().forEach(near); mark.style.top = ev.clientY + "px"; } window.addEventListener("pointermove", move); }', "`layDragB`")):
            self.finds(plant(self.src, f, None, self.src[f] + "\n" + mine + "\n"), rule_b, "PORTAL.reorder alone", f, what)
        self.finds(plant(self.src, T + "views/lib/drag2.js", None, "PORTAL.reorder = function () {};\n"), rule_b, "PORTAL.reorder", "2 files")

    def test_b_a_second_list_of_pages_to_present(self):
        f = T + "present/show.js"
        self.finds(plant(self.src, f, None, self.src[f] + '\nfunction rowsB(ul, p) { ul.appendChild(el("li", { class: "pz-drow" })); }\n'), rule_b, "`pageList`", f)
        self.finds(plant(self.src, PAGELIST, None, self.src[PAGELIST] + '\nfunction rowsC(ul) { ul.appendChild(el("li", { class: "pz-row" }, [el("span", { class: "pz-grip" })])); }\n'), rule_b, "`pageList`", PAGELIST)

    # (c)
    def test_c_a_rule_that_decides_by_the_surface(self):
        old = 'function trigable(q) { return coreOn("when") && '
        self.finds(plant(self.src, T + "editor/steps.js", old, old + "!E.dash && "), rule_c, "`trigable`", "decides by the surface")
        old = 'function coreOk(row) { '
        self.finds(plant(self.src, T + "views/lib/widgets/heads.js", old, old + 'if (E.dash) return false; '), rule_c, "`coreOk`")
        old = 'function figCan() { '
        self.finds(plant(self.src, T + "editor/figin.js", old, old + 'if (E.dash === true) return true; '), rule_c, "`figCan`")

    def test_c_a_second_rule_for_a_chart_s_own_filter(self):
        f = T + "views/lib/widgets/forms.js"
        self.finds(plant(self.src, f, None, self.src[f] + "\nfunction topOnly(def) { return def._top ? 1 : 0; }\n"), rule_c, "reads `_top`", "forms.js")
        f = T + "editor/drawing.js"
        self.finds(plant(self.src, f, None, self.src[f] + "\nfunction slideOwn(q) { if (!E.dash) q.kpi._top = 1; }\n"), rule_c, "sets `_top`", "drawing.js")

    # the guard's limits, taught in step AF-H (audit finding F11): each found the moment it is planted
    def test_c_the_other_surface_tests(self):
        old = 'function trigable(q) { return coreOn("when") && '
        self.finds(plant(self.src, T + "editor/steps.js", old, old + "!q.tile && "), rule_c, "`trigable`", "`!q.tile`")
        old = 'function lkCan() { return '
        self.finds(plant(self.src, T + "editor/looks.js", old, old + "E.dt ? false : "), rule_c, "`lkCan`", "E.dt ? false :")
        self.finds(plant(self.src, T + "editor/looks.js", old, "function lkCan() { if (lkTiles()) return false; return "), rule_c, "`lkCan`", "lkTiles()")
        old = 'function spOn() { '
        self.finds(plant(self.src, T + "editor/spotstep.js", old, old + "if (sgDash()) return false; "), rule_c, "`spOn`", "sgDash()")
        f = T + "views/lib/widgets/chead.js"
        self.finds(plant(self.src, f, None, self.src[f] + '\nfunction dotsOk(t) { return !(t.where === "dash") && coreOk("collect"); }\n'), rule_c, "`dotsOk`")

    def test_c_a_deny_with_no_question_to_the_table(self):
        # a capability's rule by its name that denies by the surface, asking the table one call away or not at all (`acts`, `blkCan`)
        f = T + "editor/motion.js"
        self.finds(plant(self.src, f, None, self.src[f] + "\nfunction glowCan(q) { return !!q && !E.dash && moFits(q); }\n"), rule_c, "`glowCan`", "is a capability's rule")
        self.finds(plant(self.src, f, None, self.src[f] + "\nfunction tiltOn(q) { return !q.tile; }\n"), rule_c, "`tiltOn`")

    def test_c_the_mode_read_as_the_surface(self):
        f = T + "editor/looks.js"
        self.finds(plant(self.src, f, None, self.src[f] + '\nfunction lkHere() { return P.core.allowed("look", E.mode === "slide" ? "slides" : "dashboards"); }\n'), rule_c, "E.mode", "true on a dashboard")

    def test_a_core_ok_asked_for_one_surface(self):
        f = ONCE["coreOk"]
        old = 'C0.allowed(row, LENS ? "slides" : "dashboards")'
        self.finds(plant(self.src, f, old, 'C0.allowed(row, "dashboards")'), rule_a, "`coreOk` asks the table for dashboards whatever")

    def test_b_a_card_made_by_two_makers(self):
        f = T + "editor/dashpanel.js"
        self.finds(plant(self.src, f, "function tileCards(A) {", 'function tileCards(A) { var X9 = { id: "stepc", title: "The step\'s colour", rows: [] };'), rule_b, "dashpanel.js makes the card `stepc`", "steps.js")

    def test_b_a_tile_s_card_made_outside_the_dashboard_s_files(self):
        f = T + "editor/window.js"
        self.finds(plant(self.src, f, "    function wnTileGet(k) {", '    function wnTileSec(A) { return { id: "shwin", title: "Window", rows: [] }; }\n    function wnTileGet(k) {'), rule_b, "window.js makes the card `shwin`", "wnSec")

    def test_b_a_step_s_view_walked_twice(self):
        f = T + "views/lib/widgets/kpi.js"
        self.finds(plant(self.src, f, "  function stepViewGo(at) {", "  function stepViewGo(at) { var was = PORTAL.canvas.markSizes(GRID);"), rule_b, "kpi.js", "viewWalk")

    def test_b_a_second_allowance_table(self):
        f = T + "editor/motion.js"
        self.finds(plant(self.src, f, None, self.src[f] + '\nfunction moHere(row, s) { return row !== "motion" || s === "slides"; }\n'), rule_b, "motion.js", "by a surface of its own")

    def test_e_a_theme_rail_the_canvas_does_not_hold(self):
        self.finds(row_set(self.src, "blk", at=["slide", "theme", "dash"]), rule_ef, "`blk`", "a theme's rail")

    def test_f_a_switch_that_starts_off_where_it_is_none(self):
        self.finds(row_set(self.src, "logo", offAt=["dashboards"]), rule_ef, "`logo`", "starts off on `dashboards`")
        self.finds(row_set(self.src, "chead", offAt=["moon"]), rule_ef, "`chead`", "`moon`")

    # (g) the third surface, Data (step DA0)
    def test_g_a_state_on_data_that_is_none_of_the_three(self):
        self.finds(row_set(self.src, "chart", data="later"), rule_g, "`chart`", "`later`")
        self.finds(row_set(self.src, "up", data="held:DA3"), rule_g, "`up`", "`held:DA3`")
        self.finds(row_set(self.src, "text", data="later:OL-3"), rule_g, "`text`", "for data")
        self.assertEqual(rule_g(row_set(self.src, "text", data="none"), self.al), [])
        self.assertEqual(rule_g(row_set(self.src, "chart", data=None), self.al), [], "a row that names no state on data has none there")
        self.assertEqual(rule_ef(row_set(self.src, "chart", data=None), self.al), [], "a dash on data needs no entry of the allow-list")

    def test_g_a_switch_that_starts_off_on_data_where_it_is_not_on(self):
        # (since step DA3c2 Upload a file is `on` for data, a row said Later is planted)
        self.finds(row_set(self.src, "collect", data="later:DA9", offAt=["data"]), rule_g, "`collect`", "starts off on `data`")
        self.finds(row_set(self.src, "text", offAt=["data"]), rule_g, "`text`", "starts off on `data`")
        self.assertEqual(rule_ef(row_set(self.src, "collect", data="later:DA9", offAt=["data"]), self.al), [], "(f) leaves the third surface to (g)")

    def test_g_a_row_on_for_data_nobody_asks_there(self):
        self.finds(row_set(self.src, "collect", data="on"), rule_g, "`collect`", "a switch that does nothing")
        asked_there = plant(row_set(self.src, "collect", data="on", offAt=["data"]), T + "bringin.js", "function ", 'function daAsk() { return P.core.allowed("collect", "data"); }\nfunction ', 1)
        # the three ways to bring data in are `on` for data and asked there by the data source's page (step DA3c2): unasked, each is found
        for way in ("up", "fold", "drive"):
            self.finds(plant(self.src, T + "views/data.js", 'CO.allowed("%s", "data")' % way, "true"), rule_g, "`%s`" % way, "a switch that does nothing")
        self.assertEqual(rule_g(asked_there, self.al), [], "asked on data, a row on there (also one that starts off there) passes")

    # (d)
    def test_d_a_drawer_twice(self):
        self.finds(plant(self.src, T + "editor/dash.js", None, self.src[T + "editor/dash.js"] + "\nfunction thingTile(t) { return null; }\n"), rule_d, "`thingTile`", "2 time(s)")
        f = T + "canvas/tables.js"      # a second scope of a table's rules, back in the canvas (step TE1a)
        self.finds(plant(self.src, f, None, self.src[f] + "\nfunction tableRules() { return {}; }\n"), rule_d, "`tableRules`", "2 time(s)")
        self.finds(plant(self.src, T + "editor/dashpanel.js", "function dashPanel() {", "function paneSecs(S) { return []; }\n    function dashPanel() {"), rule_d, "`paneSecs`")
        self.finds(plant(self.src, T + "views/lib/slidedraw.js", None, "var DRAW = { text: function () {}, shape: function () {} };\n"), rule_d, "table of drawers")

    def test_d_a_chart_drawn_outside_the_engine(self):
        mine = 'function slideChart(d, form) { if (form === "columns") return 1; if (form === "bars") return 2; if (form === "pie") return 3; }\n'
        self.finds(plant(self.src, T + "editor/slidechart.js", None, mine), rule_d, "tells the chart forms apart", "slidechart.js")
        self.finds(plant(self.src, T + "present/charts.js", None, "var F = { columns: function () {}, ring: function () {}, treemap: function () {} };\n"), rule_d, "tells the chart forms apart")

    def test_d_a_fifth_page_with_its_own_drawings(self):
        self.finds(plant(self.src, T + "views/sheet.js", None, self.src[T + "views/sheet.js"] + '\nfunction mine(K) { return K.board([{ id: "p-own", name: "Mine", draw: function () { return null; } }]); }\n'), rule_d, "hands its own drawings", "sheet.js")
        self.finds(plant(self.src, T + "views/sheet.js", None, self.src[T + "views/sheet.js"] + '\nvar K2 = PORTAL.kpiHost.block({ key: "x" });\n'), rule_d, "sheet.js")

    # (e) and (f)
    def test_f_a_row_that_is_no_switch(self):
        self.finds(row_set(self.src, "up", dashboards="held:OL-4"), rule_ef, "`up`", "`held:OL-4`")
        self.finds(row_set(self.src, "look", dashboards="later:OL-3"), rule_ef, "`look`", "for dashboards")
        self.finds(row_set(self.src, "filt", slides="none"), rule_ef, "`filt`", "for slides")
        self.finds(row_set(self.src, "logo", slides="none"), rule_ef, "`logo`", "for slides")
        self.finds(row_set(self.src, "sections", dashboards="later"), rule_ef, "`sections`")
        self.finds(row_set(self.src, "dashname", slides="none"), rule_ef, "`dashname`", "for slides")      # found on main, mended in step OL-6

    def test_e_a_tool_built_for_one_surface(self):
        self.finds(row_set(self.src, "ctl", at=["slide"]), rule_ef, "`ctl`", "dash's rail")
        self.finds(row_set(self.src, "icon", at=["dash"]), rule_ef, "`icon`", "slide's rail")

    # the allow-list
    def test_the_viewer_alone_is_let_stand(self):
        # the downloaded file's viewer is found the moment its entry is taken out; a copy of it under another name is found with it in
        less = allow({"entries": [e for e in self.raw["entries"] if e["id"] != "viewer"]})
        self.finds(self.src, rule_d, "viewer.js", al=less)
        self.finds(plant(self.src, T + "viewer2.js", None, self.src[T + "viewer.js"]), found, "viewer2.js")

    def test_each_entry_excuses_one_thing(self):
        for gone, rule, words in (("logo-dashboards", rule_ef, ("`logo`",)), ("sections-dashboards", rule_ef, ("`sections`",)),
                                  ("slide-filters", rule_c, ("`flCan`",)), ("slide-filters", rule_c, ("`pfCan`",)), ("colour-kept", rule_c, ("`stripOwn`",)),
                                  ("tile-cards", rule_b, ("`size`",)), ("theme-rail", rule_ef, ("`steps`",)), ("chead-alone", rule_b, ("chead.js",))):
            less = allow({"entries": [e for e in self.raw["entries"] if e["id"] != gone]})
            self.finds(self.src, rule, *words, al=less)
        more = copy.deepcopy(self.raw)
        more["entries"].append({"id": "mine", "row": "up", "surface": "slides", "state": "none", "by": "nobody", "why": "x" * 50})
        self.assertNotEqual(sorted(e["id"] for e in more["entries"]), sorted(ALLOWED))
        self.assertIn("mine", unused(self.src, more))


if __name__ == "__main__":
    unittest.main()
