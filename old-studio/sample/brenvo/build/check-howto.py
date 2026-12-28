"""The number check of the How to's tiles, apart from the app: every tile of the How to (read by audit-tiles.js into
<state>/tiles.json: what the page's engine counts for it, under its own filters) worked out again from sales-orders.xlsx.
Its whole, each month and each value of its first grouping: a sum, an average of the lines (a price, days), a measure divided by
another (sum by sum), a formula (minus, as a percent of). Read only.
  python3 sample/brenvo/build/check-howto.py <state folder>
"""
import json
import os
import sys
import zipfile
import re

ROOT = os.path.join(os.path.dirname(__file__), "..", "..", "..")
COLS = {"month": "A", "d1": "C", "d2": "D", "d3": "E", "d4": "F", "d5": "G", "d6": "H", "d7": "I", "d8": "J", "d9": "K", "d10": "L",
        "d11": "M", "d12": "N", "d13": "O", "d14": "P", "d15": "Q", "m0": "R", "m1": "S", "m2": "T", "m3": "U", "m4": "V", "m5": "W", "m6": "X"}
AVG = {"m5", "m6"}      # a price and days: averaged over the lines, as their headers say


def rows():
    s = zipfile.ZipFile(os.path.join(ROOT, "sample", "brenvo", "files", "sales-orders.xlsx")).read("xl/worksheets/sheet1.xml").decode()
    out = []
    for r in re.finditer(r'<row r="(\d+)">(.*?)</row>', s):
        if r.group(1) == "1":
            continue
        d = {}
        for c in re.finditer(r'<c r="([A-Z]+)\d+"[^>]*>(?:<is><t[^>]*>(.*?)</t></is>|<v>(.*?)</v>)</c>', r.group(2)):
            d[c.group(1)] = c.group(2) if c.group(2) is not None else float(c.group(3))
        d["A"] = d["A"][:7]
        out.append(d)
    return out


def value(lines, k):
    m = k["m"]
    def agg(mm, ls):
        vs = [l.get(COLS[mm], 0.0) for l in ls]
        return (sum(vs) / len(vs) if vs else None) if mm in AVG else sum(vs)
    if not lines:
        return None
    a = agg(m, lines)
    if k.get("per"):
        b = agg(k["per"], lines)
        return a / b if b else None
    if k.get("op"):
        b = agg(k["mb"], lines)
        return {"sub": lambda: a - b, "pct": lambda: a / b * 100 if b else None, "mul": lambda: a * b}[k["op"]]()
    return a


def near(a, b):
    if a is None or b is None:
        return a is None and (b is None or b == 0)
    return abs(a - b) <= max(0.011, abs(b) * 1e-6)


def main(state):
    L = rows()
    tiles = json.load(open(os.path.join(state, "tiles.json")))
    seen, agree, off, other = set(), 0, [], 0
    for p in tiles:
        if p.get("page") != "How to" or p.get("gone"):
            continue
        for it, f in zip(p["items"], p["figs"]):
            if it.get("type") != "kpi" or it["id"] in seen:
                continue
            seen.add(it["id"])
            fg = f.get("f")
            if not fg or fg.get("err") or it.get("m") not in COLS:
                other += 1
                continue
            ls = [l for l in L if all(l.get(COLS[d], "") in vs for d, vs in (it.get("f") or {}).items() if d in COLS)]
            bad = []
            if not near(fg["all"]["v"], value(ls, it)):
                bad.append("the whole: app %s, file %s" % (fg["all"]["v"], value(ls, it)))
            for mk, v in zip(fg["months"], fg["tot"]["v"]):
                w = value([l for l in ls if l["A"] == mk], it)
                if not near(v, w):
                    bad.append("%s: app %s, file %s" % (mk, v, w))
            g = [d for d in it.get("dims", []) if d != "month"][:1]
            for r in fg.get("rows", []):
                w = value([l for l in ls if l.get(COLS[g[0]], "") == r["n"]], it) if g else None
                v = r.get("w", r["v"][0] if r["v"] else None)
                if g and not near(v, w):
                    bad.append("%s %s: app %s, file %s" % (g[0], r["n"], v, w))
            if bad:
                off.append((it.get("name") or it.get("title") or it["id"], bad[:4]))
            else:
                agree += 1
    print("How to tiles worked out again: %d agree, %d do not, %d not worked out (a figure of the page's own)" % (agree, len(off), other))
    for n, b in off:
        print(" -", n, "|", " ; ".join(b))
    return 1 if off else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1]))
