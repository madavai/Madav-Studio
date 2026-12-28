# TE1a: the table's pure rules in the one rules file (the worker's brief)

Written 23 December 2026 by the data build's fifth coordinator (`session_01AxkzwaS5fEBkp1SgDSqFz3`). The first step of
the one table engine. Read first `docs/briefs/TE.md` (the map: read it whole), `CLAUDE.md`, `AGENTS.md` (your role:
worker), `.claude/rules/data.md` ("The sheet engine's rules, first part", "A handmade sheet at volume", "The build's
ways"), `.claude/rules/canvas.md` (the table: S13a to S13c, N15a to N15f, DA4a1), `.claude/rules/everywhere.md`,
`.claude/rules/build.md`, `.claude/rules/checks.md`; `docs/briefs/DA4a1.md` (the precedent: the formula rules' move)
and how it was proved; `docs/handoff-data.md`, D-23's fourth part. Decisions 9270 to 9279. Runs on Fable.

## The owner's words this step carries out

- 23 December 2026: "I do not want to see two engines: one table engine. In other words, one [spreadsheet] capability
  used everywhere. Whenever a user draws a table, be it in a dashboard, be it in a presentation, be it in a data
  source, or be it in future capabilities, it has to be one engine." And: "the current table already has table
  formatting and table coloring, so don't delete the existing."
- Section 17's coordinator (whose files `templates/canvas/` are) agreed this move on 23 December: "YES ... word for
  word NOW, before EN5 and EN7", on three conditions written under "What not to do".

## What the owner sees after TE1a

Nothing looks different: a table on a slide and on a dashboard, a handmade sheet and every file work exactly as before.
The product is that a table's rules stand in one file that the sheet can ask, which TE1b to TE2d put on screen.

## What to build

1. **The one rules file is read with the canvas.** `templates/cells.js` (`PORTAL.cells`) becomes the canvas's part
   right after `../formula.js` (`templates/canvas/parts.txt`), so the app, a downloaded file and every check that reads
   the canvas have it; its reads of the canvas, the formula engine and the grid are already lazy (`C()`, `F()`,
   `G.PORTAL.grid.paste`): keep them lazy. Bring `templates/shell.html`, `tests/test_cells.py` (the read order it
   asserts), the head of `tools/check-cells.mjs` and whatever lists the canvas's parts (`tools/check-parts.mjs`,
   `engine/build/`, `tools/perf/sizes.py`: say what a downloaded file grows by) up to date. If reading it there cannot
   be made to hold (say exactly why), the fallback is one new pure part `../cellrules.js` that `cells.js` asks: ask
   the coordinator before taking it.
2. **The move, word for word.** From `templates/canvas/tables.js`: the styles and switches (`TMIN`, `TPAD`, `HAIR`,
   `FIRM`, `RULE`, `TSTYLES`, `TSTYLE`, `TPARTS`), the cell (`CELL_F`, `SIDES`, `edgeOf`, `cellOf`), number formats
   (`NFS`, `NF_P`, `NF_NG`, `nfOf`, `moneySigns`, `tnum`, `roundUp`, `apartBy3`, `curSign`, `tfmt`), dates (`MON`,
   `DAY0`, `monthOf`, `dayNo`, `tdate`, `tdfmt`, `tdOf`), colour by value's values (`CVS`, `CV_OP`, `cvOf`), merges
   (`tcover`, `thid`), the cleaner `table(o)`, filters (`FLS`, `flOf`), tools (`dvOf`, `tbody`, `ttick`), what a cell
   says (`tsay`). From `templates/canvas/tabletools.js`: `tshow`, `tview`, `tvals`, `tgroups`, `tkeep`, `tfind`,
   `trepl`. They move into the rules file in **an inner scope of their own** (the file has names of its own with other
   meanings: `whole`, `words`, `table`, `sheet`, `cellOf`, `more`, `paste`, `fill`, `look`, `colour`; the moved rules
   keep the canvas's `whole`, which rounds and answers `undefined`), under one name, `PORTAL.cells.rules` (or the name
   you find fits the file: say it). What they ask of the canvas (`LIMITS`, `isObj`, `num`, `whole`, `words`, `colour`,
   `fmt`, `runs`, `CELLS`, `RUNS_ON`, `seriesOf`, `orderOf`, `PORTAL.SIGNS`, `PORTAL.sign`, `tres` and the formula
   engine) is **handed in once** by the canvas, as `PORTAL.formula.reads` is (`templates/canvas/tables.js`, about line
   395): never a second copy of a helper.
3. **The canvas keeps answering under the same names.** `tables.js` and `tabletools.js` keep every moved name as a thin
   call (`PORTAL.canvas.tshow`, `tview`, `tvals`, `table`, `tfmt`, `tnum`, `cellOf`, `TSTYLES` and the rest; the
   exports of `guides.js` unchanged), so nothing in `templates/canvas/`, `templates/editor/`, `templates/present/`,
   `templates/views/` or a check that asks them changes. What the formula engine is handed (`tnum`, `tdate`, `tdOf`,
   `dayNo`, `roundUp`, `apartBy3`, `MON`, `DAY0`) stays the same names: `templates/formula.js` is not changed.
4. **Left where it is, and say so in your report**: `tcols` (a slide's inches), `tfigs` and `LFORMS`, the file writers
   and the workbook reader, `tlink`, `tfMenu` (element code); **`tlook` and `sparkCols` in
   `templates/canvas/slides.js`** (they mix the palette, the style, colour by value and the borders; TE1c gives the
   sheet its own count-guarded rule and a later step makes them one: write down what you learn about cutting them).
5. **Proved**: a diff of the moved text against the old shows only its new place and the hand-in (say how you proved
   it, as DA4a1 did); a guard in `tests/test_cells.py` like its lines for the formulas ("the table holds none of them":
   each moved name in `tables.js`/`tabletools.js` is a thin call; no second definition anywhere in `templates/`);
   the line of the merged engine in `tests/test_core_engine.py` (`ONCE` or the list that fits: read how the formula
   engine and `PORTAL.cells` are held there, and add the table's rules as a single point with a planted case).

## What not to do (section 17's three conditions among them)

- **Rules only**: no menu, card, window or element code moves or changes (`tfMenu` and the editing screen's parts are
  being changed by section 17's EN2 right now). Nothing in `templates/editor/` or `templates/present/`.
- **The same names**: nothing that asks the canvas changes.
- **One step at a time in those files**: section 17 holds its EN5 until this step is merged; before your first commit
  and before you report, list the open pull requests
  (`gh api "repos/DTCKit/DTCKit/pulls?state=open&per_page=50"`) and name any that touches `templates/canvas/`.
- No behaviour changes: no new format, no per cent change (TE1d), no new cell shape (TE1b), no screen. The 60 by 12
  limit stays (TE4): do not bake it deeper; where a moved rule reads `LIMITS`, it reads what is handed in.
- No word-for-word text is "tidied": a rule that looks wrong is reported, not mended here.

## Checks

- The unit tests (all; again after your last change), `python3 tools/tokens.py --check`, `node tools/check-canvas.mjs`,
  `node tools/check-store.mjs`, `node tools/check-tables.mjs`, `node tools/check-cells.mjs`, `node tools/check-grid.mjs`,
  `node tools/check-parts.mjs`, `node tools/check-figures.mjs`, `node tools/check-deckfile.mjs`,
  `node tools/check-core.mjs`, `node tools/perf/budget.js` (the `sheet.*` and `data.*` steps unchanged),
  `python3 -m engine build` (commit `site/`), `python3 -m engine build --test`. The canvas's checks pass **unchanged**.
- With `node tools/check-block.js`, each once: the walk's blocks "Tables on a slide (plan step S13a", "A table's look
  (plan step S13b", "A table's cells and the extras from a spreadsheet (plan step S13c", "A table's filters (plan step
  N15a", "A table's formats (plan step N15b", "A table's formulas (plan step N15c", "A table's tools (plan step N15d",
  "A spreadsheet's table brought in whole (plan step N15f", "A table on a dashboard as on a slide (plan step U3b",
  "A handmade sheet (plan step DA4a2", "DA4a3: a handmade sheet with no ceiling", and the downloaded presentation's
  and the downloaded page's block that holds a table. Never the full walk.

## Done when

The pull request from `claude/da-te1a` into `main` is open (not a draft), mergeable, with the rules written (one line
each in `.claude/rules/data.md` and `.claude/rules/canvas.md`, in full in `docs/reference/data.md` and
`docs/reference/canvas.md`), the decisions numbered (9270 on; extend the data build's line in `docs/adr/index.md`),
and you have reported to the coordinator: how the move was proved word for word, each moved name and its thin call,
what was handed in, what a downloaded file grew by, the checks with their counts, the open pull requests that touch
`templates/canvas/`, what you learnt about `tlook`, the decisions, the limits, and what failed on `main` and was left.
Do not merge.
