# DA3p2d: the small mends of volume and speed, and the line that says what the app handles (the worker's brief)

Written 22 December 2026 by the data build's second coordinator (`session_01AxkzwXmNSnLKWiAv7BRyHJ`). The last part of DA3p2 (a
parts #622, b rows read when opened #637, c no reload after a save #661, **d this**). Read their sections in
`docs/handoff-data.md` "Steps built" and `docs/reference/data.md`, "Volume and speed, measured", whole, first (the list "What
is slow" of DA3p1 and what DA3p2a, b and c named for this step). Read `CLAUDE.md`, the rule files `.claude/rules/data.md`,
`data-page.md`, `kpi.md`, `ingest.md`, `checks.md` (PF1 to PF12), `everywhere.md`. Decisions 9146 to 9155 (`docs/adr/index.md`:
extend the data build's line). Runs on Fable. **If it is too large for one short session, build it in two pull requests: the
store's mends (1 to 3) first, then the rest; report each.**

## The owner's words this step carries out

- 20 December 2026 (D-7): "Super speed, maximum performance ... We should tell the user to handle the maximum volume of data."
- 21 December 2026 (D-9), where the app says what volume it handles: **"Where a file is brought in"**: one calm line in the
  Bring in window and on New data source, with the figures measured, and in the Help; one wording, asked from one place.
- D-11: a grouping's value cut at 120 characters, twelve columns of one's own, six links a source: **"Keep for now, decide
  after DA3p2"**: list each in your report as it stands, with what it guards, for the owner's decision; change none.

## What to build (each with its measure before and after in the reference's tables, and a budget on counts where one fits)

1. **A save that changes no row writes the head alone** (`templates/ingest.js` `keep`/`putParted`, `PORTAL.sources.parts`): a
   rename, a link, a kind, a filter kept, the tile's summary; decided by the rule (the rows list handed in is the one kept:
   say how it is known without reading a part), never by the caller; a check that a head written alone never leaves parts
   out of step (a later save of other rows, a reload, the person's store and the workspace read the record whole and equal).
2. **`typed` and `sheet` cut in parts as rows are** (DA4a2's volume point): a handmade sheet of up to 5,000 by 200 rides in the
   head today and is read as the app starts; cut both by the one rule; `pgCells` and `pgSheet` wait for the rows (`pgLoad`); a
   record kept before reads as it is.
3. **Download "With its values" at any size** (fails at 1,000,000 rows by 14 columns and at 500,000 by 50: "Invalid string
   length", the sheet is one text; `PORTAL.sheet`, the one writer slides and dashboards share: grow it to write in pieces,
   its output for a small table byte for byte as before; `tools/perf/download.js`).
4. **The grid** (`templates/grid.js`): the search works only the columns shown and only since the last key where it can (0.9 to
   2.2 s a key at 250,000 by 50); the total's line is added up after the first rows show and not again at a sort (`data.open`'s
   ceiling lowered); a scroll at 50 columns builds only the cells in view across (133 ms a frame); past about 1,048,500 rows the
   last rows are reached by scrolling (the browser's tallest element: scale the scroll); the profile of one column for one
   column's filter.
5. **The acts**: the link window asks only the headers it shows and the other's profile once asked for (`pgLink`); a tile's
   record no longer copies every row to name a column of one's own (`PORTAL.sources.derive`, `record` over a head); `pgRetype`
   and a rename inside the Link window (`pgShown`) go through `pgFresh` (DA3p2c's two-line follow-up).
6. **A dashboard's opening** (44 passes over the rows for ten tiles, the twice-count as the page opens; the KPI engine,
   `templates/views/lib/`): only what is safe by the engine's own budgets (`dash.open`); name what is left.
7. **The line that says what the app handles**: one sentence from one function (the figures of the reference: e.g. "Up to
   about 250,000 rows every click answers at once; larger files are read too and take longer."; propose the wording, with the
   measured figures, to the coordinator before it is final: it is the owner's sentence), shown in the Bring in window (a file's
   place, Bring your figures and New data source) and in the Help; French and Spanish.
8. **The reader** (each value read several times; with its Python twin): only if a mend is the same rule in both twins
   (`tools/check-parts.mjs`, `tests/messy.py`); else named and left.

## What not to do

- No limit, cap or warning on rows, columns or data; no change to what a record holds beyond 2's cut.
- Never change `templates/canvas/`, `templates/editor/`, `templates/present/`, `templates/deckfile.js`, `templates/brand.js`.

## Shared files, and how

- `templates/ingest.js`, `templates/grid.js`, `templates/shell/documents.js`, `templates/views/lib/**`, `tools/perf/*` are also
  others' (DA4b may run beside you: the formula card and bar on the sheet, `templates/formula.js`, `templates/cells.js`, the
  sheet's part of `templates/grid.js` and `views/data.js`: stay out of the sheet's code but for 2). Merge `origin/main` before
  your first commit and before your last checks. **Push after every commit.**

## Checks

- The unit tests (all; again after your last change; known on `main`: `test_budgets` dash.addBlock, `test_split` by timing),
  `python3 tools/tokens.py --check`, `node tools/check-sources.mjs`, `check-grid.mjs`, `check-parts.mjs`, `check-workspace.mjs`,
  `check-store.mjs`, `check-ledger.mjs`, `check-help.mjs`, `check-cells.mjs`, `node tools/make-guide.mjs --check`,
  `node tools/perf/budget.js`, `python3 -m engine build` (commit `site/`), `python3 -m engine build --test`.
- A walkthrough block of your own, "The small mends of volume (plan step DA3p2d", before the walk's end, with a check for each
  of 1 to 5 and 7 (seconds, not minutes).
- With `node tools/check-block.js`: your block, the walk from DA3a's block to the walk's end once, and once each DRV2, BX7, FX3
  (the store), DA2a (the rows window), DA4g1 (Download), the downloaded presentation's block (the one writer). Never the full walk.

## Done when

The pull request(s) from `claude/da-da3p2d` into `main` are open (not drafts), mergeable, with the rules written (`.claude/rules/
data.md`, "Volume and speed"; in full in `docs/reference/data.md`), the decisions numbered, the step noted in
`docs/plan-data.md` Part A, and you have reported to the coordinator: what the owner can try and where, the measures before and
after, the checks with their counts, the shared files changed, the decisions, the three limits of D-11 as they stand, what is
still slow and why, and what failed on `main` and was left. Do not merge.
