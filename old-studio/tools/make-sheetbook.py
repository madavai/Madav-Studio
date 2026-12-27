"""A spreadsheet workbook that holds a table "with everything", for the checks of plan step N15f (a spreadsheet's table brought in
whole): four sheets; on the first one number formats, fonts, fills, borders, a merged cell, widths and a height, formulas (shared
ones, one the app does not work out, one that points to another sheet), a filter that hides a row, a frozen heading, a hidden
column, a list in cells, colour rules, a chart of the file and a link to another file. Standard library only; no file of anyone's.

    python3 tools/make-sheetbook.py <out.xlsx>
"""
import sys
import zipfile
from xml.sax.saxutils import escape

MAIN = "http://schemas.openxmlformats.org/spreadsheetml/2006/main"
REL = "http://schemas.openxmlformats.org/officeDocument/2006/relationships"
PK = "http://schemas.openxmlformats.org/package/2006/relationships"
X0 = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n'

REGIONS = [("North", 120, 135, 150, "Open", "Ask again in May"), ("South", 98, 110, 101, "Done", ""),
           ("East", 76, 80, 95, "Open", "New team"), ("West", 60, 70, 65, "Done", "Closed in March")]
SHARED = ["Region", "Q1", "Q2", "Q3", "Total", "Share", "Status", "Worth", "Rate", "Note", "Due", "All regions"] + \
    [r[0] for r in REGIONS] + ["Open", "Done", "Ask again in May", "New team", "Closed in March", "n/a",
                               "Month", "Units", "Monthly units", "Notes", "Figures are in thousands.", "Name", "Value", "Discount rate"]
S = {t: i for i, t in enumerate(SHARED)}


def s(text, style=0):
    return ("s", S[text], style)


def n(value, style=0, f=None, shared=None):
    return ("n", value, style, f, shared)


def col(i):
    out = ""
    i += 1
    while i:
        i, r = divmod(i - 1, 26)
        out = chr(65 + r) + out
    return out


def cell(ref, c):
    if c is None:
        return ""
    if c[0] == "s":
        return '<c r="%s" t="s"%s><v>%d</v></c>' % (ref, ' s="%d"' % c[2] if c[2] else "", c[1])
    _, value, style, f, shared = c
    fx = ""
    if shared:                                       # ("master", si, ref, text) or ("follow", si)
        fx = '<f t="shared" ref="%s" si="%d">%s</f>' % (shared[2], shared[1], escape(shared[3])) if shared[0] == "master" else '<f t="shared" si="%d"/>' % shared[1]
    elif f:
        fx = "<f>%s</f>" % escape(f)
    return '<c r="%s"%s>%s<v>%s</v></c>' % (ref, ' s="%d"' % style if style else "", fx, repr(value) if isinstance(value, float) else value)


def rows_xml(rows, extra=None):
    out = []
    for y, row in enumerate(rows, 1):
        if row is None:
            continue
        out.append('<row r="%d"%s>%s</row>' % (y, (extra or {}).get(y, ""), "".join(cell("%s%d" % (col(x), y), c) for x, c in enumerate(row))))
    return "".join(out)


def by_region():
    rows = [[s(t, 1) for t in ["Region", "Q1", "Q2", "Q3", "Total", "Share", "Status", "Worth", "Rate", "Note", "Due"]]]
    grand = float(sum(r[1] + r[2] + r[3] for r in REGIONS))
    for i, (name, q1, q2, q3, status, note) in enumerate(REGIONS):
        y, total = i + 2, q1 + q2 + q3
        rows.append([s(name), n(q1, 2), n(q2, 2), n(q3, 2),
                     n(total, 2, shared=("master", 0, "E2:E5", "SUM(B2:D2)") if i == 0 else ("follow", 0)),
                     n(total / grand, 3, f="E%d/$E$6" % y), s(status), n(round(total * 0.86, 1), 7, f="XNPV(0.08,B%d:D%d)" % (y, y)),
                     n(0.08, 3, f="Lookups!B2"), s(note) if note else None, n(46003 + 7 * i, 4)])
    rows.append([s("All regions", 5)] + [n(sum(r[k] for r in REGIONS), 6, f="SUM(%s2:%s5)" % (c, c)) for k, c in ((1, "B"), (2, "C"), (3, "D"))] +
                [n(int(grand), 6, f="SUM(E2:E5)"), s("n/a", 5), ("s", S["n/a"], 5), n(0, 6), n(0.08, 6), ("s", S["n/a"], 5), n(46003 + 21, 8, f="MAX(K2:K5)")])
    rows[-1][7] = None
    rows[-1][8] = None
    rows[-1][9] = None
    return (X0 + '<worksheet xmlns="' + MAIN + '" xmlns:r="' + REL + '"><dimension ref="A1:K6"/>'
            '<sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>'
            '<sheetFormatPr defaultRowHeight="15"/>'
            '<cols><col min="1" max="1" width="16" customWidth="1"/><col min="2" max="5" width="11" customWidth="1"/><col min="10" max="10" width="22" hidden="1" customWidth="1"/><col min="11" max="11" width="14" customWidth="1"/></cols>'
            "<sheetData>" + rows_xml(rows, {1: ' ht="24" customHeight="1"', 5: ' hidden="1"'}) + "</sheetData>"
            '<autoFilter ref="A1:K5"><filterColumn colId="0"><filters><filter val="North"/><filter val="South"/><filter val="East"/></filters></filterColumn></autoFilter>'
            '<mergeCells count="1"><mergeCell ref="F6:G6"/></mergeCells>'
            '<conditionalFormatting sqref="B2:B5"><cfRule type="colorScale" priority="1"><colorScale><cfvo type="min"/><cfvo type="max"/><color rgb="FFFFFFFF"/><color rgb="FF63BE7B"/></colorScale></cfRule></conditionalFormatting>'
            '<conditionalFormatting sqref="E2:E5"><cfRule type="cellIs" dxfId="0" priority="2" operator="greaterThan"><formula>300</formula></cfRule></conditionalFormatting>'
            '<dataValidations count="1"><dataValidation type="list" allowBlank="1" showErrorMessage="1" sqref="G2:G5"><formula1>"Open,Done"</formula1></dataValidation></dataValidations>'
            '<drawing r:id="rId1"/></worksheet>')


def by_month():
    rows = [[s("Monthly units", 1)], None, [s("Month", 1), s("Units", 1)]] + [[n(46003 + 30 * i, 4), n(100 + 3 * i)] for i in range(64)]
    return X0 + '<worksheet xmlns="' + MAIN + '"><sheetData>' + rows_xml(rows) + "</sheetData></worksheet>"


def notes():
    return X0 + '<worksheet xmlns="' + MAIN + '"><sheetData>' + rows_xml([[s("Notes", 1)], [s("Figures are in thousands.")]]) + "</sheetData></worksheet>"


def lookups():
    return X0 + '<worksheet xmlns="' + MAIN + '"><sheetData>' + rows_xml([[s("Name", 1), s("Value", 1)], [s("Discount rate"), n(0.08, 3)]]) + "</sheetData></worksheet>"


STYLES = (X0 + '<styleSheet xmlns="' + MAIN + '">'
          '<numFmts count="3"><numFmt numFmtId="164" formatCode="#,##0;[Red]\\-#,##0"/><numFmt numFmtId="165" formatCode="d\\ mmm\\ yyyy"/><numFmt numFmtId="166" formatCode="0.0"/></numFmts>'
          '<fonts count="3"><font><sz val="11"/><color theme="1"/><name val="Arial"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Arial"/></font><font><b/><sz val="11"/><color theme="1"/><name val="Arial"/></font></fonts>'
          '<fills count="4"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>'
          '<fill><patternFill patternType="solid"><fgColor rgb="FF1F4E79"/><bgColor indexed="64"/></patternFill></fill>'
          '<fill><patternFill patternType="solid"><fgColor rgb="FFF2F2F2"/><bgColor indexed="64"/></patternFill></fill></fills>'
          '<borders count="3"><border><left/><right/><top/><bottom/><diagonal/></border>'
          '<border><left/><right/><top/><bottom style="medium"><color rgb="FF1F4E79"/></bottom><diagonal/></border>'
          '<border><left/><right/><top style="thin"><color auto="1"/></top><bottom style="double"><color auto="1"/></bottom><diagonal/></border></borders>'
          '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>'
          '<cellXfs count="9"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>'
          '<xf numFmtId="0" fontId="1" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center"/></xf>'
          '<xf numFmtId="164" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/>'
          '<xf numFmtId="9" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/>'
          '<xf numFmtId="165" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/>'
          '<xf numFmtId="0" fontId="2" fillId="3" borderId="2" xfId="0" applyFont="1" applyFill="1" applyBorder="1"/>'
          '<xf numFmtId="164" fontId="2" fillId="3" borderId="2" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1"/>'
          '<xf numFmtId="166" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/>'
          '<xf numFmtId="165" fontId="2" fillId="3" borderId="2" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1"/></cellXfs>'
          '<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>'
          '<dxfs count="1"><dxf><font><color rgb="FF9C0006"/></font><fill><patternFill><bgColor rgb="FFFFC7CE"/></patternFill></fill></dxf></dxfs></styleSheet>')


def main(out):
    names = ["By region", "By month", "Notes", "Lookups"]
    sheets = [by_region(), by_month(), notes(), lookups()]
    files = {
        "[Content_Types].xml": X0 + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>'
        '<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>' +
        "".join('<Override PartName="/xl/worksheets/sheet%d.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>' % (i + 1) for i in range(4)) +
        '<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>'
        '<Override PartName="/xl/sharedStrings.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sharedStrings+xml"/></Types>',
        "_rels/.rels": X0 + '<Relationships xmlns="' + PK + '"><Relationship Id="rId1" Type="' + REL + '/officeDocument" Target="xl/workbook.xml"/></Relationships>',
        "xl/workbook.xml": X0 + '<workbook xmlns="' + MAIN + '" xmlns:r="' + REL + '"><sheets>' + "".join('<sheet name="%s" sheetId="%d" r:id="rId%d"/>' % (escape(nm), i + 1, i + 1) for i, nm in enumerate(names)) + "</sheets></workbook>",
        "xl/_rels/workbook.xml.rels": X0 + '<Relationships xmlns="' + PK + '">' + "".join('<Relationship Id="rId%d" Type="%s/worksheet" Target="worksheets/sheet%d.xml"/>' % (i + 1, REL, i + 1) for i in range(4)) +
        '<Relationship Id="rId5" Type="' + REL + '/styles" Target="styles.xml"/><Relationship Id="rId6" Type="' + REL + '/sharedStrings" Target="sharedStrings.xml"/></Relationships>',
        "xl/styles.xml": STYLES,
        "xl/sharedStrings.xml": X0 + '<sst xmlns="' + MAIN + '" count="%d" uniqueCount="%d">' % (len(SHARED), len(SHARED)) + "".join("<si><t>%s</t></si>" % escape(t) for t in SHARED) + "</sst>",
        # what the first sheet holds besides its cells: a chart of the file (its drawing's), and the workbook a link to another file
        "xl/worksheets/_rels/sheet1.xml.rels": X0 + '<Relationships xmlns="' + PK + '"><Relationship Id="rId1" Type="' + REL + '/drawing" Target="../drawings/drawing1.xml"/></Relationships>',
        "xl/drawings/drawing1.xml": X0 + '<xdr:wsDr xmlns:xdr="http://schemas.openxmlformats.org/drawingml/2006/spreadsheetDrawing"/>',
        "xl/drawings/_rels/drawing1.xml.rels": X0 + '<Relationships xmlns="' + PK + '"><Relationship Id="rId1" Type="' + REL + '/chart" Target="../charts/chart1.xml"/></Relationships>',
        "xl/charts/chart1.xml": X0 + '<c:chartSpace xmlns:c="http://schemas.openxmlformats.org/drawingml/2006/chart"/>',
        "xl/externalLinks/externalLink1.xml": X0 + '<externalLink xmlns="' + MAIN + '"/>',
    }
    for i, x in enumerate(sheets):
        files["xl/worksheets/sheet%d.xml" % (i + 1)] = x
    with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as z:
        for name in files:
            info = zipfile.ZipInfo(name, date_time=(2026, 12, 13, 0, 0, 0))
            info.compress_type = zipfile.ZIP_DEFLATED
            z.writestr(info, files[name])


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    main(sys.argv[1])
