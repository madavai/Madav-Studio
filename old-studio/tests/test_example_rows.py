"""The example's dashboards fill their rows (step FX29, decision 5913): on every tab of every saved view each row's tiles add up to the
twelve columns, so no half of a page stands empty beside a tile. The rows are values, `sample/brenvo/build/rows.json`, laid by
`tools/make-example.py`; read here from the example as it is given to a browser. How to, a catalogue of single tiles,
stands by the same rule since step BU1. And what a note or a text of it says to press is a name of the app's own (step BU1)."""
import gzip
import json
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def example():
    with gzip.open(ROOT / "sample" / "brenvo" / "example.json.gz") as f:
        return json.loads(f.read().decode("utf-8"))


def open_rows(ex, title):
    """The rows of a dashboard that do not fill the twelve columns, each as a sentence."""
    out = []
    key = "page-" + [p["id"] for p in ex["pages"] if p["title"] == title][0]
    for v in (ex["arrangements"].get(key) or {}).get("views") or []:
        tabs = {}
        for it in v["items"]:
            tabs.setdefault(it.get("tab") or "", []).append(it)
        for tab, items in tabs.items():
            lines = [[]]
            for it in items:                                              # laid as the page lays them: the next row where one does not fit
                at, w = it.get("at"), int(it["size"][1:])
                if at:
                    out.append("%s, %s: %s has a place of its own" % (title, tab, it["id"]))
                if sum(x for _, x in lines[-1]) + w > 12:
                    lines.append([])
                lines[-1].append((it["id"], w))
            out += ["%s, %s, %s: %s" % (title, v["name"], tab, row) for row in lines if sum(w for _, w in row) != 12]
    return out


class Rows(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.ex = example()
        cls.plan = json.loads((ROOT / "sample" / "brenvo" / "build" / "rows.json").read_text(encoding="utf-8"))

    def test_every_row_is_full(self):
        for p in self.ex["pages"]:
            with self.subTest(p["title"]):
                self.assertEqual(open_rows(self.ex, p["title"]), [])

    def test_every_width_is_one_the_app_has(self):
        """A width the app does not know is drawn half wide, whatever the row adds up to (`WS` of widgets/model.js)."""
        model = (ROOT / "templates" / "views" / "lib" / "widgets" / "model.js").read_text(encoding="utf-8")
        known = set(re.findall(r'"(w\d+)"', re.search(r"\bWS = \[([^\]]+)\]", model)[1]))
        self.assertIn("w12", known)
        self.assertEqual([], [(title, tab, row) for title, tabs in self.plan.items() for tab, lines in tabs.items() for row in lines if {"w%d" % w for w in row[1::2]} - known])
        self.assertEqual([], [(it["id"], it["size"]) for a in self.ex["arrangements"].values() for v in a["views"] for it in v["items"] if it.get("size") and it["size"] not in known])

    def test_the_plan_names_tiles_that_stand_once(self):
        ids = {p["title"]: "page-" + p["id"] for p in self.ex["pages"]}
        for title, tabs in self.plan.items():
            for v in self.ex["arrangements"][ids[title]]["views"]:
                for tab, lines in tabs.items():
                    want = [i for row in lines for i in row[::2]]
                    self.assertEqual(want, [it["id"] for it in v["items"] if (it.get("tab") or "") == tab], "%s, %s: every tile once, in the plan's order" % (title, tab))

    def test_a_dashboard_made_from_a_template(self):
        for r in self.ex["datasets"].values():
            tiles = ((r["data"].get("tpl") or {}).get("tiles")) or []
            if tiles:
                forms = [(t["form"], t["w"]) for t in tiles]
                self.assertEqual([x for x in forms if x[0] == "figure"] + [("trend", 8)], forms[: forms.index(("trend", 8)) + 1], "its trend stands beside its figure, four and eight wide")

    def test_no_text_tile_is_empty(self):
        bare = ("id", "type", "form", "kind", "m", "sort", "size", "tab", "at", "as0")
        for a in self.ex["arrangements"].values():
            for v in a["views"]:
                for it in v["items"]:
                    self.assertFalse(it.get("form") == "text" and not any(x for k, x in it.items() if k not in bare), it["id"])

    def test_what_a_note_says_to_press_is_in_the_app(self):
        """Each piece of a way ("Edit > Chart > Create a chart") stands as a text of the page's code; the rows of each chart's cards are held
        on the chart itself by the walk ("BU1: a step the example's notes name is the app's")."""
        code = "\n".join(p.read_text(encoding="utf-8") for p in (ROOT / "templates").rglob("*.js") if p.name not in ("languages.js", "helpview.js", "register-descriptions.js"))
        texts = {x for m in re.findall(r'"((?:[^"\\\n]|\\.)*)"|>([^<>"\n]+)<', code) for x in m} | {p["title"] for p in self.ex["pages"]}
        about = re.compile(r"^(?:then |its card |the block's card |Every How starts at )+|(?: on the title's row| on the insert bar| changes it)$")
        prose = re.compile(r"^(?:choose|click|search|point at|nothing chosen|its data source|the basket|the layers icon|.*three dots$)", re.I)
        forms = [x[1] for x in json.loads((ROOT / "tests" / "addchart_cases.json").read_text(encoding="utf-8"))["forms"]]
        ways, miss = 0, []
        for a in self.ex["arrangements"].values():
            for it in (it for v in a["views"] for it in v["items"]):
                for text in [it.get("memo") or ""] + [p.get("t") or "" for p in (it.get("ob") or {}).get("paras") or []]:
                    for way in (s.split(" > ") for s in re.split(r"[.;] ", text) if " > " in s):
                        for i, x in enumerate(way):
                            name = about.sub("", (re.split(r"[:,(.]", x)[0] if i else re.split(r"[:,] ", re.sub(r" \(.*?\)", "", x))[-1]).strip())
                            ways += 1
                            known = name in texts or name + "\u2026" in texts or re.sub(r"\d.*", "", name) in texts or any(y.startswith(name + ", ") for y in texts)
                            if i and name in forms and not way[i - 1].endswith(("Create a chart", "its data source")):
                                miss.append((it["id"], way[i - 1] + " > " + name))      # a form is chosen in Create a chart alone
                            if not known and not prose.match(name):
                                miss.append((it["id"], name))
        self.assertGreater(ways, 500)
        self.assertEqual(sorted(set(miss)), [])


if __name__ == "__main__":
    unittest.main()
