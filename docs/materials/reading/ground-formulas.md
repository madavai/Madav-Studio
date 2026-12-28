# Formulas: what the reading found

The part `packages/ground-formulas`. Read from the Studio that exists at its state 1b653ab0, 27 December 2026, each file whole.

## Its files today

- `templates/formula.js` (2,258 lines): The one formula engine: it reads a formula's letters, works it out when its cell is asked, follows cells that move, reads other sources, and turns a workbook's formula into the app's own.
  - Holds pieces of other parts: Links between documents: a term that names another source or tab (lines 103-232); How a figure and a date are written: a figure or a day written by a form (lines 571-656); Reading a file: a file's formula taken in (lines 1889-2050, 2167-2179);
    Reading a file: the language a workbook writes months in (lines 2051-2159).
  - Worth knowing: No reach upward by name, but it stands as the first part of the slides' canvas, which hands in how a figure and a day are read; it also asks cells.js and ingest.js in places. The working out (lines 1133-1687) is one function that cannot be cut.
- `templates/fpicks.js` (652 lines): A formula taken apart into choices and written back from them, said as a sentence; what each function does with an example; why a formula fails; and a formula as a spreadsheet file carries it.
  - Holds pieces of other parts: Words and the look: what functions do, examples, reasons (lines 243-466, 617-650); Hand on: a formula written into a file (lines 495-598).
  - Uses of a higher tier: Data source.
  - Worth knowing: The reading of a file's formula is in formula.js, the writing here. Which other sources fit is asked of sources.js.
  - Why this place: Nothing of the card that shows it stands here; it draws nothing. It is rules and words, and the card (fcard.js) is another file.
- `templates/morefns.js` (500 lines): The rules of some 150 rarer functions: addresses in words, statistics, days, loans, units, patterns in words, and sums over a list with conditions.
  - Uses of a higher tier: A free page.
  - Written twice: The straight line through two columns is also in fillfns.js.
  - Worth knowing: One reach upward: which web addresses are safe to open is asked of the canvas (line 77); that rule belongs in the ground. It holds a small machine of its own for patterns, so none can run without an end.
- `templates/fhow.js` (375 lines): How each formula works in plain words and three languages: its steps, its parts, what to do about a mistake, and the search by a reader's own words.
  - Holds pieces of other parts: Words and the look: the sentences, parts, remedies and groups in three languages (lines 29-322).
  - Uses of a higher tier: The shell.
  - Written twice: The list of every function by name stands here twice (by group, by parts), and again in fpicks.js twice.
  - Worth knowing: The part called base is written twice (lines 138 and 153); the later one wins, so the help of the function LOG describes its base as the cell to start from.
  - Why this place: Four fifths of it are sentences; the rules that read them are the last fifty lines.
- `templates/fillfns.js` (271 lines): The rules of the functions whose answer fills several cells: filter, sort, one of each, stack, group, pivot, straight lines through figures, and functions a person makes.
  - Written twice: Grouping and totals across are also worked out in pivot.js; the straight line through figures also in morefns.js, for one column.
  - Worth knowing: Clean ground: it asks the engine alone, which hands in what a rule needs. Read after the first screen; a downloaded page carries it only where a formula needs it.
- `templates/wired.js` (75 lines): Makes controllers follow each other by a formula, such as price times volume: moving one moves the result, moving the result moves the one that gives way.
  - Worth knowing: It feeds the formula reader a little table of one row to work a formula out.
  - Why this place: Pure sums: it is handed the formula reader and gives back values; nothing of a controller is drawn here.

## Its pieces in other files

- A workbook's formulas: in `templates/sources.js`, lines 1596-1724.
- Which headings and values a part offers, what a click means: in `templates/fcard.js`, lines 168-248.
- A formula typed, said: in `templates/editor/tabletools.js`, lines 330-405.
- The first rows tried, the name of a filled column: in `templates/fcard.js`, lines 286-322.
- Figures read, worked out: in `templates/living.js`, lines 54-89.
- A sheet's typed changes written as values and done again: in `templates/unsaved.js`, lines 58-62, 69-96.
- A column's formula worked out for every row: in `templates/sheetface.js`, lines 317-341.
