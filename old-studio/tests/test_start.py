"""An empty start for a new company (engine/start/, `bare` and `FOR` in engine/build/portal.py, "pages" in the settings):
every page kept by hand is built from its empty form when its data file is missing, and which pages exist is the settings'."""
import json
import re
import tempfile
import unittest
from pathlib import Path
from unittest import mock

from engine import company
from engine.build import portal
from engine.paths import CONFIG, DATA, START


def block(html, bid):
    return json.loads(re.search(r'<script type="application/json" id="%s"[^>]*>(.*?)</script>' % bid, html, re.S).group(1) or "{}")


def other(section):
    cfg = json.loads(CONFIG.read_text(encoding="utf-8"))
    cfg["company"], cfg["title"] = section, "Hubs Portal"
    cfg.pop("app", None)
    f = Path(tempfile.mkdtemp()) / "portal.config.json"
    f.write_text(json.dumps(cfg), encoding="utf-8")
    return mock.patch.object(company, "CONFIG", f)


def texts(v, key=None):
    """Every text of a form, with the key it stands under."""
    if isinstance(v, dict):
        for k, x in v.items():
            for t in texts(x, k):
                yield t
    elif isinstance(v, list):
        for x in v:
            for t in texts(x, key):
                yield t
    elif isinstance(v, str):
        yield key, v


class Start(unittest.TestCase):
    def test_an_empty_form_invents_nothing(self):
        """A form holds a page's own format: no sentence, no figure and no name of the test case."""
        mine = company.settings()
        named = [w.lower() for w in (mine["name"], mine["short"], mine["product"], mine["productShort"]) if w]
        for f in sorted(START.glob("*.json")):
            d = json.loads(f.read_text(encoding="utf-8"))
            for key, t in texts(d):
                for w in named:                                   # a key of the data's own format (a capability's `by`) is no text
                    self.assertFalse(key != "by" and re.search(r"\b%s\b" % re.escape(w), t.lower()), "%s names the test case (%s)" % (f.name, t))
            if f.name == "sections.json":
                continue
            self.assertIs(d.get("start"), True, f.name)
            for key, t in texts(dict((k, v) for k, v in d.items() if k != "source")):
                if key in ("icon", "id", "kind", "by", "on", "key", "title", "heading"):
                    continue
                self.assertEqual(t, "", "%s: %s holds a text (%r); an empty form holds none" % (f.name, key, t))

    def test_a_company_with_no_data_builds_without_a_page_of_the_build(self):
        """Step CL8: no built-in page, so nothing of a page stands in a company's empty build; the home's block says no source."""
        with other({"product": "Shared Service Hubs", "colours": {"brand": "#C2410C"}}):
            html = portal.bare()
        self.assertEqual(block(html, "fp-data")["source"], {"kind": "none"})
        self.assertEqual(block(html, "sx-data"), {})
        for gone in ("lt-data", "cb-data", "vi-data"):
            self.assertNotIn('id="%s"' % gone, html)

    def test_the_maps_land_is_in_every_build_whatever_pages_are_listed(self):
        """Step FX6: the land is the engine's own block, never a page's (maps drew nothing in the app, which lists no page)."""
        want = json.loads((DATA / "worldmap.json").read_text(encoding="utf-8"))["land"]
        self.assertEqual(company.settings()["pages"], [])
        for html in (portal.render(), portal.render(artifact=True)):
            self.assertEqual(block(html, "wm-data")["land"], want)
        for pages in (["vision"], ["footprint"], None):
            with other({"product": "Shared Service Hubs", **({} if pages is None else {"pages": pages})}):
                html = portal.render()
            self.assertEqual(block(html, "wm-data")["land"], want, pages)

    def test_the_build_puts_the_data_folder_back(self):
        with other({"product": "Shared Service Hubs"}):
            portal.bare()
        self.assertEqual(portal.DATA, DATA)
        for mod in portal.SECTIONS:
            if hasattr(mod, "DATA"):
                self.assertEqual(mod.DATA, DATA, mod.__name__)

    def test_which_pages_exist_is_read_from_the_settings(self):
        self.assertIsNone(company.pages(None))
        self.assertEqual(company.pages(["Overview", " vision ", "overview", 3, ""]), ["overview", "vision"])
        self.assertEqual(company.page()["pages"], [])            # the app people open lists none: no built-in page (step NV1)
        with portal.test_settings():
            self.assertFalse("pages" in company.page())           # the test company lists none: every page exists
        listed = ["overview", "vision", "delivery", "raci", "chargeback", "operational-kpis"]
        with other({"product": "Shared Service Hubs", "pages": listed}):
            html = portal.render()
        page = json.loads(re.search(r"company: (\{.*?\}), views:", html).group(1))
        self.assertEqual(page["pages"], listed)


if __name__ == "__main__":
    unittest.main()
