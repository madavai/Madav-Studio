# Data source: what the reading found

The part `packages/process-data-source`. Read from the Studio that exists at its state 1b653ab0, 27 December 2026, each file whole.

## Its files today

- `templates/shell/documents.js` (2,813 lines): Nearly all is the data sources: brought in, read, copied, saved, refreshed, joined. Around it, home documents and backup.
  - Holds pieces of other parts: The shell: documents, folders (lines 1-90); Bring in: large file (lines 91-163); Dashboard: names, empty one (lines 212-377); Dashboard: made, copied (lines 1272-1311); Links between documents: formulas across sources (lines 1409-1557); Keeping
    and sharing: backup (lines 2763-2812).
  - Uses of a higher tier: Dashboard, Presentation, The shell.
  - Worth knowing: A dashboard and a source lie in one list and one record. All lines not named in the cuts are the data source's. Glued piece.
  - Why this place: Mostly one process.
- `templates/sources.js` (1,926 lines): Every rule of a data source that needs no screen: what it is, its columns, tabs, copies, looks, links, what draws on it, how it is cut into parts to be kept, and what goes into a file.
  - Holds pieces of other parts: Links between documents: who reads what, joins, sheets read by address (lines 287-383, 749-830, 1136-1351); Counting and data rules: own columns, changes, headings, health (lines 405-484, 569-748, 1353-1411); Hand on: cells for a file (lines
    916-1048); Keeping and sharing: parts (lines 1049-1135); Table: a table's look (lines 1529-1586); Formulas: a workbook's formulas (lines 1596-1724).
  - Worth knowing: Many files labelled ground call it.
  - Why this place: A large part is ground that formulas, sheets and versions also ask.
- `templates/views/data.js` (1,385 lines): A data source's own page: its rows as one sheet, read or edited, with its tools, a column's card, checks, formula bar, look, tabs and saving.
  - Holds pieces of other parts: The workbench and the hands: formula bar, menu, panel (lines 967-1267).
  - Uses of a higher tier: The shell.
  - Worth knowing: One closure of 1,350 lines with many shared states. Listens to keys on the whole page in several places.
- `templates/sheetface.js` (358 lines): Lays a kept data source out as the one sheet its page shows, answers what the page asks of its rows (order, filters, totals), and says what of the sheet a save keeps.
  - Holds pieces of other parts: Formulas: a column's formula worked out for every row (lines 317-341); Table: where what was typed begins, empty edges cut off, usual names (lines 342-355).
  - Uses of a higher tier: Dashboard.
  - Worth knowing: It asks the dashboards' part once what day it is. It uses the grid's rules of order and filter (grid.js).
- `templates/shell/watched.js` (257 lines): A data source that follows a folder: looks in it, reads the newer file, tells the person, uses it or sets it aside, with Undo and a menu.
  - Uses of a higher tier: The shell.
  - Written twice: Reading and joining a newer file follows the same steps as an upload by hand in shell/documents.js
  - Worth knowing: What is watched is 8-92, the newer file read, used and undone 93-203, notices and the menu 204-247. Holds hidden names of shell/documents.js and shell/drive.js. Glued piece.
  - Why this place: The rules are templates/watch.js; this part works by the data source's own functions, for no other process.
- `templates/shell/versions.js` (64 lines): Earlier versions of a data source: the list of them, one looked at, compared, brought back, its Undo, and finishing a bring-back that was cut off.
  - Uses of a higher tier: The shell.
  - Worth knowing: 64 long lines that call hidden names of shell/documents.js (saving, tabs, drawing again); it moves only with them. Glued piece of the shell.
  - Why this place: The rules and the window are other files (tool-undo); this one is only what a data source answers, tab by tab, by the source's own names.
- `templates/sheetviews.js` (43 lines): Keeps on this device how a person last filtered and ordered a data source, and the views they gave a name.
  - Uses of a higher tier: Dashboard.
  - Worth knowing: It asks the dashboards' saved views for the rule of a name, so one process uses another; that rule must go down. Writes the browser's storage directly.

## Its pieces in other files

- The same for sources, dashboards: in `templates/shell/archive.js`, lines 116-204.
- Its page: in `templates/styles/portal.css`, lines 3019-3073.
- Link to a data set: in `templates/editor/tabletools.js`, lines 238-291.
- Source tiles: in `templates/views/home.js`, lines 1100-1150.
- Which unused sources are set aside: in `templates/workspace.js`, lines 235-283.
- A data source's sheet as it stood, drawn with its marks: in `templates/verslist.js`, lines 17-33, 36-41.
- What a data source offers others: in `templates/shell/themes.js`, lines 997-1013.
