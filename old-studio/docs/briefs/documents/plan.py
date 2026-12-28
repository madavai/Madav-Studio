"""The plan of Documents: docs/briefs/documents/plan.json (rounds, steps, one point for each thing people do in a word processor) made into
docs/documents-plan.md and the owner's page docs/briefs/mocks/documents.html (page.html with the plan and the sample figures in it). It fails
when a point stands in no step. Not part of the app.

    python3 docs/briefs/documents/plan.py
"""
import json
import os

HERE = os.path.dirname(os.path.abspath(__file__))
DOCS = os.path.dirname(os.path.dirname(HERE))
SAYS = {"there": "there already", "grow": "has to grow", "new": "new", "shared": "comes with the slides' round", "out": "left out"}


def read(name):
    with open(os.path.join(HERE, name), encoding="utf-8") as f:
        return f.read()


def write(path, text):
    with open(os.path.join(DOCS, path), "w", encoding="utf-8", newline="\n") as f:
        f.write(text)


def waves(steps):
    """The steps that can go on at the same time: a step stands after the last of those it needs."""
    by = {s["k"]: s for s in steps}

    def deep(k, seen=()):
        if k in seen:
            raise SystemExit("steps wait for each other: " + k)
        return 1 + max([deep(n, seen + (k,)) for n in by[k]["needs"]] or [0])
    return {k: deep(k) for k in by}


def cards(c):
    out = ["## The cards of the right panel", "", "What is chosen decides the cards, as on a slide. The cards of today are named as in `docs/briefs/PN1-list.md`.", "",
           "| Chosen | Its cards, there today and used as they are | Step |", "|---|---|---|"] + ["| %s | %s | %s |" % tuple(x) for x in c["there"]]
    out += ["", "| New card | What it holds | Step |", "|---|---|---|"] + ["| **%s** | %s | %s |" % tuple(x) for x in c["new"]]
    return out + ["", "**Not in Documents**: " + c["none"], ""]


def main():
    plan = json.loads(read("plan.json"))
    steps = [s for r in plan["rounds"] for s in r["steps"]]
    keys = [s["k"] for s in steps]
    lost = [p["id"] for p in plan["points"] if (p["kind"] in ("there", "grow", "new")) != (p["step"] in keys)]
    lost += [s["k"] + " needs " + n for s in steps for n in s["needs"] if n not in keys]
    if lost:
        raise SystemExit("in no step, or in one though it is not built: " + " ".join(lost))
    at = waves(steps)
    for s in steps:
        s["wave"] = at[s["k"]]
    small = json.dumps(plan, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
    write("briefs/mocks/documents.html", read("page.html").replace("/*FIGURES*/null", read("figures.json").strip()).replace("/*PLAN*/null", small))
    count = {k: sum(p["kind"] == k for p in plan["points"]) for k in SAYS}
    now = [s for r in plan["rounds"] if r["name"] != "Later" for s in r["steps"]]
    out = ["# The plan of Documents", "",
           "Made by `docs/briefs/documents/plan.py` from `plan.json` and `design.md` beside it; never typed here. %s. **Approved by the owner on 25 December 2026, not started, nothing is built**; what he asked and" % plan["asof"],
           "decided: `docs/boards/8-living-documents.md`. The page with the mock: `docs/briefs/mocks/documents.html`. Every worker begins with `docs/briefs/documents/WORKER.md`.", "",
           "%d steps now, each one worker session, and %d for later. %d things people do in a word processor: %s." % (len(now), len(steps) - len(now), len(plan["points"]), ", ".join("%d %s" % (count[k], SAYS[k]) for k in SAYS)), "",
           read("design.md").rstrip("\n"), "", *cards(plan["cards"]), "## What can go on at the same time", "", "| After | Steps |", "|---|---|"]
    for w in range(1, max(at.values()) + 1):
        out.append("| %s | %s |" % ("the start" if w == 1 else "group %d" % (w - 1), ", ".join("%s %s" % (s["k"], s["name"]) for s in now if s["wave"] == w)))
    out.append("")
    for i, r in enumerate(plan["rounds"], 1):
        out += ["## Round %d. %s" % (i, r["name"]), "", r["why"], ""]
        for s in r["steps"]:
            mine = [p for p in plan["points"] if p["step"] == s["k"]]
            out += ["### %s. %s" % (s["k"], s["name"]), "", "- **What the owner gets**: " + s["see"], "- **What good looks like**: " + s["good"]]
            out += ["- **Uses, never builds again**: " + "; ".join(s["uses"]) + "."] if s["uses"] else []
            out += ["- **The work, in this order**:"] + ["  %d. %s." % (j, t) for j, t in enumerate(s["do"], 1)] if s["do"] else []
            out += ["- **Not in this session**: " + s["no"] + "."] if s["no"] else []
            out += ["- **Files**: " + ", ".join("`%s`%s" % (f.split(" (")[0], " (" + f.split(" (", 1)[1] if " (" in f else "") for f in s["files"]) + "."] if s["files"] else []
            out += ["- **Its check**: " + s["check"] + "."] if s["check"] else []
            out += ["- **Needs**: %s. **Size**: %s." % (", ".join(s["needs"]) or "nothing", {"S": "small", "M": "medium", "L": "large"}[s["size"]])]
            out += ["- **Points**: " + "; ".join("%s %s (%s)" % (p["id"], p["what"], SAYS[p["kind"]]) for p in mine) + "."] if mine else []
            out.append("")
    out += ["## In no step", "", "| | What people do | | Note |", "|---|---|---|---|"]
    out += ["| %s | %s | %s | %s |" % (p["id"], p["what"], SAYS[p["kind"]], p["note"]) for p in plan["points"] if not p["step"]]
    write("documents-plan.md", "\n".join(out) + "\n")
    print(len(plan["points"]), "points,", len(now), "steps now,", len(steps) - len(now), "later,", count)


main()
