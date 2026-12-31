"""One grid, its rules (plan steps DA2a and DA2b of docs/plan-data.md, Part A; the owner's rule of 20 December 2026: a data core capability).

Which rows show and in what order for a search, a sort and a column's filter, and which rows are drawn for a scroll, are one rule
(the pure part of templates/grid.js, PORTAL.grid): values in, values out, no page, no screen, no store, no clock.
tools/check-grid.mjs reads that part alone, in Node, on a small table and on the sample company's largest file, and holds that the
page carries it once beside the profile and that the lines window draws through it with no table of its own.

Step DA2b: every grid of typed cells is PORTAL.grid in edit mode. No other script of templates/ builds a table of cell inputs (a
field made with both `data-r` and `data-c`, or a paste split into cells by its tabs): `typed_cells` finds one, and a planted case
proves it does."""
import glob
import io
import os
import re
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
GRID = "templates/grid.js"
# a cell's field made by a script (an input given a row and a column), or what was pasted split into cells by its tabs
CELL = re.compile(r"""["']input["'][^;\n]{0,200}["']data-r["'][^;\n]{0,80}["']data-c["']|clipboardData[^\n]{0,400}\.split\(["']\\t["']\)""")


def typed_cells(name, text):
    """the lines of a script that build a table of cell inputs of their own"""
    return [] if name == GRID else ["%s:%d" % (name, text.count("\n", 0, m.start()) + 1) for m in CELL.finditer(text)]


class Grid(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_one_grid(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-grid.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)

    def test_no_second_table_of_typed_cells(self):
        found, old = [], ""
        for folder, _, files in os.walk(os.path.join(ROOT, "templates")):
            for f in files:
                if f.endswith(".js"):
                    p = os.path.join(folder, f)
                    name = os.path.relpath(p, ROOT).replace(os.sep, "/")
                    text = io.open(p, encoding="utf-8").read()
                    found += typed_cells(name, text)
                    old = text if name == GRID else old
        for p in sorted(glob.glob(os.path.join(ROOT, "..", "packages", "*", "src", "**", "*.ts"), recursive=True)):
            # what has moved into a part: its own file, for a made script writes a tab and a line another way
            found += typed_cells(os.path.relpath(p, os.path.join(ROOT, "..")).replace(os.sep, "/"), io.open(p, encoding="utf-8").read())
        self.assertEqual(found, [], "a table of typed cells is PORTAL.grid in edit mode (templates/grid.js), never a second one: " + ", ".join(found))
        # planted: the grid's own cell code, were it written in another script, is found (the field and the paste)
        self.assertEqual(len(typed_cells("templates/views/lib/widgets/model.js", old)), 1, "the guard no longer knows a cell's field")
        planted = 'x.addEventListener("paste", function (e) { var t = e.clipboardData.getData("text"); t.split("\\n").forEach(function (l) { l.split("\\t"); }); });'
        self.assertEqual(len(typed_cells("templates/shell/documents.js", planted)), 1, "the guard no longer knows a paste split into cells")


if __name__ == "__main__":
    unittest.main()
