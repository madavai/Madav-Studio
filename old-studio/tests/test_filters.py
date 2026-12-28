"""What a filter is (step FL1, the points B24, B26 and B27): templates/filters.js (`PORTAL.filters`), pure, checked by
tools/check-filters.mjs against answers worked out another way; and that no other script decides it."""
import shutil
import subprocess
import unittest
from pathlib import Path
from engine import parts

ROOT = Path(__file__).resolve().parent.parent


class Filters(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rule(self):
        run = subprocess.run(["node", str(ROOT / "tools" / "check-filters.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)

    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_a_link_to_a_view(self):
        """step FL3, the point B35: what goes into an address, and what is read back of it whatever somebody wrote there"""
        run = subprocess.run(["node", str(ROOT / "tools" / "check-viewlink.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)
        page = (ROOT / "templates" / "shell.html").read_text(encoding="utf-8")
        self.assertLess(page.index('id="shell-app"'), page.index('id="shell-linkcard"'), "its card is asked for as its button is pressed")

    def test_every_place_asks_it(self):
        for f, what in (("views/lib/kpihost.js", "FL.settle(ST.W"), ("views/lib/widgets.js", "PORTAL.filters.settle("), ("shell.js", "PORTAL.filters.sig("), ("filterways.js", "FL.times(")):
            self.assertIn(what, parts.read(f), f)

    def test_the_list_s_more_ways_come_late(self):
        page = (ROOT / "templates" / "shell.html").read_text(encoding="utf-8")
        self.assertLess(page.index('id="shell-app"'), page.index('id="shell-filterways"'), "asked for as a filter is opened: never before the first screen")


if __name__ == "__main__":
    unittest.main()
