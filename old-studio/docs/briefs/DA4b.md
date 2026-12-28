# DA4b: formulas by clicking (the worker's brief)

Written 22 December 2026 by the data build's second coordinator (`session_01AxkzwXmNSnLKWiAv7BRyHJ`). The sheet engine's next part
(`docs/plan-data.md` A7, the row DA4b: "Formulas by clicking: the panel's Formula card, the formula bar, the larger list of
functions"). It stands on DA4a1 (#644: `templates/formula.js`, `PORTAL.formula`; `templates/cells.js`, `PORTAL.cells`) and DA4a2
(#660: the handmade sheet, `sheetEdit` in `templates/grid.js`, `sheetMenu`, `sheetPane`, `sheetDo` in `templates/views/data.js`):
read their sections in `docs/handoff-data.md` "Steps built" and their rules lines first. Read `CLAUDE.md`, the rule files
`.claude/rules/data.md`, `data-page.md`, `canvas.md` (a table's formulas, N15c), `ui.md`, `everywhere.md`, `checks.md`;
`docs/plan-data.md` A7 whole; `docs/handoff-data.md` D-2. Decisions 9156 to 9163 (`docs/adr/index.md`: extend the data build's
line). Runs on Fable.

## The owner's words this step carries out

- A7: "Keep the user experience great, with simplicity, and avoid the user typing. Do your best for the user to select, click,
  and use the functionality." A formula is built from picks (what it does from cards in plain words, its cells or columns by a
  click in the sheet or from a list, a preview of the result); typing a formula stays possible in the formula bar and is never
  the only way.
- 22 December 2026, how far DA4b reaches: **"Data Factory now, slides later"**: the card and the bar are built on the handmade
  sheet; the new functions go into the one shared formula file, so a table on a slide or a dashboard works them out at once;
  the card on a slide's or a dashboard's table is the slides round's to switch on (`templates/editor/` is not changed). Build
  the card as values (a description the editing screen's pane could show unchanged), and say in your report exactly what the
  slides round must add to show it.

## What the owner sees after DA4b

- **A formula bar over the handmade sheet** (Edit the figures): it shows the cell in hand's address and its formula or words;
  what is typed there goes into the cell; a formula's references are lit in the sheet in the colours of the bar's words.
- **The right panel gains a Formula card** (the same panel, `PORTAL.panel`): "What should this cell show?" as cards in plain words,
  in groups (Add up, Average, Count, Smallest and Largest, If … then, Round, Join words, A part of words, Dates: today, days
  between, month of; Look at another cell); a card picked asks its parts one at a time, each **picked by a click or a drag in
  the sheet** (the range shows in the card as B2:B9 with its first values) or chosen from a short list, never typed unless the
  reader wants to; a live preview of the result under the card; Put it in the cell. A cell that holds a formula opens the card
  filled in, in plain words ("Adds up B2 to B9"), each part a chip that can be picked again.
- **More functions** in the one formula engine (so slides' and dashboards' tables have them at once): propose the list in your
  report and build the common set a spreadsheet program's everyday user expects that N15c lacks (e.g. ROUND, ROUNDUP,
  ROUNDDOWN, ABS, SUMIF, COUNTIF, AVERAGEIF, COUNTA, AND, OR, NOT, IFERROR, CONCAT, LEFT, RIGHT, MID, LEN, TRIM, UPPER, LOWER,
  TODAY, YEAR, MONTH, DAY, DATEDIF or days between); each with its words in the three languages and its Help line; what a file
  saved and the app does not work out stays "from the file" as today.
- A formula that cannot be worked out says why in words in the card and the cell (the engine's own errors, as on a slide).

## What to build

1. **Rules first, pure**: the new functions in `templates/formula.js` (`PORTAL.formula`; `tools/check-canvas.mjs`'s N15c checks
   stay green unchanged, new checks in `tools/check-cells.mjs` or a part of the canvas's check: say where); a formula **as
   picks and back** (`PORTAL.formula.parts(text)` -> what it does and its parts as values; `PORTAL.formula.write(parts)` ->
   its text; `say(parts)` the plain words through the app's words), so the card is a description, not markup.
2. **The card and the bar** on the sheet (`templates/views/data.js`, the sheet's part of `templates/grid.js`): through
   `PORTAL.panel.build` and the grid's descriptions (`onPick` while a part waits: a click or drag in the sheet answers the
   card and does not move the cell in hand); every change one act of `PORTAL.cells` with the one Undo.
3. **Help and words**: the Help entries (`templates/help/manual.json`, `tests/help_steps.json`), French and Spanish.

## What not to do

- Never change `templates/editor/`, `templates/present/`, `templates/deckfile.js`, `templates/brand.js`; in `templates/canvas/`
  nothing (the formula rules are in `templates/formula.js` now).
- No formula on a file's table (DA4c), no second panel, bar-like window, formula engine or undo.
- A presentation file written with a table that uses a new function must still open in a presentation program: check what
  `templates/deckfile.js` writes for a formula (read only) and say in your report if a new function needs the slides round.

## Shared files, and how

- `templates/formula.js` is read by the slides' tables: the canvas's checks and the walk's N15c, S13a, S13b blocks must pass
  unchanged. `templates/grid.js`, `templates/views/data.js`, `templates/shell/documents.js` are also DA3p2d's (the store, the
  grid's read mode, `pgCells`/`pgSheet` waiting for rows): stay in the sheet's code. Merge `origin/main` before your first
  commit and before your last checks. **Push after every commit.**

## Checks

- The unit tests (all; again after your last change; known on `main`: `test_budgets` dash.addBlock, `test_split` by timing),
  `python3 tools/tokens.py --check`, `node tools/check-cells.mjs`, `check-canvas.mjs`, `check-tables.mjs`, `check-figures.mjs`,
  `check-deckfile.mjs`, `check-grid.mjs`, `check-history.mjs`, `check-help.mjs`, `node tools/make-guide.mjs --check`,
  `python3 -m engine build` (commit `site/`), `python3 -m engine build --test`.
- A walkthrough block of your own, "Formulas by clicking (plan step DA4b", before the walk's end: the bar shows and takes a
  formula; the card builds Add up by a drag in the sheet and the cell shows the sum; If … then built from picks; a cell with a
  formula opens the card in plain words and a part picked again changes it; three of the new functions work out on the sheet
  and on a slide's table (typed there); Undo; French; light, dark and 390 px; no page error.
- With `node tools/check-block.js`: your block, DA4a2's, N15c's, S13a's and S13b's, and the downloaded presentation's block
  once each. Never the full walk.

## Done when

The pull request from `claude/da-da4b` into `main` is open (not a draft), mergeable, with the rules written (`.claude/rules/
data-page.md` and `data.md` by subject, one line each; in full in the references; one line in `.claude/rules/canvas.md` for the
new functions), the decisions numbered, the step noted in `docs/plan-data.md` Part A, and you have reported to the coordinator:
what the owner can try and where, the functions added, what the slides round must add to show the card on a slide's table, the
checks with their counts, the shared files changed, the decisions, the limits, and what failed on `main` and was left. A choice
that is the owner's goes to the coordinator as a question (recommended answer first, with pros and cons). Do not merge.
