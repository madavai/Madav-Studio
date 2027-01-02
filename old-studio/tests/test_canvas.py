"""The canvas (templates/canvas.js, PORTAL.canvas): one model for a design theme's three canvases and a slide of one's own,
cleaned by one rule (docs/canvas-contract.md). Its checks need Node; they are skipped without it."""
import os
import re
import shutil
import subprocess
import unittest
from pathlib import Path
from tests.test_oldnames import WORDS
from engine import parts
from tests import moved

ROOT = Path(__file__).resolve().parent.parent
TEMPLATES = ROOT / "templates"


class Canvas(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_cleaner_on_good_untidy_and_hostile_documents(self):
        run = subprocess.run(["node", str(ROOT / "tools" / "check-canvas.mjs")], capture_output=True, text=True, cwd=str(ROOT))
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)

    def test_the_page_reads_the_canvas_first(self):
        """The canvas stands before the template reader, which reads its galleries and its geometry (the format ribbon that read them too is deleted since plan step OL2), and it
        goes along in a downloaded file (a presentation draws from it)."""
        shell = (TEMPLATES / "shell.html").read_text(encoding="utf-8")
        at = {k: shell.index('<script id="%s"' % k) for k in ("shell-canvas", "shell-brand", "shell-app", "shell-deckfile", "shell-present")}
        self.assertTrue(all(at["shell-canvas"] < at[k] for k in at if k != "shell-canvas"), at)
        self.assertNotIn("shell-ribbon", shell, "the format ribbon is deleted from the codebase (plan step OL2)")
        self.assertFalse((TEMPLATES / "ribbon.js").exists(), "templates/ribbon.js is deleted")
        self.assertRegex(shell, r'<script id="shell-canvas" data-part>\s*/\*@include canvas\.js\*/\s*</script>')
        built = __import__("engine.build.split", fromlist=["built"]).built()
        self.assertIn('<script id="shell-canvas" data-part>', built)

    def test_the_galleries_and_the_geometry_have_one_home(self):
        """The shapes' families, the arrowheads, the limits and the buttons' drawings are the canvas's; the format ribbon reads them
        there; the icons are the one icon picker's (templates/icons.js, step S11c), never a gallery of the canvas or the ribbon. a presentation program's forms (`preset`), a shape's outline (`geom`) and numbers as Python writes them are the
        canvas's; the page's reader of a slide reads them there. Nothing is written twice."""
        canvas = parts.read("canvas.js"); self.assertNotRegex(parts.read("../../packages/ground-figures/src/guides-units.ts") + parts.read("../../packages/ground-figures/src/model-rounding.ts") + parts.read("canvas-guides-units.js") + parts.read("canvas-model-rounding.js"), r"\b(?:var|let|const) (?:ICONS|ICON_NAMES) = ")
        brand = (TEMPLATES / "brand.js").read_text(encoding="utf-8") + (ROOT.parent / "packages" / "ground-values" / "src" / "brand-cleaner-drawings.ts").read_text(encoding="utf-8") + (ROOT.parent / "packages" / "ground-words" / "src" / "brand-names-words-colours.ts").read_text(encoding="utf-8") + "".join(p.read_text(encoding="utf-8") for p in sorted((ROOT.parent / "packages" / "ground-reading" / "src").glob("brand-*.ts")))
        shell = moved.shell()
        for name in ("ICONS", "ICON_NAMES"):
            self.assertNotRegex(canvas + (TEMPLATES / "cells-table-rules.js").read_text(encoding="utf-8") + (TEMPLATES / "cells-app-alone.js").read_text(encoding="utf-8"), r"\b(?:var|let|const) %s = " % name, name)
        for name in ("IC", "SHAPES", "NUMS", "HEADS"):
            self.assertRegex(canvas, r"\bvar %s = " % name)
        for name in ("preset", "plGeom", "plHead", "fixed", "poly", "callBox", "cloud", "wedge", "onOval"):
            self.assertNotRegex(brand, r"\bfunction %s\(" % name, name)
            self.assertRegex(canvas, r"\bfunction %s\(" % {"plGeom": "geom", "plHead": "head"}.get(name, name), name)
        self.assertIn("CV.preset(", brand)
        self.assertNotRegex(brand, r"\bplan: \{")      # the slide plan's rules (and their geom) went with the old theme screen (plan step D1)
        self.assertNotIn("PORTAL.ribbon.ICONS", brand)
        self.assertNotRegex(shell, r"\bRB\.(ICONS|ICON_NAMES|SHAPES)|PORTAL\.ribbon\.IC\b")

    def test_the_look_of_a_canvas_is_one_block_in_both_stylesheets(self):
        """The renderer draws into the document (a slide) and into a view's root (a slide of one's own, the editing screen's
        stage): the block "a canvas" stands in shell.css and styles/portal.css, word for word."""
        def block(f):
            t = parts.read(f)
            i = t.index("/* ---- a canvas (templates/canvas.js")
            j = t.find("\n/* ", i + 10)
            return t[i:j if j > 0 else len(t)].strip()
        a, b = block("shell.css"), block("styles/portal.css")
        self.assertEqual(a, b)
        for sel in (".cv .cv-o", ".cv .cv-n", ".cv .cv-go", ".cv .cv-tbl", ".cv .pz-an"):
            self.assertIn(sel, a)

    def test_the_renderer_names_no_colour_and_reads_the_contrast_rule_once(self):
        """The drawing reads every colour from the theme (its tokens, the brand's shades, the house face) and every font from the
        theme's fonts (a family and what stands in for it); present.js reads the contrast rule from the canvas."""
        canvas = parts.read("canvas.js")
        draw = canvas[canvas.index("// ---- colours: a token is read"):canvas.index("G.PORTAL.canvas = {")]
        self.assertEqual(sorted(set(re.findall(r"#[0-9A-Fa-f]{6}\b", draw))), ["#FFFFFF"])          # white is white; nothing else is typed
        self.assertEqual(re.findall(r"\b(?:rgba?|hsla?)\(\s*\d", draw), [])                         # no colour written as figures (a shadow's too)
        self.assertEqual(re.findall(r"\b(?:sans-serif|serif|monospace|system-ui|cursive|Segoe|Arial|Helvetica|Georgia|Roboto|Poppins|Times)\b", draw), [])   # no family typed
        present = parts.read("present.js")
        self.assertIn("PORTAL.canvas.legible(", present)
        self.assertIn("PORTAL.canvas.lum(", present)
        self.assertNotRegex(present, r"function ratio\(")

    def test_the_editing_screen_is_the_apps_alone(self):
        """The editing screen (templates/editor.js) is a part of the app only, never in a downloaded file; it and the panel (templates/panel.js)
        stand after the shell. The panel goes into a file with the show, whose options are its rows (step EN8); this device keeps the screen's own choices (portal.editor); their look is one block
        of shell.css that writes no value of its own (tools/tokens.py); they type no colour but white and no company's name."""
        shell = (TEMPLATES / "shell.html").read_text(encoding="utf-8")
        for k in ("shell-panel", "shell-editor"):
            tag = re.search(r'<script id="%s"[^>]*>' % k, shell)
            self.assertIsNotNone(tag, k)
            (self.assertNotIn if k == "shell-editor" else self.assertIn)("data-part", tag.group(0))
        self.assertLess(shell.index('<script id="shell-app"'), shell.index('<script id="shell-panel"'))
        self.assertLess(shell.index('<script id="shell-panel"'), shell.index('<script id="shell-editor"'))
        self.assertLess(shell.index('<script id="shell-editor"'), shell.index("<!--/page-->", shell.index('<script id="shell-editor"')))
        self.assertIn('"portal.editor": 1', (TEMPLATES / "keeping-app-alone.js").read_text(encoding="utf-8"))
        css = (TEMPLATES / "shell.css").read_text(encoding="utf-8")
        self.assertIn("/* ---- the editing screen (templates/editor.js", css)
        for f in ("editor.js", "panel.js"):
            js = parts.read(f) + (parts.read("editor-tabletools-formula-typed-said.js") if f == "editor.js" else "")
            self.assertEqual(sorted(set(re.findall(r"#[0-9A-Fa-f]{6}\b", js)) - {"#FFFFFF"}), [], f)
            self.assertNotRegex(js, "|".join(WORDS) + r"|Focus\.pptx", f)

    def test_the_chooser_is_one_component_that_owes_nothing_to_slides(self):
        """The chooser (templates/chooser.js, PORTAL.chooser; plan step S12c): one window of groups of cards made from a description.
        It is a part of the app only (never in a downloaded file), stands right after the shell (step WL1: who opens it waits for it,
        PORTAL.late.ask), which hands it its row of themes as a description, and holds no rule of what it offers: it names no canvas, slide, theme or layout, types no colour and no
        company's name; its look is one block of shell.css."""
        shell = (TEMPLATES / "shell.html").read_text(encoding="utf-8")
        tag = re.search(r'<script id="shell-chooser"[^>]*>', shell)
        self.assertIsNotNone(tag)
        self.assertNotIn("data-part", tag.group(0))
        self.assertLess(shell.index('<script id="shell-app"'), shell.index('<script id="shell-chooser"'))
        js = (TEMPLATES / "chooser.js").read_text(encoding="utf-8")
        code = "\n".join(re.sub(r"\s{2,}//.*$", "", line) for line in js.split("\n") if not line.strip().startswith("//"))      # its notes aside
        self.assertIn("P.chooser = ", code)
        self.assertNotRegex(code, r"\b(canvas|slides?|layouts?|themes?|decks?)\b")
        self.assertEqual(re.findall(r"#[0-9A-Fa-f]{6}\b", js), [])
        self.assertNotRegex(js, "|".join(WORDS))
        self.assertIn("/* ---- the chooser (templates/chooser.js", (TEMPLATES / "shell.css").read_text(encoding="utf-8"))
        app = parts.read("shell.js")
        self.assertRegex(app, r"CH = PORTAL\.chooser")      # the row of themes a template, a deck brought in and the assistant's card are made in
        self.assertIn("CH.row(", app)
        self.assertIn("P.chooser.open(", parts.read("editor.js"))      # a slide's chart window (plan step S14)

    def test_the_templates_screen_is_the_one_place_to_start(self):
        """Round step R4 (the owner's observations 39 and 43): New presentation, New dashboard and New slide open the Templates screen;
        the New slide window and the seven layouts are out of the codebase; the theme is the shell's one dropdown; the description pane
        reads a description pasted as people paste it, and its folder is handed on (a comment had swallowed `into`)."""
        app = moved.shell()
        canvas = parts.read("canvas.js") + parts.read("../../packages/ground-figures/src/guides-units.ts") + parts.read("../../packages/ground-figures/src/model-rounding.ts") + parts.read("canvas-guides-units.js") + parts.read("canvas-model-rounding.js")
        home = (TEMPLATES / "views" / "home.js").read_text(encoding="utf-8")
        assist = (TEMPLATES / "assist.js").read_text(encoding="utf-8") + (ROOT.parent / "packages" / "ground-values" / "src" / "assist-cleaner-description.ts").read_text(encoding="utf-8")
        for gone in ('id: "ns-win"', '"ns-layouts"', '"slide-make"', "C.LAYOUTS", "C.sampled(", "C.layout("):
            self.assertNotIn(gone, app)
        for gone in ("var LAYOUTS", "function layout(", "function sampled("):
            self.assertNotIn(gone, canvas + (TEMPLATES / "cells-table-rules.js").read_text(encoding="utf-8") + (TEMPLATES / "cells-app-alone.js").read_text(encoding="utf-8"))
        self.assertIn("function unfilled(", canvas)      # a layout's places stay: a template's slides use them
        self.assertNotIn("docs-new-tpl", home)
        self.assertNotIn("docs-new-desc", home)
        self.assertIn("drop: thDrop", app)
        self.assertRegex(app, r"\n    into: function \(f\) \{ docInto = f \|\| null; \}")
        self.assertIn("function loose(", assist)

    def test_the_rule_that_lines_boxes_up_owes_nothing_to_slides(self):
        """Smart guides, equal spacing and the same size are one rule on plain boxes (PORTAL.canvas.snap; plan step S6b). It names no
        slide, theme, kind of thing or part of the page, reads nothing of the document and types no colour: the editing screen asks
        it from its one gesture and draws what it returns, and keeps no rule of its own for where a thing goes."""
        canvas = parts.read("canvas.js")
        i = canvas.index("var SNAP_AX = ")
        j = canvas.index("G.PORTAL.canvas.snap = snap;", i)
        body = canvas[i:j]
        self.assertNotIn("/*>app*/", canvas[canvas.rindex("/*app<*/", 0, i):j])      # the app's alone: a downloaded file, which changes nothing, does not carry it
        self.assertLess(j, canvas.index("/*>app*/", j))
        code = "\n".join(re.sub(r"\s{2,}//.*$", "", line) for line in body.split("\n") if not line.strip().startswith("//"))      # its notes aside
        self.assertIn("function snap(d)", code)
        self.assertNotRegex(code, r"\b(themes?|slides?|canvas|decks?|shapes?|logo|tables?|title|document|window|PORTAL)\b")
        self.assertEqual(re.findall(r"#[0-9A-Fa-f]{6}\b", code), [])
        editor = parts.read("editor.js") + parts.read("editor-tabletools-formula-typed-said.js")
        self.assertGreaterEqual(editor.count("C.snap("), 4)          # a place drawn, a move, one thing sized, several sized as one
        self.assertNotRegex(editor, r"function (lines|meet|guides)\(")   # the screen's former rule of its own is gone

    def test_the_rule_of_adjust_handles_owes_nothing_to_slides(self):
        """A form's adjust handles are one rule on its name, its box and its adjustments (PORTAL.canvas.adjust; round step R10),
        beside `snap` and `join`: where each handle stands and what a handle moved to a point makes of the adjustments. It names
        no slide, theme or part of the page and types no colour; the editing screen draws the handles and asks it."""
        canvas = parts.read("canvas.js")
        i = canvas.index("function shaping(p, w, h, g)")
        j = canvas.index("G.PORTAL.canvas.adjust = adjust;", i)
        self.assertLess(canvas.rindex("/*app<*/", 0, i), i)
        self.assertLess(j, canvas.index("/*>app*/", j))
        code = "\n".join(line for line in canvas[i:j].split("\n") if not line.strip().startswith("//"))
        self.assertNotRegex(code, r"\b(themes?|slides?|canvas|decks?|logo|tables?|title|document|window|PORTAL)\b")
        self.assertEqual(re.findall(r"#[0-9A-Fa-f]{6}\b", code), [])
        editor = parts.read("editor.js")
        self.assertIn('C.adjust({ op: "handles"', editor)
        self.assertIn('C.adjust({ op: "move"', editor)

    def test_the_rule_that_merges_outlines_owes_nothing_to_slides(self):
        """Merging forms is one rule on outlines (PORTAL.canvas.outline, .merge; round step R14), beside `snap`, `join` and
        `adjust`: plain points in, pieces out. It names no slide, theme or part of the page, types no colour and uses no
        library; the editing screen asks it, and a free form is kept by the cleaner and its strict copy in the store."""
        canvas = parts.read("canvas.js")
        i = canvas.index("function flat(ds, tol)")
        j = canvas.index("G.PORTAL.canvas.outline = outline;", i)
        self.assertLess(canvas.rindex("/*app<*/", 0, i), i)
        self.assertLess(j, canvas.index("/*>app*/", j))
        code = "\n".join(line for line in canvas[i:j].split("\n") if not line.strip().startswith("//"))
        self.assertNotRegex(code, r"\b(themes?|slides?|canvas|decks?|logo|tables?|title|document|window|PORTAL|require|import)\b")
        self.assertEqual(re.findall(r"#[0-9A-Fa-f]{6}\b", code), [])
        editor = parts.read("editor.js")
        self.assertIn("C.merge({ op: op, things: list.map(outlineOf)", editor)
        store = (ROOT / "functions" / "api" / "store.js").read_text(encoding="utf-8")
        self.assertIn("function freeBoth(v, w, s)", canvas)
        self.assertIn("function cvFree(v, w, s)", store)
        self.assertIn("<a:custGeom>", (TEMPLATES / "deckfile.js").read_text(encoding="utf-8"))

    def test_the_rule_of_points_owes_nothing_to_slides(self):
        """A form's points (PORTAL.canvas.points, .smooth; round step R15), beside `outline` and `merge`: plain points in, plain
        points out. It names no slide, theme or part of the page, types no colour and uses no library; the editing screen asks it,
        and a free form's curves are kept by the cleaner and its strict copy in the store."""
        canvas = parts.read("canvas.js")
        i = canvas.index("var KINDN = ")
        j = canvas.index("G.PORTAL.canvas.points = points;", i)
        self.assertLess(canvas.rindex("/*app<*/", 0, i), i)
        self.assertLess(j, canvas.index("/*>app*/", j))
        code = "\n".join(line for line in (canvas[i:j] + (ROOT.parent / "packages" / "ground-reading" / "src" / "forms-drawing-file-read.ts").read_text(encoding="utf-8")).split("\n") if not line.strip().startswith("//"))
        self.assertNotRegex(code, r"\b(themes?|slides?|canvas|decks?|logo|tables?|title|document|window|PORTAL|require|import)\b")
        self.assertEqual(re.findall(r"#[0-9A-Fa-f]{6}\b", code), [])
        editor = parts.read("editor.js")
        self.assertIn("C.points({ op: \"read\"", editor)
        self.assertIn("C.smooth(", editor)
        self.assertIn("q.fq = ", (ROOT / "functions" / "api" / "store.js").read_text(encoding="utf-8"))
        self.assertIn("a:cubicBezTo", (TEMPLATES / "deckfile.js").read_text(encoding="utf-8"))

    def test_the_rule_that_joins_lines_owes_nothing_to_slides(self):
        """Lines that stay joined are one rule on plain boxes and points (PORTAL.canvas.join; plan step S6c), beside `snap`: the dots
        of a box, the dot an end would join, a line's place from end to end and the lines brought along. It names no slide, theme,
        kind of thing or part of the page, reads nothing of the document and types no colour: the editing screen draws the dots and
        asks it, and whatever changes a thing's place there asks it to bring the joined lines along. What may hold a line's end and
        what a line keeps of its joins is the model's (page and store alike); the presentation writer names the presentation format's own sites."""
        canvas = parts.read("canvas.js")
        i = canvas.index("var JOIN_OUT = ")
        j = canvas.index("G.PORTAL.canvas.join = join;", i)
        body = canvas[i:j]
        self.assertNotIn("/*>app*/", canvas[canvas.rindex("/*app<*/", 0, i):j])      # the app's alone, as `snap` is
        self.assertLess(j, canvas.index("/*>app*/", j))
        code = "\n".join(re.sub(r"\s{2,}//.*$", "", line) for line in body.split("\n") if not line.strip().startswith("//"))      # its notes aside
        self.assertIn("function join(d)", code)
        self.assertNotRegex(code, r"\b(themes?|slides?|canvas|decks?|shapes?|logo|tables?|title|document|window|PORTAL)\b")
        self.assertEqual(re.findall(r"#[0-9A-Fa-f]{6}\b", code), [])
        editor = parts.read("editor.js")
        # the dots drawn; the dot an end would join (a line drawn: its start and its end; an end dragged; the tool in hand); a line
        # laid from end to end (drawn, an end dragged); the lines brought along
        self.assertGreaterEqual(editor.count("C.join("), 9)
        self.assertIn('C.join({ op: "follow"', editor)
        self.assertRegex(editor, r"var before = snap\(\); fn\(\); rejoinAll\(\);")      # every change brings the joined lines along
        # what may hold a line's end, the lines that bend and the ways they take: the same in the page's rule and in the store's copy
        store = (ROOT / "functions" / "api" / "store.js").read_text(encoding="utf-8")
        held = re.search(r"JOINS = (\{[^}]*\})", canvas).group(1)
        self.assertIn("CV_JOINS = " + held, store)
        # (round step R9: ways of four and five parts, how many bends each way has, how many sites a join may name)
        ways = '["v", "hv", "vh", "h4", "v4", "h5", "v5"]'
        self.assertIn('var BENDS = ["elbow", "curve"], WAYS = ' + ways, canvas)
        self.assertIn('const CV_BENDS = ["elbow", "curve"], CV_WAYS = ' + ways, store)
        wayn = re.search(r"WAYN = (\{[^}]*\})", canvas).group(1)
        self.assertIn("CV_WAYN = " + wayn, store)
        self.assertIn("SITE_MAX = 24", canvas)
        self.assertIn("CV_SITE_MAX = 24", store)
        # each form's sites are one table of plain values beside the rule; the screen and the writer ask it, and a line's bends
        # are moved through the rule (round step R9)
        self.assertIn("function sites(q)", canvas)
        self.assertIn("function route(w, h, way, bend)", canvas)
        self.assertIn("C.sites(", editor)
        self.assertIn('C.join({ op: "bend"', editor)
        self.assertIn('C.join({ op: "path"', editor)
        # a joined line is the presentation format's own connector: its start and its end name the shape and one of its sites
        pptx = (TEMPLATES / "deckfile.js").read_text(encoding="utf-8")
        self.assertIn("C.sites(", pptx)
        for name in ("stCxn", "endCxn", "bentConnector2", "curvedConnector2", "curvedConnector3", "bentConnector5", "curvedConnector5"):
            self.assertIn(name, pptx)

    def test_steps_on_a_slide_are_one_rule_that_owes_nothing_to_slides(self):
        """Steps on a slide (plan step S14b; the owner's observation 25) are one rule on plain values (PORTAL.canvas.step: the steps in
        order, the things with the steps each shows in, the step chosen, what the others do) beside what lays its answer on a drawing
        (stepShow) and a drawing's steps made live (stepper). The rule names no slide, theme or kind of thing and types no colour; the
        three stand outside the app's marks, so a downloaded presentation plays the steps. The editing screen, the read view, a
        presentation and the presentation file all ask them, and every new word speaks French and Spanish."""
        canvas = parts.read("canvas.js")

        def outside(i):
            a = canvas.rfind("/*app<*/", 0, i)
            return a < 0 or canvas.find("/*>app*/", a, i) >= 0
        i, j = canvas.index("  function step(d) {"), canvas.index("  //   stepShow(root, at, o)")
        code = "\n".join(re.sub(r"\s{2,}//.*$", "", line) for line in canvas[i:j].split("\n") if not line.strip().startswith("//"))
        self.assertNotRegex(code, r"\b(themes?|slides?|canvas|decks?|shapes?|logo|tables?|title|document|window|PORTAL)\b")
        self.assertEqual(re.findall(r"#[0-9A-Fa-f]{6}\b", code), [])
        for f in ("  function step(d) {", "  function stepShow(root, at, o) {", "  function stepper(o) {", "    function stripOf(n, q) {"):
            self.assertTrue(outside(canvas.index(f)), f + " stands outside the app's marks")
        self.assertIn("step: step, stepShow: stepShow, stepper: stepper", canvas)
        self.assertIn('steps: { where: ["slide"]', canvas)                # a slide's own: never a theme's
        editor = parts.read("editor.js")
        self.assertGreaterEqual(editor.count("C.stepShow("), 2)             # the slide drawn, a thing drawn again during a gesture
        self.assertIn("C.stepId(", editor)
        slide = (TEMPLATES / "views" / "lib" / "slide.js").read_text(encoding="utf-8")
        self.assertIn("PORTAL.canvas.stepper(", slide)
        present = parts.read("present.js")
        self.assertIn("Cv.step(", present)                                  # a slide per step in a presentation file
        self.assertIn("sc.walk(", present)                                  # the arrows walk the steps
        pptx = (TEMPLATES / "deckfile.js").read_text(encoding="utf-8")
        self.assertRegex(pptx, r'q\.k === "steps"')                          # the strip drawn as the slide draws it
        shell = parts.read("shell.js") + parts.read("shell/languages.js")      # the words, a script of their own (step SZ1)
        for w in ("Step strip", "Play the flow", "Stop", "Shows in", "Outside the step", "Dimmed", "Hidden", "As they are", "Each step", "Add a step", "Steps on a slide",
                  "One slide, everything shown", "A slide per step", "Steps stand on slides", "Steps stand on slides of your own"):
            m = re.search(r'\["' + re.escape(w) + r'", "([^"]+)", "([^"]+)"\]', shell)
            self.assertTrue(m, w + " speaks French and Spanish")
        self.assertIn('[/^Step (\\d+|[A-I])$/, ["Étape $1", "Paso $1"]]', (ROOT.parent / "packages" / "ground-words" / "src" / "languages.ts").read_text(encoding="utf-8"))      # 2, or B where the strip says A B C (step N16)

    def test_triggers_on_any_object_are_one_rule_that_owes_nothing_to_slides(self):
        """What a click on a thing does (plan step S14c; the owner's observation 25a) is one rule on plain values (PORTAL.canvas.trigger:
        the things with what each click does and their groups, what clicks changed before, the thing clicked -> what is hidden, what is
        lit, where to go). It names no slide, theme or kind of thing and types no colour, and stands outside the app's marks with the
        stepper that holds its state, so a downloaded presentation acts on the clicks too. A slide's own things alone keep a click (no
        theme holds one). The editing screen, the read view, a presentation and the presentation file ask it, and every new word speaks
        French and Spanish."""
        canvas = parts.read("canvas.js")

        def outside(i):
            a = canvas.rfind("/*app<*/", 0, i)
            return a < 0 or canvas.find("/*>app*/", a, i) >= 0
        i, j = canvas.index("  function actOf(v) {"), canvas.index("  //   stepShow(root, at, o)")
        code = "\n".join(re.sub(r"\s{2,}//.*$", "", line) for line in canvas[i:j].split("\n") if not line.strip().startswith("//"))
        self.assertIn("function trigger(d) {", code)
        self.assertNotRegex(code, r"\b(themes?|slides?|canvas|decks?|shapes?|logo|tables?|title|document|window|PORTAL)\b")
        self.assertEqual(re.findall(r"#[0-9A-Fa-f]{6}\b", code), [])
        for f in ("  function trigger(d) {", "  function onOf(v, o) {", "  function stepper(o) {"):
            self.assertTrue(outside(canvas.index(f)), f + " stands outside the app's marks")
        self.assertIn("trigger: trigger, ON_DO: ON_DO, ON_GO: ON_GO, onOf: onOf", canvas)
        self.assertIn("ON_K = { shape: 1, text: 1, pic: 1, icon: 1, table: 1, chart: 1, blk: 1 }", canvas)
        a0 = canvas.index("    if (slide) {                                                      // a slide's own"); a1 = canvas.index("    if (sp) {", a0)
        self.assertTrue(a0 < canvas.index("if (ON_K[k])") < a1, "a click is kept on a slide's own things alone")
        # plan step OL-3b: the same cleaner keeps a dashboard tile's click when it is asked for a tile (the tile's id rule, "a tab")
        self.assertIn('if (tile && v.go === ON_TAB) {', canvas)
        self.assertIn('ON_TAB = "tab"', canvas)
        self.assertIn("(ON_GO.indexOf(v.go) >= 0 || v.go === ON_TAB)", canvas)
        editor = parts.read("editor.js")
        for w in ("function clickSec(", "function onTidy(", "fn(); rejoinAll(); onTidy();", "M.click = function () { return q && trigable(q) ? clickSec(q) : null; };"):      # the card's place is the one table's since plan step OL1
            self.assertIn(w, editor)
        slide = (TEMPLATES / "views" / "lib" / "slide.js").read_text(encoding="utf-8")
        self.assertIn("go: follow", slide)
        self.assertIn("host._cvLive", slide)
        present = parts.read("present.js")
        self.assertIn("function goTo(to)", present)
        self.assertIn("host._cvLive", present)
        self.assertIn("link: slideFile", present)
        pptx = (TEMPLATES / "deckfile.js").read_text(encoding="utf-8")
        for w in ('nodeType="interactiveSeq"', "ppaction://hlinksldjump", "C.onOf(q.on)"):
            self.assertIn(w, pptx)
        shell = parts.read("shell.js") + parts.read("shell/languages.js")      # the words, a script of their own (step SZ1)
        for w in ("On click", "Does", "Shows things", "Hides things", "Shows or hides things", "Highlights things", "Goes somewhere", "Things", "1 thing", "Choose things",
                  "Goes to", "A step of this slide", "Another slide", "A page of the portal", "Which", "choosing what a click acts on"):
            m = re.search(r'\["' + re.escape(w) + r'", "([^"]+)", "([^"]+)"\]', shell)
            self.assertTrue(m, w + " speaks French and Spanish")
        self.assertIn("some clicks have no twin in a presentation file and are left out", shell)

    def test_a_tables_look_is_one_rule_in_the_themes_colours(self):
        """A table's look (plan step S13b) is one rule, PORTAL.canvas.tlook, over a gallery of styles that are descriptions in the
        theme's colours (PORTAL.canvas.TSTYLES): a style types no colour and no font, only the names of the theme's tokens with a
        strength and a width. The renderer, the presentation writer and the editing screen all read what a cell and a line show from
        that rule, so the slide, the file and the panel agree; the screen keeps no rule of its own for a style."""
        canvas = parts.read("canvas.js")
        i = canvas.index("var TSTYLES = [")
        j = canvas.index("var TSTYLE = {}", i)
        styles = canvas[i:j]
        self.assertEqual(re.findall(r"#[0-9A-Fa-f]{3,8}\b", styles), [])                 # no colour typed
        self.assertNotRegex(styles, r"rgba?\(|font|px|pt\b")
        tokens = set(re.findall(r'"(\w+)"', re.search(r"var TOKENS = (\[[^\]]*\])", canvas).group(1)))
        used = set(re.findall(r'\["(\w+)", \d+', styles)) | set(re.findall(r'c: "(\w+)"', styles))
        self.assertTrue(used and used <= tokens, sorted(used - tokens))                  # every colour of a style is one of the theme's, by its name
        keys = re.findall(r'^    \["(\w+)", "([^"]+)", \{', styles, re.M)
        self.assertEqual(len(keys), 8)                                                   # the gallery: eight styles, the plain grid first
        self.assertEqual(keys[0][0], "grid")
        self.assertIn("function tlook(q, P, ground)", canvas)
        self.assertIn("TSTYLES: TSTYLES, tlook: tlook", canvas)
        # one rule read by all three: the slide as drawn, the presentation file, the editing screen's panel and gallery
        draw = canvas[canvas.index("    function tableOf(n, q) {"):canvas.index("    function chartOf(n, q) {")]
        self.assertIn("tlook(q, P, gr)", draw)
        pptx = (TEMPLATES / "deckfile.js").read_text(encoding="utf-8")
        self.assertIn("C.tlook(q, P,", pptx)
        self.assertNotIn("tableStyleId", pptx)                                           # the cells' own properties, never a named table style
        for name in ("firstRow", "lastRow", "firstCol", "lastCol", "bandRow", "bandCol", "lnL", "lnR", "lnT", "lnB", "gradFill"):
            self.assertIn(name, pptx)
        editor = parts.read("editor.js") + parts.read("editor-tabletools-formula-typed-said.js")
        # (step TE4a) the editing screen's own gallery and look cards are deleted: a table's cards are the one set of every table (templates/tcards.js),
        # whose gallery is drawn from the one engine's list of styles by its own answer of how a cell is drawn
        self.assertNotIn("C.tlook(", editor); self.assertNotIn("C.TSTYLES", editor)
        cards = (TEMPLATES / "tcards.js").read_text(encoding="utf-8")
        self.assertIn("X.rules.TSTYLES.map(", cards); self.assertIn("X.draws(s, r, c,", cards)
        self.assertIn("P.tcards(tbHost())", editor)
        for key in ("accent", "bands", "ruled", "frame", "filled"):                      # the screen names no style of its own (the keys that are no common word)
            self.assertIn(key, [k for k, n in keys])
            self.assertNotIn('"' + key + '"', editor, key)
        # the words of the gallery and the switches speak French and Spanish
        shell = parts.read("shell.js") + parts.read("shell/languages.js")      # the words, a script of their own (step SZ1)
        for key, name in keys:
            self.assertIn('["' + name + '", "', shell, name)
        for name in ("Total row", "Banded rows", "First column", "Last column", "Banded columns", "Delete row", "Delete column", "Row deleted", "Column deleted"):
            self.assertIn('["' + name + '", "', shell, name)

    def test_a_tables_figures_and_a_fills_words_are_central_rules(self):
        """A table's cells and the extras from a spreadsheet (plan step S13c). What a cell shows beyond its words is said once, in
        the canvas: a figure read as it was typed and written by its format (`tnum`, `tfmt`), a total worked out (`tsay`), colour
        by value (`tlook`); the renderer, the presentation writer and the editing screen read them there. What a fill writes and the
        order a sort gives are two rules on plain words (`series`, the app's alone, and `order`), that name nothing of slides, themes
        or tables, so any other grid of words can ask them. No rule types a currency's sign: the app's one rule gives it."""
        canvas = parts.read("canvas.js") + parts.read("../../packages/ground-figures/src/guides-units.ts") + parts.read("../../packages/ground-figures/src/model-rounding.ts") + parts.read("canvas-guides-units.js") + parts.read("canvas-model-rounding.js")
        i = canvas.index("function seriesOf(d)")
        j = canvas.index("G.PORTAL.canvas.series = seriesOf;", i)
        self.assertNotIn("/*>app*/", canvas[canvas.rindex("/*app<*/", 0, i):j])      # the fill is the app's alone, as `snap` and `join` are
        # the names that follow one another and the order: the table's rules ask both in a downloaded file too (step EN11; tests/test_slice.py)
        k = canvas.index("var RUNS_ON = [")
        body = canvas[k:canvas.index("/*app<*/", k)] + canvas[i:j]
        self.assertLess(j, canvas.index("/*>app*/", j))
        code = "\n".join(re.sub(r"\s{2,}//.*$", "", line) for line in body.split("\n") if not line.strip().startswith("//"))      # their notes aside
        self.assertIn("function seriesOf(d)", code)
        self.assertIn("function orderOf(d)", code)
        self.assertNotRegex(code, r"\b(themes?|slides?|canvas|decks?|shapes?|logo|tables?|cells?|rows?|title|document|window|PORTAL)\b")
        self.assertEqual(re.findall(r"#[0-9A-Fa-f]{6}\b", code), [])
        self.assertIn("G.PORTAL.canvas.order = orderOf;", canvas)
        # one rule each for a figure as it is read, as it is written and for what a cell shows; they stand outside the app's marks
        # (a downloaded file draws a table with them)
        rules = (TEMPLATES / "cells-table-rules.js").read_text(encoding="utf-8")      # where they have moved: a script of its own before the canvas, carried by a downloaded file whole
        self.assertNotIn("/*app<*/", rules)
        for name in ("function tnum(", "function tfmt(", "function tsay(", "function tbody("):
            self.assertEqual((rules + canvas + (TEMPLATES / "cells-app-alone.js").read_text(encoding="utf-8")).count(name), 1, name)
            # the canvas's first part, the formula rules, ends with marks of its own since step DA4b (a formula as picks, the app's
            # alone): the canvas's own marks are the first after that part
            self.assertIn(name, rules)
        self.assertIn("tnum: tnum, tfmt: tfmt, tsay: tsay, tbody: tbody", canvas)
        draw = canvas[canvas.index("    function tableOf(n, q) {"):canvas.index("    function chartOf(n, q) {")]
        self.assertIn("SAY = tsay(q)", draw)                                              # the slide as drawn
        self.assertIn("valueBar(td, K);", draw)                                          # a data bar is drawn from the look's one rule, by the one drawing a chart that is a table has too (step GF1b)
        self.assertEqual((canvas + (TEMPLATES / "cells-table-rules.js").read_text(encoding="utf-8") + (TEMPLATES / "cells-app-alone.js").read_text(encoding="utf-8")).count("if (K.bar) {"), 1)
        self.assertIn("if (K.bar) {", canvas.split("  function valueBar(td, K, mix) {")[1].split("\n  }\n")[0])
        look = canvas[canvas.index("  function tlook(q, P, ground) {"):canvas.index("    function tableOf(n, q) {")]
        self.assertIn("cvFacts(q, P)", look)
        self.assertEqual((canvas + (TEMPLATES / "cells-table-rules.js").read_text(encoding="utf-8") + (TEMPLATES / "cells-app-alone.js").read_text(encoding="utf-8")).count("TRULES.tcv(q)"), 1)
        self.assertIn("TRULES.tcv(q)", canvas.split("  function cvFacts(q, P) {")[1].split("\n  }\n")[0])                                             # colour by value is the look's rule, never the screen's; its facts stand in the rules file (step TE1c)
        self.assertIn("q.cv", (ROOT.parent / "packages" / "ground-sheet" / "src" / "cells-table-rules.ts").read_text(encoding="utf-8").split("function tcv(q")[1].split("\n  }\n")[0])
        pptx = (TEMPLATES / "deckfile.js").read_text(encoding="utf-8")
        self.assertIn("C.tsay(q)", pptx)                                                 # the presentation file writes what the slide shows
        for name in ('vert="vert270"', 'vert="vert"', "buAutoNum", "buChar", "marL"):   # direction, lists and margins as the presentation format's own
            self.assertIn(name, pptx)
        self.assertNotIn(".bar", pptx[pptx.index("    function table(q) {"):pptx.index("    function table(q) {") + 9000])      # data bars have no twin there
        editor = parts.read("editor.js") + parts.read("editor-tabletools-formula-typed-said.js") + parts.read("../../packages/ground-formulas/src/tabletools-formula-typed-said.ts")
        for call in ("C.series(", "C.tsay(", "C.tbody("):
            self.assertIn(call, editor, call)
        self.assertNotIn("C.order(", editor)                                             # (step TE4a) a sort is the one engine's act, asked through the screen's one act on a table
        self.assertIn('{ k: "sort", by: [{ c: c, down: !!down }] }', editor)
        self.assertNotRegex(editor, r"function tb(Sum|Total|Format|Series)\(")            # the screen keeps no rule of its own for a total, a format or a series
        # no currency's sign is typed: the app's one rule gives it (a sign that is no currency's stands in where none is given)
        for text in (canvas, rules, *(p.read_text(encoding="utf-8") for p in sorted((ROOT.parent / "packages").glob("ground-*/src/cells*.ts"))), *(p.read_text(encoding="utf-8") for p in sorted((ROOT.parent / "packages").glob("ground-reading/src/*.ts"))), (ROOT.parent / "packages" / "ground-formulas" / "src" / "formula.ts").read_text(encoding="utf-8"), editor, pptx):
            self.assertEqual(re.findall("[\u20ac\u00a3\u00a5]", text), [])
        self.assertIn("ask.page.sign()()", rules)
        self.assertIn("sign: function () { return G.PORTAL.sign; }", canvas)
        # the store keeps no table (a table stands on slides only), so a cell's format and colour by value have no twin there
        store = (ROOT / "functions" / "api" / "store.js").read_text(encoding="utf-8")
        self.assertNotRegex(store, r"\b(nfOf|cellOf|tsay|tnum)\b")
        # the new names and sentences speak French and Spanish
        shell = parts.read("shell.js") + parts.read("shell/languages.js")      # the words, a script of their own (step SZ1)
        # (step TE4a: "Add a total row" and the two Sort tiles' words left with the screen's own cards; the one set of cards says Total, A to Z and Z to A)
        for name in ("Colour by value", "Colour scale", "Data bars", "Margins", "Shrink text to fit",
                     "Rows sorted, the smallest first", "Rows sorted, the largest first", "A merged cell is in the way: split it first.",
                     "Filled as a series: hold Ctrl while you drag to copy instead.", "Rows with a merged cell across them are not sorted: split it first."):
            self.assertIn('["' + name + '", "', shell, name)

    def test_lengths_in_a_unit_are_one_central_rule(self):
        """The rulers' units (plan step S15b; the owner's item dd of observation 6): what is kept stays in inches; one rule in the canvas
        says each unit (inches, centimetres, points) and the figure a length is said as (`unit`, `inUnit`, `ofUnit`), the app's alone, and
        it names nothing of what is measured. The editing screen asks it for its rulers, its fields, its measure, its grid and its snap;
        the panel turns a figure through the description it is handed (`as`) and knows no unit; the new words speak French and Spanish."""
        canvas = parts.read("canvas.js")
        self.assertNotIn("UNIT_OF", canvas + (TEMPLATES / "canvas-model-rounding.js").read_text(encoding="utf-8") + (TEMPLATES / "cells-table-rules.js").read_text(encoding="utf-8") + (TEMPLATES / "cells-app-alone.js").read_text(encoding="utf-8"))
        row = '{ "script": "shell-canvas-units", "files": [ { "file": "canvas-guides-units.js" } ] }'      # the app's alone: a downloaded file says no length
        self.assertIn(row, (ROOT / "engine" / "scripts.json").read_text(encoding="utf-8"))
        self.assertNotIn("canvas-guides-units.js", (ROOT / "engine" / "build" / "slice.py").read_text(encoding="utf-8"))
        body = (ROOT.parent / "packages" / "ground-figures" / "src" / "guides-units.ts").read_text(encoding="utf-8")
        code = "\n".join(re.sub(r"\s{2,}//.*$", "", line) for line in body.split("\n") if not line.strip().startswith("//"))
        for name in ("export function unit(name", "export function inUnit(v", "export function ofUnit(f"):
            self.assertIn(name, code)
        self.assertNotRegex(code, r"\b(themes?|slides?|canvas|decks?|shapes?|logo|tables?|title|document|window|PORTAL|ruler)\b")
        editor = parts.read("editor.js") + parts.read("editor-tabletools-formula-typed-said.js")
        for call in ("C.unit(", "C.inUnit(", "C.ofUnit("):
            self.assertIn(call, editor, call)
        self.assertNotRegex(editor, r'\+ " in"')                         # no length is said in inches by a script of its own
        self.assertNotRegex(editor, r"grid = alt \? 0\.01 : 0\.1\b")      # the snap is the unit's
        panel = (TEMPLATES / "panel.js").read_text(encoding="utf-8")
        self.assertIn("A.show(v, said)", panel)
        bare = "\n".join(re.sub(r"\s{2,}//.*$", "", line) for line in panel.split("\n") if not line.strip().startswith("//"))      # its notes aside
        self.assertNotRegex(bare, r"\b(inch|inches|cm|centimetres?|2\.54|72)\b")      # the panel knows no unit: it is handed one
        shell = parts.read("shell.js") + parts.read("shell/languages.js")      # the words, a script of their own (step SZ1)
        for name in ("Rulers and units", "Rulers off", "Units", "Inches", "Centimetres", "Points"):
            self.assertIn('["' + name + '", "', shell, name)

    def test_the_store_keeps_a_strict_copy(self):
        """The store's copy of the theme's rule names the same kinds, presets, tokens and limits as the page's."""
        canvas = parts.read("canvas.js")
        store = (ROOT / "functions" / "api" / "store.js").read_text(encoding="utf-8")
        self.assertIn("export function canvas(doc)", store)
        tokens = re.search(r'var TOKENS = (\[[^\]]*\])', canvas).group(1)
        self.assertIn("CV_TOKENS = " + tokens, store)
        shapes = re.findall(r'\["(\w+)", "[^"]+"\]', re.search(r"var SHAPES = (.*?);\n", canvas, re.S).group(1))
        presets = re.findall(r'"(\w+)"', re.search(r"const CV_PRESETS = \[(.*?)\];", store, re.S).group(1))
        self.assertEqual(shapes, presets)


if __name__ == "__main__":
    unittest.main()
