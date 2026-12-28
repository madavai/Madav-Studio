# 5540. The walkthrough session reports; fixes go to workers

## Date

22 December 2026

## Status

Accepted

## The owner's words

Chosen: "It reports; fixes go to workers" (what a walkthrough session does with what the full walk finds), and "Yes, in one small
piece" (reword the last places that still say a rule by role for every session).

## The decision

A walkthrough session runs the full walk and reports what it finds to the coordinator, who hands each fix to a worker. With no
coordinator it fixes what it finds itself, and reports to the owner.

## What follows

- `AGENTS.md`, "Which role are you" and "Walkthrough session", says so; nothing else in it changes.
- `full-walk`, its opening and step 5: who fixes, by role (a direct session itself; a coordinator that has the walk run hands each
  fix to a worker). Step 6: a direct session says it is time for a new session; a coordinator hands over by its context window.
- `check-step`, its description and opening, and `.claude/rules/checks.md`, its lines for `merge-and-report` and `full-walk`: when
  the full walk runs, who merges and what is reported, by role.
- `docs/reference/checks.md` holds neither of those two lines, so it stays as it is. It follows 5536 and 5539.
