"""Who may sign in (section 20, step M1): access.json is read by fixed rules, a wrong list is refused with its line and nothing changes,
a dry run writes nothing, the sign-in service's policy keeps every rule but those of one email, and a missing secret does nothing.
Every call goes to a stand-in of the sign-in service on this computer, never the real one. Every address is of example.com."""
import json
import tempfile
import threading
import unittest
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path

from engine import access

TOKEN = "test-token-not-a-secret"
PATH = "/accounts/acc1/access/apps/app-1/policies/pol-1"


class Stand(BaseHTTPRequestHandler):
    policy, calls, fail = None, [], None

    def log_message(self, *a):
        pass

    def answer(self, code, doc):
        raw = json.dumps(doc).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(raw)))
        self.end_headers()
        self.wfile.write(raw)

    def handle_one(self, method):
        body = None
        n = int(self.headers.get("Content-Length") or 0)
        if n:
            body = json.loads(self.rfile.read(n).decode("utf-8"))
        Stand.calls.append((method, self.path, self.headers.get("Authorization"), body))
        if self.headers.get("Authorization") != "Bearer " + TOKEN:
            return self.answer(403, {"success": False, "errors": [{"code": 10000, "message": "Authentication error"}]})
        if self.path != PATH:
            return self.answer(404, {"success": False, "errors": [{"code": 7003, "message": "not found"}]})
        if Stand.fail and Stand.fail[0] == method:
            return self.answer(Stand.fail[1], {"success": False, "errors": [{"code": 12130, "message": "refused"}], "result": None})
        if method == "PUT":
            Stand.policy = dict(body, id="pol-1")
        self.answer(200, {"success": True, "errors": [], "messages": [], "result": Stand.policy})

    def do_GET(self):
        self.handle_one("GET")

    def do_PUT(self):
        self.handle_one("PUT")


def policy():
    return {"id": "pol-1", "name": "Allowed", "decision": "allow", "precedence": 1, "created_at": "2026-01-01T00:00:00Z",
            "include": [{"email": {"email": "Old@example.com"}}, {"email": {"email": "keep@example.com"}},
                        {"email_domain": {"domain": "partner.example.com"}}, {"group": {"id": "grp-9"}}],
            "exclude": [], "require": []}


class Base(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.server = HTTPServer(("127.0.0.1", 0), Stand)
        threading.Thread(target=cls.server.serve_forever, daemon=True).start()
        cls.base = "http://127.0.0.1:%d" % cls.server.server_address[1]

    @classmethod
    def tearDownClass(cls):
        cls.server.shutdown()
        cls.server.server_close()

    def setUp(self):
        Stand.policy, Stand.calls, Stand.fail = policy(), [], None
        self.dir = tempfile.TemporaryDirectory()
        self.root = Path(self.dir.name)
        self.roles = self.root / "roles.json"
        self.roles.write_text('{\n "editors": [],\n "viewers": [],\n "others": "editor"\n}\n', encoding="utf-8")
        self.built = []

    def tearDown(self):
        self.dir.cleanup()

    def env(self, **less):
        e = {"CF_ACCESS_TOKEN": TOKEN, "CF_ACCOUNT_ID": "acc1", "CF_ACCESS_APP_ID": "app-1", "CF_ACCESS_POLICY_ID": "pol-1",
             "CF_API_BASE": self.base}
        for k in less:
            e.pop(k)
        return e

    def file(self, people, raw=None):
        f = self.root / "access.json"
        f.write_text(raw if raw is not None else json.dumps({"people": people}, indent=1), encoding="utf-8")
        return f

    def go(self, people=None, apply=False, raw=None, env=None):
        said = []
        f = self.file(people, raw)
        access.run(["--apply"] if apply else [], env=env or self.env(), out=said.append, build=lambda: self.built.append(1),
                   path=f, roles_path=self.roles)
        return said

    def refused(self, people=None, raw=None, apply=True, needle=""):
        before = (self.roles.read_text(), json.dumps(Stand.policy))
        with self.assertRaises(SystemExit) as c:
            self.go(people, apply=apply, raw=raw)
        msg = str(c.exception)
        self.assertIn("nothing was changed", msg)
        self.assertIn(needle, msg)
        self.assertEqual((self.roles.read_text(), json.dumps(Stand.policy)), before, "nothing changes anywhere")
        self.assertFalse([c for c in Stand.calls if c[0] == "PUT"], "nothing is written at the sign-in service")
        self.assertFalse(self.built)
        self.assertNotIn(TOKEN, msg)
        return msg


PEOPLE = [{"email": "Ann@Example.com", "role": "editor"}, {"email": "keep@example.com", "role": "viewer", "note": "ignored"},
          {"email": "new@example.com", "role": "viewer"}]


class Refusals(Base):
    def test_a_file_that_is_no_json_names_its_line(self):
        self.refused(raw='{\n "people": [\n  {"email": "a@example.com", "role": "editor",}\n ]\n}\n', needle="line 3")

    def test_a_wrong_address_names_its_line(self):
        for bad in ("nobody", "a@b", "a b@example.com", "a@@example.com", " a@example.com", "a@example .com", 7):
            people = [{"email": "ok@example.com", "role": "editor"}, {"email": bad, "role": "viewer"}]
            raw = '{\n "people": [\n  {"email": "ok@example.com", "role": "editor"},\n  {"email": %s, "role": "viewer"}\n ]\n}\n' % json.dumps(bad)
            self.refused(people, raw=raw, needle="line 4")

    def test_an_address_twice_in_any_case(self):
        msg = self.refused([{"email": "a@example.com", "role": "editor"}, {"email": "A@EXAMPLE.COM", "role": "viewer"}],
                           needle="listed twice")
        self.assertIn("line", msg)

    def test_an_unknown_role(self):
        self.refused([{"email": "a@example.com", "role": "editor"}, {"email": "b@example.com", "role": "owner"}], needle="role")
        self.refused([{"email": "a@example.com"}], needle="role")

    def test_an_empty_list_or_no_editor(self):
        self.refused([], needle="empty")
        self.refused([{"email": "a@example.com", "role": "viewer"}], needle="no one is an editor")
        self.refused(raw='{"persons": []}', needle='"people"')
        self.refused(raw='[]', needle='"people"')

    def test_the_repositorys_own_list_starts_empty_and_holds_no_address(self):
        doc = json.loads(access.FILE.read_text(encoding="utf-8"))
        self.assertEqual(doc, {"people": []})

    def test_a_service_that_does_not_answer_with_success_stops_before_anything_is_written(self):
        Stand.fail = ("GET", 500)
        self.refused(PEOPLE, needle="answered 500")
        Stand.fail = ("PUT", 400)
        with self.assertRaises(SystemExit) as c:
            self.go(PEOPLE, apply=True)
        self.assertIn("nothing was changed here", str(c.exception))
        self.assertIn('"others": "editor"', self.roles.read_text(), "roles.json is not written")
        self.assertFalse(self.built)

    def test_a_token_refused_is_said_and_never_printed(self):
        env = self.env()
        env["CF_ACCESS_TOKEN"] = "wrong-token"
        with self.assertRaises(SystemExit) as c:
            self.go(PEOPLE, env=env)
        self.assertIn("403", str(c.exception))
        self.assertNotIn("wrong-token", str(c.exception))

    def test_ids_are_checked_and_the_base_is_only_this_computer(self):
        env = self.env()
        env["CF_ACCESS_APP_ID"] = "../../x"
        with self.assertRaises(SystemExit):
            self.go(PEOPLE, env=env)
        env = self.env()
        env["CF_API_BASE"] = "https://elsewhere.example.com"
        with self.assertRaises(SystemExit):
            self.go(PEOPLE, env=env)
        self.assertFalse(Stand.calls)


class Guards(Base):
    def test_no_include_rule_or_no_editor_email_is_never_written(self):
        with self.assertRaises(access.Refused):
            access.plan({"name": "n", "decision": "allow", "include": []}, [])
        with self.assertRaises(access.Refused):
            access.plan({"name": "n", "decision": "allow", "include": []}, [("v@example.com", "viewer")])
        p = access.plan({"name": "n", "decision": "allow", "include": []}, [("e@example.com", "editor")])
        self.assertEqual(p["policy"]["include"], [{"email": {"email": "e@example.com"}}])

    def test_missing_secret_or_variable_does_nothing(self):
        for k in ("CF_ACCESS_TOKEN", "CF_ACCOUNT_ID", "CF_ACCESS_APP_ID", "CF_ACCESS_POLICY_ID"):
            Stand.calls = []
            said = self.go(PEOPLE, apply=True, env=self.env(**{k: 1}))
            self.assertEqual(len(said), 1)
            self.assertIn(k, said[0])
            self.assertIn("Nothing was done", said[0])
            self.assertFalse(Stand.calls)
            self.assertIn('"others": "editor"', self.roles.read_text())


class Runs(Base):
    def test_a_dry_run_reads_compares_and_writes_nothing(self):
        said = self.go(PEOPLE)
        self.assertEqual([c[0] for c in Stand.calls], ["GET"])
        self.assertEqual(Stand.policy, policy())
        self.assertIn('"others": "editor"', self.roles.read_text())
        self.assertFalse(self.built)
        self.assertIn("Added: ann@example.com", said)
        self.assertIn("Added: new@example.com", said)
        self.assertIn("Removed: old@example.com", said)
        self.assertIn("Staying: 1", said)
        self.assertIn("Kept as it is: email_domain partner.example.com", said)
        self.assertIn("Kept as it is: group grp-9", said)
        self.assertTrue(any("dry run" in s for s in said))
        self.assertFalse(any(TOKEN in s for s in said))

    def test_apply_keeps_other_rules_sets_the_emails_then_writes_roles_and_builds(self):
        said = self.go(PEOPLE, apply=True)
        self.assertEqual([c[0] for c in Stand.calls], ["GET", "PUT"])
        sent = Stand.calls[1][3]
        self.assertEqual(sent["include"], [{"email_domain": {"domain": "partner.example.com"}}, {"group": {"id": "grp-9"}},
                                           {"email": {"email": "ann@example.com"}}, {"email": {"email": "keep@example.com"}},
                                           {"email": {"email": "new@example.com"}}])
        self.assertEqual((sent["name"], sent["decision"], sent["precedence"]), ("Allowed", "allow", 1))
        self.assertNotIn("id", sent)
        self.assertNotIn("created_at", sent)
        self.assertEqual(json.loads(self.roles.read_text()), {"editors": ["ann@example.com"],
                                                              "viewers": ["keep@example.com", "new@example.com"], "others": "viewer"})
        self.assertEqual(self.built, [1])
        self.assertIn("The sign-in service took the list.", said)

    def test_apply_twice_changes_nothing_the_second_time(self):
        self.go(PEOPLE, apply=True)
        Stand.calls = []
        said = self.go(PEOPLE, apply=True)
        self.assertEqual([c[0] for c in Stand.calls], ["GET"])
        self.assertEqual(self.built, [1])
        self.assertIn("Staying: 3", said)
        self.assertIn("roles.json is already the file's.", said)

    def test_a_change_of_role_alone_writes_roles_but_not_the_policy(self):
        self.go(PEOPLE, apply=True)
        Stand.calls = []
        people = [dict(p) for p in PEOPLE]
        people[1]["role"] = "editor"
        self.go(people, apply=True)
        self.assertEqual([c[0] for c in Stand.calls], ["GET"])
        self.assertEqual(json.loads(self.roles.read_text())["editors"], ["ann@example.com", "keep@example.com"])

    def test_the_roles_file_is_read_by_the_build_as_before(self):
        from engine.build import roles
        self.go(PEOPLE, apply=True)
        d = roles.read(self.roles)
        self.assertEqual(d["others"], "viewer")
        self.assertEqual(d["editors"], [roles.digest("ann@example.com")])


SIGNIN = {"groups": [{"name": "Studio Editors", "role": "editor"}, {"name": "Studio Readers", "role": "viewer"}],
          "claim": "groups", "kind": "oidc"}


class Groups(Base):
    """By the company's directory groups (step SC-sign): the policy names groups, never addresses; access.json and roles.json
    are not read; nothing is written here."""

    def gogroups(self, apply=False, signin=None, env=None):
        said = []
        access.run(["--apply"] if apply else [], env=env or dict(self.env(), CF_ACCESS_IDP_ID="idp-1"), out=said.append,
                   build=lambda: self.built.append(1), path=self.root / "none.json", roles_path=self.roles,
                   signin=signin or SIGNIN)
        return said

    def test_the_settings_rule(self):
        from engine import company
        self.assertIsNone(company.signin(None))
        self.assertEqual(company.signin({"groups": [{"name": " Eds ", "role": "editor"}]}),
                         {"groups": [{"name": "Eds", "role": "editor"}], "claim": "groups", "kind": "oidc"})
        for bad in ([], {"groups": []}, {"groups": [{"name": "a", "role": "viewer"}]},
                    {"groups": [{"name": "a", "role": "editor"}, {"name": "A", "role": "viewer"}]},
                    {"groups": [{"name": "a", "role": "owner"}]}, {"groups": [{"name": "", "role": "editor"}]},
                    {"groups": [{"name": "a<b", "role": "editor"}]},
                    {"groups": [{"name": "g%d" % i, "role": "editor"} for i in range(4)]},
                    {"groups": [{"name": "a", "role": "editor"}], "claim": "a b"},
                    {"groups": [{"name": "a", "role": "editor"}], "kind": "other"}):
            self.assertIn("refused", company.signin(bad), bad)

    def test_a_dry_run_names_groups_and_removes_the_addresses_and_writes_nothing(self):
        before = self.roles.read_text()
        said = self.gogroups()
        self.assertEqual([c[0] for c in Stand.calls], ["GET"])
        self.assertIn("Added: the group Studio Editors", said)
        self.assertIn("Added: the group Studio Readers", said)
        self.assertIn("Removed: old@example.com", said)
        self.assertIn("Removed: keep@example.com", said)
        self.assertIn("Kept as it is: email_domain partner.example.com", said)
        self.assertTrue(any("not read" in s for s in said))
        self.assertEqual(self.roles.read_text(), before)
        self.assertFalse(self.built)

    def test_apply_writes_one_rule_a_group_keeps_the_others_and_writes_nothing_here(self):
        before = self.roles.read_text()
        self.gogroups(apply=True)
        put = [c for c in Stand.calls if c[0] == "PUT"][0][3]
        self.assertEqual(put["include"], [
            {"email_domain": {"domain": "partner.example.com"}}, {"group": {"id": "grp-9"}},
            {"oidc": {"claim_name": "groups", "claim_value": "Studio Editors", "identity_provider_id": "idp-1"}},
            {"oidc": {"claim_name": "groups", "claim_value": "Studio Readers", "identity_provider_id": "idp-1"}}])
        self.assertNotIn("@example.com", json.dumps(put["include"]).replace("partner.example.com", ""))
        self.assertNotIn("id", put)
        self.assertEqual(self.roles.read_text(), before, "roles.json is not written with groups")
        self.assertFalse(self.built)
        Stand.calls = []
        said = self.gogroups(apply=True)
        self.assertEqual([c[0] for c in Stand.calls], ["GET"], "the second time changes nothing")
        self.assertIn("Staying: 2", said)

    def test_a_group_dropped_is_removed_and_saml_names_an_attribute(self):
        self.gogroups(apply=True)
        one = {"groups": [{"name": "Studio Editors", "role": "editor"}], "claim": "groups", "kind": "oidc"}
        said = self.gogroups(apply=True, signin=one)
        self.assertIn("Removed: the group Studio Readers", said)
        saml = dict(one, kind="saml", claim="memberOf")
        self.gogroups(apply=True, signin=saml)
        inc = Stand.policy["include"]
        self.assertIn({"saml": {"attribute_name": "memberOf", "attribute_value": "Studio Editors", "identity_provider_id": "idp-1"}}, inc)

    def test_the_provider_id_is_asked_and_checked(self):
        said = self.gogroups(env=self.env())
        self.assertTrue(any("CF_ACCESS_IDP_ID" in s for s in said))
        self.assertFalse(Stand.calls)
        with self.assertRaises(SystemExit) as c:
            self.gogroups(env=dict(self.env(), CF_ACCESS_IDP_ID="no good"))
        self.assertIn("nothing was changed", str(c.exception))

    def test_settings_refused_stop_before_anything(self):
        from unittest import mock
        with mock.patch("engine.company.settings", return_value={"signin": {"refused": "no editor"}}):
            with self.assertRaises(SystemExit) as c:
                access.run([], env=dict(self.env(), CF_ACCESS_IDP_ID="idp-1"), out=lambda s: None)
        self.assertIn("no editor", str(c.exception))
        self.assertFalse(Stand.calls)


if __name__ == "__main__":
    unittest.main()
