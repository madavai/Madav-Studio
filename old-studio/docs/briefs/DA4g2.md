# DA4g2: a handmade sheet downloaded with its formulas (the worker's brief)

Written 22 December 2026 by the data build's fourth coordinator (`session_01AxkzwZz5yHTn9shkD6jDft`). The second part of
DA4g (`docs/plan-data.md` A7: "Out again: a data source downloaded as a spreadsheet file with its formulas"). Read
`AGENTS.md` (your role: worker), `CLAUDE.md`, the rule files `.claude/rules/data.md` ("The sheet engine's rules", "A
handmade sheet at volume", "More functions and a formula as picks"), `data-page.md` ("Download a data source", "A handmade
sheet on screen"), `everywhere.md` (no product name of another company anywhere: a file's kind is named by what it is),
`checks.md`, `docs/briefs/DA.md` ("How a worker works with the coordinator") and the sections of DA4g1, DA4a3 and DA3p2d's
first part under "Steps built" in `docs/handoff-data.md`. Decisions 9250 to 9255. Runs on Opus 5.5 at high effort.

## What the owner will see (say it so in your report; look at each in light, dark and at 390 px)

1. On the page of a data source that is a sheet holding at least one formula, **Download offers a third tile, "With its
   formulas"** beside "With its values" and "As a template" (the one Download window, `PORTAL.present.download`; the
   tile under its own `name` and `icon`). A source with no formula has no such tile (never greyed).
2. The file opens in a spreadsheet program with **each formula a working formula in its cell** and every other cell its
   value; the widths the sheet has; the first row held as today.
3. **A formula the spreadsheet file cannot carry is written as its result**, and the page says once after the download,
   in one calm sentence, how many ("3 formulas were written as their results."); nothing is refused.
4. Brought back in by New data source > Upload, the file reads as any file does (its formulas' results as values:
   the reader is not changed).

## What to build, rules first

- **One pure rule of what a formula becomes in the file**, in `templates/formula.js` between the app's marks:
  `PORTAL.formula.out(text)` -> the file's formula text, or null where it cannot be carried. A line of the one table of
  functions (`FNS`, `MORE`) says its name in the file where it differs and `out: false` where there is none; references
  and ranges are the same letters and numbers; a text in quotes, the separators and the decimal point are written the
  file's way. Read how `parts`, `write` and `refs` already walk a formula: one reader of a formula's text, never a
  second. Checked in `tools/check-cells.mjs` (a new part: every function of `PORTAL.formula.all` either has its `out` or
  says none; twenty formulas there and read back by the check's own small reader of the file's cells).
- **The cells with their formulas**: `PORTAL.sources.sheet(d, o)` grows by the way `"formulas"` (the sheet's own cells
  through `PORTAL.cells`' readers `rows`, `cols`, `raw`, `result`, `width`: never the sheet's shape itself), in slices as
  the other ways are.
- **The one writer** `PORTAL.sheet` (`templates/views/lib/kpihost.js`): a cell may be `{ f: "<formula>", v: <result> }`,
  written as a formula cell with its kept result; every other cell as today, byte for byte (DA3p2d's pieces stay). It is
  a shared file of the KPI engine: the smallest change, and `tools/check-fileplay.mjs`, `tools/check-deckfile.mjs` and
  the Download blocks of the walk must pass unchanged.
- **Volume**: 250,000 rows by 50 columns with a formula column written in pieces with the screen's turn between; measured
  by `tools/perf/download.js` (grown by the way), said in the reference; nothing refused.
- Help (the entry of Download a data source grows by the third way), the three languages, the rules in
  `docs/reference/data-page.md` in full and one line in `.claude/rules/data-page.md` (it has little room: fold your line
  into the section "Download a data source"), `docs/plan-data.md` A7's row DA4g marked "DA4g2 built", its own walk block
  "DA4g2: a sheet downloaded with its formulas" (the file read back in the walk: a formula cell holds the formula).

## What not to do, and who else is in these files

- Never change `templates/canvas/`, `templates/editor/`, `templates/present/` (the Download window is asked as it is:
  DA4g1 shows how a place hands it a kind of its own), `templates/deckfile.js`, `templates/brand.js`, `templates/fcard.js`.
  No row in `templates/register.json`. A slide's and a dashboard's table are not touched (their own download stays).
- **DA5a** (#726, merging soon) is in `templates/sources.js` (`record`, `column`), `templates/grid.js` and
  `templates/views/data.js` (`chk*`); **DA4e1** (starting beside you) is in `templates/grid.js` (read mode's heads),
  `templates/sources.js` (a new `look`) and `templates/views/data.js` (the column's card). In `templates/views/data.js`
  change only the lines that offer Download's kinds. Merge `origin/main` before your first commit, when the coordinator
  says one of them merged, and before your last checks. **Push after every commit.**

## Checks

The skill `check-step`: the unit tests, `python3 tools/tokens.py --check`, `check-cells`, `check-sources`,
`check-fileplay`, `check-help`, `node tools/make-guide.mjs --check`, and with `node tools/check-block.js` your own block
and the blocks DA4g1, DA3c4c, DA4a2, DA4a3 and N15c ("A table's formulas"), each once. Open a draft pull request, mark it
ready when the checks pass, and report to the coordinator (`session_01AxkzwZz5yHTn9shkD6jDft`) as `docs/briefs/DA.md`
says. A choice that is the owner's comes to the coordinator as a question, the recommended answer first.
