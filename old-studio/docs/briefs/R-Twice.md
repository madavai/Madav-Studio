# R-Twice: nothing is counted twice (F460, F497, F498)

Written 27 December 2026 by the eighteenth coordinator (`session_01R7sWUK1PHjLKYqY82KaLGe`; look at the line "Coordinator" of `docs/handoff.md` on `main` before each report), on the owner's approval of the plan (observations 582, 587). You are the **worker** of this one step (`AGENTS.md`: "Everyone" and "Worker"). The owner sees your session and reads none of it.

**Read**: `AGENTS.md`, `CLAUDE.md`, `docs/handoff.md`; `docs/briefs/dive/done.md` whole; `docs/briefs/REVIEW.md`; the points in `tests/points.json`; `.claude/rules/data-sheet.md` and `ingest.md` with what their reference files say of the Total row and of rows that hold a total (`rowsOut`). It starts once R-Form-1 is on `main`.

## What is wrong today
1. **F460**: a Sum written under the data, then the Total row switched on: the Total row counts the written sum as one more row.
2. **F497**: a row typed by hand in Edit with the word Total and its sums: Edit's line of totals counts it until Save (8 rows, 220); the view and a dashboard leave it out (7 rows, 110).
3. **F498**: a source kept earlier with a sum laid into a row of data (Eve, X, =SUM(...)): it stays a row of data and is counted again; nothing says so.

**Press each first.** What is right on `main` by now gets its press and nothing else.

## Done when
- **One question, asked everywhere: does this row add up the rows over it?** The reader's own rule for a total row (`rowsOut`) answers it, in Edit, in the view, for the Total row, a group's line, a tile, a downloaded page and workbook alike; never a second rule beside it.
- **F460**: the written sum stands where it was written and is counted nowhere; the Total row says the data's own total; switched off and on, sorted, filtered, a row added under the data: the same.
- **F497**: Edit says 7 rows and 110 as soon as the row is typed, as the view will after Save; the word taken away again, or a figure in it that adds up nothing: 8 rows.
- **F498**: the page says in one quiet line that a row holds a total of the rows over it and offers to make it the Total row; one press does it, Undo takes it back; until then the figures stay as they are, and the line can be sent away for good.
- A formula that adds up is told by what it adds up (SUM or SUBTOTAL over the rows above it in its own column), a typed figure only with the word, as the reader has it.

## Hold it against a family of ordinary sheets
Before "ready", made and counted beside `main`: a running total in every row, a subtotal under each group, a list with a person or a product called Total, one row of data only, a sum of another column, a sum at the top, an average at the end, a row that adds up two others in the middle of the list (F498 names it, nothing is taken away by itself). Right on `main` and wrong here: none.

Not this step: totals of rates (R-Total-2, R-Total-3); how a list sorts (R-Form-1).

## How you work
- Branch `claude/step-r-twice` from `main`, on nothing that is not on `main`. Decisions 10248 to 10250, no other number. Other small steps run beside yours (`docs/handoff.md`, "The sessions that run"): each brief names its functions; a line in a function of theirs is asked for through the coordinator. Your first message says which lines you take.
- Say the step back first, in at most ten lines: the rule you will build in one sentence, the answers worked out beforehand, what is unclear. Then carry on with what waits for no answer.
- **Hold every rule against what `main` does right today before you build it.** Two of the last three send-backs came from a rule that turned right files wrong or took a true line away. If a rule of this brief does that, say so at once.
- **A check that was there before you is never changed by you** (observation 552): where it goes red, name it in the pull request under a heading of its own; your reviewer decides.
- A draft pull request from the first push, with "Where this stands". Before "ready": `main` taken in; the ten things of `done.md`, point 11, with their answers in the pull request; each point's press kept in `tests/points.json`, red on `main` where something was wrong; **the targeted checks alone** (the unit tests and the walk's blocks of what you touched, and every check in `tests/` and `tools/` that names a function you changed or counts its callers: `check-namesdoors` caught R-Read-1 only in the group's run), side by side, never the whole suite, every finished point or the full walk: those are the reviewer's one run (`docs/briefs/ALONE.md`); the rule in full in its reference file and in one line in its rule file; Help in English, French and Spanish where a person can do or see something new.
- A fault outside the step is named to the coordinator in one line and left alone: no new points until all of the plan are finished (observation 582), and nothing of the rare ones or the ideas for later. `docs/points.md` stays as `main` has it. No real name of any file of the owner's anywhere.
- With "ready", for each point one or two lines how the owner can check it, in the app's own button names.
- Report in at most ten lines, what is broken, unfinished or not checked first. Then end your turn: your session sleeps while the reviewer works.
