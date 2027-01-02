"""A data source as the one sheet its page shows (step TE2d of the one table engine, docs/briefs/TE2d.md; the owner, 23 December 2026, D-24: "Do not
create two engines; it should be one. Just in edit mode, the user can edit the cells").

tools/check-sheetface.mjs holds the rules (templates/sheetface.js, PORTAL.sheetface). Here: a data source's page draws its rows through the one sheet and
nothing else, in the view and while its cells are typed in; the read drawing of PORTAL.grid is asked by a dashboard's lines window alone (step TE4 moves
it) and holds none of what only a data source's page used; and no downloaded file carries the rules."""
import io
import os
import re
import shutil
import subprocess
import sys
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, ROOT)


def text(*p):
    with io.open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


def scripts():
    for base, dirs, files in os.walk(os.path.join(ROOT, "templates")):
        for f in sorted(files):
            if f.endswith(".js"):
                yield os.path.relpath(os.path.join(base, f), ROOT).replace(os.sep, "/")


class SheetFace(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "node is not installed")
    def test_the_levels_ones_own_order_the_colours_and_the_views(self):
        """Step FL2 (D35, D36, D40, D41): the answers were worked out by hand, docs/briefs/FL2-cases.md."""
        r = subprocess.run(["node", os.path.join(ROOT, "tools", "check-sheetorder.mjs")], capture_output=True, text=True, encoding="utf-8", timeout=180)
        self.assertEqual(r.returncode, 0, r.stdout[-3000:] + r.stderr[-2000:])

    @unittest.skipUnless(shutil.which("node"), "node is not installed")
    def test_the_rules_hold(self):
        r = subprocess.run(["node", os.path.join(ROOT, "tools", "check-sheetface.mjs")], capture_output=True, text=True, encoding="utf-8", timeout=180)
        self.assertEqual(r.returncode, 0, r.stdout[-3000:] + r.stderr[-2000:])

    def test_a_data_sources_page_has_one_sheet(self):
        page = text("templates", "views", "data.js")
        self.assertEqual(len(re.findall(r"PORTAL\.grid\(", page)), 1, "the page makes its sheet in one place, read and typed in alike")
        self.assertEqual(len(re.findall(r"PORTAL\.sheetface\.of\(", page)), 1)
        self.assertIsNone(re.search(r"gd-(t|sc|n|lit|held|compact|tall)\b", page), "the page names no class of the read drawing")

    def test_the_read_drawing_is_the_lines_windows_alone(self):
        asks = [f for f in scripts() if f not in ("templates/grid.js", "templates/gridsheet.js") and re.search(r"\b(?:PORTAL|P)\.grid\((?!document)|\bG\((?:body|host)", text(*f.split("/")))]
        self.assertEqual(asks, ["templates/views/lib/widgets/reading.js"], "one more place draws rows by the read drawing: draw them by the one sheet")
        grid = text("templates", "grid.js")
        read = grid[grid.index("  function grid(host, desc) {"):grid.index("  // ---- edit mode: a table typed as in a spreadsheet")]
        for gone in ("onHead", "gd-lit", "gd-held", "gd-compact", "gd-rz", "said.look", "desc.look", "desc.band", "st.only"):
            self.assertNotIn(gone, read, "what a data source's page alone used stands in the read drawing again")

    def test_the_sheets_drawing_is_read_after_the_shell(self):
        """the sheet is drawn in a file of its own, which the first screen does not wait for: read with the rule that makes it, asked by its page alone, and
        what it shares with the other drawings it asks of them (`PORTAL.grid.kit`)"""
        shell, sheet, grid = text("templates", "shell.html"), text("templates", "gridsheet.js"), text("..", "packages", "ground-values", "src", "grid-pasted-text-split.ts") + text("templates", "grid-pasted-text-split.js") + text("templates", "grid.js")
        self.assertIn('/*@include sheetface-column-formula-worked.js*/\n/*@include sheetface.js*/\n/*@include gridsheet-french-spanish.js*/\n/*@include gridsheet.js*/\n/*@include tcards-french-spanish-words.js*/\n/*@include tcards.js*/\n/*@include quickbar-sentences-three-languages.js*/\n/*@include quickbar.js*/\n/*@include tguide-sentences-search-words.js*/\n/*@include tguide.js*/\n/*@include unsaved-sheet-typed-changes.js*/\n/*@include unsaved.js*/\n</script>', shell[shell.index('<script id="shell-tcards"'):])
        self.assertEqual(shell.count("/*@include gridsheet.js*/"), 1)
        self.assertIn('<script id="shell-tcards">', shell, "`data-part` is what goes along in a downloaded file: nothing in one draws a sheet (it threw there as it was read)")
        self.assertNotIn("function sheetEdit(", grid)
        for one in ("rowsOf", "headCell", "headSet", "filterList", "edgeDrag", "dropMark", "field"):
            self.assertEqual(len(re.findall(r"function %s\(" % one, grid)), 1)
            self.assertNotIn("function %s(" % one, sheet + text("..", "packages", "ground-words", "src", "gridsheet-french-spanish.ts") + text("templates", "gridsheet-french-spanish.js"), "a second %s in the sheet's own file" % one)

    def test_no_file_carries_the_rules(self):
        from engine.build import slice as playing
        for f in ("sheetface-column-formula-worked.js", "sheetface.js", "gridsheet.js"):
            self.assertIn(f, " ".join(str(x) for x in playing.REFUSED))


if __name__ == "__main__":
    unittest.main()
