# R-Form-2: formulas filled, added to and typed beside (F451, F452, F499)

Written 27 December 2026 by the eighteenth coordinator (`session_01R7sWUK1PHjLKYqY82KaLGe`; look at the line "Coordinator" of `docs/handoff.md` on `main` before each report), on the owner's approval of the plan (observations 582, 587). You are the **worker** of this one step (`AGENTS.md`: "Everyone" and "Worker"). The owner sees your session and reads none of it.

**Read**: `AGENTS.md`, `CLAUDE.md`, `docs/handoff.md`; `docs/briefs/dive/done.md` whole; `docs/briefs/REVIEW.md`; the points in `tests/points.json`; `.claude/rules/data-sheet.md` and `data-formula.md` with their reference files (fill, add, and when a cell is worked out again). It starts once R-Form-1 is on `main`.

## What is wrong today
1. **F451**: Fill the whole column pressed in a third row writes `=INDEX(#REF!,99)` into every cell, its own too.
2. **F452**: Add to the existing data on a workbook whose headings stand under a title: the first two rows hold a plain figure with no hover, and the formulas stand two rows lower.
3. **F499**: a formula beside a column that still holds words (1e3 typed first, `=F2+1` beside it) says #VALUE!, and keeps saying it after figures are typed under it, until its own cell is worked out again.

**Press each first.** What is right on `main` by now gets its press and nothing else.

## Done when
- **F451**: the formula of the row it is pressed in is written into every row, each with its own row's cells; a `$` holds; what cannot move up (a cell above the first row of the data) is refused in words before anything is written, and nothing is changed. From the first, the third and the last row; with a filter and a hidden row (what is not in sight is said, as elsewhere); one step of Undo.
- **F452**: rows added stand right under the data with their formulas in their own rows, each formula asked by its hover; with a title of one, two and four lines, with a Total row and with an empty row between; by hand and from a folder; the figures before and after worked out by a spreadsheet program.
- **F499**: a cell follows at once when a cell it reads changes from a word to a figure or back, also when the whole column changes its kind, over two steps (C reads B reads A), across sheets, by typing, pasting, filling and Undo.
- After a Save, a reload, a newer file and in the downloaded workbook: the same figures.

## Hold it against a family of ordinary sheets
Before "ready": the columns of the app's own examples and made ones (running totals, a share of the total, a look-up, a change on the row above), filled, added to and typed beside, each beside `main`. Right on `main` and wrong here: none. How long a key takes in 25,000 rows, before and after.

Not this step: F462, F625, F688 (R-Form-3); the sort (R-Form-1).

## How you work
- Branch `claude/step-r-form-2` from `main`, on nothing that is not on `main`. Decisions 10251 to 10253, no other number. Other small steps run beside yours (`docs/handoff.md`, "The sessions that run"): each brief names its functions; a line in a function of theirs is asked for through the coordinator. Your first message says which lines you take.
- Say the step back first, in at most ten lines: the rule you will build in one sentence, the answers worked out beforehand, what is unclear. Then carry on with what waits for no answer.
- **Hold every rule against what `main` does right today before you build it.** Two of the last three send-backs came from a rule that turned right files wrong or took a true line away. If a rule of this brief does that, say so at once.
- **A check that was there before you is never changed by you** (observation 552): where it goes red, name it in the pull request under a heading of its own; your reviewer decides.
- A draft pull request from the first push, with "Where this stands". Before "ready": `main` taken in; the ten things of `done.md`, point 11, with their answers in the pull request; each point's press kept in `tests/points.json`, red on `main` where something was wrong; **the targeted checks alone** (the unit tests and the walk's blocks of what you touched, and every check in `tests/` and `tools/` that names a function you changed or counts its callers: `check-namesdoors` caught R-Read-1 only in the group's run), side by side, never the whole suite, every finished point or the full walk: those are the reviewer's one run (`docs/briefs/ALONE.md`); the rule in full in its reference file and in one line in its rule file; Help in English, French and Spanish where a person can do or see something new.
- A fault outside the step is named to the coordinator in one line and left alone: no new points until all of the plan are finished (observation 582), and nothing of the rare ones or the ideas for later. `docs/points.md` stays as `main` has it. No real name of any file of the owner's anywhere.
- With "ready", for each point one or two lines how the owner can check it, in the app's own button names.
- Report in at most ten lines, what is broken, unfinished or not checked first. Then end your turn: your session sleeps while the reviewer works.
