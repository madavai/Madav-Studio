"""The foot of a downloaded page (step TH-F; the owner, observation 473, 22 December 2026: the logo, "Created by" and "File made" away, "In the
dates, just show dates", "Just show Copyright 2026 Madav PLLC", "Move this footer section from settings into theme download file right panel").

One rule cleans the settings' words twice: `foot` in engine/company.py and `PORTAL.filelook.footKeep` in templates/filelook.js; this runs both
on the same values. It also holds where the foot is written (views.js `footHtml`: the interactive file, the PDF report's last sheet; never a
presentation file), that the viewer shows it under the data (its slot), that Admin Control has its row, that a theme's section sets its
words, and that what the owner had deleted stays deleted: no logo and no word about the app in a file's bar or foot."""
import json
import os
import re
import shutil
import subprocess
import unittest

from engine import company, parts
from tests import moved

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
GIVEN = {"about": " Made <b>here</b>\n{x} ", "web": "https://example.test/", "rights": "Example",
         "links": [{"name": "Net", "url": "https://a.test", "shape": "people"}, {"name": "Mail", "url": "mailto:a@b.test", "shape": "mail"},
                   {"name": "Bad", "url": "javascript:alert(1)"}, {"name": "Odd", "url": "https://c.test", "shape": "brand"},
                   {"name": "", "url": "https://d.test"}, {"name": "Plain", "url": "http://e.test"}]}


def read(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


class FileFoot(unittest.TestCase):
    def test_one_rule_twice(self):
        py = company.foot(GIVEN)
        self.assertEqual([(l["name"], l["shape"]) for l in py["links"]], [("Net", "people"), ("Mail", "mail"), ("Odd", "link")])
        self.assertEqual(company.foot({"web": "http://x.test"})["web"], "")
        self.assertEqual(len(company.foot({"links": [{"name": "L%d" % i, "url": "https://x.test/%d" % i} for i in range(9)]})["links"]), 6)
        if not shutil.which("node"):
            self.skipTest("node is not installed")
        js = "const P={};new Function('window',require('fs').readFileSync(%s,'utf8')+require('fs').readFileSync(%s,'utf8'))({PORTAL:P});const g=JSON.parse(process.argv[1]);" \
             "console.log(JSON.stringify(P.filelook.footKeep(g)))" % (json.dumps(os.path.join(ROOT, "templates", "filelook-logo-cleaner.js")), json.dumps(os.path.join(ROOT, "templates", "filelook.js")))
        out = json.loads(subprocess.run(["node", "-e", js, json.dumps(GIVEN)], capture_output=True, text=True, check=True).stdout)
        self.assertEqual(out, py, "the page cleans the foot's values as the build does")
        shapes = re.search(r"var FOOT_SHAPES = \{(.*?)\};", read("templates", "filelook.js"), re.S).group(1)
        self.assertEqual(tuple(re.findall(r"(\w+): \[", shapes)), company.FOOT_SHAPES, "the same plain shapes, in the same order")

    def test_the_page_carries_values_never_a_path(self):
        self.assertEqual(company.settings()["foot"], {"about": "", "web": "", "rights": "Madav PLLC", "links": []}, "by default the copyright's holder alone")
        self.assertNotIn("mark", company.foot({"mark": "assets/app/mark.png"}))
        self.assertIn("/*@foot*/", read("templates", "shell.html"))
        js = company.js_foot()
        self.assertTrue(js.startswith("foot: {") and js.endswith("},"))

    def test_where_it_is_written(self):
        v = parts.read("shell.js")
        body = v[v.index("function footHtml("):v.index("function bandHtml(")]
        self.assertIn('C.allowed("ffoot", surf)', body, "Admin Control's row decides, on the page's surface")
        self.assertIn("FL.foot(PORTAL.foot", body)
        self.assertNotIn("<script", body)
        self.assertNotIn("_blank", body)
        self.assertIn('footHtml(id, "html", W)', v, "the interactive file, as its theme's section Downloaded file says (step DT4)")
        self.assertIn('foot: footHtml(id, "pdf", W)', v, "a dashboard's PDF, of the theme it wears")
        self.assertIn('j === L.length - 1 && alone ? Q.foot || "" : ""', parts.read("present.js"), "on its last sheet alone; the PDF of a presentation has no foot (step HD1 of the ten)")
        self.assertIn('root.appendChild(doc.createElement("slot"))', read("templates", "viewer.js"), "the viewer shows the foot under the data")

    def test_what_was_deleted_stays_deleted(self):
        v = parts.read("shell.js")
        bar = v[v.index("function fileBar("):v.index("function artOf(")]
        self.assertNotIn("PORTAL.mark", bar, "no logo in a file's bar")
        self.assertIn('!document.documentElement.hasAttribute("data-file") && typeof PORTAL.mark', v, "nor in the bar of a file of slides")
        css = read("templates", "shell.css")
        for word in ("File made", "Created by", "ff-mk", "ff-by", "Made with ", "BUILT_FOOT", "PORTAL.foot.mark"):
            for name, text in (("the shell", v + moved.left()), ("filelook.js", read("templates", "filelook.js") + read("templates", "filelook-logo-cleaner.js") + read("..", "packages", "ground-values", "src", "filelook-logo-cleaner.ts")), ("brand.js", read("templates", "brand.js") + read("..", "packages", "ground-words", "src", "brand-names-words-colours.ts") + read("templates", "brand-names-words-colours.js")), ("shell.css", css), ("the register", read("templates", "register.json")), ("the table of capabilities", read("..", "packages", "ground-switchboard", "src", "register-table.json")), ("the register's words", read("..", "packages", "ground-words", "src", "register-json-sentence-patterns-names.ts"))):
                self.assertNotIn(word, text, "%s in %s" % (word, name))
        self.assertFalse(os.path.exists(os.path.join(ROOT, "assets", "app", "mark-full.png")), "the foot's own picture went with it")

    def test_a_theme_sets_its_words(self):
        e = parts.read("editor.js")
        self.assertIn('P.cards.of("tfile"', e, "the section's cards come from the one card table")
        for i in ("rights", "about", "web"):
            self.assertIn('word("%s"' % i, e)
        self.assertIn('tfile: ["follow", "dfile", "dfoot"]', read("templates", "views", "lib", "widgets", "cards.js"))
        s = parts.read("shell.js")
        self.assertIn("siteCarry", s, "words typed in Settings before are carried once into the default theme")
        self.assertNotIn("foot", s[s.index("function siteOpen()"):s.index("PORTAL.shell.site = ")], "Settings holds the web address alone")

    def test_admin_control_row(self):
        rows = {r["id"]: r for r in json.loads(read("..", "packages", "ground-switchboard", "src", "register-table.json"))["core"]["rows"]}
        r = rows["ffoot"]
        self.assertEqual((r["slides"], r["dashboards"], r.get("offAt")), ("on", "on", None), "on by default on both surfaces")
        for lang in ("en", "fr", "es"):
            self.assertTrue(r["words"][lang]["name"] and r["words"][lang]["line"])

    def test_no_company_logo_in_the_shapes(self):
        self.assertEqual(company.FOOT_SHAPES, ("globe", "people", "play", "chat", "camera", "mail", "link"))


if __name__ == "__main__":
    unittest.main()
