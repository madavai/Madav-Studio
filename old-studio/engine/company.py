"""The company the portal is built for: its names, its logo, its emblem and its brand colours.

All of it stands in one place, the "company" section of portal.config.json, so another company is a change of that
file and of the files it names, never of the code:

  "company": {
    "name": "Example Corp",              the company, as written beside its logo
    "short": "Example",                  how a sentence names it ("Time at Example"); the name when left out
    "product": "Operations Centres",     what the portal is about: the front page's title, a deck's title
    "productShort": "OC",                the short form: the trail's first step, the names of downloaded files
    "logo": "assets/template/logo.svg",  the company's logo (SVG or PNG), from the repository's root
    "emblem": "assets/brand/mark.svg",   the product's emblem (SVG); none when left out
    "icons": "assets/app",               the folder of the app's icons (icon-192.png, icon-512.png, icon-180.png);
                                         a plain icon is drawn when left out
    "mark": "assets/app/mark.png",       the app's own mark: a small picture at the start of the top bar (PNG or SVG); none when left out
    "colours": { "brand": "#3366FF" },   the brand colour; the others below are worked out from it when left out
    "pages": ["overview", "vision"]      which pages exist at all, by their addresses (#overview ...); every page when left out
    "templates": "assets/templates"      a folder of the company's own templates (*.json, the format of gallery/): they stand
                                         first in the gallery, as "Your company's" (engine/build/gallery.py)
    "currency": "USD",                   the currency of the company's money, a three-letter code: every amount on every page,
                                         file and slide is written with its sign ($, €, £ ...), unless a data file names its own;
                                         the euro when left out
    "terms": { "coe": "Practice",        the words of the company's trade, by what they stand for (TERMS below): each a word, or
               "chr": { "one": "Change", "many": "Changes",       { "one", "many" } with, if the company wants them, its own
                        "fr": { "one": "Changement" } } }          words in French and Spanish; neutral words when left out
    "ops": ["team", "run",               the blocks of Ops KPIs, in the order of their tabs: the portal's own by their keys (OPS below:
            { "name": "Assets",          the support team, projects, changes, run support) and blocks of the company's own, each a
              "join": "workId",          name and, if it is joined to the chargeback lines, the ID its rows carry ("workId", the
              "column": "WBS" }]         charge code, or "personId") and the column that holds it; the portal's four when left out
    "admin": { "shape": ["slides"],      Settings > Admin Control (plan step OL0): the capabilities switched off, each with the
               "motion": ["slides",      surfaces it is off on ("slides", "dashboards", "data"), by its key in the core engine's one table
                          "dashboards"] } (templates/register.json, `core`); everything on everywhere when left out
    "foot": { "rights": "Example Corp",  the foot of a downloaded page as it starts (step TH-F, observation 473): the holder of the
              "about": "Dashboards…",    copyright ("Copyright <the file's year> <holder>"), a line of text (240 letters), a website
              "web": "https://…",        and up to six links (a name, an address, one of the plain shapes of FOOT_SHAPES); what is
              "links": [{ "name": "Network", "url": "https://…", "shape": "people" }] }   left out is not drawn; each design theme sets
                                         its own in its section Downloaded file (`foot` below); on and off in Admin Control (`ffoot`)
    "keep": { "days": 90,                what is kept of a person's own sources (step DM3): an unused source older than `days` (0: never; 7 to
              "which": "typed" }         3650) is set aside in Your data sources, Older sources, never removed by itself; "typed" (typed or
                                         pasted figures) or "all" (every source of one's own); 90 and "typed" when left out (`keep` below)
    "address": "https://app.example.com/studio/"   the app's own web address (step DM2): the live code of a printed page, a PDF and a
                                         presentation file and a tile put on a website lead there; https only, its place and path (no
                                         question, no fragment); when left out, the address the app is served from (none in a file or
                                         inside another page's frame); changed in the app in Settings > Web address
    "signin": { "groups": [{ "name": "studio-editors", "role": "editor" },     who may do what by the company's directory groups
                           { "name": "studio-readers", "role": "viewer" }],    (step SC-sign): the sign-in's policy names these groups,
                "claim": "groups", "kind": "oidc" }      never addresses, and the store takes a role from the signed token's groups;
                                         when left out, roles.json and access.json as before (`signin` below, docs/access.md)
    "assistant": { "hosts": ["https://app.example.com"] }
                                         the pages that may hold the app and talk to its assistant by messages, by their
                                         origins (https; http only for this computer's own test server); none when left out
                                         (engine/build/assist.py, docs/assistant-interface.md)
  }

Colours, each a six-figure hex. Only "brand" has to be given; the rest follow from it by fixed rules, judged by
contrast and never by a named colour:
  brand         fills, borders, the lit state
  strong        titles and figures on a light ground: the brand darkened until it stands 4 to 1 on white
  ink           small coloured text on a light ground: the brand darkened until it stands 4.5 to 1 on white
  deep          a dark ground of the brand's hue (the front page's band, text on light pages): the brand, four fifths black
  title         the emblem's words on a light ground: as strong
  titleOnDark   the emblem's words in the dark theme: the brand, three fifths white

The build hands this to the page twice: as tokens at the head of every stylesheet (`css`; --brand, --brand-rgb,
--brand-strong ...) and as PORTAL.company for the scripts (`page`). Standard library only.
"""
import json
import re

from .paths import CONFIG, ROOT

CSS_MARK = "/*@brand*/"
JS_MARK = "/*@company*/"
FOOT_MARK = "/*@foot*/"
HEX = re.compile(r"^#[0-9A-Fa-f]{6}$")
NEUTRAL = "#2F6FED"                      # with no colour given at all and no theme to say one: a plain blue, nobody's brand


def neutral():
    """The brand colour when the company gives none: the house theme's accent (engine/theme.py)."""
    from . import theme
    v = theme.settings().get("accent")
    return v.upper() if isinstance(v, str) and HEX.match(v) else NEUTRAL
COLOURS = ("brand", "strong", "ink", "deep", "title", "titleOnDark")


def _rgb(h):
    return tuple(int(h[i:i + 2], 16) for i in (1, 3, 5))


def _hex(c):
    return "#%02X%02X%02X" % tuple(max(0, min(255, int(round(v)))) for v in c)


def _mix(c, to, share):
    return tuple(a + (b - a) * share for a, b in zip(c, to))


def luminance(c):
    def lin(v):
        v /= 255.0
        return v / 12.92 if v <= 0.03928 else ((v + 0.055) / 1.055) ** 2.4
    return 0.2126 * lin(c[0]) + 0.7152 * lin(c[1]) + 0.0722 * lin(c[2])


def contrast(a, b):
    la, lb = luminance(a), luminance(b)
    return (max(la, lb) + 0.05) / (min(la, lb) + 0.05)


def _darken(c, least):
    """The colour, mixed with black a hundredth at a time until it stands `least` to 1 on white."""
    for step in range(101):
        d = _mix(c, (0, 0, 0), step / 100.0)
        if contrast(d, (255, 255, 255)) >= least:
            return d
    return (0, 0, 0)


# ---- readable on every Brand colour (observation 464; the owner, 22 December 2026: "Mend the rule"). Two shades more of a brand,
# worked out and never kept; the same rule as `onAcc` and `lit` in templates/canvas/slides.js (tests/test_brand.py holds them equal).
ON_LEAST, LIT_LEAST = 2, 4.5


def _hex6(text):
    """A colour as the theme writes it (#RRGGBB or rgb(r,g,b)) as (r, g, b) of whole numbers."""
    from . import theme
    return tuple(int(v) for v in theme.rgba(text)[:3])


def on_accent(brand, deep):
    """The words on a fill of the brand: the house's own (white) wherever it stands 2 to 1 on the brand, else the brand's dark shade."""
    from . import theme
    w, b, d = _hex6(theme.settings().get("onAccent", "#FFFFFF")), _rgb(brand), _rgb(deep)
    return "#%02X%02X%02X" % (w if contrast(w, b) >= ON_LEAST or contrast(d, b) <= contrast(w, b) else d)


def lit(brand):
    """The brand as the dark face shows it, ink and fill: itself where it stands 4.5 to 1 on the dark face's lighter panel
    (`panel2`), else mixed with white a hundredth at a time until it does."""
    import math
    from . import theme
    dark = theme.settings()["faces"]["dark"]
    g, b = _hex6(dark.get("panel2") or dark["panel"]), _rgb(brand)
    for step in range(101):
        m = tuple(int(math.floor(x + (255 - x) * (step / 100.0) + 0.5)) for x in b)
        if contrast(m, g) >= LIT_LEAST:
            return "#%02X%02X%02X" % m
    return "#FFFFFF"


def lit_shade(brand, shade):
    """A shade of the brand (its strong shade) as the dark face shows it: itself while the brand needs no lightening there, so a
    brand already bright keeps its own shades; a brand shown lightened gives its shades that colour (`litShade` in the canvas)."""
    lt = lit(brand)
    return shade if lt.upper() == str(brand).upper() else lt


def colours(given):
    given = given if isinstance(given, dict) else {}
    ok = dict((k, v.upper()) for k, v in given.items() if isinstance(v, str) and HEX.match(v))
    if "brand" not in ok:
        ok = {"brand": neutral()}                # no brand given: the theme's accent, and every shade follows from it
    brand = _rgb(ok["brand"])
    strong = _darken(brand, 4.0)
    rules = {"brand": brand, "strong": strong, "ink": _darken(brand, 4.5), "deep": _mix(brand, (0, 0, 0), 0.8),
             "title": _rgb(ok["strong"]) if "strong" in ok else strong, "titleOnDark": _mix(brand, (255, 255, 255), 0.6)}
    return dict((k, ok.get(k) or _hex(rules[k])) for k in COLOURS)


def pages(given):
    """Which pages exist, as the settings list them by address: None when no list is given (every page exists). A page left
    out is not built, has no tile, no place in a deck and no address; a page under it (a chapter of a story) goes with it."""
    if not isinstance(given, list):
        return None
    out = []
    for v in given:
        v = re.sub(r"[^a-z0-9-]+", "-", v.strip().lower()).strip("-") if isinstance(v, str) else ""
        if v and v not in out:
            out.append(v)
    return out


CODE = re.compile(r"^[A-Z]{3}$")
# How an amount is written in a currency: its sign before the figure, or its code and a space. The same table stands in the
# boot script (PORTAL.SIGNS in templates/shell.html): change the two together (tests/test_company.py compares them).
SIGNS = {"EUR": "€", "USD": "$", "GBP": "£", "JPY": "¥", "CNY": "CN¥", "INR": "₹", "KRW": "₩", "BRL": "R$", "CAD": "CA$",
         "AUD": "A$", "MXN": "MX$", "NZD": "NZ$", "HKD": "HK$", "ILS": "₪", "VND": "₫", "PHP": "₱", "TWD": "NT$"}


def currency(given):
    """The company's currency: a three-letter code, written in capitals; the euro when none is given or it is none."""
    v = given.strip().upper() if isinstance(given, str) else ""
    return v if CODE.match(v) else "EUR"


def sign(code):
    """How an amount in that currency starts: "€", "$", or the code and a space ("CHF ")."""
    c = code.strip().upper() if isinstance(code, str) else ""
    c = c if CODE.match(c) else settings()["currency"]
    return SIGNS.get(c, c + " ")


def money_of(source):
    """The currency of an amount: the data file's own when it names one, else the company's."""
    c = (source or {}).get("currency") if isinstance(source, dict) else None
    c = c.strip().upper() if isinstance(c, str) else ""
    return c if CODE.match(c) else settings()["currency"]


# ---------------------------------------------------------------- the words of the company's trade
# What a page, a filter, a table's heading, a file's column and a sentence call these things. A text of the code writes {coe}
# for one, {coe+} for many; `words` puts the company's word in. The same table of neutral words and the same rule stand in the
# page (PORTAL.words in templates/shell.html; the company's words reach it as PORTAL.company.terms): change the two together
# (tests/test_company.py compares them). Each: the key, what it stands for, then one and many in English, French and Spanish.
TERMS = (
    ("coe", "a unit of the organization that people, work and cost are grouped by",
     ("Department", "Departments"), ("Département", "Départements"), ("Departamento", "Departamentos")),
    ("chr", "a change made to a system, counted when it is deployed",
     ("Change request", "Change requests"), ("Demande de changement", "Demandes de changement"), ("Solicitud de cambio", "Solicitudes de cambio")),
    ("workId", "the code that work is charged to",
     ("Work ID", "Work IDs"), ("Code d’imputation", "Codes d’imputation"), ("Código de imputación", "Códigos de imputación")),
    ("personId", "a person's ID",
     ("Person ID", "Person IDs"), ("Identifiant", "Identifiants"), ("ID de persona", "ID de personas")),
    ("projectId", "a project's ID in the project plan",
     ("Project ID", "Project IDs"), ("ID du projet", "ID des projets"), ("ID del proyecto", "ID de los proyectos")),
    ("cluster", "a grouping of the tickets",
     ("Cluster", "Clusters"), ("Groupe", "Groupes"), ("Grupo", "Grupos")),
)
TERM_LANGS = ("fr", "es")


def plural(one, lang="en"):
    """A word's plural when the company gives only one form: an abbreviation (it ends in a capital) takes an "s" in English
    and stays as it is in French and Spanish; else English's, French's and Spanish's own common rule."""
    if not one:
        return one
    if one[-1] != one[-1].lower():
        return one + "s" if lang == "en" else one
    low = one.lower()
    if lang == "fr":
        return one if low[-1] in "sxz" else one + "s"
    if lang == "es":
        return one + ("s" if low[-1] in "aeiouáéó" else "es")
    if re.search(r"[^aeiou]y$", low):
        return one[:-1] + "ies"
    return one + ("es" if re.search(r"(s|x|z|ch|sh)$", low) else "s")


def _term_word(v, limit=60):
    return re.sub(r"\s+", " ", re.sub(r"[<>{}]", " ", v)).strip()[:limit] if isinstance(v, str) else ""      # a word: no markup, no placeholder


def _forms(v, lang):
    """{one, many} from what a company gives for one language (a word, or {one, many}), or None when it gives no word."""
    if isinstance(v, str):
        v = {"one": v}
    if not isinstance(v, dict):
        return None
    one = _term_word(v.get("one"))
    if not one:
        return None
    return {"one": one, "many": _term_word(v.get("many")) or plural(one, lang)}


def terms(given):
    """The company's words, complete: for each key {one, many} in English and, where known, in French and Spanish. A key the
    company does not give takes the neutral words of TERMS in every language; a key it gives in English only stays as written
    in the other languages too, as a name does."""
    given = given if isinstance(given, dict) else {}
    out = {}
    for key, _, en, fr, es in TERMS:
        g = given.get(key)
        mine = _forms(g, "en")
        if mine is None:                                              # no English word: the neutral words, with any French or Spanish given over them
            mine = {"one": en[0], "many": en[1], "fr": {"one": fr[0], "many": fr[1]}, "es": {"one": es[0], "many": es[1]}}
        for lang in TERM_LANGS:
            f = _forms(g.get(lang), lang) if isinstance(g, dict) else None
            if f is not None:
                mine[lang] = f
        out[key] = mine
    return out


WORD = re.compile(r"\{(_?)([A-Za-z]+)(\+?)\}")


def words(text, lang="en", given=None):
    """A text of the code with the company's words put in: {coe} one, {coe+} many, in the language asked for (the company's
    word in that language, else its English word as written). At the start of a text or a sentence the word takes a capital;
    inside one, a word written as a name ("Department": no capital after the first letter) takes a small letter, and an
    abbreviation ("CoE", "Work ID") stays as it is. A text that starts with a space is a piece of a sentence: no capital; {_coe} is always the word as inside a sentence."""
    t = given if given is not None else settings().get("terms") or terms(None)

    def put(m):
        f = t.get(m.group(2))
        if not f:
            return m.group(0)
        f = f.get(lang) or f if lang != "en" else f
        w = f["many" if m.group(3) else "one"]
        before = m.string[:m.start()]
        if not m.group(1) and (not before or re.search(r"[.!?]\s+$", before)):
            return w[:1].upper() + w[1:]
        return w[:1].lower() + w[1:] if w[1:] == w[1:].lower() else w
    return WORD.sub(put, text)


OPS = ("team", "projects", "chrs", "run")      # the blocks of Ops KPIs the portal brings, by their keys (views/lib/support.js, projectkpi.js, chrkpi.js, incidentkpi.js)
OPS_JOINS = ("workId", "personId")             # what a block of the company's own may be joined to the chargeback lines on (TERMS)
OPS_MAX = 8


def ops(given):
    """The blocks of Ops KPIs and the order of their tabs, as the settings list them: None when no list is given (the portal's
    four, in their order). A key of OPS is the portal's own block; an object { name, id, join, column } is a block of the
    company's own, whose figures are a file uploaded in the app (read by the rules of a page from a file) and which, when
    `join` names a charge code ("workId") or a person's ID ("personId"), is joined to the chargeback lines on the column
    `column` (else on the column named with the company's word for it). A name is a word: no markup, 40 letters at most; an
    id is made from the name when none is given and never takes a key in use. The same rules stand in the page
    (`ops` in templates/brand.js): change the two together (tests/test_brand.py compares them)."""
    if not isinstance(given, list):
        return None
    out, used, own = [], set(), 0
    for v in given:
        if isinstance(v, str):
            k = v.strip().lower()
            if k in OPS and k not in used:
                used.add(k)
                out.append(k)
            continue
        if not isinstance(v, dict) or own >= OPS_MAX:
            continue
        name = _term_word(v.get("name"), 40).strip()
        if not name:
            continue
        raw = v.get("id") if isinstance(v.get("id"), str) and v.get("id").strip() else name
        base = re.sub(r"[^a-z0-9]+", "-", raw.lower()).strip("-")[:24].strip("-") or "block"
        k, n = base, 2
        while k in used or k in OPS or k == "summary":
            k = "%s-%d" % (base[:20].strip("-"), n)
            n += 1
        used.add(k)
        own += 1
        b = {"id": k, "name": name}
        if v.get("join") in OPS_JOINS:
            b["join"] = v["join"]
            col = _term_word(v.get("column"), 60)
            if col:
                b["column"] = col
        out.append(b)
    return out


HOST = re.compile(r"^(https://[a-z0-9.-]+(:\d{1,5})?|http://(localhost|127\.0\.0\.1)(:\d{1,5})?)$")


def assistant(given):
    """The assistant's settings: the origins of the pages that may hold the app and talk to it (Madav.ai, for one). An origin
    is a scheme, a host and a port, nothing more; anything else is left out. None given: no page may."""
    raw = given.get("hosts") if isinstance(given, dict) else None
    out = []
    for v in raw if isinstance(raw, list) else []:
        v = v.strip().lower().rstrip("/") if isinstance(v, str) else ""
        if HOST.match(v) and v not in out:
            out.append(v)
    return {"hosts": out[:12]}


DRIVE_WAYS = {"picker": ("client", "key", "project"), "graph": ("client",)}
DRIVE_SHAPE = {
    "client": re.compile(r"^[A-Za-z0-9][A-Za-z0-9._-]{7,199}$"),
    "key": re.compile(r"^[A-Za-z0-9_-]{20,80}$"),
    "project": re.compile(r"^[0-9]{4,20}$"),
    "tenant": re.compile(r"^(common|organizations|consumers|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}|[a-z0-9][a-z0-9.-]{1,118}\.[a-z]{2,})$", re.I),
    "site": re.compile(r"^https://[a-z0-9][a-z0-9.-]{1,180}[a-z0-9]$", re.I),
}
DRIVE_SECRET = re.compile(r"^GOCSPX-|~|\s")
DRIVE_GUID = re.compile(r"^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$", re.I)


def _drive_id(v, shape):
    v = v.strip() if isinstance(v, str) else ""
    return v if v and not DRIVE_SECRET.search(v) and shape.match(v) else ""


def drives(given):
    """The company's drives for "Choose from my drive" (plan step U13): the same rule as PORTAL.drive.settings in
    templates/drive.js (tools/check-drive.mjs holds the two alike). At most four, each a name and a way ("picker" or "graph");
    only a public app id and its public companions are kept, each by its shape; no secret is ever kept: any other field is
    dropped and a value of a secret's shape is refused. `ready` when every id the way needs is filled."""
    out = []
    for d in given if isinstance(given, list) else []:
        if len(out) >= 4 or not isinstance(d, dict) or d.get("way") not in DRIVE_WAYS:
            continue
        name = re.sub(r"\s+", " ", re.sub(r"[\x00-\x1f<>]", " ", str(d.get("name") or ""))).strip()[:40]
        if not name:
            continue
        o = {"id": "d%d" % (len(out) + 1), "name": name, "way": d["way"], "client": _drive_id(d.get("client"), DRIVE_SHAPE["client"]),
             "key": "", "project": "", "tenant": "", "site": ""}
        if d["way"] == "picker":
            o["key"] = _drive_id(d.get("key"), DRIVE_SHAPE["key"])
            o["project"] = _drive_id(d.get("project"), DRIVE_SHAPE["project"])
        else:
            o["client"] = o["client"] if DRIVE_GUID.match(o["client"]) else ""
            o["tenant"] = _drive_id(d.get("tenant"), DRIVE_SHAPE["tenant"]).lower() or "common"
            o["site"] = _drive_id(d.get("site"), DRIVE_SHAPE["site"]).lower()
        o["ready"] = all(o[k] for k in DRIVE_WAYS[d["way"]])
        out.append(o)
    return out


SIGNIN_ROLES = ("editor", "viewer")
SIGNIN_KINDS = ("oidc", "saml")
SIGNIN_MAX = 3
SIGNIN_CLAIM = re.compile(r"^[A-Za-z0-9_.:/-]{1,64}$")
SIGNIN_NAME = re.compile(r"[\x00-\x1f\x7f<>]")


def signin(given):
    """Who may do what by the company's directory groups (step SC-sign, observation 340): None when not given (the lists of
    roles.json and access.json, as before); else { groups: [{ name, role }], claim, kind } or { refused: why } when it cannot be
    used. Nothing here falls back to the lists silently: a company that meant groups and wrote them wrongly is refused in words
    (engine/build/roles.py and engine/access.py stop on `refused`), since no lists would make everyone an editor.
      groups  one to three: a group's name as the directory has it (1 to 120 letters, no control character, compared lower case)
              and "editor" or "viewer"; a name twice and a list with no editor are refused
      claim   the token's claim that lists a person's groups ("groups" when left out)
      kind    how the sign-in's policy names a group: "oidc" (a claim) or "saml" (an attribute); "oidc" when left out"""
    if given is None:
        return None
    if not isinstance(given, dict):
        return {"refused": '"signin" must be an object with "groups"'}
    raw = given.get("groups")
    if not isinstance(raw, list) or not raw:
        return {"refused": '"signin": "groups" must list one to three groups, each a name and a role'}
    if len(raw) > SIGNIN_MAX:
        return {"refused": '"signin": at most %d groups' % SIGNIN_MAX}
    out, seen = [], set()
    for i, g in enumerate(raw):
        name = g.get("name") if isinstance(g, dict) else None
        name = name.strip() if isinstance(name, str) else ""
        if not name or len(name) > 120 or SIGNIN_NAME.search(name):
            return {"refused": '"signin": group %d has no name a directory could hold (1 to 120 letters, no control character)' % (i + 1)}
        role = g.get("role")
        if role not in SIGNIN_ROLES:
            return {"refused": '"signin": the role of "%s" must be "editor" or "viewer", not "%s"' % (name, role)}
        if name.lower() in seen:
            return {"refused": '"signin": "%s" is named twice' % name}
        seen.add(name.lower())
        out.append({"name": name, "role": role})
    if not any(g["role"] == "editor" for g in out):
        return {"refused": '"signin": no group is an editor; at least one is needed'}
    claim = given.get("claim", "groups")
    if not isinstance(claim, str) or not SIGNIN_CLAIM.match(claim):
        return {"refused": '"signin": "claim" must be the name of the token\'s claim (letters, digits, _ - . : /)'}
    kind = given.get("kind", "oidc")
    if kind not in SIGNIN_KINDS:
        return {"refused": '"signin": "kind" must be "oidc" or "saml", not "%s"' % kind}
    return {"groups": out, "claim": claim, "kind": kind}


ADMIN_KEY = re.compile(r"^[a-z][a-z0-9-]{0,29}$")
ADMIN_SURFACES = ("slides", "dashboards", "data")
ADMIN_MAX = 80


FOOT_SHAPES = ("globe", "people", "play", "chat", "camera", "mail", "link")      # the plain shapes a link of the foot is drawn as: no company's logo
FOOT_URL = re.compile(r"^(https://[^\s<>\"'`]{3,300}|mailto:[^\s<>\"'`@]{1,64}@[^\s<>\"'`@]{1,200})$")


def _foot_word(v, limit):
    return re.sub(r"\s+", " ", re.sub(r"[\x00-\x1f<>{}]", " ", v)).strip()[:limit] if isinstance(v, str) else ""


def _foot_url(v, mail=True):
    v = v.strip() if isinstance(v, str) else ""
    return v if FOOT_URL.match(v) and (mail or v.startswith("https://")) else ""


ADDRESS = re.compile(r"^https://[A-Za-z0-9.-]{1,253}(?::\d{1,5})?(?:/[^\s#?<>\"'`\\]{0,240})?$")


def address(v):
    """The app's own web address (step DM2): https, a host, a port if given and a path; no question, no fragment, no space, no
    markup; 300 letters at most. Anything else is none (""). The same rule as `address` in templates/brand.js (PORTAL.brand.site)
    and `site` in functions/api/store.js: change the three together (tests/test_site.py)."""
    v = v.strip() if isinstance(v, str) else ""
    return v if len(v) <= 300 and ADDRESS.match(v) else ""


def foot(given):
    """The foot of a downloaded page as every design theme starts with it (step TH-F; the owner, observation 473: "In the dates, just
    show dates... Just show Copyright 2026 Madav PLLC"). The same rule as `footKeep` in templates/filelook.js (tests/test_filefoot.py
    holds the two alike): words without markup, an address only https (a link also mailto), at most six links each a name, an address
    and one of FOOT_SHAPES; what is empty is left out."""
    g = given if isinstance(given, dict) else {}
    out = {"about": _foot_word(g.get("about"), 240), "web": _foot_url(g.get("web"), False), "rights": _foot_word(g.get("rights"), 80), "links": []}
    for x in g.get("links") if isinstance(g.get("links"), list) else []:
        if len(out["links"]) >= 6 or not isinstance(x, dict):
            continue
        name, url = _foot_word(x.get("name"), 40), _foot_url(x.get("url"))
        if name and url:
            out["links"].append({"name": name, "url": url, "shape": x.get("shape") if x.get("shape") in FOOT_SHAPES else "link"})
    return out


def admin(given):
    """Settings > Admin Control (plan step OL0; the owner's observations 250 to 253): the surfaces each capability of the core
    engine's one table is switched off on. The same rule as `clean` in templates/core.js and the store's in functions/api/store.js:
    change the three together (tests/test_core.py compares them; the third surface, "data", since step DA0 of the data build). Nothing is kept for what is on: on everywhere by default. For a row whose switch starts off on a
    surface (its `offAt`, step AF-E1: a chart's head on slides) the same list names the switches moved from where they start; the
    shape, and so this rule, is the same."""
    out = {}
    if not isinstance(given, dict):
        return out
    for k in sorted(k for k in given if isinstance(k, str)):
        if not ADMIN_KEY.match(k) or len(out) >= ADMIN_MAX:
            continue
        v = given[k]
        off = [s for s in ADMIN_SURFACES if isinstance(v, list) and s in v]
        if off:
            out[k] = off
    return out


def keep(given):
    """What is kept of a person's own sources (step DM3): the same rule as `opts` of PORTAL.workspace.keeps in templates/workspace.js
    (change the two together; tests/test_company.py compares them). None when left out: the page then uses its own defaults."""
    if not isinstance(given, dict):
        return None
    d = given.get("days")
    if d == 0 or d == "0":
        days = 0
    else:
        try:
            days = max(7, min(3650, int(round(float(d)))))
        except (TypeError, ValueError):
            days = 90
    return {"days": days, "which": "all" if given.get("which") == "all" else "typed"}


SAMPLE = True                            # False while a portal is built with no data (engine/build/portal.py, `bare`): no sample content, so nothing of a sample


def sample():
    """The company section of the sample content's own settings file, or {} when the settings name none ("sample": a path
    from the repository's root to a file of the same form as portal.config.json) or it cannot be read. The sample content
    (the data files and pages a portal is delivered with) is written in that company's words; the rule below says what of
    it reaches a portal built with it. No company is named here: everything is read from the file."""
    if not SAMPLE:
        return {}
    try:
        rel = json.loads(CONFIG.read_text(encoding="utf-8")).get("sample")
        raw = json.loads((ROOT / rel).read_text(encoding="utf-8")).get("company") if isinstance(rel, str) and rel.strip() else None
    except (OSError, ValueError, AttributeError):
        raw = None
    return raw if isinstance(raw, dict) else {}


SAMPLE_BRINGS = ("terms", "currency", "ops", "short")      # what the sample content's settings give where the company's own give none: the words its data is written in


def sample_theme():
    """The sample content's look as a design theme the slides can wear: its name, its brand colours and its logo file; None
    when there is no sample or it has no name. The page lists it among the design themes (engine/build/sample.py)."""
    raw = sample()
    name = raw.get("name").strip() if isinstance(raw.get("name"), str) else ""
    if not name:
        return None
    rel = raw.get("logo") if isinstance(raw.get("logo"), str) else ""
    f = (ROOT / rel) if rel.strip() else None
    return {"name": name[:80], "colours": colours(raw.get("colours")), "logo": f if f is not None and f.is_file() else None}


def settings():
    """The company section, complete: what is left out is filled by the rules above. Never fails: a build with no
    section at all is a portal with a plain name, no logo, no emblem and a neutral colour."""
    try:
        cfg = json.loads(CONFIG.read_text(encoding="utf-8"))
    except (OSError, ValueError):
        cfg = {}
    raw = cfg.get("company") if isinstance(cfg.get("company"), dict) else {}
    smp = sample()
    if smp:                                   # the sample content's words, where the company gives none of its own
        raw = dict(raw)
        for k in SAMPLE_BRINGS:
            if k not in raw and k in smp and not (k == "short" and raw.get("name")):
                raw[k] = smp[k]

    def word(key, otherwise):
        v = raw.get(key)
        return v.strip() if isinstance(v, str) and v.strip() else otherwise

    name = word("name", "")
    product = word("product", str(cfg.get("title") or "Portal"))
    return {"name": name, "short": word("short", name), "product": product, "productShort": word("productShort", product),
            "title": str(cfg.get("title") or product),
            "logo": word("logo", ""), "emblem": word("emblem", ""), "icons": word("icons", ""), "mark": word("mark", ""), "templates": word("templates", ""),
            "colours": colours(raw.get("colours")), "currency": currency(raw.get("currency")), "pages": pages(raw.get("pages")), "assistant": assistant(raw.get("assistant")),
            "terms": terms(raw.get("terms")), "ops": ops(raw.get("ops")), "drives": drives(raw.get("drives")), "admin": admin(raw.get("admin")),
            "foot": foot(raw.get("foot")), "keep": keep(raw.get("keep")),
            "address": address(raw.get("address")), "signin": signin(raw.get("signin"))}


def path(key):
    """The file a setting names, or None when it names none or the file is not there."""
    rel = settings()[key]
    f = (ROOT / rel) if rel else None
    return f if f is not None and f.is_file() else None


def css():
    """The tokens every stylesheet starts with. A view lives in a shadow root (:host), the shell in the document (:root)."""
    c = settings()["colours"]
    key = _hex(_darken(_rgb(c["brand"]), 3.2))      # the rail's key (plan step RL1): the brand deepened until white stands 3.2 to 1 on it
    on, lt = on_accent(c["brand"], c["deep"]), lit(c["brand"])      # the words on a fill of the brand; the brand in the dark face (observation 464)
    sl = lit_shade(c["brand"], c["strong"])                         # the strong shade in the dark face: itself while the brand needs no lightening
    return (":root,:host{--brand:%s;--brand-rgb:%s;--brand-strong:%s;--brand-strong-rgb:%s;--brand-ink:%s;--brand-deep:%s;"
            "--brand-deep-rgb:%s;--brand-title:%s;--brand-title-dark:%s;--brand-key:%s;--brand-key-rgb:%s;--on-acc:%s;--brand-lit:%s;"
            "--brand-lit-rgb:%s;--brand-strong-lit:%s}" % (
                c["brand"], "%d,%d,%d" % _rgb(c["brand"]), c["strong"], "%d,%d,%d" % _rgb(c["strong"]), c["ink"], c["deep"],
                "%d,%d,%d" % _rgb(c["deep"]), c["title"], c["titleOnDark"], key, "%d,%d,%d" % _rgb(key), on, lt, "%d,%d,%d" % _rgb(lt), sl))


def page():
    """What the scripts read as PORTAL.company: the names and the colours. No path of the repository goes into a page."""
    s = settings()
    out = dict((k, s[k]) for k in ("name", "short", "product", "productShort", "title", "colours", "currency", "terms"))
    if s["drives"]:
        out["drives"] = s["drives"]                              # Choose from my drive (U13): public app ids alone, never a secret
    if s["admin"]:
        out["admin"] = s["admin"]                                # Admin Control (OL0): only what is switched off; with none everything is on
    if s["keep"] is not None:
        out["keep"] = s["keep"]                                  # what is kept of one's own sources (DM3): only when the settings name it
    if s["address"]:
        out["address"] = s["address"]                            # the app's own web address (DM2): only when set
    if s["pages"] is not None:
        out["pages"] = s["pages"]                                # only when the settings list them: with no list every page exists
    if s["ops"] is not None:
        out["ops"] = s["ops"]                                    # the same: with no list the portal's four blocks of Ops KPIs
    return out


def mark():
    """The app's own mark, the small picture at the start of the top bar (PORTAL.mark), as the page carries it: the file
    the settings name ("mark": PNG or SVG), or "" when they name none."""
    f = path("mark")
    if f is None:
        return ""
    import base64
    return "data:%s;base64,%s" % ("image/svg+xml" if f.suffix.lower() == ".svg" else "image/png", base64.b64encode(f.read_bytes()).decode("ascii"))


def js():
    m = mark()
    return ("mark: " + json.dumps(m) + ", " if m else "") + "company: " + json.dumps(page(), ensure_ascii=False, separators=(",", ":"), sort_keys=True).replace("<", "\\u003c") + ","


def js_foot():
    """PORTAL.foot, written at its own mark in the page's first script (FOOT_MARK, after `from`): the foot's values as every theme starts with them."""
    return "foot: " + json.dumps(settings()["foot"], ensure_ascii=False, separators=(",", ":"), sort_keys=True).replace("<", "\\u003c") + ","
