"""Source adapter: the people roster (a file) -> data/resources.json.

    python3 -m engine ingest resources <roster>

<roster> is one row per person: who they are, where they sit, who leads them, when they joined and, if they did, when
they left. A spreadsheet workbook, a CSV or any other form engine/ingest/table.py reads; the columns may come under other
names (FIELDS). Every person is kept, so the Resources page can go from the headcount to one name.

The rules, so that a new file loads without anyone deciding anything:
  * A row without an ID is not a person (an empty row, a stray total): it is left out and counted.
  * One row per person. If an ID comes twice, the Active row is kept, and of two alike the one that joined last.
  * The status decides whether someone is here, not the leave date. A status other than Inactive/Left/No is Active.
  * An empty cell, "(none)" or "-" in a text column becomes "Not assigned".
  * Tenure is worked out from the join date (the file's own tenure column is not used); with no join date there is none.
  * "As of" is the latest date found in the file, so the same file always gives the same figures.

Standard library only.
"""
import datetime
import json
import re
import sys
from pathlib import Path

from ..pages import write
from ..paths import DATA
from . import table

FIELDS = (
    ("sesa", "the person's ID", ("sesa id", "sesaid", "id", "employee id", "resource id", "person id", "{personId}")),
    ("consultant", "the person's name", ("name", "resource name", "employee", "employee name", "resource", "person")),
    ("coe", "the {coe}", ("competence center", "competence centre", "coe bp", "center of excellence", "{coe}")),
    ("expertise", "the expertise", ("skill", "skills", "technology", "competency")),
    ("type", "the resource type", ("resource type", "employee type", "e type", "contract", "contract type")),
    ("status", "the status", ("state", "active")),
    ("country", "the country", ("location country",)),
    ("manager", "the manager", ("resource manager", "line manager", "manager name")),
    ("leader", "the leader", ("coe leader", "lead", "head")),
    ("joined", "the join date", ("join date", "joining date", "date joined", "hire date", "start date", "joined se")),
    ("left", "the leave date", ("left se", "leave date", "exit date", "end date", "left on", "date left")),
    ("work", "the work type", ("work type", "type of work", "allocation", "project allocation")),
)
NEED = ("sesa",)
TEXTS = ("coe", "expertise", "type", "country", "manager", "leader", "work")
NOT_GIVEN = "Not assigned"
GONE = ("inactive", "left", "no", "exit", "exited", "terminated", "resigned", "closed", "false", "0")
EPOCH = datetime.date(1899, 12, 30)
DMY = re.compile("^([0-9]{1,2})[-/.]([0-9]{1,2})[-/.]([0-9]{4}|[0-9]{2})")
YMD = re.compile("^([0-9]{4})[-/.]([0-9]{1,2})[-/.]([0-9]{1,2})")


def day(v, dayfirst=True):
    """A cell as "YYYY-MM-DD", or "" when it holds no date."""
    try:
        if v is None or v is True or v is False:
            return ""
        if isinstance(v, (int, float)):
            return (EPOCH + datetime.timedelta(days=int(v))).isoformat() if 1 <= v < 80000 else ""
        s = table.clean(str(v))
        m = YMD.match(s)
        if m:
            return datetime.date(int(m.group(1)), int(m.group(2)), int(m.group(3))).isoformat()
        m = DMY.match(s)
        if m:
            y = int(m.group(3))
            a, b = int(m.group(1)), int(m.group(2))
            d, mo = (a, b) if dayfirst is not False else (b, a)
            return datetime.date(y + 2000 if y < 100 else y, mo, d).isoformat()
    except (ValueError, OverflowError):
        pass
    return ""


def read(name, data):
    """A roster's bytes -> (people, notes). people: one dict per person with the keys of FIELDS."""
    kind, tables, doc = table.read(name, data)
    ti, hi, col, header = table.find_header(tables, FIELDS, NEED)
    body = tables[ti][hi + 1:]

    def get(r, f):
        return r[col[f]] if f in col and col[f] < len(r) else None

    dayfirst = table.day_first([get(r, f) for r in body for f in ("joined", "left")])
    people, skipped, twice = {}, 0, 0
    for r in body:
        if all(c is None or (isinstance(c, str) and table.clean(c) == "") for c in r):
            continue
        sesa = table.text(get(r, "sesa"))
        if not sesa:
            skipped += 1
            continue
        o = {"sesa": sesa, "consultant": table.text(get(r, "consultant")) or sesa}
        for f in TEXTS:
            t = table.text(get(r, f))
            o[f] = NOT_GIVEN if not t or t.lower() in ("(none)", "none") else t
        status = (table.text(get(r, "status")) or "").lower()
        o["status"] = "Inactive" if status in GONE else "Active"
        o["joined"], o["left"] = day(get(r, "joined"), dayfirst), day(get(r, "left"), dayfirst)
        if sesa in people:
            twice += 1
            was = people[sesa]
            if (o["status"] == "Active", o["joined"]) <= (was["status"] == "Active", was["joined"]):
                continue
        people[sesa] = o
    if not people:
        raise table.Unreadable("This file has no people: no row carries an ID.")
    notes = {"kind": kind, "headerRow": hi + 1,
             "columns": [[k, table.clean(header[col[k]])] for k, _, _ in FIELDS if k in col],
             "missing": [k for k, _, _ in FIELDS if k not in col],
             "skipped": skipped, "twice": twice}
    return list(people.values()), notes


def build(name, people):
    dims = {k: [] for k in TEXTS}
    index = {k: {} for k in TEXTS}

    def ix(dim, value):
        if value not in index[dim]:
            index[dim][value] = len(dims[dim])
            dims[dim].append(value)
        return index[dim][value]

    dates = [p[k] for p in people for k in ("joined", "left") if p[k]]
    rows = [[p["sesa"], p["consultant"]] + [ix(k, p[k]) for k in TEXTS] + [1 if p["status"] == "Active" else 0, p["joined"], p["left"]]
            for p in sorted(people, key=lambda p: (p["consultant"].lower(), p["sesa"]))]
    return {
        "source": {"kind": "file", "name": re.sub(r"\.[^.]+$", "", name), "file": name, "people": len(rows)},
        "title": "Resources",
        "asOf": max(dates) if dates else "",
        "dims": dims,
        "cols": ["sesa", "name"] + list(TEXTS) + ["active", "joined", "left"],
        "rows": rows,
    }


def run(roster, out=None):
    p = Path(roster)
    out = Path(out) if out else DATA / "resources.json"
    try:
        people, notes = read(p.name, p.read_bytes())
    except table.Unreadable as e:
        sys.exit("%s: %s" % (p.name, e))
    data = build(p.name, people)
    write(out, json.dumps(data, separators=(",", ":"), ensure_ascii=False) + "\n")
    if notes["skipped"]:
        print("Left out %d rows without an ID" % notes["skipped"])
    if notes["twice"]:
        print("%d IDs came twice: one row kept for each" % notes["twice"])
    if notes["missing"]:
        print("Not in this file: %s" % ", ".join(notes["missing"]))
    active = sum(1 for r in data["rows"] if r[data["cols"].index("active")])
    print("Wrote %s: %d people, %d active, as of %s" % (out.relative_to(out.parent.parent), len(data["rows"]), active, data["asOf"]))
