# TE1b: the one cell shape, and a lossless seam between a table and a sheet (the worker's brief)

Written 23 December 2026 by the data build's fifth coordinator (`session_01AxkzwaS5fEBkp1SgDSqFz3`). The second step
of the one table engine; TE1a is merged (#779: the table's rules stand in `templates/cells.js` as
`PORTAL.cells.rules`, the canvas reads every name from there). Read first `docs/briefs/TE.md` (whole),
`docs/briefs/TE1a.md`, `CLAUDE.md`, `AGENTS.md` (your role: worker), `.claude/rules/data.md` ("The sheet engine's
rules, first part", "A handmade sheet at volume", "A data source kept in parts", TE1a's lines), `.claude/rules/
canvas.md` (the table: S13a to S13c, N15a to N15f), `.claude/rules/everywhere.md`, `.claude/rules/checks.md`;
`docs/reference/data.md` where TE1a wrote what it learnt. Decisions 9300 to 9311. Rules only: no screen.

## The owner's words this step carries out

"I do not want to see two engines: one table engine ... Whenever a user draws a table, be it in a dashboard, be it in
a presentation, be it in a data source, or be it in future capabilities, it has to be one engine." "The current table
already has table formatting and table coloring, so don't delete the existing." And (22 December, D-20): "No ceiling,
250,000 fast."

## What the owner sees after TE1b

Nothing looks different. The product: a sheet can HOLD everything a table holds, and a table passed through a sheet
comes back exactly as it was. TE1c gives the acts, TE2b draws it.

## What to build (all in `templates/cells.js`, with its check)

1. **A sheet's cell carries what a table's cell carries.** Beside `t`, `fm`, `f` (and the sheet's own `g`, `sh`): the
   number format `nf`, the borders `bd`, a merge's `cs` and `rs`, a formula's own format `ff`, `r`, and the runs of
   words `runs` (a formula's cell has none, as in the table's cleaner). Cleaned by the ONE cleaner each has
   (`PORTAL.cells.rules`: `cellOf`, `nfOf`, `edgeOf` and the rest; `PORTAL.canvas.fmt` for `f`): never a second
   cleaner. **A plain cell stays its words alone** (a string): an object only where there is more, as today.
2. **Counts beside `fs` and `ls`**, so "does this sheet (this column, this band) hold a number format, a border, a
   merge" is answered without a walk; grown and shrunk by every act that writes a cell, as `fs` and `ls` are.
3. **The table's own values on the sheet**: `head`, `band`, `total`, `fcol`, `lcol`, `bcol`, `st`, `fit`, `cpad`,
   `cv`, `fr`, `fl`, `fzr`, `fzc`, `fd`, `hr`, `hc`, `gb`, `dv`, `ln`, cleaned by the table's own cleaner's rules
   (asked, never copied). **What names a column by its place in a table** (`cv`, `fl`, `dv`, `gb.c`, `hc`, a spark's
   `f`) **is held on the sheet by the column's own id** (`colId`), so an insert, a delete and a move of columns need
   rewrite nothing; **what names a row by its place** (`hr`, a merge's place) follows inserts, deletes and moves of
   rows through the sheet's own note of them (`tr`), as a formula's references do. Say in your report which you
   chose where the two could differ, and why.
4. **The seam, lossless both ways.** `sheet(o)` reads a table whole (every cell key and every table key above, the
   places turned into ids); `table(s)` writes it back (ids turned into places); `more(s)` and what a record keeps of
   a sheet (`{ v: 2, n, at?, cw, rh, fm, f }`, decision 9210) grow by short lists of the same kind (`nf`, `bd`, `mg`
   for merges, and the table's values as one small object), a record kept before reads as it is (no migration; say
   whether `v` stays 2 and why). The store's one rule of parts (`PORTAL.sources.parts`, `bulk`, `whole`, `pieces` in
   `templates/sources.js`) cuts the new long lists as it cuts `fm`, `f`, `at`: grow that one rule (it is the data
   build's file), never a second cut. `rich` says a sheet holds more than its words for the new things too.
5. **Its check**, `tools/check-cells.mjs` (new parts) and `tests/test_cells.py`: (a) **round trip**: for every table
   of the canvas's own corpus (the tables `tools/check-canvas.mjs` and `tools/check-store.mjs` use) and a set made to
   hold every key at once, `table(sheet(T))` deep-equals the canvas's own clean `table(T)`; (b) kept and read back:
   `sheet(more(s) + words)` gives the same sheet, through `PORTAL.sources.parts` and `whole` at more than 25,000
   entries a list; (c) inserts, deletes and moves of rows and columns on a sheet that holds merges, hidden rows and
   columns, a filter, a colour-by-value rule, a group and a list of values: each still names the same column and row
   after; (d) **volume**: at 250,000 by 50 with plain cells, `sheet(o)` and every existing act visit no more cells
   than before this step (`visits()`; the existing ceilings of part 13 unchanged); a sheet of plain strings holds no
   more memory per cell (no object per cell, no key per cell: say how you checked).

## What not to do

- No act that SETS these things (TE1c), no drawing (TE2b), no behaviour change of a slide's or a dashboard's table:
  `templates/canvas/` is read, not changed (if the seam needs a name the canvas does not yet read from the rules,
  ask the coordinator; the table's files are the data build's since the owner's word of 23 December, but this step
  needs none).
- `table(s)` at volume stays what it is (a cell an object): it is for small sheets (a slide, a download); do not make
  a large sheet pass through it anywhere.
- The 60 by 12 limit: `sheet(o)` takes a table of any size; nothing here reads `LIMITS.rows` or `cols`.
- `templates/grid.js`, `templates/views/data.js`, `templates/shell/` are not touched (section 17's EN steps and DH2
  are in them).

## Checks

- The unit tests (all; again after your last change), `python3 tools/tokens.py --check`, `node tools/check-cells.mjs`,
  `node tools/check-canvas.mjs`, `node tools/check-store.mjs`, `node tools/check-tables.mjs`,
  `node tools/check-sources.mjs`, `node tools/check-grid.mjs`, `node tools/check-parts.mjs`,
  `node tools/perf/budget.js` (the `sheet.*` and `data.*` steps unchanged), `python3 -m engine build` (commit
  `site/`), `python3 -m engine build --test`.
- With `node tools/check-block.js`, each once: "A handmade sheet (plan step DA4a2", "DA4a3: a handmade sheet with no
  ceiling", "Formulas by clicking (plan step DA4b", "DA4c1: a file's data source edited freely", "Download a data
  source … with its formulas" (DA4g2), "Tables on a slide (plan step S13a", "A table's formats (plan step N15b".

## Done when

The pull request from `claude/da-te1b` into `main` is open (not a draft), mergeable, with the rules written (one line
each in `.claude/rules/data.md`; it is near its 200 lines: split the sheet engine's rules into a file of their own,
`.claude/rules/data-sheet.md` with its reference `docs/reference/data-sheet.md` and its row in `CLAUDE.md`'s table
ONLY if the coordinator says so: ask first, since `CLAUDE.md` changes on the owner's yes), the decisions numbered,
and you have reported to the coordinator: the cell's shape as kept, the counts, where a column and a row are named
by id and by place, the lists a record keeps, the round trip's corpus and counts, the volume figures before and
after, the shared files changed, the decisions, the limits, what failed on `main` and was left. Never write a
product name of another company into any file. Do not merge.
