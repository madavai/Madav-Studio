"""Writes tests/templates/Animated.pptx: a presentation whose first slide is animated, for a design theme's cover (observation 6, item y).

It is LibreOffice's Midnightblue template (tests/templates/Midnightblue.pptx) with its first slide written again: a title, a box, a
ring, a text of three points, a square, a star and a box that dissolves, animated as a presentation program writes it (`<p:timing>`): the
title fades in by itself after the slide comes in ("after previous"); a click flies the box in from the bottom with the ring
zooming in at the same time ("with previous") and the last box dissolving in after them ("after previous", a rare effect the page
plays as the nearest common one); a click wipes the three points in one after the other (by paragraph); a click spins the square
while the star moves along a path; a click fades the star out. The slide comes in with the 2010 Cube transition (p14:prism) (`p14:prism`, inside
`mc:AlternateContent` with a fade for older programs). The same file always comes out (fixed dates in the zip).

  python3 tools/make-animdeck.py
"""
import io
import re
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "tests" / "templates" / "Midnightblue.pptx"
OUT = ROOT / "tests" / "templates" / "Animated.pptx"
EMU = 914400


def sp(i, name, x, y, w, h, geom="rect", fill="accent1", text="", ph=""):
    """a shape: its id, a name, its place in inches, its form, its fill and its words (one paragraph a line)"""
    at = '<a:xfrm><a:off x="%d" y="%d"/><a:ext cx="%d" cy="%d"/></a:xfrm>' % (x * EMU, y * EMU, w * EMU, h * EMU)
    nv = '<p:nvSpPr><p:cNvPr id="%d" name="%s"/><p:cNvSpPr%s/><p:nvPr>%s</p:nvPr></p:nvSpPr>' % (i, name, ' txBox="1"' if text and not fill and not ph else "", ph)
    pr = '<p:spPr>%s<a:prstGeom prst="%s"><a:avLst/></a:prstGeom>%s</p:spPr>' % (at, geom, '<a:solidFill><a:schemeClr val="%s"/></a:solidFill>' % fill if fill else "<a:noFill/>")
    body = ""
    if text:
        paras = "".join('<a:p><a:r><a:rPr lang="en-US" sz="1800"><a:solidFill><a:srgbClr val="FFFFFF"/></a:solidFill></a:rPr><a:t>%s</a:t></a:r></a:p>' % t for t in text.split("\n"))
        body = '<p:txBody><a:bodyPr wrap="square" lIns="0" tIns="0" rIns="0" bIns="0"/><a:lstStyle/>%s</p:txBody>' % paras
    return "<p:sp>%s%s%s</p:sp>" % (nv, pr, body)


class Ids:
    def __init__(self):
        self.n = 2

    def __call__(self):
        self.n += 1
        return self.n


def tgt(spid, para=None):
    return '<p:tgtEl><p:spTgt spid="%d">%s</p:spTgt></p:tgtEl>' % (spid, '<p:txEl><p:pRg st="%d" end="%d"/></p:txEl>' % (para, para) if para is not None else "")


def visible(ids, spid, para=None):
    return ('<p:set><p:cBhvr><p:cTn id="%d" dur="1" fill="hold"><p:stCondLst><p:cond delay="0"/></p:stCondLst></p:cTn>%s'
            '<p:attrNameLst><p:attrName>style.visibility</p:attrName></p:attrNameLst></p:cBhvr><p:to><p:strVal val="%s"/></p:to></p:set>') % (ids(), tgt(spid, para), "visible")


def effect(ids, preset, cls, sub, node, spid, inner, para=None, grp=0):
    """one effect: a presentation program's preset, its class (entr, emph, exit, path), its subtype, how it starts, its target, its behaviours"""
    return ('<p:par><p:cTn id="%d" presetID="%d" presetClass="%s" presetSubtype="%d" fill="hold" grpId="%d" nodeType="%s">'
            '<p:stCondLst><p:cond delay="0"/></p:stCondLst><p:childTnLst>%s</p:childTnLst></p:cTn></p:par>') % (ids(), preset, cls, sub, grp, node, inner)


def group(ids, offset, effects):
    return '<p:par><p:cTn id="%d" fill="hold"><p:stCondLst><p:cond delay="%d"/></p:stCondLst><p:childTnLst>%s</p:childTnLst></p:cTn></p:par>' % (ids(), offset, "".join(effects))


def step(ids, auto, subs):
    cond = '<p:cond delay="indefinite"/>' + ('<p:cond evt="onBegin" delay="0"><p:tn val="2"/></p:cond>' if auto else "")
    return '<p:par><p:cTn id="%d" fill="hold"><p:stCondLst>%s</p:stCondLst><p:childTnLst>%s</p:childTnLst></p:cTn></p:par>' % (ids(), cond, "".join(subs))


def timing():
    i = Ids()
    fade = lambda spid, para=None, out=False: '<p:animEffect transition="%s" filter="fade"><p:cBhvr><p:cTn id="%d" dur="500"/>%s</p:cBhvr></p:animEffect>' % ("out" if out else "in", i(), tgt(spid, para))
    fly = ('<p:anim calcmode="lin" valueType="num"><p:cBhvr additive="base"><p:cTn id="%d" dur="500" fill="hold"/>%s<p:attrNameLst><p:attrName>ppt_y</p:attrName></p:attrNameLst></p:cBhvr>'
           '<p:tavLst><p:tav tm="0"><p:val><p:strVal val="1+#ppt_h/2"/></p:val></p:tav><p:tav tm="100000"><p:val><p:strVal val="#ppt_y"/></p:val></p:tav></p:tavLst></p:anim>')
    zoom = ('<p:anim calcmode="lin" valueType="num"><p:cBhvr><p:cTn id="%d" dur="500" fill="hold"/>%s<p:attrNameLst><p:attrName>ppt_w</p:attrName></p:attrNameLst></p:cBhvr>'
            '<p:tavLst><p:tav tm="0"><p:val><p:fltVal val="0"/></p:val></p:tav><p:tav tm="100000"><p:val><p:strVal val="#ppt_w"/></p:val></p:tav></p:tavLst></p:anim>')
    wipe = lambda spid, para: '<p:animEffect transition="in" filter="wipe(right)"><p:cBhvr><p:cTn id="%d" dur="500"/>%s</p:cBhvr></p:animEffect>' % (i(), tgt(spid, para))
    spin = '<p:animRot by="21600000"><p:cBhvr><p:cTn id="%d" dur="1000" fill="hold"/>%s<p:attrNameLst><p:attrName>r</p:attrName></p:attrNameLst></p:cBhvr></p:animRot>'
    path = ('<p:animMotion origin="layout" path="M 0 0 L 0.2 0 L 0.2 -0.15 E" pathEditMode="relative" ptsTypes="AAA"><p:cBhvr><p:cTn id="%d" dur="1000" fill="hold"/>%s'
            '<p:attrNameLst><p:attrName>ppt_x</p:attrName><p:attrName>ppt_y</p:attrName></p:attrNameLst></p:cBhvr><p:rCtr x="0" y="0"/></p:animMotion>')
    gone = ('<p:set><p:cBhvr><p:cTn id="%d" dur="1" fill="hold"><p:stCondLst><p:cond delay="499"/></p:stCondLst></p:cTn>%s'
            '<p:attrNameLst><p:attrName>style.visibility</p:attrName></p:attrNameLst></p:cBhvr><p:to><p:strVal val="hidden"/></p:to></p:set>')
    steps = [
        # by itself, after the slide came in: the title fades in
        step(i, True, [group(i, 0, [effect(i, 10, "entr", 0, "afterEffect", 2, visible(i, 2) + fade(2))])]),
        # a click: the box flies in from the bottom, the ring zooms in with it, then the last box dissolves in
        step(i, False, [group(i, 0, [effect(i, 2, "entr", 4, "clickEffect", 3, visible(i, 3) + fly % (i(), tgt(3))),
                                     effect(i, 53, "entr", 16, "withEffect", 4, visible(i, 4) + zoom % (i(), tgt(4)) + fade(4))]),
                        group(i, 500, [effect(i, 9, "entr", 0, "afterEffect", 8, visible(i, 8) + '<p:animEffect transition="in" filter="dissolve"><p:cBhvr><p:cTn id="%d" dur="500"/>%s</p:cBhvr></p:animEffect>' % (i(), tgt(8)))])]),
        # a click: the three points are wiped in, one after the other
        step(i, False, [group(i, 0, [effect(i, 22, "entr", 8, "clickEffect", 5, visible(i, 5, 0) + wipe(5, 0), 0)]),
                        group(i, 500, [effect(i, 22, "entr", 8, "afterEffect", 5, visible(i, 5, 1) + wipe(5, 1), 1)]),
                        group(i, 1000, [effect(i, 22, "entr", 8, "afterEffect", 5, visible(i, 5, 2) + wipe(5, 2), 2)])]),
        # a click: the square spins while the star moves along its path
        step(i, False, [group(i, 0, [effect(i, 8, "emph", 0, "clickEffect", 6, spin % (i(), tgt(6))),
                                     effect(i, 0, "path", 0, "withEffect", 7, path % (i(), tgt(7)))])]),
        # a click: the star fades out
        step(i, False, [group(i, 0, [effect(i, 10, "exit", 0, "clickEffect", 7, fade(7, None, True) + gone % (i(), tgt(7)))])]),
    ]
    root = ('<p:timing><p:tnLst><p:par><p:cTn id="1" dur="indefinite" restart="never" nodeType="tmRoot"><p:childTnLst>'
            '<p:seq concurrent="1" nextAc="seek"><p:cTn id="2" dur="indefinite" nodeType="mainSeq"><p:childTnLst>%s</p:childTnLst></p:cTn>'
            '<p:prevCondLst><p:cond evt="onPrev" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:prevCondLst>'
            '<p:nextCondLst><p:cond evt="onNext" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:nextCondLst></p:seq>'
            '</p:childTnLst></p:cTn></p:par></p:tnLst><p:bldLst><p:bldP spid="2" grpId="0"/><p:bldP spid="5" grpId="0" build="p"/><p:bldP spid="7" grpId="0" animBg="1"/></p:bldLst></p:timing>')
    return root % "".join(steps)


TRANSITION = ('<mc:AlternateContent><mc:Choice Requires="p14"><p:transition spd="slow" p14:dur="1200"><p14:prism dir="l"/></p:transition></mc:Choice>'
              '<mc:Fallback><p:transition spd="slow"><p:fade/></p:transition></mc:Fallback></mc:AlternateContent>')


def slide(old):
    shapes = "".join([
        sp(2, "Title", 0.6, 0.4, 9.0, 0.9, fill="", text="Welcome", ph='<p:ph type="title"/>'),
        sp(3, "Box", 0.8, 1.7, 2.2, 1.2, fill="accent1"),
        sp(4, "Ring", 3.5, 1.7, 1.2, 1.2, geom="ellipse", fill="accent2"),
        sp(5, "Points", 5.2, 1.6, 4.2, 1.6, fill="", text="First point\nSecond point\nThird point"),
        sp(6, "Square", 0.8, 3.4, 1.2, 1.2, fill="accent3"),
        sp(7, "Star", 3.0, 3.4, 1.2, 1.2, geom="star5", fill="accent4"),
        sp(8, "Last", 6.0, 3.6, 2.6, 1.0, fill="accent5"),
    ])
    head = old[:old.index("<p:cSld>")]
    tree = re.search(r"<p:spTree>(.*?</p:grpSpPr>)", old, re.S).group(1)
    return head + "<p:cSld><p:spTree>" + tree + shapes + "</p:spTree></p:cSld>" + TRANSITION + timing() + "</p:sld>"


def make():
    src = zipfile.ZipFile(str(SRC))
    first = "ppt/slides/slide1.xml"
    buf = io.BytesIO()
    with zipfile.ZipFile(buf, "w", zipfile.ZIP_DEFLATED) as out:
        for n in src.namelist():
            raw = src.read(n)
            if n == first:
                raw = slide(raw.decode("utf-8")).encode("utf-8")
            info = zipfile.ZipInfo(n, (2026, 12, 9, 0, 0, 0))
            info.compress_type = zipfile.ZIP_DEFLATED
            out.writestr(info, raw)
    return buf.getvalue()


def main():
    OUT.write_bytes(make())
    print("wrote", OUT.relative_to(ROOT), OUT.stat().st_size, "bytes")


if __name__ == "__main__":
    main()
