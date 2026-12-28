# BU1: the portal's own Budget leaves the app and the code (section 17, 24 December 2026)

Brief: `docs/briefs/BU1.md`; observation 485 and the owner's answer "Yes, all of it" (`docs/observations.md`). Decisions 5853 to 5864:
`docs/adr/5853-the-portals-own-budget-leaves-the-code.md`. Branch `claude/s17-BU1`, on CL8's joined head (57a07546).

## 1. The list: everything that hangs on it (checked against the code of 57a07546, before a line left)

### 1a. The source of the portal's own
| Where | What goes |
|---|---|
| `templates/sources.js` | `BUILT`, `built`, `pages`, `wid`, `src`, the `built` half of `parts`, `line`, `column`, `tiles`, `menu`, `find`, `route` and `idOf` (`k-…`); `NAMED`, `NAMING`, `table`, `builtRecord`, `record({ built })`, `template`; their lines in the head comment |
| `templates/shell/documents.js` | `uploadsOf`, `OTHER`, the reading of `dataIn`; `pickOther`, `otherCard`, `restoreData`, `PORTAL.shell.uploads`; `srcBuilt`, `srcName`, `srcOwnLine`, `srcOwn`, `srcTabs`, `srcTable`, `srcOwnRoute`, `srcWhere`, `srcPage`, `srcGo`, `srcRoutes`; `srcTemplate`; `srcFactory`'s `built`, `open`, `upload`, `watch`, `drive`, `restore`; the reload in `choice` (its last user) |
| the same, matching the columns by hand | `COL_KEY` (`portal.columns`), `colSig`, `colAll`, `colKept`, `colKeep`, `readFor`, `rematch`, `matchWin`: only a file of a kind of the portal's own was ever matched so (a page from a file has Column kinds); the part `columns` of the workspace (`templates/workspace.js`) |
| `templates/shell/watched.js` | `wtKind`, `wtReadK`, `wtUseK`, `wtAfresh`, `wtCarry`, `WT_CARRY`, `wtSoon`, the carried notice and Undo, every branch on `wtKind` |
| `templates/shell/shared.js`, `themes.js` | the call of `srcRoutes`, `PORTAL.shell.pages.template` (and `where`, where nothing else asks it) |
| `templates/shell/views.js` | the `(?!k-)` of `route`'s names |
| `templates/watch.js` | the ids `k-…` of `sound` |
| `templates/views/data.js` | every branch on `rec.built`, the tool Restore, "As a template" of the reader's own (`P.template`) |
| `templates/views/home.js` | every branch on `d.src.built` and `t.built` (the tile, its menu, its cards) |
| `templates/sheetface.js` | `!rec.built` |
| `templates/views/sheet.js` | the note on "Set against" |
| `templates/shell.html` | the block `bg-data` |

### 1b. Its reader, its twin and what feeds them
| Where | What goes |
|---|---|
| `templates/ingest.js` | `B_FIELDS`, `B_GROUPS` and the helpers `bud…`, `budgetRead`, the kind `budget`, `budgetGroup`, `budgetMeet`, `budgetOwn`, `heads` (only the template asked it) |
| `engine/` | `ingest/budget.py`; the command `ingest budget` (`__main__.py`); the row of `inbox.py`; the kind of `pull.py`; `inbox/budget/` |
| `tests/`, `tools/` | `tests/test_budget_own.py`, `tools/check-budget.mjs`; the budget files of `tests/messy.py`; `test_budget_rules` of `tests/test_portal.py`; the kind in `tools/check-parts.mjs` |

### 1c. The charts
| Where | What goes |
|---|---|
| `widgets/model.js` | `VSF`, `bcol`, `meet`, `bdim`, `budget`, `vsWhy`, `against`, `budBad`, `budLine`, the sentences In words |
| `widgets/kpi.js` | the branch "set against the budget" and its notes |
| `widgets/forms.js` | `_bud`, `_budT`, `_aim`: the marks, the red of the wrong side, the legend, the table's three columns, the gap of a handle and of a pour. **What the what-if draws with the same marks stays** |
| `widgets/options.js` | the rows `vs` and `vsup`, their keys in `putOpt`, `play`'s `vs` |
| `widgets/lines.js`, `reading.js` | `vs`, `vsup` in `clean`; the budget in `ideaAbout` |
| `views/lib/kpihost.js` | `budgetOf`, `A_MONEY` where nothing else asks it, `budget` handed to the engine, the budget of a downloaded file |
| `templates/fileplay.js`, `filecut.js`, `viewer.js` | the budget in a downloaded file (`budgets`, `vs`, `vsup`, its marks, its words). The what-if's sliders stay |
| `templates/stickers.js` | the sticker "Against the budget" (`bud`) |
| `templates/glass.js` | the lens's side "Against the budget"; with one side left, its menu |
| `templates/handle.js` | `gap` and its words |
| `templates/ideas.js`, `register.js`, `register.json` | the need `budget`, the capabilities `dash:budget`, `dash:budgetup`, `sticker:bud`, the words of `dash:fileplay`, `deck:glass`, `dash:glass` |
| `templates/styles/portal.css`, `shell.css` | the marks' own styles, the Help stage's budget |
| `templates/shell/languages.js` | every sentence that only the above said |
| `templates/helpview.js`, `templates/help/manual.json` | the entry "Set your figures against a budget" (`file-budget`), the stage's budget, the sentences that name it in the entries of the lens, the handle, the Data Factory, the source's page, Download |

### 1d. The example
Ten charts: on How to, in both its looks, "Against the budget", "Gauge against the budget", "Columns", "Bars", "Line", "Area", "Table", "Trend" and
"Bullet against budget"; on Finance "Revenue 2026 month by month, set against the plan of 150 million". With them the kept budget (`datasets.budget`)
and the words of the How to tile "A lens over a chart". **Not these**: Finance's own column Budget (EUR), its tab "Against the budget", "Revenue against
budget, by quarter" and every chart made from that column; the template "Budget review".

### 1e. The walk and the checks
Blocks of `tools/check-served.js` that hold only it: "a budget: its file recognised…", "matching the columns of a budget file by hand", FD1's budget half,
FD2, FD3's budget half, NF5, FX2's first half, DA3b2, DA3c4a, DA3c4b, DA3c4c. Lines in: the bring-in engine, "a file too large for this device", "reading in
parts", U17, DS1, CS1, DA3b1, DA3c2, DA3b3, DA4g1, FX3, TE2d, DH1, TD4, FR-O, CT4, SP3, FX18, CL8. Checks: `check-sources`, `check-fileplay`, `check-filecut`,
`check-glass`, `check-stickers`, `check-handle`, `check-ideas`, `check-register`, `check-help`, `check-parts`.

### 1f. What a person may still have kept, and how it is read
| Kept value | Read how |
|---|---|
| A chart set against the budget (`vs: "budget"`, `vsup`) on a dashboard, a slide, the home, in a view, a workspace document or a backup | The chart's one cleaner (`clean`) no longer writes the two values: the same chart, its measure, months, filters and look, without the budget's marks. They are gone from what is kept at its next save |
| A gauge or a bullet kept with the budget and no Target of its own | It has nothing to measure against any more, and the form cannot be drawn without. It opens as a Big figure of the same measure, months, filters, title and size (decision 5855); one with a Target typed keeps its form and its Target |
| The sticker "Against the budget" (`sk: ["bud"]`) | Let go by `PORTAL.stickers.keep`, as an unknown one; the others stay |
| A budget brought in (the record `budget` of the browser's store, and `watch-undo:budget`) | Left unread. It is the person's own file's figures, so nothing deletes it in silence |
| `datasets.budget` in a workspace document or a backup | Left unread by `PORTAL.workspace`; the rest is read |
| A folder or a drive's file watched for it (`portal.watch`, `k-budget`) | Dropped by `PORTAL.watch.sound` as read; nothing is looked at, asked or told; gone at the next write |
| The remembered match of columns (`portal.columns`; the workspace's part `columns`) | Left unread |
| The address `#data-k-budget`: a bookmark, a link in a text | The home, with one line: "This page is no longer part of the app." |
| A place, a recent visit, an icon under `data-k-budget` | None shown: the home lists sources from the sources |
| A file downloaded before | It carries its own viewer and its own figures: it opens as it was, the budget's marks with it |
| A connector of kind `budget`, a file in `inbox/budget/` (the build's side) | The connector is refused in words as any unknown kind; the folder is not looked in |

### 1g. What stays
A Target typed on a chart; the what-if with its marks; the living block "A budget that drains"; a column named Budget in a file of one's own and what is
made from it; the words of a formula; "actual or budget" as an example of two measures (the Compare switch, a duel, a tug of war).

## 2. What was built, and where each thing went
| The brief's point | What happened |
|---|---|
| 1. The source | Everything of 1a and 1b is out. Data sources lists the person's own sources alone. An old link goes home and says "This page is no longer part of the app." (`route`, `templates/shell/views.js`). `engine/ingest/budget.py`, `inbox/budget/`, `tests/test_budget_own.py`, `tools/check-budget.mjs` are deleted; the messy budget files, the command, the connector's kind and the Help entry `file-budget` with them |
| 2. The charts | Everything of 1c is out. The what-if kept its marks under names of its own (`wg-wm`, `wg-wmb`, `wg-wmk`, `wg-wmleg`). The lens is one press |
| 3. What was kept | As the table 1f says; the walk's block "BU1" holds each row of it that a browser can show |
| 4. The example | Ten charts gone, five charts of the same form in their place on How to (decision 5862), every row of its twelve tabs full by `sample/brenvo/build/rows.json` (step FX29's rule; `tests/test_example_rows.py` has no exception left). `tools/make-example.py` holds the rules and gives the same file when run again |
| 5. What stays | Held by the block "BU1" (a column Budget, a Target, the block A budget that drains) |

**The callers looked for.** Every name taken out was looked for by its name and by how it is handed on: no function is left that nothing calls, no name is used
that is gone. Found so: the row `up` of the Help stage's menu list; the matching window's memory in the workspace document; the reload in `choice`; the style
`up-match`; the need `budget` of the ideas.

## 3. The lens with one way
One press takes it, lights its icon and says once what to do; the next press, or leaving the show, puts it away. It reads better than
the menu did: the icon is a switch, and the rim says "A year before". On a page with no year before
(under thirteen months) the button stands greyed with its reason, "A lens needs figures of a year before.", on hover and on a press; the coordinator's word.

## 4. The rules
`docs/reference/data-page.md` and `kpi.md` (a section each at the end), `ingest.md`, `viewer.md`, `pages.md`, `workspace.md`, `checks.md`, `data.md`, `data-make.md`, `everywhere.md`; the short
rules of the same areas; the lines of the old instruction file taken out are in `tests/rules/retired.txt`. `CLAUDE.md`: the line of the command `ingest budget`, nothing else.

## 5. Left to others
- The other old readers of `templates/ingest.js` and `engine/ingest/` (people, plan, changes, tickets, chargeback lines) and `connectors.json`'s kinds: step CL9.
- The scripts and tables of December 2026 under `sample/brenvo/build/` and beside it: a record, as they were (decision 5864).

## 6. Mended on the way (24 December 2026, the coordinator's word)
- **Checks red on main, each looked at in the app first; the app was right in all three**: "The chart gallery": it asked for three dashboards, and the walk's browser holds two with
  figures (no data source and no empty dashboard is offered); it now names the two. "The core engine's one table": its helper `SHUT` (the window's Close) had been cut
  out with other lines; it stands again and the block runs to its end (26 points). `tools/check-start.js`: the empty home's words are "Nothing here yet. Press New to start ...".
- **A radar ran 300 px past the foot of its card** on any dashboard: the tile wears its form's name as a class (`wg-radar`), and so does the drawing, whose rule holds it to 300 px.
  The rule now asks for the drawing (`svg.wg-radar`); the block FX18 holds every form's words and drawing inside its tile.
- **Not mended, named**: on opening, the line "1 source no longer used was set aside" can take the place of a line said in the same moment (seen over a download's line, about one
  time in six, on main too); it makes "DA4g2" red now and then.

## 7. Joined with HO2 (folders under Data sources; 24 December 2026)
HO2 filed the portal's own sources by a key of their own (`src-<source>`). None is left, so that key leaves the folders' code (`templates/views/home.js`, `PLACED` in
`templates/workspace.js`), the workspace contract and the rules; a folder that held one keeps everything else in it. HO2's own folders stay whole.

## 8. How to's notes name the app of today (the coordinator's word, 24 December 2026)
Every step each note names was looked for in the app: 128 notes against their own chart's panel, the text tiles against the menus and windows they name. Out of date were the
window (A new chart is Create a chart since AC1), the option rows (renamed by EN7: Deeper, Rank, Figures, Gridlines, In words, What if, the second measure; Split into columns by on
a table; Target on a gauge and a bullet), and five ways: Change into a chart, a chart taken from another dashboard, a text made in the chart window, the board to decide at, a block
driven by a controller. All are values of `tools/make-example.py`; no figure and no look changed. With the notes of before, the two checks fail (120 pieces; the first rows of nearly every chart).

## 9. Joined with #1008 (one Edit for every data source)
Its look alone for a source in use stays whole; what it said of the portal's own sources (its decision 9587) has no object any more and leaves its texts.

## 10. Joined with #1049 (the charts' faults)
Its drawing below zero, its figures and its colours stay whole, in the app and in the downloaded page; the budget's marks go from the lines it had rewritten. `tools/charts-before.js`
(what every chart could do before) already left out `vs` and `vsup` among the options; it leaves them out of what a chart keeps too: the two values were all it found gone, of 4,373 options.

## 11. Four mends after the review (24 December 2026)
- **F131**: two rows of How to > Shapes, icons and lines named a width the app does not have (9), so their text was drawn half wide; they are 8 and 4 now, and `tests/test_example_rows.py`
  refuses a width that is not in `WS`.
- **F132**: "A lens" in a phone's sheet is greyed with its reason, as its button is (`PORTAL.phoneSheet.key`, so every greyed button's key).
- **F133**: an old address of the portal's own source becomes the home's (`location.replace`), so the line is said once and neither a reload nor Back says it again.
- **F134**: the Help says how a chart is set against a target or a plan (`chart-target`, three languages, its demonstration on the dashboard's drawing). It is the ninth entry of Charts, so the
  chapter has two parts now: Add a chart; Set a chart up and read it.
