# DA3b1: the Data Factory on the home (the worker's brief)

Written 20 December 2026 by the data build's coordinator (`session_01AxkzwZ1qd4m1QBsVYvgsRW`). **A short session: the home gains
the kind Data Factory and a tile for each data source of the reader's own. The old window Your data sources is not touched in this
step.** DA3b (Your data sources becomes the Data Factory on the home) is cut in three: DA3b1 the kind and the reader's own sources
(this brief), DA3b2 the portal's own sources as tiles with their acts, DA3b3 the old window deleted from the codebase and everything
that opened it led to the Data Factory. Read first `CLAUDE.md`, the rule files `.claude/rules/data.md`, `workspace.md`, `pages.md`,
`everywhere.md`, `ui.md`, `checks.md`, `languages.md`, then `docs/briefs/DA.md` (the three sections above the steps and the step
DA3) and `docs/handoff-data.md` ("The owner's answers of 20 December 2026, about 15:40 UTC" and "Steps built": DA3a and DA3c1).
This file wins over the group brief. Decisions from the next free number on (`docs/adr/index.md`; the block 9000 to 9199).

## The owner's words this step carries out (20 December 2026)

- "I would like to call this Data Factory. This capability, like we call slide presentation and dashboards, this one will be called
  Data Factory."; chosen "It becomes the Data Factory": Your data sources becomes the Data Factory on the home.
- Asked where a data source is listed on the home: **"Only under Data Factory"**: a data source's tile shows only when the kind
  Data Factory is chosen; All keeps showing dashboards and presentations as today.
- Asked how far the old window goes: "Delete from the codebase" (step DA3b3, not this one).

## What the owner sees after DA3b1

- **The home's kinds read All, Dashboards, Presentations, Data Factory** (the list `#docs-kind`; French Fabrique de données,
  Spanish Fábrica de datos). On a phone the tab bar at the foot gains **Data Factory** between Slides and Settings, and it is lit
  on the home under that kind and on a data source's own page (today a data source's page lights Slides: a fault DA3a left).
- **Under Data Factory the home shows one tile for each data source of the reader's own**, in two groups as the old window names
  them: **Your figures** and, where there are any, **Older sources** (with the old window's line of what "older" means). A tile
  says the source's name, its line (the file or that it was typed or pasted, its rows and columns, when loaded:
  `PORTAL.sources.record`'s `meta`, never a second wording) and, where it follows a folder or a drive, that line too. A click opens
  the data source's own page (`#data-<id>`).
- **A tile's three dots**: Open, and Remove with its second click and the old window's words of what goes with it (the dashboards
  drawn from it); on an older source also Bring back (the old window's rule and words, the limit of sources in use said where it is
  reached). Nothing else: a source is not renamed, copied, pinned, filed in a folder, archived or saved as a template here.
- **With no source yet** the place says so in the old window's words ("Nothing brought in yet. Upload a file, paste cells or type
  figures: …") with the button Bring your figures, which opens the Bring in window as today.
- The search box searches the sources' names and files under this kind; the count says how many data sources. The folders' row and
  the pinned row are not shown under this kind (a source is filed in none). All, Dashboards and Presentations look and count
  exactly as today.
- The old window Your data sources and the New menu's line stay as they are in this step.
- No row of Admin Control (core to data alone).

## What to build

- **Rules first: `templates/sources.js` grows** (`PORTAL.sources`, `tools/check-sources.mjs` with it): `tiles(list)`, the home's
  tiles as values from the records the shell hands in (each `PORTAL.sources.record` with whether it is older): the two groups in
  order, each tile `{ id, name, meta, watch, route, older }`, and a tile's menu `menu(tile, can)` as values (`open`, `back`,
  `remove`); the search's rule (`find(tiles, q)`: every word in the name or the file, as the documents' search reads). Values in,
  values out; no screen named.
- **The shell hands the sources over** (`templates/shell/documents.js`, beside `srcRecord`): `PORTAL.shell.pages.factory()` gives
  the records of the reader's own sources with `older` as the old window splits them (`pgKeepOn()`, `KP.split(own).older`: the
  same rule, read `srcOpen`'s `paint` lines for "Your figures" and "Older sources"), and the acts a tile's menu needs as they are
  (`pgRemove(id, true)`, Bring back: `pgPut(KP.back(pgList(), id))` with its limit `pgRoom()` and its words). Never a second rule
  of what is older or of what Remove takes with it.
- **The home (`templates/views/home.js`)**: the kind `data` in `#docs-kind`, in `DV.kind`'s kept value (`portal.docs-view`) and in
  `PORTAL.docsKind`; under it the grid draws the tiles above through the home's own tile drawing (`docTile` and its three dots'
  menu, grown by what a data source's tile needs; never a second tile or menu of its own), with the kind's icon and name
  (`KIND_IC`, `KIND_NAME`: the icon the bar's "Open in Data Factory" tile and the old window use for a source). **The sources are
  not put into `documents()`**: the owner chose that they never stand among the documents, so nothing that walks the documents
  (folders, pins, the front page's arrangement, recents, the workspace document and the store) learns a new kind.
- **The phone's tab bar (`templates/shell/bar.js`, about lines 453 to 500)**: the place Data Factory (`TABS`), its kind `data`
  through `PORTAL.docsKind`, lit for `barKind()` `data`; five places must fit at 320 wide with each name whole or shortened by the
  house's rule (look at it at 320 and 390, a finger's reach of 44 kept).
- **The Help** (`templates/help/manual.json`, three languages; chapter "Data and sources"): one entry, named by what the user does
  (finding a data source on the home), its line in `tests/help_steps.json`, then `node tools/make-guide.mjs`.
- **Words** in French and Spanish for everything new on screen.

## Shared files you touch, and how

- `templates/views/home.js`, `templates/shell/bar.js`, `templates/shell/documents.js` are also worked on by the slides round:
  change only what is named above; merge `origin/main` into your branch before your first commit and before your last checks.
- `tools/check-served.js`: older blocks that read the home's kinds as three, or the phone's tab bar as four places, are brought to
  what the app does now, each with a note naming this step (never loosened, never deleted). Find them with a search before you
  start (`docs-kind`, `portal-tabs`, `docsKind`).
- Never `templates/editor/`, `templates/canvas/`, `templates/present/`.

## Checks

- `tools/check-sources.mjs` grown (`tiles`, `menu`, `find`).
- A walkthrough block of your own, "The Data Factory on the home (plan step DA3b1", in `tools/check-served.js` before the walk's
  end: the four kinds; under Data Factory a tile for a source made from a file and one for typed figures, their lines; none of
  them under All, Dashboards or Presentations, and those three count as before; a click opens the source's page and Back returns
  to the home under the same kind; the three dots' Open and Remove (the second click; its dashboard goes with it); an older source
  under its heading with Bring back; no source: the words and Bring your figures; the search; a phone: five places, Data Factory
  lit on the home under the kind and on a data source's page, nothing scrolls sideways; dark; French.
- Run: the unit tests (all of them, **again after your last change**), `python3 tools/tokens.py --check`,
  `node tools/check-sources.mjs`, `check-barplan.mjs`, `check-workspace.mjs`, `check-help.mjs`,
  `node tools/make-guide.mjs --check`, `python3 -m engine build` (commit `site/`), `python3 -m engine build --test`, and with
  `node tools/check-block.js "// ---- <first words of the block's comment>" "// ---- <the next block's>"` your own block, DA3a's
  block, each older block you changed, and the block "Your data sources". Never the full walk.
- Screenshots of the home under Data Factory (light, dark, 390 and 320 wide) looked at before you report; delete them before your
  last commit.

## Done when

The pull request from `claude/da-da3b1` into `main` is open (not a draft), mergeable, with the rules written into
`.claude/rules/data.md` (one line each) and `docs/reference/data.md` (in full), the decisions in `docs/adr/index.md`, the plan's
step marked in `docs/plan-data.md`, and you have sent the coordinator a report in plain words: what the owner sees and where, what
you built, each check and its result, what you found that is not yours (left, named), and any question for the owner. Do not merge.
