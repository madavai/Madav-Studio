# DA: the data build, step by step (the group brief)

Written 20 December 2026 by the session that planned the data capability with the owner (`session_01R7sWUKLq5TMwg2FWK84E5x`), for the
**separate Claude account that builds it**. Read with `docs/handoff-data.md` (where things stand, the owner's answers) and
`docs/plan-data.md` Part A (what exists, the review's findings, how every capability connects). The mock of every screen is
`docs/briefs/mocks/data-journey.html` (17 moments; open it in a browser, switch light and dark at its top; the owner's copy on the first account: https://claude.ai/artifact/Y7ziXr3ShbvWm8JbRTMrnc). **Nothing is built.**
This file is the coordinator's group brief: before a step's session starts, its coordinator may copy the step's part into
`docs/briefs/DA<n>.md` with anything learned since, as every other step of the app does (`docs/briefs/README.md`).

## The owner's answers that shape every step (20 December 2026, selectable prompts)

1. **The Data screen is the data source's own page** (route `#data-<id>`), opened from its dashboard's tools, from Your data sources
   and from a Data tile on the home. Never tabs inside a dashboard: a dashboard's title row keeps its own tabs of tiles.
2. **Admin Control gets a third column, Data; "not all capabilities may be relevant for data"**: a row that does not belong to data
   shows a dash there (the table's state `none`), never a switch. Which rows have a Data switch is confirmed with the owner in DA0.
3. **The build starts now, in parallel, on its own branch, on the separate account** ("I would like to start this capability in
   parallel now in your own branch in a separate account"). It still waits for the owner's "start building" in that session.
4. **Build on, stop on review**: each step is merged when its checks pass and the next starts at once, until the owner says "I want a
   review" (the mode of observation 22).
5. Earlier and still standing (observations 59 and 99, 12 and 13 December): from files or hand-kept, asked once; profile, clean,
   validate, map, relate and business rules first; pages from files are data sources; kept in this browser, shaped for an account;
   rules first, the assistant later, no model; bad data is marked, never blocks; friendly, never "just a screen of cells"; on screen it
   is called a **data source**; the data layer names no trade and is shaped for things with IDs, a parent column, metrics apart from a
   dashboard and plan beside actual; no project, sales or people capability is built.

## Data Factory: the name, and one place for each thing (the owner, 20 December 2026; binding for every step)

The owner: "I want to make sure that we are not duplicating the same topic in related data, dashboard, and data source. I would like
to call this Data Factory. This capability, like we call slide presentation and dashboards, this one will be called Data Factory. I
want to make sure we are not duplicating the same thing in Data Factory and dashboards." And: "A user can create a dashboard by
uploading a file, so that file becomes a data source, or a user can load raw data into a data source. A dashboard can be created out
of that raw data source, so it's a two-way engine."

1. **The name**: the place is **Data Factory** wherever it is named on screen (the home's kinds, the phone's tab bar, Admin
   Control's third column, Help); one thing in it is **a data source**. Ids in code stay `data`. Where this brief or the mock says
   the kind "Data" or the column "Data", read Data Factory.
2. **The acts on data live in the Data Factory only**: Newer file, Folder, Drive, Column kinds, Add a column, Link with another
   file and Edit the figures stand on the data source's page, once. **A dashboard only reads**: one button, "Open in Data Factory",
   and the name of the file its figures come from. They move in DA3 with their windows as they are; DA4 and DA9 grow them there.
3. **One list**: the window Your data sources becomes the Data Factory on the home; the New menu's line opens it; what its line
   does is on each tile and its page. Where this brief says "Your data sources' line gains ...", read the tile and the page.
4. **Facts and checks are shown in the Data Factory only**: About this data on a dashboard stays exactly as it is today (no new
   facts), reads the same rules, and gains the link "Open in Data Factory" (DA3); the mark on a chart leads there (DA5).
5. **A two-way engine**: a dashboard made from a file makes the file a data source; a data source can feed a new dashboard (and
   several, and slides). One Bring in window serves both.

## What NV1 changed (merged 20 December 2026, #458): the ground the build stands on

- **The app lists no built-in page and carries no company's data.** Every browser gets Brenvo (the fictional electric-bicycle maker)
  as its example: twelve dashboards and an annual review, every dashboard **a page from a file** (`page:<id>`) plus a budget
  (`sample/brenvo/example.json.gz`, added once per browser by `templates/shell/example.js`). So **every dashboard a person has is a
  data source of the kind this build grows**; the data capability covers the whole app.
- **Test data for the data build**: Brenvo's own files, `sample/brenvo/files/` (sales-orders.xlsx 93,781 rows, service-tickets.xlsx
  38,698, people.xlsx and people-by-month.xlsx, production.xlsx, supplier-deliveries.xlsx, marketing.xlsx, finance.xlsx), and the raw
  files of `tools/make-raw.py` and `tests/messy.py`. Never a real company's file.
- **Checks walk the test company's page**, `.test/index.html` (`python3 -m engine build --test`, `tools/testpage.js`; the made-up test
  company Orveno in `data/`); `tools/check-block.js` opens it by default. A data block brings a Brenvo file in through the page's own
  Bring in, as a person does. The app's own page (`site/index.html`) is checked for the example's block only.
- The portal's own readers with Python twins (chargeback, roster, plan, CHRs, tickets, budget) stay for the test company and a company
  that lists such pages; the data build touches them only for the profile and the quality mark (DA1, DA5).

## How every step is built (the same for DA0 to DA10)

- **Rules first** (the app's way since section 17, observation 108's practice): the step's pure rules in a file of their own
  (`templates/<name>.js`, `PORTAL.<name>`: values in, values out; no page, no element, no clock), checked by `tools/check-<name>.mjs`
  run by `tests/test_<name>.py`, written and passing before any screen code; then the screen code in the shell's or the view's parts.
- **One central component per thing**; never a second grid, profile, list of sources, picker, undo, panel or window. The guards that
  fail a step otherwise: `tests/test_core_engine.py` (a component in two files, a second reader of a table, a picker outside
  `bringin.js`, an Undo stack of its own), `tools/check-bringin.mjs`, `tools/check-core.mjs`, `tools/check-register.mjs`,
  `tests/test_rules.py`, `tests/test_names.py`, `tests/test_oldnames.py`, `python3 tools/tokens.py --check`.
- **Admin Control only for what is shared (the owner's rule, 20 December 2026; it replaces every "Core:" line that named a data
  row, and the mock's group "Work on data")**: "These are data core capabilities. We don't need to have them as part of the admin
  control. The thumb rule to have an admin control is: if something we develop can be reused in other capabilities, then it should be
  developed as one single engine rather than a dedicated engine for each capability. If it's a single engine, then we will have it in
  admin control, but some of the topics are very, very core to data capabilities, which may not be of any usage to slides or
  dashboards. No need to add them in admin control." Confirmed as read so: of the data build only **the mark on a chart where data
  is short** (DA5: Dashboard on, Slides a switch that starts off, a dash on Data) and **"Where this comes from" on a chart** (DA9)
  get a row. Profile, the cleaning steps, checks, business rules, hand-kept tables, master lists and links get **no row and no
  switch**; About this data stays always there. The Data column stays for the five shared rows the owner chose (`chart`, `up`,
  `fold`, `drive`, `collect`).
- **Its Help and its words**: its Help entry in `templates/help/manual.json` (`node tools/check-help.mjs`, `node
  tools/make-guide.mjs --check`), its words in French and Spanish (`WORDS` in `templates/shell/languages.js`); a description in
  `templates/register.json`'s `caps` only for a capability that has a row.
- **Its rules written into the area `data`** (made in DA0): the full text in `docs/reference/data.md` in the owner's words, one line
  in `.claude/rules/data.md` or, for the list Data sources and a data source's own page, `.claude/rules/data-page.md`; never into `CLAUDE.md`. The KPI engine's rule file is full (199 of 200 lines).
- **Its decisions numbered in the data build's block** (held in DA0, `docs/adr/index.md`), written in the step's status in
  `docs/plan-data.md` Part A and, for one that shapes the app, a page in `docs/adr/`.
- **Its checks** (the skill `check-step`): the unit tests, `tools/tokens.py --check`, the step's own Node check, **its own walkthrough
  block** (named after the step, in `tools/check-served.js`, run with `node tools/check-block.js "<block name>"`), and the blocks of the
  shared files it touched (named per step below); screenshots in light and dark and at 390 px; then the skill `merge-and-report`.
- **The page's size is tight**: the data page's code stands after the shell (decision 4500's way: deferred, like the Help) and between
  the `/*app<*/` marks (not in a downloaded file). Not for a viewer.
- **The house theme exactly**: the rail `.seg`, the one field, `.mn` menus, `.hd`/`.cd` heads and cards, `PORTAL.win.full` on a large
  window, `PORTAL.sidePane`, `PORTAL.phoneSheet`, `PORTAL.divider`, corners 9 and 6, `--ctl-h`, no round ends, no capitals, deletes in
  `--bad`. The mock is drawn with these.

## Working beside the slides round (the other account; its sessions cannot be messaged from here)

- **Before each step**: `git fetch origin main`; read `docs/handoff.md`'s head, `docs/plan-restructure.md` part 3 and the open pull
  requests (`gh api repos/DTCKit/DTCKit/pulls`): what moved, which files a running step fences. Merge main before the first commit.
- **Before each merge**: merge main again; `git merge-tree` against main; **merge only when no open pull request of the slides round
  touches the same files**; after the merge, wait for Cloudflare's production deploy as `docs/handoff.md` says. Write in
  `docs/handoff-data.md` ("Steps built") what the step changed in shared files, so the slides round reads it.
- **Shared files a data step may touch, by small additions only**: `templates/shell/documents.js` (`srcOpen`, `pg*`),
  `templates/views/lib/widgets/reading.js`, `templates/views/lib/widgets/heads.js`, `templates/views/sheet.js`, `templates/ingest.js`, `templates/views/home.js`,
  `templates/shell/bar.js`, `templates/bringin.js`, `templates/core.js`, `templates/register.json`, `templates/help/manual.json`,
  `templates/shell/languages.js`, `templates/shell.html`, `templates/shell/parts.txt`, `engine/company.py`,
  `functions/api/store.js`, `templates/workspace.js`. **Never changed**: `templates/canvas/`, `templates/editor/`,
  `templates/present/`, `templates/deckfile.js`, `templates/brand.js`.
- Observations 393, 395, 396 (the ways of bringing in inside a screen; one drop engine) are chosen, not built: whoever builds first, the
  other follows `PORTAL.bringin` as it then stands.

## How a worker works with the coordinator (the owner, 20 December 2026)

The owner: "act as a coordinator, and break your plans into multiple steps. Each step will be developed by one worker session, which
you will monitor, review, and merge ... I will interact with you, and you will manage the worker sessions." And: "there are other
sessions working on the same repo, so work on your own branch and make sure to manage the conflict while merging to main."

- **One worker session a step**, started by the coordinator from `main` on a branch of its own, `claude/da-<step>` (lower case:
  `claude/da-da1`). Its brief is `docs/briefs/DA<n>.md`, in `main` before it starts; with this file, `docs/plan-data.md` Part A and
  `docs/handoff-data.md` it needs nothing else. The coordinator chooses each worker's model (the owner, 21 December 2026: Opus where the build is simple, to save Fable credits; before: "Fable for every step").
- **The worker**: merges `main` before its first commit and again before it reports; builds rules first; runs the step's checks (the
  skill `check-step`, never the full walk); commits with `site/` built; pushes only its own branch; opens **a draft pull request into
  `main`** and marks it ready when the checks pass; **never merges**, never publishes an artifact, never speaks to the owner (a
  choice that is the owner's goes to the coordinator as a question, with the recommended answer first, and the worker carries on
  with what does not depend on it); **reports to the coordinator** with `send_message` (the session id in its opening message):
  what was built and what the owner can try and where, the checks run with their counts, what was changed in shared files, the
  decisions taken (numbers of the block 9000 to 9199), the limits, and what failed on `main` before it and was left.
- **The coordinator**: reads the pull request's diff, merges `main` into a copy, builds fresh (equal to the committed `site/`), runs
  the unit tests, the token check, the step's Node checks and its walkthrough blocks itself, looks at the screens, tests the merge
  against `main` and the open pull requests of the other sessions (`git merge-tree`; a pull request of another session that touches
  the same files merges first or the step waits), squash-merges, publishes the data build's preview, writes the step into
  `docs/handoff-data.md`, archives the worker, reports to the owner in plain words, and starts the next step at once.
- **After a compaction** (the owner, 20 December 2026: "every time a session compact is done, before doing anything, session agents
  will run through these documents"): a worker and the coordinator alike do the steps of `.claude/after-compact.md` first (the app
  hands them over by itself): read the brief and the handoff again, check the branch and the pull request, write a few lines of where
  things stand, then carry on.
- **A fix after a merge is a new worker** (the owner's wish of 15 December: "When the worker is finished, close worker sessions").

## The steps

Sizes: S a short session, M a day's session, L a long one. **No worker session runs long** (the owner, 20 December 2026: "I don't
want worker sessions to be very, very long"): the coordinator cuts every M and L step into parts (DA1a, DA1b ...), each a short
session with something the owner can look at, each its own brief, pull request and merge; the cut of each step is in
`docs/handoff-data.md`. Model: chosen a step by the coordinator since 21 December 2026 (Opus where the build is simple, Fable where it is not).

### DA0. Ground work (nothing changes in the app). S, Opus.
- **Asks the owner first** (selectable prompts): which of today's core rows get a Data switch (proposed: Chart, Upload a file,
  Connect a folder, Connect a drive, Collect; every other row a dash), whether Checks' mark starts on on slides (proposed: on
  dashboards on, slides off, as a chart's head starts), the model for DA2, DA3, DA4 and DA6.
- **Writes**: the area `data` (`.claude/rules/data.md` with its `paths:`, `docs/reference/data.md`, a row of `CLAUDE.md`'s table);
  a block of decision numbers held for the data build (proposed 9000 to 9199, one row of `docs/adr/index.md`'s "Blocks of numbers
  held"; checked unused first); the brief of DA1.
- **The third surface, Data, in the core engine** (a code change, small and its own commit, so DA0 is the one step of nothing visible
  but this): `templates/core.js` (`SURFACES` gains `data`, `surface(where)` answers `data` for the data page, `PAGES` gains `data`),
  the three cleaners of the switches changed together (`PORTAL.core.clean`, `admin` in `engine/company.py`, the store's in
  `functions/api/store.js`), every row of `register.json`'s `core` given its `data` state (`none` but the rows the owner named),
  `templates/shell/admin.js` draws the third column (a dash for `none`, "Later" for `later:<step>`), the filter "Not on both" reads
  "Not on all"; `tools/check-core.mjs` and the Admin Control walkthrough block brought up to three surfaces.
- **Done when**: Admin Control shows Dashboard, Slides and Data; every existing switch works as before; the guards pass.

### DA1. One profile of a table. M, Opus. (Mock moments 3, 5.)
- **The owner sees**: About this data's Quality and Dictionary and Bring your figures' column lines say the same facts, with more of
  them (empty, distinct, smallest, largest, average, the commonest with their share, a pattern such as "SO-000000").
- **Rules first**: `templates/profile.js`, `PORTAL.profile`: `of(table)` -> a column's facts, `quality(table)` -> today's findings
  (a grouping not given, a figure below zero or of zero, a month missing or thin, lines twice), word for word what `quality()` and
  `dictOf()` in `views/lib/widgets/reading.js` find today, then more. `tools/check-profile.mjs`, `tests/test_profile.py`.
- **Grows**: `reading.js`'s `quality` and `dictOf` ask it (no second reader of a table); Bring your figures' column lines
  (`brOpen` in `shell/documents.js`) show its one fact per column; the register's `suggest(shape)` takes the profile's shape.
- **Core**: no row (the owner's rule above); About this data stays always there.
- **Blocks to rerun**: "Bring your figures", the About this data block, "Your data sources".

### DA2. One grid. L, Fable/Opus high. (Mock moments 4, 10.)
- **The owner sees**: the lines window and Edit the figures scroll a whole file (93,781 rows of Sales); a search, a sort by a heading,
  a filter per column; Edit the figures and Bring your figures' "Type in" look the same as today.
- **Rules first**: `templates/grid.js`, `PORTAL.grid(host, desc)`: one grid from a description (columns with their kinds, a row source
  of n rows read by index, read or edit mode), drawn only where it shows (a window of rows, fixed row height), keys as today's
  `gridWith` (Enter, arrows, Tab, paste from a spreadsheet, + Row, + Column), a column's head with its kind icon and a slot for a
  health band (DA5), a chosen column or cell said to the place. Its pure part (what rows show for a scroll, a sort, a filter, a paste
  into a range) checked by `tools/check-grid.mjs`.
- **Grows, and deletes the copies**: `PORTAL.gridWith` (`views/lib/widgets/model.js`), `openLines` (`reading.js`), `openFigures`
  (`window.js`) and Bring your figures' grid draw through `PORTAL.grid`; their own cell code goes (the guard: one component).
- **Blocks to rerun**: every block that opens the lines window or Edit the figures (find them with `grep -n "wg-lines\|Edit the
  figures" tools/check-served.js`), "Bring your figures".

### DA3. A data source as a document, and its own page. L, Fable/Opus high. (Mock moments 1, 2, 4, 15, 17.)
- **The owner sees**: the home's kinds rail gains Data and a data source is a tile (rows, file, watching, used on, how ready); New
  gains New data source (one screen, every way in one row); the data source's page `#data-<id>` (the top bar's row with its title, the
  file and its folder under it, its tools as icons, the grid, the side pane with the source's cards or a column's card, Used on); the
  dashboard's "N records" button opens it; Your data sources' line gains Open the data; the phone's tab bar gains Data.
- **Rules first**: `PORTAL.sources` grown (`templates/sources.js`): `record(id)` the data source as values (today's `page:<id>` record
  with its new keys named, nothing renamed), `kind` of a document, the page's route; `tools/check-sources.mjs` grown.
- **Grows**: `documents()` (`shell/documents.js`) gives the kind `data`, the home's `KIND_IC`, `KIND_NAME`, `DV.kind`, `kindChip`,
  the phone's tab bar (`shell/bar.js`), `docKey()`; a new view `templates/views/data.js` with its route in `ROUTES`/`VIEWS`, its
  styles as a new block, its parts in `shell.html` after the shell; `PORTAL.bringin`'s `MAKES` gains `source` (today's `data` means "a
  newer file"); `srcOpen`'s line; `views/sheet.js`'s tools; the "N records" button (`#wg-lines`, `lineRow` in `views/lib/widgets/heads.js`) opens the data page where the page draws on a data source (the lines window stays where it does not); the side pane's cards by `PORTAL.panel.build`; Undo by
  `PORTAL.history.make()`; the workspace carries nothing new yet (the record is today's).
- **A source and its dashboard**: every page from a file is a data source with the dashboard drawn from it, nothing carried; New data
  source makes the source alone; "Make a dashboard" from its page makes one (today's `pgBlank` / `kpiHost.auto`).
- **Core**: the shared rows `up`, `fold`, `drive` turn `on` on Data (and `chart`, `collect` where this step builds them there); the page itself is no switch.
- **Blocks to rerun**: "Your documents", "The workspace", "Your data sources…", "Bring your figures", "One experience for every
  presentation" (the home), the phone's blocks of the home.

### DA4. Steps: clean and shape, kept and replayed. L (DA4a, DA4b), Fable/Opus high. (Mock moment 6.)
- **The owner sees**: the left side's Steps: what the app did by itself (read only), then the person's own; Add a step's gallery
  (Trim spaces, Change case, Replace values, Split, Merge, Fill down, Change kind, Group values, In bands, A formula, Remove duplicates,
  Leave rows out, Headings from a row); a step chosen shows its preview in the grid (the cells it changes lit, the count); switch a
  step off, remove it, Undo; a newer file (Upload, the folder, the drive) runs the same steps and says so.
- **Rules first**: `templates/prep.js`, `PORTAL.prep`: `kinds` (each step a description: `{ do, col, ... }`), `clean(steps)`,
  `run(steps, table)` -> the table and what each step changed (counts, cells), `from(record)` reads today's `calc` and `kinds` as steps
  (nothing lost: Add a column and Column kinds write steps from now on). `tools/check-prep.mjs`: every kind on Brenvo's files and the
  untidy files of `tests/messy.py`; the same steps on the same file always give the same table.
- **Grows**: the record's `prep` (the list), added to `PG_CARRY` (`templates/ingest.js`), so a newer file, Back up, the workspace and
  the person's own object (`shell/mine.js`) carry it; `derive` in `views/sheet.js` asks `PORTAL.prep.run`; `IN.page.align` keeps the
  steps when a column is gone and says which; Column kinds (`pgKinds`) and Add a column (`pgColumn`) stay as ways in and write steps.
- **Core**: no row (the owner's rule above).
- **Limits**: 12 columns of one's own becomes the steps' own limit (proposed 40 steps, said in words).
- **Blocks to rerun**: "Bring your figures", "A page from a file is kept up", the watched folder's (U12) and the drive's (U13) blocks.

### DA5. Checks, the health and the mark. L, Opus. (Mock moments 4, 7, 8.)
- **The owner sees**: Checks (given, unique, in a list, between, a pattern, a date) proposed from the profile; the issues with "Show
  them" (the grid filtered); the Health ring; the health on the home's tile and in Your data sources; on a dashboard's or a slide's
  chart drawn from the source, a quiet mark that says how much of its data is short, its click the issues and "Open the data"; Needs
  attention's "In the data". Bad data is marked, never blocks.
- **Rules first**: `templates/datarules.js`, `PORTAL.datarules`: `check(table, checks)` -> the issues, `propose(profile)`,
  `health(issues)`. `tools/check-datarules.mjs`.
- **Grows**: `PORTAL.notice` (`moods`, `lay`: the mark is a mood, never a badge of its own), `attention()` (`reading.js`), About
  this data's Quality reads the issues, `PORTAL.ledger.twice`, the record's `checks`, `PG_CARRY`.
- **Core**: one row, the mark on a chart (id `datamark`): Dashboard on, Slides a working switch that starts off (`offAt`, the owner's answer of 20 December), a dash on Data. The checks themselves have no row.
- **Blocks to rerun**: "Needs attention", "Charts on a slide stay live", a dashboard's chart blocks that use notices.

### DA6. Business rules. L, Fable/Opus high. (Mock moment 9.)
- **The owner sees**: a rule as a sentence of chosen words, across columns and across data sources ("When Revenue is over 10,000 and
  Country is France, then mark Needs approval"; "When Dealer is not in Dealers · Name, then put in group Unknown dealer"); tried on the
  data before it is kept; three outcomes: mark, set a value, put in a group; a rule's result is a column of its own, usable as a
  filter, a grouping and a colour on any chart; rules run after the steps, in their order.
- **Rules first**: `PORTAL.datarules.judge(table, rules, others)`: the tree of conditions as values, `tools/check-datarules.mjs`
  grown. **Not `PORTAL.recipes`** (the slides' When … then): the same sentence machinery only.
- **Grows**: the register's sentence (`PORTAL.register.sentence`, `choices`) and the phrase reader (`PORTAL.phrase`) for reading and
  writing a rule as words; the panel's cards; the record's `rules`, `PG_CARRY`.
- **Core**: no row.

### DA7. A hand-kept table. L, Opus. (Mock moment 10.)
- **The owner sees**: New data source's "Type in" makes a hand-kept source: typed columns (text, number, money, date, from a list),
  the grid in edit mode, a form to add a row, the history of changes.
- **Rules first**: `PORTAL.prep`'s typed columns and their checks (a value that does not fit its type is refused in words).
- **Grows**: the grid's edit mode (DA2), `typed` on the record, Edit the figures' limit of 59 rows by 12 columns raised (`pgCells`,
  `pgRetype`); DM3's rule for what is kept of pasted sources applies unchanged.
- **Core**: no row.

### DA8. Master lists and matching. L, Opus. (Mock moment 11.)
- **The owner sees**: a data source marked as a master list; "Match to a list" on a column: each name found beside the name it most
  likely is, and why; accepted, a step; what has no match is said, with "Add it to the list".
- **Rules first**: `templates/match.js`, `PORTAL.match`: `alike(a, b)` by fixed rules (case, spaces, accents, a company form, the
  same words in another order, one letter apart), `propose(values, list)`. `tools/check-match.mjs` on Brenvo's dealers and people.
- **Grows**: a match is kept as today's "Group values" (`calc` kind `group`: `{ of, map, rest }`, now a step of DA4), so every
  dashboard's grouping reads the matched names with no new rule; the record's `list: 1`.
- **Core**: no row.

### DA9. Things, IDs, parents, links and where a chart comes from. L, Opus. (Mock moments 3, 12, 13.)
- **The owner sees**: a column marked as the ID of a thing (the "#ID" kind on the rail); a parent column; How your data sources meet
  (links, meanings, metrics); links proposed with how much matched, Link grown to several columns and a report; plan beside actual;
  a named measure kept per source, so a metric is a description apart from any dashboard; on any chart, "Where this comes from".
- **Rules first**: `PORTAL.datarules.mean`, `relate`: meanings from the register's data words (measure, month, grouping, countries,
  target, budget, people), links proposed by overlap.
- **Grows**: `pgLink`, `links`, `linked` (`views/sheet.js`), `IN.budgetMeet`, `kpiHost.joinOn`, `portal.measures`,
  `PORTAL.sources.of`, a chart's corner and its three dots (`PORTAL.farCorner`, `PORTAL.chead.dots`).
- **Core**: one row, `lineage` ("Where this comes from" on a chart): Dashboard on, Slides on, a dash on Data. Links and meanings have no row.

### DA10. What the app notices, and the close. M, Opus. (Mock moment 14.)
- **The owner sees**: after a newer file, what changed since the last (rows new, columns new or gone, a value never seen, an
  outlier, a likely duplicate, a link that could be made), each with its way to act; in Needs attention and on the data page.
- **Rules first**: `PORTAL.datarules.diff(before, after)`.
- **The close**: the full walk (skill `full-walk`) on the test page and the published copy; Back up, the workspace, a file of the
  whole portal carry every new value; French, Spanish; a phone; the backlog reviewed with the owner.

## What the owner reviews at the end of each step (said in the step's report)

What is visible and where to try it (the preview artifact of the data build's own; never the slides round's), what was checked, the
limits, the decisions taken with the recommended option, and the next step as a selectable prompt.
