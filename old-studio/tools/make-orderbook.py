"""One small order list as a person keeps it in a workbook, for the points of step 1 (tests/points.json: D9, D10, D11, D81): one sheet
with a formula a row, one the app does not know, days, money, per cents, numbers that name things, a coloured heading, a bold column, a
yellow cell, a wide column, the first row and column held, a list to choose from, a note, a link and a colour rule. Standard library only.

    python3 tools/make-orderbook.py <out.xlsx>
"""
import sys
import zipfile

MAIN = "http://schemas.openxmlformats.org/spreadsheetml/2006/main"
REL = "http://schemas.openxmlformats.org/officeDocument/2006/relationships"
PK = "http://schemas.openxmlformats.org/package/2006/relationships"
CT = "application/vnd.openxmlformats-"
X0 = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n'
HEADS = ["Order", "Day", "Item", "Units", "Price", "Worth", "Tax", "Rank"]
# order, the day as a workbook counts it (46068: 15 February 2026), item, units, price, tax
ORDERS = [("00012", 46068, "Pens", 2, 10.5, 0.25), ("00013", 46056, "Ink", 3, 3.25, 0.1), ("00014", 46101, "Pads", 4, 1, 0.05)]
# the forms of a cell: 0 none, 1 the heading, 2 a day, 3 money, 4 money in bold, 5 a per cent, 6 yellow
FORMS = ((0, 0, 0), (0, 1, 2), (14, 0, 0), (164, 0, 0), (164, 2, 0), (9, 0, 0), (0, 0, 3))


def text(at, t, form=0):
    return '<c r="%s" s="%d" t="inlineStr"><is><t>%s</t></is></c>' % (at, form, t)


def figure(at, v, form=0, f=""):
    return '<c r="%s" s="%d">%s<v>%s</v></c>' % (at, form, "<f>%s</f>" % f if f else "", v)


def sheet():
    rows = ['<row r="1">' + "".join(text("ABCDEFGH"[i] + "1", h, 1) for i, h in enumerate(HEADS)) + "</row>"]
    for i, (no, day, item, units, price, tax) in enumerate(ORDERS):
        y = i + 2
        rows.append('<row r="%d">' % y + text("A%d" % y, no) + figure("B%d" % y, day, 2) + text("C%d" % y, item, 6 if y == 3 else 0) + figure("D%d" % y, units) + figure("E%d" % y, price, 3) +
                    figure("F%d" % y, units * price, 4, "D%d*E%d" % (y, y)) + figure("G%d" % y, tax, 5) + figure("H%d" % y, 7 + i, 0, 'CUBEVALUE("Sales","Rank %d")' % y) + "</row>")
    return (X0 + '<worksheet xmlns="' + MAIN + '" xmlns:r="' + REL + '"><sheetViews><sheetView workbookViewId="0"><pane xSplit="1" ySplit="1" topLeftCell="B2" activePane="bottomRight" state="frozen"/></sheetView></sheetViews>'
            '<cols><col min="1" max="1" width="12" customWidth="1"/><col min="3" max="3" width="40" customWidth="1"/></cols><sheetData>' + "".join(rows) + "</sheetData>"
            '<conditionalFormatting sqref="D2:D4"><cfRule type="cellIs" dxfId="0" priority="1" operator="greaterThan"><formula>3</formula></cfRule></conditionalFormatting>'
            '<dataValidations count="1"><dataValidation type="list" allowBlank="1" sqref="C2:C4"><formula1>"Pens,Ink,Pads"</formula1></dataValidation></dataValidations>'
            '<hyperlinks><hyperlink ref="A2" r:id="rId1"/></hyperlinks></worksheet>')


def styles():
    fonts = '<font><sz val="11"/><name val="Arial"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Arial"/></font><font><b/><sz val="11"/><name val="Arial"/></font>'
    fills = '<fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>' + "".join('<fill><patternFill patternType="solid"><fgColor rgb="%s"/></patternFill></fill>' % c for c in ("FF1F4E79", "FFFFFF00"))
    return (X0 + '<styleSheet xmlns="' + MAIN + '"><numFmts count="1"><numFmt numFmtId="164" formatCode="&quot;$&quot;#,##0.00"/></numFmts><fonts count="3">' + fonts + '</fonts><fills count="4">' + fills + "</fills>"
            '<borders count="1"><border/></borders><cellStyleXfs count="1"><xf/></cellStyleXfs><cellXfs count="%d">' % len(FORMS) +
            "".join('<xf numFmtId="%d" fontId="%d" fillId="%d" borderId="0" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1"/>' % f for f in FORMS) +
            '</cellXfs><dxfs count="1"><dxf><fill><patternFill><bgColor rgb="FFFFC7CE"/></patternFill></fill></dxf></dxfs></styleSheet>')


def main(out):
    rel = lambda *l: X0 + '<Relationships xmlns="' + PK + '">' + "".join('<Relationship Id="rId%d" Type="%s/%s" Target="%s"%s/>' % (i + 1, REL, k, t, m) for i, (k, t, m) in enumerate(l)) + "</Relationships>"
    part = lambda name, kind: '<Override PartName="/xl/%s.xml" ContentType="%sofficedocument.spreadsheetml.%s+xml"/>' % (name, CT, kind)
    files = {
        "[Content_Types].xml": X0 + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="' + CT + 'package.relationships+xml"/>' +
        part("workbook", "sheet.main") + part("worksheets/sheet1", "worksheet") + part("styles", "styles") + part("comments1", "comments") + "</Types>",
        "_rels/.rels": rel(("officeDocument", "xl/workbook.xml", "")),
        "xl/workbook.xml": X0 + '<workbook xmlns="' + MAIN + '" xmlns:r="' + REL + '"><sheets><sheet name="Orders" sheetId="1" r:id="rId1"/></sheets></workbook>',
        "xl/_rels/workbook.xml.rels": rel(("worksheet", "worksheets/sheet1.xml", ""), ("styles", "styles.xml", "")),
        "xl/worksheets/sheet1.xml": sheet(),
        "xl/worksheets/_rels/sheet1.xml.rels": rel(("hyperlink", "https://orders.example/00012", ' TargetMode="External"'), ("comments", "../comments1.xml", "")),
        "xl/comments1.xml": X0 + '<comments xmlns="' + MAIN + '"><authors><author>Anna</author></authors><commentList><comment ref="C3" authorId="0"><text><t>Ask for the blue one</t></text></comment></commentList></comments>',
        "xl/styles.xml": styles(),
    }
    with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as z:
        for name in files:
            info = zipfile.ZipInfo(name, date_time=(2026, 12, 24, 0, 0, 0))
            info.compress_type = zipfile.ZIP_DEFLATED
            z.writestr(info, files[name])


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    main(sys.argv[1])
