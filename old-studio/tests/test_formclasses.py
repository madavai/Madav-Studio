"""No two forms of the engine draw with the same class (plan step SB, observation 148).

The fault: the scatter's wrapper and the scorecard's rows were both `.wg-sc`, so the scorecard's six-column grid in
templates/styles/portal.css laid the scatter's points on one upright line and ran its axis words together. This holds that
a class used inside one form's drawing (a function of templates/views/lib/widgets/forms.js or kpi.js) is used by no other
form, unless it is one of the pieces the forms share on purpose (SHARED: the column family's columns and axis, the ring
family's labels, the body, a hint); and that the scatter (`.wg-xy`) and the scorecard (`.wg-sc`) keep their own names in
the engine, the downloaded file's viewer (templates/viewer.js) and the stylesheet.
"""
import pathlib
import re
import unittest
from collections import defaultdict

ROOT = pathlib.Path(__file__).resolve().parent.parent
W = ROOT / "templates" / "views" / "lib" / "widgets"
CSS = ROOT / "templates" / "styles" / "portal.css"
VIEWER = ROOT / "templates" / "viewer.js"
# the pieces forms share on purpose (`btn` is the house key, observation 370's "All rows"); a new class used by two forms is not added here, it is given its own name
SHARED = {"axis", "btn", "col", "cols", "heat-wrap", "lab", "legend", "list", "muted", "pct", "sg", "sgs", "v", "val", "wg-body",
          "wg-disc", "wg-fig", "wg-hint", "wg-key", "wg-mid", "wg-pt", "wg-round", "wg-spends", "wg-tab",
          "wg-why", "wg-wmk", "wg-zero"}


def forms(path):
    """Each function at the file's first level, its name and its text."""
    out, cur, buf = {}, None, []
    for line in path.read_text(encoding="utf-8").splitlines():
        m = re.match(r"^  function (\w+)\(", line)
        if m:
            if cur:
                out[cur] = "\n".join(buf)
            cur, buf = m.group(1), []
        if cur:
            buf.append(line)
    if cur:
        out[cur] = "\n".join(buf)
    return out


class FormClasses(unittest.TestCase):
    def test_no_class_of_two_forms(self):
        use = defaultdict(set)
        for f in ("forms.js", "kpi.js"):
            for name, text in forms(W / f).items():
                for c in re.findall(r'cls:\s*"([\w-]+)', text):
                    use[c].add(f + ":" + name)
        two = {c: sorted(s) for c, s in use.items() if len(s) > 1 and c not in SHARED}
        self.assertEqual(two, {}, "a class drawn by two forms: give one form its own name (portal.css styles both alike)")

    def test_scatter_and_scorecard_apart(self):
        css = CSS.read_text(encoding="utf-8")
        self.assertIn(".wg-xy{display:grid", css)
        self.assertEqual(len(re.findall(r"(?<![\w-])\.wg-xy\{", css)), 1)
        for path, fn in ((W / "forms.js", "scatter"), (W / "kpi.js", "score")):
            self.assertIn(fn, forms(path))
        self.assertIn('cls: "wg-xy"', forms(W / "forms.js")["scatter"])
        self.assertNotIn('"wg-sc"', forms(W / "forms.js")["scatter"])
        self.assertIn('cls: "wg-sc"', forms(W / "kpi.js")["score"])
        v = VIEWER.read_text(encoding="utf-8")
        self.assertEqual(v.count('el("div", { cls: "wg-xy" }'), 1)
        self.assertNotIn('el("div", { cls: "wg-sc" }', v)


if __name__ == "__main__":
    unittest.main()
