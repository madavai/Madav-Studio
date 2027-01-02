"""The page and the shared store's objects together (step SC-store with DM1, the owner's observation 340: one object per company for
the shared lists, one per person for their own work, changes only). tools/check-objects.mjs opens the built page in a browser against
functions/api/store.js on a stand-in of the host's per-object store; this runs it where a browser is at hand, and holds that the page's
part names each kind it carries once."""
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


def browser():
    if not shutil.which("node"):
        return False
    return subprocess.run(["node", "-e", "require('playwright')"], capture_output=True, cwd=ROOT).returncode == 0


class Objects(unittest.TestCase):
    @unittest.skipUnless(browser(), "no browser to open the page in")
    def test_the_page_with_the_objects(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-objects.mjs")], capture_output=True, text=True, cwd=ROOT, timeout=400)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)

    def test_one_line_a_kind(self):
        m = read("templates", "shell", "mine.js")
        for kind, key in (("boards", "portal.boards"), ("plans", "portal.plans"), ("sources", "portal.pages"), ("dashboards", "portal.pages")):
            self.assertIn('"%s"' % kind, m)
            self.assertIn('"%s"' % key, m)
        rules = read("objects", "rules.js")
        self.assertIn('export const KINDS = ["boards", "plans", "stickers", "sources", "dashboards"]', rules)
        self.assertIn('"portal.mine": 1', read("templates", "keeping-app-alone.js"))      # this browser's own, never in a backup
        parts = read("templates", "shell", "parts.txt").split()
        self.assertLess(parts.index("mine.js"), parts.index("shared.js"))     # inside the shell's closure, which shared.js ends


if __name__ == "__main__":
    unittest.main()
