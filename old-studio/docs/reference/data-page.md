# Data Factory: the list Data sources and a data source's own page (the full text)

The full text of the rules that `.claude/rules/data-page.md` holds in short: the steps that built the list Data sources on the
home and a data source's own page (DA3a on), each section as its step wrote it. They stood in `docs/reference/data.md` until
21 December 2026 and were moved here as they stood, when the rule file was split by subject; the owner's standing choices, the
one profile, the one grid, the third surface and the build's ways stay in `docs/reference/data.md`. Read the part you change
here before changing it; a step writes its rules here in full and in the rule file in one line each.

## A data source's own page, read only (step DA3a; decisions 9020 to 9024)
**(Since step TE2d, 23 December 2026: the page's table is the one sheet, read; what is said here of a description over the kept record holds of what that sheet reads; `docs/reference/data-sheet.md`, "A data source's view and its edit are one sheet".)**

The owner (20 December 2026, chosen "Its own page"): the Data screen is the data source's own page, at `#data-<id>`, opened from a
dashboard's one button "Open in Data Factory"; never tabs inside a dashboard. DA3 was cut into five parts; DA3a is the page and the
ways to it, and nothing that changes data.

- **The page and its address (decision 9020)**: every source of the reader's own (a dashboard made from a file, from pasted cells or
  from typed figures) has the page `#data-<id>`, `<id>` being that page's id. `PORTAL.sources.route(id)` gives the address and
  `PORTAL.sources.idOf(route)` its reverse. The route is made and unmade where the page's own is (`pgRoute` and `pgRemove` in
  `templates/shell/documents.js`), its trail Home, the folder if any, the name; a dashboard drawn from another's file (`of`) and an
  empty dashboard are no source and have none. The view is `templates/views/data.js` (`PORTAL.view("data", …)`), its script
  `view-data` in `templates/shell.html` beside `view-sheet` without `data-part`, so a downloaded file does not hold it (it holds no
  page from a file). An address that names no source goes where a missing `#page-<id>` goes today: the home, with no words of its own.
- **The source as values (decision 9021)**: `PORTAL.sources.record({ page, data, w, pages, far })` reads the page's entry and its
  kept record as they are today (nothing renamed, nothing new kept, no row copied) and answers `{ id, name, file, typed, rows, cols:
  [{ key, label, kind, what, icon }], when, watch, meta, used, also, route }`. Its `meta` is `PORTAL.sources.line`'s own words (the
  file, or "Typed or pasted figures", the rows, when loaded) with how many columns after the rows: one maker of the parts (`parts`),
  never a second wording of the same fact. `watch` is U12's or U13's line as it is said today. The shell hands the record over,
  `PORTAL.shell.pages.source(id)`, and says the address of the source a dashboard draws on, `PORTAL.shell.pages.dataAt(page)` ("" for
  the portal's own pages and where there is none).
- **What a column is, one list (decision 9022)**: `PORTAL.sources.KINDS` (`month`, `dim`, `sum`, `avg`, `off`, each its words and
  its icon's paths) is the list Bring your figures and Column kinds drew from as `BR_KINDS`; they now read it, and so does the grid's
  slot `.gd-k`: a column of a grid's description may carry `icon` (the paths), `what` (the words, the slot's title) and `is` (the
  kind as the place names it); left out, the slot stays empty. They are not `PORTAL.icons`' (the one icon picker's chosen icons).
- **The whole table through the one grid**: a description over the kept record, no row copied: `at(i, c)` the cell where it stands
  (a grouping's index written by its name, a month's key, a figure's number), `facts(c)` from `PORTAL.profile.of` of the record,
  asked once through the ledger, `foot` the added-up figures' totals by the engine's exact sum (`PORTAL.exact.add`), an averaged
  figure left empty. The grid's search, sort and filters are the page's own. The page takes the screen's height (the grid what is
  left, scrolling inside itself; on a phone above the tab bar) and never scrolls sideways.
- **The bar on this kind of page (decision 9023)**: `PORTAL.barplan`'s kinds gain `data`: whatever the page says it can do, the bar
  holds Theme and Settings alone, beside the shell's Back, Forward and title; a phone's sheet the same. `isPage` is false for it (no
  Present, no Download of it), and what walks every route (the portal as one plain file, the assistant's list of pages) leaves it out.
- **The ways to it (decision 9024)**: on a dashboard made from a file, the icon tile "Open in Data Factory" (`#src-df`, first in
  `srcHere`'s place on the title's row; an icon tile as the page's other tools are since PT1, its words on hover and as its name);
  in About this data (under its head's line) and in the lines window (on its bar) the same words as a link (`dataLink` in
  `views/lib/widgets/reading.js`), only where the page's source is the reader's own. Not on the portal's own pages (DA3c), not in a
  downloaded file. A dashboard of tiles sent from other dashboards has no button of its own. The lines window stays as it is: it
  shows what the page's filters let through, the data page the whole source. Your data sources stays as it is in this step.
- **What it does not do yet**: the file's acts and Edit the figures are not on the page (DA3c2, DA3c3; the columns' acts and a
  column of the reader's own are there since DA3c1, below); Used on links the dashboards and says the charts on slides and other pages
  in words, not each as a link; the home has no tile of it (DA3b); no row of Admin Control.
- **Its checks**: `tools/check-sources.mjs` part 4, `tools/check-barplan.mjs` (the kind `data`), the walkthrough block "A data
  source's own page (plan step DA3a …)", the Help's entry "Open a data source" (chapter Data and sources).

## The columns' acts on a data source's page (step DA3c1; decisions 9025 to 9028)

The owner (20 December 2026): "I want to make sure we are not duplicating the same thing in Data Factory and dashboards"; chosen:
**"Data Factory only"**. DA3c (the acts on data moved to the page) is cut in three: DA3c1 the columns' acts, DA3c2 the file's acts
(Upload, Folder, Drive), DA3c3 Edit the figures in the page's own grid. This is a move, never a removal of a capability: everything
each act does it does after the step, from the data source's page.

- **The reader's own columns by one rule (decision 9025)**: `PORTAL.sources.derive(d)` in `templates/sources.js` is `derive` of
  `templates/views/sheet.js` moved as it was, pure: a table in, the table with the reader's own columns worked out (values put
  together under one name, a figure in bands, a formula of two figures row by row), `own` naming them by their ids; a column whose
  base is gone is not made, an empty cell gives no value, the filters and the averaged figures go along, a table with no such column
  comes back as it is. The dashboard (`views/sheet.js`) and the page (`views/data.js`) ask it; no second copy stays.
  `PORTAL.sources.record` reads the derived table's columns: a column of the reader's own is in `cols` with `own` (its id) and the
  words "Grouping, a column of your own" or "Figure, added up, a column of your own" (French and Spanish through the app's words).
  A link is in the record as values, `links: [{ id, text }]` ("<its column> → <the other source's title>"), by
  `PORTAL.sources.links(d, at)`, `at(id)` handing the other source's kept record (the shell hands `pgData`); only a link that holds
  (the other source and both columns there) is said. The measures a link gives stay the dashboard's (`linked` in `views/sheet.js`).
- **The acts stand on the page, once (decision 9026)**: at the right of the page's head a row of tools as a dashboard's are (icon
  tiles, `btn sh-tool ico`, the words on hover and as the accessible name: observation 304): Add a column (`#ds-column`), Link with
  another file (`#ds-link`), Column kinds (`#ds-kinds`), shown where `PORTAL.shell.pages.can()` says the reader may change pages;
  each calls the shell's act as it is (`pages.column(id)`, `link(id)`, `kinds(id)`) and opens the window it opened, word for word.
  Under the head's line "Your columns" and "Linked" (`#ds-own`), each a chip with its cross (`pages.drop(id, "calc" | "links", …)`),
  as a dashboard listed them. The grid is over the derived table: a column of the reader's own stands after the file's with the icon
  of what it is. A dashboard made from a file no longer has the three tiles nor the two lines: they are deleted from its code, its
  button "Open in Data Factory" leads to them; it draws the reader's own columns and the linked figures exactly as before. Its other
  tools stay in this step (Edit the figures, Upload, Folder, Drive, Upload a budget, Save as, Sources, Remove this page). The bar's
  plan for the kind `data` stays (Theme and Settings). No row of Admin Control (these are core to data alone).
  (Step NW1: Save as is out of the code; "The New screen; Save as out of the code", `docs/reference/templates.md`.)
- **The reader stays on the page after a change (decision 9027)**: the engine knows a page's columns and measures from its first
  drawing, so `pgAgain(id)` (`templates/shell/documents.js`) opens the app afresh, as before. Asked while the address is the source's
  own page (`#data-<id>`) it keeps that address across the reload: the reader stays there and sees the change (a column in the grid,
  a kind's new icon, a link listed), and the dashboard draws afresh when it is opened next. From anywhere else it leads to the
  dashboard, as before.
- **A dashboard drawn from another source (decision 9028, replaced by decision 9060 of step DA3g)**: as built in DA3c1 a dashboard
  "of the two" (Link with another file > Make a new dashboard of the two) kept its own columns and links apart from its source's
  and alone kept Add a column, Link with another file and the lines "Your columns" and "Linked". Since step DA3g it has none of
  them: its columns and links are its source's, on the source's page (see "A dashboard only reads"); nothing it kept is lost.
- **The older checks brought over (the rule of WK1)**: the walkthrough's block "A page from a file, kept up" presses the three acts
  and reads the chips on the data source's page and what the dashboard draws on the dashboard; the block PT1 counts the dashboard's
  seven tools and reads the three on the data source's page by the same measures; DA3a's block says the page holds the columns'
  three tools and no other.
- **Its checks**: `tools/check-sources.mjs` part 4b; the walkthrough block "The columns' acts on a data source's page (plan step
  DA3c1 …)"; the Help's entry "Add a column of your own" says where the tool stands now.
- **What it does not do yet**: the file's acts (DA3c2) and Edit the figures (DA3c3) are still on the dashboard; Link with another
  file and Column kinds have no entry of the Help of their own (they had none before); the film of "Add a column of your own" still
  plays on the sketch of a dashboard.

## Edit the figures on a data source's page (step DA3c3; decisions 9039 to 9043)
**(Since step TE2d, 23 December 2026: the sheet that is typed in is the very one the page shows, and nothing moves; `docs/reference/data-sheet.md`, "A data source's view and its edit are one sheet".)**

The owner (20 December 2026): "I want to make sure we are not duplicating the same thing in Data Factory and dashboards"; chosen:
**"Data Factory only"**; and, on the cells typed into in Edit the figures, in Bring your figures' "Type in" and in the editing
screen's Bring figures: **"House typeface in all three"**. DA3c is cut in four: DA3c1 the columns' acts (built), DA3c2 the file's
acts (built), DA3c3 Edit the figures in the page's own grid (this step), DA3c4 the page of a source of the portal's own. A move,
never a removal of a capability: what the dashboard's tile did, the data source's page does.

- **The tool on the page, once (decision 9039)**: `templates/views/data.js` draws Edit the figures (`#ds-figures`), an icon tile
  last in the row at the right of the head, the words on hover and as the accessible name, where `PORTAL.shell.pages.can()` says
  the reader may change pages and the shell says the source's figures can be typed (`PORTAL.shell.pages.figures(id)`, the rule
  `pgCells` as it is: figures typed or pasted, or a small table read from a file, up to 59 rows and 12 columns; a larger one is
  changed with a newer file). No rule of the page's own and no second copy of `pgCells`, `pgTidy` or `pgRetype`.
- **The page's own table becomes the cells (decision 9039)**: a click draws, in the place of the search and the table, the one grid
  in its edit mode (`PORTAL.grid` with `mode: "edit"`, the id `ds-fig-grid`, `input[data-r][data-c]`, row 0 the headings,
  `#ds-fig-grid-row`, `#ds-fig-grid-col`) over the shell's cells, with the place's limits (60 rows by 12 columns) and the words the
  chart's own window says (the lead over the grid, the note under it, what the figures mean), and **Save the figures**
  (`#ds-fig-save`) and **Cancel** (`#ds-fig-cancel`) under it. The tool stands pressed meanwhile (`aria-pressed` and the house's
  pressed look of an icon tile, the class `on`) and the other tools of the row stand away, as the search and the filters do, so
  nothing typed is lost by a stray click; they come back after Save or Cancel. A second click on it, Cancel, or
  leaving the page lets the typed cells go: nothing is changed until Save. Never a second grid, never a window over the page.
- **Save, and the reader stays (decision 9040)**: Save calls `PORTAL.shell.pages.retype(id, cells)` as it is (the same fixed
  rules as when the figures were first kept; the same name and kind is the same column, so every chart drawn from them keeps its
  form, size and place); the page is drawn afresh in read mode with the new rows and the head's line, and says once over the table
  (`#ds-said`) that the figures were changed and, where a column went, "No longer there: …" and that a chart that used it says so
  in its tile. What `retype` refuses (an empty grid: "Write a first row with the names of the columns, then a row per line.";
  a browser that cannot keep it) is said on the grid's last line (`#ds-fig-msg`) and nothing is changed. The dashboards drawn from the
  source are made again by `retype` itself (`PORTAL.sheetAgain`) and show the figures when opened next.
- **A dashboard has no tile Edit the figures (decision 9041)**: `sheet-figures` is deleted from `templates/views/sheet.js` with
  its hover words (and their French and Spanish); "Open in Data Factory" leads to it. The line "Edit the figures" of the window
  Your data sources (deleted in DA3b3) opened the data source's page with its cells to type in, where it clicked the dashboard's
  tile before.
- **A chart's own Edit the figures is not this step's**: the entry `figures` of a chart's three dots (the core engine's one head,
  `chead.js`, `heads.js`, `hand.js`) and the window it opens where the chart stands (`openFigures`, `window.js`, `reading.js`), on
  a slide and on a dashboard, are not touched. (Since step DA4h a dashboard's chart leads to this page with its sheet open; the
  window is a slide's: see "A dashboard chart's figures edited in the Data Factory".)
- **When the newest file was loaded (decision 9042)**: DA3c2 found that the head's line kept the date of the first file after a
  newer one was used (the list's entry keeps `when` of the day the source was made, which also orders the home and decides what
  an older source is, so it is not moved). The kept record now says it itself: `pgSave(id, data, what, newer)` writes
  `source.loaded` (the moment, as the keeper's `when`) only when a newer file is being used, by hand (`pgRefresh`), by a folder or
  by a drive (`wtUse`); Undo of a watched file gives the record before back, with the date it had. `pgRetype` carries it over
  (figures changed are no newer file); Column kinds, a column and a link keep the record's `source` as it is. The pure rule
  `PORTAL.sources.record` reads it where it is a date and otherwise the entry's `when`, so a record kept before reads as before;
  the head's line and the tile on the home follow (`tools/check-sources.mjs`). Nothing else is kept and nothing is renamed.
- **The typed cells' typeface (decision 9043)**: the cells of the one grid's edit mode say `font-family:var(--font)`, the app's
  own typeface through the theme's step, once, in `templates/styles/gridedit.css` (a text field otherwise wears the browser's own
  face); the shell's window "Bring your figures" no longer says a face for them (`font:inherit` under `.br-card` is gone). The
  cell in hand shows one focus ring, the grid's own: the same rule says `outline:0` (the page's stylesheet drew a second one), and
  `.br-card` no longer says it for itself. The three places follow by themselves: Edit the figures (the page and the chart's window), Bring your figures' "Type in", the
  editing screen's Bring figures. `templates/editor/` is not touched.
- **Help and words**: a new entry of the Help, "Edit the figures" (`edit-figures`, the chapter Data and sources), says both ways
  (a chart's three dots; a dashboard > Open in Data Factory > Edit the figures) and its spot is the dashboard's button; French and
  Spanish for what Save says. No row of Admin Control.
- **Checks**: the walkthrough block "Edit the figures on a data source's page (plan step DA3c3"; the typeface in the three
  places is held in the block "One grid, edit mode"; the blocks that named the dashboard's tile (PT1's row of tools, the chart on
  an empty dashboard, DA3c1's and DA3c2's rows of tools) are brought to what the app does, each with a note naming this step.
- **What it does not do yet**: a hand-kept table past 59 rows (DA7); the page of a source of the portal's own came with DA3c4a.

## The file's acts on a data source's page (step DA3c2; decisions 9034 to 9038)

The owner (20 December 2026): "I want to make sure we are not duplicating the same thing in Data Factory and dashboards"; chosen:
**"Data Factory only"**. DA3c is cut in four: DA3c1 the columns' acts (built), DA3c2 the file's acts (this step), DA3c3 Edit the
figures in the page's own grid, DA3c4 the page of a source of the portal's own. This is a move, never a removal of a capability:
everything Upload, Folder and Drive did on a dashboard made from a file they do after the step, from its data source's page.

- **The three switches on Data (decision 9034)**: the rows `up`, `fold` and `drive` of `templates/register.json` are `"data": "on"`
  (they said `later:DA3`): Admin Control's column Data Factory shows a working switch for Upload a file, Connect a folder and Connect
  a drive. Off hides that tool on a data source's page and keeps what was made (a folder watched stays kept and goes on being looked
  in); Dashboard and Slides are untouched. `PORTAL.bringin` (`templates/bringin.js`) takes the surface `data` wherever it takes
  `where` (`ways`, `can`, `dropWhy`, `go`); the one question stays `PORTAL.core.allowed(row, where)`. A place of neither surface
  (the home's band, Bring your figures, the icons) still asks Dashboard and Slides only (observation 275), so a way off on Data
  changes nothing there. Chart and Collect while reading stay `later:DA3`. The three cleaners of the switches needed no change (a
  kept value that names `data` already passed them, step DA0). Rule (g) of `tests/test_core_engine.py` holds that each of the three
  is asked on Data: the data source's page asks each by name.
- **The three tools on the page, once (decision 9035)**: `templates/views/data.js` draws Upload (`#ds-newer`: a newer version of
  this file), Folder (`#ds-watch`: once a folder is watched "Watching <folder>", or "Following <drive: file>", a click opens its
  menu Check now, Autopilot, Stop watching) and Drive (`#ds-drive`), first in the row at the right of the head, before Add a column,
  Link with another file and Column kinds; icon tiles, the words on hover and as the accessible name. They show where
  `PORTAL.shell.pages.can()` says the reader may change pages, the source can take them (`PORTAL.shell.watch.can(id)`) and the
  row's switch is on for `data`. Each calls the shell's act as it is: `PORTAL.shell.pages.refresh(id)` (the card "Use this newer
  file for …?" with Replace or Add), `PORTAL.shell.watch.start(id)` (the device's folder chooser at once) or `menu(id, anchor)`,
  `PORTAL.shell.drive.start(id)` (the drive's own sign-in and picker at once). A way that cannot act stays in its place, greyed,
  its reason on hover and on a tap (observation 395): what `PORTAL.shell.watch.ways("data")` says (`wtWays` takes the surface; every
  other place asks for a dashboard's as before). The greying and the words were moved from `views/sheet.js`, never copied: only the
  data source's page draws these three for a source of the reader's own.
- **A dashboard has none of them (decision 9035)**: `sheet-newer`, `sheet-watch` and `sheet-drive` are deleted from
  `templates/views/sheet.js` with `grey`, `wy`, `WF` and the class put on them; the class `src-tile` itself stays (Upload a budget
  and the shell's line `srcHere` wear it). A dashboard drawn from another source loses its Upload too (it loaded the other source's
  file; that source's page has it, and its "Open in Data Factory" leads there). Upload a budget keeps its place at the right of the
  title's row, right after "Open in Data Factory". Edit the figures (DA3c3), Save as, Sources and Remove this page stay.
  (Step NW1: Save as is out of the code; "The New screen; Save as out of the code", `docs/reference/templates.md`.)
- **Asked for the surface `data`, and the reader stays (decision 9036)**: an act on a source started while a data source's page
  shows brings through the engine with `where: "data"` (`srcAt` in `templates/shell/documents.js`; from every other place
  `dashboards`, as before). After a newer file is used the reader stays on the page: the card's Replace or Add opens the app afresh
  at the same address; a file a watched folder or a drive brings (Use it, autopilot, Undo), a folder chosen or let go draw the page
  afresh where it shows (`PORTAL.dataAgain`, asked by `wtRepaint`): the rows in the grid, the head's line. The dashboard draws the
  newest figures when it is opened next and keeps its tiles, tabs and layout (`wtAgain`, `PORTAL.sheetAgain`, as before).
- **The head's line says the newest file's name (decision 9037)**: a source's list entry keeps the name of the first file it was
  made from; the kept record says the newest (`source.file`). `srcRecord` hands the record's own name to `PORTAL.sources.record`,
  so the page's line and the source's tile on the home say the file in use; a source of typed or pasted figures is said as its entry
  says. Nothing new is kept. The date in the line is still the list entry's (when the source was first loaded).
- **Notices as they are (decision 9038)**: the floating notice of a watched folder is the same notice; told
  while the data source's page shows it carries "Open it" too, which leads to the source's dashboard, as from every place that is
  not that dashboard (`wtHere`, `wtOpen` unchanged). The bar's plan for the
  kind `data` stays Theme and Settings (step DA3a), so on the page a waiting file is told by its notice (the bell that also counted it,
  on a data source's page since step DA3f, is out of the code since step CL7: observation 477).
- **Not touched**: the window Your data sources (deleted in DA3b3), Bring your figures, the editing screen's ways.
- **The older checks brought over (the rule of WK1)**: the walkthrough's blocks "A source watches a folder" (U12) and "Choose from
  my drive" (U13) open the data source's page and press the tools there (U12 reads the bell on the dashboard); "Keep my work in my
  drive" (DS1), "Your data sources" (U17), CS1, "A page from a file, kept up", PT1 (the dashboard's four tools, the page's six),
  DA3a's and DA3c1's blocks read the three where they stand now and hold that the dashboard has none; `tests/test_pagetools.py`,
  `tests/test_drive.py` and the planted cases of rule (g) follow.
- **Its checks**: `tools/check-core.mjs` (the three rows working switches on data), `tools/check-bringin.mjs` (the surface `data`;
  each way off there alone); the walkthrough block "The file's acts on a data source's page (plan step DA3c2 …)"; the Help's
  entries "Choose a newer file from your drive" and "Bring a file in" say where the tools stand now.
- **What it does not do yet**: Edit the figures is still on the dashboard (DA3c3); the films of the two Help entries still play on
  the sketch of a dashboard; the line's date does not move with a newer file.

## A dashboard only reads (step DA3g; decisions 9060 to 9064)

The owner (20 December 2026, about 20:45 UTC): "I am thinking of making a dashboard-only view. Dashboards cannot edit data or modify
data. Data modification is always in Data Factory. Also, I'm planning to remove the upload option in the dashboard. If a user wants
to bring in a new file, upload a new file, or modify a new file, playing with data stays in Data Factory. The dashboard is just a
KPI view of playing data and presenting it. ... Make the [planning] for making a dashboard absolutely zero options to modify data."
The owner's answers (selectable prompts, each with pros and cons): "Yes, keep the one-move start" (step DA3d); a chart's own typed
figures: "Its figures become a small sheet" (after DA4a); a drawn dashboard's Add a column and Link: "To the source's page, shared"
(this step).

- **The rule**: a dashboard only reads. Every change to data and every file belongs to the Data Factory. Choosing is not changing:
  a dashboard keeps its filters, groupings, sorting, the measure and the form of a tile, saved views, notes, its arrangement, its
  template. A calculation that makes new data (a column, a formula, a link, a kind, a figure typed, a file) lives on the data
  source's page. Slides are not touched by the rule: a chart or a table typed on a slide stays the slide's.
- **A drawn dashboard's columns and links are its source's (decision 9060; replaces decision 9028)**: a dashboard drawn from another
  source (kept with `of`: made by "Make a new dashboard of the two", a second dashboard from a source, a template over a source)
  keeps only `of`, `title`, `filters`, `tpl` and `charts` (`pgOwn`, `templates/shell/documents.js`) and reads everything else from
  its source, its columns of the reader's own (`calc`, `calcN`) and its links (`links`) too (`pgData`). So a column or a link of a
  source is seen by every dashboard drawn from it, the source's own dashboard among them. `sheet-column`, `sheet-link` and the
  drawing of the lines "Your columns" and "Linked" are deleted from `templates/views/sheet.js`; `P.column`, `P.link` and
  `pages.drop` stay the shell's acts, asked by the data source's page alone (`templates/views/data.js`). The dashboard's "Open in
  Data Factory" opens the page of the source it draws on, as before.
- **The one rule that carries them over, `PORTAL.sources.adopt(base, own)` (decision 9061)**: pure, in `templates/sources.js`. The
  source's kept record and the drawn dashboard's own parts in; out `{ base, own, keys, moved }`: the source's record with the
  dashboard's columns and links added, the dashboard's parts without `calc`, `calcN` and `links`, and the keys that changed.
  A column of the same name and the same definition is one column, never two. A different definition under a name already there
  keeps both, the adopted one named with the dashboard's title after it ("Zone (Orders with Areas)"). An id stays wherever it is
  free in the source; where the source uses it for another column, the adopted one takes a new id after every id of both, so no
  id of the dashboard's is taken by another of its columns. A link the source has already (the same other source and the same two
  columns) is one link; another under an id already there takes a new id. `keys` maps each column key that changed (`gc1` ->
  `gc4`) and each link's measures by their start (`jl1_` -> `jl1b_`); `PORTAL.sources.rekey(value, keys)` replaces them in one
  pass (two keys that trade places stay apart) in the dashboard's `filters`, `charts` and `tpl`. Nothing handed in is changed;
  with nothing to adopt both come back as they are; the same dashboard read again in its older shape gives the same source and the
  same keys (a column adopted under the dashboard's title is recognised). Checked in `tools/check-sources.mjs`, part 4d, with a
  tile's figure the same before and after.
- **The move happens once, where the kept records are read (decision 9062)**: `pgAdopt` (`templates/shell/documents.js`), run after
  every page's record is in (`pagesIn`): a drawn dashboard that still keeps `calc`, `calcN` or `links` (kept by an older version,
  or put back from a backup) is adopted into its source; both are kept again under their own name and date, the source first, so
  a move cut short is finished by the next read; where a key changed the dashboard's kept tiles (`portal.widgets`, its own entry
  alone) are brought along by `rekey`. A second read changes nothing. "Make a new dashboard of the two" writes its link as the
  source's at once (through `adopt`, so a link the source has already stays one) and the new dashboard with no link of its own.
  A limit, named: what a reader kept elsewhere about a column whose id had to change (a saved view naming it) is not brought
  along; an id changes only where the dashboard and its source both used it for different columns.
- **The guard (decision 9063)**: `tests/test_dashreads.py` fails when a dashboard's own code offers a data act. It reads as text
  `templates/views/sheet.js`, the KPI engine
  (`templates/views/lib/`; until step CL8 also the views of the portal's own KPI pages) and the window a new dashboard starts in (`brOpen`), for a data tool's id (`sheet-column`, `sheet-link`,
  `sheet-kinds`, `sheet-newer`, `sheet-watch`, `sheet-drive`, `sheet-figures`), the shell's acts on a source (`column`, `link`,
  `drop`, `kinds`, `retype`, `refresh`, `pick`, `bring`, `make`), a chart's Edit the figures (`openFigures`), the shell's Upload
  asked for a page, the shell's line asked with its file tools (`pages.here` without `acts: false`), a folder or a drive, and
  `PORTAL.bringin`. Its one allow-list is `tests/dashreads_allowed.json`, each entry with its reason and the step that removes it:
  `budget` (Upload a budget, DA3c4), `own-pages` (the file tools of the portal's own pages, DA3c4), `chart-figures` (a chart's own
  Edit the figures, deleted by step DA4h: the list is empty since), `start` (New dashboard's start, which stays as the Data Factory's own bring-in, DA3d). The
  names are held in the guard, an entry that excuses nothing fails, and planted cases prove each rule. The data source's page and
  the home are no dashboard.
- **A file dropped on a dashboard's page (decision 9064)**: found as it stands, no dashboard page takes a dropped file: the engine's
  drop zones (`PORTAL.bringin.zone`) are the home's, the start window's, the templates', the assistant's, the icon and picture
  pickers' and the editing screen's (a picture or a logo, never data). So nothing is built: there is nothing to refuse.
- **The older checks brought over**: DA3c1's check 5b and DA3c2's check 1b, which held that a dashboard of the two keeps Add a
  column and Link with another file, now hold that it has neither and that its link is listed on its source's page.

## The Data Factory on the home (step DA3b1; decisions 9029 to 9033)

The owner (20 December 2026): "I would like to call this Data Factory. This capability, like we call slide presentation and
dashboards, this one will be called Data Factory."; chosen **"It becomes the Data Factory"**. Asked where a data source is listed
on the home: **"Only under Data Factory"**. Asked how far the old window goes: "Delete from the codebase" (step DA3b3). DA3b (Your
data sources becomes the Data Factory on the home) is cut in three: DA3b1 the kind and the reader's own sources, DA3b2 the portal's
own sources as tiles with their acts, DA3b3 the old window deleted and everything that opened it led to the Data Factory.

- **The home's fourth kind (decision 9029)**: the home's kinds read All, Dashboards, Presentations, Data Factory (French Fabrique de
  données, Spanish Fábrica de datos); the kind's id is `data` in the list `#docs-kind`, in the kept value `portal.docs-view`
  (`DV.kind`) and in `PORTAL.docsKind`. Under it the home shows one tile for each data source of the reader's own; a source's tile
  shows under neither Dashboards nor Presentations, which look and count exactly as before.
  **Under All they show too since point F222** (decision 6020). The owner (24 December 2026, observation 522), with a picture of his home:
  "When all is selected, why are data sources not shown?"; told that it was his choice "Only under Data Factory", he chose **"Show them in
  All"**: after the dashboards and presentations, in a grid of their own (`#docs-srcs`), under the heading Data sources (older ones after them
  under Older sources, with its line), the same tiles and three dots (`srcTiles`, one code for both kinds); the search under All finds them by
  the words of their name and file; the count says every document, the sources among them. The pinned row and Recently opened hold none, and a
  downloaded file lists none. The home is drawn again under All too as a watch changes (`PORTAL.docsAgain`), the open folder staying open. The
  walk's blocks "DA3b1" and "HO2"; the press of F222. **The sources are not put into
  `documents()`**: the owner chose that they never stand among the documents, so nothing that walks the documents (pins,
  the front page's arrangement, recents and the store) learns a new kind. The pinned row is not shown under the kind; the folders' row
  is since step HO2 (observation 496: `docs/reference/workspace.md`; until then a source was filed in none). The search box searches the sources' names and files, and the count
  says how many data sources. The kind is not offered in a downloaded file (a data source's page is never in one).
- **The tiles as values (decision 9030)**: `PORTAL.sources.tiles(list, keep)` in `templates/sources.js`, pure: from the records the
  shell hands in (each a `PORTAL.sources.record` with `older` and `drawn`), two groups in order, "Your figures" and "Older sources"
  (its line "Not used for N days: kept whole and not counted among the M. Nothing is removed unless you remove it.", from `keep`
  `{ days, max }`); a group with no tile is left out. A tile is `{ id, name, meta, watch, route, older, file, drawn }`: the record's
  own name, its line (`meta`: the file or that it was typed or pasted, its rows and columns, when loaded) and, where it follows a
  folder or a drive, that line (`watch`); never a second wording. `PORTAL.sources.menu(tile, can)` is a tile's three dots as values:
  Open; for a reader who may change data, Copy… (since step DA4i: the owner's D-17 changed "nothing else" here), Bring back on an
  older source and Remove, which asks a second click ("Remove: click again") and says what goes with it in the old window's words
  (the dashboards drawn from it). The home adds the folders under them (step HO2). Nothing else: a source is not renamed, pinned, archived, given an icon or saved
  as a template here. `PORTAL.sources.find(tiles, q)`
  is the search: every word in the name or the file, as the documents' search reads. `tools/check-sources.mjs` holds them.
- **The shell hands the sources over (decision 9031)**: `PORTAL.shell.pages.factory()` (`templates/shell/documents.js`, beside
  `srcRecord`) gives `{ list, days, max, back(id), remove(id) }`: the records of the reader's own sources with `older` as the old
  window splits them (`pgKeepOn()`, `KP.split(own).older`) and `drawn` (`pgDerived`), and the acts a tile's menu needs as they are:
  Remove is `pgRemove(id, true)`, Bring back is `pgPut(KP.back(pgList(), id))` with its limit (`pgRoom()`: "This browser keeps up to
  50 sources in use. Remove one first.") and its words ("Source brought back: …"). Never a second rule of what is older or of what
  Remove takes with it.
- **One tile and one menu (decision 9032)**: the home draws a source's tile through its own tile drawing (`docTile`, the kind's
  icon and name from `KIND_IC` and `KIND_NAME`: the database drawing, "Data source") and its three dots through its own menu
  (`moreMenu`, whose placing is `menuShow`); never a second tile or menu. With no source yet the place says so in the old window's
  words ("Nothing brought in yet. Upload a file, paste cells or type figures: …"; since step NE1 "Nothing here yet. Bring a file, or start with an empty sheet …") with the button Bring your figures, which opens
  the Bring in window (`PORTAL.shell.pages.bring`).
- **The phone's tab bar (decision 9033)**: five places, Home, Dashboards, Slides, Data Factory, Settings (`TABS` in
  `templates/shell/bar.js`); Data Factory opens the home under the kind and is lit there and on a data source's own page (`barKind()`
  `data`; DA3a had left that page lighting Slides). Narrower than 390 the bar has no side padding and a place is as wide as its
  longest word (`minmax(min-content,1fr)`), so each name stays whole in the three languages at 320; the type keeps its one size (the
  theme's steps hold no smaller one) and a finger's reach of 44 is kept.
- **What stays**: the old window Your data sources and the New menu's line were as they had been (deleted in DA3b3: the line reads Data Factory); the portal's own
  sources are not tiles yet (DA3b2). No row of Admin Control (core to data alone).
- **The Help**: the entry "Find a data source on the home" (chapter Data and sources), in three languages.
- **The walk**: the block "The Data Factory on the home (plan step DA3b1"; the older blocks that read the home's kinds as three (the
  documents' block) and the phone's tab bar as four places (BX5) are brought to what the app does now, each with a note.

## Replace or Add in the watch's menu; tiles under their heading (step DA3b2; decisions 9047 to 9051)

The owner (20 December 2026): "I want to make sure we are not duplicating the same thing in Data Factory and dashboards"; chosen
**"It becomes the Data Factory"**. The step's third group, The portal's own, with its tiles, their three dots and what the shell handed
over for them (decisions 9047 to 9049), left the code with the last such source, the Budget (step BU1, at the end).

- **Replace or Add in the watch's menu (decision 9050)**: the one menu of a watched source (`wtMenu` in
  `templates/shell/watched.js`: "Watching …" on a data source's page) holds, under Check now,
  Autopilot and Stop watching, the line "When a newer file arrives" (a folder) or "When it is saved again" (a drive) and two rows,
  Replace the data (`#wt-replace`) and Add to the data (`#wt-add`): rows of the one menu (`.mn-r`, `role="menuitemradio"`, the
  chosen one ticked, `.mn-on`), through `wtRule` as it is. A choice acts at once and the menu stays.
- **New data source, tiles under their heading, a watch drawn at once (decision 9051)**: `#docs-bring` stands in the empty list alone
  since step HO1 (observation 483); it is not shown while a search finds nothing. Under Data sources the home's grid is not packed
  densely (`.docs-groups`), so a tile never moves up past its own group's heading (Older sources too). As a watch changes (a folder
  chosen, stopped, a newer file) the home under Data sources is drawn again (`wtRepaint`), so a tile's line follows.
- **Checks**: `tools/check-sources.mjs`; the walkthrough block "Replace or Add in the watch's menu, on a data source's page".

## The window Your data sources deleted; the Data Factory is the one list (step DA3b3; decisions 9052 to 9057)

The owner (20 December 2026): "we are not duplicating the same thing in Data Factory and dashboards"; chosen **"It becomes the
Data Factory"** (Your data sources becomes the Data Factory on the home; the New menu's line opens it; what a line did is on each
tile and its page). Asked how far the removal of the window goes, the owner chose **"Delete from the codebase"**: its code, styles,
words, stored values, settings and checks; nothing left behind half removed. And "Never remove a capability already built": before a
line of the window was deleted, what it showed and did stood in the Data Factory.

- **The window is deleted from the codebase (decision 9052)**: `srcOpen` and what only it used (`srcUses`, `srcRule`, `srcWay`, its
  act builder with `PORTAL.win.from`, `pgUsers`, the key `sources` of `winFull`), the element `#src-win` and the two reads of it in
  `templates/shell/watched.js` (`wtRepaint`, the watch's menu), and its styles in `templates/shell.css` and `styles/portal.css`
  (`.src-card`, `.src-list`, `.src-h`, `.src-row`, `.src-ic`, `.src-built`, `.src-t`, `.src-rule`, `.src-acts`, `.src-empty`,
  `.src-uses`, `.src-b.pri`, `.src-b.bad`, `.src-b.on`, its part of the tile hover's and the reduced motion's lists). `.src-b` (the
  pill button) stays: the Templates screen's acts wear it. A value `sources` kept under `portal.winfull` (the window's size for the visit) is let go where the kept
  values are read (`templates/win.js`). Never bring the window back: `tests/test_sources.py` (`test_the_window_is_gone`) holds that
  `templates/` has no `srcOpen`, no `src-win` and no "Your data sources" outside a comment that says it is deleted.
- **One way to show the Data Factory, one lead (decision 9053)**: `srcShow()` (`templates/shell/documents.js`) shows the home under
  the kind Data Factory (`PORTAL.docsKind("data")`, the address `#home`; before the home is drawn, the kind it keeps for the visit,
  as the phone's tab does). `srcLead(id)`, handed as `PORTAL.shell.pages.sources`, opens the page `#data-<id>` of a source of the
  reader's own (`srcData`), and shows
  the Data Factory for a dashboard with no file of its own and with no id. No window opens anywhere.
- **Everything that opened the window leads there (decision 9054)**: New's last line keeps its id `docs-new-src` and read **Data
  Factory** ("Every data source, yours and the portal's own"), shown where the home offers the kind (never in a downloaded file),
  until step DA3d1 made it New data source (the owner, 21 December 2026: "Replace it"; see that step's section); a
  dashboard's tool keeps its id `sheet-sources` and reads **Data Factory**; each name under "Figures from" (in About this data since step FX21, `#wg-ab-from`)
  leads by `srcLead` and says on hover "Kept up to date in the Data Factory".
- **What only the window said stands in the Data Factory (decision 9055)**: a source's figures (how many averaged), groupings and
  "by month" or "no month" are `PORTAL.sources.record`'s new value `holds`, in the window's words, said on its page's head after its
  line; "1 source, kept in this browser only" (and "N sources, …") is the line of the group Your figures (`PORTAL.sources.tiles`);
  an older source's tile says "last used <date>" after its line (the shell's factory, `KP.last`); "Used by: …" is the page's "Used
  on" links with the charts elsewhere in words (`also`), each dashboard once; Replace or Add is the watch's menu alone (DA3b2);
  Edit the figures, Upload, Folder, Drive, Column kinds and Link with another file are the page's tools; Remove, Bring back and
  Open a tile's three dots; Bring your figures the heading of Your figures.
- **The words (decision 9056)**: "1 source no longer used was set aside: Data Factory, Older sources" (and its plural), "There is
  no room for it: … Remove one in the Data Factory first.", "Kept up to date in the Data Factory", "Every data source, yours and
  the portal's own", in French (Fabrique de données) and Spanish (Fábrica de datos); the phrases only the window said are deleted
  from the word list ("Your data sources", its lead sentence, "Used by: …"). The Help's entries that opened or named the window
  name the Data Factory (Older sources, Replace or Add, Upload/Folder/Drive, Drive). Wherever an older rule or section names Your
  data sources as a place, the place is the Data Factory.
- **The list is named Data sources (decision 9057; the owner, 20 December 2026, about 21:50 UTC, with this step)**: "On the main
  page, let's rename [it] as "Data Sources," not "Data Factory." "Data Factory" is the name of the capability. Every source is
  called a data source." Asked how far, the owner chose **"Everywhere the list is named"**. So, words only (every id, the kind
  `data`, `PORTAL.docsKind("data")`, the kept values and `register.json` stay): the home's kind (the option `data` of
  `#docs-kind`; its drawing by the key "data sources" in `templates/shell/views.js`), the phone's tab bar's place `data`, New's
  line `docs-new-src` (until step DA3d1, which made it New data source), a dashboard's tool `sheet-sources`, and every sentence that sends the reader to that list ("Kept up to date
  in Data sources", "Remove one in Data sources first.", "… set aside: Data sources, Older sources") read **Data sources**,
  French "Sources de données", Spanish "Fuentes de datos"; the Help's entries that send the reader to the list say so too. The
  capability stays **Data Factory**: Admin Control's third column, the button "Open in Data Factory" and its links, the Help
  where it names the capability, the rules' and the code's words. Under the kind the headings Your figures and Older sources stay. Where this document's earlier sections (and decisions 9054 and 9056 above) say the home's kind, the
  tab, New's line or those sentences read "Data Factory", on screen they read Data sources since this decision. The search field
  under the kind keeps "Search your documents" (not changed).
- **Checks**: `tools/check-sources.mjs` (`holds`, the line of Your figures); `tests/test_sources.py`; the walkthrough block "The
  window Your data sources is gone (plan step DA3b3"; the older blocks that opened the window brought to the tile, the page or
  the watch's menu, each with a note naming this step.

## No data source's page is a page to present (step DA3c4d, a fix after the full walk of 21 December 2026)

(The page of a source of the portal's own, `#data-k-<source>`, step DA3c4a, decisions 9065 to 9069, left the code with the Budget: step BU1.)

- The routes of the view `data` (`#data-<id>`) are never a page to present, download or put in a list of slides, by the one rule
  `isPage` (`templates/shell/head.js`, step DA3a). The presentation makes its list of pages from every route there is as it starts
  (`present/deck.js`); the shell, as it begins (`begin0`), takes every route that is not a page by `isPage` out of that list
  (`pagesOnly`, through the presentation's own `page(id, false)`); a route made later never enters it. The walk's block "No data source's
  page is a page to present" holds it on the test page (the list of slides and the Present window) and on the app's own page.
- An address that names no source goes home; one of a source of the portal's own, from before, says "This page is no longer part of the
  app." there (`route` of `templates/shell/views.js`, step BU1).

## The file acts stand in the Data Factory alone (step DA3c4b; decisions 9071 to 9074)

The owner (20 December 2026): "Dashboards cannot edit data or modify data. Data modification is always in Data Factory. Also, I'm
planning to remove the upload option in the dashboard. If a user wants to bring in a new file, upload a new file, or modify a new
file, playing with data stays in Data Factory... absolutely zero options to modify data." The tool "Data sources" on a dashboard: "Delete it from
the code". The home's search under the kind Data sources: ""Search your data sources"". "we are not duplicating the same thing in Data Factory and dashboards"; "Never
remove a capability already built"; "When we say remove it, I think it's better to remove it in the codebase".

- **A page's title row holds "Open in Data Factory" alone (decision 9071; "Figures from …" in About this data since step FX21)**: `srcHere`
  draws the way to the page's own source, nothing else, and takes no option `acts`; the names are `srcFrom`'s (`pages.from`). A dashboard
  has no Upload, no Folder, no Drive and no "Watching …"
  beside its title: they stand on the source's page, one tap away. Deleted from the code: the Upload tile and what offered it
  (`upTile`, `upGo`, `PORTAL.shell.uploads.tile`, `uploads.offer` and `offered`, `kindNow`, `upWords`, `UPLOADS`, the Upload tiles'
  list and `heldList`, every `uploads.offer(…)` call of the views), the watch's button and the drive's side beside it (`wtButton`,
  `wtPaintBtn`, `wtButtons`, `wtBtns`, `wtSide`, `PORTAL.shell.watch.button` and `side`), the list `acts` of
  `PORTAL.sources.acts` (it keeps `on`, `from`, `line`), the styles `.src-up`, `.src-watch`, `.src-drive` and the words only they
  said ("Upload a budget", the Upload tile's hover sentence).
- **A dashboard has no Upload a budget and no tool Data sources (decision 9072)**: both deleted from `views/sheet.js`; "Open in
  Data Factory" stays. `PORTAL.shell.pages.sources` stays: New's line Data sources asks it.
- **The home's search follows the kind (decision 9073)**: under Data sources the field, its name and its small button read "Search
  your data sources" (French "Rechercher dans vos sources de données", Spanish "Buscar en sus fuentes de datos"); under every other
  kind "Search your documents" as before; painted again as the kind changes (`qOf`, `qPaint` in `templates/views/home.js`).
- **What stays, and why (decision 9074)**: Admin Control's Dashboard column of Upload a file, Connect a
  folder and Connect a drive (it becomes a dash in DA3d); `templates/register.json`; a chart's own Edit the figures; the readers.
  (`pickOther` and `PORTAL.shell.uploads` stayed for the Budget and left with it: step BU1.)
- **The guard** (`tests/test_dashreads.py`): the entries `budget` and `own-pages` are deleted from `tests/dashreads_allowed.json`
  and from `ALLOWED`; its act `tools` is now `pages.here` asked with any `acts`, which no caller gives; nothing new is excused.
- **The walk**: the block "The file acts stand in the Data Factory alone (plan step DA3c4b"; a check whose subject is gone is deleted
  with its reason written beside it.

## Link by header; Rename a column (step DA3h; decisions 9075 to 9079)

The owner (20 December 2026, about 21:35 to 21:45 UTC, with a screenshot of the window): "currently, the pop-up option gives you all
possible pages in the dropdown. I am thinking only the page that is relevant for linking should be shown so that we don't confuse
the user... Keep the performance in your mind." "Only allow tables to link if they have common fields, and only those attributes to
be available for the user to pick that can be linked. That way, the user knows what he can link, which page he can link, and which
field he can link, so the user does not make any mistakes." Asked how strong a match of values must be: "Matching should not be
based on the values. The matching should be based on the data source key field, that is, the header row... Linking based on values
is always risky. I want a very strong, tight rule... A header row may not necessarily be a key field, but linking should not be
based on the values of the columns or rows." Chosen: a source that cannot be linked is left out with "One quiet line"; two columns
that hold the same thing under different headers: "Rename in Data Factory"; must the column be a key on the other side: "Any shared
header". "Make sure error handling is managed well. For example, when a user renames, the user may enter a space in front of it or a
space between two words, and then it's not the same. Also, educate the user in an easier way, without annoying them."

- **One rule of what can be linked: every place that joins two data sources asks `PORTAL.sources.linkable` (the sheet engine's look
  up, DA4f; the rules across data sources, DA6); never by a look at values, never a second rule.**
- **The same header (decision 9075)**: `PORTAL.sources.header(text)` gives a header as it is compared: its letters and digits alone,
  capitals folded, accents kept as written (however they are stored). Spaces (in front, behind, several in a row, a no-break space,
  one that cannot be seen), underscores, hyphens, full stops and other punctuation do not count. " Dealer ID", "dealer_id" and
  "Dealer-Id" are one header; "Dealer" and "Dealers", "Region 2" and "Region 3", "Région" and "Region" are not.
  `PORTAL.sources.linkable(mine, others)` takes each source as `{ id, title, cols: [{ key, label, kind }] }` (`PORTAL.sources.heads`
  makes it from a kept record without reading a row) and answers `offers` (each other source that has a grouping under the same
  header as a grouping of this one, the headers in this source's column order, each with how it is written on both sides) and,
  since step DA4j, nothing else (its `near`, `kind` and `out` were deleted with the quiet line, which alone read them). A month and a figure both have are no link. A column of the reader's own (a group, bands) is not offered, as
  the window before did not offer it. Measured: 200 sources of 200 columns each in about half a second (the check's bound: 1.5).
- **Nearly the same (decision 9076; deleted from the codebase by step DA4j with the quiet line)**: by the headers' text alone, on the compared form. Three reasons: `plural` (one is the other
  with s or es: Workshops, Workshop), `letter` (both of four characters or more, and one letter put in, left out or changed, or two
  neighbours swapped: Dealer, Daeler; never when a digit differs, so Sales 2025 and Sales 2026 are two things), `inside` (the words
  of one are the first or the last words of the other: Country code, Country). Two letters' difference was left out: it called
  different things nearly the same. A pair one of which already has its same header on the other side is never named; each column
  of this source is named once. A source stands in exactly one place: offered, or named by `near` or `kind`, or in `out`.
- **The window (decision 9078; made plain by step DA4j, below: what follows on its lines of what was found and "Read as the same" is deleted)**: `pgLink` in `templates/shell/documents.js`. "Link to" (`link-to`) lists the offers, the first
  chosen; "On the column" (`link-on`) is one list of the headers both have, in place of `link-a` and `link-b`, the first chosen;
  `best()` (the pair with the most values in common) is deleted. Under it what was found, as information: "2 of this data source's
  3 values of Dealer ID are found in Sales.", "Its figures (…) become measures here.", and from the one profile (`PORTAL.profile.of`,
  asked once a list of rows through the ledger, the key the data source's page uses) "Sales has one row for each Dealer ID." or
  "Sales has several rows for a Dealer ID: its figures are added up for each." The count of values stays only for this line and
  for the one refusal: with none found the link is not made, and the line says "No Dealer ID of this data source is found in
  Codes. The two columns have the same header but hold different things." Where the two headers are written differently the
  column's own line says "Read as the same: “dealer_id” here, “Dealer ID” in Sales."
- **One quiet line at the foot (deleted from the codebase by step DA4j: it replaces D-4's "One quiet line" and "Rename in Data Factory")** (`#link-quiet`: small, muted, never a warning's colour, nothing to dismiss), only when it has
  something to say: the sources left out ("2 other data sources share no column with this one: Stock, Budget plan.", six names at
  most), up to two headers nearly the same, each "Nearly the same: Workshops here, Workshop in Sites (a plural)." with its one
  button "Rename to Workshop" (it renames this source's column and the window offers the link at once, without a reload), and up
  to two headers that are a figure on one side ("Hours is read as a figure here. Make it a grouping in Column kinds to link on
  it."). **No source can be linked**: the card "No other source to link" as before, with why ("No other data source of yours has a
  column under the same header as a column of this one.") and the quiet line's parts; never an empty list.
- **A link made before this step** on two different headers stays, is listed under Linked and counted as it is; it is never
  removed and never re-judged. How a link counts (`linked` in `templates/views/sheet.js`) and the limit of six are not changed.
- **A rename is values (decision 9077)**: `names: { <column key>: { from: <the file's header>, to: <the name> } }`, kept with the
  source's record by `pgName`. The file's own header stays in `labels` and the column's key does not change, so every chart,
  filter and link, the kinds a reader chose (kept by the file's header) and a newer file's columns keep finding the column.
  `PORTAL.sources.renamed(d)` is the one place the name is applied (a copy with the names in its labels; the record as it is when
  it has none): `derive` (the dashboard and the page), `record` (`was`: the file's header; `renamed`: the list for the page's chips)
  and `heads` ask it, and so does whatever lists a source's columns by name (Column kinds, Add a column, the measures a link
  gives). A rename holds while its column still carries the header it was given for. `PG_CARRY` (`templates/ingest.js`) carries
  `names` across a newer file, a folder's and a drive's file and figures typed again; where a newer file no longer has the header
  the rename waits (the chip says "not in the newest file"), its key is given to no other column, and the column comes back under
  it when the header does; a column whose kind is changed takes its rename to its new key (`pgRekind`). `PORTAL.sources.names`
  cleans what is read (a column's key, both names tidied and given). Plain values, so the sheet engine's steps (DA4) can read them.
- **Rename a column on the page**: the tool `#ds-rename` beside Column kinds (`PORTAL.shell.pages.rename`, `pgRename`). Its window:
  the column, its new name, and above the field the headers of the reader's other data sources that this one does not have, each
  a chip with its source, a click taking the name. What is typed is tidied by `PORTAL.sources.tidy`, never refused for a space
  (in front, behind, several, unseen; 60 characters at most, cut and said), and "Kept as: …" shows the name as it will be kept.
  Refused beside the field while typing, the button waiting: an empty name ("Give the column a name."), a name another column of
  this data source has by the rule of the same header ("This data source already has a column Dealer ID."). Under the page's head
  the line Renamed, a chip a column ("Workshops → Workshop"), its cross putting the file's own name back (`pages.unname`). The
  page's other acts have no Undo, so this one has none: the cross is the way back. The activity trail says "Column renamed:
  Workshops is now Workshop".
- **Not changed**: `templates/register.json`, no row of Admin Control (core to data alone). Edit the figures shows the cells as the
  file has them, its own headers, since the cells are the file.
- **The Help (decision 9079)**: "Link with another file" (since step DA4j "Join with another data source"), "Why two files cannot be linked" (deleted by step DA4j) and "Rename a column"; the chapter Data
  has more than eight entries with them, so it folds into three parts (Bring data in, Data sources, Columns, links and
  figures), every entry in one, as the manual's rule asks.
- **The older checks brought over**: the blocks that linked Shop with Shop code (the page from a file, DA3c1, DA3c2, DA3g) now link
  on the header both have, the second file writing it in capitals; the pair with no value in common is checked in this step's
  own block ("Link by header; Rename a column").

## Download a data source (step DA4g1; decisions 9080 to 9084)

The owner (20 December 2026, D-6, requirement 13): "Ability download data source into [a spreadsheet file] with values, or as a
template with example 3 rows' values. Second option is important because it helps the user to use that template to create a fresh
set of data and upload in later stages." Asked on 21 December 2026 with pros and cons: which rows "with its values" holds, chosen
"The rows the page shows"; the template's three example rows, chosen "The source's first three rows". Binding beside it: D-7
("always, always keep in mind the performance and the capability to handle high-volume data ... Do not set any minimal number of
rows, columns, or data"; 250,000 rows the speed to hold, never a ceiling) and D-4 (kind error handling: say why in one calm
sentence, with the way to mend it).

- **One rule of the cells, `PORTAL.sources.sheet(d, o)`** (`templates/sources.js`, pure, `tools/check-sources.mjs` part 4h): values
  in, values out, no row copied or changed: `{ head, rows, said: { rows, all, cols } }`. "With its values" (`o.template` false):
  the table the page shows (`o.table`, else `derive(d)`: a renamed column by its name, a column of the reader's own after the
  file's), the rows `o.rows` (indexes in the page's order: the grid's `api.shown()`, every row unless the search or a column's
  filter narrows them), a grouping written by its name, a figure as a number (an averaged one too), a month as kept ("2026-03", as
  the lines window writes it), an empty cell empty; `o.at(c)` hands a column's values once (`PORTAL.grid.column`), never a cell at
  a time. "As a template" (`o.template` true): the kept record's own columns in its order under the file's own names (`labels`,
  never `renamed`, so the rename holds when the file comes back: decision 9081), no column of the reader's own (the app works it
  out again), the file's first three rows (fewer where it has fewer), whatever the page shows. `o.from`, `o.to` make one slice.
- **What the owner sees (decision 9080)**: on a data source's page (`#data-<id>`) the icon tile **Download**
  (`#ds-download`) after Upload, Folder and Drive, before Add a column, its words on hover and as its name. It opens the one
  Download window with two kinds: "With its values" (its line on hover: "9,908 rows, 16 columns", or "1,204 of 9,908 rows, 16
  columns: what the search and the filters let through") and "As a template" ("The column names and three example rows: fill it
  with fresh rows and bring it back in with Upload"). The files are named after the source ("<name>.xlsx", "<name>
  template.xlsx"). Once written the window says "Done." and the app's notice says what was written (a phone has no hover):
  "<name> downloaded: 1,204 of 9,908 rows" (or "9,908 rows"), "<name> template downloaded: the column names and 3 example rows". The template, its
  example rows replaced by fresh rows, brought in with Upload on the same page is read as a newer file: every column found, none
  "No longer there", the renames, own columns, links and kinds kept.
- **The one window and the one writer (decision 9082)**: the page hands its kinds to the shell (`PORTAL.shell.pages.download`,
  `templates/shell/documents.js` `srcDownload`), which asks `PORTAL.shell.present.download({ page, name, kinds })`; the window
  (`templates/present/deck.js` `openPage`, `kindTile`, changed by the coordinator's decision of 21 December 2026, 01:52 UTC, to
  tell the owner in the step's report) keeps a kind that is not in its `KINDS` after the known ones, its tile under its own `name`
  and `icon`; everything handed in before gives the same window. The file is written by the app's one writer, `PORTAL.sheet`
  (`views/lib/kpihost.js`, **not changed**), through `pages.sheet` (`srcSheet`, the shell's own `offer`); never a second writer.
- **Volume (decision 9083)**: the page makes the cells in slices of 25,000 rows, the screen given its turn between them; the
  writer is one task. Measured 21 December 2026 in the walk's browser (`node tools/perf/download.js`, 12 columns): 50,000 rows in
  about 0.33 s (a file of 23 MB), 250,000 in about 1.5 s (117 MB), 500,000 in about 3 s (235 MB), the screen waiting that long
  once while the window says "Creating the file…". Nothing is refused for its size. Making the writer itself yield would change
  `PORTAL.sheet` for every dashboard: the owner's choice, not taken here.
- **Where it stands (decision 9084)**: Download reads and changes nothing, so it stands also where the reader may not change pages
  (`PORTAL.shell.pages.can()` false), alone in the row; no row of Admin Control (`templates/register.json` not changed): it is the
  Data Factory's own. The Help: "Download a data source" in the chapter Data, part Data sources.
- **Limits**: a template's columns stand in the kept record's order (groupings first, as the reader keeps
  them), which a newer file does not mind (found by header).

## Download a data source with its formulas (step DA4g2; decisions 9250 to 9255)

The plan (`docs/plan-data.md` A7, row DA4g): "Out again: a data source downloaded as a spreadsheet file with its formulas". Binding
beside it: D-7 and D-20 ("No ceiling, 250,000 fast": nothing refused for its size) and D-4 (say what happened in one calm sentence).

- **What the owner sees (decision 9250)**: on the page of a data source whose kept sheet holds at least one formula, Download offers
  a third tile, **"With its formulas"** (icon `square-function`, its line on hover "Each formula a working formula in its cell, every
  other cell its value"), beside "With its values" and "As a template", in the one Download window. A source with no formula has no
  such tile (never greyed). The file ("<name>.xlsx") holds the whole sheet: each formula a working formula in its cell with its
  result kept beside it, every other cell its value, the widths the reader set, the first row held as before; a file with formulas
  is worked out again as it opens (`calcPr fullCalcOnLoad`). A formula the file cannot carry is written as its result and the app's
  notice says once: "<name> downloaded with its formulas. 3 formulas were written as their results." (none: "<name> downloaded with
  its formulas"); nothing is refused. Brought back in by New data source > Upload, the file reads as any file does (its formulas'
  results as values: the reader is not changed).
- **One pure rule of what a formula becomes in the file (decision 9251)**: `PORTAL.formula.out(text)` (`templates/formula.js`, between
  the app's marks) gives the file's formula text (after its "=", as the file keeps it), or null where the file cannot carry it. It
  reads the formula by the one reader of its letters (`fmLex`, as `parts`, `write` and `refs` do) and asks the one table: a line of
  `FNS` (and `MORE`) says by a fifth value its name in the file where it differs (`_xlfn.CONCAT`, `_xlfn.XLOOKUP`, `_xlfn.IFS`,
  `_xlfn.TEXTJOIN`, `_xlfn.DAYS`: the file format's own prefix of a later function) and `false` where the file has none (no line
  says none today); references and ranges are the same letters and figures; words in quotes are written in the file's quotes, `;`
  between values as `,`, a figure as typed (its point is the file's), the spaces between parts left out (a space is the file's own
  operator). None: a formula the app does not work out (`fmKnown`: a name it does not know, another sheet's cell, a text it cannot
  read), a cell past the file's last column (XFD) or row (1,048,576), a formula longer than 8,192 letters, the errors #CYCLE! and
  #ERROR! the file does not know. `tools/check-cells.mjs` part 14: every function of `PORTAL.formula.all` has its `out` or says none,
  twenty formulas, and the file's cells read back by the check's own small reader.
- **The cells with their formulas (decision 9252)**: `PORTAL.sources.sheet(d, o)` grows by the way `o.sheet` (a handmade sheet of
  `PORTAL.cells`, read only through its readers `rows`, `cols`, `raw`, `result`, `shows`, `width`, never the sheet's shape):
  `{ head, rows, widths, said: { rows, all, cols, results } }`; the sheet's first row is the head (what it shows); a cell with a
  formula the file carries is `{ f, v }` (`out` of its formula, the result as the sheet works it out), one it cannot its result alone
  (a figure a number, else its words; counted in `said.results`), every other cell its value (a figure a number by the rule of "With
  its values", else its words); `widths` each column's own width in inches (0: as it comes); `from`/`to` a slice of the rows under
  the head (the head and widths with the first slice), so the page makes it in slices of 25,000 rows with the screen's turn between.
- **The one writer (decision 9253)**: `PORTAL.sheet(ctx, file, title, head, rows, chart, o)` (`templates/views/lib/kpihost.js`, the
  smallest change): a cell may be `{ f, v }`, written as a formula cell with its kept result (a figure; a truth `t="b"`; an error the
  file knows `t="e"`; else words `t="str"`); `o.widths` writes the columns' widths (inches as 96 px, the file's width in characters of
  7 px); a workbook with a formula says it is worked out again as it opens. A workbook with neither is written byte for byte as
  before (held by `check-cells` 14 and once against the writer of before: the same bytes, a chart's workbook too); DA3p2d's pieces
  stay; `tools/check-fileplay.mjs`, `tools/check-deckfile.mjs` and the Download blocks of the walk pass unchanged. The shell's
  `pages.sheet` (`srcSheet`) hands `o` on.
- **Which sheet (decision 9254)**: `PORTAL.shell.pages.cellsOf(id, true)` (`pgSheet(id, any)`, `templates/shell/documents.js`) gives the
  kept sheet whether or not it can be edited now (Download only reads: a source in use downloads with its formulas too), and none
  where nothing beyond its words is kept (so it holds no formula and no sheet is made for nothing); the tile asks
  `PORTAL.cells.has(sheet)`. In `templates/views/data.js` only the lines that offer Download's kinds changed. No row of Admin Control.
- **Volume (decision 9255)**: measured 22 December 2026 in the walk's browser (`node tools/perf/download.js formulas`, a sheet of
  250,000 rows by 50 columns whose last column is a formula a row): the sheet made from what a record keeps in about 0.27 s, its cells
  by the way `sheet` in about 1.6 s in slices (the screen given its turn between them), the file written in about 3.1 s (208 MB); the
  longest the screen waited at once about 1.6 s, the writer's packing of the file into one task, as "With its values" at the same
  size (about 2 s, 270 MB). Nothing refused.
- **Limits**: a formula that answers a day writes its day's number (the file's cells carry no number format: the writer has no
  styles) and a date typed as words stays words; a figure typed with separators, a sign or a per cent ("1,200", "12%") is written as
  its words, as "With its values" writes it, so a formula over it in the file may read it otherwise than the sheet; only the widths
  the reader set are written (a column fitted to its contents on screen keeps the file's width); a cell's look (bold, colours) is not
  carried; the whole sheet is written, whatever the page's search shows.

## On a phone Back keeps the home's kind (step DA3f; decision 9044; its bell on a data source's page, decision 9045, out of the code by step CL7)

The owner (20 December 2026, about 19:25 UTC, to the questions DA3b1's and DA3c2's workers left, each put with pros and cons): **"All
as recommended"**. The two choices this step carries out: on a phone, Back from a data source's page returns to the home under Data
Factory, and the same for every kind alike (a dashboard: Dashboards; a presentation: Slides), knowing that this changes the earlier
rule of observation 371 ("By default, always show All") for dashboards and slides too; and the bell (Needs attention) also stands on a
data source's page, since Folder and Drive live there now (a newer file found is counted where the reader is). A third answer builds
nothing: a chart's own "Edit the figures" (the three dots of a tile on a dashboard) stays as it is. (The second choice, the bell,
left the code with Needs attention by the owner's later word: observation 477, step CL7.)

- **What the owner sees.** On a phone and a tablet (where the tab bar stands at the foot): a document or a data source opened from
  the home under a kind, then Back (the bar's Back, the browser's or the device's own), shows the home under that same kind, its
  place lit in the tab bar. The home still shows All by default: when the app is opened, and on a tap of Home. A tap of Dashboards,
  Slides or Data Factory shows that kind as before. On a computer nothing changes (Back already returned under the kind). The bar's plan for a data source's page is as it was (Theme and
  Settings; nothing to present or download).
- **The home keeps its kind on a phone (decision 9044)**: the tab bar (`templates/shell/bar.js`, "the tab bar on a phone") no longer
  sets the home to All when the home is reached (`homeAll` and its moment `asked` are deleted). The kind is the home's own, kept for
  the visit (`PORTAL.docsKind`, the visit's `portal.docs-view`), exactly as on a computer: a visit starts with none kept, so the app
  opened shows All; Home's tap asks All (`go`, as before); a tap of another place asks its kind; reached any other way the home
  shows what it showed, also after a reload a change asks for (`pgAgain`, a newer file used: the visit's kept kind outlives it). A
  reload the reader asks for in the same visit keeps the kind too, as it does on a computer. Nothing of `templates/views/home.js`
  changed. The comment at the tab bar names this step and the owner's choice in the place of observation 371's sentence; the rest of
  observation 371 (the home's bar without a word, the long search, no row of kinds on a phone, a back key on every sheet and window)
  stands as written in `docs/reference/ui.md`.
- **The checks**: `tools/check-barplan.mjs` (the kind `data`: Theme and Settings alone); the walkthrough block "On a phone Back keeps the
  home's kind (plan step DA3f"; BX5's check "the home shows All again" brought to the new rule
  (the home reached again from a dashboard still shows dashboards; Home's tap shows All).
- **Not touched**: the Help (no entry stated the old rule), the home's own code, Admin Control (no row), the editing screen.

## A handmade sheet on screen (step DA4a2, decisions 9138 to 9145)

The owner's words this step carries out (`docs/plan-data.md` A7; `docs/handoff-data.md` D-6): "giving the best of [a spreadsheet
program's] capabilities in this data management"; "Let's use a single engine"; "when a user clicks on it (like slides and
dashboard), show the right bar in the same format, where the user can see more details on what more the user can do ... Keep the
user experience great, with simplicity, and avoid the user typing. Do your best for the user to select, click, and use the
functionality."; "Right sidebar should follow the same format and theme as the house theme ... Do not create a custom sidebar." And
D-6: select columns, rows and cells with the mouse, then right-click and act (3); row numbers at the left edge, the corner selects
all (9); colour columns, rows or cells as a look (2); insert a column or a row (11); delete a handmade column or row by right-click
or on hover (4); select all and mass edit (10); paste that grows the sheet, cells copied out paste into any spreadsheet program
(12); move columns and rows by dragging the head (7); row height per row on a handmade sheet, auto-fit.

- **The screen is the one grid's edit mode (9138)**: `PORTAL.grid(host, { mode: "edit", id, sheet, label, note, icon, said })` with
  `sheet` (a sheet of `PORTAL.cells`) in place of `cells` is drawn by `sheetEdit` of `templates/gridsheet.js` (since step TE2d): the same table of typed
  cells (`input[data-r][data-c]`, row 0 the headings; one maker of a cell's field, `field`, for both edit modes, so
  `tests/test_grid.py` still finds one), the same buttons `#<id>-row` and `#<id>-col`, the same note with `role="status"`. It gives
  `{ el, cells(), sheet(), chosen(), act(a, o), pick(how), move(what, from, to, at), stand(), undo(), redo(), can(), copy(), paste() }`
  and tells the place `said.change()`, `said.select()`, `said.menu({ x, y })`, `said.line()`. Every change is one act of
  `PORTAL.cells` (`api.act`); no rule of a sheet is written in the grid or in the page. The three other grids of typed cells (a
  chart's own figures, Bring your figures' Type in, Figures of your own: 60 by 12) are untouched.
- **Only what shows is an element (9139)**: the rows go through the one drawing of rows (`rowsOf`), grown by `tops()` (where each row
  begins, for rows of their own heights; without it one measured height, as before); a sheet wider than forty columns draws only the
  columns in view and four around them (the others one empty cell that spans them); the cell in hand stays an element in both
  directions. Column letters (`th.gd-cl[data-col]`) and row numbers (`th.gd-rn[data-row]`, row 0 the headings is 1, as a formula
  counts) are held in place; the corner (`.gd-corner .gd-all`) chooses all.
- **Choosing and the keys (9140)**: a click chooses a cell and types where it lands; a drag and a shift-click run from where the
  choice began (`PORTAL.cells.select`); a head chooses its column or row (a drag over heads runs on); arrows, Tab and Enter move and
  a cell reached by the keys is replaced by what is typed (F2 edits it, Escape leaves the typing); Shift with arrows grows the
  choice; Enter on the last row adds one; Delete empties what is chosen; Ctrl+A chooses all. The cell in hand shows its formula,
  every other cell its result (worked out once after a change, `PORTAL.formula.tcalc`). A drag never carries a cell's chosen words
  into another cell (the browser's own text drag is refused). **Since step TE2a (decision 9342)** a click no longer types where it
  lands: it chooses, as the keys do. The caret of a click made Delete, the arrows and Ctrl+C work on letters and not on the cell, which
  is not how a spreadsheet program is; that rule was this step's choice, never the owner's, whose word is "I need the user experience of
  [a spreadsheet program]". Typing replaces, a double click (the caret where it lands), F2 or a second tap edits, Escape gives the words
  back, Ctrl+A chooses the table and then the sheet (`docs/reference/data.md`, step TE2a).
- **The menu and the panel (9141)**: a right click (on what is chosen it leaves it chosen, elsewhere it chooses what was clicked), the
  small arrow a head shows on hover (`.gd-hm`) and a long press on a head (a phone) ask the place for its menu. The page
  (`templates/views/data.js`) draws the house's one menu (`.mn`, `.mn-r`, `#ds-m`): Insert a column to the left, Insert a row above,
  Delete the column(s), Delete the row(s), Colour…, Clear, Copy, Paste, Mass edit…; and the one side panel
  (`PORTAL.shell.dock("ds-card")`, the page's one panel, the column card's; `PORTAL.panel.build`, kind `sheet`), whose head says
  what is chosen ("Cells B2:B4", "Column B", "The whole sheet") and whose cards are **Format** (a colour through the one Colours
  window, whose default gives "no colour" back; bold; alignment), **Rows and columns** (insert, delete, move left, right, up and
  down, a width and a height in inches with Auto, fit) and **Cells** (Clear, Copy, Paste, and the mass edit: a field and Set the
  cells). Menu and panel call one list of acts (`sheetDo`) and one rule of what cannot act (`sheetOff`). On a wide screen the panel
  opens with the first choice; at a phone's width (the sheet from below would cover the cells) and after its cross it opens when
  the menu asks (Colour…, Mass edit…).
- **The acts the engine lacked are the engine's (9142)**: `PORTAL.cells` gained `look` (bold, alignment, cleaned by the canvas's one
  rule), `size` (a width a column, a height a row, in inches as the table's, 0 as it comes), `said(sheet)` (what every cell shows),
  `text(sheet, box)` (the clipboard's tabs and lines) and `fit(sheet, c)` (the width that holds a column's longest words), each
  held by `tools/check-cells.mjs`. On screen an inch is 96 pixels; a column as it comes is one inch, a row 34 pixels.
- **Undo (9143)**: one line of `PORTAL.history.make()`, made by the grid for the sheet in hand: a step holds the sheet as it was with
  what was chosen (an act never changes the sheet it was given, so a step copies nothing); typing in one cell is one step (a burst);
  Ctrl+Z, Ctrl+Y (and Ctrl+Shift+Z) in the sheet, and Undo and Redo under it (`#ds-fig-undo`, `#ds-fig-redo`).
- **What Save keeps (9144)**: `pages.retype(id, cells, sheet)`: the figures are read as before from what every cell shows
  (`PORTAL.cells.said`: a formula its result; `typed` of the record, tidy), so every chart drawn from them, the page's table and
  "No longer there" work as they did; the sheet itself is kept beside them (`sheet` of the record, cleaned by `PORTAL.cells.sheet`)
  only where it holds more than its words (a formula, a look, a width or a height), and `pages.cellsOf(id)` gives it back, else the
  figures as a sheet. A newer file, a dashboard drawn from other sources and Column kinds carry or drop it with `typed`. The limit
  is the sheet engine's, 5,000 rows by 200 columns (`pgTidy`; 60 by 12 before), said in words under the sheet and where a paste, a
  fill or an insert stops. A small table read from a file (up to 59 rows and 12 columns, as before) opens in the same sheet; a
  larger file's page stays read only (DA4c, DA4d, DA4e).
- **Volume, guarded by counts (9145)**: the grid counts `sheetAct` (an act of `PORTAL.cells` taken) and `sheetRows` (a row made an
  element) by `PORTAL.ledger.did`; the budget's steps `sheet.paste` (one paste that fills a typed source's sheet to 4,990 rows by 199
  columns), `sheet.fill` (the fill square drawn over ten rows) and `sheet.insert` (a row put in by the menu) hold one act a gesture
  and at most 60 rows made (measured 21 December 2026: 45, 45 and 15).
- **Limits**: a fill is drawn over the cells in view (no scrolling while dragging); a touch chooses by taps, not by a drag; a theme's
  colour name on a cell is kept but only a colour picked by its code is drawn; a sheet that holds a formula is worked out whole
  after each change (the one formula engine's pass); the sheet kept beside the figures is one value of the record, not cut in parts.
- **Checks**: `tools/check-cells.mjs` (the new acts and their counts), `tools/check-grid.mjs`, the walk's block "A handmade sheet
  (plan step DA4a2", the budget's `sheet.*`, the Help entry `handmade-sheet`.

## Formulas by clicking (step DA4b, decisions 9156 to 9163)

- **The owner's words (A7, 20 December 2026)**: "Keep the user experience great, with simplicity, and avoid the user typing. Do your
  best for the user to select, click, and use the functionality." A formula is built from picks (what it does from cards in plain
  words, its cells by a click in the sheet or from a list, a preview of the result); typing a formula stays possible in the formula
  bar and is never the only way. **22 December 2026, how far the step reaches: "Data Factory now, slides later"**: the card and the
  bar are built on the handmade sheet; the new functions go into the one shared formula file, so a table on a slide or a dashboard
  works them out at once; the card on a slide's or a dashboard's table is the slides round's to switch on (`templates/editor/` is
  not changed).
- **The formula bar (decision 9159)**: over the sheet of Edit the figures (`fxBar` in `templates/views/data.js`, `#ds-fx-bar`): the
  cell in hand's address (`#ds-fx-at`), the button that opens the card (`#ds-fx-go`, "Build a formula") and what is typed in the
  cell (`#ds-fx`: its formula from "=" on, else its words). What is typed there goes into the cell when Enter is pressed or the bar
  is left: one act `put` of `PORTAL.cells` through the grid, so one step of the one Undo; Escape gives the cell's own words back.
  While a formula is typed its cells' names wear a colour each (the same cells the same colour; four colours of the house theme in
  turn) and the same cells are lit in the sheet in those colours: `PORTAL.formula.refs(text)` says where each name stands and which
  cells it means, the bar's words are drawn under a field whose own letters are not shown (`.ds-fx-mir`), the grid lights the cells
  (`lit`). The bar follows the cell in hand (the grid's `said.select`) and what is typed in a cell (`said.change`).
- **The card Formula (decisions 9157, 9160 and 9162)**: the first card of the sheet's one side panel (`PORTAL.shell.dock("ds-card")`,
  `PORTAL.panel.build`, kind `sheet`), a description made only of values (`fcSec`: its rows are made from `PORTAL.formula.cards`,
  nothing drawn by a rule of its own but the sentence, the result and the list). With no formula in hand it asks "What should this
  cell show?" and offers the cards in plain words in five groups: Figures (Add up, Average, Count, Smallest, Largest, Round a
  figure), Choices (If … then), Words (Join words, A part of words), Dates (Today, Days between, Month of), Cells (Look at another
  cell). A card picked asks its parts one at a time: a part of cells waits for a click or a drag in the sheet (its button reads
  "Click or drag in the sheet…"), a short list is the panel's one rail with short names (the sentence says the choice in full), a
  count is the panel's figure field; answered, the next part still empty is asked by itself. A part's button then reads its cells
  with their first values ("B2:B4 · 120, 95, 140"). A part is typed only where the reader wants: the row "… or type it" shows only
  while its part waits, and takes a cell, a run of cells, a figure or words (`PORTAL.formula.term`). Under the parts the result as
  it would show (`#ds-f-res`), worked out by the one engine on the sheet as it would stand, and what goes wrong in words
  (`#ds-f-why`). **Put it in the cell** (`#ds-f-put`) writes the formula: one act, one step of Undo; Choose another goes back to the
  cards.
- **A cell that holds a formula (decision 9160)**: where the formula is one a card writes (`PORTAL.formula.parts`), the card opens
  filled in and says it in plain words ("Adds up B2 to B4", "If B2 is more than 100 then show High else show Low":
  `PORTAL.formula.told`), each part of cells or values a chip (`.ds-f-chip`) that can be picked again; a part picked again, a list
  changed or a count changed writes the formula at once, one step of Undo. Any other formula is the reader's own: the card says
  "This cell holds a formula typed by hand. Change it in the bar over the sheet, or pick what the cell should show instead."
- **Picking in the sheet (decision 9158)**: the grid's sheet gained `ask(fn | null)`: while a place waits, a press on a cell, a drag
  over cells, a column's letter (its cells under the headings) or a row's number answers `fn` with the box and does not move the
  cell in hand, choose cells or take the focus; the cells under the drag wear a dashed edge (`gd-ask`). And `lit([{ box, n }])`
  (the cells a formula names, each in colour 0 to 3) and `shows(r, c)` (what a cell shows). Nothing else of the grid changed.
- **Every function (decision 9163)**: the card's row Every function opens a list of every name of the one engine with what it does
  in a few words (`PORTAL.formula.all`, `about`; the words in French and Spanish); a click starts it in the bar ("=DATEDIF("), for a
  reader who wants to type.
- **What goes wrong, in words (decision 9163)**: a cell whose formula cannot be worked out shows the engine's own error as on a
  slide (#DIV/0!, #REF!, …) and says why in its title ("It divides by nought."); the card says the same under its result
  (`PORTAL.formula.why`).
- **A day on a sheet (decision 9161)**: a formula that answers a day (TODAY, DATE, EDATE, EOMONTH and days added to them) shows on a
  handmade sheet as a day ("15 Mar 2026") and is saved so; a sheet's cells keep no number format, so the sheet says `days` to the
  one engine. A table on a slide is unchanged (its cell's date format writes the day).
- **On a phone's width**: the bar stands inside the screen; the panel opens only when asked, by the bar's button or the menu's row
  Formula… (`ds-m-formula`), from below with the card Formula.
- **What the slides round must add to show the card on a slide's or a dashboard's table**: (1) move `fcSec` and its state (`FC`,
  `fcLoad`, `fcWait`, `fcNext`, `fcPut`, `fcPrev`, `fcWords`, `fcGet`, `fcCtxSet`) from `templates/views/data.js` into a shared
  file and hand it a host of five things (the cell in hand and what is typed in it; `ask(fn)` for a click in the table; what a cell
  shows; one act that puts a formula, through `tbDo`; a repaint); (2) a click on a slide's table cell that answers `ask` without
  moving the cell chosen (`templates/editor/`); (3) the card's styles are in `templates/shell.css` already (`.ds-f-…`). The rules
  (`cards`, `parts`, `write`, `told`, `refs`, `why`, `about`) and the words need nothing.
- **Done in step FC1 of section 17 (decisions 5430 to 5439, 22 December 2026)**: the card is one file, `templates/fcard.js`
  (`PORTAL.fcard(host)`): `fcSec` and its state stand there as they stood here, and this sheet is its first host (`FCD` in
  `templates/views/data.js`: the cell in hand and its text `cur`, the grid's `ask`, what a cell shows `shows` and would show
  `would`, the one act `put`, the repaint `paint` with the cells to light, and `type`, a function begun in the bar). The sheet looks
  and works as before: the same ids (`ds-f-…`, `ds-s-formula`), keys (`f.…`), words and steps of Undo; this step's two walk blocks
  are unchanged. A table on a slide and a dashboard's own table are the second host (`docs/reference/canvas.md`, "A formula built by
  clicks on a table"): there the card is named Build a formula. **The card is a switch of Admin Control on all three surfaces**
  (the owner, 22 December 2026, asked about the column Data Factory: "Yes, a switch there too"; decisions 5438 and 5439; it replaces
  this step's "no row of Admin Control" for the card): the core engine's row `fcard`, `"data": "on"`. On the sheet `fcOn()`
  (`PORTAL.core.allowed("fcard", "data")`) is asked by the card (its section's `when`), the bar's button `#ds-fx-go` and the menu's
  row `ds-m-formula`; switched off they go at once (`portal:core`), a part that waited waits no longer, the panel's other cards and
  the bar stay, and every formula made stays in its cell, is worked out and is typed in the bar. A change to the card is made in
  `templates/fcard.js`, once, for the three places; a place changes only its own host.
- **Limits**: a click in the sheet did not put a cell's name into the bar while a formula is typed there until step DA4b2 (the card picks; the bar
  types); a card reads only the formulas it writes (one range, one test), every other formula stays the reader's own; a formula
  that adds days to a typed date's cell shows a day's number (a sheet's cells keep no date format); the bar's coloured words scroll
  with the field but a very long formula is read best in its cell; on a phone a part is picked by a tap (one cell) or typed.
- **Checks**: `tools/check-cells.mjs` part 9 (the functions, the picks, the words), the walk's block "Formulas by clicking (plan
  step DA4b", the Help entry `formula-by-clicking`.

## A dashboard chart's figures edited in the Data Factory (step DA4h, decisions 9184 to 9189)

- **The owner's words (A8, 20 December 2026)**: "Dashboards cannot edit data or modify data. Data modification is always in Data
  Factory ... absolutely zero options to modify data"; of a chart's own Edit the figures on a dashboard: **"Its figures become a
  small sheet"** in the Data Factory once the handmade sheet exists (DA4a2); slides keep the window as it is.
- **What was already true**: figures typed or pasted for a chart (the pencil > Chart > Type or paste the figures) are kept as a
  data set of their own, an entry of the list of pages with its kept record (`pages.make`, read by `pgCells`, saved by
  `pgRetype`); it is listed under Data sources on the home (Your figures) and has its page `#data-<id>` like any source of the
  reader's own. Nothing of how they are kept changed.
- **The entry of a dashboard chart's three dots (decision 9184)**: "Edit the figures in Data Factory", the entry `factory` of
  `PORTAL.chead.dots`, right after `figures` in its one order; the place says it can (`factory: true`, as `can`, `tabs` and
  `notes` are said): a dashboard's tile head (`heads.js`) says it where the tile is a chart of another source whose figures can be
  typed (`figsOf`), and no longer says `figures`; the rule tests no surface. The words through the app's words (French, Spanish).
- **One lead, no new address (decision 9185)**: `PORTAL.shell.pages.sources(id, { edit, back })` (`srcLead` of
  `templates/shell/documents.js`) leads to the source's page as before and keeps what it is asked for that one opening; the page
  asks it once (`pages.asked(id)`, `srcAsked`: given only to the route it was asked for, then let go) and opens its sheet for
  editing (the page's own `typing`, once its cells can be read). Nothing is kept: a reload or another way to the page opens it in
  read mode.
- **The way back (decision 9186)**: one line at the top of the page, "Back to <the dashboard's name>" (`#ds-back`, a link to the
  address the reader came from), for that visit alone: it stands while the sheet is edited, after Save (the page says what it
  says today, `#ds-said`) and after Cancel, and is let go when the reader leaves the page or opens another source's.
- **The dashboard's editing screen (decision 9187)**: its button "Its figures" (`templates/editor/dashpanel.js`, not changed)
  asks the dashboard's `api.figures` (`hand.js`), which leads the same way (`figsLead` of `window.js`); its words stay the editing
  screen's. (Since step FX7, decision 5510, the button reads "Edit the figures in Data Factory", as the three dots do; since step WO1 on a line of its own, decision 10108.)
- **The window is a slide's (decision 9188)**: `openFigures` stands in the engine as it was, for a slide's chart (its pane's Edit
  the figures, `templates/editor/drawing.js`, through the engine's `figures`, handed on without a call); no dashboard code calls
  it. The guard `tests/test_dashreads.py` leaves the window's own body out of what it reads (`SLIDES`) and holds (`Lead`) that
  nothing but the engine's `figures` names it and that the heads and the hand tool lead to the Data Factory; the entry
  `chart-figures` is deleted from `tests/dashreads_allowed.json` and `ALLOWED`: the allow-list is empty.
- **The Help (decision 9189)**: the entry `edit-figures` is extended (`also: ["DA4h"]`: where it is found, its first step and
  its last step's way back), no entry of its own.
- **Not done**: no row of Admin Control; nothing on slides changed; `templates/editor/` and `templates/canvas/` are not touched.
- **Checks**: `tests/test_dashreads.py`, the walk's block "DA4h: a dashboard chart's figures are edited in the Data Factory", the
  blocks that pressed a dashboard chart's Edit the figures brought along.

## Copy a data source (step DA4i, decisions 9172 to 9179)

- **The owner's words (D-17, 22 December 2026)**: "there should be a capability where users should be able to copy an existing data
  source and then modify it." Asked how, the owner chose **"Your choice at copy time"** for a copy of a file's source: "A free sheet"
  (every cell the reader's, formulas anywhere; offered only up to the sheet's limit, 5,000 rows by 200 columns) or "Another file
  source" (any size); and **"Stands on its own"**: a snapshot, the original's newer files, folder and drive never touch it; it can be
  given a file of its own later. The tile's three dots, which DA3b1 held to Open, Bring back and Remove ("nothing else"), gain Copy…
  by this word of the owner.
- **One pure rule (decision 9172)**: `PORTAL.sources.copy(record, as, o)` (`templates/sources.js`): values in, the copy's kept record
  out, nothing shared with the original (no list or object the two both hold: a row is sliced, every other value cloned as values).
  `as: "file"` (Another file source) is the record whole: its rows, columns, groupings, figures, averages, labels, month, kinds, the
  reader's own columns (`calc`, `calcN`), links, renames (`names`), typed cells and sheet where they are; but no part of a
  dashboard's own (`tpl`, `charts`, `filters`, `of`): **its dashboards do not come along**. Its `source` is kept (the file's name, a
  workbook's sheet, so a newer file of its own picks the same sheet), and when its file was loaded is written into it (`loaded`, the
  original's or its entry's day). `as: "sheet"` (A free sheet) is the same without its rows: `typed` holds the cells as a sheet
  writes them, read again by the shell's reader so the copy is a typed source in every way; its `sheet` and its file's name go
  ("Typed figures.csv"). A head (rows not read), a drawn dashboard, a record with no column and a sheet past the limit give none.
- **Nothing ties a copy to the original's file (decision 9173, checked)**: a folder watched and a drive's file followed are kept under
  the source's page id (U12's `portal.watch`, its folder's handle in `portal-watch` by the same id; U13's `via` in the same watch),
  and no part of a kept record names them; the copy's new id has none, so it watches no folder and no drive, and a newer file of the
  original (Upload, a folder's, a drive's) reaches the original alone. A copy can be given a file of its own by its own Upload,
  Folder or Drive.
- **The choices, one rule (decision 9174)**: `PORTAL.sources.copyWays(record, o)` -> `[{ as, name, line, ok, why }]`. A typed or
  pasted source (`o.typed`, the record's `typed`) has one way, copied whole at once (it stays typed). A file's source has two:
  "A free sheet" ("Every cell is yours to change, with formulas anywhere.") and "Another file source" ("Keeps the file's columns as
  they are read; a newer file can be loaded into it later."). A free sheet is offered while the table fits the sheet engine's
  limit (`PORTAL.cells.LIMIT`, 5,000 rows by 200 columns, the headers' row counted as `pgTidy` counts it: 4,999 rows of figures);
  past it the choice stays in its place, greyed, with its reason: "A sheet holds up to 5,000 rows and 200 columns; this has N
  rows." (or "N columns."). It reads a head's count, so it answers before the rows are read.
- **The cells as a sheet writes them, one function (decision 9175)**: `PORTAL.sources.cells(record, o)`: the file's own headers
  (never a rename: the rename is carried as `names` and shows over them), a month as "Jan 2026", a figure as its digits, a grouping
  by its name, nothing as ""; `o.from`, `o.to` a slice, `o.head === false` without the headers' row. It is word for word the
  writing of `pgCells` for a small file, so step DA4c1, which grows `pgCells` to the sheet's limit, can ask it; `pgCells` itself is
  not changed by this step.
- **The shell's act (decision 9176)**: `pgCopy(id, as)` (`templates/shell/documents.js`; `PORTAL.shell.pages.copy(id, as)`,
  `copyWays(id)`): the limit of 50 first (`pgFull`: "This browser keeps up to 50 sources in use. Remove one in Data sources first.",
  nothing made), the rows read where only the head is in (`pgThen`), the copy made by the rule, named by the one naming rule
  (`PORTAL.sources.copyName`: `titled("<name> copy")`, so "<name> copy", then "<name> copy 2"), a free sheet read again by the same
  reader as typed figures (`IN.any` on its cells, `pgTidy`, put under the original's keys by `IN.page.align`, so its own columns,
  renames, kinds and links still find their columns), its entry a source by itself (`alone: true`, DA3d1; its file the original's,
  or "Typed figures.csv"), kept by `pgSave` (in parts by the store, DA3p2a), its route made (`pgRoute`), its page opened by the
  router (no reload). A refusal of the store is `pgFail(e)`'s sentence and the entry is taken out again; nothing of the original is
  written. The copy's page says once, while the reader stays on it: "A copy of <name>. It stands on its own: nothing that changes
  <name> changes it." (`pages.copied(id)`, in the page's one said line `#ds-said`).
- **Where it is asked (decision 9177)**: the icon tile **Copy…** `#ds-copy` on a data source's page, after Download and Make a
  dashboard (the house's icon button, its words on hover), on every source of the reader's own (a file's, typed, pasted; in use or
  not; where the reader may change pages); and **Copy…** in a tile's three dots under Data
  sources on the home (`PORTAL.sources.menu`: Open, Copy…, Bring back, Remove). Both call `pages.copy(id)`: a typed or pasted
  source is copied at once, no question; a file's source asks once in the house's window (`pgWin`: "Copy a data source", its line
  "The copy of <name> stands on its own: its newer files, folder and drive never change it.") with the one rail (`.seg`, the shell's
  `pills`): A free sheet and Another file source, the chosen one's line under the rail (`#cp-line`), the greyed one's reason on
  hover, on a tap and in its own line under it (`#cp-why`); the button reads Make the copy (`#cp-go`). A free sheet is chosen first
  where it can be. With no room the window says the sentence of the limit and its button waits.
- **Volume (decision 9178)**: a copy as Another file source of 250,000 rows by 12 columns: the copy made by the rule in about 35 ms
  and kept in parts in about 160 ms in the walk's browser (50,000 rows: 4 ms and 31 ms); a free sheet of 4,999 rows by 12 columns:
  its cells written in about 18 ms, read again by the reader in about 300 ms, put under the original's keys in about 11 ms
  (`node tools/perf/copy.js`; the cells are not walked for Another file source beyond the slice of each row). Guarded by counts:
  the budget's step `data.copy` (`tools/perf/budget.js`) holds that the copy writes each part once (6) and reads none back, reads
  no head and no profile; its page is drawn twice, as any data source's page opened from another one is (the view's own address
  listener and the router's show: found, left).
- **Not in this step (decision 9179)**: no copy of a dashboard, no row of Admin Control
  (the copy is core to data), no change to how a source is edited (DA4c1), no data act on a dashboard (`tests/test_dashreads.py`).
- **Checks**: `tools/check-sources.mjs` part 4n (the choices and the limit's reason, nothing shared, the original unchanged both
  ways, own columns, renames, kinds and links carried, no dashboard's part, the cells, the name, a copy at 250,000 rows), the
  walk's block "DA4i: Copy a data source", the budget's `data.copy`, the Help entry `copy-source`.

## A click names a cell in the formula bar; columns as wide as their contents (step DA4b2, decisions 9180 to 9183)

- **The owner's words (22 December 2026, D-16 in `docs/handoff-data.md`)**: asked whether a click on a cell should insert its name
  while a formula is typed in the bar, "Yes, a small follow-up step". And D-17: "the sheet's default column width should fit its
  heading (seen cut on screen: "Revenue (m", "Bicycles bui")".
- **A click names a cell (decision 9180)**: while the formula bar (`#ds-fx`) has the caret and holds a formula being typed (its
  text begins with `=`), a click on a cell of the sheet writes that cell's name (`B2`) at the caret, a drag the range (`B2:B4`), a
  letter its column under the headings and a number its row, through the grid's `ask` (step DA4b): the cell in hand stays the one
  the formula is for, the bar keeps the caret after what was written so typing goes on (`=B2+` click `C2`), and the cells named
  are lit as DA4b lights them. A click that follows a name just written by a click replaces it (as a spreadsheet program does);
  after `=`, an operator, a bracket, a comma or a colon it adds. A tap on a phone does the same.
- **Where a name goes is one pure rule (decision 9181)**: `PORTAL.formula.insert(text, caret, name, last)` in `templates/formula.js`,
  between the app's marks (never in a downloaded file), answers `{ text, caret, span: { a, b } }`: `last` is the span of a name just
  written by a click, replaced while the caret stands at its end and the text there is still a cell's name; else the formula's
  letters before the caret are read by the one lexer and a name is added only after `=` or an operator, a bracket, a comma, a
  semicolon or a colon, never before letters or a figure; where no name can go (no `=` first, words in quotes still open, after a
  figure, a bracket shut, a function's name or a name typed by hand, past the formula's length) it answers null. The bar asks the
  grid only while the rule would answer (`fxAsk`, again on every key and click in the bar), so where it would not, a click in the
  sheet puts what the bar holds and moves the cell in hand, as with plain words and as a spreadsheet program does.
- **When the bar puts (decision 9182)**: as it is left (`fxPut` on `blur`; Enter leaves it), one act `put` of `PORTAL.cells`, one step
  of the one Undo; a press in the sheet while the bar names cells does not leave it (the grid's press keeps the focus where it is),
  a press anywhere else does, as before; Escape gives the cell's words back; the bar's `change` is no longer heard, since a name
  written by a click is no typing; a part of the card Formula that waited for a click gives way to the bar as the bar begins to name.
- **Columns as wide as their headings and their cells (decision 9183)**: the owner, 22 December 2026, on seeing the picture: "make
  the column width fit its content automatically too". A column with no width of its own (`cw` 0) is as wide as the longest of its
  heading and its cells need (what each cell shows: a formula its result), by the head's own fitting rule (`PORTAL.cells.wide(n)`,
  the rule of `fit`, the double click on a head's edge), never under the default (one inch) nor past 4 inches; the reader can still
  size it wider (`cw`). Volume: a sheet may be 5,000 rows by 200 columns, so a column is never walked at a paint or a key: the
  letters each column needs are worked out once as the sheet is shown and then, once a sheet value (acts return a new sheet), only
  for the columns an act changed (a cell put, a mass edit's, the fill handle's and a paste's columns), for those holding a formula
  (whose results may follow any cell), and for none on a look, a size, a row put in or moved; a column put in, deleted or moved is
  found again by its heading cell, a row deleted measures every column; a sheet laid before (Undo, Redo) keeps what was worked out for
  it (`fitted`, `measure`, `fitOps` and `cwPx` in `templates/gridsheet.js`). Typing in a cell measures nothing: its column is fitted when
  the cell is put. A column measured is counted (`sheetFit`, `PORTAL.ledger.did`): the budget's steps hold the paste of 4,990 rows
  by 199 columns at 199, the fill handle at its one column, a row put in at none (`tools/perf/budgets.json`). Nothing is kept for it
  (`cw` stays 0, and Save keeps a sheet only where it holds more than its words, as before) until the reader sizes a column.
- **Limits**: a hand-typed name is not replaced by a click (the click puts and moves); a whole column is named as its rows under the
  headings (`B2:B9`), never `B:B`; the bar's words do not grow while a drag is under way, only when it ends; a column's width counts
  its letters, not the drawn font; a column narrows again only when what made it wide is changed or deleted.
- **Checks**: `tools/check-cells.mjs` part 10, the walk's block "DA4b2: a click names a cell in the formula bar".
## A file's data source edited freely while nothing draws on it (step DA4c1, decisions 9164 to 9171)

The owner (22 December 2026, D-18 in `docs/handoff-data.md`): "There is a genuine use case where a user may upload data from a
file, and the user may want to modify it, so we should allow modification ... When a data source is created using a file, we should
allow editing and modifying for the user to make necessary changes and clean it." Chosen: "Careful edits allowed" once something
draws on it (two states: draft, in use); a newer file on a source whose cells were edited by hand: "Ask me each time" ("Replace:
your 12 edits are lost" or "Keep mine: the new file is set aside", with the count; nothing lost silently). And (D-17): "A real
sheet, Formula bar and Formula card - why is this functionality not available for a data source created from a file?"; "I don't
see any real physical change": the way in must be plain to see.

- **Draft or in use is one pure rule, `PORTAL.sources.state(id, recs, used)`** (`templates/sources.js`): `{ state: "draft" | "use",
- **A tab its own source's tabs read is not in use by that (step WB1b, decision 9951, taken by recommendation, to be confirmed; written down for the owner by the coordinator on 24 December 2026: "Yes. A tab that a dashboard or a chart draws on itself stays protected. Save names beforehand which tabs and charts will follow.")**: the owner, 23 December 2026: "within the data source, we have different tabs, which are nothing but multiple data sources inside a data source"; and the point D97: "I change one of the two, save, and every month, quarter and year in the budget is right, also in the chart made from it." By the rule as it stood, a sheet of assumptions that a budget reads would be in use the moment the workbook came in, and its cells could not be typed. So `state(id, recs, used)` takes `used.tabs`, the tabs of the same data source: a reader that is one of them, or a dashboard drawn from one of them, and that reaches this tab only through what its formulas read, is passed by. A dashboard or a chart of the tab itself, a link, and a source that is no tab of it put it in use as ever. `pgInUse` and `PORTAL.sources.record` (`o.tabs`) hand the tabs in; the head's line "Used on" names the same pages. Against it, said to the coordinator: a figure a chart shows can change by a save in another tab.
  dashboards: [ids], linked: [ids], elsewhere: n }`. What draws on a source is the dashboards drawn from it, the sources linked with
  it and their dashboards (`PORTAL.sources.readers`, DA3p2c, never a second walk), its own dashboard where it is a dashboard's own
  file (`used.own`: it is no source by itself) and the charts of it on slides or other pages (`used.far`, the shell's `pgFar`). The
  shell hands the values in; the rule reads no storage. Its words are one function, `stateSaid(st)`: "Draft: nothing draws on this
  yet, so you can change anything." or "In use: 3 dashboards and 2 charts on slides or other pages draw on this." (each part a text
  of its own, so each goes through the app's words in French and Spanish). `PORTAL.sources.record` gives `state` and `stateSaid`
  where the kept records are handed in (`recs`). Checked in `tools/check-sources.mjs`, part 4m. (Decision 9164.)
- **What a save changed is one pure rule, `PORTAL.sources.edits(before, after)`** (cells as rows of words, row 0 the headings):
  `{ cells, rows, cols, out: { rows, cols }, in: { rows, cols } }`. A column is the same by its heading, a row by its words in the
  columns both have; a row or a column taken out or put in counts once, never as its cells; the two lists are set side by side in
  one walk (`beside`), so 5,000 rows cost one pass. Its words are `editsSaid(e)` ("12 cells changed, 2 rows deleted, 1 column
  deleted."). Kept with the record as values: `source.edits` (`{ cells, rows, cols }`, added up save after save since the newest
  file was loaded; `pgRetype` adds to it for a file's source; a newer file used takes it away, `pgSave`'s `newer`; a record kept
  before has none and reads as never edited). `PORTAL.sources.edited(d)` is the count, `editedSaid(n)` the head's words. (Decision
  9165.)
- **Whether a source's cells can be changed as a sheet is one answer, `pgEditable(id)` -> `{ ok, why }`**
  (`templates/shell/documents.js`, handed as `PORTAL.shell.pages.editable`): typed or pasted figures and a small file's table (59
  rows by 12 columns or fewer) as before, in use too (a small file's no longer, since 24 December 2026: in use it takes looks alone as every file's source, `docs/reference/data-look.md`); a file's source of any size up to the sheet's limit (`PORTAL.cells.LIMIT`:
  5,000 rows by 200 columns, its headings a row) while it is a draft; in use and larger than the small one: no, "This data source
  is in use. Careful corrections come in a later step; Copy… makes a free sheet of it to change freely." (since step OE1 Edit opens there too, for the look alone, and says why in the words of `PORTAL.sources.kept`: `docs/reference/data-look.md`); a draft past the limit: no, "This table is
  larger than a sheet holds (5,000 rows by 200 columns). Changing a cell of it comes in a later step.". A file's source whose cells
  were typed over before this step (`typed`, no `source.edits` kept: `pgLegacy`) stays as it was and keeps no count while it is in
  use. So does a small file's table once the reader has typed over it, however far it then grows up to the sheet's limit: before
  this step such a table became typed figures and stayed editable whatever its size, and the brief forbids a lock that removes a
  capability a source has today, so `pgRetype` writes `source.free` where the table was small, free or typed over before, and the
  mark goes with `typed` as a newer file is used (the coordinator's word, 22 December 2026). Since step OE1 (24 December 2026) a small
  file's table is typed over only while nothing draws on it: the mark is kept where it stands and given to none anew. A large draft edited and then put in
  use has no such mark and is in use as the owner chose. `pgCells` (so a chart's own Edit the figures too) asks the same answer; the view holds no second rule.
  (Decision 9166.)
- **(Deleted by step TE2d: the sheet is the one the page already shows, so nothing is written out as Edit is pressed.) The sheet for a large draft was written out in slices**: `pgSheetSoon(id)` (`pages.sheetSoon`) gives the sheet as a promise, a
  table past 50,000 cells in slices of 500 rows with the screen's turn between; the page shows "Reading its rows…" meanwhile.
  Measured at 4,999 rows by 200 columns (`node tools/perf/draft.js`): Edit the data about 0.6 s, the screen never waiting longer
  than about 0.2 s; Save about 3.6 s in one task (the reader, the alignment and the store as `pgRetype` has them; the count of
  edits about 0.4 s of it), so the button reads "Saving…" from before the work begins. (Decision 9167.)
- **Save is `pgRetype` as it is**: read by the same reader, aligned by `IN.page.align`, followed by `pgFresh`; it gives back
  `edits`, and the page says the count before what it said before (`#ds-said`).
- **The page** (`templates/views/data.js`): the state (`#ds-state`, `data-state`; in the head's line until step DH1, since then in the card About), and "Edited by hand:
  15 changes since the file was loaded." (`#ds-edited`); **Edit the data** is the tool `#ds-figures` (DA3c3's id kept), a button
  of an icon and its words (a pencil and the word Edit since step DH2, the pencil alone since step ER1), first among the page's tools (right after About and Checks since step DH1), on every source of the reader's own; where the answer
  is no and has a reason it stands greyed and says it on hover and on a tap; it replaces the small icon "Edit the figures" at the
  row's end (a chart's own Edit the figures keeps its name). No second edit screen: `edit()` is DA4a2's and DA4b's. (Decision 9168.)
- **A newer file for a source edited by hand asks, on every path** ("Ask me each time"), by one question, `pgEdited(id)`: by hand
  (`pgNewer`'s card: "Replace: your 15 changes are lost" and "Keep mine: the new file is set aside", `#upload-use` and
  `#upload-mine`, in the place of Replace or Add; Keep mine changes nothing); a watched folder's and a drive's file (both through
  `wtFrom`; `PORTAL.watch.tell(w, file, got, edits)` answers `act: "ask"` with the buttons `replace` and `mine`, with autopilot on
  too, never used at once; switching autopilot on, Use it and Use it and switch on autopilot ask first where the source was edited
  since the file was found: `wtAsks`). Replace on a watched file keeps the watch's Undo (the edited data comes back with its
  count); Keep mine is the watch's own skip, so the file is not offered again. A source never edited by hand gets the card and the
  notice as they were, word for word. The words are `PORTAL.sources.replaceSaid(n)` and `KEEP_MINE`. (Decisions 9169, 9170.)
- **Not here** (decision 9171): a cell changed on a table past the sheet's limit, a column of one's own from picks, a typed
  column kept by the row's ID (DA4c2, DA4c3); marked corrections and the list of steps for a source in use (DA4d); Copy (DA4i,
  named only in the greyed button's sentence). No row of Admin Control; no data act on a dashboard.
- **The checks**: `tools/check-sources.mjs` 4m, `tools/check-watch.mjs`, the walk's block "DA4c1: a file's data source edited
  freely", `tools/perf/draft.js` for the times; the Help entry `edit-file-data`.

## Add a column and Join made plain (step DA4j, decisions 9200 to 9207)

The owner (22 December 2026, D-21), on the window "A column of your own" opened on a copy of Sales (it stood on Order ID, 51,683
values): "Explain to me this concept of different options in adding a column. It's a bit confusing". Then: "improve the starting
column and the three names in Add a column"; chosen: **"Combine values / Ranges / Calculate"**; and: **"Keep it simple and easy for
the user to use it."** On a picture of the window "Link with another file": "This also, keep it simple. The objective is to join two
tables"; then: **"Remove all that unnecessary text in the middle of the tile. The user will know which tile and which tables he or
she wants to join. Keep it very, very simple. So, don't offer. Make a dashboard out of it here. Data source should be data source.
We should not mix dashboard and data source, and data source in dashboard."** How far: **"Delete from the codebase"**.

- **The three names (decision 9200)**: the window's first row, What it is, is the one rail with an icon each: **Combine values**,
  **Ranges of a figure**, **Calculate** (`COL_KINDS` in `templates/shell/documents.js`; French Combiner des valeurs, Tranches d'un
  chiffre, Calculer; Spanish Combinar valores, Rangos de una cifra, Calcular), the same words in the Help and its drawing
  (`templates/helpview.js`). What is kept is unchanged (`calc` kinds `group`, `band`, `calc`), so every column made before reads as
  before; the chips under "Your columns" and a column's line name the column itself, never its kind, so they had no old name to change.
- **One line under the rail (decision 9201)**: `#col-line` says what the chosen one makes with an example from the source's own
  columns, in fixed frames of the app's words with the names and values the reader's own (`translate="no"`): "Puts several values of
  one column under one name, for example Denmark and Sweden as one group." (two values of the grouping it opens on, the commonest
  first); "Sorts a figure into ranges, for example Order value under 1,000, 1,000 to 2,000, and more." (two round ends between the
  figure's smallest and largest by the one profile; none where they cannot be told: "Sorts a figure into ranges."); "Works out a new
  figure for every row from two figures, for example Revenue minus Cost." (with one figure: "… from a figure and a number, for
  example Hours times 2.").
- **Where it opens, one pure rule (decision 9202)**: `PORTAL.sources.columnStart(record, facts)` (`templates/sources.js`; checked
  by `tools/check-sources.mjs` part 4o) -> `{ group, band, calc, eg }`, values only. `group` the groupings in order: the fewest
  different values first (two at least), then a column of one value or none, then the keys and nearly keys (every row another
  value, or 19 in 20 rows another), each by the one profile's facts asked once through the ledger (`profile:source`, the key the
  page uses), never a second reader of the rows. "Values of" lists them in that order, each with its count. `band` the first figure
  that is added up (an averaged one passed over), `calc` the first two figures in the file's order. A renamed column is offered by
  its name (`PORTAL.sources.renamed`).
- **Simple to use (decision 9203)**: the Name's hint is a name proposed from what is chosen ("Country groups", "Order value ranges",
  "Revenue minus Cost", through the frames `$1 groups`, `$1 ranges`, `$1 minus $2`… of the app's words), followed as the picks
  change and taken when nothing is typed; "Put the ticked values in it" waits greyed (`aria-disabled`) until a value is ticked and
  the group named, its reason on hover and on a tap; a choice that cannot act stays in its place greyed with its reason ("This data
  source has no column of names to combine.", "This data source has no figure."). Calculate's operation starts on Less, so the hint
  and the example agree. **Calculate stays open with one figure** (a figure and a number, as before; decision 9204): the brief's
  "fewer than two figures" greying would have removed a capability built (CLAUDE.md: never remove a capability already built), so
  it greys with no figure only. Since step OE1c Calculate is no card of the window: it opens the one Formula card, on every source
  (`docs/reference/data-look.md`, decision 9940). Clicks for one group of two countries on a file that opens on its ID: 7 before (open, the list
  Values of and its row, two ticks, Put, Add), 5 after where Country is the grouping it opens on (open, two ticks, Put, Add: the
  name is the hint), 7 where another grouping has fewer values; never more.
- **Join with another data source (decision 9205)**: `pgLink`'s window is titled "Join with another data source", with no lead
  sentence (`pgWin` draws none where none is given); two rows, **Join with** (`#link-to`, the data sources that can be joined, the
  first chosen, its rows counted beside it) and **By the column** (`#link-on`, the headers both have, the first chosen); then
  **Join** (`#link-add`; the word `Join\u2060`, the verb, apart from a line's Join) and Cancel. Only where no value of the column is in
  the other does one short sentence under the rows refuse ("No Shop of this data source is found in Shops."), so a join never fails
  silently; while the other's rows are read it says "Reading …". No data source to join: the small card "No data source to join"
  with "No other data source of yours has a column under the same header." and Close. The tool's name on hover is "Join with another
  data source"; the line of chips on the page reads **Joined** (`Joined\u2060`, French Jointe à, Spanish Unida con; "Joined" alone
  is a person's start); the Help's entry "Join with another data source" says the same.
- **Deleted from the codebase (decision 9206)**: `#link-quiet` and its parts (the sources left out, the headers nearly the same
  with their buttons "Rename to …", a header that is a figure on one side), the sentence of what was found (how many values, its
  figures, one row or several), "Read as the same" (`#link-same`), the window's lead, "Make a new dashboard of the two"
  (`#link-new`) with the code only it used; their words and patterns in three languages, the styles `.lk-quiet`, `.lk-same`, the
  Help's entry "Why two files cannot be linked", and `out`, `near`, `kind` of `PORTAL.sources.linkable` with `nearly`, `oneOff`
  and `wordsOf` (nothing else asked them) and their checks.
- **What stays (decision 9207)**: the rule of what can be joined (`linkable`, by header, never by values: DA3h's rules 1 and 2),
  Rename a column as its own tool (`#ds-rename`), how a join counts (`linked`), the kept `links`, the id `#ds-link`. A dashboard
  made "of the two" before keeps drawing: it is a dashboard drawn from the source (`of`) whose source keeps the link, read by
  `pgData`, `pgBase`, `pgOwn`, `pgAdopt` and `PORTAL.sources.needs`; nothing makes a new one any more (a dashboard made from the source,
  since step DH2 on the dashboards' side alone, reads the source's joins the same way).

## The page's head made plain (step DH1, decisions 9262 to 9267)

The owner (22 December 2026, D-22), on a marked picture of a draft's page: **"Remove that text in the red box. Move the title as shown
below, like the dashboard and slides page, and move checks as an icon next to Edit the Data."** 23 December 2026, to the three
questions: "go with your recommendation": the facts behind one small About icon beside Checks; the state's line and "Edited by hand" off
the head, the reason on Edit the data where it is greyed; an amber dot with the count on Checks. Where a step before this one says "the
head's line" or "the chip", the facts are now in the card About and the chip is the tile.

- **The title (decision 9262)**: the page's name is `h2.pg-t` (`#ds-title`) at the left of the page's own row, a dashboard's own title row
  (`.xp-titlerow`) with no look of its own; "Used on …" or "No dashboard draws on this yet." (with the link Make a dashboard until step DH2) is the line under it, the
  tools stand at its right (on a phone under it, wrapping as before). It is not the class `.hd`: `PORTAL.rowfit` keeps every `.hd` on one line
  that scrolls sideways, which would put the title and up to thirteen tools on one line of a phone and cut the dot off.
- **The bar (decision 9263)**: `html.bar-data` (set where `bar-home` is, by `barKind()`) hides the bar's name on a data source's page wider than a
  phone; a phone has its own way for every page with a big title (`html.lt-big`: the name comes in once the title is scrolled under the
  bar). The trail is still made, so the app's window title and the three lines' sheet name the page. A dashboard's bar is not changed.
- **About (decision 9264)**: the tile `#ds-about` (the icon `info` of `PORTAL.icons`) opens the card "About this data source" in the one side
  panel (`PORTAL.shell.dock("ds-card")`, `PORTAL.panel.build`, `abtPaint`): Its file (File, Loaded, Newer files: the watch), Its table (Rows,
  Columns, What it holds), Its state (draft or in use, "Edited by hand: …"). The values are `PORTAL.sources.record`'s as they are, each a
  row (`data-fact`; the ids `ds-meta` on the file, `ds-state`, `ds-edited` kept); nothing new is kept and no fact is worded a second time. One
  card at a time in the panel; a second click, Escape, a click elsewhere or leaving shuts it; it stands across a redraw of its page. It stands
  on every source, also where the reader may not change pages, while the rows are being read and where nothing is loaded yet.
- **Checks (decision 9265; the tile is out of the code since step CC1, `docs/reference/data-column.md`)**: the chip is the icon tile `#ds-health`, made by the row's one maker, just left of Edit the data; its name is
  "Checks", its hover what `PORTAL.datarules.head` says; where the kept checks found something a dot in the theme's warning colour (`--warn`)
  wears `health.found` as a number, so it is never colour alone.
- **While the data is edited (decision 9266)**: About and Checks stand away with the row's other tools (DA3c3's rule); the title stays.
- **The checks (decision 9267)**: the walk's block "DH1: a data source's head made plain"; the blocks that read the head's line read the card
  About by one helper of the walk (`DSF`), which opens it, reads it and shuts it, and reads the record where another card is open.
- **Unchanged**: the grid, the sheet, the checks' rules, the record, the home's tile, the bell; no row of Admin Control.

## A data source stays a data source; the rows' size and the look's Undo in the right pane (step DH2, decisions 9280 to 9287)

The owner (23 December 2026, D-26): **"Section highlighted in blue. No need to have the size icons on the page. This can be in the right
pane. Also, I'm thinking of removing the dashboard icon. Let's keep data source as data source. It's a little confusing to create a
dashboard from a data source."** To the questions: "How far does Make a dashboard go - a & B" (off the page's tools and off the line under
the title, its code deleted; out of the column's card too); "Undo and Redo of the table's look - a" (into the right pane with the size
icons; the whole bar leaves the page). And D-28: "Just rename text as \"edit,\" or maybe change that with a pencil icon."

- **No Make a dashboard on the page (decision 9280)**: the tile `#ds-make` and the link `#ds-none-make` are deleted; the line still says "No
  dashboard draws on this yet." A dashboard is started on the dashboards' side: New dashboard's row From your data and a dashboard
  template's window, both by `pgAsk`, unchanged.
- **What was deleted with them (decision 9282)**: `PORTAL.shell.pages.dash` (only this page asked it), `pgDash`'s `tiles` (only the card handed
  them in; it is `pgDash(id, into, o)`), the record's `make`, the words "A new dashboard of …" in the three languages. What stays, and who
  asks it: `pgAsk` (the start window, a template's window), `pgDash` (the window Make a dashboard, `brOpen`), the words "Make a dashboard"
  (that window's title), `bkInbox` (`pages.place`, the basket).
- **Ctrl+Z and Ctrl+Y (decision 9285)** work with no card open, as before; `#ds-hidden` stays above the table.
- **Edit (decision 9286)**: `#ds-figures` shows the pencil of `PORTAL.icons` alone since step ER1 (with the word Edit until then); its `title` and `aria-label`
  stay "Edit the data"; greyed its hover is the reason; pressed while editing.
- **The checks (decision 9287)**: the walk's block "DH2: no Make a dashboard on a data source's page"; every block that made a dashboard by the
  tile asks `fromSource(page, id)` of `tools/perf/lib.js` (New dashboard's start window, the source's card, Create). "Older sources" (DM3)
  reads Copy… among a tile's acts, there since step DA4i.
- **Limits**: with no card open the rows' size is a click on a column's name away, and Undo on a phone too (it has no Ctrl+Z).

## While a sheet is edited, its tools stand in the title's row (step ER1; decisions 9547 to 9549)

The owner, 23 December 2026, with a picture of a sheet in Edit: "Also, move all sections marked in red as tile icons next to Edit in the same row, and for sections marked in blue, remove that text. Now you will get
more space at the bottom. Extend the cell window a little lower, or increase the height." A little later: "Row and column: adding rows and adding a column. Keep it where it is now. Don't move it to the top right. Bottom left is
nice." And: "And remove the word 'edit.' The pencil icon is clear, meaning it's edit."

- **The pencil alone (9547).** `#ds-figures` is an icon tile like its neighbours, read and edited alike. Its hover and its name stay "Edit the data", or the reason where it is greyed. This wins over D-28 (step DH2).
- **The four acts (9548).** `editKeys` of `templates/views/data.js` makes Undo, Redo, Cancel and Save with the page's own `tool`, their ids as they were, left of Edit in `#ds-tools`. They are greyed until the sheet stands; Undo and Redo as before
  while there is nothing to take back. Save is filled in the brand colour. The line across, its buttons and the two lines of small text left the page, the code and the languages; the Help says what they said (edit-figures,
  start-empty, handmade-sheet). How far a save is, and what it refuses, is said on the sheet's last line (`#ds-fig-msg`), beside + Row, + Column and their own words; what the last save did stands there in the view (`#ds-said`).
- **One height (9549).** The last line (`.gd-efoot`) keeps its room in the view while it says nothing, and in a window wider than 640 it is one line whose words give way, said whole on hover. Where the view's tools take more lines than
  Edit's (a middle or a narrow window) the difference stays over the sheet (`editIn`). So the sheet stands at the same points and is as high in both, and the last line is at the window's foot. The page itself scrolls only at 640 wide or 480 high and under (700 high before): there
  the four acts stay under the bar.
- **One line on a phone (step FV2b, 24 December 2026).** Eleven tools took two lines at 390 and 360 wide, Edit's five take one, and the difference stood over the sheet as an empty band. So at 640 wide and under the view's tools stand on
  one line, each 44 by 44 by touch: `toolsLine` counts how many find room and puts the rest in the three dots at the line's end (`#ds-more`, a menu of `PORTAL.menu`, each line pressing the very tool). First goes what cannot act (Folder on a
  phone), then Rename a column, Column kinds, Join, Add a column, Drive, Restore, Copy, Download, Upload (`LEAVE`); About, Edit (greyed too: a tap says why) and a folder that is watched stay. At 360 About, Edit, Upload, Download and Copy are on the line. A wider window shows them all.
- **The quick bar** leaves the whole row of tools free (`clear`), as it left Edit.
- **Checks**: the walk's block "ER1: a sheet's tools in the title's row".

## A source whose chart stands on a slide is in use (step DH3, decision 9299)

The owner (22 December 2026, D-18): a data source is edited freely until something draws on it. Until this step a source whose only
chart stood on a slide read "Draft": the count searched the kept text of the tiles and of the slides' list, and a slide's own objects
are kept in its canvas since the canvas.

- **One list of places and one walk**: `srcPlaces(kept)` (`templates/shell/documents.js`) lists every place that can show a source, as
  values: each slide of one's own (its canvas as `cvRead` holds it, cleaned; what the engine kept before the canvas), the portal's other
  pages, a tab of one kept under its own key, the home. `shown` (`templates/sources.js`) is the one walk of what stands there: a chart, a
  living block or a live figure of another page (`from`), a table linked to a source (`ln.s`). A column's card
  (`PORTAL.sources.uses`) and the count behind Draft or In use (`PORTAL.sources.elsewhere`, asked by `pgFar`) both ask them. No kept
  text is searched.
- **When**: every source is counted in one walk (`far` of the ledger), kept until the canvases, the tiles, the home, the list of slides
  or the list of sources changes; a page or a list asks once, a scroll, a sort or a key never.
- **What is seen**: nothing new; "In use: a chart on a slide or another page draws on this." and Edit greyed with its reason, as before for a
  dashboard's card; what was taken off the slide leaves a Draft again.
- **An old source is judged by it too**: `pgUsed` (what is due for Older sources, step DM3) walked the names of the browser's small store, where a
  slide's canvas no longer is; it asks the same count first, so a source whose chart stands on a slide is not set aside after 90 days.
- **Limits**: a linked table, a block and a live figure are counted in the same words, as a chart. What draws nothing yet is no use: a
  chart collected and not placed, a layout or a template of one's own; it counts once a slide is made from it.
- **Checks**: `tools/check-sources.mjs` part 4q; the walk's block "DH3: a data source whose chart stands on a slide is in use".

## Column kinds in a long list (step DK1, decisions 9354 to 9357)

The owner (23 December 2026, D-30): "Add capability to sort based on column or functionality, or filter. This is helpful when there is a
long list of columns."

- **What is seen (decision 9354)**: in the window Column kinds of a source of more than eight columns, over the names: Column, a click to
  A to Z, to Z to A, back to the file's order; under it the field Find a column (a column's name and its three sample values; capitals and
  extra spaces do not count). Over the kinds: What it is, a click to the kinds together (month, groupings, figures added up, averaged, left
  out), a second back; under it the kinds with their counts, a click showing one alone, a second all. "5 of 24 columns" where not all show;
  where none fits, one sentence and Show all columns. With eight or fewer the head is as it was.
- **One choice for a figure (decision 9355)**: the rail has Month, Grouping, Figure and Left out (`KIND_SETS`); a figure added up and one
  averaged are one choice of it, and stand apart in the sort. A kind no column has is greyed, so the rail never changes its form.
- **Nothing jumps (decision 9356)**: a row is made once and changed in place. The sort and the filter read the kinds as they were at the
  last press of either (`c.kind` in `pgKinds`), typing included; the counts, the button ("Use these kinds (2)") and the line follow at once.
  What was changed in a row that does not show is used with the rest. The search, the sort and the filter end with the window.
- **The rule is pure (decision 9357)**: `PORTAL.sources.kindRows(cols, { q, sort, only })` and `kindCounts(kinds)`; the mark is the grid's
  own, handed out as `PORTAL.grid.SORT`; the rail `.seg`, the field the house's. A column's name and values are shown as the file has them
  in every language, so what is typed finds what is seen.
- **Limits**: "the file's order" is the order the app keeps and the page's table shows (groupings, the month, the figures, each as the file
  has them), as before. Bring your figures draws its own list (`paintCols`: a read each change, its facts, its filters), so it keeps the
  search it had and has no sort.
- **Checks**: `tools/check-sources.mjs` part 4s; the walk's block "DK1: the window Column kinds can be searched, sorted and filtered"; the
  Help's entry `column-kinds`.

## The portal's own Budget has left the app and the code (step BU1, observation 485; decisions 5853 to 5864)

The owner (23 December 2026, observation 485): "Yes, all of it." The Budget was the last source of the portal's own.

- **No source of the portal's own**: a data source is a file, a sheet or a table of the person's own. Out: the group "The portal's own", its
  tile and three dots, the page `#data-k-<source>` with its tools Restore and "As a template" of a reader, `PORTAL.sources`' `BUILT`,
  `NAMED`, `pages`, `wid`, `src`, `table`, `template`, `record({ built })`; `PORTAL.shell.uploads`; the shell's `srcBuilt` to `srcRoutes`;
  the block `bg-data`; the reader `budget` with its twin, its command and its folder; the window that matched a file's columns by hand (only
  a file of a kind of the portal's own was matched so: a person's own file has Column kinds). Never bring one back: a kind of figures that
  ships with the app is a template, never a source.
- **An address from before** (`#data-k-…`) leads home with one line, "This page is no longer part of the app." (`route`, `templates/shell/views.js`).
- **What a person kept is left where it is, unread, and never deleted in silence**: the budget's record in the browser's store,
  `datasets.budget` of a workspace document or a backup, `portal.columns`. A folder or a drive watched for it (`portal.watch`, `k-…`) is
  dropped as the watches are read (`PORTAL.watch.sound`), so nothing is looked at or told.
- **What stays**: a column named Budget in a file of one's own is a figure like any other.
- **Checks**: the walkthrough block "BU1: the portal's own Budget has left the app and the code"; `docs/briefs/BU1-build.md` says where each thing went.

## A newer file under a column's new name (step RF1, 24 December 2026, decision 9901, point F239)

- **Both names find the column**: `align` of `templates/ingest.js` looks for a renamed column by the file's own name, then by the name it has now, then by the one it was given, so its key stays and its charts, filters and links with it. A file that holds both: the file's own old heading is the column, the other a new one.
- **What was chosen for it holds under either name**: the kind the reader chose and an average (`map.names`, handed by a file taken by hand and by a watched folder).
- **Checks**: the part RF1 of `tools/check-sources.mjs`.

## A kind changed never changes what a cell holds (step HF4, 24 and 25 December 2026, decisions 9999 and 10055 to 10057, point F339)

Found by the searcher of data sources and sheets: a column with a word or an empty cell among its figures (Score: 10, 20, empty, n/a, word, 30), called "Figure, averaged" in Column kinds, had the empty cell and the word written as 0 into the sheet; its card and a dashboard said "10 on average" where 20 is right; set back to Grouping the cells stayed 0 and the word was gone. The rule had written 0 since Bring your figures was built (6 December); the reader itself keeps no value for such a cell since plan step NF1 (14 December), and the rule of Column kinds was left behind. Reading it again showed more of the same: the month made a figure was 0 on every row, a figure made the month was empty on every row, a figure made a grouping lost its money and its per cent ("25" for "25%", "null" for an empty cell), and any change of kind took the money and the per cent off every other figure of the source. The reviewer of the first mend pressed further: a code ("007", "1e5") made a figure and set back came out "7" and "100000", a date among words made the month was written anew and two days of one month became one name, and a workbook's hours made a grouping came back as no figures at all.

- **The rule**: a kind changed never changes what a cell holds. Each cell's own words, as the sheet has them (`PORTAL.sources.says(d, key)`: the one writing of a kept record's cell, which `cells` writes every column by), are read by the reader's own rules for the kind chosen, as a file read with that choice is (`pgRekind` of `templates/ingest.js`; the window Column kinds and a column's card's Kind ask it and nothing else).
- **A cell stands as it was written, under every kind**: wherever the kind chosen would write a cell otherwise than it stood, its words stand in the row after its columns, as a day's do (`said`): a word under a figure ("word", "n/a"), a code that reads as a figure ("007" counts as 7, "1e5" as 100,000, "10.50" as 10.5), words that are no date under the month. The sheet shows those words, and the kind set back reads them: every word is back, every name of a grouping too.
- **A date among words made the month keeps its day** ("2026-02-03", "15/02/2026"), as every date does (step IN2: the days go along), and is written as the app writes a day while it is the month ("3 Feb 2026"); how each day was written is kept with the column (`was.days`, a day its words; up to 5,000 days), so set back to a grouping it is the word and the name it was, and two days of one month are two names. One day written two ways, or more days than that, keep their words in the row instead. A day of such a column with no other writing kept is named as the app writes it ("5 Jan 2026"), never by its month.
- **The same wherever the cell is read (decision 10055)**: the second reviewer saved a cell, or brought in a newer file, while codes were a figure: the reader kept a cell's words only where it was no figure, so a dashboard said one "7" of 300 where the sheet said 007 (100) and 7 (200), and a newer file lost the codes in the sheet too. So one rule says which words stay, asked by Column kinds and by the reader of a file, a Save, a copy and a watched folder: `ownFig` (a cell whose figure does not write back as the same words keeps them), `ownSlot` and `ownDays` (a month or a day not written as the app writes it; a day written two ways, the app's own writing among them, keeps its words in the row) of `templates/ingest.js`. It holds for a column that is words by itself and was called a figure or the month: chosen so in Column kinds or as the file was brought in, and marked on the record (`was`: `words`), so a file between whose cells all read as plain figures or dates changes nothing (`PORTAL.ingest.page.bides`, handed to the reader as `map.bides`; a Save hands the record). A column that is figures by itself keeps no words beside it, as before.
- **A newer file's days are its own**: how it writes them takes the place of what was kept; a Save and a copy read the same sheet again, so a day the app wrote there ("2 Mar 2026") is still the day it was written as before; rows added keep both, each its own.
- **A saved sheet's own cells are what it shows (decision 10056)**: a kind changed reads a cell where it stands in the sheet kept beside the record (`typed`; `faces` of `templates/ingest.js`), so "1.10" and "1.1" typed are two names, and a word given back is written there too. A workbook's sheet also says each cell's own number format, so called a figure a cell shows what the sheet shows and counts as it is: 25% as 25, $10.50, 7:30, a plain 7 beside $10.50 as 7.
- **A workbook's grouping has one name a cell, by the reader and by Column kinds alike.** In step HF4 that was the bare figure (0.25 for 25%); since step KN1 it is what the sheet shows (25%, $10.50, 7:30): "A name is what the sheet shows", at the end of this file. (Column kinds had once named them as written while the reader did not: 25% and 0.25 were two names, and back as a figure 0.25 counted for 25.) A list's cells are named as they are written.
- **Days beside a cell that says none**: a column of days written out ("2 Mar 2026") among words is words by itself also where a cell says "n/a", a dash or a long text: only days kept beside the column (a second date) make it a column of dates, never a word told beside it. Made the Month and set back, each day is its own name.
- **Rows added keep every sign (decision 10057)**: adding rows never changes how a row that stands there is drawn, and a new row is drawn as its own cell says. `pgAdd` had carried no `forms`, so per cents and money lost their sign as rows were added, with no kind changed too ("$10.50" became 10.5), and among words set back "25" and "25%" were two names of one; a first mend then drew a column of dollars and euros with one of the two. So `pgSigns` gives the joined column a form only where every cell of both tables is drawn by it as its own table drew it (the sheet's own rule, `tword`); else it has none, as a file with two signs has none, and each cell keeps the words it showed. Three answers, kept apart: a form; no sign; no one form because of two signs, which a table says by the words its cells hold. A form a person chose for the column stays the one it is drawn by, and it never says what a figure is worth (F334): per cents and plain figures under one chosen form keep their words, so an added 25% is a quarter there ($0.25 under Money) and a plain 25 stays 25. A kind changed and set back gives the file's own form and the chosen one back, each as what it is (`was`: `form`, `worn`). A column is named by what is typed in it, so a row that comes in is typed as the rows that stand there are, whatever form the column wears (`pgTyped`): "$10.50" under a list's, the bare 10.5 under a workbook's, whose number format draws it. A workbook's per cent whose sheet does not stand beside the source is named 0.25 like every other, and its word "25%" is told beside the name, so called a figure again it counts 25. A workbook's kept sheet still wears its column's number format, so a new cell that it would draw otherwise wears its own, its workbook's where it came in one (`pgOwnForms` of `templates/shell/documents.js`). The rows that stood keep their words there, and a new one stands by its own file's words (`pgStoodWords`). A form that hides decimals never costs the figure: a kept text reads as the cell's figure ("$1.1" for 1.1 drawn as $1).
- **Under a figure's kind** a cell that holds no number is no value (null), never 0, so sum, average and count are those of the true figures (the sheet's Total row, a column's card, a dashboard's tile, a chart, the downloads); the rows of words are named (`words`); one unit is the column's (`unit`); with two units no cell of them is a figure.
- **Under the month's kind** a cell that is no date has no month; a day the reader kept stays the day.
- **Made a grouping**, a figure of a list is named as its cell is written ("$10.50", "25%"; a workbook's as its sheet shows it, step KN1), an empty cell is "Not given"; where its cells are dates as the app writes a day it groups by their months with the day kept, as the reader has a second date; the month made a grouping is written "Mar 2026" as before, and a cell of it that holds words is named by them.
- **A figure comes back a figure**: while a column that was a figure is a grouping or the month, how it was written stays with it by its key (`was`: its form, its unit; carried with the record, `PG_CARRY`), and is given back when it is a figure again: money shown with two decimals has its two, hours ("14:30", read by the sheet's own rule `PORTAL.cells.rules.tfig`) are hours, every figure the figure it was. Once it is a figure again nothing of the way is kept.
- **How a column writes its figures is one rule, `figForm` of `templates/ingest.js`**: the reader asks it of every figure column of a file, Column kinds of a column made a figure for the first time; never a second writing of it.
- **Nothing of another column changes**: its form, its unit and its words follow each column to its key.
- **A source hurt before this step is said, never changed by itself**: `PORTAL.sources.zeroed(d)` tells what the reader never keeps: under a figure, a cell that held words and stands as 0 (a row named among the figure's words, or 0 beside words with no digit) and a day counted as 0 (0 beside its day); under a grouping, an empty cell named "null". A line a column on the source's page (`.ds-zeroed`): "N cells that held no figure stand as 0 since its kind was changed, and its empty cells may too." or "N empty cells are named null since its kind was changed.", with the way out. What can be brought back: a typed or pasted source still holds the words in its sheet, so a change saved in Edit reads them again; a file's source by the file brought in again or an earlier version; days counted as 0 are no value again once the column's kind is set anew. What cannot: the lost words are not in the record, an empty cell written as 0 cannot be told from a true 0, and that another figure lost its money or its per cent cannot be told at all.
- **Limits**: a figure is drawn as a figure, so under a figure's kind "007" is drawn 7 while the cell keeps "007"; a figure made a grouping is named by its words, without the marks between thousands the sheet draws for a figure ("$1234.56"); hours are read to the second; a second date made the month and set back to a grouping is named "Feb 2026", where the reader named it "2026-02" (its cells say the same).
- **Checks**: `tools/check-kinds.mjs` (`tests/test_kinds.py`, `tests/kinds_cases.json`): every column of three text files and a workbook given every other kind and set back, cell by cell, against the file read with that choice and against answers worked out by hand; the reviewers' cases by name; a Save, a newer file, rows added, a file first read so, what a dashboard groups by beside what the sheet says; rows added to a column of one sign, two or none, by what the sheet draws; the press of F339.

## Save and Copy of a large data source are quick, and say how far they are (step HF8, decisions 10012 to 10015, 10017 and 10019; the points F455 and F456)

- **The owner's words (24 December 2026)**: "[The app] can't make a copy. It's not fast. It takes some time." (his screenshot: the window Copy a data
  source on his list of 93,781 rows) and "Also, saving a datasource takes a long time too." What good looks like, as the coordinator wrote it before
  the build: the copy is there quickly; while it is made the window says so and how far it is; it never seems to hang, and it always ends with the
  copy or with a word why not; Save is done quickly; while it works the page says so and stays usable; it never seems to hang.
- **Where the time went, measured first (a made-up list of 93,781 rows by 20 columns; `main` ef01be2)**: Save of one changed cell 30 s, of which the
  reader reading the whole sheet again as a file 26 s, the sheet's words 0.03 s (2.2 s where 281,343 formulas are worked out), their text about 1 s,
  what changed for the earlier versions 0.7 s, the browser's store 0.7 s, what draws afterwards 0.3 s; no shared store. A copy as A free sheet 34 s,
  of which 33 s one task of the page's own thread (the page frozen, the window saying nothing): the same reader, run there. A copy as Another file
  source 0.6 s. With the processor slowed four times the frozen copy took 172 s; at 250,000 rows 111 s. The reader's own mend:
  `docs/reference/ingest.md`, "A cell's rules are worked out once a text".
- **A copy as A free sheet is never one long task (10012)**: `pgCopyRead(d, o, told)` writes the cells out (`PORTAL.sources.cells`, 5,000 rows a
  slice), tidies them as `pgTidy` does and makes their text (4,000 rows a piece) in slices with the screen's turn between (`pgSlices`); where the
  cells are many (past `PG_BIG`, as a save's) the text is handed over as a Blob and read by the reading worker. One job reads and aligns,
  `PORTAL.ingest.copied` (`any`'s own reading with the same choices, then `pgAlign` under the original's keys; `map.old` the copy's record without
  its cells). The pure rule takes the cells written in slices (`PORTAL.sources.copy(d, "sheet", { typed })`); handed none, it writes them itself as
  before. What is kept is cell for cell what one pass on the page's thread gave before.
- **A copy says so and how far it is, and ends with the copy or a word why not (10013)**: `pgCopy(id, as, { said })`; the window's button reads
  Making the copy… and waits, its choice waits (`inert`), its line says the step in a save's own words with its per cent (Reading the data…, Writing
  them out…, Reading them as a file is read…, Keeping them…). A copy made at once (a typed source, no window) says Making the copy… as the app's
  message, and a second press meanwhile makes no second copy. Why not: the limit of sources in its own sentence, the reader's own sentence where it
  refuses the cells, "No copy was made: this data source is no longer there, or it holds no table.", else why it could not be kept (`keptWhy`).
- **The person need not wait for a copy (10017, found by hand on 25 December 2026)**: since the page no longer stands still, its window can be left while it is made.
  As with a file that is read (observation 457): Cancel alone stops it ("The copy was stopped. Nothing was made."; once it is being kept there is
  nothing to stop); its ×, Escape and a press outside put the window away and the copy goes on, is said when it is there ("Data source copied: …")
  and takes nobody off the page he is on. Before that mend a copy whose window was put away took its reader to the copy seconds later, and what he
  was typing was lost. A second Copy… meanwhile says Making the copy… and makes none. The copy is of the source as it stood at the press.
  A copy with no window (a typed source's, one chosen on the New screen) goes one way, `pgCopyNow`: said as the app's message, and it takes nobody
  along who left the page it was asked on.
- **Why no copy was made is one rule for every place that asks (10019, found by a review)**: `pgCopyFail`: the limit of sources, the reader's own sentence,
  that there is nothing to copy, that this device's memory did not reach ("No copy was made: this data source is too large for the memory of this
  device."), or why it could not be kept. Before, a reader out of memory was told as storage switched off. The limit is asked again as the copy is kept.
- **One count from a reading's first byte to its last row (10013)**: `pgHeard(told)` makes of the reader's steps one count (the bytes the first
  fifteen hundredths, the build the rest), for a save's line and a copy's alike; the line never stands at one word while the reader works.
- **While a save works the sheet can be read and scrolled, and takes nothing (10014; decision 9209 stays)**: what is saved is the sheet as it stood
  at the click, so typing waits until it is saved, and the line says so beside how far it is ("The sheet can be scrolled meanwhile; typing waits
  until it is saved."). `sheetHeld(el, on)` sets aside everything inside the part that scrolls (`.gd-esc`) and everything beside it, at every level
  up to the sheet, never that part itself; no key, paste, cut or drop reaches the sheet meanwhile. On a phone the line is brought into sight whole, over
  the bar at the foot, again when it takes a row more, measured once its words are said in the reader's language (`sight`). It stands first in the sheet's foot there, which
  sticks over that bar with its last rows behind it (step OE1c). The coordinator took the recommended answer for
  the owner (scrolling and reading free, typing waits), to review.
- **Held by counts and by two presses (10015)**: `node tools/perf/bigsave.js` (run by `tests/test_budgets.py`): at 93,781 rows by 20 columns a
  copy as A free sheet and a Save of one changed cell each work a cell's rule out about once a cell (`cellRule` under 2,400,000 of 1,875,620 cells),
  read nothing on the page's own thread (`readHere` 0) and no part back (`partGet` 0), say five different things at least while they work, and the
  sheet scrolls while the save works; the seconds are printed and held by nothing. The presses of F455 and F456 (`tests/points.json`, the made-up
  `sales-many.csv` of 93,781 rows): red on `main`, where the window says nothing and the line says no word of scrolling.
- **What this step did not make quicker, said plainly**: a Save still hands the reader the whole sheet, and a source of under 200,000 cells is
  still read on the page's own thread (a second or two at most now). A Save that reads only the columns that changed, or the reader's column
  passes made one, is a step of its own.

## A name is what the sheet shows (step KN1, 25 December 2026, decisions 10090 to 10099, points F503 and F539)

A workbook's per cent, money or hour used as a name (a grouping) was named by its bare figure: the sheet said 25%, the dashboard 0.25. A first build read every kept name as the new one; three reviews each found a corner where it took
another member's place, so it was cut (the coordinator, 25 December 2026, 17:12 UTC): **no kept name is ever read as another, or written anew.**

- **The rule (10090)**: a column that already holds a workbook's figures named the older way keeps that way, for itself and for every later file; every other column names them as the sheet shows them. So a source made from now on says
  25%, $1,234.50, 7:45 from its first moment, on a dashboard, a slide, in a filter's list, a download and the show; and a source kept from before says and keeps what it did, name for name, also after a newer file, rows added, a kind
  changed and set back, a copy, an earlier version brought back, a backup.
- **Which way a column goes is written once in the source (10096)**, as the first file, kind or save changes it: `face` of the record, `{ a column's key: 1 as the sheet shows it, 0 the older way, 2 by a list's own plain figures, 3 the same with no workbook yet }` (`faceWay`, `faceSet` of
  `templates/ingest.js`), and never changes by itself; it waits with a column a file does not bring (`lost`), and beside a column that is a figure or the month for now (`was`: `older`). Every reading, a list's too, carries `face`, so a
  source without one is an older one. **In doubt the older way: a plain name costs nothing, a wrong figure does.** So:
  - every name column of an older source goes the older way, whatever it holds today, since words alone may have been 0.25 in an earlier file; but a list's column that has figures written with their sign (F539);
  - a column that holds a plain figure as a name (a list's 0.25 or 7) has a workbook's 0.25 as the same member: from before it goes the older way, in a source made from now on it is marked 2 as the first workbook comes;
  - a column that comes new with a later file, one made of figures for the first time, and every other column of a source made from now on take the sheet's look.
- **How it is done**: the reader names a cell by its bare figure as ever; `pgFaced` names a reading's columns as the sheet shows them and leaves what the reader called them beside it (`asRead`, never kept), which `pgAlign` takes for a
  column that goes the older way. A Save, a copy and the line of a sheet's names changed ask `shown0`: a figure whose cell alone was given another form keeps the name it has. No place that keeps a name knows of any of it.
- **A name holds its whole figure (10091)**, its fifteen digits, with at least the decimals of its form (`PORTAL.names.show`, `templates/names.js`): 25.4% beside 25.1% where the sheet draws both 25%, $10.504 beside $10.50. So two figures
  are never one name, and no newer file renames a member that stands. The price: a worked-out 1/3 is named 33.3333333333333% where the sheet draws 33%.
- **One amount, one name (10092, F539)**: where a workbook's amounts and a list's meet in a column that shows the sheet's look, the spelling that stands stays, in either order (`one`): a list's `$10.50` 100 and a workbook's cell of 40 are
  one bar of 140. A list's own names stay as they are written.
- **An amount has one name in a column, whatever door it comes by (10099; the coordinator, 25 December 2026, 18:22 and 19:05 UTC)**, in every column a workbook's cells came into but one that goes the older way:
  - a name that stands is itself; else the amount takes the name it stands under; else the name it had before it went; else it is written in the column's look (0.25 is 25% where every cell with a look was a per cent, a 9 is $9.00); else it stays as its file writes it. No standing name is ever changed, another sign is another name (12:00 is not 50%), two lists alone stay as they are written, and what one workbook itself holds as 7 beside $7.00 stays two names;
  - **one function** (`PORTAL.names.one`) and one place it is asked in (`pgCalled` of `templates/ingest.js`), by the two doors names come in by: another file's rows (`pgAlign`: Replace, Add, a watched folder, a drive, Refresh, one tab or several, a column that is back) and the same sheet read once more (`shown0`: a Save of what was typed, pasted or put in, worked out again, the line of the names, a copy as a free sheet). An earlier version, Undo, a backup and a copy of the file bring the record whole; a join brings no name in. A new door is a new row of `tools/check-namesdoors.mjs`, which counts them in the code;
  - **what a column keeps of its names** stands beside its way, under `~` and its key: `{ s: the sign of its look, d: its decimals, th: 0 without thousands, x: [names that went] }` (`PORTAL.names.kept`). Only a name the look would write otherwise is kept, at most 5,000, the newest that went (of a column that leaves whole, every amount as it was called: step R-Read-1); one forgotten comes back in the look, or as its file writes it. A source without it opens and saves as before, its look read off the names that stand; a downloaded file leaves it out;
  - an amount written otherwise by hand in every cell of a list's column goes by the new name, and later files follow it; the older one is not remembered;
  - `3` in `face`: a list's plain figures stood in the column and went before any workbook came; it is 2 as one comes, so what was held as 0.25 is met.
- **Two sources that meet by a name (10093)**, a join or one filter over several, meet as they are drawn, by the figure where one of the two columns shows the sheet's look (`meet`: a new source's 25% and an older one's 0.25), as they did by
  the bare figure; the filter's list says the two once. Nothing is written by it.
- **Order (10094)**: in a column that shows the sheet's look names stand by their figure ($9.00 before $10.50) and words after them (`sorter`; the grouping carries `sheet`, in a downloaded page too); every other column's order is as it was.
- **A formula reads such a column as ever (10095)**: the figure, its words the bare figure (`columnOf` of `templates/sources.js`).
- **Held by** `tests/test_members.py`: `tools/check-membernames.mjs`, the rules, and sources kept from before in four shapes put through fourteen things a person does, value for value beside what `main`'s own reader made of the very same
  (`tests/names_older.json`); `tools/check-namesdoc.js`, a document that holds an older name in every place that keeps one (`tests/names_doc.json`: 39 tiles, four slides, a cover, a board, a plan, views, groups, checks), opened, saved, given a
  newer file, rows and other kinds, word for word what `main` says and nothing written that `main` would not write (`tests/names_said.json`), and a new source beside it.
- **Limits**: an older source goes on saying 0.25 (its look by the sheet is a wish of its own); a tile, template or slide made on an older source and used on a new one keeps the older name, which the new one does not have: its filter says so, a
  member left out or a colour says nothing, as on any source without that name; a rule by words ("contains 0.2") typed on an older source reads a new one's names by their letters where one filter spans both; an older build of the app, open in
  another tab, that writes into a new source drops `face`: what stands keeps its names, and the next file's cells come by their bare figure, a second name beside the first ("not in this data" for what was kept).
