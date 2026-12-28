# DA4i: Copy a data source (the worker's brief)

Written 22 December 2026 by the data build's third coordinator (`session_01AxkzwYqAvZUTbuVSdqqAjA`). The owner's new
requirement of 22 December (D-17 in `docs/handoff-data.md`: read D-17 and D-18 whole, first). Read `CLAUDE.md`, the rule files
`.claude/rules/data.md`, `data-page.md`, `workspace.md`, `ui.md`, `everywhere.md`, `checks.md`, `docs/briefs/DA.md` ("How a
worker works with the coordinator"), and the sections of DA3b1, DA3d1, DA3p2a, DA3p2b and DA4a2 under "Steps built".
Decisions 9172 to 9179 (`docs/adr/index.md`: extend the data build's line). Runs on Opus 5.5 at high effort.

## The owner's words this step carries out

- 22 December 2026 (D-17): "there should be a capability where users should be able to copy an existing data source and
  then modify it."
- What a copy of a file's source is: **"Your choice at copy time"**: "A free sheet" (every cell the reader's, formulas
  anywhere; offered only up to the sheet's limit, 5,000 rows by 200 columns) or "Another file source" (any size).
- Does a copy take the original's newer files: **"Stands on its own"**: a snapshot; the original's newer files, folder and
  drive never touch it; it can be given a file of its own later.

## What the owner will see (say it so in your report; look at each in light, dark and at 390 px)

1. **Copy… on a data source's page**: an icon tile `#ds-copy` among the page's tools (after Download; the house's icon
   button, its words on hover), on every source of the reader's own (a file's, typed, pasted; in use or not); not on a
   source of the portal's own (`#data-k-…`) in this step.
2. **Copy… in the tile's three dots** under Data sources on the home (`PORTAL.sources.menu`: Open, Copy…, Bring back,
   Remove). DA3b1's rule "nothing else" in that menu is changed by the owner's word here: write it so in the rule files.
3. **A copy of a typed or pasted source is made at once**: no question; the reader lands on the copy's page, which says
   once "A copy of <name>. It stands on its own: nothing that changes <name> changes it."
4. **A copy of a file's source asks once**, in the house's window with the one rail (two choices, `.seg`), each with one
   line of what it means: **"A free sheet"** ("Every cell is yours to change, with formulas anywhere.") and **"Another file
   source"** ("Keeps the file's columns as they are read; a newer file can be loaded into it later."); past the sheet's
   limit "A free sheet" stays in its place, greyed, with its reason ("A sheet holds up to 5,000 rows and 200 columns; this
   has N rows."). The button reads "Make the copy".
5. **The copy** is a data source by itself (`alone: true`, DA3d1), named by the one naming rule (`PORTAL.sources.titled`:
   "<name> copy", then "<name> copy 2"), under Your figures; its own columns, renames, kinds and links come along; **its
   dashboards do not**; it watches no folder and no drive; it counts in the 50 (`pgFull`: with no room the window says
   "This browser keeps up to 50 sources in use. Remove one in Data sources first." and makes nothing).

## What to build, rules first

1. **One pure rule, `PORTAL.sources.copy(record, as, o)`** (`templates/sources.js`): values in, the new record out, nothing
   shared with the original (no list or object the two both hold). `as: "file"`: the record whole (`rows`, `cols`, `dims`,
   `sums`, `avg`, `labels`, `month`, `kinds`, `calc`, `links`, `names`, `typed`, `sheet` where they are), `source` kept but
   for what ties it to the original's file arriving again (read `templates/watch.js` and `drive.js`: the watch is kept under
   the page's id in `portal.watch`, so a new id has none: check and say). `as: "sheet"`: the cells as the page shows them
   (`pgCells`' writing of a file's table, grown to the sheet's limit by step DA4c1, built beside you: for this step write
   the cells through one function the two steps can share, and say in your report where it stands) kept as `typed`, read
   again by the reader as `pgRetype` does, so the copy is a typed source in every way. `copyWays(record)` -> the choices
   with `ok` and `why`. Checked in `tools/check-sources.mjs` (a new part: nothing shared, the original unchanged, own
   columns and renames carried, no dashboard carried, the limit's reason).
2. **The shell's act, `pgCopy(id, as)`** (`templates/shell/documents.js`, `PORTAL.shell.pages.copy`, `copyWays`): waits for
   the rows (`pgThen`/`pgLoad`, DA3p2b), makes the entry (as `pgMake`/New data source makes a source by itself: read how
   `alone` is set), saves through `pgSave` (kept in parts by the store, DA3p2a), makes its route (`pgRoute`), opens its
   page; what could not be kept is `pgFail(e)`'s sentence; nothing of the original is written.
3. **The page's tool and the window** (`templates/views/data.js`; the window by `pgWin` or the house's card with the one
   rail: read how Link with another file and Rename a column make theirs; never a new kind of window).
4. **The tile's menu** (`PORTAL.sources.menu` and where the home acts on its ids, `templates/views/home.js`).
5. **Volume**: a copy of 250,000 rows by 12 columns is measured (`tools/perf/`: a new step or `volume.js`), the times in
   the reference's tables; the cells are not walked for "Another file source" beyond what a copy of the lists needs; a
   budget on counts where one fits (`partPut` each part once, `partGet` none).
6. **Help** (`templates/help/manual.json`) and the three languages for every new sentence.
7. **The rules**: `docs/reference/data-page.md` in full and one line each in `.claude/rules/data-page.md` (near its 200
   lines: if it would pass them, split by subject and add the table's row; `tests/test_rules.py` says how).

## What not to do

- No change to how a source is edited (DA4c1 builds the draft's editing beside you), no copy of a dashboard, no copy of a
  source of the portal's own, no row of Admin Control, no data act on a dashboard (`tests/test_dashreads.py`).
- Never change `templates/canvas/`, `templates/editor/`, `templates/present/`, `templates/deckfile.js`, `templates/brand.js`.

## Shared files, and who else is in them

- **DA4c1** (`claude/da-da4c1`): `PORTAL.sources.state` and `edits`, `pgCells`, `pgSheet`, `pgRetype`, `pgNewer`, the page's
  state line and the button Edit the data (`#ds-figures`). **DA3p2d** (`claude/da-da3p2d`): `templates/ingest.js`, the read
  mode of `templates/grid.js`, `typed` and `sheet` cut in parts, `PORTAL.sources.derive`/`record`. Stay out of their
  functions; add yours as new functions; merge `origin/main` before your first commit, whenever the coordinator says one
  of them merged, and before your last checks. **Push after every commit.**

## Checks

The skill `check-step`: the unit tests, `python3 tools/tokens.py --check`, `node tools/check-sources.mjs`, `check-grid`,
`check-workspace`, `check-help`, `node tools/make-guide.mjs --check`, `node tools/perf/budget.js` (the `data.*` steps), and
with `node tools/check-block.js` the walk's blocks of DA3b1, DA3d1 and your own new block "DA4i: Copy a data source" (a
typed source copied at once; a file's source copied both ways; the copy changed and the original unchanged, and the other
way round; a newer file of the original leaves the copy; the copy's name; no room; past the limit the greyed choice; the
tile's menu; light, dark and 390 px). Each block once.

## Report to the coordinator

As `docs/briefs/DA.md` says, and: where each change is seen on screen, step by step from the home (the coordinator takes the
pictures for the owner from your branch at review; commit no picture), and the measured times.
