"""One rail (observation 392, CS1): every row of two to six choices on the app's own screens is the house's one rail, the tray `.seg`
and its buttons `.seg-b`, one block written word for word in both stylesheets (the document's and the views' roots); the families
that drew it each their own way keep only where they stand, how wide and how their buttons share the row."""
import re
import unittest
from pathlib import Path
from engine import parts

ROOT = Path(__file__).resolve().parent.parent
TEMPLATES = ROOT / "templates"
MARK = "/* ---- one rail (observation 392, CS1"
END = "/* ---- end of one rail */"


def block(f):
    t = parts.read(f)
    i = t.index(MARK)
    return t[i:t.index(END, i) + len(END)].strip()


def css():
    return (TEMPLATES / "shell.css").read_text(encoding="utf-8") + (TEMPLATES / "styles" / "portal.css").read_text(encoding="utf-8")


class Rails(unittest.TestCase):
    def test_the_one_rail_is_one_block_in_both_stylesheets(self):
        a, b = block("shell.css"), block("styles/portal.css")
        self.assertEqual(a, b)
        self.assertEqual(parts.read("shell.css").count(MARK), 1)
        self.assertEqual(parts.read("styles/portal.css").count(MARK), 1)
        for part in (".seg{box-sizing:border-box;min-height:var(--ctl-h)", "padding:var(--sp-4);border:1px solid var(--line);border-radius:var(--rd-9);background:var(--panel)",
                     ".seg .seg-b{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;gap:var(--sp-8);height:calc(var(--ctl-h) - 2*var(--sp-4) - 2px);margin:0;padding-top:0;padding-bottom:0", "border-radius:var(--rd-6);background:transparent",
                     ":hover:not(:disabled,[aria-disabled=true],.on,[aria-checked=true],[aria-pressed=true]){background:var(--accent-tint)",
                     ".seg .seg-b:is(.on,[aria-checked=true],[aria-pressed=true]){background:var(--acc);color:var(--on-acc)}",
                     ".seg .seg-b:focus-visible{box-shadow:var(--shadow-focus)}", ".seg .seg-b:is(:disabled,[aria-disabled=true]){opacity:.4", "prefers-reduced-motion"):
            self.assertIn(part, a)
        # where a rail stands and how wide is weightless, so a family's own place wins; its look carries weight
        self.assertIn(":where(.seg){display:inline-flex", a)
        self.assertIn(":where(.seg-b){min-width:0;padding:0 var(--sp-12)", a)

    def test_no_family_draws_its_own_rail_again(self):
        """The look each family wrote of its own (a tray, a lit choice, a hover, a pill) is gone; their own places stay."""
        t = css()
        for gone in (".co-seg{", ".co-seg button", ".br-seg{", ".br-sg{", ".br-sg:hover", ".br-sg.on", ".ac-seg{", ".ac-seg button", ".wg-seg{display",
                     ".wg-sg{font:", ".wg-sg.on", ".wg-sg:hover", ".bi-rail", ".bi-seg svg", ".cz-sb", ".cz-seg", ".pz-o-seg button{", ".hs-sg{flex:1 1 0;display:grid",
                     ".wg-ab-tab{", ".wg-ab-tab.on", ".ops-tab.on", ".ca-seg button", ".cpk-tb.on", ".cpk-tb{all:unset", ".sel-seg{height", ".set-size.grp{gap:0",
                     ".menu.set .set-size.grp .tb", ".menu.set .cpk-tb+.cpk-tb", ".wg-box .wg-sg{height", ".fa-size .wg-sg{height", ".fb-size .wg-sg{height",
                     ".docs-bar .docs-kinds .sel-sg.on", ".ed-endsw .co-seg"):
            self.assertIsNone(re.search(r"(?:^|[}\n])" + re.escape(gone), t), gone)      # a rule of its own that starts so
        # no rule outside the block lights a rail's chosen button, or rounds or sizes a rail in a look of its own
        bare = re.sub(r"/\* ---- one rail \(observation 392.*?/\* ---- end of one rail \*/", "", t, flags=re.S)
        for m in re.finditer(r"([^{}]*)\{([^{}]*)\}", bare):
            sel, body = m.group(1).split("*/")[-1].strip(), m.group(2)
            ends = [re.split(r"[\s>+~]+", re.sub(r'"[^"]*"', '""', x).strip())[-1] for x in sel.split(",")]      # the thing the rule draws: the button itself, not what is in it
            if "@media" in sel or not any(re.search(r"\.seg-b\b|\.(?:wg|sel|br|hs|cpk)-(?:sg|tb)\b", e) for e in ends):
                continue
            if body == "background:var(--acc);color:var(--on-acc)" and all(".hs-sg" in e or "data-spot" in e for e in ends):
                continue      # a picture of the Help shows the choice it acts out lit, in the one rail's own look
            for prop in ("border-radius:", "background:var(--acc)", "height:calc("):
                self.assertNotIn(prop, body, "a rail's button drawn its own way: " + sel)

    def test_the_shell_sheet_writes_no_look_of_a_rail(self):
        views = parts.read("shell/views.js")
        seg = views[views.index("var SEGCSS"):views.index("// a small drawing before the words of a button")]
        for gone in ("border-radius", "background:", ".sel-sg{", "linear-gradient"):
            self.assertNotIn(gone, seg)
        self.assertIn('class: "seg sel-seg"', views)
        self.assertIn('class: "seg-b sel-sg"', views)

    def test_every_family_makes_the_one_rail(self):
        """The scripts that draw a row of choices name the one class pair."""
        want = {
            "panel.js": ['class: "seg pn-seg"', 'class: "seg pn-seg pn-only pn-flags"', 'class: "seg pn-seg pn-only pn-acts"'],
            "icons.js": ['class: "seg pn-seg icp-cseg"'],
            "bringin.js": ['class: "seg bi-seg"', 'wayHost.appendChild(seg("bi-way"'],
            "helpview.js": ['class: "seg hs-seg"', 'class: "seg-b hs-sg"', 'class: "seg br-seg hm-seg"'],
            "viewer.js": ['cls: "seg sel-seg"', 'cls: "seg-b sel-sg"'],
            "shell/admin.js": ['class: "seg adm-chips"'],
            "shell/archive.js": ['class: "seg ac-seg", role: "tablist"'],
            "shell/documents.js": ['class: "seg br-seg"', 'class: "seg-b br-sg"'],
            "shell/templates.js": ['class: "seg br-seg tp-kind"', 'class: "seg br-seg tp-ways"'],
            "shell/settings.js": ['class: "seg set-size grp"'],
            "shell/head.js": ['class: "seg cpk-two"', 'class: "seg cw-seg"'],
            "editor/screen.js": ['class: "seg ed-canv"'],
            "editor/drawing.js": ['class: "seg br-seg tp-hv-mode"'],
            "present/deck.js": ['class: "seg pz-kinds"'],
            "present/shapes.js": ['class: "seg pz-o-seg pz-tw-dir"'],
            # (step EN7) a chart's short choices are rows of the right panel in the window "A new chart" too: the window makes no rail of its
            # own any more, the one maker hands the panel a row of the kind `seg` and the panel draws its rail (`seg pn-seg`, above)
            "views/lib/widgets/optrows.js": ['ctl: "seg", tiles: true', 'ctl: "seg", key: key'],
            "views/lib/widgets/reading.js": ['cls: "seg wg-ab-tabs"'],
            "views/home.js": ['cls: "seg wg-seg fa-size"'],
        }
        for f, bits in want.items():
            src = parts.read(f)
            for b in bits:
                self.assertIn(b, src, f + ": " + b)
        for f in ("panel.js", "icons.js", "icons-unpacking.js", "keeping-app-alone.js", "../../packages/ground-keeping/src/icons.ts", "editor/screen.js", "present/deck.js", "shell/admin.js", "shell/head.js", "editor/drawing.js"):
            self.assertNotIn("co-seg", parts.read(f), f)
        self.assertNotIn("bi-rail", parts.read("bringin.js"))
        self.assertNotIn("wg-seg", parts.read("views/lib/widgets.js") + parts.read("../../packages/ground-words/src/plot-whether-less-measure.ts") + parts.read("../../packages/ground-counting/src/ledger.ts") + parts.read("views/lib/widgets-ledger-figure-asked-once.js") + parts.read("../../packages/ground-counting/src/columns.ts") + parts.read("views/lib/widgets-columns-lines-added.js") + parts.read("../../packages/ground-counting/src/figures.ts") + parts.read("views/lib/widgets-figures-rules-right.js") + parts.read("../../packages/ground-counting/src/order.ts") + parts.read("views/lib/widgets-order-members-stand.js") + "".join(parts.read("../../packages/ground-counting/src/" + f + ".ts") for f in ("beside-figures-several-measures", "dctl-does-line-pass", "dctl-press-mark", "fillmap-name-matched-country", "goal-borders-change-same", "lines-let-through-sums", "noted-period-over-whether", "tablook-totals-averages-changes", "times-period-line")))      # the KPI engine makes no rail of its own (step EN7): the home's tiles keep theirs
        self.assertNotIn(".wg-box .wg-sg", parts.read("styles/portal.css"))


if __name__ == "__main__":
    unittest.main()
