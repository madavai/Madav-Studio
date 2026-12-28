"""The theme: how the whole tool looks, as one set of values and never as code.

The app is always the Madav house theme, themes/house.json (the owner, 9 December 2026: "as an application it always stays
as per Madav house theme because this will go as a product inside Madav.ai"; "There should not be any functionality to change
the Madav house theme on how the overall application is displayed"). A company's settings and a design theme set in the app
change the brand colour (the app's accent) and the slides, never these values.

The shape:
  accent      the brand colour when the company gives none
  onAccent    the colour of words on the accent
  ink         "theme": the face's own text colour ("brand" would write a light page's text in the brand's deep colour)
  faces       light and dark, each: canvas, panel, panel2, line, lineStrong, text, text2, text3, focus, second (with
              secondWeak), third, fourth, fifth (the colours of a chart's further series), warn (with warnWeak), bad,
              shadow (a box at rest), shadowHover, shadowFloat (menus and windows), shadowFocus (the ring of a field or control
              that has the focus), glow, veil (the dim laid over the page behind a pop-up), pop and popLine (a pop-up's, a
              panel's and a window's own ground and firmer edge, given by the dark face, so it stands out from the page; the light
              face says "initial", so each keeps its own ground and edge there: observation 456)
  fonts       reading, title (each a family, its fallback and the files it carries), code
  sizes, weights, corners, control, motion   the house theme's values, as the design system gives them: three weights (400, 500,
              600; a reader's own text weight in Settings is apart, templates/shell.js); control: height (a button, field, dropdown
              or tab), row (a list or menu row) and touch (a finger's reach, at phone width or by touch)
  space       the gap scale (4, 8, 12, 16, 24, 32), by name; each step reaches the page as --sp-<value>
  slides      the house's own Cover, Main and Closing slides and their look (a design theme's three canvases: places in
              inches, colours as the theme's tokens, no words; templates/canvas.js reads them as PORTAL.theme.slides)
  shadowSteps the shadows the stylesheets ask for, by their step's name (written by tools/tokens.py)

The stylesheets write no value of their own (tools/tokens.py): each corner, size, weight, duration, shadow and colour is a
step named after the value it has in this theme (--rd-9, --fz-12_5, --fw-600, --du-120, --sd-<key>, --cl-<colour>), so a
step's value is its name (with reduced motion the two durations, --du-120 and --du-200, and a phone's spring, --spring-t with
--spring-ease (observation 365), are almost nothing). The build hands the theme to the page twice, as the company's settings are handed
(engine/company.py): as tokens at the head of every stylesheet (`css`, at /*@theme*/) and as PORTAL.theme for the scripts
(`js`, at /*@theme*/ in the boot script). Standard library only.
"""
import base64
import copy
import json
import re

from .paths import ROOT, TEMPLATES

THEMES = ROOT / "themes"
HOUSE = "house"
CSS_MARK = "/*@theme*/"
FACES_MARK = "/*@faces*/"
JS_MARK = "/*@theme*/"
STEP = re.compile(r"var\(--(rd|fz|fw|du|cl|sd)-([\w-]+)\)")
NUM = r"(?:\d+\.\d+|\.\d+|\d+)"

# a face's values and the tokens the stylesheets read them by
FACE = (("canvas", "bg"), ("panel", "panel"), ("panel2", "panel-2"), ("line", "line"), ("lineStrong", "line-firm"), ("text", "tx"),
        ("text2", "tx1"), ("text3", "tx2"), ("focus", "focus"), ("second", "s2"), ("secondWeak", "s2-weak"), ("third", "s3"),
        ("fourth", "s4"), ("fifth", "c5"), ("warn", "warn"), ("warnWeak", "warn-weak"), ("bad", "bad"), ("good", "good"), ("shadow", "shadow"),
        ("shadowHover", "shadow-hover"), ("shadowFloat", "shadow-float"), ("shadowFocus", "shadow-focus"), ("glow", "glow"), ("pop", "pop"), ("popLine", "pop-line"),
        ("veil", "veil"))


def settings():
    """The house theme, whole: a weak colour is its colour thinned."""
    t = json.loads((THEMES / (HOUSE + ".json")).read_text(encoding="utf-8"))
    for face in ("light", "dark"):
        v = t["faces"][face]
        for weak, of, a in (("secondWeak", "second", .12 if face == "light" else .16), ("warnWeak", "warn", .14)):
            if weak not in v and of in v:
                v[weak] = "rgba(%d,%d,%d,%s)" % (rgba(v[of])[:3] + (_n(a),))
    return t


# ---- values

def _n(v):
    s = ("%.3f" % float(v)).rstrip("0").rstrip(".")
    return (s[1:] if s.startswith("0.") else s) or "0"


def rgba(text):
    """A colour as written (#rgb, #rrggbb, #rrggbbaa, rgb(), rgba()) -> (r, g, b, alpha)."""
    t = str(text).strip()
    if t.startswith("#"):
        h = t[1:]
        if len(h) in (3, 4):
            h = "".join(c * 2 for c in h)
        return (int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16), int(h[6:8], 16) / 255.0 if len(h) == 8 else 1.0)
    p = [float(x) for x in re.findall(NUM, t)]
    return (int(round(p[0])), int(round(p[1])), int(round(p[2])), p[3] if len(p) > 3 else 1.0)


def steps_used():
    """Every step a stylesheet or a script asks for, by kind."""
    found = {}
    for f in sorted(TEMPLATES.rglob("*.css")) + sorted(TEMPLATES.rglob("*.js")):
        for kind, key in STEP.findall(f.read_text(encoding="utf-8")):
            found.setdefault(kind, set()).add(key)
    return found


def _num(key):
    return float(key.replace("_", "."))


def step(kind, key, t):
    """The value of one step: the value it is named after (a shadow: the text kept under its name)."""
    if kind == "rd":
        if key == "pill":
            return "%spx" % _n(t["corners"]["pill"])
        if key == "btn":
            return str(t["corners"]["button"])
        if key == "switch":                                 # the one pill (step HT4): a switch's track and its knob
            return "%spx" % _n(t["corners"].get("switch", 999))
        return "%spx" % _n(_num(key))
    if kind == "fz":
        return "%spx" % _n(_num(key))
    if kind == "fw":
        return "%d" % round(_num(key))
    if kind == "du":
        return "%sms" % _n(_num(key))
    if kind == "sd":
        return t.get("shadowSteps", {}).get(key, "none")
    if kind == "cl":
        hexa, _, alpha = key.partition("-")
        r, g, b = int(hexa[0:2], 16), int(hexa[2:4], 16), int(hexa[4:6], 16)
        a = int(alpha) / 1000.0 if alpha else 1.0
        return "#%s" % hexa if a >= 1 else "rgba(%d,%d,%d,%s)" % (r, g, b, _n(a))
    return ""


def _stack(font):
    if isinstance(font, str):
        return font
    fam = font.get("family", "")
    fam = '"%s"' % fam if fam and not fam.startswith('"') else fam
    return ",".join(x for x in (fam, font.get("fallback", "")) if x)


def _face(v):
    out = ["--%s:%s" % (token, v[key]) for key, token in FACE if key in v]
    if "bad" in v:
        out.append("--bad-rgb:%d,%d,%d" % rgba(v["bad"])[:3])
    return ";".join(out)


def css(t=None, used=None):
    """The tokens every stylesheet starts with. A view lives in a shadow root (:host), the shell in the document (:root)."""
    t = t or settings()
    used = used if used is not None else steps_used()
    order = lambda kind, keys: sorted(keys, key=lambda k: (0, _num(k)) if re.fullmatch(r"[\d_]+", k) else (1, 0, k)) if kind not in ("cl", "sd") else sorted(keys)
    one = ["--font-read:%s" % _stack(t["fonts"]["reading"]), "--font-title:%s" % _stack(t["fonts"]["title"]),
           "--font-tool:%s" % _stack(t["fonts"]["reading"]), "--font-code:%s" % _stack(t["fonts"]["code"]),
           "--ctl:%spx" % _n(t["control"]["height"]), "--ctl-row:%spx" % _n(t["control"]["row"]), "--ctl-touch:%spx" % _n(t["control"]["touch"]),
           "--ease:%s" % t["motion"]["ease"], "--spring-t:%sms" % _n(t["motion"].get("spring", 360)),
           "--spring-ease:%s" % t["motion"].get("springEase", t["motion"]["ease"])]      # `--on-acc` (the words on the accent) stands with the brand's tokens since observation 464: engine/company.py `css`
    one += ["--sp-%s:%spx" % (_n(v), _n(v)) for v in sorted(set((t.get("space") or {}).values()))]
    for kind in ("rd", "fz", "fw", "du", "cl", "sd"):
        keys = set(used.get(kind, ()))
        if kind == "rd":
            keys |= {"pill", "btn"}
        one += ["--%s-%s:%s" % (kind, k, step(kind, k, t)) for k in order(kind, keys)]
    light, dark = _face(t["faces"]["light"]), _face(t["faces"]["dark"])
    out = ["@supports (--theme:1){", ":root,:host{--theme:1;%s;%s}" % (";".join(one), light),
           "@media (prefers-color-scheme: dark){:root:not([data-theme=\"light\"]){%s}:host(:not([data-theme=\"light\"])){%s}}" % (dark, dark),
           ":root[data-theme=\"dark\"],:host([data-theme=\"dark\"]){%s}" % dark,
           ":root{--font:var(--font-tool)}:host{--font:var(--font-read)}"]
    # reduced motion stops it all (step HT5): the theme's two durations become almost nothing (not 0, so an end of a move still comes)
    still = ";".join(["--du-%s:.01ms" % _n(t["motion"][k]) for k in ("fast", "normal")] + ["--spring-t:.01ms"])
    out.append("@media (prefers-reduced-motion: reduce){:root,:host{%s}}" % still)
    if t.get("ink") == "brand":
        ink = "--tx:var(--brand-deep);--tx1:var(--brand-deep);--tx2:rgba(var(--brand-deep-rgb),.72)"
        out += [":host([data-look=\"brand\"][data-theme=\"light\"]){%s}" % ink,
                "@media (prefers-color-scheme: light){:host([data-look=\"brand\"]:not([data-theme=\"dark\"])){%s}}" % ink]
    out.append(":root,:host{--theme-end:1}}")
    return "\n".join(out)


def faces(t=None):
    """A face of the theme for a part of a page, whatever face the page itself wears (`data-wears`): a live chart on a slide wears its slide's (step SW2)."""
    t = t or settings()
    light, dark = _face(t["faces"]["light"]), _face(t["faces"]["dark"])
    ink = "" if t.get("ink") != "brand" else ";--tx:var(--brand-deep);--tx1:var(--brand-deep);--tx2:rgba(var(--brand-deep-rgb),.72)"
    return "[data-wears=\"light\"]{%s%s}\n[data-wears=\"dark\"]{%s}" % (light, ink, dark)


def fonts(t=None):
    """The @font-face rules of the fonts the theme carries, the files inside them: the page needs no network."""
    t = t or settings()
    rules, seen = [], set()
    for f in [t["fonts"].get(part) for part in ("reading", "title")]:
        for one in (f.get("files") or []) if isinstance(f, dict) else []:
            path = ROOT / one["file"]
            if one["file"] in seen or not path.is_file():
                continue
            seen.add(one["file"])
            rules.append('@font-face{font-family:"%s";font-style:%s;font-weight:%s;font-display:block;src:url(data:font/woff2;base64,%s) format("woff2")}'
                         % (f["family"], one.get("style", "normal"), one.get("weight", "400"), base64.b64encode(path.read_bytes()).decode("ascii")))
    return "\n".join(rules)


# ---- the house's own slides (`slides`: its Cover, Main and Closing and their look, docs/canvas-contract.md), handed to the page
# as PORTAL.theme.slides (templates/canvas.js, `house`). Values only: places and sizes in inches, colours as the theme's tokens
# (never a #code: a slide's colours are the brand's shades and the house face's, whatever company is plugged in), no words and
# no name. The page cleans them again by its own rule; this only refuses a file that could not be meant.
SLIDE_KINDS = {"title": ("cover", "main", "closing"), "subtitle": ("cover", "main", "closing"), "main": ("main",), "num": ("main",),
               "logo": ("cover", "main", "closing"), "box": ("main",), "shape": ("cover", "main", "closing"), "text": ("cover", "main", "closing"),
               "icon": ("cover", "main", "closing"), "table": ("cover", "main", "closing")}
SLIDE_TOKENS = ("brand", "strong", "ink", "deep", "dark", "grey", "white", "panel", "none")
SLIDE_COLOURS = ("c", "hl", "fill", "fill2", "ln")
SLIDE_NUMS = {"pt": (6, 96), "lw": (0, 12), "op": (0, 100), "r": (0, 40), "pad": (0, 1), "fa": (0, 95), "lh": (0.7, 3), "ls": (-5, 20), "fw": (300, 700)}


def slides(s):
    """The house's slides, checked: ValueError says what is wrong and where."""
    def no(where, what):
        raise ValueError("themes/house.json, slides, %s: %s" % (where, what))

    def number(v, lo, hi, where):
        if isinstance(v, bool) or not isinstance(v, (int, float)) or not lo <= v <= hi:
            no(where, "%r is not a number from %s to %s" % (v, lo, hi))

    if not isinstance(s, dict) or set(s) - {"look", "cover", "main", "closing"} or not {"look", "cover", "main", "closing"} <= set(s):
        no("the whole", "it holds its look and its three canvases (cover, main, closing), nothing else")
    look = s["look"]
    if look.get("size") not in ("16:9", "4:3"):
        no("look.size", "16:9 or 4:3")
    for k in ("title", "subtitle", "heading", "body", "small"):
        number((look.get("sizes") or {}).get(k), 6, 96, "look.sizes." + k)
    if "fonts" in look:
        no("look.fonts", "the house slides wear the house theme's own fonts (fonts.title and fonts.reading)")
    for which in ("cover", "main", "closing"):
        c = s[which]
        g = (c.get("ground") or {}).get("c")
        if g not in SLIDE_TOKENS[:-1]:
            no(which + ".ground", "a ground is one of the theme's tokens")
        ids = set()
        for i, o in enumerate(c.get("objs") or []):
            where = "%s.objs[%d]" % (which, i)
            if o.get("k") not in SLIDE_KINDS or which not in SLIDE_KINDS[o["k"]]:
                no(where, "%r cannot stand on the %s" % (o.get("k"), which))
            if o.get("id") in ids or not (o.get("id") == o["k"] if o["k"] in ("title", "subtitle", "main", "num") else re.fullmatch(r"o[a-z0-9]{7}", str(o.get("id")))):
                no(where, "an id of its own (a fixed area is named after its kind; any other object o and seven letters or figures)")
            ids.add(o["id"])
            for f in ("x", "y"):
                number(o.get(f), -30, 60, where + "." + f)
            for f in ("w", "h"):
                number(o.get(f), 0.05, 60, where + "." + f)
            if o.get("t") or any((p or {}).get("t") for p in o.get("paras") or []):
                no(where, "no words: a slide's words are its own, or the deck's, never the house's")
            for k, v in (o.get("f") or {}).items():
                if k in SLIDE_COLOURS and v not in SLIDE_TOKENS:
                    no(where + ".f." + k, "%r: a colour is one of the theme's tokens" % (v,))
                if k in SLIDE_NUMS:
                    number(v, SLIDE_NUMS[k][0], SLIDE_NUMS[k][1], where + ".f." + k)
    if "#" in json.dumps(s) or "rgb" in json.dumps(s):
        no("the whole", "a colour is one of the theme's tokens, never a code")
    return s


def page(t=None):
    """What the scripts read as PORTAL.theme: the house theme's values, with no path of the repository and no list of shadow
    steps (those are tokens). `slide` is the further font the page carries (Poppins, engine/build/fonts.py), one of a reader's
    choices in Settings; `slides` the house's own Cover, Main and Closing (checked by `slides`)."""
    from .build import fonts as carried
    t = copy.deepcopy(t or settings())
    if "slides" in t:
        slides(t["slides"])
    for part in ("reading", "title"):
        f = t["fonts"].get(part)
        if isinstance(f, dict):
            f["carried"] = bool(f.pop("files", None))
    t.pop("about", None)
    t.pop("shadowSteps", None)
    t["slide"] = carried.FAMILY
    return t


def js():
    return "theme: " + json.dumps(page(), ensure_ascii=False, separators=(",", ":"), sort_keys=True).replace("<", "\\u003c") + ","
