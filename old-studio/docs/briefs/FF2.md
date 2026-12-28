# FF2: a word merged over several rows counts for each of them (D102)

Written 26 December 2026 by the sixteenth coordinator (`session_01R7sWUMg147bMuMW9Tt6Awj`; look at the line "Coordinator" of `docs/handoff.md` on `main` before each report), on the owner's yes of that day (observation 556). You are the **worker** of this one step (`AGENTS.md`: "Everyone" and "Worker"). The owner sees your session and reads none of it.

**Read**: `AGENTS.md`, `CLAUDE.md`, `docs/handoff.md`; `docs/briefs/dive/done.md` whole; `docs/briefs/REVIEW.md`; `.claude/rules/ingest.md`, `.claude/rules/data-sheet.md`, `.claude/rules/filters.md` with their references; `docs/history/check-points-1-2026-12-26.md`, "The last word", D102 (the steps to see it); D102 in `tests/points.json`.

## What is wrong today
Region, Product, Sales; North merged over three rows (Pens 100, Ink 200, Pads 300), South over two (Pens 10, Ink 20), East 1. A chart by region says Not given 520, North 100, South 10, East 1.

## Done when
- The chart says North 600, South 30, East 1, no Not given; so do a filter, a pivot, a table of figures, the small charts, a slide's chart, the downloaded page and the presentation. A filter on North keeps three rows, on the sheet too.
- The sheet looks as in the file: North stands once, over its three rows; the downloaded workbook keeps the merge.
- **A figure merged over several rows is counted once, never once a row**: a bonus of 500 over three rows is 500 in every total. What decides is whether the column is a name or a figure, by the one rule for a column's kind; a day merged over rows counts for each, as a name does.
- A row whose region is truly empty, with no merge over it, stays "Not given".
- A formula reads a covered cell as empty, as the file's own program does: no answer of a workbook changes (the coordinator compares the owner's workbook).

## Take care
A merge across columns, or over rows and columns; a merged title over the list and a merged heading; a merge that reaches past the last row; a sort (FL2: sort by several, own order), a row typed, moved, deleted or put in inside a merge, Undo; a newer file with other merges; a source kept from before, which does not know its merges: what it says until the next file, and whether that is said; a web page's rowspan; 250,000 rows. Name your rule on one page of cases before you build and send it.

## How you work
- Branch `claude/step-ff2` from `main`, on nothing that is not on `main`. Decisions 10198, no other number. Two other small steps run beside yours (FF1: which line holds the names; FF3: the line under a chart by quarter): a line in a file of theirs is asked for through the coordinator.
- Say the step back first, in at most ten lines: the rule you will build in one sentence, the answers worked out beforehand, what is unclear. Then carry on with what waits for no answer.
- **A check that was there before you is never changed by you** (observation 552): where it goes red, name it in the pull request under a heading of its own; your reviewer decides.
- A draft pull request from the first push, with "Where this stands". Before "ready": `main` taken in; the ten things of `done.md`, point 11; the press or check of your step, red on `main`; the walk's blocks and unit tests of what you touched, side by side, never the whole suite nor the full walk; the rule in full in its reference file and in one line in its rule file; Help in three languages where a person can do or see something new.
- A fault outside the step is named to the coordinator in one line and left alone: no new points (observation 545). `docs/points.md` stays as `main` has it. No real name of any file of the owner's anywhere.
- Report in at most ten lines, what is broken, unfinished or not checked first.
Yours: the reading of merged cells in `templates/ingest.js`, and the one place where a row's value is asked for a chart, a filter or a group. FF1 changes the finding of the names in the same file: other functions.
