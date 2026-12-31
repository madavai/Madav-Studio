"""The dashboard notices (group FR-N: plan row F21; health as behaviour, plan row BL2, left the code with step CL7).

One rule, templates/notice.js; tools/check-notice.mjs checks its pure rules in Node. This holds that it passes, that the page carries
the rule, that a dashboard's tiles and a slide's charts ask it, that its frames stand in the register in three languages, and that it
is one row of the core engine's table on both surfaces."""
import json
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


class Notice(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rule(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-notice.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)

    def test_carried_and_asked(self):
        self.assertIn("/*@include notice.js*/", read("templates", "shell.html"))
        self.assertIn("PORTAL.notice.lay(grid, ntIt", read("templates", "views", "lib", "widgets", "reading.js"))
        slide = read("templates", "views", "lib", "slide.js")
        self.assertIn("function noticeLay(list)", slide)
        self.assertIn("PORTAL.notice.lay(null, its", slide)
        for css in (read("templates", "shell.css"), read("templates", "styles", "portal.css")):
            self.assertIn(".nt-say{", css)
            self.assertIn("@keyframes nt-pulse", css)
            self.assertNotIn("hl-", css)      # health as behaviour is out of both stylesheets (step CL7)

    def test_in_a_file(self):
        # step FL1: a downloaded dashboard file's playing slice carries the notice's one rule (nothing is kept: it is read from the file's figures each time)
        self.assertIn("notice.js", read("engine", "build", "slice.py"))
        self.assertIn("flSeries", read("templates", "viewer.js"))

    def test_the_core_rows(self):
        reg = json.loads(read("templates", "register.json"))
        rows = {r["id"]: r for r in json.loads(read("..", "packages", "ground-switchboard", "src", "register-table.json"))["core"]["rows"]}
        self.assertNotIn("health", rows)      # health as behaviour: no row, so no switch in Admin Control (step CL7)
        for k, step in (("notice", "F21"),):
            self.assertEqual(rows[k]["slides"], "on")
            self.assertEqual(rows[k]["dashboards"], "on")
            self.assertEqual(rows[k]["caps"], ["deck:" + k, "dash:" + k])
            caps = [c for c in reg["caps"] if c["id"] in ("deck:" + k, "dash:" + k)]
            self.assertEqual(len(caps), 2)
            self.assertTrue(all(c["step"] == step for c in caps))
        reg["frames"] = json.loads(subprocess.run(["node", "-e", "import('../packages/ground-words/src/register-json-sentence-patterns-names.ts').then((m) => console.log(JSON.stringify(m.REGISTER_FRAMES)))"], cwd=ROOT, capture_output=True, text=True, encoding="utf-8").stdout)
        for lang in ("en", "fr", "es"):
            for key in ("ntSpike", "ntDip", "ntHigh", "ntLow", "ntBreakUp", "ntBreakDown"):
                self.assertTrue(reg["frames"][lang][key], lang + " " + key)
            self.assertFalse([k for k in reg["frames"][lang] if k.startswith("hl")])


if __name__ == "__main__":
    unittest.main()
