"""The company's settings (engine/company.py): one section of portal.config.json gives the names, the logo, the emblem and
the colours, and the build reads them from there alone. No slide template: plan step D2 deleted it (the slides wear the house's own
Cover, Main and Closing, in the company's colours and with its logo)."""
import json
import re
import struct
import tempfile
import unittest
from pathlib import Path
from unittest import mock

from engine import company
from engine.build import portal
from engine.paths import CONFIG, TEMPLATES

OTHER = {"name": "Northwind Traders", "short": "Northwind", "product": "Shared Service Hubs", "productShort": "SSH",
         "colours": {"brand": "#C2410C"}}


def other(section):
    """A settings file like the real one, with another company in it."""
    cfg = json.loads(CONFIG.read_text(encoding="utf-8"))
    cfg["company"], cfg["title"] = section, "Hubs Portal"
    cfg.pop("app", None)
    cfg.pop("sample", None)                                       # a company of its own brings no sample content's words
    d = tempfile.mkdtemp()
    f = Path(d) / "portal.config.json"
    f.write_text(json.dumps(cfg), encoding="utf-8")
    return mock.patch.object(company, "CONFIG", f)


class Company(unittest.TestCase):
    def test_colours_follow_from_the_brand_by_contrast(self):
        for brand in ("#C2410C", "#FFD100", "#0057B8", "#111111", "#3DCD58"):
            c = company.colours({"brand": brand})
            white = (255, 255, 255)
            self.assertGreaterEqual(company.contrast(company._rgb(c["strong"]), white), 4.0, brand)
            self.assertGreaterEqual(company.contrast(company._rgb(c["ink"]), white), 4.5, brand)
            self.assertLess(company.luminance(company._rgb(c["deep"])), 0.2, brand)       # dark by the show's own rule: a fifth of white
            self.assertGreaterEqual(company.contrast(white, company._rgb(c["deep"])), 4.5, brand)
        self.assertEqual(company.colours({"brand": "nonsense"})["brand"], company.neutral())
        self.assertEqual(company.colours({"brand": "#c2410c", "deep": "#101010"})["deep"], "#101010")

    def test_nothing_given_is_still_a_portal(self):
        with other(None):
            s = company.settings()
            self.assertEqual((s["name"], s["product"], s["logo"], s["emblem"]), ("", "Hubs Portal", "", ""))
        self.assertNotIn("template", company.settings())                         # a slide template is read from nowhere (plan step D2)

    def test_the_portal_is_its_own_and_the_sample_content_brings_its_words_and_a_theme(self):
        """Round step R1: the portal's own settings name no company, logo, emblem or colour (the house theme's accent is its
        colour) and give the app's mark; the sample content's settings file gives the words its data is written in where the
        portal's own give none, and its name, colours and logo as a design theme (block sm-data), never as the portal's own.
        What is expected is read from the two files: no company is named here. Since step NV1 the app's own settings name no
        sample content and list no page; the rule is held on the test company's settings (`portal.test_settings`)."""
        from engine.build import sample as block
        from engine.paths import ROOT
        own = json.loads(CONFIG.read_text(encoding="utf-8"))
        self.assertNotIn("sample", own, "the app people open brings no sample content (step NV1)")
        self.assertEqual(own["company"].get("pages"), [], "the app people open lists no built-in page (step NV1)")
        with portal.test_settings():
            self._sample_rule(block, ROOT)

    def _sample_rule(self, block, ROOT):
        cfg = json.loads(company.CONFIG.read_text(encoding="utf-8"))
        smp = json.loads((ROOT / cfg["sample"]).read_text(encoding="utf-8"))["company"]
        s = company.settings()
        self.assertEqual((s["name"], s["logo"], s["emblem"]), ("", "", ""))
        self.assertEqual(s["colours"]["brand"], company.neutral())
        self.assertTrue(company.mark().startswith("data:image/png;base64,"))
        self.assertEqual(s["terms"], company.terms(smp["terms"]))               # the sample's words: its data is written in them
        self.assertEqual((s["currency"], s["short"]), (company.currency(smp.get("currency")), smp["short"]))
        self.assertNotEqual(s["product"], smp["product"])
        th = block.data()["theme"]
        self.assertEqual((th["name"], th["colours"]), (smp["name"], company.colours(smp["colours"])))
        self.assertTrue(th["logo"]["src"].startswith("data:image/"))
        html = portal.render()
        self.assertNotIn(th["logo"]["src"], re.sub(r'<script[^>]*id="sm-data"[^>]*>.*?</script>', "", html, flags=re.S))      # its logo stands nowhere but in the theme it brings
        self.assertIsNone(json.loads(re.search(r'<script[^>]*id="fp-data"[^>]*>(.*?)</script>', html, re.S).group(1))["logo"])      # and the home's block names no logo of a company
        with mock.patch.object(company, "SAMPLE", False):                         # no sample content (an empty start): none of its words, no theme
            self.assertEqual(company.settings()["terms"], company.terms(None))
            self.assertEqual(block.data(), {})
        with mock.patch.object(company, "CONFIG", ROOT / cfg["sample"]):         # the sample's own file still builds the portal as that company
            self.assertEqual((company.settings()["name"], company.settings()["colours"]["brand"]), (smp["name"], smp["colours"]["brand"].upper()))

    def test_no_stylesheet_names_a_brand_colour(self):
        mine = company.settings()["colours"]
        named = set(v.upper() for v in mine.values())
        named |= set("%d,%d,%d" % company._rgb(v) for v in mine.values())
        for f in sorted(TEMPLATES.rglob("*.css")):
            rules = re.sub(r"/\*.*?\*/", "", f.read_text(encoding="utf-8"), flags=re.S)
            found = [n for n in named if n in rules.upper()]
            self.assertEqual(found, [], "%s names a colour of the company: use the tokens (--brand...)" % f.name)

    def test_another_company_is_a_change_of_the_settings(self):
        with other(OTHER):
            html = portal.render()
        page = json.loads(re.search(r"company: (\{.*?\}), views:", html).group(1))
        self.assertEqual((page["name"], page["short"], page["product"], page["productShort"]),
                         ("Northwind Traders", "Northwind", "Shared Service Hubs", "SSH"))
        self.assertTrue("<title>Hubs Portal</title>" in html)
        self.assertTrue('name="application-name" content="SSH"' in html)
        self.assertEqual(html.count("--brand:#C2410C;"), 2)                     # the shell's stylesheet and the one the views use (the Organization pages' own left with step CL8)
        self.assertFalse("--brand:#3DCD58" in html)
        self.assertTrue('name="theme-color" content="%s"' % page["colours"]["deep"] in html)
        self.assertFalse("@@" in html[:html.index("<body>")])

    def test_money_is_written_in_one_currency_by_one_rule(self):
        """The currency is the company's (the euro when none is given); a data file that names its own wins; the sign of each
        currency is one table in the build and in the boot script; a column's name says a currency the same way in both readers."""
        with other(dict(OTHER, currency="usd")):
            self.assertEqual(company.settings()["currency"], "USD")
            self.assertEqual(company.page()["currency"], "USD")
            self.assertEqual(company.sign(company.money_of({})), "$")
            self.assertEqual(company.sign(company.money_of({"currency": "GBP"})), "£")      # the data's own wins
            self.assertEqual(company.sign(company.money_of({"currency": "CHF"})), "CHF ")   # no sign of its own: the code and a space
        for nothing in (None, "", "euro", "US$", 12):
            with other(dict(OTHER, currency=nothing)):
                self.assertEqual(company.settings()["currency"], "EUR", nothing)
        boot = (TEMPLATES / "shell.html").read_text(encoding="utf-8")
        signs = json.loads(re.search(r"PORTAL\.SIGNS = (\{.*?\});", boot).group(1))
        self.assertEqual(signs, company.SIGNS, "PORTAL.SIGNS in shell.html and SIGNS in engine/company.py are one table")
        from engine.ingest import table
        ing = (TEMPLATES.parent.parent / "packages" / "ground-reading" / "src" / "ingest-figures.ts").read_text(encoding="utf-8")
        codes = json.loads(re.search(r"var CODES = (\[.*?\]);", ing, re.S).group(1))
        self.assertEqual(tuple(codes), table.CODES, "CODES in ingest.js and engine/ingest/table.py are one list")
        signed = json.loads(re.search(r"var SIGNED = (\[.*?\]);", ing, re.S).group(1))
        self.assertEqual([tuple(x) for x in signed], list(table.SIGNED))
        for h, want in (("CB IN EUR", "EUR"), ("Amount (USD)", "USD"), ("Effort(\u20ac)", "EUR"), ("Effort euro", "EUR"), ("Cost in euros", "EUR"),
                        ("Montant \u00a3", "GBP"), ("AmountBase", None), ("Europe", None), ("Region", None), ("Cost", None), (None, None)):
            self.assertEqual(table.currency_of(h), want, h)

    def test_the_blocks_of_ops_kpis_are_the_company_s(self):
        """The blocks of Ops KPIs and the order of their tabs (audit 4.1): with no list the portal's four, and the page names none;
        a list in the settings goes into the page as the company's (its own blocks with an id each), cleaned by the rule."""
        with other(OTHER):
            self.assertIsNone(company.settings()["ops"])
            html = portal.render()
        self.assertNotIn('"ops"', json.loads(re.search(r"company: (\{.*?\}), views:", html).group(1)))
        given = ["run", {"name": "Service orders", "join": "workId", "column": "Order <b>code</b>"}, "team", "nope", {"name": ""}]
        with other(dict(OTHER, ops=given)):
            html = portal.render()
        page = json.loads(re.search(r"company: (\{.*?\}), views:", html).group(1))
        self.assertEqual(page["ops"], ["run", {"id": "service-orders", "name": "Service orders", "join": "workId", "column": "Order b code /b"}, "team"])
        self.assertNotIn("<b>", html.split("company: ", 1)[1].split(", views:", 1)[0])

    def test_settings_that_still_name_pages_and_blocks_build(self):
        """Step CL8: no page is built in any more. A company's settings that still list `pages` and `ops` (step CL9 takes the
        settings out) build without a fault: the page holds no script and no data block of an old page, whatever they list."""
        with other(dict(OTHER, pages=["overview", "vision", "chargeback", "nope"], ops=["team", "run", {"name": "Quality", "join": "workId", "column": "Work ID"}])):
            html = portal.render()
        ids = re.findall(r'<script[^>]*\bid="([\w-]+)"', html)
        self.assertEqual([i for i in ids if re.match(r"view-(overview|vision|chargeback|leadership)$|(cb|ov|vi|lt)-data$", i)], [])
        self.assertIn("view-home", ids)
        self.assertIn("view-sheet", ids)

    def test_the_words_of_the_trade_are_the_company_s(self):
        """Six words of a trade (an organization unit, a change, a charge code, a person's and a project's ID, a ticket grouping)
        are the company's: neutral when it names none, its own in English, French and Spanish where it gives them; the page and
        the readers take them from there; a column named with the company's word is read."""
        with other(OTHER):
            t = company.settings()["terms"]
        self.assertEqual(set(t), {k for k, *_ in company.TERMS})
        self.assertEqual((t["coe"]["one"], t["coe"]["many"], t["coe"]["fr"]["one"], t["chr"]["es"]["many"]), ("Department", "Departments", "Département", "Solicitudes de cambio"))
        given = {"coe": "Practice", "chr": {"one": "Change", "many": "Changes", "fr": {"one": "Changement"}}, "cluster": "Box", "workId": "Charge code"}
        with other(dict(OTHER, terms=given)):
            t = company.settings()["terms"]
            html = portal.render()
            self.assertEqual(company.words("By {coe}. {coe+} and {_coe}; {chr+} in {cluster+}"), "By practice. Practices and practice; changes in boxes")
            self.assertEqual(company.words("{chr+} deployed", "fr"), "Changements deployed")
            self.assertEqual(company.words("{coe}", "fr"), "Practice", "a word given in English alone stays as written in another language")
            self.assertEqual(company.words("Cost by {workId}"), "Cost by charge code")
            from engine.ingest import table
            fields = (("competence_center", "the {coe}", ("coe", "{coe}")), ("work_id", "the {workId}", ("{workId}",)), ("amount", "the amount", ("amount",)))
            for head in (["Practice", "Charge code", "Amount"], ["practices", "CHARGE CODE", "Amount"]):
                at = table.find_header([[head, ["A", "B", "1"]]], fields, ("competence_center", "work_id", "amount"))
                self.assertEqual(sorted(at[2]), ["amount", "competence_center", "work_id"], head)
        page = json.loads(re.search(r"company: (\{.*?\}), views:", html).group(1))
        self.assertEqual(page["terms"], t)
        self.assertEqual(company.plural("CoE"), "CoEs")
        self.assertEqual(company.plural("CoE", "fr"), "CoE")
        self.assertEqual((company.plural("Body"), company.plural("Box"), company.plural("Branch"), company.plural("Key")), ("Bodies", "Boxes", "Branches", "Keys"))
        self.assertEqual((company.plural("Pôle", "fr"), company.plural("Unidad", "es"), company.plural("Grupo", "es")), ("Pôles", "Unidades", "Grupos"))
        for f in sorted((TEMPLATES / "views").rglob("*.js")):
            for m in re.finditer(r'PORTAL\.words\("([^"]*)"', f.read_text(encoding="utf-8")):
                self.assertTrue(re.search(r"\{_?(%s)\+?\}" % "|".join(k for k, *_ in company.TERMS), m.group(1)), (f.name, m.group(1)))

    def test_another_company_is_built_from_its_settings_file_beside_the_first(self):
        """`build --company <settings.json>`: another company's names, colours and logo from a settings file of its own (written
        here); site/ is not touched. No company names a slide template (plan step D2): the build gives the slides nothing of its
        own, both wear the house's Cover, Main and Closing, and their slides differ by the brand colour and the logo alone."""
        from engine.paths import ROOT, SITE
        was = (SITE / "index.html").read_bytes()
        d = Path(tempfile.mkdtemp())
        (d / "logo.svg").write_text('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 10"><rect width="40" height="10" fill="#C2410C"/></svg>', encoding="utf-8")
        mine = dict(OTHER, logo=str(d / "logo.svg"))
        cfg, out = d / "portal.config.json", d / "out"
        cfg.write_text(json.dumps({"title": "Hubs Portal", "company": mine}), encoding="utf-8")
        portal.other(cfg, out)
        html = (out / "index.html").read_text(encoding="utf-8")
        page = json.loads(re.search(r"company: (\{.*?\}), views:", html).group(1))
        self.assertEqual((page["name"], page["product"], page["colours"]["brand"]), (mine["name"], mine["product"], mine["colours"]["brand"]))
        self.assertEqual([p.name for p in out.iterdir()], ["index.html"])       # the page alone: no manifest, worker or icons
        block = lambda h, b: json.loads(re.search(r'<script[^>]*id="%s"[^>]*>(.*?)</script>' % b, h, re.S).group(1))
        here = was.decode("utf-8")
        self.assertEqual((block(html, "sl-data"), block(here, "sl-data")), ({}, {}))     # the slides: the page's own (the house's, in the theme)
        ours = json.loads(re.search(r"company: (\{.*?\}), views:", here).group(1))
        self.assertNotEqual(page["colours"]["brand"], ours["colours"]["brand"])     # ...in each company's colours
        fp, fp0 = block(html, "fp-data"), block(here, "fp-data")
        self.assertTrue(fp.get("logo") and not fp0.get("logo"))                  # ...with its logo for the front page's band; the portal's own settings name none (round step R1)
        self.assertFalse(fp.get("mark"))
        self.assertNotIn("template", json.loads((ROOT / "portal.config.json").read_text(encoding="utf-8"))["company"])
        self.assertEqual((SITE / "index.html").read_bytes(), was)
        self.assertEqual(company.settings()["product"], json.loads((ROOT / "portal.config.json").read_text(encoding="utf-8"))["company"]["product"])

    def test_an_app_without_icons_of_its_own_gets_a_plain_one(self):
        from engine.build import app
        with tempfile.TemporaryDirectory() as d:
            f = Path(d) / "c.json"
            f.write_text(json.dumps({"company": {"product": "Shared Service Hubs", "colours": {"brand": "#C2410C"}}}), encoding="utf-8")
            with mock.patch.object(company, "CONFIG", f):
                self.assertEqual(company.settings()["icons"], "")
                one, two, svg = app.png(180), app.png(180), app.drawn()
                deep = company.settings()["colours"]["deep"]
        self.assertTrue(one == two and one[:8] == b"\x89PNG\r\n\x1a\n" and struct.unpack(">II", one[16:24]) == (180, 180))
        self.assertTrue(deep in svg and "#C2410C" in svg and ">SSH<" in svg)          # the ground, the ring and the short name


if __name__ == "__main__":
    unittest.main()
