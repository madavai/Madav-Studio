# PF9 build document · Exact decimals

Worker for step PF9 of section 17.1, on `claude/s17-PF9` (made from `origin/main` at `d7f418ca`). The brief: `docs/briefs/PF9.md` on
`claude/charming-clarke-hi2dzl`. Coordinator: `session_01R7sWUKHxBW1P1xPdN2qBz7`. Decisions 4470 to 4481 (next free 4482). 19 December 2026.

## The owner's words (copied whole)
- Observation 276: "I want [it] to find every detail of any possible issues on performance leakage and security leakage, and an
  innovative way to make this application work super fast ... keeping data 100% accurate on numbers and quality. No compromise on data
  quality."
- Section 17.1 (19 December 2026): "PF2 to PF10, Security leftovers - Lets do this as 17.1 before 19".
- Question Q2 of section 17.1, chosen: **"Exactly right"** (way B of the deep review's part 4.2): every figure computed exactly, a handful of
  whole-unit figures change by one, to the right figure; the list first.

## The list first: every figure that changes
Measured by `node tools/perf/exact-list.js all`: every tile of Chargeback (8), Projects (14) and People (16), each with nothing kept apart and
with its largest 10 and 5 kept apart, under no filter and under each of 4,516 filters (each member alone, each month, each run of months):
343,216 answers, 5,144,220 numbers, each added both ways (binary, as before, and exact). **No figure moves by a cent or more**; a figure
written in **whole units** moves by one where its true sum ends in exactly a half and binary adding had made it 0.4999…

**What a page shows as it opens (no filter): 23 figures, each one unit up, each now the exact sum rounded as the page rounds** (a half away
from zero). They show where a figure is written whole: a tile's figures in full (its hover, a table's cell, its figures downloaded, the
reading tools); the short form on a bar or a column (in thousands or millions) does not change. Members of the people grouping are not named here.

The list named real projects, groups and people of the first company with their amounts; step CL3 took it out (22 December 2026, the
owner: "Delete them now"). What it said, without them:

| Page | Figures one unit up | Where they show |
|---|---|---|
| Chargeback | 10 | Charged back per month; Compare two months and Largest projects; Where the cost builds up, month by month; Break down by any dimension; Largest cost centres |
| Projects | 12 | Most hours (the whole, and "All others" with its largest 10 kept apart); the lists and the months by project; Break down the projects |
| People | 1 | Everyone who charged time |

The one a reader sees first: **Projects, "Most hours", one hour more**, the figure the review proved wrong (its running total by month
already ended there: the page now agrees with itself).

**Under the 4,516 filters** (counted, not listed: each figure is the exact sum written whole): 2,005 amounts and 22 hours of whole-unit
figures move by one (Chargeback 630, Projects 1,306 and 22 hours, People 69), each to the exact sum. **One tie** (a different member kept
apart): under one person's filter, two of their projects are level to the cent; exactly they are a tie, so the lower one (first in the data)
stands among the largest 10, as the engine's tie rule says, where the binary sums had ranked them by noise; on six tiles (Chargeback's
"Compare two months" and "Largest projects"; Projects' "Largest projects", "Project portfolio", "What moved between two months", "Projects
month by month") with their largest 10 kept apart, "All others" holds the other of the two.

**The home and the Executive page** (the build's figures, `engine/build/frontpage.py`, and the browser's twin for a saved filter): the
monthly figures, the total, the CoEs, the types and the largest ten projects are unchanged. Two functions' whole figures change by one
from the build's rounding (to even) to the page's (a half away from zero), both far below the first five the home shows. The mail report reads the same figures: unchanged.

## RISKS (observation 258)
1. **A figure that is no decimal of at most four places is added as before** (binary), and counted: a share, a rate or a sum already off
   (`PORTAL.exact.counts.plain`). On the three pages none is (the check and the budgets hold `plain` 0); a reader's own uploaded file whose
   figures carry more than four decimals would fall back for those additions (its readers keep four: `templates/ingest.js`). Never rounded
   to fit.
2. **Ties are now real ties.** Two members level to the cent were ranked by noise before; now the engine's own tie rule decides (the lower
   member first). One case on this data (above). The same can happen in a sort by value of any list.
3. **The four Ops KPI blocks' own sums are left as they are** (`views/lib/projectkpi.js`, `support.js`, `chrkpi.js`: observation 322 set
   them aside); their measures through `kpiHost` and the chargeback joined to them are exact. **The readers' rounding of source lines into
   kept lines is unchanged** (`engine/ingest/chargeback.py`, `templates/ingest.js`: the kept data stays byte for byte, the review's 4.5 item
   10), and so are the cost centres' and vendors' kept pre-sums (only counted on the screen) and a budget file's cents rounding at reading.
4. **More calls, the same time.** Each addition is one call of `PORTAL.exact.add` where it was arithmetic inline: opening Chargeback calls
   2.90 M -> 3.74 M functions (the older `agg` of `lib/explore.js` adds 0.8 M times); its busy time and every other measured step are within
   the run's noise (below). The budgets' ceilings hold (`dash.open` 1.20 M of 1.30 M).
5. **Kept answers of before are never served**: the engine's fingerprint of PF4 read the text of `view-lib-explore`, which at the web
   address (PF6) is empty: every version had the same fingerprint, so answers kept before this step would have been served after it. It
   now reads each script's address there (its name carries its content's fingerprint) and `shell-exact` too. Found here; the same fault
   would have served stale answers after any change of the engine since PF6.
6. **A sum past 900 billion in ten-thousandths' terms** (about 9 × 10^11 units) falls back to binary adding, counted: far above this data.

## Decisions
- 4470 One rule adds every figure: `PORTAL.exact` (`templates/exact.js`, script `shell-exact` before every other script that adds), pure, no
  page, no store, no clock: a figure as whole ten-thousandths (amounts whole cents, hours whole tenths, a file's figures whole
  ten-thousandths), added as whole numbers, given back as the 64-bit number nearest the exact decimal; the same in any order.
- 4471 A figure is such a decimal when it comes back to itself as whole ten-thousandths (`Math.round(x * S) / S === x`); otherwise it is
  added as before and counted (`counts.plain`), never rounded to fit.
- 4472 `add` is one call an addition, the test written out in it (the budgets count calls).
- 4473 The lines as columns add a column of whole ten-thousandths (`PORTAL.columns.units`, `sums` with `unit`), given back as figures at
  the end: the same number as `PORTAL.exact.add` line by line (`Object.is`); a column that is not all such decimals is counted line by line.
- 4474 Every adding of figures asks the rule: the engine's measures (amount, hours, a rate's two sums, a formula's minus), what is worked
  out from sums (running total, year to date, a moving average's sum, a change, What changed and its waterfall, Pareto, a list's foot, a
  figure's top n, the budget's sums, the sunburst's groups, a pour), `lib/explore.js`'s measures, `kpiHost`'s measures and joins, the
  person's home member (`home`, `once`), the home's figures in the browser (`front`) and the viewer of a downloaded file.
- 4475 The build's twin is `engine/exact.py` (standard library only): the same rule and the same figures (`tests/test_exact.py` against the
  page's rule on a fixed list and against exact fractions); `engine/build/frontpage.py` adds by it.
- 4476 Whole units are written as the page writes them: Math.round of the size, the sign put back (`whole`, both twins); the home's
  figures no longer round to even.
- 4477 `exact.js` is the first part of the playing slice (`engine/build/slice.py`, `viewer-src`): a downloaded file adds as the app does.
- 4478 The engine's fingerprint for kept answers is of `view-lib-explore` and `shell-exact`, each by its address where it is a file of its
  own, else by its text.
- 4479 The differential check (`tools/perf/columns-check.js`) compares the columns' exact sums with the line-by-line exact sums by
  `Object.is` and fails on any addition not exact; `tools/perf/exact-list.js` compares against the binary sums of before (to the cent, and
  the list); `tools/check-exact.mjs` holds the rule against BigInt sums in five orders.
- 4480 The budgets gain `plain` (0 on every dashboard step and a block's steps on a slide).
- 4481 Not a capability: no row of the core engine's table, no switch, no Help entry (`tests/help_steps.json` says why).

## Measured (this machine, `tools/perf/calls.js laptop|slow dashboard`; before: `main` at `d7f418ca` served beside; busy ms, two runs each)
| Step | Laptop before | Laptop after | Slowed before | Slowed after | Calls before -> after |
|---|---|---|---|---|---|
| Chargeback opened | 683, 600 | 639, 684 | 3,323, 3,163 | 3,248, 3,164 | 2.90 M -> 3.74 M |
| A mark clicked (a filter) | 169, 158 | 143, 155 | 592, 733 | 720, 760 | 0.383 M -> 0.389 M |
| A second visit (reloaded, the home, then Chargeback) | 565, 645 | 731, 601 | 3,408, 2,790 | 2,985, 3,436 | 1.70 M -> 2.54 M |
| Back to the home | 165, 153 | 124, 129 | 730, 775 | 645, 630 | 0.023 M -> 0.023 M |

The gain of this step is not time: it is that every figure is exact and the same in any order (the page agrees with itself), so kept
cubes, sums updated instead of added again and work on other threads become safe. Nothing measured got slower beyond the runs' noise.

## Exactness
- `node tools/perf/columns-check.js all`: every answer of the columns against line by line, both exact, `Object.is` (the quick form in
  `tests/test_columns.py`: 38,684 answers, 4,737,398 numbers, none differs, no addition plain).
- `node tools/perf/exact-list.js all`: above (343,216 answers, none a cent apart).
- `node tools/check-exact.mjs`: four lists of 3,000 to 40,000 figures (cents, tenths, ten-thousandths, mixed) summed in five orders, each
  the BigInt sum; binary adding moves them; whole units; the columns as units against line by line.
- `tools/perf/budget.js`: PF1's comparisons of every block kind with and without the ledger still equal; `plain` 0 on every step.
