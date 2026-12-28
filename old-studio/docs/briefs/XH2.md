# XH2: a new line inside a cell (the worker's brief)

Written 23 December 2026 by the data build's fifth coordinator (`session_01AxkzwaS5fEBkp1SgDSqFz3`). Branch `claude/da-xh2`, XH1's worker, after XH1's second part. Decisions 9680 to 9687. Read `docs/briefs/XH1.md` and its list `tests/habits.json`, the rules `data-sheet.md`, `everywhere.md`, `ingest.md`, `docs/briefs/DA.md` ("How a worker works with the coordinator").

## Why

The owner (23 December 2026): "Things like this ensure all of these are included. These are genuine user experiences. These are points where people will move from [a spreadsheet program] to [the] Studio." Alt and Enter starts a new line in a cell there; here it does nothing, and a line that comes in with a file or a paste is lost on the way (XH1's list). The kept cell can hold a break already; the field, two readers and copying cannot.

## What the owner sees

1. **Alt+Enter** (also Ctrl+Enter's neighbour on a Mac, Ctrl+Option+Enter) while a cell is typed in, and in the field over the cells, starts a new line where the caret stands; Enter alone keeps the cell and goes down, as today. By touch: a key on the field while it is typed in.
2. **The cell shows its lines**, wrapped as Wrap does, the row grown to them when it has no height of its own; a row sized by hand keeps it. The field over the cells shows the line in hand and opens to a few lines when it is typed in.
3. **Nothing is lost on the way**: a CSV's quoted cell with breaks, a workbook's, cells copied from another program or from here, and pasted in either direction; Download as a spreadsheet and as CSV; a slide's and a dashboard's table show and keep them too (they do in a cell's runs today: one rule, looked at first).
4. **What reads words is right with them**: Find finds across a line's end by a space; sorting, filters, look-alikes and the profile compare them as one text with a space; a formula reads them as they are, `CHAR(10)` joins with them, Trim leaves them, Tidy offers "Put on one line"; a figure with a break after it is still a figure.
5. Edit and the view the same; Undo one step; light, dark, 390 px; English, French, Spanish.

## How

- One cleaner says what a break is (`\n`; `\r\n` and `\r` become it), in the one place where a cell's words are cleaned; never a second.
- The field is one line today: grown to a text box in the one maker (`field` of `templates/gridsheet.js`, `fxBar` of `templates/views/data.js`) without a second editor and without losing its place, caret, keys or the marks of a formula. At 250,000 rows nothing is walked: a row's height is asked for rows in view alone, a cell without a break costs nothing (counts in `sheet.*`).
- `templates/ingest.js` and its Python twin change together (`tests/messy.py`: files with breaks in quoted cells, in headings, at a file's end). A heading's break is read as a space.
- Say in the first message what a slide's table does today with a pasted break, and which lines of `templates/canvas/**` you need.

## Checks

The habits' list grows by these (Alt+Enter, Enter, a paste, a copy, a CSV both ways, a workbook both ways, Find, Trim, the row's height, a finger); `check-cells`, `check-parts`, `check-canvas`, `check-sheetface`, `check-help`, tokens, build, all unit tests, the budgets; the blocks XH1, TE2a to TE2f, FC1, FN1, NE1, TE3.

## Done when

Rules and Help written in the owner's words. No product name of another company in any file. A draft pull request, ready when the checks pass; a report with pictures. Do not merge.
