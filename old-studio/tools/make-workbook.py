"""A small spreadsheet workbook with several sheets, for the browser check: two sheets that hold a table, an empty one, one that
is only figures, and a hidden one. Standard library only.    python3 tools/make-workbook.py <out.xlsx>"""
import sys
import zipfile
from xml.sax.saxutils import escape

SHEETS = [
    ("Sales by region", "", [["Region", "Product", "Month", "Units", "Revenue"]] + [
        [r, p, "2026-%02d-01" % m, 10 * m + i, 1000.5 * m + 7 * i]
        for i, (r, p) in enumerate([("North", "Pumps"), ("South", "Pumps"), ("North", "Valves"), ("East", "Valves")]) for m in (1, 2, 3)]),
    ("Costs & budget", "", [["Quarterly costs"], [], ["Team", "Kind", "Cost"]] + [[t, k, 100 + 10 * i] for i, (t, k) in enumerate(
        [("Alpha", "Travel"), ("Alpha", "Tools"), ("Beta", "Travel"), ("Beta", "Tools"), ("Gamma", "Travel")])]),
    ("Notes", "", []),
    ("Only figures", "", [["A", "B"], [1.5, 2.5], [3.5, 4.5], [5.5, 6.5]]),
    ("Archive", "hidden", [["Site", "Count"], ["Lyon", 4], ["Pune", 9], ["Lyon", 3]]),
]


def col(i):
    s = ""
    i += 1
    while i:
        i, r = divmod(i - 1, 26)
        s = chr(65 + r) + s
    return s


def sheet(rows):
    out = ['<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>']
    for y, row in enumerate(rows, 1):
        out.append('<row r="%d">' % y)
        for x, v in enumerate(row):
            ref = "%s%d" % (col(x), y)
            if isinstance(v, str):
                out.append('<c r="%s" t="inlineStr"><is><t>%s</t></is></c>' % (ref, escape(v)))
            else:
                out.append('<c r="%s"><v>%s</v></c>' % (ref, v))
        out.append("</row>")
    out.append("</sheetData></worksheet>")
    return "".join(out)


def main(path, SHEETS=SHEETS):
    with zipfile.ZipFile(path, "w", zipfile.ZIP_DEFLATED) as z:
        z.writestr("[Content_Types].xml", '<?xml version="1.0" encoding="UTF-8"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">'
                   '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>'
                   '<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>' +
                   "".join('<Override PartName="/xl/worksheets/sheet%d.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>' % (i + 1) for i in range(len(SHEETS))) + "</Types>")
        z.writestr("_rels/.rels", '<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
                   '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>')
        z.writestr("xl/workbook.xml", '<?xml version="1.0" encoding="UTF-8"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" '
                   'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>' +
                   "".join('<sheet name="%s" sheetId="%d"%s r:id="rId%d"/>' % (escape(n, {'"': "&quot;"}), i + 1, ' state="hidden"' if st else "", i + 1) for i, (n, st, _) in enumerate(SHEETS)) + "</sheets></workbook>")
        z.writestr("xl/_rels/workbook.xml.rels", '<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
                   "".join('<Relationship Id="rId%d" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet%d.xml"/>' % (i + 1, i + 1) for i in range(len(SHEETS))) + "</Relationships>")
        for i, (_, _, rows) in enumerate(SHEETS):
            z.writestr("xl/worksheets/sheet%d.xml" % (i + 1), sheet(rows))


if __name__ == "__main__":
    main(sys.argv[1])
