# SP5, the build record: How to is a measured case (observation 476, the last of its five steps)

Section 17, part 11. Branch `claude/s17-SP5`, pull request #858, 23 December 2026, decisions 5705 to 5707
(`docs/adr/5705-how-to-is-a-measured-case.md`). It stands on CL5a and SP4. The rule in full: `docs/reference/pages.md`, "How to is a measured
case"; in short `.claude/rules/pages.md`. The analysis it builds: `docs/briefs/OB476-analysis.md` (part 4, row 5; cause 8).

## What a person sees
- **On a dashboard's editing screen, nothing but the speed**: a thing made or changed through a window (a living block, say) draws that
  thing alone; before, every tile of the dashboard was drawn again, twice.
- Nothing else. The rest of this step holds what the four steps before it brought.

## The measured case
`node tools/perf/large.js hold` (the tool of SP1, a mode of it): the app people open (`site/`), the example as every browser is given it, How
to (twelve tabs, 172 tiles, 93,781 rows), 1600 by 900. It holds counts, never seconds, and the unit suite runs it
(`tests/test_budgets.py`, `test_how_to_is_a_measured_case`): **about 45 seconds more**.

| Step | What | Measured, and its ceiling |
|---|---|---|
| `big.start` | The app's start, a new browser | `cube0` 14 (≤ 16), `byLines` 8 (≤ 9), `tileDraw` 0 (≤ 0), `boards` 0 (≤ 0) |
| `big.first` | How to's first opening | `cube0` 394 (≤ 430), `byLines` 79 (≤ 90), `tileDraw` 21 (≤ 21), `boards` 1 (≤ 1), `unseen` 0 (≤ 0), `alertRead` 11 (≤ 13), `figs0` 134 (≤ 150) |
| `big.tabNew` | A tab not seen | `cube0` 43 (≤ 50), `byLines` 8 (≤ 10), `tileDraw` 21 (≤ 21), `boards` 1 (≤ 1), `unseen` 0 (≤ 0), `tileNow` 5 (≤ 6), `alertRead` 0 (≤ 0), `figs0` 0 (≤ 0) |
| `big.tabSeen` | A tab seen before | `cube0` 2 (≤ 4), `byLines` 0 (≤ 0), `tileDraw` 21 (≤ 21), `boards` 1 (≤ 1), `unseen` 0 (≤ 0), `tileNow` 12 (≤ 14), `alertRead` 0 (≤ 0), `figs0` 0 (≤ 0) |
| `big.again` | Home and How to again | `cube0` 2 (≤ 4), `byLines` 0 (≤ 0), `tileDraw` 21 (≤ 21), `boards` 1 (≤ 1), `unseen` 0 (≤ 0), `alertRead` 0 (≤ 0), `figs0` 0 (≤ 0) |
| `big.still` | At rest, three seconds | `frames` 0 (≤ 0), `timers` 0 (≤ 0), `layouts` 0 (≤ 0), `styles` 0 (≤ 0) |
| `big.freshStart` | The start after a fresh load | `cube0` 1 (≤ 3), `byLines` 0 (≤ 0), `tileDraw` 0 (≤ 0), `boards` 0 (≤ 0) |
| `big.fresh` | How to after a fresh load | `cube0` 4 (≤ 6), `byLines` 0 (≤ 0), `tileDraw` 21 (≤ 21), `boards` 1 (≤ 1), `unseen` 0 (≤ 0), `alertRead` 11 (≤ 13), `figs0` 25 (≤ 30) |
| `big.freshTab` | A tab then | `cube0` 43 (≤ 50), `byLines` 8 (≤ 10), `tileDraw` 21 (≤ 21), `boards` 1 (≤ 1), `unseen` 0 (≤ 0), `tileNow` 5 (≤ 6), `alertRead` 0 (≤ 0), `figs0` 21 (≤ 25) |
| `big.reopened` | How to, the browser opened again | `cube0` 4 (≤ 6), `byLines` 0 (≤ 0), `tileDraw` 21 (≤ 21), `boards` 1 (≤ 1), `unseen` 0 (≤ 0), `alertRead` 11 (≤ 13), `figs0` 25 (≤ 30) |
| `big.reopenedTab` | A tab then | `cube0` 43 (≤ 50), `byLines` 8 (≤ 10), `tileDraw` 21 (≤ 21), `boards` 1 (≤ 1), `unseen` 0 (≤ 0), `tileNow` 5 (≤ 6), `alertRead` 0 (≤ 0), `figs0` 21 (≤ 25) |

`cube0`: passes over the rows; `byLines`: those that did not run down the columns; `tileNow`: tiles drawn in the click's own task; `unseen`:
boards of dashboards that do not show; `alertRead`, `figs0`: alerts and the story's tiles read from figures.
- **The room**: what says a rule is held as measured (0, 1, a tab's 21 tiles); work has about a tenth or a little more, a few where it is
  small. These are new lines; no existing ceiling was raised.
- **The same in every run** (five), three at once on one machine included.
- **It would have caught each fault**: run on the build before each step it goes over: before SP1 (556 passes, 21 tiles in the click), before
  SP2 (51 tiles drawn at the start, 42 at an opening again), before SP3 (every pass line by line, 81 passes on a later visit), before SP4
  (180 frames and layouts in three seconds at rest).

## `dash.addBlock`, 18 over 16: found and mended, no ceiling raised
- **Which merge**: #635 (21 December 2026, observations 455 and 456). A build of main before it (`6fa675a`) reads 12, with it (`2fdf554`) 18;
  found by halving the 421 merges since 19 December. It was six passes more, not two: 12 is what the ceiling of 16 was set over.
- **Why**: the editing screen keeps a tile that did not change (plan step PF5) under a signature of everything it is drawn from (`keepSig`,
  `widgets/reading.js`), and that held every class of the page's root. #635 has every pop-up lay `pop-still` there to hold the page still. So
  with a window open every tile counted as changed, and the board was drawn whole twice as a block was added. Most tiles found their sums
  kept; two (a row of figures with a share, a comparison of two periods) pick their lines out afresh at each drawing, three passes each time.
- **Mended**: the two classes of a pop-up are left out of the signature. 12 passes; tiles drawn 2, the block's own, held by a new line
  (`tileDraw` 2). The passes were not needed.

## The whole series: before SP1 and now
`node tools/perf/large.js 900` and `1500`, the build before SP1 (main `089a393`) and this branch (`ee260e6`) in turn on the same machine with the
same tool, nothing else running. "Frozen": the sum of the stretches over 50 ms in which the page cannot answer; "longest": the longest one.

**900 pixels high**

| What a person does | Frozen, before | Frozen, now | Longest, before | Longest, now | Passes | Tiles drawn |
|---|---|---|---|---|---|---|
| The app's start, a new profile | 1.26 s | 0.16 s | 0.51 s | 0.09 s | 171 → 14 | 52 → 0 |
| Opens How to (a new profile) | 6.46 s | 0.85 s | 4.12 s | 0.12 s | 556 → 394 | 21 → 21 |
| Clicks a tab not seen yet | 0.58 s | 0.00 s | 0.58 s | 0.00 s | 61 → 43 | 21 → 21 |
| Clicks the tab seen before | 0.32 s | 0.00 s | 0.32 s | 0.00 s | 53 → 2 | 21 → 21 |
| Clicks the second tab again | 0.34 s | 0.00 s | 0.34 s | 0.00 s | 53 → 10 | 21 → 21 |
| Leaves How to alone | busy 0.69 s of 5 s, 300 layouts | busy 0.17 s, 157 layouts | | | | |
| The five seconds after those | busy 0.50 s of 5 s, 300 layouts | busy 0.00 s, 0 layouts | | | | |
| Goes home and opens How to again | 0.66 s | 0.07 s | 0.66 s | 0.07 s | 106 → 2 | 42 → 21 |
| The app's start after a fresh load | 0.00 s | 0.00 s | 0.00 s | 0.00 s | 0 → 0 | 0 → 0 |
| Opens How to after a fresh load | 8.15 s | 0.24 s | 3.71 s | 0.10 s | 859 → 4 | 131 → 21 |
| Clicks a tab (after a fresh load) | 0.58 s | 0.06 s | 0.58 s | 0.06 s | 61 → 43 | 21 → 21 |
| The app's start after a fresh load (before Sales) | 0.00 s | 0.00 s | 0.00 s | 0.00 s | 0 → 0 | 0 → 0 |
| Opens Sales after a fresh load | 0.79 s | 0.07 s | 0.64 s | 0.07 s | 67 → 2 | 11 → 11 |
| Clicks a tab of Sales | 0.34 s | 0.12 s | 0.24 s | 0.07 s | 24 → 29 | 7 → 7 |
| Clicks its first tab again | 0.05 s | 0.00 s | 0.05 s | 0.00 s | 2 → 2 | 11 → 11 |
| The app's start, the browser opened again | 0.00 s | 0.06 s | 0.00 s | 0.06 s | 0 → 0 | 0 → 0 |
| Opens How to, the browser opened again | 8.01 s | 0.24 s | 3.67 s | 0.10 s | 859 → 4 | 131 → 21 |
| Clicks a tab (the browser opened again) | 0.56 s | 0.06 s | 0.56 s | 0.06 s | 61 → 43 | 21 → 21 |
| Clicks a third tab (the browser opened again) | 0.47 s | 0.00 s | 0.47 s | 0.00 s | 62 → 37 | 17 → 17 |

**1,500 pixels high**

| What a person does | Frozen, before | Frozen, now | Longest, before | Longest, now | Passes | Tiles drawn |
|---|---|---|---|---|---|---|
| The app's start, a new profile | 1.25 s | 0.15 s | 0.51 s | 0.09 s | 179 → 14 | 56 → 0 |
| Opens How to (a new profile) | 6.12 s | 0.85 s | 3.92 s | 0.17 s | 556 → 394 | 21 → 21 |
| Clicks a tab not seen yet | 0.54 s | 0.00 s | 0.54 s | 0.00 s | 61 → 43 | 21 → 21 |
| Clicks the tab seen before | 0.30 s | 0.06 s | 0.30 s | 0.06 s | 53 → 2 | 21 → 21 |
| Clicks the second tab again | 0.33 s | 0.00 s | 0.33 s | 0.00 s | 53 → 10 | 21 → 21 |
| Leaves How to alone | busy 0.69 s of 5 s, 301 layouts | busy 0.28 s, 227 layouts | | | | |
| The five seconds after those | busy 0.48 s of 5 s, 300 layouts | busy 0.00 s, 0 layouts | | | | |
| Goes home and opens How to again | 0.62 s | 0.07 s | 0.62 s | 0.07 s | 106 → 2 | 42 → 21 |
| The app's start after a fresh load | 1.12 s | 0.12 s | 0.53 s | 0.07 s | 179 → 1 | 56 → 0 |
| Opens How to after a fresh load | 6.10 s | 0.18 s | 3.90 s | 0.11 s | 556 → 4 | 21 → 21 |
| Clicks a tab (after a fresh load) | 0.55 s | 0.06 s | 0.55 s | 0.06 s | 61 → 43 | 21 → 21 |
| The app's start after a fresh load (before Sales) | 1.09 s | 0.07 s | 0.50 s | 0.07 s | 179 → 1 | 56 → 0 |
| Opens Sales after a fresh load | 0.47 s | 0.10 s | 0.32 s | 0.10 s | 41 → 2 | 22 → 11 |
| Clicks a tab of Sales | 0.30 s | 0.15 s | 0.22 s | 0.09 s | 24 → 29 | 7 → 7 |
| Clicks its first tab again | 0.00 s | 0.00 s | 0.00 s | 0.00 s | 2 → 2 | 11 → 11 |
| The app's start, the browser opened again | 1.15 s | 0.13 s | 0.49 s | 0.08 s | 179 → 1 | 56 → 0 |
| Opens How to, the browser opened again | 6.05 s | 0.20 s | 3.88 s | 0.11 s | 556 → 4 | 21 → 21 |
| Clicks a tab (the browser opened again) | 0.55 s | 0.07 s | 0.55 s | 0.07 s | 61 → 43 | 21 → 21 |
| Clicks a third tab (the browser opened again) | 0.47 s | 0.00 s | 0.47 s | 0.00 s | 62 → 37 | 17 → 17 |

### Against the owner's ceiling, "No freeze over 0.2 s"
- **Reached, in every act measured here, at both heights**: the longest stretch is 0.17 s (How to's very first opening in a new browser, 1,500
  high); at 900 it is 0.12 s. Before the series it was 4.1 s.
- **Not promised on a slower computer.** This container is about a third faster than those of the steps before (the same build before SP1: 4.1 s
  here, 6.1 s in SP1's record). In SP3's record, on a slower one, How to's opening at 1,500 high took 0.29 to 0.43 s in one stretch and at
  900 0.20 to 0.28 s. So there the first drawing of the 21 tiles in view can still pass 0.2 s; every tab click stayed under it.
- **The first opening in a new browser is still 0.85 s of work in all**, in 12 or 13 short pieces between which the page answers.
- **One count rose**: a tab of Sales, 24 passes to 29 (its tiles' sums are asked when the tab first shows, no longer as the dashboard opens: SP1).
- **Not measured**: the published link, a phone, the owner's own computer.

## Calls made, for the owner to confirm
1. The measured case is counted at 900 high alone; the two heights are both measured by hand.
2. It counts the example's own How to. A change of that dashboard moves the counts; the step that makes it measures again and says so.
3. Not built, decided before the step: the built-in pages keep their board when a figure of theirs is asked elsewhere; 300 answers are kept a
   record.

## Where the code is
- `templates/views/lib/widgets/reading.js`: `keepSig`, one line and its comment. The only product code of the step.
- `tools/perf/large.js`: `hold`; a measure waits until the counts stand still too. `tools/perf/lib.js`: `WATCH`, moved from `still.js`.
- `tools/perf/budgets.json`: `big.*`, `dash.addBlock` `tileDraw`. `tests/test_budgets.py`. The walk's block "SP5: a window open over a dashboard
  draws no tile again" (`tools/check-served.js`, named in `tools/walk-app.json`).

## The checks
- **The build** leaves `git status` clean; `python3 tools/tokens.py --check` passes.
- **The whole unit suite, once** (main 909cd46 and SP4's 66f9d33 merged in, in three parts side by side): 718 tests, none fails, one skipped. `tests.test_budgets`
  is green for the first time since #635.
- **The budgets**: `budget.js` over nothing; `dash.addBlock` 18 to 12, no other count moved past its ceiling; `still.js` every count 0 but `sheets` 3 and `parsedKB` 1, as before.
- **The walk's block "SP5"**: 5 checks, on `.test/index.html` and on `site/index.html`; on main's built page 3 of the 5 fail.
- **The series' blocks**, on both pages: SP1 13, SP2 12, SP3 15, SP4 16.
- **The neighbours**, on `.test/index.html`: Living blocks on dashboards 20, their design options 23, A dashboard in the slide's editing screen 21, A capability
  written once 7, Observation 451 15, 455 59, 456 40, EN2 38, EN6 25, LB-I 3, A living block answers at once 11, The Steps and Controllers
  galleries 10, More living blocks wave 1 10. All pass.
- **A race in SP3's block**: with four other browsers running beside it, three of its checks on the ideas failed once: it reads the page at its first frame, and
  one tile's list had been worked out before the reading. Alone and two at a time it passes (three runs). The check's, not the product's.
- **Screens looked at**: the walk's dashboard read, the block's window open over it and the block added, at 1440 light and dark; read at 390.
- The four exact checks were not run by hand: no figure is worked out otherwise here (`late-check` and `joined-check` run in the suite).

## Left
- A row of figures with a share and a comparison of two periods pass over the rows again at each drawing (their lines are a new list each
  time, so no answer is found kept). It costs three passes where such a tile is really drawn again. Not asked for here.
