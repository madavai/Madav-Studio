"""A small workbook of four sheets, for the point D12 (tests/points.json: several sheets in one file): three hold a table (Orders, Customers,
Returns), one is empty (Notes). Written under a name that holds "newer" it is the same workbook a month on: other figures on every sheet,
one row more in Orders. Standard library only; nobody's file.

    python3 tools/make-tabsbook.py <out.xlsx>
"""
import os
import sys
import zipfile

MAIN = "http://schemas.openxmlformats.org/spreadsheetml/2006/main"
REL = "http://schemas.openxmlformats.org/officeDocument/2006/relationships"
PK = "http://schemas.openxmlformats.org/package/2006/relationships"
X0 = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n'
NEWER = "newer" in os.path.basename(sys.argv[1])
SHEETS = [
    ("Orders", [["Order", "Item", "Units"], ["A-1", "Pens", 2], ["A-2", "Ink", 3], ["A-3", "Pads", 4]] + ([["A-4", "Tape", 9]] if NEWER else [])),
    ("Customers", [["Client", "City", "Spend"], ["Ann", "Lyon", 150 if NEWER else 100], ["Bob", "Porto", 250]]),
    ("Notes", []),
    ("Returns", [["Order", "Why", "Units"], ["A-2", "Dry", 5 if NEWER else 1]]),
]


def col(i):
    return chr(65 + i)


def sheet(rows):
    out = []
    for r, row in enumerate(rows):
        cells = "".join('<c r="%s%d"><v>%s</v></c>' % (col(c), r + 1, v) if isinstance(v, (int, float)) else '<c r="%s%d" t="inlineStr"><is><t>%s</t></is></c>' % (col(c), r + 1, v) for c, v in enumerate(row))
        out.append('<row r="%d">%s</row>' % (r + 1, cells))
    return X0 + '<worksheet xmlns="%s"><sheetData>%s</sheetData></worksheet>' % (MAIN, "".join(out))


with zipfile.ZipFile(sys.argv[1], "w", zipfile.ZIP_DEFLATED) as z:
    def put(name, text):
        z.writestr(zipfile.ZipInfo(name, date_time=(2026, 12, 24, 0, 0, 0)), text)
    put("[Content_Types].xml", X0 + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>%s</Types>' % "".join('<Override PartName="/xl/worksheets/sheet%d.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>' % (i + 1) for i in range(len(SHEETS))))
    put("_rels/.rels", X0 + '<Relationships xmlns="%s"><Relationship Id="rId1" Type="%s/officeDocument" Target="xl/workbook.xml"/></Relationships>' % (PK, REL))
    put("xl/workbook.xml", X0 + '<workbook xmlns="%s" xmlns:r="%s"><sheets>%s</sheets></workbook>' % (MAIN, REL, "".join('<sheet name="%s" sheetId="%d" r:id="rId%d"/>' % (n, i + 1, i + 1) for i, (n, _) in enumerate(SHEETS))))
    put("xl/_rels/workbook.xml.rels", X0 + '<Relationships xmlns="%s">%s</Relationships>' % (PK, "".join('<Relationship Id="rId%d" Type="%s/worksheet" Target="worksheets/sheet%d.xml"/>' % (i + 1, REL, i + 1) for i in range(len(SHEETS)))))
    for i, (_, rows) in enumerate(SHEETS):
        put("xl/worksheets/sheet%d.xml" % (i + 1), sheet(rows))
