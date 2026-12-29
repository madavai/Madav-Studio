# Notes from "Counting" (step 38)

For whoever moves the next part of the ground, and steps 39 to 42 of this one. Only what is new beside `docs/reference/notes/ground-figures.md`, which is read first.

## What moved, and what stays

| Row | Moved | Stays in the old folder, and why | Goes with |
|---|---|---|---|
| **1**, budget, burn-down, break-even | By hand: `runOf`, `burnOf`, `statusOf`, `cardsOf`, `drainOf`, `evenOf`, `snowOf`, `paceOf`, `bucketOf`, with `monthOn` inside | `leverOf`, `zoomOf`, `morphOf`, `storyOf`, `ticksOf`, `queueOf`, `relayOf`, `benchOf`, `spendOf`, `basketOf`, `reviewsOf`, `wpOf`: below | Step 88, `blocks.js` |
| **2**, records, pace, stock | By hand: `lampOf`, `rateOf`, `stockOf`, with `monthDays` inside | `frame`, `phrase`, `aim`, `hitOf`, `recordOf`, `fewOf`, `starsOf`, `oneIn`, `lapsOf`: below | Step 88, `blocks.js` |
| **3**, forecast, outlier | With the program, `--lines 3:1822-1828,1834-1837`: `apart`, `quads`, `civil` | `series`, `ahead`, `pairs`, `daysTo`, `poly`, `along`: below | Step 88, `blocks.js` |
| **7**, which grouping comes next | By hand: `start`, `order`, `level`, `trail`, `said`, `txt` | The drawing of the stage, which was never of this row | Step 126, `dive.js` |
| **4, 5, 6**, series, sort, table as figures | Nothing | They ask the table's rules of `cells.js`: `tnum`, `tdate`, `tdays`, `tfmt`, `roundUp`, `tview`, `tbody`, `tfig`, `TRULES.hundred` | Step 43, `cells.js`, or right after it |
| **8**, exact adding | Nothing | Its switch is live: below | Step 40, `views/lib/widgets/lines.js` |
| **9**, rows filtered, searched, ordered | Nothing | It asks `PORTAL.filters`, `names`, `ledger`, `sources` and `kpiHost` | Right after step 41, which moves the first three. Of `sources.js` it asks three small rules of days (`monthIn`, `dayWords`, `firstDay`), which move only with step 136: they have to come down first, or be handed in |
| **10**, which word a total needs | Nothing | It asks the reader's rule of a rate (`PORTAL.ingest.page.rated`) and the language in use | After step 48, `ingest.js`, and step 37, `shell/speak.js` |

**Most of what stays of `blocks.js` hangs on one line.** Its members' words go through `wsay` and `bare` to `PORTAL.exact.cell`, or through `scaled` to `PORTAL.motion`. `parts` asks `wsay`, `series` too, so all that uses one of the two waits. Three wait for something else: `queueOf` asks `deal` and `apportion`, which the drawing asks too; `wpOf` reads `WP0`, a value others use; `frame` reads `FRAMES`, a list that is filled while the script loads.
It goes when `blocks.js` itself moves (step 88, `packages/object-chart-blocks`): that part can ask `ground-figures`, and this one no longer needs the shared name for it.

## The refusals, and what answered each

- **"NOTUP is no function"**, **"it sets something while the script loads"**: those lines stay behind; the functions round them go.
- **"it uses … of the function it stands in, which nothing outside can reach"** (`blocks.js` is one closed function). The small rules `r3`, `nice`, `whole`, `civil` and the pattern of a month's key are asked by hundreds of drawing lines, many times a frame.
  A thin line for each would cost time, so they stay in `blocks.js`, and the part has its own (`src/blocks-figures.ts`). They become one when `blocks.js` moves.
- **"DEEP is no function"** (`dive.js`): the two figures `TOP` and `DEEP` are asked by the rules and by the drawing. Both have them, until the drawing moves and brings them in from here.
- **A stretch cut by hand in the program's own form is carried by the program.** Its first line reads as the program's, and its last hangs the functions under the name the program would give (`cutDiveGroupingComesNext`). Its row in `scripts.json` and its tag are written the same way.
  Then `--only carry,bridge,build,mark` does the rest, with nothing refused.
- **A pattern (`/…/`) at the top of a file two made scripts share is refused**: the program cannot tell that it remembers nothing. Written inside the function that uses it, it is taken.
- **The program's thin lines ask `PORTAL` by that name alone** where the old script reaches it by a name of its own (`G.PORTAL`, `P = (G.PORTAL = …)`). On the page that is the same.
  An old check that hands the script only a `window` does not find it. Here they were written as `G.PORTAL` by hand.

## A made script is not strict

The old scripts say `"use strict"`; the bridge's builder leaves it out of a made script. The pieces of this move were compared on 4.3 million made-up values, and that was the one difference: `level` (`dive.js`), handed a text where a description belongs, threw before and answers now.
Nothing in the app hands it one. Whoever moves a piece that relies on such an error looks for it; the coordinator knows.

## Exact adding has a switch

`PORTAL.exact.on` is set to false from outside, and `add` reads it at every addition. `tools/check-exact.mjs` holds that, and `tools/perf/exact-list.js` measures with it. The bridge hangs plain values: a moved `add` would not hear the switch.
One script of the page reads it, `views/lib/widgets/lines.js`, whose sums are a row of this part too. The two go together.

## Which old checks load one script alone

| It loads | It needs too, before it |
|---|---|
| `blocks.js` | `blocks-forecast-outlier.js`, `blocks-records-pace-stock.js`, `blocks-budget-burn-down.js` |
| `dive.js` | `dive-grouping-comes-next.js` |

| It reads the text alone | It needs too |
|---|---|
| `check-blocks.mjs` line 17, `check-dive.mjs` line 10: no page, no clock, no chance | The text of the same made scripts |
| `tests/test_blocks.py` line 33: no `window.` | The part's four files of blocks (`packages/ground-counting/src/`), for a made script itself says `window.` |

- **A check that only reads the text holds less too, and stays green.** `tests/test_blocks.py` refuses `window.` in the text of `blocks.js`, and the two check programs refuse a page, a clock and chance the same way. A stand-in that throws finds who asks for a piece, never who reads its text.
  So search the checks for the file's name as well, and look at every "not in" they say of it. Then put the forbidden word into each piece that left, and see the check turn red.
- **`check-blocks.mjs` ends with exit code 0 when it is red**: only its last line says "1 failed". Read a check's words, not its code alone.
- **How the old answers were kept**: the old file run in a sandbox of its own, with one line put in before its end that hands out its inner functions. So a function nobody outside could reach is compared too.
- **How to know that a test holds the piece**: break one rule at a time in a copy of the part, and see that a test is red. Thirty breaks chosen by hand were not enough: the reviewer found thirteen edges no test saw.
  So let a program break every comparison, sign and number by itself (507 here, a minute). For each one unseen, look for a small case on which the broken piece answers otherwise, and ask the old lines for it. 45 stay unseen: none of them can change an answer.

## The time it took

About an hour and a quarter in one session, 29 December 2026. Reading, judging, writing, cutting and carrying took the first quarter of an hour; the rest was proof. The 176 old check programs beside `main`'s took 35 minutes, three at once with a browser beside them.
`check-membernames.mjs` is red now and then on such a crowded machine, on `main` too, and right alone.
