# DA3p2b: a source's rows read only when it is opened (the worker's brief)

Written 21 December 2026 by the data build's second coordinator (`session_01AxkzwXmNSnLKWiAv7BRyHJ`). Second part of DA3p2
(cut: a parts, **b this**, c no reload after a save, d the small mends and the line of what volume the app handles). It
stands on DA3p2a (a source kept in parts: `PORTAL.sources.cut`, `whole`, `pieces` in `templates/sources.js`; the store's
`keep`, `kept`, `everything`, `restore`, `forget` in `templates/ingest.js` give and take whole records; decisions 9095 to
9099). **Build only DA3p2b.** Read first `CLAUDE.md`, the rule files `.claude/rules/data.md` ("Volume and speed"),
`data-page.md`, `ingest.md`, `kpi.md`, `workspace.md`, `checks.md` (PF1 to PF12), `everywhere.md`; `docs/reference/data.md`,
"Volume and speed, measured" (DA3p1's tables and DA3p2a's rows); `docs/handoff-data.md`, D-7, D-11, "Steps built" DA3p1 and
DA3p2a. Decisions 9113 to 9117 (`docs/adr/index.md`: extend the data build's line, change no other line).

## The owner's words this step carries out

- 21 December 2026 (D-11), what DA3p2 mends first: **"Keep a source in parts"**: "a data source is stored in pieces and read
  only when its page or a dashboard of it is opened"; with it go the memory of every source at the app's start and the time
  to open it (DA3p1 measured the app opened with ten sources of 250,000 rows at 4.3 s and 367 MB, at 50 columns 9.3 s and
  1,049 MB).
- 20 December 2026 (D-7): "Super speed, maximum performance."

## What the owner sees after DA3p2b

- **The app opens as fast with ten large data sources as with none** (only each source's head is read: its name, columns,
  kinds, links, what it holds); the memory held after opening is the heads' alone.
- **A data source's page or a dashboard opens as today**; the first time in a visit its rows are read (the page says it is
  reading, in the place its table stands, one calm line, no window), then it stays in memory for the visit.
- Nothing else looks different: the list Data sources, its tiles, the home, Older sources, Remove, Back up and the person's
  store work as before.

## What to build

1. **The rule first, pure** (`templates/sources.js`, checked by `tools/check-sources.mjs`, a new part): `needs(id, recs)`
   gives the ids whose rows a page needs to draw: the source itself, a drawn dashboard's source (`of`), the sources it is
   linked with (`links[].to`), once each, never itself twice; values in, values out.
2. **The store gives a head alone** (`templates/ingest.js`): `head(kind)` reads only the kind's key (never a part) and gives
   the head as kept (with `rows` as `{ n, parts }`); an old single-form record gives itself (its rows are in it). Counted
   (`partGet` stays the count of parts read).
3. **The app's start reads heads** (`pagesIn`, `templates/shell/documents.js`): `pagesData[id]` holds the head; a function
   `pgLoad(id)` (one place) reads the rows of `needs(id)` that are not yet in memory (`IN.kept`, whole) and puts them in
   `pagesData`, a promise, asked once a source a visit (a second ask waits on the first). What decides that a record "has
   rows" asks the head's count (`rows.n`) wherever it asked `rows.length` for a fact (DA3p1's `srcRecord`, the tiles, `pgNone`,
   `pgSweep`, `pgUsed`, `pgRoute`): name each in your report.
4. **Every reader of rows waits for them**: the router draws the views `sheet` and `data` after `pgLoad(id)` (one place in
   the router; the views stay synchronous); everything else that reads a source's rows (the list in the explorer's report:
   `pgCells`, `pgRetype`, `pgRefresh`, `pgKinds`, `pgColumn`, `pgLink`, `pgDash`, `pgAdopt`, Download, `watched.js` 102 and 158,
   `shared.js` 303 to 423, `templates.js` 29, 680 and 890, a chart on a slide or another dashboard drawn from a source:
   "Figures from…", `PORTAL.shell.pages.data`) asks `pgLoad` first or is reached only from a page already loaded; say for
   each which. **A chart on a slide drawn from a source** is the case to look at hardest: find every way a slide or a
   presentation reads a source's figures (the canvas asks `PORTAL.shell.pages.data`; do not change `templates/canvas/`,
   `editor/`, `present/`: make the shell's answer wait or have the shell load what a slide shown needs before it is drawn) and
   hold it in the walk.
5. **The measures** (`tools/perf/volume.js` and `budget.js`): `home.cold` with ten sources of 250,000 by 12 and of 250,000
   by 50 (time and memory), `page.cold`, `dash.open`, before and after; a budget on counts: the app's start reads no part
   (`partGet` 0 at start with ten sources kept), opening one source's page reads its parts once and a second opening none.
   Write the rows into the reference's tables.

## What not to do

- Not DA3p2c (`pgAgain`'s reload stays) nor DA3p2d. No change to what a record holds, to the store's key form, to `PG_MAX`,
  the grid, the profile or the KPI engine's rules.
- No second cache of rows beside `pagesData`; no worker, no new database.
- Never change `templates/canvas/`, `templates/editor/`, `templates/present/`, `templates/deckfile.js`, `templates/brand.js`.

## Shared files, and how

- `templates/ingest.js`, `templates/shell/shared.js`, `templates/shell/templates.js`, `templates/shell/watched.js`,
  `templates/shell/mine.js`, `templates/workspace.js`, `tools/perf/*` are also the slides round's. Merge `origin/main` before
  your first commit and before your last checks. **Push after every commit** (a worker that stops loses what is not pushed).

## Checks

- The unit tests (all; again after your last change; `tests/test_split` may fail by timing on `main`: name it, leave it),
  `python3 tools/tokens.py --check`, `node tools/check-sources.mjs`, `check-parts.mjs`, `check-workspace.mjs`,
  `check-store.mjs`, `check-ledger.mjs`, `check-help.mjs`, `node tools/make-guide.mjs --check`, `node tools/perf/budget.js`,
  `python3 -m engine build` (commit `site/`), `python3 -m engine build --test`.
- A walkthrough block of your own, "A source's rows read when opened (plan step DA3p2b", before the walk's end: with two
  sources kept, the app opened afresh holds only heads (read `PORTAL.ledger` counts: no part read), the list Data sources
  shows both tiles with their rows counted; opening one's page reads its parts and shows the rows; a dashboard drawn from it
  and one linked to the other open with their figures; a slide with a chart drawn from a source shows its figures after a
  reload; Download "With its values" of a source not yet opened gives every row. Seconds, not minutes.
- With `node tools/check-block.js`: your block, the walk from DA3a's block to the walk's end once, and once each the blocks of
  DRV2 (the person's store), DM3 (Older sources), "Bring your figures at full width", and the slides' blocks that draw a chart
  from a dashboard's figures (find them: "Figures from", "Charts on a slide stay live (plan step S14"). Never the full walk.

## Done when

The pull request from `claude/da-da3p2b` into `main` is open (not a draft), mergeable, with the rules written (one line in
`.claude/rules/data.md`, "Volume and speed", in full in `docs/reference/data.md`), the decisions numbered, the step noted in
`docs/plan-data.md` Part A, and you have reported to the coordinator: what the owner can try and where, the measured rows
before and after, the checks with their counts, the shared files changed, every reader of rows and how it waits, the
decisions, the limits, and what failed on `main` and was left. Do not merge.
