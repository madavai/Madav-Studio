"""The app's own web address, set in Settings > Web address (step DM2; FR-G's "a company setting for the app's own address"), and the foot's
words and links, which left that window for a design theme's section Downloaded file (step TH-F, observation 473).

One rule cleans the address three times (`address` in engine/company.py, `site.address` in templates/brand.js, `siteClean` in
functions/api/store.js) and the foot's kept values three times (`foot` in engine/company.py, PORTAL.filelook.footKeep, the store's
`file`): this runs them on the same values. It also holds where the address is read (the live code and a tile on a website), that the
setting is kept under a name of its own and is a part of the backup, and the Settings row."""
import json
import os
import re
import shutil
import subprocess
import unittest

from engine import company, parts

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ADDRS = ["https://app.example.com/studio/", "https://app.example.com", " https://a.example:8443/x/y.html ", "http://a.example/", "https://a.example/?q=1",
         "https://a.example/#x", "https://a b.example/", "javascript:alert(1)", "https://a.example/<s>", "https://a.example/" + "p" * 300, "", None, 7]
FOOT = {"about": " Made <b>here</b>\n{x} ", "web": "https://example.test/", "rights": "Example",
        "links": [{"name": "Net", "url": "https://a.test", "shape": "people"}, {"name": "Mail", "url": "mailto:a@b.test", "shape": "mail"},
                  {"name": "Bad", "url": "javascript:alert(1)"}, {"name": "Odd", "url": "https://c.test", "shape": "brand"},
                  {"name": "", "url": "https://d.test"}] + [{"name": "L%d" % i, "url": "https://x.test/%d" % i} for i in range(6)]}


def read(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


def node(js, *args):
    return json.loads(subprocess.run(["node", "-e", js] + list(args), capture_output=True, text=True, check=True, cwd=ROOT).stdout)


class Site(unittest.TestCase):
    def test_the_address_one_rule_three_times(self):
        py = [company.address(a) for a in ADDRS]
        self.assertEqual(py[:4], ["https://app.example.com/studio/", "https://app.example.com", "https://a.example:8443/x/y.html", ""])
        self.assertTrue(all(v == "" for v in py[4:]), py)
        pat = re.compile(r'SITE_ADDR = (/\^https:.*?\$/)')
        self.assertEqual(pat.search(read("templates", "brand.js")).group(1), pat.search(read("functions", "api", "store.js")).group(1),
                         "the page and the store write the address's rule alike")
        if not shutil.which("node"):
            self.skipTest("node is not installed")
        store = node("import(require('url').pathToFileURL(require('path').resolve('functions/api/store.js')).href).then(m=>{const a=JSON.parse(process.argv[1]);"
                     "console.log(JSON.stringify(a.map(x=>(m.siteClean({address:x}).address))))})", json.dumps(ADDRS))
        self.assertEqual(store, py, "the store cleans the address as the build does")

    def test_the_foot_one_rule_three_times(self):
        py = company.foot(FOOT)
        want = {"about": py["about"], "web": py["web"], "rights": py["rights"], "links": py["links"]}
        self.assertEqual(len(py["links"]), 6)
        if not shutil.which("node"):
            self.skipTest("node is not installed")
        page = node("const P={};new Function('window',require('fs').readFileSync('templates/filelook-logo-cleaner.js','utf8')+require('fs').readFileSync('templates/filelook.js','utf8'))({PORTAL:P});"
                    "console.log(JSON.stringify(P.filelook.footKeep(JSON.parse(process.argv[1]))))", json.dumps(FOOT))
        self.assertEqual(page, want, "the page keeps the foot's values as the build cleans them")
        store = node("import(require('url').pathToFileURL(require('path').resolve('functions/api/store.js')).href).then(m=>{"
                     "console.log(JSON.stringify(m.file(JSON.parse(process.argv[1]))))})", json.dumps(dict(FOOT, mark="data:image/png;base64,AAAA")))
        self.assertEqual(store, dict(want, band=1, name=1, foot=1), "the store keeps the same values with the theme, and never a mark")
        part = node("import(require('url').pathToFileURL(require('path').resolve('functions/api/store.js')).href).then(m=>{"
                    "console.log(JSON.stringify([m.siteClean({foot:{about:'a'}}),m.siteClean({}),m.siteClean([1]),m.siteClean({address:'',x:1})]))})")
        self.assertEqual(part, [{}, {}, {}, {"address": ""}], "the address alone is kept: a key present is set, also when empty")

    def test_where_the_address_is_read(self):
        v = parts.read("shell.js")
        live = v[v.index("PORTAL.liveCode = function"):v.index("function liveHtml(")]
        self.assertIn("own: PORTAL.company && PORTAL.company.address", live, "the live code asks the company's address first")
        lc = read("templates", "livecode.js")
        self.assertLess(lc.index("at.own"), lc.index("if (at.framed || at.file"), "the set address comes before a frame or a file says none")
        aw = read("templates", "anywhere.js") + read("..", "packages", "ground-links", "src", "anywhere-description-cleaned-written.ts")
        self.assertIn("baseOf({ own: G.PORTAL.company && G.PORTAL.company.address", aw, "a tile on a website is built on the set address")
        self.assertNotIn("webNow", aw)
        self.assertIn('"address": address(raw.get("address"))', read("engine", "company.py"))
        self.assertNotIn("address", company.page(), "with no address set the page is handed none: today's behaviour")

    def test_kept_apart_and_backed_up(self):
        b = read("templates", "brand.js")
        self.assertIn('SITE_KEY = "portal.site"', b)
        self.assertIn('["site", "portal.site"]', read("templates", "keeping-app-alone.js"), "a part of the backup")
        body = b[b.index("var SITE_KEY"):b.index("function word(v)")]
        self.assertNotIn(".mark", body, "the block's mark keeps its one writer")
        t = parts.read("shell.js")
        self.assertIn("site: function () { return CO.site.own(); }", t, "sent with the company's settings")
        self.assertIn("site: ask.site() }", read("..", "packages", "ground-keeping", "src", "themes-company-theme-shared.ts"), "sent with the company's settings")
        self.assertIn("CO.site.clean(got.o.site)", t, "taken from the store by the one rule")
        s = t[t.index("function siteOpen()"):t.index("PORTAL.shell.site = ")]
        self.assertIn("PORTAL.panel.build(host, secs, ctx", s, "the window's rows are the panel's own: name left, controls right")
        self.assertIn("B.set(kept())", s)
        self.assertNotIn("<script", s)
        self.assertIn('setRow("set-site", "site", "Web address"', t, "the Settings row")
        self.assertIn("!viewer()", t[t.index("function siteCan()"):t.index("function siteOpen()")], "for editors")


if __name__ == "__main__":
    unittest.main()
