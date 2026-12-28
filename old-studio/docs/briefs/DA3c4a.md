# DA3c4a: the page of one of the portal's own sources (the worker's brief)

Written 20 December 2026 by the data build's coordinator (`session_01AxkzwZ1qd4m1QBsVYvgsRW`). DA3c4 is cut in two so that no
worker's session grows long: **DA3c4a adds** the page of a source of the portal's own, with its file's acts on it (this brief);
**DA3c4b deletes** those acts from the built-in pages and Upload a budget from a dashboard, and brings the walk along (its own
brief, after this step is merged). **One thing here: a tile under "The portal's own" opens a page of its own, as a tile of the
reader's own does.** Nothing is deleted in this step.

Read first `CLAUDE.md`, the rule files `.claude/rules/data.md` (above all "Data Factory: one place for each thing", the
sections of DA3a, DA3c2, DA3b2 and DA3g), `everywhere.md`, `pages.md`, `ingest.md`, `checks.md`, `languages.md`,
`docs/plan-data.md` Part A with A8, and `docs/handoff-data.md`, "Steps built" (DA3a, DA3b2, DA3c2, DA3g, DA3b3). Decisions
from the number the coordinator names in your opening message (`docs/adr/index.md`).

## The owner's words this step carries out (20 December 2026)

- "Dashboards cannot edit data or modify data. Data modification is always in Data Factory... If a user wants to bring in a new
  file, upload a new file, or modify a new file, playing with data stays in Data Factory. The dashboard is just a KPI view."
- Upload a budget: chosen **"Move it to the Data Factory"**.
- A portal source's tile and the pages that use it: chosen **"Three dots only"**; "Used on" stands on the source's own page.
- "we are not duplicating the same thing in Data Factory and dashboards"; "Never remove a capability already built".

## What the owner sees after DA3c4a

- **Home > Data Factory > The portal's own**: a click on a tile (Chargeback lines, Budget, the roster, the project plan, the
  change requests, the tickets, a block of the company's own) opens **that source's own page**, at an address of its own, as a
  tile under Your figures does. Until now the click opened the first built-in page that uses it; that way stays in the tile's
  three dots ("Open <page>"), which keep every line they have.
- **The page** is the one data source's page (`templates/views/data.js`), nothing second:
  - its line: the name, the file it was read from (or that it is the portal's built-in data), its rows, when it was read, the
    folder or drive it follows;
  - **"Used on"** with each page that uses it, each a link that opens that page (its tab of the operational page chosen);
  - its tools, first in the row and the same icon tiles as on a page of the reader's own: **Upload**, **Folder** (once watched:
    "Watching <folder>" with the watch's menu, Replace the data or Add to the data in it), **Drive**; and, where a file of the
    reader's own stands in place of the built-in data, **Restore the built-in data** (a block of the company's own: **Remove
    your file**), with the words and the second step these acts have today;
  - the whole table in the one grid, read only, with search, sort, filters and the facts of a column, as on a page of the
    reader's own.
- **Budget** has its page like the others. Where no budget is loaded yet the page says so in one sentence and offers Upload;
  nothing looks broken.
- **Not on this page**: Add a column, Link with another file, Column kinds and Edit the figures. The portal's own readers fix
  what each column is; say so in the rules as a limit (the sheet engine, steps DA4a on, is where figures are worked).
- **Nothing else changes yet**: the built-in pages keep their Upload, Folder and Drive, and a dashboard keeps Upload a budget,
  until DA3c4b. For that one step the acts stand in two places; DA3c4b ends it.
- A phone's width, French and Spanish, light and dark: as the page of a reader's own source.

## What to build

- **The address** (`templates/sources.js`, `route` and `idOf`): today they take only the id of a page from a file
  (`^[a-z0-9]{4,12}$`). A source of the portal's own gets an address by **one rule in the same two functions**, which can never
  be the id of a page from a file and holds every kind there is (a kind of three letters, a block of the company's own
  `ob-<name>`). Take the form as a decision and write it down; `srcData`, the router's `ROUTES` test and the bar's plan
  (`templates/barplan.js`: the kind `data`) must treat it as a data source's page.
- **The record** (`PORTAL.sources.record`): one shape for both; a source of the portal's own says `built: true`, its `used` the
  pages `PORTAL.sources.pages(kind)` names that are in this company (`srcWhere`, `srcPage`: the shell's own), no `links`, no
  column of the reader's own. The shell's `pages.source(id)` and `pages.data(id)` answer for one (`srcRecord`: from `srcBuilt()`,
  `srcOwnLine(b)` and the kind's data block as it is, read once, never copied row by row; `blockOf`). The columns and their
  kinds come from what the kind's reader already says about its block (`IN.kinds`, the engine's `described`); find the one
  place that knows it and ask it. A block that holds no table (the budget before a file, a block of another shape) gives the
  page's empty form, never an error; say in your report which kinds show a table and which do not, and why.
- **The page** (`templates/views/data.js`): it asks the record and draws; the tools' acts are the factory's own as the tile's
  menu calls them (`srcFactory`: `upload`, `watch`, `drive`, `restore`; hand them to the page by `PORTAL.shell.pages`, one
  wording). Each of Upload, Folder and Drive asks `PORTAL.core.allowed(row, "data")` as the page does today; a way that cannot
  act stays in its place, greyed, its reason on hover and on a tap. The tools the page does not have for such a source are not
  drawn (never greyed). After an act the page is drawn afresh where it shows (`PORTAL.dataAgain`; a Restore reloads the app as
  today and comes back to this address).
- **The link from "Used on"** opens the page with its tab chosen: the shell's `srcGo` (handed as the factory's `open`).
- **The home** (`templates/views/home.js`, about line 1641): a built tile's link is its page's address; its three dots as they
  are. The hover words of the three dots stay.
- **"Open in Data Factory" on a built-in page** (`srcHere`, the tile `#src-df`): it appears there too and leads to the page of
  that page's own source (`PORTAL.sources.of(page)`), beside the tools that still stand. If DA3b3's merge sent a portal
  source's name after "Figures from:" to the home under Data Factory, it now leads to the source's page.
- **Words**: every new phrase in the three languages (`templates/shell/languages.js`); the Help's entry of a data source's page
  gains what is new (`templates/help/manual.json`, then `node tools/make-guide.mjs`).
- **Rules**: a section of its own in `.claude/rules/data.md` and in full in `docs/reference/data.md`; the lines of DA3b2 and
  DA3b3 that say "its own page comes with step DA3c4" brought to this step (`tests/rules/retired.txt` where
  `tests/test_rules.py` asks). `docs/plan-data.md`: the step's note.
- **No change** to `templates/register.json`, to the readers (`templates/ingest.js`) or to what is kept in the browser.

## Shared files you touch, and how

- `templates/shell/documents.js`, `templates/views/home.js`, `templates/shell/languages.js` and `tools/check-served.js` are also
  the slides round's and other data workers': change only what is named here; merge `origin/main` before your first commit and
  before your last checks; after a merge of `tools/check-served.js` run `node --check tools/check-served.js` (two new blocks
  can be joined so that one loses its closing brace) and keep both.
- Never `templates/canvas/`, `templates/editor/`, `templates/present/`, `templates/deckfile.js`, `templates/brand.js`.

## Checks

- `tools/check-sources.mjs`: the address rule both ways for every kind (no clash with a page's id, a kind of three letters, a
  block of the company's own), the record of a built source (its `used`, no links, `built`), the empty form.
- A walkthrough block of your own, "The page of a source of the portal's own (plan step DA3c4a", before the walk's end: a click
  on the tile Chargeback lines lands on its page; the line, "Used on" and a click on a page's name (the page opens, its tab
  chosen); the tools in order with their names; the grid's rows counted against the block's, search and a filter; Budget's page
  in its form (with or without a budget in the test data); Back returns to the home under Data Factory; the tile's three dots
  as before; a built-in page's "Open in Data Factory" lands on its source's page; 390 wide; French; no error.
- DA3b2's block ("The portal's own sources in the Data Factory") where it clicked a tile: brought to the page, with a note
  naming this step; none loosened.
- Run: the unit tests (all of them, **again after your last change**), `python3 tools/tokens.py --check`,
  `node tools/check-sources.mjs`, `check-barplan.mjs`, `check-grid.mjs`, `check-profile.mjs`, `check-bringin.mjs`,
  `check-core.mjs`, `check-register.mjs`, `check-help.mjs`, `check-workspace.mjs`, `node tools/make-guide.mjs --check`,
  `python3 -m engine build` (commit `site/`), `python3 -m engine build --test`, and with
  `node tools/check-block.js "// ---- <first words>" "// ---- <the next block's>"` your own block and every block you changed,
  each once (name each with its result; one that failed on main before you is named as such, not fixed: U17's phone check of
  the Folder control on the chargeback page is known). Never the full walk.
- Screenshots (the page of Chargeback lines and of Budget, light and dark, 390 wide; "Used on"; the tools) looked at before you
  report; none in the repository.

## Done when

The pull request from `claude/da-da3c4a` into `main` is open (not a draft), mergeable, with the rules and the decisions written,
the plan's step noted in `docs/plan-data.md`, and you have sent the coordinator a report in plain words: what the owner sees and
where, what you built, each check and its result, the walk's blocks you changed, which kinds show a table, what you found that
is not yours (left, named), what DA3c4b must delete (each place a built-in page or a dashboard still offers a file act, by file
and line), and any question for the owner. Do not merge.
