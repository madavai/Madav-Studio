# Dashboard: what the reading found

The part `packages/process-dashboard`. Read from the Studio that exists at its state 1b653ab0, 27 December 2026, each file whole.

## Its files today

- `templates/views/lib/kpihost.js` (1,819 lines): Makes a whole dashboard page from a table of data: filters, chips, tiles proposed by rule, and what its downloaded page and workbook hold.
  - Holds pieces of other parts: Hand on: workbook writer (lines 14-120); Chart: what every chart shares: engine joined to rows (lines 122-302); Hand on: page's file (lines 304-656); Filter: filter row (lines 672-1107); Filter: filter state (lines 1319-1409); Words and the look:
    own words (lines 1410-1433).
  - Uses of a higher tier: The shell.
  - Written twice: templates/viewer.js: counting under filters
  - Worth knowing: Slides call it too. Reads the device's store.
  - Why this place: Both. The chart needs some 100 lines; page and built tiles are the dashboard's.
- `templates/views/lib/widgets/kpi.js` (1,645 lines): Draws one chart from its description, and runs the dashboard round it: tabs, steps, looks, connectors, saved views, keeping, Undo.
  - Holds pieces of other parts: Chart: its forms: scorecard, forecast (lines 1-140); Chart: what every chart shares: one chart drawn (lines 141-348); Steps and motion: steps, play (lines 350-849); A grid: connectors (lines 850-966); A grid: placing (lines 1138-1334).
  - Uses of a higher tier: The shell.
  - Worth knowing: One engine stretch.
  - Why this place: Goals, forecast, what changed take 140 lines, counting and drawing mixed. Most is the dashboard.
- `templates/views/lib/widgets/reading.js` (869 lines): The window About this data, the rows behind a figure, what the assistant may read and put, all the engine answers to others, and the drawing of the whole board of tiles.
  - Holds pieces of other parts: Parts of the screen: About this data, rows behind a figure (lines 1-221); Chart: what every chart shares: what the engine answers (lines 300-524).
  - Uses of a higher tier: The shell.
  - Worth knowing: A stretch of the one engine. Lines 300-524 are its doorway for others.
  - Why this place: To be split. The profile is already asked of the ground; the board is the dashboard's.
- `templates/views/lib/widgets/heads.js` (755 lines): What stands round a tile on a dashboard: one chart downloaded, a tile copied or sent elsewhere, live tiles, ideas, its three dots, its edges, saved views.
  - Holds pieces of other parts: Hand on: a chart downloaded (lines 1-23); Chart: what every chart shares: forms it can take (lines 231-316); Find, ideas and help: ideas (lines 326-450); The workbench and the hands: dots, edges (lines 461-610).
  - Uses of a higher tier: The shell.
  - Worth knowing: A stretch of the one engine.
  - Why this place: One chart downloaded by itself is hand on. Most of the rest changes the dashboard's own tiles.
- `templates/views/lib/widgets/window.js` (406 lines): Draws a dashboard's tiles of words, pictures, controllers, tables and living blocks, dresses a tile, and writes them as values for a downloaded file.
  - Holds pieces of other parts: Appearance: a tile's look, also 359-373 (lines 237-275); Hand on: things as values for a file (lines 276-358); Bring in: typed figures edited (lines 375-405).
  - Uses of a higher tier: The shell.
  - Worth knowing: A stretch of the one engine. Its name and lines 1-6 speak of a window that has mostly gone.
  - Why this place: Hardly a chart in it: it holds other things inside a dashboard's tile.
- `templates/views/sheet.js` (187 lines): Draws the page of any dashboard made from a file: hands its data to the engine, adds joined sources, places the page's tools and makes its spreadsheet file.
  - Holds pieces of other parts: Counting and data rules: figures of a joined source (lines 10-28); Keeping and sharing: the name a page's answers are kept under (lines 29-51); Hand on: its rows as a spreadsheet (lines 76-93).
  - Uses of a higher tier: Data source, The shell.
  - Worth knowing: It asks the data source process for columns and joins; a dashboard may not use another process, so that rule must come down to the ground.
- `templates/tilecopy.js` (160 lines): What a copied tile keeps, turns or leaves out, here, on another dashboard or with a whole dashboard; and a copy that follows its original.
  - Written twice: Sendto also says what lands on another dashboard
  - Worth knowing: One table (41-45) names every place where a kind of tile holds an id: each new kind must add its line.
  - Why this place: It speaks only of dashboards, their data sources, tabs and tiles; the workbench merely calls it.
- `templates/editor/dash.js` (133 lines): A whole dashboard opened in the editing screen: taken in, given back, drawn anew, and the copy, paste and order of its tiles.
  - Holds pieces of other parts: The workbench and the hands: what a hand holds (lines 46-72); The workbench and the hands: tile actions (lines 136-181).
  - Worth knowing: Here the workbench knows which process it stands in.
  - Why this place: The screen’s hands, but written for one process, the dashboard.
- `templates/views/lib/widgets/standing.js` (89 lines): Gathers what a reader changed on a dashboard's tiles while reading, so that Save what shows keeps it, and lets go of it when a view is opened.
  - Worth knowing: A stretch of the one engine. It must know every kind of thing a visit can change (a list of names in line 8): a new one forgotten here is silently lost on saving. A table's pressed order (line 16) is asked by the table forms.
- `templates/views/lib/widgets/tabs.js` (86 lines): The rules of a dashboard's tabs: their names, order, adding, renaming and removing, and which one shows.
  - Worth knowing: Pure and complete. The rule of a dashboard's steps asks it, so if it stays in the process that tool would look upward; the grid layout is the other place it could live.
- `templates/views/lib/widgets/twotabs.js` (74 lines): Joins the work of two browser tabs on the same dashboard, so that neither writes over the other, and says when a change gave way.
  - Uses of a higher tier: The shell.
  - Worth knowing: A stretch of the one engine that swaps its private values while it reads another record: dangerous to split. It also shows the message. The joining itself is asked of templates/join.js, which is not in this lot.
  - Why this place: The rule of joining is the ground's; this applies it to a dashboard's views, tiles and line of Undo.
- `templates/views/lib/widgets/way.js` (32 lines): Says which saved view, tab and controllers a dashboard shows, takes them in again from a link, and makes the button that copies a link.
  - Holds pieces of other parts: Working together: the button Copy a link to this view (lines 25-30).
  - Worth knowing: A stretch of the one engine.

## Its pieces in other files

- The doorway for the editing screen: in `templates/views/lib/widgets/hand.js`, lines 873-1218.
- A tile's values set: in `templates/views/lib/widgets/hand.js`, lines 663-872.
- Tiles made, copied, renamed: in `templates/views/lib/widgets/hand.js`, lines 483-660.
- Names, empty one: in `templates/shell/documents.js`, lines 212-377.
- A dashboard packed, sent, put in place: in `templates/shell/mine.js`, lines 22-143.
- Sample tiles: in `templates/editor/sections.js`, lines 318-370.
- Stand-ins: in `templates/editor/head.js`, lines 277-321.
- Made, copied: in `templates/shell/documents.js`, lines 1272-1311.
- The charts picked for a new dashboard: in `templates/views/lib/widgets/inserts.js`, lines 81-104.
- A change kept, or held for the visit: in `templates/views/lib/widgets/markmenu.js`, lines 37-56.
- The answers given to the shell: in `templates/views/lib/widgets/handon.js`, lines 60-76.
