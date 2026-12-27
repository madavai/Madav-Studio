"""Checks for the connectors (engine/pull.py): a small server on this computer stands in for a tool.

Nothing outside this computer is asked, and nothing in the repository is changed.
"""
import base64
import json
import tempfile
import threading
import unittest
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path

from engine import pull
from engine.ingest import table


class Tool(BaseHTTPRequestHandler):
    seen = []

    def log_message(self, *a):
        pass

    def do_GET(self):
        Tool.seen.append((self.path, self.headers.get("Authorization"), self.headers.get("X-Api-Key")))
        host = "http://127.0.0.1:%d" % self.server.server_port
        if self.path.startswith("/tickets"):
            if self.headers.get("Authorization") != "Bearer s3cret":
                return self._send(401, b"no")
            page = int(self.path.split("page=")[1]) if "page=" in self.path else 1
            rows = [{"Year": 2026, "Type": "Incident", "CoE": "LAB CoE", "Jan": 10 * page + i} for i in range(2)]
            doc = {"result": {"items": rows}, "links": {"next": (host + "/tickets?page=%d" % (page + 1)) if page < 3 else None}}
            return self._send(200, json.dumps(doc).encode("utf-8"))
        if self.path == "/people.csv":
            ok = self.headers.get("Authorization") == "Basic " + base64.b64encode(b"me:pw").decode("ascii")
            return self._send(200 if ok else 403, b"ID;Name\n1;A\n2;B\n")
        if self.path == "/elsewhere":
            return self._send(200, json.dumps({"rows": [{"a": 1}], "next": "https://other.example.com/x"}).encode("utf-8"))
        if self.path == "/loop":
            return self._send(200, json.dumps({"rows": [{"a": 1}], "next": "/loop"}).encode("utf-8"))
        if self.path == "/key":
            return self._send(200, json.dumps([{"a": 1, "key": self.headers.get("X-Api-Key")}]).encode("utf-8"))
        return self._send(404, b"")

    def _send(self, code, body):
        self.send_response(code)
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)


class Connectors(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.server = HTTPServer(("127.0.0.1", 0), Tool)
        cls.at = "http://127.0.0.1:%d" % cls.server.server_port
        threading.Thread(target=cls.server.serve_forever, daemon=True).start()

    @classmethod
    def tearDownClass(cls):
        cls.server.shutdown()
        cls.server.server_close()

    def test_json_in_parts_with_a_bearer_secret(self):
        c = {"kind": "run-support", "name": "ITSM tickets", "url": self.at + "/tickets", "rows": "result.items", "next": "links.next", "auth": {"type": "bearer", "secret": "ITSM_TOKEN"}}
        name, data = pull.fetch(c, {"ITSM_TOKEN": "s3cret"})
        rows = json.loads(data.decode("utf-8"))
        self.assertEqual(name, "ITSM-tickets.json")
        self.assertEqual([r["Jan"] for r in rows], [10, 11, 20, 21, 30, 31], "the three parts of the answer, in order")
        kind, tables, _ = table.read(name, data)                      # the same reader as an uploaded file takes it
        self.assertTrue(tables and len(tables[0]) == 7, "a header row and six rows")

    def test_the_secrets_of_the_refresh_job(self):
        # each secret is named on the job's step by itself (step SEC, the deep review's S7): a bundle of them all is not read
        c = {"kind": "run-support", "url": self.at + "/tickets", "rows": "result.items", "auth": {"type": "bearer", "secret": "ITSM_TOKEN"}}
        self.assertEqual(len(json.loads(pull.fetch(c, {"ITSM_TOKEN": "s3cret"})[1].decode("utf-8"))), 2)
        with self.assertRaises(pull.Refused):
            pull.fetch(c, {"CONNECTOR_SECRETS": json.dumps({"ITSM_TOKEN": "s3cret"})})

    def test_a_file_with_user_and_password_and_a_key_in_a_header(self):
        c = {"kind": "people", "name": "HR roster", "url": self.at + "/people.csv", "auth": {"type": "basic", "user": "HR_USER", "secret": "HR_PW"}}
        self.assertEqual(pull.fetch(c, {"HR_USER": "me", "HR_PW": "pw"}), ("HR-roster.csv", b"ID;Name\n1;A\n2;B\n"))
        k = {"kind": "projects", "url": self.at + "/key", "auth": {"type": "header", "header": "X-Api-Key", "secret": "K"}}
        self.assertEqual(json.loads(pull.fetch(k, {"K": "abc"})[1].decode("utf-8"))[0]["key"], "abc")

    def test_what_is_refused_says_why(self):
        def why(c, env=None):
            with self.assertRaises(pull.Refused) as e:
                pull.fetch(c, env or {})
            return str(e.exception)
        self.assertIn("ITSM_TOKEN, which is not set", why({"kind": "chrs", "url": self.at + "/tickets", "auth": {"type": "bearer", "secret": "ITSM_TOKEN"}}))
        self.assertIn("401 (the sign-in was refused)", why({"kind": "chrs", "url": self.at + "/tickets", "auth": {"type": "bearer", "secret": "T"}}, {"T": "wrong"}))
        self.assertIn("404", why({"kind": "chrs", "url": self.at + "/nothing"}))
        self.assertIn("another host", why({"kind": "chrs", "url": self.at + "/elsewhere", "rows": "rows", "next": "next"}))
        self.assertIn("taken for a loop", why({"kind": "chrs", "url": self.at + "/loop", "rows": "rows", "next": "next"}))
        self.assertIn("no list of rows", why({"kind": "chrs", "url": self.at + "/key", "rows": "nowhere"}))
        self.assertIn("could not be reached", why({"kind": "chrs", "url": "http://127.0.0.1:9/x"}))

    def test_the_list_of_connectors_is_checked(self):
        def refused(doc):
            with tempfile.TemporaryDirectory() as d:
                p = Path(d) / "connectors.json"
                p.write_text(json.dumps(doc), encoding="utf-8")
                with self.assertRaises(pull.Refused) as e:
                    pull.connectors(p)
                return str(e.exception)
        self.assertIn("https://", refused({"connectors": [{"kind": "chrs", "url": "http://tool.example.com/x"}]}))
        self.assertIn("kind must be one of", refused({"connectors": [{"kind": "weather", "url": "https://x.example.com"}]}))
        self.assertIn("listed twice", refused({"connectors": [{"kind": "chrs", "url": "https://a.example.com"}, {"kind": "chrs", "url": "https://b.example.com"}]}))
        self.assertIn("NAME of a secret", refused({"connectors": [{"kind": "chrs", "url": "https://a.example.com", "auth": {"type": "bearer", "secret": "abc-123.token/value"}}]}))
        self.assertEqual(pull.connectors(Path("no-such-file.json")), [])
        self.assertEqual(pull.connectors(), [], "the repository's own connectors.json lists none until the owner adds one")


if __name__ == "__main__":
    unittest.main()
