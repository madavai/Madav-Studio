# DA3d2: New dashboard starts from your data; the Dashboard column of Upload, Folder and Drive a dash (the worker's brief)

Written 21 December 2026 by the data build's second coordinator (`session_01AxkzwXmNSnLKWiAv7BRyHJ`). Step DA3d ("New data
source", `docs/briefs/DA.md` DA3; the owner's D-1, D-3, D-10, D-11 in `docs/handoff-data.md`) was cut in two: DA3d1 (merged,
#609) built the data side; **DA3d2 (this brief) is the dashboard side.** Read first `CLAUDE.md`, the rule files
`.claude/rules/data.md`, `data-page.md` ("New data source; a source by itself; Make a dashboard", "A dashboard only reads"),
`everywhere.md` ("The core engine and Admin control", "One way to bring data in"), `templates.md`, `ingest.md`, `checks.md`;
`docs/handoff-data.md`, D-3, D-10, D-11 and "Steps built", DA3d1 (its list "For DA3d2" names every place). Decisions 9105 to
9109 (`docs/adr/index.md`: extend the data build's line, change no other line).

## The owner's words this step carries out

- D-3 (20 December 2026): "Dashboards cannot edit data or modify data ... I'm planning to remove the upload option in the
  dashboard." Chosen: **"Yes, keep the one-move start"** (New dashboard asks from which data: a data source picked, or a
  file brought in on the spot through the Data Factory's own bring-in, the dashboard made from it at once); and for Admin
  Control's Dashboard column of Upload a file, Connect a folder and Connect a drive: **"A dash"** (their Data Factory switch
  alone decides, also for the file brought in while making a new dashboard).
- D-10 (21 December 2026), where New dashboard offers the data sources: **"In the start window, first row"**: the start
  window (Start blank, or from a template) gains a first row "From your data": the data sources as tiles and "Bring a file
  in"; pick one and the dashboard is made at once; templates and blank stay below.
- D-11 (21 December 2026), what is kept for a file brought in there: **"As today: the file is the dashboard's own source"**:
  one entry a file; `brOpen`'s default as it is.

## What the owner sees after DA3d2

- **Home > New > New dashboard**: the start window's first row reads **From your data**: one tile a data source of the
  reader's own (the Data Factory's own tiles' name and line, `PORTAL.sources.tiles`; sources by themselves and sources with
  a dashboard alike; Older sources not offered) and, first or last in the row (say which, the way the row reads best), the
  tile **Bring a file in**. A source's tile makes a dashboard drawn from it at once (`PORTAL.shell.pages.dash`, DA3d1's
  `pgDash`: named after the source, opened) ; Bring a file in opens Bring your figures as today (the file the dashboard's own
  source, D-11), its Upload, Folder and Drive asking the **Data** column. With no source of the reader's own the row holds
  Bring a file in alone. Blank, the templates and From what you have stay below, as they are.
- **The card Upload of the start window is gone** (it is Bring a file in now: one act, one place).
- **Settings > Admin Control**: the Dashboard column of Upload a file, Connect a folder and Connect a drive shows a dash;
  their Data Factory switch decides everywhere a file is brought in to make a dashboard (the start window, a template's
  figures, a file dropped on the home, a presentation file's figures as a dashboard). Slides keep their own column.
- Nothing on a dashboard's own page changes (it has no data act since DA3c4b).

## What to build

1. **The rule first**: whatever decides which surface a dashboard's bring-in asks (`brOpen`'s `BR_WAY.where`, `pgPick`'s
   zone, `dkPick`'s make `dash`, `PORTAL.bringin.ways("")`, `PORTAL.bringin.dropWhy`) asks `data` for the three rows `up`,
   `fold`, `drive` wherever the thing made is a dashboard or a data source; slides as they are. Say it in one function, not
   at each place (`templates/bringin.js`, checked in `tools/check-bringin.mjs` part 3).
2. **The register** (`templates/register.json`, rows `up`, `fold`, `drive`, about lines 535 to 537): `dashboards` to
   `none`; the three cleaners together (`PORTAL.core.clean` in `templates/core.js`, `admin` in `engine/company.py`, the
   store's in `functions/api/store.js`): a kept value of before reads the same. `tests/test_core_engine.py` rule (f) needs an
   entry for each of the three in `tests/core_engine_allowed.json`, **given on the owner's word** (D-3, "A dash", 20 December
   2026, about 21:25 UTC: quote it in the entry); rules (a) and (g) and `tools/check-core.mjs` follow.
3. **The first row** (`templates/shell/templates.js`, the start window: `blanks()` about line 465, `ways()` 470, `make()`
   603, the card `up:dashboard` 479 and 608): a row of its own with its heading From your data, only for New dashboard (never
   for a presentation, never in a section's own window `SX`), drawn with the window's own cards (`.tp-…`, its art), each
   source's tile a card; picking one and Make (or a double click, as the window's cards do) calls `pages.dash(id)`. The card
   `up:dashboard` is deleted with its words; `brOpen(null, into, "file")` is what Bring a file in calls. A section chosen
   (`into`) is given to the dashboard made, as Blank does.
4. **The guard**: the entry `start` of `tests/dashreads_allowed.json` (and `ALLOWED` in `tests/test_dashreads.py`) goes;
   the guard stays green.
5. **Words**: every sentence that still says a file "becomes a dashboard" where it now becomes the dashboard's own data
   source; the Help (`templates/help/manual.json`: New dashboard's entry, Admin Control's rows); French and Spanish
   (`templates/shell/languages.js`).

## What not to do

- No change to what is kept for a file brought in (D-11: the dashboard's own source); no change to New data source, to a
  data source's page, to `pgDash`, to slides' bring-in.
- Nothing removed but the card Upload and the guard's entry; no capability lost (a file dropped on the home still makes a
  dashboard where the Data column's Upload is on).
- Never change `templates/canvas/`, `templates/editor/`, `templates/present/`, `templates/deckfile.js`, `templates/brand.js`.

## Shared files, and how

- `templates/register.json`, `templates/core.js`, `engine/company.py`, `functions/api/store.js`, `templates/bringin.js`,
  `templates/shell/templates.js`, `templates/shell/languages.js`, `templates/help/manual.json`, `tests/test_core_engine.py`,
  `tests/core_engine_allowed.json` are the slides round's too. `templates/shell/documents.js` is DA3p2a's too (building beside
  you: the store's parts and the "could not be kept" card; stay out of those functions). Merge `origin/main` before your first
  commit and before your last checks.

## Checks

- The unit tests (all; again after your last change; `tests/test_split` and two tests of `tests/test_objects` fail on
  `main`: name them, leave them), `python3 tools/tokens.py --check`, `node tools/check-core.mjs`, `check-register.mjs`,
  `check-bringin.mjs`, `check-sources.mjs`, `check-help.mjs`, `node tools/make-guide.mjs --check`, `python3 -m engine build`
  (commit `site/`), `python3 -m engine build --test`.
- A walkthrough block of your own, "New dashboard from your data (plan step DA3d2", before the walk's end: the start window's
  first row lists the test page's sources and Bring a file in; a source's tile makes a dashboard drawn from it and opens it;
  Bring a file in makes a dashboard from a file as before; the card Upload is gone; Admin Control's Dashboard column of the
  three rows is a dash; with the Data column's Upload off, Bring a file in and the home's drop say so in the engine's words;
  at 390 px the row wraps.
- With `node tools/check-block.js`: your block and once each the blocks of DA3d1, OL-SD (a blank dashboard), the start
  window's (templates), CS1 (one drop engine), DA0 (Admin Control's third column), "Bring your figures". Never the full walk.

## Done when

The pull request from `claude/da-da3d2` into `main` is open (not a draft), mergeable, with the rules written (one line in
`.claude/rules/data-page.md`, in full in `docs/reference/data-page.md`; a line in `.claude/rules/everywhere.md` if "One way to
bring data in" changes), the decisions numbered, the step noted in `docs/plan-data.md` Part A, and you have reported to the
coordinator: what the owner can try and where, the checks with their counts, the shared files changed, the decisions, the
limits, and what failed on `main` and was left. Do not merge.
