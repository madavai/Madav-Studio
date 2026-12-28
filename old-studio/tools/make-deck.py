"""Three presentations the portal has never seen, to bring in (piece 7 of the studio, "Writing a slide, and decks in"):
a presentation file with what real decks hold (a title slide with notes, a short list, a list far too long for one slide, a table
of figures, a chart with its own figures, a picture beside words, numbered steps, a table of words, a hidden slide), and
the same story as Markdown and as HTML. Everything is written by fixed rules, so the files are the same every time.
Standard library only.    python3 tools/make-deck.py <folder>"""
import os
import struct
import sys
import zipfile
import zlib

P = 'xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"'
EMU = 914400


def esc(t):
    return t.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def xfrm(x, y, w, h):
    return f'<p:spPr><a:xfrm><a:off x="{int(x * EMU)}" y="{int(y * EMU)}"/><a:ext cx="{int(w * EMU)}" cy="{int(h * EMU)}"/></a:xfrm></p:spPr>'


def para(t, lvl=0, num=False, none=False):
    pr = "<a:buAutoNum type=\"arabicPeriod\"/>" if num else "<a:buNone/>" if none else ""
    return f'<a:p><a:pPr lvl="{lvl}">{pr}</a:pPr><a:r><a:rPr lang="en-GB"/><a:t>{esc(t)}</a:t></a:r></a:p>'


def ph(n, kind, lines, at=None, idx=None):
    t = f' type="{kind}"' if kind else ""
    i = f' idx="{idx}"' if idx is not None else ""
    sp = xfrm(*at) if at else "<p:spPr/>"
    return (f'<p:sp><p:nvSpPr><p:cNvPr id="{n}" name="Shape {n}"/><p:cNvSpPr/><p:nvPr><p:ph{t}{i}/></p:nvPr></p:nvSpPr>{sp}'
            f'<p:txBody><a:bodyPr/><a:lstStyle/>{"".join(lines)}</p:txBody></p:sp>')


def table(n, rows, at):
    cols = "".join('<a:gridCol w="1828800"/>' for _ in rows[0])
    trs = "".join("<a:tr h=\"370840\">" + "".join(f'<a:tc><a:txBody><a:bodyPr/><a:lstStyle/>{para(c)}</a:txBody><a:tcPr/></a:tc>' for c in r) + "</a:tr>" for r in rows)
    x, y, w, h = at
    return (f'<p:graphicFrame><p:nvGraphicFramePr><p:cNvPr id="{n}" name="Table {n}"/><p:cNvGraphicFramePr/><p:nvPr/></p:nvGraphicFramePr>'
            f'<p:xfrm><a:off x="{int(x * EMU)}" y="{int(y * EMU)}"/><a:ext cx="{int(w * EMU)}" cy="{int(h * EMU)}"/></p:xfrm>'
            f'<a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/table"><a:tbl><a:tblGrid>{cols}</a:tblGrid>{trs}</a:tbl></a:graphicData></a:graphic></p:graphicFrame>')


def chart_frame(n, rid, at):
    x, y, w, h = at
    return (f'<p:graphicFrame><p:nvGraphicFramePr><p:cNvPr id="{n}" name="Chart {n}"/><p:cNvGraphicFramePr/><p:nvPr/></p:nvGraphicFramePr>'
            f'<p:xfrm><a:off x="{int(x * EMU)}" y="{int(y * EMU)}"/><a:ext cx="{int(w * EMU)}" cy="{int(h * EMU)}"/></p:xfrm>'
            f'<a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/chart"><c:chart xmlns:c="http://schemas.openxmlformats.org/drawingml/2006/chart" r:id="{rid}"/></a:graphicData></a:graphic></p:graphicFrame>')


def pic(n, rid, at):
    return (f'<p:pic><p:nvPicPr><p:cNvPr id="{n}" name="Picture {n}"/><p:cNvPicPr/><p:nvPr/></p:nvPicPr>'
            f'<p:blipFill><a:blip r:embed="{rid}"/><a:stretch><a:fillRect/></a:stretch></p:blipFill>{xfrm(*at)}</p:pic>')


def slide(shapes, hidden=False):
    h = ' show="0"' if hidden else ""
    return (f'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><p:sld {P}{h}><p:cSld><p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr>'
            f'<p:grpSpPr/>{"".join(shapes)}</p:spTree></p:cSld></p:sld>')


def png(w, h):
    # a picture made by a rule: a soft band of the brand-neutral blue over grey, as PNG
    raw = b""
    for y in range(h):
        raw += b"\x00" + b"".join(struct.pack("BBB", 60 + x * 120 // w, 120 + y * 80 // h, 200) for x in range(w))
    def chunk(k, d):
        return struct.pack(">I", len(d)) + k + d + struct.pack(">I", zlib.crc32(k + d) & 0xFFFFFFFF)
    return b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", w, h, 8, 2, 0, 0, 0)) + chunk(b"IDAT", zlib.compress(raw, 9)) + chunk(b"IEND", b"")


CHART = ('<?xml version="1.0" encoding="UTF-8" standalone="yes"?><c:chartSpace xmlns:c="http://schemas.openxmlformats.org/drawingml/2006/chart" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main">'
         '<c:chart><c:title><c:tx><c:rich><a:bodyPr/><a:p><a:r><a:t>Orders by quarter</a:t></a:r></a:p></c:rich></c:tx></c:title><c:plotArea><c:barChart><c:barDir val="col"/>'
         '<c:ser><c:idx val="0"/><c:tx><c:strRef><c:strCache><c:pt idx="0"><c:v>Orders</c:v></c:pt></c:strCache></c:strRef></c:tx>'
         '<c:cat><c:strRef><c:strCache><c:ptCount val="4"/><c:pt idx="0"><c:v>Q1</c:v></c:pt><c:pt idx="1"><c:v>Q2</c:v></c:pt><c:pt idx="2"><c:v>Q3</c:v></c:pt><c:pt idx="3"><c:v>Q4</c:v></c:pt></c:strCache></c:strRef></c:cat>'
         '<c:val><c:numRef><c:numCache><c:ptCount val="4"/><c:pt idx="0"><c:v>120</c:v></c:pt><c:pt idx="1"><c:v>135</c:v></c:pt><c:pt idx="2"><c:v>128</c:v></c:pt><c:pt idx="3"><c:v>160</c:v></c:pt></c:numCache></c:numRef></c:val>'
         '</c:ser></c:barChart></c:plotArea></c:chart></c:chartSpace>')

SHIPPED = ["The new ordering screen", "Faster month-end close", "A single sign-in for every tool", "Supplier portal, first release",
           "Mobile approvals", "The data warehouse move", "Self-service reports", "Invoice matching", "A help centre in three languages",
           "Contract search", "Travel booking", "Asset tracking", "The quarterly planning tool"]
HIGHLIGHTS = ["Growth: revenue rose by twelve percent", "Customers: three new regions opened", "People: forty colleagues joined", "Quality: incidents fell by a third"]
STEPS = ["Listen to the business", "Agree on the outcome", "Build in small steps", "Measure and share"]
REGION = [["Region", "2025", "2026"], ["North", "1,200", "1,350"], ["South", "980", "1,110"], ["East", "760", "905"], ["West", "1,040", "1,020"]]
OPEN = [["Topic", "Owner", "When"], ["Hiring plan", "Human resources", "Next quarter"], ["Office move", "Facilities", "Spring"]]


def pptx(path):
    T = (0.5, 0.4, 9, 0.6)
    B = (0.5, 1.2, 9, 3.8)
    slides = [
        (slide([ph(2, "ctrTitle", [para("Annual review 2026")]), ph(3, "subTitle", [para("What we did and what comes next")])]), {}, "Welcome everyone. This deck tells the year in eight slides."),
        (slide([ph(2, "title", [para("Highlights")], T), ph(3, "body", [para(t) for t in HIGHLIGHTS], B, 1)]), {}, ""),
        (slide([ph(2, "title", [para("Everything we shipped")], T), ph(3, "body", [para(t) for t in SHIPPED], B, 1)]), {}, ""),
        (slide([ph(2, "title", [para("Revenue by region")], T), table(3, REGION, (0.5, 1.3, 6, 2.2))]), {}, ""),
        (slide([ph(2, "title", [para("Orders by quarter")], T), chart_frame(3, "rIdC", (0.5, 1.3, 8, 3.5))]), {"rIdC": ("chart", "../charts/chart1.xml")}, ""),
        (slide([ph(2, "title", [para("Our team")], T), ph(3, "body", [para("Two hundred colleagues in nine countries.", none=True), para("Most of them joined in the last three years.", none=True)], (0.5, 1.3, 4.5, 3), 1),
                pic(4, "rIdP", (5.3, 1.3, 4.2, 3))]), {"rIdP": ("image", "../media/team.png")}, ""),
        (slide([ph(2, "title", [para("How we work")], T), ph(3, "body", [para(t, num=True) for t in STEPS], B, 1)]), {}, ""),
        (slide([ph(2, "title", [para("Open points")], T), table(3, OPEN, (0.5, 1.3, 7, 1.2))]), {}, ""),
        (slide([ph(2, "title", [para("Draft: not for the meeting")], T)], hidden=True), {}, ""),
    ]
    ct = ['<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>', '<Default Extension="xml" ContentType="application/xml"/>', '<Default Extension="png" ContentType="image/png"/>',
          '<Override PartName="/ppt/presentation.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.presentation.main+xml"/>',
          '<Override PartName="/ppt/charts/chart1.xml" ContentType="application/vnd.openxmlformats-officedocument.drawingml.chart+xml"/>']
    with zipfile.ZipFile(path, "w", zipfile.ZIP_DEFLATED) as z:
        ids, rels = [], []
        for i, (x, r, notes) in enumerate(slides, 1):
            z.writestr(f"ppt/slides/slide{i}.xml", x)
            ct.append(f'<Override PartName="/ppt/slides/slide{i}.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/>')
            rr = []
            for rid, (kind, to) in r.items():
                rr.append(f'<Relationship Id="{rid}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/{kind}" Target="{to}"/>')
            if notes:
                z.writestr(f"ppt/notesSlides/notesSlide{i}.xml", f'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><p:notes {P}><p:cSld><p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr/>'
                           + ph(2, "body", [para(notes)], None, 1) + "</p:spTree></p:cSld></p:notes>")
                ct.append(f'<Override PartName="/ppt/notesSlides/notesSlide{i}.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.notesSlide+xml"/>')
                rr.append(f'<Relationship Id="rIdN" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/notesSlide" Target="../notesSlides/notesSlide{i}.xml"/>')
            z.writestr(f"ppt/slides/_rels/slide{i}.xml.rels", '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' + "".join(rr) + "</Relationships>")
            ids.append(f'<p:sldId id="{255 + i}" r:id="rId{i}"/>')
            rels.append(f'<Relationship Id="rId{i}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide" Target="slides/slide{i}.xml"/>')
        z.writestr("ppt/charts/chart1.xml", CHART)
        z.writestr("ppt/media/team.png", png(160, 110))
        z.writestr("ppt/presentation.xml", f'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><p:presentation {P}><p:sldIdLst>{"".join(ids)}</p:sldIdLst><p:sldSz cx="9144000" cy="5143500"/></p:presentation>')
        z.writestr("ppt/_rels/presentation.xml.rels", '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' + "".join(rels) + "</Relationships>")
        z.writestr("_rels/.rels", '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="ppt/presentation.xml"/></Relationships>')
        z.writestr("[Content_Types].xml", '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">' + "".join(ct) + "</Types>")


def markdown():
    out = ["# Annual review 2026", "", "What we did and what comes next.", "", "## Highlights", ""] + [f"- {t}" for t in HIGHLIGHTS]
    out += ["", "## Everything we shipped", ""] + [f"- {t}" for t in SHIPPED]
    out += ["", "## Revenue by region", ""] + ["| " + " | ".join(r) + " |" for r in REGION[:1]] + ["|---|---:|---:|"] + ["| " + " | ".join(r) + " |" for r in REGION[1:]]
    out += ["", "## How we work", ""] + [f"{i}. {t}" for i, t in enumerate(STEPS, 1)]
    out += ["", "> We build what the business needs, and we say what it costs.", ""]
    return "\n".join(out) + "\n"


def html():
    rows = lambda t: "".join("<tr>" + "".join(("<th>" if i == 0 else "<td>") + esc(c) + ("</th>" if i == 0 else "</td>") for c in r) + "</tr>" for i, r in enumerate(t))
    return ("<!DOCTYPE html><html><head><title>Annual review 2026</title><script>document.title='never run'</script></head><body>"
            "<h1>Annual review 2026</h1><p>What we did and what comes next.</p>"
            "<h2>Highlights</h2><ul>" + "".join(f"<li>{esc(t)}</li>" for t in HIGHLIGHTS) + "</ul>"
            "<h2>Everything we shipped</h2><ul>" + "".join(f"<li>{esc(t)}</li>" for t in SHIPPED) + "</ul>"
            "<h2>Revenue by region</h2><table>" + rows(REGION) + "</table>"
            "<h2>How we work</h2><ol>" + "".join(f"<li>{esc(t)}</li>" for t in STEPS) + "</ol>"
            "<blockquote>We build what the business needs, and we say what it costs.</blockquote></body></html>\n")


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "."
    os.makedirs(out, exist_ok=True)
    pptx(os.path.join(out, "Annual review.pptx"))
    with open(os.path.join(out, "Annual review.md"), "w", encoding="utf-8", newline="\n") as f:
        f.write(markdown())
    with open(os.path.join(out, "Annual review.html"), "w", encoding="utf-8", newline="\n") as f:
        f.write(html())
