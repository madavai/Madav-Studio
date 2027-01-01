"""A dashboard may wear a design theme, the house theme by default (plan step U8 of docs/plan-editor.md; the owner's observations 91, 90,
82, 72, 106 and 108).

What a dashboard's tiles are drawn with when it wears a design theme (the theme's brand and shades, its two typefaces, what it changes of
its tiles), the theme kept on the dashboard's view and the default colour a tile's card offers are rules of values in one part of the KPI
engine, templates/views/lib/widgets/dlook.js (PORTAL.dlook), which names no page and no screen and asks the canvas's rules of a slide's
look (`palette`, `tokens`). tools/check-dlook.mjs reads it beside the canvas, in Node; this holds that it passes, and that the engine, the
editing screen's panel and a downloaded file ask it instead of deciding again, and that the app's frame never takes it."""
import os
import shutil
import subprocess
import unittest

from engine import parts
from tests import moved

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


class DashLook(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_a_dashboards_look_from_its_theme_is_values(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-dlook.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)

    def test_the_engine_the_screen_and_a_file_ask_the_one_rule(self):
        names = parts.names("views/lib/widgets.js")
        self.assertIn("dlook.js", names)
        self.assertLess(names.index("dlook.js"), names.index("kpi.js"))
        eng = parts.read("views/lib/widgets.js")
        for ask in ("DL.clean(v.th)", "PORTAL.dlook.of(", "DL.vars(", "DL.def(", "DL.step(", "wearPaint(grid)", "if (wearK) k.th = wearK"):
            self.assertIn(ask, eng, "the engine no longer asks %s" % ask)
        ed = parts.read("editor.js")
        self.assertIn("O_DASH.api.wearSet(", ed)
        self.assertIn("O_DASH.api.wear()", ed)
        # a dashboard's own screen decides nothing about its look: it asks the engine. A design theme's sections Dashboards and Data
        # (step DT3) are the one other place of the screen that names the rule: they draw their samples by it, never by a rule of their own
        dash = ed.split("// ---- one panel and one formatting model on a dashboard")[1].split("// ---- a table on a dashboard as on a slide")[0]
        self.assertNotIn("dlook", dash, "the screen decides nothing about a dashboard's look: it asks the engine")
        for name in parts.names("editor.js") + ["../editor-tabletools-formula-typed-said.js"]:
            if name != "sections.js":
                self.assertNotIn("dlook", read("templates", "editor", name), "%s names the rule of a dashboard's look: only a theme's sections do" % name)
        sect = read("templates", "editor", "sections.js")
        for ask in ("DL.wear(", "DL.of(", "P.dlook.vars(", "P.dlook.dash(", "P.dlook.data("):
            self.assertIn(ask, sect, "a theme's sections no longer ask %s" % ask)
        self.assertIn("dwear: slDash", parts.read("shell.js"))
        self.assertIn("SL.dwear(k)", eng)
        self.assertIn("PORTAL.dlook.clean(v.th)", read("templates", "views", "lib", "kpihost.js"))
        sh = moved.shell()
        self.assertIn("has: slHas", sh)
        self.assertNotIn("wg-worn", sh, "the app's frame never wears a dashboard's theme")
        css = read("templates", "shell.css")
        self.assertNotIn("wg-worn", css)


if __name__ == "__main__":
    unittest.main()
