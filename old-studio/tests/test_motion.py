"""The motion engine: a driver, a mapping, a follower; a thing's Motion card; controllers on the insert bar (plan step L1 of
docs/plan-editor.md, section 17; the owner's observations 97 and 141).

What a thing's motion and a controller are as values and how they are cleaned, the mapping (a driver's place to a follower's value,
the easing curves as numbers) and the presentation file's twin (the finished state, and what is said) are pure rules in
templates/motion.js (PORTAL.motion), naming no screen; tools/check-motion.mjs checks them in Node. This holds that it passes, that the
rules stay pure and stand outside the app's marks (a downloaded file plays them), that the canvas, the live drawing, the editing screen
and the presentation file ask the one rule, that a figure that counts shares the home's counting rule, and that a dashboard's editing
screen is offered neither a controller nor a Motion card."""
import os
import re
import shutil
import subprocess
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(*p):
    with open(os.path.join(ROOT, *p), encoding="utf-8") as f:
        return f.read()


class Motion(unittest.TestCase):
    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_the_rules_are_values(self):
        run = subprocess.run(["node", os.path.join(ROOT, "tools", "check-motion.mjs")], capture_output=True, text=True, cwd=ROOT)
        self.assertEqual(run.returncode, 0, run.stdout + run.stderr)
        self.assertIn("All checks passed", run.stdout)

    def test_the_rules_name_no_screen_and_no_clock(self):
        src = read("templates", "motion.js")
        for word in ("document.", "querySelector", "localStorage", "addEventListener", "requestAnimationFrame", "setTimeout", "setInterval", "Date.now", "performance.", "Math.random", "matchMedia", "innerHTML"):
            self.assertNotIn(word, src, word)

    def test_a_downloaded_file_carries_the_rules(self):
        # a part of its own before the canvas, outside the app's marks; the live drawing's part stands before the app's marks of the canvas
        self.assertRegex(read("templates", "shell.html"), r'<script id="shell-motion" data-part>\s*/\*@include motion\.js\*/\s*</script>\s*(?:<script id="shell-cut\w+" data-part>\s*/\*@include [\w-]+\.js\*/\s*</script>\s*)*<script id="shell-canvas" data-part>')
        self.assertNotIn("/*app<*/", read("templates", "motion.js"))
        parts = [l.strip() for l in read("templates", "canvas", "parts.txt").splitlines() if l.strip() and not l.startswith("#")]
        self.assertLess(parts.index("moving.js"), parts.index("guides.js"))      # guides.js opens the app's marks at its end
        self.assertNotIn("/*app<*/", read("templates", "canvas", "moving.js"))
        self.assertIn("/*app<*/", read("templates", "canvas", "guides.js"))

    def test_one_rule_asked_everywhere(self):
        objects, moving, slide = read("templates", "canvas", "objects.js"), read("templates", "canvas", "moving.js"), read("templates", "views", "lib", "slide.js")
        self.assertIn("MO.clean(o.mo, k)", objects)                  # the canvas keeps what the engine's cleaner lets through
        self.assertIn("MC.ctl(o)", objects)
        self.assertIn("G.PORTAL.motion.held(out)", objects)
        self.assertIn("M.state(things, drive", moving)               # the live drawing lays the rule's answer
        self.assertIn("M.wear(q,", moving)
        self.assertIn("PORTAL.canvas.mover(", slide)                 # a slide read or presented plays it
        self.assertIn("MO.twin(list", slide)                         # a file that plays nothing: the finished state
        self.assertIn("MOT.twin(list", read("templates", "deckfile.js"))      # the presentation file asks the rule, never decides itself
        self.assertIn("r.moves", read("templates", "present", "export.js"))  # and it is said
        editor = read("templates", "editor", "motion.js")
        for rule in ("MO.preset(q)", "MO.clean(m, q.k)", "MO.more(q, m)", "MO.dflt(p, q", "MO.ctl(", "MO.held(objs)", "MO.curve(name"):
            self.assertIn(rule, editor, rule)

    def test_a_figure_counts_by_the_homes_rule(self):
        src = read("templates", "motion.js")
        self.assertIn("H.count(text)", src)
        self.assertIn("H.write(c,", src)
        self.assertNotRegex(src, r"toFixed\(c\.dec\)")               # never a second counting rule
        self.assertIn("write: write", read("templates", "homeplan.js"))

    def test_steps_and_clicks_are_untouched(self):
        objects = read("templates", "canvas", "objects.js")
        self.assertIn("if (ON_K[k]) { var oc = onOf(o.on); if (oc) q.on = oc; }", objects)
        self.assertIn('if (k !== "steps" && Array.isArray(o.shows))', objects)

    def test_where_it_is_allowed(self):
        # where a capability is allowed is the core engine's one table (templates/register.json, `core`; plan step OL0). Motion is on
        # on dashboards since plan step OL-3 (a tile follows a driver); the Controller's row holds a slide's and a dashboard's rail
        # since plan step CT1 (a controller tile)
        import json
        rows = dict((r["id"], r) for r in json.loads(read("..", "packages", "ground-switchboard", "src", "register-table.json"))["core"]["rows"])
        self.assertEqual(rows["ctl"]["at"], ["slide", "dash"])
        self.assertEqual(rows["ctl"]["dashboards"], "on")
        self.assertEqual(rows["motion"]["dashboards"], "on")
        self.assertEqual(rows["when"]["dashboards"], "on")
        editor = read("templates", "editor", "motion.js")
        self.assertIn('function ownSlide() { return E.mode === "slide" && !E.dk && !E.hero; }', editor)      # never the home's band, a designed page as a cover is (observation 458)
        self.assertIn('function moCan(q) { return coreOn("motion") && moFits(q); }', editor)
        self.assertIn('function ctlCan() { return !!MO && coreOn("ctl") && (ownSlide() || tileHome()); }', editor)
        # what may follow asks what the thing is (a tile handed as a thing), never the surface
        fits = editor.split("function moFits")[1].split("function ctls")[0]
        self.assertNotIn("E.dash", fits)
        self.assertIn("q.tile || ownSlide()", fits)
        # one Motion card and one When … then card: a tile's are the slide's own makers, never a second card
        whole = "".join(read("templates", "editor", f) for f in sorted(os.listdir(os.path.join(ROOT, "templates", "editor"))) if f.endswith(".js")) + read("templates", "editor-tabletools-formula-typed-said.js")
        self.assertEqual(whole.count("function motionSec("), 1)
        self.assertEqual(whole.count("function clickSec("), 1)
        panel = read("templates", "editor", "dashpanel.js")
        self.assertIn("motionSec(q)", panel)
        self.assertIn("clickSec(q)", panel)
        for f in ("dash.js", "dashpanel.js", "dashtable.js"):
            self.assertNotIn("ctlOwn", read("templates", "editor", f), f)
        self.assertIn('ctl: { where: ["slide"]', read("templates", "canvas", "model.js"))
        # a tile's values pass the engines' own cleaners (PORTAL.dmove), and the page moves its tiles by the canvas's one mover
        self.assertIn("PORTAL.dmove.clean(", read("templates", "views", "lib", "widgets", "lines.js"))
        kpi = read("templates", "views", "lib", "widgets", "kpi.js")
        self.assertIn("CV.mover({", kpi)
        self.assertNotIn("requestAnimationFrame", kpi.split("function movePaint")[1].split("// ---- connectors between tiles")[0])

    def test_new_words_speak_french_and_spanish(self):
        lang = read("templates", "shell", "languages.js")
        for w in ("Controller", "Slider", "Dial", "Play bar", "Chips", "Motion", "Driven by", "Add what follows", "Moves", "Spring", "Steady", "Counts", "Lit member", "Steps through", "A chart's months"):
            self.assertRegex(lang, r'\["' + re.escape(w) + r'", "[^"]+", "[^"]+"\]', w)


if __name__ == "__main__":
    unittest.main()
