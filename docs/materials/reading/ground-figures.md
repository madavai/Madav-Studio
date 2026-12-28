# How a figure and a date are written: what the reading found

The part `packages/ground-figures`. Read from the Studio that exists at its state 1b653ab0, 27 December 2026, each file whole.

## Its files today

- `templates/exact.js` (78 lines): Adds figures exactly, without the small errors of computer arithmetic, and writes a figure, a share or an amount the way it is shown everywhere.
  - Holds pieces of other parts: Counting and data rules: exact adding (lines 37-54).
  - Worth knowing: Figures are always written the English way here (comma for thousands, point for decimals).
  - Why this place: The first half is adding up, the second half is writing figures.
- `templates/stamp.js` (21 lines): Says when the figures were last brought in, such as Figures of 23 December, 22:40, and draws that line.
  - Holds pieces of other parts: Chart: what every chart shares: the line itself (lines 14-18).
  - Written twice: The names of the months are listed again in filterways.js, thennow.js and timeplay.js.
  - Why this place: The larger half is how a date is written; a small half draws the line.

## Its pieces in other files

- Figures, dates: in `templates/cells.js`, lines 2087-2451.
- A figure or a day written by a form: in `templates/formula.js`, lines 571-656.
- A file’s number format as the app’s own: in `templates/canvas/sheetbook.js`, lines 51-111.
- Currency signs: in `engine/company.py`, lines 184-208.
- Units: in `templates/canvas/guides.js`, lines 1146-1167.
- A period written in words, long and short: in `templates/periods.js`, lines 27, 49-64, 80-84.
- Units of length: in `templates/editor/drawing.js`, lines 615-635.
- Rounding: in `templates/canvas/model.js`, lines 81-98.
- The clock’s figures: in `templates/editor/figin.js`, lines 22-37.
- A number written the same way: in `templates/homeplan.js`, lines 147-156.
- Currency signs, company words, old names: in `templates/shell.html`, lines 28-35.
- A written figure read: in `templates/homeplan.js`, lines 91-96.
- Whole units: in `engine/exact.py`, lines 44-48.
