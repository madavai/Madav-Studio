# DA3p2c: no reload of the app after a save on a data source (the worker's brief)

Written 21 December 2026 by the data build's second coordinator (`session_01AxkzwXmNSnLKWiAv7BRyHJ`). Third part of DA3p2
(a parts, b rows read when opened, **c this**, d the small mends and the line of what volume the app handles). It stands on
DA3p2a (#622) and DA3p2b (read its pull request and `docs/handoff-data.md`, "Steps built", first). **Build only DA3p2c.**
Read first `CLAUDE.md`, the rule files `.claude/rules/data.md` ("Volume and speed"), `data-page.md`, `kpi.md`, `ingest.md`,
`checks.md` (PF1 to PF12), `everywhere.md`; `docs/reference/data.md`, "Volume and speed, measured". Decisions 9133 to 9137
(`docs/adr/index.md`: extend the data build's line, change no other line). Runs on Fable.

## The owner's words this step carries out

- 20 December 2026 (D-7): "Super speed, maximum performance." DA3p1 and DA3p2a measured a save on a data source's page
  (Add a column, Rename, a link, Column kinds, a newer file) at 1.3 to 1.5 s at 250,000 rows by 12, 7 to 9.5 s at 500,000
  by 50: the time is the app loaded again after the save (`pgAgain` ends in `location.reload()`), every source read again.

## What the owner sees after DA3p2c

- **A save on a data source's page answers at once**: the page is drawn again in place with the change (its line, its
  chips, its grid scrolled where it was, its search and filters kept), no blank screen, no flash of the home; the notice and
  "Undo" where they stand today stay.
- **A dashboard of that source** shows the change the next time it is drawn (opened, or at once if it is the page shown).
- Nothing else looks different.

## What to build

1. **Find why the app reloads** (`templates/shell/documents.js` `pgAgain`, about line 1112: "the engine knows a page's
   columns and measures from its first drawing"): name in the report every place that keeps what it learnt of a page's
   columns and measures (the KPI engine's `PORTAL.kpiLive`, `kpiHost`, the explorer, the ledger's `once`, a dashboard's
   tiles kept, the watch, the sections, the routes) and what must be forgotten for a source and the dashboards drawn from it
   or linked to it.
2. **One rule, one function, `pgFresh(id)`** (the shell, one place): forgets what step 1 names for the source and those
   dashboards (by the pure rule of which dashboards depend on a source; DA3p2b's `needs` read the other way, or a rule of its
   own in `templates/sources.js`, checked), makes the routes again (`pgRoute`), and draws the page shown again (the router's
   own redraw); `pgAgain` calls it in place of the reload. Where a case cannot be done without a reload (say which, and why),
   it keeps the reload: never a change half drawn.
3. **The other reloads** after a data act (`documents.js` 99 a newer upload, 873 and 1326 a dashboard made, `watched.js`
   `wtAfresh` a folder's or a drive's newer file): use `pgFresh` where the same holds; a backup restored (1429) keeps its
   reload.
4. **The measures**: the saves of `tools/perf/volume.js` (`acts.columnSave`, `acts.renameSave`, `acts.linkAdd`,
   `acts.newerUse`) at 250,000 by 12 and 500,000 by 50, before and after, into the reference's tables; a budget on counts: a
   save on the page reads no source's parts back and loads no page (`partGet` 0 after the save).

## What not to do

- No change to what is kept, to the store, to the grid's rules, the profile, `PG_MAX`. No new window, notice or word but
  where a reload's words were.
- Never change `templates/canvas/`, `templates/editor/`, `templates/present/`, `templates/deckfile.js`, `templates/brand.js`.

## Shared files, and how

- `templates/shell/documents.js`, `templates/shell/watched.js`, `templates/views/lib/kpihost.js`, `templates/views/sheet.js`,
  `tools/perf/*` are also the slides round's. Merge `origin/main` before your first commit and before your last checks.
  **Push after every commit.**

## Checks

- The unit tests (all; again after your last change; `tests/test_split` may fail by timing: name it), `python3
  tools/tokens.py --check`, `node tools/check-sources.mjs`, `check-ledger.mjs`, `check-workspace.mjs`, `check-help.mjs`,
  `node tools/perf/budget.js`, `python3 -m engine build` (commit `site/`), `python3 -m engine build --test`.
- A walkthrough block of your own, "No reload after a save (plan step DA3p2c", before the walk's end: on a source's page,
  Add a column, Rename a column, a link, Column kinds and a newer file each change the page in place (a value set on
  `window` before the act is still there after it: no reload) with the change shown; a dashboard drawn from it then shows the
  new column; Undo where it stands. Seconds.
- With `node tools/check-block.js`: your block, the walk from DA3a's block to the walk's end once, and once each the blocks of
  U12 and U13 (a folder's and a drive's newer file), DA3g (a dashboard only reads), and "uploading a chargeback export".
  Never the full walk. Several older blocks may wait on the reload (`waitForNavigation`, a load event): bring each along and
  name it.

## Done when

The pull request from `claude/da-da3p2c` into `main` is open (not a draft), mergeable, with the rules written (one line in
`.claude/rules/data.md`, "Volume and speed", in full in `docs/reference/data.md`), the decisions numbered, the step noted in
`docs/plan-data.md` Part A, and you have reported to the coordinator: what the owner can try and where, the measured rows
before and after, every cache forgotten and every reload left with its reason, the checks with their counts, the shared
files changed, the decisions, the limits, and what failed on `main` and was left. Do not merge.
