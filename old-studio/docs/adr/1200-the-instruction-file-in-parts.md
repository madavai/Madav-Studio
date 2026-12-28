# 1200. The instruction file in parts

## Date

13 December 2026

## Status

Accepted

## The owner's words

"I want this to be Super Aligned to Anthropic Repo structure best practice recommendation and Madav.ai's application guidelines
and recommendations." (observation 104; the plan's choices for observation 103: "A now, study B first", "Plan now, do at a clean
point")

## The decision

`CLAUDE.md` becomes a short root of at most 150 lines: what the product is (named from `docs/product.md`), the commands, the map
of folders, the owner's working rules and the few rules that hold everywhere. Every other rule moves, word for word, to
`docs/reference/<area>.md`, and stands in short in `.claude/rules/<area>.md`, whose only front matter is `paths:` (the files it
applies to), so an area's rules load only when a file of that area is read or changed. Only the rules that hold everywhere
(`everywhere.md`) go without paths. Built as step RS1 of `docs/plan-restructure.md` (pull request DTCKit/DTCKit#194).

## What follows

- `tests/test_rules.py` holds that no line of the old file was lost (`tests/rules/claude-before-rs1.md.gz`; a line reworded on
  purpose goes into `tests/rules/retired.txt`), that every path named exists, and the lengths: the root at or under 150 lines, a
  rule file under 200.
- A step writes its rules into its area's two files, never into the root; a new area is two new files and a row of the root's table.
- Nothing the app does changed: the built page is byte for byte the same.
- Left: the short rule lines were made by a fixed rule and read as an index; the largest script file still belongs to about ten
  areas until RS7.
