"""Column kinds: a kind changed never changes what a cell holds (step HF4, the point F339).

Until this step a column called a figure had its words and its empty cells written as 0, the words lost, and every other figure lost its money
or its per cent. The rule is `pgRekind` of templates/ingest.js: each cell's own words (PORTAL.sources.says) are read by the reader's rules for
the kind chosen, and stay with the row wherever that kind would write them otherwise, so the kind set back gives each cell as it stood. tools/check-kinds.mjs gives every column of tests/kinds_cases.json every other kind and sets it back, cell by cell; this runs
it, and holds that the window and a column's card still ask that one rule."""
import json
import shutil
import subprocess
import unittest
from tests import moved

from engine.paths import ROOT

CASES = json.loads((ROOT / "tests" / "kinds_cases.json").read_text(encoding="utf-8"))


class Kinds(unittest.TestCase):
    def test_the_answers_are_worked_out_by_hand(self):
        want = CASES["files"]["scores"]["want"]["Score"]      # Score: 10, 20, empty, n/a, word, 30
        self.assertEqual((want["n"], want["sum"], want["average"], want["words"]), (3, 60, 20, 1))
        cells = [line.split(",")[1] for line in CASES["files"]["scores"]["lines"][1:]]
        self.assertEqual(cells, ["10", "20", "", "n/a", "word", "30"])

    def test_one_rule_changes_a_kind(self):
        reader = (ROOT / "templates" / "ingest.js").read_text(encoding="utf-8") + "".join((ROOT.parent / "packages" / "ground-reading" / "src" / f).read_text(encoding="utf-8") for f in ("ingest-cells.ts", "ingest-figures.ts", "ingest-tables.ts", "ingest.ts")) + (ROOT.parent / "packages" / "ground-keeping" / "src" / "ingest-browser-store-unsaved.ts").read_text(encoding="utf-8")
        shell = (ROOT / "templates" / "shell" / "documents.js").read_text(encoding="utf-8") + moved.left()
        rule = reader[reader.index("  function pgRekind(d, kinds) {"):reader.index("  var MODES = ")] if "  var MODES = " in reader else reader[reader.index("  function pgRekind(d, kinds) {"):]
        rule = rule[:rule.index("\n  }\n") + 5]
        self.assertNotIn("? 0 :", rule, "a cell that is no figure is no value, never 0")
        self.assertIn("S.says", rule)
        self.assertNotIn("formIn", reader, "how a column writes its figures is the reader's one rule, figForm")
        self.assertEqual(reader.count("figForm("), 4, "defined once, named once in what the reader is handed; asked by the reader of a file and by Column kinds")
        self.assertEqual(shell.count("IN.page.rekind("), 2, "the window Column kinds and a column's card ask the one rule")

    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_every_kind_to_every_other_and_back(self):
        run = subprocess.run(["node", str(ROOT / "tools" / "check-kinds.mjs")], stdout=subprocess.PIPE, stderr=subprocess.STDOUT, encoding="utf-8", cwd=str(ROOT))
        self.assertEqual(run.returncode, 0, run.stdout[-3000:])
        self.assertNotIn("FAIL", run.stdout)


if __name__ == "__main__":
    unittest.main()
