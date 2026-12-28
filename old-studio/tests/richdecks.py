"""Four presentation files made for the tests (task T1; the owner's observation 61: the slide files the owner sent are test material
only and left the repository): `tools/make-richdecks.py` writes them as tests/templates/Dial.pptx, Agenda.pptx, Collage.pptx and
Corner.pptx. Each is written here from nothing (no file of anyone's), on a slide of 13.33 by 7.5 inches, so a theme's slide of 10 by
5.63 inches takes it scaled to fit, centred (three quarters). They hold, in made-up words, what the checks of rounds R5 to R7 read:

  dial()     a dial of 38 things in one group (gradients of three stops with inner shadows, solid circles and pills, eleven pictures,
             some cut, a sentence that wraps in its box, a free form and a double ring that stay drawn from the file), and beside it
             six steps joined by five straight connectors (a long dash-dot, a system dash, arrowheads)
  agenda()   an agenda of seven points whose 36 effects are one step that plays by itself as the slide begins: 22 fade in one after
             the other, then 14 grow and shrink for ever, the last ending at 7.25 seconds
  collage()  a title, a line under it, six pictures (two cut) in frames and a caption
  corner()   two slides; on the first a half frame turned 45 degrees and filled with a picture that stays upright as it turns
             (rotWithShape="0"; its shape id 11, its place and width fixed), a heading in a family few devices have (Open Sans Light)

The same call always gives the same bytes (no date, no random number).
"""
import io
import struct
import zipfile
import zlib

EMU = 914400
W, H = 12192000, 6858000
REL = "http://schemas.openxmlformats.org/officeDocument/2006/relationships"
NS = ('xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" '
      'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"')


def png(c1, c2, n=16):
    """A small picture (n by n, a check of two colours given as 'RRGGBB')."""
    a, b = bytes.fromhex(c1), bytes.fromhex(c2)
    rows = b"".join(b"\x00" + b"".join(a if (x // 4 + y // 4) % 2 else b for x in range(n)) for y in range(n))
    chunk = lambda kind, data: struct.pack(">I", len(data)) + kind + data + struct.pack(">I", zlib.crc32(kind + data) & 0xFFFFFFFF)
    return b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", n, n, 8, 2, 0, 0, 0)) + chunk(b"IDAT", zlib.compress(rows, 9)) + chunk(b"IEND", b"")


def e(v):
    return int(round(v * EMU))


def xfrm(x, y, w, h, rot=0):
    return '<a:xfrm%s><a:off x="%d" y="%d"/><a:ext cx="%d" cy="%d"/></a:xfrm>' % (' rot="%d"' % (rot * 60000) if rot else "", e(x), e(y), e(w), e(h))


def solid(c, alpha=None):
    return '<a:solidFill><a:srgbClr val="%s"%s</a:solidFill>' % (c, ("><a:alpha val=\"%d\"/></a:srgbClr>" % alpha) if alpha else "/>")


def line(c, w=12700, dash="", cmpd="", head="", tail="", cap=""):
    return '<a:ln w="%d"%s%s>%s%s%s%s</a:ln>' % (w, ' cmpd="%s"' % cmpd if cmpd else "", ' cap="%s"' % cap if cap else "", solid(c),
                                                ('<a:prstDash val="%s"/>' % dash) if dash else "", ('<a:headEnd type="%s"/>' % head) if head else "", ('<a:tailEnd type="%s"/>' % tail) if tail else "")


INNER = '<a:effectLst><a:innerShdw blurRad="63500" dist="38100" dir="2700000"><a:srgbClr val="000000"><a:alpha val="40000"/></a:srgbClr></a:innerShdw></a:effectLst>'


def words(paras, size=1400, colour="1F2937", face="Open Sans", bold=False, anchor="t", wrap=True):
    ps = "".join('<a:p><a:r><a:rPr lang="en-US" sz="%d"%s><a:solidFill><a:srgbClr val="%s"/></a:solidFill><a:latin typeface="%s"/></a:rPr><a:t>%s</a:t></a:r></a:p>'
                 % (size, ' b="1"' if bold else "", colour, face, t) for t in paras)
    return '<p:txBody><a:bodyPr wrap="%s" lIns="91440" tIns="45720" rIns="91440" bIns="45720" anchor="%s"><a:normAutofit/></a:bodyPr><a:lstStyle/>%s</p:txBody>' % (
        "square" if wrap else "none", anchor, ps)


def shape(i, x, y, w, h, prst="rect", fill="", ln="", fx="", text="", rot=0, txbox=False, name="Shape"):
    return ('<p:sp><p:nvSpPr><p:cNvPr id="%d" name="%s %d"/><p:cNvSpPr%s/><p:nvPr/></p:nvSpPr><p:spPr>%s<a:prstGeom prst="%s"><a:avLst/></a:prstGeom>%s%s%s</p:spPr>%s</p:sp>'
            % (i, name, i, ' txBox="1"' if txbox else "", xfrm(x, y, w, h, rot), prst, fill or "<a:noFill/>", ln or "<a:ln><a:noFill/></a:ln>", fx, text))


def text(i, x, y, w, h, paras, **k):
    return shape(i, x, y, w, h, text=words(paras, **k), txbox=True, name="Text")


def free(i, x, y, w, h, fill):
    """a free form of the file's own (a leaf): no preset of the page's draws it"""
    return ('<p:sp><p:nvSpPr><p:cNvPr id="%d" name="Free form %d"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr><p:spPr>%s<a:custGeom><a:avLst/><a:gdLst/><a:ahLst/><a:cxnLst/>'
            '<a:rect l="0" t="0" r="r" b="b"/><a:pathLst><a:path w="1000" h="600"><a:moveTo><a:pt x="0" y="600"/></a:moveTo><a:cubicBezTo><a:pt x="100" y="100"/><a:pt x="600" y="0"/>'
            '<a:pt x="1000" y="0"/></a:cubicBezTo><a:cubicBezTo><a:pt x="900" y="400"/><a:pt x="500" y="600"/><a:pt x="0" y="600"/></a:cubicBezTo><a:close/></a:path></a:pathLst></a:custGeom>%s</p:spPr></p:sp>'
            % (i, i, xfrm(x, y, w, h), fill))


def pic(i, rid, x, y, w, h, crop=""):
    return ('<p:pic><p:nvPicPr><p:cNvPr id="%d" name="Picture %d"/><p:cNvPicPr><a:picLocks noChangeAspect="1"/></p:cNvPicPr><p:nvPr/></p:nvPicPr><p:blipFill><a:blip r:embed="%s"/>%s'
            '<a:stretch><a:fillRect/></a:stretch></p:blipFill><p:spPr>%s<a:prstGeom prst="rect"><a:avLst/></a:prstGeom></p:spPr></p:pic>' % (i, i, rid, crop, xfrm(x, y, w, h)))


def cxn(i, prst, a, b, x, y, w, h, ln):
    """a connector from the right middle of thing a (its site 3) to the left middle of thing b (its site 1)"""
    return ('<p:cxnSp><p:nvCxnSpPr><p:cNvPr id="%d" name="Connector %d"/><p:cNvCxnSpPr><a:stCxn id="%d" idx="3"/><a:endCxn id="%d" idx="1"/></p:cNvCxnSpPr><p:nvPr/></p:nvCxnSpPr>'
            '<p:spPr>%s<a:prstGeom prst="%s"><a:avLst/></a:prstGeom>%s</p:spPr></p:cxnSp>' % (i, i, a, b, xfrm(x, y, w, h), prst, ln))


def group(i, x, y, w, h, inner, rot=0):
    o = xfrm(x, y, w, h, rot).replace("</a:xfrm>", '<a:chOff x="%d" y="%d"/><a:chExt cx="%d" cy="%d"/></a:xfrm>' % (e(x), e(y), e(w), e(h)))
    return '<p:grpSp><p:nvGrpSpPr><p:cNvPr id="%d" name="Group %d"/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr>%s</p:grpSpPr>%s</p:grpSp>' % (i, i, o, inner)


def sld(shapes, timing="", bg="FFFFFF"):
    return ('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<p:sld %s><p:cSld><p:bg><p:bgPr>%s<a:effectLst/></p:bgPr></p:bg><p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/>'
            '<p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>%s'
            '</p:spTree></p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr>%s</p:sld>' % (NS, solid(bg), shapes, timing))


THEME = ('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<a:theme xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" name="Made for the tests"><a:themeElements>'
         '<a:clrScheme name="Made"><a:dk1><a:srgbClr val="1F2937"/></a:dk1><a:lt1><a:srgbClr val="FFFFFF"/></a:lt1><a:dk2><a:srgbClr val="17324D"/></a:dk2><a:lt2><a:srgbClr val="EEF2F6"/></a:lt2>'
         '<a:accent1><a:srgbClr val="2F6FB5"/></a:accent1><a:accent2><a:srgbClr val="E07A2E"/></a:accent2><a:accent3><a:srgbClr val="3E9C6B"/></a:accent3><a:accent4><a:srgbClr val="8E5BB5"/></a:accent4>'
         '<a:accent5><a:srgbClr val="C9A227"/></a:accent5><a:accent6><a:srgbClr val="C0392B"/></a:accent6><a:hlink><a:srgbClr val="2F6FB5"/></a:hlink><a:folHlink><a:srgbClr val="8E5BB5"/></a:folHlink></a:clrScheme>'
         '<a:fontScheme name="Made"><a:majorFont><a:latin typeface="Open Sans"/><a:ea typeface=""/><a:cs typeface=""/></a:majorFont><a:minorFont><a:latin typeface="Open Sans"/><a:ea typeface=""/><a:cs typeface=""/></a:minorFont></a:fontScheme>'
         '<a:fmtScheme name="Made"><a:fillStyleLst><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:fillStyleLst>'
         '<a:lnStyleLst><a:ln w="6350"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln><a:ln w="12700"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln><a:ln w="19050"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln></a:lnStyleLst>'
         '<a:effectStyleLst><a:effectStyle><a:effectLst/></a:effectStyle><a:effectStyle><a:effectLst/></a:effectStyle><a:effectStyle><a:effectLst/></a:effectStyle></a:effectStyleLst>'
         '<a:bgFillStyleLst><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:bgFillStyleLst></a:fmtScheme>'
         '</a:themeElements><a:objectDefaults/><a:extraClrSchemeLst/></a:theme>')

TREE0 = ('<p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/>'
         '<a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>')
# the master draws a thin band at the foot of every slide (what the layout and master draw, behind the slide's own things)
MASTER = ('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<p:sldMaster %s><p:cSld><p:bg><p:bgRef idx="1001"><a:schemeClr val="bg1"/></p:bgRef></p:bg><p:spTree>%s'
          '<p:sp><p:nvSpPr><p:cNvPr id="2" name="Title Placeholder 1"/><p:cNvSpPr><a:spLocks noGrp="1"/></p:cNvSpPr><p:nvPr><p:ph type="title"/></p:nvPr></p:nvSpPr><p:spPr>%s'
          '<a:prstGeom prst="rect"><a:avLst/></a:prstGeom></p:spPr><p:txBody><a:bodyPr/><a:lstStyle/><a:p><a:endParaRPr lang="en-US"/></a:p></p:txBody></p:sp>'
          '<p:sp><p:nvSpPr><p:cNvPr id="3" name="Band"/><p:cNvSpPr/><p:nvPr userDrawn="1"/></p:nvSpPr><p:spPr>%s<a:prstGeom prst="rect"><a:avLst/></a:prstGeom>%s<a:ln><a:noFill/></a:ln></p:spPr></p:sp>'
          '</p:spTree></p:cSld><p:clrMap bg1="lt1" tx1="dk1" bg2="lt2" tx2="dk2" accent1="accent1" accent2="accent2" accent3="accent3" accent4="accent4" accent5="accent5" accent6="accent6" hlink="hlink" folHlink="folHlink"/>'
          '<p:sldLayoutIdLst><p:sldLayoutId id="2147483649" r:id="rId1"/></p:sldLayoutIdLst><p:txStyles><p:titleStyle><a:lvl1pPr><a:defRPr sz="3200"><a:solidFill><a:schemeClr val="tx1"/></a:solidFill>'
          '<a:latin typeface="+mj-lt"/></a:defRPr></a:lvl1pPr></p:titleStyle><p:bodyStyle><a:lvl1pPr><a:defRPr sz="1800"><a:solidFill><a:schemeClr val="tx1"/></a:solidFill><a:latin typeface="+mn-lt"/></a:defRPr></a:lvl1pPr></p:bodyStyle>'
          '<p:otherStyle><a:lvl1pPr><a:defRPr sz="1800"/></a:lvl1pPr></p:otherStyle></p:txStyles></p:sldMaster>') % (NS, TREE0, xfrm(0.6, 0.4, 12.1, 0.9), xfrm(0, 7.3, 13.333, 0.2), solid("17324D"))
LAYOUT = ('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<p:sldLayout %s type="blank" preserve="1"><p:cSld name="Blank"><p:spTree>%s</p:spTree></p:cSld>'
          '<p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sldLayout>') % (NS, TREE0)


def rels(pairs):
    return ('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' + "".join(
        '<Relationship Id="%s" Type="%s/%s" Target="%s"/>' % (rid, REL, kind, to) for rid, kind, to in pairs) + "</Relationships>")


def package(slides, media):
    """slides: [(slide xml, [(rId, media name)])]; media: {name: bytes} -> the file's bytes, the same each time"""
    n = len(slides)
    ct = ('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">'
          '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>'
          '<Default Extension="png" ContentType="image/png"/>'
          '<Override PartName="/ppt/presentation.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.presentation.main+xml"/>'
          '<Override PartName="/ppt/slideMasters/slideMaster1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideMaster+xml"/>'
          '<Override PartName="/ppt/slideLayouts/slideLayout1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideLayout+xml"/>'
          '<Override PartName="/ppt/theme/theme1.xml" ContentType="application/vnd.openxmlformats-officedocument.theme+xml"/>'
          + "".join('<Override PartName="/ppt/slides/slide%d.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/>' % (k + 1) for k in range(n))
          + "</Types>")
    pres = ('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<p:presentation %s saveSubsetFonts="1"><p:sldMasterIdLst><p:sldMasterId id="2147483648" r:id="rId1"/></p:sldMasterIdLst>'
            '<p:sldIdLst>%s</p:sldIdLst><p:sldSz cx="%d" cy="%d"/><p:notesSz cx="6858000" cy="9144000"/></p:presentation>'
            % (NS, "".join('<p:sldId id="%d" r:id="rId%d"/>' % (256 + k, k + 3) for k in range(n)), W, H))
    files = [
        ("[Content_Types].xml", ct),
        ("_rels/.rels", rels([("rId1", "officeDocument", "ppt/presentation.xml")])),
        ("ppt/presentation.xml", pres),
        ("ppt/_rels/presentation.xml.rels", rels([("rId1", "slideMaster", "slideMasters/slideMaster1.xml"), ("rId2", "theme", "theme/theme1.xml")]
                                                 + [("rId%d" % (k + 3), "slide", "slides/slide%d.xml" % (k + 1)) for k in range(n)])),
        ("ppt/theme/theme1.xml", THEME),
        ("ppt/slideMasters/slideMaster1.xml", MASTER),
        ("ppt/slideMasters/_rels/slideMaster1.xml.rels", rels([("rId1", "slideLayout", "../slideLayouts/slideLayout1.xml"), ("rId2", "theme", "../theme/theme1.xml")])),
        ("ppt/slideLayouts/slideLayout1.xml", LAYOUT),
        ("ppt/slideLayouts/_rels/slideLayout1.xml.rels", rels([("rId1", "slideMaster", "../slideMasters/slideMaster1.xml")])),
    ]
    for k, (xml, pics) in enumerate(slides):
        files.append(("ppt/slides/slide%d.xml" % (k + 1), xml))
        files.append(("ppt/slides/_rels/slide%d.xml.rels" % (k + 1), rels([("rId1", "slideLayout", "../slideLayouts/slideLayout1.xml")]
                                                                           + [(rid, "image", "../media/" + m) for rid, m in pics])))
    for name in sorted(media):
        files.append(("ppt/media/" + name, media[name]))
    buf = io.BytesIO()
    with zipfile.ZipFile(buf, "w", zipfile.ZIP_DEFLATED) as z:
        for name, data in files:
            info = zipfile.ZipInfo(name, (2026, 12, 12, 0, 0, 0))
            info.compress_type = zipfile.ZIP_DEFLATED
            z.writestr(info, data.encode("utf-8") if isinstance(data, str) else data)
    return buf.getvalue()


MEDIA = {"blue.png": png("2F6FB5", "DCE8F5"), "orange.png": png("E07A2E", "FBE6D4"), "green.png": png("3E9C6B", "D9F0E3")}
PICS = [("rIdA", "blue.png"), ("rIdB", "orange.png"), ("rIdC", "green.png")]


def grad(c1, c2, c3):
    return ('<a:gradFill rotWithShape="1"><a:gsLst><a:gs pos="0"><a:srgbClr val="%s"/></a:gs><a:gs pos="50000"><a:srgbClr val="%s"/></a:gs><a:gs pos="100000"><a:srgbClr val="%s"/></a:gs></a:gsLst>'
            '<a:lin ang="5400000" scaled="0"/></a:gradFill>' % (c1, c2, c3))


def dial():
    """A dial in one group and six steps joined by five connectors (see the head of this file)."""
    g, i = [], 100
    cx, cy, R = 4.3, 3.9, 2.2                                   # the dial's middle and radius, in inches
    import math
    for k in range(6):                                          # six segments with gradients of three stops and inner shadows
        a = math.radians(k * 60 - 90)
        g.append(shape(i, cx + R * math.cos(a) - 0.6, cy + R * math.sin(a) - 0.4, 1.2, 0.8, "ellipse", grad("2F6FB5", "6FA3DC", "17324D"), line("FFFFFF", 9525), INNER)); i += 1
    for k in range(8):                                          # eight solid circles round the middle
        a = math.radians(k * 45 - 67.5)
        g.append(shape(i, cx + 1.25 * math.cos(a) - 0.25, cy + 1.25 * math.sin(a) - 0.25, 0.5, 0.5, "ellipse", solid(["E07A2E", "3E9C6B", "8E5BB5", "C9A227"][k % 4]), line("FFFFFF", 6350))); i += 1
    for k in range(8):                                          # eight pills along the foot and the top
        g.append(shape(i, 1.1 + k * 0.82, 6.55 if k % 2 else 0.95, 0.72, 0.3, "roundRect", solid("EEF2F6"), line("2F6FB5", 9525))); i += 1
    for k in range(11):                                         # eleven pictures, three of them cut
        a = math.radians(k * (360 / 11.0))
        crop = '<a:srcRect l="10000" r="10000"/>' if k % 4 == 0 else ""
        g.append(pic(i, PICS[k % 3][0], cx + 1.85 * math.cos(a) - 0.22, cy + 1.85 * math.sin(a) - 0.22, 0.45, 0.45, crop)); i += 1
    g.append(text(i, cx - 0.85, cy - 0.45, 1.7, 0.9, ["Every quarter turns the dial a little further than the one before it."], size=1000)); i += 1
    g.append(text(i, cx - 0.7, 1.35, 1.4, 0.35, ["Plan"], size=1200, bold=True)); i += 1
    g.append(text(i, cx - 0.7, 6.05, 1.4, 0.35, ["Review"], size=1200, bold=True)); i += 1
    g.append(free(i, 1.0, 1.6, 1.2, 0.6, solid("3E9C6B"))); i += 1                                        # a free form: stays drawn from the file
    g.append(shape(i, 6.6, 1.5, 1.0, 1.0, "ellipse", "<a:noFill/>", line("8E5BB5", 38100, cmpd="dbl"))); i += 1     # a double ring: stays drawn from the file
    import re
    box = [(int(m[0]), int(m[1]), int(m[0]) + int(m[2]), int(m[1]) + int(m[3])) for m in (re.search(r'<a:off x="(-?\d+)" y="(-?\d+)"/><a:ext cx="(\d+)" cy="(\d+)"/>', t).groups() for t in g)]
    hull = [min(b[0] for b in box) / EMU, min(b[1] for b in box) / EMU, max(b[2] for b in box) / EMU, max(b[3] for b in box) / EMU]      # the group's frame hugs its members, as a file's does
    top = [group(2, hull[0], hull[1], hull[2] - hull[0], hull[3] - hull[1], "".join(g))]
    top.append(text(3, 8.6, 0.5, 4.3, 0.7, ["A year in one dial"], size=2800, bold=True, colour="17324D"))
    # six steps down the right, each joined to the next by a connector from its right middle to the next one's left middle
    sx, sy, sw, sh_ = [8.6, 10.6, 8.6, 10.6, 8.6, 10.6], [1.6, 2.4, 3.2, 4.0, 4.8, 5.6], 1.5, 0.5,
    steps = [shape(10 + k, sx[k], sy[k], sw, sh_, "rect", solid("2F6FB5" if k % 2 else "17324D"), "", INNER if k == 0 else "") for k in range(6)]
    kinds = [("straightConnector1", line("1F2937", 12700, tail="triangle")), ("straightConnector1", line("E07A2E", 19050, dash="lgDashDot")),
             ("straightConnector1", line("1F2937", 12700, dash="sysDash", tail="triangle")), ("straightConnector1", line("3E9C6B", 12700)),
             ("straightConnector1", line("8E5BB5", 12700, head="oval"))]
    cons = []
    for k in range(5):                                          # from step k (site 3) to step k+1 (site 1): the box between the two points, flipped where it runs back
        x1, y1, x2, y2 = sx[k] + sw, sy[k] + sh_ / 2, sx[k + 1], sy[k + 1] + sh_ / 2
        x, w = min(x1, x2), abs(x2 - x1)
        c = cxn(20 + k, kinds[k][0], 10 + k, 11 + k, x, y1, w, y2 - y1, kinds[k][1])
        if x2 < x1:
            c = c.replace("<a:xfrm>", '<a:xfrm flipH="1">', 1)
        cons.append(c)
    return package([(sld("".join(top) + "".join(steps) + "".join(cons)), PICS)], MEDIA)


def agenda():
    """An agenda whose 36 effects are one step that plays by itself (see the head of this file)."""
    things, ent, emp = [text(2, 0.8, 0.5, 11.7, 0.9, ["Agenda"], size=3600, bold=True, colour="17324D"),
                        shape(3, 0.8, 1.35, 3.0, 0.08, "rect", solid("E07A2E")), shape(4, 12.2, 0.0, 1.133, 7.3, "rect", solid("EEF2F6"))], [2], []
    for k in range(7):
        y = 1.6 + k * 0.78
        things.append(shape(10 + k, 0.9, y, 0.55, 0.55, "ellipse", solid("2F6FB5"), "", "",
                            words([str(k + 1)], size=1400, colour="FFFFFF", bold=True, anchor="ctr")))
        things.append(text(20 + k, 1.7, y, 8.0, 0.55, ["Point %d of the day, said in a few words" % (k + 1)], size=1600))
        things.append(pic(30 + k, PICS[k % 3][0], 10.2, y + 0.05, 0.45, 0.45))
        ent += [10 + k, 20 + k]
        emp += [10 + k, 30 + k]
    ent += list(range(30, 37))[:22 - len(ent)]               # 22 that come in
    n = [2]

    def nid():
        n[0] += 1
        return n[0]

    def tg(sp):
        return '<p:tgtEl><p:spTgt spid="%d"/></p:tgtEl>' % sp
    fx = []
    for k, sp in enumerate(ent):                                # fade in one after the other, a quarter of a second apart
        fx.append('<p:par><p:cTn id="%d" presetID="10" presetClass="entr" presetSubtype="0" fill="hold" nodeType="withEffect"><p:stCondLst><p:cond delay="%d"/></p:stCondLst><p:childTnLst>'
                  '<p:set><p:cBhvr><p:cTn id="%d" dur="1" fill="hold"><p:stCondLst><p:cond delay="0"/></p:stCondLst></p:cTn>%s<p:attrNameLst><p:attrName>style.visibility</p:attrName></p:attrNameLst></p:cBhvr><p:to><p:strVal val="visible"/></p:to></p:set>'
                  '<p:animEffect transition="in" filter="fade"><p:cBhvr><p:cTn id="%d" dur="500"/>%s</p:cBhvr></p:animEffect></p:childTnLst></p:cTn></p:par>'
                  % (nid(), k * 250, nid(), tg(sp), nid(), tg(sp)))
    for sp in emp:                                              # then grow and shrink for ever
        fx.append('<p:par><p:cTn id="%d" presetID="6" presetClass="emph" presetSubtype="0" repeatCount="indefinite" fill="hold" nodeType="withEffect"><p:stCondLst><p:cond delay="6250"/></p:stCondLst>'
                  '<p:childTnLst><p:animScale><p:cBhvr><p:cTn id="%d" dur="500" autoRev="1" fill="hold"/>%s</p:cBhvr><p:by x="110000" y="110000"/></p:animScale></p:childTnLst></p:cTn></p:par>'
                  % (nid(), nid(), tg(sp)))
    timing = ('<p:timing><p:tnLst><p:par><p:cTn id="1" dur="indefinite" restart="never" nodeType="tmRoot"><p:childTnLst><p:seq concurrent="1" nextAc="seek"><p:cTn id="2" dur="indefinite" nodeType="mainSeq"><p:childTnLst>'
              '<p:par><p:cTn id="%d" fill="hold"><p:stCondLst><p:cond delay="indefinite"/><p:cond evt="onBegin" delay="0"><p:tn val="2"/></p:cond></p:stCondLst><p:childTnLst>'
              '<p:par><p:cTn id="%d" fill="hold"><p:stCondLst><p:cond delay="0"/></p:stCondLst><p:childTnLst>%s</p:childTnLst></p:cTn></p:par>'
              '</p:childTnLst></p:cTn></p:par></p:childTnLst></p:cTn><p:prevCondLst><p:cond evt="onPrev" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:prevCondLst>'
              '<p:nextCondLst><p:cond evt="onNext" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:nextCondLst></p:seq></p:childTnLst></p:cTn></p:par></p:tnLst></p:timing>'
              % (nid(), nid(), "".join(fx)))
    return package([(sld("".join(things), timing), PICS)], MEDIA)


def collage():
    """A collage of six pictures in frames, with a title, a line and a caption."""
    things = [text(2, 0.8, 0.4, 11.7, 0.9, ["Moments of the year"], size=3600, bold=True, colour="17324D"),
              shape(3, 0.8, 1.35, 11.7, 0.0, "line", "", line("2F6FB5", 19050))]
    for k in range(6):
        x, y = 0.8 + (k % 3) * 3.95, 1.7 + (k // 3) * 2.7
        things.append(shape(10 + k, x, y, 3.75, 2.5, "rect", solid("EEF2F6"), line("FFFFFF", 25400)))
        things.append(pic(20 + k, PICS[k % 3][0], x + 0.12, y + 0.12, 3.51, 2.26, '<a:srcRect t="10000" b="10000"/>' if k in (1, 4) else ""))
    things.append(text(30, 0.8, 7.0, 11.7, 0.3, ["Each picture stands in a frame of its own."], size=1100, colour="5B6472"))
    return package([(sld("".join(things)), PICS)], MEDIA)


def corner():
    """Two slides; on the first a half frame turned 45 degrees, filled with a picture that stays upright (see the head of this file)."""
    half = ('<p:sp><p:nvSpPr><p:cNvPr id="11" name="Half frame 11"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr><p:spPr><a:xfrm rot="2700000"><a:off x="-2050963" y="-1300000"/>'
            '<a:ext cx="9732706" cy="9732706"/></a:xfrm><a:prstGeom prst="halfFrame"><a:avLst/></a:prstGeom><a:blipFill rotWithShape="0"><a:blip r:embed="rIdA"/>'
            '<a:stretch><a:fillRect/></a:stretch></a:blipFill><a:ln><a:noFill/></a:ln></p:spPr></p:sp>')
    one = [half,
           text(12, 6.4, 2.2, 6.2, 1.0, ["HORIZON"], size=4400, face="Open Sans Light", colour="17324D"),
           text(13, 6.4, 3.3, 6.2, 0.8, ["A company of many places, one way of working"], size=2000, colour="2F6FB5"),
           text(14, 6.4, 4.3, 6.2, 0.5, ["Presented by the team"], size=1400, colour="5B6472"),
           shape(15, 6.4, 3.15, 2.0, 0.06, "rect", solid("E07A2E")),
           shape(16, 11.6, 0.6, 1.0, 1.0, "ellipse", solid("2F6FB5")),
           pic(17, "rIdB", 11.8, 6.2, 0.8, 0.8)]
    two = [text(2, 0.8, 0.5, 11.7, 0.9, ["Where we stand"], size=3200, bold=True, colour="17324D"),
           text(3, 0.8, 1.6, 6.0, 2.0, ["Three regions, twelve sites and one plan for the coming year."], size=1800),
           shape(4, 7.4, 1.6, 5.0, 3.6, "roundRect", solid("EEF2F6"), line("2F6FB5", 12700)),
           shape(5, 0.8, 4.2, 1.2, 1.2, "ellipse", solid("E07A2E")),
           pic(6, "rIdC", 8.4, 2.2, 3.0, 2.4)]
    return package([(sld("".join(one)), PICS), (sld("".join(two)), PICS)], MEDIA)


DECKS = {"Dial": dial, "Agenda": agenda, "Collage": collage, "Corner": corner}
