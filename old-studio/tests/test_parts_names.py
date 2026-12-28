"""No two parts of the editing screen declare the same function, and no app-only part opens inside another (step WK1).

templates/editor/ is one script cut into parts (parts.txt; engine/parts.py joins them as they are), so a function declared
in two parts is one name: the later silently replaces the earlier. L3's looks.js once declared `lkPut`, which replaced the
linked chart's own in drawing.js, and "The table · Hidden" stopped hiding the table. A part names its functions its own way.
"""
import collections
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


class PartsNames(unittest.TestCase):
    def test_editor_functions_are_declared_once(self):
        d = ROOT / "templates" / "editor"
        parts = [l.strip() for l in (d / "parts.txt").read_text(encoding="utf-8").split("\n") if l.strip() and not l.startswith("#")]
        seen = collections.defaultdict(list)
        for p in parts:
            for m in re.finditer(r"^    function ([\w$]+)\s*\(", (d / p).read_text(encoding="utf-8"), re.M):
                seen[m.group(1)].append(p)
        twice = dict((k, v) for k, v in seen.items() if len(v) > 1)
        self.assertEqual(twice, {}, "a function of the editing screen declared in more than one part (the later replaces the earlier)")


    def test_shell_names_are_declared_once(self):
        # templates/shell/ is one script in parts too: a top-level `var` named as another part's function replaces that function when
        # its part runs (BX5's page slide once named a flag `pgQuiet`, the name of the function that makes a page from a file)
        d = ROOT / "templates" / "shell"
        parts = [l.strip() for l in (d / "parts.txt").read_text(encoding="utf-8").split("\n") if l.strip() and not l.startswith("#")]
        fns, vrs = collections.defaultdict(list), collections.defaultdict(list)
        for p in parts:
            t = (d / p).read_text(encoding="utf-8")
            for m in re.finditer(r"^  function ([\w$]+)\s*\(", t, re.M):
                fns[m.group(1)].append(p)
            for m in re.finditer(r"^  var ([^;\n]*)", t, re.M):
                depth, cur, names = 0, "", []
                for ch in m.group(1):
                    depth += (ch in "([{") - (ch in ")]}")
                    if ch == "," and depth == 0:
                        names.append(cur)
                        cur = ""
                    else:
                        cur += ch
                for n in names + [cur]:
                    w = re.match(r"\s*([\w$]+)", n)
                    if w:
                        vrs[w.group(1)].append(p)
        twice = dict((k, v) for k, v in fns.items() if len(v) > 1)
        both = dict((k, (fns[k], v)) for k, v in vrs.items() if k in fns)
        self.assertEqual((twice, both), ({}, {}), "a name of the shell declared as a function twice, or as a function and a var (the later replaces the earlier)")

    def test_app_only_parts_never_nest(self):
        # a file of the portal leaves out what stands between /*app<*/ and the next /*>app*/ (templates/shell/views.js); a pair opened
        # inside another closes it early, and the rest of the app-only code lands in the file (LB-B's quickTools once broke every file)
        bad = []
        for f in sorted((ROOT / "templates").rglob("*.js")):
            if (f.parent / "parts.txt").exists():
                continue
            bad += self._nest(f.read_text(encoding="utf-8"), str(f.relative_to(ROOT)))
        for pt in sorted((ROOT / "templates").rglob("parts.txt")):
            names = [l.strip() for l in pt.read_text(encoding="utf-8").split("\n") if l.strip() and not l.startswith("#")]
            bad += self._nest("".join((pt.parent / n).read_text(encoding="utf-8") for n in names), str(pt.parent.relative_to(ROOT)))
        self.assertEqual(bad, [], "an app-only part opened inside another, or left open")

    def _nest(self, text, where):
        depth, out = 0, []
        for m in re.finditer(r"/\*app<\*/|/\*>app\*/", text):
            depth += 1 if m.group() == "/*app<*/" else -1
            if depth not in (0, 1):
                out.append("%s: at %d" % (where, text[:m.start()].count("\n") + 1))
        if depth:
            out.append("%s: left open" % where)
        return out


if __name__ == "__main__":
    unittest.main()
