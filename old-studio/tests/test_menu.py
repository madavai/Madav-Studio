"""One menu format (house rule 8, step HT7): every menu, dropdown and list of the app's own screens takes one shared rule, `.mn`
and its rows `.mn-r`, written word for word in both stylesheets (the document's and the views' roots), and each family of
menus wears it in its one place; since step EN2 one builder makes, places and drives them all (templates/menu.js)."""
import shutil
import subprocess
import unittest
from pathlib import Path
from engine import parts
from tests import moved

ROOT = Path(__file__).resolve().parent.parent
TEMPLATES = ROOT / "templates"
MARK = "/* ---- one menu (house rule 8, step HT7"


def block(f):
    t = parts.read(f)
    i = t.index(MARK)
    end = t.index("{.mn .mn-r{transition:none}}", i) + len("{.mn .mn-r{transition:none}}")
    return t[i:end].strip()


class Menu(unittest.TestCase):
    def test_the_one_menu_rule_is_one_block_in_both_stylesheets(self):
        a, b = block("shell.css"), block("styles/portal.css")
        self.assertEqual(a, b)
        for part in (".mn{", ".mn .mn-r{", "height:var(--row-h)", "border-radius:var(--rd-9)", "border-radius:var(--rd-6)",
                     "box-shadow:var(--shadow-float)", "font-size:var(--fz-14)", ".mn-on::after", ".mn-sub::after", ".mn-bad{color:var(--bad)}"):
            self.assertIn(part, a)

    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rules(self):
        """where a menu stands by its key and how the arrows walk it (step EN2), on plain values and on a stand-in page"""
        run = subprocess.run(["node", str(ROOT / "tools" / "check-menu.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)

    def test_every_family_is_the_one_menu(self):
        """Settings and its lists, the themes' dropdown (Download's own menu, of a built-in page's blocks, left with step CL8), the Templates screen's menu, the basket, a watched source
        and the soft dropdown (shell.js); a document's, a folder's, the hidden pages' menu and New (home.js); a data source's page (data.js);
        a tile's menu, its head's lists and a tab's (widgets); Add a filter (kpihost.js) and a filter's list (ticks.js); a tile's menu on a page of tiles
        (sorter.js); the editing screen's menu, galleries, figures' list and phrase box (editor.js); a controller's dropdown (canvas): each
        asks PORTAL.menu (step EN2) and keeps only its name for where it stands and how wide it is."""
        want = {
            "shell.js": ['cls: "menu set"', 'cls: "menu wt-menu"', 'cls: "thd-l"', 'cls: "tp-mmenu"', 'cls: "sel-pop"', 'cls: "set-fontl"', 'cls: "set-fontl set-ddl"', 'cls: "bk-menu"'],
            "views/home.js": ['cls: "doc-menu"', 'cls: "doc-menu fd-menu"', 'cls: "doc-menu docs-newmenu"'],      # the band's own menu is deleted (observation 458: the canvas's apply)
            "views/data.js": ['cls: "ds-cmenu"'],
            "views/lib/widgets.js": ['cls: "wg-mmenu wg-tmenu"'],
            "views/lib/widgets/headdraw.js": ['cls: "wg-mmenu"', 'cls: "wg-hpop"', 'cls: "wg-hpop wg-hfl"', 'cls: "bm-list"'],
            "views/lib/kpihost.js": ['cls: "ddadd"', 'cls: "fs-list"'],
            "ticks.js": ['cls: "pop"'],      # a filter's list, and every list of values to tick (step EN5)
            "sorter.js": ['cls: "so-menu"'],
            "canvas.js": ['cls: "cv-mnu"'],
            "editor.js": ['cls: "pl-menu ed-menu"', 'cls: "pl-menu ed-menu ed-figmenu"', 'cls: "ed-ph-pop"', "PORTAL.menu.box({ box: M"],
        }
        for f, bits in want.items():
            t = parts.read(f)
            for p in bits:
                self.assertIn(p, t.replace('"wg-hpop" + (tiles', '"wg-hpop", (tiles').replace('cls: "wg-hpop",', 'cls: "wg-hpop"'), "%s: %s" % (f, p))

    def test_a_downloaded_file_s_own_card_keeps_its_place(self):
        """step EN3: the app's bar cards stand on the menu's box; the file's Time draws its own (observation 271), so its place is still written; the
        viewer's other card held Read it to me alone and left the code with it (step FX21, observation 488)"""
        self.assertNotIn("wg-bpop", parts.read("viewer.js"))
        self.assertNotIn(".wg-bpop:not(.mn)", parts.read("styles/portal.css"))
        self.assertIn(".pz-time:not(.mn){position:fixed", parts.read("shell.css"))

    def test_a_theme_is_chosen_by_the_one_dropdown(self):
        """the owner (22 December 2026): "The dropdown everywhere": the right panel's cards and the windows' row of cards are gone"""
        shell, ed, whole = moved.shell(), parts.read("editor.js"), moved.shell() + parts.read("editor.js") + parts.read("editor-tabletools-formula-typed-said.js") + parts.read("shell.css") + parts.read("assist.js") + parts.read("assist-cleaner-description.js") + parts.read("../../packages/ground-values/src/assist-cleaner-description.ts") + parts.read("../../packages/ground-host/src/assist-messages-page-holds.ts") + parts.read("keeping-app-alone.js") + parts.read("../../packages/ground-keeping/src/assist-talk-kept.ts")
        for gone in ("themeTiles", "slThemeRow", "slThemeItems", "pickTheme", "ed-tcs", "cz-themes"):
            self.assertNotIn(gone, whole)
        self.assertEqual(shell.count("function thDrop("), 1)
        for at in ('thDrop({ id: "tp-theme"', 'thDrop({ id: "dk-themes"', 'thDrop({ id: "set-company"', "return thDrop({ id: id,"):
            self.assertIn(at, shell)
        for at in ('TS.drop({ id: "ed-sl-wear"', 'TS.drop({ id: "ed-dt-wear"'):
            self.assertIn(at, ed)

    def test_no_family_writes_its_own_row_look_again(self):
        """A family's own rule keeps where its box stands and how wide it is: its rows' height, corner and text size are the shared
        rule's (the rows' old rules are gone)."""
        css = (TEMPLATES / "shell.css").read_text(encoding="utf-8") + (TEMPLATES / "styles" / "portal.css").read_text(encoding="utf-8")
        for gone in (".doc-mi{", ".so-mi{", ".wg-mi{", ".tp-mi{", ".st-mi{", ".thd-o{", ":is(.menu.set,.rb-fwrap,.pn-fontw) .set-fo{", ".hero-menu button{"):
            self.assertNotIn(gone, css)
        sel = parts.read("shell.js")
        i = sel.index("function softShow(sel)")
        self.assertNotIn("style.", sel[i:sel.index("function soften(root)")])


if __name__ == "__main__":
    unittest.main()
