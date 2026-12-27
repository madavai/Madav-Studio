# CL7: Needs attention with everything about out of range leaves the code (section 17, 23 December 2026)

The brief: `docs/briefs/CL7.md`. The owner's words: observation 477 ("Out of the code", "Everything about out of range"). Decisions 5720 to 5727.
This record is written FIRST as the list the brief asks for, before a line is cut; each row gets "where it went" as the cut is made.

## 1. The list: everything that hangs on Needs attention and on out of range

Read from the code on `claude/s17-FX15` with main 2671bc3 merged in. "Goes": out of the code. "Stays": untouched, or moved to where it belongs.
"Read calmly": a value a person still has is read without a fault and let go at the next save.

### 1a. What goes: the bar, the list and the home
| What | Where it is today |
|---|---|
| The triangle with its count and its list, `#portal-attn` | `templates/shell/bar.js`: `bellIcon`, `alAll`, `alList`, `paintBell`, `alGo`, `alMenu`, `closeAl`, `alSubs`, the click's menu (`alm`), `CAN.attn`, `PT.attn`; `barEls().attn`; its place in the bar's order |
| What a page tells the shell, and what is kept of it | `PORTAL.shell.alerts`, `alertsOf`, `alertList` (`bar.js`); the browser's key `portal.alerts` (read calmly: left unread, never written again); the workspace document's part `alerts` (`templates/workspace.js` `PARTS`, `NO_MARK`; `docs/workspace-contract.md`; `tools/check-workspace.mjs`) |
| The bar's plan | `templates/barplan.js`: `attn` in `BAR`, the rule "a data source's own page: the bell alone" (step DA3f) |
| A dashboard's panel "Needs attention" (three parts: KPIs out of range, What moved, In the data) | `widgets/heads.js`: `attnPop`, `flagged(soft)`, the `o.attn` of the page tools (`pt`), `tool("attn")`; `widgets/reading.js`: `attention()`, `ATK`, `attnShow`, the engine's `show(f)` |
| The window "What needs attention" on every page | `templates/shell/archive.js`: `attnAll`, `attnOpen`, `PORTAL.shell.attention`; the panel's foot "Every page" |
| A slide's Needs attention | `templates/views/lib/slide.js`: `attnNow`, `attnPop`, `attnShow`, the `attn` of `barState`; `widgets/sviews.js` `attn(charts)` (Saved views beside it stay) |
| The home's warning marks on tiles | `templates/views/home.js` `alertPill` (the pill "N alerts"), its style `.pill.alert` |
| The Executive summary's tile "Needs attention" | `templates/views/executive.js` (`ex-watch`, `ex-alerts`): a built-in page of the test company; the tile goes, the page stays for CL8 |
| The count asked at every painting of the bar | `bar.js` `paintEdit` -> `aboutN()`; `widgets/kpi.js` `aboutN`; `views/home.js` `aboutN`; `reading.js` `qualSoft`, `QBOOK`, `QSOON` (SP3) |

### 1b. What goes: on a dashboard and a slide
| What | Where it is today |
|---|---|
| The line "N KPIs out of range" and its row | `widgets/model.js`: `alerts(grid)`, `alOn`, `alNow`, `alDo`, `BELL`; `kpi.js` `bandPick`, `bandOff` for `"al"`; `reading.js` `bandsPaint`, `bandsSig`, `bandsFresh`; the kept value `mv.aln` (`widgets/dmove.js` `more`: read calmly) |
| The line's card on the editing screen | `templates/editor/dashpanel.js` (`alline`, `d.al`, `dAl`, `dAlSaid`), `editor/pane.js` (`S.band` `al`), `widgets/cards.js` (`alline`), `widgets/hand.js` (`bandChoose` `"al"`, the api's `al()`, `alSet`) |
| The marks on tiles: red and amber edges, the bell in a tile's head, the ping | `reading.js` tile dressing (`wg-al`, `wg-al-r`, `wg-al-a`, `wg-almv`, `wg-bell`); `_wgAlert` on a slide's chart |
| The alert itself, and every reading of it | `model.js`: `ALERT`, `alertOne`, `alertMany`, `alertsTell`; `kpi.js`: the scorecard's and the forecast's alert, `DRY`, `ONEV`; `reading.js` (SP1): `alertCan`, `readTake`, `readPut`, `readOne`, `alertRead`, `READ`, `READQ`, `readSoon`, `readNow`, `readDone`, `lastRead`, `lastKeep` (the last reading kept: read calmly, never written again); `shell/views.js` (a dashboard not open made ready for its alerts) |
| A KPI's ranges: "Amber from", "Green from" | `widgets/options.js` (the rows `amber`, `green`; the group's name "Targets, colours and trend"), `widgets/lines.js` `clean` (kept values `amber`, `green`: read calmly), `model.js` `rag`, `ragSaid`, `ragTone`, `RAGF`; the colours they gave in `widgets/forms.js` (a figure's `rag-*`, columns, bars, a table's total, steps, a gauge's tone); the window "A new chart" (the same option rows); EN7's `PORTAL.optRows` rows when it is final |
| What a tile says of its alert in words | `kpi.js` `tileSay().alert`, `at`; `options.js` `says` of a downloaded file (`alert`, `at`, `rl`); `templates/ideas.js` `page()` line `alert` and the frame `pageAlert` ("Read it to me": what is out of range); `templates/viewer.js` `sayOf` |
| Health as behaviour (plan row BL2): a tile breathes, beats, beats fast, trembles, stands still | `templates/notice.js`: `MOODS`, `moods`, `ruled`, the `hl…` frames, `hl-*` classes; the core engine's row `health` and its caps `deck:health`, `dash:health` (`templates/register.json`); its part of a downloaded file (`viewer.js` `fl.hl`, `S.fl`); styles `hl-*` in both stylesheets |
| The weather of the business (plan row F32, observation 441) | `templates/weather.js` (the whole file), its script tag and the file's slice (`templates/shell.html` twice, `engine/build/slice.py`); the core engine's row `wx` with its section, caps `deck:wx`, `dash:wx`; `kpi.js` `wxOn`, `wxNow`, `wxDo`, `wxLit`, `wxLitDo`, `wxRow`, `bandPick`, `bandOff`; `hand.js` (`wx`, `wxSet`, `wxLitSet`, `bandChoose`, `BANDSEL`); `cards.js` (`weather`, the card `wx`); `editor/dashpanel.js` (the cards, `d.wx`, `d.wxl`, `d.wxgo`), `editor/pane.js` (`S.band`), `editor/ends.js` (`sl.wx`), `editor/head.js` and `canvas/objects.js` (a slide's `wx`: read calmly), `dmove.js` (`mv.wx`, `mv.wxn`: read calmly), `slide.js` `skyBack`, `viewer.js` (`fl.wx`, `fl.wn`), styles `wx-*` |

### 1c. What goes: words, Help, checks, budgets, rules
| What | Where it is today |
|---|---|
| Words in three languages | `templates/shell/languages.js`: "Needs attention", "KPIs out of range", "N KPIs out of range", "Nothing needs attention on this page", "What needs attention", "Every page", the weather's and health's words, "Amber from", "Green from", their patterns |
| Help | `templates/help/manual.json`: `dash-health` (327), `business-weather` (331), the line of KPIs out of range (332), `tile-alert-move` (304), the data source's step "Needs attention lists it under In the data" (269, reworded), "Read it to me" (298, reworded), a budget's side (188, reworded); `tests/help_steps.json` (FRS, FRN) |
| The assistant | what it is told of a tile (`alert`), its page in words; `templates/assistant.json` and `functions/api/assist.js` where a range is described (the target stays) |
| Styles | `templates/shell.css` (the bell, `alm`, `.pill.alert`, `hl-*`; 27 lines found), `templates/styles/portal.css` (`wg-alerts`, `wg-al*`, `wg-bell`, `wg-ap`, `wx-*`, `hl-*`, `rag-*` from ranges; 75 lines found) |
| Tests and tools | `tests/test_weather.py`, `tools/check-weather.mjs` (go); `tests/test_notice.py`, `tools/check-notice.mjs` (the health half goes); `tests/test_sviews.py`, `tools/check-sviews.mjs` (`attn`); `tools/check-barplan.mjs`, `check-register.mjs`, `check-core.mjs`, `check-cards.mjs`, `check-canvas.mjs`, `check-workspace.mjs`, `check-sources.mjs`, `check-homeplan.mjs`, `check-help.mjs`, `check-inserts.mjs`, `check-blocks.mjs`, `check-motion.mjs`, `check-recipes.mjs`, `check-filelook.mjs`: each brought to the step where it looked for what goes |
| The walk | the blocks named in `docs/briefs/CL5b-build.md`, part 4: "FR-S F32: the weather of the business", "441: the weather and the KPIs out of range chosen like a tile", the health half of "FR-N: the dashboard notices; health as behaviour"; 254 lines of `tools/check-served.js` name an alert, the bell or the weather: each block's part is taken out, never a check of what stays; `tools/walk-app.json` |
| Budgets | `tools/perf/budgets.json`: the eight `alertRead` lines of `big.*` go, the ceilings that counted the readings' passes go down; `tools/perf/large.js` and `volume.js` stop counting them |
| Rules | `.claude/rules/` and `docs/reference/`: `kpi.md`, `pages.md` (SP1's and SP3's readings), `checks.md`, `editor.md`, `canvas.md`, `viewer.md`, `ui.md`, `present.md`, `ingest.md`, `data.md` (DA5b's bell part), `data-page.md` (DA3f's second half, "the bell where something waits" of DA3a and DA3c1); each line reworded or removed is written into `tests/rules/retired.txt` |
| Sample content | `sample/brenvo/build/*.js` and its documents set ranges on KPIs and name the line and the bell: the ranges are left unread; the build scripts that look for `wg-alerts` or `#portal-attn` are brought to the step |

### 1d. The data build's part (agreed 23 December, taken out here once its FS1 is on main: it is)
| What | Where it is today | |
|---|---|---|
| The group "In the data" in the bell's list | `bar.js` `dqFound`, the rows `ds-at`; `shell/documents.js` `srcFound`, `paintBell()` after a save; `sources.js` `attn(list)` | goes |
| The bell on a data source's page | `barplan.js` (`kind === "data"` -> `attn`) | goes |
| The watch's notices told through the bell | `bar.js` `wtWaiting`, the rows `wt-at`; `shell/watched.js` `waiting()`, `paintAttn` | goes; what waits is said in the source's watch line and its menu (call 5) |
| `pages.sources(id, { checks: true })` | `views/data.js` (`ask.checks`), `shell/documents.js` `srcLead`, `srcAsked` | gone: only the bell called it |
| A source's health | `PORTAL.datarules`, `issuesOf`, `health`, `healthOf`, `.doc-health` on its tile of the home, the tile Checks (`#ds-health`), the budget `data.checks` | stays |

### 1e. What stays
| What | Why |
|---|---|
| The notices: a spike, a dip, a record, a broken trend (`PORTAL.notice` `find`, `pick`, `timed`, `lay`; the row `notice`) | they need no range; the file `notice.js` stays with them |
| A target, a limit, a budget line, a goal DRAWN in a chart: a gauge's target, a bullet's bars, the budget's mark on a bar, a scorecard's goals, a forecast against its target; the options that set them ("Set against", "Against the budget", the target) | they say what they show; they raise no alert and set no mark beside the chart any more |
| The sentences under a chart ("In words", `SAYS`, `budLine`) | fixed sentences of the chart's own figures |
| About this data: Quality and Dictionary (`reading.js` `quality`, `openAbout`, `dictOf`, `PORTAL.profile`), in the app and in a downloaded file | not an alert; see call 4 for its door in the app |
| A shape as a traffic light (`shfollow`: a shape's own "Green from", "Amber from", `blocks.js` `ragOf`) | a rule of its own, set on the shape, as a table's "colour by value" |
| A table's colour rules, a figure below zero in red, a table's arrows and dots | a table's own rules, on its cells |
| The living block "A weather strip" (sun, cloud or rain by how each month moved) | no range; it only shares the word |
| Saved views (`PORTAL.sviews` but for `attn`), the bar's Saved views | a neighbour in the same files |
| A data source's health on the home and on its page (1d) | the data build's, with a home of its own |
| The corner notice of a newer file | the brief |

### 1f. What is only shared, and where it goes
| What | Shared by | Goes to |
|---|---|---|
| `bandPick`, `bandOff`, `BANDSEL`, `bandChoose`, `S.band`, `bandCards` | the weather and the line alone | go with them (no third band exists) |
| `BELL` (the icon's path) | the line and the tile's bell | goes |
| `DRY`, `ONEV` (the drawer run dry) | the alerts' reading; `ONEV` also a figure read without drawing (checked at the cut) | what a figure read needs stays under its own name |
| `LATE` (tiles drawn late, PF5) | the readings hooked into it | stays; only the hooks go |
| `good(def, v)`, `budBad` | the alert, and the chart's own colours against its target or budget | stay for the columns and bars that part over from under and for the words; a figure's own bad colour goes (call 1) |
| `figs().all.c` (a figure's colour by the KPI's ranges) | a fork's condition by colour | goes with the ranges (call 3) |
| `PORTAL.ledger.did("alertRead")` | the measured case | goes with the readings |

## 2. Found hanging on the ranges and in neither list of the brief: each as the coordinator decided it (23 December, on the owner's word of that morning)
1. **A chart's own colour against its target or its budget: SPLIT**, because the owner chose the words "a KPI no longer says when it is off
   target anywhere". The test: does the colour show a part of the drawing, or does it pass judgement on the KPI? **Goes**: a figure
   that turned to the bad colour by its target, limit or budget alone; it keeps the tile's own colour (a big figure, a gauge's number
   and its arc, a bullet's bar, a forecast's figure, the figures of a table's "Over or under"; and, by the same test, my reading: a
   scorecard's status chip and bar in green, amber or red). **Stays**: what a chart draws as a comparison somebody set up: the target
   line, the gauge's mark, a bullet's mark, a budget's bars and marks, the two colours that part over from under in a chart of a
   budget (and, my reading by the same test, of columns against a target line), up and down in What changed, the words and signs of
   "Over or under", a scorecard's "On track", "Close", "Behind".
2. **The trigger "Its figure crosses its mark"** (plan step OL-3d, "Alerts that move"): **goes**; a recipe kept with it is let go, the
   thing's other recipes stay.
3. **A fork's condition "Red, Amber or Green by its colour rules"**: **goes**; "Above, Below, At least, At most" stay; a step kept with a
   colour condition shows always.
4. **About this data in the app**: **the bar's icon, without a count**, in the place the bar's own order gives it.
5. **What waits for a watched source** (a newer file left with Not now, a folder to allow again, a drive to sign in to again): **said
   where the source's watch is said** (the data build's word): first in its watch line on its tile and its card About, its act in its one
   menu above Check now, the corner notice on opening too and at the next look; "Not now" says "It waits in the data source's menu."
6. **"What moved" and the window "What needs attention on every page"**: **go with the panel**.
7. **The Executive summary's tile "Needs attention"**: **goes now**; the page stays for CL8.
8. **A scorecard and a forecast**: **the forms stay, the alert goes**.
9. **The example every browser is given** (`sample/brenvo/example.json.gz`, its How to dashboard) named what is gone, and what CL6 took
   out: **one change for both steps, made here, last, by fixed rules in `tools/make-example.py`** (part 5 below).
10. **The title of the group "Targets and colours"** in a chart's options: **stays** (the coordinator, part 12): the budget's two colours,
    What if, In words and the trend are still in it; only its rows "Amber from" and "Green from" are gone.

## 3. The measure
`node tools/perf/large.js 900` on the app with its example, before the cut (FX15's head with main and CL6 merged) and after it. Counts
hold anywhere; the seconds are this machine's (the times below the table: the same command twice before and twice after, with nothing
else running).

| What | Before | After |
|---|---|---|
| The app's start, a new browser: passes over the rows | 14 (13 of them alerts read of dashboards that were not open) | 1 |
| How to opened, a new browser: passes | 394, with 11 alerts read | 383 |
| How to opened again after a fresh load: alerts read | 22 | none |
| A visit at rest, its first five seconds: layouts | 159 | 0 |
| A tab clicked for the first time: passes | 43 | 48 |
| The same, in the click's own task | 4 | 6 |
| A third tab: passes | 37 | 40 |

- **What it gains**: the start no longer reads any dashboard that is not open; How to's opening loses its readings; nothing lays the page
  out while it rests.
- **What goes the other way**: a tab's first click. The readings had worked out the sums of the tiles of every tab before the click;
  now the click asks them itself. 48 is under the ceiling of 50 (`big.tabNew`, `big.freshTab`, `big.reopenedTab`), which is not raised.
- **The times, on a quiet machine** (each figure the two runs): **a tab's first click 0.07 s and 0.12 s before, 0.06 s and 0.07 s
  after: the click's time did not rise** with its five passes more. A tab after a fresh load 0.16 and 0.10 s -> 0.09 and 0.08 s; the
  app's start 0.41 and 0.37 s -> 0.36 and 0.32 s; How to opened in a new browser 1.87 and 2.15 s -> 1.78 and 1.36 s (the "after" is
  the branch with CL6's three capabilities out too).
- **The budgets** (`tools/perf/budgets.json`): the eight `alertRead` lines of `big.*` are out; `big.start` cube0 16 -> 3 and byLines 9 -> 0;
  `big.first` cube0 430 -> 418 and byLines 90 -> 89. `node tools/perf/large.js hold` passes under them.

## 4. Where each thing went
| Thing | Went |
|---|---|
| `#portal-attn`, `alAll`, `alList`, `paintBell`, `alGo`, the menu `alm`, `alSubs`, `PORTAL.shell.alerts`, `alertsOf`, `alertList` | deleted (`templates/shell/bar.js`) |
| The browser's `portal.alerts` | removed as the app starts (`bar.js`); no part `alerts` of the workspace document any more (`workspace.js`, the contract); a document kept with it opens (`tools/check-workspace.mjs`) |
| `attn` of the bar's plan, the bell on a data source's page | deleted (`templates/barplan.js`) |
| A dashboard's panel (`attnPop`, `flagged`, `attention`, `ATK`, `attnShow`, the engine's `attention()` and `show()`) | deleted (`widgets/heads.js`, `widgets/reading.js`) |
| The window "What needs attention" (`attnAll`, `attnOpen`, `PORTAL.shell.attention`) | deleted (`shell/archive.js`) |
| A slide's Needs attention (`attnNow`, `attnPop`, `attnShow`, `PORTAL.sviews.attn`, `_wgAlert`) | deleted (`views/lib/slide.js`, `widgets/sviews.js`, `widgets/reading.js`) |
| The home's pill "N alerts" | deleted (`views/home.js`) |
| The Executive summary's tile | deleted (`views/executive.js`); "In short" takes the row's width |
| `aboutN`, `qualSoft`, `QBOOK`, `QSOON`, `qualSig`, the book's `peek` | deleted; `quality()` asks the profile once per list of lines as About this data opens |
| The line "N KPIs out of range", `alOn`, `alNow`, `alDo`, `BELL`, its card `alline`, `mv.aln` | deleted; `mv.aln` let go by `PORTAL.dmove.more` |
| The marks on tiles (`wg-al`, `wg-bell`, `wg-ping`, `LIVE.ping`) | deleted |
| `ALERT`, `alertOne`, `alertMany`, `alertsTell`, the scorecard's and the forecast's alert | deleted (`widgets/model.js`, `widgets/kpi.js`) |
| SP1's readings (`alertCan`, `readSig`, `readKey`, `readTake`, `readPut`, `readOne`, `alertRead`, `READ`, `READQ`, `readNow`, `readSoon`, `readDone`, `lastRead`, `bandsSig`, `bandsFresh`, `bandsPaint`) | deleted |
| The queue the readings shared (`readGo`, `readPiece`, `readOn`, `ideaLater`, `IDEAQ`) | stays, for the ideas asked for later alone |
| `lastKeep`, `PORTAL.keptAnswers.read` and `reading`, `rdOne` | stay, for the key of the story's steps alone; a kept `al` is not read and goes at the next save |
| `DRY`, `ONEV` | stay, for a tile's one figure read without drawing (step FX13) |
| "Amber from", "Green from", `rag`, `ragSaid`, `ragTone`, `RAGF`, `lim`, `num1` | deleted; a kept `green`, `amber` let go by `clean` (`widgets/lines.js`) |
| The colours the ranges gave (a figure's `rag-g`, `rag-a`, columns, bars, a funnel, a bullet, a table's total) | deleted |
| A figure's bad colour by its target, limit or budget (`.wg-fig.off`, `.wg-gmid.off`, `.wg-g1.off`, `.wg-bulv.off`, `td.rag-r`, a scorecard's `t-g`, `t-a`, `t-r`) | deleted, in the app and in the file's viewer; columns and bars keep the two colours that part over from under (`good`, `budBad`) |
| A tile's alert in words (`tileSay().alert`, a file's `says[].alert`, `at`, `rl`, the frame `pageAlert`) | deleted (`widgets/kpi.js`, `widgets/options.js`, `ideas.js`, `viewer.js`, `register.js`, `register.json`) |
| Health as behaviour (`MOODS`, `moods`, `ruled`, `gap`, `last`, the `hl…` frames, `hl-*`, the row `health`, `deck:health`, `dash:health`, a file's `fl.hl`) | deleted; `templates/notice.js` keeps the notices |
| The weather of the business (`templates/weather.js`, its tags, the file's slice, the row `wx`, `deck:wx`, `dash:wx`, `wxOn` to `wxRow`, `bandPick`, `bandOff`, `BANDSEL`, `bandChoose`, the cards `weather` and `wx`, `d.wx`, `d.wxl`, `d.wxgo`, `sl.wx`, `skyBack`, a file's `fl.wx`, `fl.wn`) | deleted; `mv.wx`, `mv.wxn` and a slide's `wx` let go by their cleaners |
| The When "Its figure crosses its mark" (`when:mark`, `marks`, `marked`, `MARKED`, `MPEND`, `almv`, a tile's `mk`) | deleted; a recipe kept with it let go by `PORTAL.recipes.clean`, the thing's other recipes stay |
| A step's rule by colour (`r`, `a`, `g`; `figs().all.c`) | deleted; a rule kept so let go by `PORTAL.forks.whClean`, the step stays in the story |
| About this data's door | the bar's `#portal-data` in the app too (`CAN.about`; a page of several blocks says `aboutCan`), without a count |
| The watch's rows in the bell (`waiting()`, `paintAttn`) | deleted (`shell/watched.js`, `shell/drive.js`); what waits is `wtWaits(id)`, said first in the watch line (`PORTAL.watch.line`, `WAITS`), acted on from `wtMenu` (`WAIT_ACTS`), told at the corner on opening too |
| The data build's bell lines (`srcFound`, the `paintBell()` after a save, `PORTAL.sources.attn`, the `checks` lead of `pages.sources`) | deleted (`shell/documents.js`, `sources.js`, one line of `views/data.js`) |
| Words | 52 entries and 11 patterns out of `shell/languages.js` (the three patterns of a tile's note on its ranges came back with FX15's block and left again), 2 reworded, 6 new for what waits for a watched source |
| Help | `tile-alert-move`, `dash-health`, `business-weather`, `dash-outrange` out; `file-budget`, `data-checks`, `dash-read`, `step-if`, `shape-follows` reworded; the guide written again; `tests/help_steps.json` F32, BL2, OB441 |
| Styles | 22 lines of `shell.css` and 82 of `styles/portal.css` |
| Tests and tools | `tests/test_weather.py`, `tools/check-weather.mjs` deleted; brought to the step, each naming it: `check-barplan`, `check-cards`, `check-endless`, `check-forks`, `check-ledger`, `check-notice`, `check-recipes`, `check-register`, `check-sviews`, `check-workspace`, `test_away`, `test_cards`, `test_forks`, `test_menu`, `test_notice`, `test_sendto`, `test_sviews` |
| Rules | 10 rule files and 11 reference files (`checks.md` for SP1 to SP4); 202 old lines in `tests/rules/retired.txt`; the step's own rule in `.claude/rules/pages.md` and `docs/reference/pages.md` |
| A downloaded file's plain test (`PORTAL.filePlain`, `widgets/model.js`) | no longer asks a chart's `amber` and `green` |
| The example (`sample/brenvo/example.json.gz`) | changed by fixed rules of its cleaner (`tools/make-example.py`: `GONE`, `WORDS`, `calm`), part 5 |
| The walk | three blocks out, one new, 31 brought to the step, part 6 |

## 5. The example: what changed in it, before and after (decision 9 of part 2; for the owner to read)
`sample/brenvo/example.json.gz` is read again by its own cleaner, `python3 tools/make-example.py sample/brenvo/example.json.gz`, which now holds
the rules below (`GONE`, `WORDS`, `calm`); run twice it gives the same bytes. Nothing else of the example changed: every other tile, title,
note, figure, look, step and slide is the value it was (compared value by value). Both views of How to ("Only 2026", "Both years") hold
the same texts, so each change below stands twice.

**Taken out of the values, nothing of it shown any more**: the part `alerts` of the document (six dashboards' last readings); How to's
`mv.wx` (the weather switched on); every chart's kept `amber` and `green` (thirteen charts held numbers: seven in How to, three in Sales, two in
Production, one in Finance; the others held none); the four tiles' ids in the look "Board" and in the kept marks of the ideas.

**Four text tiles taken out whole** (How to: 172 tiles a view before, 168 after; the tiles after one close up, so no row has a hole. In
"Controls, blocks, steps" the last tile, "Looks for different audiences", now stands alone in the last row, as "The Hand" did at the end
of "Reading and presenting" before; "Reading and presenting" now ends on a full row):

| Tab | The tile's text, as it was |
|---|---|
| Controls, blocks, steps | The weather of the business. When to use it: a glance tells the management team whether the month is calm or stormy. Shows: a sky over the tiles, its clouds and rain from how many charts are out of range (11 here, on purpose). How: Edit, nothing chosen > the card Dashboard > The weather of the business: on > Done. |
| Reading and presenting | Follow one thing. When to use it: the dealer manager walks the whole page for one dealer or one country. Shows: every chart for that member alone, through the page's own filter, a band telling its story. How: Follow one thing on the title's row > a member; Stop following puts the filters back as they were. |
| Reading and presenting | Review with comments. When to use it: the finance team questions a figure before the board meeting. Shows: a numbered pin on the tile and a side list of comments, replies and resolved ones; kept in this browser only. How: Review on the top bar > Choose a tile > click a tile; write, Comment; reply and press Enter; tick to resolve. |
| Reading and presenting | Tell it as a story. When to use it: the managing director wants slides from this page for the board. Shows: a new presentation by fixed rules, a headline, a slide a chart with its sentence, what changed, what needs attention; its charts stay live. How: Tell it as a story beside Read it to me > The whole story (or the month in five slides, or what needs attention). |

**Texts reworded** (a sentence or a part of a list taken out; what is left reads as a whole text):

| Tab | Where | Before | After |
|---|---|---|---|
| Figures and gauges | the note of "Divided by units" | When to use it: The sales head watches revenue per unit sold: does the flagship lift the average price? Amber and green say when it slips. Shows: divided by another measure, amber and green. How: A new chart > Big figure; then Filters of its own; What it counts: Divided by, Its own name, Its own unit; Numbers and dates: Decimals, Text stands, Figures stand; Targets and colours: Amber, Green. | When to use it: The sales head watches revenue per unit sold: does the flagship lift the average price? Shows: divided by another measure. How: A new chart > Big figure; then Filters of its own; What it counts: Divided by, Its own name, Its own unit; Numbers and dates: Decimals, Text stands, Figures stand. |
| Figures and gauges | the note of "Figure and trend" | When to use it: The operations head wants units sold and their path over the months at a glance; pick it over a big figure when the path matters. Shows: amber and green. How: A new chart > Figure and trend; then Filters of its own; Targets and colours: Amber, Green. | When to use it: The operations head wants units sold and their path over the months at a glance; pick it over a big figure when the path matters. How: A new chart > Figure and trend; then Filters of its own. |
| Figures and gauges | the note of "Bullet with a limit" | When to use it: Customer care watches days to deliver, where less is better: a bullet shows the value against its limit in one bar. Shows: a limit (less is better) with amber and green. How: A new chart > Bullet; then Filters of its own; Targets and colours: Target or limit, It is, Amber, Green, In words; Numbers and dates: Decimals. | When to use it: Customer care watches days to deliver, where less is better: a bullet shows the value against its limit in one bar. Shows: a limit (less is better). How: A new chart > Bullet; then Filters of its own; Targets and colours: Target or limit, It is, In words; Numbers and dates: Decimals. |
| Columns and bars | the note of "Columns with a target" | When to use it: The sales head's 2026 months against the monthly goal: did the year recover? Shows: target, amber/green, trend, gridlines, fitted scale, In words. How: A new chart > Columns > Grouped by: 1; then Filters of its own; Numbers and dates: Figures as, Months as; Targets and colours: Target or limit, Amber, Green, Trend, In words; Labels, legend and scale: Gridlines, Scale; Look: Height. | When to use it: The sales head's 2026 months against the monthly goal: did the year recover? Shows: target, trend, gridlines, fitted scale, In words. How: A new chart > Columns > Grouped by: 1; then Filters of its own; Numbers and dates: Figures as, Months as; Targets and colours: Target or limit, Trend, In words; Labels, legend and scale: Gridlines, Scale; Look: Height. |
| Columns and bars | the note of "Bars divided by units" | When to use it: Revenue per bicycle by model: which model sells below its price band? Shows: divided by units, amber and green, a filter on the tile. How: A new chart > Bars > Grouped by: 1; then Filters of its own; What it counts: Divided by, Its own name, Its own unit; Numbers and dates: Decimals; Targets and colours: Amber, Green; Grouped by: A filter on the tile. | When to use it: Revenue per bicycle by model: which model sells below its price band? Shows: divided by units, a filter on the tile. How: A new chart > Bars > Grouped by: 1; then Filters of its own; What it counts: Divided by, Its own name, Its own unit; Numbers and dates: Decimals; Grouped by: A filter on the tile. |
| Tables and pivots | the note of "Table: the twenty largest" | When to use it: The dealer manager ranks the twenty largest dealers, amber and green marking the weaker, to choose whom to visit. Shows: the twenty largest, ranked, amber and green, text and figures placed. How: A new chart > Table > Grouped by: 1; then Filters of its own; Grouped by: Largest only, Rank; Targets and colours: Amber, Green, In words; Numbers and dates: Text stands, Figures stand. | When to use it: The dealer manager ranks the twenty largest dealers to choose whom to visit. Shows: the twenty largest, ranked, text and figures placed. How: A new chart > Table > Grouped by: 1; then Filters of its own; Grouped by: Largest only, Rank; Targets and colours: In words; Numbers and dates: Text stands, Figures stand. |
| Flows | the title of the chart "Funnel, amber and green" | Funnel, amber and green | Funnel |
| Flows | the note of "Funnel" | When to use it: Units by channel from the largest down, amber and green marking channels below their mark: where to push next. Shows: amber and green, 3D, In words. How: A new chart > Funnel > Grouped by: 1; then Filters of its own; Targets and colours: Amber, Green, In words; Look: Look. | When to use it: Units by channel from the largest down: where to push next. Shows: 3D, In words. How: A new chart > Funnel > Grouped by: 1; then Filters of its own; Targets and colours: In words; Look: Look. |
| The page | a text tile | Alerts, sliders, words | About this data, sliders and words |
| The page | a text tile | Needs attention: the triangle on the top bar counts the tiles off their target, their limit or their amber and green; it also holds About this data, the meaning of every measure and grouping. What if: Targets and colours > What if > Yes, then First slider and Second slider. In words: Targets and colours > In words > Yes. When to use it: before the monthly meeting the finance lead opens Needs attention to see which tiles are off target; In words gives the board the reading in sentences. | About this data on the top bar holds the meaning of every measure and grouping. What if: Targets and colours > What if > Yes, then First slider and Second slider. In words: Targets and colours > In words > Yes. When to use it: before the monthly meeting the finance lead opens About this data to see what a measure means; In words gives the board the reading in sentences. |
| Reading and presenting | a text tile | Read it to me. When to use it: before a meeting the page goes into the invitation in a few sentences. Shows: a paragraph made by fixed rules: what the page shows, its filters, each tile in words, what is out of range. How: Read it to me beside Play; Copy takes the paragraph; change a filter and open it again for the page as it stands. | Read it to me. When to use it: before a meeting the page goes into the invitation in a few sentences. Shows: a paragraph made by fixed rules: what the page shows, its filters, each tile in words. How: Read it to me beside Play; Copy takes the paragraph; change a filter and open it again for the page as it stands. |

The second of the two text tiles on "The page" is named by the start of its text, so its name follows it. **In words** stays on the
charts that had it: the funnel now says "Dealer is the largest: 55,870, 63% of the total." where it said which channels were in amber.

**What the measure says after it** (`node tools/perf/large.js hold`, the same counts as before the example changed): `big.first` 383
passes and 78 not down the columns, `big.tabNew` 48 and 9, `big.start` 1. Nothing moved: the four tiles stood on the last two tabs,
which the measured case does not open, and a text tile reads no figure.

**Left as they are, on purpose**: the scripts that made the example by clicks on 20 December (`sample/brenvo/build/*.js`) and the
sample's own records (`sample/brenvo/capabilities.md`, `feature-matrix.md`, `HANDOFF.md`) still name what was built then; they are the
record of how the example was made and nothing runs them. Said to the coordinator as a limit.

## 6. The walk (`tools/check-served.js`, `tools/walk-app.json`)
- **Blocks removed whole (3)**, each a check of what left: "leaves with the old pages: the alerts on the front page's tile", "FR-S F32: the
  weather of the business", "441: the weather and the KPIs out of range chosen like a tile".
- **One new block**, before "the walk's end" and on the app page's list: "CL7: Needs attention with everything about out of range is out
  of the code".
- **31 blocks brought to the step**, each run alone on `.test/index.html` and, where the app page's list names it, on `site/index.html`
  (the count is the checks that ran and passed; "–": not on the app page's list). The helper `ATTN()` is gone. Nothing of a block that
  checks something that stays was taken out: where a block held both (the sentences and the what-if beside the alerts, the notices
  beside health, Back's kind beside the bell), the half that stays is kept and renamed.

| Block | Test page | App page | What changed |
|---|---|---|---|
| the further forms and choices of a KPI | 17 | 17 | no amber figure; the window's list has no "Amber from", "Green from" |
| a KPI's figures in sentences | 2 | 2 | renamed (was "alerts: a KPI out of range on its tile, over the page and in the bell; ..."): its three alert checks out, the sentences and the what-if stay |
| a KPI shown on another page | 5 | 5 | About this data opens from the bar's icon, no count, no triangle |
| leaves with the old pages: the blocks of Operations | 3 | – | About this data by the bar's icon |
| leaves with the old pages: the Executive summary | 1 | – | no tile "Needs attention"; a kept `portal.alerts` is let go |
| analysis: a scorecard against goals | 2 | 2 | no bell read |
| the reading tools over a page's KPIs | 3 | 3 | renamed: the panel and the window "What needs attention" out |
| the page's tools in the bar and on the title's row | 3 | 3 | Saved views and About this data on the bar |
| the names of the compact tools in French | 1 | 1 | About this data's French name in the triangle's place |
| filters a reader adds and removes | 6 | 6 | About this data shown, no `#portal-attn` |
| The top bar the same on every page | 10 | – | the one order with `portal-data`, no `portal-attn` (and CL6's: no `portal-review`) |
| The same tools on both (U9) | 8 | – | a slide's Needs attention out (2 checks) |
| The band pinned in files | 11 | – | the order's list |
| Observation 445 | 16 | – | `portal-data`, no `portal-attn`; CL6's `reviewPaint` asked as `barPaint` |
| A budget where more is better | 6 | 6 | no bells, band or tile marks; a figure keeps the tile's colour |
| The looks' row, Play this dashboard | 19 | – | renamed: "alerts that move" out; a tile kept with the recipe stands still |
| FR-N: the dashboard notices | 5 | – | renamed: health's checks out, one new check that nothing breathes, beats or trembles |
| A downloaded dashboard plays like the app | 19 | – | a file made today has no sky and no mood |
| FX3: a new version | 9 | – | no part `alerts` |
| CS1: the home's and a presentation's tools | 9 | – | no `portal-attn` in the lists |
| One profile of a table | 6 | – | About this data by the bar; the profile asked once as it opens |
| The file acts stand in the Data Factory alone | 9 | – | About this data by the bar |
| Observation 451 | 14 | – | Settings no longer opens over the bar's list |
| SP1: only what shows | 12 | 12 | no line, bell, sky or last reading; nothing read of tiles that are not drawn |
| SP2: one draw a change | 12 | 12 | no alerts told without a board |
| SP3: the columns' way | 14 | 14 | the bar counts nothing: no triangle, About this data without a count |
| SP4: what has no end | 15 | 15 | the sample rule `hl-breathe` is `pz-wait`; the weather's clouds out |
| A source watches a folder | 19 | – | what waits is said first in the source's line and its page's head; "Load the newer file" in its menu above Check now uses it |
| Choose from my drive | 9 | – | the file chosen waits in the line; a new visit: "The drive asks you to sign in again", the menu's first row "Sign in again" |
| On a phone Back keeps the home's kind | 16 | – | renamed: a data source's page holds no bell at any width; the head says what waits, the menu loads it |
| DA5b: a source's health on its tile | 8 | – | renamed: the tile's line and the page's tile Checks; no bell, no "In the data" |
| CL7: Needs attention | 11 | 11 | new: what is gone is nowhere (no button, key, word, row of Admin Control, range in a panel or window), what stays beside it works |

Block headers: 623 on the branch's start, 621 after the step's own edits (three out, one in). With CL6 and main (EN7) merged in: 629
here, 631 on main: the three blocks out, one in for this step, and CL6's one out and one in. EN7's own block ("EN7: a chart's
options are the right panel's own cards"), run alone after the merge with the ranges' rows out of the one maker's cards: 86 checks pass.
The counts in the table are the same before and after the merge of main: 300 checks on the test page, 109 on the app page.
`docs/reference/checks.md` says of SP1 to SP4 what they hold now (four old lines in `tests/rules/retired.txt`).

## 7. The checks run, on the final head: main with #889 (CL6, FX16, CL5g) and EN7, FX14, FX15 merged in
| Check | Result |
|---|---|
| A fresh build equals the committed `site/` (`tests.test_site`) | passes |
| `python3 tools/tokens.py --check` | passes (no stylesheet writes a value) |
| `node --check tools/check-served.js`; the block headers against main | parses; 629 here, 631 on main, each difference named in part 6 |
| The whole unit suite, once, in three copies side by side | 718 tests (214, 241, 263), all pass, 1 skipped; `tests.test_budgets` (How to as a measured case, `dash.addBlock`) and `tests.test_slice` pass too (714 on the head before #889 came in) |
| Every `tools/check-*.mjs` (102 tools) | all pass; brought to the step: `check-barplan`, `check-cards`, `check-endless`, `check-forks`, `check-ledger`, `check-notice`, `check-recipes`, `check-register`, `check-sviews`, `check-workspace` (a document kept with the part `alerts` opens), `check-watch` (the three waits), `check-sources` |
| `node tools/check-split.mjs` | passes |
| `npm run check:start` (the empty start, a company that lists its pages) | 24 checks pass |
| The walk's 32 blocks of part 6, each alone | 300 checks on `.test/index.html`, 109 on `site/index.html` (the 14 of the app page's list), all pass |
| The step's own block "CL7: ..." | 11 checks on each page |
| `node tools/perf/large.js hold` | passes under the lowered ceilings |
| The page's size before the first screen (`beforeAppKB`, as `tests/test_split.py` works it out; ceiling 6,430 KB, not changed) | 6,368.2 KB on main with #889 -> 6,303.6 KB here (64.6 KB less); the page itself 2,311.7 -> 2,289.4 KB; script files 117 -> 116 (`weather.js`) |
| The scripts joined and read for names used but never declared | none new |
| Screens looked at, light, dark and at 390 | the top bar, a dashboard's title row, the home, How to, a slide, the show; About this data open in light and dark |

**Limits.** (1) The seconds of part 3 are this machine's; the counts hold anywhere. (2) `sample/brenvo/build/*.js` and the sample's own
records still name what was built on 20 December (part 5). (3) A scorecard's status by its goal and the two colours of a budget stay as
decision 5721 draws the line; a chart kept with ranges alone (no target) is now a plain chart. (4) `docs/briefs/` and `docs/history/`
of earlier steps (SP1, SP3, OB476, FR-S and others) are records and still describe the alerts as they were built.
