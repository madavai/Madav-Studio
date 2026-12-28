# Uploads, readers, the inbox and connectors: reference

Word for word from the instruction file as it stood before step RS1 of `docs/plan-restructure.md`, then kept up to date by each step. The rules in short, with the paths they apply to: `.claude/rules/ingest.md`.

## Bring your figures (sources)

The owner (6 December 2026, `docs/history/studio-plan.md`, piece 4; chosen: "a Sources window", "yours and the built-in ones", "a full
dashboard", "both" for linking): **a user's own figures become a dashboard in one window, and every source is one place to manage**.

- **Since step NE1 (23 December 2026) the window takes a file alone**: Paste and Type in below left it for Start empty, an empty
  sheet that is pasted into or typed in on the data source's own page (`docs/reference/data-make.md`).
- **One window** (`brOpen` in `shell/`, `.br-card`; `PORTAL.shell.pages.bring(file, folder, how)`): Upload a file, Paste
  cells or Type in a grid (the grid is `PORTAL.gridWith` in `lib/widgets/`, the same as a slide's table). What was read
  stands on the right: rows, the month, figures, groupings, the name, and **a line per column with its kind as icons**
  (month, grouping, figure added up, figure averaged, left out; `BR_KINDS`) and a filter switch per grouping (the first six
  on). A kind chosen reads the file again under that choice (`kinds` in the reader's third argument). On the left, under
  what was brought, **a map of the dashboard that will be built**. "A page from a file", New > New dashboard and a file
  dropped on the home all open it; a workbook of several sheets still goes to the sheets window (`pgSheets`).
- **The reader's rules** (`anyRead` in `templates/ingest.js`; no Python twin: nothing is built from such a file): a title line
  over the table is passed; **a row named total, "X total", sub-total or grand total is left out**; months written across the
  columns become one month column named after the title, the full-year column left out; **the first column of dates is the
  month and a second one is left out**; a column of figures is added up, **averaged when its name says a share, a rate, a
  score, a price or a time per row** (`A_AVG`); a column that names something, a code or all years groups; empty or the same
  on every row is left out. `notes.cols` says each column's kind and why, `out.kinds` keeps the choices that differ from the
  rule, and a newer file is read with them. A kind changed afterwards is `IN.page.rekind` (the Column kinds window, `pgKinds`).
- **A full dashboard at once** (`PORTAL.kpiHost.auto`, used by `PORTAL.kpiHost.page` when a page gives no standard list): up
  to four lead figures (a figure whose name says money first, **the count of rows first when each row is a thing**:
  `PORTAL.kpiHost.things`, a column named "… ID" with a value of its own on nine rows in ten, the count named after it,
  "Tickets"), each as a trend with **the change on the month before** (`chg` on a `spark`); the lead by month; a ring per
  grouping of six values or fewer, bars of the largest ten for longer ones; the lead by month split by the first grouping of
  two to eight values; a table (by the ID, or the first two groupings). `lay` fills every row of twelve columns. The page
  says in words what it was built from (`#sheet-built`, `PORTAL.kpiHost.why`; "Got it" puts it away, `portal.built`). **The
  same description always gives the same dashboard.** A new rule is a line of `auto`, never a choice made each time.
- **Sources** (`srcOpen` in `shell/`, `#src-win`; New > "Your data sources" on the home (`#docs-new-src`, step N2; the window is named so), `#sheet-sources` on a
  dashboard from a file): your figures, each with what it holds, what draws on it (`pgUsers`) and Open, Edit the figures,
  Newer file, Column kinds, Link with another file, Remove (the portal's own, which it listed too, left the code with the Budget: step BU1). Not for a viewer, not in a file.
- **Link with another file** (`pgLink`) gives both: "Add its figures here" (a link, as before) and **"Make a new dashboard of
  the two"** (`#link-new`): a dashboard drawn from the source (`of` in its record; `pgData`, `pgBase`, `pgOwn`, `pgDerived`)
  with its own name, links, columns and filters, which reads its rows from the source, so a newer file or new figures of the
  source reach it. Removing a source removes the dashboards drawn from it.
  **Since step DA4j** (the owner, 22 December 2026:
  "So, don't offer. Make a dashboard out of it here ... Delete from the codebase") the window is "Join with another data source"
  with its one button Join; "Make a new dashboard of the two" is deleted; one made before keeps drawing, and a dashboard made
  from the source (New dashboard, From your data; on the source's page until step DH2) reads its joins (`docs/reference/data-page.md`, step DA4j).
- `tools/make-raw.py` writes three raw files (a cost report, a service desk's export, a sales list); the walkthrough block
  "Bring your figures" reads them and checks each rule, the window, Sources, Column kinds and a dashboard of two.
  `docs/history/gap-bring-your-figures.md` says what was plainer than Chargeback and which rule closed it.
- **Bring your figures at full width, every column kept, then a Charts step (plan step U10; the owner's observation 93, 12 December
  2026: "Remove the left side marked in red. It's unnecessary, and it's consuming space. Let us optimally and best utilize the entire
  space, making it professionally top-notch... If an [spreadsheet program] is uploaded, or an HTML or whatever document with table
  data is uploaded, I don't want logic to ignore any rows or columns"; chosen: the whole width, "All listed and kept", "Shown, not
  counted", "All on", "Yes, pick from the proposals")**. It replaces, where they differ, the lines above on the window's left part,
  the map, the first six filters, and the rows and columns the reader left out by itself.
  - **The window** (`brOpen`): no left part (the sentences, "Built at once: N tiles", the map of tiles and the storage line are gone;
    which of the fifty the dashboard is stays on the foot's small line, "Dashboard N of 50", with the storage in use under the pointer).
    The head says the file and "Choose another file", and the two steps `#br-steps` ("1 · Columns", "2 · Charts"). Step 1: Upload, Paste
    or Type in; what was read as a row of figures ("Rows counted", the month, figures, "Groupings, all filters"); the rows not counted
    with their counts and the switch "Count them" (`#br-out`, `#br-count`); the name and "Search the columns" (`#br-find`); then **every
    column on one full-width line** (`#page-filters`: its name and kind in words, a few of its values, its kind as icons, its filter
    switch); "Every column is kept. Choose “Left out” yourself for one you don't want." The foot: Cancel and **Next: Charts** (`#br-next`).
  - **What a file's columns become** (`anyRead`, a pure rule): every column of the file is listed and kept. One with a single value is a
    grouping that says "same on every row" (`note: "same"`), an empty one a grouping that says "empty on every row" (`"empty"`), a second
    date a grouping by its months (`"date"`); nothing is left out by a cap. **"Left out" only when the reader chooses it** (`why:
    "chosen"`, kept in `kinds` for a newer file). **Every grouping starts as a filter** (`filter` on each column; the window's switch
    turns one off).
  - **Which rows are not counted** (`rowsOut(above, body, count)` in `templates/ingest.js`, `PORTAL.ingest.rowsOut`, a pure rule): the
    lines over the row of names (a title) and the rows that add up the others (a total, a sub-total, a grand total) are counted apart and
    listed ("3 total rows, 1 title row: not counted, so figures aren't doubled."); **nothing is left out without being said**. With
    `map.count` (the switch) they are rows like any other, kept with the page (`counted`), and never decide what a column is. A row with
    no date that could be read counts under no month, as before, and is said.
  - **The Charts step**: the proposals are the dashboard built at once (`PORTAL.kpiHost.auto`) or a template's tiles filled from the file
    (`PORTAL.kpiHost.fill`), never a second rule; each is drawn live by the engine (`PORTAL.farNode` under the dashboard's own id, a page
    not kept until it is made, let go when the window shuts) on a tile of **the app's sorter** (`PORTAL.sorter` in a root of the page's
    look, `#br-picks`): a click unticks or ticks it, a drag (or its three dots: Move first, Move last) reorders, Tick all and Untick all.
    **"Add from the gallery"** shows the chart each column of the file makes by itself (`PORTAL.inserts.column`) not yet among them, in a
    row of **the app's one chooser** (`PORTAL.chooser.row`, `#br-gal`); a click adds it ticked at the end. The list is values changed by
    `PORTAL.inserts.picks` (`start`, `gallery`, `tick`, `add`, `move`, `order`, `all`, `same`, `chosen`, `fit`). The foot: Back: Columns
    (`#br-prev`) and **Make the dashboard (N charts)** (`#page-make`).
  - **Make the dashboard gives exactly the ticked charts in that order**: kept as `charts` ([{ name, kpi }]) on the data set only when
    they differ from the proposals as they came (else the dashboard follows a newer file by the rules, as before);
    `PORTAL.kpiHost.picked(desc, charts)` lays them on the twelve columns with each chart's widths from `PORTAL.inserts.picks.fit`.
  - `tools/check-bring.mjs` (run by `tests/test_bring.py`) checks the three rules alone, in Node; the walkthrough block "Bring your
    figures at full width, then the Charts step" checks them in the page, on a phone, in the dark face and in French.

## Rules (continued)

- **Uploading data in the app** (the owner chose this over a shared store: the data is sensitive and must not be kept on a
  hosting service). A reader picks a chargeback export with the Upload icon in the top bar, which shows only on Chargeback, Projects and People
  (**each page has its own upload; there is no common one in Settings**, the owner's rule: "Upload will be in each respective page...
  I don't want to have one common upload"; a later KPI page gets the icon for its own data: add it to `UPLOADS` in `shell/`); the page reads it itself (`templates/ingest.js`, the same rules as `engine/ingest/table.py` and `chargeback.py`:
  **change the two together**), shows what the file holds and how it was read, and asks before using it.
  **The file does not have to be tidy** (the owner: "handle all exceptions... if you find any exception that can be handled, handle
  it. You don't have to take my permission"): the page's own HTML export, JSON, spreadsheet (.xlsx), text with commas, semicolons, tabs or
  bars, or an HTML table; UTF-8, UTF-16 or Windows-1252; headers under other names (`FIELDS`), in any order, with other columns and
  title lines; figures written 1,234.50 or 1.234,50, with currency signs or brackets; months written any way, or a year and a month
  column. Lines without a month (totals, notes) are left out and counted. A file is refused only when it truly cannot be used, with a
  message that says why. `tests/messy.py` writes the sample out in these untidy ways; the tests and the browser check read each
  with both readers and compare. A new kind of untidiness is handled in both readers and added there, without asking the owner. The result is
  kept in that browser only (IndexedDB, per copy of the page) and replaces the built-in chargeback data and the front page's figures
  that come from it; nothing is sent anywhere. A page then downloaded as HTML carries the uploaded figures, which is how they are
  shared. "Restore", on the page's first line once a file is in use (with the file's name), brings the built-in data back. Downloaded files have no upload. Still no model in the loop.
  (Since step DA3c4b a source's upload stands on its own page in the Data Factory; `UPLOADS` is deleted. The pages Chargeback, Projects and People and their uploads left the app with step CL8, the Budget's with step BU1; the readers of the other kinds stay until step CL9.)
- **The roster, the project plan and the CHRs upload the same way** (the owner: "give the option to upload a file for support team,
  projects, and CHRs in the application, so that the user can either load the file in the Git folder or upload directly... manage all
  exceptions like you did for chargeback data"). On Operations KPIs the Upload icon takes the file of the block that shows (not on the
  Summary); the page reads it with readers of its own in `templates/ingest.js` (`PORTAL.ingest.kinds`: `team`, `plan`, `chr`), **the same
  rules as `engine/ingest/resources.py`, `projectplan.py` and `chr.py`: change the two together**. The file is kept in that browser only,
  one per kind, replaces that block's built-in data, and "Restore" on the block's first line brings it back. `tests/messy.py` (`others`)
  writes each inbox file out untidily and the browser check compares both readers on every one. A later block (incidents) gets the same:
  a reader in both places and an entry in `KINDS`.
  (Since step CL8 the blocks of Operations KPIs and their uploads are out of the app; the readers stay.)
- **A template for every file, and Replace or Add on every upload** (the owner: "on the top row... give a spreadsheet template with the header
  row, based on which, when the user uploads it, there are no errors... ask with a prompt: 'Do you want to replace the existing data, or do
  you want to add to the existing data?'"). Beside the Upload icon stands the template icon (`#portal-template`, shown wherever Upload is):
  a spreadsheet workbook with the header row of that page's file (`template`, `file`, `sheet` on `PORTAL.ingest` and on each of its `kinds`;
  written by `saveTemplate` in `shell/`). **Every name in a template is one both readers know**: a new column goes into the template and
  into both readers together. The upload window asks the owner's question with two buttons, "Replace the existing data" (`#upload-use`) and
  "Add to the existing data" (`#upload-add`). **Add follows one fixed rule per kind** (`add` and `adds` in `ingest.js`; nobody decides
  anything): what the file holds takes the place of the same thing in the data showing and the rest stays: a month of chargeback, a person
  (ID), a project (name and ID), a CHR (number), a row of tickets (year, type, CoE, cluster, Work ID). So the same file added twice counts
  once. Add exists only in the app; **the inbox and OpsData still always replace**.
- **The inbox: new data without running anything** (the owner's choice: the data may be on Cloudflare behind the sign-in, since no model
  is involved). The owner puts the month's chargeback export in `inbox/chargeback/` on `main` (GitHub: Add file > Upload files). The job
  `.github/workflows/refresh-data.yml` runs on that push, once a night, or by hand: `python -m engine inbox` reads the **newest** file
  (committed last), **replaces** the chargeback data with it (the owner: "a new file should always replace existing data. I don't want to
  amend existing data"), builds, runs the tests and commits `data/` and `site/` to `main`, from where the app is served. A file that cannot
  be read fails the job with the reader's message and changes nothing. Unlike the checks workflow, this one is meant to run by itself.
  A reader who uploaded a file of their own in the app keeps seeing that file until they press Restore.
  The monthly export as it really comes names its columns differently from the sample ("CB IN EUR" for the amount, beside a "Cost" column
  that is not the amount; "Coe_BP"; "E Type"; "Managerial Scope 3"; "Business Finance Controller"; the month as JAN with a Year column; **the cost centre
  that is charged is "FPC/CostCenter"**, while its "Cost Center" column is the cost centre the person belongs to and is not used when
  both are there: the owner found cost centres under a finance controller that were not theirs):
  both readers know these names, an earlier name in a field's list is preferred to a later one, and `tests/messy.py` has that header row
  as a test file (`real.csv`). **The checks must pass whatever data is built in**: the sample or the owner's file.
- **The data files have a repository of their own, `DTCKit/OpsData`** (the owner: "I don't want to give access to code to anyone...
  create a separate repo with folders"; the owner's names: OpsData, with the folders `Chargeback`, `CHRs`, `People`, `Projects`,
  `RunSupport`). People who upload get Write access to that repository only and never see this one. A file committed there starts a small
  job in OpsData (`.github/workflows/notify.yml`) that starts this repository's refresh job, which checks OpsData out into `opsdata/`
  (never committed here: it is in `.gitignore`), loads the newest file of each folder (`KINDS` and `source` in `engine/inbox.py`),
  rebuilds and commits `data/` and `site/` to `main`. One token of the owner connects the two, stored as the secret `OPSDATA_TOKEN` here
  and `DTCKIT_REFRESH_TOKEN` in OpsData (rights: Contents read on OpsData, Actions read and write on DTCKit/DTCKit). Without `opsdata/`
  (a plain clone, or before the token is set) the files of this repository's own `inbox/` are read: `inbox/chargeback/`, `inbox/people/`,
  `inbox/projects/`, `inbox/chrs/`, `inbox/run-support/`; the tests use those. New files go to OpsData, not to `inbox/`.
- **A budget file, and KPIs set against it** left the app and the code with step BU1 (observation 485, "Yes, all of it"): the reader and its
  twin, "Set against: The budget", its marks and its sentences. A plan is a Target typed on a chart, or a column of one's own file.
- **The first page is drawn only once the uploaded files are in place**: a page name arriving early (`labelSubs`) no longer draws
  the route before `begin` (inside the Claude artifact a view was drawn before an uploaded file had replaced its block).
- **Any file as a page of its own** (the owner chose "any [spreadsheet program] as a new page"; `anyRead` in `templates/ingest.js`, `pgPick` and
  `PORTAL.shell.pages` in `shell/`, the one view `views/sheet.js`, address `#page-<id>`). On My dashboard, "A page from a file" takes
  spreadsheet, CSV, JSON or a table of any columns, shows what was read and asks for the page's name. **Fixed rules, nobody decides**: the
  table with the most cells; its header is the first of the fullest rows on top (a title line is passed); a column of figures is
  added up, unless its name says it names something (ID, number, code, year) or its figures are all years; the first column of
  dates is the month; every other column is a grouping and a filter; a column that says the same on every row is left out; a row
  counts as one ("Rows"). The page is a description handed to `PORTAL.kpiHost.page`, so it has every tool of the engine; what is
  added up comes first, a grouping with a value of its own on most rows (an ID) last. The file is kept in that browser only
  (the list in `portal.pages`, each table in IndexedDB under `page:<id>`; up to fifty), "Remove this page" takes both out. **This
  reader stands in the page alone: nothing is built from such a file, so there is no Python twin.** Not in a downloaded file.
- **A workbook with several sheets** (the owner: "what if a user uploads a spreadsheet with multiple sheets? Our solution should be able to
  handle that without any hassle, with all possible error handling"; `sheets` on `PORTAL.ingest`, `titles` in `workbook`, `pgSheets`
  in `shell/`; `tools/make-workbook.py` writes the walkthrough's test workbook). "A page from a file" reads every sheet by the same
  fixed rules as a file of one table and shows them all: the sheet's own name, what was read (rows, what is added up, what it is
  grouped by, the month column), ticked when it holds a table; an empty sheet, a sheet of figures alone or one that cannot be read
  says why and cannot be ticked; a hidden sheet is read too and named as hidden. Each ticked sheet becomes a page of its own under
  the sheet's name (changeable; two pages never share a name), as many as the browser has room for (fifty pages in all), and what
  could not be kept is said. A workbook with one sheet, or any other file, goes through the single window as before. Nobody decides
  anything beyond the ticks.
- **Matching a file's columns by hand** (`matchWin`, `portal.columns`) left the code with step BU1: only a file of a kind of the portal's own was
  ever matched so; a person's own file says what each column is in Column kinds.
- **How large an uploaded file may be** (the owner: "Is there a limit in a spreadsheet program... on how many line items? ... If there are any
  limitations please highlight"). Measured in a desktop browser: a chargeback file of 250,000 lines is read in about 7 seconds and
  one of 1,000,000 lines in about 30 (the 18 MB workbook of 38,664 lines in about 1). The readers of Chargeback and of the blocks of
  Ops KPIs set no limit of their own; **a page from a file sets none either** (step DA3p1 of the data build, 21 December 2026: the owner's "Do not set any minimal number of rows, columns, or data"; the refusal "This file has more than 200,000 rows. Choose a smaller one." is deleted from the code, and a file of 1,000,000 rows is read: the times are in `docs/reference/data.md`, "Volume and speed, measured"). What really limits
  is the device: spreadsheet itself holds 1,048,576 rows a sheet; the page works in memory (about 1 GB at 250,000 lines), so a phone or
  an old laptop gives up long before a desktop does; the browser's storage must have room for the file; a page downloaded as HTML
  carries its lines and grows with them. An older kind of workbook (.xls, .xlsb) or another program's (.ods) is refused in words: save it as .xlsx and bring it in again (step IN2, D106). When a file is too large
  for a device, the remedy is the inbox or OpsData, where the build reads it, not the browser. **Before a byte is read, every upload
  window weighs the file** (the owner chose "a message for files too large"; `heavy` and `tooBig` in `shell/`): one fixed rule
  from its size (a line about 150 bytes of text or 450 of a workbook) and the memory the browser says the device has (4 GB when it
  does not say; a page may use a third of it, a phone or tablet a sixth; about 1 KB a line, read in parts). Beyond that a window says so, with the
  remedy, and offers Cancel or "Read it anyway"; a reader that runs out of memory says so in words. A new upload window calls `heavy`.
- **A file is read in parts, in the background** (the owner chose "read large files in parts": "a very large upload is read a piece
  at a time, not refused and not freezing the tab"; the block "reading in parts" in `templates/ingest.js`, `reading` in `shell/`).
  Every upload window hands the reader the file itself (a `File`), never its bytes: `read`, `kinds[k].read`, `sheets` and `any` take
  either, and a file is read 4 MB at a time: text decoded piece by piece and cut into rows as it comes (`lines`, the same states as
  `delimited`), a workbook's sheets unpacked as a stream and read row by row (`xlsxParts`); JSON, a page's own export and an HTML table
  are read whole. **The tables are word for word those of the file read whole**, so every reader and its Python twin stay as they are:
  `tools/check-parts.mjs` (run by `tests/test_parts.py`) reads every untidy test file and 160 random texts both ways in pieces of one
  byte and up, and the walkthrough compares every untidy file read in parts with the Python adapter. **It runs in a worker** started
  from this very script (`#shell-ingest`), so the page goes on answering (measured: a pause of 16 ms at most while 250,000 lines are read);
  where a page forbids workers the same reading runs on the page (`where()` says which). Each job is a reader on the tables (`job`,
  `JOBS`); the tables of the last file are kept two minutes, so a second job on it (a match of the columns) does not read it again. A file is known by itself, never by its name. Repeated values are kept once per column.
  Measured: a million lines take about 0.3 GB read in parts (1.3 GB read whole) and about 21 seconds. **A window shows the reading**
  after half a second (`#reading`: the file, a bar in the brand colour, how much is read and what is left, "Putting the figures
  together", Cancel); Cancel stops the worker and changes nothing. A new reader is a new `job` (or `reads`), and gets all of this.
  **A page from a file keeps every row, however many** (step DA3p1: no stop on rows), and draws from all of them.
- **A workbook read in parts is the workbook read whole** (step HF5, points F342 and F406, 24 December 2026; decisions 10000 to 10004). The gravest fault found on the owner's link: lost work and wrong figures. A large workbook whose rows name no address came in with its sheet cut
  where the first 4 MB of the sheet's text end, and the app's own download is such a file. By the app alone: 250,000 rows brought in, Download
  "With its values", that download brought in: the page said 250,000 rows, the sheet held 7,330 of them (12 columns; 23,900 with three), nothing
  was said; after Edit, one cell typed and Save, the rows not in the sheet were gone, the page said 7,329 rows and a dashboard added up what was left.
  - **The cause, where it lived**: a row of a workbook may leave its number out; it then stands one after the row before it. A sheet is read a part
    at a time (`xlsxParts`, 4 MB of its text a part), and each part was read by `sheet()` as if it were the whole sheet: its first row without a
    number was counted from 0 again. Since step WB1 the sheet as it stands is laid by those numbers, so the rows of the later parts lay on the
    rows of the first. The numbering a part at a time stood since step MS1a (#985), a formula of a later part stood at a wrong cell since step MS1b,
    and the sheet itself was cut since #1096.
  - **The rule (10000)**: what the reading of one part knows of the sheet so far is handed to the next part, never begun again. A row that names no number
    stands one after the last row read, in whichever part that row was (`sheet(..., after)`: the own number of the last row read before this
    text). **No step reads a part of a file as if it were the file.**
  - **A part ends where the piece says (10001)**: what the browser hands in one go is cut at the piece's size before it is unpacked, so the checks that
    read in pieces of a few bytes end a part inside a row, a cell, a formula and a shared word of a workbook too. Before, a workbook smaller than
    what the browser hands at once was never cut by those checks at all. The reading says how far it is
    a piece at a time, and `tools/check-parts.mjs` counts the pieces by it: red where a sheet is handed over in one go again.
  - **A sheet that shows fewer rows than its source holds says so, and is never kept (10002)** (`PORTAL.sources.piled`): a record in which two rows
    of words stand at one row of its sheet (its rows of words hold fewer places than there are of them) was cut by this fault; it is told from the record
    alone. Rows that a file only writes out of their order (1, 2, 3, 5, 4, 6) each have a place of their own: that is no pile, and such a workbook opens
    and saves as any other. The source's page says it over the sheet, the rows counted as the page counts them: "Rows this sheet shows: 32,549. Rows this
    data source holds: 60,000. Its file was not read whole when it came in. Press Upload, choose the file again, then Replace the existing data: then
    every row is here." In Edit, where no Upload stands: "… so nothing typed here can be saved. Press Cancel, then Upload, choose the file again, then
    Replace the existing data." A Save, and a working out again because another source changed, are refused in words and change nothing (`pgRetype`):
    "Nothing was saved: this sheet does not show every row this data source holds, and a save would take the others out. Press Cancel, then Upload, …".
    **A newer file is not added to it**: in the window of a newer file Add stays in its place, greyed, its reason said in the window ("Add is not offered:
    this data source was not read whole when it came in. Replace its data with the file first; a file can be added after that."): the file brought in
    again and added would stand twice. Replace puts it right: the file is read anew. **Its download is never the cut sheet without a word**: "With its
    values" holds every row of words the record keeps, one under the other, and says so on its kind in the window and once it is downloaded ("… every
    row this data source holds, one under the other; its sheet shows fewer"). A source saved while it was cut holds the cut sheet alone and cannot be
    told; its earlier version, where one is kept, holds the rows. A file that itself writes one row's number twice is told too (two rows at one place),
    and Upload cannot help it: named for a step of its own.
  - **A person's own deleting of rows saves as before (10003, to review by the owner)**: the line after the Save says how many rows were deleted, and the earlier version keeps
    them. Refused is a sheet the app itself shows short, never a change a person made.
  - **What a column wears is said over every part (10004, point F406)**: a per cent first met in a column says of the plain figures before it that they are none
    (`nf`, the rows marked). Read a part at a time it said so of the rows of its own part alone. A column with a few plain figures on top, nothing under
    them, and its first per cent after the first 4 MB (with or without addresses) was then read as a column of per cents alone: 0.5 stood as 50, the
    sheet showed "50%", and a column that adds up to 5,180.995 added up to 518,099.5. Now the part that first meets a per cent marks the plain figures of
    every earlier part too (`xlsxParts`), as the whole reading does. Held by the kinds `late` of `tools/check-parts.mjs`, its book of 60,000 rows, and
    the press of F406.
  - **Held by**: `node tools/check-workbook.mjs` (made-up lists without addresses of 3.9, 4.1 and 8 MB of sheet, the last with some addresses,
    rows left empty, cells left out, formulas and a list of shared words read in parts; 30 MB with `--large`; and there and back: the app's own
    download brought in again, every cell, 30,000 rows by 12 columns, 250,000 with `--large`; F406's book too, since a plain figure shown as a per cent is a figure that differs; the check's own second reader counts rows and cells
    that name no address); `node tools/check-parts.mjs` (seventeen kinds of such books in pieces of 3 bytes to 4 MB against reading whole, and
    66,750 rows in three parts); `node tools/check-sources.mjs` (the rule `piled`); the walk's block "HF5"; the press of F342 in
    `tests/points.json`. The made-up books: `bare()` of `tools/workbooks.mjs`.
- **Fifty pages from files** (the owner chose "raise to 50"; `PG_MAX` in `shell/`): My dashboard says how many are kept, and the
  window that makes a page says which of the fifty it is and how much of the browser's storage is in use.
- **A page from a file is kept up** (the owner ticked "refresh a page's file", "join two files" and "calculated columns"; the
  windows are the shell's: `pgRefresh`, `pgColumn`, `pgLink`, `pgDrop`, `pgSave` in `shell/`; the rules are in `templates/ingest.js`,
  `PORTAL.ingest.page`; `derive` and `linked` in `views/sheet.js` apply them). The page's first line has Newer file, Add a column and
  Link a page. **Newer file**: the new file's columns are put under the keys the page's KPIs know (the same name and kind is the same
  column, whatever its place), so every KPI, tab and layout stays; what is gone and what is new is said; Replace or Add, and Add is one
  fixed rule (with a month column the file's months take the place of the same months; without one its rows are put after the others).
  **A column of the reader's own** is a description kept with the page's table (`calc`, up to twelve), never code: values put together
  under one name (the rest keeps its own name or goes under Other), a figure in bands, or a formula of two figures (or a figure and a
  number) worked out row by row; it is then a filter, a grouping or a measure like any other, made only from the file's own columns.
  **A link** (`links`, up to six) joins another page from a file on a column both have (the pair with the most values in common is
  proposed, a pair with none is refused; case and spaces do not matter): each of that page's figures and its rows become measures
  here, **each value of the column counted once**, as every measure joined on an ID is; no row is ever multiplied. The reader's columns
  and links show as chips that remove them. After such a change the page is opened afresh, because the engine knows a page's columns
  from its first drawing (`pgAgain`). **In a file of any shape a code is no figure**: letters with a number behind them (S1, PRJ-0042)
  name something, unless the letters are a currency (`A_MONEY`).
- **Connectors: a tool's web address instead of a file** (the owner chose "connectors"; `engine/pull.py`, `connectors.json`,
  `python3 -m engine pull`). A connector is a description in `connectors.json`, never code: the kind of data (the inbox's folders:
  chargeback, people, projects, chrs, run-support), a name, an https address, the format (JSON, CSV, spreadsheet), where the rows
  are in a JSON answer (`rows`) and where the address of its next part is (`next`), and how it signs in (`auth`: bearer, basic or a
  header). **A secret is never written there, only the NAME of a secret of this repository** (GitHub: Settings > Secrets and
  variables > Actions); a value in its place is refused, and no secret is printed. The refresh job runs `pull` instead of `inbox`:
  what a connector brings is saved in `pulled/` (never committed) and read by **the same reader as an uploaded file**, so every
  rule of the adapters holds; a kind without a connector is read from OpsData or the inbox as before, and a kind with one is
  **replaced** by what it brought. An address that cannot be reached, a sign-in refused, an answer that is no table: the job fails
  with a message that says why and changes nothing. Only https (plain http for this computer's own test server), and a next part
  on another host is refused. `connectors.json` lists none until the owner names a tool: do not invent one. A tool that cannot be
  asked with one address and a key (a sign-in in steps, a query to post) gets an adapter of its own beside `pull.py`.

## A source watches a folder (plan step U12)
- **The owner (13 December 2026, observation 101)**: "I want the user to have a capability where the user can store a file, and the
  application should be able to pick from it. It could be a local computer folder, or it could be from [a cloud drive]... I don't want to
  overcomplicate with MCPs, connectors, and stuff"; chosen "Watched folder first, drive sign-in later"; "Let's give some kind of
  notification that a new file has been added, and the user confirms it, and that file is processed. Also, a capability where the user can
  auto-put it on autopilot, where any file loaded into that folder is automatically uploaded and updated"; for "The person who linked it";
  and "Accessing my [drive] should be like accessing via user of this computer, not as an app".
- **What it is**: "Watch a folder" stands beside "Newer file" on a dashboard from a file and in Your data sources; once linked it reads
  "Watching <folder>" and opens one menu (`.mn`): the line of the watch, Check now, Autopilot (a switch), Stop watching. No new screen. The
  folder is chosen once with the browser's own folder access (Chrome and Edge on a computer), kept with this browser: the folder's handle
  in a small store of its own (`portal-watch`, never in a backup), the watch as values under `portal.watch` (a name of `LOCAL`). Replace or
  Add is the source's own rule, asked once in the window that links the folder ("When a newer file arrives"), never a second time.
- **As the computer's user, never as an app**: the page reads the folder a cloud drive's own program keeps on the disk (a team's shared
  library synced to the computer too), with the rights of the person signed in to the computer: no app registered, no sign-in window, no
  organization's approval. The window says so. Where a browser cannot open a folder (Safari, Firefox, a phone or tablet) or an organization
  switched it off, the window says so and offers the Upload that exists (Newer file), whose file window reaches the same folder.
- **When it looks**: when the app opens and on Check now. The newest readable file saved after what the source last took in, read by the
  source's own reader (`IN.sheets`, `IN.page.align`, `IN.page.add`) as Newer file reads it; the same file (its name, when saved and size)
  never twice; a file being written, a lock file or a hidden one never taken.
- **Told and confirmed, or autopilot**: a newer file is told in a notice at the foot of the page (its name, when it was saved, its rows and
  months, what it would do; Use it, Not now, Use it and switch on autopilot); left with Not now, it waits in the source's menu and is said in its watch line, and it is told again
  at the next look (since step CL7; the bar's Needs attention, where it waited, is out of the code). With Autopilot on for that source it is used at once and told, with one Undo (the
  file undone is not picked up again; Newer file still takes it by hand).
- **What changes nothing, and says why**: a file that cannot be read (said once, not again); the newest file kept online only ("keep the
  folder on this device"); a drive's own document type, which is a shortcut in the folder, not a file ("save a spreadsheet file or a CSV
  there"); a file this reader does not read.
- **The record**: each pick-up is a line of the activity trail (found, used, picked up by autopilot, undone, could not use); Your data sources
  says a line a source: "Watching <folder> · Autopilot on/off · Last picked up: <file>, <when>".
- **The rules are values** in `templates/watch.js` (`PORTAL.watch`: `pick`, `span`, `saved`, `how`, `tell`, `used`, `undone`, `line`,
  `nothing`, `said`, `offer`, `sound`), naming no screen; `tools/check-watch.mjs` run by `tests/test_watch.py`. The browser's folder access
  and the reading are the shell's part `shell/watched.js`. The walkthrough block "A source watches a folder (plan step U12" stands in for
  the folder access with a folder held in the page.

## Choose from my drive (plan step U13)
The owner (13 December 2026, observation 101): "Is it too complex to give access to the [drive] app if the folder is not available on
the computer? ... As a user, I have a [mail] account. I should be able to give access to my [drive]." Answered: for the user it is the
drive's own sign-in window and a pick; for the owner one registration of the app with each maker. And, on a computer: "this app is
accessing [the drive], not as an app but as a computer" — that is the watched folder (U12); U13 only where no folder is on the device.
- **Only where no folder can be watched**: a phone or tablet, a browser that cannot open a folder, an organization that switched folder
  access off. On a computer whose browser can open a folder, "Watch a folder" stands and "Choose from my drive" is never offered in its
  place. The same button beside Newer file (a dashboard from a file, Your data sources) reads "Choose from my drive" there.
- **Its window**: the drive (a row of buttons when there are several), Replace or Add once ("When it is saved again"), a work or school
  account told before it starts that its organization may have to approve Madav once, and what the narrow permission allows; "Sign in
  and choose", "Upload the file", Cancel. The drive's own sign-in window and picker open; the file chosen is read in this browser.
- **The narrow permission, verified from the makers' documentation (14 December 2026)**: the first drive's `drive.file` scope covers
  only the files a person picks or the app made; a folder picked does not give its files (forum reports and the scope's own wording; no
  page of the maker says otherwise), and listing a folder's newer files needs `drive.readonly`, a restricted scope the maker reviews.
  The second drive's picker works on the user's delegated rights; its consumer scope is `OneDrive.ReadOnly`, a work drive's the file
  host's `.default`, the file read with `Files.Read` / `Files.Read.All` (delegated; no administrator's consent by default, but an
  organization's consent settings may require one: users may consent only to verified publishers' apps and low-impact permissions).
  So **only the files chosen are followed**: the file is looked at again when the app opens and on Check now; saved again in the drive
  (a later saved time) it is told and confirmed, or used by autopilot with one Undo, as U12's. A new file saved beside it is not seen;
  the window says so. A drive's own spreadsheet is read as a spreadsheet file (exported); another of its own documents is said.
- **The same notice, confirm and autopilot as U12**: the file chosen is handed to `PORTAL.watch.pick`, `tell`, `used` through the
  shell's `wtFrom`; never a second set. The source keeps `via` { drive, file id, where it stands, name } in `portal.watch` and says
  "Following <drive>: <file>". The sign-in is kept for the visit in memory only, never stored; on a new visit the opening's look says
  so in the notice at the foot and in the source's watch line ("The drive asks you to sign in again"), and Sign in looks.
- **The company's drives** are `drives` in the company's settings: a name, a way (`picker`, `graph`) and public app ids alone (`client`,
  `key`, `project`, `tenant`, `site`), each kept by its shape; no secret is ever kept (any other field dropped, a value of a secret's shape
  refused), nothing asked in a chat. Ids left empty: the button says it is not set up for this company and how an administrator sets it
  up, with Upload. The steps for the owner: `docs/company-settings.md`, "Choose from my drive: setting up a drive".
- **The rules are values** in `templates/drive.js` (`PORTAL.drive`: `settings`, `offer`, `files`, `link`, `again`, `fail`), naming no
  screen; `tools/check-drive.mjs` run by `tests/test_drive.py`, which also holds `engine/company.py` `drives` to the same rule. The
  drive's windows and the reading are the shell's part `shell/drive.js` (`PORTAL.shell.drive.ways`, one seam per way); the walkthrough
  block "Choose from my drive (plan step U13" stands in for them. It works at the app's web address; inside the Claude artifact the
  makers' scripts and windows cannot load.

## Your data sources, a place to act on data; a folder linked to any dashboard (plan step U17)
The owner (14 December 2026, observation 125, on "The portal's own" with "Open its page"): "Why do I have these options in Data Sources
when I can go to those pages directly from homepage tiles? Isn't it a duplicate? What is the objective of having them in Data Sources?"
Chosen: **"A place to act on data"**. And (observation 127): "This is an important option for the dashboard. This option to upload a file
cannot be for a dashboard that consists of KPIs from multiple dashboards." Proposed and chosen ("Yes, build it this way"): **a folder or
an upload belongs to a source (a data file), never to a collection of tiles.**
- **Each source keeps its line and gets its actions** in Your data sources: its file, its rows and
  when it was loaded; Newer file (Replace or Add, the Upload's own window and reader); Watch a folder, or Choose from my drive where no
  folder can be watched, or the folder it watches (its menu: Check now, Autopilot, Stop watching); and **the pages that use it, each a link**. "Open its page" alone is no action of a source any more: the page is reached by its link.
- **Every source can watch a folder**: U12's `PORTAL.watch` and U13's `PORTAL.drive` as they are (the portal's own under `k-<source>`, with the notice
  carried over an opening afresh, left the code with step BU1; a watch kept for one is dropped as it is read).
- **Every dashboard with a source of its own has Watch a folder (or Choose from my drive, or the folder it watches) beside its Upload**:
  a dashboard from one's file (U12's own button beside Newer file; until step CL8 also Chargeback, Projects, People and each block of Ops KPIs); the top bar's Upload stays its Newer file (no new icon).
  (Since step DA3c4b no page or dashboard has Watch a folder, Choose from my drive or an Upload beside its title: they stand on the source's page; the page's title row holds Open in Data Factory.)
- **A dashboard of tiles sent from other dashboards has no upload**: it says "Figures from: …" (in About this data since step FX21) with each source a link to its line in
  Your data sources, where it is kept up to date (My dashboard until U18 makes Send to… reach any dashboard). **A mixed one acts on its
  own file only** and says "Also figures from: …".
- **The rules are values** in `templates/sources.js` (`PORTAL.sources`: `of`, `acts`, `line`, `when`), naming no
  screen; `tools/check-sources.mjs` run by `tests/test_sources.py`. The shell asks them (`shell/documents.js` `srcOpen`, `srcHere` as
  `PORTAL.shell.pages.here`); the walkthrough block "Your data sources, a place to act on
  data" checks the page.

## A blank figure is no value (plan step NF1)
- **The owner (15 December 2026, observation 150)**: "an average leaves empty cells out (never counted as zero)". A file's reader
  (`anyRead` in `templates/ingest.js`) kept an empty cell of a figure column as 0, so every average counted it. Since NF1 an empty
  cell, or a text that is no number, is kept as `null`; so is a figure missing from a newer file or from figures changed in the grid
  (`IN.page.align`). Every sum adds nothing for it; an average and its count of values leave it out (`PORTAL.figures`, the KPI
  engine); the grid of Edit the figures shows it empty; Bring your figures says "held no number: no value, never 0". The Python readers
  (`engine/ingest/`) have no such general reader and are unchanged.

## Keep my work in my drive (step DS1)
The owner (15 December 2026, observation 154): "Maybe the simplest first build would be to give the application capability to back up to
Google Drive, OneDrive, or any of these data storage systems, and auto-save every 5 minutes. Next time, when I open this application on the
phone, I should be able to connect to that Google Drive and continue from there." Then, after the list of what the build gives: "Perfect,
let's proceed." Only the first drive (its ids in the company's settings since step DR).
- **Choose from my drive beside Watch a folder on a computer too**: where a folder can be watched and a drive is set up, "Choose from my
  drive" stands beside "Watch a folder" (a dashboard from a file, beside its Upload, and Your data sources); Watch a folder stays as it is
  and the drive is still never offered in its place. Its window and rules are U13's (`PORTAL.drive.offer` gives `beside` and `side`; the
  shell's `wtSide`). Where no folder can be watched nothing changed.
  It looks exactly as Watch a folder beside it, wherever it stands (the owner, 15 December 2026, on the first try: a huge cloud and the
  label on three lines on the page's top line): the same drawing of its icon at the same size, the same height, its label on one line;
  the walkthrough block "Keep my work in my drive" measures it on the top line, a dashboard from a file and Your data sources.
  **Beside the page's Upload, icons alone** (the owner, 15 December 2026: "Change that tile from icon with text, just showing the icon.
  With mouse over, show the text. Both: Watch folder: show the folder icon. Choose from my drive: show cloud icon."): on the page's top
  line the pair (or the one of them a browser offers) is two icon buttons exactly as the bar's (its size, an 18 px icon, its corner,
  border and colours, no shadow), their words their hover name (the browser's own, as every icon button of the app) and their name for
  a screen reader, in French and Spanish too; a source being watched keeps its accent edge. Your data sources and a dashboard from a
  file's own line keep the icon with its words.
  (Since step DA3c4b the pair beside a page's Upload and `wtSide` are deleted; Drive stands beside Folder on the data source's page.)
- **One sign-in**: the drive's calls of Keep my work in my drive use U13's sign-in for the narrow permission (`drive.file`: only the files
  the app makes or the person picks); the sign-in stays in memory for the visit, never in storage or in a file. The drive's file calls are
  one seam, `PORTAL.shell.drive.ways.picker.keep` (find or make the app's folder, list it, make, update, read, remove).
- **Every file comes through the one Bring in window (plan step OL6, step OL-4; decisions 2574, 2575, 2582)**. The owner (observation
  250): "uploading a file (be it slides, be it dashboard), connecting to a folder, and connecting to Drive: all of these functionalities
  have to be the same." The Upload of a source of the portal's own (`pickOther`), Bring your figures (`brOpen`'s `pickFile`),
  Newer file (`pgRefresh`), Watch a folder (`wtStart`) and Choose from my drive (`drStart`) open the one window (`PORTAL.bringin`,
  `templates/bringin.js`) through `srcBring(id, way, accept, take)`: the same window for a source on the way asked (Upload a file, A
  folder, A drive), with the source's name and Replace or Add (`keep`); the folder chosen there is handed to `wtChosen`, the drive to
  `drChoose`, and U12's and U13's rules go on as before (the notice, confirm, autopilot, Undo, Check now, Stop). Their own windows
  ("Watch a folder for …", "Choose from my drive for …", "This browser cannot watch a folder") are deleted with their words; where a
  browser cannot open a folder the window's way A folder says why (U12's own words, `PORTAL.watch.offer`), where no drive is set up
  the way A drive says so (`PORTAL.drive.offer`), and Upload a file stands beside them. A folder's entries are listed by the component
  (`PORTAL.bringin.list`). A dashboard made in Bring your figures from a folder's or a drive's file stays connected to it at once
  (`srcConnect`: watched with Replace, autopilot off). A drive's picker asked for a thing that is not a source's figures shows every
  file (`pick(d, tok, accept)`); the window's own rule says what fits.
- **A source's Upload, Folder and Drive act at once (step CS1; the owner's observations 395 and 398: "Keep it simple: fewer clicks for the
  user", "All of this has to be a single engine behind it")**. `srcBring` calls the one engine's `PORTAL.bringin.go(way, …)`: Upload opens
  the device's file chooser, Folder its folder chooser (handed to `wtChosen`), Drive the drive's sign-in and its picker (`drChoose`), with
  no window between, in Your data sources, beside a page's Upload and on a dashboard's own tools alike. Replace or Add, asked in the window
  before, is the source's card's: "When a newer file arrives" or "When it is saved again", the one rail Replace the data · Add to the data,
  shown once the source is connected, starting on Replace (`wtRule`, `PORTAL.shell.watch.rule`; the watch's own `rule`). Folder stays in
  its place everywhere, greyed where no folder can be watched, U12's words on hover and on a tap ("Chrome and Edge on a computer can watch
  a folder."); Drive stands beside it where a drive is set up, or, greyed with the drive's words, where no folder can be watched
  (`wtWays`). The window's long explanations (a cloud drive's folder read as the computer's user, the browser asking once a visit, a work
  account's approval, only the files chosen read) are the Help's entries Bring a file in and Choose a newer file from your drive.

## Upload, Folder, Drive (step BG1, bug 1; observation 285)
- The owner (16 December 2026, a screenshot of Your data sources, a red box round the Budget source's three buttons "Newer file", "Watch a
  folder", "Choose from my drive"): "Rename them as Upload, Folder, Drive." So a source's three ways read **Upload**, **Folder** and
  **Drive** wherever they stand: every source's row in Your data sources (yours and the portal's own), the pair beside a page's Upload
  (its hover name and its name for a screen reader), a dashboard's own tools (since PT1), the one Bring in window's three ways (OL-4's
  "Upload a file", "A folder", "A drive" before) and the manual's steps; in French Importer, Dossier, Stockage, in Spanish Subir, Carpeta,
  Unidad. A sentence that names one of them uses the same word ("Upload the file instead with Upload: …", "Choose it again with
  Folder."); a drive not set up says the Bring in window's own sentence ("A drive is not set up for this company. …"). The state of a
  watched source still names its folder ("Watching …", "Following …"); Admin Control's rows keep their capability names (Upload a file,
  Connect a folder, Connect a drive) and Bring your figures its own Upload a file, Paste, Type in. The old words and their translations
  are deleted.
  (Since step DA3c4b there is no pair beside a page's Upload; the three stand on a data source's page and its tile's three dots.)

## The inbox trusts no uploaded folder (plan step PF0, 18 December 2026; the deep review's S1, S4 and S7)
The files of the data repository are written by people who must never reach the code (the owner: "I don't want to give access to code
to anyone"). The review proved that a data folder laid out as a repository of its own made the refresh job start a program.
- **Which file is newest is asked of the enclosing checkout, by name.** `engine/inbox.py` `_checkout` says which checkout a file
  belongs to (the data repository in `opsdata/`, else this repository) and `_when` asks that one with its own `.git` and its own folder
  named on the command, from the checkout's folder: git never looks for a repository in the folder a file was uploaded to, so nothing
  that folder holds is taken as git's settings.
- **A folder that carries git's own files is refused** (a `.git`; a `HEAD` beside a `config`, `objects` or `refs`): everything stops
  with the words of `Refused`, the data and the pages stay as they were. A link to a file elsewhere is no data file.
- **An uploaded page is read and never published.** The inbox and the connectors call the chargeback reader with `detail=False`: the
  rows are read as before, the page is not copied into `site/`. Only the command run by hand
  (`python3 -m engine ingest chargeback <export>`) keeps a source page as `site/chargeback-detail.html`.
- **The refresh job** (`.github/workflows/refresh-data.yml`): no checkout leaves its token on disk; the data repository's token is
  handed to the step that fetches it; the job's own token to the step that publishes, as a header of the one push; a connector's
  secret is named on the step that asks the connectors, one line a secret, never all of them together. The step that reads the
  uploaded files holds no token of either repository. `tests/test_inbox.py` holds all of it.

## The jobs' secrets and the readers' limits (step SEC, 19 December 2026; the deep review's S7, S12.8, S12.11)
- **Each step is handed its own secrets by name** (S7): the email job its two mail secrets, the sign-in job its token on the dry run and
  the apply alone and the job's own token on the one push as a header; no checkout leaves its token on disk; the engine reads no bundle
  of every secret (`REPORT_SECRETS`, `CONNECTOR_SECRETS` are gone), so a change to `report.json` or `connectors.json` alone can send
  out only a secret the job already names on that step. `tests/test_sec.py` holds every workflow.
- **A connector keeps to its address and its size** (S12.11): a redirect is followed only to the same host, scheme and port; an answer
  over 200 MB is refused in words; a workbook that says it unpacks to more than 1.5 GB is refused before it is unpacked.
- **A photo named by data stays in its folder** (S12.8): the leadership page's photos are read from `assets/people/` alone.

## What the browser kept follows a new version of the artifact (step BX7, 20 December 2026; observation 432)
The owner: "What happened to dashboards? They just vanished from my homepage." and "I think dashboards do not exist."
- **The cause**: a record of the browser's database (a dashboard's figures `page:<id>`, a data set such as `budget`, a design theme's
  files `theme:<id>`) is kept under its kind and the page's address (`keyOf`: `<kind>|<location.pathname>`), while the browser's small
  store (the list of dashboards `portal.pages`, the presentations, the folders, `portal.example`) is kept per origin. Inside the Claude
  artifact every published version opens at an address of its own on the same origin, so a new version found the list of dashboards and
  no figures for any of them: the home lists a dashboard only when its figures are read (`PORTAL.shell.pages.list`), so every one
  vanished, while the presentations stayed; the example, given once per browser, was not given again.
- **The rule (step FX3, 21 December 2026, decision 5380; before it the newest copy was carried to each new address and every other
  address's copy deleted unread)**: inside the Claude artifact (`window.claude.use`) every record is kept in one place for the origin, as
  the browser's small store is: the key is `<kind>|artifact` (`TAIL` in `templates/ingest.js`), whatever the version's address. As the
  database opens, a kind whose newest copy (its `when`) stands under an address (kept by the app before FX3, or by a tab of an older
  version still open) is moved to that place, its parts with it (`follow`). An older copy under an address is left where it is, never
  deleted unread; only the person's own removal (`forget`) or a backup restored reaches it, so that what is removed never comes back. At a
  web address or in a file each address keeps its own records, as before.
- **Why not by the artifact's name**: no rule tells one artifact's address from another's (the runtime does not say), so none is
  guessed. The platform gives every artifact an origin of its own; should two ever share one, their records and their lists of
  dashboards are one, and neither deletes the other's.
- **Never drawn before it is read (decision 5382)**: the band the person made (its colour, words and pictures: the record of the kind
  `hero`) reached every new version, and the home was drawn without it: a second and a half after the start the app began as soon as the
  dashboards were read, and at a new version's first opening every record moves, so the band was read too late and its default stood until
  the page was opened again; the band changed then was kept without the rest of it. The app now waits for the band and the default theme
  as it does for the dashboards (`begin`, `templates/shell/shared.js`), and a band read later still is drawn when it comes (`heroIn`).
- **What it cannot do**: two links are two artifacts, each with a store of its own in the browser: what is changed at one is not at the
  other. Settings > Back up at one and Restore at the other carries it.
- **Nothing was lost**: the figures stood under the earlier version's address; the first open of a version with this rule carries them,
  and every dashboard comes back on the home with its figures, its folder and its tiles.
- Held by the walkthrough blocks "FX3: a new version of the artifact never puts anything back" (two artifacts, their versions, an older
  tab, a removal, a backup, every kind of thing a person changes) and "BX7: what the browser kept follows a new version of the artifact", which also holds that a folder of
  one's own, opened after the page is opened again, shows no wide card of itself (observation 405).

## Days written with a month's name are never read as figures (step IN1, 23 December 2026; decisions 9534 and 9535)
- **The fault**: `number` took the letters out of the middle of a cell and joined the digits on both sides, so under "From", "Valid to"
  or "Eta" the day "1 Jan 2026" was the figure 12026, added up; under "Order date" the same words were a month.
- **The rule**: a cell is a figure only where its digits stand together. Letters between two groups of digits make it no figure
  ("1 Jan 2026", "12 of 30", "3 to 5", "2025 Q1", "2h30"); so does, in a cell that holds a word, a space that parts no thousands
  ("Week 3 2026"). A currency, a sign, a unit or a word before or after one figure stays read as before ("EUR 1 200,50",
  "12 pcs", "1.5e3", "(300)", "1 234").
- **A month's own name beside one figure** ("1 Jan", "Feb 2", "3. März", "Jan 2026") makes it no figure either: whole names and the usual
  abbreviations in English, French and German alone (`NAMES`), so "12 marks", "5 decks" and "3 junctions" stay figures. With no year
  such a column groups; "Jan 26" may be a day or a year, so under a heading that names no date it groups by its words (`SHORT`).
- **The month first**: "Jan 5, 2026" and "January 5 2026" are read as their month (`P_NAME_D_Y`), in both readers.
- **So** a column of days is the month, or a second date that groups by its months, whatever its heading; one whose words hold two
  numbers groups. Such a cell does not say either how its column writes decimals (`european`).
- **Both readers**: `BROKEN`, `APART` and `DAYED` in `parts` (`templates/ingest.js`) and `_parts` (`engine/ingest/table.py`), changed together. Both
  are given the same cells, `tests/days.json`, by `tools/check-days.mjs` and `tests/test_days.py`.
- **What was brought in before stays as it is kept.** The next file brought to such a source, or its typed words saved again, reads the
  column rightly: its kind is another one, so it gets a new key, the window says "No longer in the file: From. A KPI that uses it says so
  in its tile." and "New in this file: From.", and a chart of the reader's own that added it up says "Its measure is not in this data."; a dashboard
  nobody arranged proposes its charts anew, without it and now by month. With Add the old
  figure stays in the rows that were there and is empty in the new ones.
- **A workbook's sheets as its own list has them (step MS1a, decision 9627)**: `listed` (`templates/ingest.js`, for the whole reader and
  the one that reads in parts alike) puts the tables in the workbook's own order (`xl/workbook.xml`), never the order of their files'
  numbers; a sheet of charts alone (`xl/chartsheets/`) is listed in its place and says "This sheet holds charts alone: there is no
  table to read."; the hidden rows that hold a cell and the hidden columns inside the table are read as any other and counted (`hid`:
  { rows, cols }), so the window can say so. The job `sheets` takes `map.by` ({ the sheet's name: { kinds } }): each sheet read with
  its own tab's choices (decision 9626).
- **What a sheet holds beside its cells (step MS1a, decision 9627; the owner, 23 December 2026: "a data source holds data alone, never a
  pivot or a chart")**: `beside(names, has, text)` (`templates/ingest.js`, for the whole reader and its streamed twin alike) reads each
  sheet's relations: its pivot tables, each with the cells it stands on (the fields over it too) and where its rows come from (a sheet
  of the file, or outside it), and how many charts are drawn on it. `listed` gives them as `pivot` and `drawn`: a pivot table alone on
  its sheet is `{ alone, from, inside }` (its values stay, the fields over it are emptied); pivot tables beside a table are
  `{ beside: n }` and their cells are emptied there, found by the rows' own numbers (`sheet(xml, shared, num)` keeps them as `no` for
  such a sheet alone, since a file leaves empty rows out), so the table is read as the same sheet without them. The job `sheets` hands
  both on with each sheet (`pivot`, `drawn`); for a file of one sheet they stand in `notes.beside`. Nothing of a chart or of a pivot
  table's description is read.

## A file's dates come in with their days (step IN2, part A, 24 December 2026; decisions 9784 to 9786)

The deep dive's point D1: "An order file with 2026-02-15: the cell and the field over it say "Feb 2026"; the day is gone from the sheet, the filter (months only) and the download." And a workbook's day under a heading that
does not say Date was the figure 46,068, added up. The owner: "HTML first ... My objective is to keep the user locked into Madav Studio"; "I don't want to overcomplicate our studio": one way of keeping a day, no second store
of values beside the rows.

- **A workbook's number formats (decision 9784).** In a workbook a day is a number, and its number format alone says so. `formats(styles, book)` reads them once a file: the workbook's own (`numFmts`), the ones every workbook
  knows by number (14 to 22, 45 to 47), those of the reader's own country (27 to 36, 50 to 58); `formatKind(code)` says what a form shows: a day, a day with its hour, a month, a year, an hour, a duration, leading noughts, or
  nothing. `formatted` says the figure so: "2026-02-15", "2026-02-15 14:30", "2026-03", 2026, "00012"; a book that counts its days from 1904 lands on the same day; what is no day of 1900 to 2100 stays the figure. From there
  every rule reads the words it always read. An hour alone and a duration stay figures, kept to nine places so no minute is lost (`tm`: how many cells of a column are such). The whole reader, the one in parts and the twin
  in Python say the same (`tools/check-parts.mjs`). Money, per cents and other forms are part B's.
- **The day in the row (decision 9785).** `dayOf` reads the day of a cell in every form `month` reads. `data.said` names the columns that have one, the month's and any second date's, and each row holds them after its columns,
  in that order: `row[data.cols.length + i]`, a day's number as a spreadsheet counts it, its hour the part of a day after it; in the month's own column words that are no day ("soon"), which have no month; null where the
  month says all. It is in no column of the record, so what groups, draws, counts, checks and downloads a dashboard meets the month as before; a page downloaded as HTML holds no day at all (`templates/filecut.js` takes the
  columns it names). Whoever builds rows carries the tail: `pgPack` for a newer file, rows added to the end and a changed kind; `PORTAL.sources.derive`, whose own columns stand before it. It is read through `saidAt` and
  `dayWords` alone. A list whose dates are all the first of a month, or are written as months, has none: nobody is shown a day the file never held. A column called a date where more than half of what is written is a day is
  dates, whatever words stand among them.
- **What a cell says is the day (decision 9785)**: "15 Feb 2026", "15 Feb 2026 14:30", for everyone, as data: in the sheet, in Edit, after Save, in the download (a real day of the file, with a day's form), and to a formula of
  another source (`columnOf`). A check that looks for a value twice asks the day.
- **The filter (decision 9786)**: From and To, and under them the months, each with its days (`PORTAL.grid.dated`; a typed sheet: `daysIn` of `templates/cells.js`). A month ticked is kept as the month ("2026-02") and lets every
  day of it through, those of a newer file too; a day lets its hours through; one day let go of a month ticked whole leaves the others; all of them ticked are the month again. The one list to tick (`PORTAL.ticks`) shows values
  under a value: open where all are few (31), else by the arrow or Right and Left, or where the search meets one.
- **A source kept before opens as it was**; its next file brings the days, and the window of the newer file says so once ("Its dates come with their days now; charts still count by month.").
- **Volume**: 250,000 rows with a day each: the kept record 26.9 to 29.1 MB as text, read in 112 ms against 103; in the browser the page opens in about 160 ms against 130, the filter in 23 against 19.
- **Checks**: `tools/check-parts.mjs`, `tools/check-sources.mjs` (4v), `tools/check-grid.mjs`, `tools/check-ticks.mjs`, `tools/check-cells.mjs`; the point D1 (`node tools/points.js D1`); the walk's block "IN2: a file's dates come
  in with their days".

## A file's order, its money, its per cents and its hours (step IN2, part B, 24 December 2026; decisions 9797 to 9799)

The deep dive's points D4 and D6: "Order, Region, Product, Date, Units, Price, Sales, Channel came in as Order, Region, Product, Channel, Date, Units"; "$10.50 came in as 10.5 with no sign; 25% came in as 25. The same typed in the
sheet keeps its sign and is 0.25."

- **The order (decision 9797).** `data.cols` holds the columns as the file has them, from left to right; which are groupings, which is the month and which are figures is said by `dims`, `month`, `sums` and `avg` alone. A newer
  file brings its own order (`pgAlign`), and a column whose kind is changed stays in its place (`pgRekind`). The sheet, Edit, what is saved and every download follow it.
- **The form (decision 9797).** `data.forms` says how the file writes a column of figures: money with its sign and decimals, per cents, an hour (`dur`). It is the form the panel's card Number sets, never a second one. A text file
  says it by the signs typed beside the figures (`signIn`), a workbook by its number formats (`figureKind`, `figureOf`; `rows.nf`). Money takes the most decimals met; per cents of one length keep it, of several each stands as typed
  (25%, 7.5%). A column whose every figure is an hour in the workbook is written 14:30, with its seconds where a cell has some; a figure keeps all its digits, so no minute is lost.
- **The decimals a workbook shows**: "0.00" and "#,##0" are the form Number with its decimals, its thousands apart or not; words beside a figure (`0.0" days"`), fractions, powers of ten and leading noughts are none of these forms.
- **The record keeps plain figures**: 10.5, 25 for 25% (averaged, as a per cent typed in a sheet), 0.604166666666667 for 14:30. So a workbook's 0.25 written as 25% is 25 now, where it was 0.25 added up. A formula reads the cell: 25% is a
  quarter, in the sheet and from another source (`columnOf`).
- **What the form does not say stays in its cell (decision 9798)**: with two currencies in one column each cell has its own sign and the total none; words in a column of figures ("n/a", "late") stand where the file had them, count
  nothing, and go into the download. They are kept as a date's day is (`data.said`), and a column of figures that has some is a column of figures still, never one of dates.
- **A form chosen by hand wins (decision 9799)**: `formOf` asks the look first (what the column wears, `look.wear`, step OE1), then the sheet's own forms, then the file's; `pgForms` carries what was chosen over to a newer file. A save keeps a form in the look only where it is another than the file's: a column made bold leaves its sign to each new file. "As typed" chosen over a file's sign is kept as that (`PORTAL.sources.TYPED`).
- **The total row and the line of totals** wear the money's form; a column of per cents has no sum. **A workbook downloaded** writes each form as its number format and brings the same in again.
- **Every digit (point D90).** The reader cut each figure to four decimals: 18.256674107 came in as 18.2567, and a total of 63,578 rows was two cents off. A figure keeps the fifteen digits a file can give it (`entire`); how many of them show is its form's.
- **Every word (point D91).** "-", "N/A" and an error of a workbook came in empty, and words of more than 120 letters were cut. A cell says what the file says. For a chart, a filter and what is added up nothing changes: such a cell is "Not given" or no figure,
  a long text is grouped by its first 120 letters; the column's card counts the words in a column of figures. They stand in the row, after its columns, beside the days: `data.said` names the columns, `data.told` those of them that are groupings, and a
  column with nothing more to say has no place there. So a list's sheet is written from its rows with nothing kept twice (the coordinator, 24 December 2026). A cell of a data source's sheet holds 32,767 letters, as a workbook's
  does; a table on a slide keeps its 120.
- **What the 38 untidy files say**: read before and after, the same figures under the same names, but for four workbooks made for this step (days, codes, hours and per cents that only their format tells); else the order, the forms and what cells say.
- **Volume**: 250,000 rows open in about 190 ms against 150 (the browser reading the kept rows); what is kept takes 4.3 MB against 3.4 in one list of the test and 2.2 against 2.4 in the other: how well the rows pack follows their order.
- **Known limits.** The search of the view looks through the first 120 letters of a long text. A line break in a cell is a space once the sheet is saved (step XH2). A per cent of a checked column is compared as 25, not 0.25.
- **Checks**: `tools/check-parts.mjs` (money and per cents from a text file and a workbook, the hour), the points D4, D6, D69, D90 and D91 (`node tools/points.js D4`), the walk's block "IN2b: a file's columns in its own order".

- **A cell's formula is read beside its last figure (step MS1b, decision 9804)**: `sheet(xml, shared, num)` of `templates/ingest.js`
- **The workbook round a sheet is read too (step WB1b, decisions 9948 and 9950)**: the workbook's names (`bookNames(wb)`: `{ all, at }`, the workbook's own and a sheet's alone; the file's own such as print areas, hidden ones, one that points nowhere and one longer than 500 letters are none) ride on `sheetNames`' answer beside the list (`defined`, never one of its sheets); the tables a file names are read from each sheet's relations (`beside`: `named(part)` gives name, first and last row, first column, its columns' names, its rows of headings and of totals; one whose columns do not fit its cells is none) and ride on what `beside` answers (`tabled`). `listed` gives each sheet its names (`defined`) and the workbook's tables with their sheets' names (`tabled`); the job `sheets` hands them with every sheet as `notes.book` ({ names, tables, sheets: the sheets' names in the workbook's order }), which `pgFormulasAll` takes and deletes. The reader names no function and asks the formula rules nothing: what a name or a table means in a formula is `PORTAL.formula.come`'s (`docs/reference/data-formula.md`).
  gives, beside the rows, `fx`: [[the row's place in the list, the column, the formula's text | null, a shared formula's number | null,
  1 for an array over several cells]]; a shared formula's first cell holds the text, the others none. Where a sheet holds a formula
  every row keeps its own number in the sheet (`no`), since a reference names a row by it; the reader in parts keeps it for every
  piece (a piece cannot know whether a later one holds a formula) and joins the pieces' lists by the rows' places. `listed` drops the
  formulas of cells it empties under a pivot table. `anyRead` hands the list on as `notes.fm` ({ list: by the sheet's own rows, rows:
  the sheet's row of the headings and of each kept row, cols: the sheet's column of each column of the table }), never for a file whose
  months are written across the columns. Nothing of a formula is understood here: what it becomes is `PORTAL.formula.come`'s to say
  (`docs/reference/data-formula.md`). The Python twin keeps no formula and reads none.

## Earlier versions of a data source (step VS1, decisions 9866 to 9872)

The owner, 23 December 2026 (step 2 of the ten): "One press on Back loses an hour of typing, and yesterday's version is gone after Save"
was what the deep dive found; "Build the ten steps". And on 24 December: "The stability is key for the success of [Madav] Studio".

- **What a person has**: Earlier versions, a clock among the tools of a data source's page and a line in its tile's three dots. One window:
  the days, their versions with the time and what changed, the one pressed beside them as the sheet it was, read. Bring back makes it the
  source again with its looks and formulas; what draws on it follows; the one left behind joins the list; the message has Undo.
- **9866, what a version is**: the record as it stood until a save took its place. The record in use carries what made it (`made` in its
  head: `{ at, k, ... }`, values, put into words by `PORTAL.versions.said`), so each line says the save that made that state.
- **9867, which saves**: those with words for the activity trail, a newer file (by hand, a folder, a drive), Bring back and an Undo (`what`
  null). A look's width alone (`pgLook`) and formulas worked out again because another source changed (`far`) make none (those after a mend of the formulas do since step DW1, decision 10126); nor does a save that
  changed nothing (`bare`). What the example brings has none until the reader saves in it: it is theirs then, its own state first.
- **9868, a large source is not kept twice**: each part in the store has a name, given once (`data.rows.names` of the head, `cuts` their
  sizes). A save compares old and new parts by content, writes those that differ under new names, and hands the ones they replace to the
  versions that still name them (`was:page:<id>#<name>`). No chain: any version goes without another being touched. Parts may differ in size
  (`recut`), so a row put in at the top changes one part. Counted at 250,000 rows by 12 columns: one cell changed writes one part, a head and
  the part handed over, and reads none. A cell of an edited sheet stands in two lists (the rows and the words): one part in each. **The
  limit**: a new name in a grouping that comes first in the file renumbers that grouping, so the rows' parts are all new then; the words are
  still shared. The old part is compared from this page's memory where it is what the store holds (the mark `rows.v`), else read.
- **9869, how many**: every one that stood today or yesterday, then the last of each day, for 30 days counted from the day it was left: what
  was made a year ago and written over today is there tomorrow. Thinned at each save and as the list opens.
- **9870, several tabs**: a line is a moment, and brings each tab as it stood then; a moment one tab's state of which was let go already is
  not offered. All tabs are written or none.
- **9871, the browser's room**: any write the browser refuses for room first lets a quarter of the oldest versions go and tries again
  (`tx`, `room`), never a thing's newest, never a draft (`unsaved:`); the next list says it once (`portal.versions`).
- **9872, where versions are not**: a backup, a drive, another device and a downloaded file carry none; `restore` clears them and its window
  says so beforehand; `forget` takes a source's versions with it.
- **Held by counts**: the budget `data.keep` (one cell changed at 250,000 rows: `partPut` 1, `versPut` 1, `versPart` 1, `partGet` 0; before this step
  `partPut` 6), `tools/check-versions.mjs`, the walk's block "VS1" and the point D78's press.

## A data source in Recently deleted (step VS1, decision 9873; the point D79)

Until this step Remove deleted a data source at the second press, with no way back. Now it goes the way a dashboard goes: the shelf
(`portal.shelf`) keeps its lines of the list (its owner, every tab, each dashboard drawn from it), their folders and icons; its records stay
where the store keeps them, its earlier versions with them. The message says "Moved to Recently deleted" with Undo, so nothing is asked twice;
where formulas of other sources read it the window still names them first. It waits 30 days (`shelf.daysOf("source")`; the owner's seven days
of observation 28e stay for every other document), then `pgRemove` takes it for good, versions and all. A source that is a dashboard's own goes
as that dashboard (`page-<id>`), for thirty days too (decision 9916, below). What drew on it elsewhere (a slide) says so meanwhile and shows its figures again once it is back
(`pgFresh`). **Mended with it**: what was past its days left the list as the app opened, but its figures stayed in the browser, for every
dashboard deleted since the shelf stands (the removal ran before the parts it asks were there, its error kept silent); it runs once the shell
stands.

**Every way out leads there, every way back shows it (step VS1b, decisions 9916 to 9919; what the review of 24 December 2026 found)**
- **9916, thirty days for whatever holds figures of its own**: a data source, and a dashboard with its own file, whichever way it is taken out (`days` on its entry of the shelf). A dashboard drawn from a source holds
  no figures and keeps the owner's seven days (chosen 19 December 2026 for the bin on a tile: "To Recently deleted, Undo", the same as the tile menu's Delete; observation 28e).
- **9917, one way out**: the bin button on a dashboard's own page ("Remove this page") goes to Recently deleted with the same Undo, which leads back to it (`PORTAL.shell.pages.out`, `pgOut`). Before, its second press
  removed the page for good, its figures and earlier versions with it. Nothing is asked twice; where formulas of other sources read it the window names them first.
- **9918, no dashboard comes back without its source**: put away, it notes the sources it draws from (`from`); brought back while one is in the bin or archived, that one comes back with it and the message names it.
  Where the source was deleted for good the message says so and the dashboard stays where it is. A kind's `put` answers true, or why not in words.
- **9919, seen at once, and all of it**: brought back after a reload its records are read first, and the home is then drawn anew though nothing kept has changed since (the home's `stale`). The bin has no limit of entries any more (it was
  sixty, the oldest left out without a word); where the browser has no room, putting away says so and changes nothing.
- **Held by**: the walk's block "VS1f", the press of D79.

## What was changed in an earlier version (step VS1b, decisions 9910 to 9915; the point F290)

The owner on Earlier versions, 24 December 2026: "How does the user know what was changed?" The list said "1 cell changed" or "Its look alone", and nothing was marked in the sheet.

- **9910, against what**: a version is compared with the line under it on the list, for each tab by itself. Where a day has kept its last version alone, the marks
  cover all that lies between the two lines. The first version kept has none before it and says so; so does a tab that did not change, one that came in with
  that version, and one whose state before is let go. The version in use is compared too, so what a Bring back changed can be seen. Versions kept before this
  step are compared like any other.
- **9911, one rule**: `PORTAL.versdiff.compare` (`templates/versdiff.js`) tells the rows apart by `PORTAL.versions.match`, `rowKey` and `changed`, the rule a Save is told by; `changed`
  now also says which row before each row was (`rows`). So the marks and the words of the list never say two things.
- **9912, what is marked**: a changed cell, a row or a column put in, a line where rows or columns were taken out, the number of a row that was dragged, cells whose look
  changed. A formula's new result that follows from another cell is no change; a formula typed anew is one, with the formula and its result before. Sorted is said once and
  marks no row. A heading typed anew or a column given another name is a changed cell of the headings; a column of the reader's own worked out another way says how it was.
- **9913, a look in words**: `looks` compares what whole columns and single cells wear, widths, heights, what is hidden, the order, merged cells and the table's own values, and says
  what and where: "Bold (Units), Fill colour (A2:B3), Taken off: Italic (C5)". What stands at the same places is one. A Save of the look alone keeps the first three of them with the version
  (`made.l`), so the list says them instead of "Its look alone"; an older version's line stays as it was, the line over its sheet has the words.
- **9914, drawn by the one sheet**: `api.notes({ row, col, say })` of `templates/gridsheet.js`, by the sheet's own row and the column's own number, so an order of the reader's own keeps the marks on their
  rows; only what is in view is an element, at 250,000 rows too. The words stand on hover, and in the line over the sheet for the cell pressed (a finger, the keys).
- **9915, Next change**: from the top of the sheet along each row, the columns first, the looks last, then round to the first; "Change 2 of 5" and what it is. One in a hidden column or among rows
  the reader filtered out is said with its words and that it does not show.
- **Held by**: `tools/check-versions.mjs`, the walk's block "VS1e", the press of F290.

### Bring back is kept however soon the page is left (the point F340, 24 December 2026)
A source of 250,000 rows takes a moment to write; a page reloaded or closed within it stood as before, and what was pressed was lost. Bring back and its Undo are now noted first in one small value written at once
(`portal.bringing`: which version is to stand in each tab, and since when the state stood as it was pressed), which goes once all is kept. A page that opens and finds it finishes it before it reads any source (`vsFinish`)
and says "The version of ... is back". Where another window saved since, that save stands and the note goes. It stays on the device. **A Save has no such loss**: what was typed is kept until it is saved (step SV1), so a page left in the
middle of a large Save asks "You have changes that are not saved", and Go on has them. Held by the press of D78 and the walk's block "VS1f".
**Changes not saved are said before Bring back (F345)**: with an earlier version chosen the window says "It has changes that are not saved. Once this version is back they do not fit it any more", as it does for a newer file (`vsLeft`; looks
alone fit whatever rows stand and are left out). After it the source's page shows the words that were typed until they are let go.

### What the hand check of 24 December 2026 found (F145 to F149; decision 9874)

- **A tab taken out and put back lost every version, and hid the others' (F145)**: taking a tab out deleted its record and its versions at once,
  and a moment one tab had no state of was left out of the list. Now the record stays (`pgRemove(id, stay, hold)`, `portal.tabs-out`) and goes
  for good as the app opens a day later or more; and such a moment is offered for the tabs that have it, the others named as staying.
- **An id given twice (F146)**: a column's key was the first free one, so after a Bring back, or two newer files, a new column got the key of one
  that had gone, and a chart drawn by it showed another column. `given: { d, m }` holds the first numbers never given, written only where the
  columns alone do not say it, carried by `PG_CARRY`; an own column's `calcN` never goes back.
- **What changed was told by counting (F147)**: a sort read as rows deleted and added, a formula's new result as a change. `changed` matches rows by
  their words, a cell with a formula by its formula as it reads from its own row; more rows in another order than before are "Sorted" where some
  column stands in order now and did not, else "rows moved". The line under the sheet after Save says the same words. "Edited by hand: N changes"
  still counts as before (`S.edits`). Rows are read in slices, so a Save never holds the page for it.
- **Lines in English in French and Spanish (F148)**, and **an Undo that outlived its moment (F149)**: it stayed in the message after a later Save and
  would have taken that Save back without a word.

### The view of Earlier versions (F289 and F291, 24 December 2026)

The owner: "Instead of showing half the screen, it is better to show the full cell screen." and "Okay, fix the view. Showing the cell on half the
screen is a very bad user experience. Since there is enough space, we can show the entire cell better." A sheet keeps to 300 px where no place lifts
it, and this window did not. Now the sheet reaches from its line down to the window's foot by the layout, at every size and on a phone, and a window
made larger or smaller has its rows drawn again. And: "What is the purpose of having the earlier versions if it cannot be reverted back": Bring back
stood in the foot, at the lower right, and was not seen. It stands on the line chosen, beside its time, where the version in use says "In use"; the
foot has Close alone. Held by the walk's block "VS1d".

## The row of names of a file (step HF3, 25 December 2026; decisions 9998 and 10070 to 10072; points F337 and F338)

Which row of a file is its row of names is one rule, `namesAt` (`templates/ingest.js`): of the first 25 rows that hold something, the first that holds the most. Two kinds of
file it reads wrong. A row of names with one left empty ("Name,,Units") loses to the first row of data under it, which is fuller: a row is lost and the total is short (F337). A
line one cell too long, a comma in a name without quotes ("Miller, Ann,Bonn,5"), is the fullest row of a short file: every row over it goes (F338). Four rounds made the guess
cleverer, and each read other files worse than the rule did: "Client,,Units / Ada,Rome,1 / Ben,Oslo,2" and "Price list,,Weight / Tea,Blend,100 g / Assam,Strong,3" are the same cell
for cell and want opposite answers, and a list of the words headings are written with never ends.

**10070, the reader leaves the rule only where the file itself proves it wrong** (`twoHeads`), whatever its words are. The rule's row is then a row of the list under another row, as
wide as that row (or with 10072's join), a figure under each name that has figures, and one of:
- it is a line one cell too long, one join makes it fit, and the rows under it are only as wide as the names; the rule is then asked again of the rows as they were meant;
- rows of the same table stand over it, under a row that names each column of figures: figures where the figures stand, or, where a whole row of
  the table stands under it, every word in its place and only the figures left empty ("Shop,,Sales / North,a, / South,b,2 / East,c,4": 3 rows, 6);
- a word of it stands again under it as a value of its own column, among other values, in a row that is not the names said again ("Ada,Rome,1" over "Cara,Rome,4");
- there is no row under it at all, and the file would be refused: it is read by the other line, with a line over it and the first under it asked where they may be the names as well. A last line one cell longer than the names
  is a line too long that nothing joins ("Shop,Town,Sales / Smith,John,Riga,8"), and names over an empty list ("Report,March / Name,Town,Units") have no row: both stay refused, in the words that say so.
A row of a delimited file goes as far as its separators say; a sheet's or a table's row ends at its last filled cell, so there every row goes as far as the table (a workbook of two columns whose second name is empty).
A column holds figures where more of its cells are figures than words (`figCols`, `figLike`: a number, money, a per cent, a figure with its unit; never a day or a code).

**10071, wherever a second line of the file could be its names by the reader's own tests, the window shows both with what each gives; silence only where no second line could be** (the coordinator, 25 December 2026).
Where both readings hold, the rule's stands in force. A second line is:
- **over the rule's row** (`headsOver`): no row of that reading has a word where the figures stand or a figure where the words do; the row has two names or more, at least half as many as the rule's row holds, and no cell that ends in
  a colon. Seldom there are two or three: a title stands over names of which one is empty and which hold figures ("Report,,Days / Blau,,7 / Eve,3,18");
- **the first row under names the file proved**, which stood over the rule's row: "Shop,,Sales / North,a, / South,b,2" is cell for cell "Price list,,pieces / Kind,Land, / Kim,Oslo,29", so it is read as the first and offers line 2;
- **under a title as wide as the names** (`headsUnder`): the row under it has a word over every column of figures, none of them a value further down, and one name missing at most ("Period,March,draft / Kind,Land,Pieces / Cara,Rome,3");
  and, where a line under the names was mended (10072), the next row that holds figures and was not mended itself.
A plain list with whole names is never asked about: its first row has figures where the figures stand. (One whose first row has a word there, "Ada,tbd", is: it is cell for cell a title over names.)

The reader hands them over as values, `notes.names`: `{ at, line, names, rows }` of the line in force and `others`, the same of the other line, each read the same way, so what the question says is what the line gives.
- **In the window** (`brNames`: the panel's `samples`, New data source and a newer file's window alike): a tile a line, its names and "The names are in line 1 (3 rows)", the one in force lit; a press reads the
  file again with that line told (`map.head`). A sheet's or a table's row is called a row.
- **Kept with the source**: the line it was read from, as it was read (`source.line`, the reader's `notes.line`: `lineAs`, its words, and three months or more across it as one mark, for the next file has a month
  more). A newer file hands it to the reader (`map.line`), and the row that is that line (`sameLine`, whatever the order of its columns) is taken, not asked again. Never the source's own column names: with months across the
  columns they are Centre, Month, Value where the line says the months, and a rename or a column of one's own makes them others too (the review of 25 December 2026: 1 row, 73, in place of 6 rows, 106). Where that line is
  not in the file, or the source has none (it was made before the step, or its own question is still open), the file is asked.
- **A way in that shows no window** (one of several sheets, figures added with no window): the rule's reading stands, `pgAsks` keeps what the reader handed over as `source.names` (a file's rows
  down to the names, `over`; a workbook's sheet has them in `typed`), and the source's own page asks over its sheet, in the line it has for such questions (`namesAsk`). A press (`pgNamesAt`) reads the source's own words by
  the other line; each column keeps its key where its kind is the same, so a dashboard follows; the sheet of a workbook stands whole, its row of names told by `source.head`. Answered (`source.line`) it is asked no more, but the
  other line can be pressed until the page is left. A save by hand lets the question go, never the line. Not offered where months written across the columns were turned into a list, but for a workbook's sheet.
- **A folder and a drive replace nothing before it is answered** (nor add): the file waits (`wtWait` with `asks`, `PORTAL.watch.tell`'s act "names", with autopilot too), the source's rows stay as they are, and both the notice and
  the source's page say what waits and ask, a button a line (`wtLines`, `wtLine`). Pressed, the file is read again by that line and then told as any newer file is: Use it, or used at once by autopilot. A source whose own
  question is open is asked that first; the file that waits is then read again.
- **Said where it is not asked**: where the reader left the rule and no second line could be the names, "The names are in line 1: Client, Column 2, Units (3 rows)." stands among what was read.

**10072, a line one cell too long** (`joinedRow`, `mended`; a delimited file alone). Two cells are read as one, the separator back between them, where one join alone can be meant: one cell of the line, and
no other, begins with a space, as the second half of "Miller, Ann" does, and none of the names does. Only where the line stands better then (fewer words under the figures and figures under the words), never where it fits
as it stands. A word standing where a figure belongs ("A2,pending,35,") is that cell's word; without the space nothing is joined. A joined line is said by its line in the file (`notes.long`; lines with nothing on
them and line breaks inside quotes are counted, `gap` of both readers of delimited text). A sheet saved or typed is never read so (`map.old`): its cells are cells.

**What it does not do.** A title as wide as the names over names that hold figures ("Open invoices,North / Kind,5.5 / Ada,3") is taken for the names, as ever, and not asked: it is cell for cell a plain list. Under a block of
several title rows that look like rows of the list ("Report,North / Year,2026 / Item,$7") the right row may not be among the lines offered. The rule reads both kinds wrong too; the check counts them.

Held by `tools/check-headrow.mjs` (`tests/test_headrow.py`): the shapes the four reviews pressed, and a made family of 12,000 files, workbooks and tables of a page among them (`SEED` another), whose making says what each holds, read beside the reader as it was: a file
read otherwise is right, or asked with the right line among the lines; a file with one of the two points is right or has its right line offered (but for the two kinds above, counted); a refused file is asked the same as a read one; a plain list is never asked about; no sum that was right is lost; every question says what its line gives; and it is red with each condition of the
rule taken out (`LOOSE`). **A condition added goes into `LOOSE`, a shape found into `SURE`, `ASK`, `EITHER` or `AS`.** By hand: the walk's block "HF3", the points F337 and F338.

## A line of figures is never taken for the names in silence (step FF1, 26 December 2026; decisions 10196 and 10197; points F537 and F538)

The owner (observation 556), told that a file whose first row holds figures loses that row: "Yes." to the session that mends it. HF3's question stood for one empty name alone. With two of three left empty
("Town,," over "Oslo,A,1") the row of names was too bare to be offered, and with a block of its own beside the list it was too narrow: the first row of data became the names, one row and its figures were gone,
and the window said "1 title row: not counted".

**10196, which line is asked, and which is chosen first.** Where HF3 finds no line over the rule's row, or one that leaves a figure without a name, the rows over it are looked at once more, for names of which two or more are missing: words in the
row's first cells and nothing after them (`leads`), in a row that goes as far as the table; a title that ends its own line in a text file goes no further than itself, and one that ends in a colon says what it is.
- **Asked** wherever the rule's row holds a figure over figures (`figured`), and where a word of it stands again further down. Years over figures that are none are names ("Town,2025,2026" over 5 and 1) and never asked about;
  years over years are asked. At most three other lines, the nearest to the table first of two alike.
- **The upper line is chosen first only where the file itself proves the rule's row to be a row of the list**: a word of it is a value of its own column again, among others (`again`, HF3's own proof, one function for both); or
  three names or more stand over the list, a figure among them, and beside them is a block of its own that no row of names covers (`apart`: it begins with a word or after an empty column, two columns or more, and ends before
  the list does: "Biggest 180, Price of Ink 20"). And every row between the two is a row of it (it begins with a word, or holds a word and a figure). A row of words alone is asked about only with the first proof.
- **Everywhere else the line it was read from before stays, and the other is asked** (the coordinator, 26 December 2026, after the review; for some hours of that day the upper line was chosen first there too): "Town,," over
  "Oslo,A,1", no word twice, is cell for cell "Open invoices,," over "Client,30,45", and a title over names that are figures is a file people have. **What was right with nothing pressed stays right with nothing pressed.**
- Of several bare rows the one with the most names, of two alike the nearest to the table; one that has every word of the list and lacks only its figure ("Oslo,A," under "Town,,") is a row of it.
- **What cannot be asked is said**: a line of figures over figures with no row over it that could be the names (a file with no names at all, "Client,30,60,90") is read as before, and the window says "The names are in line 1:
  Oslo, A, 1 (2 rows)." (`notes.named`); never for years, never again of a line the source keeps.

**10197, a source that was read wrong before.** It kept the wrong line with itself, in silence, and found it again in every newer file.
- **A line kept in silence is no answer where the file proves it a row.** A line that was asked about carries a mark as it is kept (`by`, `lineKept`); one without it, met under the line chosen first, does not count, so
  the file is asked: in the window, in a folder's notice and on the source's page, and with autopilot, where nothing is used before it is answered. The next file is then read by the line chosen, unasked.
- **A source whose own names stand in the file where they were read from, and nothing proves them a row, is read by them, unasked** (`quiet`; one from before step HF3, which kept no line, by its columns' names): in the window,
  from a folder and with autopilot, as before the step. Nobody chose them, so they get no mark, and a later file that proves them a row is asked about.
- **Each column keeps its key when its name comes right** (`turnedOf`: the source's names are looked for as a row of the file by all they say; where that row is gone or a figure of it changed, the places tell, if the file is as
  wide and every name that is a figure stood over figures). The reader hands them over as `notes.places` (the old name, the new one) and reads the file with the kinds chosen under the old names; `placed`, asked by
  `pgAlign` and `pgAdd`, puts the source's names, its kinds and the names a person gave under the new ones. So charts, filters, own columns, a kind and a name given stay, whether the rows are replaced or added to.
- **Said before it happens** (`turnSaid`, `turnsSaid`): "With the names in line 1: Oslo → Town, A → Column 2, 1 → Column 3. What was arranged on these columns stays.", or which columns the file no longer has by that line;
  a folder's notice says it of every line, before one is pressed.

**What it does not do.** Rows that hold no names at all are still read with their first row as the names, said and not asked. A row lost before the step is not put back by Add, only by a file that holds it. A column of one's
own that was named from its formula ("1 times 2") keeps that name.

Held by `tools/check-headfigs.mjs` (`tests/test_headfigs.py`): shapes worked out on paper, a made family (a file read right before is read the same, cell for cell), 192 titles over names that are figures beside the reader as it was, each with its next file, a source read wrong before beside its next file, and red with
each condition taken out (`LOOSE`). By hand: the points F537 and F538 (`tests/ff1/`: a source as the version before kept it, and the workbook) and the walk's block "FF1".

## A source once misread is asked where its own names prove it (step R-Read-2, 27 December 2026; decisions 10229 to 10231; the points D93 and F538)

FF1 asks a source whose line was taken in silence only where a word of that line comes again in the list. Where none does ("Town,, / Oslo,A,1 / Rome,B,2 / Lima,C,4", read by an older version with the names Oslo, A, 1), its
next file with Bern, D, 8 was read wrong once more: 3 rows and 14 for 4 rows and 15, by hand and from a folder with autopilot, and nothing was said.

**10229, what proves it, and what does not.** That the source's names stand right under a line that may be the names is no proof: "Client,30,60,90" under "Open invoices" stands so too, was read right, and is never asked. The proof is a
cell of the names that is written as no name is (`asRow`):
- **a day over a column of days**, or
- **a code over a column of codes written the same**: letters and digits with no space ("P-9" over "P-10" and "P-11"; how many digits says nothing), or one letter alone over single letters ("A" over B, C, D).
Every filled cell under it is written so, two at least, in the first 200 rows; a row with a word for a total and a line of one cell (a note) are no rows of it. Never by a figure, a year, a size with its unit or a word, which are names people give.
It is asked of a line without the mark `by` (`source.line`), and of a source that kept no line and is met by its own names. The line it was read from stays lit, as for a new file, so one press is needed: by hand in the window, in a folder's
notice and on the source's page, where the file waits with autopilot too. By the upper line every row counts and each column keeps its key, its given name, its kind and all that reads it (10197); whichever line is pressed, the file after is not asked.
**A source that was read right is never asked and reads its next file as before; a new file is read and asked as before.**

**10230, the line pressed on the source's page keeps each figure's money** (`pgNamesAt`). A workbook's cell of money is kept as its bare figure beside its number format; the reader is handed it with the sign that format says (`coined`, the one
rule a Save has), so $20.00, $10.50 and €30.00 are two currencies and are not added up (60.5 before), and dollars alone stay dollars. How the file writes a column's other figures stays with it as over a Save. A sheet that still asks was never saved by
hand, so what its cells wear is its file's own; a form chosen in the app draws and says nothing of the money (F334).

**10231, what stays as it was.** A source misread whose names are words and figures alone ("Oslo,Retail,1") is cell for cell one that was read right, so nothing is asked or said. A row lost before is not put back by Add, only by a file that holds it.

The sheet with titles and formulas (D93) was right since FF1 and R-Read-1: names in row 5 under a title and a rate, and a block with no names beside the list, count every row; its press holds it.

Held by `tools/check-misread.mjs` (`tests/test_misread.py`): thirteen sources on paper, each as an older version kept it, and 1,500 ordinary files beside the reader without the rule, red with each condition taken out (`LOOSE`). By hand: the points D93 and
F538 (`tests/rr2/`).

## A cell's rules are worked out once a text (step HF8, decisions 10010, 10011, 10016 and 10018)

- **The owner's words (24 December 2026, with a screenshot of the window Copy a data source on his own list of 93,781 rows)**: "[The app] can't make a
  copy. It's not fast. It takes some time." and "put that in one of your bug fixes"; then: "Also, saving a datasource takes a long time too." Measured
  first on a made-up list of 93,781 rows by 20 columns: of the 30 seconds of a Save and the 34 of a copy as A free sheet, 26 and 31 were the reader
  reading the whole sheet again as a file, and of those the same cell's rules were worked out about thirty times over.
- **A text that holds none of what is cleaned out of it is itself (10010)**: `clean` looks once (`DIRTY`: the unseen marks, the other spaces, a
  carriage return, a space, a tab or a new line at either end) and makes its four passes only where there is something to clean. The answer is the
  same text, letter for letter.
- **Each rule answers once a text while a file is read (10011)**: what a cell is as a written number (`parts`), a figure in either style (`number`),
  its style (`styled`), its unit (`unitAt`), its size (`sizeIn`) and its month in either order (`month`, where no year is handed in) are answers by
  the text alone, so each is kept on the one record of the text (`fact(s)`) as it is first worked out and given again. A text with no digit in it is
  no figure, has no unit, no size and no month, whatever else it says: all such texts share the one record that says so (`FACT_WORDS`). A text with no
  letter has no unit and no size. The record of the text asked last is at hand at once; while a column is asked what it is (`colKind`, which asks its
  cells from the top several times over) each record stands beside its cell by its place (`factRun`); the others stand in a table of two places a
  mark of the text, where the newer takes the older's place, so the table never grows past `FACT_MOST` and a file of any size is read with the same
  room (a text that lost its place is worked out again, to the same answer). An answer that is a list is the very list again: nobody changes one.
  Nothing of a file stays behind: `forgetCells()` as every reading ends, on the page and in the reading worker.
- **A cell's record is never walked for (10018, found by a review)**: `factRun` holds a column's texts alone, a text that repeats at once written once, so
  the next text asked stands at the next place. Its first form held the figures too and passed over them: a column of a word, 47,000 figures, the same
  word, then codes sent the place back to the top, and every code walked the figures anew (a workbook of 249,999 rows read in 62 s for `main`'s 14).
  Now three places at most are tried beside the next one, else the table says. `RULED.looked` counts them; `node tools/perf/shapes.js` asks thirteen made
  shapes of column and holds each under `shapes.looked` of `tools/perf/budgets.json` (four a question; it was 3,319), run by `tests/test_budgets.py`.
- **The memory is held by a check of its own**: `node tools/check-cellrules.mjs` (`tests/test_cellrules.py`) reads 40 files of awkward columns whole and
  each column by itself, and columns whose answers were worked out by hand (03/04 beside 13/04 and beside 04/13; 1.000 beside 1,5 and beside 1,000.5, in
  either order; sizes, spaces of other kinds, cells that say nothing); it breaks the memory and the rules it stands on seven ways in a copy and must see each.
- **Never a second rule beside one of these**: a rule that is given a memory keeps its own body under the same name with a nought (`parts0`,
  `number0`, `unitAt0`, `sizeIn0`, `month0`, `colKind0`), and nothing else calls those. A new rule of a cell that answers by the text alone is
  given its place on the record the same way; one that reads anything beside the text (a column's unit, a year handed in) is not.
- **Held cell for cell**: the reader of this step against the reader of `main` before it, on every untidy test file of `tests/messy.py`, the twelve
  workbooks of `tests/workbooks/`, the sample's files, every cell of `tests/days.json` and a list of awkward cells as columns (alone, among figures,
  among words, in pairs), read as a file, as a workbook's sheets, as a save reads a sheet (the record handed in, the row of names told, counted both
  ways, kinds forced) and in parts: every answer the same text. And by the checks that already hold the reader: `tools/check-parts.mjs`,
  `tools/check-days.mjs`, `tools/check-workbook.mjs`.
- **Counted**: `PORTAL.ingest.ruled()` and the page's ledger (`cellRule`: a rule worked out; `cellAsk`: one asked; the reading worker says its counts
  with its answer); `readHere`: a text of more than two megabytes read on the page's own thread. The budget: `tools/perf/bigsave.js`
  (`.claude/rules/data-page.md`, "Save and Copy of a large data source").
- **One large reading at a time, each with its own answer (10016, found by hand on 25 December 2026)**: the reading worker's answer names no job, and the
  page kept one promise: a second large reading begun while the first still worked took the first one's answer as its own, and the first never ended.
  On `main` a large file brought in while a large Save still worked ended in an error of the page and a window that never filled; with a copy that no longer holds the page, a Save after a
  copy put away kept the copy's figures beside the changed cell (17 in the sheet, 28 in the charts). Now `inParts` puts each in a line (`LINE`; `NOWIN`
  the one that is read), hands the worker the next one when the one before has answered, and tells how far it is to the one who asked (`say`, who
  listened as it was asked). Cancel is of one reading and no other (`stop(who)`): `who`
  is the one who listens to it, so its reading leaves the line, or the worker that reads it is stopped and the next goes on in a new one; a reading is
  asked while its listener is set and no longer (`pgHearing`, `templates/shell/documents.js`), so two at once never take each other's place. (A review
  found the first form, "the reading asked last", stop a Save that waited behind a copy: the typed change was lost and nothing said so.)
  Held by the walk's block "HF8" (three large texts at the same time; the Cancel of each of two).
- **The reader says how far it is while it puts the figures together**: `{ phase: "build", done, total }` a column, a figure's form and every 8,192
  rows, beside `{ phase: "read" }` of the bytes; the window Reading the file shows the build as before.

## Rows added are never lost (step DW1, 25 December 2026; the point F590; decision 10121)

- **What was wrong.** A column is the same one when its heading and its kind are the same (`pgAlign`). A list whose Fee holds $10.50, wait and $7.00 has it as names, a workbook with amounts alone as figures: the rows added brought a
  second column Fee, every chart of the first counted "Not given" for them, and the window said "No longer in the file: Fee". The same the other way round, and with days among words.
- **The rule (10121; the coordinator, 25 December 2026: "the added column takes the kind it has in the source").** `pgMeet(old, nw)` finds the columns whose heading stands in both under another kind (by the name the file has, the name it
  has here and the one it was given), changes the added ones by the one rule of a changed kind (`pgRekind`) and aligns them again, so their names go through the one naming of step KN1. No chart changes, no key is lost.
  - Names here: every cell is kept under its name, an amount under the name that amount has here, with its thousands apart. To add them up: Column kinds, Figure, added up.
  - Figures here: every figure is added up (money, per cents and hours take the source's own form where every name has its sign), a word keeps its cell and counts nothing.
  - Days here: a day counts in its month, a word keeps its cell.
  - The kind is written with the source (`kinds`), so a Save and the next file leave it, whatever most of its cells hold by then.
- **Said before anything is added** (`addSaid` of `templates/shell/documents.js`): what the column holds here and in the file and what happens to it, how many figures are kept as names, and for each column of figures or days how many
  cells cannot be counted, with the first three; a folder's notice says the last. In the place of the data nothing is changed from before: a KPI that uses such a column says so in its tile, and the window says that too.
- **A source from before that holds the heading twice** is not touched: its page says so over the sheet and how it is put right (`twins`: two columns of one heading, or "Fee" and "Fee 2", of two kinds, with no row that holds something in both).
- **Limits.** Months are matched whatever their heading, as before: a file with another column of days beside one of words under the source's month heading keeps two columns.
- **Checks**: `tools/check-rowsadded.mjs` (four ways to write a figure, a list or a workbook first, the word in the first file or the second; most of the cells the other kind; an average, two currencies, a third file, a renamed column, an
  older source, days), run by `tests/test_rowsadded.py`; the press of F590.

## A file is read as it is written (step RD1, 26 December 2026; the points D2, D3, F283, F286, F320, F389, F392, F394; decisions 10145 to 10154)

The page of cases with each answer worked out before the build: `docs/briefs/RD1-cases.md`. D2 and D3 (31.12.2025 a day, 00012 a name, under any heading, from a list and from a workbook's cell of text) stood since step SV1; they are held by more headings.

- **Days with words among them (10145, F283).** Until now 31.12.2025, offen, 05.01.2026 were words under any heading that names no date, so such a source had no months and no filter by month. Now, under any heading, more than half of the filled
  cells being whole days makes the column days (`daysAmong`), where no other cell holds a digit: "offen" stays in its cell, 12 or 45.13.2026 leaves the column words. A day counts for this only as it can be nothing else: never eight digits, never
  3-4-25, which may be a part. Under a heading that names a date the rule is as it was. The order of day and month is the column's one (`dayFirst`), with words or without.
  - Such a column is the table's month only where no column after it holds nothing but days (`purer`); else it is a second date, which groups by its months and by its words.
  - The half is counted of the cells that say something: "tbc", "tbd", "?" (`LATER`) stand for a day not known yet and count neither for nor against; "-" and "n/a" are blanks everywhere. Each stays in its cell.
  - Limit: a column where half of those cells or fewer are days stays words; its Kind can be set to Month by hand.
- **A date with full stops has the day first (10152, found beside D2)**, in both readers (`dayFirst`, `day_first`): a column of 05.01.2026 and 06.01.2026 alone was 1 May and 1 June, because the part that is the same on every line was taken for the day.
  A part over 12 still settles it first (12.31.2025), and with strokes or dashes the older rule stands. A source keeps the days it was read with; a newer file is read by this rule, and where
  that turns days the source has the wrong way round it is said before anything is used, by hand and from a folder (`pgSwapped`, `newSaid`: "5 Jan 2026 stood here as 1 May 2026"). A folder's notice says a second currency there too.
- **What the cells hold says it before the heading does (10146, F320).** A heading whose only word for a rate is margin or per cent decides no longer by itself (`rated`, `of.money`): most cells with a sign of money are
  amounts and are added up. Per cents are averaged. Plain figures say nothing, whatever their size (45, 38, 52, -120 is a margin in per cent), so the heading decides: averaged, as before. A price, a score, a rate, an average, "Margin per unit"
  are averaged in money too: a sum of prices says nothing.
- **Two currencies are no sum (10147, F286).** A column whose cells hold two currencies (`coinsOf`: by the sign, the three letters or a workbook's number format; "$", "US$", "USD$" and "USD" are one, so are "A$", "AUD$" and "AUD", and "5 $ CA" and "CAD"; "C$" and "$" are two) goes by the rule two units have since
  step SV1: in a new source it groups, and the window says "two units in it: not added up"; where charts use it as a figure it stays that figure, keeps its key, adds nothing up and each tile says why (`data.mixed`), every cell with its words. So it is with
  rows added in another currency (`pgCoins`), and where a person calls such a column a figure. Cells with no sign beside one currency are that currency's, as before. A column kept with two currencies added up before this step opens as it was, until its next rows or Save.
- **A Save never adds one currency to another (step R-Drawn-1, F502; decision 10220).** Rows added have kept the sign of their own cells since step HF4 (€30.00 beside $20.00) and since RD1 the two are not added up; but a workbook's cell of money is typed as its bare figure ("20", drawn $20.00
  by its number format), and a Save hands the kept sheet to the reader as words. So "20", "10.5" and "€30.00" were one currency with two cells that say none: after any Save, of another column too, dollars and euros were 60.5 euros; a workbook that held both from the
  start lost its names and became a sum; a euro typed among a workbook's dollars the same. Now the reader is handed each bare figure of such a column with the sign its cell wears, and says the rest by its one rule (`coinsOf`), as for a file that holds both from the start:
  `coins2` asks the record, a column each: two currencies in it already (`mixed`, or its names), then what a cell wears says which; one, the file's own form, and a cell that says another, then the bare ones are the file's; else nothing is handed otherwise than it stood. A form chosen by hand only draws
  (F334) and says nothing of what money a figure is where its column holds one currency; where the column holds two already, a bare figure goes by the form its cell wears, also one chosen by hand. The sheet itself is kept as it was typed. What an earlier Save already added up stays so, for its record no longer says that there were two: its file brought in again, or an earlier version, puts it right.
  Checked by `tools/check-rowsadded.mjs` (8) and the press of F502.
- **A note under the table is no row (10148, F394), and no row is lost to a look.** The bound (the coordinator, 26 December 2026): "no row main keeps is lost unless the file itself says that it is none". Lines at the very end with one filled cell, words and
  no day (`noteIn`, `notesUnder`), are notes only where the file says so: after its one plain total, which closes the table (Total in the first filled cell, a figure beside it, a row over it; a total for each group closes nothing); after an empty line, where at
  least two rows stand together with none over or between them; by the word a note begins with ("Note:", "Source:", "Quelle:": `A_NOTE`), where no other line says that or has a name alone; by the star or dagger a heading or a cell over it carries (`A_STAR`).
  A line with a second filled cell is a row, always. A line under a note that says nothing of itself is a row, and then so is the note. A first form went by a colon, a bracket, a star and a full stop, and joined the cells of a line: a task list lost three of
  its five rows. The window names each note by its line, and "Count them" counts it as it counts a total. Where the sheet is kept as it stands (a workbook's), the source remembers its notes' words (`source.under`), so a Save finds them again, also one
  written anew that begins with the same word or is marked as a note; any other last line is a row. Whoever asks which lines of a sheet are rows hands the source along (`rowsIn`). What a person types is never taken for a note.
- **A page of several tables (10149, F389)**: `htmlTables` reads each by itself, a table within a table too, for a file that becomes a data source; the built-in readers keep every row of the page as one. The window lists them as it lists a workbook's sheets,
  the largest (most filled cells) first and ticked, the others offered; a table of one row is named as not brought in. A table's name is its caption, else the heading over it, else "Table 2". One table cut in two stays one: the names alone over the rows, and the same names said again with no heading between.
- **A table's first row is its names only where it can be told from a row (10153, F389; the coordinator, 26 December 2026: "where it cannot, it stays a row and that is said").** Told: its cells are marked as headings, or it has words over columns of figures. Else it is a row: the table goes on with the one over it
  where its columns hold the same, a heading between them or not ("South has no names of its own: its 15 rows are read with this table."), or its columns are called Column 1, Column 2 and that is said (`rows.joined`, `rows.bare`). The first table of a page is read as before.
- **What stays out of a source in use is said where the file is taken (10154, F389; the coordinator, 26 December 2026)**: "a source in use never holds fewer rows than main gives it from the same file unless the person is told, at that very place, what stayed out: the window by hand, the folder's notice, "Used", and a folder that takes a file by itself."
  - A source kept from a page whose tables were read as one (it holds no table's name) goes on so: every row of the page (`readOnce`). A source made of one of a page's tables takes that table.
  - One list of what stays out (`PORTAL.ingest.page.left`: a note under the table, the values beside a list, the page's other tables, the file's other lists), one set of words (`outSaid`, `templates/shell/documents.js`), asked by the window, by a folder's or a drive's notice, by "Used", by "Used, and autopilot is on" and by autopilot's own
    ("Another table of this page stays out: Feb, 20 rows. Upload the file by hand to add it."); in a source of several tabs a note names its tab, and the sheets that are no tab yet are said in "Used" too.
  - The check: 446 readings of the repository's files, as a new source and as a newer file, beside what the reader gave before (`tests/aswritten_main.json`, written anew by `node tools/check-aswritten.mjs --main <that reader>`; a file added to the list since, which that reader never read, is passed over), and 1,500 pages made at random.
- **Nothing of a JSON file stays behind unsaid (10150, F392)**: `jsonTables`: the list a file was read by before stands first and is read by the same function as before (`records`), cell for cell; each further list, at any depth of the file's groups, is a table of its own, ticked. Lists and groups within the
  records are named as not brought in (`notes.inside`, a list of records with its count), so are the values beside the lists and a list that cannot be a table (`notes.values`). In JSON no line is ever a note. A first form put a list into its cell and a group's parts into columns; it was taken out on 26 December 2026: "net, total" in a
  cell made its record a total row, an empty list turned a column of figures into words, and a Save would have read those words again. F392 stays open for it.
- **What the reader gave before this step is its floor (the coordinator, 26 December 2026)**: "what main reads is the floor, asked in the reader itself and not only in a check". A rule here may add; it takes away a row only where the file marks a line as a note, and a column's being a figure only for two real currencies out of the closed lists
  (`CODES`, `SIGNED`, `DOLLARS`; `coinOf`): "5 k$" and "3 M$" are one currency. Where the reason is not certain the older reading stands. Whatever is left out is said with its count ("5 lines, the first of them line 5, stand under the table and are no rows of it: “Cash”, “Card”, “Loan” and 2 more.").
  - `tools/check-floor.mjs` (run by `tests/test_aswritten.py`): files of every kind made at random, as a new source, a newer file and a Save, beside what the older reader gave (`tests/floor_main.json`; written anew by `--main <that reader>`, live over more files with `--many <n>`, another reader in this one's place with `--here <file>`).
- **A source in use keeps its kinds (10151).** What each column is there goes to the reader with every newer file, by hand, from a folder or a drive (`pgStood`, the last entry of `bides`), and is read off the record at a Save: days among words that an
  older app kept as words stay words; a column that holds days stays days while one day is left in it; the month stays that column; an average stays one, and so does a sum, unless the new cells are per cents.
- **Checks**: `tools/check-aswritten.mjs` (each file whole and in parts; run by `tests/test_aswritten.py`), `tools/check-kinds.mjs`, `tools/check-rowsadded.mjs`; the presses of the points.

## What is written in merged cells counts for each row they cover (step FF2, 26 December 2026; the point D102; decision 10198)
The owner's yes: observation 556. Until this step the reader never read a workbook's merges: North merged over its three products counted for the first alone, and the other two stood under "Not given". Its cases, each with its answer: `docs/briefs/FF2-rules.md`.
- **The rule.** What is written in cells merged over several rows counts for each row it covers where its column holds names or days, and once, on its first row, where it holds figures. Which it is, the one rule of a column's kind says (`colKind`, or the
  kind a person chose), so a year merged over rows is a name and counts for each; called a figure (Column kinds, the window of a file) it counts once, and called a name again for each. A merged average counts once too.
- **Where it stands.** `coveredIn` of `templates/ingest.js` finds which rows a merged cell covers, in one place, for a file (`mg` of a sheet as it is read, whole or in pieces), for a Save (`map.mg`: what is merged on the sheet, with its rows' places) and for
  a sheet kept beside its record (`faces`: a name found by its cell, a kind changed). `coversOf` gives a row what stands over it, `coversIn` leaves out what begins in the row of names or over it (a title, a heading over two lines: no row's), and `cell` of
  `anyRead` asks it for a column of names or days alone. The record's rows hold the word on each row, so a chart, a filter, a pivot, a group, a slide and every download read it with no rule of their own.
- **What it does not do.** Merged over rows and columns, it counts in its first column. A merge that reaches past the last row, or over a row that holds nothing, makes no row. Under a merged "Total" every row is a total. A row with one cell of its own under a
  merged cell is a row, never a note under the table. An empty cell with no merge over it stays "Not given". What a column is called is as before.
- **A merge over cells that hold something of their own is not taken** (`mergesOf`; other programs leave words or formulas there): every cell stands and counts as it did, so nothing is hidden and no formula of a workbook answers otherwise.
- **The sheet keeps the word once, with its merges** (`grid.mg`, `sheet.mg`), and a formula reads a covered cell as empty, as the file's own program does. Rows added to a source (Add) stand under it with their word on each row, unmerged.
- **A web page's cells stand where the page shows them** (`htmlLaid`: `rowspan`, `colspan`; until then a cell after one slipped to the left). Its table is kept as a list, so the word stands on each row and a figure once. The built-in readers read as before.
- **A source kept from before does not know its merges**, and nothing in it tells a covered cell from an empty one: it says what it said until its file is brought in again; the Help says so.
- **Checks**: `tools/check-merged.mjs` (`tests/test_merged.py`; 250,000 rows with 83,333 merges among them), the press of D102, `tools/make-mergedbook.mjs` for its files.

## A sheet that holds two tables (step R-Read-1, 26 December 2026; the points D88 and F295; decisions 10200 to 10204)
Two tables side by side on one sheet were read as one: a chart counted figures of rows that only stood beside each other, and the Total of the one took a row of the other out. One under the other, the rows of the lower one
counted as rows of the upper. Nothing let a person choose. Now a sheet is read by one of its tables, the other stands on the sheet as in the file, and one press counts it instead.

**What proves two (10200; `tablesIn` of `templates/ingest.js`).** A column with nothing in it parts two tables side by side, a row with nothing in it two under each other. That alone says nothing: a list with an empty column in its
middle is one list. So each must have a row of names of its own, a word for every column, over figures, two rows at least; and one of these must be so:
- side by side: the names of the one stand lower than the other's, and **every line of it, from its first cell down to its names, stands beside a row of the other that has a figure of its own** (a word and a figure, or a Total and its sum); or the one at the **right** ends with a Total that adds up its own figures, beside a row
  of the one at the left (a word and a figure of its own) which goes on below; or the one is two tables under each other (proved as below) while the other, which stood over the empty row too, goes on past it;
- one under the other: figures stand under words, or words under figures, in a column of both, while the lower one's figures stand under no figures or one of them under nothing at all, and its name there is no word of that column; or
  nothing at all stands over the lower one's columns. Whatever else stands under the upper table in the same rows must be a table of its own too: else they are the list's next section with something beside it.

**A proof stands only where no single list can look so (the review of 27 December 2026).** The first form of this rule took right lists apart, with nothing pressed. What looks like a proof and is none:
- a Total at the left: it is the whole list's, whatever stands beside it (nothing, sums, "EUR", an average, "various"), also in sections and with rows after it whose first columns are empty yet;
- a "Total" that adds up nothing: a word of the list ("Partial", "Total" of a column Loss);
- names one line lower under a name, or beside words, years or nothing: a heading over two lines;
- a lower part that begins in a later column, or ends further out: the next section, its first column not filled yet, or with notes beside it;
- a lower part whose first row holds words where figures belong ("Cid, pending"), whose one column turned from words to figures, or which says some of the names again: a section, a column in two uses, a list printed by pages with a heading
  otherwise on the second.
- a few facts over the list ("Department, North", "Cost centre, 4100"), with an empty line under them or none (the last review of 27 December 2026). They may pass for a small table over the first columns, and the list's own names, seen in its other
  columns alone, for names that stand lower. What tells them apart is one line: **a list has one line of names over its whole width, so beside any of its names stand names, or nothing where a column has none, never a row with its figure.** So the
  lower names prove a second table only where a row with its own figure stands beside them and beside whatever stands over them; that rows stood beside something further up proves nothing. For the same reason a block of up to five lines, or
  one with words among its figures, that stands over the line the sheet as one is read from is never counted unasked; where it reaches further out than the list, or the list has months across it (which take their year and name from the lines over
  them), the sheet stays one. A column alone at the left of the lower names is the list's first one, no remark; and a section is held against the list it stands under, not against the facts over that.
Each of these is read as one and asked. So a sheet of two tables whose smaller one stands at the left with a Total is asked too: read as one, that Total takes the row beside it out, as it always did, until a table is pressed.

The larger one, by the cells that hold something, is counted. Three and more are found the same way, beside and under each other in turn.

**Where nothing proves it, the sheet is read as one, as it always was, and the window asks with both readings in sight (10201).** Two tables side by side with their names in one row are cell for cell one list in two groups of columns, of
one length or not: `Region, Target` beside the first two of four rows is, cell by cell, `Refund reason, Refund` filled in for the first two of four clients (the coordinator, 26 December 2026). Which way to light it was chosen by the
worse mistake: a figure column that leaves the charts of a right file. Read as one, the figures of both tables are each still their own (4 rows, Qty 15, by town 5, 2 and 8), and only a chart that takes a name of the one and a figure of the
other is wrong. For the same reason a title of its own over a lower table of the same shape is no proof: a section's title and its first row ("South", "Cid, pending") look the same. More than six pieces are not offered.

**One reading (`cutTo`).** The table's cells alone are handed to the reader, each at its own row and column, so names, months across, totals, notes, merged cells and kinds are read by the rules they have. What a figure wears and which are
hours is worked out from the table's own cells. The names of the columns are given over the whole row of names, so a name that stands in both tables is "Qty" and "Qty 2" in whichever is counted: the kept sheet finds each column by the
same rule (`PORTAL.sources.labelled`), never the other table's.

**What is kept (10202)**: `source.table` { names, beside: the names of the others, c, r, h: its box among the sheet's rows that hold something } or { whole: 1 }, and `source.tables`, the list the page offers. A Save, a newer file, a folder
and a drive find the table by its names (`tableOf1`; told with `bides`), of two alike the nearest; where the empty column between them was filled in, by its own names and the others' (`tablesBy`), so a column typed at its right is its own
and the other table stays out. A source that keeps nothing of it, from before this step, goes on as it is: read as one, it keeps every column; with one table's columns alone, it gets none of the other's. `linesOf` knows which rows of the
kept sheet are the table's.

**A text file (10203)** in which two tables are proved, or of which one was chosen, is kept as a sheet, as a workbook's is, so the other table is not lost from the page. Any other text file is kept as before: read as one, its
choice is in the window alone, not on its page.

**The next reading of a source that stands (10202, the review of 27 December 2026, 8117335292; `stays` of `tableOf1`).** A list under three facts may be proved a table of its own; the next file has two facts, or none, and proves nothing. The source
then found "its table" in the part at the left of an empty column, by half of its names, and the columns at the right were gone. So, **with nothing pressed, no reading of a source loses a column that the source has and the new cells still hold**:
- where names of the source stand outside the part found for it, and the sheet read as one has them, the sheet is read as one. The part is kept only where the sheet as one would hold no more of the source's names (it may take a row of the list for the names);
- on a sheet that proves nothing the part is kept only while a table the source knew beside it (`source.table.beside`) still stands beside or under it, and nothing it did not know: a new column behind an empty one, or a next section, belongs to the
  list. Else the sheet is read as one, as it always was;
- **a person's press wins** (`source.table.by`): the table pressed is kept whatever else came. A name of its own that its table no longer has, but the other table always had too (a Date in both), is the other one's and does not count as lost.
  Where the two pull against each other, the press is what holds. Only where the part pressed is itself cut in two is the sheet read as one, since the table pressed is then not there;
- a file that does not bring the table pressed leaves its names with the source (`away`), and the next one that has it is read by it again; "The whole sheet", once pressed, stays through such a file as well.
**What a person chose belongs to the reading it was chosen on (the join with step R-Filter-2 and the review of 27 December 2026, 8120036553; `pgTurn`).** Each table of a sheet, and the whole sheet, is a reading with columns and choices of its own (their
kinds, averaged or added up, what waits, a heading typed anew and the name its file gives it, how a column was before its kind was changed, the columns that are away). As another reading is counted, all of it is put aside whole (`apart` of the record, an
entry a reading), and the one counted takes up what it left itself, exactly as a newer file finds its source: `pgAlign` and the reader (`pgBides`) see the record that reading left. Counted for the first time it stands as if nobody had chosen anything.
**Nothing is handed from one reading to another, in no direction**, also not from a table to the whole sheet or back: that somebody has to choose once more on the whole sheet is accepted, for a wrong average is worse. It was mended twice before by asking,
on leaving a reading, whose a choice is, by the heading it stands under; two tables may share a heading, so that always found one more way across.
- **What they share is the key** of a column of the same heading and kind (`pgSleep`): a chart, its filter and its look go on, as with a newer file. Nothing kept by that key may carry a choice across: the Kind of a figure of one's own (`tot` of the look,
  `IN_LOOK`) is put aside too, and a step of the look's Undo taken on another reading leaves the Kind of this one (`counts` of `templates/views/data.js`). What a chart was told itself ("average") is the chart's and stays.
- **A table is a place on the sheet first, its names second, and one place is never two tables** (the review of 27 December 2026, 8122160842). Before, a table was found by its names alone, also at the Save that changed them: with two headings typed anew the
  press was forgotten, of two tables with the same headings the other one was counted (15 for 180), and a next file with one such list was refused. Now one place in the code answers which known table is which table read, for a Save, a table pressed, a newer
  file and what was put aside: `tablesKnown` (what the source knows), `tablesHeld` (a Save), `tablesMet` (a file), `tablesKept` (what it goes on knowing). A reading is linked to its table, never looked up again.
  - **At a Save the place decides**: rows and columns put in, taken out or moved take the tables along (`tablesNow`; the sheet notes its moves, `rowNow` of `templates/cells.js`), a heading typed anew does not. One, several, all of them, the names of the
    other table, two that change places: the press and every choice stay with the column they were made on, and the name the file gave stays beside each (`file`). Only where the line of names is gone do names decide. Where nothing parts the tables any
    more (the empty column was filled in), what is typed at the right of a table is its own as far as the next one.
  - **A newer file is matched by names and place together**: half of the names, those the file gave before those typed since. Tables with the same headings are told apart by their order on the sheet, so a title line more or a longer list over them changes
    nothing (`spot`: the place in the file, whatever a Save moved). Two tables turned round in the file: the names say it; with the same headings nothing in the file does, and the order holds.
  - **A table once known stays known (10200, the review 8126631718)**: one that is not in the file waits in `knew` of the record, with its choices. Until then one that nobody had pressed was forgotten with the first file without it, and the next file, with it alone, passed
    for the table pressed, whose headings it shares: the press went over to it, and an average with it. A file that brings such a table alone is that table's first reading (`blank` in `pgOthers`). **Its end (`KNEW` in `tablesKept`)**: a table somebody pressed or chose something on stays, one with the
    same headings as such a one too, and the one the file is; of all others the last six, the newest first. One let go leaves its columns' keys (`lost`), as a column that is gone does, so its charts wake up when it is back. A source on whose tables nothing was ever counted by itself keeps none. One list alone with the headings of the one counted, or of both, is the source's
    next reading; with those of the other one it is that one's; with neither it is as without this step. The table pressed is counted again as soon as a file has it, also after rows were added (Add) or another table was counted meanwhile.
- **A table counted for the first time is a new source**: everything a new source starts with is there and empty, never missing. `face` empty (missing means a source from before the names' rule: 7:30 was called 0.3125 and the filter held on it was
  dropped) and the names in `dims` empty (else $20 is called 20 where the other table has a 20). Of the fields of a record: `cols`, `sums`, `labels`, `month`, `said`, `told`, `forms`, `mixed`, `unit`, `words` are the reading's own, read off the sheet; `avg`, `was`, `lost`,
  `kinds`, `waits`, `alias`, `face`, the names in `dims`, and of the look `tot`, `per` and the form a per cent was made with (`pgLookOf`) are put aside with the reading and empty in a new one; of `source`, `table`, `under`, `head`, `line`, `names`, `fresh`, `missing`, `wear` are
  read anew; everything else is the sheet's or goes by a column's key and is taken along (`typed`, `sheet`, `calc`, `links`, `filters`, `checks`, `names`, `keys`, `given`, `counted`, `built`, the rest of the look).
- **A column made a per cent as a whole** (`per` of the look, step R-Total-2) is a choice of its reading: every way a source is read begins with `pgBare`, then `pgChose`, then `pgNoted`, and `pgTurn` begins with `pgBare` too.
- **The sheet's look finds its columns by the line of names of the table that is counted** (`top` of `templates/sheetface.js`), never by the sheet's first row, which may be another table's: a per cent made on Goal of the lower table averaged its Fee (60 for 180).
- **A newer file is read by the choices of the reading it brings** (`pgOthers`, `notes.turned`): one that holds the other table alone is that table's, and the one pressed is remembered (`away`); one that holds two others is the whole sheet's.
- Rows added (Add) go into the table counted and take its kinds, as before. A source of one table has none of this: its record is as it was, value for value.
- **As it is without this step**: the whole sheet as one, with one heading twice in one line ("Qty", "Qty 2"), the first of them typed anew: "Qty 2" is called "Qty" from then on, and the next file, with both again, takes the choice of the first for none.
Held by `tools/check-kindpressed.mjs`: every order of acts (each reading counted, a kind or a per cent, one heading, two or all of them typed anew in either table, a Save, a file with both tables, the one or the other, an Undo) in four layouts, for tables that share no
heading, one, two or all of them, every column's kind and rows beside the sheet read afresh with that reading chosen; and files in another shape, rows and columns put in.
A name that stands in two tables is called by the order they stand in ("Qty", "Qty 2"). Where the other table goes, comes or changes its place, each column keeps its key all the same: the source knows how its table's names were called (`as`), and
the reader says which is which (`notes.called`). Held by `tools/check-nextfile.mjs`: one list in every shape it may come in, file after file, by Replace, Add, a row deleted and saved, a third file, and with a press between them.
A code ("0012", digits alone with a nought in front; never "07:30", "05%" or "05.5", which are amounts written so, the review 8118789679) is never an amount: it takes no other name and no column's look (`CODE` of `templates/names.js`), so it is no 288:00 where hours stood in a column of that name.

**Where it is chosen (10204)**: the window New data source ("Which table do the charts count?", a tile a table, by the cell it begins in, and the whole sheet as one) and one line over the sheet on the source's page (`tablesAsk` of
`templates/views/data.js`), which stands as long as the tables are proved, else until the sheet is said to be one. A press there reads the sheet as its file is read (`pgTableAt`, `counted`, below). The charts that would lose a column are named first, as Column
kinds names them; each column lost leaves its key behind (`lost`), so the first table chosen again wakes its charts; Undo is offered until the next change of the source. What is not counted is named wherever a file is taken (`left`, "Another
table of this sheet is not counted"). **The rows said of a table are the rows it has once pressed**: the reader itself counts them (`rowsOf9`: `anyRead` of that table as far as its rows), so a remark under it, a Total and months
across it are taken as they will be; never a count of its own. Rows added to a source (Add) lay its sheet anew from its own table, as before; that the other one then stands in Earlier versions alone is said before.

**A table pressed on a source's page is read by the very way of a file with that table chosen (10204, the reviews of 27 December 2026).** Until then the button read the sheet's words by a way of its own, and every fault that was found stood
in what that way did not know: an amount called otherwise (177 for 140), dollars and euros added up (65.5), a remark counted as a row. So there is no second way any more. `PORTAL.ingest.counted(record, table)` is the one door:
- **`keptIn` turns the kept sheet back into the cells its reader got** (`gridOf` the other way round): figures with the form their file gave them, hours, days, merged cells, each at its row; a text file's words with its separator. They go through
  `anyRead` with that table chosen, so names, money, notes under a table, totals and kinds are read by the rules a file is read by, and `pgAlign` puts the answer on the source as it does with a newer file: kinds, looks, groups, filters,
  formulas and renames go along, a column that comes back finds its key and each amount the name it had (`pgCalled`, `faceKept`: a column that leaves remembers each of its amounts as it was called, at most 5,000).
- **What the kept words do not say is noted as the file is read**, in the list of tables the source keeps (`source.tables`; only a sheet that has one): for each table its box and, by a column's heading, what its cells wore (`how`: a per cent's
  decimals, that "5 Jan 2026" was a day, a month or a year and no words, digits that were words, the money of the file), a text file's `sep`, the cells a pivot table stands on (`set`). A Save finds them again by the place of the table and of each column (`howKept`, `keysWere`). No cell is kept
  otherwise for it, but a day or a per cent is written as the counted table reads it, as with a file.
- **A column that holds both is never decided by its majority**: a day typed as words among days, "25%" as words among per cents, a month among days, a figure among digits typed as words. Each cell that is not what its word would be taken for
  is noted by itself (`odd`: its row, its word, what it is, the first word of its row), and at a Save goes on to the cell that holds its word, also where rows were put in, taken out or sorted (`oddKept`). More than 5,000 of them in one
  table: those columns are read as their words stand.
- **A source from before this step has no such notes, and nothing is guessed** ("?" in `how`). Its page offers its tables once it was saved, or with its next file, which brings the notes. Until then a column says what the kept sheet shows: money
  and hours as its cells wear them, days as words, and a figure that wears a per cent is one only where other cells of its column say theirs as words ("80%" beside 0.3 shown as 30%). A column all of whose cells are 0.51 shown as 51% keeps 0.51,
  as it stood: a person may have chosen that form.
- **A form a person chose by hand only draws** (F334): the reader is told the file's form, the sheet keeps the person's.
- **What a column was waits with its own table** (`apart`, above): a figure stays a figure, added up or averaged, so a euro typed among its dollars while the other table is counted is said when it is back, never added; each amount keeps the name it had; how
  its table's names were read by (`line`) and how the file wrote its figures (`forms`) wait in the list until a newer file.
- **What it does not do**: a day of which the file showed the year alone is kept as that year once its table was counted.
- Held by `tools/check-tablepressed.mjs` (`tests/test_twotables.py`): made sheets of two tables, as workbooks and as lists, with money, per cents, hours, days, codes, totals, remarks, holes, merged cells, columns of two kinds, a Save and a newer file in between, value by
  value against the source made from the file; sources as they were made before the step; and by the door's own row of `tools/check-namesdoors.mjs`.

`PORTAL.cells.tables` of `templates/cells.js`, which offers a formula the tables of the sheet in hand, is not asked: it parts at every empty column, which is right for an offer and would cut a list in two here, and it reads the sheet's
model, which the reading worker has not. The walk's block "R-Read-1" holds that both find the same places. Held by `tools/check-twotables.mjs` (`tests/test_twotables.py`), the presses D88 and F295, `check-floor` and `check-aswritten`.

## A list printed page by page (step R-Read-3, 28 December 2026; decisions 10232 to 10234; the point D107)
A list printed page by page holds its titles and its line of names again on every page. They counted as rows of data: a column of figures held words and was a figure no more, and a chart showed a member called "Region".

**10232, which line is no row (`pagesIn`, `saysNames` of `templates/ingest.js`).** A row under the names that says the whole line of names again: two names at least, each in its own column, nothing beside them; capitals and spaces do not count. And only
where the file itself shows that it is no data:
- a name of it is a word that stands over a column of figures or days, or, in a list of words alone, no word of it is a value of its own column anywhere else ("Anna, Sales" twice in a list with no names is a row that stands twice);
- never where the names hold a figure over figures (`figured`), a day over days or, in a list of words, a code over codes (`asRow`), nor where they begin with a word for a total: that is a row taken for the names.
**A row that says some of the names only is a row, always**: "Region" as a member of Region, "Region, Month,", a list of one column in which its own heading stands, the names with a word beside them.
The lines over it go with it where they are the ones over the first names, each at its place (a title, the upper line of a heading over two lines); a title otherwise ("Page 2 of 3"), a section's own title, "Carried over" are what they were.

**Left out by the way title and total rows are (`rowsOut`, `body.pages`), never by a second list**: "Count them" stands before it, counted they never decide what a column is, and a group's total row finds its group across a page. Which line holds the names
(`twoHeads`) and whether a source was once misread (`asRow`) is asked of the rows without them (`pagesOff`, `best.off`). A line right under names said again is a row of that page, never a note (`notedOf`). Only in a workbook and a text file: a page's tables
and a JSON file are read as before.

**Two tables or one list.** Two tables of the same names one under the other and a list printed on two pages are cell for cell alike, so this rule does not decide it. "Which table do the charts count?" (10200, 10201) is asked first and as before; a table
that is proved or pressed is cut out before this rule is asked and holds no second line of names; where the sheet is read as one that line is no row, whichever it is.

**10233, it is known for as long as the source stands.** `source.again` keeps the line as the file said it (as `lineAs` writes it). So a heading typed anew in the first line of names, or a column put in, makes no row of the others; one typed anew in the line of
names of another table of the sheet neither (`namesBy`). A Save, a kept sheet's lines (`linesOf`), a table pressed and a copy ask it; the sheet in Edit asks the same of what is typed there (`addNames` of `templates/cells.js`), so its line of totals counts as the Save will.
A repeated line in which a person types another name says the names no more and is a row.

**A source kept before the step opens as it was**: its record says how many rows it has, and its page finds as many. From its next Save or file on they are left out, and that is said. A column that those words had made a grouping stays one, as if a person had
said so (`kinds`), so no chart loses it; Column kinds makes it a figure.

**10234, a text file with such lines stands as a sheet** (`asSheet`), as one that holds two tables does (10203): else they would be gone from its page and its download. So, as under a workbook's sheet, the app's own line "All 10" does not stand under it.

**Where it is said**: the window New data source ("2 lines that repeat the names: not counted.", with Count them), the line over a sheet typed by hand after its first save, a line a sheet in the window of a workbook's sheets, the window of a newer file, a
folder's and a drive's notice and what autopilot took (`left`, with the line the first of them stands in), and after a Save that leaves them out for the first time.

Held by `tools/check-printed.mjs` (`tests/test_printed.py`): files on paper; ordinary files beside the reader without the rule, as a new source, as the next file and after a Save, value for value; lists printed on pages beside the list alone; two tables of the same names; a source from before; red with each condition
taken out (`LOOSE`). By hand: the point D107 (`tests/rr3/`: a source as the version before kept it).
