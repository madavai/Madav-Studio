"""The one icon picker (plan step S11c; the owner's observation 17): its data in the page, its rule twinned in the store, its place.

The package's icons go into the page compressed (block ic-data, engine/build/icons.py) from a pack kept beside them, so a build is
byte-identical everywhere; the pack must be made from the package's data as it stands. The canvas's cleaner reads the old names of
the former gallery from templates/icons.js and the shared store keeps a strict copy of that table (functions/api/store.js): the two
are compared here. tools/check-canvas.mjs and tools/check-store.mjs run the rule itself.
"""
import base64
import gzip
import json
import re
import unittest

from engine.build import icons
from engine.paths import ROOT, SITE, TEMPLATES
from engine import parts


def table(text, name):
    m = re.search(r"\b%s = (\{[^}]*\})" % name, text)
    body = m.group(1)
    return dict(re.findall(r'(\w+): "([a-z0-9-]+)"', body))


class IconPicker(unittest.TestCase):
    def test_the_pack_is_made_from_the_package(self):
        """The pack beside the package holds its data whole, compressed, with the digest of the data it was made from."""
        pack = json.loads(icons.PACK.read_text(encoding="utf-8"))
        text = icons.plain()
        self.assertEqual(pack["of"], icons.digest(text), "the pack is out of step with madav-icon-data.js: build again")
        self.assertEqual(gzip.decompress(base64.b64decode(pack["z"])).decode("utf-8"), text)
        d = icons.icons()
        self.assertGreaterEqual(len(d["icons"]), 2000)
        self.assertTrue((icons.HERE / "LICENSE.txt").exists(), "the icons' licence stays with them")

    def test_the_brand_marks_are_part_of_the_core_data(self):
        """The five Madav brand marks (observation 62) lead the picker's data as its Brand group, each found by "madav" and "brand",
        drawn by its fill alone, its animation in the package's own form; their licence stays with them; no name is given twice."""
        d = icons.icons()
        brand = icons.brand()
        self.assertEqual(len(brand), 5)
        self.assertEqual([i[0] for i in d["icons"][:5]], [i[0] for i in brand])
        self.assertEqual(len({i[0] for i in d["icons"]}), len(d["icons"]))
        for i in brand:
            self.assertTrue(i[0].startswith("madav"), i[0])
            self.assertIn("madav", i[4].split(), i[0])
            self.assertIn("brand", i[4].split(), i[0])
            self.assertTrue(i[3] and all('fill="currentColor"' in e and 'stroke="none"' in e for e in i[3]), i[0])
            self.assertIn("%k1", i[2], i[0])
        self.assertTrue((icons.BRAND.parent / "LICENSES.txt").exists(), "the brand marks' licence stays with them")

    def test_the_page_carries_the_block_and_the_script(self):
        built = __import__("engine.build.split", fromlist=["built"]).built()
        m = re.search(r'<script type="application/json" id="ic-data" data-part>(.*?)</script>', built, re.S)
        self.assertIsNotNone(m)
        b = json.loads(m.group(1))
        self.assertEqual(b["z"], json.loads(icons.PACK.read_text(encoding="utf-8"))["z"])
        self.assertEqual(b["n"], len(icons.icons()["icons"]))
        shell = (TEMPLATES / "shell.html").read_text(encoding="utf-8")
        at = {k: shell.index('<script id="%s"' % k) for k in ("shell-canvas", "shell-icons", "view-home", "shell-app")}
        self.assertTrue(at["shell-canvas"] < at["shell-icons"] < at["view-home"] < at["shell-app"], at)
        self.assertRegex(shell, r'<script id="shell-icons" data-part>\s*/\*@include icons-unpacking\.js\*/\s*/\*@include icons\.js\*/\s*</script>')
        # the picker's window is the app's alone: a downloaded file leaves out what stands between the marks
        js = (TEMPLATES / "icons.js").read_text(encoding="utf-8")
        a, z = js.index("/*app<*/"), js.index("/*>app*/")
        self.assertIn("function open(", js[a:z])
        self.assertNotIn("function open(", js[:a] + js[z:] + (TEMPLATES / "icons-unpacking.js").read_text(encoding="utf-8"))

    def test_the_old_names_are_one_table_in_the_page_and_the_store(self):
        """Each of the 37 names of the former gallery is read as its Lucide twin: the page's table and the store's strict copy agree,
        and every twin is an icon of the package."""
        page = table((TEMPLATES / "icons.js").read_text(encoding="utf-8"), "OLD")
        store = table((ROOT / "functions" / "api" / "store.js").read_text(encoding="utf-8"), "CV_OLD")
        self.assertEqual(len(page), 37)
        self.assertEqual(page, store)
        names = {i[0] for i in icons.icons()["icons"]}
        self.assertEqual(sorted(v for v in page.values() if v not in names), [])

    def test_one_picker_everywhere(self):
        """No place keeps a gallery of icons of its own: the editing screen, the band and the home go through PORTAL.icons (the format
        ribbon's Insert, which no page showed, was swept out by plan step D4: the ribbon chooses no icon)."""
        for f in ("editor.js", "views/home.js"):      # the format ribbon is deleted since plan step OL2
            t = parts.read(f) + (parts.read("editor-tabletools-formula-typed-said.js") if f == "editor.js" else "")
            if True:
                self.assertIn("icons.open(", t.replace("IC_.open(", "icons.open(").replace("I.open(", "icons.open("), f)
            self.assertNotRegex(t, r"\bICON_NAMES\b|\bC\.ICONS\b|\bCV\.ICONS\b", f)


if __name__ == "__main__":
    unittest.main()
