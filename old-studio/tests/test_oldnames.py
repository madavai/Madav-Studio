"""The old names out of the code (step RS4 of docs/plan-restructure.md).

The repository's old short name and the first company's name stand nowhere in the code, the checks, the tools or the documents
that describe the product, except where tests/oldnames_allowed.json says: the record documents, the first company's sample
content (until RS5 and RS6), the repository's own outside names (until RS8) and the one reader of what older browsers kept under
the old names. The folders left out hold the built page, finished history, the data and the icon packages.
"""
import json
import re
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ALLOW = json.loads((ROOT / "tests" / "oldnames_allowed.json").read_text(encoding="utf-8"))
WORDS = ALLOW["words"]
SKIP = ("site/", "docs/history/", "data/", "sources/", "inbox/", "sample/", "assets/icons/")
BAD = re.compile("(?i)" + "|".join(re.escape(w) for w in WORDS))
WHOLE = [p for ps in ALLOW["whole"].values() for p in ps]
ANY = [re.compile(p) for ps in ALLOW["anywhere"].values() for p in ps]
FILES = {f: [re.compile(p) for p in ps] for f, ps in ALLOW["files"].items()}


def tracked():
    out = subprocess.run(["git", "ls-files", ".", "../packages/*/src/*"], cwd=ROOT, capture_output=True, text=True, check=True).stdout.split("\n")
    return [f for f in out if f and not f.startswith(SKIP) and f not in ("tests/oldnames_allowed.json",)]


def whole(f):
    return any(f == p or (p.endswith("/") and f.startswith(p)) for p in WHOLE)


class OldNames(unittest.TestCase):
    def test_no_old_name_outside_the_allow_list(self):
        found = []
        for f in tracked():
            if whole(f):
                continue
            name = f
            for p in ANY:
                name = p.sub(" ", name)
            if BAD.search(name):
                found.append("%s: the file's name" % f)
            try:
                text = (ROOT / f).read_text(encoding="utf-8")
            except (UnicodeDecodeError, FileNotFoundError, IsADirectoryError):
                continue
            for p in FILES.get(f, []) + ANY:
                text = p.sub(" ", text)
            for n, line in enumerate(text.split("\n"), 1):
                m = BAD.search(line)
                if m:
                    found.append("%s:%d: %s" % (f, n, line.strip()[:120]))
        self.assertEqual(found, [], "an old name outside tests/oldnames_allowed.json (name things after Madav Studio):\n"
                         + "\n".join(found[:60]))

    def test_every_entry_is_used(self):
        files = set(tracked())
        for p in WHOLE:
            self.assertTrue(any(f == p or (p.endswith("/") and f.startswith(p)) for f in files), "no file %s: take it out of the list" % p)
        texts = {}
        for f in files:
            try:
                texts[f] = (ROOT / f).read_text(encoding="utf-8")
            except (UnicodeDecodeError, FileNotFoundError, IsADirectoryError):
                texts[f] = ""
        for f, pats in FILES.items():
            self.assertIn(f, files, "no file %s: take it out of the list" % f)
            for p in pats:
                self.assertRegex(texts[f], p, "%s no longer holds %s: take it out of the list" % (f, p.pattern))
        every = "\n".join(list(texts.values()) + list(files))
        for p in ANY:
            self.assertRegex(every, p, "nothing holds %s any more: take it out of the list" % p.pattern)


if __name__ == "__main__":
    unittest.main()
