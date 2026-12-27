---
paths:
  - "templates/core.js"
  - "templates/register.json"
  - "templates/profile.js"
  - "tools/check-profile.mjs"
  - "templates/datarules.js"
  - "tools/check-datarules.mjs"
  - "tests/test_datarules.py"
  - "templates/judge.js"
  - "tools/check-judge.mjs"
  - "tests/test_judge.py"
  - "templates/masters.js"
  - "tools/check-masters.mjs"
  - "tests/test_masters.py"
  - "templates/grid.js"
  - "templates/gridsheet.js"
  - "templates/formula.js"
  - "templates/cells.js"
  - "templates/findbar.js"
  - "tools/check-cells.mjs"
  - "tests/test_cells.py"
  - "tools/check-grid.mjs"
  - "templates/styles/gridedit.css"
  - "templates/shell/admin.js"
  - "templates/sources.js"
  - "templates/views/data.js"
  - "templates/bringin.js"
  - "templates/ingest.js"
  - "templates/views/sheet.js"
  - "templates/views/lib/widgets/reading.js"
  - "templates/shell/documents.js"
  - "docs/plan-data.md"
  - "docs/briefs/DA*.md"
  - "docs/handoff-data.md"
  - "tools/perf/volume.js"
  - "tools/perf/volume-files.js"
---

# Data Factory: the data build, a data source's own page, and the third surface

The binding rules, each by its owner's words in short. The full text is `docs/reference/data.md`: read the part you change there before changing it. A step of the data build (DA0 to DA10, `docs/plan-data.md` Part A, `docs/briefs/DA.md`) writes its rules into both (the reference in full, here the rule in one line). **The rules of the list Data sources and of a data source's own page (steps DA3a on) stand in `.claude/rules/data-page.md`** (split off on 21 December 2026, when this file reached its 200 lines), **those of a sheet of cells and the one table engine (DA4a1, DA4a3, DA4b, TE1a on) in `.claude/rules/data-sheet.md`**; a step writes its line into the file its subject belongs to.

## The owner's standing choices (20 December 2026)
- **The Data screen is the data source's own page** ("Its own page"): the route `#data-<id>`, opened from its tile in the Data Factory on the home and from a dashboard's one button "Open in Data Factory"; never tabs inside a dashboard.
- **The place is called Data Factory** ("I would like to call this Data Factory"; chosen "Data Factory; a data source"): wherever the place is named (the home's kinds, the phone's tab bar, Admin Control's third column), French Fabrique de données, Spanish Fábrica de datos; one thing inside it stays "a data source"; the id in code, the kept switches and `register.json` stay `data`.
- **The list is named Data sources (the owner, 20 December 2026, with DA3b3; decision 9057)**: "On the main page, let's rename [it] as "Data Sources," not "Data Factory." "Data Factory" is the name of the capability. Every source is called a data source."; chosen "Everywhere the list is named": the home's kind (`#docs-kind`, the value stays `data`), the phone's tab bar, New's line `docs-new-src` (until step DA3d1: it reads New data source since), a dashboard's tool `sheet-sources` and every sentence that sends the reader to that list ("Kept up to date in Data sources", "Remove one in Data sources first.", "… set aside: Data sources, Older sources") read Data sources, French Sources de données, Spanish Fuentes de datos; the capability stays Data Factory (Admin Control's third column, "Open in Data Factory", the Help where it names the capability, the rules' and the code's words); where a line below or an older section says the home's kind or the tab reads Data Factory, on screen it reads Data sources.
- **Admin Control's third column** ("Third column, but not all capabilities may be relevant for data"): a row that does not belong to data shows a dash, never a switch.
- **What gets a row of Admin Control** ("if something we develop can be reused in other capabilities ... one single engine ... then we will have it in admin control"; what is core to data alone: "No need to add them in admin control"): of the data build only what also shows on dashboards or slides gets a row, the mark on a chart where data is short (DA5) and "Where this comes from" on a chart (DA9); profile, the cleaning steps, checks, business rules, hand-kept tables, master lists and links get no row and no switch; About this data stays always there.
- **Which rows have a place on data** ("The five proposed"): Chart (`chart`), Upload a file (`up`), Connect a folder (`fold`), Connect a drive (`drive`), Collect while reading (`collect`); every other row of 20 December a dash. Since step CC1 `chart` and `collect` are a dash too: no chart is made of one column (`.claude/rules/data-column.md`).
- **The data's mark on a chart** ("Off on slides", built in DA5): on dashboards it starts on, on slides a switch that starts off (a row's `offAt`), a dash on data.
- **The Data Factory is for source files only** ("Data Factory should be only available for source files, not for connected dashboards"): a dashboard drawn from other sources (kept with `of`) has no page and no tile there; its columns and links are its source's since DA3g.
- **In parallel, on its own branch; build on, stop on review**: a step is merged when its checks pass and the next starts, until the owner says "I want a review".
- **How it is built**: one worker session a step on a branch of its own, the coordinator reviews and merges, the owner speaks with the coordinator only; the coordinator chooses the model a step (the owner, 21 December 2026: Opus where the build is simple, Fable where it is not; before: "Fable for every step").
- **Earlier and still standing (observations 59 and 99)**: from files or hand-kept, asked once; profile, clean, validate, map, relate and business rules; kept in this browser, shaped for an account; rules first, no model; on screen it is called a data source.

## Data Factory: one place for each thing (the owner, 20 December 2026)
- **Nothing twice** ("we are not duplicating the same thing in Data Factory and dashboards"): the place is Data Factory on screen, one thing in it a data source, ids stay `data`.
- **The acts on data live in the Data Factory only**: Newer file, Folder, Drive, Column kinds, Add a column, Link with another file, Edit the figures stand on the data source's page, once (moved in DA3); a dashboard only reads: one button "Open in Data Factory" and its file's name.
- **One list**: Your data sources becomes the Data Factory on the home; the New menu's line opens it; what a line did is on each tile and its page.
- **Facts and checks are shown in the Data Factory only** ("Facts and checks in Data Factory"): About this data on a dashboard stays exactly as it is, reads the same rules, gains "Open in Data Factory" (DA3); the mark on a chart leads there (DA5).
- **A two-way engine**: a dashboard made from a file makes the file a data source; a data source feeds new dashboards and slides; one Bring in window serves both.

## One profile of a table (step DA1a, decisions 9003 to 9007)
- **One profile, `PORTAL.profile` (`templates/profile.js`, pure)**: `of(table)` a column's facts, `quality(table, o)` what is off, `say` and `line` the words, `shape` what the register's suggestions take, `empty` the names that say nothing; never a second reader of a table for its facts (`tools/check-profile.mjs`).
- **A table is plain values, no row copied**: a page's kept record as it is (`rows`, `cols`, `dims`, `sums`, `avg`, `labels`, `month`); the engine's lines through its one adapter (`tableOf` in `reading.js`: `at`, `months`, `vals`).
- **Asked once, only when the window opens**: the full profile per list of lines (the ledger's `once`), never as a page starts or on a draw; what a page counts as it draws is the lean pass (`lean`), as before; the lines twice stay `PORTAL.ledger.twice`, handed in.
- **The words in one place**: a finding's words only in `say` (the place that draws hands in how it writes a count, a share, a figure, a month and a row); `line`'s sentences through the app's words (French, Spanish).
- **About this data stays word for word**: `quality()` and `dictOf()` ask the profile and walk no line; a measure's whole is the engine's one sum; no new fact on a dashboard, no row of Admin Control.
- **Read in the engine's own script** (`shell.html`, before `views/lib/widgets.js`), so a downloaded file's engine has it by itself.

## The profile in Bring your figures (step DA1b, decisions 9008 and 9009)
- **A column's fact comes from the one profile**: Bring your figures' line says `PORTAL.profile.line` of the reader's result as it is, under its sample (at a phone's width under the line); asked once a read (the ledger's `once`), never for a search; a column left out has none; never a fact worked out in a window.
- **The suggestion's shape**: a place that holds a table asks `PORTAL.profile.shape`; the idea engine and the phrase reader, which hold a description and a sentence, keep their own; the walkthrough holds that both give the same suggestions.

## One grid (step DA2a, decisions 9010 to 9015)
- **One grid, `PORTAL.grid` (`templates/grid.js`)**: every place that shows a file's rows draws through it: a data source's page the one sheet (step TE2d, `.claude/rules/data-sheet.md`), a dashboard's lines window until TE4 a description (`n`, `cols`, `at(i, c)`, `foot`, `said`); never a second table of cells, sort, pager or cell code beside it (`tools/check-grid.mjs`).
- **Drawn only where it shows**: the rows in view and a few around them are elements, the rest space; one fixed row height; the head and the total's line held in place; a table with its row count for a screen reader; arrows, Page up and down, Home and End move through the rows.
- **Its rules are pure and first**: `order` (a search, a sort, each column's filter), `slice` (the rows for a scroll), `clean` (a filter as values: `{ in }`, `{ min, max }`, `{ from, to }`), `offers`, `chip`, `column`; values in, values out.
- **A value is asked when first needed**: a row's when it is drawn, a column's once when a sort, a filter or a search asks it; never the whole file as a window opens.
- **A column's filter is the engine's one list of a filter** (`PORTAL.kpiHost.pop`, grown by `fields` for two ends) and its chips the engine's one line (`PORTAL.kpiHost.chips`); what it offers is the one profile's values (`all`, `months`), never a second count.
- **A grid's filters are the place's own**: they end with its window and never touch the page's filters.
- **Read in the engine's own script, after the profile** (`shell.html`), so a downloaded file's engine has it by itself.

## One grid, edit mode (step DA2b, decisions 9016 to 9019)
- **Every grid of typed cells is `PORTAL.grid` in edit mode** (`mode: "edit"`, `id`, `cells`, `max`, `note`, `said.change`); `PORTAL.gridWith` is only its old name; no other script builds a table of cell inputs or splits a paste into cells (`tests/test_grid.py`).
- **Its rules are pure and first**: `table`, `paste`, `more`, `less`; the limits (`max: { rows, cols }`) and the words under the grid are the place's, never the grid's.
- **One drawing of rows for both modes** (`rowsOf`): only the rows in view are elements; the row being typed in stays the element it is, so its cell keeps its place and its caret; the headings stand in the head.
- **What a place and the walk read stays**: the element's `id`, `input[data-r][data-c]` (row 0 the headings), `#<id>-row`, `#<id>-col`, the note with `role="status"`.
- **Its look is written once** (`templates/styles/gridedit.css`, put into both stylesheets by `shell.html`); a place says only where it differs, under its own window's name; the grid's classes are its own (`gd-…`), never a house class.
- **A column's head keeps two slots**, its kind's icon (`.gd-k`) and a health band (`.gd-b`), empty until DA3 and DA5; `mode: "edit"` is DA2b's addition, never a second grid.

## Checks on a data source (step DA5a, decisions 9230 to 9239)
- **One set of rules, `PORTAL.datarules` (`templates/datarules.js`, pure)**: `KINDS` (six), `clean`, `propose(profile, cols)`, `check(table, checks)`, `health`, `say`, `found`, `head`, `all`, `lines`; it asks the one profile and never works a fact out itself (`tools/check-datarules.mjs`).
- **A check is values, picked and never written**: `{ id: "<kind>:<column>", kind, col, ... }`, one of a kind a column; proposed by fixed thresholds from the profile; cleaned by `clean` alone.
- **Kept as the record's `checks`** (carried by `PG_CARRY`; no migration), changed by the shell's one act `pgChecks` (`pages.checks`): `pgSave`, then `pgFresh`; the page stays.
- **Worked out once**: the issues once per list of rows and list of checks (the ledger's `once`), a column read once (`checkCol`); never at a scroll, a sort or a key; the profile not asked as the page opens (budget `data.checks`).
- **Marked, never blocks**: a column's card's section Checks in the one side panel (the head's tile `#ds-health` and the panel of every column are out of the code since step CC1), the head's band `.gd-b` (`band(c)`), Show them through the grid's own state `only` (`PORTAL.grid.only`); nothing is changed.
- **No row of Admin Control, nothing on a dashboard** (`quality()`, `dictOf()` stay); the health counts the kept checks alone.
- **A source's health on its tile (step DA5b, decisions 9256 to 9261; its group in the bell out of the code by step CL7)**: two counts kept with the head (`health`, by `PORTAL.sources.health` in the store's `cutFor`, the record's own `issuesOf` on the table the page shows, columns of one's own included; `healthOf` reads them back), so no row is read for them; the home's tile says `PORTAL.datarules.head`'s words in its line (`.doc-health`, amber where found); a save, a newer file, a folder's or a drive's follow at once.

## Business rules, the rules (step DA6r, decisions 9983 to 9987): rules built, screen to come
- **One part, `PORTAL.judge` (`templates/judge.js`, pure; no page reads it yet)**: a rule is values (`clean`: `{ n, cols, list }`; a tree of conditions, eighteen words by what the column is, a negation the exact other half; one to three results); mark is a Yes/No column, set a value a named column, put in a group the source's one column Group, the first rule in the list that holds wins, never a file's column changed; no limit cuts in silence (refused in words by `why`, `keep`, `tryOn`, `read`; a rule kept whole or not at all); a value kept and compared as the file holds it (`<`, `>`), cleaned where it is drawn; across sources a condition's pair of columns is values (`col` or `by` here, `to` there) held against the one offer that asks `PORTAL.sources.linkable` (a pair not offered, two headers: refused in words); `run`, `tryOn` and `line`, `say`, `choices`, `choose`, `read` in three languages, its words in the file until the screen's step (`tools/check-judge.mjs`).

## What changed since the last file (step DA10r, decisions 9988 to 9991; rules built, screen to come)
- **One set of rules, `PORTAL.newer` (`templates/newer.js`, pure, not yet read by the page)**: `compare(before, after, slices, o)` in runs, `acts`, `say`, `line`, `keep`, `clean`; eleven kinds of finding, each its count, three examples and the acts that fit (`ACTS`: names of what the app has already); **one way to compare**: columns by `PORTAL.versions.match`, a row by `PORTAL.sources.cells` and `PORTAL.versions.rowKey`, rows by the column `PORTAL.profile.id` names, else by `PORTAL.versions.changed`; every fact the one profile's (`one`, `more`, `rows`, `alike`), rows twice the ledger's (`PORTAL.ledger.twice`), never worked out there; no row lost: the rows before, with those new and without those gone, are the rows now (`tools/check-newer.mjs`).

## The build's ways
- **Rules first**: a step's pure rules in a file of their own (`PORTAL.<name>`, values in, values out), checked by `tools/check-<name>.mjs`, before any screen code.
- **Grow, never a second**: never a second grid, profile, list of sources, picker, undo, panel or window; the data build grows what exists.
- **No trade named**: the data layer is shaped for things with IDs, a parent column, metrics apart from a dashboard and plan beside actual; no project, sales or people capability is built.
- **Bad data is marked, never blocks**; friendly, never "just a screen of cells".
- **Kept in this browser**, as every source is; nothing new is sent anywhere.

## Volume and speed (step DA3p1, decisions 9090 to 9094)
- **No step sets a stop on a file's rows, columns or data** (the owner, 20 December 2026: "Do not set any minimal number of rows, columns, or data"; 250,000 rows is the guarded speed on an ordinary laptop, never a ceiling): a large file is read, and the only word for it is the memory card, where the device is short; a limit that guards something other than size is named with what it guards.
- **Measured, and where**: `node tools/perf/volume.js [rows] [cols] [csv|xlsx] [laptop|slow]` (or `matrix`) brings in a made-up file (`tools/perf/volume-files.js`: seeded, never kept) and times everything a reader does with a data source; the tables, the memory held, the stops found and what is slow stand in `docs/reference/data.md`, "Volume and speed, measured"; never run by the unit tests.
- **Guarded by counts, never by milliseconds**: the steps `data.*` of `tools/perf/budgets.json` (`node tools/perf/budget.js`, at 250,000 rows by 12 columns) hold that a scroll asks no column and no order, a sort is one order, a column's filter asks the profile once and a tile of the list reads no row; the grid counts its own passes (`gridCol`, `gridOrder` by `PORTAL.ledger.did`); a step that makes the work smaller lowers the ceiling.
- **A source's rows read only when it is opened (step DA3p2b, decisions 9113 to 9118; "read only when its page or a dashboard of it is opened")**: the app's start reads each source's head alone (`PORTAL.ingest.head`, `pagesData` holds it; a source of 59 rows by 12 columns or fewer whole); one place reads rows, `pgLoad(id)` (`PORTAL.sources.needs`: the source, a drawn dashboard's own, its links; once a visit), and every reader waits for it (the router's `pgWait`, `pgThen`, a chart elsewhere "Reading the figures…" then its holder's `again`); a head is never kept as a record; Present, Download, Preview and the lists of every source's charts are held until the rows they name are in (`pgHold`); the home's tile reads the summary kept with the head (`PORTAL.sources.brief`, `tile`; "Keep a small summary"); counted `headGet`, `partGet` (`data.start`, `data.page`, `data.pageAgain`).
- **No reload of the app after a save on a data source (step DA3p2c, decisions 9133 to 9137; "Super speed, maximum performance")**: one rule follows every save, `pgFresh(id)` (`templates/shell/documents.js`; `pgAgain`, a newer file's `choice`, the watch's `wtAgain` call it): what the app learnt of the source at a first drawing is forgotten for it and every record that draws from its rows (`PORTAL.sources.readers`, `needs` read the other way: `PORTAL.kpiHost.renew`, `PORTAL.kpiLive.eng`, the dashboard's `sheetAgain(key, true)`), their routes are made again (`pgRoute`) and the page that shows is drawn again in place; a dashboard that does not show is drawn when it is opened next, never then; nothing is read back from the store; the source's page keeps the reader's place (`draw(keep)`: scroll, search, sort, filters by a column's key, a grouping's values by name; the grid's rules unchanged); a dashboard made opens by the router; the reloads left are a source of the portal's own (its block is read as the app opens: Upload, the watch's `wtAfresh`, Restore) and a backup restored; counted `data.save` (`partGet` 0, `headGet` 0). **A reader who has gone on while a source was being kept stays where they are (step R-Behind, decision 10246)**: `pgThence`, `pgAgain(id, from)`; what shows takes the new figures by `pgDrawn` (a slide read, presented, in its editing screen by `api.figures`: stage, strip, panel, linked tables); a dashboard being edited is drawn by its editing screen alone, once no hand holds it (`api.draws`, `dashDraws`; what is held is asked of the pointer and the touch alone, `handMade`, on a slide too: let go by the person's own lift, never by an event the app sends; a slide's small drawing, `mini`, is remembered by how the sources of its figures are kept, `pages.asKept`, no row read), and the new engine takes over tiles, choice and Undo (`over`, `took`); a name that changed is written by `PORTAL.sources.calledNext`, in `pgSave` alone; an act that changes a record in its place takes the names first (`pgWere`).
- **The store's small mends (step DA3p2d, first part, decisions 9146 to 9148)**: a save that changes no row writes the head alone, decided by the store and never by the caller (`putParted`: the lists of `PORTAL.sources.bulk(record)` are the very ones it wrote or read, and the head still carries that writing's mark `rows.v`, read back alone in the same transaction; else everything is written; `headPut` counts it, `data.save` holds `partPut` 0); a handmade sheet's `typed` and its sheet's rows are cut in parts as the rows are (`{ n, parts }` in the head; a record kept before reads as it is; `pgCells` and `pgSheet` give none until `pgLoad` has them); `PORTAL.sheet` writes the sheet in pieces, byte for byte the file the one text gave, at any size; never a limit, cap or warning on rows, columns or data.
- **The grid's and the acts' small mends, and the one sentence (step DA3p2d, second part, decisions 9149 to 9153)**: `PORTAL.grid.order(desc, state, memo)` keeps the rows last found (a sort alone passes over no row, a key typed after another searches the rows found, a column that cannot hold the text is passed over; every answer the one worked out whole); past 15,000,000 points of rows the scroll is scaled so the last row is reached at any number of rows (`rowsOf` `k`, `go`); the total's line is added up after the rows where they pass 300,000 cells of figures and never at a sort (`gridFoot`); more than 30 columns build only the cells in view across; a column's filter asks one column's facts (`PORTAL.profile.one`, `profileCol`); `PORTAL.sources.record` copies no row; what volume the app handles is one sentence from `PORTAL.bringin.volume()`, shown where a file of figures is brought in and in the Help, never written a second time; a dashboard's opening and the reader are named and left (`docs/reference/data.md`).

## A data source kept in parts (step DA3p2a, decisions 9095 to 9099)
- **One pure rule cuts a source's record** ("Keep a source in parts"): `PORTAL.sources.parts(record)` gives a head (`data.rows` as `{ n, parts }`, a grouping longer than a part likewise) and the parts (1,250,000 cells and 100,000 rows a part at most: 25,000 rows at 50 columns; then the long groupings' slices of 100,000 values); `whole(head, parts)` gives the record back exactly; `pieces(head)` how many; a record with no rows is its own head (`tools/check-sources.mjs` 4j).
- **The store keeps a `page:` kind in parts and nobody above it knows** (`templates/ingest.js`): the head under the kind's key, a part under `page:<id>#<n>|<path>`, one transaction; `kept` and `everything` give the record whole, `keep` and `restore` write parts and delete those no longer there (keys read, never values), `forget` deletes them, `follow` carries them with their head; a record kept before reads as it is and is written in parts by its next save (no migration); every other kind is one value as before; never a second store, database or key scheme.
- **Why a source could not be kept is one function, `keptWhy(e)`** (`templates/shell/documents.js`; "Yes, one sentence"): the browser's room is full (`QuotaExceededError`, or `navigator.storage.estimate()` used up) says how much it keeps for the app and what helps now; storage that cannot be used keeps the sentence as it was; every path that says a source could not be kept asks it (`pgFail(e)`), in the three languages.
- **Guarded by counts**: the store counts `partPut` and `partGet` (`PORTAL.ledger.did`); the budget `data.keep` holds that a save at 250,000 rows writes each part once and reads none back; the measures stand in the reference. (since step VS1 a save writes the parts that changed alone: `partPut` 1 for one cell, with `versPut` 1 and `versPart` 1; `.claude/rules/ingest.md`)

## Names matched to one list (step DA8r, decisions 9992 to 9995): rules built, screen to come
- **One set of rules, `PORTAL.masters` (`templates/masters.js`, `tools/check-masters.mjs`), read by no page yet**: it grows the one rule of look-alikes and never writes a second (`PORTAL.profile.alike` has the say on what it is handed: as it is, without accents, without a company form, words in one order; two neighbouring letters swapped, then one letter apart, on `PORTAL.sources.header`'s letters); sure, likely, none (a two-letter ending without points after one word or a figure, "Rice 5 KG", is never sure), with why in words, in three languages in the part until the screen's step (`WORDS`, `o.lang`); what was accepted is values cleaned by `clean` and played again on a newer file; a grouping reads the right name through today's Group values (`group`), the source's words stay; a long column is asked in runs (`ready`, `some`).

## The third surface, Data (step DA0, decision 9000)
- **Three surfaces in one order**: `PORTAL.core.SURFACES` is `slides`, `dashboards`, `data`; `surface("data")` is `data`, the page kind `data` is a data source's own page.
- **Only a row that belongs to data carries a `data` state** in `templates/register.json`; a row that names none has none there (`cleanRow`), which Admin Control draws as a dash.
- **"Later" until its step**: a state `later:<step>` shows the word, never a switch; a switch is shown only where it works (`on`).
- **"Not on all" counts Data only where a row has a place** (`differs`): a dash never lists a row; a row whose Data says Later is listed.
- **The three cleaners of the switches change together**: `PORTAL.core.clean`, `admin` in `engine/company.py` (`ADMIN_SURFACES`), the store's in `functions/api/store.js`; a kept value of before reads the same.
- **The guards' "both surfaces" stay Dashboard and Slides** (observation 275), and no entry of `tests/core_engine_allowed.json` is made for the Data column: the third surface has its own rule, (g) of `tests/test_core_engine.py` (a row is `none`, `later:DA<n>` or `on` there; `offAt` names `data` only where `on`; a row `on` there is asked there), with `tools/check-core.mjs`, block "the third surface, Data".

## The names taken
- **Steps are DA0 to DA10**; a source's kept list of cleaning steps is `prep` (`PORTAL.prep`), the data's rules `PORTAL.datarules`; never `recipes` (the slides' When … then).
- **Decisions 9000 to 9199 are the data build's** (`docs/adr/index.md`).
- **A presentation's own source (step OP1, decision 5981)**: a file's chart figures stand on one source marked with the presentation's id (`deck` on its owner entry), a tab a chart; it stands in no list: every list, count, offer and sweep asks `PORTAL.sources.tabs.apart(list)` (`pages.apart()` in the shell), never the mark; it goes with the last slide that draws on it (`tbFigsGone`), else to that slide's presentation (`tabs.decked`).
