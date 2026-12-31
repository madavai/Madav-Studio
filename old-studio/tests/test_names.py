"""No product name of another company in the code, the checks or the documents (round step R20, observation 51).

The only places one may stand are listed in tests/names_allowed.json: sentences the app shows that say what kind of
file it reads or writes, a font's family name, and the file format's own technical names. Anything else fails here.
"""
import json
import re
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ALLOW = json.loads((ROOT / "tests" / "names_allowed.json").read_text(encoding="utf-8"))
QUOTED = ALLOW.get("quoted") or {"in": [], "sentences": []}
SKIP = ("site/", "data/", "sources/", "assets/")
# the brand names (any case for the three that are never ordinary words), and the old names of things
BAD = re.compile(r"(?i:\b(?:" + "|".join(ALLOW["brands"]) + r")\b)|\bOffice's|\b(?:as|like|than|in) Office\b|Office-style|\bWord's\b"
                 r"|\bPORTAL\.pptx\b|\bpptx\.js\b|check-pptx|test_pptx|shell-pptx|\bppt[A-Z]\w*|\b[a-z]\w*Ppt\b|\bNO_PPT\b|NOT_PPTX")


def tracked():
    out = subprocess.run(["git", "ls-files", ".", "../packages/*/src/*"], cwd=ROOT, capture_output=True, text=True, check=True).stdout.split("\n")
    return [f for f in out if f and not f.startswith(SKIP)]


class Names(unittest.TestCase):
    def test_no_brand_name_outside_the_allow_list(self):
        keep = sorted(ALLOW["screen"] + ALLOW["names"], key=len, reverse=True)
        pats = [re.compile(p) for p in ALLOW["patterns"]]
        found = []
        for f in tracked():
            if f in ("tests/names_allowed.json", "tests/test_names.py"):
                continue
            try:
                text = (ROOT / f).read_text(encoding="utf-8")
            except (UnicodeDecodeError, FileNotFoundError, IsADirectoryError):
                continue
            if text.startswith("// Made by tools/bridge.mjs"):      # made from a part, whose own file is read above
                continue
            for p in pats:
                text = p.sub(" ", text)
            for k in keep:
                text = text.replace(k, " ")
            if f.startswith(tuple(QUOTED["in"])):           # words the app no longer shows, quoted in the history (step WK1)
                for k in QUOTED["sentences"]:
                    text = text.replace(k, " ")
            for n, line in enumerate(text.split("\n"), 1):
                m = BAD.search(line)
                if m:
                    found.append("%s:%d: %s" % (f, n, m.group(0)))
        self.assertEqual(found, [], "a brand name outside tests/names_allowed.json:\n" + "\n".join(found[:60]))

    def test_every_allowed_sentence_is_used(self):
        files = subprocess.run(["git", "ls-files", "templates", "engine", "functions", "data", "../packages/*/src/*"], cwd=ROOT, capture_output=True,
                               text=True, check=True).stdout.split()
        src = "".join((ROOT / f).read_text(encoding="utf-8", errors="replace") for f in files)
        unused = [s for s in ALLOW["screen"] + ALLOW["names"] if s not in src]
        self.assertEqual(unused, [], "an allowed sentence no longer used: take it out of the list")
        docs = "".join((ROOT / f).read_text(encoding="utf-8", errors="replace") for f in tracked() if f.startswith(tuple(QUOTED["in"])))
        self.assertEqual([s for s in QUOTED["sentences"] if s not in docs], [], "a quoted sentence no longer quoted: take it out of the list")
        self.assertEqual([s for s in QUOTED["sentences"] if s in src], [], "a sentence only quoted in documents is in the app again")


if __name__ == "__main__":
    unittest.main()
