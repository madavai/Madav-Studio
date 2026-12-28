"""roles.json: who may change things in the app. The page holds only the SHA-256 of each address."""
import json
import tempfile
import unittest
from pathlib import Path

from engine.build import roles


class Roles(unittest.TestCase):
    def write(self, value):
        d = tempfile.mkdtemp()
        p = Path(d) / "roles.json"
        p.write_text(json.dumps(value), encoding="utf-8")
        return p

    def test_no_file_means_everyone_edits(self):
        got = roles.read(Path(tempfile.mkdtemp()) / "none.json")
        self.assertEqual(got, {"editors": [], "viewers": [], "others": "editor"})

    def test_addresses_are_kept_as_digests_only(self):
        got = roles.read(self.write({"editors": ["  Ana@Example.com "], "viewers": ["bo@example.com"]}))
        self.assertEqual(got["editors"], [roles.digest("ana@example.com")])
        self.assertEqual(len(got["editors"][0]), 64)
        self.assertNotIn("@", json.dumps(got))
        self.assertEqual(got["others"], "viewer")      # with editors named, everyone else reads

    def test_a_wrong_file_is_refused_in_words(self):
        with self.assertRaises(ValueError):
            roles.read(self.write({"editors": ["not an address"]}))
        with self.assertRaises(ValueError):
            roles.read(self.write({"editors": [], "others": "owner"}))

    def test_the_repository_file_reads(self):
        d = roles.data()
        self.assertIn("on", d)

    def test_the_build_writes_them_beside_the_page_for_the_shared_store(self):
        from engine.paths import SITE
        kept = json.loads((SITE / "roles.json").read_text(encoding="utf-8"))
        self.assertEqual(kept, roles.served(), "site/roles.json is stale: run the build")
        self.assertNotIn("@", json.dumps(kept))

    def test_with_groups_the_page_holds_no_list_and_the_store_gets_digests(self):
        """Step SC-sign: the company's directory groups. The page's block says only that roles are by groups; the file
        beside the page holds each group's name as its SHA-256 with its role, never a name or an address; roles.json is not read."""
        from unittest import mock
        g = {"groups": [{"name": "Studio Editors", "role": "editor"}, {"name": "Readers", "role": "viewer"}], "claim": "groups", "kind": "oidc"}
        with mock.patch("engine.company.settings", return_value={"signin": g}), mock.patch.object(roles, "read", side_effect=AssertionError("read")):
            self.assertEqual(roles.data(), {"by": "groups", "on": True})
            served = roles.served()
        self.assertEqual(served["by"], "groups")
        self.assertEqual(served["claim"], "groups")
        self.assertEqual(served["groups"], {roles.digest("studio editors"): "editor", roles.digest("readers"): "viewer"})
        self.assertNotIn("Studio", json.dumps(served))

    def test_groups_written_wrongly_stop_the_build_in_words(self):
        from unittest import mock
        with mock.patch("engine.company.settings", return_value={"signin": {"refused": '"signin": no group is an editor'}}):
            with self.assertRaises(ValueError) as c:
                roles.data()
        self.assertIn("no group is an editor", str(c.exception))

    def test_without_groups_the_file_is_the_page_block_as_before(self):
        self.assertIsNone(roles.groups())
        self.assertEqual(roles.served(), roles.data())


if __name__ == "__main__":
    unittest.main()
