"""What is kept beside the slides is never written over before it has been read (step HF12, points F630 and F631): a cover's own files, a
design theme's, the default theme's and the front page's band. tools/check-records.mjs presses it in a browser with those records late, never
there and failing; this runs it and holds who asks."""
import os
import re
import subprocess
import unittest

from tests.test_split import browser

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def text(*p):
    with open(os.path.join(ROOT, "templates", *p), encoding="utf-8") as f:
        return f.read()


class Records(unittest.TestCase):
    def test_who_asks(self):
        shell = {n: text("shell", n) for n in ("slides.js", "decks.js", "themes.js", "templates.js", "shared.js", "views.js")}; shell["shell-keeping-rules.js"] = text("shell-keeping-rules.js")
        # no script of the shell reads one of these records past the one question of slides.js (the two readings of the start fail rather than say "none")
        for name, whole in shell.items():
            for kind in ("company", "hero", "theme:", "deckend:"):
                for m in re.finditer(r'IN\.kept\("%s[^\n]{0,24}' % kind, whole):
                    self.assertRegex(m.group(0), r'^IN\.kept\("(company|hero)", true\)', "%s: %s is asked by recRead or recSure" % (name, kind))
        slides = shell["slides.js"]
        self.assertIn("REC_WAIT = 15000", slides, "the longest wait is the slides' own")
        self.assertIn("if (was ? slThDue(p.th) : dkDue(did, w)) throw new Error(END_WHY);", shell["decks.js"], "a cover's files are never written before they have been read, or are read by the act that writes them")
        ingest = text("..", "..", "packages", "ground-keeping", "src", "ingest-browser-store-unsaved.ts")
        self.assertEqual(ingest.count("var no = unreadOf(kind); if (no) return Promise.reject(no);"), 2, "nor does the browser's store write or take away a record whose reading failed")
        self.assertIn("IN.kept(k, true).then(function (r) { return r ? null : IN.keep(", text("workspace.js"), "nor a document added beside what is kept")

    @unittest.skipUnless(browser(), "Node, Playwright or its browser is not installed")
    def test_nothing_is_written_over(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-records.mjs")], stdout=subprocess.PIPE, stderr=subprocess.STDOUT, universal_newlines=True, cwd=ROOT, timeout=400)
        self.assertEqual(run.returncode, 0, "\n".join(l for l in run.stdout.split("\n") if not l.startswith("  ok"))[:6000])      # (what failed, by its name)


if __name__ == "__main__":
    unittest.main()
