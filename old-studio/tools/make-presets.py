"""The presentation format's own preset shapes as a table of values (plan step SH1, decision 1900).

    python3 tools/make-presets.py <presetShapeDefinitions.xml>      -> templates/canvas/presetdefs.js

The format is an open standard, and the standard itself says what each preset shape is, as data: its adjustments and their
defaults, its guides as formulas, its adjust handles, its connection sites, the box its words stand in and its paths. This tool
reads the standard's file of those definitions (the electronic insert of ECMA-376 Part 1, "presetShapeDefinitions.xml"; a copy
travels in public packages that read the format, under the Apache License 2.0) and writes them, shortened, as one part of the
canvas. The file itself is not kept in this repository; the table is, so a build needs nothing fetched. Lines and connectors are
left out: the canvas draws those by its own rule (`route`, `geom`).

One line a shape, by its name:  [adjustments, guides, handles, sites, the words' box, paths]
  adjustments  "adj1 50000,adj2 25000"
  guides       "x1 */ w adj1 100000;y1 +- vc 0 dy"            (name, operator, up to three values: a number or a name)
  handles      "X adj1 0 100000 - - - x1 t;P - - - adj2 0 21599999 x2 y2"   (X: across and down; P: by a radius and an angle)
  sites        "3cd4 hc t;cd2 l vc"                             (the way a line leaves, then the place)
  words' box   "l t r b"
  paths        "w,h,f,s:M x y L x y A wR hR st sw Q x y x y C x y x y x y Z|..."   (w and h: the path's own measure, empty where
               it is the shape's; f: empty filled, n not, L lighter, l a little lighter, D darker, d a little darker; s: 0 no edge)
"""
import sys
import xml.etree.ElementTree as ET

A = "{http://schemas.openxmlformats.org/drawingml/2006/main}"
SKIP = {"line", "lineInv", "straightConnector1", "bentConnector2", "bentConnector3", "bentConnector4", "bentConnector5",
        "curvedConnector2", "curvedConnector3", "curvedConnector4", "curvedConnector5"}
FILL = {None: "", "norm": "", "none": "n", "lighten": "L", "lightenLess": "l", "darken": "D", "darkenLess": "d"}
CMD = {"moveTo": "M", "lnTo": "L", "arcTo": "A", "quadBezTo": "Q", "cubicBezTo": "C", "close": "Z"}


def js(s):
    return '"' + s.replace("\\", "\\\\").replace('"', '\\"') + '"'


def shape(node):
    av = ",".join("%s %s" % (g.get("name"), g.get("fmla").split()[1]) for g in node.findall(A + "avLst/" + A + "gd"))
    gd = ";".join("%s %s" % (g.get("name"), " ".join(g.get("fmla").split())) for g in node.findall(A + "gdLst/" + A + "gd"))
    hs = []
    ah = node.find(A + "ahLst")
    for h in (list(ah) if ah is not None else []):
        pos = h.find(A + "pos")
        g = lambda k: h.get(k) or "-"
        if h.tag == A + "ahXY":
            hs.append("X %s %s %s %s %s %s %s %s" % (g("gdRefX"), g("minX"), g("maxX"), g("gdRefY"), g("minY"), g("maxY"), pos.get("x"), pos.get("y")))
        else:
            hs.append("P %s %s %s %s %s %s %s %s" % (g("gdRefR"), g("minR"), g("maxR"), g("gdRefAng"), g("minAng"), g("maxAng"), pos.get("x"), pos.get("y")))
    cx = ";".join("%s %s %s" % (c.get("ang"), c.find(A + "pos").get("x"), c.find(A + "pos").get("y")) for c in node.findall(A + "cxnLst/" + A + "cxn"))
    r = node.find(A + "rect")
    tr = "%s %s %s %s" % (r.get("l"), r.get("t"), r.get("r"), r.get("b")) if r is not None else "l t r b"
    paths = []
    for p in node.findall(A + "pathLst/" + A + "path"):
        out = []
        for c in p:
            k = CMD[c.tag.replace(A, "")]
            if k == "A":
                out.append("A %s %s %s %s" % (c.get("wR"), c.get("hR"), c.get("stAng"), c.get("swAng")))
            elif k == "Z":
                out.append("Z")
            else:
                out.append(k + " " + " ".join("%s %s" % (pt.get("x"), pt.get("y")) for pt in c.findall(A + "pt")))
        paths.append("%s,%s,%s,%s:%s" % (p.get("w") or "", p.get("h") or "", FILL[p.get("fill")], "0" if p.get("stroke") == "false" else "", " ".join(out)))
    return "[" + ",".join(js(x) for x in (av, gd, ";".join(hs), cx, tr, "|".join(paths))) + "]"


def main(src):
    root = ET.parse(src).getroot()
    rows = ["    %s: %s" % (n.tag, shape(n)) for n in sorted(root, key=lambda n: n.tag) if n.tag not in SKIP]
    text = ("  // ---- the presentation format's own preset shapes, as the open standard itself defines them (plan step SH1): a table of values\n"
            "  // written by tools/make-presets.py from the standard's own file of definitions; read by one rule, `defOf` (objects.js). Never\n"
            "  // changed by hand: a shape the standard does not define is not a line here.\n"
            "  var PDEFS = {\n" + ",\n".join(rows) + "\n  };\n")
    with open("templates/canvas/presetdefs.js", "w", encoding="utf-8", newline="\n") as f:
        f.write(text)
    print(len(rows), "shapes,", len(text), "characters")


if __name__ == "__main__":
    main(sys.argv[1])
