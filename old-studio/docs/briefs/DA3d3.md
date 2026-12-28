# DA3d3: data first, strict: a dashboard is only ever made from a data source that exists (the worker's brief)

Written 22 December 2026 by the data build's third coordinator (`session_01AxkzwYqAvZUTbuVSdqqAjA`). Read D-19 in
`docs/handoff-data.md` first (and D-1, D-3, D-10, D-11, D-18), then `CLAUDE.md`, the rule files `.claude/rules/data.md`,
`data-page.md` ("New data source…", "New dashboard starts from your data…"), `ingest.md`, `templates.md`, `workspace.md`,
`everywhere.md` ("One way to bring data in"), `checks.md`, `docs/briefs/DA.md` ("How a worker works with the coordinator"),
`docs/briefs/DA3d1.md`, `docs/briefs/DA3d2.md` and their sections under "Steps built". Decisions 9190 to 9197. Runs on Fable.

## The owner's words this step carries out

- 22 December 2026, about 05:55 UTC (D-19): "should we even allow dashboards to be created from a bring-your-own source? ...
  Asking the user to always create a data source first, and then dashboards can only be created using existing dashboards
  or an existing data source. Isn't that the right way to do it?" Chosen: **"Data first, strict"**: New dashboard lists only
  existing data sources and templates; with none, it says "Make a data source first" with a link; a file as a
  dashboard-maker is **deleted from the code**. It replaces D-10's and D-11's "Bring a file in" on New dashboard.
- Why: every file starts as a Draft on its own page, cleaned before anything draws on it (D-18); nothing is "In use" by
  accident.

## What the owner will see (say it so in your report; look at each in light, dark and at 390 px)

1. **New > New dashboard**: the row From your data holds one card a data source of the reader's own in use, and **no card
   "Bring a file in"**. With no data source at all the row says one calm sentence, "Make a data source first: a dashboard
   is drawn from one.", and the house's button "New data source" (it opens the Data Factory's bring-in, `bringSource`).
   Blank and the templates stay under it as they are.
2. **A file dropped on the home, or chosen by any way that made a dashboard from a file before, makes a data source**
   (the window New data source with the file in it; the reader lands on the source's page, a Draft, where "Make a
   dashboard" stands).
3. **A dashboard template that needs figures asks for one of the reader's data sources** (a short list of them, the house's
   list), never for a file; with none, the same sentence and button as 1.
4. **Nothing made before changes**: a dashboard that has its file as its own data source keeps it, its page and its tile.

## What to build

- **First, a list**: every caller that makes a dashboard from a file, pasted cells or typed figures (`brOpen` asked without
  `"source"`: `templates/shell/templates.js` about lines 39 (`dkPick`'s make `dash`), 489 (`mine()`), 626
  (`file:dashboard`), 696 (a template's figures); `pgPick` and `pages.pick` in `templates/shell/documents.js`; the home's
  drop in `templates/views/home.js`; the makes of `PORTAL.bringin.MAKES`), and **every capability that lives only on that
  path**. Send the list to the coordinator before deleting anything, and carry on with what is clear.
- **Never remove a capability** (the owner's standing rule): the Charts step of Bring your figures (U10: the proposals
  drawn live, untick, add from the gallery, reorder; `kpiHost.auto`/`fill`/`picked`, `PORTAL.inserts.picks`) must stand
  where a dashboard is now made: when a source's card of New dashboard or "Make a dashboard" on a source's page makes a
  dashboard (`pgDash`), offer that same step on that same component (grow, never a second); the filter switch per
  grouping and the folder asked there likewise. Say in your report where each landed. A chart on a slide from typed
  or pasted figures (`pages.make`, the editing screen's Bring figures, a paste of figures) is no dashboard-maker and is
  not touched; nothing of `templates/editor/`.
- **Deleted from the codebase**, with its words (three languages), styles, Help entries and checks: the card and the make
  that turn a file into a dashboard directly, and what only they used. `PORTAL.bringin`'s make `dash` goes only if nothing
  else asks it (say what does). The guard `tests/test_dashreads.py` gains the rule that no dashboard-maker reads a file
  (planted cases, as its others).
- The walk: every block that makes a dashboard from a file is brought along by one helper (make the source, then Make a
  dashboard), keeping what each block checks; name them in your report with their counts before and after.
- Help (`templates/help/manual.json`), the rules in `docs/reference/data-page.md` and `.claude/rules/data-page.md` (near 200
  lines: split by subject if needed) and the lines of `ingest.md`, `templates.md` that say otherwise; `docs/plan-data.md`.

## What not to do, and who else is in these files

- No change to how a source is edited or copied; no row of Admin Control; never `templates/canvas/`, `templates/editor/`,
  `templates/present/`, `templates/deckfile.js`, `templates/brand.js`.
- Five data steps are merging one after another today (DA4i `pgCopy*`; DA4b2 `fxBar`, the sheet's widths; DA4h `srcLead`,
  `chead.js`; DA3p2d the store, the grid's read mode, one line in the Bring your figures window; DA4c1 `pgCells`,
  `pgRetype`, `pgNewer`, the source page's head): merge `origin/main` before your first commit, at each merge the
  coordinator announces, and before your last checks. **Push after every commit.**

## Checks

The skill `check-step`: the unit tests, `python3 tools/tokens.py --check`, `node tools/check-bringin.mjs`, `check-bring`,
`check-sources`, `check-core`, `check-help`, `node tools/make-guide.mjs --check`, `npm run check:start` (an empty start),
and with `node tools/check-block.js` every block you changed, DA3d1's, DA3d2's and your own new block "DA3d3: a dashboard
only from a data source". Each block once. Report as `docs/briefs/DA.md` says, with where each change is seen, step by
step from the home.
