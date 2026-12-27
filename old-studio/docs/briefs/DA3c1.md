# DA3c1: the columns' acts move to the data source's page (the worker's brief)

Written 20 December 2026 by the data build's coordinator (`session_01AxkzwZ1qd4m1QBsVYvgsRW`). **A short session: three acts and
their two lines move from a dashboard to the data source's own page; nothing new is invented.** DA3c (the acts on data moved to the
page) is cut in three: DA3c1 the columns' acts (this brief), DA3c2 the file's acts (Upload, Folder, Drive), DA3c3 Edit the figures
in the page's own grid. It is built before DA3b (the Data Factory on the home), which waits for the owner's answers; it depends on
none of them. Read first `CLAUDE.md`, the rule files `.claude/rules/data.md`, `pages.md`, `kpi.md`, `everywhere.md`, `ui.md`,
`checks.md`, `languages.md`, then `docs/briefs/DA.md` (the three sections above the steps and the step DA3) and
`docs/handoff-data.md`, "Steps built" (DA3a above all: the page you build on). This file wins over the group brief. Decisions from
9025 on (`docs/adr/index.md`).

## The owner's words this step carries out (20 December 2026)

"I want to make sure we are not duplicating the same thing in Data Factory and dashboards"; chosen: **"Data Factory only"**: the
acts on data (Newer file, Folder, Drive, Column kinds, Add a column, Link with another file, Edit the figures) stand on the data
source's page, once; a dashboard only reads: its one button "Open in Data Factory". This is a move, never a removal of a
capability: everything each act does today it does after the step, from the data source's page.

## What the owner sees after DA3c1

- **The data source's page has a row of tools**, at the right of its head, as a dashboard's are (icon tiles, the words on hover and
  as the accessible name: observation 304, the class `btn sh-tool ico`): **Add a column**, **Link with another file**, **Column
  kinds**. Each opens the window it opens today, word for word.
- **A column of the reader's own shows in the page's grid**, after the file's columns, with the icon of what it is, and its head
  says it is a column of the reader's own. **Under the head's line the page lists "Your columns" and "Linked"**, each a chip with
  its cross to take it out, as a dashboard lists them today.
- **After a change the reader stays on the data source's page** and sees it: a column added stands in the grid, a kind changed
  shows its new icon, a link is listed.
- **A dashboard made from a file no longer has** the three tiles (Add a column, Link with another file, Column kinds) nor the two
  lines "Your columns" and "Linked" with their crosses: its button "Open in Data Factory" leads to them. A dashboard still draws
  the reader's own columns and the linked figures exactly as before. Its other tools stay where they are in this step (Edit the
  figures, Upload, Folder, Drive, Upload a budget, Save as, Sources, Remove this page).
- No row of Admin Control (these are core to data alone).

## What to build

- **Rules first: `PORTAL.sources.derive(d)`** in `templates/sources.js`: `derive` of `templates/views/sheet.js` (lines 9 to 41)
  moved there as it is, pure (a table in, the table with the reader's own columns worked out; `own` names them), with its checks
  in `tools/check-sources.mjs` (a group, bands, a formula, an empty cell, a column whose base is gone, the filters and the averaged
  figures carried). `views/sheet.js` calls it; no second copy stays. `PORTAL.sources.record` reads the derived table's columns, so
  a column of the reader's own is in `cols` (`own: true`, its words "…, a column of your own" through the app's words); a link is
  in the record as values (`links: [{ id, text }]`: what `linked` of `views/sheet.js` says today; move only the saying, the
  measures stay the dashboard's).
- **The page (`templates/views/data.js`)**: the row of tools (`#ds-column`, `#ds-link`, `#ds-kinds`), shown where
  `PORTAL.shell.pages.can()` says the reader may change pages (as a dashboard's tools); each calls the shell's act as it is
  (`PORTAL.shell.pages.column(id)`, `link(id)`, `kinds(id)`); the lines "Your columns" and "Linked" with the chips
  (`PORTAL.shell.pages.drop(id, "calc" | "links", …)`); the grid over the derived table. The bar's plan for the kind `data` stays
  (Theme and Settings): the tools are the page's, not the bar's.
- **Staying on the page after a change**: `pgAgain(id)` (`templates/shell/documents.js`) opens the dashboard afresh today (the
  engine knows a page's columns from its first drawing). Called from the data source's page it must leave the reader there and
  the page must show the change; the dashboard must still draw right when it is opened next. Find the smallest way that is right
  (the address kept across the reload it does today is one), and check both sides in the walk.
- **The dashboard (`templates/views/sheet.js`)**: the three tools and the two lines **deleted from its code** (not hidden), with
  their styles and words where nothing else reads them. `srcHere`'s button stays.
- **The Help** (`templates/help/manual.json`, three languages): the entries of Add a column, Link with another file and Column
  kinds say where they are now (a dashboard > Open in Data Factory > the tool) and their spots point there; then
  `node tools/make-guide.mjs`. No new entry unless one of the three has none.
- **Words** in French and Spanish for anything new on screen, where the app's words are kept.

## Shared files you touch, and how

- `templates/views/sheet.js`, `templates/shell/documents.js` are also worked on by the slides round: change only the lines named
  above; merge `origin/main` into your branch before your last checks.
- `tools/check-served.js`: the walk's blocks that press `#sheet-column`, `#sheet-link` or `#sheet-kinds` (about lines 2627 to
  2660) and the block that reads the dashboard's row of tools by its ids and names (about line 24911, step PT1) are brought to
  what the app does now, each with a note naming this step (the rule of WK1: a check out of date is brought to what the app does
  and names the step that changed it); never loosened, never deleted: what they proved they still prove, from the data source's
  page. Find every other reader of the three ids and the two lines with a search before you start.
- Never `templates/editor/`.

## Checks

- `tools/check-sources.mjs` grown (derive; the record's own columns and links).
- A walkthrough block of your own, "The columns' acts on a data source's page (plan step DA3c1", in `tools/check-served.js` before
  the walk's end: the three tools stand on the page and not on the dashboard; a column added (each of the three kinds) shows in the
  grid and on the dashboard's filters or measures as before; a kind changed shows its icon and the dashboard draws by it; a link
  made is listed and its figures are on the dashboard; a chip's cross takes a column and a link out; the reader stays on the data
  source's page after each; a phone's width; French.
- Run: the unit tests (all of them, **again after your last change**), `python3 tools/tokens.py --check`,
  `node tools/check-sources.mjs`, `check-barplan.mjs`, `check-grid.mjs`, `check-profile.mjs`, `check-help.mjs`,
  `node tools/make-guide.mjs --check`, `python3 -m engine build` (commit `site/`), `python3 -m engine build --test`, and with
  `node tools/check-block.js "// ---- <first words of the block's comment>" "// ---- <the next block's>"` your own block, DA3a's
  block, the two older blocks you changed, and the block "Your data sources". Never the full walk.
- Screenshots of the page (light, dark, 390 wide) looked at before you report; delete them before your last commit.

## Done when

The pull request from `claude/da-da3c1` into `main` is open (not a draft), mergeable, with the rules written into
`.claude/rules/data.md` (one line each) and `docs/reference/data.md` (in full), the decisions in `docs/adr/index.md`, the plan's
step marked in `docs/plan-data.md`, and you have sent the coordinator a report in plain words: what the owner sees and where, what
you built, each check and its result, what you found that is not yours (left, named), and any question for the owner. Do not merge.
