# PF4 build document · The engine on columns, with the ledger for dashboards

Worker for step PF4 of section 17.1, on `claude/s17-PF4` (made from `origin/main` at `1fb17220`). The brief: `docs/briefs/PF4.md` on
`claude/charming-clarke-hi2dzl`. Coordinator: `session_01R7sWUKHxBW1P1xPdN2qBz7`. Decisions 4220 to 4235 (next free 4236). 19 December 2026.

## The owner's words (copied whole)
- Observation 276: "I want [it] to find every detail of any possible issues on performance leakage and security leakage, and an
  innovative way to make this application work super fast ... keeping data 100% accurate on numbers and quality. No compromise on data
  quality."
- Section 17.1 (19 December 2026): "PF2 to PF10, Security leftovers - Lets do this as 17.1 before 19".
- The review's row PF4: "The engine's pure part lifted; the differential check; D2; D1 for dashboards; lines found twice once per data;
  a block parsed once | A dashboard opens and filters sooner".

## RISKS (observation 258)
1. **An answer's lists are now shared and frozen** (the book of sums hands out a new object of the answer's fields, but `v1`, `v2`,
   `cell`, `keys1`, `keys2` are the kept ones, frozen). A caller that changed one of them in place would now be ignored silently (the
   scripts are not in strict mode). Searched: every caller sets an answer's own fields again (`q.v1 = out`, `q.total = null`,
   `q.keys1 = …filter`), none changes a list or table in place. The walkthrough blocks of the dashboards run: OF1's and PF1's pass; the
   blocks of LD1, CT1, CT1c, CT7 and "Cross-page KPIs" fail, **and fail the same way on `main`'s page** (run there for comparison):
   not this step's, said here for the coordinator.
2. **Answers kept between visits are trusted by a fingerprint**: the block's text (53 bits of two 32-bit mixes, and its length) and the
   engine's code (the script `view-lib-explore`, which holds every measure and `cube`). A different text or app is a new name and the
   record is replaced. A collision of both would serve another data's sums (odds about 2^-53). The second visit's answers are compared
   with the old way by `Object.is` in the check.
3. **The kept answers are read only once the browser's database has answered** (asynchronously): a dashboard opened as the very first
   page of a visit works its sums out as before; reached from the home (which parses the chargeback block first) it reads them. A
   block's record holds its first 300 answers (none of more than 6,000 figures) and is not refreshed until the data or the app changes.
4. **Not faster to open or to filter on the clock**: the engine's part of opening Chargeback fell (about 150 ms of `cube` to about 50 ms
   of columns and sums, timed in the page), and the calls halved (5.5 -> 3.0 million), but opening is dominated by drawing (PF5's), so
   its busy time is where it was (laptop 776 -> 792 ms, slowed 3.7 -> 3.7 s; noise). A second visit is quicker (laptop 787 -> 643 ms,
   slowed 4.0 -> 3.2 s). A filter's click is where it was (laptop 157 -> 158 ms busy).
5. **A measure joined to another page's data is never kept** (`join`: every measure of a block of `kpiHost`, so the Ops KPI blocks and a
   dashboard made from a file): they gain nothing from the book or the columns, as before.
6. **"Filters as lists of line numbers" is in part**: a filter's lines are still a list of lines, made once per data and filters (by
   identity); its line numbers are worked out from it once (`PORTAL.columns.lines`) for the sums down the columns.
7. **The old loop is not deleted**: the line-by-line loop stays as the one way for every measure that is not a column's plain sum
   (people counted once, ratios, formulas, joined measures); a measure is summed one way or the other, never both. The check turns the
   columns off to compare.
8. The three blocks `cb-data`, `rs-data`, `pl-data` are parsed once and shared by every page that reads them: a page that changed what it
   was given would now change it for all (none does: searched).

## Decisions
- 4220 The engine's sums (`cube`) are asked through a book of their own (`CUBES`, `widgets/lines.js`) per list of lines (by identity) and
  question (the description whole but its id, and the two keeps); the measure object is put back on each answer, never copied.
- 4221 A measure read through what it is joined to today (`join`, set on every measure of a `kpiHost` block) is never asked through the book.
- 4222 The lists a filter lets through are made once per list and filters: `PORTAL.dctl.keep` (the page's filters, a chart's view, a
  controller's pins), the page's lines (`rowsNow`, `cur.without` in `lib/explore.js`) and a chart's own filters (`own`), each by
  `PORTAL.ledger.once(list, key, work)` (at most 200 a list); the same filters on the same lines are the same list.
- 4223 A living block on a dashboard's own tile (`figs`, `L` false) is asked through the engine's book by the list of lines it counts
  (`own(d).rows`), never while a chart steers (`STEER`) or with a joined measure.
- 4224 The lines as columns: `PORTAL.columns` (`widgets/columns.js`, pure): `lines`, `figure`, `group`, `sums`, `on`, `counts`.
- 4225 A measure that is a column's plain sum says so (`colsum`: amount, hours; `one`: lines); `cube0` adds it down the column when every
  grouping it asks is a column of plain values (no "|" in a member's key), and the lines are of the page's list; else line by line.
- 4226 Way A: every running sum takes its lines in the order they stand with the engine's step `(a || 0) + x`; the members' order is
  their first appearance (the result's objects are built in that order, so their keys enumerate as before).
- 4227 Cells are kept in a flat array where a member's count times a split's count is at most 4,194,304, else in a map.
- 4228 An answer of the book of sums is handed out as a new object of its fields; its lists and tables are frozen and shared (`share`).
- 4229 The lines that stand twice (About this data) are found once per list (`PORTAL.ledger.once`).
- 4230 `cb-data`, `rs-data`, `pl-data` are parsed once while their text stays the same (`ONCE_DATA`, `shell/views.js`); an upload writes new
  text and is parsed again.
- 4231 A parsed block's lines are named by the fingerprint of its text and of the engine's code (`PORTAL.ledger.name`); a list made of a
  named list is named by that name and its key.
- 4232 A page's answers kept between visits: the browser's database `portal.answers`, one record a block (`{ root, a }`), the first 300
  answers of named lists, none of more than 6,000 figures, saved 1.5 s after the last answer made, read when the block is first parsed
  (`PORTAL.keptAnswers`); values only, never shared or sent.
- 4233 `PORTAL.ledger.lists` (as `on`) and `PORTAL.columns.on` are the checks' alone; nothing on the screen sets them.
- 4234 The check: `tools/perf/columns-check.js` (all, or `quick`: every tenth member, run by `tests/test_columns.py`), every key, its
  order and number by `Object.is`, and a second visit's kept answers; `tools/check-ledger.mjs` part 4 for the pure parts.
- 4235 Not a capability: no row of the core engine's table, no switch of Admin Control, no Help entry (`tests/help_steps.json` says why).

## Measured (this machine, `tools/perf/calls.js laptop|slow dashboard,editblock`; before: `main` at `1fb17220` served beside; busy ms)
| Step | Laptop before | Laptop after | Slowed before | Slowed after | Calls before -> after |
|---|---|---|---|---|---|
| Chargeback opened | 776 | 792 | 3,666 | 3,739 | 5.52 M -> 3.00 M |
| A second visit (reloaded, the home, then Chargeback) | 787 | 643 | 4,035 | 3,229 | 5.51 M -> 2.95 M |
| A mark clicked (a filter) | 157 (input 96) | 158 (input 96) | 887 | 910 | 0.46 M -> 0.39 M |
| Its editing screen opened | 378 | 279 | 2,114 | 1,595 | 2.21 M -> 1.12 M |
| A tile's form changed | 418 | 296 | 2,142 | 1,750 | 2.40 M -> 1.17 M |
| A tile's width changed | 363 | 311 | 2,035 | 1,320 | 2.39 M -> 1.17 M |
| Undo | 366 | 287 | 1,829 | 1,355 | 2.32 M -> 1.16 M |
| **A living block added (the reported stall)** | **40,848 (input 21,960)** | **3,301 (input 584)** | **over 30 s: the script gave up** | **9,381 (input 2,416)** | **504.6 M -> 5.1 M** |
| Its Undo | 16,526 | 459 | (after the stall) 2,234 | 2,073 | 214.8 M -> 2.3 M |
| Done | 389 | 289 | over 30 s (after the stall) | 1,488 | 2.84 M -> 1.14 M |

The block added: `cube` 5,525 calls and the block's `figs0` 1,832 before; after, 42 calls of `cube` of which 18 pass over the lines
(`budget.js`). Data parsed on opening: 4,402 -> 2,034 KB. The engine's own part of opening, timed in the page: the sums 30 ms, the
columns made once 16 ms, the lines found twice 33 ms (once per data).

## Exactness
`node tools/perf/columns-check.js all`: 343,216 answers (38 tiles of Chargeback, Projects and People; 4,516 filters: none, each of the
4,450 members alone, each of 10 months, each of 55 runs of months; nothing kept apart and the largest 10 and 5 kept apart), 10,974,892
numbers, each new against old by `Object.is`, the kept answer too: **none differs** (113 s). 284,246 sums ran down the columns. A second
visit: answers read back from the browser's database equal the old way. `tools/perf/budget.js`: PF1's 1,644 comparisons still equal.

## Budgets (`tools/perf/budgets.json`)
`dash.open` (Chargeback, after the slides' steps made its engine): `cube0` 0 (ceiling 5); `dash.filter` 36 (40), each question once;
`dash.unfilter` 0 (0); `dash.addBlock` 18 (24), `made` 3 (6); `dash.blockUndo` 3 (5). The slides' ceilings unchanged.

## Found while building
- `tools/perf/calls.js`'s "a mark clicked" found no mark on `main` either (it looked only at marks already on the screen); it now
  scrolls the first one in. Its "second visit" step reloads the page (a hash change alone is not a visit).
- The reported 23 s: the block's figures on a dashboard's own tile were never asked through PF1's ledger (`L` false) and every asking
  filtered the page's lines anew, so nothing could be kept: 1,832 askings of `figs0`, each with three passes of `cube`.
