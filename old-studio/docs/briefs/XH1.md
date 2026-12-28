# XH1: the everyday habits of a spreadsheet, as one set (the worker's brief)

Written 23 December 2026 by the data build's fifth coordinator (`session_01AxkzwaS5fEBkp1SgDSqFz3`). Branch `claude/da-xh1`. Decisions 9648 to 9655. Read `docs/handoff-data.md` ("CAPTURED, 23 December 2026, about 21:15 UTC: THE HABITS PEOPLE BRING WITH THEM"), `docs/briefs/TE2a.md`, `TE2d.md`, the rules `data-sheet.md`, `everywhere.md`, `docs/briefs/DA.md` ("How a worker works with the coordinator").

## The owner's words

With a picture of a sheet in Edit (boxes round the divider between two column letters, round the corner over the row numbers, round the divider between two row numbers): "Like in [a spreadsheet program], when I click on those dividers (individual column), or when I select the corner top left and click on that, it auto-adjusts the column. Make sure that is part of the solution. Things like this ensure all of these are included. These are genuine user experiences. These are points where people will move from [it] to [the] Studio."

## What was tried by hand on `main` at ede8c3b4 (a real mouse, Edit, a source of 30 rows)

| Habit | Today |
|---|---|
| Double click on a column's divider | fits that column: right |
| Several columns or all chosen, one divider dragged | all take the width: right |
| **All or several chosen, a double click on one divider** | **fits that one alone; must fit every one chosen** |
| **The same on a row's divider** | **that one alone; must be every row chosen** |
| **Double click on the small square of the cell in hand** | **nothing, in a new column put beside the filled ones (the code has `fillDown`: find why); must fill down as far as the column beside it reaches** |
| **Alt and Enter while typing** | **"A cell holds one line."; must be a new line in the cell** |

## What to do

1. **First the whole list, checked, sent to the coordinator**: every habit below by hand with a real mouse and real keys, each "right", "missing" or "otherwise" with what happens, as a table a check then holds (`tests/habits.json`: the habit, the presses, what must be true after). Then build what is missing.
   - Sizes: the four above; the two dividers by touch.
   - Choosing: the corner; a letter, a number, runs of them by Shift and by Ctrl; Ctrl and A (the filled part, a second time all); Ctrl with Shift and the arrows to the end of what is filled; Ctrl and Space, Shift and Space; Ctrl and Home, Ctrl and End; the wheel sideways with Shift.
   - Filling: the square dragged (a series of figures, days, months, weekdays, "Item 1"), dragged with Ctrl (a copy), double clicked; Ctrl and D, Ctrl and R; Ctrl and Enter puts what is typed into every cell chosen.
   - Moving: the chosen cells taken by their edge and dropped elsewhere, with Ctrl a copy; whole columns and rows likewise; Shift puts them in between.
   - Copying: Ctrl and C, X, V; the moving line round what was copied until Escape or a change; Enter pastes it; **paste as values alone, the look alone, turned (rows to columns)** (Ctrl and Shift and V, and the menu); cut and pasted cells take the formulas that read them along.
   - Typing: typing over a cell replaces, F2 and a double click go on in it; Alt and Enter; Escape gives back; Tab, Enter, and Enter back under the first after a run of Tabs; **a word of the same column offered while its first letters are typed**, Enter takes it, going on typing does not; F4 goes through the forms of a reference ($A$1, A$1, $A1, A1), and outside typing repeats the last act; Ctrl and ; today, Ctrl and Shift and ; now.
   - Lines: Ctrl and plus, Ctrl and minus put in and take out the chosen rows or columns; Ctrl and 9, Ctrl and 0 hide; a double click on the hidden place shows them.
   - Looks: Ctrl with 1 opens Number; Copy look pressed twice stays in hand until Escape; Ctrl and Shift and L the filters on and off; Alt and arrow down a heading's filter.
   - At the foot: sum, average, count of what is chosen (there), and which of them show, chosen by a right click.
2. **A new line in a cell** touches the engine's cell (one line today), the row's height (it grows with it), what is kept, a workbook and CSV both ways, a table on a slide: say first in your message how it is kept and what else reads a cell's words; if it grows beyond this step, it becomes a step of its own (say so early).
3. A habit that a browser keeps for itself (Ctrl and W, Ctrl and T, some with minus) is left to it and named in the Help with the way there is instead.
4. In the view (Edit not pressed) what only looks or chooses works, what changes says "Press Edit".

## How

One engine: a new act is an act of `PORTAL.cells`, so a slide's and a dashboard's table have it too; the keys and the mouse stand in `templates/gridsheet.js` (and, for a page's table, are written down for TE4b). `fitCols` goes through the columns chosen in slices, at 250,000 rows without holding the page (counts in `sheet.*`). ER1 (the title row), FV1 (the formula panel), MS1a (tabs), OE1 are beside you: lines in places of their own, `main` taken in often. `templates/panel.js`, `canvas/`, `editor/` only after asking the coordinator.

## Checks

The walk's block "XH1: …" reads `tests/habits.json` and presses each with a real mouse and keys. `check-cells`, `check-grid`, `check-sheetface`, `check-help`, tokens, build, all unit tests; the blocks TE2a, TE2b, TE2d, TE2f, FN1, PV5. The Help has one page "What your hands know", the list with its keys, in three languages.

## Done when

Rules and Help written. No product name of another company in any file. Open a draft pull request, mark it ready when the checks pass, report to the coordinator. Do not merge.
