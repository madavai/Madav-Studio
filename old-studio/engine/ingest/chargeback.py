"""Source adapter: a chargeback export (a file) -> data/chargeback.json.

    python3 -m engine ingest chargeback <export>

<export> can be the stand-alone "Chargeback data" HTML page (it embeds its rows as JSON), a JSON file, a spreadsheet
workbook (.xlsx), a CSV or other delimited text file, or an HTML table. The file does not have to be tidy: see
engine/ingest/table.py for what is accepted, and FIELDS below for the columns and the names they may come under.

Every chargeback line is kept, down to the person: one row per
month x person x project x cost centre (with CoE, type, location, function, vendor and manager),
so the chargeback view can go from the total to a single line. Standard library only.

KEEP IN STEP: templates/ingest.js reads an uploaded export in the page with these same rules (the browser check
compares the two on the sample source). A rule changed here is changed there too.
"""
import collections
import json
import re
import sys
from pathlib import Path

from ..pages import write
from ..paths import DATA, SITE
from . import table


# The columns of a chargeback export: the key the rules below use, what it is (for messages), and the other names a
# file may give it. Headers are compared without capitals, spaces or signs, so "Amount Base", "amount-base" and
# "AmountBase" are all amount_base. Only the month and the amount must be there; the rest is used when present.
FIELDS = (
    ("period", "the month", ("month", "year month", "month year", "posting period", "fiscal period", "calendar month", "date", "posting date")),
    ("year", "the year", ("fiscal year", "calendar year", "yr")),
    ("amount_base", "the amount", ("cb in eur", "cb eur", "chargeback in eur", "chargeback eur", "cb amount", "amount", "amount eur", "amount base eur", "base amount", "amount in base currency", "cost", "total cost", "total amount", "chargeback amount", "charge", "value")),
    ("total_hours", "the hours", ("hours", "hrs", "hours worked", "effort", "effort hours")),
    ("chargeback", "whether the line is charged back", ("is chargeback", "chargeable", "billable")),
    ("resource_ref_pid", "the person's ID", ("resource id", "person id", "employee id", "emp id", "sesa", "sesa id", "pid", "{personId}")),
    ("resource_pid", "the person's name", ("resource", "resource name", "person", "person name", "employee", "employee name", "name")),
    ("competence_center", "the {coe}", ("competence centre", "coe", "coe bp", "center of excellence", "centre of excellence", "{coe}")),
    ("resource_type", "internal or external (the resource)", ("e type", "type")),
    ("employee_type", "internal or external (the employee)", ("employment type",)),
    ("location", "the location", ("site", "city", "office")),
    ("country", "the country", ()),
    ("management_scope_3", "the function", ("managerial scope 3", "management scope", "managerial scope", "scope 3", "function", "business function")),
    ("project_name", "the project", ("project", "project title")),
    ("work_id", "the project's ID", ("work id", "project id", "eole id", "wbs", "wbs element", "{workId}", "{projectId}")),
    ("work_type", "the type of work", ("type of work", "activity type")),
    # the cost centre that is charged. The monthly export has it as "FPC/CostCenter"; its "Cost Center" column is the cost centre the
    # person belongs to, which is not who pays (the owner: under one finance controller it listed cost centres that are not theirs)
    ("charged_cost_center", "the cost centre", ("fpc/costcenter", "fpc cost center", "fpc cost centre", "charged cost centre", "cost center", "cost centre", "charged cc")),
    ("vendor", "the vendor", ("vendor name", "supplier", "supplier name", "partner")),
    ("resource_manager_pid", "the manager", ("resource manager", "manager", "manager name", "line manager")),
    ("finance_controller_pid", "the finance controller", ("finance controller", "business finance controller", "controller", "finance controller name", "fc")),
)
NEED = ("period", "amount_base")
TEXTS = ("resource_ref_pid", "resource_pid", "competence_center", "resource_type", "employee_type", "location", "country",
         "management_scope_3", "project_name", "work_id", "work_type", "charged_cost_center", "vendor", "resource_manager_pid", "finance_controller_pid")
OPTIONAL = ("year", "work_type", "work_id")          # not reported as missing: a file seldom has them


def read(name, data):
    """A chargeback file's bytes -> (meta, rows, notes). The rows carry the keys of FIELDS with tidy values; the notes
    say how the file was read (which columns, what was left out), for the person to see before the data is used."""
    kind, tables, doc = table.read(name, data)
    ti, hi, col, header = table.find_header(tables, FIELDS, NEED)
    body = tables[ti][hi + 1:]

    def get(r, f):
        return r[col[f]] if f in col and col[f] < len(r) else None

    eu = table.european([get(r, f) for r in body for f in ("amount_base", "total_hours")])
    dayfirst = table.day_first([get(r, "period") for r in body])
    rows, skipped, no_amount = [], 0, 0
    for r in body:
        if all(c is None or (isinstance(c, str) and table.clean(c) == "") for c in r):
            continue
        period = table.month(get(r, "period"), get(r, "year"), dayfirst)
        if not period:
            skipped += 1                                    # a total line, a note under the table: no month, no line
            continue
        o = {"period": period}
        for f in TEXTS:
            o[f] = table.text(get(r, f))
        for f in ("resource_type", "employee_type"):
            if o[f] and o[f].lower() in ("internal", "external"):
                o[f] = o[f][0].upper() + o[f][1:].lower()
        if "resource_type" not in col:                       # an export with one type column only: it serves for both
            o["resource_type"] = o["employee_type"]
        o["amount_base"] = table.number(get(r, "amount_base"), eu)
        o["total_hours"] = table.number(get(r, "total_hours"), eu)
        o["chargeback"] = table.flag(get(r, "chargeback"))
        if o["amount_base"] is None:
            no_amount += 1
        rows.append(o)
    if not rows:
        raise table.Unreadable("This file has no lines with a month that could be read.")
    used = set(col.values())
    months = sorted({r["period"] for r in rows})
    stem = re.sub(r"\.[^.]+$", "", name)
    meta = {k: doc.get(k) for k in ("view", "generated", "range", "currency")}
    meta["org"] = (doc.get("brand") or {}).get("title") if isinstance(doc.get("brand"), dict) else None
    if kind not in ("page", "json"):
        meta["generated"] = ""
    if not meta["currency"] and "amount_base" in col:          # "CB in EUR", "Amount (USD)": the amount's own name says it
        meta["currency"] = table.currency_of(header[col["amount_base"]])
    meta["view"] = meta["view"] or stem
    meta["range"] = meta["range"] or "%s to %s" % (months[0], months[-1])
    notes = {
        "kind": kind,
        "headerRow": hi + 1,
        "columns": [[k, table.clean(header[col[k]])] for k, _, _ in FIELDS if k in col],
        "missing": [k for k, _, _ in FIELDS if k not in col and k not in OPTIONAL],
        "ignored": [table.clean(c) for i, c in enumerate(header) if i not in used and isinstance(c, str) and table.clean(c) != ""],
        "skipped": skipped,
        "noAmount": no_amount,
        "dates": None if dayfirst is None else "day first" if dayfirst else "month first",
        "decimalComma": eu,
    }
    return meta, rows, notes


def load(path):
    p = Path(path)
    try:
        meta, rows, notes = read(p.name, p.read_bytes())
    except table.Unreadable as e:
        sys.exit("%s: %s" % (p.name, e))
    load.notes = notes
    return meta, rows


def place(loc, country):
    c = (country or "").split("-")[-1] if country else ""
    if not loc:
        return c or "Location not given"
    city = loc.split("_", 1)[1] if "_" in loc else loc
    return "%s, %s" % (city, c) if c and c != city else city


WORK_RULES = (                       # first match wins; anything else is a project
    ("Travel expenses", r"travel"),
    ("Change request", r"(^|[\s_-])chr($|[\s_-])|change request"),
    ("Run", r"(^|[\s_-])run($|[\s_-])|ticketing|monitoring|support|maintenance|licen[sc]e"),
)


def work_type(given, project):
    """The export's own work type when it carries one; otherwise read from the project's name by WORK_RULES.
    Returns (work type, True if it was read from the name)."""
    given = (given or "").strip()
    if given:
        return given, False
    name = (project or "").lower()
    for label, pattern in WORK_RULES:
        if re.search(pattern, name):
            return label, True
    return "Project", True


def vendor_name(v):
    if not v or not re.search(r"[A-Za-z]", v):
        return None
    v = re.sub(r"\s+", " ", v).strip()
    v = re.sub(r"(?i)\b(pvt\.?|private|ltd\.?|limited|inc\.?|llc|corp\.?|\(india\))\b", "", v)
    v = re.sub(r"(?i)\b(llp|india)\b", "", re.sub(r"[.,]+", " ", v))
    v = re.sub(r"\(\s*\)", "", v)
    words = re.sub(r"\s+", " ", v).strip().split(" ")
    return " ".join(w if w.isupper() and len(w) <= 4 else w.capitalize() for w in words)   # short all-caps words are acronyms


def build(meta, rows):
    dims = {k: [] for k in ("coe", "type", "place", "project", "fn", "cc", "vendor", "person", "manager", "work", "country", "fc", "wid")}
    person_ids = []          # the ID of each entry in dims["person"], same order
    index = {k: {} for k in dims}

    def ix(dim, value):
        value = value or "Unassigned"
        if value not in index[dim]:
            index[dim][value] = len(dims[dim])
            dims[dim].append(value)
        return index[dim][value]

    def person(r):
        """One entry per person, keyed by ID so two people with the same name stay apart."""
        pid, name = r.get("resource_ref_pid"), r.get("resource_pid")
        key = pid or name or "No person (lump charge)"
        if key not in index["person"]:
            index["person"][key] = len(dims["person"])
            dims["person"].append(name or key)
            person_ids.append(pid or "")
        return index["person"][key]

    groups = collections.defaultdict(lambda: [0.0, 0.0, set()])
    month_people = collections.defaultdict(lambda: {"Internal": set(), "External": set()})
    month_place = collections.defaultdict(lambda: collections.defaultdict(set))
    everyone = set()
    vendors = collections.Counter()
    cost_centers = collections.Counter()
    guessed = given = False    # the work type was read from a project's name on some line / came with the export on some line
    for r in rows:
        if not r.get("chargeback"):
            continue
        typ = r.get("resource_type") or "Other"
        if typ not in ("Internal", "External"):
            typ = "Other"
        key = (r["period"], ix("coe", r.get("competence_center")), ix("type", typ),
               ix("place", place(r.get("location"), r.get("country"))),
               ix("project", r.get("project_name")),
               ix("fn", (r.get("management_scope_3") or "").split(" - ")[-1].strip() or None),   # "A - B - Name" -> "Name"
               ix("cc", r.get("charged_cost_center")),
               ix("vendor", (vendor_name(r.get("vendor")) or "Vendor not named") if typ == "External" else "Not external"),
               person(r), ix("manager", r.get("resource_manager_pid") or "No manager given"),
               ix("work", work_type(r.get("work_type"), r.get("project_name"))[0]),
               ix("country", (r.get("country") or "").split("-")[-1].strip() or "Country not given"),
               ix("fc", r.get("finance_controller_pid") or "No finance controller given"),
               ix("wid", r.get("work_id") or "No project ID given"))    # the project's ID (Work ID): what a project plan is matched on
        guessed = guessed or work_type(r.get("work_type"), r.get("project_name"))[1]
        given = given or not work_type(r.get("work_type"), r.get("project_name"))[1]
        g = groups[key]
        g[0] += r.get("amount_base") or 0
        g[1] += r.get("total_hours") or 0
        pid = r.get("resource_ref_pid")
        if pid:
            g[2].add(pid)
            et = r.get("employee_type")
            if et in ("Internal", "External"):
                month_people[r["period"]][et].add(pid)
            everyone.add(pid)
            month_place[r["period"]][place(r.get("location"), r.get("country"))].add(pid)
        if typ == "External":
            vn = vendor_name(r.get("vendor"))
            if vn:
                vendors[vn] += r.get("amount_base") or 0
        if r.get("charged_cost_center"):
            cost_centers[r["charged_cost_center"]] += r.get("amount_base") or 0

    out_rows = [list(k) + [round(v[0], 2), round(v[1], 1)]
                for k, v in sorted(groups.items())]
    months = sorted({k[0] for k in groups})
    people = {m: [len(month_people[m]["Internal"]), len(month_people[m]["External"])] for m in months}
    return {
        "source": {
            "kind": "file",
            "name": meta.get("view") or "Chargeback export",
            "org": meta.get("org"),
            "generated": meta.get("generated"),
            "range": meta.get("range"),
            "currency": meta.get("currency") or None,         # only what the file says; none: the company's (engine/company.py)
            "rowsRead": len(rows),
        },
        "months": months,
        "dims": dims,
        "personIds": person_ids,
        "cols": ["month", "coe", "type", "place", "project", "fn", "cc", "vendor", "person", "manager", "work", "country", "fc", "wid", "amount", "hours"],
        "workFromNames": guessed and not given,          # said on the page only when the export carries no work type at all
        "rows": out_rows,
        "headcount": people,
        "peopleTotal": len(everyone),
        "peopleByPlace": sorted(([k, len(v)] for k, v in month_place[months[-1]].items()), key=lambda x: -x[1]) if months else [],
        "vendors": [[n, round(a, 2)] for n, a in vendors.most_common(12)],
        "costCenters": [[n, round(a, 2)] for n, a in cost_centers.most_common()],
    }


BACK_LINK = ('<a href="index.html#chargeback" style="position:fixed;left:12px;bottom:12px;z-index:80;padding:6px 12px;border-radius:999px;'
             'border:1px solid var(--line);background:var(--panel);color:var(--tx1);font-size:12px;text-decoration:none;'
             'box-shadow:0 8px 20px -12px rgba(0,0,0,.6)">&larr; Back to the portal</a>')


def keep_detail(export):
    """When the source is the stand-alone chargeback page, keep it as the portal's line-detail page.
    It is copied as it is, with one link back to the portal added."""
    p = Path(export)
    if p.suffix.lower() not in (".html", ".htm"):
        return
    html = p.read_text(encoding="utf-8")
    if "<body>" not in html:
        return
    SITE.mkdir(exist_ok=True)
    write(SITE / "chargeback-detail.html", html.replace("<body>", "<body>\n" + BACK_LINK, 1))
    print("Kept the source page as site/chargeback-detail.html")


def run(export, out=None, detail=True):
    """`detail`: keep an HTML export as the line-detail page. The inbox and the connectors say no (engine/inbox.py):
    a file that someone uploaded is read for its rows and never published as a page of the app."""
    out = Path(out) if out else DATA / "chargeback.json"
    meta, rows = load(export)
    n = load.notes
    if n["skipped"]:
        print("Left out %d lines with no month (a total line, a note under the table)" % n["skipped"])
    if n["missing"]:
        print("Not in this file: %s" % ", ".join(n["missing"]))
    data = build(meta, rows)
    data["source"]["file"] = Path(export).name          # lets the tests re-ingest the same file and compare
    write(out, json.dumps(data, separators=(",", ":"), ensure_ascii=False) + "\n")
    if detail:
        keep_detail(export)
    total = sum(r[data["cols"].index("amount")] for r in data["rows"])
    print("Wrote %s: %d rows read, %d groups, %s %.0f across %d months"
          % (out.relative_to(out.parent.parent), len(rows), len(data["rows"]), data["source"]["currency"], total, len(data["months"])))
