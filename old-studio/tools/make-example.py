"""The example every browser gets: the fictional company's dashboards, How to and presentation, cleaned (step NV1).

    python3 tools/make-example.py <workspace-backup.json> [--out <file>]     default: sample/brenvo/example.json.gz
    python3 tools/make-example.py sample/brenvo/example.json.gz              the example itself, read again by the same rules

The input is the workspace document the fictional company's scripts leave after their last part (`sample/brenvo/build/
all-dashboards.js` ... `final`, Settings > Back up; `sample/brenvo/showcase/workspace-backup.json` on the branch
`claude/fictional-data`): everything made by clicks in the app, the rename to Brenvo and its design theme included. This script
changes no figure and no look; it only leaves out what is not the example's, by fixed rules, so the same backup always gives
the same example (the owner, 20 December 2026: "This is only for testing temporarily... Make it default available on the app"):

  - what belongs to the browser that made it: its activity (a line named the first company), its text size, face and tour
    settings, the mark that the build's sample theme was given;
  - what no page shows any more: an arrangement and its figures whose dashboard was deleted;
  - what left the code (steps CL6, CL7, FX21 and NW1, the owner's observations 477, 478, 488 and 489: Save as with the template it kept, Needs attention with everything about
    out of range, health, the weather of the business, Tell it as a story, Follow one thing, Review, Read it to me, two ways of the lens): the part `alerts`, a dashboard's
    weather, a chart's amber and green, the text tiles that explain what is gone (`GONE`: the tiles after one close up) and the
    words that name it in a note, a title or a text (`WORDS`, each an exact piece and what stands in its place; a sentence taken
    out leaves a whole text). Beside them only the names below are changed;
  - the steps a note names are the app's of today (step BU1; the window of step AC1, the option rows of step EN7): `WORDS`, and for a
    chart's cards `NAMES`, each old name of a row and the row's own (the walk's block "The example's notes" holds each against the app);
    a row that moved to another card is an exact piece of `WORDS` (step WK-A: a Big figure's goal, a pivot table's own cards);
  - what left with the portal's own Budget (step BU1, observation 485): the budget that was brought in, and each chart set against it (the
    tiles after one close up). Where one alone showed a choice of its form that stays (`STAND`), a chart of the same form stands in its
    place and shows it, a Target typed where the form takes one;
  - the rows of a dashboard's tabs are filled (step FX29): `sample/brenvo/build/rows.json` names each row's tiles with their widths, in the
    order they read (the figures of the year, the comparison, the detail); a tile nobody wrote in leaves, no other tile does. The tiles
    of Finance by department are described by the template it was made from: its trend stands beside its figure;
  - and one value is written out: each slide of the example names the theme it wears (the backup's default), so the presentation
    keeps wearing it beside a browser's own default theme (`PORTAL.workspace.add` adds the theme as one of the list).

It refuses a backup that still names the company's old name. The result is written compressed (gzip, no name and no time in it, so the
same backup always gives the same bytes; about 6.5 MB for 26 MB of values: one file at the web address stays under its host's 25 MB).
The build copies those bytes as they are (`site/example/brenvo.json.gz`); the app fetches them, unpacks them in the browser and adds
the example once per browser (`templates/shell/example.js`). Standard library only.
"""
import argparse
import gzip
import io
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "sample" / "brenvo" / "example.json.gz"
ROWS = ROOT / "sample" / "brenvo" / "build" / "rows.json"
BARE = ("id", "type", "form", "kind", "m", "sort", "size", "tab", "at", "as0")      # what a text tile holds before anything is written in it
OLD = re.compile(r"(?i)norvelo")                                          # the name the owner left on 19 December 2026
DROP = ("activity", "settings")                                          # the browser's own, never the example's
DROP_MORE = ("portal.sample", "portal.trail", "portal-prefs", "portal-theme", "portal.tour")
GONE = ("The weather of the business.", "Follow one thing.", "Review with comments.", "Tell it as a story.", "Read it to me.", "Save as…")   # a text tile that begins so
WORDS = (                                                                 # in this order; an exact piece, and what stands in its place
    ("Alerts, sliders, words", "About this data, sliders and words"),
    ("Needs attention: the triangle on the top bar counts the tiles off their target, their limit or their amber and green; it also "
     "holds About this data, the meaning of every measure and grouping.",
     "About this data on the top bar holds the meaning of every measure and grouping."),
    ("opens Needs attention to see which tiles are off target;", "opens About this data to see what a measure means;"),
    (" Amber and green say when it slips.", ""),
    (", amber and green marking the weaker,", ""),
    (", amber and green marking channels below their mark", ""),
    ("Shows: amber and green. ", ""),
    (" with amber and green", ""),
    ("amber and green, ", ""),
    (", amber and green", ""),
    (", amber/green", ""),
    ("Amber, Green, ", ""),
    ("; Targets and colours: Amber, Green", ""),
    (", what is out of range", ""),
    # step FX21 (observation 488): the lens has two ways, a dashboard's own tools stand on its title's row
    # step BU1: the lens has one way, a year before, and is one press
    ("draws the chart under it as a table, against the year before or the budget; its rim says which.", "draws the chart under it for the year before."),
    ("draws the chart under it for the year before or against the budget; its rim says which.", "draws the chart under it for the year before."),
    (" > As a table (or another way);", ";"),
    (" > A year before (or Against the budget);", ";"),
    ("Edit (the pencil on the top bar)", "Edit (the pencil on the title's row)"),
    ("the layers icon on the top bar", "the layers icon on the title's row"),
    ("About this data on the top bar", "About this data on the title's row"),
    ("Download on the top bar", "Download on the title's row"),
    ("The screen icon on the top bar presents the page; the frame icon shows it full screen.", "The screen icon on the title's row presents the page; the frame icon on the top bar shows it full screen."),
    ("the eye list on the top bar", "the eye list on the title's row"),
    ("Present on the top bar", "Present on the title's row"),
    # step BU1: a chart is added by the one window of step AC1
    ("A new chart > Place the chart; the form chosen in the gallery, then each row.", "Create a chart; its data source, its form and each row chosen, then Add to the dashboard."),
    ("A new chart >", "Create a chart >"),
    ("Every How starts at Edit > Chart; to change", "Every How starts at Edit > Chart, and a chart's data source is chosen before its form; to change"),
    ("Edit > Chart > Production,", "Edit > Chart > Add an existing chart > Production,"),
    ("(the right pane's head) > Channel > Put", "(the right pane's head) > Create a chart > its data source > Ring > Grouped by: Channel > Put"),
    (", centred: a title only, as the window has no row for its words (for words, use Text on the insert bar).", ", centred, its title alone; its words go in the card Text."),
    ("Text; then Numbers and dates: Text stands.", "Text; then Look: Text stands."),
    ("A board to decide at: on;", "Cards moved between columns, the total following: on;"),
    ("What if: Targets and colours > What if > Yes, then", "What if: Targets and colours > What if: sliders on the tile > on, then"),
    ("Targets and colours > In words > Yes.", "Targets and colours > Say it in words > on."),
    ("Motion > + > Slider.", "Motion > Driven by: Slider."),
    (", the lines behind it. The page:", ", the records behind it. The page:"),
    # step WK-A (the full walk's fault A5, point F355): rows these charts' cards no longer have. A Big figure's target stands in its card Goal
    # (step GF1); a pivot table's fields are laid in its own cards, where one in hand says how it shows and how many it keeps (step PT1)
    ("Decimals; Targets and colours: Target or limit, Say it in words.", "Decimals; Goal: The goal; Targets and colours: Say it in words."),
    ("Pivot table > Grouped by: By; then Grouped by: Split into columns by; Numbers and dates: Show figures as, Highlight, Figures as, Text stands, Figures stand.",
     "Pivot table; then Fields; Where they stand; The part in hand: Show it as; Numbers and dates: Highlight, Figures as, Text stands, Figures stand."),
    ("Pivot table > Grouped by: By; then Filters of its own; Grouped by: Split into columns by, Largest only; Numbers and dates: Months as, Highlight, Show figures as.",
     "Pivot table; then Fields; Where they stand; Filters of its own; The part in hand: Keep, Show it as; Numbers and dates: Months as, Highlight."),
    ("Pivot table > Grouped by: By; then Grouped by; What it counts; Numbers and dates.", "Pivot table; then Where they stand; Grouped by; What it counts; Numbers and dates."),      # no longer than it was: a note holds 400 letters
)
# a card of a chart's panel -> a row as a note named it -> the row's name; by its form where the forms differ (step BU1)
NAMES = {
    "Grouped by": {"1": "By", "2": {"funnel": "By", "": "By, Then by"}, "Deeper": "Go deeper by a click", "Rank": "Number each by its rank",
                   "Split into colours by": {"table": "Split into columns by", "pivot": "Split into columns by", "heat": "Split into columns by", "": "Split into colours by"}},
    "Labels, legend and scale": {"Figures": "Figures on the chart", "Gridlines": "Gridlines across the chart"},
    "Targets and colours": {"In words": "Say it in words", "What if": "What if: sliders on the tile", "two sliders": "First slider, Second slider",
                            "Target or limit": {"gauge": "Target", "bullet": "Target", "": "Target or limit"}},
    "What it counts": {"the second measure": {"combo": "The line shows", "": "Across the chart"}},
}


# step BU1: a chart set against the Budget by its title -> what stands in its place, of the same form, where it alone showed a choice that stays
STAND = {
    "Bars against budget": {"id": "bu1bars", "title": "Bars by month", "memo": "When to use it: The months laid sideways, so each one's revenue reads in "
        "one line. Shows: 2026 revenue by month, in millions. How: Create a chart > Bars > Grouped by: By; then Filters of its own; Numbers and dates: "
        "Figures as, Months as."},
    "Area against budget": {"id": "bu1area", "title": "Area with a target and a trend", "memo": "When to use it: The year's revenue volume against a "
        "target typed by hand, as a filled area. Shows: a trend, a target, gridlines, a fitted scale. How: Create a chart > Area > Grouped by: By; then "
        "Filters of its own; Targets and colours: Trend, Target or limit; Labels, legend and scale: Gridlines across the chart, Scale; Numbers and dates: Figures as, Months as."},
    "Table against budget": {"id": "bu1table", "title": "Table by month, in millions", "memo": "When to use it: The finance lead wants the months under "
        "each other for the minutes. Shows: 2026 revenue by month, in millions, with each month's share. How: Create a chart > Table > Grouped by: By; "
        "then Filters of its own; Numbers and dates: Figures as, Months as."},
    "Trend against budget": {"id": "bu1trend", "title": "Trend of the year, in words", "memo": "When to use it: The finance lead wants the year's "
        "revenue and its path in one small tile; In words reads it out for the board. Shows: 2026 revenue and its months, millions, In words, 3D. "
        "How: Create a chart > Figure and trend; then Filters of its own; Numbers and dates; Targets and colours; Look."},
    "Bullet against budget": {"id": "bu1bullet", "title": "Bullet against the plan", "target": 150000000, "memo": "When to use it: One bar for the "
        "year's revenue against the plan of 150 million: the compact check for a crowded page. Shows: 2026 revenue against a typed target, millions, "
        "3D. How: Create a chart > Bullet; then Filters of its own; Numbers and dates: Figures as; Targets and colours: Target; Look: Look."},
}


def stands(it):
    """A chart set against the Budget: what stands in its place, or None; any other tile as it is."""
    return it if it.get("vs") != "budget" else dict(it, vs="", **STAND[it["title"]]) if it.get("title") in STAND else None


def says(it):
    """A text tile's first paragraph."""
    ps = (it.get("ob") or {}).get("paras") if isinstance(it.get("ob"), dict) else None
    return (ps[0].get("t") or "") if ps and isinstance(ps[0], dict) else ""


def reword(o):
    """Every text under `o` by `WORDS`; a chart's amber and green, and its two values of the Budget, are let go."""
    if isinstance(o, list):
        return [reword(x) for x in o]
    if isinstance(o, dict):
        return {k: reword(x) for k, x in o.items() if k not in (("amber", "green", "vs", "vsup") if "form" in o else ("amber", "green"))}
    if isinstance(o, str):
        for a, b in WORDS:
            o = o.replace(a, b)
    return o


def named(memo, form):
    """The rows a chart's note names after "How:", by the names the panel gives them (`NAMES`)."""
    def row(card, k):
        now = NAMES[card].get(k, k)
        return now.get(form, now[""]) if isinstance(now, dict) else now
    head, how, steps = memo.partition("How: ")
    return head + how + re.sub("(%s): ([^;.>]+)" % "|".join(NAMES), lambda m: m[1] + ": " + ", ".join(row(m[1], k) for k in m[2].split(", ")), steps)


def rows(d):
    """The tiles of a tab in the rows of `rows.json`, in every saved view of the dashboard; a tile the file does not name stays, after them."""
    of = {"page-" + p["id"]: p["title"] for p in d.get("pages") or []}
    plan = json.loads(ROWS.read_text(encoding="utf-8"))
    for key, arr in (d.get("arrangements") or {}).items():
        tabs = plan.get(of.get(key)) or {}
        for v in arr.get("views") or []:
            v["items"] = [it for it in v.get("items") or [] if it.get("form") != "text" or any(x for k, x in it.items() if k not in BARE)]
            for tab, lines in tabs.items():
                put = {i: (n, w) for n, (i, w) in enumerate((row[k], row[k + 1]) for row in lines for k in range(0, len(row), 2))}
                mine = [it for it in v["items"] if (it.get("tab") or "") == tab]
                for it in mine:
                    if it["id"] in put:
                        it["size"] = "w%d" % put[it["id"]][1]
                        it.pop("at", None)                            # its place is its row's again
                mine.sort(key=lambda it: put.get(it["id"], (len(put),))[0])
                turn = iter(mine)
                v["items"] = [next(turn) if (it.get("tab") or "") == tab else it for it in v["items"]]
    for key, r in (d.get("datasets") or {}).items():
        tiles = ((r.get("data") or {}).get("tpl") or {}).get("tiles")
        if tiles:                                                     # a figure, then the trend that fills its row
            tiles.sort(key=lambda t: {"figure": 0, "trend": 1}.get(t.get("form"), 2))
            for t in tiles:
                if t.get("form") == "trend":
                    t["w"] = 8
    return d


def calm(d):
    """What left the code leaves the example (steps CL6, CL7, FX21, NW1 and BU1)."""
    d.pop("alerts", None)
    (d.get("datasets") or {}).pop("budget", None)
    d["templates"] = [t for t in d.get("templates") or [] if t.get("for") != "dashboard"]      # step NW1: a dashboard has no templates
    if not d["templates"]:
        d.pop("templates")
    ideas = json.loads((d.get("more") or {}).get("portal.ideas") or "{}")
    for key, arr in (d.get("arrangements") or {}).items():
        for v in arr.get("views") or []:
            gone = {it["id"] for it in v.get("items") or [] if says(it).startswith(GONE) or it.get("vs") == "budget"}
            v["items"] = [it for it in map(stands, v.get("items") or []) if it and it["id"] not in gone]
            mv = v.get("mv") or {}
            mv.pop("wx", None)
            for look in (mv.get("looks") or {}).get("list") or []:
                if look.get("at"):
                    look["at"] = {k: x for k, x in look["at"].items() if k not in gone}
            for it in v["items"]:
                cut = it.get("title") == says(it)[:80]               # a text tile is named by the start of its text
                it.update(reword(it))
                if it.get("memo"):
                    it["memo"] = named(it["memo"], it.get("form"))
                for k in ("amber", "green", "vs", "vsup"):
                    it.pop(k, None)
                if cut:
                    it["title"] = says(it)[:80]
            for k in gone:
                (ideas.get("dash:" + key) or {}).pop(k, None)
    for part in ("canvas", "slides"):
        if part in d:
            d[part] = reword(d[part])
    if ideas:
        d["more"]["portal.ideas"] = json.dumps(ideas, ensure_ascii=False, separators=(",", ":"))
    return d


def make(doc):
    if not isinstance(doc, dict) or doc.get("kind") != "portal.workspace":
        raise SystemExit("not a workspace document (Settings > Back up)")
    d = json.loads(json.dumps(doc))
    for k in DROP:
        d.pop(k, None)
    d["more"] = {k: v for k, v in (d.get("more") or {}).items() if k not in DROP_MORE}
    pages = {p["id"] for p in d.get("pages") or [] if isinstance(p, dict) and p.get("id")}
    for part in ("arrangements", "measures"):
        d[part] = {k: v for k, v in (d.get(part) or {}).items() if not k.startswith("page-") or k[5:] in pages}
    d["datasets"] = {k: v for k, v in (d.get("datasets") or {}).items() if not k.startswith("page:") or k[5:] in pages}
    th = (d.get("themes") or {}).get("def")
    for s in d.get("slides") or []:
        if isinstance(s, dict) and th and not s.get("theme"):
            s["theme"] = th
    calm(d)
    rows(d)
    d["app"] = "Madav Studio"
    if OLD.search(json.dumps(d, ensure_ascii=False)):
        raise SystemExit("the backup still names the old name: rename it in the app first (sample/brenvo/build/rename.js)")
    return d


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("backup")
    ap.add_argument("--out", default=str(OUT))
    a = ap.parse_args(argv)
    raw = Path(a.backup).read_bytes()
    d = make(json.loads((gzip.decompress(raw) if raw[:2] == b"\x1f\x8b" else raw).decode("utf-8")))
    out = Path(a.out)
    out.parent.mkdir(parents=True, exist_ok=True)
    b = io.BytesIO()
    with gzip.GzipFile(filename="", mode="wb", fileobj=b, mtime=0, compresslevel=9) as g:
        g.write((json.dumps(d, ensure_ascii=False, separators=(",", ":")) + "\n").encode("utf-8"))
    out.write_bytes(b.getvalue())
    print("Wrote %s (%d KB): %d dashboards, %d presentation(s)" % (out, out.stat().st_size // 1024, len(d.get("pages") or []), len(d.get("decks") or [])))


if __name__ == "__main__":
    sys.exit(main())
