"""Reading a table out of whatever file a person hands over, without anyone having to tidy it first.

A source adapter (chargeback today; projects, people and KPIs later) says which columns it wants and under which
names they may come; this module finds them. It accepts:

  * the stand-alone HTML page with its rows inside, a JSON file (columns and rows, or a list of records),
    a spreadsheet workbook (.xlsx), a text file with commas, semicolons, tabs or bars, and an HTML table
    (which is what many tools write when they "export to spreadsheet");
  * UTF-8, UTF-16 and Windows-1252 text, with or without a byte order mark;
  * headers written any way (Period, period, "Posting Period", AmountBase, "Amount (EUR)"), in any order, with other
    columns beside them, and with title lines above the header;
  * numbers written 1,234.50 or 1.234,50 or 1 234,50, with a currency sign, in brackets or with a trailing minus;
  * months written 2026-09, 2026/9, 202609, 09/2026, 15.09.2026, Sep 2026, 1 September 2026, a spreadsheet date number,
    or as a year column and a month column.

A file is refused only when it truly cannot be used, with a message that says why.

KEEP IN STEP: templates/ingest.js reads an uploaded file in the page by these same rules, function by function. The
tests and the browser check feed both the same untidy files (tests/messy.py) and compare the results. Characters are
therefore named one by one here (no "\\s", no "\\d"): the two languages do not agree on what those mean.
Standard library only.
"""
import datetime
import json
import math
import re
import zipfile
import io


class Unreadable(ValueError):
    """The file cannot be used. The message is written for the person who chose it."""


# ---------------------------------------------------------------- text
ODD_SPACES = re.compile("[\u00a0\u202f\u2007\u2009]")
UNSEEN = re.compile("[\ufeff\u200b]")
ENDS = re.compile("^[ \t\r\n]+|[ \t\r\n]+$")


def clean(s):
    """A text without the spaces around it; odd spaces (no-break, thin) count as spaces, a new line in it is one mark (step XH2)."""
    return ENDS.sub("", ODD_SPACES.sub(" ", UNSEEN.sub("", s))).replace("\r\n", "\n").replace("\r", "\n")


EMPTY = ("", "null", "none", "n/a", "nan", "-", "#n/a", "#null!", "#div/0!", "#value!", "#ref!", "#name?", "#num!", "#getting_data", "#spill!", "#calc!", "#error!", "#cycle!")


def text(v):
    """A cell as text, or None when it holds nothing."""
    if v is None:
        return None
    if v is True or v is False:
        return "TRUE" if v else "FALSE"
    if isinstance(v, (int, float)):
        if v != v or v in (float("inf"), float("-inf")):
            return None
        return str(int(v)) if v == math.floor(v) and abs(v) < 1e21 else repr(v)
    if not isinstance(v, str):
        return None
    s = clean(v)
    return None if s.lower() in EMPTY else s


CP1252 = {}
for _i in range(0x80, 0xA0):
    try:
        CP1252[_i] = bytes([_i]).decode("cp1252")
    except UnicodeDecodeError:
        pass


def decode(b):
    """The bytes of a text file as text: UTF-8, UTF-16 (with or without its mark) or, failing those, Windows-1252."""
    if b[:3] == b"\xef\xbb\xbf":
        return b[3:].decode("utf-8", "replace")
    if b[:2] == b"\xff\xfe":
        return b[2:].decode("utf-16-le", "replace")
    if b[:2] == b"\xfe\xff":
        return b[2:].decode("utf-16-be", "replace")
    head = b[:2000]
    if len(head) >= 4:
        odd, even = head[1::2].count(0), head[0::2].count(0)
        if odd * 10 > len(head) * 3 and even * 10 < len(head):
            return b.decode("utf-16-le", "replace")
        if even * 10 > len(head) * 3 and odd * 10 < len(head):
            return b.decode("utf-16-be", "replace")
    try:
        return b.decode("utf-8")
    except UnicodeDecodeError:
        return b.decode("latin-1").translate(CP1252)


NAMED = {"amp": "&", "lt": "<", "gt": ">", "quot": '"', "apos": "'", "nbsp": " "}
ENTITY = re.compile("&(#[xX][0-9a-fA-F]+|#[0-9]+|[a-zA-Z]+);")


def _entity(m):
    e = m.group(1)
    if e[0] != "#":
        return NAMED.get(e, m.group(0))
    n = int(e[2:], 16) if e[1] in "xX" else int(e[1:])
    return chr(n) if 0 < n <= 0x10FFFF and not 0xD800 <= n <= 0xDFFF else m.group(0)


def entities(s):
    return ENTITY.sub(_entity, s) if "&" in s else s


# ---------------------------------------------------------------- the kinds of file
def delimiter(source):
    """Comma, semicolon, tab or bar: whichever the first lines use most outside quotes."""
    lines = []
    for line in re.split("\r\n|\r|\n", source[:20000]):
        if clean(line) != "":
            lines.append(line)
            if len(lines) == 20:
                break
    best, top = ",", 0
    for d in (",", ";", "\t", "|"):
        n = 0
        for line in lines:
            q = False
            for c in line:
                if c == '"':
                    q = not q
                elif c == d and not q:
                    n += 1
        if n > top:
            best, top = d, n
    return best


def delimited(source, d):
    """The rows of a delimited text. Quotes may hold the delimiter, line breaks and doubled quotes."""
    if '"' not in source:                                  # the same result, much faster
        return [line.split(d) for line in re.split("\r\n|\r|\n", source) if line != ""]
    rows, row, cell, q, i, n = [], [], [], False, 0, len(source)

    def end_row():
        row.append("".join(cell))
        del cell[:]
        if len(row) > 1 or row[0] != "":
            rows.append(list(row))
        del row[:]

    while i < n:
        c = source[i]
        if q:
            if c == '"':
                if i + 1 < n and source[i + 1] == '"':
                    cell.append('"')
                    i += 1
                else:
                    q = False
            else:
                cell.append(c)
        elif c == '"':
            q = True
        elif c == d:
            row.append("".join(cell))
            del cell[:]
        elif c == "\n" or c == "\r":
            if c == "\r" and i + 1 < n and source[i + 1] == "\n":
                i += 1
            end_row()
        else:
            cell.append(c)
        i += 1
    end_row()
    return rows


TR = re.compile(r"<tr\b[^>]*>([\s\S]*?)</tr>", re.I)
TD = re.compile(r"<t[dh]\b[^>]*>([\s\S]*?)</t[dh]>", re.I)
TAG = re.compile(r"<[^>]*>")


def html_table(source):
    return [[entities(TAG.sub("", c)) for c in TD.findall(r)] for r in TR.findall(source)]


SI = re.compile(r"<(?:[a-zA-Z0-9]+:)?si\b[^>]*?(?:/>|>([\s\S]*?)</(?:[a-zA-Z0-9]+:)?si>)")
RPH = re.compile(r"<(?:[a-zA-Z0-9]+:)?rPh\b[\s\S]*?</(?:[a-zA-Z0-9]+:)?rPh>")
T = re.compile(r"<(?:[a-zA-Z0-9]+:)?t\b[^>]*>([\s\S]*?)</(?:[a-zA-Z0-9]+:)?t>")
ROW = re.compile(r"<(?:[a-zA-Z0-9]+:)?row\b[^>]*?(?:/>|>([\s\S]*?)</(?:[a-zA-Z0-9]+:)?row>)")
CELL = re.compile(r"<(?:[a-zA-Z0-9]+:)?c\b([^>]*?)(?:/>|>([\s\S]*?)</(?:[a-zA-Z0-9]+:)?c>)")
V = re.compile(r"<(?:[a-zA-Z0-9]+:)?v\b[^>]*>([\s\S]*?)</(?:[a-zA-Z0-9]+:)?v>")
REF = re.compile(r'\br="([A-Z]+)[0-9]+"')
STYLE = re.compile(r'\bs="([0-9]+)"')
KIND = re.compile(r'\bt="([a-zA-Z]+)"')
PLAIN = re.compile(r"^-?[0-9]*\.?[0-9]+([eE][-+]?[0-9]+)?$")
SHEET = re.compile(r"^xl/worksheets/sheet([0-9]+)\.xml$")


# ---- what a workbook's number format says a cell is (step IN2, decision 9784; the twin of `formatKind`, `formats` and `formatted` in
# templates/ingest.js, where the kinds are told)
def format_kind(code):
    c = re.sub(r'"[^"]*"|\\.|_.|\*.', "", code).split(";")[0].lower()
    if re.search(r"\[(h+|m+|s+)\]", c):
        return "dur"
    c = re.sub(r"\[[^\]]*\]", "", c).strip()
    if re.match(r"^0{2,}$", c):
        return "zero %d" % len(c)
    c = re.sub(r"am/pm|a/p", "h", c)
    c = re.sub(r"a{3,}", "d", c)
    c = re.sub(r"(s)\.0+", r"\1", c)
    c = re.sub(r"(d)t(h)", r"\1 \2", c)
    if re.search(r"[0#?@]", c) or re.search(r"[a-z]", re.sub(r"[ymdhsgeb]", "", c)):
        return ""
    c = re.sub(r"(h[^a-z]*)m+", r"\1", c)
    c = re.sub(r"m+([^a-z]*s)", r"\1", c)
    hour = re.search(r"[hs]", c)
    if "d" in c:
        return "day time" if hour else "day"
    return "month" if "m" in c else "year" if re.search(r"[yegb]", c) else "time" if hour else ""


def format_of(n):
    if n == 17:
        return "month"
    if n == 22:
        return "day time"
    if 14 <= n <= 16 or 27 <= n <= 31 or 34 <= n <= 36 or 50 <= n <= 58:
        return "day"
    return "time" if 18 <= n <= 21 or n in (32, 33, 45, 47) else "dur" if n == 46 else ""


def _attr(tag, k):
    m = re.search(r"[ \t\r\n]" + k + '="([^"]*)"', tag)
    return entities(m.group(1)) if m else ""


def _part(tag, xml):
    m = re.search(r"<(?:[a-zA-Z0-9]+:)?" + tag + r"\b[^>]*>([\s\S]*?)</(?:[a-zA-Z0-9]+:)?" + tag + ">", xml)
    return m.group(1) if m else ""


def formats(styles, wb):
    """What each style of a workbook says a figure is, and whether its days are counted from 1904."""
    own = {_attr(t, "numFmtId"): format_kind(_attr(t, "formatCode")) for t in re.findall(r"<(?:[a-zA-Z0-9]+:)?numFmt\b[^>]*>", _part("numFmts", styles))}
    ids = [_attr(t, "numFmtId") for t in re.findall(r"<(?:[a-zA-Z0-9]+:)?xf\b[^>]*>", _part("cellXfs", styles))]
    of = [own[i] if i in own else format_of(int(i)) if re.match("^[0-9]+$", i) else "" for i in ids]
    return of, bool(re.search(r'<(?:[a-zA-Z0-9]+:)?workbookPr\b[^>]*[ \t\r\n]date1904="(1|true)"', wb))


def formatted(v, kind, late):
    if not kind or kind in ("time", "dur"):
        return v
    if kind.startswith("zero"):
        return v if v < 0 or v != math.floor(v) or v > 1e15 else str(int(v)).zfill(int(kind[5:]))
    whole = math.floor(v)
    secs = int(math.floor((v - whole) * 86400 + 0.5)) if kind == "day time" else 0
    n = int(whole) + (1462 if late else 0) + (1 if secs == 86400 else 0)
    if secs == 86400:
        secs = 0
    if v < (0 if late else 1) or n > 73415:
        return v
    if n < 60:
        n += 1
    d = (datetime.date(1899, 12, 30) + datetime.timedelta(days=n)).isoformat()
    if kind == "year":
        return float(d[:4])
    if kind == "month":
        return d[:7]
    if kind == "day":
        return d
    return d + " %02d:%02d" % (secs // 3600, secs // 60 % 60) + (":%02d" % (secs % 60) if secs % 60 else "")


def _strings(xml):
    return [entities("".join(T.findall(RPH.sub("", m.group(1) or "")))) for m in SI.finditer(xml)]


def _sheet(xml, shared, of=(), late=False):
    rows = []
    for r in ROW.finditer(xml):
        row, at = [], 0
        for c in CELL.finditer(r.group(1) or ""):
            attrs, inner = c.group(1), c.group(2) or ""
            ref = REF.search(attrs)
            if ref:
                at = 0
                for ch in ref.group(1):
                    at = at * 26 + ord(ch) - 64
                at -= 1
            kind = KIND.search(attrs)
            kind = kind.group(1) if kind else "n"
            v = V.search(inner)
            raw = v.group(1) if v else None
            if kind == "inlineStr":
                value = entities("".join(T.findall(RPH.sub("", inner))))
            elif raw is None:
                value = None
            elif kind == "e":
                value = entities(raw)      # an error as the file shows it: no figure and no name (EMPTY)
            elif kind == "s":
                value = shared[int(raw)] if re.match("^[0-9]+$", raw) and int(raw) < len(shared) else None
            elif kind == "b":
                value = raw == "1"
            elif kind in ("str", "d"):
                value = entities(raw)
            else:
                value = float(raw) if PLAIN.match(raw) else None
                if of and value is not None:
                    style = STYLE.search(attrs)
                    style = int(style.group(1)) if style else 0
                    value = formatted(value, of[style] if style < len(of) else "", late)
            if at < 16384:
                while len(row) < at:
                    row.append(None)
                row.append(value)
            at += 1
        rows.append(row)
    return rows


UNPACKED = 1500000000


def workbook(b):
    """Every sheet of a spreadsheet workbook, in the order of their numbers, as rows of cells."""
    try:
        z = zipfile.ZipFile(io.BytesIO(b))
        names = sorted((n for n in z.namelist() if SHEET.match(n)), key=lambda n: int(SHEET.match(n).group(1)))
        if not names:
            raise Unreadable("This file is not an Excel workbook (.xlsx): no sheet was found in it.")
        # what the workbook says it holds once unpacked is weighed before a byte is unpacked (step SEC, S12.11): a small file
        # that would unpack into gigabytes is refused in words
        if sum(i.file_size for i in z.infolist() if SHEET.match(i.filename) or i.filename == "xl/sharedStrings.xml") > UNPACKED:
            raise Unreadable("This workbook holds more than %d MB once opened, which is more than is read." % (UNPACKED // 1000000))
        shared = _strings(z.read("xl/sharedStrings.xml").decode("utf-8", "replace")) if "xl/sharedStrings.xml" in z.namelist() else []
        part = lambda n: z.read(n).decode("utf-8", "replace") if n in z.namelist() else ""
        of, late = formats(part("xl/styles.xml"), part("xl/workbook.xml"))
        return [_sheet(z.read(n).decode("utf-8", "replace"), shared, of, late) for n in names]
    except Unreadable:
        raise
    except Exception:
        raise Unreadable("This Excel file could not be opened. If it is protected with a password, save a copy without one.")


SED = re.compile(r'<script type="application/json" id="sed-data">([\s\S]*?)</script>')
LISTS = ("rows", "data", "records", "items", "lines")
BAD_JSON = "This JSON file could not be read: it is not complete or not valid."


def _records(doc):
    """A JSON document as one table: columns and rows as they are, or a list of records laid out under their keys."""
    rows = None
    if isinstance(doc, dict) and isinstance(doc.get("cols"), list) and isinstance(doc.get("rows"), list):
        return [list(doc["cols"])] + [r for r in doc["rows"] if isinstance(r, list)]
    if isinstance(doc, list):
        rows = doc
    elif isinstance(doc, dict):
        for k in LISTS:
            if isinstance(doc.get(k), list):
                rows = doc[k]
                break
    if rows is None:
        raise Unreadable("This file does not have the shape of an export: its columns and rows were not found.")
    if rows and all(isinstance(r, list) for r in rows):
        return rows
    keys, seen = [], set()
    for r in rows:
        if isinstance(r, dict):
            for k in r:
                if k not in seen:
                    seen.add(k)
                    keys.append(k)
    return [keys] + [[r.get(k) for k in keys] for r in rows if isinstance(r, dict)]


# another program's workbook, or one of an older kind: what helps is said (step IN2, D106)
OTHER = "This kind of workbook cannot be read here. Save it as .xlsx and bring it in again."


def read(name, b):
    """A file's bytes -> (kind, tables, doc): the tables found in it (rows of cells: text, number, True/False or None)
    and, for a JSON document, the document itself (it may say what it is and when it was written)."""
    if len(b) == 0:
        raise Unreadable("This file is empty.")
    if b[:2] == b"PK" and b"opendocument" in b[30:90]:
        raise Unreadable(OTHER)
    if b[:2] == b"PK":
        return "xlsx", workbook(b), {}
    if b[:8] == b"\xd0\xcf\x11\xe0\xa1\xb1\x1a\xe1":
        if "EncryptedPackage".encode("utf-16-le") in b:
            raise Unreadable("This file is locked with a password. Open it, save it without one, and bring it in again.")
        raise Unreadable(OTHER)
    if b[:4] == b"%PDF":
        raise Unreadable("This is a PDF. Choose the export as Excel, CSV, HTML or JSON.")
    source = decode(b)
    m = SED.search(source)
    if m:
        try:
            doc = json.loads(m.group(1))
        except ValueError:
            raise Unreadable("The data inside this HTML file could not be read: it is not complete.")
        return "page", [_records(doc)], doc if isinstance(doc, dict) else {}
    start = clean(source[:200])[:1]
    if start in ("{", "["):
        try:
            doc = json.loads(source)
        except ValueError:
            doc = None
            if name.lower().endswith(".json"):
                raise Unreadable(BAD_JSON)
        if doc is not None:
            return "json", [_records(doc)], doc if isinstance(doc, dict) else {}
    elif name.lower().endswith(".json"):
        raise Unreadable(BAD_JSON)
    if re.search(r"<table\b", source, re.I):
        return "table", [html_table(source)], {}
    if re.search(r"<html\b|<!doctype", source[:2000], re.I):
        raise Unreadable("No data was found inside this HTML file. It should be the page as exported, or hold a table.")
    return "text", [delimited(source, delimiter(source))], {}


# ---------------------------------------------------------------- finding the columns
BRACKETS = re.compile(r"\([^)]*\)|\[[^\]]*\]")
NOT_NAME = re.compile("[^a-z0-9]+")


def squeeze(s):
    return NOT_NAME.sub("", s.lower())


TERM = re.compile(r"\{(_?)([A-Za-z]+)\}")


def termed(fields):
    """The company's own words in a reader's columns (engine/company.py, TERMS): a name written "{coe}" in a field's list stands
    for every form the company gives that word (one and many, in English, French and Spanish; "{chr} number" for the one in each
    language), and "the {coe}" in what a field
    is says the company's word. The same rule stands in templates/ingest.js (termed): change the two together."""
    from .. import company
    t = company.settings().get("terms") or company.terms(None)
    out = []
    for k, what, names in fields:
        more = []
        for n in names:
            if "{" not in n:
                more.append(n)
                continue
            for lang in ("en", "fr", "es"):
                for x in (n, TERM.sub(r"{\1\2+}", n)) if TERM.fullmatch(n) else (n,):      # a word alone: also its plural
                    w = company.words(x, lang, t).lower()
                    if w not in more:
                        more.append(w)
        out.append((k, company.words(what, "en", t), tuple(more)))
    return tuple(out)


def find_header(tables, fields, need):
    """Where the table starts. `fields` is ((key, what it is, other names), ...); `need` the keys that must be there.
    Looks through the first rows of each table for the first one that names every needed column.
    Returns (table number, row number, {key: column}, the header's cells)."""
    fields = termed(fields)
    exact = {squeeze(k): k for k, _, _ in fields}
    other = {}                                              # another name -> (key, its place in the key's list: an earlier name is preferred)
    for k, _, names in fields:
        for n, nm in enumerate(names):
            other.setdefault(squeeze(nm), (k, n))
    best = None                                             # the row that came closest, for the message
    for ti, table in enumerate(tables):
        for ri, row in enumerate(table[:50]):
            col, sure, shown, rank = {}, set(), [], {}
            for ci, cell in enumerate(row):
                if not isinstance(cell, str):
                    continue
                label = clean(cell)
                if label != "":
                    shown.append(label)
                for s in (squeeze(label), squeeze(BRACKETS.sub("", label))):
                    if s in exact:
                        if exact[s] not in sure:
                            col[exact[s]] = ci
                            sure.add(exact[s])
                        break
                    if s in other:
                        k, n = other[s]
                        if k not in sure and (k not in col or n < rank[k]):      # "CB in EUR" before "Cost", wherever they stand
                            col[k], rank[k] = ci, n
                        break
            if all(k in col for k in need):
                return ti, ri, col, row
            if shown and (best is None or len(col) > best[0]):
                best = (len(col), shown, col)
    if best is None:
        raise Unreadable("This file has no lines.")
    for k, what, names in fields:
        if k in need and k not in best[2]:
            raise Unreadable("The column with %s was not found. It can be called: %s. The columns of this file are: %s."
                             % (what, ", ".join((k,) + tuple(names)), ", ".join(best[1][:40])))
    raise Unreadable("This file has no lines.")


# ---------------------------------------------------------------- currencies
# The currency a column's name says, or None: a three-letter code standing as a word ("CB in EUR", "Amount (USD)"), "euro" or
# "euros", or a sign ("Effort(€)"). The same rule stands in templates/ingest.js (currencyOf): change the two together.
CODES = ("EUR", "USD", "GBP", "JPY", "CNY", "INR", "KRW", "BRL", "CAD", "AUD", "MXN", "NZD", "HKD", "ILS", "VND", "PHP", "TWD",
         "CHF", "SEK", "NOK", "DKK", "PLN", "CZK", "HUF", "ZAR", "SGD", "TRY", "AED", "SAR", "IDR", "THB", "MYR", "EGP", "NGN")
SIGNED = (("\u20ac", "EUR"), ("\u00a3", "GBP"), ("\u20b9", "INR"), ("\u00a5", "JPY"), ("\u20a9", "KRW"), ("\u20aa", "ILS"),
          ("\u20ab", "VND"), ("\u20b1", "PHP"), ("$", "USD"))


def currency_of(header):
    if not isinstance(header, str):
        return None
    t = header.upper()
    if re.search(r"(?<![A-Z])EUROS?(?![A-Z])", t):
        return "EUR"
    for c in CODES:
        if re.search(r"(?<![A-Z])" + c + r"(?![A-Z])", t):
            return c
    for s, c in SIGNED:
        if s in header:
            return c
    return None


# ---------------------------------------------------------------- numbers
SIGNS = re.compile("[A-Za-z\u00c0-\u024f\u20ac$\u00a3\u00a5\u20b9' ]")
EXPONENT = re.compile(r"^[-+]?[0-9]*\.?[0-9]+[eE][-+]?[0-9]+$")
DIGITS = re.compile("^[0-9.,]*[0-9][0-9.,]*$")
BROKEN = re.compile("[0-9][^0-9A-Za-z]*[A-Za-z][^0-9]*[0-9]")      # letters between two groups of digits ("1 Jan 2026", "12 of 30"): no figure (step IN1)
APART = re.compile("[0-9][.,]? +(?!(?:[0-9]{2} )*[0-9]{3}(?![0-9]))[0-9]")      # beside a word, a space that parts no thousands ("Week 3 2026", "Jan 5, 2026"): none either
LETTER = re.compile("[A-Za-z]")
COIN = re.compile("^(?:" + "|".join(CODES) + "|EUROS?|RS\\.?|[A-Z]{1,3}[$\u00a3\u00a5])[ .:]*[-+(]?[ .]*$", re.I)
WORDED = re.compile("^[-+' ]*([A-Za-z\u00c0-\u024f][^0-9]*)[0-9]")
# a month's own name or its usual abbreviation, whole ("12 marks" names none): beside one figure it is a day or a month, no figure ("1 Jan", "Feb 2")
NAMES = ("(jan|janv|january|janvier|januar|feb|fev|f\u00e9v|fevr|f\u00e9vr|february|fevrier|f\u00e9vrier|februar|mar|m\u00e4r|march|mars|m\u00e4rz|apr|avr|april|avril|may|mai|jun|june|juin|juni"
         "|jul|july|juil|juillet|juli|aug|august|aou|ao\u00fb|aout|ao\u00fbt|sep|sept|september|septembre|oct|okt|october|octobre|oktober|nov|november|novembre|dec|d\u00e9c|dez|december|decembre|d\u00e9cembre|dezember)")
DAYED = re.compile("^(?:(?:[0-9]{1,2}(?:st|nd|rd|th|er|\\.)?|[0-9]{4})[ \\-]*" + NAMES + "\\.?|" + NAMES + "\\.?[ \\-]*(?:[0-9]{1,2}(?:st|nd|rd|th)?|[0-9]{4}))$", re.I)

# a day written with full stops ("31.12.2025", "2026.1.5"): its groups are no thousands, so it is no figure under any heading (step SV1; "1.234,50" stays one)
DOTTED = re.compile(r"^(?:[0-9]{1,2}\.[0-9]{1,2}\.(?:[0-9]{4}|[0-9]{2})|[0-9]{4}\.[0-9]{1,2}\.[0-9]{1,2})(?:[ T].*)?$")
PADDED = re.compile("^0[0-9]")


def padded(v):
    """Whether a value begins with a nought and another digit ("00012"): it names a thing (a SKU, an invoice, an order), so a column
    that holds one is no figure, whatever its heading (step SV1). The same rule stands in templates/ingest.js (padded): change the
    two together."""
    return isinstance(v, str) and bool(PADDED.match(clean(v)))


def _parts(s):
    """A written number as (negative, digits with their dots and commas), or None when it is not a number."""
    s = clean(s).replace("\u2212", "-")
    if EXPONENT.match(s) or BROKEN.search(s) or DAYED.match(s) or DOTTED.match(s) or APART.search(s) or (s[:1] == "+" and len(re.sub("[^0-9]", "", s)) >= 10 and not re.search("[.,]", s)) or re.match("^[-+]?[0-9]{16,}$", s):      # "+49 170 1234567": its groups are no thousands, so it is a phone number (step SV1)
        return None
    neg = False
    if s[:1] == "(" and s[-1:] == ")":
        neg, s = True, s[1:-1]
    m = WORDED.match(s)
    if m:      # "Item 2", "Q1": a word before the digits names a thing, unless it is money (step SV1); "Rs. 5" is 5, never .5
        if not COIN.match(m.group(1).strip()):
            return None
        s = s.replace(m.group(1), re.sub("[A-Za-z. :]", "", m.group(1)), 1)
    s = SIGNS.sub("", s)
    if s[:1] == "-":
        neg, s = not neg, s[1:]
    elif s[:1] == "+":
        s = s[1:]
    elif s[-1:] == "-":
        neg, s = True, s[:-1]
    return (neg, s) if DIGITS.match(s) and _in_threes(s) else None


def _in_threes(b):
    """Several dots or commas part thousands, or it is no figure ("1.2.3")."""
    d, c = b.count("."), b.count(",")
    if d < 2 and c < 2:
        return True
    w = b[:max(b.rfind("."), b.rfind(","))] if d and c else b
    return bool(re.match(r"^[0-9]{1,3}(?:\.[0-9]{3})+$", w) or re.match(r"^[0-9]{1,3}(?:,[0-9]{2,3})*,[0-9]{3}$", w))


def _style(body):
    """'eu' when the comma is plainly the decimal sign, 'en' when the dot plainly is, None when it could be either."""
    dots, commas = body.count("."), body.count(",")
    if dots and commas:
        return "eu" if body.rfind(",") > body.rfind(".") else "en"
    if not dots and not commas:
        return None
    sep, many = (",", commas) if commas else (".", dots)
    mine, theirs = ("eu", "en") if commas else ("en", "eu")
    if many > 1:
        return theirs                                       # 1,234,567: the sign groups thousands
    before, after = body.split(sep)
    if len(after) != 3 or before in ("", "0") or len(before) > 3:
        return mine
    return None                                             # 1,234 or 1.234


def european(values):
    """Whether a column of written numbers uses the comma as its decimal sign."""
    eu = en = False
    for v in values:
        if isinstance(v, str):
            p = _parts(v)
            st = _style(p[1]) if p else None
            eu, en = eu or st == "eu", en or st == "en"
    return eu and not en


def number(v, eu):
    if v is None or v is True or v is False:
        return None
    if isinstance(v, (int, float)):
        return None if v != v or v in (float("inf"), float("-inf")) else v
    if not isinstance(v, str):
        return None
    s = clean(v)
    if EXPONENT.match(s):
        return float(s)
    p = _parts(s)
    if not p:
        return None
    st = _style(p[1]) or ("eu" if eu else "en")
    body = p[1].replace(".", "").replace(",", ".") if st == "eu" else p[1].replace(",", "")
    if not PLAIN.match(body):
        return None
    return -float(body) if p[0] else float(body)


# ---------------------------------------------------------------- months
MONTHS = {"jan": 1, "janv": 1, "feb": 2, "fev": 2, "f\u00e9v": 2, "mar": 3, "m\u00e4r": 3, "apr": 4, "avr": 4, "may": 5, "mai": 5,
          "jun": 6, "juin": 6, "juni": 6, "jul": 7, "juil": 7, "juli": 7, "aug": 8, "aou": 8, "ao\u00fb": 8, "sep": 9,
          "oct": 10, "okt": 10, "nov": 11, "dec": 12, "d\u00e9c": 12, "dez": 12}
WORD = "([^0-9 \\-/.,']+)"
P_YM = re.compile("^([0-9]{4})[-/._ ]([0-9]{1,2})$")
P_YMD = re.compile("^([0-9]{4})[-/.]([0-9]{1,2})[-/.]([0-9]{1,2})(?:[ T].*)?$")
P_MY = re.compile("^([0-9]{1,2})[-/._ ]([0-9]{4})$")
P_DMY = re.compile("^([0-9]{1,2})[-/.]([0-9]{1,2})[-/.]([0-9]{4}|[0-9]{2})(?:[ T].*)?$")
P_NAME_Y = re.compile("^" + WORD + "\\.?[ \\-/.,']*([0-9]{4}|[0-9]{2})$")
P_Y_NAME = re.compile("^([0-9]{4})[ \\-/.,]*" + WORD + "\\.?$")
P_D_NAME_Y = re.compile("^([0-9]{1,2})[ \\-/.,]*" + WORD + "\\.?[ \\-/.,']*([0-9]{4}|[0-9]{2})(?:[ T].*)?$")
P_NAME = re.compile("^" + WORD + "\\.?$")
P_NAME_D_Y = re.compile("^" + NAMES + "\\.? *([0-9]{1,2})(?:st|nd|rd|th)?,? +([0-9]{4})(?:[ T].*)?$", re.I)
P_INT = re.compile("^[0-9]+$")


def _named(word):
    w = word.lower()
    return MONTHS.get(w) or MONTHS.get(w[:4]) or MONTHS.get(w[:3])


def _ym(y, m):
    y = int(y)
    if y < 100:
        y += 2000
    return "%04d-%02d" % (y, m) if m and 1900 <= y <= 2100 and 1 <= m <= 12 else None


def _year(v):
    if isinstance(v, str):
        v = re.sub(r"\.0+$", "", clean(v))                  # "2026.0", as a sheet saved as text writes a year
        v = int(v) if P_INT.match(v) and len(v) <= 4 else None
    if v is None or v is True or v is False or v != math.floor(v):
        return None
    v = int(v)
    return v if 1900 <= v <= 2100 else v + 2000 if 0 <= v < 100 else None


def _serial(n):
    """A spreadsheet date number as year and month (days since 30 December 1899)."""
    z = n - 25569 + 719468
    era = z // 146097
    doe = z - era * 146097
    yoe = (doe - doe // 1460 + doe // 36524 - doe // 146096) // 365
    doy = doe - (365 * yoe + yoe // 4 - yoe // 100)
    mp = (5 * doy + 2) // 153
    m = mp + 3 if mp < 10 else mp - 9
    return yoe + era * 400 + (1 if m <= 2 else 0), m


def _count(n, whole, year):
    if whole and 190001 <= n <= 210012:
        return _ym(n // 100, n % 100)
    if whole and 19000101 <= n <= 21001231:
        return _ym(n // 10000, n // 100 % 100)
    if 20000 <= n <= 80000:
        return _ym(*_serial(n))
    if whole and 1 <= n <= 12 and year is not None:
        return _ym(year, n)
    return None


def day_first(values):
    """How a column writes 03/04/2026: True for day first, False for month first, None when no date is written that way.
    A part above 12 settles it; failing that, full stops (05.01.2026 has the day first: step RD1); failing that, the part that is the same on every line is the day; failing that, day first."""
    first, second, stops = set(), set(), False
    for v in values:
        m = P_DMY.match(clean(v)) if isinstance(v, str) else None
        if m:
            stops = stops or clean(v)[len(m.group(1))] == "."
            first.add(int(m.group(1)))
            second.add(int(m.group(2)))
    if not first:
        return None
    if max(first) > 12:
        return True
    if max(second) > 12:
        return False
    if stops:
        return True
    if len(second) == 1 and len(first) > 1:
        return False
    return True


def month(v, year, dayfirst):
    """A cell as "YYYY-MM", or None when no month can be read from it. `year` is the cell of a separate year column."""
    if v is None or v is True or v is False:
        return None
    year = _year(year)
    if isinstance(v, (int, float)):
        if v != v or v in (float("inf"), float("-inf")):
            return None
        return _count(int(math.floor(v)), v == math.floor(v), year)
    if not isinstance(v, str):
        return None
    s = clean(v)
    if P_INT.match(s):
        return _count(int(s), True, year) if len(s) <= 8 else None
    m = P_YM.match(s) or P_YMD.match(s)
    if m:
        return _ym(m.group(1), int(m.group(2)))
    m = P_MY.match(s)
    if m:
        return _ym(m.group(2), int(m.group(1)))
    m = P_DMY.match(s)
    if m:
        return _ym(m.group(3), int(m.group(2 if dayfirst is not False else 1)))
    m = P_NAME_Y.match(s)
    if m:
        return _ym(m.group(2), _named(m.group(1)))
    m = P_Y_NAME.match(s)
    if m:
        return _ym(m.group(1), _named(m.group(2)))
    m = P_D_NAME_Y.match(s)
    if m:
        return _ym(m.group(3), _named(m.group(2)))
    m = P_NAME_D_Y.match(s)
    if m:
        return _ym(m.group(3), _named(m.group(1)))          # "Jan 5, 2026" (step IN1)
    m = P_NAME.match(s)
    if m and year is not None:
        return _ym(year, _named(m.group(1)))
    return None


NO = ("false", "0", "no", "n", "f", "non", "nein")


def flag(v):
    """A yes/no cell. A line counts unless it says no."""
    if v is None:
        return True
    if v is True or v is False:
        return v
    if isinstance(v, (int, float)):
        return v != 0
    return not isinstance(v, str) or clean(v).lower() not in NO
