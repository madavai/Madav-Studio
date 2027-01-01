"""What is kept is there as soon as its page is, however late the rest comes (step HF10, points F574 and F559): what a page draws and needs a
script that comes after the shell for is drawn again where it stands, the first page is never drawn from slides that have not been read, and
the words a link lost are given back once. tools/check-direct.mjs presses it in a browser; this runs it and holds who asks."""
import os
import re
import subprocess
import unittest
from tests import moved

from tests.test_split import browser

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def text(*p):
    with open(os.path.join(ROOT, "templates", *p), encoding="utf-8") as f:
        return f.read()


class Direct(unittest.TestCase):
    def test_who_asks(self):
        self.assertIn('"data-due": "shell-pivot"', text("views", "lib", "widgets", "pivots.js"), "a drawing that waits for a script says which")
        self.assertIn('node.querySelector("[data-due]")', text("views", "lib", "widgets", "model.js"), "and whoever holds it elsewhere is told by the one rule, PORTAL.farNode")
        slides = text("shell", "slides.js")
        self.assertIn('hold.querySelector(".wg-reading,[data-due]")', slides, "a chart that still waits is never kept as a small slide's picture")
        self.assertIn("if (!slRead()) throw", slides, "nothing is kept, and nothing says it is, before the slides have been read")
        self.assertIn("if (!begun) return;", text("shell", "views.js"), "no page is drawn before the app has begun")
        documents, archive = text("shell", "documents.js"), text("shell", "archive.js")
        # what runs by itself waits for slides that have been read
        self.assertIn("Promise.all([pagesIn, cvIn]).then(function () { setTimeout(pgSweep", documents, "a source is set aside only once the slides have been read")
        self.assertRegex(documents, r"function tbFigsGone\(did\) \{\n    Promise\.all\(\[pagesIn, cvIn\]\)", "the figures of a presentation deleted for good are counted only by slides that have been read")
        self.assertIn("cvIn.then(function () { var gone", archive, "nor is what is past its days let go before")
        self.assertIn("if (e.gone && !slRead()) return;", text("shell", "mine.js"), "nor is a dashboard deleted on another device taken away here before")
        self.assertIn("Promise.all(READY", text("workspace.js"), "nor a backup made")
        # what reads a source is never "nothing" before, and what comes late never draws over a hand
        self.assertEqual((documents + moved.left()).count("unread: pgUnread("), 4, "the record, what a column is used by, in use or not, and the reason why its data is kept: each is told")
        self.assertIn("|| pgFar(id) || pgUnread(id)) return true;", documents)
        self.assertRegex(slides, r"PORTAL\.shell\.editing\(\) \|\| PORTAL\.menu\.any\(\) \|\| PORTAL\.win\.up\(\)", "a page being edited, a menu, a window are let go first")
        self.assertNotIn("route(); });\n        });", slides + moved.left(), "the late answer asks cvLand, never the router")
        self.assertIn("cvFrom(r.all, r.jour)", slides, "another tab's journal is the one of the moment the database answers, never the one of the start")
        # whatever a person does with slides asks the one question itself, not only the screen that offers it
        for part, names in (("slides.js", "slNew slCopy slPractice slPut slOn slFromDash slApply"), ("templates.js", "slRemove slBring tpOpen0 slLayouts dkBring0"), ("decks.js", "dkRemove slEdit histDo histUndo histRedo"),
                            ("archive.js", "shMove shBack shGone"), ("basket.js", "bkNewDeck"), ("documents.js", "bkSave bkPick")):
            whole = text("shell", part)
            for name in names.split():
                self.assertTrue(re.search(r"function %s\([^)]*\) \{[^\n]*(\n[^\n]*){0,2}slAsk\(\)" % name, whole), name + " asks whether the slides have been read")
        self.assertIn('open("off"); }, 15000)', slides, "the longest wait is fifteen seconds (the browser's check allows a slow computer its time)")
        page = text("..", "templates", "shell.html")
        self.assertLess(page.index('id="shell-app"'), page.index("oldlinks.js"), "what is needed once in a browser's life never stands before the first screen")

    @unittest.skipUnless(browser(), "Node, Playwright or its browser is not installed")
    def test_there_as_soon_as_the_page_is(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-direct.mjs")], stdout=subprocess.PIPE, stderr=subprocess.STDOUT, universal_newlines=True, cwd=ROOT, timeout=400)
        self.assertEqual(run.returncode, 0, "\n".join(l for l in run.stdout.split("\n") if not l.startswith("  ok"))[:6000])      # (what failed, by its name)


if __name__ == "__main__":
    unittest.main()
