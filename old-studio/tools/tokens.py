"""Turn the values a stylesheet writes into the theme's tokens.

    python3 tools/tokens.py            rewrite templates/shell.css and templates/styles/*.css in place
    python3 tools/tokens.py --check    change nothing; exit 1 when a stylesheet still writes a value

No stylesheet writes a corner, a text size, a weight, a duration, a shadow or a colour of its own: each is a step of the
theme (engine/theme.py), named after the value it has in the Madav house theme, themes/house.json, the app's one look:

    border-radius:9px             ->  border-radius:var(--rd-9)         (999px -> --rd-pill)
    font-size:12.5px              ->  font-size:var(--fz-12_5)
    font-weight:600               ->  font-weight:var(--fw-600)
    transition:color .12s         ->  transition:color var(--du-120)
    box-shadow:0 6px 18px ...     ->  box-shadow:var(--sd-<key>)        (the shadow is kept in house.json, "shadowSteps")
    color:#dc3b2a                 ->  color:var(--cl-dc3b2a)            (rgba(0,0,0,.34) -> --cl-000000-340)

So a new rule may be written with plain values, as the house theme has them, and this tool run afterwards. The house theme
lifts nothing under the pointer: a rule does not move a thing up (translateY) on hover. Standard library only.

Four sizes and three weights (step HT3): a text size is snapped to the nearest of the theme's four (title 30, heading 16, text 14,
small 12.5; a tie goes up), and a weight to the nearest of its three (400, 500, 600; a tie goes up), so --check refuses any other.
A control's own text (a rule for a button, a field, a dropdown or .btn/.tb) is 14, the text size (the owner: "Madav's sizes, keep my
controls"); a short choice's row of buttons (a `seg`) keeps the small size of a chip. What the app does not design keeps its sizes and weights: a stretch of a stylesheet between the comments
`@sizes kept: <why>` and `@sizes kept end` (a slide's content, the Organization pages shown as slides, a chart's own drawing).

Two corners and two shadows (step HT4): a corner is snapped to the nearest of the theme's two, the box (9) and the small thing (6)
(a tie goes up); a circle (50%) and the ends of a control (--rd-pill, which a design theme may round on a slide) are left as they
are. A shadow is read layer by layer: a ring or a hard edge (no blur: a focus ring, the accent edge of the chosen thing, a hairline)
stays; a sheen (an inset light or shade with an offset or a blur, in a see-through colour) goes; a glow (a blur with no offset)
goes; what lifts a thing (an offset with a blur) becomes the theme's resting shadow, var(--shadow), or, when it is large (a blur of
16 or more, or an offset of 8 or more), the floating one, var(--shadow-float). So a box rests and only a floating thing floats.
A kept stretch keeps its corners and shadows too (a chart's lift, sheen and 3D: the owner's exception; a slide's content).
house.json's shadowSteps then holds only the shadows a stylesheet or a script still asks for.

Gaps and motion (step HT5): a gap, a padding or a margin written in px is snapped to the nearest step of the theme's scale, `space`
(4, 8, 12, 16, 24, 32; a tie goes up, and under 2 is no gap, 0) and written as its token, var(--sp-<n>) (a pull back, a negative
margin, as calc(-1*var(--sp-<n>))). Left as written: more than 32 (the room kept for a thing of its own size, an icon or a bar), a
negative margin of 2 or less (a line laid over its neighbour's, tiles sharing their lines), a length in em or %. A transition's or a
one-shot animation's duration is snapped to the nearer of the theme's two (motion.fast 120, motion.normal 200; a tie goes up) and its
curve becomes the one ease, var(--ease) (linear and steps stay); a delay keeps its time. An animation that repeats (work in progress,
the emblem) keeps its period and curve; the show's transitions (a value that reads --pz-dur, the seconds the reader chose) are kept
whole. Reduced motion stops it all: the theme sets the two durations to almost nothing (engine/theme.py). A kept stretch keeps its
gaps and its motion too (a slide's content, the Organization pages shown as slides, a chart's drawing and its motion).

One control height (step HT6): a rule for a button, a field, a dropdown or an icon button of the app (every selector of it ends at
button, input, select, textarea, .btn, .tb or .ib) writes no height of its own: a height or min-height of 24 to 44 px there becomes
var(--ctl-h), the theme's control height (32; 44 by touch). A list or menu row is var(--row-h) (28; 44 by touch), a button inside a
row of buttons the row less its insets; those are written so by hand. A kept stretch keeps its heights.

Under the pointer (step HT8): a thing of the app's own screens takes the accent's tint under the pointer and when pressed,
var(--accent-tint), and nothing else: in a rule whose every selector is under the pointer or pressed (:hover, :active; not the
chosen thing, .on, .open, [aria-expanded="true"] and the like), a transform, translate, scale, rotate, a filter (a brightening, a
glow) and a box-shadow are dropped, so nothing lifts, glows, grows, moves or gains a shadow. --check refuses what is left: such a
value in a rule that also names a thing not under the pointer (split it), and an accent edge under the pointer (a border in the
accent or the brand colour: the accent edge is the chosen thing's alone; write background:var(--accent-tint)). A kept stretch keeps
its hover rules (a chart's part lifts or brightens: the owner's exception; a slide's objects and their handles).

A tile's hover (step TH1, observation 303: "just highlight the border of the tile with a glow ... instead of the entire tile"): the
one exception to the tint. Between /* @tile hover: ... */ and /* @tile hover end */ a rule is a tile under the pointer and holds only
border-color:var(--acc) and box-shadow:var(--shadow),var(--shadow-focus) (the resting shadow and the house's focus ring; the ground
stays the tile's own); --check refuses anything else there, and a tile's hover anywhere else is HT8's tint.
"""
import hashlib
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SHEETS = [ROOT / "templates" / "shell.css", ROOT / "templates" / "styles" / "ib.css", ROOT / "templates" / "styles" / "portal.css"]
HOUSE = ROOT / "themes" / "house.json"

# the tokens a face gives (engine/theme.py writes them): a stylesheet does not define them again
FACE = ("bg", "panel", "panel-2", "line", "line-firm", "tx", "tx1", "tx2", "focus", "s2", "s2-weak", "s3", "s4", "c5", "warn", "warn-weak",
        "shadow", "shadow-hover", "glow", "ease", "font", "on-acc", "pop", "pop-line", "veil")
RADIUS_PROPS = ("--radius", "--r-in")
KEPT = re.compile(r"(/\*\s*@sizes kept:.*?\*/)(.*?)(/\*\s*@sizes kept end\s*\*/)", re.S)
TILE = re.compile(r"/\*\s*@tile hover:.*?\*/(.*?)/\*\s*@tile hover end\s*\*/", re.S)     # step TH1: a tile's one hover
TILE_HOVER = {"border-color": "var(--acc)", "box-shadow": "var(--shadow),var(--shadow-focus)"}
SEG = re.compile(r"seg\b|-sg\b")     # a short choice's row of buttons: its words are chips, the small size
CONTROL = re.compile(r"(?:^|[\s>+~])(?:button|input|select|textarea)\b[^\s>+~]*$|\.(?:btn|tb)(?![\w-])[^\s>+~]*$")
PRESSED = re.compile(CONTROL.pattern + r"|\.ib(?![\w-])[^\s>+~]*$")     # a control's rule, an icon button's too: its height is the control's
SIZE_PROPS = ("--t-head", "--t-body", "--t-intro", "--t-note", "--t-label")

NUM = r"(?:\d+\.\d+|\.\d+|\d+)"
COLOUR = re.compile(r"#[0-9A-Fa-f]{8}\b|#[0-9A-Fa-f]{6}\b|#[0-9A-Fa-f]{3,4}\b|rgba?\(\s*%s\s*,\s*%s\s*,\s*%s\s*(?:,\s*%s\s*)?\)" % (NUM, NUM, NUM, NUM))
DECL = re.compile(r"(?<![\w-])(-{0,2}[A-Za-z][\w-]*)(\s*:\s*)([^;{}]*)(?=[;}])")
HOLD = re.compile(r"/\*.*?\*/|url\([^)]*\)|\"[^\"]*\"|'[^']*'", re.S)


def trim(n):
    s = ("%.4f" % float(n)).rstrip("0").rstrip(".")
    return (s or "0").replace(".", "_")


def colour_key(text):
    """A colour as written -> the name of its step: six hex figures, then its alpha in thousandths when it has one."""
    t = text.strip()
    if t.startswith("#"):
        h = t[1:]
        if len(h) in (3, 4):
            h = "".join(c * 2 for c in h)
        a = int(h[6:8], 16) / 255.0 if len(h) == 8 else 1.0
        rgb = h[:6].lower()
    else:
        p = [float(x) for x in re.findall(NUM, t)]
        rgb = "%02x%02x%02x" % tuple(max(0, min(255, int(round(v)))) for v in p[:3])
        a = p[3] if len(p) > 3 else 1.0
    return rgb if a >= 1 else "%s-%d" % (rgb, int(round(a * 1000)))


def shadow_key(text):
    return hashlib.sha1(re.sub(r"\s+", " ", text.strip()).encode("utf-8")).hexdigest()[:6]


def _house_steps():
    h = json.loads(HOUSE.read_text(encoding="utf-8"))
    return (sorted(float(v) for v in h["sizes"].values()), sorted(int(v) for v in h["weights"].values()), float(h["sizes"]["text"]),
            sorted({float(h["corners"]["small"]), float(h["corners"]["box"])}), dict(h.get("shadowSteps") or {}),
            sorted({0.0} | {float(v) for v in h["space"].values()}), sorted({float(h["motion"]["fast"]), float(h["motion"]["normal"])}))


SIZES, WEIGHTS, TEXT, CORNERS, STEPS, SPACE, DURATIONS = _house_steps()
GAP_PROPS = re.compile(r"^(?:margin|padding|gap|row-gap|column-gap|grid-gap|grid-row-gap|grid-column-gap|scroll-margin|scroll-padding)(?:-[a-z-]+)?$|^--(?:pad|gap)$")
CURVE = re.compile(r"cubic-bezier\([^)]*\)|(?<![\w-])ease(?:-in-out|-in|-out)?\b(?!-)")
CORNER_PROPS = ("border-radius", "border-top-left-radius", "border-top-right-radius", "border-bottom-left-radius", "border-bottom-right-radius") + RADIUS_PROPS
SEE_THROUGH = re.compile(r"^(?:rgba\(|color-mix\(|#[0-9A-Fa-f]{8}$|#[0-9A-Fa-f]{4}$)")


def _commas(v):
    """A value cut at its commas outside brackets, each part as written (its spaces kept)."""
    out, depth, cur = [], 0, ""
    for ch in v:
        depth += ch == "("
        depth -= ch == ")"
        if ch == "," and depth == 0:
            out.append(cur)
            cur = ""
        else:
            cur += ch
    return out + [cur]


def _layers(v):
    out, depth, cur = [], 0, ""
    for ch in v:
        depth += ch == "("
        depth -= ch == ")"
        if ch == "," and depth == 0:
            out.append(cur.strip())
            cur = ""
        else:
            cur += ch
    return out + [cur.strip()] if cur.strip() else out


def _kind(layer):
    """What one layer of a shadow is: 'rest', 'float', 'drop' (a sheen or a glow) or 'keep' (a ring or a hard edge)."""
    if layer in ("var(--shadow)", "var(--shadow-hover)"):
        return "rest"
    if layer == "var(--shadow-float)":
        return "float"
    if layer == "var(--glow)":
        return "drop"
    held = []
    bare = re.sub(r"[\w-]*\((?:[^()]|\([^()]*\))*\)|#[0-9A-Fa-f]{3,8}\b|currentColor|transparent", lambda m: held.append(m.group(0)) or " ", layer)
    words = bare.split()
    inset = "inset" in words
    nums = [float(re.sub(r"px$", "", w)) for w in words if re.fullmatch(r"-?%s(?:px)?" % NUM, w)]
    if not nums:
        return "keep"
    x, y, blur = (nums + [0, 0, 0])[:3]
    colour = held[-1] if held else ""
    if inset:
        return "drop" if (x or y or blur) and SEE_THROUGH.search(colour) else "keep"
    if not blur:
        return "keep"
    if not x and not y:
        return "drop"
    return "float" if blur >= 16 or abs(y) >= 8 else "rest"


def house_shadow(v):
    """A shadow as the house has it: its rings and edges, then the resting or the floating shadow; 'none' when nothing is left."""
    keep, lift = [], None                               # the lift stands where the first layer that lifted stood
    for layer in _layers(v):
        k = _kind(re.sub(r"\s+", " ", layer))
        if k == "keep":
            keep.append(re.sub(r"\s+", " ", layer))
        elif k in ("rest", "float"):
            if lift is None:
                keep.append("\x01")
            lift = "float" if k == "float" or lift == "float" else "rest"
    return ",".join(x if x != "\x01" else ("var(--shadow-float)" if lift == "float" else "var(--shadow)") for x in keep) or "none"


HOVER_MOVE = ("transform", "translate", "scale", "rotate", "filter", "box-shadow")
CHOSEN = re.compile(r"\.(?:on|open|picked|sel|chosen|active|cur|over|hi|mn-on|def|dragging|drag|armed)(?![\w-])"
                    r"|\[aria-(?:expanded|pressed|selected|checked|current)=\"?true\"?\]|:checked")


def _top(s, ch):
    """s cut at ch outside brackets."""
    out, depth, cur = [], 0, ""
    for c in s:
        depth += (c in "([") - (c in ")]")
        if c == ch and depth == 0:
            out.append(cur)
            cur = ""
        else:
            cur += c
    return out + [cur]


def under_pointer(sel):
    """Whether a selector is a thing under the pointer or pressed, and not the chosen thing."""
    bare = re.sub(r":not\((?:[^()]|\([^()]*\))*\)", "", sel)
    return (":hover" in bare or ":active" in bare) and not CHOSEN.search(bare)


def calm(text, faults=None, name=""):
    """The hover rules outside kept stretches with nothing that moves, grows, glows or casts a shadow (step HT8); a tile's hover
    stretch holds the tile's one hover alone (step TH1)."""
    out, pos = [], 0
    for m in re.finditer(KEPT.pattern + "|" + TILE.pattern, text, re.S):
        out.append(_calm(text[pos:m.start()], faults, name, text, pos))
        if faults is not None and m.group(0).lstrip("/* ").startswith("@tile hover"):
            _tile(m.group(4), faults, name, text, m.start(4))
        out.append(m.group(0))
        pos = m.end()
    out.append(_calm(text[pos:], faults, name, text, pos))
    return "".join(out)


def _tile(part, faults, name, whole, at):
    """A tile's hover stretch (step TH1): every rule a tile under the pointer, holding only the border and the glow."""
    body = re.sub(r"/\*.*?\*/", lambda c: " " * len(c.group(0)), part, flags=re.S)
    for m in re.finditer(r"([^{}]*)\{([^{}]*)\}", body):
        line = whole.count("\n", 0, at + m.start(2)) + 1
        sel = m.group(1).strip()
        if sel.startswith("@") or not all(under_pointer(s.strip()) for s in _top(sel, ",") if s.strip()):
            faults.append("%s:%d: %s is not a tile under the pointer; a tile's hover stretch holds only that (step TH1)" % (name, line, sel))
        for d in _top(m.group(2), ";"):
            p, _, v = d.partition(":")
            p, v = p.strip(), re.sub(r"\s+", "", v)
            if p and TILE_HOVER.get(p) != v:
                faults.append("%s:%d: %s writes %s:%s under the pointer; a tile's hover is only %s (step TH1)" % (
                    name, line, sel, p, v, ";".join("%s:%s" % kv for kv in TILE_HOVER.items())))


def _calm(part, faults, name, whole, at):
    held = []

    def hold(m):
        held.append(m.group(0))
        return "\x00%d\x00" % (len(held) - 1)
    body = HOLD.sub(hold, part)
    back = lambda s: re.sub(r"\x00(\d+)\x00", lambda h: held[int(h.group(1))], s)

    def one(m):
        lead, decl = m.group(1), m.group(2)
        sel = re.sub(r"\x00\d+\x00", "", lead).strip()
        if sel.startswith("@") or (":hover" not in sel and ":active" not in sel):
            return m.group(0)
        sels = [s.strip() for s in _top(sel, ",") if s.strip()]
        under = [s for s in sels if under_pointer(s)]
        if not under:
            return m.group(0)
        parts = [d for d in _top(decl, ";") if d.strip()]
        if len(under) == len(sels) and faults is None:
            keep = [d for d in parts if not (d.partition(":")[0].strip() in HOVER_MOVE and d.partition(":")[2].strip() != "none")]
            if len(keep) != len(parts):
                decl = ";".join(keep)
        if faults is not None:
            line = whole.count("\n", 0, at + len(back(body[:m.start(2)]))) + 1
            for d in parts:
                p, _, v = d.partition(":")
                p, v = p.strip(), back(v).strip()
                if p in HOVER_MOVE and v not in ("none", "1", "0", "translateY(0)", "translate(0)", "scale(1)"):
                    faults.append("%s:%d: %s moves, grows, glows or casts a shadow under the pointer (%s:%s)" % (name, line, ",".join(under), p, v))
                if re.fullmatch(r"border(?:-(?:top|right|bottom|left))?(?:-color)?|outline(?:-color)?", p) and re.search(r"--acc|--brand", v):
                    faults.append("%s:%d: %s takes the accent edge under the pointer (%s:%s); the tint is var(--accent-tint)" % (name, line, ",".join(under), p, v))
        return lead + "{" + decl + "}"
    return back(re.sub(r"([^{}]*)\{([^{}]*)\}", one, body))


def nearest(n, steps):
    """The step nearest n; a tie goes to the larger."""
    return min(steps, key=lambda s: (abs(s - n), -s))


class Run:
    def __init__(self):
        self.shadows = {}
        self.left = []
        self.faces = {}
        self.kept = False       # inside a stretch whose sizes and weights are kept
        self.control = False    # the rule is a control's: its text is the text size
        self.pressed = False    # the rule is a control's or an icon button's: its height is the control height

    def fz(self, n):
        n = float(n)
        if self.kept:
            return trim(n)
        s = nearest(n, SIZES)
        if self.control and s < TEXT:
            s = TEXT
        return trim(s)

    def rd(self, n):
        return trim(n) if self.kept else trim(nearest(float(n), CORNERS))

    def fw(self, n):
        return n if self.kept else "%d" % nearest(int(n), WEIGHTS)

    def snap(self, value):
        value = re.sub(r"var\(--fz-([\d_]+)\)", lambda m: "var(--fz-%s)" % self.fz(m.group(1).replace("_", ".")), value)
        return re.sub(r"var\(--fw-(\d+)\)", lambda m: "var(--fw-%s)" % self.fw(m.group(1)), value)

    def colours(self, value):
        return COLOUR.sub(lambda m: "var(--cl-%s)" % colour_key(m.group(0)), value)

    def px(self, value, kind):
        def one(m):
            n = float(m.group(1))
            if n == 0:
                return m.group(0)
            if kind == "rd" and n >= 99:
                return "var(--rd-pill)"
            if kind == "rd":
                return "var(--rd-%s)" % self.rd(n)
            return "var(--%s-%s)" % (kind, trim(n))
        return re.sub(r"(?<![\w.-])(%s)px\b" % NUM, one, value)

    def times(self, value, snap=False, whole=False):
        """Durations as steps; with snap (a transition or a one-shot animation), each layer's duration (its first time) is the nearer
        of the theme's two and its curve the one ease; a delay keeps its time."""
        def one(m, first):
            ms = float(m.group(1)) * (1000 if m.group(2) == "s" else 1)
            if ms == 0:
                return m.group(0)
            return "var(--du-%s)" % trim(nearest(ms, DURATIONS) if first and snap and not self.kept else ms)
        def layer(v):
            seen = []
            pat = r"var\(--du-([\d_]+)\)|(?<![\w.-])(%s)(ms|s)\b" % NUM
            def each(m):
                first = not seen
                seen.append(1)
                if m.group(1):
                    ms = float(m.group(1).replace("_", "."))
                    return "var(--du-%s)" % trim(nearest(ms, DURATIONS) if first and snap and not self.kept else ms)
                return one(re.match(r"(%s)(ms|s)" % NUM, m.group(0)), first)
            v = re.sub(pat, each, v)
            if not snap or self.kept:
                return v
            v = CURVE.sub("var(--ease)", v)
            if whole and seen and not re.search(r"var\(--ease\)|\blinear\b|steps\(", v):    # no curve written: the browser's own ease
                v = v.rstrip() + " var(--ease)" + (" " if v != v.rstrip() else "")
            return v
        if "--pz-dur" in value:                         # the show's transition: its seconds as the reader chose
            return value
        return ",".join(layer(x) for x in _commas(value))

    def gaps(self, value):
        """A gap, padding or margin: each px length to its step of the scale, as var(--sp-<n>)."""
        if self.kept:
            return value
        value = re.sub(r"var\(--sp-(\d+)\)", lambda m: "var(--sp-%s)" % trim(nearest(float(m.group(1)), SPACE[1:])), value)
        def one(m):
            neg, n = m.group(1) == "-", float(m.group(2))
            if n > SPACE[-1] or (neg and n <= 2) or n == 0:
                return m.group(0)
            s = nearest(n, SPACE)
            if not s:
                return "0"
            return "calc(-1*var(--sp-%s))" % trim(s) if neg else "var(--sp-%s)" % trim(s)
        return re.sub(r"(?<![\w.-])(-?)(%s)px\b" % NUM, one, value)

    def shadow(self, value, box=False):
        v = value.strip()
        bang = ""
        if v.endswith("!important"):
            v, bang = v[:-10].strip(), "!important"
        if box and not self.kept:
            m = re.fullmatch(r"var\(--sd-([0-9a-f]{6})\)", v)
            if m and m.group(1) in STEPS:
                v = STEPS[m.group(1)]
            if not re.fullmatch(r"none|inherit|initial|unset|var\(--[\w-]+\)", v) or v in ("var(--shadow-hover)", "var(--glow)"):
                v = house_shadow(v)
            if v in ("none", "var(--shadow)", "var(--shadow-float)"):
                return (" " if value.startswith(" ") else "") + v + bang
        if v in ("none", "inherit", "initial", "unset") or re.fullmatch(r"var\(--[\w-]+\)", v) or not re.search(r"\d", v):
            return value
        if re.fullmatch(r"(var\(--[\w-]+\)\s*,?\s*)+", v):
            return value
        k = shadow_key(v)
        self.shadows[k] = re.sub(r"\s+", " ", v)
        return "var(--sd-%s)%s" % (k, bang)

    def value(self, prop, value):
        p = prop.lower()
        if p in CORNER_PROPS:
            value = re.sub(r"var\(--rd-(\d[\d_]*)\)", lambda m: "var(--rd-%s)" % self.rd(m.group(1).replace("_", ".")), value)
            return self.px(value, "rd")
        if p == "font-size" or p in SIZE_PROPS:
            return self.snap(self.px(value, "fz"))
        if p == "font-weight":
            return self.snap(re.sub(r"(?<![\w.-])([1-9]00|[1-9][0-9]0)\b(?!px)", lambda m: "var(--fw-%s)" % m.group(1), value) if re.fullmatch(r"\s*\d+\s*(!important)?\s*", value) else value)
        if p == "font":
            v = re.sub(r"^(\s*)([1-9][0-9]0)\b", lambda m: "%svar(--fw-%s)" % (m.group(1), m.group(2)), value)
            if "var(--fz-" in v:
                return self.snap(v)
            return self.snap(re.sub(r"(?<![\w.-])(%s)px\b" % NUM, lambda m: "var(--fz-%s)" % trim(m.group(1)), v, count=1))
        if p in ("transition", "transition-duration"):
            return self.times(value, True, p == "transition")
        if p == "transition-timing-function":
            return value if self.kept else CURVE.sub("var(--ease)", value)
        if p in ("animation", "animation-duration"):
            return value if "infinite" in value else self.times(value, True, p == "animation")
        if p in ("height", "min-height") and self.pressed and not self.kept:
            return re.sub(r"(?<![\w.-])(%s)px\b" % NUM, lambda m: "var(--ctl-h)" if 24 <= float(m.group(1)) <= 44 else m.group(0), value)
        if GAP_PROPS.match(p):
            return self.gaps(value)
        if p == "box-shadow":
            return self.shadow(value, True)
        if p in ("--shadow", "--shadow-hover", "--glow"):
            return self.shadow(value)
        return self.colours(value)

    def sheet(self, text, name, reference=None):
        """The stylesheet with its values as tokens; a kept stretch keeps its sizes and weights."""
        out, pos = [], 0
        for m in KEPT.finditer(text):
            out.append(self._sheet(text[pos:m.start()], name, reference))
            self.kept = True
            out.append(m.group(1) + self._sheet(m.group(2), name, reference) + m.group(3))
            self.kept = False
            pos = m.end()
        out.append(self._sheet(text[pos:], name, reference))
        return "".join(out)

    def _sheet(self, text, name, reference=None):
        """The stylesheet with its values as tokens. Comments, urls and quoted words are passed over."""
        held = []

        def hold(m):
            held.append(m.group(0))
            return "\x00%d\x00" % (len(held) - 1)
        body = HOLD.sub(hold, text)
        out, pos, faces = [], 0, {}
        for m in DECL.finditer(body):
            prop, sep, val = m.group(1), m.group(2), m.group(3)
            out.append(body[pos:m.start()])
            pos = m.end()
            self.control = self._control(body, m.start(), held)
            self.pressed = self._control(body, m.start(), held, PRESSED)
            new = self._around(prop, val) if "\x00" in val else self.value(prop, val)
            if prop.startswith("--") and prop[2:] in FACE:
                face = self._face(body, m.start(), held)
                raw = re.sub(r"\x00(\d+)\x00", lambda h: held[int(h.group(1))], val).strip()
                faces.setdefault(prop[2:], {}).setdefault(face, [])
                if raw not in faces[prop[2:]][face]:
                    faces[prop[2:]][face].append(raw)
                if reference is not None and raw == reference.get(prop[2:], {}).get(face):
                    # the face gives this token: the stylesheet does not say it again (the ; that follows goes with it)
                    if pos < len(body) and body[pos] == ";":
                        pos += 1
                    continue
            out.append(prop + sep + new)
        out.append(body[pos:])
        self.faces.setdefault(name, {}).update(faces)
        return re.sub(r"\x00(\d+)\x00", lambda h: held[int(h.group(1))], "".join(out))

    def _around(self, prop, val):
        parts = re.split(r"(\x00\d+\x00)", val)
        return "".join(p if p.startswith("\x00") else self.value(prop, p) for p in parts)

    @staticmethod
    def _control(body, at, held, kind=CONTROL):
        """Whether the rule a declaration is in is a control's: every selector of it ends at a button, a field or a dropdown."""
        start = body.rfind("{", 0, at)
        sel = body[max(body.rfind("}", 0, start), body.rfind("{", 0, start)) + 1:start]
        sel = re.sub(r"\x00(\d+)\x00", lambda h: held[int(h.group(1))], sel)
        sel = re.sub(r"/\*.*?\*/", "", sel, flags=re.S)
        sel = re.sub(r"\((?:[^()]|\([^()]*\))*\)", "()", sel).strip()
        parts = [s.strip() for s in sel.split(",") if s.strip()]
        return bool(parts) and all(kind.search(s) and not SEG.search(s) for s in parts)

    @staticmethod
    def _face(body, at, held):
        """Which face a declaration is for: dark when its rule or its media query says dark."""
        start = body.rfind("{", 0, at)
        sel_start = max(body.rfind("}", 0, start), body.rfind("{", 0, start)) + 1
        back = lambda t: re.sub(r"\x00(\d+)\x00", lambda h: held[int(h.group(1))], t)
        sel = back(body[sel_start:start])
        before = back(body[max(0, sel_start - 60):sel_start])
        if 'data-theme="dark"' in sel:
            return "dark"
        if "prefers-color-scheme" in before and "dark" in before and before.rstrip().endswith("{"):
            return "dark"
        return "light"


def main():
    # step WK1: only the four known switches; --help (or any other word) prints this file's head and changes nothing, where it
    # once rewrote the stylesheets and themes/house.json
    unknown = [a for a in sys.argv[1:] if a not in ("--check", "--dry", "--faces")]
    if unknown:
        print(__doc__)
        return 0 if all(a in ("-h", "--help") for a in unknown) else 2
    check = "--check" in sys.argv
    run = Run()
    house = json.loads(HOUSE.read_text(encoding="utf-8"))
    sys.path.insert(0, str(ROOT))
    from engine import theme
    reference = {}
    for key, token in theme.FACE:
        reference[token] = dict((face, house["faces"][face][key]) for face in ("light", "dark") if key in house["faces"][face])
    reference["ease"] = {"light": house["motion"]["ease"]}
    reference["on-acc"] = {"light": house["onAccent"]}
    changed, faults = [], []
    for f in SHEETS:
        was = f.read_text(encoding="utf-8")
        now = run.sheet(was, f.name, reference)
        calm(now if check else calm(now), faults, f.name)     # --check: what is written; else: what the drop leaves (by hand)
        now = calm(now)
        if now != was:
            changed.append(f.name)
            if not check and "--dry" not in sys.argv:
                f.write_text(now, encoding="utf-8", newline="\n")
    for x in faults:
        print(x)
    if check:
        if changed:
            print("these stylesheets write a value of their own: %s (run python3 tools/tokens.py)" % ", ".join(changed))
            return 1
        if faults:
            return 1
        return 0
    kept = dict(house.get("shadowSteps") or {})
    kept.update(run.shadows)
    asked = set()                                       # the shadows a stylesheet or a script still asks for
    for f in SHEETS + sorted((ROOT / "templates").rglob("*.js")):
        asked.update(re.findall(r"--sd-([0-9a-f]{6})\b", f.read_text(encoding="utf-8")))
    house["shadowSteps"] = dict(sorted((k, v) for k, v in kept.items() if k in asked))
    if "--faces" in sys.argv:
        print(json.dumps(run.faces, indent=1))
    if "--dry" in sys.argv:
        return 0
    HOUSE.write_text(json.dumps(house, indent=2, ensure_ascii=False) + "\n", encoding="utf-8", newline="\n")
    print("rewritten: %s; %d shadows kept in themes/house.json" % (", ".join(changed) or "nothing", len(house["shadowSteps"])))
    return 0


if __name__ == "__main__":
    sys.exit(main())
