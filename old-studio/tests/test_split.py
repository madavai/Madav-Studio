"""The page at the web address with its scripts as files of their own (plan step PF6; the deep review's D5, the owner's Q4
"Separate at web address"): the one file made the same as before and taken apart only for the web address, put back byte for byte;
the artifact, a snapshot and every download still one file; the offline copy keeps the files; the page's sizes under the budgets of
tools/perf/budgets.json ("page"). The browser's side: tools/check-split.mjs (run here where a browser is present)."""
import json
import os
import re
import shutil
import subprocess
import unittest

from engine.build import app, portal, split
from engine.paths import ROOT, SITE

FILED = re.compile(r'<script id="([\w-]+)"(?: data-part)? src="js/([\w-]+\.[0-9a-f]{10}\.js)"( defer)?></script>')


def browser():
    if not shutil.which("node"):
        return False
    run = subprocess.run(["node", "-e", "const { chromium } = require('playwright'); chromium.launch().then((b) => b.close()).then(() => process.exit(0), () => process.exit(1))"],
                         stdout=subprocess.PIPE, stderr=subprocess.STDOUT, universal_newlines=True, cwd=str(ROOT), timeout=60)
    return run.returncode == 0


class Split(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.one = portal.render()
        cls.page, cls.files = split.split(cls.one)

    def test_put_back_it_is_the_one_file_byte_for_byte(self):
        self.assertTrue(split.FILED.sub(lambda m: '<script id="%s"%s>%s</script>' % (m.group(1), m.group(2), self.files[m.group(3)]), self.page) == self.one)
        self.assertTrue(split.built() == self.one, "site/index.html with site/js/ put back is the one file the build makes")

    def test_every_script_that_runs_is_a_file_named_after_its_text(self):
        self.assertEqual(re.findall(r'<script id="([\w-]+)"(?: data-part)?>', self.page), ["boot"], "the page writes no script in itself but boot")
        for sid, n, _ in FILED.findall(self.page):
            self.assertEqual(n, split.name(sid, self.files[n]))
        self.assertEqual(len(FILED.findall(self.page)), len(self.files))

    def test_the_same_order_and_only_what_came_after_the_shell_waits(self):
        ids = [m[0] for m in FILED.findall(self.page)]
        self.assertEqual(ids, [m.group(1) for m in split.RUNS.finditer(self.one) if m.group(1) != "boot"])
        late = [m[0] for m in FILED.findall(self.page) if m[2]]
        self.assertEqual(late, [i for i in ids[ids.index(split.FIRST) + 1:] if i not in split.SOON], "only the scripts after the one that draws the first screen wait (defer), but for those of SOON")

    def test_the_artifact_a_snapshot_and_another_company_stay_one_file(self):
        from engine import snapshot
        for text in (portal.render(artifact=True), snapshot.render("2026-10"), portal.bare()):
            self.assertNotIn('src="js/', text)
            self.assertIn('<script id="shell-app" data-part>', text)

    def test_the_page_reads_a_scripts_text_wherever_it_stands(self):
        boot = re.search(r'<script id="boot" data-part>(.*?)</script>', self.one, re.S).group(1)
        self.assertIn("PORTAL.code = function (id)", boot)
        views = "\n".join(open(os.path.join(ROOT, "templates", "shell", n), encoding="utf-8").read() for n in ("views.js",))
        self.assertIn('text = type ? s.textContent : PORTAL.code(s.id)', views, "the whole portal downloaded carries each script's own text")
        self.assertIn('x = s && !doc.hasAttribute("data-file") ? PORTAL.code(id) : ""', views, "a dashboard's file carries the playing slice's text")
        self.assertIn('PORTAL.code("shell-ingest")', open(os.path.join(ROOT, "templates", "ingest.js"), encoding="utf-8").read())

    def test_the_offline_copy_and_the_headers_keep_the_files(self):
        sw = (SITE / "sw.js").read_text(encoding="utf-8")
        files = json.loads(re.search(r"FILES = (\[[^\]]*\])", sw).group(1))
        self.assertEqual(files.count("./"), 1)
        self.assertNotIn("index.html", files, "the page is kept once, under one key")
        self.assertEqual(sorted(f[3:] for f in files if f.startswith("js/")), sorted(os.listdir(str(SITE / "js"))))
        self.assertIn("/js/*\n  Cache-Control: private, max-age=31536000, immutable", app.headers())

    def test_the_page_under_its_budgets(self):
        B = json.load(open(os.path.join(ROOT, "tools", "perf", "budgets.json"), encoding="utf-8"))["page"]
        kb = lambda t: len(t.encode("utf-8")) / 1024.0
        ids = FILED.findall(self.page)
        at = [i for i, m in enumerate(ids) if m[0] == split.FIRST][0]
        self.assertLessEqual(kb(self.page), B["pageKB"])
        self.assertLessEqual(kb(re.search(r'<script id="boot" data-part>(.*?)</script>', self.page, re.S).group(1)), B["inlineScriptKB"])
        self.assertLessEqual(len(self.files), B["scriptFiles"])
        self.assertLessEqual(kb(self.page[:self.page.index('<script id="%s"' % split.FIRST)]) + sum(kb(self.files[m[1]]) for m in ids[:at + 1]), B["beforeAppKB"])
        self.assertGreaterEqual(sum(kb(self.files[m[1]]) for m in ids[at + 1:]), B["afterAppKBMin"])
        self.assertGreaterEqual(kb(self.page[self.page.index('<script id="%s"' % split.FIRST):]), B["afterAppPageKBMin"])

    def test_what_the_first_screen_does_not_need_stands_after_the_shell(self):
        """Plan step PF6b (D5's second half): the chargeback lines, the leadership block and the Help's book come after shell-app, in
        the one file and at the web address alike; boot's PORTAL.late names the same blocks, the last of them the one it watches."""
        late = re.search(r'PORTAL\.late = \(function \(\) \{ var LATE = (\[[^\]]*\])', self.one).group(1)
        late = json.loads(late)
        app = self.one.index('<script id="shell-app" data-part>')
        for text in (self.one, portal.render(artifact=True)):
            at = text.index('<script id="shell-app" data-part>')
            for b in late:
                self.assertGreater(text.index('<script type="application/json" id="%s" data-part>' % b), at, b + " stands after the shell")
            self.assertGreater(text.index('<script id="shell-help">'), at, "the Help's book stands after the shell")
        after = re.findall(r'<script type="application/json" id="([\w-]+)" data-part>', self.one[app:])
        self.assertEqual(after, late + ["bo-data"], "the blocks after the shell are exactly those PORTAL.late waits for, in their order, and last the borders, which nothing waits for but a filled map (step CP2b)")
        self.assertRegex(self.page, r'<script id="shell-help" src="js/shell-help\.[0-9a-f]{10}\.js" defer></script>', "at the web address the Help waits (defer)")
        shared = open(os.path.join(ROOT, "templates", "shell", "shared.js"), encoding="utf-8").read()
        self.assertIn("function begin() { Promise.all([PORTAL.late(), cvReady, ", shared, "the first route waits for the late blocks (and, since plan step PF3b, the slides read from the browser's database)")

    def test_the_viewer_of_a_downloaded_dashboard_comes_after_the_shell(self):
        """Step WL1: the text of a file's viewer is read only when a file is written, so it stands after the shell's blocks, in
        the one file and at the web address alike, and before the waiting scripts (named first, those share a slow line with what the
        first screen needs: measured on a phone, 0.2 s later); who asks whether it is there asks PORTAL.late, who reads it waits for it."""
        for text in (self.one, self.page, portal.render(artifact=True)):
            at = [text.index('<script%s id="%s"' % (t, i)) for t, i in (("", "shell-app"), (' type="application/json"', "wm-data"), (' type="text/plain"', "viewer-slice"), (' type="text/plain"', "viewer-src"), ("", "shell-help"))]
            self.assertEqual(at, sorted(at), "after the shell and its blocks, before the waiting scripts")
        shell = "".join((ROOT / "templates" / "shell" / n).read_text(encoding="utf-8") for n in ("settings.js", "views.js")) + (ROOT / "templates" / "shell-keeping-rules.js").read_text(encoding="utf-8")
        self.assertEqual(shell.count('PORTAL.late.comes("viewer-src")'), 2, "viewable and viewSpec: there, or still to come")
        self.assertEqual(shell.count('PORTAL.late.of("viewer-src").then('), 1, "viewHtml waits for all of it (blocksHtml, a built-in page's blocks in one file, left with step CL8)")
        self.assertEqual(shell.count('getElementById("viewer-src")'), 1, "read in one place, viewParts")

    def test_the_scripts_the_first_screen_never_asks_for_stand_after_it(self):
        """Step WL1: between the shell and the blocks after it (a downloaded file's icons are gathered from what stands before `ic-data`),
        in the one file and at the web address alike. A script the canvas or a chart is cleaned by (the camera, the scenes, the
        stickers, the figure-made surfaces) stays before the shell: without it what is kept would lose that part."""
        for text in (self.one, self.page, portal.render(artifact=True)):
            at = lambda i: re.search(r'<script(?: type="[^"]+")? id="%s"' % i, text).start()
            for i in ("shell-sketch", "shell-phrase", "shell-chooser", "shell-deckin", "shell-livecode", "shell-eyelist", "shell-tidy", "shell-tcards"):
                self.assertTrue(at("shell-app") < at(i) < at("wm-data"), i + " after the shell, before its blocks")
            self.assertTrue(at("shell-tcards") < at("shell-panel") < at("shell-editor"), "the formula card (in shell-tcards) before the panel it stands in (step FS2): whoever has the panel has it")
            for i in ("shell-shapeart", "shell-camera", "shell-stickers", "shell-figart", "shell-icons", "shell-drive", "shell-bringin"):
                self.assertLess(at(i), at("shell-app"), i + " stays before the shell")

    def test_the_words_of_the_languages_stand_after_the_first_screen(self):
        """Step SZ1: the French and Spanish words (`shell-words`, templates/shell/languages.js) stand after the shell and its two blocks, in the one
        file and at the web address alike: nothing in English waits for them. A first screen in French or Spanish does (`begin`), so at the
        address this script is read where it stands, never after the whole page (`split.SOON`)."""
        for text in (self.one, self.page, portal.render(artifact=True), portal.bare()):
            at = lambda i: re.search(r'<script(?: type="[^"]+")? id="%s"' % i, text).start()
            order = [at(i) for i in ("shell-app", "wm-data", "ic-data", "shell-words", "viewer-src", "bo-data", "shell-help")]
            self.assertEqual(order, sorted(order))
        self.assertEqual(split.SOON, ("shell-words",))
        self.assertRegex(self.page, r'<script id="shell-words" data-part src="js/shell-words\.[0-9a-f]{10}\.js"></script>', "read where it stands")
        word = re.compile(r'\["Last 3 months",\s*"')
        script = lambda i: re.search(r'<script id="%s" data-part>(.*?)</script>' % i, self.one, re.S).group(1)
        self.assertRegex(script("shell-words"), word)
        self.assertNotRegex(script("shell-app"), word)
        self.assertIn('lang === "en" ? 0 : PORTAL.late.of("shell-words")', (ROOT / "templates" / "shell" / "shared.js").read_text(encoding="utf-8"), "a first screen in French or Spanish waits for its words")

    @unittest.skipUnless(browser(), "Node, Playwright or its browser is not installed")
    def test_what_comes_late_over_a_slow_line(self):
        run = subprocess.run(["node", os.path.join(str(ROOT), "tools", "check-late.mjs")], stdout=subprocess.PIPE, stderr=subprocess.STDOUT, universal_newlines=True, cwd=str(ROOT), timeout=240)
        self.assertEqual(run.returncode, 0, run.stdout[-3000:])

    @unittest.skipUnless(browser(), "Node, Playwright or its browser is not installed")
    def test_a_page_drawn_before_all_of_it_has_come(self):
        """Step HF11 (F588): a downloaded presentation cut off at each of its later blocks, and the app before the borders have come: never
        "not part of this file" of what is on its way, and drawn whole once it is there."""
        run = subprocess.run(["node", os.path.join(str(ROOT), "tools", "check-fileslow.mjs")], stdout=subprocess.PIPE, stderr=subprocess.STDOUT, universal_newlines=True, cwd=str(ROOT), timeout=240)
        self.assertEqual(run.returncode, 0, run.stdout[-3000:])

    @unittest.skipUnless(browser(), "Node, Playwright or its browser is not installed")
    def test_the_page_served_in_a_browser(self):
        run = subprocess.run(["node", os.path.join(str(ROOT), "tools", "check-split.mjs")], stdout=subprocess.PIPE, stderr=subprocess.STDOUT, universal_newlines=True, cwd=str(ROOT), timeout=240)
        self.assertEqual(run.returncode, 0, run.stdout[-3000:])


if __name__ == "__main__":
    unittest.main()
