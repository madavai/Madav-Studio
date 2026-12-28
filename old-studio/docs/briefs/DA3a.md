# DA3a: a data source's own page, read only (the worker's brief)

Written 20 December 2026 by the data build's coordinator (`session_01AxkzwZ1qd4m1QBsVYvgsRW`). **A short session: the page and the
ways to it, nothing that changes data.** DA3 is cut into five parts (`docs/handoff-data.md`, "The cut of the steps"): the page first,
so that the home's tiles (DA3b) have something to open; the acts on data move to it in DA3c. Read first `CLAUDE.md`, the rule files
`.claude/rules/data.md`, `pages.md`, `kpi.md`, `workspace.md`, `everywhere.md`, `ui.md`, `checks.md`, `languages.md`, then
`docs/briefs/DA.md` (the three sections above the steps and the step DA3), `docs/plan-data.md` Part A, and the mock
`docs/briefs/mocks/data-journey.html`, moment 4. This file wins over the group brief. What the workers before you reported is in
`docs/handoff-data.md`, "Steps built". Decisions from 9020 on (`docs/adr/index.md`).

## What the owner sees after DA3a

- **A data source has a page of its own**, at `#data-<id>`, for every source of the reader's own (a dashboard made from a file, from
  pasted cells or from typed figures: `<id>` is that page's id). On it: the top bar with the source's name; under it one line that
  says its file, how many rows and columns, and when it was read; **the whole table in the one grid** (`PORTAL.grid`, read mode:
  scroll, search, sort, a filter on each column, the total's line), each column's head with the icon of what it is (a month, a
  grouping, a figure added up, a figure averaged); and **Used on**: the dashboards and slides that draw on it, each a link.
- **A dashboard made from a file gains one button, "Open in Data Factory"**, where its file's name stands today; About this data
  and the lines window ("N lines") of such a dashboard gain the same link. **The lines window stays as it is** (it shows what the
  page's filters let through; the data page shows the whole source). Nothing else on a dashboard changes, and Your data sources
  stays as it is in this step.
- Nothing can be changed on the page yet (DA3c moves the acts there). No row of Admin Control.

## What to build

- **Rules first: `templates/sources.js` grows** (`PORTAL.sources`, checked by `tools/check-sources.mjs`, which grows with it):
  `record(...)`, a data source as values from what the shell hands in (today's page entry and its kept record: nothing renamed,
  nothing new kept): its id, name, file (or that it was typed or pasted), rows, the columns with what each is, when read, whether
  it watches a folder or a drive (U12's and U13's line as it is said today), and where it is used; `route(id)` and its reverse
  (`data-<id>`). Read `PORTAL.sources.line` first and reuse what it already works out (the meta's words): never a second wording
  of the same fact.
- **The view `templates/views/data.js`** (`PORTAL.view("data", …)`, its script `view-data` in `templates/shell.html` beside
  `view-sheet`, its stylesheet in `VIEWS` of `shell/head.js`, its route made and unmade where a page from a file's is: `pgRoute`
  and the removal in `shell/documents.js`; its trail Home, the folder if any, the name). It asks the shell for the record
  (`PORTAL.shell.pages.data(id)`, `list()`), draws the head's line and **the grid from a description over the kept record, no row
  copied** (`at(i, c)`: a grouping's index written by its name, a month's key, a figure's number; `facts(c)` from
  `PORTAL.profile.of` of the record, asked once through the ledger; `foot` the added-up figures' totals by the engine's exact sum,
  `PORTAL.exact`, where the dashboards use it). The head's kind icon goes into the grid's slot (`.gd-k`): the icons of what a
  column is are Bring your figures' own (`BR_KINDS` in `shell/documents.js`); make them one list both read (never a second list
  of the same icons), through `PORTAL.icons` if they belong there. The columns shown are the file's as kept; **a column of the
  reader's own (`calc`, worked out in `views/sheet.js` `derive`) is not shown yet: DA3c**, say so as a limit.
- **What the top bar shows on this kind of page**: ask `PORTAL.barplan` (the page kind `data`, which `PORTAL.core`'s `PAGES`
  already knows since DA0): Back and forward, the title (not renamed here yet), light and dark, Settings; no Download, no eye, no
  pencil, no filters. Say what you had to add to the bar's plan.
- **The ways to it**: on a dashboard from a file, the line that names its file (`srcHere` in `shell/documents.js`, about line 916,
  and the menu under it at about 940) gains the button "Open in Data Factory" (`#data-<id>`); its old link into Your data sources
  stays this step. In the engine, About this data (`openAbout` in `views/lib/widgets/reading.js`) and the lines window
  (`openLines`) gain the link where the page's source is the reader's own (`PORTAL.sources.of(page)` gives an id that
  `PORTAL.shell.pages.data` knows); not on the portal's own pages (DA3c), not in a downloaded file (it holds no page from a file).
  A dashboard of tiles sent from other dashboards (`far`) has no button of its own; its "Figures from" names stay as they are.
- **An address that names no source** (`#data-xxxx` after a removal, or typed) goes where a missing `#page-<id>` goes today, with
  the same words.
- **Styles**: a new block in `templates/styles/portal.css` for the page's head line and Used on (the app's own components: `.wrap`,
  the tile's or the card's classes, `PORTAL.divider`, chips as the home's); every value a step of the theme; light, dark, 390 px
  (the grid scrolls inside itself, the page never sideways); the page fills the height (the grid takes what is left, as in the
  lines window at full screen).
- **Words** in French and Spanish (`templates/shell/languages.js`: "Open in Data Factory" is "Ouvrir dans la Fabrique de données",
  "Abrir en la Fábrica de datos"). **Help** (`templates/help/manual.json`, then `node tools/make-guide.mjs`; `tests/help_steps.json`
  gets `DA3a`): one entry, "Open a data source", placed by the Help's rules (HW: a chapter of its place; if a chapter Data Factory
  is the right place, make it with this one entry and say so). **Rules**: `.claude/rules/data.md` and `docs/reference/data.md`
  (the page, its route, the record, what it does not do yet).

## Shared files you touch, and how

`templates/sources.js`, `templates/shell.html` (the view's script), `templates/shell/head.js` (`VIEWS`), `templates/shell/documents.js`
(the route beside `pgRoute` and its removal; the button in `srcHere`; the kinds' icons shared), `templates/shell/views.js` or
`shell/bar.js` only as far as the route and the bar's plan need, `templates/views/lib/widgets/reading.js` (two links),
`templates/styles/portal.css`, `templates/shell/languages.js`, `templates/help/manual.json`, `tools/check-served.js` (one new
block). **Not** `templates/views/home.js` (DA3b), **not** `templates/views/sheet.js`'s tools (DA3c), and never `templates/canvas/`,
`editor/`, `present/`, `deckfile.js`, `brand.js`. Say each in your report.

## Checks

The unit tests (in the background; **the whole of them again after your last change**); `python3 tools/tokens.py --check`; `node
tools/check-sources.mjs`, `check-grid.mjs`, `check-profile.mjs`, `check-core.mjs`, `check-barplan.mjs`, `check-help.mjs`,
`make-guide.mjs --check`, `check-workspace.mjs`. **Its own walkthrough block** "A data source's own page (plan step DA3a ...)":
the sample company's sales file brought in as a person does (as DA1b's block: `biFeed`), its dashboard's button opens
`#data-<id>`; the head's line says the file, 93,781 rows and its columns; the grid holds every row (its count, far fewer rows
drawn), a column's head has its kind's icon, a search, a sort and a filter work; Used on links back to the dashboard; the address
opened afresh (a reload) draws the same; Back returns; About this data's and the lines window's link lead there; a source of
typed figures has its page too; an address that names no source goes home with the words; at 390 px nothing scrolls sideways;
French. **Blocks to rerun unchanged**: "Your data sources", "Bring your figures", DA2a's block, "The workspace". Give
`tools/check-block.js` the two comment lines with their leading `// ---- ` or `// `. Known on `main` and not yours: the failures
listed in `docs/handoff-data.md` under DA1b and DA2a. Screenshots of the page in light, dark and at 390 px.

## Done when

A source of the reader's own opens on its own page from its dashboard, shows its whole table in the one grid and where it is used,
and changes nothing; the dashboard, Your data sources and the lines window work as before; the guards pass; a fresh build equals
`site/`; the pull request is ready, with `main` merged in. Report as "How a worker works with the coordinator" says, with what
DA3b (the home's tiles) and DA3c (the acts) need to know.
