"""A small price list as a workbook, for the points F334 and F335 (tests/points.json: what a column wears after a newer file): one sheet,
Item, Region, Units, Price, three rows. Written under a name that holds "more" it has a row more (Bench); under one that holds "money"
its Price is written as money by the file itself ("$"#,##0.00), else as plain figures. Under one that holds "shares" the
last column is Share, per cents as a workbook keeps them (0.25 written 0.0%). Standard library only; nobody's file.

    python3 tools/make-deskbook.py <out.xlsx>
"""
import os
import sys
import zipfile

MAIN = "http://schemas.openxmlformats.org/spreadsheetml/2006/main"
REL = "http://schemas.openxmlformats.org/officeDocument/2006/relationships"
PK = "http://schemas.openxmlformats.org/package/2006/relationships"
CT = "application/vnd.openxmlformats-"
X0 = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n'
HEADS = ["Item", "Region", "Units"]
ROWS = [("Lamp", "North", 120, 18.5), ("Chair", "South", 95, 64), ("Desk", "North", 140, 7.25)]
MORE = [("Bench", "West", 20, 30)]
SHARES = [("Lamp", "North", 120, 0.25), ("Chair", "South", 95, 0.125), ("Desk", "North", 140, -0.03), ("Shelf", "South", 60, 1)]


def cell(at, v, form=0):
    if isinstance(v, str):
        return '<c r="%s" t="inlineStr"><is><t>%s</t></is></c>' % (at, v)
    return '<c r="%s" s="%d"><v>%s</v></c>' % (at, form, v)


def sheet(rows, form, last):
    out = ['<row r="1">' + "".join(cell("ABCD"[i] + "1", h) for i, h in enumerate(HEADS + [last])) + "</row>"]
    for y, r in enumerate(rows):
        out.append('<row r="%d">' % (y + 2) + "".join(cell("ABCD"[i] + str(y + 2), v, form if i == 3 else 0) for i, v in enumerate(r)) + "</row>")
    return X0 + '<worksheet xmlns="' + MAIN + '"><sheetData>' + "".join(out) + "</sheetData></worksheet>"


def styles():
    return (X0 + '<styleSheet xmlns="' + MAIN + '"><numFmts count="2"><numFmt numFmtId="164" formatCode="&quot;$&quot;#,##0.00"/><numFmt numFmtId="165" formatCode="0.0%"/></numFmts>'
            '<fonts count="1"><font><sz val="11"/><name val="Arial"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills>'
            '<borders count="1"><border/></borders><cellStyleXfs count="1"><xf/></cellStyleXfs><cellXfs count="3"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>'
            '<xf numFmtId="164" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/><xf numFmtId="165" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/></cellXfs></styleSheet>')


def main(out):
    name = os.path.basename(out)
    rel = lambda *l: X0 + '<Relationships xmlns="' + PK + '">' + "".join('<Relationship Id="rId%d" Type="%s/%s" Target="%s"/>' % (i + 1, REL, k, t) for i, (k, t) in enumerate(l)) + "</Relationships>"
    part = lambda n, kind: '<Override PartName="/xl/%s.xml" ContentType="%sofficedocument.spreadsheetml.%s+xml"/>' % (n, CT, kind)
    files = {
        "[Content_Types].xml": X0 + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="' + CT + 'package.relationships+xml"/>' +
        part("workbook", "sheet.main") + part("worksheets/sheet1", "worksheet") + part("styles", "styles") + "</Types>",
        "_rels/.rels": rel(("officeDocument", "xl/workbook.xml")),
        "xl/workbook.xml": X0 + '<workbook xmlns="' + MAIN + '" xmlns:r="' + REL + '"><sheets><sheet name="Desk" sheetId="1" r:id="rId1"/></sheets></workbook>',
        "xl/_rels/workbook.xml.rels": rel(("worksheet", "worksheets/sheet1.xml"), ("styles", "styles.xml")),
        "xl/worksheets/sheet1.xml": sheet(SHARES, 2, "Share") if "shares" in name else sheet(ROWS + (MORE if "more" in name else []), 1 if "money" in name else 0, "Price"),
        "xl/styles.xml": styles(),
    }
    with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as z:
        for n in files:
            info = zipfile.ZipInfo(n, date_time=(2026, 12, 24, 0, 0, 0))
            info.compress_type = zipfile.ZIP_DEFLATED
            z.writestr(info, files[n])


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    main(sys.argv[1])
