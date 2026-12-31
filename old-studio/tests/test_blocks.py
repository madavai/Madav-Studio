"""Living blocks: a gallery on the insert bar, filled from data as a chart is (plan step L4 of docs/plan-editor.md, section 17; the
owner's observation 97).

A block as values (its kind, where its figures come from and their description, its own options), the figures it is given and what
each of the six draws at a moment are pure rules in templates/blocks.js (PORTAL.blocks), naming no screen; a block's time is the
motion engine's (the follower "Plays"). tools/check-blocks.mjs checks them in Node. This holds that it passes, that the rules stay
pure and travel in a downloaded file, and that the canvas, the drawing, the engine, the editing screen and the presentation file ask
the one rule."""
import json
import os
import re
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


class Blocks(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rules_are_values(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-blocks.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)

    def test_pure_and_carried_in_a_file(self):
        src = read("templates", "blocks.js")
        moved = "".join(read("..", "packages", "ground-counting", "src", f) for f in ("blocks-figures.ts", "blocks-forecast-outlier.ts", "blocks-records-pace-stock.ts", "blocks-budget-burn-down.ts"))
        code = re.sub(r"^\s*//.*$", "", src + moved, flags=re.M)
        for word in ("document", "window.", "Date.now", "performance", "setTimeout", "requestAnimationFrame", "querySelector", "cubic-bezier"):
            self.assertNotIn(word, code, word)
        self.assertNotIn("/*app<*/", src)
        self.assertRegex(read("templates", "shell.html"), r'<script id="shell-blocks" data-part>\s*/\*@include blocks\.js\*/\s*</script>')

    def test_no_second_animation_engine(self):
        # a block's time and easing are L1's: it follows a driver by the follower "Plays", and eases by the motion engine's curve
        src = read("templates", "blocks.js")
        self.assertIn('M.ease("soft", k)', src)
        self.assertIn('f: [{ p: "play" }]', src)
        self.assertNotIn("cubic-bezier", src)
        motion = read("templates", "motion.js")
        self.assertIn('blk: ["x", "y", "fade", "play", "side", "top"]', motion)
        self.assertIn('if (p === "play") { st.play =', motion)

    def test_one_rule_asked_everywhere(self):
        objects = read("templates", "canvas", "objects.js")
        self.assertIn("BL.own(o)", objects)
        self.assertIn("blk: { where: [\"slide\"]", read("templates", "canvas", "model.js"))
        moving = read("templates", "canvas", "moving.js")
        for ask in ("BL.figs(e.figs(", "BL.marks(q, B.F, t)", "BL.read(q, B.F, t)", "BLK.loops(q.bk, q)", "st.play"):
            self.assertIn(ask, moving)
        self.assertIn("blkDraw(n, q, blkFigs(q, o.lenses || null), blkTones(P, dark, q.c1))", read("templates", "canvas", "renderer.js"))
        # the figures are the engine's: read as a chart on a slide is, under the description's own filters and the slide's view
        reading = read("templates", "views", "lib", "widgets", "reading.js")
        self.assertIn("figs: function (it, L) {", reading)
        self.assertIn("LENS = L || lensMake();", reading)
        self.assertIn("BLT.twin(list, { palette: P, figs: bfg, frames:", read("templates", "deckfile.js"))
        editor = read("templates", "editor", "blocks.js")
        for ask in ("BLK.wish(bk, A)", "P.farNew(wgRoot()", "C.blkDraw(", "BLK.pair(x, F)"):
            self.assertIn(ask, editor)
        # its cards stand in the one table and are made by the one builder (plan step OL1): When … then and Motion are the table's
        self.assertIn('[blkCard()].concat(blkFigCards(), blkDesign(), tileLookSecs(q)', read("templates", "editor", "pane.js"))
        self.assertNotIn("function blkSecs", editor)
        self.assertIn("blocks.js", read("templates", "editor", "parts.txt"))
        # the chip stands on a slide's bar alone, and its gallery is the app's one chooser
        # since plan step OL0 the rail's chips and their order are the core engine's one table (templates/register.json, `core`)
        rail = sorted((r for r in json.loads(read("..", "packages", "ground-switchboard", "src", "register-table.json"))["core"]["rows"] if r.get("rail")), key=lambda r: r["rail"])
        self.assertEqual([r["tool"] for r in rail if "slide" in r["at"]], ["text", "shape", "table", "chart", "blk", "steps", "ctl", "pic", "icon", "logo", "hand"])      # the Hand since observation 344
        self.assertIn("C.rail(kindOf(kind), sw)", read("templates", "views", "lib", "widgets", "inserts.js"))
        # step L5: the six more stand in the same gallery, the same card and the same drawing (an icon of the one picker)
        self.assertIn('"wheel", "funnel", "tree", "icons", "rings", "thermo", "bridge"', read("templates", "views", "lib", "widgets", "inserts.js"))
        for ask in ('key: "bk.st"', 'key: "bk.ly"', 'key: "bk.ic"', 'key: "bk.per"', "P.icons.open("):
            self.assertIn(ask, editor)
        self.assertIn("I.drawn(m.nm)", moving)
        self.assertIn("row.w = num(q1.v1[k])", reading)
        self.assertIn('P.chooser.open({ id: "ed-blk-win"', editor)

    def test_words_in_three_languages(self):
        words = read("templates", "shell", "languages.js")
        for w in ("Living blocks", "Racing bars", "Counting figure and gauge", "Before and after", "A timeline that plays", "A map that breathes", "Place the block", "Sample figures",
                  # step L5: process and cycle, tree and organisation chart, pictograms and progress; their rows
                  "A wheel of stages", "A funnel that fills", "A tree that unfolds", "Icons that fill", "Progress rings", "A thermometer", "Stages", "Org chart", "Each icon"):
            self.assertRegex(words, r'\["' + re.escape(w) + r'", "[^"]+", "[^"]+"\]', w)


if __name__ == "__main__":
    unittest.main()
