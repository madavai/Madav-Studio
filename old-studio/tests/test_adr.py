"""Procedures as skills and decisions a page each (step RS2 of docs/plan-restructure.md).

This holds that:
- every skill is .claude/skills/<name>/SKILL.md with front matter giving `name` (the folder's name) and a `description` that
  says when to use it, and stays under 500 lines (longer material goes in files beside it);
- every decision page docs/adr/<four digits>-<words>.md has its title `# <number>. ...` and its parts in order (Date, Status,
  The owner's words, The decision, What follows), a known status, a number after those kept in docs/plan-editor.md, and its
  row in docs/adr/index.md; no number is used twice.
"""
import pathlib
import re
import unittest

ROOT = pathlib.Path(__file__).resolve().parent.parent
SKILLS = ROOT / ".claude" / "skills"
ADR = ROOT / "docs" / "adr"
SKILL_LIMIT = 500
FIRST_PAGE = 1075   # decisions 1 to 1074 stand in docs/plan-editor.md (docs/adr/index.md)
PARTS = ["Date", "Status", "The owner's words", "The decision", "What follows"]
STATUS = re.compile(r"^(Accepted|Proposed|Replaced by \d{4})$")


class Skills(unittest.TestCase):
    def test_shape(self):
        dirs = sorted(d for d in SKILLS.iterdir() if d.is_dir())
        self.assertTrue(dirs)
        for d in dirs:
            f = d / "SKILL.md"
            self.assertTrue(f.exists(), "%s has no SKILL.md" % d.name)
            text = f.read_text(encoding="utf-8")
            m = re.match(r"---\n(.*?)\n---\n", text, re.S)
            self.assertTrue(m, "%s/SKILL.md has no front matter" % d.name)
            keys = dict(re.findall(r"^(\w[\w-]*):\s*(.*)$", m.group(1), re.M))
            self.assertEqual(keys.get("name"), d.name, "%s/SKILL.md: name must be the folder's name" % d.name)
            desc = keys.get("description", "")
            self.assertTrue(desc, "%s/SKILL.md has no description" % d.name)
            self.assertRegex(desc, r"\b(Use|use)\b", "%s/SKILL.md: the description says when to use it" % d.name)
            n = len(text.rstrip("\n").split("\n"))
            self.assertLess(n, SKILL_LIMIT, "%s/SKILL.md has %d lines: longer material goes in files beside it" % (d.name, n))


class Decisions(unittest.TestCase):
    def test_folder(self):
        for name in ("README.md", "template.md", "index.md"):
            self.assertTrue((ADR / name).exists(), "docs/adr/%s is missing" % name)

    def test_pages(self):
        index = (ADR / "index.md").read_text(encoding="utf-8")
        seen = set()
        for f in sorted(ADR.glob("*.md")):
            if f.name in ("README.md", "template.md", "index.md"):
                continue
            m = re.match(r"(\d{4})-[a-z0-9-]+\.md$", f.name)
            self.assertTrue(m, "docs/adr/%s: a page is <four digits>-<words>.md" % f.name)
            num = int(m.group(1))
            self.assertNotIn(num, seen, "decision %d is used twice" % num)
            seen.add(num)
            self.assertGreaterEqual(num, FIRST_PAGE, "%s: decisions before %d stand in docs/plan-editor.md" % (f.name, FIRST_PAGE))
            text = f.read_text(encoding="utf-8")
            self.assertTrue(text.startswith("# %s. " % m.group(1)), "%s: the title is '# %s. ...'" % (f.name, m.group(1)))
            heads = re.findall(r"^## (.+)$", text, re.M)
            self.assertEqual(heads, PARTS, "%s: its parts, in order, are %r" % (f.name, PARTS))
            body = dict(zip(heads, re.split(r"^## .+$", text, flags=re.M)[1:]))
            for h in PARTS:
                self.assertTrue(body[h].strip(), "%s: '%s' is empty" % (f.name, h))
            self.assertRegex(body["Status"].strip(), STATUS, "%s: unknown status" % f.name)
            self.assertIn("`%s`" % f.name, index, "%s has no row in docs/adr/index.md" % f.name)


if __name__ == "__main__":
    unittest.main()
