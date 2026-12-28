# R-Form-3: very large figures, empty cells, a shorter newer file (F462, F625, F688)

Written 27 December 2026 by the twentieth coordinator (`session_01R7sWUNcfQnxQy7o6wDPWsC`; look at the line "Coordinator" of `docs/handoff.md` on `main` before each report), on the owner's approval of the plan (observations 582, 587). You are the **worker** of this one step (`AGENTS.md`: "Everyone" and "Worker"). The owner sees your session and reads none of it.

**Read**: `AGENTS.md`, `CLAUDE.md`, `docs/handoff.md`; `docs/briefs/dive/done.md` whole; `docs/briefs/REVIEW.md` and `ALONE.md`; the points in `tests/points.json`; `.claude/rules/data-formula.md` and `data-sheet.md` with their reference files (how a range is read, #REF!, addresses in another source). It starts once R-Form-2 is on `main`.

## What is wrong today
1. **F462**: a figure of 1e15 or more in a column of one's own gets no value, and nothing says so.
2. **F625**: `=COUNTBLANK(A2:B9)` typed on a table of five rows shows 0, while another function over the same cells says #REF!.
3. **F688**: a formula that reads an address in another source (`=Rev!A2:A40`) says #REF! for good after a newer file that is shorter, though those rows still stand.

**Press each first.** What is right on `main` by now gets its press and nothing else.

## Done when
- **F462**: the figure is right as far as a figure of a computer can be (up to 9,007,199,254,740,991 to the unit, above that to its first fifteen digits, as the usual spreadsheet has it), in the cell, the total, a tile and the downloads; where it cannot be, the cell says why in words, never empty. The same for a very small one and one below zero.
- **F625**: one rule for every function over cells the table does not have, on a sheet, a slide's table and a dashboard's. Recommended: as the other functions do today; say in the first message what each of COUNT, COUNTA, COUNTBLANK, SUM, AVERAGE, COUNTIF does on `main` with rows past the end and columns past the edge, and what a workbook's own formula of that kind says after it came in (it must not turn wrong: a file's `=COUNTBLANK(A2:A100)` over 5 rows says 95 there).
- **F688**: after a newer file with fewer rows the formula reads the rows that stand and says #REF! only for those that are gone: for a range the part that stands; for one cell that is gone #REF!, and its figure again when a longer file brings the row back. Over a Save, a reload, Undo of the file, an earlier version, and in the downloaded workbook.
- A formula that is right on `main` keeps its answer to the last digit.

Not this step: dates and hours in formulas (R-Rare-F).

## The proof, made for good
Seven steps of this round went back two to five times, each time for a fault one act beside the point. So: ONE rule in one sentence before the first line of code; and a proof that **counts through** every short order of acts (up to three) on a handful of small sheets, each beside the plain answer worked out from the rows, and beside `main` wherever nobody touched what this step is for. About a minute in the suite, the longer part once by hand. Red on `main` for the points, green on your head.

## How you work
- Branch `claude/step-r-form-3` from `main`, on nothing that is not on `main`. Decisions 10265 to 10267, no other number. Other small steps run beside yours (`docs/handoff.md`, "The sessions that run"): each brief names its functions; a line in a function of theirs is asked for through the coordinator. Your first message says which lines you take.
- Say the step back first, in at most ten lines: the rule you will build in one sentence, the answers worked out beforehand, what is unclear. Then carry on with what waits for no answer.
- **Hold every rule against what `main` does right today before you build it.** Two of the last three send-backs came from a rule that turned right files wrong or took a true line away. If a rule of this brief does that, say so at once.
- **A check that was there before you is never changed by you** (observation 552): where it goes red, name it in the pull request under a heading of its own; your reviewer decides.
- A draft pull request from the first push, with "Where this stands". Before "ready": `main` taken in; the ten things of `done.md`, point 11, with their answers in the pull request; each point's press kept in `tests/points.json`, red on `main` where something was wrong; **the targeted checks alone** (the unit tests and the walk's blocks of what you touched, and every check in `tests/` and `tools/` that names a function you changed or counts its callers: `check-namesdoors` caught R-Read-1 only in the group's run), side by side, never the whole suite, every finished point or the full walk: those are the reviewer's one run (`docs/briefs/ALONE.md`); the rule in full in its reference file and in one line in its rule file; Help in English, French and Spanish where a person can do or see something new.
- A fault outside the step is named to the coordinator in one line and left alone: no new points until all of the plan are finished (observation 582), and nothing of the rare ones or the ideas for later. `docs/points.md` stays as `main` has it. No real name of any file of the owner's anywhere.
- With "ready", for each point one or two lines how the owner can check it, in the app's own button names.
- Report in at most ten lines, what is broken, unfinished or not checked first. Then end your turn: your session sleeps while the reviewer works.
