# DA4a1: the sheet engine's rules, first part: the formula rules made one file, and a sheet's own rules (the worker's brief)

Written 21 December 2026 by the data build's second coordinator (`session_01AxkzwXmNSnLKWiAv7BRyHJ`). The sheet engine
(`docs/plan-data.md` A7: "One engine: the table engine of slides and dashboards is the one sheet engine; its formula rules move
into one file read by all three surfaces"; the owner's thirteen requirements, `docs/handoff-data.md` D-6) starts with its
rules, no screen: **DA4a1 (this brief)** the pure rules; DA4a2 the handmade sheet on screen (selection, row numbers, the
right-click menu and the panel); later parts as their briefs say. Runs beside DA3p2b and DA3e: stay out of their files
(`templates/ingest.js`, `templates/shell/documents.js`, `templates/views/data.js`). Read first `CLAUDE.md`, the rule files
`.claude/rules/data.md` ("The build's ways"), `canvas.md` (the table and its formulas: step N15c), `everywhere.md`, `checks.md`;
`docs/plan-data.md` A7 whole; `docs/handoff-data.md`, D-2 and D-6. Decisions 9128 to 9132 (`docs/adr/index.md`: extend the data
build's line). Runs on Opus 5.5 at high effort.

## The owner's words this step carries out

- 20 December 2026 (A7): "Let's use a single engine. If there is more to be added, let's upgrade the existing table engine."
- 21 December 2026, asked whether this step may move the formula rules out of `templates/canvas/tables.js`, which the data build
  had never been allowed to change: **"Allow this one move"**: the formula rules move word for word into one shared file;
  `tables.js` reads them there; nothing else of `templates/canvas/` changes; slides' table checks pass unchanged.

## What the owner sees after DA4a1

- Nothing looks different: a table on a slide or a dashboard works out its formulas exactly as before. The product is the
  rules and their check, which DA4a2 puts on screen.

## What to build

1. **The move** (the one exception to the fence, the owner's word above): the formula part of `templates/canvas/tables.js`
   (from "a table's formulas (plan step N15c" about line 393 to the end of what `formula`, `tcalc`, `tres` need, about line
   790) moves **word for word** into `templates/formula.js`, `PORTAL.formula` (pure: values in, values out; no element, no
   clock), read before the canvas in `templates/shell.html` (and in a downloaded file wherever the canvas is: check
   `engine/build/` and `templates/**/parts.txt`); `tables.js` keeps its names (`tcalc`, `tres`, `formula`, …) as thin calls of
   `PORTAL.formula`, so nothing else in `templates/canvas/`, `editor/`, `present/` changes. A diff of the moved text against
   the old shows only its new place (say how you proved it). The canvas's own checks pass unchanged (`tools/check-canvas.mjs`,
   `tests/test_canvas.py`, the walk's blocks of N15c and the slide tables').
2. **A sheet's own rules, pure** (`templates/cells.js`, `PORTAL.cells`; the name `PORTAL.sheet` is the spreadsheet writer's,
   leave it): a handmade sheet as values (`{ rows: [[cell]], cw, rh }`, a cell the table's own shape so one engine reads both),
   and the acts the owner listed, each `(sheet, act) -> sheet` and never in place: select (a cell, a range, whole columns and
   rows, all; shift and drag as ranges), insert a column to the left and a row above, delete them, move columns and rows,
   the fill handle (a series of figures, months and days; a formula shifted by `PORTAL.formula.shift`), paste that grows the
   sheet past its edge, a mass edit of the chosen cells, a colour on chosen cells as a look (`PORTAL.colour`'s names, never a
   value of its own); the limit the table engine holds for a handmade sheet (5,000 rows by 200 columns, the plan's), said in
   words, never a crash. A formula's references follow an insert, a delete and a move (the existing `shift`/`follow` rules).
3. **Its check**, `tools/check-cells.mjs` run by `tests/test_cells.py`: every act on small sheets with known results; the
   formulas after inserts, deletes and moves; the fill handle's series; a paste of a block from a spreadsheet program's
   clipboard text (tabs and new lines) that grows the sheet; the limit; the same acts twice give the same sheet; at 5,000 by
   200 an act under a fixed count of cell visits (a budget on counts, no milliseconds).

## What not to do

- No screen, no panel, no menu (DA4a2). No change to how a table on a slide or a dashboard looks or works.
- In `templates/canvas/` only the move of step 1; nothing in `editor/`, `present/`, `deckfile.js`, `brand.js`.
- Never a second formula engine: `PORTAL.cells` calls `PORTAL.formula`.

## Shared files, and how

- `templates/canvas/tables.js` is the slides round's: **before your first commit and again before you report, list the open
  pull requests (`gh api "repos/DTCKit/DTCKit/pulls?state=open&per_page=50"`) and name any that touches it** (the coordinator
  merges around them). Merge `origin/main` before your first commit and before your last checks. **Push after every commit.**

## Checks

- The unit tests (all; again after your last change), `python3 tools/tokens.py --check`, `node tools/check-canvas.mjs`,
  `node tools/check-cells.mjs`, `node tools/check-tables.mjs`, `node tools/check-figures.mjs`, `python3 -m engine build` (commit
  `site/`), `python3 -m engine build --test`.
- With `node tools/check-block.js`: the walk's blocks of N15c (a table's formulas) and of a slide's table (S13a, S13b), and the
  downloaded presentation's block (the formulas in a file written). Never the full walk.

## Done when

The pull request from `claude/da-da4a1` into `main` is open (not a draft), mergeable, with the rules written (in `.claude/rules/
data.md` one line each, in full in `docs/reference/data.md`; one line in `.claude/rules/canvas.md` saying the formula rules
stand in `templates/formula.js`, in full in `docs/reference/canvas.md`), the decisions numbered, the step noted in
`docs/plan-data.md` Part A, and you have reported to the coordinator: how the move was proved word for word, the acts and their
checks with counts, the shared files changed, the open pull requests that touch `tables.js`, the decisions, the limits, and
what failed on `main` and was left. Do not merge.
