"""The one plan of what is left: docs/briefs/dive/plan.json (rounds, steps, the points of each) made into docs/plan-next.md and one page for the
owner. It fails when a point that is not finished stands in no step, or in two, so nothing can be left out in silence (the owner, 24 December 2026:
"everything that is left to be done and has been agreed and approved by me should be part of a Git handoff and plan"). Not part of the app.

    python3 docs/briefs/dive/track.py <folder>     first: the points and where each stands, <folder>/index.html
    python3 docs/briefs/dive/plan.py <folder>      -> docs/plan-next.md, <folder>/plan.html
"""
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(HERE)))


def read(*p):
    with open(os.path.join(*p), encoding="utf-8") as f:
        return f.read()


def main(out):
    page = read(out, "index.html")
    D = json.JSONDecoder().raw_decode(page[page.index("var D=") + 6:])[0]
    rows = D["rows"]
    for r in rows:      # what he approved is done here too: the plan is of what is left
        r["st"] = "done" if r["st"] == "agreed" else r["st"]
    left = {r["id"]: r for r in rows if r["st"] not in ("done", "out")}
    every = {r["id"] for r in rows}
    K, at = json.loads(read(HERE, "plan.json")), {}

    def ids(text):
        for part in text.split():
            m = re.match(r"([A-Z])(\d+)-[A-Z]?(\d+)$", part)
            for i in ["%s%d" % (m[1], n) for n in range(int(m[2]), int(m[3]) + 1)] if m else [part]:
                yield i

    rest = {"SLIDES": "P", "DASH": "B", "DATA": "D", "C-": "C"}      # what is left of a letter once every step has named its own: works in part, the rest named by faults
    for r in K["rounds"]:
        for s in r["steps"]:
            s["ids"] = []
            for i in ids(s["points"]):
                if i in rest:
                    continue
                if i in at:
                    raise SystemExit(i + " stands in two steps: " + at[i] + ", " + s["k"])
                if i not in every:
                    raise SystemExit(i + " of " + s["k"] + " is no point of the list")
                if i in left:
                    at[i] = s["k"]
                    s["ids"].append(i)
    for r in K["rounds"]:
        for s in r["steps"]:
            for w in s["points"].split():
                for i in [i for i in left if w in rest and i[0] == rest[w] and i not in at]:
                    at[i] = s["k"]
                    s["ids"].append(i)
    lost = [i for i in left if i not in at]
    if lost:
        raise SystemExit("in no step: " + " ".join(lost))
    # the tracker's own four sections, never a second count (observation 563): a rare point waits out of the scope until he says so (545); one he took in stands in another round (559)
    rare = {i for i in left if left[i]["four"] == "off"}
    n, done = 0, sum(r["st"] == "done" for r in rows)
    L = ["# The one plan: everything that is left, in its order", "",
         "Made by `docs/briefs/dive/plan.py` from `docs/briefs/dive/plan.json`; never typed here. %s. %d points are done, %d are left, %d more are rare and not counted (observations 545 and 559); each of them stands in exactly one step" % (K["asof"], done, len(left) - len(rare), len(rare)),
         "below (the script fails otherwise). A point's own words: `tests/points.json`. How to work: `docs/handoff.md`. Steps of a round run side by side where their files do not meet.", ""]
    if K.get("force"):      # which plan holds, and what starts it, said by the plan itself (observation 562)
        first = next((s for r in K["rounds"] for s in r["steps"] if s["ids"] and not s.get("state", "").startswith("Running")), None)
        L += ["**%s**%s Any older order is replaced by this one (observations 559, 561 and 562). A step of more than three points is cut before it is started (552)." % (K["force"], " The first to start is **%s** %s." % (first["k"], first["name"]) if first else ""), ""]
    for r in K["rounds"]:
        n += 1
        L += ["## %d. %s" % (n, r["name"]), "", r["why"], "", "| Step | What the owner gets | Points | Where it stands, what to read | Ask the owner first |", "|---|---|---|---|---|"]
        for s in r["steps"]:
            L.append("| **%s** %s | %s | %s | %s | %s |" % (s["k"], s["name"], s["see"], " ".join(s["ids"]) or "none yet: written with its brief", s.get("from", "docs/plan-editor.md, section 22; docs/history/groups-after-section-19.md" if n == 11 else ""), s.get("ask", "")))
        L.append("")
    L += ["## On hold, or left out: not built and not proposed again unless the owner asks", ""] + ["- **%s**: %s" % tuple(h) for h in K["hold"]] + [""]
    with open(os.path.join(ROOT, "docs", "plan-next.md"), "w", encoding="utf-8", newline="\n") as f:
        f.write("\n".join(L))
    K.update(done=done, left=len(left), areas=D["areas"], four=D["four"], asof=D["asof"],
             points={r["id"]: [r["what"], r["good"], r["st"], r["area"], r["check"] if r["st"] == "done" else "", r["four"]] for r in rows})
    with open(os.path.join(out, "plan.html"), "w", encoding="utf-8", newline="\n") as f:
        f.write(read(HERE, "plan.html").replace("/*DATA*/null", json.dumps(K, ensure_ascii=False).replace("</", "<\\/")))
    print(done, "done,", len(left) - len(rare), "left,", len(rare), "rare and not counted,", sum(len(r["steps"]) for r in K["rounds"]), "steps in", len(K["rounds"]), "rounds; every one has its place")


if __name__ == "__main__":
    main(sys.argv[1])
