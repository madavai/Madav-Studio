# Notes from "The sheet's own rules", the first cut (step 43, with step 30, row 4)

For whoever takes the second cut of `cells.js`, and for the steps this one frees. Only what is new beside the notes of the moves before it.

## What moved, and what stays

| What | Where it is now |
|---|---|
| **The table's rules** (`tableRules`: merged and hidden cells, colour by value, filters, groups, totals, what a cell says, words found, `tmend`) | `packages/ground-sheet/src/cells-table-rules.ts` |
| **The cleaners** (cell, form, edge, a rule of colour, filter, list, the table's own values) | `packages/ground-sheet/src/cells-cleaners.ts`, alone in its file, for step 58 |
| **How a figure and a day are read and written** (step 30, row 4) | `packages/ground-figures/src/cells-figures-dates.ts` |
| **A table's styles and signs** (`HAIR`, `FIRM`, `RULE`, `TSTYLES`, `TSTYLE`, `signOf`) | Still in `cells.js`, inside `tableRules`, and handed in: they are drawing. For step 75 |
| **The sheet itself**, about 3,100 lines | Still in `cells.js`: the second cut |

- The three files are three closed functions that ask each other through one object (`given`), as the old scope's names did. Nothing stands at the top of a file that remembers something, so a part may stand in two made scripts.
- `cells.js` calls `PORTAL.cutCellsTableRules.cellsTableRules({ … })` once and hangs the answer as `PORTAL.cells.rules`. That is one object, as before, so nobody who asks it had to change. No thin lines.
- What the canvas hands in goes the old way (`PORTAL.cells.rules.reads`). What the page holds is handed in as questions (`page.goal()`), asked each time: some of it comes later, and a downloaded file has not all of it.

## Why the program refused the row, and what was done

It wants `cells.for-ground-values.js` and `cells.for-object-table.js` cut out first, as the plan's row says. Neither was made (the coordinator's word): the cleaners went along, the styles stayed.
So the row was carried by hand: the cut file in the program's own form, its row and its tag, `node tools/move.mjs 43 --only bridge` (it puts the new name on the bridge's list), then the carried file, then `node tools/bridge.mjs --write`.

## How to know that it is the same

- **The TypeScript was made from the old lines by a program**, not typed: only types were added, and `ask.` before what is handed in. Take the types off with the builder, give the names back, and compare the two as a program reads them: 109 of 109 names are the very same statements.
  That proof costs a minute and is worth more than any number of values. It also finds a new name that hides an old one: the hand-in was first called `held`, and `tmend` has a `held` of its own.
- **Keep `var` and the old order.** Turning them into `let` is a change nobody can see is right.
- **A name of the part may not be one that stays in the old folder.** `tests/test_core_engine.py` holds that `tableRules` is defined once among the scripts, and a made script is one of them. The part's function was called that too, at first; the check was right.
- **The whole old canvas beside the new rules in one sandbox**, both handed the same things: five million questions in three time zones and three languages.
- **The tests' questions were chosen by breaking the piece**: every number, comparison, sign and letter of a pattern by itself, and for each break one small question that sees it. A near miss (a text with one sign too many) finds most of the breaks in a pattern.

## What strict changes here

Nothing. `cells.js` said `"use strict"` inside its own closed function, so these pieces were strict before they moved, and the made script says it too.

## Which old checks need what

- **The canvas asks for the table's rules while it loads** (`canvas/tables.js`: `var TRULES = G.PORTAL.cells.rules`), and `cells.js` makes them while it loads. So every check that loads the canvas by itself is red at once, and none stays green with a piece missing: 59 of the 176 programs.
  39 of them have a line of their own; the other 20 take their loader from `check-canvas.mjs` or `sourcekit.mjs`. `tools/make-namesdoc.mjs`, which is no check, loads it too.
- **What they need**: `cells-table-rules.js` before `canvas.js`, or before `cells.js` where a check loads that by itself. In one text, the two joined, or as two scripts.
- **Four read the text of `cells.js`** for something that has left it: `check-parts` (the letters of the currencies), `check-cells` (no page, no store, no clock: it stayed right and held less), `tests/test_cells.py` and `tests/test_canvas.py` (which rule stands where).

## What the next one has to know

- **A made script inside the canvas is no way out.** `cells.js` could be carried where it stands, as a part of the canvas, and no old check would need a line. But the old page builder cannot shorten a script that holds the bridge's code, so the whole canvas would grow by 106 KB, on the page and in every downloaded file.
  As a script by itself the page and each downloaded file grew by 20 KB: its names are no longer shortened, and it brings the bridge's 2 KB.
- **The second cut can join the same made script**: its carried file names `cells` beside `cutCellsTableRules`, and `cells.js` goes. Then the checks that load the canvas need no second line. Two checks then hold no longer that `cells.js` is the canvas's second part: `tests/test_cells.py` line 217 and `tests/test_parts.py` line 35.
- **What the second cut meets**, counted on 29 December 2026: about 615 names; some 40 caches; `hit` and `seen`, given another value by 33 functions; `AWAY`, given its value by the half that a downloaded file leaves out.
  - That half (from `/*app<*/` on, about 1,200 lines) asks 134 names of the other, and is asked for 30. It cannot stand in the script a downloaded file carries, and as a second made script it would bring caches of its own. So it has to be a function that is handed the first half's names, called by an old line.
  - "Holding" (lines 158-418) and the rest ask each other: 45 names one way, 11 back. It is the sheet itself, and cannot go to `ground-values` without a circle between two parts.
  - `apartBy3` in `stayed` is asked for and not there (step 293). TypeScript refuses it: the fault has to be kept by a line that throws the same.
- **`cellsTableRules` gives a set made for one place.** A part that needs `tnum` or `tfmt` of the sheet cannot bring it in ready: it is handed the made set by the old line that has it (`PORTAL.cells.rules`), or makes its own with `figuresDates` and hands in the names of the months.
- **The bridge's list says too much for `cells.js`.** It names it for 121 names more than it asks (75 under `shell`, 46 under `kpiHost`), because `tableRules` hands both on whole; it asks `shell.lang.now` and `kpiHost.today` alone.
  For 18 of them, whose last word stands in `cells.js` for something else (for example `kpiHost.page`, `kpiHost.words`, `kpiHost.filters`, `shell.pages`, `shell.kept`, `shell.mine`), `bridge.mjs --check` can be red for a downloaded file without a reason, until `cells.js` has gone. The same kind of thing stands in `the-bridge.md` for `PORTAL.canvas`.

## What it frees, and what each still needs

| Row | What it still needs |
|---|---|
| **Step 38, row 4**, series (`canvas/guides.js`, `seriesOf`) | `tdays`, `tnum`, `roundUp`, `tfmt` of the set, and `RUNS_ON`, a list beside it that the rules and the formulas are handed too. It is hung on `PORTAL.canvas` while the canvas loads |
| **Step 38, row 5**, sort (`orderOf`) | `tnum`, `tdate` of the set. Its two halves hang on the function itself (`orderOf.rank`, `orderOf.apart`), and the sheet asks them there |
| **Step 38, row 6**, a table as figures (`canvas/tabletools.js`, `tfigs`) | `tview`, `tbody`, `tfig`, `hundred` of the set, and the canvas's `isObj` |
| **Step 30, row 3**, a file's number format (`canvas/sheetbook.js`, `nfCode`) | `NF_FR` of the set, the page's signs of money, and `NF_NAMED` and `nfPart`, which stand beside it |

## The time it took

About an hour and a half in one session, 29 December 2026, a part of it waiting for the bridge's safety step. Reading and the plan took a quarter of an hour, the TypeScript with its proof half an hour. The rest was the tests and the old checks.
What cost most was running too much at once: three rounds of the 176 old checks with a browser beside them put 25 programs on four processors, and figures on the home were caught while they still counted up. One round at a time is quicker, and says less that is not so.
