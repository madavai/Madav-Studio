# The data capability: plan of the first build

> Step CL1 (19 December 2026, the owner's cleanup) deleted the briefs, build documents, mocks, screenshots and published copies of finished steps that this document may name under `docs/briefs/` and `docs/history/`, and October's snapshot; each stays in git history: `git show d5fbc6c1:<path>`.

Drafted 12 December 2026 from observation 59 (`docs/observations.md`) and its mock (`docs/history/mocks/data-screen-mock.html`,
https://claude.ai/artifact/5Pk3oJ46kMmUh479WfeGTf). **A draft for the owner to correct. Nothing is built until the owner says
"start building"**, and not before the round R1 to R20 and S16 of `docs/plan-editor.md` allows it (the owner decides the order).

**Decided since this draft (13 December 2026), all recorded in `docs/handoff-data.md`, which wins over this file where they
differ**: the build runs in parallel with the slides round, from a separate account; on screen the thing is a "data source" (this
file's "data set"); the journey of `docs/history/mocks/data-journey-mock.html` is the proposal (Data a kind on the home, Create opens the
Data tab, Rules a third tab); the data layer names no trade and is shaped for IDs of things, a parent column, and metrics with
plan beside actual, which are still to be placed in the steps below with the owner.

## Part A. The plan aligned to the codebase of 20 December 2026 (read this first; it wins over sections 1 to 4 below)

Written 20 December 2026 at the owner's word: "[the old name] has evolved significantly in terms of codebase. I want you to review, detail,
understand, and plan your build. That should align to the latest codebase, be it on the UI changes, be it on the centralization of the
code, reusing the existing capabilities, core engine, everything. I don't want you to build completely parallel, different logic.
Everything that we build has to be interconnected and has to blend well. The objective is to connect different capabilities."

Read on main at b719b619 (after #455); brought up to NV1 (#458) and the owner's answers on 20 December. **The detail of every step is
`docs/briefs/DA.md`; every screen is mocked in `docs/briefs/mocks/data-journey.html`.** **Nothing is built; the build waits for the
owner's "start building" in the new account's session.** Sections 1 to 4
below stay as the record of what the owner chose on 12 and 13 December (observations 59 and 99: every choice there still holds);
where they name a file, a step or a screen differently from this part, this part wins.

### A1. What already exists for data (the build grows these; it adds no second of any)

| What the data capability needs | What exists today, and where | What the build does with it |
|---|---|---|
| Read any file | `anyRead` and its rules (`A_DATE`, `A_AVG`, `A_NAMING`, `A_MONEY`, `A_TOTAL`, `A_ACROSS`), in parts in a worker; `IN.any`, `IN.sheets` (`templates/ingest.js`) | Unchanged. What the reader did by itself (title and total rows left out, months across made one column, a column's kind) is shown as the first steps, read only |
| Bring a file in | `PORTAL.bringin` (`templates/bringin.js`): the only file input, folder chooser and way to a drive; ways `up`, `fold`, `drive` as core rows; `dropWhy` | Every way into the data capability goes through it. New data source needs a make of its own (today's make `data` means "a newer file") |
| A data source's record | `portal.pages` (the list, 50 at most, `PG_MAX`) and the record `page:<id>` in the readers' store: `{ title, source, dims, cols, sums, labels, month, rows, kinds, calc, links, typed, filters, of, ... }`; `PG_CARRY` keeps `calc`, `links`, `kinds`, `filters` through a newer file | Grown, never replaced: the data capability's own values (its steps, checks, rules, meanings) are new keys of the same record, added to `PG_CARRY`, so a newer file, Back up, the workspace and the person's own object (`shell/mine.js`) carry them with no new rule |
| A place to act on data | **Your data sources** (U17: `srcOpen` in `templates/shell/documents.js`, its rules `PORTAL.sources` in `templates/sources.js`): each source its line, Upload, Folder, Drive, Column kinds, Link, Edit the figures, Used on, Older sources (DM3) | The Data screen is opened from a source's line here; nothing lists the sources a second time |
| A newer file kept up | Newer file (`pgRefresh`, `IN.page.align`, `IN.page.add`), Watch a folder (U12, `PORTAL.watch`, `shell/watched.js`), the drive (U13, DS1, `PORTAL.drive`) | A newer file from any of the three replays the source's steps; nothing of the watch or the drive changes |
| A column's kind | Column kinds window (`pgKinds`, `BR_KINDS`), `IN.page.rekind` | Becomes a step ("Change kind"); the window stays and writes the step |
| Columns of one's own | Add a column (`pgColumn`), kept as `calc` (`group`, `band`, a formula of two), applied by `derive` in `views/sheet.js`; 12 at most | Becomes steps ("Group values", "In bands", "A formula"); old records read as steps, nothing lost |
| Joining two files | Link with another file (`pgLink`), kept as `links`, applied by `linked` in `views/sheet.js`; one key, 6 at most; budget's `IN.budgetMeet`; `kpiHost.joinOn` | The relations step grows it (several keys, a report of what matched), never a second join |
| A profile of the columns | Made and thrown away: the reader's `notes.cols` (a column's kind, sample, why), `dictOf()` and `quality()` in `views/lib/widgets/reading.js` (About this data: Quality and Dictionary), `PORTAL.ledger.twice` (lines twice) | **One profile rule**, read by About this data, Bring your figures and the Data screen alike (a second reader of a table fails `tests/test_core_engine.py`) |
| A grid of cells | Three: `PORTAL.gridWith` (cells, keys, paste; 60 rows by 12 columns), `openLines` (search, sort, 50 a page) in `reading.js`, `openFigures` and Bring your figures' grid on top of `gridWith`. None holds 200,000 rows | **One grid**, read mode and edit mode, drawn only where it shows; the three places draw through it |
| A mark on a chart | `PORTAL.notice` (`find`, `pick`, `moods`, `lay`), alerts, Needs attention (`attention()`, its "In the data" part), `PORTAL.weather` | The data's health is one more mood and one more part of Needs attention, never a badge of its own |
| Sentences and words | The register (`templates/register.json`, `PORTAL.register`: `sentence`, `choices`, `suggest(shape)`, `holds`), the phrase reader (`PORTAL.phrase`), WORDS in three languages | A business rule is a sentence of chosen words, read and written by the same machinery; each data capability is a description in the register |
| Switches per surface | The core engine (`PORTAL.core`, `templates/core.js`, the table `core` in `register.json`), Admin Control (`shell/admin.js`); its group "Bring data in" holds `up`, `fold`, `drive` | Each data capability is a row of the one table (below, A3, the third surface) |
| Undo | `PORTAL.history.make()` (one line of Undo a place; a stack of its own fails the guard) | The Data screen's Undo is one of those |
| Panels, rails, windows | `PORTAL.panel.build` (cards of rows), the one rail `.seg` (#455), the one field (#450), `PORTAL.win.full`, `PORTAL.sidePane`, `PORTAL.phoneSheet`, `PORTAL.divider`, `PORTAL.chooser`, `PORTAL.sorter`, menus `.mn` | The Data screen is built only from these; a column's card is a panel of rows |
| A chart from a column | `PORTAL.inserts.column` (the chart a column makes), `kpiHost.auto`, Send to (`PORTAL.sendto`) | "Make a chart" from a column and "Place on a dashboard / slide" use them |
| Help | `templates/help/manual.json` (and its steps) | Each step adds its entries |

### A2. What the review found (the owner's feedback, in plain words)

1. **Most of what data needs is already built, but in five places that do not know each other**: the reader's notes, About this
   data's quality and dictionary, the windows Column kinds, Add a column and Link, the dashboard's own `derive` and `linked`, and
   Your data sources. The first job of the data build is to make these one, not to add a sixth.
2. **Three grids, none for big files.** Edit the figures, the lines window and Bring your figures each draw cells their own way, and
   none scrolls 200,000 rows. One grid comes first; the three places then use it.
3. **The profile of a file is worked out and thrown away**, and the quality rules live inside the dashboard engine. They move into one
   rule that the dashboard, the upload window and the Data screen all read.
4. **Names already taken.** "DT1" is a step of the slides round (a dashboard's and a presentation's head, built 15 December), and
   "When … then" and "recipes" are the slides' interactions (`PORTAL.recipes`). The data steps are renamed **DA0 to DA10**, a source's
   cleaning list is called **Steps** on screen and `prep` in code, and the data's own rules are `PORTAL.datarules`, written with the
   same sentence machinery as When … then, never with its code.
5. **Admin Control has two surfaces, Dashboard and Slides.** The owner's own words (16 December) were "the dashboard, data sources, or
   slides". The honest home for profile, clean, check, rules, match and relate is a third surface, **Data**, in the same table
   (a choice for the owner, A6).
6. **Tabs clash.** The owner chose "Dashboard, Data, Rules" as tabs (13 December); since then a dashboard's title row holds its own
   tabs of tiles (Main and + Tab, the slides round's DT1). The Data screen therefore becomes a page of the data source itself,
   reached from its dashboard and from Your data sources, rather than tabs inside a dashboard (a choice for the owner, A6).
7. **Your data sources is already "a place to act on data"** (U17). The home's Data kind and Your data sources list the same
   records; the Data screen opens from both. No second list.
8. **Since NV1 (#458, 20 December) the app lists no built-in page**: every browser gets Brenvo, the fictional company, whose twelve
   dashboards are all pages from files (`sample/brenvo/example.json.gz`). So every dashboard a person has is a data source of the kind
   this build grows, and Brenvo's eight files (`sample/brenvo/files/`) are the build's test data. The portal's own readers with Python
   twins (chargeback, roster, plan, CHRs, tickets, budget) stay for the test company (`.test/`, Orveno) and get the profile and the
   quality mark only.
9. **Limits to know**: 50 sources, 12 columns of one's own, 6 links, formulas of two parts, no stop on a file's rows since step DA3p1 (200,000 before), everything per browser (only
   typed and pasted sources reach the person's own object). Each step says which limit it raises, if any, and why.
10. **The KPI engine's rule file is full** (199 of 200 lines). The data build gets an area of its own: `.claude/rules/data.md` and
    `docs/reference/data.md`, and a row of the table in `CLAUDE.md`.
11. **The mocks of 12 and 13 December are out of date and were deleted by the cleanup (CL1)**; they stay in git history (`git show
    d5fbc6c1:docs/history/mocks/data-journey-mock.html`). **A new mock of the whole journey, drawn with today's components and Brenvo's
    real columns, is `docs/briefs/mocks/data-journey.html`** (20 December 2026, 17 moments, light and dark, a phone); it wins over them.
12. **The page's size is tight** (BX4, PF6b): the Data screen's code comes after the shell (decision 4500's way) and stays out of a
    downloaded file (between the `/*app<*/` marks).

### A3. How every data capability connects (the owner: "interconnected")

| Capability | Where it is built (rules first) | Where it shows |
|---|---|---|
| Profile | `PORTAL.profile` (from `reading.js`'s `quality` and `dictOf`, the reader's `notes.cols`) | Bring your figures' column lines; About this data; a column's card on the Data screen; the register's ideas ("Your data has countries and a measure: Map") through `register.suggest` |
| Steps (clean and shape) | `PORTAL.prep` (`run(steps, table)`, pure) | The Data screen's Steps; Column kinds and Add a column write steps; a newer file, a watched folder and the drive replay them; every dashboard tile and slide chart drawn from the source sees the cleaned table |
| Checks and health | `PORTAL.datarules.check` | The Data screen's issues; a mood of `PORTAL.notice` on a tile and a slide chart drawn from the source; Needs attention's "In the data"; a line on the source's card in Your data sources |
| Business rules | `PORTAL.datarules.judge`, sentences by `PORTAL.register.sentence` and `PORTAL.phrase` | The Rules card; a rule's result is a column of its own (usable as a filter, a grouping, a colour rule on a chart) and a mark |
| Master lists and matching | `PORTAL.match` (`alike`: case, spaces, accents, common short forms, a near spelling; fixed) | The matching window; a "Group values" step made from it; any grouping of any dashboard reads the matched names |
| Things, IDs, parents, relations | `PORTAL.datarules.mean`, `relate` (the meanings are the register's `data` words: measure, month, grouping, countries, target, budget, people...) | Link grown; "Where this comes from" on a chart (from `PORTAL.sources.of`); "Used on"; named measures (`portal.measures`) kept per source, so a metric is a description apart from any dashboard; plan beside actual as `budgetMeet` grown |
| What the app notices | `PORTAL.datarules.diff` | Needs attention; the ideas of the register |
| Admin Control | rows of the core table (group "Bring data in" grown, or a group of its own) | a switch per capability and surface; off removes the controls, never what was made (AF-I) |
| The assistant (later, observation 59 e) | a description of steps and rules as values | the assistant proposes steps as a card; nothing is done without the reader's Draw |

### A4. The steps (renamed DA; one session a step; each step: rules first, its register descriptions, its core rows, its Help
entries, French and Spanish words, its rules in the area `data`, a walkthrough block run with `tools/check-block.js`, the guards
`tests/test_core_engine.py`, `tools/check-register.mjs`, `tools/check-bringin.mjs` passing)

| Step | What the owner sees | Rules first (new file) | Grows (existing) | Model, size |
|---|---|---|---|---|
| DA0 | Admin Control's third column, Data (the core engine's third surface); the area `data`'s two files, a block of decision numbers held, the brief of DA1 | none | `templates/core.js`, `shell/admin.js`, the three cleaners of the switches, `register.json`'s `core`, `CLAUDE.md`'s table, `docs/adr/index.md` | Opus, S |
| DA1 | About this data and Bring your figures read one profile (the same on screen, more facts: empties, distinct, smallest and largest, commonest) | `templates/profile.js`, `PORTAL.profile` | `reading.js` (`quality`, `dictOf` ask it), Bring your figures' column lines | Opus, M |
| DA2 | The lines window and Edit the figures scroll a whole file; one grid with search, sort and a filter per column | `templates/grid.js`, `PORTAL.grid` (read and edit modes) | `gridWith`, `openLines`, `openFigures`, Bring your figures draw through it; their copies deleted | Fable (else Opus, high), L |
| DA3 | A data source as a document: the Data kind on the home, New data source, its own page (head, the grid, a column's card in the side pane, Used on); opened from Your data sources and from its dashboard's tools | the record's rule in `PORTAL.sources` grown | `documents()`, the home's kinds, the phone's tab bar, `srcOpen`'s line, `views/sheet.js`'s tools, a new view `views/data.js`, a make in `PORTAL.bringin` | Fable (else Opus, high), L |
| DA4 | Steps: Trim, Case, Replace values, Split, Merge, Fill down, Change kind, Group values, In bands, A formula, Remove duplicates, Rows left out, a row made the headings; each with a preview, switched off or removed; a newer file replays them | `templates/prep.js`, `PORTAL.prep` | `calc` and `kinds` read as steps (nothing lost); `derive` asks `prep`; `PG_CARRY`; Column kinds and Add a column write steps; Undo by `PORTAL.history.make()` | Fable (else Opus, high), L (may split DA4a, DA4b) |
| DA5 | Checks (required, unique, in a list, a range, a pattern, a date) proposed from the profile; the issues; a health mood on charts drawn from the source; Needs attention's "In the data" | `templates/datarules.js`, `PORTAL.datarules.check` | `PORTAL.notice`, `attention()`, the source's line | Opus, L. **DA5a built** (22 December 2026: the checks, the issues and the health on a data source's page; DA5b and DA5c hold the home's tile, About this data, Needs attention and the mark on a chart). **DA5b built** (22 December 2026: a source's health on its tile under Data sources and in Needs attention's "In the data"; About this data unchanged; DA5c holds the mark on a chart) |
| DA6 | Business rules: "When Amount is over 10,000 and Country is France, then mark Needs approval", across columns and data sources; a rule's result a column of its own | `PORTAL.datarules.judge` | the register's sentence and `PORTAL.phrase`; the panel's cards for the builder | Fable (else Opus, high), L |
| DA7 | A hand-kept table: typed columns, a form, its history | `PORTAL.prep`'s typed columns | the grid's edit mode; `pgRetype`'s limit raised | Opus, L |
| DA8 | Master lists and matching names to them | `templates/match.js`, `PORTAL.match` | "Group values" made from a match | Opus, L |
| DA9 | Things and IDs, a parent column, relations proposed and Link grown, "Where this comes from" on a chart, named measures kept per source, plan beside actual | `PORTAL.datarules.mean`, `relate` | `pgLink`, `linked`, `budgetMeet`, `portal.measures`, `PORTAL.sources.of` | Opus, L |
| DA10 | What the app notices (changes since the last file, likely duplicates, outliers, links that could be made); the full walk, Back up, the workspace, a file of the whole portal, a phone, the backlog | `PORTAL.datarules.diff` | Needs attention, the register's ideas | Opus, M |

**DA0, built 20 December 2026** (branch `claude/da-da0`). What the owner sees: Settings > Admin Control shows Capability, Dashboard,
Slides, Data Factory (the owner's name for the place, the same day; the id in code stays `data`); in that column a dash on every row but Chart, Upload a file, Connect a folder, Connect a drive and Collect while
reading, which say "Later" (their switch comes with DA3); the filter reads "Not on all"; the Help's entry and picture say three
columns. Built: the third surface in `templates/core.js` (`SURFACES`, `PAGES`, `surface`, `differs`), the three cleaners of the
switches, `"data": "later:DA3"` on the five rows of `register.json`, the window's third cell and words (French, Spanish), the area
`data` (`.claude/rules/data.md`, `docs/reference/data.md`, its row of `CLAUDE.md`'s table), the block 9000 to 9199. Decisions:
**9000** a third surface, Data (`docs/adr/9000-a-third-surface-data.md`); **9001** the guards' "every row a working switch on both
surfaces" (`tests/test_core_engine.py` (a) and (f), `tools/check-core.mjs` part 7) stay the rule of Dashboard and Slides, no
entry of the allow-list is made for the Data column, and the third surface has its own rule in that guard, (g) (`none`,
`later:DA<n>` or `on`; `offAt` only where `on`; a row `on` there is asked there), with its planted cases;
**9002** since Upload a file is listed by "Not on all" (its Data says Later), the checks that used it as the row that does not
differ (`tools/check-core.mjs`, `tools/check-chead.mjs`) name Text or say that it differs. The owner's rule of the same day for what gets a row of Admin Control (only what also shows on
dashboards or slides: DA5's mark, DA9's "Where this comes from"; no group "Work on data") is written in `docs/reference/data.md`.
Limits: nothing is built on data, so no
Data switch can be turned yet; "Not on all" lists the five rows until DA3 switches them on; `.claude/rules/everywhere.md` and
`ui.md` keep "a Dashboard and a Slides switch" and "Not on both" in the words of their day (the area `data` says the third). Next
free decision: 9003.

**DA1a, built 20 December 2026** (branch `claude/da-da1a`; DA1 was split into DA1a and DA1b, `docs/briefs/DA1a.md`). What the owner
sees: nothing new; About this data's Quality and Dictionary say what they said, word for word, now from one rule. Built:
`templates/profile.js` (`PORTAL.profile`: `of`, `quality`, `say`, `line`, `shape`, `empty`), `tools/check-profile.mjs` with
`tests/test_profile.py`; `quality()` and `dictOf()` of `views/lib/widgets/reading.js` ask it through one adapter (`tableOf`); one
line of `templates/shell.html`; the words of `line` in French and Spanish; the walkthrough block "One profile of a table"; the area
`data`'s two files (the profile, and the owner's five points "Data Factory: one place for each thing"). Decisions: **9003** a table
is the page's kept record as it is, and the engine's lines are handed in through one adapter with three optional values (`at`,
`months`, `vals`: a measure as one number a line, as the engine counts it), so no row is copied and the profile needs no change
for DA1b; **9004** `profile.js` is read as the first line of the engine's own script (`view-lib-explore`): there before the
widgets ask, and in a downloaded file's engine by itself, with no new part of the playing slice; that script grows by about 5.5 KB in all (of 652 KB),
the old loops taken out of it; **9005** the full profile is worked out only when the window About this data opens, once per
list of lines; the bar's Needs attention, which has always counted what is off as the page draws, asks the profile's lean pass
(only what `quality` reads), so a page opens as fast as before; **9006** a measure's whole in the Dictionary is the engine's one
sum (`cube`), no longer added up by the window itself; **9007** the profile says English, and `line`'s sentences are translated by
the app's one word list and patterns where they are shown. Proved on the page: what the window says on six pages of the test
company (Chargeback, Projects, People, the three blocks of Ops KPIs), on a dashboard from each of the sample company's eight files
and on a small untidy table that raises every finding was taken before `reading.js` was touched and again after: 15 pages, 477
lines, the same word for word. Limits: on a dashboard an empty cell of an added-up figure is still counted among "zero" (the
engine's own value of that line is handed in, as before), while the profile of the kept record itself says it empty; an averaged
figure is not judged; `shape` says countries only when the place that asks says so (the column of countries is the atlas's rule).
Next free decision: 9008.

**DA2a, built 20 December 2026** (branch `claude/da-da2a`; DA2 was split into DA2a and DA2b, `docs/briefs/DA2a.md`). What the owner
sees: a dashboard's "N lines" and a tile's "The lines behind it" scroll the whole file in one list (Sales: 93,781 lines), with the
search, the sort by a heading, the total's line, the count and the download as before, and a filter on each column with its chip.
Built: `templates/grid.js` (`PORTAL.grid`, its pure part `order`, `slice`, `clean`, `offers`, `chip`, `column`, and the drawing in
read mode), `tools/check-grid.mjs` with `tests/test_grid.py`; `openLines` of `views/lib/widgets/reading.js` draws through it and
keeps no table, sort or pager; the engine's list of a filter grown by `fields`; the profile grown by `all`; one line of
`templates/shell.html`; the words in French and Spanish; the Help entry `dash-lines`; the walkthrough block "One grid, read mode".
Decisions: **9010** a real table drawn only where it shows, one row height, the columns laid out once; **9011** a value is asked
when first needed, a column once; **9012** a column's filter is the engine's one list of a filter, grown by `fields`, and its one
line of chips; **9013** what a filter offers is the one profile's values (`all`), not narrowed by the window's other filters;
**9014** a grid's filters are the place's own; **9015** `grid.js` is read after `profile.js` in the engine's own script. In full:
`docs/reference/data.md`, "One grid, its rules and read mode". Next free decision: 9016.

**DA2b, built 20 December 2026** (branch `claude/da-da2b`, `docs/briefs/DA2b.md`). What the owner sees: nothing new, on purpose;
Edit the figures, Bring your figures > Type in and a chart's Figures of your own work as before, and their headings' row, blank
before, shows what is typed in it (the crosses and the plus of the editing screen's window too). Built: the grid's pure rules
`table`, `paste`, `more`, `less` and its edit mode (`templates/grid.js`), `tools/check-grid.mjs` and `tests/test_grid.py` grown;
`PORTAL.gridWith` is five lines that call it; the edit grid's look once, `templates/styles/gridedit.css`, put into both stylesheets
by `templates/shell.html`; the walkthrough block "One grid, edit mode". Decisions: **9016** one drawing of rows for both modes
(`rowsOf`), the row being typed in stays the element it is; **9017** the rules `table`, `paste`, `more`, `less`, the limits and
the words the place's, `gridWith` only the old name, kept by all three places; **9018** the look written once, a place says only
where it differs; **9019** the grid's classes are its own (the headings' row was caught by the house theme's `.hd`). In full:
`docs/reference/data.md`, "One grid, edit mode".

**DA3a, built 20 December 2026** (branch `claude/da-da3a`; DA3 was cut into five parts, `docs/briefs/DA3a.md`). What the owner
sees: a data source has a page of its own at `#data-<id>` (its file, rows, columns and when read in one line, the whole table in
the one grid with each column's kind as an icon, Used on); a dashboard made from a file gains the tile "Open in Data Factory",
About this data and the lines window the same link; nothing can be changed there yet. Built: `PORTAL.sources` grown (`record`,
`route`, `idOf`, `KINDS`) with `tools/check-sources.mjs`; the view `templates/views/data.js`; the bar's plan's kind `data`; the
grid's slot `.gd-k` filled; the Help's entry "Open a data source"; the walkthrough block "A data source's own page". Decisions:
**9020** the page's address and where its route is made, an address that names no source goes home; **9021** the source as values
from today's entry and record, its line `line`'s own words; **9022** one list of what a column is, `PORTAL.sources.KINDS`; **9023**
the bar's plan's kind `data` (Theme and Settings alone), no page to present or download; **9024** the way from a dashboard is an
icon tile, the same words a link in the two windows. Limits: a column of the reader's own is not shown (DA3c); charts on slides are
said in words, not linked. In full: `docs/reference/data.md`, "A data source's own page, read only".

**DA3c1, built 20 December 2026** (branch `claude/da-da3c1`; DA3c was cut in three, `docs/briefs/DA3c1.md`). What the owner sees:
the data source's page has three tools at the right of its head, Add a column, Link with another file and Column kinds, each
opening the window it opened; a column of the reader's own stands in the page's grid after the file's and says it is the reader's
own; "Your columns" and "Linked" list them under the head, each a chip with its cross; after a change the reader stays on the page.
A dashboard made from a file no longer has the three tiles nor the two lines (its "Open in Data Factory" leads to them) and draws
as before. Built: `PORTAL.sources.derive` (moved from `views/sheet.js`) and `links`, `record` grown (`own`, `links`), with
`tools/check-sources.mjs`; the page's tools, lines and derived grid in `templates/views/data.js`; `pgAgain` keeps the page's
address; the Help's entry "Add a column of your own"; the walkthrough block "The columns' acts on a data source's page", three older
blocks brought over. Decisions: **9025** the reader's own columns by one rule, the record reads the derived table, a link as
values; **9026** the three acts and the two lines on the page, once, deleted from a dashboard with a file of its own; **9027** the
reader stays on the page: `pgAgain` keeps its address across the reload; **9028** a dashboard drawn from another source keeps Add a
column, Link with another file and its two lines (its own parts, which no data source's page holds). Limits: Upload, Folder, Drive
(DA3c2) and Edit the figures (DA3c3) are still on the dashboard. In full: `docs/reference/data.md`, "The columns' acts on a data
source's page".

**DA3c2, built 20 December 2026** (branch `claude/da-da3c2`; DA3c is cut in four, `docs/briefs/DA3c2.md`). What the owner sees: the
data source's page has three more tools, first in its row: Upload (a newer version of this file, with the card Replace or Add),
Folder (once chosen "Watching <folder>", its menu Check now, Autopilot, Stop watching) and Drive; a way that cannot act stays greyed
with its reason. After a newer file is used the reader stays on the page and sees its rows in the grid and its name in the head's
line; the dashboard draws it when opened next and keeps its tiles, tabs and layout. A dashboard (a file's own, and one drawn from
another source) no longer has Upload, Folder and Drive: "Open in Data Factory" leads to them; Upload a budget stays there. Admin
Control's column Data Factory has working switches for Upload a file, Connect a folder and Connect a drive. Built: the rows `up`,
`fold`, `drive` on for `data` and the surface `data` in `PORTAL.bringin`; the three tools in `templates/views/data.js`, deleted
from `views/sheet.js`; `srcAt`, `wtWays(where)`, `PORTAL.dataAgain`; the record's file name from the kept record; two entries of
the Help; the walkthrough block "The file's acts on a data source's page", nine older blocks brought over. Decisions: **9034** the
three switches on Data, the engine knows the surface; **9035** the three tools on the page, once, deleted from a dashboard;
**9036** an act from the page is asked for `data` and the reader stays, the page drawn afresh; **9037** the head's line says the
newest file's name; **9038** notices and Needs attention as they are (a notice on the page carries Open it; the bell stays the
dashboard's). Limits: Edit the figures (DA3c3) is still on the dashboard; the portal's own sources' pages are DA3c4. In full:
`docs/reference/data.md`, "The file's acts on a data source's page".

**DA3c3, built 20 December 2026** (branch `claude/da-da3c3`; `docs/briefs/DA3c3.md`). What the owner sees: the data source's page
has one more tool, Edit the figures, last in its row, for figures typed or pasted and for a small file's table; a click turns the
page's own table into cells to type in (the one grid in edit mode) with Save the figures and Cancel under it; after Save the
reader stays and sees the new figures, and "No longer there: …" where a column went; a dashboard made from a file no longer has
the tile; a chart's own Edit the figures (its three dots) stays as it is; the head's line says when the newest file was loaded;
the typed cells wear the app's typeface in the three places. Built: the tool and the edit mode in `templates/views/data.js`;
`sheet-figures` deleted from `views/sheet.js`; `source.loaded` on the kept record (`pgSave`'s `newer`, `PORTAL.sources.record`);
`font-family:var(--font)` in `styles/gridedit.css`; Your data sources' line leads to the page; a new entry of the Help; the
walkthrough block "Edit the figures on a data source's page", older blocks brought over. Decisions: **9039** the tool on the
page, once, the page's own grid in edit mode, no window; **9040** Save is the shell's act, the reader stays, what was changed is
said once; **9041** the dashboard's tile deleted, Your data sources' line opens the page; **9042** the newest file's date is the
kept record's `source.loaded`; **9043** the typed cells' typeface is written once. Limits: the page of a source of the portal's
own is DA3c4. In full: `docs/reference/data.md`, "Edit the figures on a data source's page".

**DA3f, built 20 December 2026** (branch `claude/da-da3f`; `docs/briefs/DA3f.md`; the owner's two answers of about 19:25 UTC, "All as
recommended"). What the owner sees: on a phone and a tablet, a document or a data source opened from the home under a kind, then
Back, shows the home under that same kind, its place lit in the tab bar (Dashboards, Slides and Data Factory alike); the home shows
All when the app is opened and on a tap of Home; a computer as before. On a data source's page the bar shows the bell (Needs
attention) wherever a dashboard's would: a newer file found in its folder is counted there, a tap opens the same list; on a phone it
is in the three-line sheet. Built: the tab bar no longer sets the home to All (`homeAll` deleted from `templates/shell/bar.js`);
`PORTAL.barplan`'s kind `data` lets `attn` through; `tools/check-barplan.mjs` grown; the walkthrough block "On a phone Back keeps the
home's kind; the bell on a data source's page", BX5's check brought to the new rule. Decisions: **9044** the home keeps its kind on a
phone as on a computer: All when a visit starts and on Home's tap, never set by the tab bar when the home is reached (this replaces
observation 371's "always show All"); **9045** the bell on a data source's page by a dashboard's rule (this changes 9023's "Theme
and Settings alone" and 9038's "the bell stays the dashboard's"). 9046 is not used. Limits: a reload the reader asks for in the same
visit keeps the kind (as on a computer); the Help needed no change. In full: `docs/reference/data.md`, "On a phone Back keeps the
home's kind; the bell on a data source's page".

**DA3b1, built 20 December 2026** (branch `claude/da-da3b1`; DA3b was cut in three, `docs/briefs/DA3b1.md`). What the owner sees:
the home's kinds read All, Dashboards, Presentations, Data Factory; under Data Factory one tile for each data source of the reader's
own, under Your figures and, where there are any, Older sources: its name, its line (the file or that it was typed or pasted, its
rows and columns, when loaded) and its folder's or drive's line; a click opens the source's page and Back returns under the same
kind; a tile's three dots hold Open, Remove (a second click) and, on an older source, Bring back; with no source the place says so
and offers Bring your figures; the search finds a source by its name or its file. On a phone the bar at the foot has five places,
Data Factory between Slides and Settings, lit on the home under the kind and on a data source's page. All, Dashboards and
Presentations, the old window Your data sources and the New menu's line are as they were. Built: `PORTAL.sources.tiles`, `menu` and
`find` with `tools/check-sources.mjs`; `PORTAL.shell.pages.factory()`; the kind `data` in `templates/views/home.js` (the one tile,
the one menu); the tab bar's fifth place; the Help's entry "Find a data source on the home"; the walkthrough block "The Data Factory
on the home", two older blocks brought over. Decisions: **9029** the home's fourth kind `data`, the sources never among the
documents; **9030** the tiles, a tile's three dots and the search as values; **9031** the shell hands the sources and the old
window's acts over, no second rule; **9032** one tile and one menu, the empty place in the old window's words; **9033** the phone's
five places, a place as wide as its longest word below 390. Limits: the portal's own sources are not tiles yet (DA3b2); the old
window and the New menu's line stay (DA3b3); on a phone Back from a source's page shows the home under All (the tab bar's rule of
observation 371, as for a dashboard). In full: `docs/reference/data.md`, "The Data Factory on the home". Next free decision: 9034.

**DA3b2, built 20 December 2026** (branch `claude/da-da3b2`; `docs/briefs/DA3b2.md`). What the owner sees: under Data Factory on
the home a third group, The portal's own, in a company that has such sources (the test build; the app as it is opened has none):
one tile a source with the window's name and line; a click opens the page that uses it; its three dots hold Open with each page
by name, Upload, Folder (or "Watching …", the watch's menu), Drive and Restore the built-in data or Remove your file. The watch's
menu holds Replace the data and Add to the data under Stop watching, on a data source's page, a built-in page and a tile. Bring
your figures stands at the right of the heading Your figures always. Built: `PORTAL.sources.tiles` and `menu` grown, with
`tools/check-sources.mjs`; `srcOwnLine` and the factory's `built` and acts in `templates/shell/documents.js`; two rows of
`wtMenu`; the home's `drawData` and `moreMenu`; two Help entries; the walkthrough block "The portal's own sources in the Data
Factory". Decisions: **9047** the third group, a tile `line`'s own values; **9048** a click opens the first page that uses it,
the three dots as values; **9049** the shell's line written once for the window and the factory; **9050** Replace or Add as two
rows of the watch's one menu; **9051** Bring your figures in the heading always, tiles under their own heading, the home drawn
again as a watch changes. Limits: the window Your data sources stays until DA3b3; a source of the portal's own has no page of its
own (DA3c4). In full: `docs/reference/data.md`, "The portal's own sources in the Data Factory". Next free decision: 9052.

**DA3b3, built 20 December 2026** (branch `claude/da-da3b3`; `docs/briefs/DA3b3.md`). What the owner sees: New > Data Factory
(the line that read Your data sources) shows the home under Data Factory; on a dashboard the tool Data Factory (it read Sources)
and each name after "Figures from:" lead to the source's own page, or to the home under Data Factory for one of the portal's own;
no window opens anywhere. What only the window said stands in the Data Factory: a source's figures, groupings and "by month" on its
page's head, "N sources, kept in this browser only" beside Your figures, "last used …" on an older source's tile. Deleted from the
codebase: `srcOpen` with `srcUses`, `srcRule`, `srcWay`, `pgUsers`, `#src-win`, the window's styles and its words. Built:
`srcShow` and `srcLead` in `templates/shell/documents.js`; `holds` and the line of Your figures in `PORTAL.sources`; the Help's
four entries; the guard in `tests/test_sources.py`; the walkthrough block "The window Your data sources is gone", the older blocks
brought over. Decisions: **9052** the window deleted, never brought back; **9053** one way to show the Data Factory, one lead;
**9054** everything that opened the window leads there; **9055** what only the window said stands on the tile and the page;
**9056** the words name the Data Factory; **9057** the list is named Data sources on the home's kind, the phone's tab bar,
New's line, the dashboard's tool and the sentences that send the reader there (the owner, 20 December: "Data Factory is the name
of the capability"), the capability stays Data Factory. Limits: a source of the portal's own has no page of its own (DA3c4), so its name leads
to the home under Data Factory. In full: `docs/reference/data.md`, "The window Your data sources deleted". Next free decision: 9058.

The order follows the owner's choice "new data sets first" (observation 59): DA1 and DA2 make the shared parts one, DA3 opens the
screen, DA4 to DA6 are clean, validate and rules. The owner may move DA7 (hand-kept) earlier.

### A5. Working beside the slides round (the other account cannot message its coordinators)

- **Shared files a data step touches**, each by small additions only: `templates/shell/documents.js` (`srcOpen`, `pg*`),
  `templates/views/lib/widgets/reading.js`, `templates/views/sheet.js`, `templates/ingest.js`, `templates/views/home.js`,
  `templates/shell/bar.js` (the phone's tab bar), `templates/bringin.js`, `templates/register.json`, `templates/core.js`,
  `templates/help/manual.json`, the WORDS of `templates/shell/languages.js`, `templates/shell.html`. **Never changed**: the canvas, the
  editing screen and presenting (`templates/canvas/`, `editor/`, `present/`), `deckfile.js`, `brand.js`.
- **Before each step**: read `docs/plan-restructure.md` part 3 and `docs/handoff.md` on main (what moved, which files are fenced by a
  running step), merge main before the first commit, and before merging look at the open pull requests: merge only when none of the
  slides round touches the same files. After a merge, write in `docs/handoff-data.md` what the step changed in shared files, so the
  slides round reads it.
- **Observations 393, 395 and 396** (the ways of bringing in shown inside a screen, one drop engine) are chosen but not built; whoever
  builds first, the other follows `PORTAL.bringin` as it then stands.

### A6. The owner's answers (20 December 2026, selectable prompts)

1. **Where the Data screen lives: "Its own page"**: the data source's page `#data-<id>`, opened from its dashboard's tools, from Your
   data sources and from the home. The tabs Dashboard, Data, Rules of 13 December are replaced.
2. **Admin Control: "Third column, but not all capabilities may be relevant for data"**: a third surface, Data; a row that does not
   belong to data shows a dash there (state `none`). Which of today's rows get a Data switch is confirmed in DA0.
3. **When: "I would like to start this capability in parallel now in your own branch in a separate account. Is that okay?"** Yes:
   the new account's session builds on its own branch and merges each step into main by the rules of A5; Brenvo's files are the test
   data now (NV1 made the Norvelo swap moot: Brenvo is the example).
4. **How: "Build on, stop on review"**: each step merged when its checks pass, the next at once, until the owner says "I want a
   review".
5. **The owner (20 December): "Do not start building here. Building will start in a new account in a new session."**
6. Answered in DA0 (20 December 2026): **which rows have a place in the Data column: "The five proposed"** (Chart, Upload a file,
   Connect a folder, Connect a drive, Collect while reading; every other row a dash); **the data's mark on a chart: "Off on
   slides"** (dashboards on, slides a switch that starts off, a dash on Data Factory; built in DA5); **the model: "Fable for every step"**.

7. Answered 20 December 2026, about 19:25 UTC (**"All as recommended"**): on a phone Back keeps the home's kind; the bell stands
   on a data source's page (both step DA3f); a chart's own Edit the figures stays the chart's.
8. Answered 20 December 2026, about 20:40 UTC: **the sheet engine: "Build it, after the cleanup"** (A7); **Upload a budget: "Move
   it to the Data Factory"** (step DA3c4).

### A7. One sheet engine: the best of a spreadsheet program inside the Data Factory (the owner, 20 December 2026)

The owner: "I always had this view of making a data factory, data management, and giving the best of [a spreadsheet program's]
capabilities in this data management." "Let's use a single engine. If there is more to be added, let's upgrade the existing table
engine." On reading the proposal: "I am aligned with your proposal, just that on the editable cells, when a user clicks on it
(like slides and dashboard), show the right bar in the same format, where the user can see more details on what more the user
can do ... Keep the user experience great, with simplicity, and avoid the user typing. Do your best for the user to select,
click, and use the functionality." The proposal itself is the owner's artifact "One sheet engine"
(https://claude.ai/artifact/2SLobcFgjtE1YqwSBDyLrn); what it says is in `docs/handoff-data.md`, section D-2.

What holds for every step below:
- **One engine**: the table engine of slides and dashboards (`templates/canvas/tables.js`, `tabletools.js`) is the one sheet
  engine; its formula rules move into one file read by all three surfaces; the one grid (`PORTAL.grid`) is its screen for a
  large table; what is added reaches slides, dashboards and the Data Factory at once; never a second engine.
- **Three levels of freedom**: a handmade sheet or table, everything; a handmade column on a file's table, a formula for the
  whole column by column names or values typed row by row kept by the row's ID; the file's own columns, read and corrected as
  a kept and marked step, the file never touched.
- **Three layers**: what the file gave, the kept steps in order (`PORTAL.prep`), what shows; a newer file plays the steps again
  and says what could not be played.
- **The right panel**: a click on a cell, a column or some cells opens the one panel of slides and dashboards
  (`PORTAL.panel`), same place and format, with cards of things to click; never a second panel.
- **Select and click**: a formula is built from picks (what it does from cards in plain words, its columns from a list or by a
  click in the sheet, a preview of the first rows); a format is a tile; a value is chosen from a list in the cell, a tick or a
  calendar; cleaning is proposed by fixed rules over the profile, one click with a preview; typing a formula stays possible in
  the formula bar and is never the only way.
- **Left out on purpose**: macros and scripts; several tables on one sheet; merged cells in data; cell by cell formulas on a
  file's table; typing together.

| Step | What the owner sees | Takes the place of |
|---|---|---|
| DA4a | A handmade sheet is a real sheet: any cell, a formula in any cell, the fill handle, paste, rows and columns added and moved, up to the table engine's limit (5,000 rows by 200 columns); a click opens the right panel with its first cards, Format and Rows and columns; Edit the figures grows into it | DA7's typed cells |
| DA4b | Formulas by clicking: the panel's Formula card, the formula bar, the larger list of functions, on slides, dashboards and in the Data Factory | |
| DA4c | Handmade columns on a file's table: Add a column built in the panel from picks, the whole formula language by column name; a typed column kept by the row's ID, with lists and ticks | DA4's "A formula", "Group values", "In bands" |
| DA4d | Corrections and the list of steps: a file's cell corrected in place; the panel's Clean card (trim, case, replace, split, merge, fill down, change kind, remove duplicates, rows left out), each with a preview; the Steps card; a newer file plays them again | DA4 as written |
| DA4e | Working the sheet: totals of chosen cells, freeze, resize, hide, formats, colour by value, lists and ticks on the large grid. **DA4e1 built** (22 December 2026): on a file's table columns hidden, sized, fitted, moved and held, rows Compact, Normal, Tall, kept as a look | |
| DA4f | Summarise (a pivot) as a live table; a value looked up from another data source by its key | |
| DA4g | Out again: a data source downloaded as a spreadsheet file with its formulas; a chart from chosen cells (DA4g2 built: with its formulas) | |

**Added by the owner on 20 December 2026, about 22:00 UTC (thirteen requirements, in full in `docs/handoff-data.md`, D-6)**, each
in its step: DA4a also selection of several columns, rows and cells with the mouse, row numbers at the left edge with the corner
for all, the right-click menu (the house's one menu, the same list of acts as the panel), insert and delete, colour, mass edit of
the chosen cells, a paste that grows the sheet; DA4c also delete and insert a handmade column from the column's menu; DA4d also
mass correction as a kept step; DA4e also hide and unhide, widths with auto-fit, row height (per row on a handmade sheet;
Compact, Normal, Tall on a file's table), columns moved on every table, **rows moved by hand on a file's table too** (a look
kept by the row's key, "Your order" beside a sort), filter by colour, and **Saved views** grown from dashboards to a data
source's page; **DA4g1, pulled forward**: Download a data source with its values, or as a template of its header row and three
example rows. A layout is a look, never data.

After them DA5, DA6, DA8, DA9 and DA10 as written; DA7 keeps the form and the history of a hand-kept table. They start once
DA3's cleanup is merged.

The owner, the same day, on the panel: "Right sidebar should follow the same format and theme as the house theme, like it is
used in dashboards and slides. Do not create a custom sidebar. Same sidebar, just [Data Factory] data is shown there."

### A8. A dashboard only reads (the owner, 20 December 2026, about 20:45 UTC)

The owner: "Dashboards cannot edit data or modify data. Data modification is always in Data Factory. ... The dashboard is just a
KPI view of playing data and presenting it. ... absolutely zero options to modify data." Chosen: **"Yes, keep the one-move
start"**; a chart's own typed figures: **"Its figures become a small sheet"**; a drawn dashboard's columns and links: **"To the
source's page, shared"**. Choosing is not changing: filters, groupings, sorting, a tile's measure and form, saved views, notes,
the arrangement and the template stay a dashboard's. Slides are not touched by the rule.

| Step | What it does for the rule |
|---|---|
| DA3c4 | Upload a budget and the file tools of the portal's own pages move to the page of that source. Cut in two: **DA3c4a** adds the page of a source of the portal's own with its acts (`docs/briefs/DA3c4a.md`), **DA3c4b** deletes them from the built-in pages and the dashboard and brings the walk along |
| DA3d | New data source; a source by itself; New dashboard asks from which data (a source picked, or a file brought in on the spot through the Data Factory's own bring-in); answered 20 December: after New data source one lands **"On its data page"** (a button Make a dashboard there); the Dashboard column of Upload a file, Connect a folder and Connect a drive shows **"A dash"** (the Data Factory's switch alone decides) |
| DA3g | a dashboard drawn from another source: its columns and links become its source's (`PORTAL.sources.adopt`), its two tools deleted; a file dropped on a dashboard; the guard `tests/test_dashreads.py` |
| DA3h | not of this rule, but of the same cleanup (the owner, 20 December, about 21:40 UTC): Link with another file offers only what can be linked, **by header, never by values** (`PORTAL.sources.linkable`; "One quiet line"; "Rename in Data Factory"; "Any shared header"); Rename a column; kind error handling (`docs/briefs/DA3h.md`). DA4f's look up and DA6's rules across sources ask the same rule |
| DA3p | **Volume and speed** (the owner, 20 December 2026, about 22:40 UTC: "always, always keep in mind the performance and the capability to handle high-volume data ... Do not set any minimal number of rows, columns, or data. Super speed, maximum performance"; chosen "250,000 rows", measured "After the DA3 cleanup"): 250,000 rows is the guarded speed on an ordinary laptop (every click answers at once; sort, filter and search within about a second), never a ceiling: no hard stop, a larger file still reads with today's memory warning only. The step generates files of 100,000, 250,000, 500,000 and 1,000,000 rows, times them on a data source's page and on a dashboard drawn from it (read, open, scroll, sort, filter, search, link, the profile; laptop and the slow profile of `tools/perf/`), mends what is slow, adds the budgets to `tools/perf/budgets.json`, and says to the reader what the app handles (where and in which words is asked before its brief). After DA3c4b, DA3d and DA3e, before DA4a (the owner, 21 December: "Now, as the next step", since the reader was found to refuse files over 200,000 rows). Cut in two: **DA3p1** lifts the stop, measures and guards what is already fast (`docs/briefs/DA3p1.md`); **DA3p2** mends what DA3p1 finds slow and writes the line that says what the app handles, where a file is brought in and in the Help. Every brief from 20 December on names the volume |
| DA4h (after DA4a) | a dashboard chart's own typed figures become a small sheet in the Data Factory; the chart's menu leads there; slides unchanged. **Built 22 December 2026** (branch `claude/da-da4h`, `docs/briefs/DA4h.md`, decisions 9184 to 9189): "Edit the figures in Data Factory" leads to the source's page with its sheet open and a line back; the allow-list is empty |

**DA3g, built 20 December 2026** (branch `claude/da-da3g`; `docs/briefs/DA3g.md`; decisions 9060 to 9064): a dashboard drawn from
another source has no Add a column, no Link with another file and no line "Your columns" or "Linked"; what it kept of them is
its source's (`PORTAL.sources.adopt`, moved once where the kept records are read, `pgAdopt`), listed on the source's page and seen
by every dashboard drawn from it; "Make a new dashboard of the two" writes its link as the source's. No dashboard page takes a
dropped file today, so nothing was built for it. The guard `tests/test_dashreads.py` with `tests/dashreads_allowed.json` (four
entries: `budget` and `own-pages` until DA3c4, `chart-figures` until DA4h, `start` for DA3d). The rules: `.claude/rules/data.md`
and `docs/reference/data.md`, "A dashboard only reads".

**DA3h, built 20 December 2026** (branch `claude/da-da3h`; `docs/briefs/DA3h.md`; decisions 9075 to 9079): Link with another file
offers only what can be linked, by header and never by values (`PORTAL.sources.linkable`, `header`): "Link to" the sources with a
column under the same header, "On the column" one list of those headers (`link-on` in place of `link-a` and `link-b`), what was
found as information, one quiet line at the foot (the sources left out, a header nearly the same with "Rename to …", a header
that is a figure on one side). Rename a column on the data source's page (`#ds-rename`, the line Renamed): kept as values
(`names`), applied in one place (`PORTAL.sources.renamed`), carried across a newer file. Decisions: 9075 the same header and the
one rule; 9076 nearly the same (a plural, one letter, one inside the other; never two letters, never a digit); 9077 a rename is
values, the file's header and the key untouched; 9078 the window, the quiet line and no Undo of its own; 9079 the Help's chapter
Data in three parts and the older walk blocks linked on a shared header. The rules: `.claude/rules/data.md` and
`docs/reference/data.md`, "Link by header; Rename a column".

**DA4a1, built 21 December 2026** (branch `claude/da-da4a1`; DA4a is cut in parts, `docs/briefs/DA4a1.md`; decisions 9128 to
9132; the owner: "Allow this one move"): nothing looks different. The formula rules of a table moved word for word out of
`templates/canvas/tables.js` into one file, `templates/formula.js` (`PORTAL.formula`), the canvas's first part, read by slides,
dashboards and the Data Factory; `tables.js` keeps its names as thin calls. A handmade sheet's acts are pure rules,
`templates/cells.js` (`PORTAL.cells`): select (a cell, a range, whole columns and rows, all), insert, delete and move columns and
rows with the formulas' references following, the fill handle, a paste that grows the sheet, a mass edit, a colour as a look, up
to 5,000 rows by 200 columns with the limit said in words; `tools/check-cells.mjs` holds them, with a budget of cell visits at the
limit. Not here: the screen (DA4a2). Decisions: 9128 the formula rules one file, moved word for word; 9129 read first wherever the
canvas is, the table's readers handed in; 9130 a handmade sheet the table's own shape grown, every act a new sheet; 9131 the acts
ask the one engine of each thing; 9132 guarded by counts. The rules: `.claude/rules/data.md`, "The sheet engine's rules, first
part", `.claude/rules/canvas.md` and `docs/reference/data.md`, `docs/reference/canvas.md`.

**DA4a2, built 21 December 2026** (branch `claude/da-da4a2`; `docs/briefs/DA4a2.md`; decisions 9138 to 9145): Edit the figures
of a typed or pasted source is a real sheet on its page: column letters, row numbers and the corner; any cell takes words, a figure
or a formula worked out live; a click, a drag, a shift-click, a head and the corner choose; a right click, a head's arrow and a
long press open the house's one menu, and the one side panel shows the same acts under Format, Rows and columns and Cells; the
fill square, a head dragged to move, a head's edge to size (a double click fits), a paste that grows the sheet, cells copied out as
tabs and lines, a mass edit; Undo and Redo, one line of `PORTAL.history`; Save keeps the sheet with its formulas and its look; the
limit, 5,000 rows by 200 columns, is said in words. The screen is the one grid's edit mode over `PORTAL.cells` (`sheetEdit`), which
gained `look`, `size`, `said`, `text` and `fit`. Decisions: 9138 the screen is the one grid's edit mode; 9139 only what shows is an
element; 9140 choosing and the keys; 9141 the menu and the panel; 9142 the acts the engine lacked are the engine's; 9143 Undo; 9144
what Save keeps; 9145 guarded by counts. The rules: `.claude/rules/data-page.md`, "A handmade sheet on screen", and
`docs/reference/data-page.md`.

**DA4b, built 22 December 2026** (branch `claude/da-da4b`; `docs/briefs/DA4b.md`; decisions 9156 to 9163; the owner: "Data Factory
now, slides later"): a formula bar over the handmade sheet (the cell in hand's address, what is typed in it, its cells lit in the
sheet in the colours of the bar's words) and the panel's card Formula: "What should this cell show?" as thirteen cards in plain
words, each part picked by a click or a drag in the sheet or from a short list, the result before it is put, Put it in the cell; a
cell that holds such a formula opens the card filled in ("Adds up B2 to B4"), each part a chip that can be picked again. Thirty
more functions in the one formula engine, so a table on a slide or a dashboard works them out at once (57 in all), each with its
words in three languages in the card's list Every function. Decisions: 9156 the functions are lines of the one table, `names`
stays N15c's; 9157 a formula as picks and back, pure, in the app alone (`cards`, `parts`, `write`, `told`); 9158 the grid's `ask`
and `lit`: a click in the sheet answers and the cell in hand stays; 9159 the bar puts on Enter or as it is left, one step of Undo;
9160 a new formula waits for Put it in the cell, one in its cell changes at once; 9161 a day is written as a day on a sheet; 9162
a part is typed only while it waits, a short list is the one rail; 9163 what goes wrong and what each function does in words. Not
here: the card on a slide's or a dashboard's table (the slides round; what it must add is in `docs/reference/data-page.md`,
"Formulas by clicking"), formulas on a file's table (DA4c). The rules: `.claude/rules/data-page.md` "Formulas by clicking",
`.claude/rules/data.md` "More functions and a formula as picks", one line of `.claude/rules/canvas.md`.

**DA4b2, built 22 December 2026** (branch `claude/da-da4b2`; `docs/briefs/DA4b2.md`; decisions 9180 to 9183; the owner's D-16 "Yes,
a small follow-up step" and D-17's column widths): while the formula bar holds a formula being typed, a click on a cell of the sheet
writes its name at the caret and a drag the range (a click right after a name written by a click replaces it, after an operator, a
bracket or a comma it adds), the cell in hand stays and typing goes on; Enter puts it, one step of Undo; Escape gives the cell's
words back; a tap does the same on a phone. A column with no width of its own is as wide as its heading and its cells need (the owner:
"make the column width fit its content automatically too"), by the head's fitting rule, up to 4 inches, measured only where an act
changed it (counted `sheetFit`); nothing is kept. Decisions: 9180 a click names a cell; 9181 where a name goes is one pure rule,
`PORTAL.formula.insert`; 9182 the bar puts as it is left; 9183 columns as wide as their headings and their cells. The rules:
`.claude/rules/data-page.md` "A click names a cell in the formula bar", `docs/reference/data-page.md`.
**DA4e1, built 22 December 2026** (branch `claude/da-da4e1`; `docs/briefs/DA4e1.md`; decisions 9240 to 9249; the owner, D-6:
"hide and unhide, widths with auto-fit, row height (Compact, Normal, Tall on a file's table), columns moved"; "A layout is a look,
never data."): on the page of a data source of the reader's own, the table's heads are worked by the mouse and the finger. A
column's edge is dragged to size it and a double click on the edge fits it to its heading and its first 1,000 rows (never past 4
inches by itself); a head is dragged to move its column, the house's one line showing where it lands; a column's card has the
section Look (Hide this column, Fit its width, Hold the columns up to here; on a phone Move left and Move right) and a right
click or a long press on a head gives the same three in the house's one menu; where something is hidden one quiet line above the
table says "2 columns hidden" with Show all, and a click on the count lists them by name, each with its switch; a rail of three
icons at the right of the search makes the rows Compact, Normal or Tall, with Undo and Redo beside it (also Ctrl+Z and Ctrl+Y).
It is kept with the source as values by the columns' keys (`look`) and never touches the data: a dashboard reads every column, a
newer file keeps the look, Download "With its values" holds the columns the page shows in the page's order (built as recommended:
the owner decides) and "As a template" the file's own. The decisions: 9240 the look is values kept with the record, by one pure
rule `PORTAL.sources.look` (`clean`, `apply` and the acts; only what differs from the file is kept); 9241 the one grid draws by a
look (`desc.look`, `api.look(v)`) and its state, sort, filters and search keep naming a column by its place in the table, so a
look asks no order, no column and no profile; 9242 one way of dragging a head for the handmade sheet and the file's table
(`edgeDrag`, `dropMark` in `templates/grid.js`); 9243 a column the reader sized is exactly as wide as it was made, and only the
columns with no width of their own take up the room a narrow table leaves; 9244 a fit reads the cells where they stand
(`lookFit`: no column asked of the grid) and the rule holds it at 4 inches; 9245 held is a count of the first columns shown
("up to here"; asked again on the same column it lets go; a held column hidden takes its place in the count with it); 9246 Undo
and Redo are one line of `PORTAL.history` for the visit, two buttons beside the rail, each step kept as it is stepped to; 9247
one act of the shell keeps it (`pgLook`, `pages.look`: the head alone is written, no `pgFresh`), only on a source of the reader's
own that the reader may change (a source of the portal's own keeps no record of the reader's, so it has none of it); 9248
Download "With its values" follows the page (`PORTAL.sources.sheet`'s `cols`); 9249 a look is carried to a newer file by
`PG_CARRY` and cleaned by the columns' keys as it is drawn and at its next change (a column that is gone is drawn nowhere at
once). Limits, said to the coordinator: the search and a filter still read a hidden column (a filter on one keeps its chip);
a head is sized by a mouse only (a finger fits it from the card or the menu); rows moved by hand, filter by colour, colour by
value, totals of chosen cells, lists and ticks and Saved views are DA4e2 and DA4e3; the budget's steps `data.look*` run at
250,000 rows by 12 columns (the budget's one file), the walk's block "DA4e1: a file's table worked as a look" at 60 by 8.

**DA4c1, built 22 December 2026** (branch `claude/da-da4c1`; `docs/briefs/DA4c1.md`; decisions 9164 to 9171; the owner, D-18:
"When a data source is created using a file, we should allow editing and modifying"; "Careful edits allowed"; "Ask me each
time"): the page of a data source says in its head whether it is a draft or in use ("Draft: nothing draws on this yet, so you can
change anything." / "In use: 3 dashboards … draw on this."); Edit the data, a button of an icon and its words, stands first among
the page's tools and opens DA4a2's and DA4b's sheet on a file's table of any size up to 5,000 rows by 200 columns while nothing
draws on it; Save says what was changed in a count and the head says "Edited by hand: N changes since the file was loaded."; a
newer file for a source edited by hand asks "Replace: your N changes are lost" or "Keep mine: the new file is set aside", by
hand, from a folder and from a drive, with autopilot too; where the cells cannot be changed the button stands greyed with the
true reason. Decisions: 9164 draft or in use is one pure rule over what draws on a source (`PORTAL.sources.state`); 9165 what a
save changed is counted by one pure rule and kept as values (`edits`, `source.edits`); 9166 one answer to whether the cells can
be changed, and no capability goes (`pgEditable`; a source typed over before stays as it was); 9167 a large draft's sheet in
slices, Save one task that says "Saving…" (measured: `tools/perf/draft.js`); 9168 Edit the data is `#ds-figures`, plain and
first; 9169 the question on a newer file, on every path, by one function (`pgEdited`); 9170 Keep mine is the watch's own skip,
Replace keeps the watch's Undo; 9171 the greyed button of a source in use says one fixed sentence (no count: the head's line
says what draws on it), and what is left to DA4c2, DA4c3, DA4d and DA4i. The rules: `.claude/rules/data-page.md` and
`docs/reference/data-page.md`, "A file's data source edited freely while nothing draws on it".

**DA4a3, first part, built 22 December 2026** (branch `claude/da-da4a3`; `docs/briefs/DA4a3.md`; decisions 9198 and 9199; the owner's
D-20: "No ceiling, 250,000 fast"): the rules and the measures; the app looks as it did and the limit of 5,000 by 200 still stands
until the second part. A handmade sheet is held in bands of 256 rows, each column of a band a list of its own, a plain cell its
words alone; an act shares what it does not touch (`templates/cells.js`; the seam with the table's shape is `sheet()` and
`table()`, a record kept before reads as it is). The one formula engine works a formula out when its cell is asked and forgets
only what read a changed cell (`PORTAL.formula.live`; `tcalc` is the same rules asked for every cell); an insert, a delete and a
move rewrite no formula (`moved`, read when asked); a formula names a row of seven figures. Measured before and after at 5,000 by
200, 50,000 by 50, 250,000 by 12 and 250,000 by 50 (`tools/perf/sheet.js`, new): at 250,000 by 50 a row put in went from 43.7 s to
0.12 s, a column from 57 s to 0.1 s, Undo from 0.9 s to 0.07 s; Save is the second part's (92 s in one task, then not kept).
`tools/check-cells.mjs` holds every act at 250,000 by 50 by counts (115 checks). Two faults of a sheet of more than 40 columns
mended (the first scroll fell back to the first rows; a sideways scroll was pulled back to the cell in hand). The full text:
`docs/reference/data.md`, "A handmade sheet at volume, first part". Decisions: 9198 how a sheet is held, and the seam; 9199
formulas worked out when asked, references that follow when asked, a row of seven figures.

**DA4a3, second part, built 22 December 2026** (the same branch; decisions 9208 to 9213): no ceiling. The limit of 5,000 rows by
200 columns and its sentences are deleted from the rules, the screen, the store's side, the Copy window, the three languages and
the Help; a paste, a fill and an insert grow a sheet; a file's draft of any size has Edit the data; "A free sheet" is offered at
any size (the greyed choice, and with it the sentence that stood twice, is gone). Save never holds the page: the sheet's words
read in slices, the file's text read and aligned by one job of the reader in its worker (`PORTAL.ingest.retyped`), the page saying
how far it is and the sheet taking no key meanwhile. A record keeps a sheet's formulas and looks as short lists beside its words
(`sheet` `v: 2`); a record kept before reads as it is. On the screen: row tops by a rule, a long column fitted in runs, a paste
split once. Measured at the four sizes when done: at 250,000 by 50 every act within 0.3 s (a key 9 to 26 ms), Save 96 s with the
page never held longer than 2.1 s (76 s in one task and not kept before), opened again in 0.8 s. Still slow and named: the
reader of a file (what a large save waits for), a SUM of a whole column of 250,000 cells (0.2 to 0.3 s), memory after a save.
The full text: `docs/reference/data.md`, "A handmade sheet at volume, second part". Decisions: 9208 no ceiling and no sentence of
one; 9209 Save in slices and one job of the reader; 9210 what a record keeps of a sheet; 9211 the screen at volume; 9212 a save's
edits counted without a key a row; 9213 the guards.

**DA4g1, built 21 December 2026** (branch `claude/da-da4g1`; `docs/briefs/DA4g1.md`; decisions 9080 to 9084): a data source's
page gains Download (`#ds-download`), which opens the one Download window with two kinds: "With its values" (the rows the page
shows, under the names it shows) and "As a template" (the file's own column names and its first three rows; a source of the
portal's own has none yet, a limit). One pure rule makes both files' cells (`PORTAL.sources.sheet`), the app's one writer writes
them (`PORTAL.sheet`, unchanged); the window keeps a kind of its own under its own name (`present/deck.js`, the coordinator's
decision). Measured: 50,000 rows of 12 columns in about 0.33 s, 250,000 in about 1.5 s (`tools/perf/download.js`). Decisions:
9080 what the owner sees; 9081 the template's columns are the file's own names; 9082 the one window and the one writer; 9083 the
cells in slices, the writer one task; 9084 Download stands for a reader who may not change pages, no row of Admin Control. The
rules: `.claude/rules/data.md` and `docs/reference/data.md`, "Download a data source".

**DA4g2, built 22 December 2026** (branch `claude/da-da4g2`; `docs/briefs/DA4g2.md`; decisions 9250 to 9255): Download on the page
of a data source whose sheet holds a formula offers a third tile, "With its formulas": each formula a working formula in its cell,
every other cell its value, the widths the reader set; a formula the file cannot carry is written as its result and the notice says
how many. One pure rule (`PORTAL.formula.out`, a fifth value of a line of `FNS`), the way `o.sheet` of `PORTAL.sources.sheet`, and
the one writer's formula cell (`PORTAL.sheet`, otherwise byte for byte). Measured at 250,000 rows by 50 columns
(`tools/perf/download.js formulas`). The rules: `.claude/rules/data-page.md` and `docs/reference/data-page.md`, "Download a data
source with its formulas".

**DA3p1, built 21 December 2026** (branch `claude/da-da3p1`; `docs/briefs/DA3p1.md`; decisions 9090 to 9094): the reader's
refusal of a file of more than 200,000 rows is deleted (`templates/ingest.js` `anyRead`; it had no words elsewhere and no twin in
`engine/ingest/`), so the only word a reader gets for a large file is the memory card, and only where the device is short. Made-up
files of 100,000 to 1,000,000 rows at 12 and 50 columns (`tools/perf/volume-files.js`, seeded, never kept) are brought in and
everything a reader does with a data source is timed on the laptop and the slow profile (`tools/perf/volume.js`); the table of
times, the memory held, every stop found and the list of what is slow with where the time goes stand in
`docs/reference/data.md`, "Volume and speed, measured (step DA3p1)". What already holds is guarded by counts at 250,000 rows (the
steps `data.*` of `tools/perf/budgets.json`: the grid counts its passes, `gridCol` and `gridOrder`). Nothing slow is mended here:
that is DA3p2, after the owner has seen the figures. Decisions: 9090 no stop on a file's rows, columns or data, the refusal
deleted from the codebase; 9091 the measures' files are made, seeded and never kept; 9092 one script times what a reader does,
against the owner's targets; 9093 the budgets are counts the grid says itself, only for what holds today; 9094 what is slow is
listed with its mend and its size, and nothing but the counting is changed in the engines. The rules: `.claude/rules/data.md`,
"Volume and speed", and `docs/reference/data.md`.

**DA3p2a, built 21 December 2026** (branch `claude/da-da3p2a`; `docs/briefs/DA3p2a.md`; decisions 9095 to 9099; the owner, D-11:
"Keep a source in parts", "Yes, one sentence"): DA3p2 is cut in four (a parts, b only a source's head read as the app opens, c
no reload after a save, d the small mends and the line of what volume the app handles). In this part a data source's record is
kept in the browser's store as a head and parts (`PORTAL.sources.parts`, `whole`, `pieces`: 1,250,000 cells and 100,000 rows a
part at most, a grouping with more values than a part cut the same way), so no source meets the ceiling of one stored value
(about 127 MB): 500,000 rows by 50 columns and 1,500,000 rows by 12 are kept where DA3p1 measured both refused. Nobody above the
store knows (`templates/ingest.js` `keep`, `kept`, `forget`, `everything`, `restore`, `follow`): the person's store, the
workspace, Back up and the archive go on getting and giving whole records; a record kept before reads as it is and is written in
parts by its next save. Where the browser still refuses, one function (`keptWhy`) says the true reason in one sentence: its room
for the app is full, how much it keeps and what helps now; "a private window, or storage switched off or full" only where
storage cannot be used. The measures and the budget `data.keep` (a save writes each part once and reads none back) stand in
`docs/reference/data.md`, "A data source kept in parts". Not here: the app still reads every source whole as it opens (DA3p2b)
and loads afresh after a save (DA3p2c). Decisions: 9095 one pure rule cuts a record in a head and parts and joins it exactly;
9096 a part is bounded by cells, and a long grouping is cut too; 9097 the store keeps a `page:` kind in parts under keys of its
own, in one transaction, with no migration and nobody above it knowing; 9098 the true reason in one sentence from one function;
9099 the store counts its parts and one budget holds a save to them. The rules: `.claude/rules/data.md`, "A data source kept in
parts", and `docs/reference/data.md`.

**DA3p2b, built 21 December 2026** (branch `claude/da-da3p2b`; `docs/briefs/DA3p2b.md`; decisions 9113 to 9118; the owner, D-11:
"read only when its page or a dashboard of it is opened"): the app opens reading each data source's head alone (its name, columns,
kinds, links, what it holds, its rows counted: `PORTAL.ingest.head`), so it opens as fast with ten large sources as with none and
holds the heads' memory alone; a source's rows are read the first time in a visit that its page, a dashboard of it or a chart of it
is shown (`pgLoad`, by `PORTAL.sources.needs`: the source, a drawn dashboard's own, the sources it is linked with), then stay in
memory for the visit. The page says "Reading its rows…" in the place its table or tiles stand, one calm line, and is drawn again by
the router once they are in; a chart elsewhere says "Reading the figures…" and draws itself; every act that changes a source reads
its rows first, and the store never keeps a head as a record. A source small enough to be typed is read whole as the app opens. The
home's tile of a dashboard of one's own keeps a small summary beside its source's head (the owner's DA3p2b-1: "Keep a small
summary"), so it shows its total and top three with no row read; Present, Download, Preview and the windows that list every
source's charts wait for the rows they need. The
measures and the budgets `data.start`, `data.page`, `data.pageAgain` stand in `docs/reference/data.md`, "A source's rows read only
when it is opened". Not here: the app still loads afresh after a save (DA3p2c). Decisions: 9113 one pure rule says which sources a
page needs; 9114 the store gives a head alone and never keeps one; 9115 the app's start reads heads and one place reads rows; 9116
every reader of rows waits for them; 9117 measured, and guarded by counts; 9118 the home's tile keeps a small summary beside the head. The rules: `.claude/rules/data.md`, "Volume and speed",
and `docs/reference/data.md`.

**DA3p2c, built 21 December 2026** (branch `claude/da-da3p2c`; `docs/briefs/DA3p2c.md`; decisions 9133 to 9137; the owner, D-7:
"Super speed, maximum performance"): a save on a data source's page (Add a column, Rename a column, a link, Column kinds, a newer
file, a chip's cross, the Undo of a change kept) no longer loads the app again: the page is drawn again in place with the change,
its grid scrolled where it was, its search, sort and filters kept, and a dashboard of the source draws by it when it is opened
next. One rule follows every save, `pgFresh(id)`: what the app learnt of the source at a first drawing is forgotten for it and
every record that draws from its rows (`PORTAL.sources.readers`), their routes are made again and the page that shows is drawn
again; nothing is read back from the store. A dashboard made from a source, and one of two sources, open by the router. Kept: the
reload after a file of a source of the portal's own (its block is read as the app opens) and after a backup restored. The measures
(a save at 250,000 rows by 12 and at 500,000 by 50, before and after) and the budget `data.save` stand in
`docs/reference/data.md`, "No reload of the app after a save on a data source". Not here: the small mends and the line of what
volume the app handles (DA3p2d). Decisions: 9133 one rule follows every save, in place of the reload; 9134 one pure rule says
which pages draw from a source; 9135 a dashboard that does not show is drawn when it is opened, and nothing is read back; 9136
the source's page keeps the reader's place; 9137 the reloads left, each with its reason, and the save guarded by counts. The
rules: `.claude/rules/data.md`, "Volume and speed", and `docs/reference/data.md`.

**DA3p2d, first part, built 22 December 2026** (branch `claude/da-da3p2d`; `docs/briefs/DA3p2d.md`; decisions 9146 to 9148; the
owner, D-7: "Super speed, maximum performance"): the store's three mends. A save on a data source that changes no row (a rename, a
link, a column of one's own, a chip's cross) writes the source's head alone, decided by the store: the rows handed in are the very
list it holds and the head still carries that writing's mark, so another tab's save between makes it write everything. A handmade
sheet's typed cells and its sheet leave the head and are kept in parts as the rows are, read with them; a record kept before reads
as it is. Download "With its values" is written in pieces at any size (1,000,000 rows by 14 and 500,000 by 50 failed before), the
file byte for byte what it was for a table that was written before. The measures and what is left stand in
`docs/reference/data.md`, "The small mends of volume, the store's". Not here: the grid, the acts, a dashboard's opening, the
reader and the line that says what the app handles (DA3p2d's second part). Decisions: 9146 a save that changes no row writes the
head alone, and the store decides it; 9147 a handmade sheet's cells are cut as the rows are; 9148 the one writer of a spreadsheet
file writes in pieces. The rules: `.claude/rules/data.md`, "Volume and speed", and `docs/reference/data.md`.

**DA3p2d, second part, built 22 December 2026** (branch `claude/da-da3p2d`; decisions 9149 to 9153; the owner, D-7 and D-9:
"Where a file is brought in"): the grid, the acts and the one sentence. A key typed after another searches only the rows already
found and a sort passes over no row; the total's line of a large table is added up after its rows show and never at a sort; a
table of 50 columns builds only the cells in view across; past about a million rows the last rows are reached by scrolling (the
scroll scaled); a column's filter asks one column's facts; a tile of the list Data sources copies no
row to name a column of one's own (the Link window's own mends are left to DA4j, which cuts that window). One sentence says
what volume the app handles, from one function, under the drop area of New data source, under Upload in
the Bring in window for a dashboard or a data source, and in the Help; French and Spanish. Named and left, each with its reason:
a dashboard's opening (the KPI engine's passes and the count of rows that stand twice) and the reader's passes; the three limits
of D-11 listed as they stand. The measures stand in `docs/reference/data.md`, "The small mends of volume, the grid, the acts and
the one sentence". Decisions: 9149 the grid keeps what its last ask found; 9150 past the browser's tallest element the scroll is
scaled; 9151 the total's line after the rows, the cells in view across, one column's facts; 9152 the acts; 9153 one sentence says
what the app handles, from one function. The rules: `.claude/rules/data.md`, "Volume and speed", and `docs/reference/data.md`.

**DA3c4a, built 20 December 2026** (branch `claude/da-da3c4a`; `docs/briefs/DA3c4a.md`; decisions 9065 to 9069): a source of
the portal's own has a page of its own in the Data Factory, at `#data-k-<source>`: its line, "Used on" with each page a link, its
whole block in the one grid (`PORTAL.sources.table`), and Upload, Folder, Drive and Restore the built-in data first in its row.
Its tile under The portal's own opens it, and a built-in page's "Open in Data Factory" leads to it. Budget's page says in one
sentence that nothing is loaded and offers Upload. Nothing is deleted: the built-in pages and a dashboard keep their file acts
until DA3c4b. The rules: `.claude/rules/data.md` and `docs/reference/data.md`, "The page of a source of the portal's own".

**DA3d2, built 21 December 2026** (branch `claude/da-da3d2`; `docs/briefs/DA3d2.md`; decisions 9105 to 9109): the dashboard
side of DA3d. New dashboard's start window opens with the row From your data: Bring a file in first, then a card a data source of
the reader's own in use; a source's card makes a dashboard drawn from it at once (the section chosen its own), Bring a file in
opens Bring your figures as before (the file the dashboard's own data source, D-11); the rest stands under "Blank, or from a
template"; the card Upload is deleted. The Dashboard column of Upload a file, Connect a folder and Connect a drive is a dash
(`register.json`; the three cleaners unchanged; three entries of the core guard's allow-list on the owner's word): what is brought
in for a dashboard asks the column Data Factory, said once in `ways` of `templates/bringin.js`. The guard's entry `start` is gone.
Decisions: 9105 the one rule of which column is asked; 9106 the register's dash, the cleaners unchanged, the allow-list's entries;
9107 the first row (Bring a file in first, the group `mine`, its heading and the heading of the rest); 9108 `pgDash` takes the
section, the guard reads `brOpen` no longer; 9109 every place that named `"dashboards"` follows the column Data Factory (the home's
band and a dashboard's editing screen's file rows too). The rules: `.claude/rules/data-page.md` and `docs/reference/data-page.md`,
"New dashboard starts from your data"; `.claude/rules/everywhere.md` and `docs/reference/everywhere.md`, "A dashboard's bring-in
asks the column Data Factory".

**DA3d3, built 22 December 2026** (branch `claude/da-da3d3`; `docs/briefs/DA3d3.md`; decisions 9190 to 9197): data first, strict
(the owner's D-19). A dashboard is only ever made from a data source that exists: New dashboard's row From your data holds the
reader's data sources and no card that brings a file in; with none it says "Make a data source first: a dashboard is drawn from
one." with the button New data source. A source's card, Make a dashboard on a source's page and a source picked in a dashboard
template's window open the one window (`brOpen` asked of a source) straight on the Charts step of plan step U10 (the owner: "Open on the
charts"), the dashboard's name asked there, Columns and filters the way back to the source's columns and a filter switch a
grouping; then a dashboard drawn from the source (`pgDash`). A file dropped on the
home, a table chosen in a presentation's Upload and a section's Add entry make a data source (the window New data source with the
file in it). Deleted from the code: the card Bring a file in, a template's Bring new figures, `pages.pick`, `pages.bring`, the
make `dash`, the page form of a workbook's sheets, `tpUseDash`. The guard `tests/test_dashreads.py` holds that no dashboard-maker
reads a file. Decisions: 9190 what is deleted and the guard; 9191 the window's two forms; 9192 `PORTAL.sources.asked` and
`filters`; 9193 the one maker and `pages.dash`; 9194 where a dashboard is made and the sentence with no source; 9195
`bringSource` and the ways that now make a source; 9196 nothing made before changes, the walk's one way; 9197 what is left as it
is. The rules: `.claude/rules/data-make.md` and `docs/reference/data-make.md` (the sections of steps DA3d1 and DA3d2 moved there with them, by subject: `data-page.md` had reached its length).

**DA3d1, built 21 December 2026** (branch `claude/da-da3d1`; `docs/briefs/DA3d1.md`; decisions 9100 to 9104): the data side of
DA3d, the first half of the two-way engine. New's last line and the button beside Your figures read New data source and open the
one window Bring your figures asked as a source (the make `source` of the bring-in engine, of the surface `data`): every way in a
row, the column step, no Charts step, and the reader lands on the new source's own page. A source by itself is one mark (`alone`)
on its entry in the list of pages: no document, no address of a dashboard, found by everything that walks the sources, carried by
Back up; an entry kept before reads as before. Make a dashboard on the page of every source of the reader's own makes a dashboard
drawn from it (`of`), named after it, a second one "<name> 2"; "No dashboard draws on this yet." where none does. "Remove one in
Sources first." reads "… in Data sources first.". New dashboard's start is unchanged (DA3d2). The rules:
`.claude/rules/data-page.md` and `docs/reference/data-page.md`, "New data source; a source by itself; Make a dashboard".

**DA3c4b, built 21 December 2026** (branch `claude/da-da3c4b`; `docs/briefs/DA3c4b.md`; decisions 9070 to 9074): the Budget is a
data source in every company (its tile under The portal's own and its page `#data-k-budget`, also where no built-in page is listed).
A built-in page's title row and a dashboard's hold "Open in Data Factory" and "Figures from: …" alone: the Upload tile, the folder's
and the drive's buttons beside it, "Upload a budget" and the tool Data sources are deleted from the code. A tile's "Set against: The
budget" stays and, with no budget loaded, says to load one in Data sources, on the Budget's page. The home's search reads "Search your
data sources" under Data sources. The rules: `.claude/rules/data.md` and `docs/reference/data.md`, "The file acts stand in the Data
Factory alone".

**DA3c4c, built 21 December 2026** (branch `claude/da-da3c4c`; `docs/briefs/DA3c4c.md`; decisions 9085 to 9089): the last data
controls leave the built-in pages: no Restore or Remove the budget on Chargeback, Projects and People, no Restore or Remove the file on
a tab of Ops KPIs, no Upload a file in an empty block of the company's own (its box says "Load its file on its page in Data sources."
and holds "Open in Data Factory"); each act stands on the source's page (`#ds-restore`, `#ds-newer`). A source of the portal's own
downloads "As a template": its reader's own columns and its first three rows (`PORTAL.sources.template`, `PORTAL.ingest.heads`); the
Budget before any file offers the header row alone, and its round trip is walked. The rules: `.claude/rules/data-page.md` and
`docs/reference/data-page.md`, "The last data controls off the built-in pages; a template for the portal's own sources".

**DA3c4d, a fix, 21 December 2026** (branch `claude/da-da3c4d`; decisions 9110 to 9112): the full walk on `main` found the
Present window's list of slides offering the portal's own sources' pages (`data-k-budget` and four more on the test page, Budget on
the app's own page): the presentation lists every route there is as it starts, and those routes are made with the shell. The shell
now takes every route `isPage` refuses out of that list as it begins (`pagesOnly`). The rules: `docs/reference/data-page.md`, "No
page to present".

**DA3e, built 21 December 2026** (branch `claude/da-da3e`; `docs/briefs/DA3e.md`; decisions 9123 to 9127): on a data source's page
a click on a column's name lights the column and opens its card in the one side panel: Kind (Column kinds' five for that column, a
change Column kinds' own, the reader staying), Profile (the one profile's facts asked once, a grouping's commonest three with bars)
and Make a chart (the chart the column makes, small and live; Place on… a dashboard drawn from the source, a new one of it, or a
slide, live; Collect). The arrow beside a name sorts. Chart and Collect while reading are working switches of the Data Factory
column. The rules: `.claude/rules/data-page.md` and `docs/reference/data-page.md`, "A column's card and Make a chart".



**DA5a, built 22 December 2026** (branch `claude/da-da5a`; `docs/briefs/DA5a.md`; decisions 9230 to 9239; the owner's observation 59 (h): "bad data
is marked, never blocks"). What the owner sees: on a data source's page (Home > Data sources > a source) the head has one calm chip, `#ds-health`,
beside the state's line: "Checks" before any check is kept, then "All checks pass" or "2 checks found something". A click opens the card **Checks**
in the one side panel: a card a column, each line a check in plain words with a switch ("Order ID is never empty", "Order ID has no value twice",
"Channel is one of 4 values", "Revenue is between 10 and 1,807", "Order ID looks like SO-000000", "Month is a date"), worked out before it is kept;
one that finds rows says how many with **Show them**, which shows those rows alone in the page's own grid (a chip names the check, its cross lets
them go). A check switched on is kept with the source, the page stays; the column's head wears a thin band (quiet where its checks hold, amber where
one found something, its hover says what); a column's card lists its own lines under Profile; a newer file runs the kept checks again. No row of
Admin Control, nothing on a dashboard. Rules first: `templates/datarules.js` (`PORTAL.datarules`: `KINDS`, `clean`, `propose`, `check`, `health`,
`say`, `found`, `head`, `all`, `lines`), `tools/check-datarules.mjs` (16 checks; 28 files read as a table, 565 checks proposed),
`tests/test_datarules.py`. Decisions: **9230** a check is values (`{ id: "<kind>:<column>", kind, col, ... }`, one of a kind a column), kept as the
record's `checks`, carried by `PG_CARRY`, a record kept before has none; **9231** what is proposed, by fixed thresholds (never empty where at most 5
% of the rows are empty; no value twice where every row has another value; one of its values for a grouping of 2 to 12 values, each twice on
average; a pattern where the profile says one and the grouping has more than 12 values; a figure between its smallest and largest; the month's
column a date); **9232** the health counts the kept checks alone: with none kept the chip says "Checks", and a proposal is worked out when a card
opens, never as the page opens; **9233** the issues are worked out once per list of rows and list of checks (the ledger's `once`; the shell's
`pgIssues` handed to `PORTAL.sources.record` as `o.check`), the profile is not asked as the page opens (`data.open` keeps `profile` 0); **9234**
Show them is the grid's own state `only` (rows by their place, `PORTAL.grid.only`, pure), one chip, kept across a redraw by the check's id; **9235**
the card Checks stands in the dock a column's card stands in (one at a time), a card a column, their folds settled as the card opens so a switch
never folds another card; **9236** a source of the portal's own has no chip (it keeps no record of its own): left to a later step; **9237** a
pattern is said with the letters every value shares (`like`: "SO-000000" of "AA-000000"), the shape rule exported once as `PORTAL.profile.form`;
**9238** the rules are read in the engine's script after the profile, the whole part between the app's marks (not in a downloaded file); **9239**
the budget step `data.checks` and its count `checkCol` (the card opened at 250,000 rows by 12 columns: 12 passes, each column once, the whole profile
asked once). Limits: a check's own values are not changed by hand yet (a list and a range are the ones proposed when it was switched on; switched
off and on again it takes the newer ones); a column of the reader's own (Add a column) is checked like any other, a column that is gone drops out of
the card and the health while its check stays kept; the home's tile, About this data, Needs attention and the mark on a chart are DA5b and DA5c.
## 1. What the owner will have at the end

- **Data is a third kind of document** on the home, beside presentations and dashboards.
- A data set is **from files** (cleaned by steps that replay on a newer file) or **hand-kept** (typed directly, with a form).
- On its screen a data set is profiled, cleaned, checked against rules, mapped to master lists and related to other data sets.
- **Dashboards and slides draw on data sets**: from a chart "Open its data"; from a data set "Used by".
- The portal's own pages (Chargeback, People, Projects, CHRs, Run Support) are untouched (choice c of observation 59).

Not in this build (the future screens 7 and 8 of the mock): schedules and connectors per data set, access per data set and
column, versions, the shared vocabulary of metrics, asking in words. They need Madav.ai's account and storage, or the assistant.

## 2. Decisions the plan rests on

1. **A data set is what a "page from a file" keeps today, grown** (`portal.pages`, IndexedDB `page:<id>`: its table, `kinds`,
   `calc`, `links`, `typed`, `of`). Every page from a file a reader has becomes a data set with the dashboard that draws on it,
   with nothing to carry and nothing lost. The fifty-page limit and the 200,000 rows stay. *Confirmed by the owner (choice i).*
2. **Everything kept is values, never code**: a recipe is a list of steps (`{ do, col, ... }`), a rule a description
   (`{ rule, col, ... }`), a mapping a table of pairs, a meaning a key of a short gallery.
3. **No model**: every proposal (a rule, a near match, a meaning, a link, an outlier) is a fixed rule; the same file always gives
   the same result. The assistant comes later (choice e).
4. **One central engine, as for the canvas**: `templates/data.js` (`PORTAL.data`: the model, its cleaner, the rules `profile`,
   `run`, `check`, `alike`, `mean`, `relate`, `diff`; each on plain rows and columns, naming no page, slide or company) and
   `templates/grid.js` (`PORTAL.grid`: one grid from a description, drawn only where it shows, so 200,000 rows scroll). The screen is
   `templates/datascreen.js` (`PORTAL.dataScreen`), in the editing screen's frame, its right side `PORTAL.panel`'s cards.
5. **The readers stay** (`anyRead` in `templates/ingest.js`): what they do by themselves today (total rows left out, months
   across into rows, a column's kind) is shown as the first steps of a recipe, not done again.
6. **The standing rules hold**: French and Spanish for every new word; not for a viewer, not in a file (a file of the whole
   portal carries the data sets its dashboards draw on, read only); the workspace carries every new thing kept (a line of `PARTS`
   or `more`); Madav Studio's own words (observation 51); a new walkthrough block per step, run with `tools/check-block.js`.

## 3. The steps

One session per step, each checked, published and shown to the owner before the next (the owner's rule), unless the owner sets
build-on mode. Sizes: M about a day's session, L a long one, XL split. **Model**: Fable for the two steps that set the
architecture (DT1, DT3a), Opus for the others; all on Opus while Fable's limit is reached.

| Step | What the owner sees | Model | Size |
|---|---|---|---|
| DT1 | Data on the home; the Data screen with its grid and a column's profile | Fable | L |
| DT2 | A hand-kept table: typed columns, a form, its history | Opus | L |
| DT3a | Steps on the left; the first clean actions with a preview | Fable | L |
| DT3b | The other clean and shape actions; a newer file replays the steps | Opus | L |
| DT4 | Rules, the list of issues, the health pill, a mark on dashboard tiles | Opus | L |
| DT4b | Business rules: "when this, then that" across columns and data sets | Fable | L |
| DT5 | Master lists and the window that maps values | Opus | L |
| DT6 | Meanings, the model view, "Used by" and "Where this comes from" | Opus | L |
| DT7 | What the app notices by itself: changes, duplicates, outliers, links | Opus | M |
| DT8 | The full walk, files and backup, a phone, the backlog reviewed | Opus | M |

**DT1. Data as a document, the grid and the profile (mock screen 1).**
- Shows: the home's kind buttons gain "Data"; each data set a tile (rows, columns, latest month, health to come); New > "New data
  set" (a file, pasted cells, or a table to type: asked once); the Data screen: top line (Back, name typed, Saved, Done), the grid
  (every row, find, a click sorts), over each heading its kind's icon, how full it is and a small spread; a column chosen shows its
  Profile card (filled, distinct, smallest, largest, commonest values; a click on a value shows those rows). A dashboard from a
  file gains "Open its data"; the Data screen "Open its dashboard". Sources lists the same data sets.
- Builds: `data.js` (model, cleaner, `profile`), `grid.js`, `datascreen.js`; documents' rule gains the kind `data`; the trail and
  addresses (`#data-<id>`); nothing of a dashboard changes.
- Checks: unit test of `profile` on the raw test files (`tools/make-raw.py`); block "Data as a document" (home, screen, 200,000
  rows scrolled, profile figures against the file, both ways between data and dashboard, three languages, 390 px).

**DT2. The hand-kept table (mock screen 6).**
- Shows: a table typed in the grid as in a spreadsheet (cells, paste, rows and columns added, moved, removed; Undo); column types
  chosen as icons (text, number, money, date, choice, tick; person and link once DT5 and DT6 give them lists); "Add a row" opens a
  form made from the columns (a sheet from below on a phone); the left side lists the changes of this browser, each with its time;
  a dashboard is built on it like on any data set.
- Builds: the kind `hand` on a data set, typed columns and their checks as typed, `PORTAL.grid` in edit mode (the slide table's
  keys and paste rules reused, `tsvRead`, `series`), the form from `PORTAL.panel`'s rows, a change list kept with the table (the
  last 200).
- Checks: block "A hand-kept table" (typing, paste, each type refused when wrong, the form, Undo, a dashboard that follows a cell
  changed).

**DT3a. The recipe and the first clean actions (mock screen 2).**
- Shows: Steps on the left: the file, then what the reader did by itself, then each step in words; a click shows the data as it
  stood there; a step is switched off or removed. The Clean card with Trim spaces, Case, Same spelling, Find and replace: each
  previews (cells that will change, before and after in the grid) and is applied as one step.
- Builds: `recipe` on a data set and the one rule `PORTAL.data.run(table, recipe)` (the original kept, the result worked out and
  kept beside it); a step is a line of `STEPS` (its words, its panel rows, its rule); the columns of one's own a page keeps today
  (`calc`) are read as steps, so nothing kept is lost; dashboards draw on the result.
- Checks: unit tests of `run` (each step, the order, a step off, a column gone said in words); block "A recipe of steps".

**DT3b. The other actions, and a newer file.**
- Shows: Split, Merge, Fill down, Change kind, Remove duplicates, a row made the headings, rows left out by a rule; "Newer file"
  runs the same steps on the new file and says what each did and what could not run.
- Builds: the further lines of `STEPS`; the replay through today's "Newer file" (`IN.page.align`), Replace or Add as today.
- Checks: block "Clean and shape" (each action, a newer file of other spellings and one more column).

**DT4. Validate (mock screen 3).**
- Shows: the Rules card (Required, Unique, Range, One of a list, Format, Exists in: tiles; those the profile suggests dashed, one
  click accepts); Issues at the foot with its count: grouped by rule, each with Show the rows, Fix (where one is certain), Ignore,
  Accept as valid; cells with an issue marked, "With issues" shows those rows; the health pill on the top line and the home's tile;
  a dashboard tile drawn on data with issues carries a small mark that leads here; a newer file is checked as it arrives.
- Builds: `rules` on a data set, `PORTAL.data.check`, the proposals' rule; "About this data"'s quality rules move into the same
  rule set, so the page and the Data screen say the same.
- Checks: unit tests of `check`; block "Rules and issues".

**DT4b. Business rules (the owner, 12 December 2026: "Will this also cover defining complex business rules in this data
model?"; not in the mock yet).**
- Shows: a rule builder in words, no code: **When** one or more conditions (a column is, is not, is above, is between, is empty,
  starts with, is in a list; joined by "and" or "or", in groups; also a column of a linked data set, a total of a group such as
  "the hours of a person in a month", or another column of the same row, "End is before Start") **Then** one outcome: *flag it*
  (an issue with words of one's own and a severity), *set a value* (a new column: a category, a figure worked out), or *leave the
  row out*. Rules have a name, an order (the first that fits wins where they set the same column), a switch, and a count of the
  rows each one caught; a rule is tried on the data before it is kept ("412 rows fit"). Sets of rules are named and reused on
  another data set with the same meanings.
- Builds: `{ when: <tree of conditions>, then: <outcome> }` as values; one rule reads it, `PORTAL.data.judge`; a flag lands in
  Issues, a value set is a step of the recipe, so both replay on a newer file; a group's total and a linked column are read through
  the links of DT6 (so the conditions across data sets are switched on once DT6 has landed).
- Checks: unit tests of `judge` (each condition, groups, the order, a column gone said in words); block "Business rules".

**DT5. Map and master lists (mock screen 4).**
- Shows: a hand-kept table marked "a master list" of one column; on a column "Map to a list": the file's values, their rows, the
  proposed name and how alike, Confirm, choose another, "Add as new"; applied as one step and remembered for the next file; what is
  not mapped is an issue; "One of a list" and "Exists in" rules read master lists; the column match window of an upload opens here.
- Builds: `PORTAL.data.alike` (one fixed rule: case, spaces, marks and company endings put aside, then the share of letters in
  common; never confirmed by itself), the mapping as a step `{ do: "map", col, list, pairs }`, master lists in the workspace.
- Checks: unit tests of `alike` (the same pair always the same figure); block "Master lists and mapping".

**DT6. Meanings, the model and lineage (mock screen 5).**
- Shows: the Meaning card (Person, Project, Vendor, Country, Money, Date, an ID, plain text; proposed from the name and values,
  confirmed by a click); the model view: data sets as cards, a line where two columns share a meaning, with the share of values
  that match (amber when weak, leading to mapping); a link is proposed and confirmed, then its figures are measures here (today's
  link, each value counted once); "Used by" on a data set and a column (charts, dashboards, slides); before a column is removed or
  renamed, what would break; on a chart of a dashboard or a slide, "Where this comes from".
- Builds: `mean` and `relate` in `data.js`; the gallery of meanings (the company's words of the trade name them); `PORTAL.data
  .uses(id)` asked of the engine's arrangements and the slides' canvases; the model view drawn with the canvas's connectors.
- Checks: block "Meanings and the model" (a meaning proposed, a link's match share against the files, Used by against what stands).

**DT7. What the app notices by itself.**
- Shows: in Issues, the part "Noticed": since the last file (rows added and gone, new values of a grouping, a total that moved
  10% or more), pairs of rows that look like duplicates, a figure far from the others, a link that could be made; each accepted
  as a step or a rule, or dismissed for good.
- Builds: `PORTAL.data.diff` and the further fixed rules, on the profile and the file before.
- Checks: unit tests (the same files, the same findings); block "Noticed in the data".

**DT8. The close.**
- The full walk on the page and the published artifact; Back up, the workspace document and a file of the whole portal carry data
  sets, recipes, rules, mappings and meanings; French, Spanish and a phone looked at; `CLAUDE.md`, `docs/data-contract.md` and
  the handoff brought up to date; the backlog and the future screens reviewed with the owner.

## 3b. The breakup: pieces, model and effort per step

(The owner, 12 December 2026: "I need a detailed breakup plan on different steps and what model effort is required to build
this.") **Model**: the model the step's session runs on. **Effort**: the reasoning effort the session is started with (medium,
high, xhigh). **Sessions**: one builds; "+ fix" means a short second session is likely after the owner's look. **Shared files**:
files the round R6 to R20 also changes, so the step merges with care (the data build runs in parallel, choice k).

| Step | Pieces | Model | Effort | Sessions | Shared files | Why this model and effort |
|---|---|---|---|---|---|---|
| DT1 | 5 | Fable | xhigh | 1 + fix | `shell.js`, `home.js`, `workspace.js`, `shell.html` | Sets the model, the grid and the screen every later step stands on; a wrong shape here costs every step |
| DT2 | 5 | Opus | high | 1 + fix | none new | Much interaction (typing, paste, form), on patterns the slide's table already has |
| DT3a | 4 | Fable | xhigh | 1 | `ingest.js` (read only), `sheet.js` | The recipe engine: order, replay, carrying today's columns of one's own; must be exactly repeatable |
| DT3b | 3 | Opus | high | 1 | `ingest.js` | More lines of an engine that exists; the newer-file replay needs care |
| DT4 | 5 | Opus | high | 1 + fix | `widgets.js` (the tile's mark, About this data) | Rules and one list; touches the KPI engine in two small places |
| DT4b | 4 | Fable | xhigh | 1 + fix | none new | A tree of conditions read by one rule, groups and totals: the hardest logic of the build, and a builder that must stay simple to use |
| DT5 | 4 | Opus | high | 1 | `shell.js` (the match window) | One window and one matching rule; well bounded |
| DT6 | 5 | Opus | xhigh | 1 + fix | `widgets.js`, `editor.js` ("Where this comes from") | Reads what dashboards and slides use; many places to ask, none to change |
| DT7 | 3 | Opus | medium | 1 | none | Fixed rules on the profile; small |
| DT8 | 4 | Opus | medium | 1 | docs, `CLAUDE.md` | The full walk, files, languages; checking, not designing |

In all: 10 steps, 42 pieces, about 10 build sessions and 5 short fix sessions. Three steps on Fable at xhigh (DT1, DT3a, DT4b),
seven on Opus. While Fable's weekly limit is reached, those three run on Opus at xhigh and take a fix session more. Each step's
independent checker is one narrow sub-agent on Sonnet at medium (the round's practice; the owner's note on credit use).

**The pieces.**
- **DT1**: (1) `data.js`: the data set's model and cleaner over today's page record, `profile`; (2) `grid.js`: the central grid,
  drawn only where it shows; (3) `datascreen.js`: the frame, the headings' strips, the Profile card; (4) the home: the kind
  "Data", tiles, New > New data set, addresses and trail; (5) both ways between a data set and its dashboard, Sources, the words in
  three languages, the block.
- **DT2**: (1) the kind `hand` and typed columns with their checks; (2) the grid in edit mode: cells, keys, paste, rows and
  columns; (3) the form from the columns; (4) the change list; (5) a dashboard that follows a cell changed, the block.
- **DT3a**: (1) `recipe` and `PORTAL.data.run`, the original kept; (2) the Steps rail: show as it stood, off, remove; (3) Trim,
  Case, Same spelling, Find and replace, each with its preview; (4) today's columns of one's own read as steps, dashboards on the
  result, tests and block.
- **DT3b**: (1) Split, Merge, Fill down, Change kind; (2) Remove duplicates, a row made the headings, rows left out; (3) a newer
  file replayed and said step by step, the block.
- **DT4**: (1) `rules` and `PORTAL.data.check`, the six kinds; (2) the Rules card and the proposals; (3) Issues at the foot with
  its actions, marks in the grid, "With issues"; (4) the health pill, the home's tile, the mark on a dashboard's tile and a slide's
  chart; (5) About this data's rules moved into the same set, the block.
- **DT4b**: (1) the tree of conditions as values and `PORTAL.data.judge`; (2) the builder: When and Then in words, groups, "tried
  on the data"; (3) the outcomes: a flag into Issues, a value as a step, a row left out; order, switch, counts; (4) named sets of
  rules reused, a group's total, the block (conditions across data sets switched on after DT6).
- **DT5**: (1) a master list marked on a hand-kept table, kept in the workspace; (2) `PORTAL.data.alike`; (3) the mapping window,
  the step `map`, remembered for the next file; (4) "One of a list" and "Exists in" on master lists, the upload's column match
  opened here, the block.
- **DT6**: (1) the gallery of meanings and `mean`; (2) `relate` and proposed links, today's link behind them; (3) the model view;
  (4) `uses`: Used by, and what breaks before a column goes; (5) "Where this comes from" on a tile and a slide's chart, the block.
- **DT7**: (1) `diff`: since the last file; (2) likely duplicates, outliers, links that could be made; (3) "Noticed" in Issues,
  accept or dismiss for good, the block.
- **DT8**: (1) the full walk, page and artifact; (2) Back up, the workspace, a file of the whole portal; (3) French, Spanish, a
  phone; (4) `CLAUDE.md`, the contracts, the handoff, the backlog reviewed with the owner.

**The order and what waits on what.** DT1 first. DT2 and DT3a each need only DT1 (they could run side by side). DT3b after
DT3a. DT4 after DT3a. DT4b after DT4. DT5 after DT2 and DT4. DT6 after DT5. DT7 after DT4 and DT6. DT8 last.

## 3c. Added by observation 99 (13 December 2026; the owner: "Fold into the data plan")

The owner described the same capability again from the side of a dashboard ("the user should feel the screen as [spreadsheet] cells
and be able to save that and then create charts out of that") and it was found to be this plan. No new step; these are added to the
steps that exist. The mock is `docs/history/mocks/data-sheet-mock.html` (https://claude.ai/artifact/GG5KhHyYyopS1C5amUzwN5).
- **Friendly, not a screen of cells** (the owner: "super intuitive, friendly, and easy to handle. I don't want this to be just a
  screen of cells"), a rule for every step of this plan. **DT1**: the Data screen opens with a sentence in plain words (rows, months,
  the total) and a card for every column over the grid (its values with small bars, or its total and range, and how many cells to
  look at; a click chooses the column). **DT3a**: a meter "Your data is 70% ready"; what the app found is said in plain words with an
  example of before and after, one Fix each and Fix all, each becoming a step.
- **Make a chart from the sheet** (**DT1**): with a column chosen, a chart of it is shown beside the grid and "Place on the
  dashboard" puts it on a dashboard as a live chart (the engine's own rule for a column, `byCol`).
- **A dashboard from a file reaches its data in one click** (**DT1**): its Data tab, and Your data sources; no further screen.
- **Confirmed again by the owner**: a newer file replays the steps and lists the cells changed by hand before replacing them (DT3b);
  formulas are whole columns only, no formula in one cell pointing at another (DT3a's worked-out columns).
- **A watched folder (observation 101)** is built in the editor plan (`docs/plan-editor.md`, section 16, steps U12 and U13) on today's
  sources; when DT3b is built, a file picked up from a folder replays the steps as any newer file does.
- **Where it stops**: no macros, no dressing cell by cell, no pivot inside the sheet (the dashboard is the pivot), one table a sheet.

## 4. Open questions for the owner (the mock's "To decide")

Settled on 12 December 2026 by selectable prompts (observation 59, h to k): a rule builder "when, then" (DT4b); pages from
files become data sets; bad data is marked, never blocks; the build runs in parallel with the round. Still open, asked when their step
comes: the nine first clean actions (DT3a); which master lists first (DT5); who sees the model view (DT6).

## The repository's restructuring (observations 103 to 105)

**How the restructuring changes a build (for every coordinator and worker of sections 15, 16, 17, 19 and 20, and of the data plan;
the owner, 13 December 2026: "Have to be briefed if there is any impact on them and on how to change their build")**:
1. **Read**: the root `CLAUDE.md` (146 lines) and the rule files of the areas a step touches, `.claude/rules/<area>.md`; the full
   wording of a rule is `docs/reference/<area>.md`. The root's table says which area owns which files.
2. **Write**: a step writes its new rules into its area's two files (the short rule and the reference), **never into the root**.
   `tests/test_rules.py` fails when the root passes 150 lines or a rule file 200.
3. **Before a step's first commit**: merge main, so the step starts from the instruction files as they stand.
4. **At the boundary between two sections** the coordinator messages the old coordinator (`session_01R7sWUMBKPHWtSo2NBmR54s`) and
   waits for its answer before the next section's first worker starts: the steps that move files other sessions write to (RS3
   history documents to `docs/history/`, RS4 old names out, RS5 and RS6 the first company's data out and its pages as a sample
   pack, RS7 the large scripts in parts) run only there, and the answer says what moved and how briefs must name it afterwards.
5. **Until told otherwise** every path stays as it is: `docs/observations.md`, `docs/plan-editor.md`, `docs/plan-data.md`, the
   handoffs, the mocks, `templates/*.js`, `data/`.
6. **From RS2's merge**: a procedure is a skill in `.claude/skills/`, and a new decision may be written as a page in `docs/adr/`;
   the numbered decisions of the plans go on as they are.
7. Name nothing new after the repository's old name (it will be MadavStudio).
