"""Checks for the portal. Standard library only.

    python3 -m unittest discover -s tests -v

They cover what must hold after any change: the build is deterministic, every view gets its data, views
link to each other inside the page, the published copy is cut correctly, and the data files match the
contract. They read the committed sources and data; they do not change anything in the repository.
"""
import json
import re
import shutil
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

from engine import pages, parts
from engine.build import artifact, frontpage, portal
from tests import moved
from engine.paths import DATA, ROOT, SOURCES, TEMPLATES

VIEWS = portal.SECTIONS                                             # what the build still writes into the page (step CL8: no built-in page)


def have(*names):
    return all((DATA / n).exists() for n in names)


class Build(unittest.TestCase):
    def test_same_input_same_page(self):
        self.assertTrue(portal.render() == portal.render(), "two builds from the same data differ")

    def test_snapshot_is_a_file_of_its_month(self):
        from engine import snapshot
        text = snapshot.render("2026-10")
        self.assertTrue(text == snapshot.render("2026-10"), "two snapshots of the same data differ")
        self.assertIn('<html lang="en" data-file="1" data-snapshot="October 2026">', text)
        self.assertNotIn('rel="manifest"', text, "a snapshot cannot be installed")
        self.assertNotIn('navigator.serviceWorker.register("sw.js")', text)
        self.assertTrue(text.rstrip().endswith("</html>"))

    def test_committed_page_is_up_to_date(self):
        built = (ROOT / "site" / "index.html")
        if not built.exists():
            self.skipTest("site/index.html not built")
        from engine.build import split
        page, files = split.split(portal.render())
        self.assertTrue(built.read_text(encoding="utf-8") == page, "site/index.html is stale: run python3 -m engine build and commit it")
        self.assertEqual(sorted(p.name for p in (ROOT / "site" / "js").iterdir()), sorted(files), "site/js/ is stale: run python3 -m engine build")
        for n, text in files.items():
            self.assertTrue((ROOT / "site" / "js" / n).read_text(encoding="utf-8") == text, "site/js/%s is stale" % n)

    def test_every_include_resolves(self):
        html = portal.compose()
        self.assertNotIn("/*@include", html, "an include marker was left in the page")

    def test_every_view_gets_its_data(self):
        with portal.test_settings():                                  # the test company: every page (step NV1)
            html = portal.render()
        for v in VIEWS:
            if not v.NEEDS or not have(*v.NEEDS):
                continue
            block = pages.read_block(html, v.BLOCK)
            self.assertTrue(block, "%s is empty although its data exists" % v.BLOCK)

    def test_the_app_people_open_carries_no_company_data(self):
        """Step NV1 (the owner, 20 December 2026: "Only Brenvo stays. No other company data stays"), and step CL8: the build writes
        no figure of data/ into the page: the home's block says no source."""
        for html in (portal.render(), self.company()):
            self.assertEqual(pages.read_block(html, frontpage.BLOCK)["source"], {"kind": "none"})
            self.assertNotIn('id="cb-data"', html)

    @staticmethod
    def company():
        with portal.test_settings():
            return portal.render()

    def test_missing_data_gives_an_empty_view_not_an_error(self):
        from engine.build import portal as p
        real = p.DATA
        with tempfile.TemporaryDirectory() as empty:
            p.DATA = Path(empty)
            try:
                html = p.render()
            finally:
                p.DATA = real
        for v in VIEWS:
            if v.NEEDS:
                self.assertEqual(pages.read_block(html, v.BLOCK), {}, "%s should be empty without data" % v.BLOCK)


class WithoutNotes(unittest.TestCase):
    """The built page carries its code without the notes written for whoever maintains it (engine/build/lean.py)."""

    def test_comments_go_and_nothing_else_changes(self):
        from engine.build import lean
        src = (
            "// a note\n"
            "var a = \"http://x.test//y\"; /* gone */ var b = 'it''s // kept';\n"
            "  var r = /\\/\\/[/*]+/g, q = a / 2 / b; // gone\n"
            "var t = `x ${ a /* gone */ + `y // kept ${b}` } // kept`;\n"
            "function f() {/*app<*/ return 1; /*>app*/}\n"
            "/* a block\n   over lines */ var z = 1;\n")
        out = lean.js(src)
        self.assertNotIn("a note", out)
        self.assertNotIn("gone", out)
        self.assertNotIn("over lines", out)
        self.assertIn("\"http://x.test//y\"", out)
        self.assertIn("'s // kept'", out)
        self.assertIn("/\\/\\/[/*]+/g, q = a / 2 / b;", out)
        self.assertIn("`y // kept ${b}` } // kept`", out)
        self.assertIn("/*app<*/ return 1; /*>app*/", out)
        self.assertEqual(lean.css("a{b:c}/* x */\n  d{e:\"/*f*/\"}/*@fonts*/"), "a{b:c}\nd{e:\"/*f*/\"}/*@fonts*/")

    def test_every_script_is_stripped_whole(self):
        from engine.build import lean
        kept = [parts.folder(s) for s in parts.scripts()]                      # a script kept in parts is stripped whole, joined
        whole = [(f.relative_to(TEMPLATES).as_posix(), f) for f in sorted(TEMPLATES.rglob("*.js")) if not any(d in f.parents for d in kept)]
        for name, f in [(n, None) for n in parts.scripts()] + whole:
            text = parts.read(name)
            f = f or Path(name)
            out = lean.js(text)
            self.assertEqual(lean.js(out), out, f.name)                       # nothing left to take out
            for q in ("(", ")", "{", "}", "[", "]"):                          # nothing but notes went: every bracket outside them is still there
                self.assertLessEqual(out.count(q), text.count(q), f.name)
            self.assertNotRegex(out, r"(?m)^\s*//", f.name)
            self.assertNotIn("the owner:", out, f.name)

    def test_the_built_page_has_no_notes(self):
        html = __import__("engine.build.split", fromlist=["built"]).built()
        for m in re.finditer(r'<script id="([\w-]+)"(?: data-part)?>(.*?)</script>', html, re.S):
            self.assertNotRegex(m.group(2), r"(?m)^\s*// ", m.group(1))
            self.assertNotIn("(the owner", m.group(2), m.group(1))


class OnePage(unittest.TestCase):
    """The owner's rule: clicking never opens a new tab or leaves the page."""

    def scripts(self):
        out = {f.name: f.read_text(encoding="utf-8") for f in (TEMPLATES / "views").glob("*.js")}
        out["sheet.js"] += (TEMPLATES.parent.parent / "packages" / "ground-counting" / "src" / "sheet-joined-source.ts").read_text(encoding="utf-8")      # the figures of a joined source, moved in step 40
        out["sheet.js"] += (TEMPLATES / "views" / "lib" / "sheet-joined-source.js").read_text(encoding="utf-8")      # and the name a page's answers are kept under, moved in step 52: the made script has every piece cut out of this view, its types taken off
        out["shell.js"] = moved.shell()
        return out

    def test_no_new_tabs(self):
        for name, js in self.scripts().items():
            self.assertFalse("_blank" in js, "%s opens a new tab" % name)

    def test_no_links_to_other_html_files(self):
        for name, js in self.scripts().items():
            for href in re.findall(r'href:\s*"([^"#][^"]*)"', js):
                self.assertFalse(href.endswith(".html"), "%s links to another file: %s" % (name, href))

    def test_views_use_their_own_root(self):
        for name in ("home.js",):
            js = (TEMPLATES / "views" / name).read_text(encoding="utf-8")
            self.assertFalse("document.getElementById" in js, "%s must use root.getElementById" % name)
            self.assertFalse("document.body.appendChild" in js, "%s must append overlays to root" % name)

    def test_every_view_is_routed(self):
        shell = parts.read("shell.js")
        html = (TEMPLATES / "shell.html").read_text(encoding="utf-8")
        for f in (TEMPLATES / "views").glob("*.js"):
            name = f.stem
            self.assertTrue('PORTAL.view("%s"' % name in f.read_text(encoding="utf-8"), "%s does not register itself" % name)
            self.assertTrue("views/%s.js" % name in html, "%s is not listed in shell.html" % name)
            self.assertRegex(shell, r'\b%s: "css-' % re.escape(name), "%s is missing from VIEWS in shell.js" % name)


class Published(unittest.TestCase):
    def test_artifact_copy_is_whole(self):
        body = pages.artifact_body(portal.render(artifact=True))
        self.assertTrue(body.rstrip().endswith("</script>"), "the artifact copy is cut short")
        self.assertTrue('id="shell-app"' in body, "the shell script is missing")
        self.assertTrue(body.startswith("<title>"), "the artifact copy must start at the page's <title>, inside the markers")
        self.assertFalse("chargeback-detail.html" in body, "the line-detail file is not part of the artifact")

    def test_markers_present(self):
        html = (TEMPLATES / "shell.html").read_text(encoding="utf-8")
        self.assertEqual(html.count("<!--page-->"), 2)
        self.assertEqual(html.count("<!--/page-->"), 2)


@unittest.skipUnless(have("chargeback.json"), "no data/chargeback.json")
class ChargebackContract(unittest.TestCase):
    def setUp(self):
        self.d = json.loads((DATA / "chargeback.json").read_text(encoding="utf-8"))

    def test_source_block(self):
        for k in ("kind", "name", "range", "currency"):
            self.assertIn(k, self.d["source"])

    def test_rows_match_columns(self):
        cols = self.d["cols"]
        for k in ("month", "person", "project", "cc", "amount", "hours"):
            self.assertIn(k, cols)
        for r in self.d["rows"][:500]:
            self.assertEqual(len(r), len(cols))
            for i, c in enumerate(cols):
                if c in self.d["dims"]:
                    self.assertLess(r[i], len(self.d["dims"][c]), "row points past dims.%s" % c)

    def test_line_level_is_kept(self):
        self.assertEqual(len(self.d["personIds"]), len(self.d["dims"]["person"]))
        self.assertGreater(len(self.d["dims"]["person"]), 1, "resources were aggregated away")

    def test_ingest_reproduces_committed_data(self):
        name = self.d["source"].get("file", "")
        src = next((f for f in (SOURCES / name, ROOT / "sample" / "made-up" / "inbox" / "chargeback" / name) if name and f.exists()), None)
        if src is None:                                               # the test company's lines come from its inbox workbook (step NV1)
            self.skipTest("the source this data came from is not in sources/ or the test company's inbox")
        from engine.ingest import chargeback as ingest
        meta, rows = ingest.load(src)
        fresh = ingest.build(meta, rows)
        fresh["source"]["file"] = src.name
        fresh = json.loads(json.dumps(fresh))
        self.assertTrue(fresh == self.d, "data/chargeback.json differs from a fresh ingest of the sample source")

    def test_untidy_files_read_like_the_sample(self):
        """The sample written out again with other headers, as a spreadsheet file, with semicolons, in UTF-16, with European figures and
        with dates of every kind must give the same data; a file that cannot be used must say why (tests/messy.py)."""
        sys.path.insert(0, str(Path(__file__).resolve().parent))
        import messy
        if not messy.SAMPLE.exists():                                 # the test company's export page (step NV1)
            self.skipTest("the sample export is not there")
        from engine.ingest import chargeback as ingest                # what the export page itself reads as (the test company's data/
        meta, rows = ingest.load(messy.SAMPLE)                        # file comes from its workbook, which has more columns: step NV1)
        want = json.loads(json.dumps(ingest.build(meta, rows)))
        read = refused = 0
        for name, data in messy.variants().items():
            got = json.loads(json.dumps(messy.expected(name, data)))
            if "error" in got:
                refused += 1
                self.assertGreater(len(got["error"]), 15, name)
                continue
            read += 1
            for k in want:
                if k != "source":
                    self.assertTrue(got["data"][k] == want[k], "%s: %s differs from the sample's" % (name, k))
            self.assertEqual(got["data"]["source"]["rowsRead"], want["source"]["rowsRead"], name)
        self.assertEqual((read, refused), (9, 7))      # refused: the one locked with a password among them (step SV1)
        for name in ("old.xls", "other.ods"):                         # what helps is said (step IN2, D106)
            self.assertIn("Save it as .xlsx and bring it in again.", messy.expected(name, messy.variants()[name])["error"])
        self.assertIn("password", messy.expected("locked.xlsx", messy.variants()["locked.xlsx"])["error"])
        from engine.ingest import table
        self.assertEqual(table.clean(" a\r\nb\rc\nd\r\n"), "a\nb\nc\nd", "a new line inside a cell is one mark, as the page's reader has it (step XH2)")

    def test_inbox_takes_the_newest_file_and_skips_what_is_not_data(self):
        from engine import inbox
        with tempfile.TemporaryDirectory() as d:
            folder = Path(d)
            self.assertIsNone(inbox.newest(folder))
            (folder / "README.md").write_text("not data", encoding="utf-8")
            (folder / ".keep").write_text("", encoding="utf-8")
            self.assertIsNone(inbox.newest(folder), "a README and a dot file are not data")
            old, new = folder / "2026-10.csv", folder / "2026-11.csv"
            old.write_text("a", encoding="utf-8")
            new.write_text("b", encoding="utf-8")
            import os
            os.utime(str(old), (1000, 1000))
            os.utime(str(new), (2000, 2000))
            self.assertEqual(inbox.newest(folder).name, "2026-11.csv")
            os.utime(str(old), (3000, 3000))
            self.assertEqual(inbox.newest(folder).name, "2026-10.csv", "the file changed last wins, whatever its name")

    def test_data_repository_wins(self):
        """A file in the data repository's folder (OpsData, whatever its capitals) is the one loaded; without one, the file
        of this repository's own inbox is."""
        from engine import inbox
        with tempfile.TemporaryDirectory() as d:
            ops, old = Path(d) / "opsdata", Path(d) / "inbox"
            (old / "run-support").mkdir(parents=True); (old / "run-support" / "old.csv").write_text("x")
            self.assertEqual(inbox.source("RunSupport", "run-support", ops, old).name, "old.csv", "no data repository: this repository's inbox")
            (ops / "runsupport").mkdir(parents=True); (ops / "runsupport" / "README.md").write_text("x")
            self.assertEqual(inbox.source("RunSupport", "run-support", ops, old).name, "old.csv", "a folder with only its README holds no file")
            (ops / "runsupport" / "new.csv").write_text("x")
            self.assertEqual(inbox.source("RunSupport", "run-support", ops, old).name, "new.csv", "the data repository's file wins")
        self.assertEqual([k[0] for k in inbox.KINDS], ["People", "Projects", "CHRs", "RunSupport", "Chargeback"])

    def test_roster_rules(self):
        """The people roster: a row without an ID is no person, an ID twice is one person (the active row), the status decides."""
        from engine.ingest import resources as rs
        csv = ("SESA,Consultant,CoE,Type,Status,Country,Joined,Left SE,Work Type\n"
               "S1,Ann,A CoE,FTE,Active,Mexico,01/02/2024,,(none)\n"
               "S2,Bob,A CoE,FTC,Inactive,India,15/03/2023,30/06/2025,Ticketing\n"
               "S2,Bob,B CoE,FTE,Active,India,01/07/2025,,Ticketing\n"
               ",,,,,,,,1427.6\n"
               "S3,Cy,B CoE,Intern,Active,USA,,13/11/2025,\n")
        people, notes = rs.read("roster.csv", csv.encode("utf-8"))
        d = rs.build("roster.csv", people)
        c = {n: i for i, n in enumerate(d["cols"])}
        by = {r[c["sesa"]]: r for r in d["rows"]}
        self.assertEqual((len(d["rows"]), notes["skipped"], notes["twice"]), (3, 1, 1))
        self.assertEqual((by["S2"][c["active"]], d["dims"]["coe"][by["S2"][c["coe"]]], by["S2"][c["joined"]]), (1, "B CoE", "2025-07-01"))
        self.assertEqual((by["S1"][c["joined"]], d["dims"]["work"][by["S1"][c["work"]]]), ("2024-02-01", "Not assigned"))
        self.assertEqual((by["S3"][c["active"]], by["S3"][c["joined"]], by["S3"][c["left"]]), (1, "", "2025-11-13"), "active with a leave date stays active")
        self.assertEqual(d["asOf"], "2025-11-13")

    def test_project_plan_rules(self):
        """The project plan: no project name is no line, TBD is no ID and no person, an empty cost is not zero, and of two
        Application columns the first is the group. A chargeback line keeps its Work ID, which the plan is matched on."""
        from engine.ingest import projectplan as pl, chargeback as cb
        csv = ("Start Date(mm/dd/yyyy),End Date(mm/dd/yyyy),CoE,Application,Project Name,Region,Eole ID,SESAID,Name,Expertise,Country,Planned Cost,Application\n"
               "01/02/2026,12/31/2026,,SAP,Alpha,NAM,WID_000001_J,SESA1,Ann Lee,SAP SD,Mexico,1000,SAP\n"
               "01/02/2026,12/31/2026,,SAP,Alpha,NAM,002,,TBD,ABAP,India,,SAP\n"
               "03/01/2027,,,LAB CoE,Beta,NAM,TBD,,Bob Roy,,USA,0,Pricing\n"
               ",,,,,,,,,,,5,\n")
        rows, notes = pl.read("plan.csv", csv.encode("utf-8"))
        d = pl.build("plan.csv", rows)
        c = {n: i for i, n in enumerate(d["cols"])}
        self.assertEqual((len(d["rows"]), notes["skipped"], d["dims"]["project"], d["dims"]["coe"]), (3, 1, ["Alpha", "Beta"], ["SAP", "LAB CoE"]))
        o, a, b = d["rows"]                                   # sorted by project, then ID, then person
        self.assertEqual((a[c["start"]], a[c["end"]], a[c["planned"]], a[c["sesa"]]), ("2026-01-02", "2026-12-31", 1000.0, "SESA1"), "month first, as the heading says")
        self.assertEqual((o[c["name"]], o[c["planned"]], d["dims"]["wid"][o[c["wid"]]]), ("Open position", None, "002"))
        self.assertEqual((d["dims"]["wid"][b[c["wid"]]], b[c["planned"]], d["dims"]["app"][b[c["app"]]]), ("No project ID yet", 0.0, "Pricing"))
        lines = "Month,Amount,Work ID,Project\n2026-01,10,WID_000002_V,X\n2026-01,5,,X\n"
        meta, crows, _ = cb.read("cb.csv", lines.encode("utf-8"))
        k = cb.build(meta, crows)
        self.assertEqual(k["dims"]["wid"], ["WID_000002_V", "No project ID given"])
        self.assertIn("wid", k["cols"])

    def test_charged_cost_centre(self):
        """The cost centre that is charged is the export's "FPC/CostCenter"; its "Cost Center" (where the person belongs) is
        used only when the file has no other."""
        from engine.ingest import chargeback as cb
        both = "Month,Amount,Cost Center,FPC/CostCenter\n2026-01,10,FR01,US99\n"
        meta, rows, _ = cb.read("cb.csv", both.encode("utf-8"))
        self.assertEqual(cb.build(meta, rows)["dims"]["cc"], ["US99"])
        one = "Month,Amount,Cost Center\n2026-01,10,FR01\n"
        meta, rows, _ = cb.read("cb.csv", one.encode("utf-8"))
        self.assertEqual(cb.build(meta, rows)["dims"]["cc"], ["FR01"])

    def test_chr_rules(self):
        """The CHRs: no number is no CHR, a number twice is one CHR, US is USA, (none) is not given, and a CHR counts in
        the month of its deployed date."""
        from engine.ingest import chr as ch
        csv = ("No,Region,GSC ID,CHR Details,Domain,System,Consultant,Country,Developer,Integration,FBP,HFM Code,CC,Effort(Days)   ,Effort(\u20ac),Deployed Date\n"
               "CHR-2,NAM,NA,Second,Sales,S/4,JOSE,US,(none),(none),Ann,US01,C1,4.5,1663.2,15/02/2026\n"
               "CHR-1,SAM,12,First,Finance,Bridge,Raul,Mexico,Omar,,Bea,BR01,C2,2,739.2,20/11/2025\n"
               "CHR-1,SAM,12,First again,Finance,Bridge,Raul,Mexico,Omar,,Bea,BR01,C2,9,9,20/11/2025\n"
               ",,,,,,,,,,,,,3,3,\n"
               "CHR-3,NAM,,Third,Sales,S/4,Raul,USA,,,Ann,US01,C1,,,\n")
        chrs, notes = ch.read("chr.csv", csv.encode("utf-8"))
        d = ch.build("chr.csv", chrs)
        c = {n: i for i, n in enumerate(d["cols"])}
        self.assertEqual((len(d["rows"]), notes["skipped"], notes["twice"], d["from"], d["to"]), (3, 1, 1, "2025-11", "2026-02"))
        one, two, three = d["rows"]                                   # by deployed date; not deployed yet comes last
        self.assertEqual((one[c["no"]], one[c["days"]], one[c["eur"]], one[c["date"]]), ("CHR-1", 2.0, 739.2, "2025-11-20"))
        self.assertEqual((d["dims"]["country"][two[c["country"]]], d["dims"]["consultant"][two[c["consultant"]]], d["dims"]["developer"][two[c["developer"]]], two[c["gsc"]]), ("USA", "Jose", "Not given", ""))
        self.assertEqual((three[c["date"]], three[c["days"]], d["dims"]["country"][three[c["country"]]]), ("", 0, "USA"))

    def test_incident_rules(self):
        """The tickets file: no year is no row, an empty month is no ticket, the same row twice is added up, and the latest
        month with a ticket in the latest year is where the data ends."""
        from engine.ingest import incidents as inc
        csv = ("Year,Type,CoE,Cluster,Work ID,January,February,March,Dec\n"
               "2026,Incident,A CoE,X,WID_1_A,4,,2,\n"
               "2026,Incident,A CoE,X,WID_1_A,1,3,,\n"
               "2025,Service Request,,Y,,5,5,5,7\n"
               "Total,,,,,10,8,7,7\n")
        rows, notes = inc.read("t.csv", csv.encode("utf-8"))
        d = inc.build("t.csv", rows)
        c = {n: i for i, n in enumerate(d["cols"])}
        self.assertEqual((len(d["rows"]), notes["skipped"], notes["twice"], d["years"], d["to"]), (2, 1, 1, [2025, 2026], "2026-03"))
        old, new = d["rows"]
        self.assertEqual((new[c["m"]][:3], new[c["wid"]], sum(new[c["m"]])), ([5.0, 3.0, 2.0], "WID_1_A", 10.0))
        self.assertEqual((d["dims"]["coe"][old[c["coe"]]], old[c["wid"]], old[c["m"]][11]), ("Not given", "", 7.0))

    def test_written_numbers_and_months(self):
        from engine.ingest import table as t
        for written, eu, value in (("1,234.50", False, 1234.5), ("1.234,50", False, 1234.5), ("1 234,5 \u20ac", False, 1234.5), ("(12.5)", False, -12.5),
                                   ("12,5-", False, -12.5), ("1,234", False, 1234.0), ("1,234", True, 1.234), ("1.234", True, 1234.0), ("0,125", False, 0.125),
                                   ("$ 1,234,567", False, 1234567.0), ("EUR 10", False, 10.0), ("1.5E-3", False, 0.0015), ("n/a", False, None), ("", False, None)):
            self.assertEqual(t.number(written, eu), value, written)
        for written, year, dayfirst, value in (("2026-09", None, None, "2026-09"), ("2026/9", None, None, "2026-09"), ("202609", None, None, "2026-09"),
                                               ("09/2026", None, None, "2026-09"), ("2026-09-15T00:00:00", None, None, "2026-09"), ("15.09.2026", None, True, "2026-09"),
                                               ("9/15/26", None, False, "2026-09"), ("Sep 2026", None, None, "2026-09"), ("September-26", None, None, "2026-09"),
                                               ("1 septembre 2026", None, None, "2026-09"), ("2026 Sept.", None, None, "2026-09"), (46266, None, None, "2026-09"),
                                               (202609, None, None, "2026-09"), ("Sep", 2026, None, "2026-09"), (9, "2026", None, "2026-09"), ("Total", None, None, None)):
            self.assertEqual(t.month(written, year, dayfirst), value, repr(written))
        self.assertEqual(t.decode("caf\u00e9;1".encode("cp1252")), "caf\u00e9;1")
        self.assertEqual(t.decode("caf\u00e9".encode("utf-16-le")), "caf\u00e9")


@unittest.skipUnless(have("evolution.json"), "no data/evolution.json")
class EvolutionContract(unittest.TestCase):
    def test_periods_join_up(self):
        p = json.loads((DATA / "evolution.json").read_text(encoding="utf-8"))["periods"]
        self.assertGreater(len(p), 1)
        for a, b in zip(p, p[1:]):
            self.assertEqual(a["to"], b["from"], "periods must follow each other without a gap")
        for x in p:
            self.assertGreater(x["headcount"], 0)
            self.assertTrue(x["priorities"] and x["milestones"], "%s-%s needs priorities and milestones" % (x["from"], x["to"]))


@unittest.skipUnless(have("leadership.json"), "no data/leadership.json")
class LeadershipContract(unittest.TestCase):
    def setUp(self):
        self.d = json.loads((DATA / "leadership.json").read_text(encoding="utf-8"))

    def test_every_reference_is_a_person(self):
        people = self.d["people"]
        refs = [self.d["head"]["person"]] + [s["person"] for s in self.d["staff"]]
        refs += [x["person"] for x in self.d["hubLeaders"] + self.d["cioRelationship"]]
        refs += [x["person"] for x in self.d["domainLeaders"] + self.d["digitalLeaders"] if x.get("person")]
        refs += [x["leader"] for x in self.d["coes"] + self.d["erpCoes"] + self.d["platformCoes"]]
        for r in refs:
            if r:
                self.assertIn(r, people, "unknown person id: %s" % r)

    def test_rows_span_eleven_columns(self):
        for row in ("domainLeaders", "digitalLeaders", "coes"):
            self.assertEqual(sum(x.get("span", 1) for x in self.d[row]), 11, "%s does not add up to 11 columns" % row)
        self.assertEqual(sum(len(g["names"]) for g in self.d["platformCoes"]), 8)

    def test_photos_exist(self):
        for pid, p in self.d["people"].items():
            if p.get("photo"):
                self.assertTrue((ROOT / "assets" / "people" / p["photo"]).exists(), "missing photo for %s" % pid)


class Walkthrough(unittest.TestCase):
    """The browser walkthrough is run a block at a time (tools/check-block.js) and whole only at a session's end: a slip of the
    pen in one block (a quote inside a check's sentence) would stop every block after it unseen. So its scripts must at least parse."""

    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_walkthrough_scripts_parse(self):
        for name in ("check-served.js", "check-block.js", "check-start.js"):
            run = subprocess.run(["node", "--check", str(ROOT / "tools" / name)], capture_output=True, text=True, cwd=str(ROOT))
            self.assertEqual(run.returncode, 0, "tools/%s does not parse:\n%s" % (name, run.stderr[:600]))


if __name__ == "__main__":
    unittest.main()
