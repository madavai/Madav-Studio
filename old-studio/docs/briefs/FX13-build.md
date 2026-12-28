# FX13: a dashboard made from a file can do what only the old built-in pages could (section 17, 23 December 2026)

The brief: `docs/briefs/FX13.md`. Built on `claude/s17-CL5a` (FX12 and CL5a), `origin/main` merged in. Decisions 5755 to 5761
(`docs/adr/5755-a-dashboard-from-a-file-does-what-only-the-built-in-pages-could.md`); 5762 to 5764 are not used. Nothing is done for one page
by name: each part holds for every dashboard made from a file.

## What was built, and where to try it
| Part | What a person sees | Where |
|---|---|---|
| The home's figures | "Add a block", Figures: a big figure, a row and turning figures of every dashboard: its own tiles of one figure, in their order, by name, written as the tile writes them. A dashboard without one says so and offers its measures' totals. The figure follows its tile; a tile deleted later leaves the block calm, with words | the home, Arrange Home Page, a tile, Add a block |
| The lines as a spreadsheet | the Download window of a dashboard has the kind it had for a built-in page: the lines under the filters now chosen, every column | a dashboard, Download |
| Two months in a file | a tile that says what changed has From and To under its title in a downloaded HTML file, each tile its own pair; none on the year to date | a dashboard, Download, HTML file |
| The slide of a dashboard | no "+ Tab", no row of filters, no second title, no buttons of a tile; what is filtered is one line | Download, presentation file |
| A figure in the file | a notice writes 13.28M where the tile writes 13.28M | the same HTML file |
| The Help | five entries say what a downloaded dashboard does with a controller (it stands still) | How to |

## How (the one way of each)
- **The figure**: the engine's own reading, `ones()` and `one(...)` (`widgets/reading.js`): the one tile drawer run dry (`DRY`), stopped where the one figure is
  known (`ONEV`, `widgets/kpi.js`). The home adds nothing up. Its rows are made ready as SP2 does it (`PORTAL.farWake`), never a board. Kept as `from` and the
  tile's id by `PORTAL.homeplan`'s one cleaner.
- **The lines**: `board.rows()` (the list behind the count of lines), `PORTAL.sources.sheet`, `PORTAL.sheet`; the kind `lines` of the one Download window.
- **The two months**: `twoOf`, `twoPick` in `templates/viewer.js`; `PORTAL.filePanel` hands such a tile as `compare`; `PORTAL.filePlain` keeps the rest of FX12's list still.
- **How a figure is written**: `PORTAL.exact.shape`, asked by the engine and by the viewer.
- **The slide**: `:host([data-export])` rules in `portal.css`. A plain `[data-export] .x` never matches inside a page's own root.

## The walk's blocks moved onto the walk's own dashboard
| Block | Checks before | Now |
|---|---|---|
| Turning blocks of one's own, figures and charts | 8 | 8 |
| A front page tile's contents chosen as blocks | 14 | 14 |
| Arrange Home Page, the folder cards compact | 12 | 12 |
| One click adds; stacked charts | 14 | 14 |
| **In all** | **48** | **48** |

What a check says turned in one place, said in its words: in "One click adds", a table with no title has no head row on a file's dashboard.
"A dashboard downloaded as HTML looks and acts as the dashboard" (11, 11) says again that the tile of what changed has From and To on a line under its title:
the part CL5a had to turn round. New: the block "FX13: what only the built-in pages could" (17 checks, both pages).

## Shared files
`tools/check-served.js` (this step's block, the four moved, the one line above), `tools/walk-app.json` (one line), `templates/shell/languages.js` (two words, two
patterns), `templates/help/manual.json` (`keeps` of five entries), `templates/exact.js` (one function), `templates/homeplan.js`, `templates/shell/settings.js` (the
kind `lines`). None of the data build's or the table's files.

## Found, not mended
1. **All dashboards made from a file keep their saved filters under one name** (`sheet`: `skey` in `views/lib/kpihost.js`): a filter kept on one also narrows
   another that has a column of that name, and so its figure on the home. Older than this step. Its own step: what is kept today has to be carried over.
2. **A dashboard's HTML file disagrees with itself while a controller stands at a choice**: a tile the viewer counts leaves the controller out, a tile drawn by the
   app keeps it. A likely mend: the file takes its lines from `board.rows()`.
3. **The PDF report of a dashboard still shows "+ Tab" and the tiles' three dots**.
4. **In the app itself "Two months of your choice" is offered only on the built-in pages** (`CMPAGE`); a file's dashboard has the month before, the year before and
   the year to date. It leaves with CL8 unless it is built first: the owner's to say.
5. A table tile with no title on a file's dashboard shows no icons and no three dots over it.
6. **In the show a dashboard still carries "+ Tab"** and its title twice (main alike; this step mended the presentation file alone).
7. **The example's slide "The year in five figures" cannot be read in the dark look**: four of its five cards stay white under white figures (main alike).

## Limits
- "Figures in a row" tiles hold several figures and are not offered as one figure. The one-press "Its figures, turning" and "Its chart on the tile" stay the
  built-in pages'; on a dashboard the same is made by ticking figures or choosing a chart.
- From and To are for the visit: a file opened again starts at the two months it was made with.
- A figure on the home is read under its dashboard's kept filters, as the tile itself shows it.

## Checks
| What | Result |
|---|---|
| The whole unit suite (136 modules, 712 tests) | passed but `test_budgets` (`dash.addBlock` 18 over 16, known on main) and `test_help` (the written guide was behind: made again, passes) |
| `tools/tokens.py --check`, `check-split`, `test_rules`, `test_core_engine`, a fresh build against `site/` | passed |
| FX13's block | 17 on the test page, 17 on the app's page |
| The four moved, and "A dashboard downloaded as HTML looks" | 48 and 11 on both pages |
| Neighbours on the app's page | FX12 16, SP2 12, A downloaded dashboard plays 20 |
| Neighbours on the test page | FX12 16, SP1 13, SP2 12, A downloaded dashboard plays 20, Controllers on a dashboard 17, The mock compared 5, CS1: the Download window 3, Downloads that break 9, FR-N 7, What the one pane 9, Folders as a row 14, The band pinned in files 11, The Help 8, The Help's entries for OL-3 5, CS1: the home's row 2, a Delete on every tile 10, the home's and a presentation's tools 9, The Data Factory on the home 20, OF1 2, Observation 458 10, A dashboard's tile follows a controller 15, The map, the budget and the what-if 10, A file's dashboard downloaded 10, Wrong figures 9, an export never writes 1, FR-B 6, The looks' row 20, Y-B 6, TH-F 43 |

**Three checks are behind on main and fail there alike** (left alone: not this step's blocks): DT4's "a change made while following sets its own", at its six sizes and looks; and,
since FX12 took the panel of totals out of a file, two in "filters apply to the whole page and to what is downloaded" (92 pass): "budget in a file" and "A page from a
file downloads as information with the small viewer, with its totals". The marks, the figures and the gap that check reads are in the file; it looks for them in the old panel.
