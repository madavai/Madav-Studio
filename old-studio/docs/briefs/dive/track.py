"""The owner's tracker: one workbook and one page from the one list (the owner, 24 December 2026: "Can I have one detailed workbook on all of
these points, and we keep a status track of it?"). Not part of the app: the coordinator runs it at every merge and every hand check.
Made from tests/points.json (every point, with every fault a hand check found) and track.json beside this file; nothing is typed into the
workbook or the page. It needs openpyxl, and an office program's `soffice` where the counts are to stand in the file already worked out.

    python3 docs/briefs/dive/track.py <folder>   -> <folder>/madav-points.xlsx, <folder>/index.html
"""
import base64
import json
import os
import re
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(HERE)))
sys.path.insert(0, os.path.join(ROOT, "tools"))
import pointsrule as rule      # where a point stands is worked out there alone (step LS1)

AREA = rule.AREA
# the words of a status, in the order a point goes through them, with its colour
SAYS = [("done", "Done", "1C8750"), ("agreed", "Approved by you", "14663C"), ("link", "On your link, part still open", "6FB58E"), ("pass", "Passed, on your link next", "3D9FA0"), ("check", "Being checked by hand", "0579B3"), ("back", "Sent back, being mended", "D95926"),
        ("build", "Being built", "06AEFE"), ("next", "Next in line", "9680EB"), ("open", "Not started", "C98500"), ("out", "Dropped by you", "D8D3C8")]
# the four sections of the page and of the workbook (the owner, 26 December 2026, observation 560: "I just want: Done, Work in progress, Next steps, Not part of the scope")
FOUR = [("done", "Done", "1C8750"), ("now", "Work in progress", "06AEFE"), ("next", "Next steps", "C98500"), ("off", "Not part of the scope", "8A8F98")]
FOUR_OF = dict(done="done", agreed="done", check="now", back="now", build="now", **{"pass": "now"}, link="next", next="next", open="next", out="off")
WORD = {k: w for k, w, c in FOUR}


def places():
    """Where each point stands in the one plan (plan.json beside this file): the round, the step, its turn, and whether the round waits as rare (observation 559)."""
    at, f = {}, os.path.join(HERE, "plan.json")
    if os.path.exists(f):
        with open(f, encoding="utf-8") as p:
            rounds = json.load(p)["rounds"]
        for n, r in enumerate(rounds, 1):
            for s in r["steps"]:
                for i in s["points"].split():
                    at.setdefault(i, ("%d. %s" % (n, r["name"]), s["name"], len(at), bool(r.get("rare"))))
    return at


def plan():
    """What the plan says of itself (plan.json): that it holds (observation 562), and the owner's priority of each round."""
    f, K = os.path.join(HERE, "plan.json"), {}
    if os.path.exists(f):
        with open(f, encoding="utf-8") as p:
            K = json.load(p)
    first = {n: "%s: %s" % (a, b[:1].lower() + b[1:]) for a, b, ns in K.get("phases", []) for n in ns}
    return dict(force=K.get("force", ""), first={"%d. %s" % (n, r["name"]): first.get(n, "") for n, r in enumerate(K.get("rounds", []), 1)})


def load():
    try:
        T, K = rule.both(ROOT)
        at = rule.where(T, K)
    except rule.Fault as e:
        raise SystemExit(str(e))
    tries, rows, at_plan = dict(K["try"]), [], places()
    for p in T["points"]:
        key, where = at[p["id"]]
        # what a person can use says how to look at it, in one or two lines (the owner, 24 December 2026)
        check = tries.pop(p["id"], "")
        if key in ("done", "agreed", "link") and not check:
            raise SystemExit(p["id"] + " says nowhere how to check it (\"try\" of track.json)")
        step = "%d. %s" % (p["step"], T["steps"][str(p["step"])]) if p.get("step") else ""
        team = {"slides": "Slides team", "data": "Data team"}.get(p.get("by"), "Data team" if p["id"][0] in "DCV" else "Slides team" if p["id"][0] == "P" else "")
        if key == "open" and not where:
            where = "Waits for step %d" % p["step"] if p.get("step") else "With the charts, one after another" if p["id"][0] == "C" else "With the small steps after the charts"
        round_, piece, turn, rare = at_plan.get(p["id"], ("", "", 0, False)) if key not in ("done", "agreed", "out") else ("", "", 0, False)
        four = "off" if rare and FOUR_OF[key] == "next" else FOUR_OF[key]
        if key == "open" and round_:
            where = "Waits for its turn in the plan"
        clean = lambda t: re.sub(r"\s+", " ", t or "").strip()
        # which charts a point of the charts speaks of, so that each is found by its name
        m, w = int(p["id"][1:]), p["what"]
        chart = [] if p["id"][0] != "C" else ["Every chart"] if m < 12 or m > 39 else [n.strip() for n in re.split("[;,]", re.sub(r"^A chart of its own: ", "", w).split(":")[0]) if n.strip()]
        rows.append(dict(chart=[n[0].upper() + n[1:] for n in chart], id=p["id"], area=AREA[p["id"][0]], step=step, what=clean(p["what"]), today=clean(p.get("today")), good=clean(p.get("good") or p.get("wanted")), often=(p.get("often") or "").capitalize(), team=team, st=key, four=four, round=round_, piece=piece, turn=turn, where=where, check=check, word=clean(p.get("word"))))
    if tries:
        raise SystemExit("not on the list: " + " ".join(tries))
    return rows, K


def book(rows, K, out):
    from openpyxl import Workbook
    from openpyxl.formatting.rule import CellIsRule, DataBarRule
    from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
    from openpyxl.utils import get_column_letter as L
    F = lambda **k: Font(name="Georgia", **k)
    fill = lambda c: PatternFill("solid", start_color=c, end_color=c)
    ink, soft, line = "26221A", "5C554A", Side(style="thin", color="E4DFD5")
    W = Workbook()

    def sheet(name, title, sub, heads, widths, data, wrap=True):
        s = W.create_sheet(name)
        s.sheet_view.showGridLines = False
        s["A1"], s["A2"] = title, sub
        s["A1"].font, s["A2"].font = F(size=18, color=ink), F(size=10.5, color=soft)
        s.row_dimensions[1].height = 30
        for j, (h, w) in enumerate(zip(heads, widths), 1):
            c = s.cell(4, j, h)
            c.font, c.fill, c.alignment = F(size=10.5, bold=True, color="FFFFFF"), fill("201F1C"), Alignment(vertical="center")
            s.column_dimensions[L(j)].width = w
        s.row_dimensions[4].height = 24
        for i, r in enumerate(data, 5):
            most = 1
            for j, v in enumerate(r, 1):
                c = s.cell(i, j, v)
                if isinstance(v, str):
                    c.data_type = "s"      # words that begin with = are words
                c.font, c.border, c.alignment = F(size=10.5, color=ink), Border(bottom=line), Alignment(vertical="top", wrap_text=wrap)
                if j == 1 and len(heads) == 14 or name == "All points" and j == 2:
                    c.alignment = Alignment(vertical="top", wrap_text=False)
                most = max(most, -(-len(str(v or "")) // max(1, int(widths[j - 1] * 0.98))))
            s.row_dimensions[i].height = 15 * most + 5
        s.freeze_panes = s.cell(5, 1)
        s.page_setup.orientation, s.page_setup.fitToWidth, s.page_setup.fitToHeight = "landscape", 1, 0
        s.sheet_properties.pageSetUpPr.fitToPage = True
        s.print_title_rows = "4:4"
        return s

    heads = ["No.", "Status", "How to check it yourself", "Area", "Which chart", "What you want to do", "How it was when found", "What good looks like", "How often", "Where it is now", "Old step, before your priority", "Who builds it", "Round of the plan", "Step of the plan"]
    data = [[r["id"], WORD[r["four"]], r["check"], r["area"], ", ".join(r["chart"]), r["what"], r["today"], r["good"], r["often"], r["where"], r["step"], r["team"], r["round"], r["piece"]] for r in rows]
    a = sheet("All points", "Every point", "One line a point. Filter by any heading. Nothing leaves this list without your word.", heads, [7, 34, 48, 20, 22, 42, 48, 48, 12, 34, 30, 15, 30, 40], data)
    last = 4 + len(data)
    a.auto_filter.ref = "A4:N%d" % last
    a.freeze_panes = "C5"
    for k, w, c in FOUR:
        a.conditional_formatting.add("B5:B%d" % last, CellIsRule(operator="equal", formula=['"%s"' % w], fill=fill(c), font=Font(color="FFFFFF", bold=True)))
    sheet("In work now", "Who builds what now", "Each piece is pressed by hand by someone who did not build it before it comes onto your link.", ["Piece", "What it brings", "Where it stands"], [24, 64, 64], K["work"])
    sheet("Decided for you", "Decided for you", "Where you did not answer I went on with my recommendation. Say a line and it changes.", ["When", "The question", "What I decided", "Why"], [16, 42, 62, 56], K["decided"])
    sheet("On your link", "What came onto your link", "Newest first.", ["When (UTC)", "Number", "What it is", "What to try"], [16, 10, 56, 62], K["merged"])
    s = W["Sheet"]
    s.title = "Overview"
    s.sheet_view.showGridLines = False
    s["A1"], s["A2"] = "Madav Studio: every point and where it stands", "As of " + K["asof"] + ". Every count reads the sheet All points."
    s["A1"].font, s["A2"].font = F(size=18, color=ink), F(size=10.5, color=soft)
    s.row_dimensions[1].height = 30
    areas = list(AREA.values())
    s.column_dimensions["A"].width = 38
    for j, h in enumerate(["Status"] + areas + ["All"], 1):
        c = s.cell(4, j, h)
        c.font, c.fill, c.alignment = F(size=10.5, bold=True, color="FFFFFF"), fill("201F1C"), Alignment(horizontal="left" if j == 1 else "right", vertical="center", wrap_text=True)
        if j > 1:
            s.column_dimensions[L(j)].width = 16
    s.row_dimensions[4].height = 32
    st, ar = "'All points'!$B$5:$B$%d" % last, "'All points'!$D$5:$D$%d" % last
    n = len(areas) + 2
    for i, (k, w, c) in enumerate(FOUR, 5):
        s.cell(i, 1, w).font = F(size=11, bold=True, color="FFFFFF")
        s.cell(i, 1).fill, s.cell(i, 1).alignment = fill(c), Alignment(vertical="center")
        for j in range(2, n):
            s.cell(i, j, "=COUNTIFS(%s,$A%d,%s,%s$4)" % (st, i, ar, L(j)))
        s.cell(i, n, "=SUM(B%d:%s%d)" % (i, L(n - 1), i))
        s.row_dimensions[i].height = 21
    end = 5 + len(FOUR)
    s.cell(end, 1, "All")
    for j in range(2, n + 1):
        s.cell(end, j, "=SUM(%s5:%s%d)" % (L(j), L(j), end - 1))
    s.cell(end + 2, 1, "Still to do")
    s.cell(end + 3, 1, "Done, of all")
    for j in range(2, n + 1):
        c = L(j)
        s.cell(end + 2, j, "=SUM(%s6:%s7)" % (c, c))
        s.cell(end + 3, j, '=IF(%s5+%s%d=0,0,%s5/(%s5+%s%d))' % (c, c, end + 2, c, c, c, end + 2)).number_format = "0%"
    for i in range(5, end + 4):
        for j in range(1, n + 1):
            c = s.cell(i, j)
            if j > 1:
                c.font, c.alignment = F(size=11, bold=i >= end or j == n, color=ink), Alignment(horizontal="right", vertical="center")
                if i <= end:
                    c.number_format = '#,##0;-#,##0;"–"'
            elif i >= end:
                c.font = F(size=11, bold=True, color=ink)
            if i != end + 1:
                c.border = Border(bottom=line, top=Side(style="thin", color=ink) if i == end else None)
    notes = ["How to read it", "A point is Done only when someone who did not build it pressed it by hand and followed it to its end: after Save and a reload, in charts, on slides, in the downloaded page.",
             "Next steps: what waits its turn, by the rounds of the plan. Where a part can be used already, the sheet says so under Where it is now.",
             "Not part of the scope: what is rare and waits for your word, and what you rejected. Neither is counted as still to do.",
             "What worked before this round and was pressed by hand is Done too; the sheet says so under Where it is now.",
             "When all is built, everything is pressed once more from nothing, every chart by hand."]
    for i, t in enumerate(notes, end + 5):
        s.cell(i, 1, t).font = F(size=11, bold=i == end + 5, color=ink if i == end + 5 else soft)
    s.page_setup.orientation, s.page_setup.fitToWidth, s.page_setup.fitToHeight = "landscape", 1, 0
    s.sheet_properties.pageSetUpPr.fitToPage = True
    W.save(out)


def page(rows, K, xlsx):
    data = json.dumps(dict(rows=rows, four=FOUR, **plan(), asof=K["asof"], areas=list(AREA.values())), ensure_ascii=False).replace("<", "\\u003c")
    with open(os.path.join(HERE, "track.html"), encoding="utf-8") as f:
        t = f.read()
    with open(xlsx, "rb") as f:
        whole = base64.b64encode(f.read()).decode()
    return t.replace("/*DATA*/null", data).replace("/*BOOK*/", whole)


if __name__ == "__main__":
    to = os.path.abspath(sys.argv[1])
    os.makedirs(to, exist_ok=True)
    rows, K = load()
    at = os.path.join(to, "madav-points.xlsx")
    book(rows, K, at)
    raw = os.path.join(to, "raw")
    os.makedirs(raw, exist_ok=True)
    try:      # the counts worked out in the file, for a phone's preview that works nothing out
        subprocess.run(["soffice", "--headless", "--convert-to", "xlsx", "--outdir", raw, at], check=True, capture_output=True, timeout=120)
        os.replace(os.path.join(raw, "madav-points.xlsx"), at)
    except (OSError, subprocess.SubprocessError) as e:
        print("counts not worked out in the file:", e)
    with open(os.path.join(to, "index.html"), "w", encoding="utf-8", newline="\n") as f:
        f.write(page(rows, K, at))
    n = {k: sum(r["st"] == k for r in rows) for k, w, c in SAYS}
    print(len(rows), n)
