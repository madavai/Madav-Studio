"""Source adapter: the list of change requests, CHRs (a file) -> data/chr.json.

    python3 -m engine ingest chr <list>

<list> is one row per CHR: what it is, where it belongs, who worked on it, the effort in days and in euros, and the day
it was deployed. A spreadsheet workbook, a CSV or any other form engine/ingest/table.py reads; the columns may come under
other names (FIELDS). Every CHR is kept, so the page can go from the year's total to one CHR.

The rules, so that a new file loads without anyone deciding anything:
  * A row without a number (No) is not a CHR: it is left out and counted.
  * A number that comes twice is one CHR: the first row is kept, the others counted.
  * A CHR counts in the month of its deployed date. Without one it is kept, as not deployed yet.
  * An empty cell, "(none)", "NA" or "-" in a text column becomes "Not given".
  * A country written US, U.S. or United States is USA; a name written in capitals (JOSE) is written as a name (Jose).
  * An empty effort is 0.

Standard library only.
"""
import json
import re
import sys
from pathlib import Path

from ..pages import write
from ..paths import DATA
from .. import company
from . import table
from .resources import day

FIELDS = (
    ("no", "the {chr}'s number", ("chr", "chr no", "chr number", "chr id", "number", "id", "{chr}", "{chr} no", "{chr} number", "{chr} id")),
    ("details", "what the {chr} is", ("chr details", "description", "title", "summary", "{chr} details")),
    ("gsc", "the GSC ID", ("gsc id", "gsc")),
    ("region", "the region", ()),
    ("domain", "the domain", ("stream", "area")),
    ("system", "the system", ("application", "platform")),
    ("country", "the country", ()),
    ("consultant", "the consultant", ("functional consultant", "owner")),
    ("developer", "the developer", ("abap", "dev")),
    ("integration", "the integration consultant", ("integration consultant",)),
    ("fbp", "the finance business partner", ("finance business partner", "business partner")),
    ("hfm", "the HFM code", ("hfm code",)),
    ("cc", "the cost centre", ("cost center", "cost centre")),
    ("days", "the effort in days", ("effort days", "effort", "days", "man days")),
    ("eur", "the effort in euros", ("effort eur", "effort €", "effort euro", "cost", "amount")),
    ("date", "the deployed date", ("deployed date", "deployment date", "deployed", "go live", "go live date")),
)
NEED = ("no", "date")
TEXTS = ("region", "domain", "system", "country", "consultant", "developer", "integration", "fbp", "hfm", "cc")
PEOPLE = ("consultant", "developer", "integration", "fbp")
NOT_GIVEN = "Not given"
EMPTY = ("", "(none)", "none", "na", "n/a", "-", "tbd")
USA = ("us", "u.s.", "u.s", "usa", "u.s.a.", "united states", "united states of america")


def read(name, data):
    """A list's bytes -> (CHRs, notes). One dict per CHR, with the keys of FIELDS."""
    kind, tables, doc = table.read(name, data)
    ti, hi, col, header = table.find_header(tables, FIELDS, NEED)
    if "eur" not in col:                                     # "Effort(€)": the currency is all that tells it from the days
        for i, c in enumerate(header):
            if isinstance(c, str) and table.currency_of(c) and i not in col.values():
                col["eur"] = i
                break
    if "days" in col and "eur" in col and col["days"] == col["eur"]:
        del col["eur"]
    body = tables[ti][hi + 1:]

    def get(r, f):
        return r[col[f]] if f in col and col[f] < len(r) else None

    def said(v):
        t = table.text(v)
        return None if t is None or t.lower() in EMPTY else re.sub(r"\s+", " ", t)

    dayfirst = table.day_first([get(r, "date") for r in body])
    eu = table.european([get(r, f) for r in body for f in ("days", "eur")])
    out, seen, skipped, twice = [], set(), 0, 0
    for r in body:
        if all(c is None or (isinstance(c, str) and table.clean(c) == "") for c in r):
            continue
        no = said(get(r, "no"))
        if not no:
            skipped += 1
            continue
        if no in seen:
            twice += 1
            continue
        seen.add(no)
        o = {"no": no, "details": said(get(r, "details")) or "", "gsc": said(get(r, "gsc")) or ""}
        for f in TEXTS:
            t = said(get(r, f)) or NOT_GIVEN
            if f == "country" and t.lower() in USA:
                t = "USA"
            if f in PEOPLE and t.isupper() and len(t) > 3:
                t = t.title()
            o[f] = t
        o["days"] = table.number(get(r, "days"), eu) or 0
        o["eur"] = table.number(get(r, "eur"), eu) or 0
        o["date"] = day(get(r, "date"), dayfirst)
        out.append(o)
    if not out:
        raise table.Unreadable(company.words("This file has no {chr+}: no row carries a number."))
    notes = {"kind": kind, "headerRow": hi + 1,
             "columns": [[k, table.clean(header[col[k]])] for k, _, _ in FIELDS if k in col],
             "missing": [k for k, _, _ in FIELDS if k not in col], "skipped": skipped, "twice": twice,
             "currency": table.currency_of(header[col["eur"]]) if "eur" in col else None}
    return out, notes


def _order(no):
    m = re.search(r"(\d+)\s*$", no)
    return (re.sub(r"\d+\s*$", "", no).lower(), int(m.group(1)) if m else 0, no)


def build(name, chrs, currency=None):
    dims = {k: [] for k in TEXTS}
    index = {k: {} for k in TEXTS}

    def ix(dim, value):
        if value not in index[dim]:
            index[dim][value] = len(dims[dim])
            dims[dim].append(value)
        return index[dim][value]

    chrs = sorted(chrs, key=lambda o: (o["date"] or "9999", _order(o["no"])))
    rows = [[o["no"], o["details"], o["gsc"]] + [ix(k, o[k]) for k in TEXTS] + [round(o["days"], 2), round(o["eur"], 2), o["date"]] for o in chrs]
    dates = [o["date"] for o in chrs if o["date"]]
    source = {"kind": "file", "name": re.sub(r"\.[^.]+$", "", name), "file": name, "chrs": len(rows)}
    if currency:                                             # what the effort's column names ("Effort(€)"); none: the company's
        source["currency"] = currency
    return {
        "source": source,
        "from": min(dates)[:7] if dates else "", "to": max(dates)[:7] if dates else "",
        "dims": dims,
        "cols": ["no", "details", "gsc"] + list(TEXTS) + ["days", "eur", "date"],
        "rows": rows,
    }


def run(src, out=None):
    p = Path(src)
    out = Path(out) if out else DATA / "chr.json"
    try:
        chrs, notes = read(p.name, p.read_bytes())
    except table.Unreadable as e:
        sys.exit("%s: %s" % (p.name, e))
    data = build(p.name, chrs, notes["currency"])
    write(out, json.dumps(data, separators=(",", ":"), ensure_ascii=False) + "\n")
    if notes["skipped"]:
        print("Left out %d rows without a number" % notes["skipped"])
    if notes["twice"]:
        print("%d numbers came twice: the first row kept for each" % notes["twice"])
    if notes["missing"]:
        print("Not in this file: %s" % ", ".join(notes["missing"]))
    print("Wrote %s: %d CHRs, deployed %s to %s" % (out.relative_to(out.parent.parent), len(data["rows"]), data["from"], data["to"]))
