"""Presentation files made by hand, for the reading of a presentation file (step OP1; points P5 to P10 of tests/points.json).

Everything here is written for these checks, in made-up words, from the format's published description alone: no file of a company, nothing
taken from one. The same bytes every time, on every system (stored in the zip in one order, with one date):

    python3 tests/opendecks.py              # writes tests/templates/open/Usual.pptx, Everything.pptx, Bare.pptx, Odd.pptx, Charts.pptx, Kinds.pptx, Ours.pptx, Comes.pptx, Drawn.pptx, Again.pptx and Torn.pptx
    python3 tests/opendecks.py --sixty F    # writes the file of 60 slides with pictures to F (for the time; never kept in the repository)
    python3 tests/opendecks.py F.pptx {"slides": 100, "big": 640}    # as many slides, with pictures so wide

Usual       the five slides of a usual file: a title, a list of three levels with a link, a picture, a table in a style the file only
            names, a chart with a drawn arrow. Notes, two sections, an entrance.
Everything  a slide a kind of thing a file can hold (docs/briefs/OP1-table.md).
Charts      a slide a kind of chart, each with the figures it shows.
Odd         what nobody expects: empty, strange, very long, of no size, off the slide.
Bare        as little as a program can write: no layout, no master, no theme, no size, parts named from the root.
"""
import hashlib
import io
import os
import re
import struct
import sys
import zipfile
import zlib

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "templates", "open")
NS = ('xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" '
      'xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"')
HEAD = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n'
REL = "http://schemas.openxmlformats.org/officeDocument/2006/relationships/"
E = 12700      # a point


def png(w, h, dot):
    """A picture of w by h pixels: dot(x, y) -> (r, g, b) or (r, g, b, a)."""
    four = len(dot(0, 0)) == 4
    rows = b"".join(b"\0" + b"".join(bytes(dot(x, y)) for x in range(w)) for y in range(h))
    part = lambda k, d: struct.pack(">I", len(d)) + k + d + struct.pack(">I", zlib.crc32(k + d) & 0xFFFFFFFF)
    return b"\x89PNG\r\n\x1a\n" + part(b"IHDR", struct.pack(">IIBBBBB", w, h, 8, 6 if four else 2, 0, 0, 0)) + part(b"IDAT", zlib.compress(rows, 9)) + part(b"IEND", b"")


def view(w=240, h=135, hue=0):
    """A made-up view: a sky, a sun and hills, another colour for another `hue`."""
    def dot(x, y):
        sky = (170 + hue * 7 % 60, 205, 235 - hue * 11 % 70)
        if (x - w * 0.72) ** 2 + (y - h * 0.28) ** 2 < (h * 0.12) ** 2:
            return (250, 205, 90)
        hill = h * 0.62 + h * 0.1 * (((x * 3 // w) % 2) * 2 - 1) * ((x * 3 % w) / w)
        return (70 + hue * 13 % 90, 130, 95) if y > hill else tuple(max(0, c - y // 6) for c in sky)
    return png(w, h, dot)


SVG = b'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 40" width="60" height="40"><rect width="60" height="40" fill="#2A6F97"/><circle cx="30" cy="20" r="12" fill="#F4C95D"/></svg>'
THEME = {"dk1": "1F2A33", "lt1": "FFFFFF", "dk2": "17435B", "lt2": "EEF3F6", "accent1": "2A6F97", "accent2": "D9713C", "accent3": "5B8C5A", "accent4": "B8902F", "accent5": "7A5C99", "accent6": "4F9DA6", "hlink": "1B6FB5", "folHlink": "7A5C99"}


def theme():
    clr = "".join("<a:%s><a:srgbClr val=\"%s\"/></a:%s>" % (k, v, k) for k, v in THEME.items())
    ln = "".join('<a:ln w="%d"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln>' % w for w in (6350, 12700, 19050))
    solid = '<a:solidFill><a:schemeClr val="phClr"/></a:solidFill>'
    bg = solid + '<a:gradFill rotWithShape="1"><a:gsLst><a:gs pos="0"><a:schemeClr val="phClr"><a:tint val="40000"/></a:schemeClr></a:gs><a:gs pos="100000"><a:schemeClr val="phClr"/></a:gs></a:gsLst><a:lin ang="5400000" scaled="0"/></a:gradFill>' + solid
    return (HEAD + '<a:theme xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" name="Harbour"><a:themeElements><a:clrScheme name="Harbour">' + clr + '</a:clrScheme><a:fontScheme name="Harbour"><a:majorFont><a:latin typeface="Arial"/><a:ea typeface=""/><a:cs typeface=""/></a:majorFont><a:minorFont><a:latin typeface="Arial"/><a:ea typeface=""/><a:cs typeface=""/></a:minorFont></a:fontScheme><a:fmtScheme name="Harbour"><a:fillStyleLst>' + solid * 3 + '</a:fillStyleLst><a:lnStyleLst>' + ln + '</a:lnStyleLst><a:effectStyleLst>' + '<a:effectStyle><a:effectLst/></a:effectStyle>' * 3 + '</a:effectStyleLst><a:bgFillStyleLst>' + bg + '</a:bgFillStyleLst></a:fmtScheme></a:themeElements></a:theme>')


def xfrm(x, y, w, h, more="", tag="a"):
    """A place in inches."""
    v = [round(n * 914400) for n in (x, y, w, h)]
    return '<%s:xfrm%s><a:off x="%d" y="%d"/><a:ext cx="%d" cy="%d"/></%s:xfrm>' % (tag, more, v[0], v[1], v[2], v[3], tag)


def esc(t):
    return t.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;").replace('"', "&quot;")


def run(t, at="", kids=""):
    return '<a:r><a:rPr lang="en-US"%s>%s</a:rPr><a:t>%s</a:t></a:r>' % (" " + at if at else "", kids, esc(t))


def para(t, at="", kids="", end=""):
    """A paragraph: plain words, or runs already written."""
    ppr = "<a:pPr%s>%s</a:pPr>" % (" " + at if at else "", kids) if at or kids else ""
    return "<a:p>" + ppr + (t if t.startswith("<a:") or not t else run(t)) + end + "</a:p>"


def body(paras, pr="<a:bodyPr/>"):
    return "<p:txBody>" + pr + "<a:lstStyle/>" + "".join(paras) + "</p:txBody>"


class Slide:
    """One slide: its things, the parts it leads to, its notes."""

    def __init__(self, layout=2, title=None, **o):
        self.layout, self.things, self.rels, self.o, self.n = layout, [], [], o, 1
        if title is not None:
            self.place("title", para(title))

    def nid(self):
        self.n += 1
        return self.n

    def rel(self, kind, to, out=False):
        for r in self.rels:
            if r[1:] == (kind, to, out):
                return r[0]
        self.rels.append(("rId%d" % (len(self.rels) + 10), kind, to, out))
        return self.rels[-1][0]

    def add(self, xml):
        self.things.append(xml)
        return self

    def place(self, kind, words, idx=None, sp="", pr="<a:bodyPr/>"):
        i = self.nid()
        ph = '<p:ph type="%s"%s/>' % (kind, ' idx="%d"' % idx if idx else "") if kind != "obj" else '<p:ph idx="%d"/>' % (idx or 1)
        return self.add('<p:sp><p:nvSpPr><p:cNvPr id="%d" name="%s %d"/><p:cNvSpPr><a:spLocks noGrp="1"/></p:cNvSpPr><p:nvPr>%s</p:nvPr></p:nvSpPr><p:spPr>%s</p:spPr>%s</p:sp>' % (i, kind.capitalize(), i, ph, sp, body(words if isinstance(words, list) else [words], pr)))

    def shape(self, box, look="", words=None, form="rect", name="", nv="", pr=None, more="", style="", av=""):
        i = self.nid()
        geom = form if form.startswith("<") else '<a:prstGeom prst="%s"><a:avLst>%s</a:avLst></a:prstGeom>' % (form, av)
        tx = body(words, pr or '<a:bodyPr wrap="square" rtlCol="0" anchor="ctr"/>') if words else ""
        self.add('<p:sp><p:nvSpPr><p:cNvPr id="%d" name="%s"%s</p:cNvPr><p:cNvSpPr%s/><p:nvPr/></p:nvSpPr><p:spPr>%s%s%s</p:spPr>%s%s</p:sp>' % (i, esc(name or "Shape %d" % i), nv if ">" in nv else nv + ">", ' txBox="1"' if name.startswith("Text") else "", xfrm(*box, more=more), geom, look, style, tx))
        return i

    def text(self, box, words, pr='<a:bodyPr wrap="square"><a:noAutofit/></a:bodyPr>', look="<a:noFill/>", **o):
        return self.shape(box, look, words, name=o.pop("name", "Text %d" % (self.n + 1)), pr=pr, **o)

    def pic(self, box, part, crop="", blip="", geom='<a:prstGeom prst="rect"><a:avLst/></a:prstGeom>', look="", nv="", link=False, media="", more="", ph=""):
        i, rid = self.nid(), self.rel("image", part, link)
        self.add('<p:pic><p:nvPicPr><p:cNvPr id="%d" name="Picture %d"%s</p:cNvPr><p:cNvPicPr/><p:nvPr>%s%s</p:nvPr></p:nvPicPr><p:blipFill><a:blip r:%s="%s">%s</a:blip>%s<a:stretch><a:fillRect/></a:stretch></p:blipFill><p:spPr>%s%s%s</p:spPr></p:pic>' % (i, i, nv if ">" in nv else nv + ">", ph, media, "link" if link else "embed", rid, blip, crop, xfrm(*box, more=more) if box else "", geom, look))
        return i

    def frame(self, box, uri, inner, name="Frame"):
        i = self.nid()
        self.add('<p:graphicFrame><p:nvGraphicFramePr><p:cNvPr id="%d" name="%s %d"/><p:cNvGraphicFramePr/><p:nvPr/></p:nvGraphicFramePr>%s<a:graphic><a:graphicData uri="%s">%s</a:graphicData></a:graphic></p:graphicFrame>' % (i, name, i, xfrm(*box, tag="p"), uri, inner))
        return i

    def table(self, box, cols, rows, pr='firstRow="1" bandRow="1"', style="5C22544A-7EE6-4342-B048-85BDC9FD1C3A", high=0.4):
        x = '<a:tbl><a:tblPr %s><a:tableStyleId>{%s}</a:tableStyleId></a:tblPr><a:tblGrid>%s</a:tblGrid>' % (pr, style, "".join('<a:gridCol w="%d"/>' % round(c * 914400) for c in cols))
        for r in rows:
            x += '<a:tr h="%d">' % round(high * 914400)
            for c in r:
                if isinstance(c, str):
                    c = (c, "", "", "")
                t, at, tcpr, ppr = (list(c) + ["", "", ""])[:4]
                ps = t if isinstance(t, list) else [para(t, ppr)]
                x += "<a:tc%s><a:txBody><a:bodyPr/><a:lstStyle/>%s</a:txBody>%s</a:tc>" % (" " + at if at else "", "".join(ps), tcpr or "<a:tcPr/>")
            x += "</a:tr>"
        return self.frame(box, "http://schemas.openxmlformats.org/drawingml/2006/table", x + "</a:tbl>", "Table")

    def chart(self, box, part):
        return self.frame(box, "http://schemas.openxmlformats.org/drawingml/2006/chart", '<c:chart xmlns:c="http://schemas.openxmlformats.org/drawingml/2006/chart" r:id="%s"/>' % self.rel("chart", part), "Chart")

    def line(self, box, look, form="line", more="", ends="", av=""):
        i = self.nid()
        self.add('<p:cxnSp><p:nvCxnSpPr><p:cNvPr id="%d" name="Line %d"/><p:cNvCxnSpPr>%s</p:cNvCxnSpPr><p:nvPr/></p:nvCxnSpPr><p:spPr>%s<a:prstGeom prst="%s"><a:avLst>%s</a:avLst></a:prstGeom>%s</p:spPr></p:cxnSp>' % (i, i, ends, xfrm(*box, more=more), form, av, look))
        return i

    def xml(self):
        o = self.o
        return (HEAD + "<p:sld %s%s><p:cSld>%s<p:spTree><p:nvGrpSpPr><p:cNvPr id=\"1\" name=\"\"/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr/>%s</p:spTree></p:cSld>%s%s%s</p:sld>" %
                (NS, ' show="0"' if o.get("hide") else "", o.get("bg", ""), "".join(self.things), o.get("map", "<p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr>"), o.get("trans", ""), o.get("timing", "")))


def solid(c, a=""):
    return '<a:solidFill><a:%s val="%s"%s</a:solidFill>' % ("srgbClr" if len(c) == 6 and c.upper() == c else "schemeClr", c, ">" + a + "</a:%s>" % ("srgbClr" if len(c) == 6 and c.upper() == c else "schemeClr") if a else "/>")


def ln(w, c, more="", at=""):
    return '<a:ln w="%d"%s>%s%s</a:ln>' % (w * E, " " + at if at else "", solid(c) if c else "<a:noFill/>", more)


def level(n, l, i, size, mark):
    return '<a:lvl%dpPr marL="%d" indent="%d" algn="l"><a:lnSpc><a:spcPct val="90000"/></a:lnSpc><a:spcBef><a:spcPts val="%d"/></a:spcBef>%s<a:defRPr sz="%d"><a:solidFill><a:schemeClr val="tx1"/></a:solidFill><a:latin typeface="+mn-lt"/></a:defRPr></a:lvl%dpPr>' % (n, l, i, 1000 if n == 1 else 500, mark, size, n)


def ph_shape(i, kind, idx, box, words="", lst="", pr="<a:bodyPr/>"):
    return '<p:sp><p:nvSpPr><p:cNvPr id="%d" name="%s"/><p:cNvSpPr><a:spLocks noGrp="1"/></p:cNvSpPr><p:nvPr><p:ph type="%s"%s/></p:nvPr></p:nvSpPr><p:spPr>%s%s</p:spPr><p:txBody>%s<a:lstStyle>%s</a:lstStyle><a:p><a:r><a:rPr lang="en-US"/><a:t>%s</a:t></a:r></a:p></p:txBody></p:sp>' % (
        i, kind, kind, ' idx="%d"' % idx if idx else "", xfrm(*box) if box else "", '<a:prstGeom prst="rect"><a:avLst/></a:prstGeom>' if box else "", pr, lst, words or "Click to write")


def tree(inner):
    return '<p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr/>' + inner + "</p:spTree>"


def master():
    band = '<p:sp><p:nvSpPr><p:cNvPr id="90" name="Band"/><p:cNvSpPr/><p:nvPr userDrawn="1"/></p:nvSpPr><p:spPr>%s<a:prstGeom prst="rect"><a:avLst/></a:prstGeom>%s<a:ln><a:noFill/></a:ln></p:spPr></p:sp>' % (xfrm(0, 7.2, 13.333, 0.3), solid("accent1"))
    lv = "".join(level(n, l, i, s, m) for n, l, i, s, m in (
        (1, 228600, -228600, 2800, '<a:buFont typeface="Arial"/><a:buChar char="\u2022"/>'), (2, 685800, -228600, 2400, '<a:buFont typeface="Arial"/><a:buChar char="\u2013"/>'), (3, 1143000, -228600, 2000, '<a:buFont typeface="Arial"/><a:buChar char="\u25aa"/>'),
        (4, 1600200, -228600, 1800, '<a:buFont typeface="Arial"/><a:buChar char="\u2022"/>'), (5, 2057400, -228600, 1800, '<a:buFont typeface="Arial"/><a:buChar char="\u2022"/>')))
    title = '<a:lvl1pPr algn="l"><a:lnSpc><a:spcPct val="90000"/></a:lnSpc><a:spcBef><a:spcPct val="0"/></a:spcBef><a:buNone/><a:defRPr sz="4000" b="1"><a:solidFill><a:schemeClr val="tx2"/></a:solidFill><a:latin typeface="+mj-lt"/></a:defRPr></a:lvl1pPr>'
    small = '<a:lvl1pPr algn="r"><a:defRPr sz="1200"><a:solidFill><a:schemeClr val="tx1"><a:tint val="75000"/></a:schemeClr></a:solidFill></a:defRPr></a:lvl1pPr>'
    return (HEAD + "<p:sldMaster %s><p:cSld><p:bg><p:bgRef idx=\"1001\"><a:schemeClr val=\"bg1\"/></p:bgRef></p:bg>" % NS + tree(
        band + ph_shape(2, "title", 0, (0.92, 0.4, 11.5, 1.45), pr='<a:bodyPr anchor="ctr"><a:normAutofit/></a:bodyPr>') + ph_shape(3, "body", 1, (0.92, 2.0, 11.5, 4.76), pr="<a:bodyPr><a:normAutofit/></a:bodyPr>") +
        ph_shape(4, "sldNum", 4, (9.42, 6.75, 3, 0.4), lst=small)) +
        '</p:cSld><p:clrMap bg1="lt1" tx1="dk1" bg2="lt2" tx2="dk2" accent1="accent1" accent2="accent2" accent3="accent3" accent4="accent4" accent5="accent5" accent6="accent6" hlink="hlink" folHlink="folHlink"/>' +
        "<p:sldLayoutIdLst>" + "".join('<p:sldLayoutId id="%d" r:id="rId%d"/>' % (2147483649 + i, i + 1) for i in range(4)) + "</p:sldLayoutIdLst><p:txStyles><p:titleStyle>" + title + "</p:titleStyle><p:bodyStyle>" + lv + '</p:bodyStyle><p:otherStyle><a:lvl1pPr marL="0" algn="l"><a:defRPr sz="1800"><a:solidFill><a:schemeClr val="tx1"/></a:solidFill><a:latin typeface="+mn-lt"/></a:defRPr></a:lvl1pPr></p:otherStyle></p:txStyles></p:sldMaster>')


def layouts():
    wrap = lambda kind, name, inner, more="": HEAD + '<p:sldLayout %s type="%s"%s><p:cSld name="%s">%s</p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sldLayout>' % (NS, kind, more, name, tree(inner))
    big = '<a:lvl1pPr algn="ctr"><a:defRPr sz="6000" b="1"/></a:lvl1pPr>'
    sub = '<a:lvl1pPr marL="0" indent="0" algn="ctr"><a:buNone/><a:defRPr sz="2400"/></a:lvl1pPr>'
    disc = '<p:sp><p:nvSpPr><p:cNvPr id="91" name="Disc"/><p:cNvSpPr/><p:nvPr userDrawn="1"/></p:nvSpPr><p:spPr>%s<a:prstGeom prst="ellipse"><a:avLst/></a:prstGeom>%s<a:ln><a:noFill/></a:ln></p:spPr></p:sp>' % (xfrm(11.2, 0.5, 1.4, 1.4), solid("accent2", '<a:alpha val="60000"/>'))
    return [
        wrap("title", "Title", disc + ph_shape(2, "ctrTitle", 0, (1.67, 1.23, 10, 2.6), lst=big, pr='<a:bodyPr anchor="b"/>') + ph_shape(3, "subTitle", 1, (1.67, 3.94, 10, 1.8), lst=sub)),
        wrap("obj", "Title and content", ph_shape(2, "title", 0, None) + ph_shape(3, "body", 1, None) + ph_shape(4, "sldNum", 12, None)),
        wrap("titleOnly", "Title only", ph_shape(2, "title", 0, None) + ph_shape(4, "sldNum", 12, None)),
        wrap("picTx", "Picture", ph_shape(2, "title", 0, (0.92, 0.5, 5, 1.6)) + ph_shape(3, "pic", 13, (6.6, 1, 5.8, 5.2)).replace('prst="rect"', 'prst="ellipse"'), ' showMasterSp="0"')]


CHART = "http://schemas.openxmlformats.org/drawingml/2006/chart"


def chart(kind="barDir", series=(("North", (12, 15, 11, 19)), ("South", (8, 9, 14, 16))), cats=("Q1", "Q2", "Q3", "Q4"), title="Sales by quarter", colours=("accent1", "accent2")):
    """A chart's part with the figures it shows, and no workbook beside it."""
    def cache(tag, inner):
        return "<c:%s><c:strRef><c:f>Sheet1!A1</c:f><c:strCache><c:ptCount val=\"%d\"/>%s</c:strCache></c:strRef></c:%s>" % (tag, len(inner), "".join('<c:pt idx="%d"><c:v>%s</c:v></c:pt>' % (i, esc(v)) for i, v in enumerate(inner)), tag)
    ser = "".join('<c:ser><c:idx val="%d"/><c:order val="%d"/>%s<c:spPr>%s</c:spPr>%s<c:val><c:numRef><c:f>Sheet1!B2</c:f><c:numCache><c:formatCode>General</c:formatCode><c:ptCount val="%d"/>%s</c:numCache></c:numRef></c:val></c:ser>' % (
        i, i, cache("tx", [n]), solid(colours[i % len(colours)]), cache("cat", cats), len(v), "".join('<c:pt idx="%d"><c:v>%s</c:v></c:pt>' % (j, x) for j, x in enumerate(v))) for i, (n, v) in enumerate(series))
    ax = '<c:catAx><c:axId val="1"/><c:scaling><c:orientation val="minMax"/></c:scaling><c:delete val="0"/><c:axPos val="b"/><c:crossAx val="2"/></c:catAx><c:valAx><c:axId val="2"/><c:scaling><c:orientation val="minMax"/></c:scaling><c:delete val="0"/><c:axPos val="l"/><c:majorGridlines/><c:crossAx val="1"/></c:valAx>'
    return (HEAD + '<c:chartSpace xmlns:c="%s" %s><c:chart><c:title><c:tx><c:rich><a:bodyPr/><a:p><a:r><a:rPr lang="en-US"/><a:t>%s</a:t></a:r></a:p></c:rich></c:tx><c:overlay val="0"/></c:title><c:plotArea><c:layout/><c:barChart><c:barDir val="col"/><c:grouping val="clustered"/>%s<c:axId val="1"/><c:axId val="2"/></c:barChart>%s</c:plotArea><c:legend><c:legendPos val="b"/></c:legend></c:chart></c:chartSpace>' % (CHART, NS, esc(title), ser, ax))


def timing(effects):
    """Entrances of the main sequence, one a click: (the shape's id, the preset's number, its kind, a paragraph or None)."""
    n, out = [2], ""
    def nid():
        n[0] += 1
        return n[0]
    for sp, preset, cls, pg in effects:
        tgt = '<p:tgtEl><p:spTgt spid="%d">%s</p:spTgt></p:tgtEl>' % (sp, '<p:txEl><p:pRg st="%d" end="%d"/></p:txEl>' % (pg, pg) if pg is not None else "")
        out += '<p:par><p:cTn id="%d" fill="hold"><p:stCondLst><p:cond delay="indefinite"/></p:stCondLst><p:childTnLst><p:par><p:cTn id="%d" fill="hold"><p:stCondLst><p:cond delay="0"/></p:stCondLst><p:childTnLst><p:par><p:cTn id="%d" presetID="%d" presetClass="%s" presetSubtype="0" fill="hold" nodeType="clickEffect"><p:stCondLst><p:cond delay="0"/></p:stCondLst><p:childTnLst><p:set><p:cBhvr><p:cTn id="%d" dur="1" fill="hold"/>%s<p:attrNameLst><p:attrName>style.visibility</p:attrName></p:attrNameLst></p:cBhvr><p:to><p:strVal val="visible"/></p:to></p:set></p:childTnLst></p:cTn></p:par></p:childTnLst></p:cTn></p:par></p:childTnLst></p:cTn></p:par>' % (nid(), nid(), nid(), preset, cls, nid(), tgt)
    return '<p:timing><p:tnLst><p:par><p:cTn id="1" dur="indefinite" restart="never" nodeType="tmRoot"><p:childTnLst><p:seq concurrent="1" nextAc="seek"><p:cTn id="2" dur="indefinite" nodeType="mainSeq"><p:childTnLst>' + out + '</p:childTnLst></p:cTn></p:seq></p:childTnLst></p:cTn></p:par></p:tnLst></p:timing>'


def moves(clicks, triggers=()):
    """A slide's movements as the format has them. A click: ["click" or "auto", (its wait in ms, "after"?, [effects]), ...]; an effect: a dict of sp, id, cls, sub, dur, flt, p, let, el, wait."""
    n = [2]
    def nid():
        n[0] += 1
        return n[0]
    def effect(e, node):
        tg = '<p:txEl><p:pRg st="%d" end="%d"/></p:txEl>' % e["p"] if "p" in e else "<p:bg/>" if e.get("bg") else e.get("el", "")
        tgt = '<p:tgtEl><p:spTgt spid="%s">%s</p:spTgt></p:tgtEl>' % (e["sp"], tg)
        cls, dur = e.get("cls", "entr"), e.get("dur", 500)
        inner = "" if cls in ("emph", "path") else '<p:set><p:cBhvr><p:cTn id="%d" dur="1" fill="hold"/>%s<p:attrNameLst><p:attrName>style.visibility</p:attrName></p:attrNameLst></p:cBhvr><p:to><p:strVal val="%s"/></p:to></p:set>' % (nid(), tgt, "visible" if cls == "entr" else "hidden")
        if e.get("flt"):
            inner += '<p:animEffect transition="%s" filter="%s"><p:cBhvr><p:cTn id="%d" dur="%d"/>%s</p:cBhvr></p:animEffect>' % ("in" if cls == "entr" else "out", e["flt"], nid(), dur, tgt)
        elif cls == "path":
            inner += '<p:animMotion origin="layout" path="M 0 0 L 0.25 0 E"><p:cBhvr><p:cTn id="%d" dur="%d"/>%s</p:cBhvr></p:animMotion>' % (nid(), dur, tgt)
        elif e["id"] != 1:
            inner += '<p:anim calcmode="lin" valueType="num"><p:cBhvr><p:cTn id="%d" dur="%d"/>%s<p:attrNameLst><p:attrName>ppt_x</p:attrName></p:attrNameLst></p:cBhvr></p:anim>' % (nid(), dur, tgt)
        return '<p:par><p:cTn id="%d" presetID="%d" presetClass="%s" presetSubtype="%d" fill="hold" nodeType="%s"><p:stCondLst><p:cond delay="%d"/></p:stCondLst>%s<p:childTnLst>%s</p:childTnLst></p:cTn></p:par>' % (nid(), e["id"], cls, e.get("sub", 0), node, e.get("wait", 0), '<p:iterate type="lt"><p:tmAbs val="50"/></p:iterate>' if e.get("let") else "", inner)
    def group(c):
        out, first = "", True
        for wait, how, fx in c[1:]:
            part = ""
            for i, e in enumerate(fx):
                part += effect(e, "withEffect" if i else "afterEffect" if how == "after" else "clickEffect" if first and c[0] == "click" else "withEffect")
            first = False
            out += '<p:par><p:cTn id="%d" fill="hold"><p:stCondLst><p:cond delay="%d"/></p:stCondLst><p:childTnLst>%s</p:childTnLst></p:cTn></p:par>' % (nid(), wait, part)
        return '<p:par><p:cTn id="%d" fill="hold"><p:stCondLst><p:cond delay="indefinite"/></p:stCondLst><p:childTnLst>%s</p:childTnLst></p:cTn></p:par>' % (nid(), out)
    seqs = '<p:seq concurrent="1" nextAc="seek"><p:cTn id="2" dur="indefinite" nodeType="mainSeq"><p:childTnLst>%s</p:childTnLst></p:cTn></p:seq>' % "".join(group(c) for c in clicks) if clicks else ""
    for on, e in triggers:
        seqs += '<p:seq concurrent="1" nextAc="seek"><p:cTn id="%d" restart="whenNotActive" fill="hold" nodeType="interactiveSeq"><p:stCondLst><p:cond evt="onClick" delay="0"><p:tgtEl><p:spTgt spid="%d"/></p:tgtEl></p:cond></p:stCondLst><p:childTnLst>%s</p:childTnLst></p:cTn></p:seq>' % (nid(), on, group(["click", (0, "", [e])]))
    return '<p:timing><p:tnLst><p:par><p:cTn id="1" dur="indefinite" restart="never" nodeType="tmRoot"><p:childTnLst>' + seqs + '</p:childTnLst></p:cTn></p:par></p:tnLst></p:timing>'


def package(slides, sections=(), parts=None, extra_types=""):
    """The slides as one file: { name in the zip: bytes } written in one order."""
    parts, types, files = dict(parts or {}), [], []
    def put(name, data):
        files.append((name, data.encode("utf-8") if isinstance(data, str) else data))
    def rels(of, list_):
        put(of, HEAD + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' + "".join('<Relationship Id="%s" Type="%s" Target="%s"%s/>' % (i, t if t.startswith("http") else REL + t, esc(to), ' TargetMode="External"' if out else "") for i, t, to, out in list_) + "</Relationships>")
    T = "application/vnd.openxmlformats-officedocument.presentationml."
    over = [("/ppt/presentation.xml", T + "presentation.main+xml"), ("/ppt/slideMasters/slideMaster1.xml", T + "slideMaster+xml"), ("/ppt/theme/theme1.xml", "application/vnd.openxmlformats-officedocument.theme+xml")]
    over += [("/ppt/slideLayouts/slideLayout%d.xml" % (i + 1), T + "slideLayout+xml") for i in range(4)] + [("/ppt/slides/slide%d.xml" % (i + 1), T + "slide+xml") for i in range(len(slides))]
    noted = [i for i, s in enumerate(slides) if s.o.get("notes")]
    if noted:
        over += [("/ppt/notesMasters/notesMaster1.xml", T + "notesMaster+xml"), ("/ppt/theme/theme2.xml", "application/vnd.openxmlformats-officedocument.theme+xml")] + [("/ppt/notesSlides/notesSlide%d.xml" % (i + 1), T + "notesSlide+xml") for i in noted]
    for p in sorted(parts):
        if p.startswith("charts/"):
            over.append(("/ppt/" + p, "application/vnd.openxmlformats-officedocument.drawingml.chart+xml"))
        elif p.startswith("comments/"):
            over.append(("/ppt/" + p, T + "comments+xml"))
        elif p.startswith("diagrams/"):
            over.append(("/ppt/" + p, "application/vnd.openxmlformats-officedocument.drawingml.diagram" + ("Data+xml" if "data" in p else "Layout+xml") if "drawing" not in p else "application/vnd.ms-office.drawingml.diagramDrawing+xml"))
    put("[Content_Types].xml", HEAD + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>' +
        "".join('<Default Extension="%s" ContentType="%s"/>' % x for x in (("png", "image/png"), ("svg", "image/svg+xml"), ("emf", "image/x-emf"), ("bin", "application/vnd.openxmlformats-officedocument.oleObject"), ("mp4", "video/mp4"), ("wav", "audio/wav"))) + "".join('<Override PartName="%s" ContentType="%s"/>' % x for x in over) + "</Types>")
    rels("_rels/.rels", [("rId1", "officeDocument", "ppt/presentation.xml", False)])
    n = len(slides)
    sec = "".join('<p14:section name="%s" id="{%08X-0000-4000-8000-000000000000}"><p14:sldIdLst>%s</p14:sldIdLst></p14:section>' % (esc(name), i + 1, "".join('<p14:sldId id="%d"/>' % (256 + k) for k in range(a, b))) for i, (name, a, b) in enumerate(sections))
    put("ppt/presentation.xml", HEAD + '<p:presentation %s><p:sldMasterIdLst><p:sldMasterId id="2147483648" r:id="rId1"/></p:sldMasterIdLst>%s<p:sldIdLst>%s</p:sldIdLst><p:sldSz cx="12192000" cy="6858000"/><p:notesSz cx="6858000" cy="9144000"/>%s</p:presentation>' % (
        NS, '<p:notesMasterIdLst><p:notesMasterId r:id="rId3"/></p:notesMasterIdLst>' if noted else "", "".join('<p:sldId id="%d" r:id="rId%d"/>' % (256 + i, 10 + i) for i in range(n)),
        '<p:extLst><p:ext uri="{521415D9-36F7-43E2-AB2F-B90AF26B5E84}"><p14:sectionLst xmlns:p14="http://schemas.microsoft.com/office/powerpoint/2010/main">' + sec + "</p14:sectionLst></p:ext></p:extLst>" if sec else ""))
    rels("ppt/_rels/presentation.xml.rels", [("rId1", "slideMaster", "slideMasters/slideMaster1.xml", False), ("rId2", "theme", "theme/theme1.xml", False)] + ([("rId3", "notesMaster", "notesMasters/notesMaster1.xml", False)] if noted else []) + [("rId%d" % (10 + i), "slide", "slides/slide%d.xml" % (i + 1), False) for i in range(n)])
    put("ppt/theme/theme1.xml", theme())
    put("ppt/slideMasters/slideMaster1.xml", master())
    rels("ppt/slideMasters/_rels/slideMaster1.xml.rels", [("rId%d" % (i + 1), "slideLayout", "../slideLayouts/slideLayout%d.xml" % (i + 1), False) for i in range(4)] + [("rId5", "theme", "../theme/theme1.xml", False)])
    for i, x in enumerate(layouts()):
        put("ppt/slideLayouts/slideLayout%d.xml" % (i + 1), x)
        rels("ppt/slideLayouts/_rels/slideLayout%d.xml.rels" % (i + 1), [("rId1", "slideMaster", "../slideMasters/slideMaster1.xml", False)])
    if noted:
        put("ppt/theme/theme2.xml", theme())
        put("ppt/notesMasters/notesMaster1.xml", HEAD + "<p:notesMaster %s><p:cSld>%s</p:cSld><p:clrMap bg1=\"lt1\" tx1=\"dk1\" bg2=\"lt2\" tx2=\"dk2\" accent1=\"accent1\" accent2=\"accent2\" accent3=\"accent3\" accent4=\"accent4\" accent5=\"accent5\" accent6=\"accent6\" hlink=\"hlink\" folHlink=\"folHlink\"/></p:notesMaster>" % (NS, tree(ph_shape(2, "body", 1, (0.75, 4.8, 6, 4)))))
        rels("ppt/notesMasters/_rels/notesMaster1.xml.rels", [("rId1", "theme", "../theme/theme2.xml", False)])
    for i, s in enumerate(slides):
        rl = [("rId1", "slideLayout", "../slideLayouts/slideLayout%d.xml" % s.layout, False)]
        if s.o.get("notes"):
            rl.append(("rId2", "notesSlide", "../notesSlides/notesSlide%d.xml" % (i + 1), False))
            put("ppt/notesSlides/notesSlide%d.xml" % (i + 1), HEAD + "<p:notes %s><p:cSld>%s</p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:notes>" % (NS, tree('<p:sp><p:nvSpPr><p:cNvPr id="3" name="Notes"/><p:cNvSpPr><a:spLocks noGrp="1"/></p:cNvSpPr><p:nvPr><p:ph type="body" idx="1"/></p:nvPr></p:nvSpPr><p:spPr/>' + body([para(t) for t in s.o["notes"].split("\n")]) + "</p:sp>")))
            rels("ppt/notesSlides/_rels/notesSlide%d.xml.rels" % (i + 1), [("rId1", "notesMaster", "../notesMasters/notesMaster1.xml", False), ("rId2", "slide", "../slides/slide%d.xml" % (i + 1), False)])
        put("ppt/slides/slide%d.xml" % (i + 1), s.xml())
        rels("ppt/slides/_rels/slide%d.xml.rels" % (i + 1), rl + [(a, b, c if out or b == "hyperlink" else "../" + c if not c.startswith("slide") or "/" in c else c, out) for a, b, c, out in s.rels])
    for p in sorted(parts):
        put("ppt/" + p, parts[p])
    buf = io.BytesIO()
    with zipfile.ZipFile(buf, "w", zipfile.ZIP_STORED) as z:
        for name, data in files:
            i = zipfile.ZipInfo(name, (2026, 1, 1, 0, 0, 0))
            i.create_system, i.external_attr = 3, 0o644 << 16
            i.compress_type = zipfile.ZIP_DEFLATED if len(data) > 200 and not name.endswith(".png") else zipfile.ZIP_STORED
            z.writestr(i, data)
    return buf.getvalue()


def web(s, url, kids=""):
    return '<a:hlinkClick r:id="%s"/>' % s.rel("hyperlink", url, True) + kids


def usual():
    a = Slide(1, notes="Say good morning.\nThe harbour opened in spring.")
    a.place("ctrTitle", para("The harbour in one year")).place("subTitle", para("What we did, and what comes next"), 1)
    b = Slide(2, "What we did this year", notes="The third point is the one to stay on.")
    b.place("body", [para(run("Opened two new landing places")), para(run("The ") + run("north quay", 'b="1"') + run(" in March"), 'lvl="1"'), para("With lights along the whole wall", 'lvl="2"'), para("The south quay in June", 'lvl="1"'),
                     para(run("Wrote down every boat: ") + run("the list", "", web(b, "https://example.com/boats"))), para("Read once a week", 'lvl="1"')], 1)
    b.o["timing"] = timing([(3, 1, "entr", i) for i in range(6)])
    b.o["trans"] = '<p:transition spd="med"><p:fade/></p:transition>'
    c = Slide(3, "The view from the north quay")
    c.pic((1, 2, 7.2, 4.05), "media/view.png", nv=' descr="The harbour at noon, the hills behind it"', look=ln(3, "accent1"))
    c.text((8.6, 2, 3.8, 2), [para("Taken in June, from the end of the wall.", kids="", at="")])
    d = Slide(3, "Boats by landing place")
    d.table((1, 2, 9.5, 2.8), (3.5, 2, 2, 2), [["Landing place", ("Spring", "", "", 'algn="r"'), ("Summer", "", "", 'algn="r"'), ("Autumn", "", "", 'algn="r"')], ["North quay", ("120", "", "", 'algn="r"'), ("348", "", "", 'algn="r"'), ("210", "", "", 'algn="r"')],
                                           ["South quay", ("", "", "", 'algn="r"'), ("295", "", "", 'algn="r"'), ("188", "", "", 'algn="r"')], ["Old harbour", ("96", "", "", 'algn="r"'), ("140", "", "", 'algn="r"'), ("77", "", "", 'algn="r"')], ["Closed for the winter from November", "", "", ""]][:4] +
            [[("Closed for the winter from November", 'gridSpan="4"'), ("", 'hMerge="1"'), ("", 'hMerge="1"'), ("", 'hMerge="1"')]])
    e = Slide(3, "Sales by quarter", notes="South passed North's first quarter in the autumn.")
    e.chart((1, 2, 7.5, 4.6), "charts/chart1.xml")
    e.shape((9, 3.2, 2.6, 1), solid("accent2") + ln(1, ""), [para(run("Up by half", 'b="1"', solid("FFFFFF")), 'algn="ctr"')], "rightArrow", "Arrow")
    return package([a, b, c, d, e], (("The year", 0, 3), ("The figures", 3, 5)), {"media/view.png": view(), "charts/chart1.xml": chart()})


FREE = '<a:custGeom><a:avLst/><a:gdLst/><a:ahLst/><a:cxnLst/><a:rect l="0" t="0" r="r" b="b"/><a:pathLst><a:path w="200" h="100"><a:moveTo><a:pt x="0" y="60"/></a:moveTo><a:cubicBezTo><a:pt x="40" y="0"/><a:pt x="80" y="0"/><a:pt x="100" y="50"/></a:cubicBezTo><a:quadBezTo><a:pt x="140" y="100"/><a:pt x="200" y="30"/></a:quadBezTo><a:lnTo><a:pt x="200" y="100"/></a:lnTo><a:lnTo><a:pt x="0" y="100"/></a:lnTo><a:close/></a:path></a:pathLst></a:custGeom>'


def many_points(n):
    return '<a:custGeom><a:avLst/><a:gdLst/><a:ahLst/><a:cxnLst/><a:rect l="0" t="0" r="r" b="b"/><a:pathLst><a:path w="%d" h="100"><a:moveTo><a:pt x="0" y="100"/></a:moveTo>' % n + "".join('<a:lnTo><a:pt x="%d" y="%d"/></a:lnTo>' % (i, 20 + (i * 37) % 60) for i in range(n)) + '<a:lnTo><a:pt x="%d" y="100"/></a:lnTo><a:close/></a:path></a:pathLst></a:custGeom>' % n


def everything():
    S, P = [], {"media/view.png": view(), "media/drawn.svg": SVG, "media/shape.emf": b"\1\0\0\0" + b"\0" * 84, "media/film.mp4": b"\0\0\0\x18ftypisom", "media/sound.wav": b"RIFF\0\0\0\0WAVE", "charts/chart1.xml": chart()}
    ct = 'algn="ctr"'
    # 1 words
    s = Slide(3, "Words")
    s.text((1, 2, 11, 2.6), [para(run("Under", 'u="sng"') + run(" struck", 'strike="sngStrike"') + run(" up", 'baseline="30000"') + run(" down", 'baseline="-25000"') + run(" marked", "", "<a:highlight><a:srgbClr val=\"FFE28A\"/></a:highlight>") + run(" slanted", 'i="1"') + run(" red", "", solid("C0392B")) + run(" large", 'sz="3200"')),
                             para(run("A page", "", web(s, "https://example.com/")) + run(" and a mail", "", web(s, "mailto:harbour@example.com")) + run(" and a file", "", web(s, "file:///C:/harbour.txt")) + run(" and slide 3", "", '<a:hlinkClick r:id="%s" action="ppaction://hlinksldjump"/>' % s.rel("slide", "slide3.xml")))])
    s.place("sldNum", '<a:p><a:fld id="{B6F15528-21DE-4FAA-801E-634DDDAF4B2B}" type="slidenum"><a:rPr lang="en-US"/><a:t>1</a:t></a:fld></a:p>', 12)
    S.append(s)
    # 2 lists
    s = Slide(3, "Lists")
    num = lambda t, l=0, at="": '<a:buFont typeface="+mj-lt"/><a:buAutoNum type="%s"%s/>' % (t, at)
    li = lambda t, k, l=0, more="": para(t, 'marL="%d" indent="-342900" lvl="%d"%s' % (342900 + l * 457200, l, more), k)
    s.text((0.9, 1.9, 3.8, 4.8), [li("First", num("arabicPeriod")), li("Its part", num("alphaLcParenR"), 1), li("Another part", num("alphaLcParenR"), 1), li("Deeper", num("romanLcPeriod"), 2), li("Second", num("arabicPeriod")), li("Third", num("arabicPeriod"))])
    s.text((4.9, 1.9, 3.6, 4.8), [li("From four on", num("arabicPeriod", 0, ' startAt="4"')), li("Five", num("arabicPeriod", 0, ' startAt="4"')), li("A dash", '<a:buClr><a:srgbClr val="D9713C"/></a:buClr><a:buSzPct val="130000"/><a:buFont typeface="Arial"/><a:buChar char="\u2013"/>'), li("A symbol font's tick", '<a:buFont typeface="Wingdings"/><a:buChar char="\u00fc"/>'), li("A picture as a mark", '<a:buBlip><a:blip r:embed="%s"/></a:buBlip>' % s.rel("image", "media/view.png"))])
    s.text((8.8, 1.9, 3.8, 4.8), [para("In the middle", ct), para("At the right", 'algn="r"'), para("Room before and after", "", '<a:spcBef><a:spcPts val="1800"/></a:spcBef><a:spcAft><a:spcPts val="1200"/></a:spcAft>'), para("Lines far apart: two of them to see it here", "", '<a:lnSpc><a:spcPct val="150000"/></a:lnSpc>'), para("", end='<a:endParaRPr lang="en-US" sz="800"/>'), para("A first line that begins further in, and a second one", 'indent="457200"')])
    S.append(s)
    # 3 boxes of words
    s = Slide(3, "Boxes of words")
    s.text((0.9, 1.9, 5, 2.2), [para("Words in two columns run on from the first into the second, as in a paper that is read down one side and then down the other side of the page.")], '<a:bodyPr wrap="square" numCol="2" spcCol="274320"><a:noAutofit/></a:bodyPr>', solid("EEF3F6"))
    s.text((6.2, 1.9, 0.8, 3), [para("Upright")], '<a:bodyPr vert="vert"/>', solid("EEF3F6"))
    s.text((7.3, 1.9, 0.8, 3), [para("Upward")], '<a:bodyPr vert="vert270"/>', solid("EEF3F6"))
    s.text((8.6, 1.9, 3.6, 1.4), [para("At the foot, far in")], '<a:bodyPr lIns="457200" tIns="0" rIns="0" bIns="182880" anchor="b"/>', solid("EEF3F6"))
    s.text((8.6, 3.6, 3.6, 1.2), [para("Words the file made smaller to fit their box, by a size it wrote down beside them for whoever opens it", 'marL="0"')], '<a:bodyPr wrap="square"><a:normAutofit fontScale="70000" lnSpcReduction="20000"/></a:bodyPr>', solid("EEF3F6"))
    s.text((0.9, 4.5, 2, 0.5), [para("One line that runs past its narrow box")], '<a:bodyPr wrap="none"/>')
    S.append(s)
    # 4 letters
    s = Slide(3, "Letters")
    s.text((0.9, 2, 5, 1.6), [para(run("Round the bay", 'sz="3600"'), ct)], '<a:bodyPr wrap="none"><a:prstTxWarp prst="textArchUp"><a:avLst/></a:prstTxWarp></a:bodyPr>')
    s.text((6.5, 2, 5, 1.6), [para(run("A wave", 'sz="3600"'), ct)], '<a:bodyPr wrap="none"><a:prstTxWarp prst="textWave1"><a:avLst/></a:prstTxWarp></a:bodyPr>')
    s.text((0.9, 4.2, 3.6, 1), [para(run("Outlined", 'sz="4000" b="1"', ln(1.5, "accent2") + solid("FFFFFF")))])
    s.text((4.7, 4.2, 3.6, 1), [para(run("Running", 'sz="4000" b="1"', '<a:gradFill><a:gsLst><a:gs pos="0"><a:schemeClr val="accent1"/></a:gs><a:gs pos="100000"><a:schemeClr val="accent2"/></a:gs></a:gsLst><a:lin ang="0"/></a:gradFill>'))])
    s.text((8.5, 4.2, 3.6, 1), [para(run("Glowing", 'sz="4000" b="1"', solid("accent1") + '<a:effectLst><a:glow rad="101600"><a:schemeClr val="accent4"><a:alpha val="50000"/></a:schemeClr></a:glow></a:effectLst>'))])
    S.append(s)
    # 5 shapes
    s = Slide(3, "Shapes")
    grad = lambda k: '<a:gradFill rotWithShape="1"><a:gsLst><a:gs pos="0"><a:schemeClr val="accent1"/></a:gs><a:gs pos="60000"><a:schemeClr val="accent6"/></a:gs><a:gs pos="100000"><a:srgbClr val="FFFFFF"/></a:gs></a:gsLst>%s</a:gradFill>' % k
    s.shape((0.9, 1.9, 2.2, 1.3), grad('<a:lin ang="2700000" scaled="0"/>'), form="roundRect", av='<a:gd name="adj" fmla="val 30000"/>')
    s.shape((3.4, 1.9, 1.4, 1.4), grad('<a:path path="circle"><a:fillToRect l="50000" t="50000" r="50000" b="50000"/></a:path>'), form="ellipse")
    s.shape((5.1, 1.9, 2.2, 1.3), '<a:pattFill prst="wdUpDiag"><a:fgClr><a:schemeClr val="accent1"/></a:fgClr><a:bgClr><a:srgbClr val="FFFFFF"/></a:bgClr></a:pattFill>' + ln(1, "accent1"), form="hexagon")
    s.shape((7.6, 1.9, 2, 1.4), '<a:blipFill><a:blip r:embed="%s"/><a:stretch><a:fillRect/></a:stretch></a:blipFill>' % s.rel("image", "media/view.png") + ln(2, "accent2"), form="heart", name="Heart")
    s.shape((9.9, 1.9, 2.2, 1.3), solid("accent3", '<a:alpha val="40000"/>') + ln(3, "accent3", '<a:prstDash val="dash"/>'), form="octagon")
    s.shape((0.9, 3.7, 3, 1.4), solid("accent5") + ln(2, "dk2"), form=FREE, name="Hill")
    s.shape((4.2, 3.7, 1.8, 1.2), solid("accent4") + ln(6, "dk2", at='cmpd="dbl"') + '<a:effectLst><a:outerShdw blurRad="76200" dist="50800" dir="2700000" algn="tl"><a:srgbClr val="000000"><a:alpha val="40000"/></a:srgbClr></a:outerShdw></a:effectLst>')
    s.shape((6.4, 3.7, 1.8, 1.2), solid("accent1") + '<a:effectLst><a:glow rad="127000"><a:schemeClr val="accent2"><a:alpha val="50000"/></a:schemeClr></a:glow></a:effectLst>', form="ellipse")
    s.shape((8.6, 3.7, 1.8, 1.2), solid("accent2") + '<a:effectLst><a:softEdge rad="63500"/></a:effectLst>')
    s.shape((10.7, 3.7, 1.5, 1.2), solid("accent6") + '<a:effectLst><a:reflection stA="50000" endPos="40000" dist="25400" dir="5400000" sy="-100000" algn="bl"/></a:effectLst>')
    s.shape((0.9, 5.5, 3, 1.2), solid("accent1") + ln(1, ""), form=many_points(4600), name="Coast")
    s.shape((4.4, 5.5, 2, 1.2), solid("accent2") + '<a:sp3d><a:bevelT w="101600" h="101600"/></a:sp3d>', form="roundRect")
    S.append(s)
    # 6 words on shapes
    s = Slide(3, "Words on shapes")
    s.shape((0.9, 1.9, 3, 1.4), solid("accent1") + ln(1, ""), [para(run("One look", 'sz="2000"', solid("FFFFFF")), ct)], "roundRect")
    s.shape((4.3, 1.9, 3.4, 1.8), solid("accent2") + ln(1, ""), [para(run("Two ", 'sz="2400" b="1"', solid("FFFFFF")) + run("looks", 'sz="1400"', solid("1F2A33")), ct)], "ellipse")
    s.shape((8.2, 1.9, 4, 2), solid("EEF3F6") + ln(1, "accent1"), [li("A list", '<a:buChar char="\u2022"/>'), li("on a shape", '<a:buChar char="\u2022"/>')], "flowChartAlternateProcess", pr='<a:bodyPr anchor="ctr"/>')
    s.shape((1.2, 4.4, 2.6, 1.2), solid("accent3") + ln(1, ""), [para(run("Turned", 'sz="2000"', solid("FFFFFF")), ct)], "rect", more=' rot="1200000"')
    s.shape((4.8, 4.4, 2.6, 1.2), solid("accent5") + ln(1, ""), [para(run("Flipped", 'sz="2000"', solid("FFFFFF")), ct)], "rightArrow", more=' flipH="1"')
    s.shape((8.2, 4.4, 3, 1.4), "", [para(run("By its style", 'sz="2000"'), ct)], "rect", style='<p:style><a:lnRef idx="2"><a:schemeClr val="accent1"><a:shade val="50000"/></a:schemeClr></a:lnRef><a:fillRef idx="1"><a:schemeClr val="accent1"/></a:fillRef><a:effectRef idx="0"><a:schemeClr val="accent1"/></a:effectRef><a:fontRef idx="minor"><a:schemeClr val="lt1"/></a:fontRef></p:style>')
    S.append(s)
    # 7 lines
    s = Slide(3, "Lines")
    a = s.shape((1, 2, 1.8, 1), solid("accent1"), name="From")
    b = s.shape((5, 4, 1.8, 1), solid("accent2"), name="To")
    s.line((2.8, 2.5, 3.1, 1.5), ln(2, "dk2", '<a:tailEnd type="triangle" w="lg" len="lg"/>'), "bentConnector2", ends='<a:stCxn id="%d" idx="3"/><a:endCxn id="%d" idx="0"/>' % (a, b))
    s.line((7.4, 2, 2, 2), ln(2, "accent3", '<a:headEnd type="oval"/><a:tailEnd type="stealth"/>'), "bentConnector3", av='<a:gd name="adj1" fmla="val 25000"/>')
    s.line((10, 2, 2, 2), ln(3, "accent5", '<a:prstDash val="sysDot"/>'), "curvedConnector3")
    s.line((7.4, 5, 4.6, 0), ln(4, "accent4", '<a:prstDash val="lgDashDot"/><a:tailEnd type="arrow" w="sm" len="sm"/>'))
    s.line((1, 6.2, 3, 0.6), ln(1, "dk2"), more=' flipV="1"')
    S.append(s)
    # 8 groups, names, clicks
    s = Slide(3, "Groups and clicks")
    i, j, k, m = s.nid(), s.nid(), s.nid(), s.nid()
    sp = lambda n, name, box, c, form="rect", nv="/>": '<p:sp><p:nvSpPr><p:cNvPr id="%d" name="%s"%s<p:cNvSpPr/><p:nvPr/></p:nvSpPr><p:spPr>%s<a:prstGeom prst="%s"><a:avLst/></a:prstGeom>%s</p:spPr></p:sp>' % (n, name, nv, xfrm(*box), form, solid(c))
    grp = lambda n, name, box, inner, kids, more="": '<p:grpSp><p:nvGrpSpPr><p:cNvPr id="%d" name="%s"/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr>%s</p:grpSpPr>%s</p:grpSp>' % (n, name, xfrm(*box, more=more).replace("</a:xfrm>", '<a:chOff x="%d" y="%d"/><a:chExt cx="%d" cy="%d"/></a:xfrm>' % tuple(round(v * 914400) for v in inner)), kids)
    s.add(grp(i, "Boat", (1, 2, 4, 2), (0, 0, 8, 4), sp(j, "Hull", (0, 2, 8, 2), "accent1", "flowChartManualOperation") + grp(k, "Rig", (3, 0, 2, 2), (0, 0, 2, 2), sp(m, "Sail", (0, 0, 2, 2), "accent2", "rtTriangle")), ' rot="600000"'))
    s.shape((6, 2, 2.4, 1), solid("accent3"), [para(run("To slide 3", "", solid("FFFFFF")), ct)], "roundRect", "Go to three", nv='><a:hlinkClick r:id="%s" action="ppaction://hlinksldjump"/>' % s.rel("slide", "slide3.xml"))
    s.shape((9, 2, 2.4, 1), solid("accent4"), form="actionButtonForwardNext", name="Next", nv='><a:hlinkClick r:id="" action="ppaction://hlinkshowjump?jump=nextslide"/>')
    s.shape((6, 3.6, 2.4, 1), solid("accent5"), [para(run("A page", "", solid("FFFFFF")), ct)], "ellipse", "A page of the web", nv='>' + web(s, "https://example.com/harbour"))
    s.shape((9, 3.6, 2.4, 1), solid("accent6"), [para(run("Hidden", "", solid("FFFFFF")), ct)], name="Hidden one", nv=' hidden="1"')
    s.shape((6, 5.2, 2.4, 1), solid("dk2"), [para(run("A program", "", solid("FFFFFF")), ct)], name="Program", nv='><a:hlinkClick r:id="%s" action="ppaction://program"/>' % s.rel("hyperlink", "calc.exe", True))
    S.append(s)
    # 9 pictures
    s = Slide(3, "Pictures")
    s.pic((0.9, 1.9, 2.6, 2), "media/view.png", '<a:srcRect l="20000" t="10000" r="25000" b="5000"/>')
    s.pic((3.8, 1.9, 2.2, 2.2), "media/view.png", geom='<a:prstGeom prst="ellipse"><a:avLst/></a:prstGeom>', look=ln(4, "accent2"), nv=' descr="The harbour, round"')
    s.pic((6.4, 1.9, 2.6, 1.46), "media/view.png", blip='<a:alphaModFix amt="45000"/>')
    s.pic((9.4, 1.9, 2.6, 1.46), "media/view.png", blip='<a:lum bright="20000"/>', more=' rot="900000"')
    s.pic((0.9, 4.5, 2.4, 1.6), "media/drawn.svg")
    s.pic((3.8, 4.5, 2.4, 1.6), "media/shape.emf")
    s.pic((6.6, 4.5, 2.4, 1.6), "https://example.com/far.png", link=True)
    s.pic((9.4, 4.5, 2.6, 1.46), "media/view.png", geom='<a:prstGeom prst="snip2DiagRect"><a:avLst/></a:prstGeom>', more=' flipH="1"', look='<a:effectLst><a:outerShdw blurRad="127000" dist="63500" dir="2700000"><a:srgbClr val="000000"><a:alpha val="50000"/></a:srgbClr></a:outerShdw></a:effectLst>')
    S.append(s)
    # 10 films and what other programs left
    MCNS = 'xmlns:mc="http://schemas.openxmlformats.org/markup-compatibility/2006" xmlns:m="http://schemas.openxmlformats.org/officeDocument/2006/math" xmlns:a14="http://schemas.microsoft.com/office/drawing/2010/main" xmlns:p14="http://schemas.microsoft.com/office/powerpoint/2010/main"'
    s = Slide(3, "Films and other programs")
    s.pic((0.9, 1.9, 3.2, 1.8), "media/view.png", media='<a:videoFile r:link="%s"/>' % s.rel("video", "media/film.mp4"))
    s.pic((4.5, 1.9, 0.8, 0.8), "media/view.png", media='<a:audioFile r:link="%s"/>' % s.rel("audio", "media/sound.wav"))
    pic = lambda n, box: '<p:pic><p:nvPicPr><p:cNvPr id="%d" name="Its picture"/><p:cNvPicPr/><p:nvPr/></p:nvPicPr><p:blipFill><a:blip r:embed="%s"/><a:stretch><a:fillRect/></a:stretch></p:blipFill><p:spPr>%s<a:prstGeom prst="rect"><a:avLst/></a:prstGeom></p:spPr></p:pic>' % (n, s.rel("image", "media/view.png"), xfrm(*box))
    s.frame((6, 1.9, 3, 1.7), "http://schemas.openxmlformats.org/presentationml/2006/ole", '<p:oleObj name="Sheet" r:id="%s" imgW="100" imgH="100" progId="Sheet"><p:embed/>%s</p:oleObj>' % (s.rel("oleObject", "embeddings/one.bin"), pic(s.nid(), (6, 1.9, 3, 1.7))), "Object")
    P["embeddings/one.bin"] = b"\0" * 16
    s.add('<mc:AlternateContent %s><mc:Choice Requires="a14"><p:sp><p:nvSpPr><p:cNvPr id="%d" name="Equation"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr><p:spPr>%s<a:prstGeom prst="rect"><a:avLst/></a:prstGeom></p:spPr><p:txBody><a:bodyPr/><a:p><a14:m><m:oMath><m:r><m:t>a=b</m:t></m:r></m:oMath></a14:m></a:p></p:txBody></p:sp></mc:Choice><mc:Fallback>%s</mc:Fallback></mc:AlternateContent>' % (MCNS, s.nid(), xfrm(0.9, 4.4, 3, 1), pic(s.nid(), (0.9, 4.4, 3, 1))))
    s.add('<mc:AlternateContent %s><mc:Choice Requires="p14"><p:contentPart r:id="rId1"/></mc:Choice><mc:Fallback>%s</mc:Fallback></mc:AlternateContent>' % (MCNS, pic(s.nid(), (4.5, 4.4, 2, 1.2))))
    S.append(s)
    # 11 tables
    s = Slide(3, "Tables")
    edge = lambda side, w, c: '<a:%s w="%d">%s</a:%s>' % (side, w * E, solid(c), side)
    s.table((0.9, 1.9, 5.4, 2.4), (1.8, 1.2, 1.2, 1.2), [["Name", "One", "Two", "Three"], [("Two rows high", 'rowSpan="2"', '<a:tcPr anchor="ctr"/>'), ("Two wide", 'gridSpan="2"', "", ct), ("", 'hMerge="1"'), "3"], [("", 'vMerge="1"'), "4", ("5", "", "<a:tcPr>" + solid("F4C95D") + "</a:tcPr>"), "6"], ["Sum", "7", "8", "9"]], 'firstRow="1" firstCol="1" lastRow="1" bandRow="1"', "073A0DAA-6AF3-43AB-8588-CEC1D06C72B9", 0.5)
    s.table((6.8, 1.9, 5.4, 2.4), (1.8, 1.8, 1.8), [["Plain", ("Lined", "", "<a:tcPr>" + edge("lnL", 3, "accent2") + edge("lnR", 3, "accent2") + edge("lnT", 3, "accent2") + edge("lnB", 3, "accent2") + "</a:tcPr>"), ("Foot", "", '<a:tcPr anchor="b" marL="274320"/>')], [([para(run("Bold", 'b="1"') + run(" and "), 'algn="r"'), para(run("red", "", solid("C0392B")), 'algn="r"')], ""), ([para("a", "", '<a:buChar char="\u2022"/>'), para("b", "", '<a:buChar char="\u2022"/>')], ""), (run("A link", "", web(s, "https://example.com/")), "")]], "", "5940675A-B579-460E-94D1-54222C63F5DA", 0.8)
    s.table((0.9, 5, 5.4, 1.2), (1.8, 1.8, 1.8), [["Dark", "style", "two"], ["1", "2", "3"]], 'firstRow="1" bandRow="1"', "E8034E78-7F5D-4C2E-B375-FC64B27BC917", 0.5)
    s.table((6.8, 5, 5.4, 1.2), (1.8, 1.8, 1.8), [["Light", "style", "one"], ["1", "2", "3"], ["4", "5", "6"]], 'firstRow="1" bandRow="1"', "3B4B98B0-60AC-42C2-AFA5-B58CD77FA1E5", 0.4)
    S.append(s)
    # 12 a table beyond what a slide's table holds
    s = Slide(3, "A table of fourteen columns")
    s.table((0.6, 2, 12, 3), (0.857,) * 14, [["C%d" % c for c in range(1, 15)]] + [[str(r * c) for c in range(1, 15)] for r in range(1, 5)], high=0.45)
    S.append(s)
    # 13 a chart and a diagram
    s = Slide(3, "Sales by quarter")
    s.chart((0.9, 1.9, 6, 4.4), "charts/chart1.xml")
    s.frame((7.4, 1.9, 4.6, 4.4), "http://schemas.openxmlformats.org/drawingml/2006/diagram", '<dgm:relIds xmlns:dgm="http://schemas.openxmlformats.org/drawingml/2006/diagram" r:dm="%s" r:lo="%s" r:qs="" r:cs=""/>' % (s.rel("diagramData", "diagrams/data1.xml"), s.rel("diagramLayout", "diagrams/layout1.xml")), "Diagram")
    P["diagrams/data1.xml"] = HEAD + '<dgm:dataModel xmlns:dgm="http://schemas.openxmlformats.org/drawingml/2006/diagram" ' + NS + '><dgm:ptLst/><dgm:cxnLst/></dgm:dataModel>'
    P["diagrams/layout1.xml"] = HEAD + '<dgm:layoutDef xmlns:dgm="http://schemas.openxmlformats.org/drawingml/2006/diagram" ' + NS + '/>'
    S.append(s)
    # 14 hidden, with notes
    s = Slide(3, "Kept for questions", hide=True, notes="Only if someone asks.\nThe answer is in the list.")
    s.text((1, 2, 8, 1), [para("This slide does not show when it is presented.")])
    S.append(s)
    # 15 to 18 grounds
    s = Slide(3, "A ground that runs", bg='<p:bg><p:bgPr><a:gradFill><a:gsLst><a:gs pos="0"><a:srgbClr val="17435B"/></a:gs><a:gs pos="100000"><a:srgbClr val="4F9DA6"/></a:gs></a:gsLst><a:lin ang="5400000"/></a:gradFill><a:effectLst/></p:bgPr></p:bg>')
    s.shape((1, 2.2, 5, 2), solid("FFFFFF") + ln(1, ""), [para(run("Dark words on a white card", 'sz="2000"', solid("1F2A33")), ct)], "roundRect")
    s.text((7, 2.2, 5, 1), [para(run("White words on the ground", 'sz="2000"', solid("FFFFFF")))])
    S.append(s)
    s = Slide(4, None, bg="")
    s.o["bg"] = '<p:bg><p:bgPr><a:blipFill><a:blip r:embed="%s"/><a:stretch><a:fillRect/></a:stretch></a:blipFill><a:effectLst/></p:bgPr></p:bg>' % s.rel("image", "media/view.png")
    s.place("title", para("A ground with a picture"))
    s.pic(None, "media/view.png", geom="", ph='<p:ph type="pic" idx="13"/>')
    S.append(s)
    s = Slide(4, "A ground with a pattern", bg='<p:bg><p:bgPr><a:pattFill prst="pct10"><a:fgClr><a:srgbClr val="2A6F97"/></a:fgClr><a:bgClr><a:srgbClr val="FFFFFF"/></a:bgClr></a:pattFill><a:effectLst/></p:bgPr></p:bg>')
    S.append(s)
    s = Slide(4, "A ground of the theme's, without the master's band", bg='<p:bg><p:bgRef idx="1002"><a:schemeClr val="accent6"/></p:bgRef></p:bg>')
    S.append(s)
    # 19 the colours turned round
    s = Slide(4, "Light words on a dark ground", map='<p:clrMapOvr><a:overrideClrMapping bg1="dk1" tx1="lt1" bg2="dk2" tx2="lt2" accent1="accent1" accent2="accent2" accent3="accent3" accent4="accent4" accent5="accent5" accent6="accent6" hlink="hlink" folHlink="folHlink"/></p:clrMapOvr>', bg='<p:bg><p:bgRef idx="1001"><a:schemeClr val="bg1"/></p:bgRef></p:bg>')
    s.text((1, 2.4, 6, 1), [para("Written in the theme's first colour for words")])
    S.append(s)
    # 20 how it comes in, times, comments, movements
    s = Slide(3, "Movements", trans='<p:transition spd="slow" advTm="5000"><p:wheel spokes="4"/></p:transition>')
    x = s.shape((1, 2, 2, 1), solid("accent1"), name="Fades in")
    y = s.shape((4, 2, 2, 1), solid("accent2"), name="Spins")
    z = s.shape((7, 2, 2, 1), solid("accent3"), name="Swivels in")
    s.o["timing"] = timing([(x, 10, "entr", None), (y, 8, "emph", None), (z, 45, "entr", None)])
    s.rel("comments", "comments/comment1.xml")
    P["comments/comment1.xml"] = HEAD + '<p:cmLst %s><p:cm authorId="0" dt="2026-01-01T00:00:00.000" idx="1"><p:pos x="10" y="10"/><p:text>Is this still true?</p:text></p:cm><p:cm authorId="0" dt="2026-01-01T00:00:00.000" idx="2"><p:pos x="10" y="10"/><p:text>Yes.</p:text></p:cm></p:cmLst>' % NS
    S.append(s)
    # 21 a very full slide
    s = Slide(4, "Three hundred small things")
    for n in range(300):
        s.shape((0.9 + (n % 30) * 0.38, 2 + n // 30 * 0.45, 0.3, 0.3), solid("accent%d" % (n % 6 + 1)), form=("rect", "ellipse", "triangle")[n % 3])
    S.append(s)
    return package(S, (("Words and things", 0, 13), ("Slides", 13, 21)), P)


def sixty(big=1600, slides=60):
    """Sixty slides (or as many as asked), each with a large picture of its own (one in three also with the one they share), a list and a table."""
    P, S = {"media/shared.png": view(480, 270)}, []
    import random
    r = random.Random(60)
    for n in range(slides):
        noise = [r.randrange(256) for _ in range(4096)]
        P["media/large%d.png" % n] = png(big, big * 9 // 16, lambda x, y, n=n, q=noise: ((x * 255 // big + n * 7) % 256, q[(x // 3 * 31 + y // 3 * 17) % 4096], (y * 2 + n) % 256)) if n < 6 else P["media/large%d.png" % (n % 6)][:-12] + b""
        if n >= 6:      # another picture's bytes with a word of its own at the end, so no two are the same
            w = b"n%d" % n
            t = b"tEXt" + b"Slide\0" + w
            P["media/large%d.png" % n] += struct.pack(">I", len(t) - 4) + t + struct.pack(">I", zlib.crc32(t) & 0xFFFFFFFF) + b"\0\0\0\0IEND\xaeB`\x82"
        s = Slide(3, "Slide %d of a long year" % (n + 1), notes="What to say on slide %d." % (n + 1))
        s.pic((0.9, 1.9, 6, 3.375), "media/large%d.png" % n)
        s.text((7.2, 1.9, 5, 2.4), [para(run("A point about month %d" % (n % 12 + 1)), 'marL="285750" indent="-285750"', '<a:buChar char="\u2022"/>') for _ in range(4)])
        if n % 3 == 0:
            s.pic((7.2, 4.6, 3.2, 1.8), "media/shared.png")
        else:
            s.table((7.2, 4.6, 5, 1.6), (2, 1.5, 1.5), [["Name", "In", "Out"], ["North", "12", "9"], ["South", "7", "11"]], high=0.45)
        S.append(s)
    return package(S, (("First half", 0, slides // 2), ("Second half", slides // 2, slides)), P)


def plot(parts, title="", legend="b", days=False, second=None):
    """A chart's part of any kind: `parts` [(the kind's element, its own children first, [(a series' name, its names or its places across, its figures, its colour, more)])]."""
    def ref(tag, vals, num, form="General"):
        k = "num" if num else "str"
        return "<c:%s><c:%sRef><c:f>Sheet1!A2</c:f><c:%sCache>%s<c:ptCount val=\"%d\"/>%s</c:%sCache></c:%sRef></c:%s>" % (tag, k, k, "<c:formatCode>%s</c:formatCode>" % esc(form) if num else "", len(vals), "".join('<c:pt idx="%d"><c:v>%s</c:v></c:pt>' % (i, esc(str(v))) for i, v in enumerate(vals) if v is not None), k, k, tag)
    x, n = "", 0
    for kind, head, series in parts:
        x += "<c:%s>%s" % (kind, head)
        for name, cats, vals, colour, more in series:
            xy = kind in ("scatterChart", "bubbleChart")
            look = "<a:ln w=\"28575\">%s</a:ln>" % solid(colour) if kind in ("lineChart", "radarChart", "scatterChart", "stockChart") else solid(colour)
            x += '<c:ser><c:idx val="%d"/><c:order val="%d"/>%s<c:spPr>%s</c:spPr>%s%s%s%s</c:ser>' % (n, n, ref("tx", [name], False) if name else "", look, more.get("pts", ""), ref("xVal" if xy else "cat", cats, xy or days, "yyyy\\-mm\\-dd" if days else "General"), ref("yVal" if xy else "val", vals, True, more.get("form", "General")), ref("bubbleSize", more["size"], True) if "size" in more else "")
            n += 1
        x += "".join('<c:axId val="%d"/>' % v for v in ((3, 4) if second == kind else (1, 2))) + "</c:%s>" % kind
    if not any(k in ("pieChart", "doughnutChart") for k, h, l in parts):
        x += '<c:catAx><c:axId val="1"/><c:delete val="0"/><c:crossAx val="2"/></c:catAx><c:valAx><c:axId val="2"/><c:delete val="0"/><c:majorGridlines/><c:crossAx val="1"/><c:crosses val="autoZero"/></c:valAx>'
        if second:
            x += '<c:catAx><c:axId val="3"/><c:delete val="1"/><c:crossAx val="4"/></c:catAx><c:valAx><c:axId val="4"/><c:delete val="0"/><c:crossAx val="3"/><c:crosses val="max"/></c:valAx>'
    return (HEAD + '<c:chartSpace xmlns:c="%s" %s><c:chart>%s<c:autoTitleDeleted val="%d"/><c:plotArea><c:layout/>%s</c:plotArea>%s</c:chart></c:chartSpace>' % (CHART, NS, '<c:title><c:tx><c:rich><a:bodyPr/><a:p><a:r><a:t>%s</a:t></a:r></a:p></c:rich></c:tx></c:title>' % esc(title) if title else "", 0 if title else 1, x, '<c:legend><c:legendPos val="%s"/></c:legend>' % legend if legend else ""))


def charts():
    """A slide a kind of chart, each with the figures it shows and no workbook beside them."""
    bay, qs = ("North bay", "West bay", "East bay", "Old bay"), ("Q3", "Q4", "Q1", "Q2")
    two = lambda more={}: [("Boats", bay, (12, 31, 9, 22), "accent1", more), ("Crews", bay, (8, 14, 6, 17), "accent2", more)]
    bar = lambda d, g: '<c:barDir val="%s"/><c:grouping val="%s"/>' % (d, g)
    dot = lambda *c: "".join('<c:dPt><c:idx val="%d"/><c:spPr>%s</c:spPr></c:dPt>' % (i, solid(x)) for i, x in enumerate(c))
    P = [
        ("Columns side by side", plot([("barChart", bar("col", "clustered"), two())], "Boats and crews")),
        ("Columns stacked", plot([("barChart", bar("col", "stacked"), two())], "Boats and crews, one on the other", "r")),
        ("Columns to a hundred", plot([("barChart", bar("col", "percentStacked"), two())], "Boats and crews, shares")),
        ("One row of columns", plot([("barChart", bar("col", "clustered"), [("Boats", qs, (12, 31, None, 22), "accent3", {})])], "", None)),
        ("Bars", plot([("barChart", bar("bar", "clustered") + "<c:dLbls><c:showVal val=\"1\"/></c:dLbls>", [("Boats", bay, (12, 31, 9, 22), "accent4", {})])], "Boats by bay")),
        ("Lines", plot([("lineChart", '<c:grouping val="standard"/>', [("Boats", qs, (12, 31, 9, 22), "accent1", {}), ("Crews", qs, (8, 14, 6, 17), "accent2", {}), ("Guests", qs, (3, 9, 1, 7), "accent3", {})])], "Through the year")),
        ("Areas", plot([("areaChart", '<c:grouping val="stacked"/>', two())], "Boats and crews, filled")),
        ("A pie", plot([("pieChart", '<c:varyColors val="1"/>', [("Share", bay, (0.4, 0.3, 0.2, 0.1), "accent1", {"pts": dot("accent6", "accent5", "accent4", "accent3"), "form": "0%"})])], "Shares by bay", "r")),
        ("A ring", plot([("doughnutChart", '<c:varyColors val="1"/>', [("Boats", bay, (12, 31, 9, 22), "accent1", {})])], "Boats by bay, a ring", "r")),
        ("Columns and a line", plot([("barChart", bar("col", "clustered"), [("Boats", qs, (12, 31, 9, 22), "accent1", {})]), ("lineChart", '<c:grouping val="standard"/>', [("Share late", qs, (0.1, 0.25, 0.05, 0.2), "accent2", {"form": "0.0%"})])], "Boats, and the share that came late", "b", False, "lineChart")),
        ("Points", plot([("scatterChart", '<c:scatterStyle val="lineMarker"/>', [("", (1.5, 2, 3.25, 4), (10, 14, 9, 21), "accent1", {})])], "Length against crew", None)),
        ("Bubbles", plot([("bubbleChart", "", [("Boats", (1, 2, 3), (10, 14, 9), "accent2", {"size": (4, 9, 2)})])], "Length, crew and age", None)),
        ("A radar", plot([("radarChart", '<c:radarStyle val="marker"/>', [("Boats", bay, (12, 31, 9, 22), "accent1", {})])], "The bays compared")),
        ("Days", plot([("lineChart", '<c:grouping val="standard"/>', [("Boats", (46023, 46054, 46082, 46113), (12, 31, 9, 22), "accent1", {})])], "By day", None, True)),
        ("Highs and lows", plot([("stockChart", "", [("High", qs, (12, 31, 9, 22), "accent1", {}), ("Low", qs, (8, 14, 6, 17), "accent2", {})])], "The tide")),
    ]
    S, parts = [], {}
    for i, (t, x) in enumerate(P):
        s = Slide(3, t)
        parts["charts/chart%d.xml" % (i + 1)] = x
        s.chart((1, 1.9, 8, 4.8), "charts/chart%d.xml" % (i + 1))
        S.append(s)
    CX = "http://schemas.microsoft.com/office/drawing/2014/chartex"
    s = Slide(3, "Steps from one figure to another")
    parts["charts/chartEx1.xml"] = (HEAD + '<cx:chartSpace xmlns:cx="%s" %s><cx:chartData><cx:data id="0"><cx:strDim type="cat"><cx:lvl ptCount="4">%s</cx:lvl></cx:strDim><cx:numDim type="val"><cx:lvl ptCount="4" formatCode="General">%s</cx:lvl></cx:numDim></cx:data></cx:chartData>'
        '<cx:chart><cx:title><cx:tx><cx:rich><a:bodyPr/><a:p><a:r><a:t>From spring to autumn</a:t></a:r></a:p></cx:rich></cx:tx></cx:title><cx:plotArea><cx:plotAreaRegion><cx:series layoutId="waterfall" uniqueId="{0}"><cx:tx><cx:txData><cx:f>Sheet1!B1</cx:f><cx:v>Boats</cx:v></cx:txData></cx:tx><cx:dataId val="0"/></cx:series></cx:plotAreaRegion></cx:plotArea></cx:chart></cx:chartSpace>' % (
            CX, NS, "".join('<cx:pt idx="%d">%s</cx:pt>' % (i, x) for i, x in enumerate(("Spring", "New", "Sold", "Autumn"))), "".join('<cx:pt idx="%d">%s</cx:pt>' % (i, x) for i, x in enumerate((20, 8, -5, 23)))))
    rid = s.rel("http://schemas.microsoft.com/office/2014/relationships/chartEx", "charts/chartEx1.xml")
    keep = len(s.things)
    s.frame((1, 1.9, 8, 4.8), "http://schemas.microsoft.com/office/drawing/2014/chartex", '<cx:chart xmlns:cx="%s" r:id="%s"/>' % (CX, rid), "Chart")
    f = s.things.pop()
    assert len(s.things) == keep
    s.things.append('<mc:AlternateContent xmlns:mc="http://schemas.openxmlformats.org/markup-compatibility/2006"><mc:Choice xmlns:cx1="http://schemas.microsoft.com/office/drawing/2015/9/8/chartex" Requires="cx1">%s</mc:Choice><mc:Fallback><p:sp><p:nvSpPr><p:cNvPr id="99" name=""/><p:cNvSpPr/><p:nvPr/></p:nvSpPr><p:spPr>%s<a:prstGeom prst="rect"><a:avLst/></a:prstGeom></p:spPr>%s</p:sp></mc:Fallback></mc:AlternateContent>' % (f, xfrm(1, 1.9, 8, 4.8), body([para("Another drawing for a program that does not know this chart")])))
    S.append(s)
    return package(S, (), parts)


def kinds():
    """The charts that are not simply one of the app's: each named with what the app draws in its place, and those whose names or figures are awkward."""
    bay, qs = ("North bay", "West bay", "East bay", "Old bay"), ("Q3", "Q4", "Q1", "Q2")
    two = lambda a={}, b={}: [("Boats", bay, (12, 31, 9, 22), "accent1", a), ("Crews", bay, (8, 14, 6, 17), "accent2", b)]
    bar = lambda d, g: '<c:barDir val="%s"/><c:grouping val="%s"/>' % (d, g)
    dot = lambda **c: "".join('<c:dPt><c:idx val="%s"/><c:spPr>%s</c:spPr></c:dPt>' % (i[1:], solid(x)) for i, x in c.items())
    std, days = '<c:grouping val="standard"/>', tuple(range(46023, 46054))
    called = lambda x, across, up: x.replace('<c:catAx><c:axId val="1"/>', '<c:catAx><c:axId val="1"/><c:axPos val="b"/><c:title><c:tx><c:rich><a:bodyPr/><a:p><a:r><a:t>%s</a:t></a:r></a:p></c:rich></c:tx></c:title>' % across).replace('<c:valAx><c:axId val="2"/>', '<c:valAx><c:axId val="2"/><c:axPos val="l"/><c:title><c:tx><c:rich><a:bodyPr/><a:p><a:r><a:t>%s</a:t></a:r></a:p></c:rich></c:tx></c:title>' % up)
    P = [
        ("Bars side by side", called(plot([("barChart", bar("bar", "clustered"), two())], "Boats and crews"), "Bay", "How many")),
        ("Areas one behind the other", plot([("areaChart", std, two())], "Boats and crews")),
        ("Lines on each other", plot([("lineChart", '<c:grouping val="stacked"/>', two())], "Boats and crews")),
        ("Below zero", plot([("barChart", bar("col", "stacked"), [("In", qs, (12, 31, 9, 22), "accent1", {}), ("Out", qs, (-8, -14.5, None, -17), "accent2", {})])], "In and out")),
        ("Stacked columns and a line", plot([("barChart", bar("col", "stacked"), two()), ("lineChart", std, [("Guests", bay, (3, 9, 1, 7), "accent3", {})])], "Boats, crews and guests")),
        ("Columns and a line below zero", plot([("barChart", bar("col", "clustered"), [("Boats", qs, (12, 31, 9, 22), "accent1", {})]), ("lineChart", std, [("Change", qs, (3, 19, -22, 13), "accent2", {})])], "Boats and their change")),
        ("A ring of two rows", plot([("doughnutChart", "", two())], "Boats and crews", "r")),
        ("A pie with a second one", plot([("ofPieChart", '<c:ofPieType val="bar"/><c:splitType val="pos"/><c:splitPos val="3"/>', [("Boats", ("One", "Two", "Three", "Four", "Five", "Six"), (50, 25, 12, 7, 4, 2), "accent1", {})])], "Boats by size", "r")),
        ("Points of two rows", called(plot([("scatterChart", '<c:scatterStyle val="lineMarker"/>', [("Boats", (1, 2, 3), (10, 14, 9), "accent1", {}), ("Crews", (1.5, 2.5), (4, 6), "accent2", {})])], "Length against price", "r"), "Length", "Price")),
        ("Prices", plot([("stockChart", "", [("Open", qs, (10, 12.5, 11, 9), "accent1", {}), ("High", qs, (14, 15, 12, 13), "accent1", {}), ("Low", qs, (9, 11, 8, 8.25), "accent1", {}), ("Close", qs, (12, 11.5, 9, 12), "accent1", {})])], "A share", None)),
        ("Three dimensions", plot([("bar3DChart", bar("col", "clustered"), [("Boats", bay, (12, 31, 9, 22), "accent1", {})])], "Boats", None)),
        ("One column of another colour", plot([("barChart", bar("col", "clustered"), [("Boats", bay, (12, 31, 9, 22), "accent1", {"pts": dot(i1="accent2", i3="accent4")})])], "Boats, the best two marked", None)),
        ("A month of days", plot([("lineChart", std, [("Boats", days, tuple(10 + (i * 7) % 13 for i in range(31)), "accent1", {})])], "By day", None, True)),
        ("Many rows", plot([("lineChart", std, [("Boat %d" % (k + 1), tuple("Week %d" % (i + 1) for i in range(26)), tuple((i * (k + 3)) % 17 + k for i in range(26)), "accent%d" % (k % 6 + 1), {}) for k in range(9)])], "Nine boats, twenty-six weeks")),
        ("Awkward names", plot([("barChart", bar("col", "clustered"), [("Category", ("Total", "-", "", "Total", "=1+1", 'Say "so", twice', "1,234", "2026"), (4.125, -2.375, 1000000, 0, 0.001, 7, 8, 9), "accent1", {}), ("Series", ("Total", "-", "", "Total", "=1+1", 'Say "so", twice', "1,234", "2026"), (1, 2, 3, 4, 5, 6, 7, 8), "accent2", {})])], "Awkward")),
        ("Months for names", plot([("barChart", bar("col", "clustered"), [(m, bay, (12 + i, 31, 9, 22), "accent%d" % (i + 1), {}) for i, m in enumerate(("Jan 2026", "Feb 2026", "Mar 2026"))])], "Three months side by side")),
        ("Shares on columns", plot([("barChart", bar("col", "clustered") + '<c:dLbls><c:showVal val="1"/></c:dLbls>', [("Late", qs, (0.1, 0.255, 0.05, 0.2), "accent1", {"form": "0.0%"})])], "Late boats", None)),
    ]
    S, parts = [], {}
    for i, (t, x) in enumerate(P):
        s = Slide(3, t)
        parts["charts/chart%d.xml" % (i + 1)] = x
        s.chart((1, 1.9, 11, 4.8), "charts/chart%d.xml" % (i + 1))
        S.append(s)
    CX, n = "http://schemas.microsoft.com/office/drawing/2014/chartex", [0]
    dim = lambda i, cats, vals: '<cx:data id="%d">%s<cx:numDim type="val"><cx:lvl ptCount="%d" formatCode="General">%s</cx:lvl></cx:numDim></cx:data>' % (i, '<cx:strDim type="cat">%s</cx:strDim>' % "".join('<cx:lvl ptCount="%d">%s</cx:lvl>' % (len(l), "".join('<cx:pt idx="%d">%s</cx:pt>' % (j, esc(c)) for j, c in enumerate(l) if c)) for l in cats) if cats else "", len(vals), "".join('<cx:pt idx="%d">%s</cx:pt>' % (j, v) for j, v in enumerate(vals)))
    ser = lambda i, kind, name, more="": '<cx:series layoutId="%s" uniqueId="{%d}"><cx:tx><cx:txData><cx:v>%s</cx:v></cx:txData></cx:tx><cx:dataId val="%d"/><cx:layoutPr>%s</cx:layoutPr></cx:series>' % (kind, i, name, i, more)
    def newer(title, data, series):
        n[0] += 1
        part, s = "charts/chartEx%d.xml" % n[0], Slide(3, title)
        parts[part] = HEAD + '<cx:chartSpace xmlns:cx="%s" %s><cx:chartData>%s</cx:chartData><cx:chart><cx:plotArea><cx:plotAreaRegion>%s</cx:plotAreaRegion></cx:plotArea></cx:chart></cx:chartSpace>' % (CX, NS, data, series)
        s.frame((1, 1.9, 11, 4.8), CX, '<cx:chart xmlns:cx="%s" r:id="%s"/>' % (CX, s.rel("http://schemas.microsoft.com/office/2014/relationships/chartEx", part)), "Chart")
        S.append(s)
    newer("Steps with sums between", dim(0, [("Spring", "New", "So far", "Sold", "Autumn")], (20, 8, 28, -5, 23)), ser(0, "waterfall", "Boats", '<cx:subtotals><cx:idx val="2"/><cx:idx val="4"/></cx:subtotals>'))
    newer("A tree map", dim(0, [("Cod", "Hake", "Crab"), ("Fish", "", "Shell")], (5, 3, 2)), ser(0, "treemap", "Catch"))
    newer("A sunburst", dim(0, [("Cod", "Hake", "Crab"), ("Fish", "", "Shell")], (5, 3, 2)), ser(0, "sunburst", "Catch"))
    newer("A funnel in its own order", dim(0, [("Seen", "Asked", "Bought")], (50, 60, 20)), ser(0, "funnel", "People"))
    newer("Boxes", dim(0, [("A", "A", "A", "B", "B", "B")], (1, 2, 6, 3, 4, 5)) + dim(1, [("A", "A", "B")], (7, 8, 9)), ser(0, "boxWhisker", "First") + ser(1, "boxWhisker", "Second"))
    newer("How often", dim(0, [], (1, 2, 2, 3, 3, 3, 8)), ser(0, "clusteredColumn", "Catch", '<cx:binning intervalClosed="r"/>'))
    newer("The largest first", dim(0, [("Cod", "Hake", "Cod", "Crab")], (5, 3, 4, 2)), ser(0, "clusteredColumn", "Catch", "<cx:aggregation/>") + ser(0, "paretoLine", "Catch"))
    newer("Countries", dim(0, [("France", "Spain", "Italy")], (5, 3, 2)), ser(0, "regionMap", "Boats"))
    s = Slide(3, "No figures in the file")
    parts["charts/chart99.xml"] = plot([("barChart", bar("col", "clustered"), [("Boats", (), (), "accent1", {})])], "Nothing kept")
    s.chart((1, 1.9, 11, 4.8), "charts/chart99.xml")
    S.append(s)
    newer("Countries and one that is none", dim(0, [("France", "Spain", "Atlantis")], (5, 3, 2)), ser(0, "regionMap", "Boats"))
    return package(S, (), parts)


def bare():
    """As little as a program can write: two slides with no layout, no master, no theme and no size, their parts named from the root."""
    buf, ph = io.BytesIO(), lambda i, k, ps: '<p:sp><p:nvSpPr><p:cNvPr id="%d" name=""/><p:cNvSpPr/><p:nvPr><p:ph type="%s"/></p:nvPr></p:nvSpPr><p:spPr/>%s</p:sp>' % (i, k, body(ps))
    slide = lambda inner: HEAD + "<p:sld %s><p:cSld><p:spTree>%s</p:spTree></p:cSld></p:sld>" % (NS, inner)
    rel = lambda i, k, t: '<Relationship Id="%s" Type="%s%s" Target="%s"/>' % (i, REL, k, t)
    rels = lambda *r: HEAD + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">%s</Relationships>' % "".join(r)
    with zipfile.ZipFile(buf, "w", zipfile.ZIP_STORED) as z:
        for name, data in (
                ("ppt/presentation.xml", HEAD + '<p:presentation %s><p:sldIdLst><p:sldId id="256" r:id="rId1"/><p:sldId id="257" r:id="rId2"/></p:sldIdLst></p:presentation>' % NS),
                ("ppt/_rels/presentation.xml.rels", rels(rel("rId1", "slide", "/ppt/slides/slide1.xml"), rel("rId2", "slide", "/ppt/slides/slide2.xml"))),
                ("ppt/slides/slide1.xml", slide(ph(2, "title", [para("Plain and simple")]) + ph(3, "body", [para("First"), para("Under it", 'lvl="1"')]))),
                ("ppt/slides/slide2.xml", slide(ph(2, "title", [para("A picture")]) + '<p:pic><p:nvPicPr><p:cNvPr id="3" name=""/><p:cNvPicPr/><p:nvPr/></p:nvPicPr><p:blipFill><a:blip r:embed="rId7"/><a:stretch><a:fillRect/></a:stretch></p:blipFill><p:spPr>%s<a:prstGeom prst="rect"><a:avLst/></a:prstGeom></p:spPr></p:pic>' % xfrm(1, 2, 4, 2.25))),
                ("ppt/slides/_rels/slide2.xml.rels", rels(rel("rId7", "image", "/ppt/media/view.png"))),
                ("ppt/media/view.png", view(48, 27))):
            i = zipfile.ZipInfo(name, (2026, 1, 1, 0, 0, 0))
            i.create_system, i.external_attr = 3, 0o644 << 16
            z.writestr(i, data)
    return buf.getvalue()


def odd():
    """What a file can hold and nobody expects: a title of blanks, a slide with nothing on it, empty texts and cells, signs, a very long text, things of no size and off the slide, names the app itself uses."""
    a, b, c, d, e = Slide(3, "  "), Slide(3, "Nothing on it"), Slide(3, "Odd words"), Slide(3, "Odd tables"), Slide(3, "Shapes", hide=True)
    c.text((1, 2, 6, 1), [para("")])
    c.text((1, 3, 6, 1), [para(run("<b>not bold</b> & \"quoted\" \U0001F6A2 \u00e9 \u00df \u6f22\u5b57"))])
    c.text((1, 4, 6, 1), [para(run("x" * 2500))])
    c.text((8, 2, 4, 1), [para(run("-12.5")), para(""), para(run("0"))])
    c.shape((8, 4, 0, 0), solid("accent1"))
    c.shape((-2, -1, 4, 2), solid("accent2"))
    d.table((1, 2, 6, 1.2), (2, 2, 2), [["", "", ""], ["", "", ""]])
    d.table((1, 4, 6, 0.4), (6,), [["One cell alone"]])
    d.table((8, 2, 4, 2), (2, 2), [["Name", "Figure"], ["Low", "-4"], ["None", ""], ["Words", "soon"], ["High", "31"], ["Zero", "0"]], high=0.35)
    e.shape((1, 2, 3, 1), solid("accent1"), [para("Pictures")])
    return package([a, b, c, d, e], (("Tables", 0, 2), ("Dashboards", 2, 5)))


def ours():
    """A file as the app writes one: the code to its live version on a slide, and what only looks like it (point F428)."""
    LIVE, P = "https://studio.example.com/app/#slide-ab12cd34", {"media/live1.png": view(120, 120), "media/view.png": view()}
    def mark(s, name, says, to=None):
        s.pic((12.2, 6.4, 0.93, 0.93), "media/live1.png", nv=' descr="%s">%s' % (esc(says), web(s, to) if to else ""))
        s.things[-1] = s.things[-1].replace('name="Picture %d"' % s.n, 'name="%s"' % name)
    a = Slide(3, "The harbour, live")
    a.text((1, 2, 6, 1), [para("Words of the first slide")])
    mark(a, "The live version", LIVE, LIVE)
    b = Slide(3, "One place of a map")      # a file of one map names every shape after its place
    mark(b, "!!m2-31990", "https://studio.example.com/app/", "https://studio.example.com/app/")
    c = Slide(3, "Pictures of a person's own")      # each lacks a part of the mark: they are pictures
    mark(c, "The live version", "The harbour from the air", LIVE)
    mark(c, "The live version", LIVE)
    mark(c, "Our code", LIVE, LIVE)
    mark(c, "The live version", LIVE, "https://example.com/elsewhere")
    d = Slide(3, "Bars as thin as a hair")      # a shape the app has, smaller than its smallest; and a form it has none for
    d.shape((2, 3, 0.4, 0.04), '<a:gradFill><a:gsLst><a:gs pos="0"><a:schemeClr val="accent1"/></a:gs><a:gs pos="100000"><a:schemeClr val="accent2"/></a:gs></a:gsLst><a:lin ang="0"/></a:gradFill>', form="round2SameRect")
    e = Slide(3, "A coast of many points")
    e.shape((1, 2, 5, 3), solid("accent3"), form=many_points(4200))
    return package([a, b, c, d, e], (), P)


def comes():
    """What comes in and goes out: a slide a way (point P10). Each slide's answer stands in tools/check-opendeck.mjs, worked out from what is written here."""
    S = []
    def slide(title, **o):
        s = Slide(3, title, **o)
        S.append(s)
        return s
    def box(s, i, words, form="rect"):
        return s.shape((0.9 + (i % 4) * 3, 2.1 + i // 4 * 1.7, 2.6, 1.2), solid("accent%d" % (i % 6 + 1)), [para(run(words))], form, words)
    def one(*fx):
        return ["click", (0, "", list(fx))]
    s = slide("One press after the other", notes="Wait for the room.")
    a, b, c, d = box(s, 0, "First"), box(s, 1, "Second"), box(s, 2, "Third"), box(s, 3, "Beside the third")
    s.o["timing"] = moves([one(dict(sp=a, id=10, flt="fade")), ["click", (0, "", [dict(sp=b, id=2, sub=2, dur=1000)]), (1000, "after", [dict(sp=c, id=22, sub=1, flt="wipe(up)", dur=800), dict(sp=d, id=53, sub=16, flt="fade", wait=300)])]])
    s = slide("Point by point", notes="Three points, three presses.")
    s.place("body", [para("Boats"), para("Old ones and new ones", 'lvl="1"'), para("Bays"), para("Crews")], 1)
    s.o["timing"] = moves([one(dict(sp=3, id=10, flt="fade", p=(0, 0)), dict(sp=3, id=10, flt="fade", p=(1, 1))), one(dict(sp=3, id=10, flt="fade", p=(2, 2))), one(dict(sp=3, id=10, flt="fade", p=(3, 3)))])
    s = slide("Only two lines come in")
    s.place("body", [para("This one stands"), para("This one comes"), para("And this one")], 1)
    s.o["timing"] = moves([one(dict(sp=3, id=10, flt="fade", p=(1, 1))), one(dict(sp=3, id=10, flt="fade", p=(2, 2)))])
    s = slide("Ways the app does not have", notes="Seven ways.")
    ways = [("Turns", 19, 0, ""), ("Bounces", 26, 0, ""), ("Stripes", 3, 10, "blinds(horizontal)"), ("Opens", 4, 16, "box(in)"), ("Round", 21, 4, "wheel(4)"), ("Dissolves", 9, 0, "dissolve"), ("One hand", 21, 1, "wheel(1)")]
    s.o["timing"] = moves([one(dict(sp=box(s, i, w, "ellipse" if w == "One hand" else "rect"), id=n, sub=sub, flt=f)) for i, (w, n, sub, f) in enumerate(ways)])
    s = slide("What goes again")
    a, b, c, d, e = box(s, 0, "Comes and goes"), box(s, 1, "Takes its place"), box(s, 2, "Goes at once"), box(s, 3, "Covers until two"), box(s, 4, "Goes alone")
    s.o["timing"] = moves([one(dict(sp=a, id=10, flt="fade"), dict(sp=c, id=10, cls="exit", flt="fade"), dict(sp=e, id=10, flt="fade")), one(dict(sp=a, id=10, cls="exit", flt="fade"), dict(sp=b, id=10, flt="fade"), dict(sp=d, id=2, sub=1, cls="exit")), one(dict(sp=e, id=10, cls="exit", flt="fade"))])
    s = slide("Movements that are no entrance")
    a, b, c = box(s, 0, "Grows"), box(s, 1, "Walks"), box(s, 2, "Is clicked")
    g = s.nid()
    s.add('<p:grpSp><p:nvGrpSpPr><p:cNvPr id="%d" name="Pair"/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr>%s</p:grpSpPr>' % (g, xfrm(1, 4, 5, 1.5).replace("</a:xfrm>", '<a:chOff x="914400" y="3657600"/><a:chExt cx="4572000" cy="1371600"/></a:xfrm>')))
    s.shape((1, 4, 2, 1.5), solid("accent1"), None, "ellipse", "Left")
    s.shape((4, 4, 2, 1.5), solid("accent2"), None, "ellipse", "Right")
    s.add("</p:grpSp>")
    s.o["timing"] = moves([one(dict(sp=a, id=6, cls="emph")), one(dict(sp=b, id=63, cls="path")), one(dict(sp=g, id=53, sub=16, flt="fade"))], [(c, dict(sp=c, id=10, flt="fade"))])
    s = slide("By itself, letter by letter")
    a, b = box(s, 0, "There at once"), s.text((1, 4, 8, 1), [para("Letter by letter")])
    s.o["timing"] = moves([["auto", (0, "after", [dict(sp=a, id=1)])], one(dict(sp=b, id=1, let=1))])
    s = slide("Lines in an order of their own")
    s.place("body", [para("Last"), para("First"), para("Second")], 1)
    s.chart((7, 4.6, 5, 2), "charts/chart1.xml")
    s.o["timing"] = moves([one(dict(sp=3, id=10, flt="fade", p=(1, 1))), one(dict(sp=3, id=10, flt="fade", p=(2, 2))), one(dict(sp=3, id=10, flt="fade", p=(0, 0)))] + [one(dict(sp=4, id=22, sub=8, flt="wipe(left)", el='<p:graphicEl><a:chart seriesIdx="%d" categoryIdx="-3" bldStep="series"/></p:graphicEl>' % k)) for k in (-3, 0, 1)])
    s = slide("Untidy movements", hide=1, notes="Hidden, and kept.")
    a = box(s, 0, "Known")
    s.o["timing"] = moves([one(dict(sp=77, id=10, flt="fade")), one(dict(sp="none", id=10, flt="fade")), one(dict(sp=a, id=999, flt="nothing(known)", dur=90000)), one(dict(sp=a, id=10, flt="fade")), one(dict(sp=3, id=10, flt="fade", p=(40, 41)))])
    s = slide("Seventy presses")
    s.o["timing"] = moves([one(dict(sp=s.shape((0.9 + (i % 14) * 0.8, 2 + i // 14 * 0.8, 0.6, 0.6), solid("accent1")), id=10, flt="fade")) for i in range(70)])
    s = slide("A list with a line broken by hand")
    s.place("body", [para(run("One") + "<a:br/>" + run("still one")), para("Two")], 1)
    s.o["timing"] = moves([one(dict(sp=3, id=10, flt="fade", p=(0, 0))), one(dict(sp=3, id=10, flt="fade", p=(1, 1)))])
    return package(S, (("Morning", 0, 4), ("Evening", 4, 11)), {"charts/chart1.xml": chart()})


DGM = "http://schemas.openxmlformats.org/drawingml/2006/diagram"
DSP = "http://schemas.microsoft.com/office/drawing/2008/diagram"


def drawing(shapes):
    """A diagram's drawing as a file keeps it beside the diagram: (box, form, look, words, the place of its words or None, its turn, the words' turn, its adjust values)."""
    x = ""
    for box, form, look, words, room, turn, back, av in shapes:
        off = lambda b: '<a:off x="%d" y="%d"/><a:ext cx="%d" cy="%d"/>' % tuple(round(v * 914400) for v in b)
        x += '<dsp:sp modelId="{0}"><dsp:nvSpPr><dsp:cNvPr id="0" name=""/><dsp:cNvSpPr/></dsp:nvSpPr><dsp:spPr><a:xfrm%s>%s</a:xfrm><a:prstGeom prst="%s"><a:avLst>%s</a:avLst></a:prstGeom>%s</dsp:spPr><dsp:style><a:lnRef idx="0"><a:scrgbClr r="0" g="0" b="0"/></a:lnRef><a:fillRef idx="0"><a:scrgbClr r="0" g="0" b="0"/></a:fillRef><a:effectRef idx="0"><a:scrgbClr r="0" g="0" b="0"/></a:effectRef><a:fontRef idx="minor"><a:schemeClr val="lt1"/></a:fontRef></dsp:style>%s</dsp:sp>' % (
            ' rot="%d"' % (turn * 60000) if turn else "", off(box), form, av, look,
            "<dsp:txBody><a:bodyPr spcFirstLastPara=\"0\" vert=\"horz\" wrap=\"square\" lIns=\"45720\" tIns=\"45720\" rIns=\"45720\" bIns=\"45720\" anchor=\"ctr\" anchorCtr=\"0\"><a:noAutofit/></a:bodyPr><a:lstStyle/>%s</dsp:txBody><dsp:txXfrm%s>%s</dsp:txXfrm>" % (
                "".join(para(run(w, 'sz="1600"'), 'algn="ctr"') for w in words.split("|")), ' rot="%d"' % (back * 60000) if back else "", off(room or box)) if words is not None else "")
    return HEAD + '<dsp:drawing xmlns:dgm="%s" xmlns:dsp="%s" %s><dsp:spTree><dsp:nvGrpSpPr><dsp:cNvPr id="0" name=""/><dsp:cNvGrpSpPr/></dsp:nvGrpSpPr><dsp:grpSpPr/>%s</dsp:spTree></dsp:drawing>' % (DGM, DSP, NS, x)


def drawn():
    """Diagrams made by another program's own tool: with a drawing of them in the file, without one, two on a slide, one that cannot be read (point P5)."""
    P, S = {"media/view.png": view()}, []
    KIND = "http://schemas.microsoft.com/office/2007/relationships/diagramDrawing"
    def put(s, k, box, kept, says=True):
        """One diagram; `kept` its drawing's part, None where the file holds none; `says`: whether its data names the drawing."""
        rid = None
        if kept is not None:
            P["diagrams/drawing%d.xml" % k] = kept
            rid = s.rel(KIND, "diagrams/drawing%d.xml" % k)
        P["diagrams/data%d.xml" % k] = HEAD + '<dgm:dataModel xmlns:dgm="%s" %s><dgm:ptLst><dgm:pt modelId="1"><dgm:t><a:bodyPr/><a:p><a:r><a:t>Kept as data</a:t></a:r></a:p></dgm:t></dgm:pt></dgm:ptLst><dgm:cxnLst/>%s</dgm:dataModel>' % (
            DGM, NS, '<dgm:extLst><a:ext uri="http://schemas.microsoft.com/office/drawing/2008/diagram"><dsp:dataModelExt xmlns:dsp="%s" relId="%s" minVer="http://schemas.openxmlformats.org/drawingml/2006/diagram"/></a:ext></dgm:extLst>' % (DSP, rid) if rid and says else "")
        return s.frame(box, DGM, '<dgm:relIds xmlns:dgm="%s" r:dm="%s" r:lo="" r:qs="" r:cs=""/>' % (DGM, s.rel("diagramData", "diagrams/data%d.xml" % k)), "Diagram")
    fill, none = lambda c: solid(c) + "<a:ln><a:noFill/></a:ln>", "<a:noFill/><a:ln><a:noFill/></a:ln>"
    s = Slide(3, "How a boat comes in")      # three steps with an arrow between them, in a form that only holds them; a turned one whose words stand upright; a picture in a form
    f = put(s, 1, (1, 2, 9, 4), drawing([
        ((0, 0, 9, 4), "rect", none, None, None, 0, 0, ""),
        ((0, 1, 2, 1), "rect", fill("accent1"), "Bell", None, 0, 0, ""), ((2.2, 1.3, 0.6, 0.4), "rightArrow", fill("accent3"), "", None, 0, 0, ""),
        ((3, 1, 2, 1), "roundRect", fill("accent2"), "Rope|and hook", (3.0488, 1.0488, 1.9024, 0.9024), 0, 0, '<a:gd name="adj" fmla="val 16667"/>'), ((5.2, 1.3, 0.6, 0.4), "rightArrow", fill("accent3"), None, None, 0, 0, ""),
        ((6.5, 0.5, 1, 2), "chevron", fill("accent4"), "Quay", (6, 1.5, 2, 0.5), 90, -90, ""),
        ((0, 2.6, 1.2, 1.2), "ellipse", '<a:blipFill><a:blip r:embed="rId1"/><a:stretch><a:fillRect/></a:stretch></a:blipFill><a:ln><a:noFill/></a:ln>', None, None, 0, 0, "")]))
    P["diagrams/_rels/drawing1.xml.rels"] = HEAD + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="%simage" Target="../media/view.png"/></Relationships>' % REL
    s.o["timing"] = moves([["click", (0, "", [dict(sp=f, id=10, flt="fade")])]])
    S.append(s)
    s = Slide(3, "No drawing in the file")
    put(s, 2, (1, 2, 6, 3), None)
    S.append(s)
    s = Slide(3, "Two on a slide")      # each names its own drawing; they stand the other way round in the file
    a, b = drawing([((0, 0, 2, 1), "rect", fill("accent1"), "Left", None, 0, 0, "")]), drawing([((0, 0, 2, 1), "rect", fill("accent2"), "Right", None, 0, 0, "")])
    s.rel(KIND, "diagrams/drawing4.xml")
    put(s, 3, (1, 2, 4, 2), a)
    put(s, 4, (7, 2, 4, 2), b)
    S.append(s)
    s = Slide(3, "A drawing that cannot be read")
    put(s, 5, (1, 2, 4, 2), "<dsp:drawing><not closed")
    put(s, 6, (7, 2, 4, 2), drawing([]))
    S.append(s)
    s = Slide(3, "One drawing, named by nothing")
    put(s, 7, (1, 2, 4, 2), drawing([((0, 0, 2, 1), "rect", fill("accent1"), "Alone", None, 0, 0, "")]), False)
    S.append(s)
    s = Slide(3, "Two drawings, named by nothing")      # which is whose cannot be told: both are named, none is guessed
    put(s, 8, (1, 2, 4, 2), a, False)
    put(s, 9, (7, 2, 4, 2), b, False)
    S.append(s)
    return package(S, (), P)


def wrapped(first, other):
    """A part written twice, for programs that know a newer thing and for those that do not: the format's own choice block."""
    return '<mc:AlternateContent xmlns:mc="http://schemas.openxmlformats.org/markup-compatibility/2006"><mc:Choice xmlns:p14="http://schemas.microsoft.com/office/powerpoint/2010/main" Requires="p14">%s</mc:Choice><mc:Fallback>%s</mc:Fallback></mc:AlternateContent>' % (first, other)


def again():
    """Movements a file wraps in a choice block, and what the app does otherwise and says (point P10, after its review). The answers stand in tools/check-opendeck.mjs."""
    S = []
    def slide(title, *words):
        s = Slide(3, title)
        S.append(s)
        return s, [s.shape((0.9 + i * 3, 2.1, 2.6, 1.2), solid("accent%d" % (i + 1)), [para(run(w))], name=w) for i, w in enumerate(words)]
    one = lambda *fx: ["click", (0, "", list(fx))]
    fade = lambda sp, **o: dict(dict(sp=sp, id=10, flt="fade"), **o)
    s, (a, b) = slide("A bounce at its end", "Bounces", "Fades")
    plain = moves([one(dict(sp=a, id=2, sub=8, dur=700)), one(fade(b))])
    s.o["timing"] = wrapped(plain.replace('presetSubtype="8"', 'presetSubtype="8" p14:presetBounceEnd="60000"'), plain)
    s, (a, b) = slide("One of two is wrapped", "Wrapped", "Bare")
    t = moves([one(fade(a)), one(fade(b))])
    first = t[t.index("<p:childTnLst><p:par>", t.index("mainSeq")) + 14:]
    first = first[:first.index("</p:par></p:childTnLst></p:cTn></p:par></p:childTnLst></p:cTn></p:par>") + len("</p:par></p:childTnLst></p:cTn></p:par></p:childTnLst></p:cTn></p:par>")]
    s.o["timing"] = t.replace(first, wrapped(first, first), 1)
    s, (a,) = slide("The choice holds none", "Falls back")
    s.o["timing"] = wrapped("", moves([one(fade(a))]))
    s, _ = slide("Points in ways of their own")
    s.place("body", [para("At once"), para("By a fade"), para("From the side")], 1)
    s.o["timing"] = moves([one(dict(sp=3, id=1, p=(0, 0))), one(fade(3, p=(1, 1))), one(dict(sp=3, id=2, sub=8, p=(2, 2)))])
    s, (a, b) = slide("Longer than the app plays", "Ninety seconds", "Waits twenty")
    s.o["timing"] = moves([one(fade(a, dur=90000), fade(b, wait=20000))])
    s, _ = slide("Points that go again")
    s.place("body", [para("Here"), para("And here")], 1)
    s.o["timing"] = moves([one(fade(3, p=(0, 0))), one(fade(3, p=(1, 1))), one(fade(3, cls="exit", p=(0, 0))), one(fade(3, cls="exit", p=(1, 1)))])
    s, (a, b) = slide("A second time", "Comes, goes, comes", "Beside it")
    s.o["timing"] = moves([one(fade(a)), one(fade(a, cls="exit"), fade(b)), one(fade(a))])
    s, (a,) = slide("A movement with no name", "Nameless")
    s.o["timing"] = moves([one(fade(a))]).replace(' presetID="10" presetClass="entr" presetSubtype="0"', "")
    return package(S)


def damaged(data, how):
    """The file `data` with some of its parts damaged, as a disk or a broken download leaves them: { part: "gone" (it is not there), "zeros" (the second half of its packed bytes),
    ("cut", words) (its text ends before those words, the packing right) }. What the file says of each part's length and check sum stays what it was, but for a cut one."""
    out, ends = b"", b""
    with zipfile.ZipFile(io.BytesIO(data)) as z:
        for i in z.infolist():
            what, raw = how.get(i.filename), z.read(i.filename)
            if what == "gone":
                continue
            if isinstance(what, tuple):
                raw = raw[:raw.index(what[1].encode("utf-8")) + (len(what[1].encode("utf-8")) if what[0] == "after" else 0)]
            method, sums, full, name = i.compress_type, zlib.crc32(raw) & 0xFFFFFFFF, len(raw), i.filename.encode("utf-8")
            if method:
                pack = zlib.compressobj(9, zlib.DEFLATED, -15)
                raw = pack.compress(raw) + pack.flush()
            if what == "zeros":
                raw = raw[:len(raw) // 2] + bytes(len(raw) - len(raw) // 2)
            head = struct.pack("<HHHHHIIIHH", 20, 0, method, 0, 0x5C21, sums, len(raw), full, len(name), 0)
            ends += b"PK\x01\x02" + struct.pack("<H", 20) + head + struct.pack("<HHHII", 0, 0, 0, 0, len(out)) + name
            out += b"PK\x03\x04" + head + name + raw
    n = sum(1 for k in how.values() if k == "gone")
    with zipfile.ZipFile(io.BytesIO(data)) as z:
        n = len(z.infolist()) - n
    return out + ends + b"PK\x05\x06" + struct.pack("<HHHHIIH", 0, 0, n, n, len(ends), len(out), 0)


def torn():
    """A file that is damaged, a slide a part of the format (point F719). The answers stand in tools/check-opendeck.mjs, worked out from what is written here."""
    S, P = [], {"media/view.png": view(), "media/gone.png": view(48, 27), "charts/chart1.xml": chart()}
    KIND = "http://schemas.microsoft.com/office/2007/relationships/diagramDrawing"
    def slide(title, layout=3, **o):
        s = Slide(layout, title, **o)
        S.append(s)
        return s
    def three(s, a, b, c):
        for i, w in enumerate((a, b, c)):
            s.shape((0.9 + i * 3.9, 2.1, 3.5, 1.2), solid("accent%d" % (i + 1)), [para(run(w))], name=w)
    three(slide("Nothing is wrong here"), "One", "Two", "Three")
    three(slide("Cut off in its third thing"), "The first stands", "The second stands", "The third is cut")
    slide("Its layout is damaged", 2).place("body", [para("Its words stand")], 1)
    three(slide("Its notes are damaged", notes="Say good morning.\nThen say the rest."), "Four", "Five", "Six")
    s = slide("Two pictures")
    s.pic((1, 2, 4.8, 2.7), "media/view.png")
    s.pic((7, 2, 4.8, 2.7), "media/gone.png")
    s = slide("A chart")
    s.chart((1, 2, 7, 4), "charts/chart1.xml")
    s.text((8.6, 2, 3.8, 1), [para("Beside the chart")])
    s = slide("A diagram")
    s.frame((1, 2, 11, 3), DGM, '<dgm:relIds xmlns:dgm="%s" r:dm="%s" r:lo="%s" r:qs="%s" r:cs="%s"/>' % ((DGM,) + tuple(s.rel(k, "diagrams/data1.xml" if k == "diagramData" else "diagrams/layout1.xml") for k in ("diagramData", "diagramLayout", "diagramQuickStyle", "diagramColors"))), "Diagram")
    P["diagrams/data1.xml"] = HEAD + '<dgm:dataModel xmlns:dgm="%s" %s><dgm:ptLst/><dgm:cxnLst/><dgm:extLst><a:ext uri="{0}"><dsp:dataModelExt xmlns:dsp="%s" relId="%s"/></a:ext></dgm:extLst></dgm:dataModel>' % (DGM, NS, DSP, s.rel(KIND, "diagrams/drawing1.xml"))
    P["diagrams/layout1.xml"] = HEAD + '<dgm:layoutDef xmlns:dgm="%s"/>' % DGM
    P["diagrams/drawing1.xml"] = drawing([((0, 0, 3, 1.5), "rect", solid("accent1"), "Bell", None, 0, 0, ""), ((4, 0, 3, 1.5), "rect", solid("accent2"), "Rope", None, 0, 0, "")])
    s = slide("Its packed bytes are damaged")
    for i in range(24):
        s.shape((0.9 + i % 8 * 1.5, 2 + i // 8 * 1.5, 1.3, 1.2), solid("accent%d" % (i % 6 + 1)), [para(run("Number %d: %s" % (i + 1, hashlib.sha256(b"%d" % i).hexdigest()[:24])))], name="N%d" % (i + 1))
    three(slide("It is not in the file"), "Seven", "Eight", "Nine")
    three(slide("Nothing of it can be read"), "Ten", "Eleven", "Twelve")
    s = slide("One thing cannot be read")
    three(s, "It stands", "It says no size", "It stands too")
    s.things[2] = re.sub(r"<a:ext [^>]*/>", "", s.things[2])
    return damaged(package(S, (), P), {"ppt/slides/slide2.xml": ("after", ">The third is"), "ppt/slideLayouts/slideLayout2.xml": ("cut", 'idx="1"'), "ppt/notesSlides/notesSlide4.xml": ("after", "Then say"), "ppt/media/view.png": "zeros", "ppt/media/gone.png": "gone",
                                       "ppt/charts/chart1.xml": ("cut", "South"), "ppt/diagrams/drawing1.xml": ("after", "Rope"), "ppt/slides/slide8.xml": "zeros", "ppt/slides/slide9.xml": "gone", "ppt/slides/slide10.xml": ("cut", "<?xml")})


FILES = {"Usual.pptx": usual, "Everything.pptx": everything, "Bare.pptx": bare, "Odd.pptx": odd, "Charts.pptx": charts, "Kinds.pptx": kinds, "Ours.pptx": ours, "Comes.pptx": comes, "Drawn.pptx": drawn, "Again.pptx": again, "Torn.pptx": torn}

if __name__ == "__main__":
    if "--sixty" in sys.argv:
        with open(sys.argv[sys.argv.index("--sixty") + 1], "wb") as f:
            f.write(sixty())
    elif len(sys.argv) > 1 and sys.argv[1].endswith(".pptx"):      # one large file, as a press of tests/points.json asks for it: its path, and { "slides", "big" }
        import json
        with open(sys.argv[1], "wb") as f:
            f.write(sixty(**(json.loads(sys.argv[2]) if len(sys.argv) > 2 else {})))
    else:
        os.makedirs(OUT, exist_ok=True)
        for name, make in FILES.items():
            with open(os.path.join(OUT, name), "wb") as f:
                f.write(make())
