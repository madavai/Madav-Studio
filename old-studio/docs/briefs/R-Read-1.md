# R-Read-1: a sheet that holds two tables (D88, F295)

Written 26 December 2026 by the eighteenth coordinator (`session_01R7sWUK1PHjLKYqY82KaLGe`; look at the line "Coordinator" of `docs/handoff.md` on `main` before each report), on the owner's approval of the plan (observation 582). You are the **worker** of this one step (`AGENTS.md`: "Everyone" and "Worker"). The owner sees your session and reads none of it.

**Read**: `AGENTS.md`, `CLAUDE.md`, `docs/handoff.md`; `docs/briefs/dive/done.md` whole; `docs/briefs/REVIEW.md`; the points in `tests/points.json`; `.claude/rules/ingest.md` with `docs/reference/ingest.md`; `docs/history/check-points-1-2026-12-26.md`, "The last word", D88; `docs/briefs/WB1.md`, the two tables; `docs/briefs/FF1.md` and the comment 8099037077 on #1369 (how a rule of this reader went wrong).

## What is wrong today
1. Two tables side by side on one sheet are read as one: a chart counts figures of rows that only stand beside each other (F295, seen as "Qty by town").
2. One under the other, the larger feeds the charts, rightly. But nothing lets a person choose the other one (D88).

## Done when
Worked out beforehand, on this sheet: A1 to C5 `Town, Month, Qty` with Oslo Jan 1, Rome Jan 2, Oslo Feb 4, Lima Feb 8; column D empty; E1 to F3 `Region, Target` with North 100, South 20.
- **Nothing pressed**: the data source counts 4 rows, Qty 15; no Region and no Target in its columns; a dashboard says Oslo 5, Rome 2, Lima 8. The sheet itself shows both tables, every cell at its own address, its formulas alive.
- **One press chooses the other**, in the window that brings the file in and on the data source's own page: 2 rows, Target 120. One press takes it back. Before it happens the app says which charts lose their columns, as Column kinds does.
- The same with the two tables one under the other, with different first rows, with a title over each, and with a total row under one of them.
- The choice is kept: after Save, a reload and a newer file (which is read by the same choice, also from a folder), and Undo takes it back. The downloaded workbook holds both tables where they stood.
- No sheet that holds figures comes in empty.

## Take care
- **A list with an empty column in its middle is one list**, as is one whose columns have rows of different lengths: what `main` reads right as one stays one, cell for cell (`tools/check-floor.mjs`, `check-headrow`, `check-headfigs`, `check-parts`, `check-aswritten`). Write down first what proves two tables. Where nothing proves it, `main`'s reading stays and the choice is offered.
- Two tables of the same length side by side; two that share a column name; a summary beside a list (`aside`); merged cells (FF2); names partly missing (FF1); three tables; a data source already kept from before, whose next file must not change its columns in silence; 250,000 rows.
- `tables()` in `templates/cells.js` (3754) finds tables side by side for the formulas already. One rule for one thing: ask it or share its rule, or say why it cannot serve the reader.

Yours: `anyRead`, `headsOver` and what they ask in `templates/ingest.js` (never `rated`, `colKind`, `rekind`: R-Total-1's); in `templates/shell/documents.js` the bring-in window (`brNames` and its place, about 662 to 689 and 865); in `templates/views/data.js` the line `ds-names` (about 201). Not this step: D93, F538, D107, and pages of the web with two tables, unless they come right by themselves.

## How you work
- Branch `claude/step-r-read-1` from `main`, on nothing that is not on `main`. Decisions 10200 to 10204, no other number. Three other small steps run beside yours (R-Read-1, R-Total-1, R-Form-1, R-Filter-1 without your own): each brief names its functions; a line in a function of theirs is asked for through the coordinator, the first message says which lines you take.
- Say the step back first, in at most ten lines: the rule you will build in one sentence, the answers worked out beforehand, what is unclear. Then carry on with what waits for no answer.
- **Hold every rule against what `main` does right today before you build it.** Two of the last three send-backs came from a rule that turned right files wrong or took a true line away. If a rule of this brief does that, say so at once.
- **A check that was there before you is never changed by you** (observation 552): where it goes red, name it in the pull request under a heading of its own; your reviewer decides.
- A draft pull request from the first push, with "Where this stands". Before "ready": `main` taken in; the ten things of `done.md`, point 11, with their answers in the pull request; each point's press kept in `tests/points.json`, red on `main` where something was wrong; **the targeted checks alone** (the unit tests and the walk's blocks of what you touched), side by side, never the whole suite, every finished point or the full walk: those are the group's one run; the rule in full in its reference file and in one line in its rule file; Help in English, French and Spanish where a person can do or see something new.
- A fault outside the step is named to the coordinator in one line and left alone: no new points until all of the plan are finished (observation 582), and nothing of the rare ones or the ideas for later. `docs/points.md` stays as `main` has it. No real name of any file of the owner's anywhere.
- With "ready", for each point one or two lines how the owner can check it, in the app's own button names.
- Report in at most ten lines, what is broken, unfinished or not checked first. Then end your turn: your session sleeps while the reviewer works.
