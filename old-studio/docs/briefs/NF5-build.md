# NF5 build document · A budget where more is better; Copy to and Show on for every tile; 40 tiles per tab

Worker's own document (observation 181), written before any code. Brief: `docs/briefs/NF5.md` on `claude/charming-clarke-hi2dzl`.
Branch: `claude/s17-NF5` from `origin/main` (132f17ca). Decisions 2070 to 2079. Model: the standard model (observation 210).

## The owner's words (copied whole from the brief and `docs/observations.md`)
**Observation 215** (relayed by the fictional data session at the owner's word, "Send both"):
- **Fault 11, "more is better" against a budget**: a chart set against an uploaded budget (Finance: "Revenue 2026 month by month, set
  against the plan of 150 million") is red in the alert band as "9 of 12 over budget". The app treats any figure above its budget as bad
  (`templates/views/lib/widgets/model.js` 544-548, `alertMany`: `num(q.v1[k]) > def._bud[k]`); for revenue, above the plan is good. The
  window's "A limit: less is better" row is off without a target (`options.js` 274) and never reaches budget comparisons. Asked: a way,
  in the tile's window, to say which direction is good against a budget, read by the alert band, the colours and the sentences alike;
  costs keep today's direction by default.
- **Fault 12, "Copy to" and "Show on" missing for some tiles**: on People's and Marketing's tiles the three dots' "Copy to" listed no
  other dashboard; "Show on" offered nothing for Production's defects tile (`heads.js` 222 builds the Copy to rows only for some tiles).
  So the Executive overview could not gather tiles from People, Marketing and Production. Asked: every tile of a dashboard can be copied
  or shown on any other dashboard.

**Observation 239, fault 13**: a dashboard holds at most 40 tiles in all (`model.js` 416, `MAX = 40`; enforced at `options.js` 187 and
`hand.js` 218), whatever its tabs; the Norvelo "How to" manual needs 76 tiles across 9 tabs, so it had to be split into two dashboards.
Worse, when the page is full the chart window still accepts a new chart, Add closes the window, and the tile never appears: nothing is
said and the work is silently dropped. Asked: count the limit per tab (or raise it); when full, the window says so before Add, never drops
a chart silently. The owner chose: **"40 per tab"**: each tab holds up to 40 tiles; a full tab says so before Add; nothing is ever dropped
silently.

## Where everything is (line numbers on 132f17ca)
- **The budget against a tile** (`templates/views/lib/widgets/`): kept as `vs: "budget"` (`lines.js` `clean`, line 37); drawn in
  `kpi.js` `draw` (162-175): a figure, gauge, bullet, spark take the budget as a limit (`bd.limit = true; bd._aim = "budget"`), the other
  forms get `_bud` (each member's budget) and `_budT`. Every reader of "above the budget is bad":
  - `model.js` `alertMany` (595-598): the alert band's "n of m over budget";
  - `model.js` `insights` (642-649): the sentences "Against a budget of … over/under", "n of m are over budget; the furthest …";
  - `model.js` `budLine` (744): a mark's hint "Budget … over/under" (words only, neutral);
  - `forms.js` 130 (columns, line, area: a member above its budget is drawn in `--s3`), 300 (bars), 391 (a table's "Over or under"
    column `rag-r` when above), 173 and 312 (the legend "Budget … · actual …, … over/under": words only);
  - `forms.js` `good` (21) and `alertOne` (`model.js` 590): the big figure, gauge and bullet through `limit` (always true for a budget);
  - the downloaded file: `options.js` `board.play` (529) hands `vs`; `views/lib/kpihost.js` 287-298 sets `vs` on a panel; `viewer.js`
    816 (`limit: 1` for gauge/bullet/spark), 504 (a column above its budget in `--s3`).
- **The tile's options** (the panel's cards and the old window): `options.js` `opts` (157-170, section `aim` "Targets and colours":
  `vs`, `target`, `limit`, …), its setter `set` (60-81), the old window (`openWin`, 246 `vsp`, 274 `limit`, 408 the group "Targets,
  colours and trend"). The register: `templates/register.json` (capabilities of "Set against").
- **Copy to and Show on**: `heads.js` 296-298 (the tile's three dots): `tg = !it.kind && landOf(it, "x") ? dashTargets(it) : []`;
  "Show on" for every target; "Copy to" only for `own` (a reader's own KPI, not standard, not shown from elsewhere, not a part) and
  only to a dashboard that is not `LIVE.bare` (a dashboard of sent tiles). `sendTo` (58), `showOn` (121), `dashTargets` (113),
  `landOf` (120), `takeIn` (129: what lands is added on the next visit). The pure rules: `templates/sendto.js` (`land` returns null for
  a part: `t.kind`). `tools/check-sendto.mjs`.
- **The tile limit**: `model.js` 465 `MAX = 40`; checks: `options.js` 187 (the old window's Add), `window.js` 377 (a part's window),
  `hand.js` 220 `isFull` (the editing screen: text, chart placed, table, block, a copy, a duplicate), `reading.js` 274 (`asPut`, the
  assistant), `heads.js` 132 (`takeIn`: what lands from Copy to, Show on, a sent tile is cut silently to the room left),
  `kpi.js` 683 and 694 (`tidy`: what is kept is cut to 80 on load, silently), `reading.js` 234 (the page described to the assistant:
  `MAX` tiles). The chart window on the editing screen: `templates/editor/drawing.js` `chartWin` (`state()` says whether "Place the
  chart" can be pressed), `chNew` (the engine's builder `PORTAL.farNew`, its own Add), `editor/dash.js` `dashPlace`/`dashPut`/`dashSay`
  (what the engine said when it refused is not said: "This dashboard cannot take it here.").

## Each step's parts
### Step 1 · Fault 11: which direction is good against the budget
- Reproduce: a file's dashboard, a budget file uploaded, a Revenue tile by month set against the budget with every month above its
  budget: red columns, the alert band "n of m over budget", the sentence "n of m are over budget".
- One kept value: `vsup` (`clean`: `1` only with `vs: "budget"`); one rule, `budGood(def, v, b)` in `model.js` (more is better: `v >= b`;
  else `v <= b`), read by `alertMany`, `insights`, `forms.js` (columns, bars, table) and, through `limit = !vsup`, the figure, gauge and
  bullet (`good`, `alertOne`); the alert band says "n of m under budget" when more is better; the sentences say "under its budget" and
  name the furthest under. The words "over"/"under" stay the facts.
- The panel's card "Targets and colours": a row **"Against the budget"** after "Set against": two choices with icons, "Less is better"
  (the default, costs) and "More is better", off with the reason "Set it against the budget first." The old window: the same row.
- The downloaded file: `board.play`'s `vs.up`, the panel's `vsup`, the viewer's colours and gauge/bullet by it.
- French and Spanish for each new word; the register's line; the Help entry (Dashboards, beside `file-budget`).
### Step 2 · Fault 12: Copy to and Show on for every tile
- Reproduce on a file's dashboard: a reader's own KPI, a standard tile of the page (if a file's page has them), a tile shown from
  elsewhere, a part (a table, a block, a text), each with the three dots' Copy to / Show on rows, with a target dashboard made from a file
  and one of sent tiles (New dashboard).
- Fix at the cause found; every tile gets the rows (a part: a copy of its values; a chart: Show on live, Copy to its description).
### Step 3 · Fault 13: 40 tiles per tab, said before Add
- One rule: `room(tab)` (the tiles of that tab, `MAX` per tab); `isFull` and every check above ask it for the tab a tile lands on; `tidy`
  keeps up to `MAX` per tab (never cut silently); `takeIn` keeps what does not fit waiting, and says so.
- The chart window (editing screen) asks the engine's `room()` and says "The tab “…” is full: it holds 40 tiles. Remove one, or show
  another tab." before Add, with Add off; the old window and the part window the same; the insert bar's Blocks, Copy to, Show on say it
  when the tab they land on is full; `dashSay` says the engine's own reason.
### Step 4 · The checks
- One walkthrough block per step, before "// ---- the walk's end", on a dashboard made from a file (Bring your figures), each also
  in French, dark, a phone, kept after a reload, Undo where it changes something.

## Order of work
1. This document. 2. The three reproductions (one scratch run). 3. Step 1, its block, checks, commit, merge main. 4. Step 2, the same.
5. Step 3, the same. 6. Decisions, rules, reference, history, register, Help. 7. Merge main, rerun, push, report.

## Checks (the skill `check-step`)
`python3 -m engine build`; `python3 -m unittest discover -s tests`; `python3 tools/tokens.py --check`; every `tools/check-*.mjs`;
`node tools/make-guide.mjs --check`; each new block with `node tools/check-block.js`.

## Progress
- [x] Build document
- [x] Reproductions (all three on main 132f17ca: red and "4 of 4 over budget" for revenue above plan; no Copy to on a file
  dashboard's standard tiles, no Send to row on a part; one limit of 40 for the whole dashboard, the chart window offering Add)
- [x] Step 1 (fault 11): `vsup`, `budBad`, the row "Against the budget"; block passes
- [x] Step 2 (fault 12): `copyOf`, `bareOf`, Send to on a part; block passes
- [x] Step 3 (fault 13): `roomWhy`, `room()`, `fullAt`, `WAIT`; block passes
- [x] Rules, decisions (2070 to 2079), history, register (`dash:budgetup`, `dash:copyto`), Help (two steps, one entry)
- [x] Older blocks rerun: U18 Send to, FD1 (the budget entry's steps now 7), FD2, FD3, DT1, H1, H2, HW1 to HW3
- [x] Report to the coordinator (sent 16 December 2026)
