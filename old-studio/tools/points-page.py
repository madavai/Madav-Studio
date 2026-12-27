"""The score of the round as one page (step DN1; the rule: docs/briefs/dive/done.md, point 6): how many points are done, which, and each with
what good looks like, its state and its picture. Not part of the app: it is made from tests/points.json and from what tools/points.js
last pressed (.points/run.json and the pictures beside it), and stands in the same folder, never committed.

    node tools/points.js suite            the presses, with a picture of each
    python3 tools/points-page.py [folder] -> .points/index.html, its pictures beside it
"""
import json
import os
import re
import sys
from html import escape

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
STATES = {"done": "Done", "agreed": "Agreed by you", "there": "There before", "work": "In work", "open": "Not yet", "out": "Taken off"}
ENDS = {"a": "the result", "b": "after Save and a reload", "c": "in what draws on it", "d": "in the downloaded file", "e": "after Undo", "f": "with an untidy file, a large one or a wrong input"}
MONTHS = "January February March April May June July August September October November December".split()

CSS = """
:root{--canvas:rgb(23,21,18);--panel:rgb(32,31,28);--under:rgb(43,42,39);--line:rgba(233,228,220,.11);--line-strong:rgba(233,228,220,.22);--text:rgb(239,234,226);--text-2:rgb(170,163,150);--accent:#06aefe;--accent-ink:#06aefe;--accent-tint:rgba(6,174,254,.16);--ok:rgb(76,175,114);--warn:rgb(255,209,102);--bad:rgb(255,138,128);--shadow-rest:inset 0 1px 0 rgba(233,228,220,.05),0 3px 6px rgba(0,0,0,.35);
--font-title:"Fraunces","Madav Display",Georgia,serif;--font:"Source Serif 4",Georgia,serif;--size-title:30px;--size-heading:16px;--size-text:14px;--size-small:12.5px;--radius:9px;--radius-small:6px;--control:32px;color-scheme:dark}
:root[data-theme="light"]{--canvas:rgb(252,251,248);--panel:rgb(255,255,255);--under:rgb(240,238,232);--line:rgba(62,55,42,.12);--line-strong:rgba(62,55,42,.24);--text:rgb(38,34,26);--text-2:rgb(92,85,74);--accent-ink:#0579b3;--accent-tint:rgba(6,174,254,.1);--ok:rgb(28,135,80);--warn:rgb(150,105,0);--bad:rgb(170,45,38);--shadow-rest:0 1px 2px rgba(62,55,42,.06),0 3px 8px rgba(62,55,42,.07);color-scheme:light}
*{box-sizing:border-box}body{margin:0;background:var(--canvas);color:var(--text);font:400 var(--size-text)/1.55 var(--font);padding:40px 16px 64px}
main{max-width:920px;margin:0 auto;display:grid;gap:40px;grid-template-columns:minmax(0,1fr)}header{display:flex;gap:16px;justify-content:space-between;align-items:flex-start}
h1{font:500 var(--size-title)/1.2 var(--font-title);margin:0;text-wrap:balance}h1 em{color:var(--accent-ink)}h2{font:600 var(--size-heading)/1.3 var(--font-title);margin:0}p{margin:0}
.sub{color:var(--text-2);margin-top:8px;max-width:72ch}section{display:grid;gap:12px;grid-template-columns:minmax(0,1fr)}
.box{background:var(--panel);border:1px solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow-rest);padding:16px}
.num{font:500 var(--size-title)/1.2 var(--font-title)}.bar{display:flex;gap:2px;height:10px;border-radius:5px;overflow:hidden;background:var(--under);margin:12px 0}.bar i{background:var(--c)}
.key{display:flex;flex-wrap:wrap;gap:6px 20px;color:var(--text-2)}.key b{color:var(--text);font-weight:500}.dot{display:inline-block;width:10px;height:10px;border-radius:50%;background:var(--c);flex:none}.key .dot{margin-right:8px}
.done,.agreed{--c:var(--ok)}.there{--c:color-mix(in srgb,var(--ok) 45%,var(--panel))}.work{--c:var(--accent)}.open{--c:var(--warn)}.out{--c:var(--line-strong)}
button{height:var(--control);padding:0 12px;border:1px solid var(--line-strong);border-radius:var(--radius);background:var(--panel);color:inherit;font:500 var(--size-text)/1 var(--font);cursor:pointer;white-space:nowrap}button:hover,summary:hover{background:var(--accent-tint)}
summary{cursor:pointer;list-style:none;border-radius:var(--radius-small)}summary::-webkit-details-marker{display:none}summary:focus-visible,button:focus-visible,a:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.st>summary{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 16px;align-items:baseline;padding:4px}.st>summary .bar{grid-column:1/-1;height:6px;margin:4px 0}.st>summary span{color:var(--text-2)}
.pt{border-top:1px solid var(--line)}.pt>summary{display:grid;grid-template-columns:10px minmax(0,1fr) auto;gap:12px;align-items:baseline;padding:10px 4px}.pt>summary span:last-child{color:var(--text-2);font-size:var(--size-small)}
.in{display:grid;gap:8px;padding:0 4px 16px 26px;color:var(--text-2);grid-template-columns:minmax(0,1fr)}.in>p{max-width:72ch}.in b{color:var(--text);font-weight:500}.in img{display:block;width:100%;height:auto;border:1px solid var(--line-strong);border-radius:var(--radius-small)}.in figcaption{font-size:var(--size-small);margin-top:4px}figure{margin:0}
@media(max-width:560px){body{padding-top:24px}.in{padding-left:4px}button,summary{min-height:44px}}
"""


def day(when):
    m = re.match(r"(\d+)-(\d+)-(\d+)T(\d+:\d+)", when or "")
    return "%d %s %s, %s UTC" % (int(m.group(3)), MONTHS[int(m.group(2)) - 1], m.group(1), m.group(4)) if m else ""


def words(ends):
    return ", ".join(ENDS[e] for e in ends)


def count(points):
    n = {k: 0 for k in STATES}
    for p in points:
        n[p["state"]] += 1
    return n


def bar(n):
    said = ", ".join("%d %s" % (n[k], STATES[k].lower()) for k in STATES if n[k] and k != "out")
    return '<div class="bar" role="img" aria-label="%s">%s</div>' % (said, "".join('<i class="%s" style="flex:%d"></i>' % (k, n[k]) for k in STATES if n[k] and k != "out"))


def point(p, r):
    out = ["<p><b>What good looks like</b> %s</p>" % escape(p["good"]) if p.get("good") else "<p><b>What good looks like</b> is written before it is built.</p>" if p["state"] in ("open", "work") else ""]
    if p["state"] in ("open", "work") and p.get("today"):
        out.append("<p><b>Today</b> %s</p>" % escape(p["today"]))
    if p.get("word"):
        out.append("<p><b>Your word</b> %s</p>" % escape(p["word"]))
    if r:
        not_yet = "".join(e for e in p.get("ends", "") if e not in r.get("holds", ""))
        held, open_ = words(r.get("holds", "")), words(not_yet)
        out.append("<p><b>Works to its end</b> %s</p>" % held if r["ok"] else "<p><b>Works in part</b> Right: %s. Not yet: %s.</p>" % (held, open_ or "all of it") if held else "<p><b>Does not work yet</b> %s</p>" % open_)
        if r.get("shot"):
            out.append('<figure><a href="%s"><img loading="lazy" width="1440" height="900" src="%s" alt="%s, as it was pressed"></a><figcaption>Pressed on %s</figcaption></figure>' % (r["shot"], r["shot"], escape(p["what"], True), day(r.get("when"))))
    return '<details class="pt %s"><summary><i class="dot"></i><span>%s</span><span>%s</span></summary><div class="in">%s</div></details>' % (p["state"], escape(p["what"]), STATES[p["state"]], "".join(out))


def group(name, points, run):
    n = count(points)
    whole = len(points) - n["out"]
    said = "%d of %d done" % (n["done"] + n["agreed"], whole) + (", %d there before" % n["there"] if n["there"] else "") if whole else "%d points" % len(points)
    return '<details class="box st"><summary><h2>%s</h2><span>%s</span>%s</summary>%s</details>' % (escape(name), said, bar(n) if whole else "", "".join(point(p, run.get(p["id"])) for p in points))


def page(T, run):
    P = T["points"]
    n = count(P)
    whole, done = len(P) - n["out"], n["done"] + n["agreed"]
    rest = [p for p in P if not p["step"]]
    held = lambda p: p["state"] not in ("there", "out")
    groups = [("%s. %s" % (k, t), [p for p in P if str(p["step"]) == k]) for k, t in T["steps"].items()]
    groups += [("Charts", [p for p in rest if p["id"][0] == "C"]), ("The pivot table", [p for p in rest if p["id"][0] == "V"]), ("Found by the hand checks", [p for p in rest if p["id"][0] == "F"]),
               ("How the work is done", [p for p in rest if p["id"][0] == "W"])]
    rest = [p for p in rest if p["id"][0] in "DBP"]
    groups += [("Closed by steps outside the ten", [p for p in rest if held(p)]), ("There before the round", [p for p in rest if p["state"] == "there"]), ("Taken off on your word", [p for p in rest if p["state"] == "out"])]
    habits = run.get("habits")
    also = " Beside them, %d of %d everyday habits of a sheet work." % (habits["right"], habits["of"]) if habits else ""
    key = "".join('<span class="%s"><i class="dot"></i><b>%d</b> %s</span>' % (k, n[k], STATES[k].lower()) for k in STATES if n[k])
    return """<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>The score</title>
<script>try{var t=localStorage.getItem("dd-theme");document.documentElement.dataset.theme=t||(matchMedia("(prefers-color-scheme: light)").matches?"light":"dark")}catch(e){}</script>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,340..640;1,9..144,340..640&family=Source+Serif+4:opsz,wght@8..60,400..600&display=swap">
<style>%s</style>
</head>
<body>
<main>
<header><div><h1>How much is <em>done.</em></h1><p class="sub">Every point of the deep dive, the charts and the pivot table. A point is done when it was pressed as a person presses it and followed to its end: after Save and a reload, in the charts that draw on it, in the downloaded file.</p></div><button type="button" id="face">Light or dark</button></header>
<section class="box"><p><span class="num">%d</span> of %d points done; %d stood before the round.%s</p>%s<div class="key">%s</div></section>
<section>%s</section>
</main>
<script>document.getElementById("face").onclick=function(){var r=document.documentElement,t=r.dataset.theme==="light"?"dark":"light";r.dataset.theme=t;try{localStorage.setItem("dd-theme",t)}catch(e){}}</script>
</body>
</html>
""" % (CSS, done, whole, n["there"], also, bar(n), key, "".join(group(t, l, run) for t, l in groups if l))


def main(folder):
    at = os.path.join(folder, "run.json")
    with open(os.path.join(ROOT, "tests", "points.json"), encoding="utf-8") as f:
        T = json.load(f)
    run = {}
    if os.path.exists(at):
        with open(at, encoding="utf-8") as f:
            run = json.load(f)
    os.makedirs(folder, exist_ok=True)
    out = os.path.join(folder, "index.html")
    with open(out, "w", encoding="utf-8", newline="\n") as f:
        f.write(page(T, run))
    n = count(T["points"])
    print("%s: %d of %d points done, %d there before, %d in work, %d open, %d taken off" % (os.path.relpath(out), n["done"] + n["agreed"], len(T["points"]) - n["out"], n["there"], n["work"], n["open"], n["out"]))


if __name__ == "__main__":
    main(os.path.abspath(sys.argv[1]) if len(sys.argv) > 1 else os.path.join(ROOT, ".points"))
