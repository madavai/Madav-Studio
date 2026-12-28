# DA3p1: volume and speed, first part: the row limit lifted, and the app measured at 100,000 to 1,000,000 rows (the worker's brief)

Written 21 December 2026 by the data build's coordinator (`session_01AxkzwZ1qd4m1QBsVYvgsRW`). Step DA3p ("Volume and
speed", `docs/plan-data.md` A8) is cut in two so that no session runs long and the owner sees real figures early:
**DA3p1 (this brief) lifts the stop, measures and guards what is already fast; DA3p2 mends what DA3p1 finds slow** and writes
the line that tells a reader what the app handles (its brief is written from your report). **Measure first: mend only what
this brief names.**

Read first `CLAUDE.md`, the rule files `.claude/rules/data.md` ("One profile of a table", "One grid", "The build's ways"),
`data-page.md` ("A data source's own page", "Link by header", "Download a data source"), `ingest.md`, `kpi.md`, `checks.md`
(the sections PF1 to PF12: how budgets on counts work, `tools/perf/budget.js`, `budgets.json`, the ledger), `everywhere.md`,
and `docs/handoff-data.md`, D-7, D-9 and "Steps built" (DA2a, DA3a, DA3h, DA3c4a, DA4g1). Decisions 9090 to 9094
(`docs/adr/index.md`: extend the data build's line, change no other line).

## The owner's words this step carries out

- 20 December 2026 (D-7): "always, always keep in mind the performance and the capability to handle high-volume data. This is
  super significant. A data source should be able to handle a really good volume of data. Do not set any minimal number of
  rows, columns, or data. Super speed, maximum performance. We should tell the user to handle the maximum volume of data. Give
  me a benchmark: what is the maximum you want to limit to, where the user should not feel the lag". Chosen: **"250,000 rows"**
  as the guarded speed on an ordinary laptop (every click answers at once; sort, filter and search within about a second),
  **never a ceiling**: no hard stop, a larger file is still read.
- 21 December 2026 (D-9): the reader's refusal of files over 200,000 rows is lifted **"Now, as the next step"**.
- "Everything we change into the existing engine becomes the core engine ... If it deviates and creates an issue, highlight it
  to me. I will make a decision."

## What the owner sees after DA3p1

- **A file of more than 200,000 rows is read.** The sentence "This file has more than 200,000 rows. Choose a smaller one."
  is gone from the app (code, words, checks). The only word a reader gets for a large file is the memory card the app
  already has ("This file may be too large for this device", with "Read it anyway"), and only where the device is short.
- Nothing else looks different in this part. **The report is the product**: a table of measured times, at each size, for
  each thing a reader does with a data source, on a laptop and on the slow profile, with what is within the owner's target
  and what is not, and for each thing that is not, where the time goes and what would mend it.

## What to build

1. **Lift the stop** (`templates/ingest.js`, about line 1147: `if (body.length > 200000) throw Unreadable(…)`): delete it and
   what only it used (its words in `templates/shell/languages.js`, its checks, its Help sentence if one names it). Find every
   other fixed stop on a file's rows or columns in the way a file becomes a data source (`grep` for `Unreadable(` and for
   numbers of rows; the Python twin `engine/ingest/` where one mirrors it: the twins must stay the same rule, see
   `tools/check-parts.mjs` and `tests/messy.py`) and **list each in your report with what it guards**; delete only a stop on
   rows or columns that guards nothing but size. Do not touch the memory card (`heavy` in `templates/shell/documents.js`),
   the limit of sources in use (`PG_MAX`), the remembered column choices (`colKeep`) or Edit the figures' 60 by 12 (the
   sheet engine replaces it): name them in the report as they stand.
2. **Made-up files of known shape** (a small generator under `tools/perf/`, pure, seeded, no file in the repository): rows
   100,000, 250,000, 500,000 and 1,000,000, each at 12 columns and at 50 columns, in a realistic mix (a month, an ID of high
   distinct count, three to five groupings of 5 to 500 values, text names, the rest figures with some empty cells), as CSV
   and, at 100,000 and 250,000 rows, as a spreadsheet file (the kind the reader reads; write it with the app's own writer or
   a zip the reader accepts).
3. **One perf script, `tools/perf/volume.js`** (the walk's browser, as `tools/perf/slide.js` and `download.js` are; profiles
   `laptop` and `slow` as `tools/perf/lib.js` gives them): for each file it measures, and prints as one JSON line a case,
   - **bringing it in**: from the file chosen to the dashboard or the data source's page drawn (reading, what is kept in the
     browser's own store, the first draw), and the memory the tab holds after;
   - **a data source's page** (`#data-<id>`): opened again cold (after a reload) to its first rows; a scroll to the middle
     and to the end (the slowest frame); a click on a column's head to sort, and again; the search typed (each key to its
     next frame, and the last key to the count settled); a column's filter opened (the profile asked once) and one value
     chosen; the page left and opened again;
   - **the acts on it**: Column kinds opened; Add a column (a group) saved; Rename a column; Link with another file opened
     against a second source of the same size (the other's profile is one pass over its rows) and a link added; Download
     "With its values"; a newer file of the same size brought in by Upload (the align and the save);
   - **the list**: Home > Data sources drawn with this source and nine more of the same size present (does a tile read rows?);
   - **a dashboard drawn from it**: opened (its tiles drawn), one page filter chosen and cleared, a tile's rows window opened,
     About this data opened.
   Each case with the slowest input-to-next-frame (the page's own event timing, as `slide.js` reads it), the total time,
   and the ledger's counts where the ledger knows the work (`PORTAL.ledger.done`: `profile`, `cube`, …).
4. **Budgets for what already holds** (`tools/perf/budgets.json`, read by `tools/perf/budget.js`, run by
   `tests/test_budgets.py`): budgets are on **counts, never on milliseconds** (a count does not change with the machine;
   read how PF1 to PF12 did it): for the data source's page at 250,000 rows, the ceilings that prove nothing walks every
   row where it need not (for example: a scroll makes no pass over the rows; a sort asks one column once; the profile is
   asked once a source; a tile on the home reads no row; opening the page again reads no row before the first rows show).
   Add a step to `budget.js` only with a `works` entry, as the guard asks. A ceiling you cannot hold today is **not** written
   as a budget: it goes into the report as a thing to mend.
5. **The report's table**, also written into `docs/reference/data.md` under a new section "Volume and speed, measured
   (step DA3p1)" (the figures, the machine and browser they were measured on, the date), and in three lines in
   `.claude/rules/data.md` (93 lines today): the rule that no step sets a stop on rows, columns or data; where the measures
   and the budgets are; how to run them.
6. **What is slow, for DA3p2**: for every case over the owner's target at 250,000 rows (an input's next frame over about
   100 ms; a sort, filter or search over about a second; bringing a file in is told apart: say its seconds), name where the
   time goes (run `--profile` as `slide.js` does, or the browser's own profiler: the three costliest functions) and what
   would mend it, each with its size (small, medium, large) and what it would touch in the core engine. Known places to
   look, from the steps before: `PORTAL.sources.table` walks a portal block's text columns once as its page opens and
   `srcOwnLine` parses the block for its row count on every draw of a tile (DA3c4a); the link window asks the other
   source's whole profile as it opens (DA3h); the spreadsheet writer is one task of about 1.5 s at 250,000 rows (DA4g1);
   `PORTAL.sources.derive` copies every row where a source has a column of the reader's own (`rows.map(r => r.slice())`).
   **Mend in this part only what is one line and cannot be wrong** (say each); everything else is DA3p2's, after the owner
   has seen the figures.

## What not to do

- No new limit, cap or warning of any kind. No change to what the reader keeps or how it is stored, to the grid's look, or
  to `PORTAL.profile`'s facts. No change to `templates/canvas/`, `templates/editor/`, `templates/present/`,
  `templates/deckfile.js`, `templates/brand.js`.
- The generated files are never committed (they are made as the script runs, in a temporary folder, and deleted).
- The measuring must not run in the unit tests' ordinary pass (it takes minutes): `tests/test_budgets.py` runs the budgets on
  counts only, at a size that takes seconds (say which), where a browser is present.

## Shared files, and how

- `templates/ingest.js`, `templates/shell/languages.js`, `tools/perf/budgets.json`, `tools/perf/budget.js`,
  `tests/test_budgets.py` are also the slides round's; `templates/shell/documents.js`, `templates/views/data.js`,
  `templates/views/home.js` and `tools/check-served.js` are also two steps building beside you (DA3c4c: the last data
  controls off the built-in pages; DA3d: New data source). Merge `origin/main` before your first commit and before your last
  checks.

## Checks

- The unit tests (all of them, **again after your last change**), `python3 tools/tokens.py --check`,
  `node tools/check-parts.mjs` (reading in parts against reading whole), `node tools/check-grid.mjs`, `check-profile.mjs`,
  `check-sources.mjs`, `check-ledger.mjs`, `check-help.mjs`, `node tools/perf/budget.js` (every ceiling, yours and the
  others'), `node tools/make-guide.mjs --check`, `python3 -m engine build` (commit `site/`), `python3 -m engine build --test`.
- A walkthrough block of your own, "No stop on a file's rows (plan step DA3p1", before the walk's end: a file of 200,001
  rows made in the page is brought in and becomes a data source whose page says its rows and scrolls to the last one; the
  refusal's sentence is nowhere in the page; no error. Keep it to what takes seconds.
- With `node tools/check-block.js "// ---- <first words>" "// ---- <the next block's>"` your own block and, once each, the
  blocks of DA3a, DA2a (the rows window), "Bring your figures" and "uploading a chargeback export" (the reader's paths you
  touched). Known to fail on `main`, not yours: S18's "a tile shown from another dashboard … (390)", PT1's phone title row,
  N2's "a presentation's head is one line". Never the full walk.

## Done when

The pull request from `claude/da-da3p1` into `main` is open (not a draft), mergeable, with the rules and the decisions
written and the plan's step noted in `docs/plan-data.md`, and you have sent the coordinator a report in plain words that the
owner can be shown as it is: **the table of measured times** (each case, each size, laptop and slow; within the target or
not), the memory held, every stop you found and what you did with each, the budgets you added, **the list of what is slow
with where the time goes and what would mend it (for DA3p2)**, what you mended already, what you found that is not yours
(left, named), and any question for the owner. Do not merge.
