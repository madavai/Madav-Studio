"""The playing slice of a downloaded dashboard file (step DF1 of docs/plan-editor.md, section 17; the owner's observations 349 and 350).

The owner chose "Same view and animation" and "Yes, playing slice only": a dashboard's file carries the parts of the app that show and
play that dashboard, each the app's own (never a copy), and nothing else: never slides' own screens or their editor, an editing screen,
the Help, Admin Control's table, the readers and the joins, the shared store, a drive, the sign-in or the assistant. The one list is
engine/build/slice.py. This holds that the page carries exactly that list, that nothing refused is on it, that the page hands the
scripts by their id as they are, and that the file's viewer asks the app's parts where the app asks them."""
import os
import re
import unittest

from engine import parts
from engine.build import slice as playing

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def _shell():
    with open(os.path.join(ROOT, "templates", "shell.html"), encoding="utf-8") as f:
        return f.read()


class Slice(unittest.TestCase):
    def test_the_page_carries_exactly_the_list(self):
        page = _shell()
        src = page.split('id="viewer-src">')[1].split("</script>")[0]
        self.assertEqual(re.findall(r"/\*@include ([\w./-]+)\*/", src), list(playing.PARTS), "viewer-src holds the list's parts, in its order")
        self.assertEqual(playing.PARTS[-1], "viewer.js", "the file's own viewer comes last")
        self.assertIn('<script type="text/plain" id="viewer-slice">' + playing.MARK + "</script>", page, "the build writes the scripts' ids for the page")
        for sid, part in playing.SCRIPTS:
            m = re.search(r'<script id="' + re.escape(sid) + r'"[^>]*>\s*/\*@include ([\w./-]+)\*/\s*</script>', page)
            self.assertTrue(m, "the page holds the script " + sid + " by itself")
            self.assertEqual(m.group(1), part, sid + " holds " + part)

    def test_what_only_some_files_carry(self):
        """A script handed to a file that holds what asks for it (`ASKED`): the page holds it with those parts alone, and hands it where a panel says so."""
        page, views = _shell(), parts.read("shell.js")
        for sid, held, asks in playing.ASKED:
            block = page.split('<script id="' + sid + '"')[1].split("</script>")[0]
            self.assertEqual(re.findall(r"/\*@include ([\w./-]+)\*/", block), list(held))
            self.assertNotIn(sid, playing.ids().split(), "never in every file")
            self.assertIn(("return !!p." + asks + "; }))" if asks else "PORTAL.formula.later(JSON.stringify(p)); }))") + ' ids.push("' + sid + '")', views)

    def test_nothing_refused_is_carried(self):
        for part in list(playing.PARTS) + [p for _, p in playing.SCRIPTS] + [p for _, held, _ in playing.ASKED for p in held]:
            self.assertFalse(playing.refused(part), part + " may never go into a file")
        for never in ("editor.js", "editor/steps.js", "editor-tabletools-formula-typed-said.js", "panel.js", "help.js", "helpview.js", "help/manual.json", "register.json", "register.js", "register-descriptions.js", "register-json-sentence-patterns-names.js", "views/lib/kpihost-words.js", "shell-speak-rules.js", "present-words-french-spanish.js", "core.js", "core-switchboard.js", "ingest.js", "ingest-file-plain-values.js", "bringin.js",
                      "workspace.js", "drive-saved-copy-parts.js", "drive.js", "keeping-app-alone.js", "assist-cleaner-description.js", "assist.js", "present.js", "present/show.js", "deckfile.js", "shell.js", "shell/settings.js", "views/lib/kpihost.js", "views/lib/slide.js"):
            self.assertTrue(playing.refused(never), never + " is refused")
        ids = playing.ids().split()
        self.assertEqual(len(ids), len(set(ids)))
        for sid in ids:
            self.assertNotRegex(sid, r"editor|help|register|core|ingest|bringin|workspace|drive|assist|present|deckfile|shell-app|panel", sid)

    def test_the_built_page_names_the_scripts(self):
        page = __import__("engine.build.split", fromlist=["built"]).built()
        self.assertIn('<script type="text/plain" id="viewer-slice">' + playing.ids() + "</script>", page)

    def test_the_page_hands_its_own_scripts_and_the_viewer_asks_them(self):
        shell = parts.read("shell.js")
        hand = shell.split("function sliceSrc(spec)")[1].split("\n  }\n")[0]
        self.assertIn('document.getElementById("viewer-slice")', hand, "the ids come from the build's list")
        self.assertIn("PORTAL.code(id)", hand, "a script is handed as the page holds it (its own text, written in the page or a file of its own: plan step PF6)")
        self.assertIn("app<", hand, "what a file never explains is left out of it")
        self.assertIn("PORTAL.filecut.company(PORTAL.company)", hand, "the company's settings go into a file by name (step SF1)")
        with open(os.path.join(ROOT, "templates", "filecut.js"), encoding="utf-8") as f:
            names = re.search(r"var COMPANY = \[(.*?)\]", f.read()).group(1)
        self.assertNotIn("drives", names, "where the company's drives are never goes into a file")
        viewer = parts.read("viewer.js")
        for ask in ("CV.blockTile(", "CV.mover(", "CV.stepper(", "CV.stripTile(", "CV.stepMarks(", "CV.thingPlay(", "CV.readOrder(", "BL.thing(", "BL.figs(", "PORTAL.fullscale.scale(", "PORTAL.stack.signed(", "PORTAL.colDraw(", "DF.lay(", "DF.step("):
            self.assertIn(ask, viewer, "the file's viewer asks the app's own " + ask)
        self.assertNotIn("PORTAL.ideas", viewer + str(playing.SCRIPTS), "no idea engine in a file: Read it to me left the code (step FX21)")
        for own in ("localStorage", "indexedDB", "fetch(", "XMLHttpRequest"):
            self.assertNotIn(own, viewer, "a file keeps nothing and asks nobody")
        # the dashboard hands the block as itself, the strip as the canvas's thing
        widgets = parts.read("views/lib/widgets.js")
        self.assertIn("board.block = function", widgets)
        self.assertNotIn("board.still", widgets + parts.read("../../packages/ground-words/src/plot-whether-less-measure.ts") + parts.read("../../packages/ground-counting/src/ledger.ts") + parts.read("views/lib/widgets-ledger-figure-asked-once.js") + parts.read("../../packages/ground-counting/src/columns.ts") + parts.read("views/lib/widgets-columns-lines-added.js") + parts.read("../../packages/ground-counting/src/figures.ts") + parts.read("views/lib/widgets-figures-rules-right.js") + parts.read("../../packages/ground-counting/src/order.ts") + parts.read("views/lib/widgets-order-members-stand.js") + parts.read("views/lib/widgets-plot-whether-less-measure.js") + "".join(parts.read("../../packages/ground-counting/src/" + f + ".ts") + parts.read("views/lib/widgets-" + f + ".js") for f in ("beside-figures-several-measures", "dctl-does-line-pass", "dctl-press-mark", "fillmap-name-matched-country", "goal-borders-change-same", "lines-let-through-sums", "noted-period-over-whether", "tablook-totals-averages-changes", "times-period-line")), "the finished chart of plan step LD1 is replaced")
        self.assertIn("DS.thing(arr)", widgets.split("board.steps = function")[1].split("\n  };")[0])

    def test_one_presenting_rule_for_a_dashboard_app_and_file(self):
        """Step DP2: the app's present and the file's Present lay a dashboard by PORTAL.dashfit; neither keeps a fitting rule of its own."""
        self.assertIn("dashfit.js", playing.PARTS, "the file carries the one rule")
        self.assertLess(playing.PARTS.index("dashfit.js"), playing.PARTS.index("viewer.js"))
        with open(os.path.join(ROOT, "templates", "dashfit.js"), encoding="utf-8") as f:
            part = f.read()
        code = "\n".join(l.split("//")[0] for l in part.splitlines())
        for name in ("PORTAL.shell", "routes", "PAGES", "slide", "present"):
            self.assertNotIn(name, code, "the part names no shell, route, page or slide: " + name)
        present = parts.read("present.js")
        for ask in ("PORTAL.dashfit.lay(", "PORTAL.dashfit.off(", "PORTAL.dashfit.step("):
            self.assertIn(ask, present)
        self.assertNotIn("DASHFIT", present); self.assertNotIn("DASHW", present)
        viewer = parts.read("viewer.js")
        self.assertNotIn("v-stage-sp", viewer, "the viewer's own spacer is deleted")
        self.assertNotIn("NAT = 1200", viewer, "the viewer's own width is deleted")

    def test_what_the_tables_rules_ask_is_in_a_file(self):
        # step EN11: a downloaded file leaves out the canvas's part of the app alone; each name the table's and the formulas' rules are
        # handed (`reads`) must stand outside it, or a file with a table on a slide stops (it did for RUNS_ON and orderOf, step TE1a)
        whole = parts.read("canvas.js")
        kept = re.sub(r"/\*app<\*/.*?/\*>app\*/", "", whole, flags=re.S)
        asked = set(n for m in re.finditer(r"\.reads\(function \(\) \{ return \{(.*?)\}; \}\)", kept) for n in re.findall(r": (\w+)", m.group(1)))
        self.assertIn("RUNS_ON", asked)
        for name in sorted(asked):
            self.assertRegex(kept, r"function %s\b|(?:var |, )%s = " % (name, name), name + " is not in a downloaded file")


if __name__ == "__main__":
    unittest.main()
