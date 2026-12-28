"""Source adapter: the tickets by month (a file) -> data/incidents.json.

    python3 -m engine ingest incidents <file>

<file> is one row per year, type of ticket, CoE and cluster, with the number of tickets in each of the twelve months and,
where there is one, the Work ID the work is charged to. A spreadsheet workbook, a CSV or any other form
engine/ingest/table.py reads; the columns may come under other names (FIELDS). Every row is kept.

The file carries no cost. The page joins it to the chargeback lines on the Work ID (views/lib/incidentkpi.js), in the
page, so a chargeback file uploaded there is matched too.

The rules, so that a new file loads without anyone deciding anything:
  * A row without a year is not data (a total, a note): it is left out and counted.
  * An empty month is no ticket (0). A month written as text that is no number is 0 too.
  * An empty type, CoE or cluster becomes "Not given"; an empty Work ID stays empty.
  * Two rows for the same year, type, CoE, cluster and Work ID are one: their months are added, and it is counted.
  * "To" is the latest month with a ticket in the latest year, so the same file always gives the same figures.

Standard library only.
"""
import json
import re
import sys
from pathlib import Path

from ..pages import write
from ..paths import DATA
from . import table

MONTHS = ("january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december")
FIELDS = (
    ("year", "the year", ("yr", "calendar year", "fiscal year")),
    ("type", "the type of ticket", ("ticket type", "issue type", "category")),
    ("coe", "the {coe}", ("competence center", "competence centre", "coe bp", "{coe}")),
    ("cluster", "the {_cluster}", ("team", "application", "domain", "group", "{cluster}")),
    ("wid", "the {workId}", ("work id", "eole id", "project id", "wbs", "{workId}", "{projectId}")),
) + tuple(("m%d" % (i + 1), "the tickets of " + m.capitalize(), (m, m[:3]) + (("sept",) if m == "september" else ())) for i, m in enumerate(MONTHS))
NEED = ("year", "type")
TEXTS = ("type", "coe", "cluster")
NOT_GIVEN = "Not given"
EMPTY = ("", "(none)", "none", "na", "n/a", "-", "tbd")


def _year(v):
    """A cell as a year (int), or None."""
    if isinstance(v, bool) or v is None:
        return None
    if isinstance(v, (int, float)):
        return int(v) if 1990 <= v <= 2100 and float(v).is_integer() else None
    m = re.match(r"^(?:fy)?[ ]?((?:19|20)[0-9]{2})(?:\.0+)?$", table.clean(str(v)).lower())
    return int(m.group(1)) if m else None


def read(name, data):
    """A file's bytes -> (rows, notes). One dict per row: year, type, coe, cluster, wid, m (twelve numbers)."""
    kind, tables, doc = table.read(name, data)
    ti, hi, col, header = table.find_header(tables, FIELDS, NEED)
    body = tables[ti][hi + 1:]

    def get(r, f):
        return r[col[f]] if f in col and col[f] < len(r) else None

    def said(v):
        t = table.text(v)
        return None if t is None or t.lower() in EMPTY else re.sub(r"\s+", " ", t)

    eu = table.european([get(r, "m%d" % i) for r in body for i in range(1, 13)])
    seen, order, skipped, twice = {}, [], 0, 0
    for r in body:
        if all(c is None or (isinstance(c, str) and table.clean(c) == "") for c in r):
            continue
        year = _year(get(r, "year"))
        if year is None:
            skipped += 1
            continue
        o = {"year": year, "wid": said(get(r, "wid")) or ""}
        for f in TEXTS:
            o[f] = said(get(r, f)) or NOT_GIVEN
        o["m"] = [max(0, table.number(get(r, "m%d" % i), eu) or 0) for i in range(1, 13)]
        key = (o["year"], o["type"], o["coe"], o["cluster"], o["wid"])
        if key in seen:
            twice += 1
            was = seen[key]
            was["m"] = [a + b for a, b in zip(was["m"], o["m"])]
            continue
        seen[key] = o
        order.append(o)
    if not order:
        raise table.Unreadable("This file has no tickets: no row carries a year.")
    notes = {"kind": kind, "headerRow": hi + 1,
             "columns": [[k, table.clean(header[col[k]])] for k, _, _ in FIELDS if k in col],
             "missing": [k for k, _, _ in FIELDS if k not in col], "skipped": skipped, "twice": twice}
    return order, notes


def build(name, rows):
    dims = {k: [] for k in TEXTS}
    index = {k: {} for k in TEXTS}

    def ix(dim, value):
        if value not in index[dim]:
            index[dim][value] = len(dims[dim])
            dims[dim].append(value)
        return index[dim][value]

    rows = sorted(rows, key=lambda o: (o["year"], o["type"].lower(), o["coe"].lower(), o["cluster"].lower(), o["wid"]))
    out = [[o["year"]] + [ix(k, o[k]) for k in TEXTS] + [o["wid"], [round(v, 2) for v in o["m"]]] for o in rows]
    years = sorted({o["year"] for o in rows})
    last = max([i for o in rows if o["year"] == years[-1] for i, v in enumerate(o["m"]) if v] or [0])
    return {
        "source": {"kind": "file", "name": re.sub(r"\.[^.]+$", "", name), "file": name, "rows": len(out)},
        "years": years, "to": "%d-%02d" % (years[-1], last + 1),
        "dims": dims,
        "cols": ["year"] + list(TEXTS) + ["wid", "m"],
        "rows": out,
    }


def run(src, out=None):
    p = Path(src)
    out = Path(out) if out else DATA / "incidents.json"
    try:
        rows, notes = read(p.name, p.read_bytes())
    except table.Unreadable as e:
        sys.exit("%s: %s" % (p.name, e))
    data = build(p.name, rows)
    write(out, json.dumps(data, separators=(",", ":"), ensure_ascii=False) + "\n")
    if notes["skipped"]:
        print("Left out %d rows without a year" % notes["skipped"])
    if notes["twice"]:
        print("%d rows came twice: their months were added" % notes["twice"])
    if notes["missing"]:
        print("Not in this file: %s" % ", ".join(notes["missing"]))
    print("Wrote %s: %d rows, %d tickets, %s to %s" % (out.relative_to(out.parent.parent), len(data["rows"]),
          sum(sum(r[-1]) for r in data["rows"]), data["years"][0], data["to"]))
