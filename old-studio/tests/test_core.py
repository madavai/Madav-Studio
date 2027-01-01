"""The core engine's one table and Settings > Admin Control (plan step OL0; the owner's observations 249 to 253): which surface offers
a capability stands in one place, the list `core` of templates/register.json; templates/core.js (PORTAL.core) answers every place that
offers one. tools/check-core.mjs reads the rules alone, in Node; this runs it, and holds that the switches are cleaned by one rule
written twice (engine/company.py `admin`, PORTAL.core.clean), that they stand in the company's settings the page reads, and that the
store keeps them by the same rule."""
import json
import os
import subprocess
import unittest

from engine import company

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


DIRTY = {"shape": ["slides", "moon", "slides"], "motion": ["dashboards", "slides"], "up": ["data", "dashboards"], "chart": ["data"], "Bad Key": ["slides"], "text": "slides", "table": [],
         "blk": None, "when": [7], "a-1": ["dashboards"], "x" * 31: ["slides"], "1a": ["slides"]}


class Core(unittest.TestCase):
    def test_the_rules_alone(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-core.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)

    def test_the_switches_are_cleaned_by_one_rule_written_twice(self):
        js = ("const fs=require('fs');const W={};new Function('window','globalThis',fs.readFileSync('templates/core-switchboard.js','utf8'))(W,W);new Function('window','globalThis',fs.readFileSync('templates/core.js','utf8'))(W,W);"
              "process.stdout.write(JSON.stringify(W.PORTAL.core.clean(JSON.parse(process.argv[1]))));")
        for given in (DIRTY, {}, None, [1], {"shape": ["dashboards", "slides"]}, dict(("k%02d" % i, ["slides"]) for i in range(90))):
            run = subprocess.run(["node", "-e", js, json.dumps(given)], capture_output=True, text=True, cwd=ROOT)
            self.assertEqual(run.returncode, 0, run.stderr)
            self.assertEqual(json.loads(run.stdout), company.admin(given))
            self.assertEqual(list(json.loads(run.stdout)), list(company.admin(given)), "the same order")
        self.assertEqual(company.admin(DIRTY), {"a-1": ["dashboards"], "chart": ["data"], "motion": ["slides", "dashboards"], "shape": ["slides"], "up": ["dashboards", "data"]})
        self.assertEqual(len(company.admin(dict(("k%02d" % i, ["slides"]) for i in range(90)))), company.ADMIN_MAX)

    def test_on_everywhere_by_default(self):
        self.assertEqual(company.admin(None), {})
        self.assertNotIn("admin", company.page(), "with no switch turned the page is handed none: everything is on")
        self.assertIn('"admin": admin(raw.get("admin"))', read("engine", "company.py"))

    def test_the_table_is_values_in_three_languages(self):
        core = json.loads(read("..", "packages", "ground-switchboard", "src", "register-table.json"))["core"]
        ids = [r["id"] for r in core["rows"]]
        self.assertEqual(len(ids), len(set(ids)))
        groups = [g["id"] for g in core["groups"]]
        for r in core["rows"]:
            self.assertIn(r["group"], groups, r["id"])
            for lang in ("en", "fr", "es"):
                self.assertTrue(r["words"][lang]["name"] and r["words"][lang]["line"], "%s %s" % (r["id"], lang))
            for s in ("slides", "dashboards"):
                self.assertRegex(r[s], r"^(on|none|later(:[A-Za-z0-9-]+)?)$", r["id"])
            # the third surface (step DA0 of the data build): only a row that belongs to data names a state there
            self.assertRegex(r.get("data", "none"), r"^(on|none|later:[A-Za-z0-9-]+)$", r["id"])
        rail = sorted(r["rail"] for r in core["rows"] if "rail" in r)
        self.assertEqual(rail, list(range(1, len(rail) + 1)), "the rail's places are 1, 2, 3 ... with none twice")

    def test_the_store_keeps_the_switches_by_the_same_rule(self):
        store = read("functions", "api", "store.js")
        self.assertIn('/^[a-z][a-z0-9-]{0,29}$/.test(k) || n >= 80', store)
        self.assertIn('["slides", "dashboards", "data"].filter((s) => Array.isArray(v) && v.indexOf(s) >= 0)', store)
        themes = read("templates", "shell", "themes.js")
        self.assertIn("admin: function () { return CO.admin.own(); }", themes)
        self.assertIn("admin: ask.admin()", read("..", "packages", "ground-keeping", "src", "themes-company-theme-shared.ts"))
        self.assertIn("localStorage.setItem(CO.admin.KEY, JSON.stringify(ad0))", themes)

    def test_the_page_carries_it(self):
        page = __import__("engine.build.split", fromlist=["built"]).built()
        self.assertIn('id="shell-core"', page)
        self.assertRegex(page, r"PORTAL\.shell\.admin ?= ?\{ ?open:")       # the page's code is shrunk (step PF10): its inner names are short
        self.assertLess(page.index('id="shell-core"'), page.index('id="shell-brand"'))
        self.assertIn("admin.js", read("templates", "shell", "parts.txt"))


if __name__ == "__main__":
    unittest.main()
