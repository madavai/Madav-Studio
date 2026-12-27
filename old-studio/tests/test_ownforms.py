"""Shapes by rule, with dials, and the hand-drawn look (plan steps SH6 and SH3 of docs/plan-editor.md, section 17; the owner's
observations 172 and 235: "One shape, endless forms", "Soft shapes, blobs and waves", "A hand-drawn look", "Glass and glow", a
hatched fill "Yes, with the looks").

The pure rules of the canvas, PORTAL.canvas.own, handFx and hand (templates/canvas/ownforms.js). tools/check-ownforms.mjs checks
them in Node. This holds that it passes, that the rules are a part of the canvas, that a shape by rule is drawn, joined and written
by the canvas's one rule each, that the living blocks' Hand-drawn style asks the same rule, and that the screens ask the rules."""
import os
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


class OwnForms(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rules(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-ownforms.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("all passed", run.stdout)

    def test_a_part_of_the_canvas(self):
        self.assertIn("ownforms.js", read("templates", "canvas", "parts.txt"))
        part = read("templates", "canvas", "ownforms.js")
        self.assertIn("G.PORTAL.canvas.own = ", part)
        self.assertIn("G.PORTAL.canvas.handFx = handFx;", part)

    def test_one_rule_each(self):
        objects = read("templates", "canvas", "objects.js")
        self.assertIn('if (ruleHas(k)) { var of = ruleOf(k, w, h, o.av, o.ph); return of ? geom("free", w, h, { fp: of.fp, fq: of.fq, fs: of.fs }) : []; }', objects)
        # the living blocks' Hand-drawn style and a shape's are one filter
        moving = read("templates", "canvas", "moving.js")
        self.assertIn('handFx(B.svg, B.uid + "hw", q.w, q.h)', moving)
        self.assertNotIn("feTurbulence", moving)
        self.assertIn("CV.handFx(svg, hid, q.w, q.h, { unit: 72, amount: f.hw, seed: f.hs || 0 })", read("templates", "shapeart.js"))
        self.assertNotIn("feTurbulence", read("templates", "shapeart.js"))

    def test_the_screens_ask_the_rules(self):
        s = read("templates", "editor", "shapes.js")
        self.assertIn("C.own.dials(st.key)", s)       # the Shapes window's rows
        self.assertIn("C.own.dials(q.p)", s)          # the right bar's card
        self.assertIn("function shwLook(", s)         # one rule of looks for both
        self.assertEqual(s.count('"dkUpDiag"'), 2)    # written once, read once
        deck = read("templates", "deckfile.js")
        self.assertIn("C.own.file(q,", deck)
        self.assertIn("C.hand({ paths:", deck)


if __name__ == "__main__":
    unittest.main()
