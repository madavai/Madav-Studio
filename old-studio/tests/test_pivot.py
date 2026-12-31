"""The pivot table built by dragging (step PT1; decisions 9696 to 9719; the owner, 23 December 2026: "the pivot table is not dynamic
in our dashboards").

Its rules are two pure parts (templates/pivot.js, PORTAL.pivot; templates/periods.js, PORTAL.periods): what is kept (the four boxes),
a pivot kept before read, the tree of rows and columns, every figure and how it is shown, days by year, quarter, month, week and
day. tools/check-pivot.mjs reads them alone, in Node, with the mock's own orders as the second opinion. This test runs it and holds
where the parts stand and who asks them: after the shell (the start's size), one working out, one drawing."""
import os
import re
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


class Pivot(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_pivot_rules(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-pivot.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("the pivot's rules hold", run.stdout)

    def test_the_rules_stand_after_the_shell(self):
        """The start's size is never raised for the pivot (beforeAppKB): its rules are a script after the one that draws the first
        screen, carried by a file that carries the app (data-part); a tile drawn before they have come is drawn again when they have."""
        shell = read("templates", "shell.html")
        at, app = shell.index('<script id="shell-pivot" data-part>'), shell.index('<script id="shell-app" data-part>')
        self.assertGreater(at, app, "the pivot's rules stand after the shell")
        block = shell[at:shell.index("</script>", at)]
        self.assertEqual(re.findall(r"/\*@include ([\w/.]+)\*/", block), ["pivot.js", "pivotdraw.js"], "the pivot, then its drawing")
        self.assertEqual(shell.count("/*@include pivot.js*/"), 1)
        self.assertEqual(shell.count("/*@include periods.js*/"), 2, "the days stand with the charts, whose axis asks them too, and in a downloaded page (step CP1b)")
        parts = read("templates", "views", "lib", "widgets", "pivots.js")
        self.assertIn('PORTAL.late.of("shell-pivot")', parts, "a pivot drawn before its rules have come waits for them")

    def test_one_working_out_and_one_drawing(self):
        """The engine holds no second pivot: the old drawing is gone from the forms, `clean` asks the pivot's own keeper, one line of
        the engine's drawing hands a pivot to its form, and that form works nothing out itself (it asks PORTAL.pivot.work once per list
        of lines and pivot, `pvOnce`, counted as `pivot`)."""
        W = os.path.join("templates", "views", "lib", "widgets")
        forms, kpi, lines, piv = read(W, "forms.js"), read(W, "kpi.js"), read(W, "lines.js"), read(W, "pivots.js")
        self.assertNotIn("function pivot(", forms)
        self.assertEqual(kpi.count('if (form === "pivot") return pivotForm('), 1)
        self.assertNotIn('form === "pivot" ? pivot(', kpi)
        self.assertIn('if (String(d.form) === "pivot") d = pvIn(d);', lines)
        self.assertNotIn("A pivot table needs a dimension for its columns", lines + read("..", "packages", "ground-counting", "src", "lines-let-through-sums.ts"), "a pivot no longer needs a grouping across")
        self.assertEqual(piv.count("PV.work("), 1, "worked out in one place")
        self.assertEqual(piv.count("pvWork("), 3, "the table and a ready pivot in small ask the one place (its definition and the two)")
        self.assertIn("var W = pvOnce(o.rows, PORTAL.ledger.sig([PV.core(pv), ", piv, "once per list of lines and pivot, named by what it works out, never by its look")
        self.assertIn("}).look(pv);", piv, "a look changed (totals, sub-totals, what is open) works nothing out again")
        self.assertEqual(piv.count('PORTAL.ledger.did("pivot")'), 1, "and counted where it is worked out, nowhere else")
        for word in (".add(", ".val("):
            self.assertNotIn("m" + word, piv.split("function pivotForm")[1], "the drawing adds no figure itself")
        parts = read(W, "parts.txt")
        self.assertLess(parts.index("forms.js"), parts.index("pivots.js"))
        self.assertLess(parts.index("pivots.js"), parts.index("more.js"))

    def test_an_empty_cell_is_no_value_under_a_pivot(self):
        """A file's line hands its own figure as the file holds it (`of` on a block's measure, an empty cell no value), and the pivot
        reads that before the plain column a sum runs down, where an empty cell is 0; a file's count of rows is counted, never a
        figure of a line."""
        host, piv = read("templates", "views", "lib", "kpihost.js"), read("templates", "views", "lib", "widgets", "pivots.js")
        self.assertIn('if (!m.ids && !m.distinct && typeof m.of === "function") MEAS[k].of = function (r) { return now().of(r[REC]); };', host)
        fig = piv[piv.index("function pvFig(m)"):piv.index("function pvKnown()")]
        self.assertLess(fig.index("m.of"), fig.index("m.colsum"), "the file's own cell before the column of sums")
        self.assertIn('fig: function (k) { return k !== "rows" && !!pvFig(MEAS[k]); }', piv)

    def test_the_file_opens_a_new_pivot_on_the_apps_drawing(self):
        """A downloaded file's viewer draws a pivot as one kept before could say it; a pivot that says more is no plain panel
        (PORTAL.filePlain), so the file opens on the app's drawing (step FX12's rule: a new chart option the viewer does not draw)."""
        model = read("templates", "views", "lib", "widgets", "model.js")
        self.assertIn('if (d.form === "pivot" && d.pv && (!PORTAL.pivot || d.pv.cut || JSON.stringify(PORTAL.pivot.clean(d.pv)) !== JSON.stringify(PORTAL.pivot.read(d)))) return false;', model)

    def test_a_pivot_stands_whole_in_a_file_and_opens_there(self):
        """In a downloaded page a pivot is the app's drawing with every row in it (step PT1b; decision 9719): drawn so only for the file
        (`board.stands` sets PVSTOOD) where the file cannot work it out (a measure joined from another source), and the file's viewer opens and shuts it."""
        pivots, options, viewer = read("templates", "views", "lib", "widgets", "pivots.js"), read("templates", "views", "lib", "widgets", "options.js"), read("templates", "viewer.js")
        self.assertIn("still: PVSTOOD", pivots)
        self.assertIn("if (E.still && !side && nr > 1) { stood(t);", read("templates", "pivotdraw.js"))
        self.assertRegex(options, r"PVSTOOD = true;[^\n]*\n\s*n = tileDraw\(")
        self.assertIn("PVSTOOD = false; g.remove();", options)
        self.assertIn("n = n.cloneNode(true); pvLive(n);", viewer)

    def test_a_file_works_a_pivot_out_by_the_apps_own_rules(self):
        """Point V22 (decision 9965): in a downloaded page a pivot orders and filters as in the app: one drawing (PORTAL.pivotDraw) and one rule of its
        fields (PORTAL.pivot.fields), asked by the engine and by the file's viewer alike, handed only to a file that holds a pivot. The figures of
        both side by side: tools/charts-file.js."""
        draw, pivots, viewer, views = read("templates", "pivotdraw.js"), read("templates", "views", "lib", "widgets", "pivots.js"), read("templates", "viewer.js"), read("templates", "shell", "views.js")
        for part in (pivots, viewer):
            self.assertEqual(part.count("PORTAL.pivotDraw("), 1)
            self.assertEqual(part.count("PORTAL.pivot.fields("), 1)
        self.assertNotIn("<table", viewer[viewer.index("function pivotOf("):viewer.index("function kpi(")])
        code = re.sub(r"(^|\s)//.*", "", draw)
        for name in ("PORTAL.shell", "PORTAL.kpi", "localStorage", "PV.work("):
            self.assertNotIn(name, code, "the drawing works nothing out and knows no page: " + name)
        self.assertIn('ids.push("shell-pivot")', views)

    def test_the_pivot_is_seen_where_a_chart_is_made(self):
        """F311: the owner did not find the pivot table in the fourth row of the forms; it stands fourth, in the first row of Create a chart and, two to a row,
        in sight on a phone."""
        model = read("templates", "views", "lib", "widgets", "model.js")
        forms = re.findall(r'\["(\w+)", "[^"]+"\]', model[model.index("var FORMS = "):model.index("var SIZES")])
        self.assertLess(forms.index("pivot"), 4)

    def test_the_lines_between_its_rows_are_whole(self):
        """F268: with borders shared between cells a browser leaves out some of the lines under the names, which stay in sight as the table scrolls, where
        the page is drawn at another scale (presented, a slide): each cell carries its own line."""
        self.assertIn(".wg-pv{border-collapse:separate;border-spacing:0;", read("templates", "styles", "portal.css"))

    def test_the_panels_cards_are_rows_of_the_one_panel(self):
        """The pivot built by dragging (step PT1b; decisions 9713 to 9718): its cards are values for the one panel, made after the first
        screen; the boxes are a kind of row of PORTAL.panel that knows no pivot; one rule of a move; every act its own step of Undo."""
        shell = read("templates", "shell.html")
        boxes = '<script id="shell-boxes">\n/*@include fieldboxes.js*/\n/*@include pivotcards.js*/\n/*@include stand.js*/\n/*@include chartcards.js*/\n</script>'
        self.assertIn(boxes, shell, "the boxes, the pivot's cards and a chart's (step CP1a) stand in one script of their own, not in a downloaded file (no `data-part`)")
        self.assertLess(shell.index('<script id="shell-app" data-part>'), shell.index(boxes), "after the first screen")
        self.assertLess(shell.index("/*@include finder.js*/"), shell.index("/*@include tguide.js*/"), "the one field that finds, before the guide that asks it")
        self.assertLess(shell.index(boxes), shell.index('<script id="shell-panel"'), "whoever has the panel has the boxes")
        cards, fb, panel = read("templates", "pivotcards.js"), read("templates", "fieldboxes.js"), read("templates", "panel.js")
        for word in ("pivot", "PORTAL.pivot", "pv."):
            self.assertNotIn(word, re.sub(r"(?m)^\s*//.*$", "", fb), "the boxes know no pivot: a place hands what they hold (every chart takes them next)")
        self.assertNotRegex(cards, r'h\("(input|select|textarea)"', "no control of the cards' own: every row is a row of the one panel")
        for ask in ("PV.why(", "PV.move(", "PV.out(", "PV.says(", "PV.ready("):
            self.assertIn(ask, cards, "the cards ask the pivot's own rules")
        self.assertIn('f = P.fieldBoxes.row(r, ctx, label, function (p) { painters.push(p); });', panel)
        self.assertIn("if ((r.drag || r.finds) && P.fieldBoxes) f = P.fieldBoxes.grid(", panel, "a row of tiles that says neither is drawn as ever (`find` is PV2's own word on a row)")
        options, optrows = read("templates", "views", "lib", "widgets", "options.js"), read("templates", "views", "lib", "widgets", "optrows.js")
        self.assertIn("var secs = pvCards(d, [", options, "the engine hands the cards on with a chart's options: every place shows them")
        self.assertIn('else if (r.kind === "own") [].push.apply(out, r.rows(io));', optrows)
        self.assertIn('!coreOk("pvbox")', read("templates", "views", "lib", "widgets", "pivots.js"), "switched off in Admin Control, the options stand as before")
        self.assertIn('(k === "pv" || k === "mv" ? ":" + (++PVSTEP) : "")', read("templates", "views", "lib", "widgets", "hand.js"), "a pivot's every act, and a chart's field moved (step CP1a), is a step of Undo of its own")
        self.assertIn('chSet(q, function () { return r1.d; }, "", ok === "pv" || ok === "mv");', read("templates", "editor", "drawing.js"), "on a slide too")


if __name__ == "__main__":
    unittest.main()
