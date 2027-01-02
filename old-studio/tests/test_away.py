"""Whatever a click or a tap opens shuts at a press elsewhere (observation 451).

One rule, templates/away.js (`PORTAL.away`); tools/check-away.mjs checks it against a stand-in page. This holds that it passes, that the
page and a downloaded file carry the rule, that the places that open something ask it and no longer keep a press listener of their
own, and that the work panels are never handed to it."""
import os
import re
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


class Away(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rule(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-away.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)

    def test_carried(self):
        html = read("templates", "shell.html")
        self.assertIn('<script id="shell-away" data-part>\n/*@include away.js*/', html)
        self.assertIn("/*@include away.js*/\n/*@include menu.js*/\n/*@include ticks.js*/", html)      # the playing slice: a file's three dots ask it too (through the one menu since step EN2)

    def test_every_place_asks_it(self):
        # since step EN2 a menu asks it through the one menu (templates/menu.js), which alone hands a menu over
        # (shell/documents.js and shell/templates.js hold menus and windows alone: `menus` here, `wins` below, since step EN6)
        # and since step EN3 a small card through the menu's own (PORTAL.menu.card), the show's by its one way there (`pzCard`, present/show.js)
        places = ["menu.js", "shell/archive.js", "shell/rail.js", "shell/head.js", "canvas/tabletools.js", "views/lib/kpihost.js"]
        cards = ["views/lib/widgets/heads.js", "views/lib/widgets/kpi.js", "views/lib/widgets/model.js", "views/lib/widgets/lines.js", "views/lib/widgets/svpanel.js",
                 "bringin.js", "present/show.js"]      # (a slide's one small card was its Needs attention, out of the code by step CL7)
        for p in cards:
            self.assertIn("PORTAL.menu.card(", read("templates", *p.split("/")), p)
        for p in ("shapes.js", "see.js", "time.js"):
            self.assertIn("pzCard(", read("templates", "present", p), p)
        menus = ["shell/settings.js", "shell/basket.js", "shell/views.js", "shell/watched.js", "shell/templates.js", "views/home.js", "views/data.js", "sorter.js",
                 "views/lib/widgets/headdraw.js", "views/lib/widgets/kpi.js", "views/lib/kpihost.js", "editor/steps.js", "editor/phrase.js"]      # (shell/documents.js opened one for "Figures from 4 dashboards" alone, in About this data since step FX21)
        for p in menus:
            self.assertIn("PORTAL.menu.open(", read("templates", *p.split("/")).replace("MN.open(", "PORTAL.menu.open("), p)
        for p in places:
            self.assertIn("PORTAL.away.open(", read("templates", *p.split("/")), p)
        # no place keeps a press listener of its own to shut what it opened
        for p in places + menus:
            s = read("templates", *p.split("/")) + (read("templates", "shell-keeping-rules.js") if p in ("shell/documents.js", "shell/archive.js") else "")
            self.assertIsNone(re.search(r'addEventListener\("(pointerdown|mousedown)", (away|softOut|menuAway|bpOut|popOut)\b', s), p)

    def test_every_window_asks_it(self):
        # observation 457: a window is handed to the one rule as `win`, by the one maker of windows (step EN6: PORTAL.win.open; the guard,
        # tests/test_core_engine.py, holds that no other file does), and no window listens to its own veil (the Colours window apart: its
        # backdrop is Cancel)
        self.assertIn("P.away.open(card, { win: true, esc: esc, shut: o.out || esc })", read("templates", "win.js"))
        wins = ["chooser.js", "bringin.js", "anywhere.js", "eyelist.js", "assist.js", "icons.js", "dive.js", "present/deck.js", "shell/documents.js", "shell/templates.js",
                "shell/archive.js", "views/lib/widgets/window.js", "views/lib/widgets/options.js", "views/lib/widgets/reading.js", "views/lib/widgets/model.js", "editor/drawing.js"]
        for p in wins:
            s = read("templates", *p.split("/")) + (read("..", "packages", "ground-counting", "src", "dive-grouping-comes-next.ts") + read("templates", "dive-grouping-comes-next.js") if p == "dive.js" else "") + (read("templates", "keeping-app-alone.js") + read("..", "packages", "ground-keeping", "src", "icons.ts") + read("..", "packages", "ground-keeping", "src", "assist-talk-kept.ts") if p in ("assist.js", "icons.js") else "") + (read("templates", "icons-unpacking.js") if p == "icons.js" else "") + (read("templates", "assist-cleaner-description.js") + read("..", "packages", "ground-values", "src", "assist-cleaner-description.ts") + read("..", "packages", "ground-host", "src", "assist-messages-page-holds.ts") if p == "assist.js" else "") + (read("..", "packages", "ground-links", "src", "anywhere-description-cleaned-written.ts") + read("templates", "anywhere-description-cleaned-written.js") if p == "anywhere.js" else "") + (read("templates", "shell-keeping-rules.js") if p in ("shell/documents.js", "shell/archive.js") else "")
            self.assertRegex(s, r"\b(PORTAL|P)\.(win\.open|figuresWin|chooser\.open)\(", p)      # the chooser is one of them (step AC1: the window that adds a chart opens by it)
            self.assertIsNone(re.search(r"\.target === (back|panel|helpBox|win|aboutBox|lnBox|dlg)\b", s), p)
        # the band's panel on a tablet: since observation 458 the slide's editing screen's own pane, a pop-up in the middle (editor/hero.js)
        self.assertIn("P.away.open(E.pane, { by: heroOwn, shut: heroAway })", read("templates", "editor", "hero.js"))
        self.assertNotIn("away.open(", read("templates", "views", "home.js").split("function heroStart()")[1].split("function heroMeasure(")[0], "the home hands the band's panel to no rule of its own any more")

    def test_work_panels_stay(self):
        for p in ["shell/head.js", "editor/panel.js", "assist.js"]:
            s = read("templates", *p.split("/")) + (read("templates", "keeping-app-alone.js") + read("..", "packages", "ground-keeping", "src", "assist-talk-kept.ts") + read("templates", "assist-cleaner-description.js") + read("..", "packages", "ground-values", "src", "assist-cleaner-description.ts") + read("..", "packages", "ground-host", "src", "assist-messages-page-holds.ts") if p == "assist.js" else "")
            self.assertIsNone(re.search(r"PORTAL\.away\.open\([^)]*(sidePane|fl-pane|E\.pane)", s), p)


if __name__ == "__main__":
    unittest.main()
