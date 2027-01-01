"""One tile head and one eye list for the app and a downloaded file (step HD1; the owner's observation 355: "Every tile's icons and
everything are supposed to be consistent. It is supposed to be a single code"; chosen "One shared head"). The head (its form, Measure, By,
the three dots) is drawn by one part, templates/views/lib/widgets/headdraw.js (PORTAL.headDraw), and Everything on this dashboard by one
window, templates/eyelist.js (PORTAL.eyelist): the app draws with them and a dashboard's file carries both in its playing slice. This holds
the source (no second drawer in the viewer or the engine, both parts in the slice and on the page) and runs tools/check-headdraw.mjs,
which dumps each tile's head in the app and in its file and fails where they differ; where Node, Playwright or its browser is missing
that run is skipped and says so."""
import os
import re
import shutil
import subprocess
import unittest

from engine.build import slice as SL

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*p):
    return open(os.path.join(ROOT, *p), encoding="utf-8").read()


def browser():
    if not shutil.which("node"):
        return False
    run = subprocess.run(["node", "-e", "const { chromium } = require('playwright'); chromium.launch().then((b) => b.close()).then(() => process.exit(0), () => process.exit(1))"],
                         capture_output=True, text=True, cwd=ROOT, timeout=60)
    return run.returncode == 0


class HeadDraw(unittest.TestCase):
    def test_both_parts_travel_in_a_file_and_stand_on_the_page(self):
        self.assertIn("views/lib/widgets/headdraw.js", SL.PARTS)
        self.assertIn("eyelist.js", SL.PARTS)
        self.assertLess(SL.PARTS.index("views/lib/widgets/chead.js"), SL.PARTS.index("views/lib/widgets/headdraw.js"))
        self.assertIn("headdraw.js", read("templates", "views", "lib", "widgets", "parts.txt").split())
        self.assertIn('<script id="shell-eyelist" data-part>', read("templates", "shell.html"))

    def test_no_second_drawer_of_a_head_or_an_eye_list(self):
        v = read("templates", "viewer.js")
        self.assertNotRegex(v, r"function (formsBtn|pills|byMeas)\b")
        self.assertNotRegex(v, r'named\("(Measure|Show|By|Rows|Break down by|Chart)"')
        self.assertNotIn("wg-eyes-pop", v)
        self.assertIn("HD.head(node,", v)
        self.assertIn("HD.dots(node,", v)
        self.assertIn("PORTAL.eyelist.open(", v)
        m = read("templates", "views", "lib", "widgets", "model.js")
        self.assertIn("PORTAL.farNode.head = PORTAL.headDraw.head;", m)
        self.assertIn("PORTAL.farNode.dots = PORTAL.headDraw.dots;", m)
        self.assertNotRegex(m, r"wg-hpill|wg-mmenu|var FLAT")
        sh = "".join(read("templates", "shell", f) for f in os.listdir(os.path.join(ROOT, "templates", "shell")) if f.endswith(".js")) + read("templates", "shell-keeping-rules.js")
        self.assertNotIn("ar-rows", sh)
        self.assertIn("PORTAL.eyelist.open(src", sh)

    def test_the_part_draws_and_reads_nothing_of_the_engine(self):
        code = lambda s: re.sub(r"^\s*//.*$", "", s, flags=re.M)      # the comments may name what the part is not
        h = code(read("templates", "views", "lib", "widgets", "headdraw.js"))
        self.assertNotRegex(h, r"/\*app<\*/|LIVE\.|kpiHost|localStorage|PORTAL\.shell")
        e = code(read("templates", "eyelist.js"))
        self.assertNotRegex(e, r"/\*app<\*/|PORTAL\.shell|localStorage")

    @unittest.skipUnless(browser(), "Node, Playwright or its browser is not installed")
    def test_the_app_and_its_file_draw_the_same_head(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-headdraw.mjs")], capture_output=True, text=True, cwd=ROOT, timeout=240)
        self.assertEqual(run.returncode, 0, run.stdout[-4000:] + run.stderr[-2000:])
        self.assertIn("all passed", run.stdout)


if __name__ == "__main__":
    unittest.main()
