# 5536. The working rules by role

## Date

22 December 2026

## Status

Accepted

## The owner's words

"Sometimes I'm lost and tired telling the agents to follow certain guidelines and structures." "I don't want to tell this to every
session. It should be part of the template itself." (22 December 2026; the six answers by role are in `docs/briefs/WR.md`.) On the
slides rule: "Put the slides rule as one line in CLAUDE.md, not in the rule file."

## The decision

The working rules are one file, `AGENTS.md` at the root, by role: direct session, coordinator, worker, capture session, walkthrough
session. Its text is the owner's approved text, word for word. `CLAUDE.md` loads it with the line `@AGENTS.md` and keeps only this
project's settings. Handing over is the skill `handoff`.

## What follows

- Merging is by role: a direct session on the owner's word, a coordinator after its own review without waiting, a worker never
  (`.claude/rules/checks.md`, the skill `merge-and-report`). This replaces "push and merge every finished build, without being asked".
- 5537: the section it replaces in `CLAUDE.md` stands word for word in `docs/reference/working.md`; `AGENTS.md` is that area's short
  form, so there is no rule file of that name, and `tests/test_rules.py` holds it.
- 5538: the guard holds the line `@AGENTS.md`, at most 120 lines and at most 200 characters a line, never that `AGENTS.md` equals the
  brief's copy: the rulebook may change later by the owner's word.
- No line is written for a round in another account: none runs now (the owner, the same day).
- A session already running reads the new text at its next start or compaction.
