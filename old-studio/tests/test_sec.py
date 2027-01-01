"""The security leftovers closed by step SEC (the deep review's S5 second half, S6, S7, S10, S12; the page that says when the store
refuses a save; the offline copy cleared at sign-out). Each check fails when its door is open again; the store's, the assistant's
and the offline copy's own checks are tools/check-store.mjs, tools/check-assist.mjs and tools/check-offline.mjs (tests/test_doors.py
and tests/test_assist.py run them)."""
import io
import os
import re
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
NODE = shutil.which("node")


def read(*parts):
    with io.open(os.path.join(ROOT, *parts), encoding="utf-8") as f:
        return f.read()


def code(text):
    return "\n".join(l for l in text.split("\n") if not l.lstrip().startswith("#"))


@unittest.skipUnless(NODE, "node is not installed")
class CoverDrawing(unittest.TestCase):
    """S5, second half: a cover's or a closing slide's kept drawing is read again by the emblem's own rule."""

    def test_the_rule_loses_nothing_of_the_readers_drawings_and_lets_nothing_run(self):
        r = subprocess.run([NODE, os.path.join(ROOT, "tools", "check-drawing.mjs")], cwd=ROOT, capture_output=True, text=True, timeout=240)
        self.assertEqual(r.returncode, 0, r.stdout + r.stderr)

    def test_the_slides_data_carries_the_drawing_as_read_by_the_rule(self):
        themes = read("templates", "shell", "themes.js")
        self.assertIn("up[x.data.which] = coDrawn(x.data);", themes)
        self.assertIn("B.drawing(it.svg)", themes)


class Jobs(unittest.TestCase):
    """S7: every job hands each step only its own secrets, and no checkout leaves its token on disk."""
    names = sorted(n for n in os.listdir(os.path.join(ROOT, ".github", "workflows")) if n.endswith(".yml"))

    def test_no_job_hands_a_step_every_secret(self):
        for n in self.names:
            text = code(read(".github", "workflows", n))
            self.assertNotIn("toJSON(secrets)", text.replace(" ", ""), n)
            job_env = re.search(r"\n    env:\n((?:      .*\n)+)", text)
            self.assertFalse(job_env and "secrets." in job_env.group(1), "%s: no secret is set for the whole job" % n)

    def test_no_checkout_leaves_its_token_on_disk(self):
        for n in self.names:
            text = code(read(".github", "workflows", n))
            uses = re.findall(r"uses: actions/checkout@[^\n]+\n((?:\s{8,}.*\n)*)", text)
            self.assertTrue(uses, n)
            for u in uses:
                self.assertIn("persist-credentials: false", u, n)

    def test_each_secret_on_the_step_that_needs_it(self):
        mail = code(read(".github", "workflows", "email-report.yml"))
        self.assertEqual(sorted(re.findall(r"secrets\.(\w+)", mail)), ["MAIL_PASSWORD", "MAIL_USER"])
        acc = code(read(".github", "workflows", "access.yml"))
        self.assertEqual(len(re.findall(r"secrets\.CF_ACCESS_TOKEN", acc)), 2, "the token on the dry run and the apply alone")
        check = acc[acc.index("- name: Check the result"):acc.index("- name: Publish")]
        self.assertNotIn("secrets.", check)
        self.assertIn("PUSH_TOKEN: ${{ github.token }}", acc)
        self.assertNotRegex(acc, r"\n\s+git push\s*\n")

    def test_the_engine_reads_no_bundle_of_secrets(self):
        for name in ("report.py", "pull.py"):
            text = read("engine", name)
            self.assertNotIn("_SECRETS", text, name)


class Headers(unittest.TestCase):
    """S10: the page's headers at the web address, outside scripts checked, no eval at the address."""

    def test_the_build_writes_the_headers_beside_the_page(self):
        h = read("site", "_headers")
        self.assertTrue(h.startswith("/*\n"))
        for line in ("X-Content-Type-Options: nosniff", "Referrer-Policy: strict-origin-when-cross-origin"):
            self.assertIn(line, h)
        policy = re.search(r"\n  Content-Security-Policy: ([^\n]+)", h).group(1)
        for part in ("object-src 'none'", "base-uri 'self'", "form-action 'self'", "frame-ancestors 'self'"):
            self.assertIn(part, policy)
        scripts = re.search(r"script-src [^;\n]+", h).group(0)
        self.assertNotIn("unsafe-eval", scripts)

    def test_the_functions_answers_are_read_as_what_they_say(self):
        for name in ("store.js", "assist.js"):
            self.assertIn('"x-content-type-options": "nosniff"', read("functions", "api", name), name)
        self.assertIn("\"content-security-policy\": \"default-src 'none'; sandbox\"", read("functions", "api", "store.js"))

    def test_no_eval_at_the_address(self):
        for folder, _, files in os.walk(os.path.join(ROOT, "templates")):
            for n in files:
                if n.endswith((".js", ".html")):
                    t = read(os.path.relpath(os.path.join(folder, n), ROOT))
                    self.assertNotRegex(t, r"\beval\b|new Function\(|PORTAL\.run\b", "%s: no eval in the app or a file (step PF10 deleted the runner)" % n)

    # (the one script the app asked of another site, the Leadership page's presentation library with its integrity value, left the
    # code with that page: step CL8. Nothing of the app asks a script of another site by itself; a drive's own scripts are its provider's.)

    def test_a_pictures_address_in_markup_is_a_pictures_data(self):
        sh = read("templates", "shapeart.js")
        self.assertIn("SH_PIC.test(f.fsrc", sh)
        self.assertNotIn('/^data:image\\//.test(f.fsrc', sh)

    def test_a_cell_is_never_a_formula_in_a_file_of_lines(self):
        tt = read("templates", "canvas", "tabletools.js")
        self.assertIn("function csvText(v)", tt)
        self.assertIn("csvText(s.t)", tt)
        self.assertIn("PORTAL.canvas.csvText(v)", read("templates", "views", "lib", "kpihost.js"))
        self.assertIn("? \"'\" + v : v; return", read("templates", "viewer.js"))

    def test_the_router_takes_a_pages_own_name_only(self):
        self.assertIn('return Object.prototype.hasOwnProperty.call(ROUTES, h) ? h : "home"; }', read("templates", "shell", "views.js"))

    def test_a_connector_keeps_to_its_address_and_its_size(self):
        pull = read("engine", "pull.py")
        self.assertIn("(a.hostname, a.scheme, a.port) != (b.hostname, b.scheme, b.port)", pull)
        self.assertIn("r.read(MOST + 1)", pull)
        self.assertIn("> UNPACKED:", read("engine", "ingest", "table.py"))


class Page(unittest.TestCase):
    """The page says when the store refuses a save, in three languages; the offline copy is the signed-in person's."""

    def test_a_refused_save_is_said(self):
        sh = read("templates", "shell", "shared.js")
        self.assertIn("if (!r.ok && !v) shRefused(r.status);", sh)
        langs = read("templates", "shell", "languages.js")
        rules = read("..", "packages", "ground-keeping", "src", "shared-store.ts")
        for t in re.findall(r'"([^"]+)"', rules[rules.index("var NO:"):rules.index("function refusal(")]):
            if " " in t:
                self.assertIn('["%s", "' % t, langs, t)

    def test_the_offline_copy_is_cleared_at_sign_out(self):
        sw = read("site", "sw.js")
        self.assertIn("if (url.origin === location.origin && out(url)) { e.waitUntil(clear()); return; }", sw)


if __name__ == "__main__":
    unittest.main()


class Restore(unittest.TestCase):
    """SEC2, the deep review's S5 first half: a document from someone else is cleaned by the readers' own rules before it is kept
    (tools/check-workspace.mjs, run by tests/test_workspace.py, checks the rule; the walkthrough block "SEC2" the page)."""

    def test_the_one_door_cleans_first(self):
        ws = read("templates", "workspace.js")
        self.assertIn("a = a && clean(a); if (!a) return Promise.reject", ws)
        self.assertRegex(read("templates", "shell", "drive.js"), r"WS\.write\(work\)")
        self.assertRegex(read("templates", "shell", "documents.js"), r"WS && doc\.head \? WS\.write\(doc\)")

    def test_each_reader_publishes_its_rule_beside_it(self):
        b = read("templates", "brand.js")
        for k in ('"@files": filesRule', "keptRules[ADMIN_KEY]", "keptRules[SITE_KEY]", "keptRules: keptRules"):
            self.assertIn(k, b)
        self.assertIn("P.icons.keptRules[OWN] =", read("templates", "icons.js"))
        self.assertIn('(PORTAL.shell.keptRules = PORTAL.shell.keptRules || {})["portal.canvas"] = function (v) { return cvParse(v); };', read("templates", "shell", "slides.js"))


class Embedded(unittest.TestCase):
    """SEC2: the app embedded elsewhere (a tile on a website, `templates/anywhere.js`) stays behind the sign-in, and nothing of the store
    or the assistant answers a page of another address (tools/check-anywhere.mjs, tools/check-store.mjs, tools/check-assist.mjs)."""

    def test_the_functions_ask_first_whether_the_page_is_foreign(self):
        for name in ("store.js", "assist.js"):
            t = read("functions", "api", name)
            body = t[t.index("export async function onRequest(context) {"):]
            first = [l.strip() for l in body.split("\n")[1:3]]
            self.assertTrue(first[1].startswith("if (foreign(request)) return json("), name)

    def test_no_path_is_let_through_the_sign_in_by_the_page_itself(self):
        self.assertFalse(os.path.exists(os.path.join(ROOT, "site", "_redirects")))
        h = read("site", "_headers")
        self.assertEqual(re.findall(r"(?m)^(\S+)$", h), ["/*", "/js/*"])
        self.assertNotIn("! ", h)

    def test_the_print_frame_runs_nothing(self):
        t = read("templates", "present", "paper.js")
        self.assertIn('sandbox: "allow-same-origin allow-modals"', t)
        self.assertNotRegex(t, r'sandbox: "[^"]*allow-scripts[^"]*allow-same-origin|sandbox: "[^"]*allow-same-origin[^"]*allow-scripts')


class Switch(unittest.TestCase):
    """SEC2: the script rule is turned on by one line, `ENFORCE_SCRIPTS = True` in engine/build/app.py, and by nothing else."""

    def test_the_switch_is_one_line_and_on(self):
        # turned on 19 December 2026 after the owner's check at the web address (the drive and the deck download, no policy line)
        t = read("engine", "build", "app.py")
        self.assertEqual(re.findall(r"(?m)^ENFORCE_SCRIPTS = .*$", t), ["ENFORCE_SCRIPTS = True"])
        h = read("site", "_headers")
        self.assertNotIn("Content-Security-Policy-Report-Only", h)
        self.assertRegex(h, r"\n  Content-Security-Policy: [^\n]*script-src 'self'")

    def test_flipping_it_alone_enforces_the_rule(self):
        import sys
        sys.path.insert(0, ROOT)
        from engine.build import app
        was = app.ENFORCE_SCRIPTS
        try:
            app.ENFORCE_SCRIPTS = True
            h = app.headers()
        finally:
            app.ENFORCE_SCRIPTS = was
        policy = re.search(r"\n  Content-Security-Policy: ([^\n]+)", h).group(1)
        self.assertIn("frame-ancestors 'self'", policy)
        self.assertTrue(policy.endswith("; " + app.SCRIPTS))
        self.assertNotIn("Report-Only", h)
