# TE4b: a table's cells on a slide and on a dashboard are worked as a sheet's (the worker's brief)

Written 23 December 2026 by the data build's fifth coordinator (`session_01AxkzwaS5fEBkp1SgDSqFz3`). The second of TE4's three parts (`docs/briefs/TE.md`). Read `docs/briefs/TE.md`, `docs/briefs/TE2a.md`, `docs/briefs/TE2d.md`,
`docs/briefs/TE4a.md` with their decisions, D-23 (all four parts) in `docs/handoff-data.md`; then `CLAUDE.md`, `AGENTS.md` (worker), `.claude/rules/data-sheet.md`, `.claude/rules/canvas.md` (S13a to S13c, N15a to N15f, FC1),
`.claude/rules/editor.md`, `.claude/rules/present.md`, `.claude/rules/everywhere.md`, `.claude/rules/ui.md`. Decisions 9506 to 9521. Branch `claude/da-te4b`. Starts when TE2d and TE4a are both merged. The files of
`templates/editor/` are section 17's: its coordinator knows of this step; merge `main` often.

## The owner's words

"When a table is added in sheets or the dashboard, the table appearance should be the same as how it appears in the data source: the header row; the left; one extra row on the top; one extra row on the left for the user to select,
drag, right-click, and delete. Every functionality, the way it operates, and the look and feel in the data source should be the same when the sheet is added in slides or the dashboard." "One table engine ... it has to be one engine."
"Don't delete the existing."

## What the owner sees

- **A table chosen on a slide or a dashboard has the sheet's edges**: letters on top, row numbers at the left, the corner. They stand outside the table, over the page, and the table itself does not move or change size by a hair. They are there while
  the table is chosen; at rest, presented, printed, drawn small and in every file the table is clean.
- **Cells are chosen as in a data source**: a drag, several ranges with Ctrl, a run with Shift, a drag across the letters or the numbers, the corner; the strong frame, the chosen letters lit; the keys of TE2a (Ctrl with arrows, Ctrl+A, Home, End,
  Page, Tab, Enter); the line of totals (count, sum, average) shown where the page has its quiet words, without taking room from the slide.
- **Cells are typed in as in a data source**: a letter types over, F2 or a double click edits the words, a formula takes its cells by clicks, the fill square and its double click, the frame dragged moves, the marching frame of a copy, one paste for both.
- **The letters and numbers do what they do there**: an edge sizes, a chosen one dragged moves, the right click is TE4a's one list, delete.
- **What a slide's cell has that a sheet's has not stays**: the words' own marks inside a cell (bold on part of it, a link, bullets, a line break), read in both ways, the caret in the cell itself, the table's own handles (its place and size), the three dots.
- By touch: a tap takes the cell, a second one types (TP1), the letters are large enough for a finger; on a phone nothing covers the cell in hand.

## How

- **One code for the hand, two drawings until TE4c.** What a sheet does with the mouse, the finger, the keys and the clipboard (choosing, the frames, the drags of an edge, a head, the fill square and the frame, the copies, the keys, what is said) is
  taken out of `templates/gridsheet.js` into one part that asks its place a few questions and never an element of its own: which cell stands at a point, the box of a cell and of an edge on the screen, scroll to a cell, the field for a cell, how far
  a line may be sized, which words are said. The sheet answers them from its rows in view; the editing screen answers from the table the canvas has drawn (`tbGeo`, the stage's scale and its turn). **Write that list of questions first, in the pull
  request's text, and hold it to what both sides need: a question only one place asks is a sign of a second engine.**
- **The slide's table is still drawn by the canvas** (it is what is presented); it is not replaced by the sheet's drawing, and no picture of it changes. The letters, numbers and frames are the sheet's own drawing and stylesheet, laid over the stage at the size of
  the screen, never scaled with the slide.
- **The words of a cell keep their field**: the canvas's typing in place (runs, links, both ways) is the field a slide gives; a sheet's is its input. Typing over, F2, Enter, Tab, Escape and a formula's clicks are the one code's.
- **Deleted when it stands**: `tbPick`, `tbWhole`, `tbKey`, `tbGo`, `tbTab`, `tbHover`, `tbDrag`, `tbDrop`, `tbFillBox`, `tbFillPlan`, `tbFillDo`, `tbFillDown`, `tbTsv`, `tbPaste`, the bars and frames of `tbLay` and what else of
  `templates/editor/tables.js` and `gestures.js` the one code does: the list in the report with where each went. What is a slide's alone stays there, named.
- Every change goes through TE4a's one host (`tbHost`), one step of the editing screen's Undo.
- **Merged cells, hidden and grouped lines, a table that is turned, scaled, in a group, on a layout, in a dashboard's tile** (its stage over the tile): each works; say which were tried.
- What stands before the first screen must not grow: the one part is read after the shell with `gridsheet.js`, asked by `PORTAL.late.ask`; a table chosen before it has come draws its edges as it comes. The ceiling is 6,430 KB.

**Decided for the owner (he is away: "go ahead with your recommendation")**: the letters and numbers show only while the table is chosen; the totals' line uses the page's quiet line and never covers the slide.

**Not here**: `tlook` asking `draws`, the 60 by 12 limit, the lines window and "Type in" (TE4c); a dashboard's table as a view of a data source (TE5).

## Checks

First record what each gesture and key does today on a slide's table and on a data source's sheet (the gesture, what is chosen before and after, the table after), in one table; where the two differ the sheet's way wins, and each difference is said in the report. The
walk's block "TE4b: …" with a real mouse, on a slide, on a dashboard and in a sheet, **by the same list of gestures and the same expected answers**; a table turned, in a group, merged; Undo in one step each; a picture of the slide at rest compared by code before and
after (not one pixel); presented, drawn small, downloaded and opened with no page error; light, dark, 390 px by touch, French. The unit tests, tokens, build, `check-cells`, `check-grid`, `check-canvas`, `check-tables`, `check-core`, `check-history`,
`check-late`, `check-deckfile`, `check-help`; the blocks S13a to S13c, N15a to N15f, FC1, FS1, TP1, TE2a, TE2c, TE2d, TE4a, U3b, U3c; the budgets `sheet.*`, `slide.*` and `dash.*` with none raised without its reason.

## Done when

The pull request from `claude/da-te4b` is open, ready, mergeable, rules and Help written, reported to the coordinator with pictures (the same range chosen in a sheet, on a slide, on a dashboard), the table of gestures and the list of what was deleted. No product name
of another company in any file. Do not merge.
