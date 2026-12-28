# Table: what the reading found

The part `packages/object-table`. Read from the Studio that exists at its state 1b653ab0, 27 December 2026, each file whole.

## Its files today

- `templates/gridsheet.js` (1,344 lines): The sheet of a data source as it stands on the page: drawn, chosen in, typed in, copied, filled, sorted and filtered by mouse, finger and keys, in reading and in editing alike.
  - Holds pieces of other parts: Filter: levels of sorting, a column's filter list and chips (lines 338-483); Keeping and sharing: small choices kept on this device (lines 653-654, 1333); Words and the look: French and Spanish (lines 1334-1342).
  - Uses of a higher tier: Parts of the screen, Filter, Right panel, Undo and versions, Dashboard, Data source, The shell.
  - Worth knowing: One function of 1,290 lines whose parts share some eighty values, so a cut is hard. The colours come from the slides' canvas, the filter chips from the dashboards' part.
- `templates/editor/tables.js` (779 lines): A table on the page: choosing cells, grips and lines, typing in a cell, its keys, menu, copy, fill, sort and drags.
  - Holds pieces of other parts: Bring in: cells copied and pasted (lines 325-383); Find, ideas and help: where the find bar stands (lines 94-102).
  - Uses of a higher tier: Undo and versions, Right panel, Find, ideas and help, Dashboard.
  - Worth knowing: Reads and writes the clipboard’s table text by its own rules (327-349).
- `templates/tcards.js` (661 lines): The one set of cards in the right panel for any table: look, number, colour by value, table style, rows and columns, cells; and the right click's menu, made from the same rows.
  - Holds pieces of other parts: Keeping and sharing: the looks used last, kept on this device (lines 92-101); Words and the look: the French and Spanish words (lines 582-661).
  - Uses of a higher tier: Parts of the screen, Data source, The shell.
  - Worth knowing: It holds no rule of a table; every act is asked of cells.js. Its word list also carries sentences of others: changes not saved, a source in use, printing, a column of one's own. The quick bar reads its inner rows, so the two move together.
- `templates/grid.js` (641 lines): One table of cells that draws only the rows in view, with its rules for order, search, filters and pasting; also the small table a person types into.
  - Holds pieces of other parts: Counting and data rules: rows filtered, searched and ordered; what a filter offers (lines 75-260); Values and their cleaners: pasted text split into cells, a table of cells grown and cut (lines 262-307).
  - Uses of a higher tier: Filter, Parts of the screen, Dashboard, Data source.
  - Worth knowing: Its filter list, chips and today's day are asked of the dashboards' part (kpihost.js): an object that looks up to a process. Three ways of drawing stand under one name: read, typed, and the sheet (gridsheet.js).
  - Why this place: About a third is rules without a screen that data sources, charts and sheets ask for.
- `templates/fcard.js` (582 lines): The card that builds a formula by clicks: a sentence whose parts are chosen from lists of headings, the result before it is kept, how it works, and the list of every function.
  - Holds pieces of other parts: Formulas: which headings and values a part offers, what a click means (lines 168-248); Formulas: the first rows tried, the name of a filled column (lines 286-322).
  - Uses of a higher tier: Parts of the screen, Data source.
  - Written twice: The folding of capitals and accents for a search is also in fhow.js; the drawings of Sum, Largest, Smallest are also in tcards.js.
  - Worth knowing: One card with two forms: the whole panel (a data source's sheet) and a card among others (slides, dashboards). The place hands in what it needs, so it names no page.
- `templates/editor/tabletools.js` (478 lines): Joins a page’s table to the one table engine: every act through one door, filters, ticks, lists, the find bar, the formula card, downloads, a live link, and the panel’s cards.
  - Holds pieces of other parts: Right panel: tidy card (lines 112-114); Hand on: as a file (lines 229-237); Data source: link to a data set (lines 238-291); Formulas: a formula typed, said (lines 330-405).
  - Uses of a higher tier: Right panel, Find, ideas and help, Hand on, Data source, Dashboard.
  - Worth knowing: The one host for slide and dashboard is a good model. The meaning of eight formula errors is written here in words (383).
- `templates/canvas/tabletools.js` (434 lines): A table’s tools: a chart from it, its files as lines or a spreadsheet, filling it from a data source, cells pasted in, and its filter menu.
  - Holds pieces of other parts: Counting and data rules: table as figures (lines 16-37); Hand on: files written (lines 55-143); Reading a file: pasted cells (lines 225-309); Filter: filter menu (lines 319-411); Values and their cleaners: chart cleaner (lines 416-432).
  - Uses of a higher tier: Filter.
  - Worth knowing: Three tiers in one file.
  - Why this place: All serve a table, but files, reading and menu are parts of their own.
- `templates/tidy.js` (152 lines): The card Tidy: removes duplicates, trims spaces, changes capitals, splits a column, fills empty cells and makes look-alikes one, saying first how many cells would change.
  - Uses of a higher tier: Parts of the screen.
  - Worth knowing: No rule stands here: what each does is asked of cells.js. Its sentences are in English here; their translations were not in this file.
- `templates/styles/gridedit.css` (136 lines): How a sheet of cells looks: headings, numbers, what is chosen, merged cells, groups, a formula's marks.
  - Holds pieces of other parts: Find, ideas and help: the find bar and what was found (lines 115-121); Undo and versions: what changed since the version before (lines 122-124); Hand on: the printed table (lines 131-133); Parts of the screen: values under a value in a list to
    tick (lines 134-135).
  - Worth knowing: Put into the page twice: for the shell and for the views, each of which adds its own few differences after it.
- `templates/views/lib/widgets/tables.js` (134 lines): Rules of a table standing on a dashboard: a drawn place made into rows and columns, a table opened for typing and kept again, a chart linked to a table, and its room inside a tile.
  - Holds pieces of other parts: Filter: a table's filters handed to the page's filters (lines 75-83); Chart: what every chart shares: a chart linked to a table (lines 84-125); A grid: the room round a table in a tile (lines 126-130).
  - Worth knowing: Pure. It writes a tile and a slide's thing by hand (lines 112, 122), so it knows both forms.
- `templates/sortcard.js` (97 lines): The small card that sorts a sheet by one column, then another, and lets a person put a column's values in an order of their own.
  - Holds pieces of other parts: Counting and data rules: an own order begun, laid on the values there are now, and kept (lines 11-20); Words and the look: its sentences in three languages (lines 81-93).
  - Uses of a higher tier: Right panel, Parts of the screen, Filter, The shell.
  - Worth knowing: It also carries sentences of the saved views and of the page (lines 88-92), which are not its own. Two entries of its list of words are empty by a stray comma (86, 91).
- `templates/views/lib/widgets/tablook.js` (64 lines): The look of a chart that is a table: its total row and its colours by value, by the same rule a sheet of cells uses.
  - Holds pieces of other parts: Counting and data rules: totals, averages and changes of a column (lines 52-61).
  - Worth knowing: It needs both the sheet's rules and the slide's drawing part to colour a cell; until those are loaded it colours nothing.
- `templates/canvas/tables.js` (52 lines): Passes the table’s and the formulas’ rules on under the names a slide uses, works out column widths, and lays accounting and slanted words in a cell.
  - Worth knowing: Almost only hand-overs (wiring) between the slide and the shared table rules; it goes when each asks the rules itself.
- `templates/howmade.js` (34 lines): Says beside a total whether it was added up or averaged, in the longest form that has room, and draws that small word in a table's cell.
  - Holds pieces of other parts: Counting and data rules: which word a total needs, and which form fits (lines 16-20, 31).
  - Uses of a higher tier: The shell.
  - Worth knowing: By its own comment also asked by pivots, the show, the downloaded page and the presentation file, so its rule half must stay reachable by all of them. Reaches the languages through the shell.
  - Why this place: The table that shows it. It counts nothing; it decides a word and draws it beside a total.
- `templates/editor/figtable.js` (31 lines): The card Colour by value for a chart that is a table: it lends the shared table card the chart’s cells and writes the rules back.
  - Uses of a higher tier: Right panel.
  - Worth knowing: A good pattern: a place hands only what is its own; no rule of colour stands here.
  - Why this place: Built on the table’s own card, but what it changes is a chart’s look.
- `templates/dyes.js` (26 lines): Gives a colour the name a person would use (light red, dark grey) and draws the small sample shown beside it in a column's filter and order.
  - Holds pieces of other parts: Words and the look: a colour's name from its shade (lines 6-13); Words and the look: its sentences in three languages (lines 22-23).
  - Uses of a higher tier: The shell.
  - Worth knowing: Line 22 also carries sentences of the sort card and the cell menu that are not about colours. It reaches the languages through the shell.
  - Why this place: It serves a table's filter and order by colour, but naming a colour is a rule any thing could use.

## Its pieces in other files

- Table: in `templates/canvas/renderer.js`, lines 430-594.
- Styles, drawing: in `templates/cells.js`, lines 1840-1859, 2494-2495, 2729-2818.
- Table’s look: in `templates/canvas/slides.js`, lines 226-308.
- A table's look: in `templates/sources.js`, lines 1529-1586.
- Colour by value: in `templates/canvas/renderer.js`, lines 175-212.
- Table: in `templates/styles/portal.css`, lines 1552-1577.
- Where what was typed begins, empty edges cut off, usual names: in `templates/sheetface.js`, lines 342-355.
- Which card fits which kind of choice, and why it opened: in `templates/tguide.js`, lines 20-25.
