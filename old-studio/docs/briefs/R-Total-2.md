# R-Total-2: a column has the same total wherever it stands, or its total says how it is made (F459, F481)

Written 27 December 2026 by the eighteenth coordinator (`session_01R7sWUK1PHjLKYqY82KaLGe`; look at the line "Coordinator" of `docs/handoff.md` on `main` before each report), on the owner's approval of the plan (observations 582, 587). You are the **worker** of this one step (`AGENTS.md`: "Everyone" and "Worker"). The owner sees your session and reads none of it.

**Read**: `AGENTS.md`, `CLAUDE.md`, `docs/handoff.md`; `docs/briefs/dive/done.md` whole; `docs/briefs/REVIEW.md`; the points in `tests/points.json`; `docs/reference/data-column.md`, "A column of your own is added up or averaged as you say" (R-Total-1); `docs/reference/data-sheet.md`, "An average stays an average in every table"; decisions 9905 to 9909 in `docs/reference/kpi.md`. It starts once R-Total-1 is on `main`.

## What is wrong today
1. **F459**: a plain column (0.1, 0.2) made a per cent by the right click is averaged in a typed table (15%) and added up in a data source's sheet (30%).
2. **F481**: "Market share %" with 60, 70, 65 says 195 typed on a slide and 65 from a file; a typed Price is added up on a slide and averaged in a data source. Neither total says which it is.

## Decided (the recommended way, to review)
On a slide a list of prices (Pen 2, Book 10, Total 12) and shares that make up the whole (50, 30, 20: 100) are right today, and a finished slide must not change its figure in silence. So **no total that stands today changes for F481; each total says how it is made**, and one press chooses the other (R-Total-1's What it is and Kind).

## Done when
- **F459**: a column that shows as a per cent is averaged in the sheet as in a typed table, as one whose cells are written in per cent in a file is; made a per cent by the right click, by the card or by the bar. What a person chose by hand stands. The change of the total is said where it happens, Undo takes back both in one step, and the charts that draw on the column follow.
- **F481**: wherever a total row or a group's line stands (a typed table on a slide and on a dashboard, a source's sheet, a table tile, the pivot table), an averaged figure says so in sight, quietly, in the language, and an added-up one of a column whose name says a rate (`A_AVG`) says that it is added up. The same words everywhere, by one function. A person who sees 195 and 65 sees why.
- The same in the show, in the downloaded page and the downloaded presentation; the downloaded workbook holds SUM or AVERAGE as before and its figures are the same.
- A chart made of a typed table, a table linked to a source, a column copied from one to the other: the figure does not turn on the way, or it is said.

## Take care
A narrow column, a phone at 390 and a slide's table, where the word must not cut the figure or make a row higher; a Total label a person typed; a table without a label column; dark; a source whose column's Kind was chosen before the per cent; a column of money. Where nobody made a column a per cent, no figure moves.

Not this step: F421, F325 (R-Total-3); F460, F497, F498 (R-Twice).

Yours: `tbAverages` and `pgKindTotal` in `templates/shell/documents.js`; what a total row and a group's line write in `templates/cells.js`; the act that makes a column a per cent, in the sheet. `isRate` and `rated` are asked, not changed.

## How you work
- Branch `claude/step-r-total-2` from `main`, on nothing that is not on `main`. Decisions 10235 to 10238, no other number. Other small steps run beside yours (`docs/handoff.md`, "The sessions that run"): each brief names its functions; a line in a function of theirs is asked for through the coordinator. Your first message says which lines you take.
- Say the step back first, in at most ten lines: the rule you will build in one sentence, the answers worked out beforehand, what is unclear. Then carry on with what waits for no answer.
- **Hold every rule against what `main` does right today before you build it.** Two of the last three send-backs came from a rule that turned right files wrong or took a true line away. If a rule of this brief does that, say so at once.
- **A check that was there before you is never changed by you** (observation 552): where it goes red, name it in the pull request under a heading of its own; your reviewer decides.
- A draft pull request from the first push, with "Where this stands". Before "ready": `main` taken in; the ten things of `done.md`, point 11, with their answers in the pull request; each point's press kept in `tests/points.json`, red on `main` where something was wrong; **the targeted checks alone** (the unit tests and the walk's blocks of what you touched, and every check in `tests/` and `tools/` that names a function you changed or counts its callers: `check-namesdoors` caught R-Read-1 only in the group's run), side by side, never the whole suite, every finished point or the full walk: those are the reviewer's one run (`docs/briefs/ALONE.md`); the rule in full in its reference file and in one line in its rule file; Help in English, French and Spanish where a person can do or see something new.
- A fault outside the step is named to the coordinator in one line and left alone: no new points until all of the plan are finished (observation 582), and nothing of the rare ones or the ideas for later. `docs/points.md` stays as `main` has it. No real name of any file of the owner's anywhere.
- With "ready", for each point one or two lines how the owner can check it, in the app's own button names.
- Report in at most ten lines, what is broken, unfinished or not checked first. Then end your turn: your session sleeps while the reviewer works.
