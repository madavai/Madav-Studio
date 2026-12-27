"""The instruction file in parts (step RS1 of docs/plan-restructure.md).

CLAUDE.md is a short root; each area's binding rules stand in short in .claude/rules/<area>.md, with the paths they apply to,
and in full, word for word, in docs/reference/<area>.md. This holds that:
- every non-empty line of the instruction file as it stood before the split (tests/rules/claude-before-rs1.md.gz) is still in
  the root, docs/product.md or exactly one reference file (as many times as it stood there), unless it was retired on purpose:
  a step that rewords or removes such a line writes the old line into tests/rules/retired.txt;
- a rule file's only front matter is `paths:`, each naming something that exists; only the rules that hold everywhere
  (everywhere.md) go without; each rule file names its reference file, which exists;
- every rule file has its row in the root's table; the root stays at or under 150 lines, a rule file under 200;
- the working rules by role are AGENTS.md (step WR1), which the root loads with the line `@AGENTS.md` and which is read together
  with the root; it is the short form of docs/reference/working.md, and stays short itself.
"""
import gzip
import pathlib
import re
import unittest
from collections import Counter

ROOT = pathlib.Path(__file__).resolve().parent.parent
RULES = ROOT / ".claude" / "rules"
REF = ROOT / "docs" / "reference"
LIMIT = 150
RULE_LIMIT = 200
NO_PATHS = {"everywhere.md"}
AGENTS_LIMIT = 120
AGENTS_WIDTH = 200


def lines(text):
    return [l.rstrip("\r") for l in text.split("\n") if l.strip()]


def parts(path):
    """A rule file's paths and its body."""
    text = path.read_text(encoding="utf-8")
    m = re.match(r"---\n(.*?)\n---\n", text, re.S)
    if not m:
        return None, text
    keys = re.findall(r"^(\w[\w-]*):", m.group(1), re.M)
    assert keys == ["paths"], "%s: the only front matter is paths:, not %r" % (path.name, keys)
    paths = re.findall(r'^\s*-\s*"([^"]+)"\s*$', m.group(1), re.M)
    return paths, text[m.end():]


class Rules(unittest.TestCase):
    def setUp(self):
        self.files = sorted(RULES.glob("*.md"))
        self.root = (ROOT / "CLAUDE.md").read_text(encoding="utf-8")
        self.agents = (ROOT / "AGENTS.md").read_text(encoding="utf-8")

    def test_root_is_short(self):
        n = len(self.root.rstrip("\n").split("\n"))
        self.assertLessEqual(n, LIMIT, "CLAUDE.md has %d lines; a rule goes into .claude/rules/<area>.md" % n)

    def test_agents(self):
        self.assertIn("@AGENTS.md", self.root.split("\n"), "CLAUDE.md does not load AGENTS.md")
        rows = self.agents.rstrip("\n").split("\n")
        self.assertLessEqual(len(rows), AGENTS_LIMIT, "AGENTS.md has %d lines" % len(rows))
        long = [l for l in rows if len(l) > AGENTS_WIDTH]
        self.assertFalse(long, "AGENTS.md has lines longer than %d characters: %r" % (AGENTS_WIDTH, long))
        self.assertTrue((REF / "working.md").exists(), "docs/reference/working.md is missing")
        self.assertRegex(self.root, r"(?m)^\|.*`AGENTS\.md`.*`docs/reference/working\.md`", "AGENTS.md has no row in the root's table")

    def test_paths_exist(self):
        self.assertTrue(self.files)
        for f in self.files:
            paths, body = parts(f)
            if f.name not in NO_PATHS:
                self.assertTrue(paths, "%s has no paths: in its front matter" % f.name)
            self.assertIn("`docs/reference/%s`" % f.name, body, "%s does not name its reference file" % f.name)
            self.assertTrue((REF / f.name).exists(), "docs/reference/%s is missing" % f.name)
            n = len(f.read_text(encoding="utf-8").rstrip("\n").split("\n"))
            self.assertLess(n, RULE_LIMIT, "%s has %d lines: its detail goes into docs/reference/" % (f.name, n))
            for p in paths or []:
                self.assertTrue(any(True for _ in ROOT.glob(p)), "%s names %s, which does not exist" % (f.name, p))

    def test_table(self):
        for f in self.files:
            self.assertIn("`.claude/rules/%s`" % f.name, self.root, "%s has no row in the root's table" % f.name)
        for name in re.findall(r"`\.claude/rules/([\w-]+\.md)`", self.root):
            self.assertTrue((RULES / name).exists(), "the root names .claude/rules/%s, which does not exist" % name)

    def test_nothing_lost(self):
        old = Counter(lines(gzip.decompress((ROOT / "tests" / "rules" / "claude-before-rs1.md.gz").read_bytes()).decode("utf-8")))
        root = Counter(lines(self.root))
        root.update(lines(self.agents))
        root.update(lines((ROOT / "docs" / "product.md").read_text(encoding="utf-8")))
        rules = Counter()
        for f in sorted(REF.glob("*.md")):
            rules.update(lines(f.read_text(encoding="utf-8")))
        retired = Counter(lines((ROOT / "tests" / "rules" / "retired.txt").read_text(encoding="utf-8")))
        lost = [l for l, n in old.items() if root[l] + rules[l] + retired[l] < n]
        self.assertFalse(lost, "lines of the old instruction file found nowhere (first ones): %r" % lost[:5])
        twice = [l for l, n in old.items() if rules[l] > n]
        self.assertFalse(twice, "lines of the old instruction file in more than one reference file: %r" % twice[:5])


if __name__ == "__main__":
    unittest.main()
