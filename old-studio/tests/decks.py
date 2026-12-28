"""Presentation files made for the tests (plan step D2 of docs/plan-editor.md: the slide template is gone, but a cover or a closing
slide of a theme's own is still a presentation file read by the page's own reader, templates/brand.js). Not a test: the builders the
tests and tools/make-formdeck.py use.

  small()   a file that is nobody's: a cover with a title, an empty subtitle and an ellipse, a closing slide whose layout hides the
            master's mark behind a box of the background's colour
  forms()   LibreOffice's Focus (tests/templates/Focus.pptx) with a presentation program's common forms, a picture, a pattern, a table and a
            chart on its first slide (tests/templates/Forms.pptx is this file, written by tools/make-formdeck.py)
  sample()  Focus with sample words left in its first slide's presenter line
  first(z)  a file's first slide, in the presentation's own order (whatever its files are called)
"""
import io
import posixpath
import re
import zipfile
from pathlib import Path

OTHERS = Path(__file__).parent / "templates"
REL_RE = re.compile(r"<Relationship\b[^>]*?/>")


def _attr(rel, name):
    m = re.search(r'\b%s="([^"]*)"' % name, rel)
    return m.group(1) if m else ""


def order(z):
    """The slides, in the order the presentation itself gives them (its list of slides), whatever their files are called."""
    names, out, pres = set(z.namelist()), [], "ppt/presentation.xml"
    text, r = z.read(pres).decode("utf-8"), "ppt/_rels/presentation.xml.rels"
    if r in names:
        by = dict((_attr(x, "Id"), posixpath.normpath(posixpath.join("ppt", _attr(x, "Target")))) for x in REL_RE.findall(z.read(r).decode("utf-8")) if _attr(x, "TargetMode") != "External")
        lst = re.search(r"<p:sldIdLst>(.*?)</p:sldIdLst>", text, flags=re.S)
        for rid in re.findall(r'<p:sldId\b[^>]*?r:id="([^"]+)"', lst.group(1) if lst else ""):
            if by.get(rid) in names and by[rid] not in out:
                out.append(by[rid])
    if not out:
        files = [p for p in names if re.match(r"ppt/slides/[^/]+\.xml$", p)]
        out = sorted(files, key=lambda p: (int((re.search(r"(\d+)\.xml$", p) or [0, 0])[1]), p))
    return out


def first(z):
    return order(z)[0]


def again(z, change):
    """The template written again, every part passed through `change(name, bytes)` -> (name, bytes) or None to drop it."""
    buf = io.BytesIO()
    with zipfile.ZipFile(buf, "w", zipfile.ZIP_DEFLATED) as out:
        for name in z.namelist():
            got = change(name, z.read(name))
            if got is not None:
                out.writestr(got[0], got[1])
    return zipfile.ZipFile(io.BytesIO(buf.getvalue()))


def other(name):
    return zipfile.ZipFile(str(OTHERS / (name + ".pptx")))


SAMPLE = ('<a:p><a:pPr algn="ctr"/><a:r><a:rPr b="1" lang="en-US" sz="2400"><a:solidFill><a:srgbClr val="666666"/></a:solidFill>'
          '<a:latin typeface="DejaVu Sans"/></a:rPr><a:t>Presenter</a:t></a:r><a:r><a:rPr lang="en-US" sz="2400"/><a:t> name</a:t></a:r></a:p>'
          '<a:p><a:r><a:rPr lang="en-US" sz="1800"/><a:t>Date of the talk</a:t></a:r></a:p>')


def sample(name="Focus"):
    """A real file of others with sample words left in its first slide's presenter line (the placeholder a cover's presenter and
    date take when the file leaves none empty): the words give way, the line keeps their look."""
    z = other(name)
    cover = first(z)

    def change(n, raw):
        if n == cover:
            def fill(m):
                sp = m.group(0)
                return re.sub(r"<a:p>.*</a:p>", SAMPLE, sp, flags=re.S) if 'type="subTitle"' in sp else sp
            return n, re.sub(r"<p:sp>.*?</p:sp>", fill, raw.decode("utf-8"), flags=re.S).encode("utf-8")
        return n, raw
    return again(z, change)


NS = ('xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" '
      'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"')
REL = "http://schemas.openxmlformats.org/officeDocument/2006/relationships"


def rels(*pairs):
    return '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' + "".join(
        '<Relationship Id="rId%d" Type="%s/%s" Target="%s"/>' % (i + 1, REL, kind, to) for i, (kind, to) in enumerate(pairs)) + "</Relationships>"


def sp(name, x, y, w, h, extra="", ph="", text="", geom="rect"):
    body = '<p:txBody><a:bodyPr/><a:lstStyle/><a:p>%s</a:p></p:txBody>' % ('<a:r><a:rPr lang="en-US"/><a:t>%s</a:t></a:r>' % text if text else '<a:endParaRPr lang="en-US"/>')
    return ('<p:sp><p:nvSpPr><p:cNvPr id="2" name="%s"/><p:cNvSpPr/><p:nvPr>%s</p:nvPr></p:nvSpPr><p:spPr><a:xfrm><a:off x="%d" y="%d"/><a:ext cx="%d" cy="%d"/></a:xfrm>'
            '<a:prstGeom prst="%s"><a:avLst/></a:prstGeom>%s</p:spPr>%s</p:sp>' % (name, ph, x, y, w, h, geom, extra, body))


def tree(shapes, bg="", hide=False, tag="sld"):
    return '<p:%s %s%s><p:cSld>%s<p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr/>%s</p:spTree></p:cSld>%s</p:%s>' % (
        tag, NS, ' showMasterSp="0"' if hide else "", bg, shapes, '<p:clrMap bg1="lt1" tx1="dk1" bg2="lt2" tx2="dk2" accent1="accent1"/>' if tag == "sldMaster" else "", tag)


def small():
    """A template that is nobody's: a cover with a title, an empty subtitle and an ellipse; a closing slide whose layout
    hides the master's mark behind a box of the background's colour."""
    theme = ('<a:theme %s><a:themeElements><a:clrScheme name="x"><a:dk1><a:srgbClr val="111111"/></a:dk1><a:lt1><a:srgbClr val="FFFFFF"/></a:lt1>'
             '<a:dk2><a:srgbClr val="223344"/></a:dk2><a:lt2><a:srgbClr val="EEEEEE"/></a:lt2><a:accent1><a:srgbClr val="C2410C"/></a:accent1></a:clrScheme>'
             '<a:fontScheme name="x"><a:majorFont><a:latin typeface="Georgia"/></a:majorFont><a:minorFont><a:latin typeface="Verdana"/></a:minorFont></a:fontScheme>'
             '</a:themeElements></a:theme>' % NS)
    solid = lambda c: '<a:solidFill><a:srgbClr val="%s"/></a:solidFill>' % c
    scheme = lambda c: '<a:solidFill><a:schemeClr val="%s"/></a:solidFill>' % c
    master = tree(sp("mark of the master", 8000000, 4500000, 900000, 400000, solid("0000AA"))
                  + sp("master title", 500000, 300000, 8000000, 600000, ph='<p:ph type="title"/>'), tag="sldMaster",
                  bg='<p:bg><p:bgPr>%s</p:bgPr></p:bg>' % scheme("bg1"))
    master = master.replace("</p:cSld>", "</p:cSld>", 1).replace("</p:sldMaster>",
        '<p:txStyles><p:titleStyle><a:lvl1pPr algn="ctr"><a:defRPr sz="4000" b="1"><a:solidFill><a:schemeClr val="tx2"/></a:solidFill><a:latin typeface="+mj-lt"/></a:defRPr></a:lvl1pPr></p:titleStyle>'
        '<p:bodyStyle><a:lvl1pPr><a:defRPr sz="1600"><a:solidFill><a:schemeClr val="tx1"/></a:solidFill><a:latin typeface="+mn-lt"/></a:defRPr></a:lvl1pPr></p:bodyStyle></p:txStyles></p:sldMaster>')
    cover_layout = tree(sp("layout title", 600000, 1000000, 7000000, 900000, ph='<p:ph type="title"/>')
                        + sp("layout sub", 600000, 2100000, 7000000, 500000, ph='<p:ph type="subTitle" idx="1"/>'), tag="sldLayout", hide=True)
    end_layout = tree(sp("a box that hides", 7900000, 4400000, 1100000, 600000, solid("FFFFFF"))
                      + sp("words of the end", 1000000, 2000000, 5000000, 500000, text="Thank you"), tag="sldLayout")
    cover = tree(sp("anything", 0, 0, 0, 0, ph='<p:ph type="title"/>', text="A title").replace('<a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/></a:xfrm>', "")
                 + sp("whatever", 0, 0, 0, 0, ph='<p:ph type="subTitle" idx="1"/>').replace('<a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/></a:xfrm>', "")
                 + sp("a round thing", 7000000, 500000, 1000000, 1000000, scheme("accent1"), geom="ellipse")
                 + sp("a star", 100000, 4000000, 500000, 500000, solid("00FF00"), geom="star5")
                 + sp("far away", -3000000, 0, 1000000, 1000000, solid("FF0000")))
    closing = tree("")
    files = {
        "ppt/presentation.xml": '<p:presentation %s><p:sldSz cx="9144000" cy="5143500"/></p:presentation>' % NS,
        "ppt/theme/theme1.xml": theme,
        "ppt/slideMasters/slideMaster1.xml": master,
        "ppt/slideMasters/_rels/slideMaster1.xml.rels": rels(("theme", "../theme/theme1.xml")),
        "ppt/slideLayouts/slideLayout1.xml": cover_layout,
        "ppt/slideLayouts/_rels/slideLayout1.xml.rels": rels(("slideMaster", "../slideMasters/slideMaster1.xml")),
        "ppt/slideLayouts/slideLayout2.xml": end_layout,
        "ppt/slideLayouts/_rels/slideLayout2.xml.rels": rels(("slideMaster", "../slideMasters/slideMaster1.xml")),
        "ppt/slides/slide1.xml": cover,
        "ppt/slides/_rels/slide1.xml.rels": rels(("slideLayout", "../slideLayouts/slideLayout1.xml")),
        "ppt/slides/slide3.xml": closing,
        "ppt/slides/_rels/slide3.xml.rels": rels(("slideLayout", "../slideLayouts/slideLayout2.xml")),
    }
    buf = io.BytesIO()
    with zipfile.ZipFile(buf, "w") as z:
        for name, text in files.items():
            z.writestr(name, text)
    return zipfile.ZipFile(io.BytesIO(buf.getvalue()))


# Every form the reader draws as itself (audit 2.3), a form it does not (a moon), a table with its style, a chart, a picture
# that fills a heart and a pattern that fills an oval, put on the cover of a real template of others (LibreOffice's Focus).
FORMS = ["triangle", "rtTriangle", "diamond", "flowChartDecision", "parallelogram", "trapezoid", "pentagon", "hexagon", "heptagon",
         "octagon", "decagon", "dodecagon", "chevron", "homePlate", "rightArrow", "leftArrow", "upArrow", "downArrow", "leftRightArrow",
         "upDownArrow", "notchedRightArrow", "star4", "star5", "star6", "star7", "star8", "star10", "star12", "star16", "star24", "star32",
         "wedgeRectCallout", "wedgeRoundRectCallout", "wedgeEllipseCallout", "cloudCallout", "cloud", "plus", "heart", "donut", "arc",
         "pie", "chord", "frame", "snip1Rect", "snip2SameRect", "round1Rect", "teardrop", "leftBracket", "rightBracket", "bracketPair",
         "leftBrace", "rightBrace", "flowChartAlternateProcess"]
ADJ = {"star5": '<a:gd name="adj" fmla="val 30000"/>', "rightArrow": '<a:gd name="adj1" fmla="val 30000"/><a:gd name="adj2" fmla="val 70000"/>',
       "wedgeRectCallout": '<a:gd name="adj1" fmla="val 70000"/><a:gd name="adj2" fmla="val 0"/>', "arc": '<a:gd name="adj1" fmla="val 10800000"/><a:gd name="adj2" fmla="val 0"/>',
       "donut": '<a:gd name="adj" fmla="val 15000"/>', "pie": '<a:gd name="adj1" fmla="val 5400000"/><a:gd name="adj2" fmla="val 0"/>'}
STYLE = "{5C22544A-0000-4000-8000-00000000AB12}"


def png():
    """A small picture (8 by 8, two colours), written here."""
    import struct
    import zlib
    rows = b"".join(b"\x00" + b"".join((b"\xc2\x41\x0c" if (x + y) % 4 < 2 else b"\x22\x33\x44") for x in range(8)) for y in range(8))
    chunk = lambda kind, data: struct.pack(">I", len(data)) + kind + data + struct.pack(">I", zlib.crc32(kind + data) & 0xFFFFFFFF)
    return b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", 8, 8, 8, 2, 0, 0, 0)) + chunk(b"IDAT", zlib.compress(rows)) + chunk(b"IEND", b"")


def forms(name="Focus"):
    z = other(name)
    cover = first(z)
    shapes, x0, y0, w, h = "", 300000, 1500000, 520000, 380000
    for i, kind in enumerate(FORMS + ["moon"]):
        col, row = i % 14, i // 14
        geom = '<a:prstGeom prst="%s"><a:avLst>%s</a:avLst></a:prstGeom>' % (kind, ADJ.get(kind, ""))
        shapes += ('<p:sp><p:nvSpPr><p:cNvPr id="%d" name="x"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr><p:spPr><a:xfrm><a:off x="%d" y="%d"/><a:ext cx="%d" cy="%d"/></a:xfrm>%s'
                   '<a:solidFill><a:schemeClr val="accent%d"/></a:solidFill><a:ln w="9525"><a:solidFill><a:srgbClr val="1F2937"/></a:solidFill></a:ln></p:spPr></p:sp>'
                   % (100 + i, x0 + col * 610000, y0 + row * 470000, w, h, geom, 1 + i % 6))
    shapes += ('<p:sp><p:nvSpPr><p:cNvPr id="300" name="x"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr><p:spPr><a:xfrm><a:off x="300000" y="3500000"/><a:ext cx="900000" cy="800000"/></a:xfrm>'
               '<a:prstGeom prst="heart"><a:avLst/></a:prstGeom><a:blipFill><a:blip r:embed="rIdPic"/><a:srcRect l="10000" r="10000"/><a:stretch><a:fillRect/></a:stretch></a:blipFill>'
               '<a:ln w="19050"><a:solidFill><a:schemeClr val="accent1"/></a:solidFill></a:ln></p:spPr></p:sp>')
    shapes += ('<p:sp><p:nvSpPr><p:cNvPr id="301" name="x"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr><p:spPr><a:xfrm><a:off x="1350000" y="3500000"/><a:ext cx="1100000" cy="800000"/></a:xfrm>'
               '<a:prstGeom prst="ellipse"><a:avLst/></a:prstGeom><a:pattFill prst="dkUpDiag"><a:fgClr><a:schemeClr val="accent2"/></a:fgClr><a:bgClr><a:srgbClr val="FFFFFF"/></a:bgClr></a:pattFill></p:spPr></p:sp>')
    cell = lambda t, extra="": '<a:tc%s><a:txBody><a:bodyPr/><a:lstStyle/><a:p><a:r><a:rPr lang="en-US" sz="1000"/><a:t>%s</a:t></a:r></a:p></a:txBody><a:tcPr/></a:tc>' % (extra, t)
    shapes += ('<p:graphicFrame><p:nvGraphicFramePr><p:cNvPr id="302" name="x"/><p:cNvGraphicFramePr/><p:nvPr/></p:nvGraphicFramePr><p:xfrm><a:off x="2700000" y="3450000"/><a:ext cx="3600000" cy="900000"/></p:xfrm>'
               '<a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/table"><a:tbl><a:tblPr firstRow="1" bandRow="1"><a:tableStyleId>%s</a:tableStyleId></a:tblPr>'
               '<a:tblGrid><a:gridCol w="1200000"/><a:gridCol w="1200000"/><a:gridCol w="1200000"/></a:tblGrid>'
               '<a:tr h="300000">%s</a:tr><a:tr h="300000">%s</a:tr><a:tr h="300000">%s</a:tr></a:tbl></a:graphicData></a:graphic></p:graphicFrame>'
               % (STYLE, cell("Region") + cell("Sites") + cell("People"), cell("North") + cell("4") + cell("120"), cell("South and West", ' gridSpan="2"') + cell("", ' hMerge="1"') + cell("85")))
    shapes += ('<p:graphicFrame><p:nvGraphicFramePr><p:cNvPr id="303" name="x"/><p:cNvGraphicFramePr/><p:nvPr/></p:nvGraphicFramePr><p:xfrm><a:off x="6500000" y="3450000"/><a:ext cx="2000000" cy="900000"/></p:xfrm>'
               '<a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/chart"><c:chart xmlns:c="http://schemas.openxmlformats.org/drawingml/2006/chart" r:id="rIdNone"/></a:graphicData></a:graphic></p:graphicFrame>')
    styles = ('<a:tblStyleLst xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" def="%s"><a:tblStyle styleId="%s" styleName="Banded">'
              '<a:wholeTbl><a:tcTxStyle><a:fontRef idx="minor"/><a:schemeClr val="dk1"/></a:tcTxStyle><a:tcStyle><a:tcBdr><a:insideH><a:ln w="12700"><a:solidFill><a:srgbClr val="FFFFFF"/></a:solidFill></a:ln></a:insideH>'
              '<a:bottom><a:ln w="25400"><a:solidFill><a:schemeClr val="accent1"/></a:solidFill></a:ln></a:bottom></a:tcBdr><a:fill><a:solidFill><a:schemeClr val="accent1"><a:tint val="20000"/></a:schemeClr></a:solidFill></a:fill></a:tcStyle></a:wholeTbl>'
              '<a:band1H><a:tcStyle><a:fill><a:solidFill><a:schemeClr val="accent1"><a:tint val="40000"/></a:schemeClr></a:solidFill></a:fill></a:tcStyle></a:band1H>'
              '<a:firstRow><a:tcTxStyle b="on"><a:fontRef idx="minor"/><a:schemeClr val="lt1"/></a:tcTxStyle><a:tcStyle><a:fill><a:solidFill><a:schemeClr val="accent1"/></a:solidFill></a:fill></a:tcStyle></a:firstRow>'
              '</a:tblStyle></a:tblStyleLst>' % (STYLE, STYLE))
    rel = "../slides/_rels/" + cover.split("/")[-1] + ".rels"

    def change(n, raw):
        if n == cover:
            return n, raw.decode("utf-8").replace("</p:spTree>", shapes + "</p:spTree>", 1).encode("utf-8")
        if n == "ppt/slides/_rels/" + cover.split("/")[-1] + ".rels":
            return n, raw.decode("utf-8").replace("</Relationships>", '<Relationship Id="rIdPic" Type="%s/image" Target="../media/forms1.png"/></Relationships>' % REL).encode("utf-8")
        if n == "ppt/_rels/presentation.xml.rels":
            return n, raw.decode("utf-8").replace("</Relationships>", '<Relationship Id="rIdTs" Type="%s/tableStyles" Target="tableStyles.xml"/></Relationships>' % REL).encode("utf-8")
        if n == "[Content_Types].xml":
            return n, raw.decode("utf-8").replace("</Types>", '<Override PartName="/ppt/tableStyles.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.tableStyles+xml"/></Types>').encode("utf-8")
        return n, raw
    z = again(z, change)
    buf = io.BytesIO()
    with zipfile.ZipFile(buf, "w", zipfile.ZIP_DEFLATED) as out:
        for n in z.namelist():
            out.writestr(n, z.read(n))
        if "ppt/tableStyles.xml" not in z.namelist():
            out.writestr("ppt/tableStyles.xml", styles)
        out.writestr("ppt/media/forms1.png", png())
    return zipfile.ZipFile(io.BytesIO(buf.getvalue()))
