"""The load test's scripts (step SC-load, tools/load/; docs/load-test.md): the dry mode runs every scenario against the stand-in host
on this computer and counts right (the one key's lost saves are seen, the objects keep every one, roles by group hold), nothing is
sent anywhere, and the live app's address is refused in words before anything is sent. Nothing here calls a host."""
import json
import shutil
import subprocess
import tempfile
import unittest
from pathlib import Path

from engine import host
from engine.paths import ROOT

NODE = shutil.which("node")
RUN = ROOT / "tools" / "load" / "run.mjs"


def node(*args, timeout=400):
    return subprocess.run([NODE] + [str(a) for a in args], cwd=str(ROOT), capture_output=True, text=True, timeout=timeout)


def refused(address, root=None):
    code = "import('./tools/load/guard.mjs').then((g) => process.stdout.write(g.liveRefused(%s, %s)))" % (
        json.dumps(address), json.dumps(str(root)) if root else "undefined")
    return node("--input-type=module", "-e", code).stdout


@unittest.skipUnless(NODE, "node is needed for the load scripts")
class Refusal(unittest.TestCase):
    def live(self):
        main = host.plan(ROOT / "portal.config.json")
        out = ["https://%s.pages.dev" % main["names"]["project"], "https://a1b2c3.%s.pages.dev" % main["names"]["project"], main["address"]]
        report = json.loads((ROOT / "report.json").read_text(encoding="utf-8")).get("link")
        if report:
            out += [report, report.rstrip("/") + "/api/store"]
        return out

    def test_the_live_address_is_refused_before_anything_is_sent(self):
        for address in self.live():
            r = node(RUN, "1", "--copy", address, timeout=60)
            self.assertEqual(r.returncode, 2, address)
            self.assertIn("Refused", r.stderr, address)
            self.assertNotIn("Scenario", r.stdout, address)          # nothing ran

    def test_the_company_settings_address_is_refused(self):
        with tempfile.TemporaryDirectory() as d:
            cfg = json.loads((ROOT / "portal.config.json").read_text(encoding="utf-8"))
            cfg["company"]["address"] = "https://studio.example.org"
            (Path(d) / "portal.config.json").write_text(json.dumps(cfg), encoding="utf-8")
            self.assertIn("live app's address", refused("https://studio.example.org/", d))
            self.assertIn("live app's address", refused("https://preview.studio.example.org", d))
            self.assertEqual(refused("https://load-copy.example.net", d), "")

    def test_words_for_what_cannot_be_called(self):
        self.assertIn("https://", refused("http://load-copy.example.net"))
        self.assertIn("could not be read", refused("not an address"))
        self.assertEqual(refused("https://load-copy-7.pages.dev"), "")
        r = node(RUN, "1", timeout=60)
        self.assertEqual(r.returncode, 2)
        self.assertIn("Nothing is called without --dry", r.stderr)
        r = node(RUN, "1", "--dry", "--copy", "https://load-copy-7.pages.dev", timeout=60)
        self.assertEqual(r.returncode, 2)

    def test_no_live_name_is_typed_in_the_scripts(self):
        main = host.plan(ROOT / "portal.config.json")["names"]["project"]
        report = json.loads((ROOT / "report.json").read_text(encoding="utf-8")).get("link", "")
        for f in (ROOT / "tools" / "load").glob("*.mjs"):
            text = f.read_text(encoding="utf-8")
            self.assertNotIn(main + ".pages.dev", text, f.name)
            if report:
                self.assertNotIn(report.split("//")[-1].split("/")[0], text, f.name)
            self.assertNotIn("process.env.ANTHROPIC", text, f.name)


@unittest.skipUnless(NODE, "node is needed for the load scripts")
class Dry(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.runs = {}
        for name, extra in (("key", []), ("objects", ["--objects"])):
            with tempfile.TemporaryDirectory() as d:
                out = Path(d) / "load.json"
                r = node(RUN, "all", "--dry", "--quick", "--json", out, *extra)
                cls.runs[name] = (r, json.loads(out.read_text(encoding="utf-8")) if out.exists() else None)

    def marks(self, name):
        r, j = self.runs[name]
        self.assertEqual(r.returncode, 0, r.stderr[-2000:])
        self.assertIsNotNone(j)
        return {(m["scenario"], m["name"]): m for m in j["marks"]}, j

    def test_nothing_is_sent_outside(self):
        for name in self.runs:
            m, _ = self.marks(name)
            self.assertTrue(m[("dry", "nothing was sent outside this computer")]["ok"], name)

    def test_the_one_key_shows_the_break(self):
        m, j = self.marks("key")
        self.assertFalse(m[(2, "zero lost saves")]["ok"])          # concurrent saves on the one key are lost (risk 2)
        self.assertGreater(j["report"]["2"]["lost"], 0)
        self.assertFalse(m[(1, "errors under 0.1%")]["ok"])        # more than one write a second to one key is refused
        self.assertTrue(any(k["refused"] > 0 for k in j["report"]["kv"]))

    def test_the_objects_keep_every_save_and_roles_hold(self):
        m, j = self.marks("objects")
        for key in ((1, "zero lost saves"), (2, "zero lost saves"), (2, "errors under 0.1%"), (3, "zero lost saves"),
                    (6, "each answer's role is its group's"), (6, "zero editor's saves lost"), (6, "zero reader's saves kept"),
                    (6, "every reader's save answered 403 with its sentence"),
                    (6, "a group the settings do not name: every save 403, every ?who=1 a viewer"),
                    (6, "roles.json a few hundred bytes, by groups, no list"),
                    (5, "one person, 31 questions with the limit at 30: exactly one refused"), (4, "errors under 0.1%")):
            self.assertTrue(m[key]["ok"], "%s %s" % (key, m[key].get("value")))
        self.assertEqual(j["report"]["2"]["sent"], 500)

    def test_what_is_not_built_is_said_in_words(self):
        m, _ = self.marks("objects")
        self.assertIsNone(m[(5, "the company's budget reached, the panel says so")]["ok"])
        self.assertIn("SC-ai", m[(5, "the company's budget reached, the panel says so")]["value"])

    def test_it_prints_no_address_and_no_token(self):
        for name in self.runs:
            out = self.runs[name][0].stdout
            self.assertNotIn("@example.com", out)
            self.assertNotRegex(out, r"eyJ[A-Za-z0-9_-]{10,}")


if __name__ == "__main__":
    unittest.main()
