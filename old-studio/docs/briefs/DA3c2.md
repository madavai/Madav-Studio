# DA3c2: the file's acts move to the data source's page (the worker's brief)

Written 20 December 2026 by the data build's coordinator (`session_01AxkzwZ1qd4m1QBsVYvgsRW`). **A short session: Upload, Folder and
Drive of a file's own dashboard move to the data source's page; nothing new is invented.** DA3c is cut in four: DA3c1 the columns'
acts (built), DA3c2 the file's acts (this brief), DA3c3 Edit the figures in the page's own grid, DA3c4 the page of a source of the
portal's own. Read first `CLAUDE.md`, the rule files `.claude/rules/data.md`, `everywhere.md` (above all "One way to bring data
in"), `ingest.md`, `pages.md`, `ui.md`, `checks.md`, `languages.md`, then `docs/briefs/DA.md` (the three sections above the steps
and the step DA3) and `docs/handoff-data.md`, "Steps built" (DA3a and DA3c1 above all: the page you build on, and how DA3c1 moved
three tools). This file wins over the group brief. Decisions from the number the coordinator names in your opening message
(`docs/adr/index.md`).

## The owner's words this step carries out (20 December 2026)

"I want to make sure we are not duplicating the same thing in Data Factory and dashboards"; chosen: **"Data Factory only"**: the
acts on data (Newer file, Folder, Drive, Column kinds, Add a column, Link with another file, Edit the figures) stand on the data
source's page, once; a dashboard only reads: its one button "Open in Data Factory". This is a move, never a removal of a
capability: everything each act does today it does after the step, from the data source's page.

## What the owner sees after DA3c2

- **The data source's page has three more tools**, first in its row at the right of the head, before Add a column, Link with
  another file and Column kinds (icon tiles, the words on hover and as the accessible name, as the three of DA3c1):
  **Upload** (a newer version of this file), **Folder** (once a folder is watched: "Watching <folder>", its menu Check now,
  Autopilot, Stop watching) and **Drive**. Each does what it does today on the dashboard, word for word: the card "Use this newer
  file for …?" with Replace or Add, the device's folder chooser, the drive's own window; a way that cannot act stays in its place,
  greyed, its reason on hover and on a tap (observation 395).
- **After a newer file is used the reader stays on the data source's page** and sees it: the rows in the grid, the head's line
  (the file's name, its rows, when). A newer file that a watched folder or a drive brings while the reader is on the page shows
  there too (the grid and the line drawn afresh). The floating notice of a watched folder and Needs attention stay as they are;
  where a notice leads to the source's dashboard today it still does.
- **A dashboard made from a file no longer has** the tiles Upload, Folder and Drive (nor "Watching <folder>"): its button "Open in
  Data Factory" leads to them. A dashboard drawn from another source loses its Upload too (it loaded the other source's file; that
  source's page has it, and its "Open in Data Factory" leads there). Everything else stays where it is in this step: Edit the
  figures (DA3c3), **Upload a budget** (a second file set against the dashboard's figures: it stays on the dashboard), Save as,
  Sources, Remove this page, and the dashboard still draws the newest file's figures as before.
- **A page of the portal's own sources is not touched** (its Upload, Folder and Drive in `srcHere`, the ids `src-watch`,
  `src-drive`: DA3c4), nor is the window "Your data sources" (DA3b3).
- **Admin Control**: the rows Upload a file, Connect a folder and Connect a drive get a working switch in the column Data Factory
  (today the word "Later"): off hides that tool on a data source's page and keeps what was made (a folder watched goes on being
  looked in).

## What to build

- **The switches first (`templates/register.json`, `templates/bringin.js`, `templates/core.js` only if needed)**: the rows `up`,
  `fold`, `drive` become `"data": "on"`. `PORTAL.bringin` learns the surface `data` wherever it takes `where` (`ways`, `can`,
  `dropWhy`, `go`): the one question stays `PORTAL.core.allowed(row, where)`. The rows `chart` and `collect` stay
  `later:DA3`. Rule (g) of `tests/test_core_engine.py` then asks that each of the three is asked on Data: it is, by the page.
  `tools/check-core.mjs`, `tools/check-bringin.mjs` and the three cleaners follow (`.claude/rules/data.md`, "The third surface").
- **The page (`templates/views/data.js`)**: the three tools (`#ds-newer`, `#ds-watch`, `#ds-drive`), shown where
  `PORTAL.shell.pages.can()` says the reader may change pages and the source can take them (what `PORTAL.shell.watch.can(id)` and
  `ways()` say today, asked for the surface `data`); each calls the shell's act as it is (`PORTAL.shell.pages.refresh(id)`,
  `PORTAL.shell.watch.start(id)` or `menu(id, anchor)`, `PORTAL.shell.drive.start(id)`). The greying and the words are moved from
  `views/sheet.js`, never copied: after this step only the data source's page draws these three (the built-in pages keep the
  shell's `watch.button` and `watch.side` until DA3c4).
- **The shell (`templates/shell/documents.js`, `watched.js`, `drive.js`)**: an act started from the data source's page brings
  through the engine with `where: "data"` (`srcBring` names `dashboards` today); after it the reader stays there (`pgAgain` already
  keeps the address `#data-<id>`; `pgSave`, `wtRepaint` and `wtAgain` draw a dashboard afresh at `#page-<id>` today: at
  `#data-<id>` the data source's page is drawn afresh instead, and the dashboard draws afresh when it is opened next). Change only
  what this needs; `wtOpen` and `wtHere` stay unless the page's redraw needs them.
- **The dashboard (`templates/views/sheet.js`)**: `sheet-newer`, `sheet-watch`, `sheet-drive` **deleted from its code** (not
  hidden), with `grey`, `wy`, `WF`, the class `src-tile` put on them and their styles and words where nothing else reads them.
  "Upload a budget" keeps its place at the right of the title's row (it was put after the three: now after "Open in Data
  Factory").
- **The Help** (`templates/help/manual.json`, three languages): the entries of a newer file, a watched folder and a drive's file
  for a dashboard made from a file say where they are now (a dashboard > Open in Data Factory > the tool) and their spots point
  there; then `node tools/make-guide.mjs`. No new entry unless one of the three has none.
- **Words** in French and Spanish for anything new on screen.

## Shared files you touch, and how

- `templates/views/sheet.js`, `templates/shell/documents.js`, `templates/shell/watched.js`, `templates/shell/drive.js`,
  `templates/bringin.js` are also worked on by the slides round: change only the lines named above; merge `origin/main` into your
  branch before your last checks.
- `tools/check-served.js`: about 34 lines read `#sheet-newer`, `#sheet-watch` or `#sheet-drive`, in the blocks "A source watches
  a folder" (U12, 12), "Choose from my drive" (U13, 9), "Keep my work in my drive" (DS1, 3), "Your data sources" (U17, 1), "a
  downloaded HTML presentation" (3), CS1 (2), PT1 (2), DA3a's (1) and DA3c1's (1); `tests/test_pagetools.py` names the three. Each
  is brought to what the app does now with a note naming this step (the rule of WK1): never loosened, never deleted; what they
  proved they still prove, from the data source's page. Find every other reader of the three ids with a search before you start.
- Never `templates/editor/`.

## Checks

- `tools/check-bringin.mjs` and `tools/check-core.mjs` grown (the surface `data`; each of the three rows off on Data).
- A walkthrough block of your own, "The file's acts on a data source's page (plan step DA3c2", in `tools/check-served.js` before
  the walk's end: the three tools stand on the page and not on the dashboard (a file's, and one drawn from another source); a newer
  file uploaded with Replace and with Add shows in the grid and the line, the reader stays on the page, the dashboard draws it when
  opened next and keeps its KPIs, tabs and layout; a folder chosen (the walk's stand-in folder, as U12's block does) shows
  "Watching …", its menu's three acts work from the page; Drive as U13's block does; a way that cannot act is greyed with its
  reason; each of the three switches off on Data hides its tool there and leaves the built-in pages' and Bring your figures' ways
  alone; Upload a budget still on the dashboard; a phone's width (six tools in the row: nothing cut, nothing over the title);
  French.
- Run: the unit tests (all of them, **again after your last change**), `python3 tools/tokens.py --check`,
  `node tools/check-sources.mjs`, `check-bringin.mjs`, `check-core.mjs`, `check-register.mjs`, `check-barplan.mjs`,
  `check-grid.mjs`, `check-help.mjs`, `node tools/make-guide.mjs --check`, `python3 -m engine build` (commit `site/`),
  `python3 -m engine build --test`, and with
  `node tools/check-block.js "// ---- <first words of the block's comment>" "// ---- <the next block's>"` your own block and every
  block you changed (name each with its result; one that failed on main before you is named as such, not fixed). Never the full
  walk.
- Screenshots of the page (light, dark, 390 wide) looked at before you report; delete them before your last commit.

## Done when

The pull request from `claude/da-da3c2` into `main` is open (not a draft), mergeable, with the rules written into
`.claude/rules/data.md` (one line each) and `docs/reference/data.md` (in full), the decisions in `docs/adr/index.md`, the plan's
step marked in `docs/plan-data.md`, and you have sent the coordinator a report in plain words: what the owner sees and where, what
you built, each check and its result, what you found that is not yours (left, named), and any question for the owner. Do not merge.
If the step grows past a short session (the switches' part above all), stop at a clean point, say what is left, and report: the
coordinator cuts the rest into a step of its own.
