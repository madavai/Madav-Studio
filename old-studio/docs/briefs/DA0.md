# DA0: ground work, and Admin Control's third column, Data (the worker's brief)

Written 20 December 2026 by the data build's coordinator (`session_01AxkzwZ1qd4m1QBsVYvgsRW`). Read first: `CLAUDE.md`, the rule
files `.claude/rules/everywhere.md`, `ui.md`, `company.md`, `checks.md`, `languages.md` (full text `docs/reference/<area>.md`, the
part you change), `docs/briefs/DA.md` (the group brief: "How every step is built", "Working beside the slides round", "How a worker
works with the coordinator", and the step DA0), `docs/plan-data.md` Part A, and the mock `docs/briefs/mocks/data-journey.html`,
moment 16. This file wins over the group brief where they differ.

## The owner's answers (20 December 2026, selectable prompts, in the coordinator's session)

1. **Which of today's rows have a place in the Data column: "The five proposed"**: Chart (`chart`), Upload a file (`up`), Connect a
   folder (`fold`), Connect a drive (`drive`), Collect while reading (`collect`). Every other row of today a dash.
2. **The data's mark on a chart (step DA5): "Off on slides"**: on dashboards it starts on, on slides it starts off (a row's `offAt`,
   as a chart's head starts), a working switch on both. Nothing of it is built in DA0; it is written into the area's rules.
3. **The model: "Fable for every step".**
4. **How the build runs** (the owner, the same day): the coordinator breaks the plan into steps, **one worker session a step**; the
   coordinator monitors, reviews and merges the worker's pull request; the owner speaks with the coordinator only. "There are other
   sessions working on the same repo, so work on your own branch and make sure to manage the conflict while merging to main."

## What the owner sees after DA0

Settings > Admin Control shows **Capability, Dashboard, Slides, Data**. In the Data column: a dash on every row but the five named,
which show the word "Later" (today's word for a state `later:<step>`, with its title "Not built here yet: it comes in a later step."):
their Data switches start to work when step DA3 builds the data source's page, because a switch is shown only where it works
(`.claude/rules/everywhere.md`). The filter "Not on both" reads **"Not on all"**. Every switch of today works as before and every
kept value stays valid. Nothing else changes on screen.

## What to build

### 1. The third surface in the core engine (rules first; its own commit)

- **`templates/core.js`**: `SURFACES` gains `"data"` (the order `slides`, `dashboards`, `data`, so today's kept lists keep their
  order); `PAGES` gains `"data"` (the data source's own page, step DA3); `surface(where)` answers `"data"` for `"data"` (everything
  else as today: `"dash"`/`"dashboards"` the dashboards, any other the slides). `cleanRow`, `clean`, `set`, `off` and a row's `offAt`
  already walk `SURFACES`: check each takes the third by itself. The head comment brought up to date (a row's `data` state; the
  switches may name `"data"`; **a row that names no `data` state has none there**, which is what `cleanRow` already answers).
- **"Not on all"** (`differs`): Dashboard and Slides are compared as today; **Data counts only for a row that has a place in the Data
  column** (its `data` state is not `none`), so a dash never makes a row "not on all" (else 78 of 83 rows would be listed and the
  filter would say nothing). The result for a row whose `data` is `none` is exactly today's. A row whose Data says "Later" is not on
  Data yet, so it is listed.
- **The three cleaners of the switches, changed together** (the rule written at each): `PORTAL.core.clean`, `admin` in
  `engine/company.py` (`ADMIN_SURFACES`, and the shape's line at the file's head), the store's in `functions/api/store.js`
  (`["slides", "dashboards"]`). `tests/test_core.py` compares the first two: bring it and `tools/check-store.mjs` up to three.
  `docs/company-settings.md` where it says the shape of `admin`.
- **`templates/register.json`, the list `core`**: **only the five rows named gain `"data": "later:DA3"`**; no other row is touched
  (a shared file takes small additions only; an absent `data` is `none` by the cleaner). `tools/check-core.mjs` then holds: every row
  has a state on each of the three surfaces after cleaning; exactly those five are not `none` on data; a kept switch that names
  `"data"` survives the three cleaners; `set`/`off`/`allowed`/`can`/`differs` on the third surface; a row with `offAt: ["data"]`
  (made up in the check) starts off there.
- **`tests/test_core_engine.py`** has its own `SURFACES = ("slides", "dashboards")` for the guard "a row that is `on` on a surface is
  asked there". No row is `on` on data in DA0, so decide the smallest honest change (the guard knows three surfaces and passes while no
  row is `on` on data, or it stays as it is with a line that says DA1 brings it up when the first row is `on` on data) and say which
  in your report. `tools/check-chead.mjs`, `tools/check-register.mjs`, `tools/check-bringin.mjs` must pass unchanged or be brought up.

### 2. Admin Control's window (`templates/shell/admin.js`, `templates/shell.css`)

- `SURF` gains the third: `["data", "Data", "on data", "data"]`; the head row gains "Data"; a row gains its third cell (the one
  `cell(r, s)`, nothing new); the filter's word is "Not on all" (its id `adm-f-diff` stays). The words said when a switch is turned
  get their data form ("{1} is on for data: ready to use now." / "{1} is off for data. What was made with it is kept."), the
  activity trail's line as today's (" for data"). The window's head comment says three.
- `templates/shell.css`: `.adm-head, .adm-row` take a fourth column of the same width as the two (104 px; 72 px under 760 px);
  check a row's name is still readable at 390 px (the long names wrap or are cut as today, the three columns stay in line). No value
  of one's own: `python3 tools/tokens.py --check`.
- **Words** in French and Spanish (`WORDS` in `templates/shell/languages.js`): "Data" (if not there in this sense), "on data", "Not
  on all", the two sentences. Remove "Not on both"'s line only if nothing else says it.
- **Help** (`templates/help/manual.json`, Admin Control's entry, and `templates/helpview.js` where it draws the window's picture):
  three columns, "Not on all", one sentence that a dash means the capability does not belong there. `node tools/check-help.mjs`,
  `node tools/make-guide.mjs --check`.

### 3. The area `data` and the decision numbers (documents)

- **`.claude/rules/data.md`** (front matter only `paths:`; the lines in the owner's words in short) and **`docs/reference/data.md`**
  (the same in full). Their paths, existing today: `templates/core.js`, `templates/register.json`, `templates/shell/admin.js`,
  `templates/sources.js`, `templates/bringin.js`, `templates/ingest.js`, `templates/views/sheet.js`,
  `templates/views/lib/widgets/reading.js`, `templates/shell/documents.js`, `docs/plan-data.md`, `docs/briefs/DA*.md`,
  `docs/handoff-data.md` (a later step adds its new files). What they hold from DA0: the owner's standing choices for the data build
  (the group brief's "The owner's answers that shape every step", 1 to 5, and the three answers above), the build's ways (rules
  first; grow, never a second; no trade named; the Data screen is the data source's own page; bad data is marked, never blocks; kept
  in this browser), **the third surface** (a dash where a capability does not belong; "Later" until its step; only named rows carry a
  `data` state; "Not on all" counts Data only where a row has a place; the three cleaners together), the names taken (steps DA, a
  source's list is `prep`, the data's rules `PORTAL.datarules`, never `recipes`; **the core row id `steps` and the word "Steps" in
  Admin Control are the rail's strip of steps: the data's cleaning list gets another row id, `prep`, and its name on screen is asked
  of the owner before DA4**), and the mark's start (dashboards on, slides off, Data on: DA5).
- **A row of `CLAUDE.md`'s table** for the area (the file stands at 148 of 150 lines: one row, nothing else; `tests/test_rules.py`).
  `.claude/rules/everywhere.md` says "a Dashboard and a Slides switch": leave its lines as they are (a line reworded must be written
  into `tests/rules/retired.txt`); the third surface is the area `data`'s rule.
- **`docs/adr/index.md`**: one row of "Blocks of numbers held": **9000 to 9199, the data build** (checked unused on 20 December
  2026), and its row in the first table. **Decision 9000**, a page `docs/adr/9000-a-third-surface-data.md` in the folder's form
  (`docs/adr/README.md`): the third surface, what a dash and "Later" mean, why only the named rows carry a `data` key, how "Not on
  all" counts, the three cleaners. Further decisions of the step: 9001 on, written in the step's status.
- **`docs/plan-data.md` Part A**: DA0's status under A4's table (what was built, the decisions, the limits) and A6's point 6 answered.
- **Not yours**: `docs/handoff-data.md` (the coordinator's; put what it should say in your report), `docs/handoff.md`,
  `docs/history/round-summary.md`, `docs/plan-editor.md`, `docs/observations.md`, the brief of DA1 (the coordinator writes it).

## Checks (the skill `check-step`; never the full walk)

`python3 -m engine build` and `python3 -m engine build --test`; `python3 -m unittest discover -s tests` (on main at e969a09: 620 tests, OK, 1
skipped, about eleven minutes; run it in the background); `python3 tools/tokens.py --check`; `node
tools/check-core.mjs`, `check-store.mjs`, `check-register.mjs`, `check-chead.mjs`, `check-bringin.mjs`, `check-help.mjs`,
`make-guide.mjs --check`; the walkthrough block **"The core engine's one table and Settings > Admin Control"** of
`tools/check-served.js` brought up to three columns (its head, "Not on all", a dash and "Later" in the Data column, a kept switch
of today still read) and run with `node tools/check-block.js`; the blocks that read Admin Control's switches and were touched by
nothing but must still pass: the one that follows it ("OL1 ..."), "RL1" where it switches Shapes off, `BR1`'s foot. Screenshots of the
window in light, dark and at 390 px (`deviceScaleFactor: 2`), kept in the scratch folder and named in your report, not committed.

## Done when

Admin Control shows Dashboard, Slides and Data; every existing switch works as before; a kept `admin` of today reads the same; the
guards pass; a fresh build equals the committed `site/`; the pull request is open, ready for review, with main merged in.
