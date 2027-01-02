"""The workspace document (templates/workspace.js) against a stand-in browser, and the contract that describes it
(docs/workspace-contract.md): every part the script names is in the contract. Needs Node for the first; skipped without it."""
import os
import re
import shutil
import subprocess
import unittest
from tests.test_oldnames import WORDS

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*parts):
    with open(os.path.join(ROOT, *parts), encoding="utf-8") as f:
        return f.read()


class Workspace(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_everything_kept_is_one_document(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-workspace.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("All checks passed", run.stdout)

    def test_the_contract_names_every_part(self):
        script, contract = read("templates", "keeping-app-alone.js"), read("docs", "workspace-contract.md")
        parts = re.findall(r'\["([a-z.]+)", "(portal[.-][a-z-]+)"\]', script)
        self.assertGreater(len(parts), 15)
        for part, key in parts:
            name = part.split(".")[-1]
            self.assertIn("`%s`" % key, contract, "the contract does not say where %s is kept" % part)
            self.assertRegex(contract, r"`%s`" % re.escape(name), "the contract does not name the part %s" % part)
        self.assertIn('"v": %s' % re.search(r"var V = (\d+)", script).group(1), contract)

    def test_the_page_carries_it_before_the_shell_and_a_file_does_not(self):
        shell = read("templates", "shell.html")
        self.assertLess(shell.index('id="shell-workspace"'), shell.index('id="shell-app"'))
        self.assertLess(shell.index('id="sx-data"'), shell.index('id="shell-workspace"'))
        self.assertNotIn("data-part", re.search(r'<script id="shell-workspace"[^>]*>', shell).group(0))      # only the web address and the app: not a downloaded file

    def test_old_names_are_read_by_one_rule(self):
        """What was kept under dtc-<name> is read as portal.<name>: the boot script carries it over, the workspace reads an older
        backup by the same rule (its own copy, for a page without the boot script). The two must stay the same."""
        rule = r'typeof k !== "string" || k.indexOf("dtc-") !== 0 ? k : k === "dtc-portal:flow" ? "portal.flow" : k.indexOf("dtc-portal:") === 0 ? "portal.edit:" + k.slice(11) : "portal." + k.slice(4);'
        with open(os.path.join(ROOT, "templates", "shell.html"), encoding="utf-8") as f:
            boot = f.read()
        with open(os.path.join(ROOT, "..", "packages", "ground-keeping", "src", "workspace-one-document.ts"), encoding="utf-8") as f:
            ws = f.read()
        self.assertIn("PORTAL.renamed = function (k) { return " + rule, boot)
        self.assertIn("function (k: string): string { return " + rule, ws)
        # nothing in the page's code keeps something under an old name any more
        for name in os.listdir(os.path.join(ROOT, "templates")):
            if name.endswith(".js"):
                with open(os.path.join(ROOT, "templates", name), encoding="utf-8") as f:
                    text = f.read()
                self.assertNotRegex(re.sub(r'"dtc-(backup|workspace|template|draw|portal-data|portal:flow)"|"dtc-portal:"|"dtc-"|dtc-<name>|dtc-portal-data|\^dtc-|\^\(dtc-', "", text),
                                    r'(localStorage|sessionStorage)\.(get|set|remove)Item\("dtc-', name)

    def test_it_names_no_section_and_no_company(self):
        script = read("templates", "workspace.js") + read("..", "packages", "ground-keeping", "src", "workspace-one-document.ts") + read("..", "packages", "ground-keeping", "src", "workspace-documents-put-away.ts")
        for word in ("organization", "chargeback") + tuple(WORDS):
            self.assertNotIn(word, script)


if __name__ == "__main__":
    unittest.main()
