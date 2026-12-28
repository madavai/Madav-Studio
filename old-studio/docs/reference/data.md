# Data Factory: the data build, a data source's own page, and the third surface (the full text)

The area `data` was made by step DA0 of the data build (20 December 2026). Its rules in short are `.claude/rules/data.md` and, for the list Data sources and a data source's own page (steps DA3a on), `.claude/rules/data-page.md`, whose full text is `docs/reference/data-page.md` (both split off on 21 December 2026, when the rule file reached its 200 lines: nothing reworded, the sections moved as they stood); this
file holds them in full. The plan is `docs/plan-data.md` (Part A wins over the sections under it), the group brief `docs/briefs/DA.md`,
a step's brief `docs/briefs/DA<n>.md`, where things stand `docs/handoff-data.md`.

The sections of a sheet of cells and the one table engine (steps DA4a1, DA4a3, DA4b, TE1a on) stand in `docs/reference/data-sheet.md` since step TE2b
(23 December 2026).

## The owner's standing choices for the data build (20 December 2026, selectable prompts)

0. **The Data Factory is for source files only.** The owner (20 December 2026, about 16:45 UTC, asked whether a dashboard made from
   two linked sources should get a page of its own): "My view is that Data Factory should be only available for source files, not
   for connected dashboards." So only a source of the reader's own (a file, pasted cells, typed figures) and, later, the portal's
   own sources have a page and a tile in the Data Factory; a dashboard drawn from other sources (kept with `of`) has none. Its
   columns and links are its source's since step DA3g (the owner: "To the source's page, shared"; decision 9060, which replaces
   decision 9028), listed on the source's page; its "Open in Data Factory" leads to the source it draws on.
1. **The Data screen is the data source's own page.** Asked where the Data screen lives, the owner chose "Its own page": the route
   `#data-<id>`, opened from its tile in the Data Factory on the home (the one list of data sources) and from a dashboard's one
   button "Open in Data Factory" (the section "Data Factory: the name, and one place for each thing" below; before the owner's
   answers of that section it read "from its dashboard's tools, from Your data sources and from a Data tile on the home"). Never
   tabs inside a dashboard: a dashboard's title row keeps its own tabs of tiles. The tabs Dashboard, Data, Rules of 13 December are
   replaced.
2. **Admin Control gets a third column, Data.** The owner: "Third column, but not all capabilities may be relevant for data". A
   third surface, Data; a row that does not belong to data shows a dash there (the table's state `none`), never a switch.
   **Its name is Data Factory.** The owner (20 December 2026): "I would like to call this Data Factory. This capability, like we call slide presentation and dashboards, this one will be called Data Factory." Chosen: "Data Factory; a data source": the
   place is Data Factory everywhere it is named (the home's kinds, the phone's tab bar, Admin Control's third column); one thing
   inside it stays "a data source". French "Fabrique de données", Spanish "Fábrica de datos", as the app translates the kinds
   Dashboards and Presentations. The surface's id in code, the kept switches and `templates/register.json` stay `data`.
   **What gets a row of Admin Control.** The owner (20 December 2026): "These are data core capabilities. We don't need to have them as part of the admin control. The thumb rule to have an admin control is: if something we develop can be reused in other capabilities, then it should be developed as one single engine rather than a dedicated engine for each capability. If it's a single engine, then we will have it in admin control, but some of the topics are very, very core to data capabilities, which may not be of any usage to slides or dashboards. No need to add them in admin control."
   Confirmed by the owner as read so: of the data build only what also shows on dashboards or slides gets a row: the mark on a
   chart where data is short (DA5: Dashboard on, Slides a switch that starts off, a dash on Data Factory) and "Where this comes
   from" on a chart (DA9). Profile, the cleaning steps, checks, business rules, hand-kept tables, master lists and links get no row
   and no switch; About this data stays always there. This replaces what `docs/briefs/DA.md` says under "Registered" and each
   step's "Core:" line, and the mock's group "Work on data" in moment 16: no such group, no row ids `profile`, `prep`, `rules`,
   `match`, `relate`. The Data Factory column itself stays: the five shared rows read "Later" (`later:DA3`), every other row a dash.
3. **Which of the rows of 20 December have a place in the Data column.** The owner chose "The five proposed": Chart (`chart`),
   Upload a file (`up`), Connect a folder (`fold`), Connect a drive (`drive`), Collect while reading (`collect`). Every other row of
   that day a dash.
4. **The data's mark on a chart (step DA5).** The owner chose "Off on slides": on dashboards it starts on, on slides a switch that starts
   off (a row's `offAt`, as a chart's head starts), a dash on Data Factory. Nothing of it was built in DA0.
5. **The build runs in parallel, on its own branch, on the separate account.** The owner: "I would like to start this capability in
   parallel now in your own branch in a separate account". **Build on, stop on review**: each step is merged when its checks pass
   and the next starts at once, until the owner says "I want a review" (the mode of observation 22).
6. **How the build runs.** The owner: "act as a coordinator, and break your plans into multiple steps. Each step will be developed
   by one worker session, which you will monitor, review, and merge ... I will interact with you, and you will manage the worker
   sessions." And: "there are other sessions working on the same repo, so work on your own branch and make sure to manage the
   conflict while merging to main." The model: "Fable for every step", until 21 December 2026, when the owner wrote: "Wherever there is no need for Fable, if the build is simple, do not hesitate to use Opus so that we can save some Fable credits". Since then the coordinator chooses the model a step: Opus where the build is simple and mostly mechanical, Fable where a step brings new rules or touches the core engine deeply; each brief's row in the handoff names the model.
7. **Earlier and still standing (observations 59 and 99, 12 and 13 December 2026).** From files or hand-kept, asked once; profile,
   clean, validate, map, relate and business rules first; pages from files are data sources; kept in this browser, shaped for an
   account; rules first, the assistant later, no model; bad data is marked, never blocks; friendly, never "just a screen of cells";
   on screen it is called a **data source**; the data layer names no trade and is shaped for things with IDs, a parent column,
   metrics apart from a dashboard and plan beside actual; no project, sales or people capability is built.

## Data Factory: the name, and one place for each thing (the owner, 20 December 2026; binding for every step)

The owner: "I want to make sure that we are not duplicating the same topic in related data, dashboard, and data source. I would like
to call this Data Factory. This capability, like we call slide presentation and dashboards, this one will be called Data Factory. I
want to make sure we are not duplicating the same thing in Data Factory and dashboards." And: "A user can create a dashboard by
uploading a file, so that file becomes a data source, or a user can load raw data into a data source. A dashboard can be created out
of that raw data source, so it's a two-way engine."

1. **The name**: the place is **Data Factory** wherever it is named on screen (the home's kinds, the phone's tab bar, Admin
   Control's third column, Help); one thing in it is **a data source**. Ids in code stay `data`. Where a brief or the mock says
   the kind "Data" or the column "Data", read Data Factory.
2. **The acts on data live in the Data Factory only**: Newer file, Folder, Drive, Column kinds, Add a column, Link with another
   file and Edit the figures stand on the data source's page, once. **A dashboard only reads**: one button, "Open in Data Factory",
   and the name of the file its figures come from. They move in DA3 with their windows as they are; DA4 and DA9 grow them there.
3. **One list**: the window Your data sources becomes the Data Factory on the home; the New menu's line opens it; what its line
   does is on each tile and its page. Where a brief says "Your data sources' line gains ...", read the tile and the page.
4. **Facts and checks are shown in the Data Factory only**: About this data on a dashboard stays exactly as it is today (no new
   facts), reads the same rules, and gains the link "Open in Data Factory" (DA3); the mark on a chart leads there (DA5). The
   owner's answer: "Facts and checks in Data Factory".
5. **A two-way engine**: a dashboard made from a file makes the file a data source; a data source can feed a new dashboard (and
   several, and slides). One Bring in window serves both.

## One profile of a table (step DA1a; decisions 9003 to 9007)

The owner sees nothing new: About this data (a dashboard's window, opened from the bar's icon since step CL7, before it from Needs attention: Quality and Dictionary) says exactly
what it said, word for word, now from the one rule. No row of Admin Control (the owner's rule above: the profile is a data core
capability).

- **One profile, `PORTAL.profile` (`templates/profile.js`)**: pure, values in, values out; no page, no element, no clock, no store, no
  model. `of(table)` gives each column's facts (`key`, `label`, `kind`, `n`, `empty`, `given`, `distinct`, `unique`, `min`, `max`,
  `mean`, `sum`, `below`, `belowSum`, `zero`, `first`, `last`, `months`, `top` (the commonest five with their share), `blank` (the
  names in use that say nothing), `pattern` (a letter as "A", a digit as "0"; none when under 80 % share one)). A name that says
  nothing (empty, "not given", "... not given", "unknown", "n/a", "(none)", "tbd") is empty: `PORTAL.profile.empty`, the only place
  that list stands. Never a second reader of a table for its facts (`tools/check-profile.mjs`, `tests/test_profile.py`).
- **A table is plain values, and no row is copied (decision 9003)**: the shape a page from a file already has, the kept record
  `page:<id>` and the reader's result alike (`rows`, `cols`, `dims`, `sums`, `avg`, `labels`, `month`, `kinds`; said at the head of
  `profile.js`). A page of the engine hands in the same shape through one adapter, `tableOf` in
  `views/lib/widgets/reading.js`, with three optional values more: `at` (where a column stands in a line), `months` (a month's cell
  is an index) and `vals` (a measure that is no column of a line: one number a line, as the engine counts it on that line).
- **What is off, `quality(table, o)`**: today's findings as values, in today's order and with today's thresholds: a grouping not
  given (over 20 % red, else amber; with the member to show, `go`), a figure below zero (with their sum), a figure of zero (over
  20 % amber, else a note), rows with no month, the months with nothing between the first and the last, a latest month under 60 %
  of the mean of the three before it, the lines that stand twice. `PORTAL.ledger.twice` stays the one rule of the lines twice: its
  count is handed in (`o.twice`), never worked out a second time. An averaged figure is not judged, as before.
- **The words in one place, `say(finding, o)`**: the one place a finding's words are made; the place that draws hands in how it
  writes a count, a share, a figure and a month, its word for a row and how it writes a label, so a page's own money format and
  "line" or "record" stay. `line(column, o)` is the one fact of a column in a line, by a fixed order (empty on every row; unique on
  every row; a grouping: how many empty and how many values; a figure: how many below zero and its range; a month: the first and
  the last); its sentences go through the app's words (`WORDS` and the patterns of `templates/shell/languages.js`, French and
  Spanish; decision 9007). `shape(profile, o)` is what `PORTAL.register.suggest(shape)` takes.
- **Asked once, and only when the window opens (decision 9005)**: the full profile is worked out once per list of lines (the
  ledger's `once`, by the identity of the list, as the lines twice are) and only when About this data opens; never as a page
  starts and never on a draw. What a page lists as off (About this data's Quality; until step CL7 also the bar's Needs attention, counted as a page drew) is the
  profile's lean pass (`of(table, { lean: true })`: only what `quality` reads; a grouping whose names all say something is not
  walked, a figure's different values are not counted), kept per list of lines as before (`QKEPT`). On the largest sample file
  (93,781 rows by 24 columns) the full profile takes about 0.13 s, the lean pass about what the loops of before took.
- **About this data asks it (`reading.js`)**: `quality()` and `dictOf()` walk no line themselves; the Dictionary's two tables stay
  column for column (the commonest three without a share; a name that says nothing among them where it is common). A measure's
  whole in the Dictionary is the engine's one sum (`cube`, asked once per list of lines), never added up a second time (decision
  9006).
- **Where the page reads it (decision 9004)**: one line of `templates/shell.html`, the first of the engine's own script
  (`view-lib-kpi`, before `views/lib/widgets.js`): there before the widgets ask; a downloaded file's engine has it by itself
  (the page hands that script to a file whole, `engine/build/slice.py` `SCRIPTS`), so no part is added to the playing slice; the
  shell's screens (Bring your figures, DA1b) find it at `PORTAL.profile`.
- **Its checks**: `node tools/check-profile.mjs` (every fact on small tables; the sample company's eight files and the untidy files
  of `tests/messy.py` through the page's own reader: the same table gives the same profile, empty and given add up to the rows);
  the walkthrough block "One profile of a table (plan step DA1a ...)" (what the window says equals what the profile answers for
  the page's own table; worked out only as the window opens, once).

## The profile in Bring your figures, and the suggestion's shape (step DA1b; decisions 9008 and 9009)

The owner sees, in Bring your figures (the window after a file is chosen from New, or a file is dropped): each column's line says
one fact from the profile, under its sample ("51,050 empty · 3 values", "60.9 to 141,177.66", "Jan 2025 to Dec 2026", "unique on
every row"). The rest of the window is as it was. No row of Admin Control (the owner's rule: the profile is a data core capability).

- **The fact comes from the one profile (`templates/shell/documents.js`, `paintCols`)**: `PORTAL.profile.line` of that column, of
  the result the reader already gave (`st.got.data`, as it is: no adapter); the window only says how it writes a count, a figure
  and a month. Never a second reader of the file for its facts, never a fact worked out in the window.
- **Asked once a read**: through the ledger's `once`, by the rows themselves, as the list is drawn; a search of the columns asks
  nothing again; a kind switched keeps the old list until the new read is in, which is then profiled once. On the largest sample
  file (93,781 rows by 24 columns) the profile takes about 0.13 s of a window that opens in 6 to 7 s, as before.
- **A column left out has no fact.** Not in the Column kinds window (`pgKinds`), which step DA4 turns into a step.
- **Where it stands (decision 9009)**: a second line under the sample, in the column "A few values" (`.br-cs`, `.br-cp`); at a
  phone's width, where the sample gives way, the fact stands under the column's line at the whole width.
- **The words**: `line`'s sentences go through the app's words (French, Spanish), as every text of the window does; the sample
  beside it stays as the file wrote it.
- **The suggestion's shape (decision 9008)**: the two places that make a shape for `PORTAL.register.suggest` have no table at
  hand and are left as they are: the idea engine's `shape` (`templates/ideas.js`) reads a page's description handed in by a screen
  (its measures, its groupings, how many months, its column of countries, and the tile's own target), the phrase
  reader (`templates/phrase.js`) reads what the sentence named. A place that holds a table (the Data Factory, from DA3) asks
  `PORTAL.profile.shape`; the walkthrough holds that on the sample's sales file the register suggests the same, in the same
  order, from the profile's shape as from the page's description.
- **Help**: the entry "Bring a file in" says the fact in its first step, in three languages.
- **Its checks**: the walkthrough block "The profile in Bring your figures (plan step DA1b ...)": the file brought in through the
  window's own Upload; every line's fact equal to `PORTAL.profile.line` for the same file read again; asked once a read; none on a
  column left out; a phone's width; French; the suggestions the same.

## One grid, its rules and read mode (step DA2a; decisions 9010 to 9015)
**(Since step TE2d, 23 December 2026: the read drawing described here is a dashboard's lines window's alone, until step TE4; `docs/reference/data-sheet.md`, "A data source's view and its edit are one sheet".)**

The plan's finding (A2, point 2): "Three grids, none for big files. Edit the figures, the lines window and Bring your figures each
draw cells their own way, and none scrolls 200,000 rows. One grid comes first; the three places then use it." Step DA2a builds the
grid, its rules and its read mode, and the lines window draws through it; step DA2b adds the edit mode and the other places.

- **One grid, `PORTAL.grid(host, desc)` (`templates/grid.js`)**: a table of cells from a description, and no row is copied: `n`
  rows, `cols` (`key`, `label`, `kind` "text", "num" or "month", `num`, `write(v)` how a value is written, `find(v)` the text a
  search reads), `at(i, c)` the value of a row in a column, `facts(c)` the column's facts of the one profile, `foot(rows)` the
  total's line from the rows shown, `none(state)` the words when no row shows, `icon` and `count` as the place draws and writes
  them, `said` what the place hears (`count(shown, n, narrowed)`, `row(i)`, `col(c)`), `mode` ("read"; "edit" is DA2b's addition).
  It answers `{ el, state, shown(), search(text), redraw() }`. Never a second table of cells, sort, pager or cell code beside it.
- **Its pure part, first in the file** (values in, values out: no page, no element, no clock, no store): `order(desc, state)` the
  rows that show and their order for a search, a sort and the columns' filters (a figure sorts as a number with an empty cell
  lowest, a month by its key, text as it is written by localeCompare's order; the equal ones in the order they came, in both
  directions); `slice(n, rowHeight, scrollTop, height, around)` the rows drawn for a scroll and the space above and below;
  `clean(kind, filter)` a filter as values (text `{ in: [...] }`, a figure `{ min, max }`, a month `{ from, to }`; one that says
  nothing is none); `offers(facts)` what a column's filter offers; `chip(col, filter)` a filter's words; `column(desc, c)` a
  column's values, asked once a description.
- **Drawn only where it shows (decision 9010)**: a real table (a screen reader hears a table: `aria-rowcount` on it,
  `aria-rowindex` on each row, `aria-sort` on a heading) whose body holds only the rows in view and twelve around them, between two
  rows of space; one row height (`--ctl-h`, measured once as it is laid out); the columns laid out once, each as wide as its name
  and its first thirty rows ask (9 to 34 letters), so nothing moves as rows come into view; the head and the total's line held in
  place; the one box scrolls both ways and the page never does. Arrows, Page up and down, Home and End move a chosen row through
  the list and keep it in view; a click chooses a row. Sales (93,781 lines) is a box three million points tall; about half a
  million rows is where a browser's limit on an element's height would be met, and a larger file then needs rows drawn by
  position (not built).
- **A value is asked when first needed (decision 9011)**: a row's values when the row is drawn; a column's values once, when a
  sort, a filter, a search or the total asks that column, and kept for the description. A grouping's value stays its index and is
  written only when it is drawn; a sort by text places each different value once and sorts the rows by their value's place; a
  search asks each different value of a column once. On Sales (93,781 lines by 22 columns on the page): the window opens in about
  0.1 s (the figures' columns for the total's line), a sort by a figure 0.03 s, a search of every column 0.1 to 0.2 s.
- **A column's filter is the engine's one list of a filter (decision 9012)**: the list a page filter's chip opens,
  `PORTAL.kpiHost.pop` (its search, its ticks, the figure beside each value, Clear and Done), and the engine's one line of chips,
  `PORTAL.kpiHost.chips`. The list could not say a figure's "at least, at most" or a month's "from, to" as it was (it holds values
  to tick only), so it grew: `fields` (two fields in the list's place, in the same pop); it was not copied. The grid builds no
  list, option or chip of its own (`tools/check-grid.mjs` holds it).
- **What a filter offers is the one profile's (decision 9013)**: a grouping's values with how often each stands, the commonest
  first, then the names that say nothing; a month's months. The profile grew `all` (every value of a grouping that says
  something, the commonest first; `top` is its first five) so the grid counts nothing itself. The values offered are those of the
  window's whole list: they are not narrowed by the window's other filters (a page's filters do that; here a value that no line
  passes any more shows no line).
- **A grid's filters are the place's own (decision 9014)**: they live in the grid's state, end with its window and never touch
  the page's filters; the count says "of N" when a search or a filter narrows the list; the total's line and the download hold
  what shows.
- **Where the page reads it (decision 9015)**: one line of `templates/shell.html`, after `profile.js` in the engine's own script
  (`view-lib-kpi`, before `views/lib/widgets.js`): a downloaded file's engine has it by itself, and the shell's Bring your
  figures (DA2b) finds it at `PORTAL.grid`. It adds about 20 KB of source to that script; the lines window's own table, sort and
  pager went out of it.
- **A column's head keeps two slots**: `.gd-k` for its kind's icon (`data-kind`) and `.gd-b` for a health band, both empty and
  not shown until steps DA3 and DA5 fill them.
- **Its checks**: `node tools/check-grid.mjs` (`tests/test_grid.py`); the walkthrough block "One grid, read mode (plan step DA2a
  ...)".

## One grid, edit mode (step DA2b; decisions 9016 to 9019)

The brief (20 December 2026): "**Nothing new, on purpose.** The three places where figures are typed look and work as today ...
What changes is underneath: one grid draws them. No row of Admin Control." Step DA2b builds the grid's edit mode and draws the
three places through it: Edit the figures (`openFigures`, `wg-fig-grid`), Bring your figures > Type in (`br-grid`; gone since step NE1) and a chart's
Figures of your own on the editing screen (`ed-ch-grid`).

- **Every grid of typed cells is `PORTAL.grid` in edit mode**: `PORTAL.grid(host, { mode: "edit", id, cells, max: { rows, cols },
  note, icon, said: { change(cells) } })` gives `{ el, cells() }`. `cells` is lines of cells, the first the headings; `note` is the
  words under the grid; `said.change` hears every change with a copy. `PORTAL.gridWith(h, icon, cells, tell, id)` stays as a name
  and five lines (`views/lib/widgets/model.js`): it calls the grid in edit mode with this place's limits (60 rows by 12 columns)
  and words, and returns the element; its `h` is no longer read. The three places keep calling it (less code than three
  descriptions, and one place holds the limits and the words); `templates/editor/drawing.js` is not changed.
- **Its rules, pure and first (decision 9017)**: `table(cells, lim)` (a copy, cut to the limits, every row as wide as the widest,
  three by three when none came), `paste(cells, r, c, text, lim)` (null for one cell's text, which is pasted as usual; else the new
  cells, the cell to stand on, how many lines came, whether something was left out: lines split, tabs split, the empty lines at its
  end dropped, spaces made one, 120 characters a cell: the rule `gridWith` had, word for word), `more(cells, "row" | "col", lim)`
  and `less(cells, "row" | "col", i)` (never under one of each). The limits are handed in by the place, never fixed in the grid:
  step DA7 raises them by a number.
- **One drawing of rows for both modes (decision 9016)**: `rowsOf(sc, body, o)` in `templates/grid.js` is read mode's drawing of
  rows made a part of its own, and edit mode goes through it: only the rows in view and twelve around them are elements, the rest
  is space. The headings (row 0) stand in the table's head and stay in place; a row of the body carries `data-at`. The row being
  typed in stays the element it is while the others are drawn again, also far outside what shows, so its cell keeps its place, its
  caret and what is being written; a change of the table itself (a row or a column come or gone, a block pasted) draws all of it
  again and stands on the cell the rule names, its row brought into view first. A grid made before it stands on the page measures
  its row the first time it is drawn there.
- **What a place and the walk read stays**: the element's `id`, each cell `input[data-r][data-c]`, the buttons `#<id>-row` and
  `#<id>-col`, the note with `role="status"`; the keys (Enter and the down arrow move down, the up arrow up, Enter on the last row
  adds one), the paste, + Row, + Column and the cross of a row and of a column are those of before, with their words.
- **Its look is written once (decision 9018)**: `templates/styles/gridedit.css`, one block, which `templates/shell.html` puts into
  the shell's stylesheet and into the engine's (the shell's window stands outside the engine's root). Where the two places differ
  today, the place says so under its own window's name and nothing else: the shell's window in `templates/shell.css` (how tall it
  grows, the cells in the window's own type and colour, the head's ground, its two buttons' look, which the engine's windows take
  from `.btn`), a wide window of the engine in `templates/styles/portal.css` (how tall). The cells of the engine's windows keep the
  browser's own type, as before this step.
  The block starts no stylesheet, so it alone carries no mark of the theme (`tests/test_theme.py` names it); `tools/tokens.py`
  reads it like every file of `templates/styles/`.
- **The grid's classes are its own (decision 9019)**: `gd-ed`, `gd-esc`, `gd-et`, `gd-eh` (the headings' row), `gd-ek`, `gd-x`,
  `gd-add`, `gd-note`. Before this step the headings' row was `tr.hd`, which the house theme's head (`.hd`) laid out as a row of a
  head, so the headings drew blank in all three places; and the crosses and the plus of the editing screen's window were styled by
  a class its icons do not carry, so they did not draw. Both show now: the one visible change of the step.
- **Its checks**: `node tools/check-grid.mjs` (the paste: one cell, a block, past the limits, into the last row, with empty lines at
  its end; a row and a column added and removed at the limits; where edit mode is read), `tests/test_grid.py` (no other script of
  `templates/` builds a table of cell inputs, with a planted case); the walkthrough block "One grid, edit mode (plan step DA2b
  ...)".

## Volume and speed, measured (step DA3p1; decisions 9090 to 9094)

The owner, 20 December 2026: "always, always keep in mind the performance and the capability to handle high-volume data. This is
super significant. A data source should be able to handle a really good volume of data. Do not set any minimal number of rows,
columns, or data. Super speed, maximum performance. We should tell the user to handle the maximum volume of data. Give me a
benchmark: what is the maximum you want to limit to, where the user should not feel the lag". Chosen: "250,000 rows" as the guarded
speed on an ordinary laptop (every click answers at once; sort, filter and search within about a second), never a ceiling: no hard
stop, a larger file is still read. 21 December 2026: the reader's refusal of files over 200,000 rows is lifted "Now, as the next
step". Step DA3p is cut in two: DA3p1 lifts the stop, measures and guards what already holds; DA3p2 mends what is slow and writes
the line that tells a reader what the app handles.

- **No step sets a stop on a file's rows, columns or data (decision 9090).** The refusal "This file has more than 200,000 rows.
  Choose a smaller one." is deleted from the codebase (`templates/ingest.js` `anyRead`; it had no words in the languages file, no
  Help sentence and no twin in `engine/ingest/`). The only word a reader gets for a large file is the memory card the app already
  has ("This file may be too large for this device", with "Read it anyway": `heavy` in `templates/shell/documents.js`), and only
  where the device is short. A limit that guards something other than size is named with what it guards, in the list below; a
  step that would add a limit, a cap or a warning on rows, columns or data asks the owner first.
- **The files are made, seeded and never kept (decision 9091).** `tools/perf/volume-files.js` writes a file of any number of rows
  at 12 or more columns, the same bytes for the same rows, columns and seed: a month (24 of them), an ID different on every row,
  groupings of 5, 8, 40 and 500 values (a fifth, of 12, from 14 columns on), a customer's name (a tenth as many as there are rows,
  20,000 at most) and, from 14 columns on, a seller's name (2,000); every other column a figure, about one cell in twenty of the
  later ones empty. As CSV, or as a spreadsheet file (a zip of five parts, the sheet packed as it is written). A name never ends
  in a number: the reader takes a word before a number for a figure's unit, so a column of names that end in a number is read as
  a figure once nine cells in ten do (found while measuring; the reader's rule as it stands, not changed).
- **One script times what a reader does (decision 9092).** `node tools/perf/volume.js [rows] [cols] [csv|xlsx] [laptop|slow]`
  (250,000, 12, csv and laptop when left out; `--only=` and `--skip=` the groups `bring`, `page`, `acts`, `home`, `dash`;
  `--profile=<case>` prints the functions that cost the most in a case; `matrix` runs every size, width, kind and profile, a run
  each in a process of its own). It brings the file in as a person does and prints a case a JSON line: the slowest input to its
  next frame (the page's own event timing), the time until what was asked stands on the page, the longest task, and what the
  engines say they did (`PORTAL.ledger.done`). A click's place is found before the clock starts. A case that ends with the app
  loaded afresh is timed on the machine's clock; a case with no answer in ten minutes ends the run and says so; where the app says
  a source could not be kept the run says so in the app's words. The slow profile slows the page four times; a file is read in a
  worker, which the browser does not slow, so on that profile the reading itself is as on the laptop. It takes minutes to hours and
  is never run by the unit tests.
- **The budgets are counts the grid says itself, only for what holds today (decision 9093).** `PORTAL.grid` counts a pass over
  the rows for one column (`gridCol`, in `column`) and an order worked out (`gridOrder`, in `order`) by `PORTAL.ledger.did`, as
  the engines count theirs (PF11); `tools/perf/budget.js` brings in a file of 250,000 rows and 12 columns and holds the steps
  `data.*` of `tools/perf/budgets.json`: `data.scroll` (no column asked, no order, no profile, under 60,000 calls of the page:
  19,711 measured, where a pass over the rows is 250,000 and more), `data.sort` and `data.sortAgain` (one order, no column asked
  a second time), `data.filterOpen` (the profile once) and `data.filterAgain` (nothing: 555 calls), `data.search` (one order, the
  seven columns not asked before) and `data.searchNext` (one order, no column), `data.list` (a tile of the list Data sources reads
  no row: 5,023 calls) and `data.open` (one order, no profile, and the five summed figures of the total's line: a ceiling DA3p2
  lowers). `tests/test_budgets.py` holds their shape and runs them where a browser is present (about a minute and a half more).
  A ceiling that cannot be held today is not written as a budget: it stands in the list of what is slow.
- **Nothing slow is mended in this step (decision 9094).** The engines gain the two counts and lose the stop; every mend below is
  step DA3p2's, after the owner has seen the figures.

### The times

Measured on 21 December 2026 in the walk's browser (its version 158, with no window) on the build machine (a server processor at
2.3 GHz, four cores, 15 GB): "the laptop profile" is that machine as it is, "the slow profile" the same with the page slowed four times. Two runs
were measured side by side on its four cores. A time in bold is over the owner's target: an answer at once (about 100 ms to the
next frame) for a click, about a second for a sort, a filter and the search; bringing a file in, a cold start, a save and a
download are told in seconds and have no target yet. "Not kept": the browser's store refused the source (the first stop below),
so nothing after it could be measured. "Failed": the app said it could not (the second stop below). The memory is the page's own,
after the browser has tidied up; "kept in the browser" is what its store says it holds.

**A CSV file, 12 columns, the laptop profile**

| What the reader does | 100,000 | 250,000 | 500,000 | 1,000,000 |
|---|---:|---:|---:|---:|
| Bring in: the file read, to its columns shown | 3.7 s | 9.1 s | 18.4 s | 35.7 s |
| Bring in: made (kept, its dashboard drawn) | 938 ms | 2.0 s | 3.8 s | 10.3 s |
| Its page opened cold (the app loaded) | 665 ms | 802 ms | 1.0 s | 1.9 s |
| Scroll to the middle (slowest frame) | 33 ms | 33 ms | 50 ms | 33 ms |
| Scroll to the end (slowest frame) | 33 ms | 17 ms | 17 ms | 17 ms |
| Sort by a figure | 96 ms | 176 ms | 328 ms | 720 ms |
| Sort again (the other way) | 72 ms | 160 ms | 288 ms | 680 ms |
| Sort by a column of names | 120 ms | 248 ms | 400 ms | 784 ms |
| Search: first key | 128 ms | 272 ms | 584 ms | **1.3 s** |
| Search: second key | 160 ms | 424 ms | 688 ms | **1.6 s** |
| Search: last key, to the count | 176 ms | 360 ms | 848 ms | **1.7 s** |
| Search cleared | 120 ms | 216 ms | 420 ms | 696 ms |
| A column's filter opened (first time) | 104 ms | 280 ms | 496 ms | **1.0 s** |
| One value chosen | 72 ms | 112 ms | 176 ms | 248 ms |
| Filter taken off | 96 ms | 200 ms | 368 ms | 776 ms |
| Filter opened again | 16 ms | 16 ms | 16 ms | 16 ms |
| Page left and opened again | 77 ms | **119 ms** | **267 ms** | **491 ms** |
| Column kinds opened | 24 ms | 32 ms | 40 ms | 80 ms |
| Add a column opened | 32 ms | 24 ms | 24 ms | 24 ms |
| Add a column saved | 943 ms | 1.5 s | 2.5 s | 4.3 s |
| Rename a column opened | 16 ms | 32 ms | 24 ms | 24 ms |
| Rename saved | 727 ms | 1.3 s | 2.3 s | 4.3 s |
| Link with another file opened | **160 ms** | **472 ms** | **808 ms** | **1.7 s** |
| Link added | 722 ms | 1.4 s | 2.0 s | 4.2 s |
| Download opened | 16 ms | 40 ms | 24 ms | 16 ms |
| Download, with its values | 943 ms | 2.5 s | 4.8 s | failed |
| A newer file: read | 3.6 s | 10.8 s | 19.1 s | 37.8 s |
| A newer file: used and saved | 736 ms | 1.3 s | 2.0 s | 4.1 s |
| Dashboard opened | **576 ms** | **1.4 s** | **2.5 s** | **5.0 s** |
| Dashboard: a page filter chosen | 88 ms | 96 ms | **160 ms** | **256 ms** |
| Dashboard: the filter cleared | **112 ms** | **184 ms** | **288 ms** | **632 ms** |
| Dashboard: a tile's rows window | **128 ms** | **208 ms** | **288 ms** | **544 ms** |
| Dashboard: About this data | **207 ms** | **506 ms** | **1.0 s** | **2.0 s** |
| About this data: Quality | 83 ms | **128 ms** | **220 ms** | **431 ms** |
| App opened with ten such sources | 2.0 s | 4.3 s | 8.6 s | 18.8 s |
| Data sources listed (ten tiles) | **332 ms** | **990 ms** | **2.3 s** | **5.2 s** |
| Memory after bringing in (MB) / kept in the browser (MB) | 94 / 4 | 202 / 10 | 386 / 20 | 757 / 40 |
| Memory, its page open (MB) | 30 | 56 | 100 | 188 |
| Memory, two sources (MB) | 61 | 134 | 254 | 494 |
| Memory, ten sources (MB) | 156 | 367 | 714 | 1393 |

**A CSV file, 12 columns, the slow profile**

| What the reader does | 100,000 | 250,000 | 500,000 | 1,000,000 |
|---|---:|---:|---:|---:|
| Bring in: the file read, to its columns shown | 4.1 s | 11.6 s | 21.7 s | 41.7 s |
| Bring in: made (kept, its dashboard drawn) | 3.7 s | 12.0 s | 24.6 s | 52.6 s |
| Its page opened cold (the app loaded) | 2.8 s | 3.7 s | 4.5 s | 6.5 s |
| Scroll to the middle (slowest frame) | 83 ms | 83 ms | 100 ms | 83 ms |
| Scroll to the end (slowest frame) | 83 ms | 83 ms | 83 ms | 83 ms |
| Sort by a figure | 360 ms | 792 ms | **1.6 s** | **3.5 s** |
| Sort again (the other way) | 272 ms | 584 ms | **1.3 s** | **3.1 s** |
| Sort by a column of names | 408 ms | 920 ms | **1.6 s** | **3.7 s** |
| Search: first key | 512 ms | **1.3 s** | **2.9 s** | **6.1 s** |
| Search: second key | 736 ms | **2.3 s** | **4.8 s** | **8.5 s** |
| Search: last key, to the count | 712 ms | **2.1 s** | **4.8 s** | **7.8 s** |
| Search cleared | 400 ms | 984 ms | **1.8 s** | **4.0 s** |
| A column's filter opened (first time) | 592 ms | **1.1 s** | **2.0 s** | **4.2 s** |
| One value chosen | 264 ms | 448 ms | 800 ms | **1.1 s** |
| Filter taken off | 384 ms | 984 ms | **1.9 s** | **3.5 s** |
| Filter opened again | 32 ms | 32 ms | 40 ms | 48 ms |
| Page left and opened again | **360 ms** | **547 ms** | **1.1 s** | **2.0 s** |
| Column kinds opened | 72 ms | 88 ms | **160 ms** | **232 ms** |
| Add a column opened | 77 ms | 72 ms | 72 ms | 80 ms |
| Add a column saved | 3.7 s | 6.1 s | 8.7 s | 17.1 s |
| Rename a column opened | 48 ms | 56 ms | 48 ms | 56 ms |
| Rename saved | 2.8 s | 4.8 s | 8.0 s | 15.0 s |
| Link with another file opened | **712 ms** | **1.8 s** | **4.4 s** | **9.8 s** |
| Link added | 2.6 s | 4.8 s | 8.1 s | 16.1 s |
| Download opened | 40 ms | 40 ms | 40 ms | 40 ms |
| Download, with its values | 3.9 s | 9.4 s | 19.7 s | failed |
| A newer file: read | 4.9 s | 12.2 s | 25.6 s | 60.4 s |
| A newer file: used and saved | 2.8 s | 4.6 s | 7.6 s | 14.6 s |
| Dashboard opened | **2.7 s** | **5.8 s** | **11.4 s** | **23.0 s** |
| Dashboard: a page filter chosen | **264 ms** | **384 ms** | **568 ms** | **1.2 s** |
| Dashboard: the filter cleared | **464 ms** | **880 ms** | **1.6 s** | **3.5 s** |
| Dashboard: a tile's rows window | **368 ms** | **600 ms** | **1.1 s** | **2.0 s** |
| Dashboard: About this data | **891 ms** | **2.1 s** | **4.4 s** | **8.9 s** |
| About this data: Quality | **233 ms** | **506 ms** | **1.0 s** | **1.9 s** |
| App opened with ten such sources | 9.9 s | 18.9 s | 30.5 s | 47.7 s |
| Data sources listed (ten tiles) | **840 ms** | **1.7 s** | **4.0 s** | **13.0 s** |
| Memory after bringing in (MB) / kept in the browser (MB) | 94 / 4 | 202 / 10 | 386 / 20 | 757 / 40 |
| Memory, its page open (MB) | 30 | 56 | 100 | 188 |
| Memory, two sources (MB) | 61 | 133 | 254 | 494 |
| Memory, ten sources (MB) | 155 | 367 | 729 | 1454 |

**A CSV file, 50 columns, the laptop profile**

| What the reader does | 100,000 | 250,000 | 500,000 | 1,000,000 |
|---|---:|---:|---:|---:|
| Bring in: the file read, to its columns shown | 17.8 s | 44.7 s | 101.1 s | 185.5 s |
| Bring in: made (kept, its dashboard drawn) | 1.6 s | 4.3 s | not kept | not kept |
| Its page opened cold (the app loaded) | 1.2 s | 2.4 s | not kept | not kept |
| Scroll to the middle (slowest frame) | 83 ms | **133 ms** | not kept | not kept |
| Scroll to the end (slowest frame) | 100 ms | 67 ms | not kept | not kept |
| Sort by a figure | 224 ms | 608 ms | not kept | not kept |
| Sort again (the other way) | 208 ms | 568 ms | not kept | not kept |
| Sort by a column of names | 224 ms | 648 ms | not kept | not kept |
| Search: first key | 312 ms | 856 ms | not kept | not kept |
| Search: second key | 848 ms | **2.2 s** | not kept | not kept |
| Search: last key, to the count | **1.0 s** | **2.1 s** | not kept | not kept |
| Search cleared | 256 ms | 552 ms | not kept | not kept |
| A column's filter opened (first time) | 472 ms | **1.2 s** | not kept | not kept |
| One value chosen | 136 ms | 224 ms | not kept | not kept |
| Filter taken off | 256 ms | 544 ms | not kept | not kept |
| Filter opened again | 16 ms | 16 ms | not kept | not kept |
| Page left and opened again | **692 ms** | **2.0 s** | not kept | not kept |
| Column kinds opened | 40 ms | 48 ms | not kept | not kept |
| Add a column opened | 32 ms | 24 ms | not kept | not kept |
| Add a column saved | 2.2 s | 4.4 s | not kept | not kept |
| Rename a column opened | 24 ms | 24 ms | not kept | not kept |
| Rename saved | 1.9 s | 3.6 s | not kept | not kept |
| Link with another file opened | **496 ms** | **1.5 s** | not kept | not kept |
| Link added | 1.8 s | 3.8 s | not kept | not kept |
| Download opened | 24 ms | 16 ms | not kept | not kept |
| Download, with its values | 2.3 s | 6.0 s | not kept | not kept |
| A newer file: read | 18.1 s | 46.0 s | not kept | not kept |
| A newer file: used and saved | 1.5 s | 3.3 s | not kept | not kept |
| Dashboard opened | **1.8 s** | **4.2 s** | not kept | not kept |
| Dashboard: a page filter chosen | 88 ms | **120 ms** | not kept | not kept |
| Dashboard: the filter cleared | **120 ms** | **192 ms** | not kept | not kept |
| Dashboard: a tile's rows window | **616 ms** | **1.3 s** | not kept | not kept |
| Dashboard: About this data | **1.1 s** | **3.2 s** | not kept | not kept |
| About this data: Quality | **337 ms** | **1.2 s** | not kept | not kept |
| App opened with ten such sources | 4.0 s | 9.3 s | not kept | not kept |
| Data sources listed (ten tiles) | **867 ms** | **2.6 s** | not kept | not kept |
| Memory after bringing in (MB) / kept in the browser (MB) | 124 / 26 | 277 / 66 |  |  |
| Memory, its page open (MB) | 71 | 158 |  |  |
| Memory, two sources (MB) | 151 | 359 |  |  |
| Memory, ten sources (MB) | 428 | 1049 |  |  |

**A CSV file, 50 columns, the slow profile**

| What the reader does | 100,000 | 250,000 | 500,000 | 1,000,000 |
|---|---:|---:|---:|---:|
| Bring in: the file read, to its columns shown | 20.6 s | 54.6 s | 115.0 s | 210.7 s |
| Bring in: made (kept, its dashboard drawn) | 8.2 s | 21.8 s | not kept | not kept |
| Its page opened cold (the app loaded) | 5.1 s | 8.9 s | not kept | not kept |
| Scroll to the middle (slowest frame) | **400 ms** | **383 ms** | not kept | not kept |
| Scroll to the end (slowest frame) | **583 ms** | **350 ms** | not kept | not kept |
| Sort by a figure | **1.3 s** | **2.6 s** | not kept | not kept |
| Sort again (the other way) | **1.1 s** | **2.6 s** | not kept | not kept |
| Sort by a column of names | **1.2 s** | **2.6 s** | not kept | not kept |
| Search: first key | **1.4 s** | **3.7 s** | not kept | not kept |
| Search: second key | **4.1 s** | **11.6 s** | not kept | not kept |
| Search: last key, to the count | **4.4 s** | **12.3 s** | not kept | not kept |
| Search cleared | **1.1 s** | **2.8 s** | not kept | not kept |
| A column's filter opened (first time) | **1.8 s** | **5.7 s** | not kept | not kept |
| One value chosen | 608 ms | **1.1 s** | not kept | not kept |
| Filter taken off | **1.2 s** | **2.8 s** | not kept | not kept |
| Filter opened again | 72 ms | 72 ms | not kept | not kept |
| Page left and opened again | **3.1 s** | **7.1 s** | not kept | not kept |
| Column kinds opened | **224 ms** | **200 ms** | not kept | not kept |
| Add a column opened | 80 ms | 88 ms | not kept | not kept |
| Add a column saved | 7.8 s | 15.6 s | not kept | not kept |
| Rename a column opened | 57 ms | 80 ms | not kept | not kept |
| Rename saved | 6.9 s | 15.5 s | not kept | not kept |
| Link with another file opened | **2.5 s** | **6.8 s** | not kept | not kept |
| Link added | 7.3 s | 15.6 s | not kept | not kept |
| Download opened | 80 ms | 48 ms | not kept | not kept |
| Download, with its values | 9.6 s | 27.2 s | not kept | not kept |
| A newer file: read | 28.8 s | 66.5 s | not kept | not kept |
| A newer file: used and saved | 6.6 s | 13.8 s | not kept | not kept |
| Dashboard opened | **8.3 s** | **20.2 s** | not kept | not kept |
| Dashboard: a page filter chosen | **352 ms** | **560 ms** | not kept | not kept |
| Dashboard: the filter cleared | **472 ms** | **1.3 s** | not kept | not kept |
| Dashboard: a tile's rows window | **2.4 s** | **5.0 s** | not kept | not kept |
| Dashboard: About this data | **7.5 s** | **14.9 s** | not kept | not kept |
| About this data: Quality | **2.9 s** | **4.1 s** | not kept | not kept |
| App opened with ten such sources | 16.0 s | 33.3 s | not kept | not kept |
| Data sources listed (ten tiles) | **1.7 s** | **4.9 s** | not kept | not kept |
| Memory after bringing in (MB) / kept in the browser (MB) | 124 / 26 | 277 / 66 |  |  |
| Memory, its page open (MB) | 70 | 158 |  |  |
| Memory, two sources (MB) | 151 | 359 |  |  |
| Memory, ten sources (MB) | 433 | 1066 |  |  |

**A spreadsheet file, 12 columns, the laptop profile**

| What the reader does | 100,000 | 250,000 |
|---|---:|---:|
| Bring in: the file read, to its columns shown | 3.0 s | 7.5 s |
| Bring in: made (kept, its dashboard drawn) | 1.1 s | 1.9 s |
| Memory after bringing in (MB) / kept in the browser (MB) | 94 / 4 | 202 / 10 |

**A spreadsheet file, 12 columns, the slow profile**

| What the reader does | 100,000 | 250,000 |
|---|---:|---:|
| Bring in: the file read, to its columns shown | 4.1 s | 10.8 s |
| Bring in: made (kept, its dashboard drawn) | 4.7 s | 12.4 s |
| Memory after bringing in (MB) / kept in the browser (MB) | 94 / 4 | 202 / 10 |

**A spreadsheet file, 50 columns, the laptop profile**

| What the reader does | 100,000 | 250,000 |
|---|---:|---:|
| Bring in: the file read, to its columns shown | 11.7 s | 24.0 s |
| Bring in: made (kept, its dashboard drawn) | 1.9 s | 4.6 s |
| Memory after bringing in (MB) / kept in the browser (MB) | 124 / 26 | 277 / 66 |

**A spreadsheet file, 50 columns, the slow profile**

| What the reader does | 100,000 | 250,000 |
|---|---:|---:|
| Bring in: the file read, to its columns shown | 11.8 s | 32.3 s |
| Bring in: made (kept, its dashboard drawn) | 7.9 s | 20.6 s |
| Memory after bringing in (MB) / kept in the browser (MB) | 124 / 26 | 277 / 66 |

### Every stop found on a file's rows, columns or data, and what was done with each

1. **"This file has more than 200,000 rows. Choose a smaller one."** (`templates/ingest.js`): guarded nothing but size.
   **Deleted**, code and words.
2. **A data source is kept as one value in the browser's store, and the browser takes at most 127 MB a value** (no line of code
   sets it; found by measuring): 500,000 rows by 50 columns are refused (179 MB) where 350,000 are kept; 1,500,000 rows by 12
   columns are refused (152 MB) where 1,000,000 are kept. That is about 370,000 rows at 50 columns and about 1,300,000 at 12.
   Past it the file is read in full (one and a half to three minutes) and Make then says "The page could not be kept. This
   browser does not let the page keep data here (a private window, or storage switched off or full). Nothing was changed.", which
   is not the reason. **Mended in step DA3p2a** (a source kept in parts, below): both files are kept, and a refusal says its
   true reason.
3. **Download "With its values" fails at 1,000,000 rows by 14 columns**: "Could not create the file: Invalid string length" (the
   one writer of a spreadsheet file makes the sheet as one text). 500,000 rows are written. **Left, for DA3p2.**
4. **Past about 1,048,500 rows the grid cannot scroll to the last rows**: its height reaches the browser's tallest element
   (33,554,430 points at 32 a row); at 1,200,000 rows a scroll and the End key stop at row 1,048,588. Search, sort and a filter
   still reach every row. **Left, for DA3p2.**
5. **A cell of a workbook past column 16,384 is dropped** (`templates/ingest.js` `sheet`, `engine/ingest/table.py`): the last
   column the spreadsheet format has; it guards against a broken cell address making a row of millions of cells. Kept.
6. **A grouping's value is cut at 120 characters and a column's name at 60** (`anyRead`): they guard the names a filter, a chip
   and a chart's axis must draw. Kept; named because they are a stop on data, the owner's to judge.
7. **Twelve columns of one's own and six links a data source** (`pgColumn`, `pgLink`: "A page holds up to twelve columns of your
   own", "up to six links"): each such column is worked out over every row whenever the table is asked. Kept; the owner's to judge
   once that work is kept (below).
8. **As they stand, named by the brief and not touched**: the memory card (`heavy`: from the file's size and the memory the
   browser says the device has, it warns and offers "Read it anyway"; it never refuses); fifty sources in use (`PG_MAX`); the
   remembered column choices (`colKeep`); Edit the figures' 60 rows by 12 columns (the sheet engine replaces it).
9. **Not on a file's way into a data source**: the Python build's guard against a workbook that unpacks to more than 1.5 GB
   (`engine/ingest/table.py` `UNPACKED`) and a connector's answer of more than 200 MB (`engine/pull.py` `MOST`); a paste read as a
   table takes 2,000 rows by 40 columns (`templates/pasteany.js`, a slide's and a dashboard's Paste anything). Kept.

### What is slow at 250,000 rows, where the time goes, and what would mend it (for DA3p2)

Each with its time on the laptop profile at 12 and at 50 columns, the functions that cost the most (`--profile`), its mend, the
mend's size and what it touches in the core engine.

1. **Every kept source is read whole into memory as the app starts, and every save on a data source's page loads the app afresh.**
   Add a column saved 1.5 s and 4.4 s, Rename 1.3 s and 3.6 s, a link added 1.4 s and 3.8 s, a newer file used 1.3 s and 3.3 s;
   the app opened with ten such sources 4.3 s and 9.3 s, holding 367 MB and 1,049 MB. Where: `pgAgain` (`location.reload()`)
   after each save; `pagesIn` in `templates/shell/documents.js` reads every source's whole record at start, whichever page is
   opened. Mend: draw the page afresh without loading the app (small to medium: the shell's page acts); read a source's rows only
   when its page or a dashboard of it is opened, the list needing only its head (large: `pagesData` and everything that asks
   `pgData`; it goes with stop 2, a source kept in parts).
2. **A dashboard made from the file opens in 1.4 s and 4.2 s** (and "made" after a bring-in is the same work: 2.0 s and 4.3 s).
   Where: 44 passes over the rows for ten tiles (`cube0` in `templates/views/lib/widgets/lines.js`), each adding with the exact sum
   (`PORTAL.exact.add`, a call a row and figure), the measure read through a function a row, and the count of rows that stand
   twice (`PORTAL.ledger.twice` writes every row as text) made as the page opens. Mend: one pass a grouping for all its
   measures at a first opening, as PF4 did for the built-in pages' columns; the rows that stand twice counted when About this data
   or Needs attention asks; the tiles in view first. Medium to large; the KPI engine's lines and reading parts.
3. **The search works the whole table at every key**: 0.27 to 0.42 s a key at 12 columns, 0.9 to 2.2 s at 50. Where: `order` in
   `templates/grid.js` (`holds`: every column of every row for each key, its kept answers thrown away between keys), then the
   total's line added up again over the rows found. Mend: wait a moment after the last key; search within the rows already
   found when the text grows; keep a column's words in small letters once; the total's line after the rows. Small to medium;
   the grid alone.
4. **The total's line is added up before the first rows show, and again at every sort.** The page left and opened again 119 ms
   and 2.0 s; a sort 0.16 to 0.25 s and 0.57 to 0.65 s (a sort does not change the totals); the rows window of a dashboard 208 ms
   and 1.3 s. Where: `work` in `templates/grid.js` asks `foot` every time, which asks every summed column over every row
   (`gridCol` 5 at 12 columns, 41 at 50) and adds with the exact sum; and the page draws twice when it is reached from the home
   (`gridOrder` 2: `show` and the page's own `hashchange` both draw). Mend: the rows first and the total's line in the next idle
   moment, worked again only when the rows that show change; one draw. Small; `templates/grid.js` and `templates/views/data.js`.
5. **A column's filter, opened for the first time, works out the profile of every column**: 280 ms and 1.2 s (About this data on
   a dashboard 0.5 s and 3.2 s, its Quality 128 ms and 1.2 s). Where: `PORTAL.profile.of` (a figure's and a grouping's facts
   for all columns at once), and for About this data the engine's adapter setting out every column's values first (`tableOf`).
   Mend: the profile of the one column asked, the others as they are asked; the same facts. Small to medium;
   `templates/profile.js` and its callers.
6. **Link with another file opens in 0.47 s and 1.5 s** (1.7 s at 1,000,000 rows). Where: `pgLink` counts, for every header both
   sources have, how many values are found in the other, tidying every different value of both (the ID's 250,000 among them), and
   asks the other source's whole profile. Mend: count for the header chosen, the others when they are chosen. Small;
   `templates/shell/documents.js`.
7. **The list Data sources with ten sources draws in 1.0 s and 2.6 s where each has a column of the reader's own.** Where:
   `PORTAL.sources.record` asks `derive` for every tile, which copies every row (`rows.map(r => r.slice())`) to add the column;
   a source without such a column is not touched (a tile then reads no row: the budget `data.list`). Mend: a record names its
   columns without working them out; a table once worked out is kept for its record. Small; `templates/sources.js`.
8. **A scroll at 50 columns draws frames of 83 to 133 ms** (17 to 33 ms at 12). Where: every row that comes into view is built
   with all its 50 cells. Mend: only the columns in view are built, as only the rows in view are. Medium; `templates/grid.js`.
9. **Download "With its values" takes 2.5 s and 6.0 s, most of it one task** (and fails at 1,000,000 rows, stop 3). Where: the
   one writer of a spreadsheet file makes the whole sheet as one text and packs it in one go. Mend: the sheet written and packed
   in pieces, the screen given its turn. Medium; the app's one writer (`PORTAL.sheet`), which slides and dashboards share.
10. **Bringing a file in takes 9 s at 12 columns and 45 s at 50** (a spreadsheet file 7.5 s and 24 s), in the background: the
    page answers meanwhile. Where (not profiled: it runs in the worker): the rows are cut, then `anyRead` reads every value of
    every column several times to decide what the column is (a number, a month, a code) before reading it again for its value.
    Mend: decide what a column is in the same pass that reads it. Medium; `templates/ingest.js`, and its Python twin must stay the
    same rule (`tools/check-parts.mjs`, `tests/messy.py`).
11. **On the slow profile everything is three to four times these**: at 250,000 rows by 12 columns a sort 0.6 to 0.9 s, a key
    of the search 1.3 to 2.3 s, a dashboard's opening 5.8 s. The mends above are what bring it under the target; nothing is its
    own.

What already holds at 250,000 rows by 12 columns on the laptop profile: a scroll (33 ms a frame at most), a sort (0.16 to 0.25
s), a filter (opened 0.28 s, a value chosen 0.11 s, taken off 0.2 s), the search (0.27 to 0.42 s a key), every window opened
(Column kinds, Add a column, Rename a column, Download: 24 to 40 ms), a page filter of a dashboard (96 ms).

## A data source kept in parts (step DA3p2a; decisions 9095 to 9099)

The owner, 21 December 2026 (D-11), asked what DA3p2 mends first: **"Keep a source in parts"** (a data source is stored in
pieces and read only when its page or a dashboard of it is opened), and, for where a source is still too large to keep,
**"Yes, one sentence"** (the app says the true reason and what helps now). Before, 20 December 2026 (D-7): "Do not set any
minimal number of rows, columns, or data. Super speed, maximum performance." Step DA3p2 is cut in four so that no session runs
long: **a** (this one) a source's rows kept in parts; **b** only a source's head read as the app opens, its rows when its page
or a dashboard of it is opened; **c** no reload of the app after a save on a data source's page; **d** DA3p1's small mends and
the line that tells a reader what volume the app handles.

- **One pure rule cuts a record in a head and parts, and joins it exactly (decision 9095).** `PORTAL.sources.parts(record)`
  (`templates/sources.js`; `tools/check-sources.mjs` part 4j) gives `{ head, parts }`. The head is the record with
  `data.rows` in its place as `{ n, parts }`: `n` the number of rows, `parts` the number of pieces they are cut in; a grouping
  of `data.dims` cut too (below) stands the same way, `{ n, parts }`. The parts are, in order, the rows' slices and then each
  cut grouping's, by its place in `dims`. `PORTAL.sources.whole(head, parts)` gives the record back exactly: the same keys in
  the same order, `JSON.stringify` equal. `PORTAL.sources.pieces(head)` says how many parts a head has (0: none, or a record in
  the old single form). A record with no rows (an empty dashboard, a drawn one with `of`, a portal source's upload without
  them, any other kind's) is its own head with no parts, and `whole` of a record whose rows are a list is the record as it is.
  Nothing handed in is changed and no row is copied: a slice holds the rows themselves.
- **A part is bounded by cells, and a long grouping is cut too (decision 9096).** A part of rows holds at most 1,250,000 cells
  (`PART_CELLS`) and at most 100,000 rows (`PART`), never under one row: 25,000 rows at 50 columns, 100,000 at 12, 1,250 at
  1,000 columns. Why: DA3p1 measured 500,000 rows by 50 columns as 179 MB in one value and 1,500,000 by 12 as 152 MB, so such a
  part is about 9 to 10 MB, a thirteenth of the ceiling of one stored value (about 127 MB), and a file however wide makes parts
  no larger. Not smaller, so that a source is a few keys and not hundreds (15 parts of rows for 1,500,000 rows by 12, 20 for
  500,000 by 50); the runs could not tell 20 parts of 25,000 rows from 6 of 100,000 apart at 250,000 rows.
  Measured for the brief's question: at 1,500,000 rows a
  grouping with a value a row (the file's ID) is 17.5 MB as text by itself, over a tenth of the ceiling, and it grows with the
  rows as they do; so a grouping with more than 100,000 values is cut in slices of 100,000 values, the same way (a value is 120
  characters at most). After the cut the largest part of that source is 11 MB as text.
- **The store keeps a `page:` kind in parts, and nobody above it knows (decision 9097).** In `templates/ingest.js` the one
  database `portal.data` and its one store `uploads` stay; a record of the kind `page:<id>` is its head under the kind's key
  (`page:<id>|<path>`, as before) and each part under `page:<id>#<n>|<path>`, a form no kind takes (a page's id is letters and
  digits). `keep` writes the head and every part in one transaction and deletes the parts a smaller record no longer has (their
  keys alone are read, never a value); `kept` reads the head and its parts in one transaction and gives `whole`; `forget`
  deletes the parts with the head; `everything` gives each kind once, whole, and never a part as a kind; `restore` deletes every
  key of this copy (keys alone read; before, every record was read whole to learn the kinds) and writes each given `page:` kind
  in parts; `follow` (inside the Claude artifact, BX7 and FX3) moves a kind's parts with its head from the address the head was kept
  under to the origin's one place, and leaves an older copy under an address where it is. **A record kept before this
  step** (one value, its rows inside) reads as before and is written in parts the next time it is kept: no migration pass.
  Every other kind of the store (a portal source's upload, a company's own block, a theme's files, a presentation's end) is
  one value as before. Every caller stays as it is: the person's store (`templates/shell/mine.js`: its 8 MB parts are its own
  transport and get whole records from `IN.kept`), the workspace (`records()`, `pieces`), Back up and its restore, the
  archive and the watch get and give whole records. Never a second store, database or key scheme.
- **The true reason in one sentence, from one function (decision 9098).** `keptWhy(e)` (`templates/shell/documents.js`)
  takes the refusal and gives a promise of the sentence. The browser's room for this site is full where the refusal is named
  `QuotaExceededError`, or where `navigator.storage.estimate()` says 95% or more of what it keeps is in use: "This browser
  keeps up to 2.0 GB for the app and it is full: remove a data source you no longer need, or use fewer columns or split the
  file." (where the browser does not say how much it keeps: "This browser's room for the app is full: remove …"). Anything
  else is storage that cannot be used here, and keeps the sentence as it was: "This browser does not let the page keep data
  here (a private window, or storage switched off or full)." Every path that says a source could not be kept asks it, each on
  the card it already had (never a second card): a file's Replace or Add ("The data could not be kept"), `pgQuiet` and a
  drawn dashboard made from a shared one (the error's words), a workbook's sheets (`pgSheets`: "Not every page could be
  kept"), `pgFail(e)` ("The page could not be kept": Column kinds, Add a column, Rename, a link, a removal, a newer file, a
  folder's and a drive's file, a template's figures), `pgRetype` and Back up's restore. In the three languages
  (`templates/shell/languages.js`: the sentences, the frame with the figure, and "… Nothing was changed." after a sentence
  that is known). No limit, cap or warning on rows, columns or data is set: the sentence is said only when the browser has
  refused.
- **The store counts its parts, and one budget holds a save to them (decision 9099).** A part written is `partPut`, a part
  read `partGet` (`PORTAL.ledger.did`, as the engines count their work); `tools/perf/budget.js` gains the step `data.keep`
  (the source of 250,000 rows by 12 columns kept again, as every save on its page keeps it): `partPut` 6 at most (three parts
  of rows, three of the grouping with a value a row) and `partGet` 0, no column, order or profile asked
  (`tools/perf/budgets.json`, `tests/test_budgets.py`). No budget on milliseconds.

### Measured after DA3p2a

Measured on 21 December 2026 with `node tools/perf/volume.js <rows> <cols> csv laptop --only=bring,page,acts`, in the walk's
browser on the build machine of that day (four cores, 15 GB; a run alone). **Both files DA3p1 measured refused are now kept**,
their pages open and scroll, and every save on the page keeps them. The same day and machine ran slower and less evenly than
DA3p1's: at 250,000 rows by 12 the same bring-in took between 2.2 and 3.6 s from run to run, so these times are read beside
each other, not against DA3p1's tables.

| What the reader does | 250,000 by 12 | 500,000 by 50 | 1,500,000 by 12 |
|---|---:|---:|---:|
| Bring in: the file read, to its columns shown | 11.2 s | 118.5 s | 68.8 s |
| Bring in: made (kept, its dashboard drawn) | 3.2 s | 12.5 s | 27.3 s |
| Its page opened cold (the app loaded) | 890 ms | 4.2 s | 2.2 s |
| Scroll to the middle (slowest frame) | 33 ms | 150 ms | 50 ms |
| Scroll to the end (slowest frame) | 17 ms | 133 ms | 33 ms |
| Sort by a figure | 168 ms | 1.2 s | 1.6 s |
| Sort by a column of names | 208 ms | 1.8 s | 1.6 s |
| Search: first key | 328 ms | 1.7 s | 2.1 s |
| Search: last key, to the count | 408 ms | 6.5 s | 3.1 s |
| A column's filter opened (first time) | 256 ms | 4.0 s | 2.3 s |
| One value chosen | 128 ms | 464 ms | 544 ms |
| Page left and opened again | 162 ms | 3.5 s | 696 ms |
| Add a column saved | 1.8 s | 9.5 s | 5.6 s |
| Rename saved | 1.5 s | 8.2 s | 6.2 s |
| Link added | 1.2 s | 8.3 s | 6.6 s |
| A newer file: read | 10.8 s | 132.9 s | 72.3 s |
| A newer file: used and saved | 1.2 s | 7.1 s | 6.6 s |
| Download, with its values | 3.0 s | failed | failed |
| Memory after bringing in (MB) / kept in the browser (MB) | 203 / 10 | 536 / 132 | 1152 / 60 |
| Memory, its page open (MB) | 57 | 306 | 276 |
| Memory, two sources (MB) / kept in the browser (MB) | 134 / 20 | 705 / 261 | 734 / 115 |

- **Kept in the browser**: 10 MB at 250,000 rows by 12 (as before: the browser packs a value as it did), 132 MB at 500,000 by
  50 in 26 keys (the head, 20 parts of rows, 5 of the ID), 60 MB at 1,500,000 by 12 in 31 keys.
- **Whether the time to keep and to open cold changed at 250,000 by 12**: not in a way the runs can tell. Three bring-ins in
  turn on `main` (one value) and on this step (six parts), to the dashboard drawn: 3.4, 3.4 and 3.6 s against 2.7, 2.7 and 2.2
  s; single runs earlier the same hour read 2.3 s on `main` and 2.6 to 3.2 s on this step. The page opened cold in 0.9 to 1.0 s
  (0.8 s in DA3p1's table); a save 1.2 to 1.8 s (1.3 to 1.5 s there). Nothing is slower by more than the runs differ.
- **Found while measuring, and mended**: read in parts, a source's record could come after the second and a half at which the
  app begins whatever has not answered (`templates/shell/shared.js`), and a data source's own address opened cold then landed
  on the home (seen at 500,000 rows by 50; made to happen at 400,000 rows by 8 with the page slowed six times, where `main`
  opened the page). The app's start now waits for the kept pages (`pagesIn`), and begins all the same after half a minute
  should the browser's store never answer; `tests/test_sources.py` holds it.
- **Still as DA3p1 found them** (not this part's): Download "With its values" fails at both large sizes ("Could not create the
  file: Invalid string length", stop 3); past about 1,048,500 rows a scroll stops at row 1,048,588 (stop 4, seen again at
  1,500,000); every source is read whole as the app opens (DA3p2b) and every save loads the app afresh (DA3p2c), which is where
  the seconds of a save at the large sizes go.

## A source's rows read only when it is opened (step DA3p2b; decisions 9113 to 9118)

The owner, 21 December 2026 (D-11), what DA3p2 mends first: **"Keep a source in parts"**: "a data source is stored in pieces and
read only when its page or a dashboard of it is opened"; and 20 December 2026 (D-7): "Super speed, maximum performance." DA3p1
measured the app opened with ten sources of 250,000 rows at 4.3 s and 367 MB, at 50 columns 9.3 s and 1,049 MB: every source was
read whole as the app opened, whichever page was shown. This part reads each source's head alone as the app opens; its rows when
something of it is shown.

- **One pure rule says which sources a page needs (decision 9113).** `PORTAL.sources.needs(id, recs)` (`templates/sources.js`,
  `tools/check-sources.mjs` part 4l) gives the ids whose rows a page needs to draw: the source itself (a drawn dashboard's: its
  `of`), then each source it is linked with (`links[].to`, a link to a drawn dashboard by that one's own source), once each, never
  the source twice, in that order; an id the shell does not hold needs nothing; only `of` and `links` are read, so a head and a whole
  record answer alike. `rowsOf(d)` is how many rows a record holds (a list's length, or a head's count `rows.n`) and `loaded(d)`
  whether its rows are in it (a list, or no rows at all). `record` and `derive` work over a head too: the same columns, kinds, own
  columns, links and count, no row (a grouping of one's own on a grouping cut in parts names its values once the rows are in).
- **The store gives a head alone, and never keeps one (decision 9114).** `PORTAL.ingest.head(kind)` (`templates/ingest.js`) reads
  only the kind's key, never a part, and gives the head as kept (`rows` as `{ n, parts }`); a record kept before in the single form
  is its own head, its rows in it. Counted: `headGet` a head read (`partGet` stays the count of parts read). `keep` refuses a head
  handed to it as a record ("A data source's rows are not read yet: nothing was kept."): kept, it would stand for a source with no
  rows and its parts would be deleted. The person's store and the workspace read a record's name and when from its head
  (`mdRecW` in `templates/shell/mine.js`, `mark` in `templates/workspace.js`).
- **The app's start reads heads; one place reads rows (decision 9115).** `pagesIn` (`templates/shell/documents.js`) puts each
  source's head in `pagesData`; a source of 59 rows by 12 columns or fewer (what Edit the figures holds: `pgSmall`) is read whole at
  once, since a table on a slide reads its cells as it is drawn (`pgCells`, which gives none for a larger head). `pgLoad(id)` is the
  one place that reads rows: those of `needs(id)` not in memory yet, each whole (`IN.kept`), into `pagesData`, where they stay for
  the visit; a second ask waits on the first (`pgReading`); a record changed meanwhile (a save) is never put back by a read that
  started before it; a read that finds nothing is said once ("The rows of this data source could not be read in this browser.",
  `pgLost`) and never asked again in the visit. `pgState(id)` says "" (in memory), "reading" or "lost"; the shell hands both to the
  views (`PORTAL.shell.pages.load`, `state`). What decided that a record "has rows" asks the head: `PORTAL.sources.record`
  (`rowsOf`, so `srcRecord`, the tiles of the list Data sources and `srcFactory`), the assistant's list of sources (`asSources`),
  New dashboard's Your figures (`templates/shell/templates.js`), the link window's count; `pgNone`, `pgSweep`, `pgUsed` and
  `pgRoute` read columns, `of` and `links` only, which the head holds as they were.
- **Every reader of rows waits for them (decision 9116).** The router (`route` in `templates/shell/views.js`) shows a dashboard's
  or a data source's page at once and draws it again once `pgLoad` is done (`pgWait`, one place); meanwhile the views stay
  synchronous and say one calm line where the table or the tiles stand: "Reading its rows…" (`views/sheet.js` `.sh-reading`,
  `views/data.js` `#ds-reading`, under the head, its line and tools). Every other reader, and how it waits:
  - **asks `pgLoad` first** (`pgThen`, or `pgAfter` where the shell hands the act over): Column kinds (`pgKinds`), Add a column
    (`pgColumn`), Link with another file (`pgLink`; the other source chosen is read before what is found is counted: "Reading
    <name>…"), Rename a column and its cross (`pgRename`, `pgUnname`), a column's or a link's cross (`pgDrop`), Edit the figures'
    Save (`pgRetype`), a newer file (`pgRefresh`: the file is chosen at the click's own moment, aligned once the rows are in,
    `pgNewer`), a folder's or a drive's newer file read and used (`templates/shell/watched.js` `wtRead`, `wtUse`, whose Undo keeps
    the whole record), the assistant's first rows of a source (`asSource` in `templates/shell/shared.js`), the move of step DA3g
    (`pgAdopt`: the source read before it is kept again, `pgMove`), Download "With its values" (the page's tool waits, then the grid
    it draws gives every row);
  - **reads the head alone, as before**: Make a dashboard (`pgDash`), a dashboard drawn from a template or a description
    (`tpUseDash`, `asMake`), the assistant's list (`asSources`), the list Data sources, Older sources, Remove, Back up (whole
    records from the store), the person's store (whole records from the store);
  - **reached only from a page whose rows are in**: Edit the figures (`pgCells`, drawn on the data source's page once read), the
    grid, the profile and About this data (the engine of a dashboard drawn after its rows);
  - **a chart drawn far from its source** (a chart on a slide, read, presented, in Preview or on its editing screen, a tile of
    another dashboard, a block of the home, a page made ready for a template's chart): `PORTAL.farWake` mounts the sheet view,
    whose `sheetWake` starts `pgLoad` and makes the engine once the rows are in; meanwhile `PORTAL.farNode`
    (`templates/views/lib/widgets/model.js`) draws one calm line, "Reading the figures…" (`.wg-reading`), and asks its holder's own
    `again` when they are in, so the slide, the editing screen (`templates/editor/drawing.js`), the show (`present/pages.js`), the
    home and a dashboard draw the chart without a change of theirs (`templates/canvas/`, `editor/`, `present/` untouched).
    `dkEng` (a template's charts) waits for the engine as before. The lists that offer every source's charts (Add a chart, + Add a
    block, From what you have, Insert a figure) start reading the reader's sources as they are listed
    (`PORTAL.farPages`), and the editing screen starts reading them one after another in the background as it opens
    (`data-ed`, `pgAll`), so Add a chart finds their charts.
  - **what is shown or written whole waits** (the coordinator's review, 21 December 2026): Present (`#portal-present`), Download
    (`#portal-save`, Settings' Chosen pages…, a presentation's own Present) and the editing screen's Preview never carry "Reading the
    figures…": a press on one of them while the sources its slides and tiles name (`pgNamed`: `from: "page-<id>"`, a table's `ln.s`,
    the dashboard that shows) are being read is held, said ("Reading the figures…"), and given again once they are in (`pgHold`,
    `pgFirst`). A window that lists every source's charts never lists one short: a press on Chart, Blocks, Insert a figure (the
    editing screen) or a tile's + Add a block (the home) waits for every source being read (`pgEvery`), and From what you have opens
    its list once they are in. One capturing listener of the shell does it (`documents.js`); the presentation's and the editing
    screen's code are not touched.
- **The home's tile keeps a small summary (decision 9118; the owner, 21 December 2026, DA3p2b-1: "Keep a small summary").**
  `PORTAL.sources.brief(d)` (pure; `tools/check-sources.mjs` 4l) is what the tile of a dashboard of one's own says of its source:
  the total of its first figure (no figure: its rows counted), its rows and the three largest values of its first grouping, worked
  out as the tile worked them out; null for a head. The store writes it beside the head as the source is kept (`tile`, made from the
  whole record by `cutFor` in `templates/ingest.js`, so every save, a newer file, Back up's restore and the person's store carry
  it); the app's start reads it with the head (`briefOf`: values alone) and the tile shows it (`ownCard` asks
  `PORTAL.shell.pages.brief`: from the rows where they are in, else the summary kept). A source kept before shows its rows counted
  and its file ("250,000 rows from Orders.csv") until it is saved again or read once in a visit; then its summary is written beside
  its head alone (`IN.tile`, no part written). This alone is added to what a record holds.
  **Since step FX29 (decision 5912)** it holds `{ rows, by, figs }`: of every figure that is added up (forty at most, no average) and of the rows counted the total and the
  bars, by the first grouping whose values are few and repeat (`PORTAL.inserts.first`), else the last twelve months; which figure shows is the home's
  (`docs/reference/workspace.md`). `briefOf` reads one kept before as none, and `IN.tile` writes over it once its source is read.
- **Measured, and guarded by counts (decision 9117).** `tools/perf/budget.js` gains three steps at 250,000 rows by 12 columns:
  `data.start` (the app opened afresh with ten such sources kept, counted over the whole opening: `headGet` 10, `partGet` 0, no
  column and no profile), `data.page` (the source's page opened then: its six parts read once, one order) and `data.pageAgain`
  (opened again after the home: no part read); `tests/test_budgets.py` holds their shape. `tools/perf/volume.js`'s `home.cold`
  reads "every source's record in memory" as its head where only heads are read. The times before and after are below. No limit,
  cap or warning on rows, columns or data is set; what a record holds, the store's key form, `PG_MAX`, the grid, the profile and the
  KPI engine's rules are unchanged; no second cache of rows beside `pagesData`, no worker, no new database.

### Measured after DA3p2b

Measured on 21 December 2026 with `node tools/perf/volume.js 250000 <12|50> csv laptop --only=page,dash,home`, in the walk's browser
on the build machine of that day (four cores, 15 GB), one run at a time: `main` before this step (built from `origin/main` in a
folder of its own) and this step, one after the other. `home.cold` is the app opened afresh on the home with ten such sources kept,
until every source is in memory (its head alone after this step), on the page's own clock; the machine's clock in brackets;
`partGet` and `headGet` the store's own counts over the opening.

| What the reader does | 250,000 by 12, before | after | 250,000 by 50, before | after |
|---|---:|---:|---:|---:|
| App opened with ten such sources (home.cold) | 5.5 s (7.5 s) | 0.6 s (1.6 s) | 11.5 s (12.5 s) | 0.6 s (1.6 s) |
| Parts read as the app opens / heads read | 60 / 0 | 0 / 10 | 130 / 0 | 0 / 10 |
| Memory after opening with ten sources (MB) | 367 | 20 | 1,053 | 20 |
| Kept in the browser (MB) | 101 | 101 | 661 | 661 |
| Its page opened cold (page.cold) | 820 ms | 929 ms | 2.3 s | 2.2 s |
| Page left and opened again (page.again) | 147 ms | 148 ms | 1.7 s | 1.7 s |
| Dashboard opened (dash.open) | 1.3 s | 1.2 s | 2.6 s | 2.5 s |
| Data sources listed (ten tiles) | 38 ms | 26 ms | 35 ms | 28 ms |

- **The app opens as fast with ten large sources as with none**: with no source kept the same browser draws the home in 0.5 to 0.7
  s and holds 13 MB (three openings, the home drawn); with ten sources of 250,000 rows, at 12 or at 50 columns, 0.6 s and 20 MB.
  The width of the sources no longer counts at the start.
- **A source's page opened cold reads its parts once** (6 at 12 columns, 13 at 50: three or ten of rows and three of the ID) and
  its head; the times of the page and of a dashboard are as before, the same work done when it is opened instead of at the start.
- **Still as before** (not this part's): every save on a data source's page loads the app afresh (DA3p2c), which now reads only
  heads as it opens again, then the page's own rows; the times of a dashboard's opening and the page's total's line are DA3p2d's.
## No reload of the app after a save on a data source (step DA3p2c; decisions 9133 to 9137)

The owner, 20 December 2026 (D-7): **"Super speed, maximum performance."** DA3p1 and DA3p2a measured a save on a data source's
page (Add a column, Rename a column, a link, Column kinds, a newer file) at 1.3 to 1.5 s at 250,000 rows by 12 and 7 to 9.5 s at
500,000 by 50: the time was the app loaded again after the save (`pgAgain` ended in `location.reload()`), and its page's rows read
again from the store. What the owner sees after DA3p2c: a save on a data source's page answers at once; the page is drawn again in
place with the change (its line, its chips, its grid scrolled where it was, its search, sort and filters kept), with no blank
screen and no flash of the home; the note "Your change is kept" and its Undo stand where they stood; a dashboard of that source
shows the change the next time it is drawn. Nothing else looks different.

- **Why the app was loaded again, and what keeps what it learnt of a page (found, step 1 of the brief).** The sentence in the code
  said: "the engine knows a page's columns and measures from its first drawing". Every place that keeps something of a page's
  columns, measures or rows, and what a save does with it:
  - **The KPI engine's host** (`templates/views/lib/kpihost.js`): `SLOTS[key]` (the board of a page, made once: its tiles' functions,
    its tip), `BLOCKS[key]` (a page's block: its groupings' names and months, read at its first drawing) and `PAGES[key]` (the one
    filter state, which holds values by their place in a grouping's list). **Forgotten** by `PORTAL.kpiHost.renew(key)`, which was
    there since "Edit the figures": the board and the block are made again at the next drawing, and the filters that are on are
    carried over by name (a name that is gone is let go).
  - **The live engines** (`PORTAL.kpiLive.eng[key]`, `templates/views/lib/widgets/reading.js`): the engine of a page drawn once, asked
    by every chart of that page shown elsewhere (a slide, another dashboard, the home, the editing screen's Add a chart).
    **Forgotten** (`delete`): the next chart that asks wakes the page (`PORTAL.sheetWake`), which makes it from the record of now.
    `PORTAL.kpiLive.pages[key]` (the page's name) is written again by `pgRoute`.
  - **The dashboard's view** (`templates/views/sheet.js`): `made[key]`, the mark that a page was made ready for a chart elsewhere.
    **Forgotten** by `PORTAL.sheetAgain(key, true)` (the second word, new in this step: forgotten only, nothing drawn).
  - **The routes** (`ROUTES`, `templates/shell/documents.js` `pgRoute`): a source's own address stands only while it has a column, a
    dashboard's while it is one. **Made again** for the source and each of its readers.
  - **The ledger's `once`** and the engines' books (`templates/views/lib/widgets/ledger.js`; the profile of a source, the rows that
    stand twice, a list narrowed by a filter, the sums' book), and **the grid's columns** (`PORTAL.grid.column`): each is kept by
    the list of rows it was worked out from (the list itself is the key, held weakly). **Nothing to forget**: a save that changes
    rows hands over a new list (a newer file, Column kinds, a column of one's own: `PORTAL.sources.derive` copies the rows), which
    has no answer yet; a save that leaves the rows as they are (a name, a link, a column taken away) leaves answers that are still
    true of them, and a column's name is read from the record at every drawing, never from a kept answer. The block of step 8 of
    the walkthrough holds it: the page drawn in place and its dashboard read the same as after a true reload.
  - **The answers kept between visits** (`PORTAL.keptAnswers`, `templates/shell/views.js`): kept for the portal's own blocks alone,
    never for a page from a file. Not touched.
  - **The explorer** (`templates/views/lib/explore.js`): the built-in pages' own, over the portal's own blocks. Not touched. (It left with those pages in step CL8.)
  - **A dashboard's tiles** (`portal.widgets`, the layout a reader made) and **the sections** (`SEC`): what the reader made, never
    what the app learnt of the columns: kept as they are. A tile whose column is gone says so in its tile, as after a reload.
  - **The watch** (`portal.watch`, `templates/shell/watched.js`): a watched source of the reader's own was already drawn again in
    place (`wtAgain`, `wtRepaint`); `wtAgain` now asks the one rule, so a dashboard that does not show is no longer made at once.
  - **The rows in memory** (`pagesData`, `pgReading`, `pgLost`, `pgBriefs`: step DA3p2b): `pgSave` puts the record saved into
    `pagesData`; it is whole, so nothing is read, and the home's tile works its summary out from it.
- **One rule follows every save, `pgFresh(id)` (decision 9133).** `templates/shell/documents.js`, the one place: for the source
  (a drawn dashboard's: its source) and each of its readers it forgets the host's board, block and reading, the live engine and
  the view's mark, makes the routes again, and draws the page that shows again by the router's own redraw (the view's `show`): the
  source's page by `PORTAL.dataAgain` (its place kept, below), a dashboard, the home or a slide by its view. Where the address is
  no page any more (a source left with no column) the router answers as it does for any address it does not know. Where the page
  that shows waits for rows not read yet (a link just made to a source not opened in this visit) it is drawn again once they are
  in (`pgWait`). `pgFresh(id, true)` only forgets, where the reader is taken to another address next. `pgAgain(id)` calls it in
  place of the reload, then shows the note of a change kept by a press outside its window (`pgWasNote`: before, the note was
  carried over the reload in `sessionStorage`, key `portal.kept`, which is still read once as the app opens so a tab open across
  the update loses nothing).
- **Which pages: one pure rule, `PORTAL.sources.readers(id, recs)` (decision 9134).** `templates/sources.js`: `needs` read the
  other way: the source itself first, then, in the records' order, every record whose `needs` names it (each dashboard drawn from
  it, each source linked with it and that one's dashboards). Changes nothing handed in; an id not held gives none
  (`tools/check-sources.mjs`, 4m: five checks, among them that every reader named needs the source).
- **A dashboard that does not show is drawn when it is opened, never at the save (decision 9135).** The save forgets and draws one
  page, the one that shows; the brief's words: "A dashboard of that source shows the change the next time it is drawn (opened, or
  at once if it is the page shown)". Nothing is read back from the store: the record saved is the one in memory (`partGet` 0).
- **The source's page keeps the reader's place (decision 9136).** `templates/views/data.js` `draw(keep)`, asked by
  `PORTAL.dataAgain` alone (a visit by the router draws the page as before): what the grid held is read before the page is
  cleared and put back into the new grid's own state (`state`, `redraw`, the grid's handle as it was: the grid's rules and
  `templates/grid.js` are not changed): the search, the sorted column and each filter by its column's key, a grouping's chosen
  values by their names (their places change with a newer file), then the scroll, down and sideways. A column that is gone, or
  that is no longer text, a figure or a month as it was, lets its sort or filter go; a name that is gone lets go of itself.
- **The other reloads after a data act (decision 9137), each named:**
  - **A newer file by hand on a page from a file** (`choice` in `pgNewer`, the Replace and Add buttons): no reload; `choice` takes
    what follows the keeping (`after`) and `pgNewer` hands it `pgAgain`.
  - **A dashboard made from a data source** (`pgDash`) and **a dashboard of two sources** (`pgLink`'s second button): no reload;
    the new page's route is made and the router opens it, as "Bring your figures" always did; the base's link is forgotten by
    `pgFresh(base, true)`.
  - **A folder's or a drive's newer file, a source of the reader's own** (`wtUseOwn`, its Undo): was in place already; now by the
    one rule.
  - **Kept, a backup restored** (`documents.js`, "Backup restored"): everything the browser keeps is replaced at once (every source,
    presentation, setting); the app is opened again.
  - **Not data acts, untouched**: a design theme made the default, the company's settings put back, the example brought back, a
    presentation's originals, "Continued from" a drive, a section shown again, the page left open for a day (`anywhere.js`).
- **Guarded by counts.** The budget's step `data.save` (`tools/perf/budgets.json`, at 250,000 rows by 12, a column renamed on the
  page with a search on): `partGet` 0 (no part of any source read back), `headGet` 0 (the app is not opened again: an opening
  reads every head), `partPut` 6 (each part written once), `gridOrder` 2 and `gridCol` 12 (the grid drawn again, and its search
  put back: five columns measured for their width, seven read by the search), `profile` 0; and a value set on `window` before the
  save still stands with the search in its field. `tools/perf/volume.js` now prints what an act done in place counted (`did`).
- **What is not changed.** What a record holds, the store, the grid's rules, the profile, `PG_MAX`; no new window, notice or word.
  "Edit the figures" and a Save of a handmade sheet (`pgRetype`, in place since its step) ask the one rule too: the source's own
  page draws itself in read mode, a dashboard that shows is drawn again, a chart elsewhere is drawn by its holder as before, and a
  dashboard that does not show is made when it is opened or asked. A rename made inside the Link window (`pgShown`) draws as it did.

### Measured after DA3p2c

Measured on 21 December 2026 with `node tools/perf/volume.js <rows> <cols> csv laptop --only=acts`, in the walk's browser on the
build machine of that day, one run at a time: `main` before this step (built from `origin/main` in a folder of its own) and this
step. From the click on the window's button to the page standing with the change (`total`, the machine's clock).

| The save on the source's page | 250,000 by 12, before | after | 500,000 by 50, before | after |
|---|---:|---:|---:|---:|
| Add a column (a group of values), saved | 1.8 s | 0.7 s | 8.7 s | 5.4 s |
| Rename a column, saved | 1.5 s | 0.7 s | 7.6 s | 4.2 s |
| Link with another file, added | 1.8 s | 0.8 s | 9.6 s | 4.2 s |
| A newer file of the same size, used | 2.0 s | 0.6 s | 11.6 s | 4.6 s |
| The app loaded again | yes | no | yes | no |
| Parts read back from the store / heads read | 6 to 12 / 2 | 0 / 0 | 25 to 50 / 2 | 0 / 0 |
| Parts written by the save | 6 | 6 | 25 | 25 |

- **A save answers two to three times sooner at 250,000 rows by 12** (0.6 to 0.8 s where it took 1.5 to 2.0 s) and **about twice
  as soon at 500,000 by 50** (4.2 to 5.4 s where it took 7.6 to 11.6 s), with no blank screen: the page stands as it was until the
  change is drawn into it. Nothing is read back and no head is read: the app is not opened again.
- **What the seconds that remain are** (counted, not split by the clock): the keeping itself, which writes every part of the
  source again also where no row changed (a name, a link: `partPut` 6 and 25), and waits for the browser's store before the page
  is drawn, so that a save that fails changes nothing on the page; and the page's own drawing, whose total's line reads every
  column of figures once (`gridCol` 5 and 41: DA3p1's finding, the same as the page left and opened again). Both are named for
  DA3p2d; neither is the reload.
- **Still as DA3p1 found it** (not this part's): Download "With its values" fails at 500,000 by 50 ("Could not create the file:
  Invalid string length").

## The small mends of volume, the store's (step DA3p2d, first part; decisions 9146 to 9148)

The owner, 20 December 2026 (D-7): **"Super speed, maximum performance ... We should tell the user to handle the maximum volume
of data."** DA3p2d is the last part of DA3p2 and is built as two pull requests: this one, the store's three mends (a save that
changes no row, a handmade sheet's cells, Download at any size), then the grid, the acts, a dashboard's opening and the line that
says what the app handles. No limit, cap or warning on rows, columns or data is set.

- **A save that changes no row writes the head alone, and the store decides it (decision 9146).** DA3p2c counted what was left
  of a save: every part of the source written again also where no row changed (a name, a link, a column of one's own, a chip's
  cross: `partPut` 6 at 250,000 rows by 12, 25 at 500,000 by 50). Now `putParted` (`templates/ingest.js`) writes the kind's head
  and nothing else where two things hold. **How it is known without reading a part:** (1) the lists the record is cut from
  (`PORTAL.sources.bulk(record)`: its rows, each grouping longer than a piece, a handmade sheet's `typed` and its sheet's rows,
  in the parts' order) are the very lists (the same objects, not equal ones) this page last wrote as that kind's parts or read
  as them (`kept`): the store remembers them by the rows' list itself, held weakly (`HELD`), so nothing read is kept alive for
  it; no save changes a kept list in place, it hands over a new one (a newer file, Column kinds, Edit the figures:
  `pgPack`), which DA3p2c's rule for the engines' kept answers already stands on. (2) The head in the store still carries the
  mark of that writing: each time the parts are written the head's count of rows gets a mark of its own (`rows.v`, beside `n`
  and `parts`; it is the head's, never the record's: `whole` gives the record without it), and the head alone is read back in
  the same transaction and compared, with how it says the record is cut (`cutsOf`). Another tab that kept other rows since has
  left another mark, so this tab then writes everything: a head never stands over another's parts. A record kept before this
  step has no mark: its first save writes it whole. The caller hands a whole record as before and decides nothing
  (`pgSave` and every other `IN.keep` are unchanged); a head handed in is still refused. Counted: `headPut` (a head written
  alone; `partPut` stays the count of parts written). The budget `data.save` (a column renamed at 250,000 rows by 12) is lowered
  from `partPut` 6 to 0 with `headPut` 1; `data.keep` keeps the source with a new list of its rows and still writes each part
  once. The walkthrough's block "The small mends of volume" holds that a head written alone never leaves the parts out of step:
  after it the record reads whole and equal each way (`kept`: the person's store; `everything`: Back up and the workspace), the
  same after a reload, after a later save of other rows (every part written, the part a shorter record no longer has gone) and
  where another tab kept other rows between.
- **A handmade sheet's cells are cut as the rows are (decision 9147; DA4a2's volume point).** A handmade sheet holds up to 5,000
  rows by 200 columns twice in its record: `typed` (the cells as typed) and `sheet` (the same cells with their formulas, looks,
  widths and heights, where it has any). Both rode in the head, so they were read as the app opened. `PORTAL.sources.parts` now
  cuts them by the one rule, where the rows are cut (a record with rows): `data.typed` stands in the head as `{ n, parts }` and
  `data.sheet` as itself with its `rows` as `{ n, parts }` (its widths and heights stay); their slices follow the groupings',
  `typed` first: 1,250,000 cells a piece of `typed` (`PART_CELLS`) and a quarter of that a piece of the sheet, whose cell is an
  object (5,000 by 200: one part and four). `pieces` counts them and `whole` joins them, the record exactly as it was
  (`tools/check-sources.mjs` 4j). **A record kept before reads as it is** (its `typed` and `sheet` lists in its head) and is cut
  the next time it is kept; no migration pass. `pgCells` and `pgSheet` (`templates/shell/documents.js`) give none for a head
  whose cells are not read and ask `pgLoad` for them, so they answer once the rows are in: the source's own page (Edit the
  figures stands on it once it is read, as its grid does) and a table on a slide tied to such a sheet (the editing screen reads
  every source as it opens, and Present, Download and Preview wait for the sources their slides name: DA3p2b's rule). A sheet
  of 59 rows by 12 columns or fewer is read whole as the app opens, as before (`pgSmall`). Nothing else is changed in what a
  record holds.
- **The one writer of a spreadsheet file writes in pieces (decision 9148).** `PORTAL.sheet` (`templates/views/lib/kpihost.js`,
  the writer slides, dashboards and the Data Factory share) made the sheet as one text, which a browser refuses past about half
  a billion characters: "Could not create the file: Invalid string length" at 1,000,000 rows by 14 columns and at 500,000 by
  50. Now each piece of rows (250,000 cells) is made into its bytes by itself and the bytes are joined once into the sheet's
  entry, which the app's one packer (`PORTAL.zip`, not changed) takes as it takes any entry of bytes. **The file is byte for
  byte what the one text gave**: a small table, a table of no row and one of 60,000 rows by 12 have the size and the digest
  they had before this step (the walkthrough's block; measured on `main` and on this step), and one with a chart its two
  changed places. A table of one piece or less is written at once, as before; a larger one gives the screen its turn between
  pieces and answers with a promise (every caller already took the answer as one, or took none). `tools/perf/download.js`
  takes `rowsxcolumns` too.
- **What is left, named.** The packing itself is still one task: the packer reads every byte of the sheet once for its checksum
  (3.5 s of 9 s at 1,000,000 rows by 14) and lives in the presentation's code, which this step may not change; while it runs the
  page does not answer. The file is held in memory about twice while it is joined (the pieces, then the whole: about 1 GB at
  1,000,000 rows by 14). The undo of a change kept (`watch-undo:kept`) is one value, not a `page:` kind, so it is not cut.

### Measured after DA3p2d's first part

Measured on 22 December 2026 in the walk's browser on the build machine of that day (four cores, 15 GB), one run at a time:
`main` before this step (built from `origin/main` in a folder of its own) and this step.

**A save on the source's page** (`node tools/perf/volume.js <rows> <cols> csv laptop --only=acts`): from the click on the
window's button to the page standing with the change (`total`, the machine's clock).

| The save on the source's page | 250,000 by 12, before | after | 500,000 by 50, before | after |
|---|---:|---:|---:|---:|
| Add a column (a group of values), saved | 576 ms | 381 ms | 5.7 s | 3.0 s |
| Rename a column, saved | 647 ms | 365 ms | 3.8 s | 2.3 s |
| Link with another file, added | 549 ms | 621 ms | 4.7 s | 2.5 s |
| A newer file of the same size, used (its rows are new) | 558 ms | 603 ms | 5.7 s | 4.2 s |
| Parts written by a save that changes no row / heads written alone | 6 / 0 | 0 / 1 | 25 / 0 | 0 / 1 |
| Parts written by a newer file | 6 | 6 | 25 | 25 |
| Download, with its values (the file) | 2.9 s (159 MB) | 2.3 s (159 MB) | failed | 13.5 s (743 MB) |

**The one writer alone** (`node tools/perf/download.js 50000 250000 1000000x14 500000x50`: a made-up table, the cells made and
the file written, `totalMs`; the longest the screen waited, `longestMs`).

| The table | Before: written in | the screen waited | After: written in | the screen waited | The file |
|---|---:|---:|---:|---:|---:|
| 50,000 rows by 12 | 0.4 s | 0.4 s | 0.5 s | 0.2 s | 23 MB |
| 250,000 rows by 12 | 1.9 s | 1.8 s | 1.8 s | 0.8 s | 117 MB |
| 1,000,000 rows by 14 | failed | | 9.0 s | 3.6 s | 503 MB |
| 500,000 rows by 50 | failed | | 8.5 s | 3.5 s | 541 MB |

- **A save that changes no row is about a third to a half sooner** (a rename 0.65 s to 0.37 s at 250,000 rows by 12, 3.8 s to
  2.3 s at 500,000 by 50) and writes one small value where it wrote 6 and 25 parts (10 MB and 132 MB kept in the browser). A
  link added at 250,000 by 12 measured the same within the run's spread (0.55 s and 0.62 s; the same count: one head). A newer
  file writes every part, as it must.
- **What the seconds that remain are** at 500,000 by 50: the page's own drawing, whose total's line reads every column of
  figures once (`gridCol` 41), DA3p2d's second part.
- **Download is written at every size measured**; the longest the screen waits is the packing's one task (above, "What is left").

## The small mends of volume, the grid, the acts and the one sentence (step DA3p2d, second part; decisions 9149 to 9153)

The owner, 20 December 2026 (D-7): **"Super speed, maximum performance ... We should tell the user to handle the maximum volume
of data."**; 21 December 2026 (D-9), where the app says what volume it handles: **"Where a file is brought in"**. The second
pull request of DA3p2d: DA3p1's list "What is slow" points 3, 4, 5, 6, 7 and 8 and stop 4, and the sentence. No limit, cap or
warning on rows, columns or data is set; what a record holds is not changed.

- **The grid keeps what its last ask found (decision 9149).** `PORTAL.grid.order(desc, state, memo)` (`templates/grid.js`) takes
  an object its caller keeps between two asks for one description: the rows the filters and the search last let through, in the
  file's order, before the sort. With the same filters and the same search (a sort alone) no row is passed over: the rows found
  are sorted again. With a search whose text holds the last one (a key typed after another) only the rows found are looked at.
  Anything else (a shorter or another text, a filter put on or taken off, another description) is worked out whole; without a
  memo every ask is, as before; every answer is the one worked out whole (`tools/check-grid.mjs`). A text column's values are
  put in small letters once for the description (a grouping has few different values); a figure's and a month's are written
  afresh, never kept: there may be one a row. **A search passes over a column that cannot hold its text**: the first time a
  search reaches a column, the characters its values are written with are read once for the description (`inkOf`: a small set,
  never the values); a text with a character the column never writes skips it whole, so a word typed is not looked for in the
  columns of figures (40 of 50 in the wide file measured), and a number typed is looked for everywhere, as before.
- **Past the browser's tallest element the scroll is scaled (decision 9150; stop 4 of DA3p1).** A browser lays out no element
  taller than about 33.5 million points (another, about 17.9 million), so at 30 points a row the rows past 1,048,588 could not
  be reached by scrolling. Where the rows' height would pass 15,000,000 points (`TALL`: about 470,000 rows) their space stops
  there and the scroll's way through it stands for the way through every row (`rowsOf`: `k`, how many points of rows a point of
  the scroll is; the scroll's range is read from the scroll itself, so the head and the total's line count): the rows in view
  are set where the scroll stands, the first row at its start and the last at its end. The arrows, Page up and down, Home and
  End move by rows through the same `k` (`go`). Below `TALL` nothing is changed (`k` is 1). A handmade sheet (5,000 rows at
  most) is never scaled.
- **The total's line after the rows, the cells in view across, one column's facts (decision 9151).** (a) Where the rows that
  show times the columns of figures pass 300,000 cells (`LATE`), the rows are drawn first and the total's line is added up after
  the frame that shows them (its row stands empty meanwhile, `aria-busy`); under that it is added up at once, as before, so a
  small table never flickers. It is added up again only when the rows that show are other rows: never at a sort
  (`gridFoot` counts it; the budgets hold `data.open` 1, `data.sort` and `data.sortAgain` 0). (b) A table of more than 30
  columns (`MANY`: at 12 columns a scroll draws at a frame's pace, 33 ms; the sample's widest file has 24, and its rows stay whole) builds a row's cells, and the total's line's, only for the columns in view and three each side; the rest of the
  row is one empty cell each side (`gd-gap`), the head and the columns' widths as they were; a scroll sideways or a window made
  wider draws the rows again once a column not built comes into view. A cell then says its column (`aria-colindex`). Thirty
  columns or fewer are built whole, as before. (c) `PORTAL.profile.one(table, key)` gives one column's facts as `of` gives them
  for it and walks no other column; a column's filter on a data source's page asks it (`profileCol` counts it; where the page
  has worked the whole profile out, for a column's card, that one is read), so `data.filterOpen` is `profile` 0, `profileCol` 1.
- **The acts (decision 9152).** `PORTAL.sources.record` hands `derive` the rows as their count alone, so a tile of
  the list Data sources that has a column of one's own names it and copies no row (`tools/check-sources.mjs`); `derive`, asked
  for the table, is unchanged. **Left to step DA4j** (the owner cut the Link window on 22 December 2026 to two picks and one button: its sentence of what
  was found, its quiet line and its second button are deleted there): the count of what was found and the other source's
  profile (`pgLink`), and the rename inside that window (`pgShown`); nothing of them is changed here. `pgRetype` asks the one
  rule after a save since DA3p2c.
- **One sentence says what the app handles, from one function (decision 9153).** `PORTAL.bringin.volume()`
  (`templates/bringin.js`): "Up to about 250,000 rows every click answers at once; larger files are read too and take longer."
  (the owner's sentence, chosen word for word on 22 December 2026, D-17; the figure is the guarded speed measured above, never a
  limit). Shown where a file of figures is brought in: under the drop area of New data source
  (`#br-volume`, until a file is chosen) and under Upload in the Bring in window where what is made is a data source
  (`#bi-volume`; a presentation's or a picture's Upload does not say it). Bring your figures, a file as a dashboard-maker, is
  deleted by step DA3d3 (the owner's D-19): a dashboard is made from a data source, so a file of figures comes in at those two; in the Help, the entry "Bring data in as a data
  source" says the same words in its example. French and Spanish stand beside it in the languages' table
  (`tests/test_volume_line.py` holds that it is written once and the Help's words are the same in the three languages).
- **Named and left: a dashboard's opening (the brief's point 6).** The 44 passes over the rows for ten tiles are the lines'
  engine's (`cube0`), whose counts the budgets `dash.open`, `dash.filter` and `file.*` hold to the pass;
  one pass a grouping for all its measures changes what every one of those budgets counts and is a step of the KPI engine,
  not a small mend. The count of rows that stand twice is asked as the page opens because the page's head says how many things
  need attention (`aboutN`); counting it later changes what the head shows as it opens. Neither is safe inside this step.
- **Named and left: the reader (point 8).** Deciding what a column is in the same pass that reads it changes `anyRead`, which a
  page from a file alone uses (no Python twin), but through the shared rules that have one (`number`, `month`, the tables' cut:
  `tools/check-parts.mjs`, `tests/messy.py`); no mend found is the same rule in both twins without rewriting the pass, so
  nothing is changed.
- **The three limits of D-11, as they stand, for the owner's decision; none changed.** (1) A grouping's value is cut at 120
  characters and a column's name at 60 (`anyRead`): they guard the names a filter's list, a chip and a chart's axis must draw.
  (2) Twelve columns of one's own a data source (`pgColumn`): each is worked out over every row whenever the table is asked
  (`derive` copies every row to add them). (3) Six links a data source (`pgLink`): each link counts the other source's rows for
  every value when its dashboard is drawn.

### Measured after DA3p2d's second part

Measured on 22 December 2026 with `node tools/perf/volume.js 250000 <12|50> csv laptop --only=page,acts`, in the walk's browser
on the build machine of that day, one run at a time: `main` with the first part merged or not (it does not touch these) and this
step.

| What the reader does | 250,000 by 12, before | after | 250,000 by 50, before | after |
|---|---:|---:|---:|---:|
| Its page opened cold (the app loaded) | 1.0 s | 1.1 s | 2.9 s | 1.7 s |
| Scroll to the middle / to the end (slowest frame) | 33 / 33 ms | 33 / 33 ms | 117 / 100 ms | 33 / 50 ms |
| Sort by a figure | 222 to 244 ms | 174 ms | 698 ms | 153 ms |
| Sort again (the other way) | 156 to 232 ms | 141 ms | 606 ms | 134 ms |
| Sort by a column of names | 258 to 292 ms | 213 ms | 725 ms | 241 ms |
| Search: first key | 307 to 406 ms | 292 ms | 846 ms | 979 ms |
| Search: second key | 414 to 503 ms | 490 ms | 2.7 s | 2.1 s |
| Search: last key, to the count | 413 to 446 ms | 145 ms | 3.2 s | 332 ms |
| Search cleared | 291 to 307 ms | 305 ms | 822 ms | 772 ms |
| A column's filter opened (first time) | 363 to 394 ms | 18 ms | 1.7 s | 39 ms |
| One value chosen | 107 to 166 ms | 153 ms | 291 ms | 110 ms |
| Filter taken off | 261 to 337 ms | 262 ms | 743 ms | 237 ms |
| Page left and opened again | 175 to 190 ms | 107 ms | 1.7 s | 147 ms |
| Add a column saved | 671 ms | 356 ms | 2.4 s | 732 ms |
| Rename saved | 834 ms | 331 ms | 2.5 s | 1.3 s |
| Link added | 714 ms | 428 ms | 2.0 s | 847 ms |
| A newer file: used and saved | 702 ms | 587 ms | 2.3 s | 1.3 s |

"Before" is `main` before DA3p2d (both parts); where two runs of it were made, both are given, so the day's spread is seen: a
difference inside it is no gain. Each "after" is one run.

- **At 50 columns everything but the first keys of a search is under the owner's target now**: a sort 0.13 to 0.24 s (0.6 to
  0.7 s before: the total's line was added up at every sort), a column's filter opened 39 ms (1.7 s: every column's profile), the
  page left and opened again 0.15 s (1.7 s: the total's line before the rows), a scroll 33 to 50 ms a frame (100 to 117 ms: all
  50 cells of every row).
- **The search**: a key typed after another answers in 0.15 s at 12 columns and 0.33 s at 50 (0.4 s and 3.2 s). **Still slow,
  named**: the first key that reaches the columns of figures reads what each is written with, once for the page's visit (the
  second key here: 2.1 s at 50 columns), and a first key works the whole table (0.3 s and 1.0 s); a number typed is looked for
  in every column, as before.
- **At 12 columns** the gains are a column's filter (0.36 s to 18 ms), the later keys of a search and the page opened again
  (0.18 to 0.11 s); a sort, a search's first key and a filter's choice measure inside the day's spread.
- **Past a million rows** (not in the table: a made-up table of 1,200,000 rows in the grid, the walkthrough's block): the last
  row is reached by scrolling and by End; before, row 1,048,588 was the last.
- **What is still slow, and why**: bringing a file in (9 s at 12 columns, 45 s and more at 50: the reader's passes, left); a
  dashboard's opening (1.4 s and 4.2 s: the KPI engine's passes, left); a search's first keys at 50 columns (above); the save of a
  newer file at 50 columns (1.3 s: every part is written, as it must); Download's packing (the first part).

## Checks on a data source (step DA5a; decisions 9230 to 9239)

The owner (observation 59 (h)): "bad data is marked, never blocks". 20 December 2026: checks, the profile and the cleaning steps are core to data
alone, no row of Admin Control, no switch. 22 December 2026 (D-21): "Keep it simple and easy for the user to use it."; "Avoid the user typing": a
check is picked, never written.

- **One set of rules, `PORTAL.datarules` (`templates/datarules.js`)**: pure, values in, values out; no page, no element, no clock, no store, no
  model. It asks the one profile for every fact (`PORTAL.profile.of`, handed in; `PORTAL.profile.empty` and `PORTAL.profile.form` for a name that
  says nothing and a value's shape) and never works a fact out itself; the lines that stand twice stay `PORTAL.ledger.twice`. Checked by
  `tools/check-datarules.mjs` (`tests/test_datarules.py`) on a small table, the sample company's files and the untidy files of `tests/messy.py`.
- **A check is values (decision 9230)**: `{ id, kind, col, ... }`, its id `<kind>:<column's key>`, so a column has one check of a kind. Six kinds
  (`KINDS`): `given` (never empty), `unique` (no value twice), `list` (`list`: one of these names), `between` (`min`, `max`, both counted in),
  `pattern` (`pattern`, `like`), `date` (the month's column: the row has a date that was read). `clean(checks)` is the one cleaner: a known kind,
  its column, its own values, each id once, 200 at most; nothing else is carried.
- **Proposed from the profile, by fixed thresholds (decision 9231)**: `propose(profile, cols)`: never empty where at most 5 % of the rows are empty;
  no value twice where every row has another value; one of its values where a grouping has 2 to 12 values and each stands twice on average; a
  pattern where the profile says one and the grouping has more than 12 values; a figure between its smallest and its largest; the month's column a
  date. A lean profile proposes nothing. A pattern is said with the letters every value shares (`like`, decision 9237).
- **The issues**: `check(table, checks)` gives one issue a check whose column the table has (`{ id, n, rows }`: the rows by their place, in their
  order); a column is read once however many checks ask of it (`PORTAL.ledger.did("checkCol")`); an empty cell is found by never empty alone; every
  row of a value that stands twice is found, the first too. `health(issues)` is `{ pass, found }`; `say`, `found`, `head` are the one place the
  words are made; `all` and `lines` give what a card lists (the proposals, a kept check in its proposal's place with its own values).
- **Kept with the record**: the record's `checks` is the list switched on, carried by `PG_CARRY` (`templates/ingest.js`), so a newer file, Back up
  and the workspace carry it; a record kept before has none and reads as before (no migration). One act of the shell, `pgChecks(id, list)`
  (`PORTAL.shell.pages.checks`): the one save (`pgSave`), then the one redraw in place (`pgFresh`); the page stays.
- **The health counts the kept checks alone (decision 9232)**: `PORTAL.sources.record` gives `checks` and, where the rows are in and the shell hands
  in `o.check`, `issues` and `health`; `PORTAL.sources.column` gives `checks`, its column's lines. With none kept the chip says "Checks".
- **Worked out once (decision 9233)**: the issues once per list of rows and list of checks (the ledger's `once`), when a record is asked with its
  rows in, when a card opens and after a save; never at a scroll, a sort or a key; the profile is not asked as the page opens. The budget step
  `data.checks` (`tools/perf/budgets.json`, decision 9239): the card opened at 250,000 rows by 12 columns reads each column once (`checkCol` 12) and
  asks the whole profile once (`profile` 1).
- **(Since step CC1 the tile `#ds-health` and the card of every column's checks are out of the code: a column's card holds its own; `docs/reference/data-column.md`.)**
- **The screen (`templates/views/data.js`)**: the tile `#ds-health` (a chip in the head until step DH1; its
  hover says "Checks", "All checks pass", "2 checks found something"); the card
  Checks in the one side panel (`PORTAL.shell.dock("ds-card")`, `PORTAL.panel.build`), a card a column, a line a check with its switch, under one
  that finds rows how many and Show them; a column's card has the section Checks under Profile. The two cards share the dock: one at a time
  (decision 9235).
- **Show them is the grid's own rule (decision 9234)**: the grid's state `only` (`{ rows, text }`: the rows a place names by their place;
  `PORTAL.grid.only`, pure, in `tools/check-grid.mjs`), under every filter, the search and the sort; one chip says the check, its cross lets the
  rows go. Nothing is changed, nothing blocks.
- **A column's head wears its health** in the slot the grid keeps (`.gd-b`; the description's `band(c)` -> `{ t: "ok" | "found", text }`): quiet
  where its checks hold, the house's amber where one found something, its hover says what.
- **No row of Admin Control, nothing on a dashboard**: `quality()` and `dictOf()` of `reading.js` stay as they are; the home's tile, About this
  data, Needs attention and the mark on a chart are steps DA5b and DA5c. A source of the portal's own has no chip yet (decision 9236).

## A source's health on its tile (step DA5b; decisions 9256 to 9261; its group in the bell, decisions 9259 and 9260, out of the code by step CL7)

The owner: "Bad data is marked, never blocks." "Facts and checks in Data Factory": About this data on a dashboard stays word for word as it is
(`quality()`, `dictOf()` of `reading.js` are not changed). D-13: the home's tile reads the small summary kept with the head; no row is read for a
tile. 22 December 2026: "Keep it simple and easy for the user to use it."

- **The health is kept with the head as two counts (decision 9256)**: `{ pass, found }` as the record's `health`, worked out in the store's one
  place every keep of a source passes through (`cutFor` in `templates/ingest.js`, beside the tile's summary `tile`): a save, Checks changed, a
  newer file by Upload, a folder or a drive, a copy. The rule is `PORTAL.sources.health(d)` (pure): the table the page shows (`derive`: renamed, the reader's own columns after the file's), its kept
  checks cleaned, the issues by `PORTAL.sources.issuesOf(d, table, checks)`, the one rule the page's record asks too (the shell's `pgIssues`), once
  per list of rows and list of checks under the ledger's one key, so a save and the page drawn after it share one pass. No check kept, a head, or
  no column: none, and none is kept. `healthOf(v)` reads a kept health back as two counts alone. A source kept before (its checks kept, its health
  not) has it written beside its head the first time its rows are read in a visit (`IN.tile(kind, null, health)`; no migration).
- **A source with a column of the reader's own has its health like any other (decision 9257)**: the checks are worked out on the table the
  page shows (the file's columns renamed and the reader's own after them, `derive`), as the card Checks finds its rows: where the record is
  asked with columns of one's own, it hands the one rule no table (`o.check(null, checks)`, it copies no row) and `issuesOf` makes the derived
  table inside its one pass; `health` and the store's keep ask the same. Its page's chip and its tile say a check of an own column
  as any other (DA5a's record had given such a source no health; the coordinator's word, 22 December 2026: "a fault to mend now").
- **The tile's line (decision 9258)**: `PORTAL.sources.tiles` hands on `health` (the words of `PORTAL.datarules.head`: "All checks pass",
  "2 checks found something"; "" where no check is kept) and `found`; the home's one tile (`docTile`) draws it as a line of its own under the
  source's line (`.doc-health`), the second wording in the house's amber (`--warn`), the first in the line's own colour. The shell hands each
  source's health in `pages.factory()` (`pgHealth`: from the rows where they are in, else the two counts kept with the head).
- **They follow at once (decision 9261)**: the home under Data sources is drawn again as
  it shows (a watch's `wtRepaint`, the router); after a true reload the tile reads the counts kept with the head, the rows not read.
  The Help's entry `data-checks` says it; checked by `tools/check-sources.mjs`
  part 4q and the walk's block "DA5b: a source's health on its tile". No row of Admin Control; nothing on a dashboard's page changes.

## Business rules on a data source, the rules (step DA6r; decisions 9983 to 9987): rules built, screen to come

The owner (observation 59 (h)): "Will this also cover defining complex business rules in this data model?"; chosen: "A rule builder: when,
then". The mock of 20 December 2026, moment 9: "When Revenue (EUR) is over 10,000 and Country is France, then mark Needs approval";
"Tried on the data: 1,204 rows match. A column "Needs approval" will be added (Yes / No)"; "rules run after the steps, in the order
listed; a rule never changes a figure you brought in, it adds its own column". The point is D120, open until its screen is built: this
step (`docs/briefs/RULES3.md`, 24 December 2026) builds the pure rules alone, and no page reads them yet.

- **A part of its own, `PORTAL.judge` in `templates/judge.js` (decision 9983).** Pure: values in, values out; no page, no element, no
  clock, no store, no model. Checked by `tools/check-judge.mjs` (`tests/test_judge.py`). The plan named it `PORTAL.datarules.judge`; it
  is not in `datarules.js`, because a check only marks the rows where a column does not hold what it should and is proposed from the
  profile, while a rule adds columns, reads other data sources and is written by the reader as a sentence, and because `datarules.js`
  is read by the page: growing it would have changed the app before a screen exists. Where "The names taken" below says the data's
  rules of DA6 are `PORTAL.datarules`, they are `PORTAL.judge`; never `PORTAL.recipes`, the slides' When ... then. No row of Admin
  Control (the owner's rule of 20 December 2026). **Rules built, screen to come**: no line of `shell.html` reads the file, so the app
  is byte for byte what it was; the step that builds the screen puts it between the app's marks after `sources.js`, and `check-judge`'s
  line that holds "no page reads it" goes with that step.
- **What is kept, cleaned by one rule (`clean`)**: the record's `rules`, `{ n, cols: [{ key: "r<n>", label, by }], list: [rule] }`. A
  rule is `{ id: "u<n>", name, off?, when, then }`; `when` a tree `{ join: "and" | "or", of: [...] }` with one group inside the other at
  most; a condition `{ col, op, v?, v2?, list? }` on a column of the source, `{ col, op: "found" | "lost", src, to }` for "is in / is
  not in another data source", or `{ src, by, to, col, op, ... }` on a column of a linked source (`col` or `by` here and `to` there
  are the pair of columns); `then` one to three results, each another column. `n` is the last number given: a column's key and a rule's id never come back, as a reader's own column's (`calcN`). A
  column is kept while a rule names it. The limits guard what is kept, never a file's size: 100 rules a source, 20 conditions and 3
  results a rule, 60 values a list, 120 letters a value, 60 a column's name, 80 a rule's. A value from before or of another shape
  is read calmly as the empty set.
- **No limit cuts in silence, and a rule is kept whole or not at all (the review of 24 December 2026, comment 8047013302 of #1188).**
  The 21st condition, the 61st value of a list, a fourth result, the 101st rule, a third level of groups, a value or a name too
  long, a part that cannot be read: each is refused in words at the moment the rule is made (`why`, so `keep`, `tryOn` and `read`;
  "A rule holds 20 conditions at most.", "A list holds 60 values at most.", "A rule has 3 results at most.", "A data source holds
  100 rules at most.", "A group can stand inside one other group, not deeper."), in three languages, and the set stays as it was.
  `read` never says `ok` for a sentence that passes a limit and says why. The acts a screen calls never cut either (the second
  review, comment 8048586786): a draft is never made smaller, so a value of 121 letters chosen, a column's name of 61 chosen, a
  rule's name of 81, a 21st condition or a 61st value that passes through `choose`, `more`, `less` or `draft` stays in the draft
  as it was made and is refused by `why` in the very words of a value handed in whole; `rename` refuses a name too long. `keep` holds what it kept against what it was handed
  (as many conditions, as many results) and refuses otherwise. A kept rule changed loses nothing: every result whose column is
  there by its header is settled first, so a new name never takes the column another result of the same rule writes ("mark Alpha
  and mark Beta", the first taken away and Gamma added: Beta and Gamma stand).
- **A value is kept and compared as the file holds it.** "<30 days" and ">90 days" stay so, in a condition's value, a list, a
  result's value and a rule's name: only what cannot be seen goes and spaces are made one, which no comparison counts. What the
  page needs cleaned is cleaned where it is drawn (as words, never as markup), never in what is compared; a column's own name is
  kept by the one rule of a column's name (`PORTAL.sources.tidy`). A name is a name: a column, a source or a pair called
  "constructor", "toString" or "__proto__" is read like any other and never throws.
- **Eighteen words, by what the column is (decision 9986).** Any column: is, is not, is empty, is not empty. A grouping: is one of, is
  none of (a list), contains, starts with, ends with, is in, is not in (another data source). A figure: is over, is under, is at
  least, is at most, is between. A date: is before, is after, is between; "2026-03" is a month, "2026-03-15" a day, a month holds
  its days, and a date that carries its days (`PORTAL.sources.dayAt`) is asked by its day (`heads` marks such a grouping "month").
  Words are compared without regard to capitals and to spaces in front, behind and doubled, as a link compares two sources' values.
  A cell that says nothing is the profile's (`PORTAL.profile.empty`); a figure's cell that held words is empty. **A negation is the
  exact other half**: "is not" holds wherever "is" does not, an empty cell included, so two halves always add up to the rows. Both
  ends of "between" are counted in. What does not fit is said in words and never guessed: a word that does not fit its column, a
  value that is no figure or no date, a column that is no longer there.
- **Three results, and the order (decision 9984).** *Mark*: a column of its own, named by the mark, that says Yes where a rule holds
  and No elsewhere (the mock's "(Yes / No)"); several rules may mark into one column, Yes where any holds. *Set a value*: a named
  column, words or a figure; where every value set into it is a figure it is a column of figures, else a grouping, empty where no
  rule holds. *Put in a group*: the source's one column Group. **Where two rules write one column, the first in the list that holds
  wins** (the plan's DT4b: "the first that fits wins where they set the same column"). How a reader sees which rule won: the run
  says for every rule how many rows it held on (`n`) and how many it wrote into each column (`wrote`), so a rule that lost rows
  to one above it shows both ("held on 6 rows, wrote 5"), and moving it up (`move`) lets it win. A result's column is found by its header (`PORTAL.sources.header`) or made; a name the file's own columns
  or another kind of result already have is refused in the words of Rename a column ("This data source already has a column ...").
  A rule never changes a column that was brought in. A rule switched off, or one that cannot run, writes nothing and says why; every
  other rule runs and its column stands. A rule kept again under a new name of its own column keeps the column's key.
- **Across data sources only by the one rule of what can be linked (decision 9985).** A condition's pair of columns is values kept
  with the rule (the coordinator, 24 December 2026: "the test "is in / is not in" takes its pair of columns as values handed in, and
  only the offer of pairs asks `linkable`"); what may be joined is the offer alone, made in one place (`lite`) from
  `PORTAL.sources.linkable` with the heads of this source and of the others handed in. A pair that is not offered is refused in
  words, at the keep, at the try and at every run (a header renamed later). So letting a person name the other column by hand one
  day changes the offer alone, never the rule: `check-judge` holds it by handing the offer another answer. `keep` writes in the
  pair that was offered where a draft names none. "Is in / is not in":
  the value stands in the other source's column of the same header, or not. A column of a linked source: a grouping or a date is
  its first row that matches, a figure all its matching rows added up, as a link counts a figure (`linked`, `views/sheet.js`); a row
  with no match has an empty one. **The mock's own example, "When Dealer is not in Dealers · Name", is read as the rule it says
  and does not run where the two headers differ**: by decision 9075 two columns that hold the same thing under different headers
  are never joined by a look at their values; the rule is refused and says what helps ("Dealer cannot be looked up in Dealers ·
  Name: the two data sources have no column under the same header. Rename one in Data Factory."). The sentence names the other
  column only where it stands under another header. Taken for the owner while he is away, to be put before him once.
- **Tried before it is kept (`tryOn`, `line`)**: how many rows of how many, the first three with what each of its conditions read (a
  linked figure under its source's name, a date by its day), and whether each result adds a column or writes into one that is
  there; its one line as the mock says it, in three languages. Trying keeps nothing; what cannot be kept is said at the try.
- **A sentence of chosen words, both ways, in three languages (decision 9987).** `say` gives the two lines When and then in the shape
  of `PORTAL.register.sentence` (pieces, each chosen word a part: a condition by its path, a group's and/or, a result by its
  number), `choices` what a word may become (every column of this source and of a source it can be joined with, the words that fit
  what the column is, a grouping's values from the one profile, the columns and groups the rules already have), `choose` the rule
  changed or null where it does not fit, `blank`, `more` and `less` a draft to start from and a condition, a group or a result
  more or less. `read` reads a sentence back into the very rule: its words are cut and stemmed by `PORTAL.phrase`, the longest name
  wins at each place, "and" joins tighter than "or", a group stands in brackets, a figure is read as its language writes it
  (10,000.5; 10 000,5; 10.000,5) and one that could be two figures is not guessed. A value whose own words could be read as the
  sentence's ("Not started" after "is", a name that holds "and", a comma, a bracket, words that look like a figure) stands in
  quotes. A header may hold a word of the sentence ("Now and then", "Or else", "Then what"): where a column's name is due it is
  read first, so the sentence's own then is the first one that is no part of a header. **The words (When, then, the eighteen words, the three results, why a rule cannot be kept, the try's line) stand in
  `judge.js` itself for now**: `templates/register.json` and the app's words are read by the page, so they move into the register's
  frames and the app's words with the screen's step.
- **Measured**: the largest sample file (93,781 rows by 24 columns), a rule of six conditions and two results, in about 35 ms;
  250,000 rows by 5 columns, six rules of ten conditions and seven results, two of them across another source, in about 0.2 s, one
  rule tried in about 50 ms (this session's machine; `check-judge` prints both).
- **Left for the screen's step** (none of it is in the page yet): the record's `rules` carried by `PG_CARRY`, the result columns
  put into the table by `PORTAL.sources.derive` after the steps (a filter, a grouping, a colour on any chart), the one way a link
  and a rule compare two values asked from one place, the words moved, the panel's cards, its Help entry. Not built, because no
  point asks it: a column compared with another column of the row, a group's total, "leave the row out".

## What changed since the last file, the rules (step DA10r; decisions 9988 to 9991; rules built, screen to come)

The point D126: "After a newer file: rows new and gone, columns new and gone, values never seen, figures far off, likely duplicates, each with
what one can do about it." The brief (`docs/briefs/RULES3.md`): the pure rules first, in a file of their own; the screen is a step of its own,
and the point stays open until then. `docs/briefs/DA.md` names the rule `PORTAL.datarules.diff`; the brief's row names `PORTAL.newer`, and so it
is built: `PORTAL.datarules` stays the checks on one table, what two tables differ in is a part of its own.

- **One set of rules, `PORTAL.newer` (`templates/newer.js`)**: pure, values in, values out; no page, no element, no store, no clock, no model.
  Two kept records of one data source go in, the one before the newer file and the one after it; nothing handed in is changed. **Not yet read
  by the page**: no line of `templates/shell.html` names it, so the app is byte for byte as it was. Checked by `tools/check-newer.mjs`
  (`tests/test_newer.py`), every answer worked out beforehand, on files read by the page's own reader.
- **One way to compare, never two.** What sets two tables side by side is asked of the rules a Save and Earlier versions are told by, and never
  written a second time: the columns by `PORTAL.versions.match` (those both have, those put in, those gone, one given another name); a row's
  words by `PORTAL.sources.cells`, tidied as the comparing of two versions tidies them, and its key by `PORTAL.versions.rowKey`; the rows, where
  no column names them, by `PORTAL.versions.changed`, so the rows new and gone are the very counts Earlier versions says for the same two
  tables. `PORTAL.versdiff` (step VS1b) keeps what is its own (which cell was changed, a row moved, a sort, the look); `PORTAL.newer` answers what
  it does not ask: what a newer file brought. Which rows that rule counted is read from its own answer (`rows`: `from`, `gone`, `near`,
  step VS1b), so a table with no naming column has its rows new, gone and changed listed too, each with its examples.
- **Rows by the column that names them (the brief: "by the column that names its rows, else by what they hold")**: the first column, in the
  newer file's order, that `PORTAL.profile.id` says names its rows in both tables. A row is new where its name was not there, gone where its
  name is no more, and reads otherwise where its name stands in both and its words in the columns both have differ.
- **No row is lost (the review's finding 2)**: a name that stands on one row in both tables is that row. One that stands on several rows in
  either is told apart among them: a row that stands there word for word is that row, the others are paired as they stand (they read
  otherwise), what is left over is new or gone. A row with no name is told by what it holds alone: found word for word it is that row, else
  it is new, and one of before that is not found is gone. So the rows before, with those new and without those gone, are always the rows
  now (the check holds it of every difference it makes).
- **The rows that read otherwise are a finding of their own, `rows-changed` (the review's finding 1)**: with its count, its rows and three
  examples; "Nothing changed since the last file." is said only where no finding is, so never where a cell changed.
- **Every fact is the one profile's, asked a column at a time**: a column's values and counts (`PORTAL.profile.one`), "Far off"
  (`more`, `rows`), "More than once" (the counts of `one`), "Look-alikes" (`alike`), a total (`sum`), the words among a column's figures
  (`rows(…, "words")`); the profile's facts are taken where they are handed in (`o.facts`, never lean ones). **The rows that stand a second
  time word for word are the app's one count of them, `PORTAL.ledger.twice`** (what About this data is handed), a table a run, never a count
  of this part's own (the review's finding 3). No such rule is written in `templates/newer.js`.
- **`compare(before, after, slices, o)` gives a promise of a difference**: `{ v: 1, first, rows: { was, now, in, out, changed }, by, finds }`.
  `slices(n, size, step)` is the shell's way through many rows (`pgSlices`, as `PORTAL.versdiff.compare` takes it): the rows are read 4,000 a
  run, a column's facts are a run, its look-alikes a run, so the page keeps its turn. `first`: there was no table before, nothing is compared.
  No table now: every row and every column of before is gone, and that is said.
- **A finding is values: its kind, its count, three examples at the most and the acts that fit it**, in this order, a kind that found nothing
  not there: `rows-in`, `rows-out`, `rows-changed` (the rows by their place, in their order), `cols-in`, `cols-out`, `cols-renamed`, `values` (a grouping's
  or the month's values never seen: `key`, `label`, `n` values on `of` rows), `far`, `twice`, `alike`, `total`.
- **A value never seen** is a name the column did not hold before; an empty name is none; one that is a look-alike of a name it held is said
  under `alike` ("north" is probably North) and not under `values`, so each is said once.
- **A figure far off is news only on a new row, or where that very cell holds another figure than before (decision 9988).** The profile's own
  "Far off" of the newer table says which figures are far off; one that stood there before is not said again, also where another cell of
  its row changed, with a naming column and with none (the row it stood in is the one the rows were told apart by).
- **A total moved far (decision 9989)**: it moved by more than a quarter (`MOVED`) more than the number of rows did, or it changed its sign,
  or it stood at nothing and does not now. Twice the rows with twice the total is not far. An averaged figure is not judged (as About this
  data judges none), nor a column that holds words among its figures in either table (the record's `words`, asked of the profile), nor
  anything where there was no row before.
- **A likely duplicate (decision 9990)**: with a column that names the rows, a name that stands more than once now and did not before
  (`twice`, with `key`); with none, the rows that stand a second time word for word, where there are more of them than before (`twice`,
  `n` now and `was` before, the ledger's counts; it names no row, so none is listed and Remove duplicates is the act); and a value never
  seen that is a look-alike of one already there (`alike`), in the naming column too.
- **The acts are names of what the app has already (decision 9991)**, `ACTS`, and nothing new: `show` (Show them: the grid's own state `only`,
  with the finding's `rows`), `versions` (Earlier versions holds the file before), `rename` (Rename a column), `kinds` (Column kinds),
  `check` (a check of `PORTAL.datarules`, its id in the finding's `check`: `list:`, `between:` or `unique:` and the column), `once` (Remove
  duplicates) and `alike` (Make look-alikes one), the sheet's two acts. `acts(finding)` gives those that fit: Show them only where rows are
  listed, a check only where one is named. The screen's step wires them; an act that changes the data is greyed there by Edit's own reason.
- **The words are made in one place**: `say(finding, o)` gives `{ text, sub }` as pieces, a string words of the app, `{ own }` the person's
  own or a figure (`o`: how the place writes a count, a figure, a month); `line(difference, o)` all of it in one line, or "Nothing changed
  since the last file.". The words stand in the file's own list (`WORDS`: English, French, Spanish), handed to the app's one list of words
  when the page reads the file; a word the app has already is said as the app says it (the check holds it).
- **What is kept is values, cleaned by one rule**: `keep(difference)` is the counts and the examples, never a list of rows; `clean(value)` is
  the one cleaner (a known kind, its count, its column, its own values, names cut, three examples, 80 findings at the most) and gives null
  for what is no such value, so a value kept before, or of a later form, reads calmly as nothing. Where it is kept is the screen's step's.
- **Volume, measured by the check** (an ordinary machine, 250,000 rows by 12 columns): with a naming column about 2.7 s in 164 runs, the
  longest 0.3 to 0.4 s (the profile's Look-alikes over 250,000 names; a column's facts are 0.1 s and more); with none about 1.5 s in runs,
  then the versions' rule tells the rows apart in one task of 0.6 to 1.2 s. No ceiling on rows or columns.
- **Limits, named (the review's findings 7 to 10)**: the single tasks above are the profile's and the versions' own calls, and cutting them
  lies in `templates/profile.js` and `templates/versions.js`. With no naming column the counts are `PORTAL.versions.changed`'s, so they are
  Earlier versions' too: where very many rows changed at once it pairs the left-over rows one after another and can say fewer rows new and
  gone than there are (250,000 rows, 25,000 gone, 25,000 new, 50,000 changed: 11,951 and 11,951); mended there, it is mended here. A column
  given another name is told only in place and with as many columns (`PORTAL.versions.match`): renamed and moved, or renamed beside a new
  column, it is said as one new and one gone. Where two columns name the rows the newer file's first is taken.
- **Left to the screen's step**: where the difference is shown and kept, its entry in `templates/register.json` and in the Help, the script's
  line in `templates/shell.html`, the press of D126; a link that could be made (`docs/briefs/DA.md`, DA10) is not among the brief's findings.

## Names written differently, matched to one list (step DA8r; decisions 9992 to 9995): rules built, screen to come

The point is D123 ("Match names that are written differently to one list"). This step builds its pure rules alone, before any screen
(`docs/briefs/RULES3.md`): **no page reads them yet**, the app is byte for byte as it was, and D123 stays open until the screen's
step. The owner's rule of 20 December 2026 holds: master lists are core to data alone, no row of Admin Control, no switch.

- **One set of rules, `PORTAL.masters` (`templates/masters.js`)**: pure, values in, values out; no page, no element, no clock, no
  store, no model. Checked by `tools/check-masters.mjs` (`tests/test_masters.py`) on answers worked out by hand: the owner's mock
  (moment 11), each step two names at a time, what never matches, French and Spanish names and words, a table through the one profile (empty
  cells, words among figures, a month, one row, none), what is kept, a newer file, a name added, a grouping through the sources' own
  rule, runs against the whole, and 250,000 rows.
- **One rule of look-alikes, grown, never a second (decision 9992)**: whether two names are one is asked of `PORTAL.profile.alike`
  alone (the same letters and digits by `PORTAL.sources.header`; a name with no letter is never one; a sign that says something keeps
  two apart). The part only changes what it hands to that rule, a step at a time, and stops at the first step that finds a name of
  the list: `same` (written exactly so), `case`, `spaces`, `marks` (the one rule as it is, named by what differs), `accents` (both
  names without their accents: é as e, ß as ss, ø as o; the combining accents of Latin, Greek and Cyrillic letters alone, so no other
  script loses a sign), `form` (both without the company form they end with: `FORMS`, a fixed list written by hand; a form that is a
  word too, such as "as" or "spa", counts only with its points; the word that joins goes only with Co, Cie or Cia), `short` (the
  form is two letters written without their points, such as KG, AB, SA, AG or Co, and what is left is one word or ends in a figure:
  "Rice 5 KG", "Type AB", "Region SA"; such an ending may be a unit or a word, so it is never sure; with its points, or after a name
  of two words or more, it is `form` as before: the coordinator's decision of 24 December 2026, to review by the owner), `forms`
  (both end with a form and the two differ), `order` (both with their words in one order), `swap` (two neighbouring letters swapped, on
  the header's letters and digits, accents and a company form aside: the commonest slip of typing, the coordinator's answer of 24
  December 2026; never where a digit is one of the two, never a name of three letters and digits or fewer), `letter` (one letter
  apart on the same letters and digits: one letter another, one too many or one missing; never a digit, never a name under five
  letters and digits). Neither `swap` nor `letter` matches a name with a sign that says something, which is asked of the one rule
  too: such a name is no look-alike of its own letters. Two swaps, or two swapped letters that are not neighbours, are no match. The
  list is asked by the header's key (the one rule's first half), so a long column never walks the list; the one rule has the say on
  every pair found. A company form is one only at a name's end: at its start ("SARL Brenoux") or inside it, it is not set aside (as
  built; to review by the owner).
- **Sure, likely, none (decision 9993)**: `sure` where exactly one name of the list is found by `case`, `spaces`, `marks`, `accents`
  or `form`; `likely` where it is found by `short`, `forms`, `order`, `swap` or `letter`, or where two names of the list are found (the first in the
  list's order is proposed, a name of the same company form before one of another, the others named in `others`); `none` where no
  step finds one. A row says why in words (`say("why", row)`: "the same, without accents", "the same words, a company form", "the
  same words, another order", "two letters swapped", "one letter apart"). Nothing is ever taken by itself: a person accepts.
- **The words stand in the part in three languages for now** (`WORDS`: English, French, Spanish; `o.lang` of `say`, `can` and
  `addable`, as the sister parts of `docs/briefs/RULES3.md` do; a language the part has not is English): why, how sure, the counts
  in a line (one and many in each language, none counted as one in French; every name counted once, under what it is: the same,
  accepted, left as it is, proposed, with no match, the two in the middle said only where there are any), no match, a right name that left, a newer file, why a
  column cannot be matched, why a name cannot be added. A person's own words (a name, the list's name) are never translated. The
  screen's step moves them to the app's words.
- **The values asked are the one profile's**: `names(table, key)` is `PORTAL.profile.one`'s list of a grouping's values that say
  something, the commonest first; a figure and a month are no column of names (`can` says so in words); a name that says nothing
  (`PORTAL.profile.empty`) is counted and never matched, in the column and in the list. `column(table)` is the column a list's
  names stand in: its first grouping that names its rows (`PORTAL.profile.id`), else its first grouping.
- **A list is marked by one value of its record**, `list: 1` (`is`, `mark`: a copy of the head, the rows not copied).
- **What is kept is values, cleaned by one rule (decision 9994)**: `{ of, list, col, took: [[name, right name]], left: [name],
  add: [name] }`: the column matched, the list's id and its column, what was accepted in its order, the names left as they are, the
  names added to the list from here. `clean` is the one cleaner: text alone, a name once, the last word on a name holds, a name as
  its source writes it (never cut or tidied, or it would no longer be found), nothing else carried; a value from before or of another
  shape is read calmly. The acts give a new value and change nothing handed in: `take` (a pair; with no right name the pair is taken
  away), `accept` (rows), `leave`, `add`; `addable` says in words why a name cannot be added (it says nothing, or the list surely
  has it already).
- **Played again on a newer file**: `propose(values, list, kept)` answers a kept pair with `took` while its right name stands in
  the list, a name left with `left`, and proposes only the new names; `again` gives what holds, what waits (the pair's name is not
  in this file: kept for when it returns), what is gone (the right name left the list), `anew` (the names of this file whose right
  name left: asked again, each with `was`) and `fresh` (the new names alone). Its sentence counts the right names that left once
  each, however many names pointed to one, then the names to match again, then the new names; no name is counted twice. A name added
  is a name of the list from then on.
- **A grouping reads the right name, the source's own words stay (decision 9995)**: `group(kept, list)` gives what was accepted as
  today's "Group values" (`{ kind: "group", of, map, rest: "" }`), which `PORTAL.sources.derive` reads into a column of its own
  beside the source's; a name with no pair reads as it is written; never a second rule of grouping, and no cell of the source is
  written.
- **In runs**: `ready(list, kept)` makes the list ready once, for one pass over a column's values, and `some(ready, values, from,
  to)` answers a part of them, so a long column is never one task; asked in runs it gives what `propose` gives whole, a name that
  comes again in a later run included: it stands once, its rows added to the row given before.
- **Measured (24 December 2026, this container, Node)**: 250,000 rows of a source whose 12,878 names are 2,000 dealers each written
  up to seven ways, against a list of 2,000: the profile's values about 55 ms, the proposal about 170 ms. The worst case, 250,000
  names of which none is in the list, each through every step, in 25 runs of 10,000: about 3.5 s in all, a run about 130 to 270 ms
  (about 14 millionths of a second a name; a screen that wants a frame's time asks runs of 1,000). Printed by the check at every
  run, held by its counts and never by its milliseconds. **A long list is made ready in the first run that needs it, in one task**
  (the reviewer's measure: a list of 250,000 names, `ready` 0.5 s, the first run of 1,000 names 5.5 s, every later run under 90 ms):
  not mended here, for the screen's step to know.
- **Known of the one rule itself, `main`'s, for the screen's step**: `PORTAL.profile.alike` takes a name with no capital letter for
  a name with no letter, so names in a script without capitals are matched only where written exactly the same; "Ann Abel" and
  "Anna Bel" are "the same, spaces aside"; a code with a space at its end is not the code without it.
- **For the screen's step (nothing of it is built here)**: marking a source as a list and carrying `list` and the kept match with
  the record (`PG_CARRY` of `templates/ingest.js`); "Match to a list" on a column's card; the kept match as a step, its `group` kept
  through today's Group values; a name added written into the list's own rows; the part's words moved to the app's (`WORDS` of
  `templates/shell/languages.js`), the Help entry, the register's description, the script's line in
  `templates/shell.html`, and D123's press.

## The build's ways (the same for DA0 to DA10)

- **Rules first.** A step's pure rules stand in a file of their own (`templates/<name>.js`, `PORTAL.<name>`: values in, values out;
  no page, no element, no clock), checked by `tools/check-<name>.mjs` run by `tests/test_<name>.py`, written and passing before any
  screen code.
- **Grow, never a second.** One central component per thing: never a second grid, profile, list of sources, picker, undo, panel or
  window. The data build grows what exists (`docs/plan-data.md`, A1) and adds no second of any.
- **No trade named.** Nothing in the data layer is named after a trade or one company's files.
- **The Data screen is the data source's own page** (choice 1 above); its code stands after the shell and between the `/*app<*/`
  marks.
- **Bad data is marked, never blocks.**
- **Kept in this browser**, as every source is, shaped so an account can hold it later.
- **Registered**: each capability one description in `templates/register.json`, its Help entry, its words in French and Spanish;
  a row of the core table only for what also shows on dashboards or slides (the owner's rule above).

## The third surface, Data (step DA0; decision 9000, `docs/adr/9000-a-third-surface-data.md`)

- **Three surfaces.** `PORTAL.core.SURFACES` is `["slides", "dashboards", "data"]`, in that order, so a kept list of before keeps
  its order. `PORTAL.core.PAGES` gains `"data"`, the kind of page that is a data source's own page (step DA3).
  `PORTAL.core.surface("data")` answers `"data"`; everything else answers as before (`"dash"` and `"dashboards"` the dashboards,
  any other the slides).
- **A dash where a capability does not belong.** In Settings > Admin Control the columns are Capability, Dashboard, Slides, Data Factory
  (its switch's name to a screen reader "... in the Data Factory", the words said "{1} is on for the Data Factory: ready to use
  now." and "{1} is off for the Data Factory. What was made with it is kept.", the trail's line " for the Data Factory"). A
  row whose state on data is `none` shows a dash with the title "It does not belong here.", never a switch.
- **Only the rows that belong to data carry a `data` state.** In `templates/register.json` a row of the list `core` names `data`
  only when it has a place there; a row that names none has none there, which is what `cleanRow` answers. So a row added by another
  round without the key is right by itself, and the shared file takes small additions only.
- **"Later" until its step.** A row whose data state is `later:<step>` shows the word "Later" with the title "Not built here yet: it
  comes in a later step."; its switch starts to work when that step makes the state `on`, because a switch is shown only where it
  works (`.claude/rules/everywhere.md`). From DA0 the five rows named by the owner are `later:DA3`.
- **"Not on all".** The filter that read "Not on both" reads "Not on all" (its id `adm-f-diff` stays). Dashboard and Slides are
  compared as before; Data counts only for a row that has a place in the Data column (its state there is not `none`), so a dash
  never makes a row "not on all". A row whose Data says "Later" is not on data yet, so it is listed while it stands on the other
  two.
- **The three cleaners together.** The kept switches (`admin`: `{ "<row id>": ["slides" | "dashboards" | "data", ...] }`, the
  surfaces a row is switched off on, or for a row that starts off there, moved from where it starts) are cleaned by one rule written
  three times: `PORTAL.core.clean` (`templates/core.js`), `admin` in `engine/company.py` (`ADMIN_SURFACES`) and the store's in
  `functions/api/store.js`. They are changed together; `tests/test_core.py` compares the first two and reads the third,
  `tools/check-store.mjs` runs the third. A kept value of before reads the same.
- **The guards.** The guard "every row of Admin Control is a working switch on both surfaces" (observation 275:
  `tests/test_core_engine.py` rules (a) and (f), `tools/check-core.mjs` part 7) stays the rule of Dashboard and Slides: on data a row
  may have no place, and no entry of `tests/core_engine_allowed.json` is made for the Data column (an entry is the owner's word for
  a `none` on Dashboard or Slides). The third surface has its own rule in the guard, (g) (`rule_g`), on the owner's word of 20
  December 2026: on data a row may be `none`, `later:DA<n>` or `on`; an `offAt` may name `data` only where the row is `on` there;
  a row that is `on` there is asked there (`WHERE` knows `"data"`), from the first row that is. `tools/check-core.mjs`, block "the
  third surface, Data", holds the rules: every row a state on each of the
  three once cleaned, exactly the named rows not `none` on data, a kept switch that names `data` kept, `set`, `off`, `allowed`,
  `can` and `differs` on the third surface, a row with `offAt: ["data"]` starting off there.
- **What the other areas' rule files say.** `.claude/rules/everywhere.md` and `.claude/rules/ui.md` still say "a Dashboard and a
  Slides switch" and "Not on both" in the words of their day; the third column and "Not on all" are this area's rule and win.

## The names taken

- The steps are **DA0 to DA10**. A source's kept list of cleaning steps is `prep` (`templates/prep.js`, `PORTAL.prep`, step DA4);
  the data's rules are `PORTAL.datarules` (steps DA5, DA6, DA9, DA10). Never `recipes`: "When … then" and recipes are the slides'
  interactions (`PORTAL.recipes`).
- **Decisions 9000 to 9199** are held for the data build (`docs/adr/index.md`, checked unused on 20 December 2026).

## A presentation's own source (step OP1, second part, 24 December 2026; decision 5981)
- **What it is**: the figures of the charts of a presentation file, one source for the presentation, a tab a chart, made by `tbFigs` (`shell/documents.js`) through the same maker as a file of several sheets (`tbMake`). Its owner entry carries `deck`, the presentation's id; nothing else says whose it is.
- **In no list**: it is the presentation's, not one of a person's data sources. `PORTAL.sources.tabs.deck(list, id)` says whose a source is, `tabs.apart(list)` the sources that stand by themselves, `tabs.decked(list, id, deck)` hands one on. The list Data sources and its counts, the sweep, the offers to link, the formula's other sources, Add a chart's sources, the themes' samples and the shared copy ask `apart`, never the mark. A new list asks it too.
- **Its figures are edited from the chart**: Edit the figures on the slide, as for any chart with its own figures.
- **How long it lives**: with the presentation in Recently deleted it waits there; brought back, its charts are alive. When a presentation is deleted for good, or a slide with a chart is, `tbFigsGone` asks which slides still draw on it: one of another presentation (a slide copied there) and the source becomes that presentation's; none and its records are taken away.
- **The reader is told what the columns are**: `PORTAL.ingest` takes the kind `word` (names by their own words: "2024", "Q1", "1-2" stay the names they are, a day stays a day), so that a file's names are never read as figures.
- **Checks**: `tools/check-srctabs.mjs`; the walk's block "OP1", part 6.

## The reader stays where they went while a source was being kept (step R-Behind, 27 December 2026, point F535; decision 10246)
- **The brief**: "a slide's chart, a table linked to the source and a living block, on the open slide and in the strip's small pictures, take the new figures when the keeping has ended, without a reload and without a press; so do the show if it runs, and a second
  tab." On `main` a reader who pressed Replace the existing data and went on to a slide was taken off it, back to the source's page, the moment the keeping ended, the show with it.
- **One rule**: every act of a source's windows says where it was asked (`pgThence(id, first)`, `pgAgain(id, from)`; `choice` hands it on). Whoever stands elsewhere as it ends stays there, and what shows is drawn again (`pgDrawn`): a page or a slide by its own redraw, also
  while it is presented, at the step it is at; a slide's editing screen by `api.figures` (`templates/editor/head.js`): the stage, the strip, the panel, and a table linked to the source filled again as when the slide is opened (said, one step of Undo). What is being typed or
  dragged is let go first. A column's kinds changed, and their Undo (`pgKindsPut`), the line of names pressed (`pgNamesAt`), a kept look, an earlier version and a watched folder's file ask the same (`wtAgain`: until then a slide presented or edited waited until it was shown again).
- **While it is being kept the old figure stands**, on a slide as on a dashboard. A second tab that reads follows at once; one that presents or edits says so and waits, as before (step MN1, the point F144).
- **A dashboard being edited takes them too, and stands right after Done** (the review of the step: 200 stayed for 2,000, also after Done and in the page downloaded then; and a watched folder's file said 2,000 while it was edited and 200 again after Done). Other
  figures mean another engine, and the editing screen held on to the one before: it drew the old figures over the new, and would have kept its old tiles. One rule for every way: the dashboard's view asks its editing screen before it draws (`draw` in `views/sheet.js`,
  `api.draws`; `dashDraws` in `editor/dash.js`), never round it. **It is drawn once no hand holds anything of it**: words typed, a field (a title half typed), a drag, an open menu or list; the engine in hand answers until then (`stays`). What still waits is drawn as the
  screen shuts, so Done never leaves the old figure. **The new engine takes over what the person has done** (`over`, `took`, `widgets/hand.js`): the tiles as they stand, kept or refused by the browser, the tile chosen, the step being built, the table or text in hand and the
  one line of Undo. What the data itself brings (a tile for a new column) lies under every step of that line, by the rule a kept arrangement is read by (`tidy`), so Undo takes back the person's own work alone. A new value that belongs to the hand is added to `over` and `took`.
- **The hand is let go when the person lets go, never because something says so for them** (the second review of the step: a tile held in a drag as the figures came; after the drop 200 stood for 2,000, Undo was off and Delete did nothing until Done). The app's one drag sends
  a `pointercancel` of its own as it begins, so that whatever waited on the press lets go, and the screen took it for the lift. One rule, `handMade` (`templates/editor/dash.js`; `E.grip`), hears what is really down, on a dashboard's editing screen and on a slide's (there a field dragged
  in the panel was lost and its copy stayed on the screen, and a drag in the list of everything was lost): a button of the mouse until it is lifted, a finger until its touch ends, also where the browser took its pointer to scroll or the thing touched has left the page; a link or
  words the browser itself drags until that drag has ended; a drag ended by Escape or by leaving the window until the lift, and where the page is never told of that lift until the next move with no button held. Then the new figures come, within a third of a second, over what was
  dropped, sized or deleted, one step of Undo each. A new way of holding something needs nothing: it is asked of the pointer, never of the gesture; whatever sends an event of its own names no pointer.
- **A slide's small drawing follows too, wherever it stands** (the strip read and edited, the presentation's page, the home): `mini` (`templates/canvas/renderer.js`) remembered a drawing by the slide's own values alone, so a living block, a shape that fills to a figure and a figure in
  words kept their first figures there until a reload, while the slide itself was right. It is remembered by how the sources of those figures are kept as well, `PORTAL.shell.pages.asKept` (`pgAsKept` in `shell/documents.js`): the mark the store gave the writing of their rows and a print of
  what else their figures and names come from, never a row read. While nothing of them changed it is the same drawing, never one made again. A live chart there has its own memory (`slSmall`) and a linked table comes with its cells as they are now (`farStill`): both followed already. A new
  thing a source's figures or names come from goes into `pgAsKept` in the same step. So the Kind chosen for a column of one's own and a per cent made of it (`look.tot`, `look.per`, step R-Total-2) stand in it.
- **Checked**: the press of F535 ("keeps late", "watched", "lands", "holds" and "lets go" of `tools/points.js`: a small source kept as slowly as a large one, a watched folder on autopilot, a file kept in the middle of a drag); `tools/check-behind.mjs`, parts 3 to 5 (what it waits for, each way a hand holds and lets go, how a source is kept).
