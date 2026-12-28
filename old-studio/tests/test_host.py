"""One host project per company (step SC-co, engine/host.py): from one company's settings file, a folder with everything its own
host project needs, and nothing of another company. Two test companies (tests/companies/, invented: no real company) are built
once; no name, figure, key or reader of one is in the other's folder, nor anything of this repository's own data or roles."""
import json
import re
import tempfile
import unittest
from pathlib import Path

from engine import company, host
from engine.build import portal, roles
from engine.paths import DATA, ROOT, SITE

COS = ROOT / "tests" / "companies"
A, B = COS / "vandrel" / "settings.json", COS / "ostmere" / "settings.json"


def tokens(settings):
    """What is one company's alone: its names and colour, its names at the host, its readers' digests (its figures and places stood on
    its Overview page until step CL8: no page of the build carries a company's data file into its folder any more)."""
    cfg = json.loads(settings.read_text(encoding="utf-8"))
    co, out = cfg["company"], []
    out += [co["name"], co["short"], co["colours"]["brand"]]
    out += list(host.plan(settings)["names"].values())
    r = roles.read(ROOT / cfg["roles"])
    return out + r["editors"] + r["viewers"]


def text_of(folder):
    out = []
    for f in sorted(Path(folder).rglob("*")):
        if f.is_file():
            try:
                out.append((f, f.read_text(encoding="utf-8")))
            except UnicodeDecodeError:
                pass
    return out


def settings_file(d, cfg):
    f = Path(d) / "settings.json"
    f.write_text(json.dumps(cfg), encoding="utf-8")
    return f


class Made(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.tmp = tempfile.TemporaryDirectory()
        cls.out = {}
        for s in (A, B):
            o = Path(cls.tmp.name) / s.parent.name
            host.run(s, o)
            cls.out[s] = o

    @classmethod
    def tearDownClass(cls):
        cls.tmp.cleanup()

    def test_the_folder_holds_what_the_host_project_needs(self):
        for s, o in self.out.items():
            for f in ("site/index.html", "site/sw.js", "site/manifest.webmanifest", "site/_headers", "site/roles.json", "site/assistant.json",
                      "functions/api/store.js", "functions/api/assist.js", "functions/package.json", "objects/rules.js",
                      "objects/store-object.js", "objects/package.json", "objects/wrangler.toml", "wrangler.toml",
                      "signin/application.json", "host.json", "HOST-STEPS.md"):
                self.assertTrue((o / f).is_file(), "%s: %s" % (s.parent.name, f))
            self.assertTrue(list((o / "site" / "js").glob("*.js")), "the page's script files beside it")
            self.assertFalse((o / host.POLICY).exists(), "the sign-in policy is the sign-in step's, never this script's")
            # the functions are this repository's, word for word, and the store finds its rules where it imports them from
            for f in host.FUNCTIONS + host.OBJECTS:
                self.assertEqual((o / f).read_bytes(), (ROOT / f).read_bytes(), f)
            self.assertIn('from "../../objects/rules.js"', (o / "functions/api/store.js").read_text(encoding="utf-8"))

    def test_without_groups_roles_json_is_the_companys_lists(self):
        # step T172: without "signin" the store reads the company's own lists beside its page, as before
        for s, o in self.out.items():
            served = json.loads((o / "site" / "roles.json").read_text(encoding="utf-8"))
            self.assertNotEqual(served.get("by"), "groups")
            r = roles.read(ROOT / json.loads(s.read_text(encoding="utf-8"))["roles"])
            self.assertEqual(served["editors"], r["editors"])
            self.assertEqual(served["viewers"], r["viewers"])
            self.assertNotIn("7b.", (o / "HOST-STEPS.md").read_text(encoding="utf-8"))

    def test_the_store_is_bound_under_the_names_the_functions_read(self):
        for s, o in self.out.items():
            n = host.plan(s)["names"]
            t = (o / "wrangler.toml").read_text(encoding="utf-8")
            self.assertIn('name = "%s"' % n["project"], t)
            self.assertIn('pages_build_output_dir = "site"', t)
            for b in ("DTC_STORE", "STORE_OBJECTS", "STORE_FILES", "ACCESS_TEAM_DOMAIN", "ACCESS_AUD"):
                self.assertIn(b, t)
            self.assertIn('id = "%s"' % (host.PLACEHOLDER % n["store"]), t)
            self.assertIn('script_name = "%s"' % n["objects"], t)
            self.assertIn('bucket_name = "%s"' % n["files"], t)
            self.assertIn('name = "%s"' % n["objects"], (o / "objects/wrangler.toml").read_text(encoding="utf-8"))
            store = (ROOT / "functions/api/store.js").read_text(encoding="utf-8") + (ROOT / "functions/api/assist.js").read_text(encoding="utf-8")
            for b in ("DTC_STORE", "STORE_OBJECTS", "STORE_FILES", "ACCESS_TEAM_DOMAIN", "ACCESS_AUD"):
                self.assertIn("env." + b, store, "the functions read %s" % b)
            m = json.loads((o / "host.json").read_text(encoding="utf-8"))
            self.assertEqual(m["bindings"], {"DTC_STORE": n["store"], "STORE_OBJECTS": n["objects"], "STORE_FILES": n["files"]})
            a = json.loads((o / "signin/application.json").read_text(encoding="utf-8"))
            self.assertEqual(a["domain"], "%s.pages.dev" % n["project"])
            steps = (o / "HOST-STEPS.md").read_text(encoding="utf-8")
            for v in n.values():
                self.assertIn(v, steps)

    def test_the_names_come_from_the_settings_or_the_company(self):
        self.assertEqual(host.plan(A)["names"], {"project": "vandrel", "store": "vandrel-store", "objects": "vandrel-store-objects",
                                                 "files": "vandrel-files", "signin": "vandrel"})
        n = host.plan(B)["names"]
        self.assertEqual((n["project"], n["files"], n["store"]), ("ostmere-studio", "ostmere-pictures", "ostmere-store"))

    def test_nothing_of_one_company_is_in_the_others_folder(self):
        for s, other in ((A, B), (B, A)):
            mine, theirs = tokens(s), tokens(other)
            own = "\n".join(t for _, t in text_of(self.out[s]))
            for t in mine:
                self.assertIn(t, own, "%s's own %r is in its folder" % (s.parent.name, t))
            for f, t in text_of(self.out[s]):
                t = re.sub(r"\bportal-[0-9a-f]{12}\b", "portal-", t)      # the page's own fingerprint in sw.js: twelve digits of a hash may hold any figure by chance
                t = re.sub(r"\.[0-9a-f]{10}\.js\b", ".js", t)      # and each script's, ten digits in its file's name
                for x in theirs:
                    self.assertNotIn(x, t, "%s holds %r of %s" % (f, x, other.parent.name))

    def test_nothing_of_this_repositorys_company_is_in_either(self):
        main = [t["text"].strip() for t in json.loads((DATA / "overview.json").read_text(encoding="utf-8"))["tagline"] if t["text"].strip()]
        main += [r[1] for r in json.loads((DATA / "resources.json").read_text(encoding="utf-8"))["rows"][:20] if isinstance(r[1], str) and r[1]]
        smp = json.loads((ROOT / portal.TEST_SAMPLE).read_text(encoding="utf-8"))      # the test company's (step NV1)
        main.append(smp["company"]["name"])
        main += roles.read()["editors"] + roles.read()["viewers"]
        self.assertTrue(len(main) > 5)
        for o in self.out.values():
            for f, t in text_of(o):
                for x in main:
                    self.assertNotIn(x, t, "%s holds %r of this repository's company" % (f, x))

    def test_no_secret_is_written(self):
        for o in self.out.values():
            self.assertEqual(host.secrets(o), [])

    def test_the_main_build_is_left_as_it_was(self):
        self.assertEqual(portal.DATA, DATA)
        self.assertEqual(roles.FILE, ROOT / "roles.json")
        self.assertTrue(company.SAMPLE)
        self.assertEqual(company.CONFIG, ROOT / "portal.config.json")

    def test_made_again_into_its_own_folder(self):
        import shutil
        o = Path(self.tmp.name) / "again"
        shutil.copytree(str(self.out[A]), str(o))
        before = (o / "host.json").read_bytes()
        t = (o / "wrangler.toml").read_text(encoding="utf-8")       # what the steps put in: the store's id, the sign-in's two settings
        t = t.replace(host.PLACEHOLDER % "vandrel-store", "0123abcd").replace('ACCESS_AUD = ""', 'ACCESS_AUD = "aud42"')
        (o / "wrangler.toml").write_text(t, encoding="utf-8")
        (o / "stray.txt").write_text("x", encoding="utf-8")
        host.run(A, o)                                             # the same company: its folder made again whole, those kept
        self.assertEqual((o / "host.json").read_bytes(), before)
        self.assertFalse((o / "stray.txt").exists())
        t = (o / "wrangler.toml").read_text(encoding="utf-8")
        self.assertIn('id = "0123abcd"', t)
        self.assertIn('ACCESS_AUD = "aud42"', t)
        self.assertIn('ACCESS_TEAM_DOMAIN = ""', t)
        with self.assertRaises(host.Refused):
            host.run(B, o)                                         # another company's folder: refused, nothing written
        self.assertEqual((o / "host.json").read_bytes(), before)


class Planned(unittest.TestCase):
    def test_a_dry_run_writes_nothing(self):
        with tempfile.TemporaryDirectory() as d:
            o = Path(d) / "out"
            p = host.run(A, o, dry=True)
            self.assertFalse(o.exists())
            self.assertIn("HOST-STEPS.md", host.files(p))

    def refused(self, cfg, out=None, words=None):
        with tempfile.TemporaryDirectory() as d:
            with self.assertRaises(host.Refused) as e:
                host.plan(settings_file(d, cfg), out)
            if words:
                self.assertIn(words, str(e.exception))

    def test_refusals_in_words(self):
        good = json.loads(A.read_text(encoding="utf-8"))
        bad = dict(good, company=dict(good["company"], drives=[{"client": "GOCSPX-abcdefghijklmnop"}]))
        self.refused(bad, words="secret")
        self.refused(dict(good, host={"project": "Has Capitals"}), words="lower case")
        self.refused(dict(good, host={"bucket": "x"}), words="knows only")
        self.refused(dict(good, data="data"), words="main company's")
        self.refused(dict(good, data="tests/companies/nowhere"), words="not there")
        self.refused(dict(good, roles="tests/companies/nowhere.json"), words="not there")
        self.refused(good, out=str(SITE / "x"), words="inside")
        self.refused({"company": {}}, words="no name")

    def test_no_data_named_is_an_empty_company(self):
        good = json.loads(A.read_text(encoding="utf-8"))
        good.pop("data")
        with tempfile.TemporaryDirectory() as d:
            self.assertIsNone(host.plan(settings_file(d, good))["data"])

    def test_with_groups_roles_json_holds_the_groups_hashes_and_no_names(self):
        # step T172 (SC-sign's decision 4655): a company with directory groups gets roles.served() beside its page, else its
        # store refuses every save (503)
        cfg = json.loads(A.read_text(encoding="utf-8"))
        names = ["Vandrel-Studio-Editors", "Vandrel Readers"]
        cfg["company"]["signin"] = {"groups": [{"name": names[0], "role": "editor"}, {"name": names[1], "role": "viewer"}],
                                    "claim": "vw_groups"}
        with tempfile.TemporaryDirectory() as d:
            o = Path(d) / "o"
            host.run(settings_file(d, cfg), o)
            served = json.loads((o / "site" / "roles.json").read_text(encoding="utf-8"))
            self.assertEqual(served, {"by": "groups", "claim": "vw_groups", "on": True,
                                      "groups": {roles.digest(names[0]): "editor", roles.digest(names[1]): "viewer"}})
            for f, text in text_of(o / "site"):
                for n in names:
                    self.assertNotIn(n.lower(), text.lower(), "%s names a group in clear" % f.relative_to(o).as_posix())
            r = roles.read(ROOT / cfg["roles"])
            self.assertFalse(set(r["editors"] + r["viewers"]) & set((o / "site" / "roles.json").read_text(encoding="utf-8").split('"')),
                             "with groups the company's lists are not read")
            steps = (o / "HOST-STEPS.md").read_text(encoding="utf-8")
            self.assertIn("7b. **Roles by the company's directory groups**", steps)
            self.assertIn("`vw_groups`", steps)
            for n in names:
                self.assertNotIn(n, steps)
        # the main build's own roles.json is left as it was
        self.assertEqual((SITE / "roles.json").read_text(encoding="utf-8"),
                         json.dumps(roles.served(), ensure_ascii=False, sort_keys=True) + "\n")

    def test_a_wrong_signin_is_refused_in_words(self):
        cfg = json.loads(A.read_text(encoding="utf-8"))
        cfg["company"]["signin"] = {"groups": [{"name": "readers", "role": "viewer"}]}
        self.refused(cfg, words="no group is an editor")

    def test_the_command(self):
        with tempfile.TemporaryDirectory() as d:
            self.assertEqual(host.main([str(A), "--out", str(Path(d) / "o"), "--dry-run"]), 0)
            self.assertEqual(host.main(["a", "b"]), 2)
            self.assertEqual(host.main([str(Path(d) / "none.json"), "--dry-run"]), 1)


if __name__ == "__main__":
    unittest.main()
