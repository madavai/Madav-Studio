"""The studio frame is deleted from the codebase (plan step D5; the owner's observations 91 and 111: "Deleted, after moving").

All it did lives in the one editing screen (plan steps U1 to U10). Nothing of it is left half removed: not its Add row, its format
ribbon on pages, its strip of hand tools, its docked pane, its column of documents and sources, their styles, their words, the
setting that folded it, nor the plus's button that stood in the page unseen."""
import unittest
from pathlib import Path

from engine import parts
from tests import moved

ROOT = Path(__file__).resolve().parent.parent
TEMPLATES = ROOT / "templates"

# what the frame was made of: its elements, its switches, its functions, its styles, its setting
GONE = [
    "portal.studio", "portal-studio", "data-studio", "data-st-drawer", "studio-rail", "studio-add", "studio-fmt", "studio-tools",
    "PORTAL.shell.studio", "studioFmt", "studioTools", "studioPane", "paintStudio", "stPaintRail", "stPaintAdd", "stPaintTools",
    "ST_ADD", "ST_MORE", "ST_TOOLS", "stRibbon", "stFmtPaint", "colDrag", "studioOn", "studioAdd", "canStudio", "STUDIO",
    "DOCKING", "wg-dock", "dockTop", "dockFoot", "otherPane", "wg-hands", "wg-tfloat", "wg-dropon", "wg-dropband",
    "dropCol", "hoverCol", "addCol", "LIVE.hand.tool", "LIVE.hand.over", "st-tool-", "st-add-", "st-rb", "portal-add",
]
WORDS_GONE = ["The studio", "Click a tile to change it", "Make by hand", "Your documents and sources", "A figure you type", "A table you type", "Close the pane"]


class Frame(unittest.TestCase):
    def sources(self):
        out = {}
        for name in ("shell.js", "views/lib/widgets.js", "editor.js", *(str(p.relative_to(TEMPLATES)) for p in TEMPLATES.rglob("*.js") if p.read_text(encoding="utf-8").startswith("// Made by tools/bridge.mjs"))):
            out[name] = parts.read(name)
        for p in list(TEMPLATES.rglob("*.css")) + [TEMPLATES / "barplan.js", TEMPLATES / "workspace.js", TEMPLATES / "views" / "home.js", TEMPLATES / "shell.html"]:
            out[str(p.relative_to(TEMPLATES))] = p.read_text(encoding="utf-8")
        return out

    def test_nothing_of_the_frame_is_left(self):
        for name, text in self.sources().items():
            for g in GONE:
                self.assertNotIn(g, text, name + " still holds " + g)

    def test_the_built_page_holds_none_of_it(self):
        page = __import__("engine.build.split", fromlist=["built"]).built()
        for g in GONE:
            self.assertNotIn(g, page, "the built page still holds " + g)

    def test_its_words_are_gone_in_the_three_languages(self):
        lang = (TEMPLATES / "shell" / "languages.js").read_text(encoding="utf-8")
        for w in WORDS_GONE:
            self.assertNotIn('["' + w + '",', lang, "a word of the frame is still translated: " + w)

    def test_the_part_is_named_for_what_it_holds(self):
        listed = (TEMPLATES / "views" / "lib" / "widgets" / "parts.txt").read_text(encoding="utf-8")
        self.assertNotIn("studio.js", listed)
        self.assertIn("hand.js", listed)
        self.assertFalse((TEMPLATES / "views" / "lib" / "widgets" / "studio.js").exists())

    def test_the_editing_screen_holds_what_the_frame_did(self):
        eng = parts.read("views/lib/widgets.js")
        ed = parts.read("editor.js")
        self.assertIn("draw: function (k, part)", eng, "the bar arms drawing a Table, a Text and a Chart")
        # since plan step OL2 (observation 253: the slide's picture everywhere) a picture is a tile of a dashboard again, the canvas's own
        self.assertIn('var DEFAT = { text: [4, 2], pic: [4, 4], shape: [3, 3], icon: [2, 2], ctl: [4, 2], table: [6, 4], chart: [6, 5], blk: [6, 5] };', eng, "the kinds the bar places on a dashboard")
        # since plan step U15f (observation 136) one press adds: a seed of Text, Table and Chart ask the engine's `insert` (the first free
        # place of the tab shown, or where the chip was dropped); D5's arming by a press is replaced
        self.assertIn("function dashArm(seed)", ed, "a seed of Text adds its tile on a dashboard, as on a slide")
        self.assertIn("insert: function (k, part, pt, said) { return addNow(k, part, pt, said); }", eng, "one press of the bar adds a Table, a Text or a Chart")
        self.assertIn('dashAdd1("chart", "")', ed, "the Chart chip opens Add a chart at once; the chart chosen takes the first free place")
        hands = eng.split("  function hands(grid) {")[1].split("\n  }\n")[0]
        self.assertIn("newText(", hands, "a double click on the empty dashboard writes a text there")
        self.assertNotIn("LIVE.hand", hands)


class Leftovers(unittest.TestCase):
    """D5's two leftovers deleted from the code (plan step D6; the owner's observation 140: "Delete both from the code"): the hidden
    shortcut `PORTAL.shell.bar.add()` (with the page's own `add` it called and `PORTAL.chead.win`, asked by it alone) and the format
    ribbon's Size and position and Arrange sections, with their words in the three languages. "A new chart" stays, reached by the
    pencil and the insert bar's Chart; the ribbon keeps Font, Paragraph and Box; the editing screen keeps its Size and position card."""
    GONE = ["bar.add(", "chead.win", "win: win", "astpl"]
    WORDS = ["X, from the left, in inches", "Y, from the top, in inches", "Width in inches", "Height in inches",
             "Format painter: copy this box's format onto the next box clicked", "Copy (Ctrl+C)", "Paste (Ctrl+V)", "Duplicate (Ctrl+D)", "Remove (Delete)"]

    def test_the_shortcut_and_the_two_sections_are_gone(self):
        texts = {n: parts.read(n) for n in ("shell.js", "views/lib/widgets.js", "editor.js")}; texts["shell.js"] = moved.shell(); texts["views/lib/widgets.js"] += parts.read("../../packages/ground-words/src/plot-whether-less-measure.ts") + parts.read("../../packages/ground-counting/src/ledger.ts") + parts.read("views/lib/widgets-ledger-figure-asked-once.js") + parts.read("../../packages/ground-counting/src/columns.ts") + parts.read("views/lib/widgets-columns-lines-added.js") + parts.read("../../packages/ground-counting/src/figures.ts") + parts.read("views/lib/widgets-figures-rules-right.js") + parts.read("../../packages/ground-counting/src/order.ts") + parts.read("views/lib/widgets-order-members-stand.js") + parts.read("views/lib/widgets-plot-whether-less-measure.js") + "".join(parts.read("../../packages/ground-counting/src/" + f + ".ts") + parts.read("views/lib/widgets-" + f + ".js") for f in ("beside-figures-several-measures", "dctl-does-line-pass", "dctl-press-mark", "fillmap-name-matched-country", "goal-borders-change-same", "lines-let-through-sums", "noted-period-over-whether", "tablook-totals-averages-changes", "times-period-line"))
        for n in ("views/home.js", "canvas/objects.js"):
            texts[n] = (TEMPLATES / n).read_text(encoding="utf-8")
        texts["site/index.html"] = __import__("engine.build.split", fromlist=["built"]).built()
        for name, text in texts.items():
            for g in self.GONE:
                self.assertNotIn(g, text, name + " still holds " + g)
        # the format ribbon itself is deleted since plan step OL2 (observation 287): the component's window was the last place that showed it
        self.assertFalse((TEMPLATES / "ribbon.js").exists(), "templates/ribbon.js is deleted from the codebase")
        self.assertNotIn("PORTAL.ribbon", texts["site/index.html"], "the built page holds nothing of the format ribbon")
        self.assertNotIn(".rb-g", (TEMPLATES / "shell.css").read_text(encoding="utf-8"), "the ribbon's styles are deleted")
        self.assertNotIn('add: function () {\n      if (PORTAL.chead', texts["views/lib/widgets.js"], "the page's own add is gone with the shortcut")
        # since plan step OL2 the component's own window is deleted (a text and a picture are changed on the editing screen, in hand)
        self.assertNotIn("function openPart(", texts["views/lib/widgets.js"], "the component's window is deleted from the codebase")
        self.assertNotIn("PORTAL.ribbon(", texts["views/lib/widgets.js"], "nothing of the engine asks the format ribbon")
        self.assertIn('title: "Size and position"', texts["editor.js"], "the editing screen keeps its Size and position card")

    def test_their_words_are_gone_in_the_three_languages(self):
        lang = (TEMPLATES / "shell" / "languages.js").read_text(encoding="utf-8")
        for w in self.WORDS:
            self.assertNotIn('["' + w + '",', lang, "a word of the two leftovers is still translated: " + w)
        for w in ("Size and position", "Arrange", "As the theme has it"):
            self.assertIn('["' + w + '",', lang, "a word still used by the editing screen stays: " + w)


if __name__ == "__main__":
    unittest.main()
