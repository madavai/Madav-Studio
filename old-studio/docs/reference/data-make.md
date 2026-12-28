# Data Factory: making a data source, and a dashboard from one (the rules in full)

The full text of `.claude/rules/data-make.md`: the sections of steps DA3d1, DA3d2 and DA3d3, moved here from
`docs/reference/data-page.md` by step DA3d3 (22 December 2026), word for word as they stood there.

## New data source; a source by itself; Make a dashboard (step DA3d1; decisions 9100 to 9104)

The owner (20 December 2026): "A user can create a dashboard by uploading a file, so that file becomes a data source, or a user can
load raw data into a data source. A dashboard can be created out of that raw data source, so it's a two-way engine. A data source
can feed to a new dashboard, or when the dashboard is created using a data file, that file becomes a data source." And: "Dashboards
cannot edit data or modify data ... If a user wants to bring in a new file, upload a new file, or modify a new file, playing with
data stays in Data Factory." Where one lands after New data source: "On its data page". The New menu's line Data sources, which
only opened the list (21 December 2026): "Replace it". Binding beside it: D-4 (kind error handling) and D-7 ("always keep in mind
the performance and the capability to handle high-volume data ... Do not set any minimal number of rows, columns, or data"). Step
DA3d is cut in two: this is the data side; New dashboard's start ("From your data") and Admin Control's Dashboard column of the
three ways are step DA3d2.

- **How a source by itself is kept (decision 9100)**: one mark, `alone: true`, on its entry in the list of pages (`portal.pages`:
  `{ id, title, file, when, alone }`), read by one pure rule, `PORTAL.sources.alone(entry)` (the shell: `pgAlone(id)`); its figures
  are kept as every source's are (`page:<id>`). Nothing else is kept and nothing kept before is changed: an entry without the mark
  is a source with its own dashboard, as before (no migration). What the mark means, each in its one place
  (`templates/shell/documents.js`): `documents()` leaves the entry out, so no folder, pin, order, recent, section, the front
  page's arrangement or the home's kinds All and Dashboards learns of it; `pgRoute` makes no address `#page-<id>` for it (only its
  own page `#data-<id>`), so nothing that walks the routes presents or downloads a dashboard for it; it is never claimed by a
  section. What walks the sources still finds it, because it is an entry like any other: the Data Factory's list (`srcFactory`),
  the limit of sources in use (`PG_MAX`, `pgRoom`), Older sources (`pgSweep`, `KP.due`, `aside`, `back`, `seen`: each keeps the
  mark), Remove (`pgRemove`), a chart's "Figures from…" on a slide or a dashboard, and Back up (the workspace document carries
  `portal.pages` and the kept records whole). Held by `tools/check-sources.mjs` part 4g, `tools/check-workspace.mjs` (the keeps'
  block) and the walk's block "New data source; a source by itself".
- **New data source is Bring your figures' window, asked as a source (decision 9101)**: `brOpen(given, into, how, pickNow, tpl,
  via0, as)` with `as` `"source"` (handed on as `PORTAL.shell.pages.bringSource()`), never a second window, reader, column step or
  picker. Its rail is the engine's (`PORTAL.bringin.buttons` with the new make `source` of `MAKES`: `where: "data"`, so its Upload,
  Folder and Drive ask Admin Control's column Data Factory, and its drop zone asks the same), then Paste and Type in as before (Start empty since step NE1); a
  way that cannot act stays in its place, greyed, with its reason. Asked as a source the window is headed New data source, has no
  Charts step (no steps' rail, no Next), no filter switch on a column's line (a filter is a dashboard's choice) and files nothing
  in a folder; its name field reads Name of the data source, its foot "Data source N of 50" and the button Make the data source,
  which waits until figures are read. The column step is the one the reader knows: a line a column with a few values, its fact
  from the one profile, and what it is. Made, the entry carries the mark, a folder's or a drive's file stays connected
  (`srcConnect`), and the reader lands on `#data-<id>`. A workbook of several sheets shows the sheets' window as before
  (`pgSheets(f, all, alone)`), each ticked sheet a source by itself, the first one's page opened. A file that is no table (a
  presentation, a film) is refused in the engine's words: the window offers one make.
- **One act, one wording (decision 9101)**: New's last line (`docs-new-src`, where the reader may change pages) and the button in
  the heading of Your figures (gone since step HO1, observation 483) and in the empty place (`#docs-bring`) both read **New data source** and do the same act. The line
  Data sources is deleted from the menu's code with its words ("Every data source, yours and the portal's own", three languages);
  the list stays the home's kind and the phone's tab; `PORTAL.shell.pages.sources` (`srcLead`) stays for the names after "Figures
  from:". The empty place reads "Nothing brought in yet. Upload a file, paste cells or type figures: each becomes a data source,
  and a dashboard can be made from it at any time." (its words since step NE1: "Nothing here yet. Bring a file, or start with an empty
  sheet to paste or type into: …")
- **What `brOpen` does for each caller**: New's line and the heading's button (`bringSource`): a data source by itself, its page.
  New dashboard's card Upload (`templates/shell/templates.js`, `up:dashboard`), a dashboard template's "bring your figures", a
  file dropped on the home or brought through Bring in a file (`pgPick`, `pages.pick`), the editing screen's and the Help's ways
  (`pages.bring`): a dashboard from the file, in one move, exactly as before, the file its own source (step DA3d2 changes New
  dashboard's start). The guard's entry `start` (`tests/dashreads_allowed.json`) stays until DA3d2.
- **Make a dashboard (decision 9102; off the source's page, with `pages.dash` and the record's `make`, since step DH2: `docs/reference/data-page.md`)**: on the page of every source of the reader's own (also one made the old way), where the
  reader may change pages: the icon tile `#ds-make` after Download, its words on hover and as its name; where nothing draws on the
  source yet the head says "No dashboard draws on this yet." (`#ds-none`, in the place of "Used on") with the same act as a link.
  `PORTAL.shell.pages.dash(id)` (`pgDash`) makes a dashboard drawn from the source in the form step DA3g set (kept: `of`, `title`,
  `source` empty, the source's `filters`; no `tpl`, no `charts`, so its tiles are the standard layout a file's dashboard gets),
  named by `PORTAL.sources.titled(name, taken)` (the source's name, else "<name> 2", "<name> 3": the first no dashboard has;
  a source by itself does not count as a dashboard of that name), listed as a document, opened at once (the page opened afresh,
  as "Make a new dashboard of the two" does). It copies no row and reads none: a drawn dashboard reads its source's record
  (`pgData`). The source's page then lists it under "Used on"; pressed again it makes the next. Where the limit is reached it
  says "This browser keeps up to 50 dashboards. Remove one first." No row of Admin Control; `templates/register.json` is not changed.
- **The record (decision 9102)**: `PORTAL.sources.record` gives `alone` (the entry's mark), `make` (true for a source of the
  reader's own; a source of the portal's own has none) and `none` (the calm line where `used` is empty, else ""); for a source by
  itself the pages handed in never include itself. A tile carries `alone`.
- (Since step VS1 Remove says "Moves the source to Recently deleted, for 30 days", and what goes along: `docs/reference/ingest.md`.)
- **What reads differently for a source by itself (decision 9103)**: Remove on its tile says "Removes the source from this
  browser" (an older one: "… : this cannot be undone"; with dashboards made from it, how many go with it), and takes nothing else;
  the trail says "Data source removed". An act that opens the page afresh (`pgAgain`) and a notice's "Open it" (`wtOpen`,
  `wtHere`) lead to `#data-<id>`. A dashboard may wear the name of a source by itself (`dashRename` does not count it).
- **The sentences that named Sources (decision 9103)**: "Remove one in Sources first." reads "… in Data sources first." wherever
  it stood (the limit's card, a data set of a chart, a dashboard from a description, a template's figures), in the three languages.
- **Volume (D-7)**: nothing added reads a source's rows: Make a dashboard copies none, the record's new values are read from the
  entry and the list of pages handed in, the tile and the line ask nothing more. No line says what volume the app handles (DA3p2).
- **Limits (decision 9104)**: a chart that draws on a source by itself from a slide or another dashboard ("Figures from…") has no
  dashboard to lead to for it (the address `#page-<id>` names nothing and goes home); the workspace's pieces of the example
  (`pieces`) still name every entry `page-<id>` (an internal key, never shown); on a phone the window's heading is cut as Bring
  your figures' is. The Help: "Bring data in as a data source" (Bring data in) and "Make a dashboard from a data source" (Data
  sources); "Keep your sources tidy" no longer sends the reader to the New menu.

## New dashboard starts from your data; the Dashboard column of Upload, Folder and Drive a dash (step DA3d2; decisions 9105 to 9109)

The owner (D-3, 20 December 2026): "Dashboards cannot edit data or modify data ... I'm planning to remove the upload option in the
dashboard." Chosen: **"Yes, keep the one-move start"** (New dashboard asks from which data: a data source picked, or a file brought
in on the spot through the Data Factory's own bring-in, the dashboard made from it at once), and for Admin Control's Dashboard
column of Upload a file, Connect a folder and Connect a drive: **"A dash"** (their Data Factory switch alone decides, also for the
file brought in while making a new dashboard). D-10 (21 December 2026), where New dashboard offers the data sources: **"In the start
window, first row"**. D-11 (21 December 2026), what is kept for a file brought in there: **"As today: the file is the dashboard's own
source"**.

- **One rule of which column is asked, said once (decision 9105)**: `ways(where, core)` of `templates/bringin.js`. A place that
  brings a file in for a dashboard, or on one, still says `"dashboards"` (`brOpen`'s `BR_WAY.where`, `pgPick`'s zone, the make `dash`
  of `MAKES`, a watch's ways, the home's band); the rule answers for it with the column Data Factory: `"dashboards"` and `"data"`
  ask `data`, `"slides"` asks `slides`, a place of neither (`""`) offers each way that is on for slides or for data. `can`, `rail`,
  `offer`, `go`, the window and `dropWhy` all ask `ways`; no place asks the table for a dashboard's bring-in itself, and the rule
  never asks `PORTAL.core.allowed(way, "dashboards")` (`tools/check-bringin.mjs` part 3). Slides are as they were.
- **The register (decision 9106)**: the rows `up`, `fold` and `drive` of `templates/register.json` read `"dashboards": "none"`:
  Admin Control draws a dash there ("It does not belong here."), Slides and Data Factory keep their working switches. The three
  cleaners (`PORTAL.core.clean`, `admin` of `engine/company.py`, the store's in `functions/api/store.js`) are unchanged: they clean a
  row's key and its surfaces, never by a row's state, so a switch kept for the Dashboard column before the step is read the same,
  kept the same and decides nothing. The core guard lets the three stand by the entries `up-dashboards`, `fold-dashboards` and
  `drive-dashboards` of `tests/core_engine_allowed.json`, given on the owner's word. The three rows are listed by Admin Control's
  filter Not on all, as Logo and Sections are (they stand on slides and on data, never on a dashboard).
- **The first row, From your data (decision 9107)**: New dashboard's start window (`templates/shell/templates.js`, `mine()`) opens
  with the heading From your data and a row of the window's own cards: **Bring a file in** first (its place never moves, whatever
  the number of sources; up to 50 may follow), then one card a data source of the reader's own in use, by the Data Factory's own
  tiles (`PORTAL.sources.tiles` on `srcFactory()`: the group `mine`; a source by itself and a source with a dashboard alike; Older
  sources and the portal's own are not offered), its name the source's and its line the tile's own (`meta`: the file, the rows, when
  loaded), cut with an ellipsis and whole on hover. Everything else (Blank, the templates saved, From what you have) stands below
  under the heading "Blank, or from a template"; Blank is still the card chosen as the window opens. Only for New dashboard: never
  for a presentation, never where a slide is added (`SX`). The window's search narrows the row as it narrows the templates; where
  nothing of the row matches, the row and its heading go. Where this copy cannot keep a dashboard (`pages.can()`), there is no row.
  (Step NW1: the row is the way From a data source of the one New screen, chosen as it opens; Blank and From an existing dashboard stand beside it.)
- **What a card does**: a source's card and Create (or a double click, or Enter) call `pgDash(id, into)`
  (`PORTAL.shell.pages.dash`): a dashboard drawn from the source in DA3g's form, named after it, opened, no row copied; the section
  the window was opened for (`into`) is the dashboard's, as a blank one's (decision 9108: `pgDash` takes it as its second value;
  nothing else of it changed). Bring a file in calls `brOpen(null, into, "file")`: the window Bring your figures as it was, the file
  the dashboard's own data source (D-11: one entry a file, nothing changed in what is kept).
- **The card Upload is deleted** (`up:dashboard`, with its words in the three languages): one act, one place. A presentation's own
  card Upload stays.
- **The guard (decision 9108)**: the entry `start` of `tests/dashreads_allowed.json` is deleted and the guard reads `brOpen` no
  longer: the window is the Data Factory's own bring-in (its ways ask the column Data Factory whatever is made) and no act of a
  dashboard's page; the guard holds instead that the start window has no Upload card of its own.
- **What follows for the other places (decision 9109)**: every place that named `"dashboards"` to the engine follows the column
  Data Factory by the one rule: a template's figures (Bring new figures), a file dropped on the home, a presentation file's figures
  as a dashboard, the home's band (its picture), and the file rows of a dashboard's editing screen (a picture, a table). Nothing
  else can answer for them: the Dashboard column is a dash.
- **Words**: New dashboard's lead reads "Start from your data, blank, from a template you saved, or from what you have."; the
  sentences that said a file or a table "becomes a dashboard" say that it makes a dashboard of which it is the own data source; the
  Help's entry Start a dashboard or a presentation names the first row, and Admin Control's names the dash.

## Data first, strict: a dashboard only from a data source that exists (step DA3d3; decisions 9190 to 9197)

The owner (D-19, 22 December 2026, about 05:55 UTC), when DA4c1's worker found that a file brought in by New dashboard > Bring a
file in is "In use" from its first second: "This makes me think: should we even allow dashboards to be created from a
bring-your-own source? What is your recommendation? Asking the user to always create a data source first, and then dashboards can
only be created using existing dashboards or an existing data source. Isn't that the right way to do it?" Chosen: **"Data first,
strict"**: New dashboard lists only existing data sources and templates; with none, it says "Make a data source first" with a link;
a file as a dashboard-maker is deleted from the code. It replaces D-10's and D-11's "Bring a file in" on New dashboard. Why: every
file starts as a Draft on its own page, cleaned before anything draws on it (D-18); nothing is "In use" by accident. The sections
of steps DA3d1 and DA3d2 above stand as what was built then; where they say a file makes a dashboard, this section replaces them.

- **No dashboard-maker reads a file (decision 9190)**: a file, pasted cells or typed figures make a data source by itself, always.
  Deleted from the codebase, with their words in the three languages, their Help and their checks: the card Bring a file in of New
  dashboard's start window (`file:dashboard`) and its make; a dashboard template's button Bring new figures (`#tp-bring`);
  `pgPick`, `PORTAL.shell.pages.pick` and `PORTAL.shell.pages.bring`; the make `dash` of `PORTAL.bringin.MAKES` (nothing else asked
  it); the form of the workbook window that made each sheet a page (`pgSheets` makes data sources alone); `tpUseDash` (the maker a
  template's window called, replaced by the one maker). The guard `tests/test_dashreads.py` gains `makers`: it reads the shell, the
  bring-in engine, the home and the Help's view for a make `dash`, the deleted acts, a card that brings a file in, a file read in
  the window kept as anything but a source by itself, and the window asked for a dashboard without a source; eleven planted cases.
- **One window, two forms, never a third (decision 9191)**: `brOpen` of `templates/shell/documents.js` is New data source (the
  ways, the reader, the column step; `SRC`) or Make a dashboard asked of a source that exists (`as: { of: <id>, title? }`; `OF`),
  opened by `pgAsk(id, into, tpl, title)` once the source's rows are read (`pgThen`). Asked of a source it has no way in, no drop
  place and no reader: it shows the source's columns as a dashboard reads them (`PORTAL.sources.derive`: the reader's own columns
  after the file's), what each is in words (a dashboard only reads: a column's kind is changed on the source's page), a filter
  switch a grouping of the file (a grouping of one's own is always a filter, `derive`'s rule, and has none), the dashboard's name
  (after the source, `PORTAL.sources.titled`; with a template "<template> · <source>"), then the Charts step exactly as plan step
  U10 built it (the proposals drawn live by `kpiHost.auto`, or `fill` for a template, untick, add from the gallery, reorder;
  `PORTAL.inserts.picks`). **It opens straight on the Charts step** (the owner, 22 December 2026, about 06:10 UTC, asked
  whether it makes at once, opens on Columns or opens on the charts: "Open on the charts"): the proposals drawn live, all ticked,
  the dashboard's name asked there, Make the dashboard at once; the button Columns and filters (`#br-prev`) is the quiet way back to
  the columns and the filter switches, never a step forced before. What it draws its charts from is a record that draws
  from the source (`of`), never a copy of its rows.
- **The pure rule (decision 9192)**: `PORTAL.sources.asked(d)` gives what the window says of a source in the shape of a file's
  notes (`rows`, `month`, `sums`, `dims`, `cols`: a column's `key`, `label`, `kind`, up to three of its values, `own`, and for a
  grouping whether it starts as a filter: the source's `filters`, every grouping where none is kept); `PORTAL.sources.filters(d,
  off)` the groupings of the file that stay filters. `tools/check-sources.mjs`, part 4d.
- **The one maker (decision 9193)**: `pgDash(id, into, tiles, o)`; `o` is what the window asked (`id`, the id its charts were
  drawn under, and `own`: `title`, `filters`, `tpl`, `charts`; the charts are kept only when they are not the proposals as they
  came, which follow a newer file by the rules). Without `o` it is as step DA3d1 built it. `PORTAL.shell.pages.dash(id, into,
  tiles)` made at once when tiles were handed in (step DA3e's "A new dashboard of …"), and opened the window otherwise; it and
  `tiles` are deleted since step DH2 (`pgDash(id, into, o)`).
- **Where a dashboard is made (decision 9194)**: a source's card of New dashboard's row From your data (the folder chosen in the
  start window goes along), Make a dashboard on a source's page (`#ds-make`, `#ds-none-make`; deleted by step DH2), a source picked in a dashboard
  template's window (the template's tiles are the Charts step's proposals, "Proposed by the template …", and the template is kept
  with the dashboard). With no data source, New dashboard's row and a template's window say one sentence, "Make a data source
  first: a dashboard is drawn from one.", with the house's button New data source (`#tp-first`, `#tp-src-new`), which opens the
  Data Factory's bring-in (`bringSource`).
- **Every way that made a dashboard from a file makes a data source (decision 9195)**: `PORTAL.shell.pages.bringSource(given,
  via)` opens New data source, with a file already in hand in it. A file dropped on the home (`documents.drop`, asking
  Upload a file of the surface `data`), a table chosen in a presentation's Upload (`dkPick`: the make `source`), a section's Add
  entry (it reads New data source) and Help's Try it for a dashboard all call it. A presentation file chosen in the window's rail
  is still made as what it is, slides (the make `slides` beside `source`).
- **Nothing made before changes (decision 9196)**: a dashboard that has its file as its own data source keeps it, its page and
  its tile; no record is moved or rewritten. The walk keeps one as the app kept it (`keptBefore`) and otherwise reaches a dashboard
  of a file by one way: `srcPick` (New data source and its Upload), `dashOf` (Make the data source, its page, Make a dashboard),
  `toCharts` (Next: Charts, making the source first where the block has not), `makeDash` (the window's two steps); the performance
  tools by `dashOf` of `tools/perf/lib.js`.
- **Left as it is (decision 9197)**: a chart on a slide from typed or pasted figures (`pages.make`, the editing screen's Bring
  figures) is no dashboard-maker; the assistant's "make a dashboard" from a description that carries its own rows (`asMake`,
  `pgQuiet`) is the assistant's interface: left on the coordinator's word, the one maker the guard names (`MAKER_LEFT`, `described`),
  with the step that decides it (the assistant's interface, to decide).

## A new data source starts empty, as a sheet; Paste and Type in leave (step NE1; decisions 9600 to 9608)

The owner (23 December 2026, about 19:25 UTC): "When creating a new data source, the options we have are 'Bring your own file,' and
then we have an option called 'Paste.' I would want to remove that option. Instead, we give the user the option to create from empty,
so then it goes into a data source with empty cells. It's like [a spreadsheet program], a new sheet, and the user can paste there, or
the user can manually input. The user experience also remains the same." Chosen in prompts: Start empty replaces "Both Paste and Type
in"; they go "Off the screen and out of the code"; the first row pasted or typed becomes "Column names, asked once".

- **No source is kept until the first Save (decision 9600)**: Start empty (`pgStart`, `templates/shell/documents.js`) makes a typed
  record with nothing in it in the page's memory (`pagesData`), its entry of the list held aside (`pgNew`: { p, from }) and its address
  `#data-<id>`. The list (`portal.pages`), the store, the count of sources, the Data Factory, Back up and the chart pickers read the
  list, so none learns of it. `pgSave` finds no entry, sees that it is the one started empty (`pgIsNew`), keeps the record and then
  puts the entry in the list, `alone` as every source by itself. Cancel goes back where the reader came from; another address
  (`hashchange`) lets it go too (`pgLetGo`), but not one whose Save was pressed and is still read (`pgBorn`); a reload has nothing to find among the sources. Nothing is asked. What was typed is
  kept beside them since step SV1 (decision 9767, below): until then it was lost. `PORTAL.sources.record` takes `fresh` and says `fresh` and "Not saved yet.".
- **Start empty is the place's own way (decision 9601)**: the core table's rows `up`, `fold` and `drive` are ways to bring data in, each
  with a switch; Start empty brings nothing in and Paste and Type in had no row either, so `templates/register.json` is unchanged. It
  stands last in New data source's one rail (`#br-how`, `#br-empty`), which only calls `PORTAL.shell.pages.startEmpty()`: any other screen
  makes the same call; it says itself where this browser has no room for one more, and answers the new source's id.
- **The page and the sheet are the ones every data source has (decision 9602)**: `templates/views/data.js` draws it by its one `draw`,
  typed in from the start (`rec.fresh`), with the cell A1 in hand. The sheet has 100 rows and 26 columns; + Row, + Column and a paste
  grow it. In the title's place stands a field (`#ds-name`, `PORTAL.inplace.field`), "My figures" until the reader types a name
  (`pgCall`). After the first Save the title is a title again.
- **A data source of one's own is renamed by a double click on its page's title (decision 9608**; the coordinator, on the owner's standing
  word, 23 December 2026): the title turns into the same field (`titleIn`, `PORTAL.inplace.edit`), read, never while cells are typed
  in. `PORTAL.shell.pages.title(id, name)` (`pgTitled`) writes the one place the name has, its line in the list of pages; formulas,
  joins and dashboards hold the source's id, so each shows the new name. A source that is a dashboard's own is that dashboard, renamed
  by its rule (`dashRename`). The dashboards made from a source keep the names they were given. No row of the core table.
- **What the first row is, asked once (decision 9603)**: `#ds-first`, one small line over the sheet: "The first row is the column names",
  Yes lit, No beside it. It comes after the first paste that leaves two rows in the sheet (the grid tells the page: `said.pasted`), and
  where nothing was pasted, over the saved sheet after the first Save, so that Save is one press; where a Save cannot be done (one row
  alone holds no table) it comes with the reason. Yes, or Save, keeps the first row as names. No puts a row over it with Column A,
  Column B… (`PORTAL.sheetface.unnamed`, in the reader's language): in the sheet one act and one step of Undo, over the saved sheet a
  save of its own. It is for the visit and for this source alone (`NEW`), kept nowhere: a source saved before is never asked.
- **Its words are read by the one reader (decision 9604)**. Where each rule of the box lives now: splitting what is pasted,
  `PORTAL.grid.paste` (it was there; the box had a split of its own, by tabs alone); trimming, empty rows and columns, 120 letters a
  cell, `pgRetype`'s `tidy` (the same `pgWord`); names of columns, months, days, figures, per cent, money, a second date, months across,
  titles and totals, `anyRead` of `templates/ingest.js` through `IN.retyped`, as for every save; which groupings start as filters,
  `brFilters`, asked by the window of a file and by a first save. Two things a save let go are kept by it now, for every source: the
  money a heading names (`source.currency`: "Amount (€)") and whether the title and total rows are counted (`counted`, in `pgAlign`). The column
  kinds the window offered are the column's card's and Column kinds', on the page, after the first Save.
  `tests/pasted-before.json` holds nine tables with the record the window's Paste kept of each, recorded before the step; the walk
  pastes them with Ctrl+V and finds the same records, key by key, but one: a table with a heading left empty, whose first row of data the window took for the names
  (read right since step SV1).
- **The rows left out are said (decision 9605)**: `#ds-left` over the saved sheet after the first Save: "1 total row: not counted, so
  figures aren't doubled." with Leave them out and Count them, for the visit; what else the reader did (months across) stands
  under the sheet. The words are the window's own, made in one place (`brOut`, `brRead`).
- **The first save keeps what was typed (decision 9606)**: `PORTAL.sheetface.cut` takes the empty rows and columns round it away (the
  app put them there), so a table pasted at C5 is kept from its own first cell, its formulas and looks with it; an empty row between
  two others stays.
- **What was deleted (decision 9607)**: the ways Paste and Type in of the window; the box `#br-paste`, the small grid `#br-grid` there and the hint
  under them; `tidyText`, `cellsOf`, the timer that read as one typed, `st.how`, `st.paste`, `st.cells`; the first argument of
  `PORTAL.shell.pages.bringSource` (now `(given, via)`) and of `brOpen`; three sentences and one word in three languages; their two styles; their part of the
  Help's entry. What others use stays: `PORTAL.gridWith` (a chart's Figures of your own), the menus' Paste, `pages.make` and "Pasted
  figures" (Paste anything on a slide). A source made by them is an ordinary one: its record and its entry read as before.

## One data source with several tabs, from a file of several sheets (step MS1a; decisions 9616 to 9631)

The owner, 23 December 2026: "In bring your own files, it can be a single-sheet file, a multi-sheet file, or a file with formulas. Let's
make sure we cater to that very well." "I don't want to overcomplicate. I want to keep things simple, or within the data source, we
have different tabs, which are nothing but multiple data sources inside a data source." Chosen: "One data source with tabs". And: "We
need to handle all of these situations, error handling, and use cases very, very well, with consistency and zero errors." The table of
cases is `tests/sheets_cases.json` (each case: what the file holds, what the app does, what is said, what is held), read both ways by
`tools/check-srctabs.mjs` (`tests/test_srctabs.py`); the formulas of a file are step MS1b's, in the same table.

- **How it is kept (9616)**: a tab is a data source's entry and kept record exactly as they are (its own id, its entry in `portal.pages`
  with `alone`, its record `page:<id>` in parts): so kinds, checks, looks, parts, the store's rule, formulas by headings between sources,
  charts and "Used on" work on a tab with no second way of anything. What makes it a tab is its place under an owner: the mark
  `tab: { of: <the owner's id>, name: <the tab's name> }` on its entry. The owner is one more entry of the list, with no record of rows:
  `{ id, title: the source's name, file, when, alone, tabs: [its tabs' ids in order] }`. **A source of one tab kept before the step has
  neither mark and reads as before**: it is its own owner and its only tab; nothing is written as it is read, no row of tabs is shown. It
  gets an owner only when a second tab comes (a sheet ticked at a newer file, a tab copied): the owner is made then, the source keeps
  its id, its rows, its address `#data-<id>`, its charts and its formulas and becomes the first tab, its folder or drive moves to the
  owner (`wtMove`). An older copy of the app reads a tab as a source by itself and leaves the owner out: nothing is lost. The pure rules
  are `PORTAL.sources.tabs` (`templates/sources.js`: `owner`, `list`, `heads`, `counted`, `named`, `titled`, `make`, `add`, `out`, `back`,
  `move`, `rename`, `retitle`, `free`, `gone`, `tile`, `offer`, `plan`, `planSaid`, `fileNames`); the shell's side is the functions `tb…`
  of `templates/shell/documents.js`, which ask them and decide nothing of their own.
- **A tab's name wherever a source is named (9625)**: "Sales 2026 · Orders" (`tabs.named`), written into its entry's `title` by the one
  rule `tabs.titled` after every change of the list, so every list, formula ("By headings"), "Figures from", Used on, the template's
  window and the search name the tab with no rule of their own; a source left with one tab goes by the source's name alone. Every tab
  has its own address (`#data-<tab's id>`: the source's page with that tab in hand); the tile leads to the first tab. Two sheets
  whose names differ by capitals alone both become tabs, the second "orders 2", said in the window.
- **The cap counts a source once (9617)**: the 50 sources a browser keeps in use count a source whatever its tabs (`tabs.counted`,
  `pgRoom`); one data source holds up to 100 tabs (`tabs.MAX`), said where a tick or an act would pass it.
- **Bringing in a file of several sheets (9627)**: the window of sheets (`pgSheets`) shows every sheet in the workbook's own order with
  what was read; each sheet that holds a table is ticked (a hidden sheet too, said "(hidden sheet)"), a sheet that is empty, holds
  charts alone or no table says why and has no tick; what a sheet hides is read too and said ("1 hidden row and 1 hidden column are
  read too."). The name is asked once (the file's name without its ending), each tab's is its sheet's and can be changed. **Make the
  data source** makes one data source with a tab a sheet (one sheet ticked: a source of one tab, as a file of one sheet makes it); the
  second choice of the same window, **A data source of each sheet**, makes them as before the step (never a capability removed). A
  folder's or a drive's workbook stays connected to the source made (`srcConnect` under the owner's id).
- **The window's rows and width (9627, the coordinator's review of 23 December 2026: "the owner is very particular about spacing and
  alignment")**: the window of sheets and a newer file's card are as wide as their three buttons on one line need (`up-wide`, up to
  640), and at a phone's width each button stands whole, one under the other; no button passes its window's edge, in the three
  languages. A sheet's row holds the switch and the tab's name, typed in the row's one field (the sheet's own name to begin with; a
  sheet that is no tab: its name as words), and nothing else on that line; under the name, on its left edge, a line each: what was
  read, that the sheet is hidden ("This sheet is hidden in the workbook."), what it hides, what it holds beside its table, and the
  rows not counted **as one sentence** ("1 total row is not counted, so figures are not doubled.", `brOutSaid`, from the parts of
  `brOut`; the window of a file of one sheet keeps its own form with the switch Count them). The list shows every sheet where the
  window has room; where it holds more it ends inside a row, so it is plain there is more (`midCut`).
- **A data source holds data alone, never a pivot or a chart (9627; the owner, 23 December 2026)**: the reader looks at what a sheet
  holds beside its cells (`beside` of `templates/ingest.js`: the sheet's relations). **A sheet that is a pivot table** is listed, **ticked
  as any sheet since step WB1** (the owner, 24 December 2026, 03:47 UTC: "the data source should replicate the same [...] the user is
  expecting the same view and to work on it": a summary sheet comes in as the file shows it; it was listed and not ticked before), and
  says what it is a summary of: "A summary made from the sheet Orders. It comes in as the values it shows." (or "from a table of this
  file", "from data outside this file": another file, a database); it comes in as the values it shows, as any table, the fields over
  it at their own cells; never read in silence, never left out in silence; the reader may leave it out, and a newer file never offers
  a summary the source has no tab for. **A pivot
  table beside a plain table** on one sheet: the table is read, the cells the pivot table stands on are left out (found by the rows'
  own numbers in the file) and the line says so ("1 summary beside the table is left out."). **A chart drawn on a sheet** is not
  brought in: "1 chart on this sheet is not brought in."; a sheet of charts alone is listed with its reason, as before. A file of one
  sheet says the same in the list under its columns (`brRead`). The words are one rule, `tabs.beside`. **In a newer file a pivot sheet
  is met by its name alone** (`tabs.plan`): never offered as a new sheet, never taken for a renamed one or as the first sheet of a
  source of one tab; a tab the reader made from one is refreshed by its sheet's name. Not built: the rows a spreadsheet program keeps
  beside a pivot table of outside data are not read, and a pivot table's own description (its fields) is not kept.
- **Kept whole or not at all (9620)**: while the tabs of a bring-in or of a newer file are kept and the browser's store refuses, what was
  kept is taken out again and what was written is put back as it was (`tbMake`, `tbKeepAll`): "Nothing was made." / "Nothing was
  changed.", with the one sentence of why (`keptWhy`). A file that cannot be read halfway changes nothing.
- **A newer file meets every tab (9621)**: one plan for the whole file (`tabs.plan`, read and planned by `tbMeet` for the card and for
  a watched folder alike). A sheet is a tab's by its exact name (the record's `source.sheet`, which the reader writes; a tab renamed here
  still finds its sheet), else by its name capitals aside where one tab and one sheet alone share it. A sheet of another name with a
  tab's columns is **asked, never guessed**, and only where exactly one sheet and one tab could be meant ("The sheet Clients has the
  same columns as the tab Customers, which is not in this file. Is it the same, under a new name?"; No offers it as a new tab). A
  sheet that is no tab is **offered with its tick, not ticked** (9618: nothing is added unless the reader says so; a sheet left out at
  bring-in is not pushed back at every refresh). A tab whose sheet is gone **keeps its last rows and says so** (on the card, and by a
  small mark on its tab: `tab.gone`, since when). A source of one tab takes the first table where no name fits, said as before; its
  card is word for word as before where the file has one table.
- **The order here stays (9622)**: a newer file never moves a tab; a new tab stands at the end. **A renamed sheet that is accepted**
  gives the tab its new name unless the reader typed one here (9623). **Replace, Add or Keep mine is for the whole file** (9624), so
  the tabs stay of one file; a tab edited by hand says its count on its line.
- **Each sheet is read with its own tab's choices (9626)**: the reader's job `sheets` takes `map.by` ({ the sheet's name: { kinds } }),
  so a column kind chosen on one tab never changes another tab's column of the same name; a tab that meets a sheet of another name is
  read once more with its own.
- **A tab that something draws on is not taken out (9619)**: one a dashboard is drawn from or joined with, or a chart elsewhere shows,
  says what draws on it, each a link ("This tab is in use"); one only formulas of other sources read asks first, and they keep their
  last figures (step FS2's rule). The window that refuses also offers the way on, **Copy this data source** (nothing draws on the
  copy, so the tab can be taken out of it). A tab taken out, copied, moved or renamed is said at the foot with its Undo, and
  Ctrl+Z in the view takes the last of them back too, the last one first (the coordinator's fresh reviewer on point D12, 24 December
  2026: only the message's Undo did): the acts on a source's tabs are one line of Undo a source, the shell's (`tbStep`, `tbBack`,
  `tabs.back`; `PORTAL.history`), asked by the page's Ctrl+Z where the act came after the look's last step. A data source has at
  least one tab: Remove takes the data source, every tab of it (`tbRemove`), naming what other sources' formulas read of any tab.
- **The row of tabs (9628)**: `PORTAL.sheetTabs` (`templates/sheettabs.js`), one small file called by the source's page (`tabsHost`,
  `tabsPaint` of `templates/views/data.js`); it is handed names and what may be done and knows nothing of a source. It stands right
  under the sheet, with the panel's small gap, in the view and in Edit alike; the sheet's own last line (+ Row, + Column, what a save
  says; in the view its place, kept) stands under the tabs, so there is no hole between a sheet and its tabs and nothing moves as Edit
  is pressed (the coordinator's review, 24 December 2026). It wears the house's own tabs: the tab in hand lit, a press changes the sheet in place (the address is the tab's, the
  column's card shuts, Edit stays on), arrows while the tabs do not fit, the list of all tabs; by the keys Left, Right, Home, End,
  Enter. In Edit: a name typed in place (`PORTAL.inplace`: a double click, F2), moved by dragging, Copy, Move left, Move right and
  Take out in the one menu (`PORTAL.menu`: the key beside the tabs, a right click, Delete). Cells changed and not saved are their tab's,
  by one rule (point D12): a name and a place touch no cell, so Rename and Move stay free; another tab is opened, a tab is added or
  copied, and a tab, any tab, is taken out only once they are saved or let go, said in one line ("Save or cancel your changes on this
  tab first."). One tab: no row.
- **One tile, About, health (9630)**: the list and the home show a source once (`tabs.heads`, `tabs.tile`): its file, the count of its
  tabs, the rows of all; its health is the worst of its tabs' and says which ("Customers: 2 checks found something"); the search finds
  a source by a tab's name; the card About names each tab with its rows.
- **Download (9629)**: "Every tab, one workbook" beside the kinds of this tab alone ("This tab, with its values"): the app's one
  writer (`PORTAL.sheet`, `o.more`) writes each tab a sheet under its name as a file allows it (`tabs.fileNames`: the writer's own
  rule, each once), and says where a name was written otherwise; brought in again it gives the same tabs, headings, kinds and cells.
  A workbook of one sheet is written byte for byte as before.
- **A folder or a drive (9631)**: a source's watch is kept under the source's own id (its owner's); a place names it by any id of the
  source (`wtOf`). A newer file found there refreshes every tab that finds its sheet by name (`wtReadTabs`), kept whole or not at all,
  with its Undo; a renamed sheet and a new one are never taken by a folder: the notice says that they wait for Upload.
- **An empty tab (9628)**: the plus at the foot of the sheet, in Edit, adds the tab; on a source of one tab, which has no row under
  its sheet (step ER1: while a sheet is edited nothing stands under it but its own last line), the plus stands at the end of that
  line, beside + Row and + Column (`tabsHost`). It is the
  empty sheet a new data source starts with (step NE1's `pgBare`), in the page alone until its first Save (`tbStart`: `pgNew.p.tab`), so
  Cancel and another address leave nothing behind; saved, it takes its place under the source by the one rule (`tbBorn`, `tabs.add`).
- **The source's own name**: the title of a tab's page is the source's; typed there (step NE1's double click) it is kept on the owner
  and every tab is named after it (`pgTitled`, `tabs.retitle`).
- **A save's rules hold on every tab (with step SV1, the coordinator, 24 December 2026)**: a tab is a record with its own id, so which
  row is its headings (`source.head`), a column with no heading, the total row kept beside its sheet (`tw`), a day with full stops and
  a code with noughts are each tab's own, by the one rule (`pgRetype`, the one reader): pressed on the second tab of a workbook in the
  walk's block, with a newer file after. The workbook of all tabs is each tab "With its values": its headings as their words and its
  rows alone; the total row, a look, is not written, so the file brought in again never reads it as data.
- **A file for others holds nothing of a source's other tabs (with step SF1)**: a dashboard's downloaded file holds the tab it is drawn
  from; no tab's name, mark or value of another tab is in it. Nothing of a tab is named in `templates/filecut.js` (a name not there is
  not in a file), and the block holds it by reading the file.
- **A limit, measured and left (the coordinator, 24 December 2026; the owner: "I don't want to overcomplicate our studio")**: as the
  app opens, each tab's small head is asked of the store, as every data source's is: 64 asks for a source of fifty tabs against 14 for
  a source of one, about 40 ms more on the machine it was measured on (250 ms against 210 ms from the first ask to the last answer).
  No row is read (a tab's rows are read when it is opened). A second way of keeping a brief of the tabs would save those 40 ms and is
  not built.
- **Not built here**: a source of several tabs is not set aside by itself among Older sources; the keys the best spreadsheet program
  uses to go from sheet to sheet are the browser's own for its tabs, so the row has the arrows instead; the formulas of a file, also
  between tabs (step MS1b).

## Save never changes what the data says, first part (step SV1, 23 December 2026, decisions 9760 to 9766)

The owner, of the deep dive that pressed a data source as a person does on the first day (`docs/briefs/RV1.md`): "error handling, and use cases very, very well, with
consistency and zero errors." Each fault was pressed on `main` first and seen, then held by a check.

- **The headings are told (decision 9760).** A save writes the sheet's words as a text and has them read by the one reader. That reader took the fullest of the first 25
  rows for the names, at every save anew, so a new column with no heading and one word in its third row made that row the headings: three rows of five, every column "no
  longer there". Now `PORTAL.sources.headRow(was, at, rows)` says where the headings are and `pgRetype` hands it on as `map.head`. The rule: the same place as before,
  whatever is empty in it. Where at least half of the old headings stand together in another row, more of them than in the old place, the headings were moved (a title put
  in over them, or taken away) and are followed; but a row over them that fills as many columns is the new row of headings, for a table brought in without any. Kept as
  `source.head` only where the reader's own rule (`PORTAL.ingest.page.namesAt`) would find another row, so every other record is as it was; `headAt(record)` answers for
  both. The page (`rowsIn`) and Copy ask the same. A sheet started empty says "Heading" in its first row, so that row is its headings from its first save on (`headFirst(rows)`), a column with no
  heading among them; only where it holds one cell or none and a later row holds more (a title pasted over a table) is the row found as a file's is.
- **A column with no heading (decision 9761).** `PORTAL.sources.headless`: one that holds something is called "Column D", by its letter, the next free one, in the reader's
  language; the name is written into its heading cell and said once after the save. A column an earlier save called "Column 4" keeps that name, so its charts stay. A column
  with neither a heading nor a value is left out of the table and stays in the sheet.
- **The total row (decisions 9762 and 9763).** It was the sheet's last row like any other: typed in, it was read as data and every sum doubled. It is a look now. Switched on
  (Table style, Total), `PORTAL.cells.totalled` puts it right under the last row that holds something, the sum of each column that is added up and the average of each that is
  averaged in it at once (with a filter on, SUBTOTAL); switched off, the row goes. Its first empty cell hints "Total" on the screen, and the file "With its formulas" holds that word there: every reader
  of a file knows such a row by it, so the file brought in again is the rows alone (without the word it was a row of data, and every sum doubled). `footed` holds it as the last row: a row added at the end, rows pasted or a range carried over it go over it and
  its sums take them in (`PORTAL.formula.grown`); cells put in between others (step XH1) slide over it and what was copied laid another way
  goes over it too; a fill stops over it; it is moved nowhere ("The total row stays the last row."); taken out, it takes the switch along. A
  save leaves it out of the words it hands to the reader and keeps its own as `tw` beside the sheet's lists, its formulas in `fm` as every formula. Sorted, it stands
  last; under a search or a filter of the view the line of totals speaks for the rows that show. A sheet kept before the step has its total among its rows, or had the switch on
  over a row of data, for it was a look alone. `PORTAL.cells.foots` tells them apart: the last row is the total where it is empty, holds only the word for it, or adds up, averages or counts the rows over it;
  else it is data and stays data, and the switch goes, so put on again it gets a row of its own. The first kind is put right by the next save.
- **The total row pressed again (24 December 2026).** A reviewer who had not built it pressed the point D46 and lost a row: with Total on, + Row put its row over the total and left the caret in the total row, so a town, a kind and
  a sum typed there became the total's name and figures, and Save said the data was as it was. Now + Row stands in the new row (`footRow` says where the total is); a figure typed or pasted in the total row is said at once
  ("This is the total row: a figure typed here is no row of the data."), while a word is its name and a formula its sum. A column added with Total on showed a sum that was in no cell and went as its heading was typed or the sheet
  was saved: `summing` puts the column's own formula there with its first figures (nine of ten of its words, no code that begins with a nought), in the same step of Undo, and lets it go when the column is emptied; a total the
  reader emptied or wrote stays as it is. A newer file let the row go without a word: `pgTotal` puts it on the new rows as the switch does, each column that stood with what its total was (its average, its name, none), a new
  column with its own; the file still counts as changed by nobody (`source.edits` of noughts), and a formula of another kind, which read cells that are gone, gives way to the column's own sum. Two lines said the same or two
  things under one word: the blue line of totals stands now only while a search or a filter narrows the rows, says "4 of 10 rows" and adds those up, and the Total row over it is the whole table's, in the view as in Edit. (Since step OE1,
  24 December 2026, the Total row itself adds up the rows that show, in both, and says "4 of 10 rows" on its hover; so with it on no blue line stands: `docs/reference/data-look.md`.)
- **Days and noughts (decision 9764).** "31.12.2025", "2026.2.1" and "31.12.25" are no figure under any heading, for groups of two digits part no thousands; a column of them is the month, or a
  second date. So is a column of nothing but eight-digit days ("20251231") and one of "01.2026". A column where a value begins with a nought and another digit names things
  whatever its heading: "00012" stays "00012". `sheetOut` writes such digits, "12E4" and numbers of more than fifteen digits as they stand. Every untidy file of before reads
  word for word as before.
- **An empty cell (decision 9765).** The reader's name for it, "Not given", stood in the sheet, in Edit and in a downloaded file as if the file said so. `written(name)` gives
  nothing for it there; the record is unchanged. A file that holds the very words "Not given" shows them empty too, which gives back a file downloaded before the step.
- **A picture pasted (decision 9766)** emptied the cell. "A picture cannot stand in a cell yet. Nothing was changed." What a paste may bring to a place, and the words where it brings nothing, is one pure
  rule, `PORTAL.pasteany.takes(clip, place)`: the clipboard's words, the kinds of its files and whether it is an empty cell copied here in, `{ take, say }` out; words go before a picture, for a range copied
  from a spreadsheet brings both. `PLACES` holds a place's own line (`cell` today); a slide is the next.
- **A save that changed only the look** said "Nothing was changed. The data was changed: …". It says "The data is as it was; how the sheet looks is kept."
- **To its end.** The owner, 23 December 2026: "it should work like what we want it to work, not just that the UI looks like the feature, but that in the backend it fails." So the walk's block presses
  each fault as a person does and reads five things: the sheet after Save, after a true reload, a dashboard made from it, that dashboard's page downloaded as HTML and opened by itself (`ownHtml` of the
  walk), and the downloaded file brought in again. The total row in a file came to light so.
- **Known limits.** A workbook's formats are not read: a real date cell under a heading that names no day comes as its day number, and 12 shown as 00012 as 12: step
  IN2. A table of figures alone has no word Total in its total row, so its file "With its formulas" brought in again counts that row.
- **Checks**: `tests/days.json` (`tools/check-days.mjs`, `tests/test_days.py`), `tools/check-parts.mjs`, `check-sources.mjs` 4u, `check-pasteany.mjs`,
  `check-cells.mjs` and `check-sheetface.mjs` (SV1), the walk's block "SV1: nothing turned over, nothing lost".

## Save never changes what the data says, second part: nothing typed is lost (step SV1, 24 December 2026, decisions 9767 to 9771)

The same words of the owner, and the deep dive's sentence: "What is typed is lost without a word on Back, another address, a reload or a closed tab while editing." *Wanted, no question asked.*

- **One keeping (decision 9767).** `PORTAL.unsaved.keeper(o)` (`templates/unsaved.js`) is asked by whatever is changed and saved later. The place says what is written (`take`), how it is done again (`redo`),
  what the opened thing is known by (`base`) and what goes with the head (`more`: a name); the keeper says when: once nothing was changed for half a second, and as the page is left, the browser
  hides it or closes it. It writes nothing where nothing changed, and never at a key. `back()` brings back what is kept, a while at a time; `over(true)` as it is saved or let go. It is tried in
  `tools/check-unsaved.mjs` on a place that is no sheet, for a dashboard and a presentation are to use it as it is.
- **Where it is kept.** `PORTAL.ingest.unsaved`, in the store of the records but none of them: a head under `unsaved:<id>` and its parts under `unsaved:<id>#<n>`. The backup, the list and another device never
  see it; a source removed takes it along. A browser that is closed may not finish a write to its database, so the last part is written beside it at once too (a slot of its own, below), and put in its
  place before anything is read again: a word typed the moment before a reload is there. It is put there as the app opens, whatever is opened then, so none of it lies in the browser's small store
  (`settle`); where the database cannot be opened it waits for the next opening.
- **No room.** A browser whose room is full refuses the write. The line over the sheet says so once, "This browser has no room to keep what is not saved: press Save.", every later pause tries again with
  all of it, and the line goes as it is kept.
- **A source of several tabs (step MS1a) is kept a tab each**, under the tab's own id: another tab says nothing of it. An empty tab added and left without its first Save keeps in its head whose tab it is and its
  name (`tab`: `PORTAL.shell.pages.fresh.tab`); its source's page says so as it is opened (`fresh.left(id, src)`), and Go on puts it at the foot of that source again, not in a data source of its own. A tab taken
  out takes what was not saved in it along, and Undo gives the tab back as it was saved.
- **Each window keeps its own (step IN2, the points F54 and F55).** Two tabs with the same source, or with two sources, were written in one slot beside the store, and under one head in it: the last one won. Now a
  window has a mark for as long as it is open (`navigator.locks`, a lock named by it, let go by the browser itself as the page goes away, a crash too). The head's `by` is that mark. What an open window has kept
  is not offered to another one, and not written over: the next one's goes under `unsaved:<id>~<mark>`. What a closed one left is offered to whoever opens the source next, one after another; a window
  that is only loaded again finds its own first, by the marks it had before (`sessionStorage`). Each page that goes away writes in a slot of its own (`unsaved.last.<mark>.<id>`), put in its place by one
  window at a time. 64,000 letters are held free for it (`unsaved.room`): with the browser's small store full to its last letter the last words are kept all the same; where even that room is not to be had
  the reader is told as Edit opens, and a paste too large for it says so as the page opens again. A browser without that list of locks: as before, the last one that writes wins. The walk's block "SV1e".
- **A figure with its unit is one thing everywhere (the points F138 to F142, 24 December 2026).** "1 day, 2 days, 3 days, 5 days" with Total on said 0 while the record held 11: the sheet, the line under it, the panel and
  the reader each had an answer of their own. There is one now, the reader's (`PORTAL.ingest.units`), and it is given the cells and not the column: one unit alone among them, on more than half of them or beside
  plain figures, is counted; two are not, and names, hours and addresses are none. So a range that stands in a formula, a column chosen and a whole record agree. A slide's table is as it was: its cells are words
  of a slide and make no record. A newer file with "500 g" among kilograms took the column from the charts: its tiles vanished. It stays the figure it was, under its key; nothing of it is added up, and the tile, the
  downloaded page and the window that brings the file say which units it holds. With one unit again it adds up. In a workbook downloaded with its formulas such a sum is its result, since another program reads
  "1 day" as words and would work out 0. The walk's block "SV1f"; `tools/check-parts.mjs`, `tools/check-cells.mjs`.
- **A sheet is kept as its acts.** `PORTAL.cells.follow(sheet)` notes each act a sheet was made by, `steps(sheet)` gives them; `unsaved.part` writes those that came since the last part (the keys of one
  word as one act), an Undo takes parts away, and `replay` does them again on the sheet as it was opened. A word typed at 250,000 rows is some forty characters. A sheet is known again by its size, its
  headings and its first and last 200 rows (`mark`); one that is another since (a newer file, a save elsewhere) takes none of
  it. What was kept is then put aside under a key of its own (`<id>~<when>`), so nothing typed after it is written over it, and one line shows it in short: "This data source was changed since. What you
  typed before does not fit it any more: Nice · Faro", the last eight cells typed (`typed`), with Let it go. It stays through a Save and a Cancel, until that is pressed or the source is removed.
- **What a person sees.** "You have changes that are not saved, from 14:20." over the rows as they were saved, with Go on and Let them go; Edit goes on as well, so nothing is ever written over it. "Your changes are
  back. Save keeps them."; Undo then takes them back one step at a time, as before. Save, Cancel and Let them go clear it. Ctrl+S (Cmd+S) saves, the word still in its cell too.
- **A new sheet (a change of decision 9600, asked of the coordinator on 23 December 2026).** A sheet started empty was held by the page alone, so a reload lost all of it. It is still no source, no entry of the list and no
  record until its first Save. What is typed in it is kept under its own id with its name. The next Start empty says "A new sheet that is not saved, from 14:20." with Go on and Let it go, and the
  list Data sources says the same in one line, the newest first. Each has its own id and not one shared key: with one key, the first word of a second sheet would have written over the first.
- **A day plus a number (decision 9768)** showed 46107. `fDayLike` says that a formula answers a day and how the day it comes from is written, and `fDayWords` writes the answer so ("15 Mar 2026" and 30 is "14 Apr
  2026", "2026-03-20" less 2 is "2026-03-18"; a day written with the month first in figures gets its month's name, for "4/3/2026" can be read two ways). The cell's own form is asked first.
  It is asked as a cell is worked out and kept with its result (`w`), of what the cell reads as that was worked out: a column of days that runs on (each the one above and 1) is days
  to its last row, not to the twentieth. Of an IF and an IFERROR the part that was taken says it (=IF(B2>9,A2+1,7) shows 7 as 7), an hour of the day and a number are a figure (8:30 and 1),
  and a day with full stops is a day in a formula as any other.
  A file's days are kept as months ("Mar 2026"), so a month counts as its first day: "Mar 2026" and 30 is "31 Mar 2026", while a month named again or months on (EDATE) stays a month. Followed to its end
  the fault had two more halves: the file "With its formulas" showed the bare number (its cell is written as a day now, the one look such a file holds, and only where one is), and the next line.
- **The month stays (decision 9771).** The reader takes the first column of days as the data's month. So days worked out or typed into a column before it took the month over at the next save, and every chart by
  month changed without a word ("No longer there: Due"). A save hands the reader the heading of the column that is the month (`map.month`); it stays the month while it holds days.
- **A tick (decision 9769).** Pressed on a column of names it hid every word. The first press now says what it is for and changes nothing; the second puts it on. On an empty column and on one of yes and no it is
  put on at once. A slide's and a dashboard's table keep the ways they had.
- **The print (decision 9770).** The browser printed the rows drawn, thirty of sixty, with the buttons. `beforeprint` makes a plain table of the page's rows (`paper` of `templates/gridsheet.js`), up to 2,000,
  its headings a `thead`, so they stand on every page; "30 more rows are not printed. Download writes every row." It is gone at `afterprint`. A print of its own (columns that do not fit, a page's
  layout) is a later step.
- **Known limits.** A change of the look in the view (a column hidden, a width) is kept at once, as before, and is no part of this. What cannot be written as plain values (a range of more than 20,000 cells copied
  from another sheet) ends what is kept at that act. Two windows with the same source open: the one that wrote last is kept, whole (the
  head's `by`), never the words of the one after the other's. A browser that lets the page keep nothing keeps nothing here either.
- **Checks**: `tools/check-unsaved.mjs`, `tests/test_unsaved.py`, `tools/check-cells.mjs` (SV1, second part), the walk's block "SV1b: what is typed is kept until it is saved".

### What a fresh reviewer pressed on it (24 December 2026, the follow-up)

- **Wrong figures first.** "Item 2" typed in a column of figures was counted as 2 after Save, from a file too: the reader dropped every letter before it read a cell. Letters before the digits are money and nothing else now, or the
  cell is words; a word after them ("12 h") is the column's unit where most of its cells have the same, else words ("2 items" among plain figures); "Rs. 5" is 5 and not 0.5. The sheet
  and both readers know the same money by its three letters, so "SKU 2" is no figure in the sheet either. It changes a rule of step IN1, where any one figure in a cell was that
  figure: "approx 40" and "Q1" are words now, as the sheet always had them ("12 pcs" and "EUR 5" are figures still). One word typed in a table of five rows made its column a grouping at Save, and a chart lost its measure: a column of figures
  stays one while half of its cells are.
- **The total row is counted nowhere**: not in the foot of a column chosen (Sum 1,430 for 715), nor among the rows of a narrowed view; sorted, filtered and searched it keeps its word, its bold and its line. The file With its values has it
  as the one With its formulas; a narrowed view's file has none, since the sheet's total is the whole table's.
- **Undo after Go on** took everything back at one press. The kept acts are done again one by one, so each is a step of Undo (the last fifty), and the cell in hand is the one it was (`cur` of the head).
- **A newer file over words that are not saved**: its window says so before, and the page then says at once that they do not fit, with the words; before, the line still offered Go on.
- **Pressed once more by hand (F47 to F53).** The first mend had read every "m" as millions: a column "5 m, 12 m" came to 28,500,000. A size belongs to money ("$3 m") or is written on the figure ("300K", "3.5M"); else it is a unit. "1 day" among "2 days" is
  one unit; "500 g" among kilograms makes two, and then nothing is added up and each cell keeps its words, which the window that brings the file in says. An address, "1A", "10 am" and "1.2.3" are words. After Go on the total row, put on in one press,
  goes in one Undo; a cell emptied comes back with the cell in hand (it said NaN); a word not entered yet in the formula bar comes back; Save pressed while the words are still on their way waits for them (what was kept before was lost), and Cancel there
  leaves them kept.
- **A reload at once** lost what was typed where the browser's store was slow (as it is under load): while it was still asked what was kept, the page wrote nothing as it went away; and a part sent to it counted as written before
  it was. As the page goes away the keeper now writes, beside the store, everything not confirmed, or, where it does not know yet what is kept, what was typed, to stand after that; what is typed while the store is asked is laid on top of
  what comes back. Pressed with a store made slow by five seconds, in the middle of a word too.
- **Ctrl+S in the view** opened the browser's own window to save the page. It does nothing there.
- **Days**: =MAX(F2:F6)+1 over typed days said 31/12/1899, for a range passed its typed days by. MIN, MAX, SMALL and LARGE read them where every word of the range is a day and every figure may be one; =J2+J4-J2 is a day.
- **Known limits.** AVERAGE, MEDIAN and SUM still pass typed days by. A source's own days worked out go into the file With its values as months, and a file's own days are months, until step IN2 keeps the day.
- **Checks**: `tools/check-parts.mjs`, `tools/check-cells.mjs`, the walk's block "SV1d", each red before.
## A workbook's sheet comes in as it stands in the file (step WB1, first parts; 24 December 2026, decisions 9812 to 9823)

The owner (24 December 2026, 03:47 UTC), with a workbook of his own: "I think when an [...] is uploaded, the data source should replicate the
same as [the spreadsheet program]. [...] From a user perspective, the user is expecting the same view and to work on it." Before: "the sheets
created in the data source do not match. [...] Looks like we need to do detailed testing on all scenarios." The brief: `docs/briefs/WB1.md`.

- **Each sheet comes in as the sheet itself, every cell at its own address** (it replaces "a table made out of the sheet" for a workbook's
  sheets): the reader hands the sheet's own words beside the table it finds (`notes.grid` of `templates/ingest.js`: `rows`, a row for each row
  of the sheet that holds something; `at`, the sheet's row of each; `head`, which of them is the row of headings; `n`, `m`), where the table
  stands (`notes.at`) and every cell that is no cell of the table (`notes.outside`: a title, rows over the headings, a total row, a second
  table, a summary beside the table). Table and what is outside are the whole sheet; nothing is kept twice by the reader.
- **The record keeps the sheet whole** (`pgFormulas`, its first branch, `templates/shell/documents.js`): `typed` the sheet's rows of words,
  `sheet.at` where a row of the sheet holds nothing, `source.head` the row of headings where it is not the first, `source.whole`, and the
  file's formulas at the sheet's own addresses (`PORTAL.sources.formulas(d, fm, { n, m })`: nothing is said anew, so a formula reads what
  it read there: a cell over the headings, a total row, an empty row). The table for charts is the record's own columns and rows, as before.
  In this part the words of the table stand twice (in `typed` and in the rows); the next part keeps them once (with step IN2).
- **Saved by hand, it stays as it stands** (`pgRetype`, `pgLook`, `pgBeside`'s `gaps`): `source.whole` is carried and the places of its
  rows are kept also where the sheet holds nothing but its words (a title, an empty row, then the table); the hand press found a save
  that moved every row up by the empty ones.
- **The first row is plain where the headings stand lower** (the grid's `desc.plain`): no heading's dress, tools or placeholder on it;
  no line of sums of the app's own stands under a whole sheet (it has its totals where the file has them; point D101).
- **A formula that reads a day keeps the file's figure** here too, while days show as months (`days` of `PORTAL.sources.formulas`, by the
  sheet's own column where the sheet stands whole); its hover says so by its column's reason.
- **A summary sheet is ticked as any sheet** and comes in as the file shows it ("A summary made from the sheet Orders. It comes in as the
  values it shows."); the reader may leave it out, and a newer file never offers a summary the source has no tab for.
- **A sheet that holds cells and no table comes in as a sheet** (`sheetOnly` of the reader; "No table on this sheet: it comes in as it
  stands."): a record with no column, so nothing of it is counted or offered for a chart (every rule of `pgNone` holds for it), listed with
  its source and opened as a sheet (`pgSheetOnly`, `pgWorded`; the record's rule in `PORTAL.sources.record`). Its cells are not changed
  here, since a save by hand reads a table out of the cells: Edit takes its look alone and says "This sheet holds no table, so its cells
  stay as the file has them." A workbook none of whose sheets holds a table is refused as before, as is a file of one sheet with none.
- **The tabs' acts and the typing are stepped through as one line** (the hand press of 24 December 2026, F126, F127, F129; point D12):
  a tab added, taken out, copied, moved or renamed is a step `{ undo, redo, at }` of the tabs' line (`tbStep`, `tbBack`, `tbFore`,
  `tbLine`); the sheet's line stamps its states the same way (`at` of `now()`), and `stepBack` and `stepFore` of `templates/gridsheet.js`
  ask the place first (`said.undone`, `said.redone`, `said.pushed`): of the two lines the last act is taken back first, always, and what
  was taken back last is given again first; a new step on one line lets go what was undone on the other. The message's Undo is the
  line's own (`back`), so it goes with its act and never takes back another. A tab added is a step while it is not saved. A double press
  names a tab the page did not open (cells not saved): a name touches no cell.
- **The figure kept from the file says "It does not follow what you change here" only once a cell's words changed** (`worded()` of the
  grid; F130), never after bold alone; a whole column (`B:B`) is never read as a name (F128).
- **The reading of a sheet as it is, for a slide's table, stands in `templates/canvas/sheetbook.js`** (moved from
  `templates/canvas/tabletools.js`, not a line changed; `PORTAL.canvas.sheet`), a part of the canvas listed in its `parts.txt`.
- **Months across the columns are turned into a list beside the sheet, never in its place** (the owner's own summary sheets: two titles, a
  filter line, a column a month, nested groupings, subtotals, a grand total): the table for charts is the list (`across`), the sheet is
  handed as it stands (`notes.grid`, `head0`). A summary under its title or its filter line stands alone on its sheet; a summary set aside
  of a table still stands in the sheet (`aside`).
- **An error the file saved is the cell's word** ("#N/A", "#REF!") and nothing in a table (`EMPTY` of the reader and of its twin
  `engine/ingest/table.py`), so no chart counts it and no save changes what a column is; a formula that reads it says it, as there.
- **A sheet's words are whole**: as many letters as a workbook's cell holds (32,767; they were cut at 120, which stays a slide's limit by
  its own cleaner: `ANYS.cell`, `L.cell` of `cellOf` in `templates/cells.js`), with their spaces and breaks; a save by hand keeps them as they
  are (`pgAsIs`). A field is one line, so a break shows as a space there (`PORTAL.cells.oneLine`, asked by the grid and by the line on
  top, which else wrote a cell anew as it was left); a wrapped cell draws its breaks.
- **Held cell by cell**: `node tools/check-workbook.mjs` (`.claude/rules/checks.md`); `tests/workbooks.json` stands at 661 cells that
  differ from their files (659 days shown as figures, which step IN2 brings, one duration inside a sentence, one what-if table whose file
  holds no formula for it) where 3,914 did. The owner's own workbook: 452 of 3,095,840, all days (the coordinator's run).
- **Headings that stand under other rows** (a title, a filter line): Sort, Group, Filter and Remove duplicates are refused in one sentence
  (the mark `low` of a sheet, `SAY.low` in `templates/cells.js`, set by `pgLaid`), since they take the first row for the headings and would
  carry the title in among the rows (found by hand before the merge). They come back with the heading's dress at the table's own row.
- **A workbook with macros (.xlsm) comes in as any workbook** (point D100): its cells are read, nothing else of it, and one line says "Its
  macros did not come along." (`PORTAL.sources.macros`).
- **Download writes a file's sheet as the page shows it** (F292): "With its values" the rows and columns that show, by the sheet's own numbers
  (`asShown` of the grid, handed as `showing`; `values` of `PORTAL.sources.sheet`), titles, gaps and totals too; "Every tab, one workbook" each such tab whole; a
  sheet with no table too, with no template. It lost the columns the list for charts names otherwise.
- **In the list made of a printed summary a group's name counts on each of its rows** (F293): a total row names its group ("North Total"), so the
  rows over it, back to the one that says that name, take it (`named` of `rowsOut`, read by `across`); without such a row nothing is guessed.
- **An empty column of a file is no filter of a dashboard** (F294, `brFilters`).
- **Several sentences in one message are each said in the reader's language** (`sayAll`): joined, they matched no pattern.
- **Not in these parts**: the heading's dress and tools at the table's own row; Add for a plain list alone; a cell of another tab, a named
  cell and a sum through tabs alive (points D97 to D99, after step WC1); the words kept once; one press "This is the row of headings";
  a newer file and a folder for a whole sheet beyond Replace; the file's own look (point D10).
- **A cell wears what its number format says (F306, the hand press of 24 December 2026)**: "$1,234.50", "€20.00", "12,000.00", "30:00", "10.00%" stand as the file shows them, cell by cell. The reader notes what each figure of a column
  wears, a pair only where it changes (`wk`, joined over the parts of a large file); `dressOf` makes of it the sheet's own two lists: `wr`, the form most of a column's figures have, and `nf`, a cell that differs, 0 for one that wears none
  (a year over a column of money, words with a digit in them). Never a whole column of per cents: a plain 5 in it would read as 5 %. A day and a per cent the table reads as one are said by their words, as before. The lists are the sheet's
  own, so Edit, a save, Undo and Earlier versions need nothing more; the sheet is marked as read the new way (`pc`), so a large one is not turned over as it opens. A download hands each cell's form to the one writer, a formula's too.
  `source.wear` keeps, by the columns' keys, what the file gave: `PORTAL.sources.formOf` takes another form for the reader's choice, and else answers the column's own (`forms`), so a dashboard draws as before.

## What of a data source leaves the app (step OUT, decisions 10181 to 10188; points F398, F326, F506, D81, D82, D83)

The way out is simple and right, never a copy of a look (`docs/briefs/dive/done.md`, point 9). Two parts, read after the first screen with the sheet's drawing (`shell-tcards`): `templates/sourceout.js`
(`PORTAL.srcout`: what goes, how it is said, the window) and `templates/sourcepaper.js` (`PORTAL.srcpaper`: the pages and their preview). They took the place of what stood in `templates/views/data.js`.

- **One rule for everything out of sight (10181, F398).** Hidden by hand, by a filter or by the search: "What shows" leaves it out, a row and a column alike, and "Everything" holds it. Before, a hidden column
  stayed out of the file and a hidden row went into it, and neither was said. What shows is asked of the sheet by its own answers (its plan and its columns, `order` and `chosen` of the grid), never worked out from its filters. "What shows" stands as
  the window opens where something is out of sight (as filters did), else "Everything"; a choice that cannot be made is greyed with its reason. "Everything" of a narrowed page stands in the source's own order; where only the order was changed, in the page's.
  A shut group is folded, not hidden: it keeps nothing out, whatever is hidden or filtered beside it. Its rows and columns go in every way (Everything, What shows, the cells chosen across it) and on paper, and the window
  says "What is folded away in a shut group goes too."; with groups shut and nothing hidden there is nothing to choose. The browser's own print alone draws the page as it stands, and says how many folded rows stay out.
- **The window says it (10182).** Under the kinds, never on hover alone: how many rows and columns of how many; how many rows the filters hide, how many are hidden, which columns; the Total row, which goes along only with every row it
  adds up; the columns of the reader's own, by name; formulas as their results. `told` makes the sentences, one a thing, so each is in the reader's language and the names in it are not translated. What a kind always holds whole is said too: the
  formulas' file and "Every tab" hold every row and column, the hidden ones too. A workbook's sheet of three rows is said to have three (its headings were counted as a fourth). An empty row waiting at a sheet's end (Enter in the last row puts one there) is no row of the count, of the values, of CSV or of paper; the file with formulas is the sheet as it is.
- **A sheet that is kept as one is written as it stands, a file's rows from the record they are kept in (10183).** So "With its values", CSV and paper hold for a typed or edited source the page's own cells, and `ownForms` (step MN1b), which laid a cell's
  form over the record's figure, is deleted: `sheetOut` hands each cell in the form it wears.
  Every kind of source and every way out goes by the one writer (`PORTAL.srcout.cells`, which hands it what the record reads as a day and what is a figure of the reader's own): an error leaves as its word (#DIV/0!), a yes
  or no as TRUE or FALSE, 1e15 as the figure, a day as the day also where its column holds a figure or a word beside it; nothing leaves empty that shows something.
  What is a figure for the page is one in every file: as words only where a spreadsheet would lose digits of it, a whole part of more than 15 digits (`wholeKept`), never for its decimals nor the noughts before them; so
  0.333333333333333 adds up there as here, and 14:30, a long fraction behind its form, comes back as 14:30 however often it goes. A code, a card or an account (0012, 16 digits and more) stays its words.
- **With its formulas holds the reader's own columns, last, as their figures (10184, F326).** The sheet is the page's own (`F.sheet({}, false)`), so a renamed column has its new name there too and a tab of "Every tab" has its own columns. As figures and not as formulas: a
  column of one's own passes an empty cell by where another program counts a 0, so the same formula could say another figure there.
- **A figure typed as 1e3 leaves as 1000 (F506)**: `bare` of `sheetOut` asks the cell's own reading (`powered`), as every sum in the app does.
- **Text with commas (10185, D82)** is a way of the one writer (`PORTAL.sheet`, `o.csv`), which wrote it already where a browser makes no workbook: digits plain (never 5e-7), money with its sign, a per cent with its own, a day as 2026-02-15 and a month as 2026-02, which every
  program reads alike; words in quotes where they hold a comma, a quote, a line break or a space at an end; the mark that says which letters it is written in. **Words that begin with = + - or @ and are no figure get an apostrophe before them** (the canvas's `csvText`), so
  another person's words never run in the program that opens the file. Brought in here again such a cell keeps that apostrophe, until the reader takes it off (asked of RD1, which holds `ingest.js`).
- **The cells chosen (10186)** go under their columns' names; what is hidden among them stays out; several ranges are one block where they share their rows or their columns, else the choice is greyed and says so; one cell alone is no choice.
- **On paper (10187, D83).** Where a page ends is worked out by the app: letters are measured once as the pages write them (`letters`: no pairs, one cut of the face), words are broken into lines by those widths and written as those lines, so the browser never breaks one and
  the count is known before a page is drawn: 250,000 rows by 12 columns, 6,715 pages, counted in about 6 seconds and written in 7 more, the screen never held longer than a third of a second. A page holds what both usual papers have room for (717 by 976 points of the screen, across 976 by 717). The columns take the width their words
  need; where that is too much, words get more lines and figures never, then the letters get smaller, from 9.5 points to 5.5; past that each column gets its share, nothing is cut and the preview says so. A row stays on one page, one taller than a page goes on. The
  headings and the page's number stand on each page, what stays out on the first.
- **The preview (10188)** opens from the kind Print, and by Ctrl+P (Command+P) on a source's page that is read: one page at a time as it will stand, Upright or On its side, From page and To page, how many pages it takes; past 500 a sentence says that the browser is busy for a
  while with so many (about 20 thousandths of a second a page). The pages go to the browser's print window by the one way of the app (`PORTAL.shell.printText`, which `savePdf` asks too), or as a report file where none can open. While a sheet is typed in, and from the browser's own menu, the plain
  table of up to 2,000 rows stands as before (9770), and says what the filters hide.
- **Checks**: `tools/check-sourceout.mjs` (`tests/test_sourceout.py`), the presses of the six points, the walk's blocks DA4g1, DA4g2, FV2 and MS1a.

## Nothing is counted twice (step R-Twice, 27 December 2026; the points F460, F497 and F498; decisions 10248 to 10250)

- **10248, one question: does this row add up the rows over it?** The reader's own (`rowsOut` of `templates/ingest.js`) answers it for a file, a Save, a kept sheet and a sheet that is being typed in: yes where its word for a total stands in one of the
  row's cells (`totalWord`), and yes where everything the row holds adds up, averages or counts rows over it in its own column and one of these is a SUM or a SUBTOTAL that adds up. Such a row is counted nowhere: not in Edit's line of totals (`typed` of
  `templates/sheetface.js`), nor by the Total row, a group's line or a column that is chosen (`totals`, `subcell`, `footOver` of `templates/cells.js`), nor in the record a dashboard draws from. A sheet asks `PORTAL.cells.adds(s)`, which keeps what a
  band's column says with its list, so a key reads one band again. What only the formulas say a Save tells the reader (`map.adds`) and keeps with the source (`source.adds`: the lines, by their places among its words), so its page opens with the very same rows.
  Before, a row typed by hand with the word Total was counted in Edit until Save (8 rows and 220 for 7 and 110), and a Total row switched on counted it for good.
- **The list of the rows left out (`source.adds`) belongs to the rows it was asked of.** Whoever makes a source's rows of a sheet writes it anew with them (`PORTAL.cells.addsSaid`, asked in `pgRetype` for a Save and for a source that is worked out again by itself because another
  one it reads has changed); whoever brings other rows lets it go; whoever reads it reads it with the lines it was kept with. An empty list says that the sums were asked and none was such a row: one that comes to stand alone later is known for what it is. No list
  at all says that a source was kept before this step (10250), and such a source goes on having none until a row of it is left out (`sums1`). Before, the list of the older rows went on with rows worked out again, and "Edit the figures" of a slide's chart wrote the word
  Total into a row that is counted (62 for 66, saved; its Undo typed the same rows back). Rows added (Add, a plain file or a workbook) stand under rows of which such a sum is none: which lines are rows is the reader's to say, by this list, and by it alone the formulas of the older rows go to the rows they now have and live on (`pgFormulasStood`, `PORTAL.sources.stoodFm`, step R-Form-2); one that read the sum itself keeps its figure. **On a sheet of several tables** (step R-Read-1) the list is asked anew as another table is counted and as the first is again (`pgAddsAt`, handed to `PORTAL.ingest.counted`): a sum under one of two tables that stand one under the other is that table's own, left out of its rows and no row of the other. Of a table whose headings stand under other rows of a file's sheet a sum without a word is counted, as of any such sheet.
- **A row is left out only on what is known of every cell it shows** (`addAlone`). A cell that a longer answer beside or over it fills with something (`lies`), or that a cell merged over several rows says a name for (`says1`), holds something of the row's own: the row is counted, and
  named. What such a formula answers may change though the sheet is the same (another source, a function whose rules come late), so what was found stands as long as the calculator's mark does; it is found out before the Total row asks it (`calc`, `ADDING`), never in the
  middle of working it out. Before, a SUM beside a cell of `=SEQUENCE(6)*10` took that cell's figure out of the column (170 for 210).
- **A person's word stands before the rule, wherever a sheet is made**: "Count them" (`counted` of the record) is `all` of the sheet, and then every row is a row. Handed over by the record that is laid, never by the one now kept: a source with words of its own
  (`pgLaid`, `pgStood`: the page, Edit, an earlier version, a tab, what a formula of another sheet reads), one without (`PORTAL.sheetface.of`, `lazy`), the Total row laid over a newer file or added rows (`pgTotal`), a Save and the two buttons (`pgRetype`: what was
  pressed holds before anything is asked of the rows). It stays with rows added (`pgAdd`) and in a copy as a free sheet (`pgCopyRead`); on `main` both lost it, and the next Save dropped the rows. A table of a slide or a dashboard has no owner, so the rule is not asked there.
- **The Total row passes a written total by only where it adds up its whole column** (`passes`, `footOver`); a formula there that names cells of its own takes the cells it names: `=SUBTOTAL(9,C4,C7)` over two group totals is their sum.
- **What stays as it was on `main`**: a typed figure without the word is a row, whatever it comes to; a row with the word is a total, whatever its figure says; a sum of another column, a sum at the top of the list and an average alone are rows; "Count them" counts every
  one (`all` of a sheet); a row with sums alone is made the Total row as that is switched on (10029), but where its sum begins under the first row of the data: that is the last group's, stays, and the Total row stands under it (`footWhole`).
- **A written total under the data stays under it in a sort** (`addsTail`), as the Total row does; it was sorted in among the rows, and its formula went round.
- **In a file**: the Total row's formula names the rows it adds up run by run (`=SUM(C2:C4,C6:C8)`, `footText`; more than thirty runs: its figure), since another program passes no row by; a row that adds up by its formulas alone gets the word Total in its first empty
  cell, as the Total row does (9762), so the file brought in again counts it as little.
- **10249, a total that stands in a row of the data is named, never moved unasked** (F498): "Row 6 holds a total of the rows over it and is counted as a row itself." over the sheet (`#ds-adds`), in the view and in Edit alike, so the sheet stands where it stood (9423), with Make it the Total row and Leave it as it is (in Edit greyed until the Save). The first puts the total into
  the Total row (put on where there is none) and leaves the row in the data with that cell empty, so nobody is lost from the list (as 10028); it is one Save, said with Undo. The second sends the line away for good (`source.named`: how many rows were named). Until
  then every figure is as it was. Where the data is kept as it is the button is greyed with its reason. Five such rows and more, one right under the other, run down the column and are not named.
- **10250, no figure of the data moves by itself in a source kept before this step**: its record, its rows and what draws on them stay. One line does: where a row with the word for a total stands under the data and the Total row is on, the Total row counted it once more (220) and says the data's own total at opening (110), the right figure; and so does a group's line, which counted the group totals among the rows with no group (27 for none) and leaves them out. Where its record counts a row of sums without a word, its sheet goes on counting it (`sums0`, `addsKept`, asked in `pgStood`), names it, and one press (Leave it out) counts it no more. A
  workbook brought in is read as before too: its rows of sums without a word are counted and named.
- **Checks**: `tools/check-twice.mjs` (`tests/test_twice.py`): every order of up to three acts on forty small sheets, a Save, Replace and Add (a plain file, and a workbook where formulas stand; each older row's formula goes on in its row), the two buttons, a source worked out again by itself and "Edit the figures" with its Undo by the shell's own functions, taken out of its file (an answer that fills a cell beside, over and in the way of the sum; "Count them" in a kept and in a freshly read source, and both buttons before every act; a Total row that sums totals; an answer over another source that grows and shrinks beside the sum), each beside the plain answer worked out from its rows and, where nothing adds up, beside main (`tests/twice_main.json`); the presses of the three points.
