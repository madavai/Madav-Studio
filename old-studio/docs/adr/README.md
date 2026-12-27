# Decisions, one page each

From 13 December 2026 (step RS2 of `docs/plan-restructure.md`), a decision is one page in this folder. The decisions taken before
stay where they are, in `docs/plan-editor.md`; `index.md` says where each range stands. Numbers run on from the plan's: one
sequence for the whole repository, never reused.

## The form

A page is `docs/adr/<number>-<a-few-words>.md`, the number written with four digits (`1200-...`). Start from `template.md`. Its parts,
in this order, each a heading of its own (`tests/test_adr.py` holds them):

- **The title**: `# <number>. <what was decided, in a few words>`.
- **Date**: the day it was decided.
- **Status**: `Accepted`, `Proposed` (taken with the recommended option, waiting for the owner), or `Replaced by <number>`.
- **The owner's words**: what the owner said or chose, quoted, with the observation's number; "none" only for a decision a
  session took within a rule the owner set, naming that rule.
- **The decision**: what was decided, in plain words.
- **What follows**: what changes because of it, what it leaves, and what it replaces.

A decision is never edited to say something else: a new page replaces it, and the old page's status says so. Who numbers: a session
takes the next free number from the coordinator of its round; a coordinator may hold a block of numbers for its own pages
(`index.md` lists the blocks).
