# Why the dashboard How to gets stuck, and one rule of speed for the whole app: the analysis

For observation 476 (22 December 2026). Read-only: no code, style, check or built page was changed. Written by the analysis session
(`claude/s17-analysis`) for section 17's coordinator, who decides with the owner what is built. File and line are of `templates/` on main
`6438a6e`; the files measured are the same on main `ec39f25` (only `widgets/dlook.js` changed between them).

## 1. In plain words, for the owner

**The freeze is real.** Opening How to stops the page for 9.5 to 12.9 seconds here, and every tab click for about a second; every other
dashboard of the example opens in under 0.3 seconds. The size of the data is not the cause: the dashboard engine does far more work than
the screen needs, and does all of it in stretches during which the page cannot answer.

| What a person does | The page frozen |
|---|---|
| Opens How to (a new browser profile) | 9.5 s, in two stretches (3.7 s, then 5.8 s) |
| Opens How to after a fresh load of the page, the other dashboards opened before | 12.9 s |
| Clicks a tab, also one already seen | 0.6 to 1.2 s |
| Goes home and opens How to again | 1.0 s |
| Opens any of the other eleven dashboards | 0 to 0.3 s |
| Leaves How to alone | the page busy 1.6 s of every 5 s |

## 2. How it was measured (to run again)

- **The app as committed**: `site/` served from a local address, opened in the pre-installed browser without a window, 1600 by 900, in the
  session's container (four processor cores at 2.1 GHz). The example is given to the browser as to any person's. The page frozen: the
  browser's own record of long tasks (every stretch over 50 ms in which the page cannot answer), from the click until the page has been
  quiet for 1.2 s. The passes over the rows: the engine's own count (`PORTAL.ledger.done.cube0`, step PF11). No code of the app changed.
- **The causes**: a private copy of the repository in the session's scratch folder, built without the shrinker so that functions keep
  their names, with timers added in `widgets/lines.js` (`cube0`: each pass, its rows, who asked), `widgets/kpi.js` (`remStage`) and
  `widgets/reading.js` (`board`, `lateFrom`, `tileDraw`). The copy is a little slower than the app (its timers); its counts are the same.
- **Where the home's cards stand matters** (found afterwards, part 3a): one browser draws How to once at its opening (556 passes), another
  five times (859 to 880 passes). Both were measured several times.
- **Not measured**: the published link, a phone, another browser, the owner's computer. The seconds differ there; the counts do not.

## 3. The causes

| # | Cause | Measured | Where |
|---|---|---|---|
| 1 | Every draw of the board works out every KPI tile of the other tabs "for its alerts", and throws what it drew away | 147 tiles nobody sees; 3.0 s at the first draw, 0.55 to 0.7 s at every later draw and at every tab click; the 21 tiles that show take 0.09 s (seen before) to 0.5 s | `views/lib/widgets/reading.js:713`, in `board` |
| 2 | As the dashboard opens, the story's steps are made again: the figures of all 172 tiles, in one task | 349 to 357 passes, 7.3 s; `remStage` returned false each time (nothing changed) | `views/lib/widgets/kpi.js:1407`, `remStage` (655), `remFigs` (654) |
| 3 | The dashboard is drawn more than once | after a fresh load five times: its own, then once more in full as each of Production, Marketing, Sales and Service is made ready (four more stretches of 1.0 to 2.0 s); opened again from the home, twice | `views/sheet.js:102` (`PORTAL.sheetWake`: `draw(id); draw()`), `:113` (`hashchange`) and `:114` (`show`) |
| 4 | No pass over the rows takes the columns' fast way (step PF4) | 0 of 556 (and of 880); a pass over the 93,781 rows 15 to 86 ms; the same sum by a grouping over plain columns 0.8 ms, the columns made once in 5 ms | `views/lib/widgets/lines.js:225` (`colsOf` asks `m.colsum` or `m.one`); a file's measures carry `of` alone (`views/lib/kpihost.js:982`) |
| 5 | Tiles below the fold do not wait | 0 tiles waited, 21 drawn in the click; the timer read `steps: true` (by "rem") and `moves: true` | `views/lib/widgets/reading.js:607`, `lateFrom` |
| 6 | Nothing is kept between visits | the browser opened again: every pass made again | read: `shell/views.js:12` names only the built-in pages' data for `PORTAL.keptAnswers` |
| 7 | The page is never still | at rest 1.6 s of every 5 s busy, 300 layouts and 300 style passes (one a frame); its 18 running animations paused: 0.33 s, 1 layout | `hl-breathe`, `hl-tremble`, `hl-beat`, `nt-pulse`, `wx-drift`, `wx-glow` |
| 8 | Nothing holds it | | read: the ceilings of `tools/perf/budgets.json` open a dashboard of eight tiles and one made from the sample's largest file |

| 9 | A tile that shows another dashboard's figure has that whole dashboard made and drawn, on the home too | as the app starts with the cards of Executive overview and Targets for 2027 in view: nine dashboards made ready and drawn whole, unseen; the start busy 2.1 to 2.6 s, 171 passes; with those cards below the fold: none, 0.15 s | `views/lib/widgets/heads.js:120` (`wake`), `views/lib/widgets/model.js:130` and `:250`, `views/sheet.js:100` (`PORTAL.sheetWake`) |

### 3a. Why one browser draws How to once and another five times

Not the browser's age: where two cards stand on the home. Executive overview and Targets for 2027 are small dashboards whose tiles show
figures from other dashboards. Where their cards are in view as the app starts, the home draws them, and each tile of another dashboard
has that dashboard made ready: its rows read, its board drawn whole, unseen (cause 9). Among the nine made ready that way are the four
How to shows figures from (Production, Marketing, Sales, Service), so How to is drawn once. Where the two cards stand below the fold (the
home lists what was used last first), nothing is made ready at the start, and How to's opening asks for the four itself (first in
`remStage`, `kpi.js:649`): each is read, drawn, and How to drawn again in full (cause 3).

Proved in one browser profile by the window's height alone:

| The window | As the app starts | How to opened |
|---|---|---|
| 900 pixels high (the two cards below the fold) | no board drawn, busy 0.15 s | drawn five times, frozen 16.8 s in the copy with timers |
| 1,500 pixels high (the two cards in view) | nine boards drawn unseen, busy 2.6 s | drawn once, frozen 13.4 s |

Either way the work is done; only when it is paid differs. A borrowed figure needs the other dashboard's data and one answer of its
book, never its board.

How the 17.0 s of one opening in the copy with timers add up (a profile with the other dashboards opened before): the first draw 4.2 s
(3.0 s of it the other tabs), the story 7.3 to 7.7 s, the four draws again 5.2 s.

The same code runs on every dashboard with tabs: Sales (4 tabs, 38 tiles) works out 27 tiles nobody sees at each draw, 0.6 s at its
first. It hurts at 172 tiles on 94,000 rows.

### 3b. The published link

Measured on the owner's word ("Measure the link"): the link's own files as the artifact service holds them (version `1797939958-619f`: the
page 10.6 MB in one file, the example 26.3 MB, read back with the Artifact tool), served from a local address, the artifact service stood
in for as `tools/check-served.js` does, the same browser and container. Not measured: inside the service's own frame (it needs the owner's
sign-in), the time the 36.9 MB of a first visit take to arrive, the owner's computer, a phone.

| On the published copy | The page frozen | Passes over rows |
|---|---|---|
| The first visit ever, the files at hand: the home shown after 2.5 s | 2.3 s | 171 |
| The app's start on a later visit, the cards of Executive overview and Targets for 2027 in view | 1.6 to 2.3 s | 171 |
| The app's start with those two cards below the fold | 0.3 s | 0 |
| Opens How to, the two cards in view | 10.0 s (3.8 s, then 5.9 s) | 556 |
| Opens How to, the two cards below the fold | 14.0 s, in ten stretches, the longest 6.4 s | 880 |
| Clicks a tab | 0.5 to 1.0 s | 53 to 66 |
| Opens How to again | 1.0 s | 106 |
| Opens any of the other eleven dashboards | 0 to 0.3 s | 2 to 38 |
| Leaves How to alone | busy 1.3 s of every 5 s, a layout a frame | |

The same counts as the app on main: nothing of the freeze is the link's own doing, and the five steps hold for it as they are.

### 3c. Measured at the end, the five steps built

The owner's choice: "Only at the end". On main `c2fc8571` and on the link's own files (version `1798030077-c97b`), the same journey,
browser and container as parts 1 to 3b; the table is under observation 476 ("measured at the end"). In short: opening How to, the
longest stop 5.9 s -> 0.18 s (the two cards in view) and 6.4 s -> 0.13 to 0.16 s (below the fold); a tab 0.5 to 1.0 s -> at most 0.14 s;
at rest no layout and no stop. The ceiling "No freeze over 0.2 s" is reached in every act on How to. One act stands at the ceiling:
the first return from How to to the home, 0.16 to 0.23 s in seven runs (it was in none of the five steps).

## 4. The proposal: one rule set for every dashboard, slide and data page

Nothing looks different but the speed, and tiles below the fold filling in as they come near.

| Step | The rule | Removes here | Speaks for | Speaks against |
|---|---|---|---|---|
| 1 | Only what shows is drawn. A tile of another tab is never drawn. The alerts, the weather and the story read figures (the book's answers), never drawn tiles; they are worked out after the page shows, in pieces of at most 0.2 s, and only when the data, the filters or a tile changed. The late rule holds where a dashboard has steps or motion too | causes 1, 2, 5: about 10 s of the opening, about 0.6 s of each tab click | the largest gain; no figure changes | the alert of a tile of another tab is known a moment later (the owner chose "Last reading, then refresh") |
| 2 | One draw a change. A tile that shows another dashboard's figure asks that dashboard's data for the figure, never for its board; when the rows arrive only the tiles that show them are drawn again; the opening draws once | causes 3 and 9: about 5 s after a fresh load, about half of an opening again, up to 2.6 s of the app's start | small; no figure changes | the view of a data source's page has the same double draw (found by DA4i, left): to be made one with it |
| 3 | Every data source takes the columns' way, and a dashboard made from a file has its answers kept between visits | causes 4, 6: a pass 20 to 100 times shorter; a second visit of the day asks nothing again | the first draw of a large tab becomes short too | touches how figures are added: the checks of exact figures (`tools/perf/columns-check.js`, `exact-list.js`) must hold before and after |
| 4 | Animations without end run only for what is in view, and move without laying the page out | cause 7 | scrolling and typing stay smooth; a laptop's battery | each animation's look is checked again by eye |
| 5 | How to is a measured case: its opening, a tab click, an opening again and its stillness have ceilings in `tools/perf/budgets.json` | cause 8 | it cannot come back unseen | the budget run grows by the example's size |

After steps 1 and 2 what is left of the opening is the drawing of the 21 tiles that show: about 1.2 s here the first time (4.2 s less
3.0 s), 0.1 to 0.5 s later. That is arithmetic on the measurements, not a test. Step 3 is what brings it under the owner's ceiling.

## 5. The owner's choices (22 December 2026)

- "Capture the whole series" (the five steps, not the first alone).
- "Find the five draws" (the open point measured before the steps are planned: part 3a).
- "Measure the link" (part 3b).
- The alerts, the weather and the story as a dashboard opens: "Last reading, then refresh".
- The ceiling for How to: "No freeze over 0.2 s".
- When: "After themes, before EN".

## 6. For the coordinator

- The steps are in the KPI engine's files: `views/lib/widgets/reading.js`, `kpi.js`, `lines.js`, `views/lib/kpihost.js`, `views/sheet.js`,
  `shell/views.js`, the highlight and weather styles, `tools/perf/`. None runs beside another worker in those; the data build's workers
  are in `views/sheet.js` and `ingest.js` at times.
- Step 1 changes what "a KPI of another tab is worked out for its alerts" means: the walkthrough's blocks of alerts on tabs, the weather
  and the story's steps are the ones to run.
- The ceiling "no freeze over 0.2 s" is a time; the budgets hold counts, never times (`tools/perf/budgets.json`, its opening text). To hold
  it as counts: the passes of an opening, the tiles drawn in a click's task (`tileNow`), the boards drawn an opening, the frames and
  layouts at rest (`tools/perf/still.js`); the time itself measured as `tools/perf/volume.js` measures.
- Open: the same measurements inside the artifact service's own frame, on the owner's computer and on a phone. (Why How to is drawn once
  or five times is found: part 3a. The published link's own files are measured: part 3b.)
