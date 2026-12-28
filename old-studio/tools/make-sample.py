"""The made-up company: every data file the portal is built from, written by a script (step RS5 of docs/plan-restructure.md).

    python3 tools/make-sample.py [--out <folder>]      default: sample/made-up/

The same script always writes the same files (a fixed seed, fixed zip dates, no clock). Every name is invented: no real
person, no real company, no product name. The files have the shapes and the columns of a real company's files, so that
every page, test and walkthrough block works on them:

    <out>/inbox/people/People.xlsx          the roster (one row a person)
    <out>/inbox/projects/Projects.xlsx      the project plan (one row a project and person) and its applications
    <out>/inbox/chrs/CHR.xlsx               the change requests (one row a CHR)
    <out>/inbox/run-support/Incidents.xlsx  the tickets by month (year, type, CoE, cluster, Work ID)
    <out>/inbox/chargeback/2026.xlsx        the chargeback lines as a workbook
    <out>/sources/chargeback_export.html    the same lines as a stand-alone export page, with fewer columns (the sample
                                            source the untidy-file checks rewrite)
    <data>/*.json (default data/)           what `python3 -m engine ingest` makes of the files above, the pages kept by
                                            hand (tools/sample_pages.py) and the map's land (assets/geo/)

The data files are made by the engine's own readers, so they are exactly what an ingest of the files would write.
docs/data-home.md says where the real company's data lives and how the live app is built from it.

Standard library only.
"""
import argparse
import io
import json
import random
import sys
import zipfile
from pathlib import Path
from xml.sax.saxutils import escape

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))
sys.path.insert(0, str(Path(__file__).resolve().parent))

SEED = 20261213
MONTHS = ["2026-%02d" % m for m in range(1, 11)]            # the chargeback lines: January to October
MONTH_NAMES = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
ZIP_DATE = (2026, 1, 1, 0, 0, 0)

# ---------------------------------------------------------------- the invented world
GIVEN = ["Ana", "Bruno", "Carla", "Dario", "Elena", "Felix", "Greta", "Hugo", "Irene", "Jonas", "Kira", "Luca", "Marta", "Nico",
         "Olga", "Pablo", "Rosa", "Sami", "Tara", "Ugo", "Vera", "Wim", "Yara", "Zeno", "Aditi", "Bilal", "Chen", "Dev", "Esha",
         "Farid", "Gita", "Hari", "Isha", "Jai", "Kavya", "Lior", "Mira", "Nadia", "Omar", "Priya", "Ravi", "Sana", "Tanvi",
         "Uma", "Vikram", "Yusuf", "Zara", "Alba", "Belen", "Ciro", "Dulce", "Emilio", "Flor", "Gael", "Ines", "Joel", "Lupe",
         "Mateo", "Noa", "Rafa", "Sofia", "Teo", "Valeria", "Ximena"]
SYL_A = ["Tov", "Mar", "Kel", "Bran", "Dor", "Vel", "Qui", "Sar", "Hal", "Orv", "Ren", "Zal", "Mird", "Fen", "Lor", "Cav",
         "Ost", "Pell", "Tarn", "Ves", "Grim", "Nol", "Ash", "Brev"]
SYL_B = ["askin", "ovar", "ennick", "ulo", "ethra", "imont", "orwick", "anzi", "elby", "issot", "uvan", "aleth", "oncu",
         "everin", "astro", "olmy", "indel", "arrow", "ezka", "umbre"]
COES = ["Core ERP CoE", "Customer Platforms CoE", "Program Atlas CoE", "Integration CoE", "Supply Chain CoE",
        "Digital Adoption CoE", "Finance Delivery CoE", "Data and Analytics CoE", "HR Applications CoE", "Transformation CoE",
        "Quality Assurance CoE", "Workplace Services CoE"]
COE_WEIGHT = [24, 20, 14, 7, 6, 4, 6, 6, 3, 3, 4, 3]
# (location as exports write it, country as they write it, plain country, share of people, internal rate per hour)
PLACES = [("IN_Pune", "IN-India", "India", 46, 24.0), ("IN_Hyderabad", "IN-India", "India", 14, 24.0),
          ("MX_Guadalajara", "MX-Mexico", "Mexico", 18, 31.0), ("ES_Valencia", "ES-Spain", "Spain", 8, 48.0),
          ("US_Austin", "US-United States", "USA", 6, 78.0), ("PH_Cebu", "PH-Philippines", "Philippines", 4, 22.0),
          ("CA_Toronto", "CA-Canada", "Canada", 2, 70.0), ("PL_Krakow", "PL-Poland", "Poland", 2, 39.0)]
EXPERTISE = ["ERP Sales", "ERP Finance", "ERP Logistics", "ERP Warehouse", "Integration", "Web and Mobile", "Data Engineering",
             "Reporting", "Quality Engineering", "Release Management", "Project Management", "Business Analysis",
             "Platform Admin", "Security and Access", "Pricing", "Planning", "Customer Service", "Developer"]
VENDORS = ["Velmora Tech Services Pvt Ltd", "Quillon Partners LLC", "Brandt Okoro Consulting", "Harrowgate Digital Ltd",
           "Sunpath Solutions Inc", "Arvel Systems Private Limited", "Northcrest Talent", "Kovar Engineering Partners"]
FUNCTIONS = ["Customer Experience", "Supply Chain", "Finance", "People", "Operations", "Digital Platforms", "Strategy", "Quality"]
WORK = ["Project", "Run", "Change request"]
PROJECTS = ["Atlas Rollout", "Atlas Data Migration", "Beacon Pricing", "Cobalt Warehouse", "Delta Quotation", "Ember Portal",
            "Fjord Planning", "Granite Finance Close", "Harbor EDI", "Iris Field Service", "Juniper HR Self-Service",
            "Kite Mobile App", "Lumen Analytics", "Meridian Order to Cash", "Nimbus Monitoring", "Opal Trade Compliance",
            "Prism Master Data", "Quartz Test Automation", "Ridge Procurement", "Summit Manufacturing", "Tidal Service Desk",
            "Umber Access Review", "Vista Customer Portal", "Willow Payroll", "Zephyr Release Train", "Aurora Forecasting",
            "Basalt Invoicing", "Cedar Logistics", "Dune Spare Parts", "Echo Chat Assistant"]
RUN_NAMES = ["Core ERP Run Support", "Customer Platforms Ticketing", "Integration Monitoring", "Finance Maintenance",
             "Supply Chain Run Support", "HR Applications Support", "Data Platform Run Support", "Program Atlas Run"]
CHR_NAMES = ["Supply Chain CHR", "Sales CHR", "Finance CHR", "Logistics CHR"]
LUMPS = [("Program Atlas - Travel", "Travel expenses", 40000, 120000), ("Platform licences", "Run", 15000, 60000)]
REGIONS = ["NAM", "SAM"]
DOMAINS = ["Sales", "Logistics", "Supply Chain", "Finance", "Integration", "Access"]
SYSTEMS = ["Core ERP", "New ERP"]
TICKETS = ["Incident", "Service Request", "Bug Fix", "Change Ticket"]


class World:
    """The made-up company: its people, projects and cost centres, drawn once from a fixed seed."""

    def __init__(self):
        r = self.r = random.Random(SEED)
        self.names = set()
        self.cost_centres = ["CC%06d" % r.randint(10000, 99999) for _ in range(60)]
        self.controllers = [self.name() for _ in range(9)]
        self.managers = [self.name() for _ in range(40)]
        self.leaders = [self.name() for _ in range(7)]
        self.projects = []                                  # [name, work id, work type, coe, cost centre]
        n = 100
        for p in PROJECTS:
            n += r.randint(3, 40)
            self.projects.append([p, "WID_%06d_%s" % (n, "ABCDEFGH"[n % 8]), "Project", self.coe(), r.choice(self.cost_centres)])
        for p in RUN_NAMES:
            n += r.randint(3, 40)
            self.projects.append([p, "WID_%06d_%s" % (n, "ABCDEFGH"[n % 8]), "Run", self.coe(), r.choice(self.cost_centres)])
        for p in CHR_NAMES:
            n += r.randint(3, 40)
            self.projects.append([p, "WID_%06d_%s" % (n, "ABCDEFGH"[n % 8]), "Change request", self.coe(), r.choice(self.cost_centres)])
        self.people = []
        for i in range(640):
            loc = r.choices(PLACES, weights=[p[3] for p in PLACES])[0]
            internal = r.random() < 0.72
            joined = 41000 + r.randint(0, 5300)               # a date as a spreadsheet's serial number (2012 to 2026)
            left = None
            if r.random() < 0.12:
                left = 46023 + r.randint(0, 300)              # left during 2026
            self.people.append({
                "id": "P%06d" % (100000 + i * 37 % 900000 + i), "name": self.name(), "coe": self.coe(), "loc": loc,
                "internal": internal, "vendor": None if internal else r.choice(VENDORS), "manager": r.choice(self.managers),
                "leader": r.choice(self.leaders), "expertise": r.choice(EXPERTISE), "fn": r.choice(FUNCTIONS),
                "fc": r.choice(self.controllers), "joined": joined, "left": left,
                "projects": r.sample(range(len(self.projects)), r.choice((1, 1, 1, 2, 2, 3))),
                "type": "FTE" if internal and r.random() < 0.75 else ("Intern" if internal else "FTC"),
                "hours": r.choice((144, 152, 160, 168, 176)),
            })

    def name(self):
        while True:
            n = "%s %s%s" % (self.r.choice(GIVEN), self.r.choice(SYL_A), self.r.choice(SYL_B))
            if n not in self.names:
                self.names.add(n)
                return n

    def coe(self):
        return self.r.choices(COES, weights=COE_WEIGHT)[0]


# ---------------------------------------------------------------- a workbook, with nothing but the standard library
def _col(i):
    s = ""
    i += 1
    while i:
        i, m = divmod(i - 1, 26)
        s = chr(65 + m) + s
    return s


def _cell(ref, v):
    if v is None:
        return ""
    if isinstance(v, bool):
        return '<c r="%s" t="b"><v>%d</v></c>' % (ref, v)
    if isinstance(v, (int, float)):
        return '<c r="%s"><v>%s</v></c>' % (ref, repr(v) if isinstance(v, float) else v)
    return '<c r="%s" t="inlineStr"><is><t xml:space="preserve">%s</t></is></c>' % (ref, escape(str(v)))


def workbook(sheets):
    """[(sheet name, rows)] -> the bytes of an .xlsx file. Fixed dates inside, so the same rows give the same bytes."""
    buf = io.BytesIO()
    z = zipfile.ZipFile(buf, "w", zipfile.ZIP_DEFLATED)

    def put(name, text):
        z.writestr(zipfile.ZipInfo(name, ZIP_DATE), text.encode("utf-8"), zipfile.ZIP_DEFLATED)

    n = len(sheets)
    put("[Content_Types].xml", '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n'
        '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">'
        '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>'
        '<Default Extension="xml" ContentType="application/xml"/>'
        '<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>'
        + "".join('<Override PartName="/xl/worksheets/sheet%d.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>' % (i + 1) for i in range(n))
        + "</Types>")
    put("_rels/.rels", '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n'
        '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
        '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>'
        "</Relationships>")
    put("xl/workbook.xml", '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n'
        '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" '
        'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>'
        + "".join('<sheet name="%s" sheetId="%d" r:id="rId%d"/>' % (escape(s[0]), i + 1, i + 1) for i, s in enumerate(sheets))
        + "</sheets></workbook>")
    put("xl/_rels/workbook.xml.rels", '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n'
        '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
        + "".join('<Relationship Id="rId%d" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet%d.xml"/>' % (i + 1, i + 1) for i in range(n))
        + "</Relationships>")
    for i, (_, rows) in enumerate(sheets):
        body = "".join('<row r="%d">%s</row>' % (ri + 1, "".join(_cell("%s%d" % (_col(ci), ri + 1), v) for ci, v in enumerate(row)))
                       for ri, row in enumerate(rows))
        put("xl/worksheets/sheet%d.xml" % (i + 1), '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n'
            '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>%s</sheetData></worksheet>' % body)
    z.close()
    return buf.getvalue()


# ---------------------------------------------------------------- the files
def chargeback_lines(w):
    """One line a month, person and project, as the export's own columns; then the lump charges with no person."""
    r = w.r
    lines = []
    for m in MONTHS:
        serial_first = 46023 + (int(m[5:]) - 1) * 30
        for p in w.people:
            if p["joined"] > serial_first + 29 or (p["left"] and p["left"] < serial_first):
                continue
            share = len(p["projects"])
            for k, pi in enumerate(p["projects"]):
                name, wid, work, coe, cc = w.projects[pi]
                hours = round(p["hours"] / share + r.choice((-8, 0, 0, 4)), 1)
                rate = p["loc"][4] * (1.0 if p["internal"] else 1.35)
                lines.append([m, True, p["id"], p["name"], cc, name, p["coe"], p["manager"], p["loc"][1], p["loc"][0],
                              "Internal" if p["internal"] else "External", p["fc"], "Internal" if p["internal"] else "External",
                              "Group - %s - %s" % (p["coe"].replace(" CoE", ""), p["fn"]), p["vendor"], wid, work, hours,
                              round(hours * rate, 2)])
        for name, work, lo, hi in LUMPS:
            lines.append([m, True, None, None, w.cost_centres[0], name, COES[2], None, "IN-India", None, "Internal",
                          w.controllers[0], None, "Group - Digital Platforms - Program Atlas", None, None, work, None,
                          round(r.uniform(lo, hi), 2)])
    return lines


CB_COLS = ["period", "chargeback", "resource_ref_pid", "resource_pid", "charged_cost_center", "project_name", "competence_center",
           "resource_manager_pid", "country", "location", "resource_type", "finance_controller_pid", "employee_type",
           "management_scope_3", "vendor", "work_id", "work_type", "total_hours", "amount_base"]
CB_HEADERS = ["Month", "Chargeback", "Person ID", "Resource Name", "Charged cost centre", "Project Name", "CoE", "Resource Manager",
              "Country", "Location", "E Type", "Finance Controller", "Employee Type", "Managerial Scope 3", "Vendor", "Work ID",
              "Work Type", "Total Hours", "CB in EUR"]


# the stand-alone export page carries fewer columns than the workbook (no Work ID, no work type), as such an export does
PAGE_COLS = [c for c in CB_COLS if c not in ("work_id", "work_type")]


def export_page(lines):
    """The chargeback lines as a stand-alone export page: the rows inside as JSON, as such an export carries them."""
    keep = [CB_COLS.index(c) for c in PAGE_COLS]
    lines = [[x[i] for i in keep] for x in lines]
    doc = {"view": "Made-up company chargeback", "generated": "1 Nov 2026", "range": "%s to %s" % (MONTHS[0], MONTHS[-1]),
           "currency": "EUR", "brand": {"title": "Orveno Group"}, "cols": PAGE_COLS, "rows": lines}
    data = json.dumps(doc, separators=(",", ":"), ensure_ascii=False).replace("</", "<\\/")
    total = sum(x[-1] for x in lines)
    return ("<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n"
            "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<title>Chargeback data · made-up company</title>\n"
            "<style>body{margin:0;font:14px/1.5 system-ui,sans-serif;background:#fff;color:#222}.wrap{max-width:860px;margin:0 auto;padding:24px}"
            "@media (prefers-color-scheme:dark){body{background:#111;color:#eee}}</style>\n</head>\n<body>\n"
            "<div class=\"wrap\"><h1>Chargeback data</h1><p>A made-up company's chargeback export: %d lines, %s to %s, EUR %s in all. "
            "Every name in it is invented.</p></div>\n"
            "<script type=\"application/json\" id=\"sed-data\">%s</script>\n</body>\n</html>\n"
            % (len(lines), MONTHS[0], MONTHS[-1], format(round(total), ","), data))


def roster(w):
    rows = [["CoE", "Person ID", "Consultant", "Expertise", "Type", "Status", "Country", "Manager", "Leader", "Joined", "Leave date",
             "Experience", "Work Type"]]
    team = [p for p in w.people if p["loc"][2] in ("Mexico", "India", "USA", "Philippines", "Canada")][:380]
    for p in team:
        rows.append([p["coe"], p["id"], p["name"], p["expertise"], p["type"], "Inactive" if p["left"] else "Active", p["loc"][2],
                     p["manager"], p["leader"], float(p["joined"]), float(p["left"]) if p["left"] else None,
                     round((46357 - p["joined"]) / 365.25, 2), w.r.choice(("(none)", "(none)", "Ticketing", "Projects, CHR", "Program", "Monitoring"))])
    return rows, team


def plan(w, team):
    r = w.r
    rows = [["Start Date(mm/dd/yyyy)", "End Date(mm/dd/yyyy)", "CoE", "Application", "Project Name", "Region", "Work ID", "Person ID",
             "Name", "Expertise", "Country", "Planned Cost", "Application"]]
    for name, wid, work, coe, cc in w.projects[:24]:
        start = 45748 + r.randint(0, 9) * 30
        end = start + r.randint(4, 14) * 30
        app = r.choice(("Core ERP", "Customer Platforms - Pricing", "Customer Platforms - Quotation", "Customer Platforms - Services"))
        for _ in range(r.randint(4, 12)):
            if r.random() < 0.08:
                rows.append([float(start), float(end), coe, app.split(" - ")[0], name, "NAM", wid, None, "TBD", None, r.choice(("India", "Mexico")), None, app])
                continue
            p = r.choice(team)
            rows.append([float(start), float(end), coe, app.split(" - ")[0], name, r.choice(REGIONS[:1] * 4 + REGIONS[1:]), wid, p["id"], p["name"],
                         p["expertise"], p["loc"][2], float(r.randint(8, 160) * 768), app])
    apps = [["CoE", "Application"]] + [[c.replace(" CoE", ""), a] for c in COES[:6] for a in ("Core ERP", "Pricing", "Quotation")[: 1 + len(c) % 3]]
    return rows, apps


def chrs(w, team):
    r = w.r
    first = sorted({p["name"].split(" ")[0] for p in team})
    rows = [["No", "Region", "GSC ID", "CHR Details", "Domain", "System", "Consultant", "Country", "Developer", "Integration", "FBP",
             "HFM Code", "CC", "Effort(Days)", "Effort(€)", "Deployed Date", "Work ID"]]
    topics = ["pricing rule", "invoice layout", "delivery block", "credit check", "stock transfer", "tax code", "output form",
              "batch job", "user role", "price list upload", "carrier label", "shipping point", "approval step", "report filter"]
    for i in range(1, 270):
        days = r.choice((0.0, 1.0, 2.0, 3.0, 4.0, 4.5, 6.0, 8.0, 10.0, 15.0))
        rows.append(["CHR-%d" % i, r.choice(REGIONS[:1] * 3 + REGIONS[1:]), r.choice(("(none)", "NA", str(r.randint(100, 900)))),
                     "%d - CHR-%s-%s" % (r.randint(10000, 40000), r.choice(("US", "MX", "BR", "CA")), r.choice(topics)),
                     r.choice(DOMAINS), r.choice(SYSTEMS), r.choice(first), r.choice(("Mexico", "Mexico", "Mexico", "USA", "India")),
                     r.choice(["(none)"] + first[:20]), r.choice(["(none)"] * 3 + first[20:30]), r.choice(w.controllers),
                     "%s01%02d" % (r.choice(("US", "MX", "BR", "CA")), r.randint(1, 12)), r.choice(w.cost_centres[:30]),
                     days, round(days * 369.6, 2), float(46023 + r.randint(0, 320)), ""])
    return rows


def incidents(w):
    r = w.r
    rows = [["Year", "Type", "CoE", "Cluster", "Work ID"] + MONTH_NAMES]
    clusters = ["Order Management", "Billing", "Warehouse", "Planning", "Procurement", "Field Service", "Customer Portal",
                "Integration Hub", "Access", "HR Support", "Reporting", "Finance Close", "Trade Compliance", "Pricing"]
    runs = [p for p in w.projects if p[2] == "Run"]
    for year, upto in ((2024, 12), (2025, 12), (2026, 11)):
        for _ in range(100):
            base = r.randint(1, 60)
            rows.append([float(year), r.choice(TICKETS), r.choice(COES[:10]), r.choice(clusters),
                         r.choice(runs)[1] if r.random() < 0.6 else None]
                        + [float(max(0, base + r.randint(-base // 2, base // 2))) if m < upto and r.random() > 0.08 else None for m in range(12)])
    return rows


# ---------------------------------------------------------------- writing it all
def main(argv=None):
    ap = argparse.ArgumentParser(description="Write the made-up company's files.")
    ap.add_argument("--out", default=str(ROOT / "sample" / "made-up"), help="the folder to write into (default sample/made-up/)")
    ap.add_argument("--data", default=str(ROOT / "data"), help="the folder of the data files (default data/: the test company's, step NV1)")
    a = ap.parse_args(argv)
    out, dd = Path(a.out).resolve(), Path(a.data).resolve()
    from engine.pages import write
    from engine.ingest import chargeback, chr as chr_reader, incidents as inc_reader, projectplan, resources, worldmap
    import sample_pages

    w = World()
    files = {}
    lines = chargeback_lines(w)
    files["sources/chargeback_export.html"] = export_page(lines).encode("utf-8")
    files["inbox/chargeback/2026.xlsx"] = workbook([("Chargeback", [CB_HEADERS] + lines)])
    team_rows, team = roster(w)
    files["inbox/people/People.xlsx"] = workbook([("People", team_rows)])
    plan_rows, apps = plan(w, team)
    files["inbox/projects/Projects.xlsx"] = workbook([("Projects", plan_rows), ("Applications", apps)])
    files["inbox/chrs/CHR.xlsx"] = workbook([("Sheet1", chrs(w, team))])
    files["inbox/run-support/Incidents.xlsx"] = workbook([("Sheet1", incidents(w))])
    for rel, b in files.items():
        f = out / rel
        f.parent.mkdir(parents=True, exist_ok=True)
        f.write_bytes(b)

    dd.mkdir(parents=True, exist_ok=True)

    def dump(name, data):
        write(dd / name, json.dumps(data, separators=(",", ":"), ensure_ascii=False) + "\n")

    # the data files, exactly as the engine's readers make them (python3 -m engine ingest ...)
    src = out / "inbox" / "chargeback" / "2026.xlsx"               # the workbook, as the inbox reads it (Work IDs included)
    meta, rows = chargeback.load(src)
    cb = chargeback.build(meta, rows)
    cb["source"]["file"] = src.name
    dump("chargeback.json", cb)
    for name, reader, rel in (("resources.json", resources, "inbox/people/People.xlsx"),
                              ("projectplan.json", projectplan, "inbox/projects/Projects.xlsx"),
                              ("chr.json", chr_reader, "inbox/chrs/CHR.xlsx"),
                              ("incidents.json", inc_reader, "inbox/run-support/Incidents.xlsx")):
        f = out / rel
        got, notes = reader.read(f.name, f.read_bytes())
        dump(name, reader.build(f.name, got, notes.get("currency")) if reader is chr_reader else reader.build(f.name, got))
    for name, page in sorted(sample_pages.PAGES.items()):
        write(dd / name, json.dumps(page, indent=2, ensure_ascii=False) + "\n")
    import engine.ingest.worldmap as wm
    real = wm.DATA
    try:                                                   # the map's land: public outlines, the same for every company
        wm.DATA = dd
        worldmap.run()
    finally:
        wm.DATA = real
    print("Wrote the made-up company to %s and its data files to %s: %d people, %d chargeback lines, %d data files"
          % (out, dd, len(w.people), len(lines), len(list(dd.glob("*.json")))))


if __name__ == "__main__":
    main()
