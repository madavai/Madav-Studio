"""The sample chargeback export, written out again the untidy ways a person or a tool might hand it over.

Every variant holds the same lines as the test company's export page (sample/made-up/sources/chargeback_export.html, step NV1), so reading any of them must give
the same data as reading the sample itself. The tests check that for the Python reader (engine/ingest/table.py and
chargeback.py); the browser check does the same for the page's reader (templates/ingest.js) and compares the two:

    python3 tests/messy.py <folder>     writes the variants there, each with what the Python reader makes of it
                                        (<file>.expected.json: {"data", "notes"} or {"error"}, or {"tables"} for `formats()`)

Standard library only.
"""
import datetime
import io
import json
import re
import sys
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SAMPLE = ROOT / "sample" / "made-up" / "sources" / "chargeback_export.html"      # the test company's (tools/make-sample.py)
NAMES = ["", "January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]


def sample():
    doc = json.loads(re.search(r'<script type="application/json" id="sed-data">(.*?)</script>', SAMPLE.read_text(encoding="utf-8"), re.S).group(1))
    return doc["cols"], doc["rows"]


def grouped(x, group, point):
    """A number the way people write it: 1234567.5 -> 1,234,567.5 (or 1.234.567,5)."""
    whole, _, rest = repr(abs(x)).partition(".")
    whole = re.sub(r"(?<=[0-9])(?=([0-9]{3})+$)", group, whole)
    return whole + (point + rest if rest and rest != "0" else "")


def lines(rows, d):
    def cell(v):
        v = "" if v is None else str(v)
        return '"%s"' % v.replace('"', '""') if d in v or '"' in v or "\n" in v else v
    return "\r\n".join(d.join(cell(v) for v in r) for r in rows) + "\r\n"


def esc(s):
    return str(s).replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def variants():
    """{file name: bytes}"""
    cols, rows = sample()
    ix = {c: i for i, c in enumerate(cols)}
    out = {}

    def table(header, change, order=None, extra=None):
        """The sample as rows under `header` ({key: written header}); `change` rewrites one row's values by key."""
        keys = order or [c for c in cols if c in header]
        body = []
        for n, r in enumerate(rows):
            o = dict(zip(cols, r))
            change(o)
            body.append([o.get(k) for k in keys] + ([extra(n)] if extra else []))
        return [[header[k] for k in keys] + (["Comment"] if extra else [])] + body

    def ym(o):
        return int(o["period"][:4]), int(o["period"][5:])

    # 1. Other names for the columns, in another order, a title above, a total below, dollars and brackets
    h = {"period": "Posting Period", "amount_base": "Amount (EUR)", "total_hours": "Hours", "chargeback": "Chargeable",
         "resource_ref_pid": "Employee ID", "resource_pid": "Employee Name", "competence_center": "CoE", "resource_type": "Type",
         "employee_type": "Employment type", "location": "Site", "country": "Country", "management_scope_3": "Function",
         "project_name": "Project", "charged_cost_center": "Cost Centre", "vendor": "Supplier", "resource_manager_pid": "Line Manager", "finance_controller_pid": "Finance Controller"}

    def c1(o):
        y, m = ym(o)
        o["period"] = "%s %d" % (NAMES[m][:3], y)
        a = o["amount_base"]
        o["amount_base"] = None if a is None else ("(%s)" if a < 0 else "%s") % ("$" + grouped(a, ",", "."))
        o["chargeback"] = "Yes" if o["chargeback"] else "No"
        o["resource_type"] = o["resource_type"].upper() if o["resource_type"] else "N/A"
        o["employee_type"] = o["employee_type"].lower() if o["employee_type"] else None
        o["project_name"] = "  %s " % o["project_name"] if o["project_name"] else None
    t = table(h, c1, order=list(reversed([c for c in cols if c in h])), extra=lambda n: "checked" if n % 7 == 0 else "")
    t = [["Chargeback report, all functions"], ["Printed on 19 Nov 2026"]] + t + [["Total"] + [""] * 5, ["End of report"]]
    out["renamed.csv"] = ("﻿" + lines(t[:2], ",") + "\r\n\r\n" + lines(t[2:], ",")).encode("utf-8")

    # 2. Semicolons, Windows-1252, the comma as decimal sign, dates with the day first
    h = {c: c.replace("_", " ").title() for c in cols}

    def c2(o):
        y, m = ym(o)
        o["period"] = "01.%02d.%d" % (m, y)
        for k in ("amount_base", "total_hours"):
            a = o[k]
            o[k] = None if a is None else grouped(a, ".", ",") + ("-" if a < 0 else "") + (" €" if k == "amount_base" else "")
        o["chargeback"] = 1 if o["chargeback"] else 0
    out["european.csv"] = lines(table(h, c2), ";").encode("cp1252")

    # 3. Tabs, UTF-16, headers run together, the month as 09/2026
    h = {c: "".join(w.capitalize() for w in c.split("_")) for c in cols}

    def c3(o):
        y, m = ym(o)
        o["period"] = "%02d/%d" % (m, y)
        o["chargeback"] = "TRUE" if o["chargeback"] else "FALSE"
    out["utf16.txt"] = b"\xff\xfe" + lines(table(h, c3), "\t").encode("utf-16-le")

    # 4. A spreadsheet workbook: a sheet of notes first, then the table under a title, months as a spreadsheet file dates
    h = {c: c for c in cols}

    def c4(o):
        y, m = ym(o)
        o["period"] = float((datetime.date(y, m, 1) - datetime.date(1899, 12, 30)).days)
    t = [["NAM Chargeback"], [], [None, "Exported for review"]] + table(h, c4)
    shared, where = [], {}
    xml = []
    for rn, r in enumerate(t, 1):
        cells = []
        for cn, v in enumerate(r):
            ref = "%s%d" % ("ABCDEFGHIJKLMNOPQRSTUVWXYZ"[cn], rn)
            if v is None:
                continue
            if v is True or v is False:
                cells.append('<c r="%s" t="b"><v>%d</v></c>' % (ref, v))
            elif isinstance(v, (int, float)):
                cells.append('<c r="%s"><v>%s</v></c>' % (ref, repr(v)[:-2] if repr(v).endswith(".0") else repr(v)))
            elif rn % 2:
                cells.append('<c r="%s" t="inlineStr"><is><t xml:space="preserve">%s</t></is></c>' % (ref, esc(v)))
            else:
                if v not in where:
                    where[v] = len(shared)
                    shared.append(v)
                cells.append('<c r="%s" t="s"><v>%d</v></c>' % (ref, where[v]))
        xml.append('<row r="%d">%s</row>' % (rn, "".join(cells)) if cells else '<row r="%d"/>' % rn)
    head = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n'
    ns = 'xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"'
    buf = io.BytesIO()
    with zipfile.ZipFile(buf, "w", zipfile.ZIP_DEFLATED) as z:
        def put(name, body):
            z.writestr(zipfile.ZipInfo(name, (2026, 11, 19, 0, 0, 0)), body, zipfile.ZIP_DEFLATED)
        put("[Content_Types].xml", head + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"/>')
        put("xl/workbook.xml", head + '<workbook %s><sheets><sheet name="Notes" sheetId="1"/><sheet name="Data" sheetId="2"/></sheets></workbook>' % ns)
        put("xl/sharedStrings.xml", head + "<sst %s>%s<si/></sst>" % (ns, "".join("<si><t>%s</t></si>" % esc(s) for s in shared)))
        put("xl/worksheets/sheet1.xml", head + '<worksheet %s><sheetData><row r="1"><c r="A1" t="inlineStr"><is><t>How to read this workbook</t></is></c></row></sheetData></worksheet>' % ns)
        put("xl/worksheets/sheet2.xml", head + "<worksheet %s><sheetData>%s</sheetData></worksheet>" % (ns, "".join(xml)))
    out["book.xlsx"] = buf.getvalue()

    # 5. What many tools write for "Export to spreadsheet": an HTML table, here with American dates
    h = {c: c.upper() for c in cols}

    def c5(o):
        y, m = ym(o)
        o["period"] = "%d/1/%d" % (m, y)
        o["chargeback"] = "Y" if o["chargeback"] else "N"
    t = table(h, c5)
    out["export.xls"] = ("<html><head><title>Export</title></head><body><table border=1>\n" + "\n".join(
        "<tr>%s</tr>" % "".join("<td%s>%s</td>" % (' class="x"' if i == 0 else "", "&nbsp;" if v is None else "<b>%s</b>" % esc(v) if n == 0 else esc(v))
                                for i, v in enumerate(r)) for n, r in enumerate(t)) + "\n</table></body></html>").encode("utf-8")

    # 6. JSON as a list of records, the month as the number 202609
    def c6(o):
        y, m = ym(o)
        o["period"] = y * 100 + m
    t = table({c: c for c in cols}, c6)
    keys = [re.sub("_([a-z0-9])", lambda m: m.group(1).upper(), c) for c in t[0]]
    out["records.json"] = json.dumps({"data": [{k: v for k, v in zip(keys, r) if v is not None} for r in t[1:]]}, ensure_ascii=False).encode("utf-8")

    # 7. A year column and a month column, bars between the columns
    h = dict({c: c for c in cols}, period="Month")

    def c7(o):
        y, m = ym(o)
        o["period"] = NAMES[m]
        o["Year"] = y
    t = table(dict(h, Year="Year"), c7, order=["Year"] + [c for c in cols])
    out["yearmonth.csv"] = lines(t, "|").encode("utf-8")

    # 8. The headers of the monthly export as it really comes: the amount as "CB IN EUR" with a "Cost" column beside it that
    #    is NOT the amount, the CoE as "Coe_BP", one type column ("E Type"), the month as JAN with a Year column
    h = {"period": "Month", "amount_base": "CB IN EUR", "total_hours": "Total Hours (including correction)", "chargeback": "Chargeback",
         "resource_ref_pid": "SESAID", "resource_pid": "Resource Name", "competence_center": "Coe_BP", "resource_type": "E Type",
         "employee_type": "Employee Type", "location": "Location", "country": "Country", "management_scope_3": "Managerial Scope 3",
         "project_name": "Project Name", "charged_cost_center": "Cost Center", "vendor": "Vendor", "resource_manager_pid": "Resource Manager",
         "finance_controller_pid": "Business Finance Controller", "Year": "Year", "Cost": "Cost", "Hours": "Hours"}

    def c8(o):
        y, m = ym(o)
        o["period"] = NAMES[m][:3].upper()
        o["Year"] = float(y)
        o["Cost"] = 0.0 if o["amount_base"] is None else round(o["amount_base"] / 7.0, 2)
        o["Hours"] = 1
        o["chargeback"] = "Yes" if o["chargeback"] else "No"
    t = table(h, c8, order=["Cost", "Hours"] + [c for c in cols if c in h] + ["Year"])
    out["real.csv"] = lines(t, ",").encode("utf-8")

    # 9. New lines inside quoted cells, of each kind: in a heading, in a cell, in the last cell of the file (step XH2)
    h = {c: c.replace("_", "\r\n" if c == "charged_cost_center" else "\n") for c in cols}
    t = table(h, lambda o: None, extra=lambda n: ("first\r\nthen", "first\nthen", "one line")[n % 3])
    out["breaks.csv"] = (lines(t, ",") + ",".join([""] * len(cols) + ['"last\n"'])).encode("utf-8")

    # Files that cannot be used: each must say why
    out["no-amount.csv"] = lines([["Period", "Project", "Hours"], ["2026-09", "A", "8"]], ",").encode("utf-8")
    out["no-month.csv"] = lines([["Period", "Amount"], ["soon", "8"], ["later", "9"]], ",").encode("utf-8")
    out["broken.json"] = b'{"cols": ["period", "amount_base"], "rows": [["2026-09", 1'
    # a workbook locked with a password: the wrapping of the old format, with the part that holds it named in its list (step SV1)
    out["locked.xlsx"] = b"\xd0\xcf\x11\xe0\xa1\xb1\x1a\xe1" + b"\0" * 1016 + "Root Entry".encode("utf-16-le").ljust(128, b"\0") + "EncryptedPackage".encode("utf-16-le").ljust(128, b"\0")
    out["old.xls"] = b"\xd0\xcf\x11\xe0\xa1\xb1\x1a\xe1" + b"\0" * 64
    out["other.ods"] = b"PK\x03\x04" + b"\0" * 26 + b"mimetypeapplication/vnd.oasis.opendocument.spreadsheet" + b"\0" * 64      # another program's workbook, by the first name in it (step IN2, D106)
    out["empty.csv"] = b""
    return out


# The other files a reader can upload (the roster, the project plan, the CHRs): the file as it is in the inbox, and the same
# written out untidily. A name's first part says which reader takes it: team-, plan- or chr-.
OTHERS = (("team", "people"), ("plan", "projects"), ("chr", "chrs"), ("inc", "run-support"))


def _written(kind, table_rows, sep, european, title):
    """One table as text: dates written out (not as spreadsheet date numbers), figures the European way if asked, a title line on top."""
    import datetime
    head = [str(c) if c is not None else "" for c in table_rows[0]]
    is_date = [any(w in h.lower() for w in ("date", "joined", "left")) for h in head]
    month_first = any("mm/dd" in h.lower() for h in head)
    out = [[title]] if title else []
    out.append(head)
    for r in table_rows[1:]:
        cells = []
        for i, c in enumerate(r):
            if c is None:
                cells.append("")
            elif isinstance(c, (int, float)) and i < len(is_date) and is_date[i] and 1 <= c < 80000:
                d = datetime.date(1899, 12, 30) + datetime.timedelta(days=int(c))
                cells.append(d.strftime("%m/%d/%Y") if month_first else d.strftime("%d.%m.%Y"))
            elif isinstance(c, float) and not c.is_integer():
                t = repr(c)
                cells.append(t.replace(".", ",") if european and "e" not in t.lower() else t)
            elif isinstance(c, float):
                cells.append(str(int(c)))
            else:
                cells.append(str(c))
        out.append(cells)
    return lines(out, sep)


def styled(rows, kinds, codes=(), late=False):
    """A workbook whose days, hours and codes are figures that only their number format tells apart (step IN2). `kinds`: a format's
    number a column, or a list of them, one a row (164 on: `codes`, the workbook's own formats); `late`: its days are counted from 1904."""
    ids = sorted(set(i for k in kinds for i in (k if isinstance(k, list) else [k])))
    head = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n'
    ns = 'xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"'
    body = []
    for rn, r in enumerate(rows, 1):
        cells = []
        for cn, v in enumerate(r):
            ref = "%s%d" % (chr(65 + cn), rn)
            if v is None:
                continue
            if isinstance(v, str):
                cells.append('<c r="%s" t="inlineStr"><is><t>%s</t></is></c>' % (ref, esc(v)))
            else:
                cells.append('<c r="%s" s="%d"><v>%s</v></c>' % (ref, ids.index(kinds[cn][rn - 2] if isinstance(kinds[cn], list) else kinds[cn]), repr(v)))
        body.append('<row r="%d">%s</row>' % (rn, "".join(cells)))
    own = "".join('<numFmt numFmtId="%d" formatCode="%s"/>' % (164 + i, esc(c).replace('"', "&quot;")) for i, c in enumerate(codes))
    buf = io.BytesIO()
    with zipfile.ZipFile(buf, "w", zipfile.ZIP_DEFLATED) as z:
        for name, text in (("[Content_Types].xml", '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"/>'),
                           ("xl/workbook.xml", "<workbook %s>%s<sheets><sheet name=\"Data\" sheetId=\"1\"/></sheets></workbook>" % (ns, '<workbookPr date1904="1"/>' if late else "")),
                           ("xl/styles.xml", "<styleSheet %s><numFmts>%s</numFmts><cellXfs>%s</cellXfs></styleSheet>" % (ns, own, "".join('<xf numFmtId="%d"/>' % i for i in ids))),
                           ("xl/worksheets/sheet1.xml", "<worksheet %s><sheetData>%s</sheetData></worksheet>" % (ns, "".join(body)))):
            z.writestr(zipfile.ZipInfo(name, (2026, 12, 24, 0, 0, 0)), head + text, zipfile.ZIP_DEFLATED)
    return buf.getvalue()


def formats():
    """{file name: bytes}: workbooks whose days, hours, money and per cents only their number formats tell (step IN2)."""
    return {
        # days, hours and codes a workbook tells by its number formats alone, under headings that do not say so (step IN2); the second counts
        # its days from 1904 and has the formats of the reader's own country
        "workbook-days.xlsx": styled([["Posted", "Budget", "Paid", "Seen", "Shift", "Article", "Term"], [46068, 1234.5, 46022, 46068.604166666664, 0.604166666666667, 12, 46082], [46069, 10, 46023, 46069.5, 0.5, 345, 46113], [46091, 7.25, None, 46091.25, 0.25, 6789, 46113]],
                                            [14, 4, 164, 22, 20, 165, 17], ["dd\\.mm\\.yyyy;@", "00000"]),
        "workbook-1904.xlsx": styled([["Posted", "Budget", "Paid"], [44606, 5, 44560], [44607, 6, 44561], [44629, 7, 44562]], [31, 0, 57], late=True),
        # money and per cents by their number formats alone, and a column of two currencies (step IN2, part B): the same figures for this reader
        "workbook-money.xlsx": styled([["Month", "Budget", "Fee", "Share", "Paid"], ["2026-01", 1234.5, 10.5, 0.25, 7.5], ["2026-02", 10, 3.25, 0.1, 8], ["2026-03", -4, 1, 0.055, 9]],
                                             [0, 164, 165, 10, [164, 166, 164]], ['"$"#,##0.00', '#,##0.0 [$\u20ac-407]', '#,##0 "\u20ac"']),
    }


def others():
    """{file name: bytes} for the roster, the project plan and the CHRs; empty for a kind whose inbox holds no file."""
    sys.path.insert(0, str(ROOT))
    from engine import inbox
    from engine.ingest import table
    out = {}
    for kind, folder in OTHERS:
        f = inbox.newest(ROOT / "inbox" / folder)
        if f is None:
            continue
        data = f.read_bytes()
        out["%s-%s" % (kind, f.name)] = data
        try:
            tables = table.read(f.name, data)[1]
        except table.Unreadable:
            continue
        rows = max(tables, key=len) if kind != "plan" else tables[0]
        out["%s-semicolons.csv" % kind] = _written(kind, rows, ";", True, "Exported for the portal").encode("utf-8")
        out["%s-tabs-utf16.txt" % kind] = _written(kind, rows, "\t", False, None).encode("utf-16")
    out["team-no-id.csv"] = lines([["Consultant", "Country"], ["Ann", "Mexico"]], ",").encode("utf-8")
    out["plan-no-project.csv"] = lines([["Name", "Country"], ["Ann", "Mexico"]], ",").encode("utf-8")
    out["chr-no-date.csv"] = lines([["No", "Domain"], ["CHR-1", "Sales"]], ",").encode("utf-8")
    out["inc-no-year.csv"] = lines([["Type", "January"], ["Incident", "4"]], ",").encode("utf-8")
    return out


def expected_other(name, data):
    """What the Python reader of that kind makes of one file: {"data", "notes"}, or {"error"} when it refuses it."""
    sys.path.insert(0, str(ROOT))
    from engine.ingest import chr as chrs, incidents, projectplan, resources, table
    reader = {"team": resources, "plan": projectplan, "chr": chrs, "inc": incidents}[name.split("-")[0]]
    try:
        rows, notes = reader.read(name, data)
    except table.Unreadable as e:
        return {"error": str(e)}
    built = reader.build(name, rows, notes.get("currency")) if reader is chrs else reader.build(name, rows)   # the currency its effort names
    return {"data": built, "notes": notes}


def expected(name, data):
    """What the Python reader makes of one file: {"data", "notes"}, or {"error"} when it refuses it."""
    sys.path.insert(0, str(ROOT))
    from engine.ingest import chargeback, table
    try:
        meta, rows, notes = chargeback.read(name, data)
    except table.Unreadable as e:
        return {"error": str(e)}
    built = chargeback.build(meta, rows)
    built["source"]["file"] = name
    return {"data": built, "notes": notes}


def expected_format(name, data):
    """What the Python reader makes of the cells of one workbook of `formats()`: {"tables"}, each a list of rows. It holds no month and no
    amount the readers of a kind look for, so its cells are what there is to compare: each day, hour, code and figure as its format says it."""
    sys.path.insert(0, str(ROOT))
    from engine.ingest import table
    return {"tables": table.read(name, data)[1]}


if __name__ == "__main__":
    folder = Path(sys.argv[1])
    if len(sys.argv) > 2:                                   # the words of the company whose page is walked (its PORTAL.company.terms):
        sys.path.insert(0, str(ROOT))                       # what a reader says names the company's words, so both readers use the same
        from engine import company
        _given, _settings = json.loads(sys.argv[2]), company.settings
        company.settings = lambda: dict(_settings(), terms=company.terms(_given))
    folder.mkdir(parents=True, exist_ok=True)
    files = dict(variants())
    files[SAMPLE.name] = SAMPLE.read_bytes()                # the sample itself: the page's reader must make the same of it
    for name, data in files.items():
        (folder / name).write_bytes(data)
        (folder / (name + ".expected.json")).write_text(json.dumps(expected(name, data), ensure_ascii=False), encoding="utf-8")
    for name, data in others().items():
        (folder / name).write_bytes(data)
        (folder / (name + ".expected.json")).write_text(json.dumps(expected_other(name, data), ensure_ascii=False), encoding="utf-8")
    for name, data in formats().items():
        (folder / name).write_bytes(data)
        (folder / (name + ".expected.json")).write_text(json.dumps(expected_format(name, data), ensure_ascii=False), encoding="utf-8")
    print("Wrote %d files to %s" % (len(variants()) + len(others()), folder))
