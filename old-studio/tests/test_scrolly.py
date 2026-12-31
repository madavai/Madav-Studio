"""Told by scrolling, a scrolling story, a code to the live version (group FR-G: plan rows ST6 with F10, and F11).

Two rules, templates/scrolly.js and templates/livecode.js; tools/check-scrolly.mjs and tools/check-livecode.mjs check them in Node. This
holds that they pass, that the page carries both (the scroll's into a downloaded file too), that the strip's cleaning keeps `sc` on both
surfaces and the one drawer says it, that the three read hosts ride the scroll through the one player, that the motion engine has the
scroll as a driver with its register line, that every still asks the live code, and that each is one row of the core engine's table."""
import json
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


class Scrolly(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rules(self):
        for tool in ("check-scrolly.mjs", "check-livecode.mjs"):
            run = subprocess.run(["node", os.path.join(ROOT, "tools", tool)], capture_output=True, text=True, cwd=ROOT)
            self.assertEqual(run.returncode, 0, tool + "\n" + run.stdout + run.stderr)
            self.assertIn("all passed", run.stdout)

    def test_carried(self):
        shell = read("templates", "shell.html")
        self.assertIn('<script id="shell-scrolly" data-part>\n/*@include scrolly.js*/', shell)
        self.assertIn('<script id="shell-livecode">\n/*@include livecode.js*/', shell)

    def test_the_strip_and_the_hosts(self):
        self.assertIn("if (on(o.sc)) q.sc = 1;", read("templates", "canvas", "objects.js"))
        self.assertIn('"rp", "r0", "rs", "sc"]', read("templates", "views", "lib", "widgets", "dsteps.js"))
        self.assertIn('n.setAttribute("data-sc", "1")', read("templates", "canvas", "renderer.js"))
        for p in (("views", "lib", "slide.js"), ("views", "lib", "widgets", "kpi.js"), ("viewer.js",)):
            src = read("templates", *p)
            self.assertIn("function scRide(", src, p)
            self.assertIn("SY.ride({ host:", src, p)
        steps = read("templates", "editor", "steps.js")
        self.assertIn("function scRows(q)", steps)
        self.assertIn('coreOn("scrolly")', steps)

    def test_the_scroll_driver(self):
        mo = read("templates", "motion.js")
        self.assertIn('"clock-year", "scroll"]', mo)
        self.assertIn('if (b.d === "scroll") return { d: "scroll" };', mo)
        self.assertIn("drive.scroll = scrollAt();", read("templates", "canvas", "moving.js"))
        caps = {c["id"] for c in json.loads(read("templates", "register.json"))["caps"]}
        self.assertTrue({"driver:scroll", "deck:scrolly", "dash:scrolly"} <= caps)
        self.assertIn('"scroll:page": "The scroll"', read("templates", "editor", "head.js"))

    def test_every_still_asks_the_live_code(self):
        views = read("templates", "shell", "views.js")
        self.assertIn("PORTAL.liveCode = function (id)", views)
        self.assertIn("code: liveHtml(id)", views, "the cover sheet of a dashboard's print (step HD1)")
        self.assertIn("if (o.code) out.forEach(function (s) { if (s.rects && !sheetCode(", read("templates", "present", "paper.js"), "each slide of a print")
        self.assertIn('window.addEventListener("beforeprint"', views)
        self.assertIn("var lv = liveIn(xmlText, rels, id, n);", read("templates", "present", "export.js"))
        self.assertIn("@media print{.lv-code{display:flex", read("templates", "shell.css"))

    def test_core_rows(self):
        rows = {r["id"]: r for r in json.loads(read("..", "packages", "ground-switchboard", "src", "register-table.json"))["core"]["rows"]}
        self.assertEqual(rows["scrolly"]["caps"], ["deck:scrolly", "dash:scrolly"])
        for k in ("scrolly", "livecode"):
            self.assertEqual((rows[k]["slides"], rows[k]["dashboards"]), ("on", "on"))
            for lang in ("en", "fr", "es"):
                self.assertTrue(rows[k]["words"][lang]["name"] and rows[k]["words"][lang]["line"])


if __name__ == "__main__":
    unittest.main()
