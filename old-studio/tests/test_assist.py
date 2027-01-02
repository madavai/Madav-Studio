"""The assistant (piece 9 of the studio, "A place for Madav.ai, and proof"; docs/assistant-interface.md).

No model is built into the portal. These checks read what an assistant is told and the tools it has (one file, carried by the
page and written beside it), the company's list of pages that may hold the app, the function at the web address (against
stand-ins, in Node) and the page's own rule for a description, and that none of it holds a key, names one company or reaches
a downloaded file."""
import json
import re
import shutil
import subprocess
import unittest
from pathlib import Path

from engine import company, parts
from engine.build import assist
from tests import moved
from tests.test_oldnames import WORDS

ROOT = Path(__file__).resolve().parent.parent
SITE = ROOT / "site" / "index.html"


def block(html, bid):
    m = re.search(r'<script type="application/json" id="' + bid + r'">(.*?)</script>', html, re.S)
    return json.loads(m.group(1)) if m else None


class Interface(unittest.TestCase):
    def test_what_the_assistant_is_told_and_its_tools_are_one_file(self):
        sp = assist.spec()
        names = [t["name"] for t in sp["tools"]]
        self.assertEqual(names, ["read_page", "list_sources", "read_source", "propose"])
        for t in sp["tools"]:
            self.assertRegex(t["name"], r"^[a-z_]{1,40}$")
            self.assertTrue(t["description"].strip())
            self.assertEqual(t["input_schema"].get("type"), "object")
        said = "\n".join(sp["system"])
        self.assertIn("propose", said)
        # the words are the portal's, not one company's (CLAUDE.md, "A universal tool")
        for word in WORDS:
            self.assertNotIn(word, said + json.dumps(sp["tools"]))

    def test_a_description_says_what_to_make_and_nothing_that_runs(self):
        prop = [t for t in assist.spec()["tools"] if t["name"] == "propose"][0]
        text = json.dumps(prop)
        for make in ("deck", "dashboard", "tile"):
            self.assertIn(make, text)
        self.assertNotIn("function", prop["input_schema"].get("properties", {}))

    def test_the_build_writes_the_same_words_beside_the_page(self):
        written = json.loads((ROOT / "site" / "assistant.json").read_text(encoding="utf-8"))
        self.assertEqual(written, assist.spec())

    def test_the_page_carries_them_with_the_hosts_and_no_key(self):
        html = __import__("engine.build.split", fromlist=["built"]).built()
        data = block(html, "as-data")
        self.assertIsNotNone(data, "the page carries the block as-data")
        self.assertEqual(data["tools"], assist.spec()["tools"])
        self.assertEqual(data["hosts"], company.settings()["assistant"]["hosts"])
        for secret in ("sk-ant", "x-api-key", "ANTHROPIC_API_KEY"):
            self.assertNotIn(secret, json.dumps(data))
        self.assertNotRegex(html, r"sk-ant-[A-Za-z0-9]")

    def test_the_assistant_is_not_part_of_a_downloaded_file(self):
        shell = (ROOT / "templates" / "shell.html").read_text(encoding="utf-8")
        tag = re.search(r'<script id="shell-assist"[^>]*>', shell)
        self.assertIsNotNone(tag)
        self.assertNotIn("data-part", tag.group(0))


class InMadav(unittest.TestCase):
    """The person's own model, when the app stands in Madav's window (card 21; tools/check-assist.mjs asks it)."""

    def test_the_connector_stands_beside_the_page_as_it_is_and_in_no_one_file(self):
        self.assertEqual((ROOT / "site" / "madav-connector.js").read_bytes(), assist.CONNECTOR.read_bytes())
        html = __import__("engine.build.split", fromlist=["built"]).built()
        self.assertNotIn("Made by Madav; copy it as it is", html)
        self.assertNotRegex(html, r'<script[^>]*madav-connector', "the page asks for it in Madav's window alone")

    def test_the_card_says_why_it_asks_a_model_and_wants_nothing_else(self):
        card = json.loads((ROOT / "madav.product.json").read_text(encoding="utf-8"))
        self.assertEqual(list(card["uses"]), ["model"])
        self.assertTrue(0 < len(card["uses"]["model"]) <= 120)


class Hosts(unittest.TestCase):
    def test_only_an_origin_is_kept(self):
        got = company.assistant({"hosts": [
            "https://app.madav.ai", "https://APP.madav.ai/", "https://madav.ai:8443", "http://localhost:5173", "http://127.0.0.1",
            "http://madav.ai", "https://madav.ai/path", "javascript:alert(1)", "https://*.madav.ai", "*", 42, None, "ftp://x.example"]})
        self.assertEqual(got["hosts"], ["https://app.madav.ai", "https://madav.ai:8443", "http://localhost:5173", "http://127.0.0.1"])

    def test_none_given_no_page_may(self):
        for given in (None, {}, {"hosts": "https://madav.ai"}, [], "x"):
            self.assertEqual(company.assistant(given)["hosts"], [])

    def test_the_page_and_the_build_keep_the_same_origins(self):
        page = (ROOT / "templates" / "assist.js").read_text(encoding="utf-8")
        self.assertIn(r"https:\/\/[a-z0-9.-]+(:\d+)?|http:\/\/(localhost|127\.0\.0\.1)(:\d+)?", page)
        self.assertEqual(company.HOST.pattern, r"^(https://[a-z0-9.-]+(:\d{1,5})?|http://(localhost|127\.0\.0\.1)(:\d{1,5})?)$")


class Function(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_function_and_the_page_rule_against_stand_ins(self):
        run = subprocess.run(["node", str(ROOT / "tools" / "check-assist.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)

    def test_the_key_is_only_ever_the_name_of_a_secret(self):
        fn = (ROOT / "functions" / "api" / "assist.js").read_text(encoding="utf-8")
        self.assertIn("env.ANTHROPIC_API_KEY", fn)
        self.assertNotRegex(fn, r"sk-ant-[A-Za-z0-9]")
        for path in ("assist.js", "assist-cleaner-description.js", "../../packages/ground-values/src/assist-cleaner-description.ts", "../../packages/ground-host/src/assist-messages-page-holds.ts", "keeping-app-alone.js", "../../packages/ground-keeping/src/assist-talk-kept.ts", "shell.js", "assistant.json"):
            self.assertNotIn("ANTHROPIC_API_KEY", parts.read(path) + (moved.left() if path == "shell.js" else ""), path)


if __name__ == "__main__":
    unittest.main()
