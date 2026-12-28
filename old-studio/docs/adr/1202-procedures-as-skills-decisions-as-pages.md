# 1202. Procedures as skills, and a decision a page

## Date

13 December 2026

## Status

Accepted

## The owner's words

"I want this to be Super Aligned to Anthropic Repo structure best practice recommendation and Madav.ai's application guidelines
and recommendations." (observation 104; step RS2 of `docs/plan-restructure.md`, run under observation 105)

## The decision

- **A procedure is a skill**: `.claude/skills/<name>/SKILL.md`, with front matter `name` (the folder's name) and a `description`
  that says when to use it, the body under 500 lines, longer material in files beside it. Beside `add-section`, `publish` and
  `refresh-data` (already in that shape), four are written from what `CLAUDE.md`, the rules and `docs/handoff.md` already said:
  `capture-observation`, `check-step`, `merge-and-report` and `full-walk`. The rules that asked for those procedures stay, and name
  the skill.
- **A decision is one page** in `docs/adr/`: number, title, date, status, the owner's words, the decision, what follows
  (`docs/adr/README.md`, `docs/adr/template.md`). Decisions 1 to 1074 stay where they were written, in `docs/plan-editor.md`;
  `docs/adr/index.md` says where each range stands. Numbers run on from the plan's in one sequence. The restructuring holds a block
  of twenty numbers, 1200 to 1219, given by the editor coordinator on 13 December 2026 (its
  round numbers from 1075 on and skips the block).

## What follows

- `tests/test_adr.py` holds the shape: each skill's front matter and length, each page's parts, status, number and index row.
- Nothing the app does changed: the built page is byte for byte the same; no code of the app was touched.
- `docs/plan-editor.md`, `docs/observations.md`, `docs/handoff.md` and the handovers were not changed: other sessions write them.
  Their decisions after 1074 are added to the index when their ranges are known.
