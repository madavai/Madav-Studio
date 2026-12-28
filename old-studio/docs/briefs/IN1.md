# IN1: days written with a month's name are never read as figures (the worker's brief)

Written 23 December 2026 by the data build's fifth coordinator (`session_01AxkzwaS5fEBkp1SgDSqFz3`). A fault found by FS2b's worker and seen again here on `main`; small, but it gives wrong figures without a word. Read `.claude/rules/ingest.md` with its reference, `CLAUDE.md`, `AGENTS.md` (worker).
Decisions 9534 and 9535. Branch `claude/da-in1`. Section 17's CL9 takes old readers out of `templates/ingest.js` later: merge `main` often.

## What happens today

A column headed "From", "Valid to" or "Eta" whose cells say "1 Jan 2026", "2 Jan 2026" … is kept as a figure, added up: each day is 12026, 22026 …. Under "Order date", "Start", "Due" or "Period" the same words are read as months, and "2026-01-05" and "05/01/2026" are read rightly under every heading.
The cause: `number` (`templates/ingest.js`, through `parts`) takes the letters out of the middle of a cell and joins the digits on both sides, so `colKind` finds figures and no words, and a date is then believed only where the heading says so.

## What is wanted

- **A cell is a figure only where its digits stand together**: letters or words between two groups of digits make it no figure ("1 Jan 2026", "12 of 30", "Week 3 2026", "3 to 5"). A currency, a sign, a unit or a word before or after one figure stays read as today ("EUR 1 200,50", "12 pcs", "1.5e3", "(300)", "1 234").
- **So a column of days is a month, or a second date, whatever its heading**; one of words that hold two numbers groups.
- **The same rule in both readers**: `templates/ingest.js` and `engine/ingest/table.py` (they are changed together), and wherever else a typed cell is read as a figure by the same function.
- **What was brought in before stays as it is kept**; the next file brought to such a source reads the column rightly: say in the report what the reader of the page is told then (the column's kind changed), and whether a chart that added it up says so.

First list what else `number` reads today that this changes, over every untidy test file (`tests/messy.py`) and the sample content: before, after. A case that looks right today and would change is asked of the coordinator, not decided.

## Checks

A check that fails without the fix, in both readers: seven headings by six ways of writing a day (day and month's name in English, French and German, with and without the year's four figures), and the list of cells that must stay figures. `check-parts`, `check-sources`, `check-cells`, all unit tests, tokens, build; the walk's blocks that bring a file in.

## Done when

The pull request from `claude/da-in1` is open, ready, mergeable, the rule written in `.claude/rules/ingest.md` and its reference, reported to the coordinator with the list before and after. No product name of another company in any file. Do not merge.
