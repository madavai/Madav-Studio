"""A slide's saved views, as values (plan step U9 of docs/plan-editor.md; the owner's observation 91: "the
same top-bar tools on both").

What a saved view of a slide holds and applying it are rules of values in one part of the KPI engine,
templates/views/lib/widgets/sviews.js (PORTAL.sviews), which names no page and no screen; a view's name, how many a page keeps and what a
filter is are kept there once, for a dashboard's views too. tools/check-sviews.mjs reads it alone, in Node; this holds that it passes, and
that the engine and the slide ask it."""
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


class SlideViews(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rules_are_values(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-sviews.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("All checks passed", run.stdout)

    def test_one_rule_for_a_dashboard_and_a_slide(self):
        self.assertIn("sviews.js", read("templates", "views", "lib", "widgets", "parts.txt"))
        kpi = read("templates", "views", "lib", "widgets", "kpi.js")
        self.assertIn("PORTAL.sviews.named(", kpi)
        self.assertIn("PORTAL.sviews.fOf(", kpi)
        self.assertIn("NVIEW = PORTAL.sviews.N", kpi)
        slide = read("templates", "views", "lib", "slide.js")
        for k in ("SV.save(", "SV.apply("):
            self.assertIn(k, slide)
        self.assertNotIn("attn", slide)      # Needs attention left the code with step CL7 (observation 477)
        self.assertIn('"portal.slide-views"', read("templates", "keeping-app-alone.js"))


if __name__ == "__main__":
    unittest.main()
