# DA3g: a dashboard only reads (the worker's brief)

Written 20 December 2026 by the data build's coordinator (`session_01AxkzwZ1qd4m1QBsVYvgsRW`). **A short session: one rule of the
owner's, its last leftovers on a dashboard made from a file, and a guard that keeps it.** Read first `CLAUDE.md`, the rule files
`.claude/rules/data.md` (above all "Data Factory: one place for each thing", "The columns' acts on a data source's page" and
"The file's acts on a data source's page"), `everywhere.md`, `pages.md`, `kpi.md`, `checks.md`, `languages.md`,
`docs/plan-data.md` A8, and `docs/handoff-data.md`, section D-3 and "Steps built" (DA3c1, DA3c2, DA3c3). Decisions from the
number the coordinator names in your opening message (`docs/adr/index.md`).

## The owner's words this step carries out (20 December 2026, about 20:45 UTC)

"I am thinking of making a dashboard-only view. Dashboards cannot edit data or modify data. Data modification is always in Data
Factory. Also, I'm planning to remove the upload option in the dashboard. If a user wants to bring in a new file, upload a new
file, or modify a new file, playing with data stays in Data Factory. The dashboard is just a KPI view of playing data and
presenting it. ... Make the [planning] for making a dashboard absolutely zero options to modify data."

The owner's answers (selectable prompts, each with pros and cons):
1. **The rule: "Yes, keep the one-move start"**: a dashboard only reads; New dashboard asks from which data (a data source
   picked, or a file brought in on the spot through the Data Factory's own bring-in). The start itself is step DA3d, not yours.
2. **A chart's own typed figures: "Its figures become a small sheet"** in the Data Factory. That needs the handmade sheet (step
   DA4a) and is **not yours**: until then a chart's own "Edit the figures" stays exactly as it is.
3. **A dashboard drawn from another source: "To the source's page, shared"**: its own Add a column and Link with another file
   become that data source's, seen by every dashboard drawn from it. **This is yours.**

## The rule, as it is written into the rules by this step

**A dashboard only reads.** Every change to data and every file belongs to the Data Factory. **Choosing is not changing**: a
dashboard keeps its filters, groupings, sorting, the measure and the form of a tile, saved views, notes, its arrangement, its
template. A calculation that makes new data (a column, a formula, a link, a kind, a figure typed, a file) lives on the data
source's page. Slides are not touched by the rule: a chart or a table typed on a slide stays the slide's.

## What the owner sees after DA3g

- **A dashboard drawn from another source** (kept with `of`: made by "Link with another file > a new dashboard draws on the two",
  by a second dashboard from a source, by a template over a source) has no Add a column and no Link with another file any more,
  and no lines "Your columns" and "Linked" under its head. It has what every dashboard has: its file's name and **Open in Data
  Factory**, which opens the page of the source it draws on (`pgBase`).
- **Its columns and links are not lost**: each one it had is now a column or a link of that data source, listed on the source's
  page under "Your columns" and "Linked" with its cross, and every dashboard drawn from that source can use it. The dashboard's
  tiles that used them draw the same figures as before.
- **A file dropped on a dashboard's page**, where a dashboard takes one today, is not taken by the dashboard: find what happens
  today first (`PORTAL.bringin.zone` callers; the home's own zone is the home's and is not yours). If a dashboard's page takes
  a dropped file, it says in words that files are brought in in the Data Factory, with the way there; if no dashboard page
  takes one today, write that in your report and build nothing for it.
- Nothing else looks different. Upload a budget and the tools of the portal's own pages move in step DA3c4, not here.

## What to build

- **Rules first, `PORTAL.sources.adopt(base, own)`** (pure, in `templates/sources.js`, checked in `tools/check-sources.mjs`): the
  base's kept record and a drawn dashboard's own parts in, the base's record with those columns (`calc`, `calcN`) and links
  (`links`) added and the dashboard's own parts without them out; values in, values out, nothing handed in changed. Its rule
  for a name already there: the same definition is one column, never two; a different definition under the same name keeps
  both, the adopted one named with the dashboard's title after it. Ids that tiles, filters and charts refer to stay the same
  wherever they can; where an id must change, the dashboard's `filters`, `charts` and `tpl` are brought along by the same rule
  and the check proves a tile reads the same figure before and after.
- **The move happens once, where kept records are read** (`templates/shell/documents.js`: `pgData` at about line 833, `pgOwn`
  at 839, `pgSave` at about 1121, `pagesIn` at about 471): a drawn dashboard that still keeps `calc`, `calcN` or `links` is
  adopted into its base and both are kept again; after it `pgOwn` keeps only `title`, `filters`, `tpl`, `charts` (and `of`). A
  record kept by an older version reads the same after the move; a second read changes nothing.
- **`templates/views/sheet.js`**: `sheet-column`, `sheet-link` and the two lines' drawing for `d.of` deleted from its code
  (lines 57, 58, 73 and what only they use); `srcHere` / "Open in Data Factory" shown for a drawn dashboard too, leading to
  `PORTAL.sources.route(pgBase(id))`. `P.column`, `P.link`, `pages.drop` stay the shell's acts, asked by the data source's page
  alone.
- **The words**: the Help's entries that say a dashboard drawn from another source adds a column or a link there
  (`templates/help/manual.json`; then `node tools/make-guide.mjs`); the three languages where a word changes.
- **The guard, `tests/test_dashreads.py`** (name it so): fails when a dashboard's own code offers a data act. It reads
  `templates/views/sheet.js` (and the views of the built-in pages) for the ids and acts that change data or bring a file in
  (`sheet-column`, `sheet-link`, `sheet-newer`, `sheet-watch`, `sheet-drive`, `sheet-figures`, `P.column`, `P.link`,
  `P.retype`, a call of `PORTAL.bringin` from a dashboard's page). Its one allow-list `tests/dashreads_allowed.json`, each entry
  with its reason and the step that removes it: Upload a budget (DA3c4), the tools of the portal's own pages (DA3c4), a chart's
  own Edit the figures (after DA4a), New dashboard's start (the owner's choice: it stays, as the Data Factory's own bring-in,
  step DA3d). A planted case proves the rule, as `tests/test_core_engine.py` does.
- **Rules**: a section of its own in `.claude/rules/data.md` (one line a rule) and in full in `docs/reference/data.md` with the
  owner's words above; the lines of DA3c1 that say a drawn dashboard keeps Add a column and Link are brought to the new rule
  (the old sentence into `tests/rules/retired.txt` where `tests/test_rules.py` asks). `docs/plan-data.md`: the step's note.
- **Admin Control**: nothing changes in `templates/register.json` in this step. Whether Upload a file, Connect a folder and
  Connect a drive keep a Dashboard switch is the owner's to choose and comes with DA3d; do not touch the rows.

## Shared files you touch, and how

- `templates/shell/documents.js`, `templates/sources.js` and `tools/check-served.js` are also being changed by another worker of
  the data build, **DA3b2** (the portal's own sources as tiles; `srcBuilt`, `srcFactory`, the watch's menu, a block before the
  walk's end). Change only the functions named above; merge `origin/main` before your first commit and before your last checks;
  after a merge of `tools/check-served.js` run `node --check tools/check-served.js` (a merge there has dropped a closing brace
  before) and keep both blocks and both sets of rule lines.
- `templates/views/sheet.js` is the KPI area's too: delete only what is named.
- Never `templates/canvas/`, `templates/editor/`, `templates/present/`, `templates/deckfile.js`, `templates/brand.js`.

## Checks

- `tools/check-sources.mjs` grown: `adopt` (a column, a link, a name already there with the same and with another
  definition, a second run changing nothing, nothing handed in changed, a tile's figure the same before and after).
- A walkthrough block of your own, "A dashboard only reads (plan step DA3g", in `tools/check-served.js` before the walk's end:
  a dashboard drawn from a source that has a column and a link of its own (written into the browser's store in the older shape
  before the app reads, as the walk's other blocks seed a record): after the app opens, the dashboard has no `sheet-column`, no
  `sheet-link`, no two lines, and has Open in Data Factory leading to the base's page; the base's page lists the column and the
  link; a tile on the drawn dashboard that used the column draws the figure it drew before; another dashboard of the same
  source is offered the column; a reload changes nothing; light, dark and 390 wide; no error on the page.
- The blocks that pressed `sheet-column` or `sheet-link` on a drawn dashboard (search the walk for both ids: DA3c1's block and
  the older ones of the link and the column) are brought to the new place with a note naming this step, never loosened.
- Run: the unit tests (all of them, **again after your last change**), `python3 tools/tokens.py --check`,
  `node tools/check-sources.mjs`, `check-bringin.mjs`, `check-core.mjs`, `check-register.mjs`, `check-help.mjs`,
  `check-workspace.mjs`, `node tools/make-guide.mjs --check`, `python3 -m engine build` (commit `site/`),
  `python3 -m engine build --test`, and with `node tools/check-block.js "// ---- <first words>" "// ---- <the next block's>"`
  your own block, every block you changed, and DA3a's, DA3c1's, DA3c2's and DA3c3's (name each with its result; one that failed
  on main before you is named as such, not fixed). Never the full walk.
- Screenshots (a drawn dashboard's head; the base's page with the adopted column and link) looked at before you report; none
  in the repository.

## Done when

The pull request from `claude/da-da3g` into `main` is open (not a draft), mergeable, with the rules and the decisions written,
the plan's step noted in `docs/plan-data.md`, and you have sent the coordinator a report in plain words: what the owner sees and
where, what you built, each check and its result, what you found that is not yours (left, named), and any question for the
owner. Do not merge.
