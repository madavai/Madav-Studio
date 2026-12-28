"""The gallery of templates (piece 8 of the studio, "Templates"): block tp-data.

A template is a description, never code (templates/gallery.js says what it holds): a presentation (its slides, each with its
parts and the words that hint at what goes there, and its transition: its slides wear the theme chosen when it is used, its
ground too) or a dashboard (its tiles over roles:
the figure that leads, the first grouping..., filled from whatever figures it is used with). It always wears the company's
design: a template names no colour, font or company.

Where they come from: the build has none of its own (step OL-SD, the owner's observations 286 and 292). What the build hands to the
page is the company's own folder alone, its presentations' templates (step NW1: nothing of one's own is saved as a template, and a
dashboard starts from none; a dashboard made from one before keeps its description, which `clean` still reads):
  the company's folder                    "templates" in the company's settings (portal.config.json): every *.json in it,
                                          by file name, as "Your company's"
The templates people bring in from a file are kept in their browser (templates/shell/templates.js).

`clean` is the same rule as `clean` in templates/gallery.js: change the two together (tests/test_gallery.py compares them).
A file that is no template is left out and named in the build's output; nothing else stops the build.
"""
import json
import re

from .. import company
from ..paths import ROOT

BLOCK = "tp-data"
NEEDS = ()

KINDS = ("head", "para", "list", "steps", "quote", "fig", "table", "pic", "link", "chart")
FORMS = ("figure", "spark", "trend", "by", "columns", "bars", "line", "area", "pie", "ring", "treemap", "table", "heat", "funnel",
         "pareto", "waterfall", "bridge", "fcast", "pivot")
ROLE = re.compile(r"^(month|id|gs|g[0-5])$")
TOPS = (3, 5, 10, 20)
MAXS, MAXP, MAXT, MAXO = 30, 12, 16, 80
DASH = "\u2014"
_BAD = re.compile("[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]")


def _one(v, n):
    if isinstance(v, bool) or not isinstance(v, (str, int, float)):
        return ""
    if not isinstance(v, str):
        v = str(v)
    return re.sub(r"\s+", " ", _BAD.sub("", v)).strip()[:n]


def _many(v, n):
    if not isinstance(v, str):
        return ""
    lines = _BAD.sub("", v.replace("\r\n", "\n").replace("\r", "\n")).split("\n")
    text = "\n".join(re.sub(r"[ \t\f\v]+", " ", l).strip() for l in lines)
    return re.sub(r"\n{3,}", "\n\n", text).strip()[:n]


def _slug(v):
    s = re.sub(r"[^a-z0-9-]+", "-", str(v or "").lower()).strip("-")[:48]
    return s.rstrip("-")


def _width(v, d):
    if isinstance(v, bool) or not isinstance(v, (int, float)):
        try:
            v = float(v)
        except (TypeError, ValueError):
            return d
    if v != v or v in (float("inf"), float("-inf")):
        return d
    v = int(v + 0.5) if v >= 0 else -int(-v + 0.5)
    return v if 2 <= v <= 12 else d


def _canvas(c):
    """A designed slide's canvas as a template keeps it (round step R7): its shape only, as templates/gallery.js `canvas`; what each thing
    holds is cleaned by the canvas's own rule (templates/canvas.js) in the page, where a slide is made of it or it is drawn."""
    if not isinstance(c, dict):
        return None
    o = {"objs": [x for x in (c.get("objs") if isinstance(c.get("objs"), list) else []) if isinstance(x, dict)][:MAXO]}
    if isinstance(c.get("bg"), str) and len(c["bg"]) <= 40:
        o["bg"] = c["bg"]
    if isinstance(c.get("pic"), dict) and c["pic"]:
        o["pic"] = c["pic"]
    if isinstance(c.get("own"), dict):
        o["own"] = c["own"]
    return o if (o["objs"] or o.get("bg") or o.get("pic")) else None


def clean(t, frm="yours"):
    """One template as kept, or None: whatever is not understood is left out; a template with nothing to make is no template."""
    if not isinstance(t, dict) or t.get("kind") not in ("portal.template", "dtc-template"):   # dtc-template: a file made before
        return None
    name = _one(t.get("name"), 60)
    if not name:
        return None
    tid = _slug(t.get("id")) or _slug(name)
    if not tid:
        return None
    as_ = t.get("for") if t.get("for") in ("deck", "dashboard") else ""
    if not as_:
        return None
    out = {"kind": "portal.template", "v": 1, "id": tid, "name": name, "for": as_, "about": _one(t.get("about"), 240),
           "group": _one(t.get("group"), 40), "from": "company" if frm == "company" else "yours"}
    if as_ == "deck":
        lk = t.get("look") if isinstance(t.get("look"), dict) else {}
        look = {}
        # no ground: the slides made from it wear the theme chosen, its ground too (plan step S15; the owner's observation 16c). A
        # template kept with one is read without it
        if isinstance(lk.get("move"), str) and re.match(r"^[a-z]{0,12}$", lk["move"]):
            look["move"] = lk["move"]
        if isinstance(lk.get("dir"), str) and re.match(r"^[a-z]$", lk["dir"]):
            look["dir"] = lk["dir"]
        s = lk.get("secs")
        if isinstance(s, (int, float)) and not isinstance(s, bool) and 0.2 <= s <= 3:
            look["secs"] = round(s * 10) / 10
        out["look"] = look
        out["slides"] = []
        dz = t.get("design")
        if dz is True or (type(dz) in (int, float) and dz == 1):
            out["design"] = 1                                       # a slide file brought in as it is designed (round step R7)
        for s in t.get("slides") if isinstance(t.get("slides"), list) else []:
            if not isinstance(s, dict) or len(out["slides"]) >= MAXS:
                continue
            o = {"title": _one(s.get("title"), 120), "lead": _one(s.get("lead"), 160), "say": _many(s.get("say"), 600), "parts": []}
            if out.get("design"):
                cv = _canvas(s.get("canvas"))
                if cv:
                    o["canvas"] = cv
                if o["title"] or cv:
                    out["slides"].append(o)
                continue
            for p in s.get("parts") if isinstance(s.get("parts"), list) else []:
                if not isinstance(p, dict) or p.get("kind") not in KINDS or len(o["parts"]) >= MAXP:
                    continue
                q = {"kind": p["kind"], "w": _width(p.get("w"), 12)}
                tt, tx, va = _one(p.get("title"), 120), _many(p.get("text"), 1200), _one(p.get("value"), 24)
                if re.search(r"\d", va):
                    va = DASH                                       # a figure's sample is a word or a dash, never a number
                if tt:
                    q["title"] = tt
                if tx:
                    q["text"] = tx
                if va:
                    q["value"] = va
                o["parts"].append(q)
            if o["title"] or o["parts"]:
                out["slides"].append(o)
        if not out["slides"]:
            return None
    else:
        out["tiles"] = []
        for x in t.get("tiles") if isinstance(t.get("tiles"), list) else []:
            if not isinstance(x, dict) or x.get("form") not in FORMS or len(out["tiles"]) >= MAXT:
                continue
            m = x.get("m")
            o = {"form": x["form"], "m": m if isinstance(m, str) and re.match(r"^m[0-7]$", m) else "m0", "w": _width(x.get("w"), 6)}
            if x.get("dims") == "rows":
                o["dims"] = "rows"
            elif isinstance(x.get("dims"), list):
                ds = [r for r in x["dims"] if isinstance(r, str) and ROLE.match(r)][:3]
                if ds:
                    o["dims"] = ds
            if isinstance(x.get("split"), str) and ROLE.match(x["split"]):
                o["split"] = x["split"]
            if not isinstance(x.get("top"), bool) and x.get("top") in TOPS:
                o["top"] = x["top"]
            c = x.get("chg")
            if c is True or (type(c) in (int, float) and c == 1):
                o["chg"] = 1
            out["tiles"].append(o)
        if not out["tiles"]:
            return None
    return out


def _read(f):
    try:
        return json.loads(f.read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return None


def theirs():
    """The company's own templates: every *.json of the folder its settings name, by file name."""
    rel = company.settings().get("templates") or ""
    d = (ROOT / rel) if rel else None
    if d is None or not d.is_dir():
        return []
    out, seen = [], set()
    for f in sorted(d.glob("*.json")):
        t = clean(_read(f), "company")
        if t is None:
            print("  tp-data: %s is no template and is left out" % f.relative_to(ROOT).as_posix())
            continue
        if t["for"] != "deck":                                      # step NW1: a dashboard starts from a data source or from other dashboards
            print("  tp-data: %s is a dashboard's template, no longer offered, and is left out" % f.relative_to(ROOT).as_posix())
            continue
        if t["id"] not in seen:
            seen.add(t["id"])
            out.append(t)
    return out


def data(artifact=False):
    return {"templates": theirs()}
