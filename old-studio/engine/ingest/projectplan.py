"""Source adapter: the project plan (a file) -> data/projectplan.json.

    python3 -m engine ingest projects <plan>

<plan> is one row per project and person: the project, its ID, who works on it, from when to when and at what planned
cost. A spreadsheet workbook (the sheet that names a project and an ID is the one read; other sheets are left alone), a CSV
or any other form engine/ingest/table.py reads; the columns may come under other names (FIELDS). Every row is kept, so
the page can go from the totals to one assignment.

The plan carries no actuals. The page joins it to the chargeback lines: a project's ID is the chargeback's Work ID, and
a person's ID the chargeback's person ID (views/lib/projectkpi.js). That join is done in the page, so a chargeback file
uploaded there is matched too.

The rules, so that a new file loads without anyone deciding anything:
  * A row without a project name is not an assignment: it is left out and counted.
  * A project ID that is empty, "TBD", "NA" or "(none)" is no ID yet: the project is kept and marked as such.
  * A person named "TBD" (or not named) is an open position: kept, counted apart, never matched to chargeback.
  * An empty planned cost is "no plan given", which is not the same as a plan of zero.
  * When the file has two columns called Application, the first is the group the project belongs to (its CoE) unless a
    CoE column is filled, and the last is the application.
  * Dates are read as written; a heading that says (mm/dd/yyyy) settles which part is the month.

Standard library only.
"""
import json
import re
import sys
from pathlib import Path

from ..pages import write
from ..paths import DATA
from . import table
from .resources import day

FIELDS = (
    ("project", "the project", ("project name", "project title", "program", "programme")),
    ("wid", "the project's ID", ("eole id", "work id", "project id", "wbs", "wbs element", "{projectId}", "{workId}")),
    ("sesa", "the person's ID", ("sesa id", "sesaid", "employee id", "resource id", "person id", "{personId}")),
    ("name", "the person's name", ("consultant", "resource", "resource name", "employee", "person")),
    ("coe", "the {coe}", ("competence center", "competence centre", "coe bp", "{coe}")),
    ("app", "the application", ("application", "system", "platform")),
    ("region", "the region", ()),
    ("country", "the country", ("location country",)),
    ("expertise", "the expertise", ("skill", "skills", "role")),
    ("start", "the start date", ("start date", "from", "begin", "start")),
    ("end", "the end date", ("end date", "to", "finish", "end")),
    ("planned", "the planned cost", ("planned cost", "plan", "budget", "planned amount", "planned cost eur")),
)
NEED = ("project", "wid")
TEXTS = ("project", "wid", "coe", "app", "region", "country", "expertise")
NOT_GIVEN = "Not given"
NO_ID = "No project ID yet"
OPEN = "Open position"
EMPTY = ("", "tbd", "tba", "na", "n/a", "(none)", "none", "-")


def read(name, data):
    """A plan's bytes -> (assignments, notes). One dict per row, with the keys of FIELDS."""
    kind, tables, doc = table.read(name, data)
    ti, hi, col, header = table.find_header(tables, FIELDS, NEED)
    body = tables[ti][hi + 1:]
    apps = [i for i, c in enumerate(header) if isinstance(c, str) and table.squeeze(c) == "application"]
    group = None
    if len(apps) > 1:                                        # two Application columns: the first is the group, the last the application
        group, col["app"] = apps[0], apps[-1]

    def get(r, f):
        return r[col[f]] if f in col and col[f] < len(r) else None

    def said(v):
        t = table.text(v)
        return None if t is None or t.lower() in EMPTY else t

    coe_filled = any(said(get(r, "coe")) for r in body)
    month_first = any(isinstance(header[col[f]], str) and "mm/dd" in header[col[f]].lower() for f in ("start", "end") if f in col)
    dayfirst = False if month_first else table.day_first([get(r, f) for r in body for f in ("start", "end")])
    eu = table.european([get(r, "planned") for r in body])
    out, skipped = [], 0
    for r in body:
        if all(c is None or (isinstance(c, str) and table.clean(c) == "") for c in r):
            continue
        project = said(get(r, "project"))
        if not project:
            skipped += 1
            continue
        o = {"project": re.sub(r"\s+", " ", project)}
        o["wid"] = said(get(r, "wid")) or NO_ID
        o["coe"] = said(get(r, "coe")) if coe_filled else (said(r[group]) if group is not None and group < len(r) else None)
        for f in ("app", "region", "country", "expertise"):
            o[f] = said(get(r, f))
        for f in ("coe", "app", "region", "country", "expertise"):
            o[f] = o[f] or NOT_GIVEN
        o["name"] = said(get(r, "name")) or OPEN
        o["sesa"] = (said(get(r, "sesa")) or "") if o["name"] != OPEN else ""
        o["start"], o["end"] = day(get(r, "start"), dayfirst), day(get(r, "end"), dayfirst)
        cost = get(r, "planned")
        o["planned"] = None if cost is None or (isinstance(cost, str) and table.clean(cost) == "") else table.number(cost, eu)
        out.append(o)
    if not out:
        raise table.Unreadable("This file has no projects: no row carries a project name.")
    notes = {"kind": kind, "headerRow": hi + 1,
             "columns": [[k, table.clean(header[col[k]])] for k, _, _ in FIELDS if k in col],
             "missing": [k for k, _, _ in FIELDS if k not in col], "skipped": skipped}
    return out, notes


def build(name, rows):
    dims = {k: [] for k in TEXTS}
    index = {k: {} for k in TEXTS}

    def ix(dim, value):
        if value not in index[dim]:
            index[dim][value] = len(dims[dim])
            dims[dim].append(value)
        return index[dim][value]

    rows = sorted(rows, key=lambda o: (o["project"].lower(), o["wid"], o["name"].lower(), o["start"]))
    out = [[ix(k, o[k]) for k in TEXTS] + [o["sesa"], o["name"], o["start"], o["end"],
                                           None if o["planned"] is None else round(o["planned"], 2)] for o in rows]
    return {
        "source": {"kind": "file", "name": re.sub(r"\.[^.]+$", "", name), "file": name, "rows": len(out)},
        "dims": dims,
        "cols": list(TEXTS) + ["sesa", "name", "start", "end", "planned"],
        "rows": out,
    }


def run(plan, out=None):
    p = Path(plan)
    out = Path(out) if out else DATA / "projectplan.json"
    try:
        rows, notes = read(p.name, p.read_bytes())
    except table.Unreadable as e:
        sys.exit("%s: %s" % (p.name, e))
    data = build(p.name, rows)
    write(out, json.dumps(data, separators=(",", ":"), ensure_ascii=False) + "\n")
    if notes["skipped"]:
        print("Left out %d rows without a project name" % notes["skipped"])
    if notes["missing"]:
        print("Not in this file: %s" % ", ".join(notes["missing"]))
    print("Wrote %s: %d assignments on %d projects, %d project IDs" % (out.relative_to(out.parent.parent), len(data["rows"]),
          len(data["dims"]["project"]), len([w for w in data["dims"]["wid"] if w != NO_ID])))
