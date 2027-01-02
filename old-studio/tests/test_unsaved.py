"""What was typed in a data source and not saved yet is kept on this device as its acts (step SV1 of the data build, docs/briefs/SV1.md; the owner, 23
December 2026: "error handling, and use cases very, very well, with consistency and zero errors").

tools/check-unsaved.mjs holds the rules (templates/unsaved.js, PORTAL.unsaved) by counts. Here: the page keeps at a quiet moment and as it is left, never
at a key, and no downloaded file carries the rules."""
import io
import os
import re
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def text(*p):
    with io.open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


class Unsaved(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "node is not installed")
    def test_the_rules_hold(self):
        r = subprocess.run(["node", os.path.join(ROOT, "tools", "check-unsaved.mjs")], capture_output=True, text=True, encoding="utf-8", timeout=120)
        self.assertEqual(r.returncode, 0, r.stdout[-3000:] + r.stderr[-2000:])

    def test_kept_at_a_quiet_moment_and_as_the_page_is_left(self):
        page, rule, kept = text("templates", "views", "data.js"), text("templates", "unsaved.js"), text("templates", "unsaved-sheet-typed-changes.js")
        self.assertEqual(len(re.findall(r"PORTAL\.unsaved\.keeper\(", page)), 1, "one keeper a sheet, begun in one place")
        self.assertIn("t = ask.later(K.now, REST)", kept)
        self.assertIn("later: function (run, ms) { return setTimeout(run, ms); }", rule)
        self.assertIn('addEventListener("pagehide"', rule)
        for word in ("pagehide", "visibilitychange", "portal.unsaved"):
            self.assertNotIn(word, page, "when it is written is the keeper's, where it is written the store's")
        self.assertNotIn("shell-part", text("templates", "shell.html").split("unsaved.js")[0].rsplit("<script", 1)[1], "read after the shell with the sheet")
        self.assertNotIn("data-part", text("templates", "shell.html").split("unsaved.js")[0].rsplit("<script", 1)[1], "no downloaded file carries it")


if __name__ == "__main__":
    unittest.main()
