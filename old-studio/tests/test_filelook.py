"""A dashboard downloaded as HTML looks and acts as the dashboard (plan step U11 of docs/plan-editor.md; the owner's observations 98 and
108).

The band on top of a dashboard's file (the front page's band, its text the dashboard's name; none with the band off, none in a presentation
file), the forms a file's viewer offers, the count of lines and what a step lights are rules of values in templates/filelook.js
(PORTAL.filelook), which names no page and no screen. tools/check-filelook.mjs reads it alone, in Node; this holds that it passes, that the
front page and the file writers ask it, and that the viewer of a file carries the app's one rule of a chart's head (PORTAL.chead)."""
import os
import shutil
import subprocess
import unittest

from engine import parts

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class FileLook(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rules_are_values(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-filelook.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)

    def test_the_app_and_the_files_ask_the_one_rule(self):
        home = parts.read("views/home.js")
        self.assertIn("PORTAL.filelook.band(", home, "the front page's band asks the rule")
        shell = parts.read("shell.js")
        self.assertIn("FL.band(", shell.split("function bandHtml(")[1].split("\n  }\n")[0], "a file's band asks the same rule")
        with open(os.path.join(ROOT, "templates", "shell.html"), encoding="utf-8") as f:
            page = f.read()
        src = page.split('id="viewer-src">')[1].split("</script>")[0]
        for part in ("views/lib/widgets/chead.js", "filelook.js", "viewer.js"):
            self.assertIn("/*@include " + part + "*/", src, "the viewer of a file carries " + part)
        viewer = parts.read("viewer.js")
        self.assertIn('HD.head(node, { e: e, a: a, it: { id: id }, mode: "file"', viewer, "a file's head is the app's one drawer, asking the one rule (step HD1: PORTAL.headDraw asks PORTAL.chead.head)")
        self.assertIn('CH.dots({ where: "file"', viewer, "a file's three dots are the app's one rule")
        self.assertNotIn("Kind of chart\"))", viewer.split("function dress(")[1], "no row of chart words")


if __name__ == "__main__":
    unittest.main()
