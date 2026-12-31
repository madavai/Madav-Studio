"""What changed since the last file, the rules (step DA10r of docs/briefs/RULES3.md, the point D126; rules built, screen to come).

Two tables of one data source, before and after a newer file, are compared by one rule (templates/newer.js, PORTAL.newer): values in,
values out, no page, no screen, no store, no clock. tools/check-newer.mjs reads that part alone, in Node, beside the parts it asks
(the one profile, the sources' and the versions' rules) on files read by the page's own reader, with every answer worked out
beforehand, and holds that there is one way to compare and that the page does not read it yet."""
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*parts):
    with open(os.path.join(ROOT, *parts), encoding="utf-8") as f:
        return f.read()


class Newer(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_what_changed_since_the_last_file(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-newer.mjs")], capture_output=True, text=True, encoding="utf-8", cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)

    def test_one_way_to_compare_and_no_fact_of_its_own(self):
        code = "\n".join(line for line in (read("templates", "newer.js") + read("..", "packages", "ground-counting", "src", "newer.ts") + read("..", "packages", "ground-words", "src", "newer-sentences-three-languages.ts") + read("templates", "newer-sentences-three-languages.js")).splitlines() if not line.strip().startswith("//"))
        # the columns, a row's key and the rows by what they hold are the versions' rules; a row's words the sources'
        for asked in ("V.match(", "V.rowKey(", "V.changed(", "S.cells(", "F.one(", "F.more(", "F.rows(", "F.alike(", "F.id(", "P.ledger.twice", "ask.twice()"):
            self.assertIn(asked, code, asked)
        # the rows that stand a second time are the ledger's count: no set of rows' keys is kept to count them here
        self.assertNotIn("new Set()", code)
        # and no second rule of any of them is written beside the one profile and the versions' rules
        for name in os.listdir(os.path.join(ROOT, "templates")):
            if name.endswith(".js") and name != "newer.js":
                self.assertNotRegex(read("templates", name), r"(?<![A-Za-z])(PORTAL|P)\.newer\s*=", name)

    def test_the_page_does_not_read_it_yet(self):
        self.assertNotIn("newer.js", read("templates", "shell.html"))


if __name__ == "__main__":
    unittest.main()
