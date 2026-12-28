# 5539. Three skills say it by role

## Date

22 December 2026

## Status

Accepted

## The owner's words

Chosen: "Both" (work by the rulebook, and reword the three skills so that each says what the rulebook says for each role).

## The decision

The skills `merge-and-report`, `capture-observation` and `full-walk` say for each role what `AGENTS.md` says for it. Where they read
for a direct session only, they now name the direct session, the coordinator, the walkthrough session and the worker.

## What follows

- `merge-and-report`, steps 5 and 7: the complete list after every merge and the next steps as a selectable prompt are a direct
  session's; a coordinator gives one short summary after each merge, the complete list when a section or round closes, and hands
  over by its context window (60% and 70%, the skill `handoff`); a worker uses neither step.
- `capture-observation`, step 6: one observation at a time holds while capturing; after "start building" a direct session builds
  them one at a time, a coordinator in parallel where files do not meet.
- `full-walk`, its description, title and opening: who runs it and when, by role. Its steps stay as they were.
- `AGENTS.md` is not changed. It follows 5536.
