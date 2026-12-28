# DA3c3: Edit the figures in the data source's own grid (the worker's brief)

Written 20 December 2026 by the data build's coordinator (`session_01AxkzwZ1qd4m1QBsVYvgsRW`). **A short session: a dashboard's
tool "Edit the figures" moves to the data source's page, where the page's own grid becomes the cells; nothing new is invented.**
DA3c is cut in four: DA3c1 the columns' acts (built), DA3c2 the file's acts (built), DA3c3 Edit the figures (this brief), DA3c4
the page of a source of the portal's own. Read first `CLAUDE.md`, the rule files `.claude/rules/data.md` (above all "One grid, edit
mode" and the three sections on a data source's page), `everywhere.md`, `pages.md`, `ui.md`, `checks.md`, `languages.md`, then
`docs/briefs/DA.md` (the three sections above the steps and the step DA3) and `docs/handoff-data.md`, "Steps built" (DA2b, DA3c1
and DA3c2 above all). This file wins over the group brief. Decisions from the number the coordinator names in your opening
message (`docs/adr/index.md`).

## The owner's words this step carries out (20 December 2026)

- "I want to make sure we are not duplicating the same thing in Data Factory and dashboards"; chosen: **"Data Factory only"**:
  the acts on data (Newer file, Folder, Drive, Column kinds, Add a column, Link with another file, Edit the figures) stand on the
  data source's page, once; a dashboard only reads. A move, never a removal of a capability.
- **"House typeface in all three"** (the owner's answer of about 15:40 UTC): the cells typed into in Edit the figures, in Bring
  your figures' "Type in" and in the editing screen's Bring figures wear the app's own typeface.

## What the owner sees after DA3c3

- **The data source's page has one more tool, "Edit the figures"**, an icon tile in the row at the right of its head (the words on
  hover and as the accessible name), shown for exactly the sources that have it on a dashboard today: figures typed or pasted, and
  a small table read from a file (up to 59 rows and 12 columns; a larger one is changed with a newer file, as today).
- **A click turns the page's own table into cells to type in** (the one grid in its edit mode: a first row with the names of the
  columns, a row per line, add a row, add a column, a paste lands as cells), with **Save the figures** and **Cancel** under it and
  the words of today (what could not be read is said under the grid; nothing is changed until Save). The search, the sort and the
  filters stand away while the cells are typed in and come back after.
- **After Save the reader stays on the page** and sees the table with the new figures and the head's line (rows, columns); every
  chart drawn from them keeps its form and place and shows the new figures when its dashboard or slide is opened next; "No longer
  there: …" is said as today.
- **A dashboard made from a file no longer has the tile "Edit the figures"**: its button "Open in Data Factory" leads to it.
- **A chart's own "Edit the figures" stays exactly as it is** (the three dots of a chart on a slide or of a tile on a dashboard,
  the window that opens there): it is the chart's own act where the chart stands, the core engine's one head for slides and
  dashboards, and not this step's. The line of the window Your data sources stays too (DA3b3).
- **The head's line says when the newest file was loaded** (today "loaded …" keeps the date of the first file after a newer one
  was used: DA3c2's worker found it).
- **The typed cells wear the house typeface** in the three places the owner named.
- No row of Admin Control.

## What to build

- **Rules first, where a rule is new**: whether a source's figures can be typed (`pgCells`'s rule: typed, or small) is asked of the
  shell as today (`PORTAL.shell.pages.figures(id)`); if the page needs a pure rule of its own (the cells of a record, the record's
  `can` saying so), it goes to `templates/sources.js` with its checks in `tools/check-sources.mjs`. No second copy of `pgCells`,
  `pgTidy` or `pgRetype`.
- **The page (`templates/views/data.js`)**: the tool `#ds-figures` (where `PORTAL.shell.pages.can()` and the source's figures can
  be typed); a click draws the page's grid through `PORTAL.grid` with `mode: "edit"` over `PORTAL.shell.pages.figures(id)` (the
  limits and the words under the grid are the place's: what the window of `templates/views/lib/widgets/window.js`, `openFigures`,
  says today), with `#ds-fig-save` and `#ds-fig-cancel`; Save calls `PORTAL.shell.pages.retype(id, cells)` as it is and draws the
  page afresh in read mode; what it rejects is said under the grid. Never a second grid, never a window over the page.
- **The dashboard (`templates/views/sheet.js`)**: `sheet-figures` **deleted from its code** (not hidden), with its styles and
  words where nothing else reads them. `openFigures` and the chart head's entry `figures` (`chead.js`, `hand.js`, `window.js`,
  `reading.js`) are not touched.
- **The date of the newest file**: the smallest right way that the head's line (and the tile on the home) says when the newest
  file was loaded, by hand, by a folder or by a drive (`pgSave` already hands `when` to the keeper; `pgRetype` is no newer file).
  If it needs one more kept value, it is a value on the kept record, cleaned by the rule that cleans the record, and a record
  kept before reads as today. Say in your report what you chose.
- **The typeface** (`templates/styles/gridedit.css` only; never `templates/editor/`): the typed cells of the grid's edit mode
  wear the app's own typeface through the theme's step (no value written: `python3 tools/tokens.py --check`), so the three places
  follow by themselves; if a place overrides it under its own window's name, that override goes.
- **The Help** (`templates/help/manual.json`, three languages): the entry of Edit the figures says both ways (a chart's three
  dots; a dashboard > Open in Data Factory > Edit the figures) and its spot for the page points there; then
  `node tools/make-guide.mjs`.
- **Words** in French and Spanish for anything new on screen.

## Shared files you touch, and how

- `templates/views/sheet.js`, `templates/shell/documents.js` are also worked on by the slides round: change only the lines named
  above; merge `origin/main` into your branch before your last checks.
- `tools/check-served.js`: the places that read `#sheet-figures` (about line 2990, and PT1's row of tools about line 24932) and
  `tests/test_pagetools.py` are brought to what the app does now, each with a note naming this step (the rule of WK1): never
  loosened, never deleted. The blocks that open Edit the figures from a chart's three dots stay as they are and must still pass.
  Find every other reader with a search before you start.
- Never `templates/editor/`.

## Checks

- A walkthrough block of your own, "Edit the figures on a data source's page (plan step DA3c3", in `tools/check-served.js` before
  the walk's end: the tool stands on the page of a typed source and of a small file's and not on a large file's, and not on the
  dashboard; a click shows the cells (the walk reads `input[data-r][data-c]`, row 0 the headings); a figure changed and saved shows
  in the page's table, the reader stays on the page, the dashboard's chart shows it when opened next and keeps its form and place;
  a column renamed says "No longer there"; Cancel changes nothing; an empty grid is refused in words; a paste lands as cells; a
  chart's three dots still open the window on a slide and on a dashboard; the date after a newer file; the typed cells' typeface
  is the app's in the three places; a phone's width; French.
- Run: the unit tests (all of them, **again after your last change**), `python3 tools/tokens.py --check`,
  `node tools/check-sources.mjs`, `check-grid.mjs`, `check-barplan.mjs`, `check-core.mjs`, `check-help.mjs`,
  `node tools/make-guide.mjs --check`, `python3 -m engine build` (commit `site/`), `python3 -m engine build --test`, and with
  `node tools/check-block.js "// ---- <first words of the block's comment>" "// ---- <the next block's>"` your own block, every
  block you changed, DA2b's block (the grid's edit mode), DA3a's, DA3c1's and DA3c2's (name each with its result; one that failed
  on main before you is named as such, not fixed). Never the full walk.
- Screenshots of the page in read and in edit mode (light, dark, 390 wide) looked at before you report; none in the repository.

## Done when

The pull request from `claude/da-da3c3` into `main` is open (not a draft), mergeable, with the rules written into
`.claude/rules/data.md` (one line each) and `docs/reference/data.md` (in full), the decisions in `docs/adr/index.md`, the plan's
step marked in `docs/plan-data.md`, and you have sent the coordinator a report in plain words: what the owner sees and where, what
you built, each check and its result, what you found that is not yours (left, named), and any question for the owner. Do not merge.
If the step grows past a short session, stop at a clean point, say what is left, and report: the coordinator cuts the rest into a
step of its own.
