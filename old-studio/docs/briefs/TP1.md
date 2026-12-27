# TP1: on a phone a tap on a table's cell takes the cell (a small fix; the worker's brief)

Written 23 December 2026 by the data build's fifth coordinator (`session_01AxkzwaS5fEBkp1SgDSqFz3`): two faults found by a worker of
section 17, taken by the data build (the table engine is its own). Decisions 9376, 9377. Branch `claude/da-tp1`. Read `AGENTS.md`
(worker), `CLAUDE.md`, `.claude/rules/canvas.md` and `editor.md` (the table), `.claude/rules/checks.md`, `docs/briefs/DA.md`.

## What is wrong

1. **On a phone a tap on a cell of a chosen table (a slide's, in the editing screen) takes no cell.** The strips laid over the lines
   between its rows and columns, to size them (`.ed-tl`, 9 px, `templates/shell.css`; put by `templates/editor/tables.js`,
   `data-tt="rb"`), cover the cell: at 390 px a row is about 11 px high, so about 2 px of it are left. With rows 53 px high the tap works.
2. **The walk's block N15c reads what was kept 420 ms after a change that is written after 400 ms** (read in the code, not seen to fail):
   it waits for a time, never for the thing.

## What to build

1. A tap on a cell takes the cell at every size. The lines stay sizeable where there is room: a strip takes at most a third of the cell on
   each side of it, and by touch where the rows are small the strips stand away (sizing stays in the panel's rows and by zooming in);
   one rule for rows and columns, for the mouse too where cells are tiny. Look for the same covering by the other things laid over a
   table (the handles that add a row or a column, the move grip) and mend what covers a cell.
2. The check waits until what is shown as "Saving…" is over, by the rule of `.claude/rules/checks.md`.

## Checks

A walk's check that fails without it: at 390 px, by touch, a table of 8 rows by 4 columns: every cell tapped at its middle is taken; at
1440 px with the mouse a line still sizes its row and its column; a table with rows 11 px high by the mouse. The blocks S13a, N15a to
N15f, and every block that sizes a table's line; the unit tests, tokens, build. The app's start does not grow (`beforeAppKB` stands at
its ceiling until step WL1 is merged): count what you add and say it.

## Done when

The pull request from `claude/da-tp1` is open, ready, mergeable; one line in `.claude/rules/canvas.md` or `editor.md` with its text in the
reference; reported to the coordinator with a picture at 390 px. No product name of another company in any file. Do not merge.
