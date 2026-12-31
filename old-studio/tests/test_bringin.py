"""The one Bring in window (plan step OL6, step OL-4 of section 17; the owner's observations 250, 253 and 275): "uploading a file (be it
slides, be it dashboard), connecting to a folder, and connecting to Drive: all of these functionalities have to be the same ... I don't
want two separate solutions for slides and dashboards." templates/bringin.js (PORTAL.bringin) is the one component; tools/check-bringin.mjs
reads its rules alone, in Node, and holds that no other file of templates/ makes a picker of its own. This runs it, and holds that the
three ways are working switches of the core engine's table (no row is hardcoded on) and that the page carries the component."""
import json
import re
import os
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


class BringIn(unittest.TestCase):
    def test_the_rules_alone(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-bringin.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)

    def test_the_three_ways_are_switches(self):
        rows = dict((r["id"], r) for r in json.loads(read("..", "packages", "ground-switchboard", "src", "register-table.json"))["core"]["rows"])
        for way in ("up", "fold", "drive"):
            for s in ("slides", "data"):
                self.assertEqual(rows[way][s], "on", "%s %s" % (way, s))
            # a dashboard only reads (step DA3d2 of the data build; the owner's D-3, "A dash"): the Data Factory's switch decides
            self.assertEqual(rows[way]["dashboards"], "none", "%s dashboards" % way)
        for r in rows.values():
            for s in ("slides", "dashboards"):
                self.assertNotIn("held", r[s], "no row is built and always on (observation 275): %s" % r["id"])
        self.assertNotIn("Always on", read("templates", "shell", "admin.js"))
        self.assertNotIn("held:", read("templates", "core.js") + read("..", "packages", "ground-switchboard", "src", "core.ts"))

    def test_the_page_carries_it(self):
        page = __import__("engine.build.split", fromlist=["built"]).built()
        self.assertIn('id="shell-bringin"', page)
        self.assertEqual(len(re.findall(r'type: ?"file"', page)), 1, "the built page holds one file input: the window's")


if __name__ == "__main__":
    unittest.main()
