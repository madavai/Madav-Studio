# TE1c: the acts of one table engine, and its rules at volume (the worker's brief)

Written 23 December 2026 by the data build's fifth coordinator (`session_01AxkzwaS5fEBkp1SgDSqFz3`). The third step of the one
table engine, after TE1a (#779) and TE1b (#800). Read first `docs/briefs/TE.md` (whole), `docs/briefs/TE1b.md` and the decisions
9300 to 9311 with TE1b's text in `docs/reference/data.md`; `CLAUDE.md`, `AGENTS.md` (your role: worker), `.claude/rules/data.md`,
`.claude/rules/canvas.md` (the table: S13a to S13c, N15a to N15f), `.claude/rules/everywhere.md`, `.claude/rules/checks.md`.
Decisions 9312 to 9323. Branch `claude/da-te1c`. Rules only: no new control on screen.

## The owner's words this step carries out

"One table engine ... Whenever a user draws a table, be it in a dashboard, be it in a presentation, be it in a data source, or be
it in future capabilities, it has to be one engine." "Don't delete the existing." "No ceiling, 250,000 fast."

## What the owner sees after TE1c

Nothing looks different. The product: a sheet can be given everything a table can be given, at 250,000 rows, and a save keeps it.
TE2b draws it, TE2a and TE3 give the controls.

## What to build

1. **The acts, each `PORTAL.cells.act(sheet, a) -> sheet`, never in place**, over the selection as values (cells, whole columns,
   whole rows, several ranges: say how several ranges are written, TE2a asks it): the number format and its decimals; the borders
   (all, outside, inside, a side, none; colour and width as the table has them); a look of words (what `PORTAL.canvas.fmt` holds:
   bold, italic, underline, size, colour, alignment, wrap); clear the look, clear the words, clear both; merge and unmerge (what is
   covered is handed on or refused exactly as the table does it today); the table's switches and style (`head`, `band`, `total`,
   `fcol`, `lcol`, `bcol`, `st`, `fit`, `cpad`, `fzr`, `fzc`); a colour-by-value rule added, changed, removed (`cv`); a column's
   list or ticks (`dv`); hide and show rows and columns; a group (`gb`); a filter's value (`fl`). `why` says in words what cannot
   be done. What the table cleans stays cleaned by the table's own cleaner: ask it, never copy it.
2. **A whole column or a whole sheet given a look costs no object a cell.** A format, a border or a look put on a whole column at
   250,000 rows is held once for the column (or the band), and a cell's own wins over it. Say how it is held, what `look`, `nf`
   and the rest answer, and how a row inserted, a sort and a paste treat it. The seam (`table(s)`) writes it out cell by cell, so
   the round trip of TE1b still holds.
3. **Sort, as an act on the rows** (one or several columns, up or down, head and total rows staying): whole rows move with their
   looks, heights, merges refused in words where a merge crosses rows; formulas follow as the one engine says (state what a
   formula in a sorted row reads, as [a spreadsheet program] does it: its own row's cells move with it). **And sort, filter and
   search as an order over the sheet's rows, with nothing moved** (what TE2c and TE2d need for a view): one pure rule, with a memo
   as `PORTAL.grid.order` has it; grow that rule or ask it, never a second.
4. **The table's rules in forms that hold at volume** (`docs/briefs/TE.md`, "At 250,000 by 50 no table rule may run as it is"):
   what one cell shows (`tsay`'s answer for a cell of a sheet: its words by its number format, its look, its borders, its colour
   by value) asked for the cell alone when it is drawn, with a column's facts for colour by value (smallest, largest, the top
   ones, the duplicates) worked out once per column and forgotten only when that column changes; the shown rows; a total's and a
   group's figures late. The same answer as the table's own rule for every table of the corpus: held by the check.
5. **`tlook` and `sparkCols`** (`templates/canvas/slides.js`): their facts for colour by value come from the rules file, the
   drawing stays (TE1a named this cut). The one change allowed in `templates/canvas/`; not one pixel moves.
6. **Find and replace at volume** (for TE2f): `tfind` and `trepl`'s rule over a sheet, in runs, whole sheet or the selection,
   whole word or part, capitals or not, in formulas or in what shows; replace all is one act and one step of Undo.
7. **A save keeps all of it**: `pgSheet` and `pgRetype` in `templates/shell/documents.js` name the kept lists one by one (`fm`, `f`,
   `at`), so a save drops what TE1b added (`nf`, `bd`, `runs`, `r`, `mg`, `hr`, `tb`). They hand the kept lists on by the one list
   TE1b made (`PORTAL.sources.SHEET_LISTS`), so a later list needs no line there. A row left out because it is empty and a
   word trimmed by `pgWord` must not shift or lose what stands beside them.
8. **TE1b's named limits**, each mended or said why not: paste and fill over a merge; `tbDelRow` and `tbDelCol` drop `nf` as a
   merge hands on.

## What not to do

No drawing and no control (TE2, TE3); no per cent change (TE1d); no Remove duplicates or text tools yet (their own step); the 60
by 12 limit stays (TE4); `templates/grid.js` and `templates/views/data.js` are not touched unless `order` grows (then those lines
alone); section 17's EN steps run beside in `templates/shell/`: the fewest lines there.

## Checks

- Every act at 250,000 by 50 under a ceiling of `visits()` that says what it guards (`tools/check-cells.mjs`, new parts); TE1b's
  round trip on the whole corpus after each act that a table has too: the act on a sheet, then `table(s)`, equals the editing
  screen's own act on the table; the kept record read back equal, through the store's parts.
- The unit tests (all, again after your last change), `python3 tools/tokens.py --check`, `node tools/check-cells.mjs`,
  `check-canvas.mjs`, `check-store.mjs`, `check-tables.mjs`, `check-sources.mjs`, `check-grid.mjs`, `check-parts.mjs`,
  `check-figures.mjs`, `node tools/perf/budget.js`, `python3 -m engine build` (commit `site/`), `python3 -m engine build --test`.
- With `node tools/check-block.js` (a block ends at the next comment that begins with two spaces and `// ---- `): DA4a2, DA4a3,
  DA4c1, DA4g2, S13a, N15b, N15d.
- `beforeAppKB` is 6,600 (the owner's word of 23 December): say what the page measures before and after; past it, stop and ask.

## Done when

The pull request from `claude/da-te1c` into `main` is open, ready, mergeable, the rules written (one line each in
`.claude/rules/data.md`, 200 lines at most; the full text in `docs/reference/data.md`), and you have reported to the coordinator:
the list of acts with their values, how a whole column's look is held, how several ranges are written, the volume figures, shared
files changed, decisions, limits. No product name of another company in any file. Do not merge.
