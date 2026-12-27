"""Spotlight while presenting (templates/spotlight.js and templates/spotbox.js, plan step Y3; the owner's observation 158: a double
click on a tile enlarges it to the middle, the rest dimmed; again, or Escape, puts it back; a single click still filters). The pure
rules are checked against a stand-in browser by tools/check-spotlight.mjs (needs Node; skipped without it); here also that the
screen asks them, and that both travel in the app, a downloaded file of the portal and a dashboard downloaded as HTML."""
import os
import re
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


class Spotlight(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rules(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-spotlight.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("All checks passed", run.stdout)

    def test_the_screen_asks_the_rules(self):
        box = read("templates", "spotbox.js")
        for call in ("S.can(", "P.spotlight.next(", "P.spotlight.target(", "P.spotlight.at("):
            self.assertIn(call, box)
        self.assertIn("S = P.spotlight", box)
        self.assertIn("P.motion && P.motion.ease", box)          # L1's easing, never a curve of its own
        self.assertIn("prefers-reduced-motion", box)              # reduced motion jumps
        self.assertNotIn("localStorage", box)                     # nothing is kept

    def test_it_travels(self):
        shell = read("templates", "shell.html")
        self.assertRegex(shell, r'<script id="shell-spotlight" data-part>\s*/\*@include spotlight\.js\*/\s*/\*@include spotbox\.js\*/\s*</script>')
        viewer = re.search(r'<script type="text/plain" id="viewer-src">([\s\S]*?)</script>', shell).group(1)
        for inc in ("motion.js", "spotlight.js", "spotbox.js"):
            self.assertIn("/*@include %s*/" % inc, viewer)


if __name__ == "__main__":
    unittest.main()
