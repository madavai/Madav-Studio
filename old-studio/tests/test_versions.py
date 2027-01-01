"""Earlier versions of a data source (step VS1 of the data build, docs/briefs/VS1.md; the point D78).

tools/check-versions.mjs holds the rules and the keeping (templates/versions.js, PORTAL.versions) by counts, against a stand-in store. Here: one
engine and one list, read after the shell, in no downloaded file, and no write that goes past them."""
import io
import os
import re
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def text(*p):
    with io.open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


class Versions(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "node is not installed")
    def test_the_rules_hold(self):
        r = subprocess.run(["node", os.path.join(ROOT, "tools", "check-versions.mjs")], capture_output=True, text=True, encoding="utf-8", timeout=240)
        self.assertEqual(r.returncode, 0, r.stdout[-3000:] + r.stderr[-2000:])

    def test_read_after_the_shell_and_in_no_downloaded_file(self):
        shell = text("templates", "shell.html")
        self.assertIn('<script id="shell-versions">\n/*@include versions-rows-columns-two.js*/\n/*@include versions.js*/\n/*@include versdiff-sentences-three-languages.js*/\n/*@include versdiff-two-states-sheet.js*/\n/*@include versdiff.js*/\n/*@include verslist.js*/\n</script>', shell)
        self.assertGreater(shell.index('id="shell-versions"'), shell.index('id="shell-app"'))

    def test_no_write_goes_past_the_versions(self):
        store = text("templates", "ingest.js") + "".join(text("..", "packages", "ground-reading", "src", f) for f in ("ingest-cells.ts", "ingest-figures.ts", "ingest-tables.ts", "ingest.ts")) + text("..", "packages", "ground-keeping", "src", "ingest-browser-store-unsaved.ts")
        self.assertEqual(len(re.findall(r"putPlain\(st(?:: Raw)?, kind(?:: Kind)?, record(?:: Raw)?, then(?:\?: Then)?\)", store)), 3, "putPlain is asked by putParted alone, which asks the head first")
        self.assertIn("/^(unsaved|was):/.test(k)", store, "no backup carries a version")


if __name__ == "__main__":
    unittest.main()
