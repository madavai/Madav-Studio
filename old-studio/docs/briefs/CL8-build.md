# CL8: the old built-in pages leave the code (section 17, 23 December 2026)

The brief: `docs/briefs/CL8.md`. The owner's words: observation 461 and part 7 of `docs/briefs/CL2-list.md` ("Delete that old code... What stays in
the application codebase is what will be used"; "Move checks first, then delete"). Decisions 5735 to 5744.
This record is written FIRST as the list the brief asks for, before a line is cut; each row gets "where it went" as the cut is made (part 3).

**Before the first cut** (main at e3860f1a): the page before the first screen 6,258.2 KB (`beforeAppKB`, ceiling 6,430), the page itself
2,290.9 KB, 116 script files; the walk 472 block headers (24 named "leaves with the old pages:", 42 uses of `OLDPG(`).

## 1. The list: everything that hangs on the old built-in pages

Read from the code on main e3860f1a. "Goes": out of the code. "Stays": untouched, or moved to where it belongs. "Read calmly": a value a
person still has is read without a fault and let go at the next save, or left unread.

### 1a. Whole files that go
| What | Files |
|---|---|
| The figure pages (A2) | `templates/views/chargeback.js`, `projects.js`, `people.js`; `views/lib/explore.js` (`PORTAL.explore`, `PORTAL.exploreReg`), `lib/chrkpi.js` (`PORTAL.chrKpis`), `lib/projectkpi.js` (`PORTAL.projectKpis`), `lib/incidentkpi.js` (`PORTAL.incidentKpis`), `lib/support.js` (`PORTAL.supportTeam`) |
| The Organization pages (A1) | `templates/views/` `americas`, `benchmark` (also Maturity), `capabilities`, `catalogue`, `coverage`, `delivery`, `evolution`, `executive`, `finance`, `footprint`, `governance`, `impact`, `leadership`, `operations`, `overview`, `peoplestory`, `raci` (also Inside the company), `sla`, `vision`; `views/lib/edit.js` (`PORTAL.editable`, `PORTAL.edits`), `views/lib/story.js` (`PORTAL.story`, `PORTAL.detailTabs`, `PORTAL.storyFields`); `templates/styles/leadership.css` |
| A page read into slides (A3) | `templates/canvas/apart.js` (`PORTAL.canvas.apart`), its line of `templates/canvas/parts.txt` |
| The Organization pages' builders (A4) | `engine/build/` `americas`, `benchmark`, `capabilities`, `delivery`, `evolution`, `executive`, `finance`, `footprint`, `impact`, `leadership`, `maturity`, `operations`, `overview`, `peoplestory`, `services`, `vision` |
| The figure pages' builders (A5) | `engine/build/` `chargeback`, `chr`, `incidents`, `projectplan`, `resources`, `budget` (the block `bg-data` stays in the page: a budget brought in fills it) |
| The front page's sections' builder | `engine/build/sections.py` (the block `sx-data`); the home stands without it (the brief's item 4) |

### 1b. Their script tags, blocks and slices
| What | Where it is today |
|---|---|
| 22 view script tags, `view-lib-edit`, `view-lib-story`, `lib-support`; `explore.js` inside `view-lib-explore` | `templates/shell.html` |
| The stylesheet block `css-leadership` | `templates/shell.html`; `VIEWS` of `shell/head.js`; `shell/settings.js` (the sizes it kept); `templates/brand.js` (the tokens' three blocks) |
| The data blocks `sx-data`, `ev-data`, `ov-data`, `vi-data`, `im-data`, `ca-data`, `op-data`, `dl-data`, `ps-data`, `fi-data`, `rs-data`, `pl-data`, `ch-data`, `in-data`, `bm-data`, `mt-data`, `am-data`, `ex-data`, `sv-data`, `fo-data`, `cb-data`, `lt-data` | `templates/shell.html`; boot's `PORTAL.late` (`LATE` names `fo-data`, `cb-data`, `lt-data`); `shell/views.js` (`ONCE_DATA`, what a file keeps) |
| What stays of the blocks | `fp-data` (the band, the mark, the logo, a file's own slides and arrangement), `bg-data`, `wm-data`, `ic-data`, `ro-data`, `sl-data`, `tp-data`, `yo-data`, `sm-data`, `as-data` |
| The downloaded file's slice, the split | `engine/build/slice.py`, `engine/build/split.py`, `engine/build/lean.py` where they name a script or block that goes |

### 1c. Their places in the files that stay
| Where | What goes |
|---|---|
| `templates/shell/head.js` | The 25 pages' addresses, `organization` and `operational-kpis` (`ROUTES`), their styles (`VIEWS`), the names from `sx-data`, a company's list of pages (`GONE`, `prune`), the order they were told in (`ORDER`) |
| `templates/views/home.js` | The test `if (!D.chargeback)`; the sections' figures and pictures (`cut`, `teamNow`, `use`, `FIGS`, `team`, `VIS`, `HAS`, `SECTIONS`, `SX`), a section's head and Ops KPIs' page (`folderHead`, `kpiWake`, `ownOf`, `ownBlock`, `ownSummary`, `opsSummary`, `section`, `opsTab`), a tile's blocks drawn from a section (`turn`, `fig`, `row`, `vis`, `far` with a section as source): read calmly |
| `templates/shell/slides.js` | A page of the build laid out as a slide and delivered as a slide's own things (`plKey` to `plPack`, `apSweep`, `AP_KEY`), read whole first |
| `templates/editor/` | The editing screen opened on a page (`E.pg`, `pgEdit`, `pageEditStart`, `pageQuick`, the panes of the kinds `page` and `live`): only `plOpen` led there |
| `templates/canvas/` | The kinds `page` and `live` (`objects.js`, `renderer.js`), `apart.js`; `templates/deckfile.js` where it draws them; a kept record `page-<route>` and a thing of those kinds: read calmly |
| `templates/shell/decks.js`, `archive.js`, `shared.js`, `templates.js`, `bar.js`, `settings.js`, `views.js` | A section's tiles that lead to a page; the presentations "the portal comes with" (`secOrig`, `secAltered`, `secOriginal`, `secHide`, `secLineBack`, `sxBlock`); the keys g then c, p, o; `portal.ops-tab`; `NO_DECK`; `viewable` and the lines of `exploreReg`; "Every block in one file" (`BLOCKS`, `blocksHtml`); the reader's own chargeback upload taken at the start; the wake of `ops-` |
| `templates/shell/documents.js`, `shell/watched.js` (the data build's, agreed) | The chargeback and roster uploads (`useUpload`, `pickUpload`, `cbCard`, `opsOn`, the branches of `pickOther`, `otherCard`, `restoreData` that are not the Budget's); the kind `chargeback` of a watched source |
| `templates/sources.js` (the data build's, agreed) | The names of the pages that leave in `BUILT`, `PAGE`, `NAMED`; the Budget stays |
| `templates/ingest.js` (the data build's, agreed) | The chargeback, roster, plan, change request and ticket readers and `front` (asked of the coordinator: this step or CL9, part 2) |
| `templates/views/lib/kpihost.js` | A company's own blocks and their join to the chargeback lines (`joinOn`, `opsList`, `ownData`, `ownDesc`, `ownSummary`, `opsSums`); the marks read from `cb-data`, `rs-data`, `pl-data` |
| `templates/views/lib/widgets/` | The old pages' names (`kpiWhere`, `kpiLive.pages`), the wakes of `ops-` (`model.js`, `heads.js`), what OL-5 kept of the Organization pages' tiles |
| `templates/views/lib/slide.js`, `present/` | The Organization section in a slide's own script (`SECTION`, `AFTER`, `auto`); a page of the build shown as a slide (`present/pages.js` `apart`, a layout kept for a page; `present/shapes.js` `tilesOf`; `present/deck.js`, `mode.js`), the green Back `#pz-back` (the brief's item 8) |
| `templates/workspace.js`, `brand.js`, `drive.js`, `watch.js`, `viewer.js`, `views/sheet.js` | The sections of the build (`sx-data`), the local keys `portal.apart`, `portal-whole`, `portal-normal`; a company's `ops`; words only elsewhere |
| `templates/styles/portal.css`, `templates/shell.css` | The rules only the scripts that go name (CL2: 553 sure, 118 to prove) |
| `templates/shell/languages.js` | The texts only those pages say, and their patterns (CL2: about 140) |
| `templates/register.json`, `templates/assistant.json`, `functions/api/assist.js`, `functions/api/store.js` | What names an old page or the kinds `page` and `live` |
| `templates/help/manual.json`, `tests/help_steps.json`, `docs/guide/how-to.md` | The entry "Change a tile of Chargeback, Projects or People"; the entries that use Chargeback as their example take the example's dashboard |
| `engine/build/portal.py`, `frontpage.py` | `SECTIONS` and `FOR` without the builders that go; `_started` (the empty forms: no reader left); the front page's `chargeback`, `projects`, `people`, `org`, `none` |

### 1d. The brief's own items
| Item | What |
|---|---|
| 2. The sticker "Per person" | `templates/stickers.js`, its row of the register, its words, its Help line, its checks (`tools/check-stickers.mjs`, the walk's "TD4: stickers"); the other stickers stay |
| 3. A chart of an old page kept on a slide or a dashboard | It says in words that its figures are gone, and the page opens; a check |
| 4. The app's start | `frontpage.py` without `engine/start/leadership.json`, no `sx-data`; the home without `fp-data.chargeback` |
| 5. `npm run check:start` | Its half on uploads of the old kinds goes; an empty start and the example's start stay green |
| 7. The phrase box's example | `templates/editor/phrase.js` (and `templates/phrase.js`): words taken from the dashboard that is open (a measure and a column it has), three languages |
| 8. `#pz-back` | The green Back in a slide's corner: goes; a slide of one's own uses the bar's Back |
| 9. The Budget with no hours | `PORTAL.sources.table`, `NAMED`: a column the block holds no figure for is left out of the list, the count and the page; the template keeps it |

### 1e. Tests, tools, the walk
| What | Where |
|---|---|
| Tests of the pages' code | `tests/test_portal.py` (the tests that read a page's script), `test_sections.py`, `test_start.py`, `test_core_engine.py` and `core_engine_allowed.json` (the entries for the four blocks and the built-in pages), `test_dashreads.py`, `test_split.py`, `test_slice.py`, `test_heads.py`, `test_columns.py`, `test_budgets.py` and others that name a script that goes: each brought to the step, naming it |
| Component checks | `tools/check-sources.mjs`, `check-canvas.mjs`, `check-workspace.mjs`, `check-sendto.mjs`, `check-phrase.mjs`, `check-chead.mjs`, `check-blocks.mjs`, `check-anywhere.mjs`, `check-store.mjs`, `check-stickers.mjs` and others where they look for what goes |
| The walk | The 24 blocks "leaves with the old pages:", the 13 that leave under their own names (`docs/briefs/CL5g-build.md`), the parts under `OLDPG(` of 15 more and `OLDPG` itself, the three that ask in words of their own (EN7 `BUILTIN`, SP2, TH-F); DA3b2, DA3c4a, DA3c4b, DA3c4c brought to the Budget; a new block "CL8: ..." on both pages; `tools/walk-app.json` |
| The start's check | `tools/check-start.js` |
| Measurements | `tools/perf/` where they walk an old page (`budget.js`, `columns-check.js`, `late-check.js`, `still.js`, `calls.js`, `exact-list.js`, `joined-check.js`): brought to the walk's own dashboard where a unit test runs them; the rest with CL9 (the test build) |
| Rules | `.claude/rules/` and `docs/reference/`: `pages`, `kpi`, `editor`, `canvas`, `present`, `checks`, `company`, `build`, `ingest`, `studio`, `viewer`, `everywhere`, `data*` where a line holds only for an old page; each line reworded or removed into `tests/rules/retired.txt` |

### 1f. What stays, and why
| What | Why |
|---|---|
| Every dashboard made from a file (`views/sheet.js`, `kpihost.js` `page`, the whole KPI engine), slides, presentations, the home's documents, folders, pinned and recent, the band | They are what people use; the old pages only shared them |
| The Budget as a data source in every company (`srcBuilt`, `srcOwnLine`, `srcRoutes`, `record({ built })`, `PORTAL.sources.table`, `template`, `pages.template`, `restore`, `choose`, `pick`, `current`, the group "The portal's own", `#data-k-budget` with Upload, Folder, Drive, Restore, Download "As a template") | The owner: its own tile "Budget" |
| The home's blocks of a dashboard's figures (`tfig`, `tchart`, step FX13) | Built for every dashboard made from a file |
| The map's land (`wm-data`, `PORTAL.land`), `PORTAL.flow` | Moved into their own homes by FX6 and CL4 |
| The readers of `engine/ingest/`, the jobs, `data/`, `engine/start/`, `sample/made-up/`, `--test`, `--empty`, a company's `pages` and `ops` in its settings, the skills | Step CL9 (rows A6 to A14) |

## 2. Found hanging on the pages and in neither list of the brief
Each was decided as recommended and built so; the coordinator is told of each in the report.

| What | Decided | Why |
|---|---|---|
| The old readers of `templates/ingest.js` (chargeback, roster, project plan, CHRs, tickets) | They stay, for step CL9 | The brief gives CL9 the readers; `shell/documents.js` now asks only the kinds whose block the page holds (`OTHER`), which is the Budget alone |
| `engine/build/budget.py` | Deleted | No budget is built in: `bg-data` is filled only by a budget a person brings in |
| `engine/build/sections.py` and the build's sections | Deleted; the block `sx-data` stays, written `{}` by the build | The block carries a person's own folders, written by `templates/workspace.js` |
| The weekly report's figures (`engine/report.py`) | It adds up the chargeback totals itself (`front()`, moved from `frontpage.py`) | The report is CL9's to delete; until then it keeps working |
| The engine's built-in measures of the chargeback lines (`MEAS`, `twice` in `views/lib/widgets/model.js`) | They stay, a limit for CL9's group C | Not in the brief's list; the walk's own dashboard reads none of them |
| A company's `ops`, `pages` and words in its settings (`brand.js`, `functions/api/store.js`, `engine/company.py`) | They stay for CL9 | The brief's "Delete both" is CL9's row |
| `slCarry` (`portal.one-place`) | Left for CL9 (C11) | The code that reads what a browser kept before December |
| The editing screen's page mode (`E.pg`) and the canvas kinds `page` and `live` | They leave here | They only served a built-in page laid out as a slide (A3) |
| A person's photo in the picture rule (`KEEPS.face` of `templates/pictures.js`) | Deleted | Only the Leadership page asked for it |
| Download's kind "its data file" (`json`) and the Ops menu "Every block in one file" | Deleted | Only a built-in page had a data file to give |
| `tools/perf/` | The tools a unit test runs are brought to the walk's own dashboard | They walked Chargeback, Projects and People |
| The walk's opening part (before its first block) | Rewritten on the home and the walk's own dashboard | It toured the old pages; what it checked of things that stay is kept |
| `tools/check-start.js` | The half on a company that lists its pages goes with the pages; an old page's address leads home | A page's list means nothing once no page is built in (the setting itself is CL9's) |

What a person still has, and how it is read:

| Kept value | Read how |
|---|---|
| `portal.hidden` (the hidden pages of the build) | Removed as the app starts (`shell/decks.js`); a workspace document's part `hidden` is left unread |
| A place, a shelf entry, a recent entry under `doc-<id>` | Dropped as read by the workspace's pattern of keys (`PLACED`) |
| A section of the build in the kept order, as hidden or as a place | None: only a person's own sections are laid |
| A chart on a slide that reads an old page (`from: "chargeback"`) | The slide opens; the chart is a calm card with its own title and the words "This chart's figures are gone: the page it drew them from is no longer here." (`PORTAL.farNode`, the mark `data-gone`), with no arrow to the page |
| A tile on a dashboard that reads an old page | Dropped as the dashboard is read, by the reader's own rule for a tile of a page that is not there (`foreign()` of `widgets/heads.js`); the dashboard opens with its other tiles |
| A sticker "Per person" on a chart (`sk: ["per"]`) | Its mark is let go by `PORTAL.stickers.keep`, the other stickers stay |
| The kept answers of an old page's blocks | Swept with any key that is no live page (`shell/views.js`) |
| A canvas record under `page-<route>` | Still read by the canvas's cleaner (its things of the kinds `page` and `live` are left out); no screen opens it |
| A saved view's `ops`, a watch under `k-<source>` of a source that left | Left unread |

## 3. Where each thing went
Against main as it stood at the end (8867ffa): 301 files changed, 22,658 lines out and 10,534 in; without `site/`, the documents and the checks,
`templates/` loses 9,135 lines in 111 files and `engine/` 570 in 28. **The page before the first screen**: 6,267.4 KB on that main, 5,768.0 KB here
(499.4 KB less; the ceiling stays 6,430); the page itself 2,303.2 to 2,195.0 KB; 117 script files to 92. On main 04559d2, merged last: 6,275.7 and 5,776.3 KB.

| The list's row | Where it went |
|---|---|
| 1a. Whole files | Deleted: 22 view scripts of `templates/views/`, seven of `views/lib/` (`explore`, `chrkpi`, `projectkpi`, `incidentkpi`, `support`, `edit`, `story`), `styles/leadership.css`, `canvas/apart.js`, 23 builders of `engine/build/` |
| 1b. Script tags, blocks, slices | Out of `templates/shell.html` (33 data blocks before, 11 now: `as`, `bg`, `fp`, `ic`, `ro`, `sl`, `sm`, `sx`, `tp`, `wm`, `yo`); `sx-data` is written `{}` and `fp-data` holds the mark, the logo and the band alone; the engine's script tag is `view-lib-kpi` (it was `view-lib-explore`: the file it was named after is gone); `engine/build/slice.py`, `portal.py` (`SECTIONS`, `FOR`, `_started` out), `frontpage.py` (the sections, the leadership file and the totals out) |
| 1c. `shell/head.js` | The 25 addresses, `organization`, `operational-kpis`, `GONE`, `prune`, `ORDER` and the old styles of `VIEWS` are out; an address nobody knows leads home, as before |
| 1c. `views/home.js` | The sections' figures, pictures, heads and the Ops KPIs' page are out (629 lines); the home draws documents, folders, pinned and recent; the kinds `turn` and `vis` of a tile's block are still read for a block a person kept |
| 1c. `shell/slides.js`, `present/`, `editor/`, `canvas/` | A page laid out as a slide, its pack, the page mode of the editing screen, the kinds `page` and `live`, `#pz-back`, the one-page file (`data-only`) are out; `present/pages.js` loses 280 lines, `present/show.js` 140, `shell/slides.js` 181, `editor/drawing.js` 118 |
| 1c. `shell/decks.js`, `archive.js`, `shared.js`, `templates.js`, `bar.js`, `settings.js`, `views.js` | The presentations "the portal comes with", a section's tiles that led to a page, the keys g then c, p, o, `portal.ops-tab`, "Every block in one file", the reader's own chargeback upload at the start and the wake of `ops-` are out; `portal.hidden` is removed as the app starts |
| 1c. `shell/documents.js`, `shell/watched.js`, `sources.js` (the data build's, agreed) | The chargeback and roster uploads and cards are out; `OTHER` holds the kinds whose block the page has (the Budget); `BUILT = { budget: [] }`, `NAMED = { budget: … }`; a watch's Open leads to the Budget's own page (`wtOpen`, `wtHere`: it led to a page that is gone) |
| 1c. `templates/ingest.js` (the data build's) | Not touched: the old readers stay for CL9 |
| 1c. `views/lib/kpihost.js`, `widgets/` | A company's own blocks and their join (`joinOn`, `opsList`, `ownData`, `ownDesc`, `ownSummary`, `opsSums`), a dashboard head's emblem (`ST.mark`, the head's third parameter) and the old pages' names are out; `figures.js` loses `average`, which only the old blocks asked |
| 1c. `views/lib/slide.js`, `recipes.js` | The Organization section's script and the tests of the kinds `page` and `live` are out |
| 1c. `workspace.js`, `brand.js`, `viewer.js`, `views/sheet.js`, `pictures.js` | No section of the build (`sections.built` is gone); the third token block, the marks read from `cb-data`, `rs-data`, `pl-data` and `KEEPS.face` are out |
| 1c. The stylesheets | 744 rules whole and 28 in part out of `styles/portal.css` and `shell.css` in a first pass (333 names no script, no page and no other rule says any more), then 73 whole and 8 in part in a second (a rule in a width's block that a comment stood before, and 36 names of the old pages that were put together from parts in a file that is gone); the two movements `pz-wait` and `fo-pulse`. Kept on purpose: the rings a company's emblem names in its own file (`docs/company-settings.md`), a formula's colours `r0` to `r3`, and 19 names that were dead on main before this step. `python3 tools/tokens.py --check` passes; the theme writes 35 steps where it wrote 65, since the others were asked only by the old pages' rules |
| 1c. `shell/languages.js` | 260 entries nothing says any more are out, "Per person", and three patterns of a company's own block; two added (the gone chart's words, "For example:"). A word for "Sales" was added for the Help's scene and taken out again: it made a file's column of that name read in French (the walk's block DC2 found it) |
| 1c. `register.json`, `stickers.js` | The sticker `per` and its place in the row `stick`; a preview that named an old page reads "bars of sales by country"; `assistant.json`, `functions/api/assist.js` and `store.js` named no old page |
| 1c. The Help | The entry `org-tile-chart` is out (331 entries); 72 values that used an old page as their example are reworded on a dashboard made from a file; `tests/help_steps.json`, `docs/guide/how-to.md` written from the values |
| 1d. 2 The sticker "Per person" | Out of `stickers.js`, the register, the words, the Help line; five stickers stay; a kept mark is let go (`tools/check-stickers.mjs`, the walk's "TD4") |
| 1d. 3 A chart of an old page | `PORTAL.farNode` (`widgets/model.js`): the calm card and its words in three languages; the walk's block "CL8" holds it on a slide and holds that a dashboard opens without the tile |
| 1d. 4 The app's start | `frontpage.py` reads neither file of `engine/start/`; the home asks nothing of `fp-data.chargeback` |
| 1d. 5 `npm run check:start` | `tools/check-start.js` rewritten (105 lines): the empty start, an old address leads home, the assistant, the made presentation's file |
| 1d. 7 The phrase box | `editor/phrase.js` `phExample`: words from the open dashboard, read back by the box's own reader before it is shown |
| 1d. 8 `#pz-back` | Out, with its style; the bar's Back stays |
| 1d. 9 The Budget with no hours | `PORTAL.sources.table` leaves out a figure column with no number other than nought; the template keeps it (`tools/check-sources.mjs`) |
| 1e. Tests | Each brought to the step, naming it: `test_portal`, `test_start`, `test_sections`, `test_away`, `test_endless`, `test_heads`, `test_rails`, `test_pictures`, `test_slice`, `test_dashreads`, `test_company`, `test_exact`, `test_host`, `test_inplace`, `test_menu`, `test_pagetools`, `test_sec` (three tests of deleted things removed), `test_sendto`, `test_sources`, `test_split`, `test_stickers`, `test_theme`, `test_dsteps`, `test_motion`, `test_deckfile`, `test_budgets`, `test_columns`, `test_core_engine` with its allow-list (the entry `ops-kpi` deleted: it excuses nothing), `names_allowed.json`, `oldnames_allowed.json` |
| 1e. Component checks | `tools/tokens.py`, `check-endless`, `check-bringin`, `check-pictures`, `check-barplan`, `check-stickers`, `check-sendto`, `check-headdraw`, `check-sources`, `check-workspace`, `check-figures`, `check-stack`, `check-split`, `check-late`, `check-canvas`, `check-history`, `check-profile`: each reads the walk's own dashboard or the Budget where it read an old page |
| 1e. Measurements | `tools/perf/` `budget.js`, `columns-check.js`, `late-check.js`, `still.js`, `joined-check.js`, `exact-list.js` and `budgets.json` brought to the walk's own dashboard; `calls.js`, `load.js`, `columns.js` and the spreadsheet path of `lib.js` still walk the test company's pages: CL9 |
| 1e. Rules | 471 lines of the rule files and the references that held only for an old page are reworded or removed, each written into `tests/rules/retired.txt`; the instruction file's table of paths, its line on `check:start` and the area's title "Pages and views" are brought up to date |

## 4. The walk
`tools/check-served.js`: 491 block headers on main (8867ffa), 456 here: 36 blocks of the old pages deleted (the 24 named "leaves with the old pages:" and 12 that
left under their own names), one new. The file loses 2,740 lines. `OLDPG` and `CB_TOP` are gone.
- **New**: `// ---- CL8: the old built-in pages have left the code (step CL8; observation 461)`, on both pages (`tools/walk-app.json`): no old address,
  script, data block, stylesheet, word or sticker is found; an old address leads home; a slide that holds a chart of an old page opens and says the
  words; a dashboard that held a tile of one opens with its other tiles; the phrase box's example is made of the open dashboard's own words and makes a
  block; a slide of one's own kept from a page of before opens with its words and its shape, its chart saying the words; the home, a dashboard, a slide and the
  Budget's page stand beside it; and the wait after a click at the top of a dashboard, with nothing waiting in its downloaded file (part 8).
  12 checks on each page.
- **Rewritten**: the walk's opening (before its first block) on the home and the walk's own dashboard, 30 checks.
- **Brought to the Budget or the walk's own dashboard** (never dropped): "The portal's own sources in the Data Factory" (DA3b2), "The page of a source of
  the portal's own" (DA3c4a), "The file acts stand in the Data Factory alone" (DA3c4b), "The last data controls off the built-in pages" (DA3c4c),
  "Download a data source" (DA4g1), "Your data sources" (U17), CS1, BG1, "Keep my work in my drive", TD4 (five stickers), FR-N, TE2d, SP2, EN7, Observation 460, N8,
  N9, TH-F, the phrase box.
- **Found by walking every block alone, and brought to the step**: the workspace (no section of the build), "your company in Settings" (two
  stylesheets), N5 (Settings without Original pages), N9, the Templates screen and DA3f (a folder and a presentation of the walk's own where the build's
  stood), CS1 (399) and F17 (the walk's own documents), EN11 (nine places for a picture), FX6 (the Footprint page's block gone), SP4 (it plants an
  endless rule of its own: no rule of a dashboard's stylesheet has one any more).
- **Two faults of the app the walk found, mended in the app**: in a downloaded file a chart whose page the file leaves out said the words of a page
  that is gone (OL-3c; `PORTAL.farNode` now says them in the app alone); a column named Sales read "Ventes" in French (DC2; the word taken out).
- **A line main lost** (#944): `const SHUT` of the block "The portal's own sources in the Data Factory", so the block stopped on main; given back here.

## 5. The checks run
All on this machine (Linux, four cores), each walk block alone with `tools/check-block.js`.

| Check | Where | Result |
|---|---|---|
| The whole unit suite, once, three copies side by side | commit 82a767e (main 8867ffa merged) | 726 tests, all pass, 1 skipped (12 + 350 + 364). The run before it, on the merge of main 4a66bb9: 720 tests, 2 failed (`tests.test_endless`: the count of endless animations; `tests.test_theme`: the count of steps), both brought to the step |
| A fresh build equals the committed `site/` | the final head | passes (`tests.test_portal`, in the suite) |
| `python3 tools/tokens.py --check` | the final head | exit 0 |
| `node --check tools/check-served.js`; the headers against main | the final head | passes; 456 = 491 - 36 + 1 |
| `tests.test_rules`, `tests.test_core_engine` | in the suite | pass |
| `node tools/check-split.mjs` | the merge of main 4a66bb9 | 13 checks, all passed |
| `npm run check:start` | the merge of main 4a66bb9 | 10 checks, all passed |
| Every `tools/check-*.mjs` a test runs | in the suite | pass |
| The walk, every block alone, `.test/index.html` | commit 3005d2d (main 4804601 merged) | 442 blocks: 419 passed; 13 were this step's and are mended (part 4); 9 fail the same on main (below); 1 passed alone on a second run, here and on main ("The right panel tidied") |
| The app page's list, every block alone, `site/index.html` | commit 7ecd0d9 (main e94dd9a merged) | 206 blocks: 201 passed; 5 fail the same on main |
| After the merge of main 4a66bb9: the blocks brought to the step, those the merge met, main's new ones | `.test/index.html`, commit 3529a5a | 61 blocks: 59 passed; 1 was main's lost line, given back and passing; 1 fails the same on main (DA3a) |
| The same on the app's page (CL8, SP1 to SP5, the example, FX12, FX20, FX21, FX22, the phrase box) | `site/index.html`, commit 0341dde | 13 blocks, all passed |
| After the merge of main 8867ffa: CL8, SF1, TE4a, PV5, QB2, FV1, FX21, FX12, the phrase box and the blocks that download a file | `.test/index.html` 18 blocks, `site/index.html` 6, commit 82a767e | all passed but main's new block SF1 on both: it asked for the helper `OLDPG`, which left with the old pages' blocks; brought to the step, it passes on both |
| After the merge of main 04559d2: CL8 on both pages, SF1 and XH1 on `.test/index.html`; ten test modules (120 tests) and `tools/check-workspace.mjs` | commit 74972ec | all passed |
| The whole unit suite once more, after the merge of main ee1da9e (HO1, FX23 to FX25) | commit fce0a81 | 728 tests, all pass, 1 skipped (12 + 350 + 366) |
| The same merge: CL8, HO1, FX23, FX24, FX25, SF1, FX21, FX13, the home's blocks (N8, N9, CS1), the workspace, the Templates screen and those brought to the Budget | `.test/index.html` 22 blocks, `site/index.html` 7, commit fce0a81 | all passed |
| After the last merge (main b2bf1c6: FV2, SV1; no conflict outside `site/`): nine test modules (76 tests); CL8 on both pages, FV2, SV1 and "The portal's own sources in the Data Factory" on `.test/index.html` | the final head | all passed; headers 462 = main's 497 - 36 + 1 |
| The walk's opening | `.test/index.html`, commit 0341dde | 30 checks, passed |
| Screens looked at: the home, a dashboard, a slide, the show, Data sources, the Budget's page, in light, dark and at 390 | `.test/index.html` | the dashboard, the slide and the phone's home the same pixel for pixel as on main (e94dd9a); the home, Data sources and the Budget's page differ only where the old pages stood; again the same after each pass over the styles |

**Fail the same on main, each alone, not this step's**: "the front page's band", "The editing screen's frame", DT5, FX19, "One panel layout for the whole app"
(N3), "Scatter and bubble on a dashboard" (SB), NF5 (12), FX2, DK1, "A data source's own page" (DA3a).
**Not run**: the full walk as one run (a worker never); the walk on the published link; the checks on three systems (GitHub Actions, started by hand);
`tools/perf/` by hand beyond what the unit tests run; the load test.

## 6. Limits, and what is left for others
- **For step CL9** (as its brief says, or found here): the old readers of `templates/ingest.js` and `KINDS` there, `engine/ingest/`, `engine/start/`, `data/`,
  the weekly report, a company's `pages`, `ops` and words, `slCarry`; the engine's built-in measures of the chargeback lines (`MEAS`, `twice`, the labels
  "Amount", "Hours", "Resources" in `SEGICON`); the standard tile's forms (`STD`, `as`, `stdForms`, `.wg-chartb`: no page makes one any more);
  `LIVE.pages`, always empty now; `tools/perf/calls.js`, `load.js`, `columns.js` and the spreadsheet path of `lib.js`; the local keys `portal-normal`,
  `portal-whole`, `portal.apart`; `E.wide`, `pg: 1`, `LIMITS.pobjs` and the cleaner's reading of a record under `page-<route>`.
- **In the data build's files, beyond the agreed names** (told to the coordinator): `shell/documents.js` (`srcPlaces`, `OTHER`), `sources.js` (item 9),
  `shell/watched.js` (`wtOpen`, `wtHere`: a watch's Open led to a page that is gone). Not touched: `views/data.js` (its branch `rec.own`).
  `docs/handoff-data.md` and `docs/plan-data.md` still say `view-lib-explore`.
- **Observation 485** (the Budget out of the app, held by the owner) was captured while this step ran: what the brief asked of the Budget (point 9, the
  four blocks brought to it) was built before it; nothing more is built on the Budget here.
- **Main's SF1** (a file cut to its own pages) came in with the last merge: its table still knows a file "of one page alone" (`only` in
  `templates/filecut.js`) and the build's sections (`sections`); nothing asks for the first any more, and `sx-data` holds a person's folders alone.
- **Main's block PV1** assigns `at` without declaring it: alone it runs; in one whole run on main it meets the opening's `const at`.
- 19 names in the stylesheets that no script said on main before this step stay (`docs-chip`, `docs-folders`, `sx-on`, `dk-ch`, `dk-fig`, `pl-steps`,
  `hs-i`, `br-t`, `panels`, and five that a company's emblem brings itself): not this step's.

## 7. The coordinator's conditions (its messages of 18:13, 19:00 and 22:10 UTC reached this session only after the report)
- **The canvas kinds `page` and `live` (condition a: nothing makes one on a slide of one's own)**. By the code of main e3860f1a: the canvas's one
  cleaner kept a thing of either kind only where it was handed the page's route (`one(o, where, page)`: `if (!page) return null`), and `slidesOf` handed
  a route only for a record under `page-<route>`, never for a slide (`objs(s.objs, "slide", pm ? pm[1] : "", wide)`). So no slide of one's own could hold
  one, whatever made it: New slide, Send to a slide, a tile or a dashboard put on a slide, paste, a deck brought in, Duplicate and a template all write
  through that cleaner. Their only makers were `plOpen`, `plDeliver` and the editing screen's page mode (`E.pg`), reached from a built-in page's pencil
  alone; a presented or downloaded dashboard goes through `dashOn` and `_cvSteps`, never through them. In the browser: the walk's block "CL8" reads
  `PORTAL.canvas.KINDS` (neither kind) and `PORTAL.canvas.apart` (gone) on both pages.
- **Condition b: a slide that holds such a thing is not emptied in silence**. No document of main can hold one on a slide of one's own (above). The
  block "CL8" still gives a browser such a slide (its mark `pg`, words, a shape, a chart of the page "vision", a live piece and a live block) and the
  layout kept under `page-vision`: the slide opens, its words and its shape stay, its chart says "This chart's figures are gone: the page it drew them
  from is no longer here." under its own name; the layout has no address and is left unread.
- **A company's settings that still name `pages` or `ops`** build without a fault and open on the home: `tests/test_company.py`,
  `test_settings_that_still_name_pages_and_blocks_build`; built by hand with `--company` and `--company --empty` and opened in a browser, no page error.
  The build says nothing of them: it has no page to leave out.
- **For step CL9: what nothing calls any more in `templates/ingest.js`** (no file of `templates/` but itself names them): of `PORTAL.ingest`, the
  chargeback's own members `read` (with `load`, `build`, `NEED`, `FIELDS`, `CB_TEMPLATE`), `need`, `name`, `what`, `front`, `add` (`addChargeback`),
  `adds`, `template`, `file`, `sheet`; of `KINDS`, the kinds `inc`, `team`, `plan` and `chr` (their readers `incRead`, `teamRead`, `planRead`, `chrRead`,
  their `…Pack` and `…Unpack`, `I_FIELDS`, `T_FIELDS`, `L_FIELDS`, `C_FIELDS`) and a company's own block's file (`KINDS["ob-" + id]`, with the words of
  its join). `shell/documents.js` asks only the kinds whose block the page holds (`OTHER`), which is `budget`. Their twins: `engine/ingest/`,
  `tests/messy.py`, `tools/check-parts.mjs`.
- **For step BU1: what holds only the Budget**. What this step changed of it, before the word to stop reached it: `engine/build/budget.py` is out and
  `bg-data` is filled by a budget brought in; `BUILT = { budget: [] }` and `NAMED` of `sources.js`; point 9 in `PORTAL.sources.table` (an empty figure
  column left out); `OTHER` of `shell/documents.js`; `wtOpen`, `wtHere` and `wtKind` of `shell/watched.js` (a watch opens the Budget's own page). In the
  code it stands as on main otherwise: `srcBuilt`, `srcOwnLine`, `srcRoutes`, `record({ built })`, `PORTAL.sources.table` and `template`, the page
  `#data-k-budget`, the block `bg-data`, the kind `budget` and `budgetMeet` of `templates/ingest.js`. Walk blocks that hold it alone or mostly: "The
  portal's own sources in the Data Factory" (DA3b2), "The page of a source of the portal's own" (DA3c4a), "The file acts stand in the Data Factory
  alone" (DA3c4b), "The last data controls off the built-in pages; a template for the portal's own sources" (DA3c4c), "Your data sources" (U17, its part
  on the portal's own), BG1, "matching the columns of a budget file by hand", "a budget: its file recognised, a KPI set against it", "A budget file
  keeps its own columns as groupings" (FD2), "The map, the budget and the what-if on a dashboard made from a file" (FD1), "A file's dashboard downloaded
  keeps its budget marks and sliders" (FD3), "A budget where more is better" (NF5), FX2, the check "the Budget is the one source of the portal's own"
  of the block "CL8", and single lines of "reading in parts", FX3, CS1 (Upload, Folder and Drive), DH1, TE2d and "Download a data source". Checks:
  `tools/check-sources.mjs` (the Budget alone; the checks "CL8: the Budget with no hours"), `tools/check-budget.mjs`, `tests/test_sources.py`,
  `tests/test_budget_own.py`.

## 8. The wait after a click at the top, and the ceilings measured on one dashboard (the coordinator's answer of 24 December, ~00:35 UTC)
- **A dashboard made from a file waits as the built-in pages did** (decision 5743, rewritten). `drawNow` of `templates/views/lib/kpihost.js` takes the page
  shown away before the board is drawn again, so the engine found no grid to measure and drew every tile at once. The holder now says where the tiles
  stand first (`K.board.stood`; the engine's `lateStood` keeps their places and how far the page is scrolled, read once by the board drawn next): the
  tiles in view are drawn in the click's own task, those that stood wholly below the fold a moment later, each at the height it stood. Nothing else
  changes: the editing screen, a show, a print and a downloaded file draw every tile at once, by the engine's own rule (`lateFrom`).
- **The checks that fail without it**: the walk's block "CL8" (a month's column clicked at the top of the walk's dashboard: 4 tiles wait at the heights
  they stood, 6 stand at once, then all 10; the same dashboard as a downloaded file: nothing waits), run with the call taken out: it fails;
  `tools/perf/late-check.js` holds again that a tile waits after the click (107 readings compared drawn late against at once, none differs; 4 waited)
  and fails without it; `tests/test_budgets.py` holds `tileNow` under `tileDraw` again.
- **`tileNow` is 6 and 8, not 5**: the ceiling 5 was Chargeback's (4 of its 8 tiles). On the walk's dashboard 6 of 10 tiles stand within the fold at the
  first click (two begin 100 pixels under a window of 900, inside the 200 the engine draws ahead) and 8 at the second (filtered, the tiles are shorter).
  The same dashboard on main draws 10 both times. A call for the coordinator: 6 and 8 as measured (recommended: lower than main on the same
  dashboard), or the walk's dashboard or the window of the measurement changed until 5 fits.
- **Both columns** (the new steps of `tools/perf/budget.js` run once against main b2bf1c6's test page with the walk's dashboard, and here): every ceiling
  this step changed, with what is measured on both.

| Step | Count | Ceiling on main | Ceiling here | Measured on main, the walk's dashboard | Measured here |
|---|---|---|---|---|---|
| `dash.addBlock` | `called` | 3,300,000 | 3,650,000 | 3,493,899 | 3,497,479 |
| `dash.addBlock` | `cube0` | 16 | 26 | 19 | 19 |
| `dash.addBlock` | `made` | 6 | 22 | 11 | 11 |
| `dash.addBlock` | `sums` | 16 | 26 | 19 | 19 |
| `dash.blockUndo` | `called` | 1,250,000 | 1,410,000 | 1,349,662 | 1,341,859 |
| `dash.filter` | `called` | 750,000 | 220,000 | 57,972 | 53,663 |
| `dash.filterTop` | `called` | 560,000 | 180,000 | 54,090 | 49,800 |
| `dash.filterTop` | `tileDraw` | 8 | 10 | 10 | 10 |
| `dash.filterTop` | `tileNow` | 5 | 6 | 10 | 6 |
| `dash.open` | `called` | 4,500,000 | 3,000,000 | 553,828 | 544,970 |
| `dash.open` | `cube0` | 35 | 52 | 44 | 44 |
| `dash.open` | `strKB` | 1,600 | 3,800 | 3,391 | 3,374 |
| `dash.open` | `sums` | 35 | 52 | 44 | 44 |
| `dash.unfilterTop` | `called` | 100,000 | 83,000 | 47,283 | 43,030 |
| `dash.unfilterTop` | `cube0` | 10 | 0 | 0 | 0 |
| `dash.unfilterTop` | `sums` | 10 | 0 | 0 | 0 |
| `dash.unfilterTop` | `tileDraw` | 8 | 10 | 10 | 10 |
| `dash.unfilterTop` | `tileNow` | 5 | 8 | 10 | 8 |
| `data.list` | `readKB` | 100 | 138 | 109 | 109 |
| `slide.addBlock` | `called` | 16,000,000 | 10,300,000 | 1,896,760 | 1,332,198 |
| `slide.addBlock` | `cube` | 45 | 34 | 34 | 25 |
| `slide.addBlock` | `drawOver` | 6 | 5 | 5 | 4 |
| `slide.addBlock` | `made` | 25 | 14 | 18 | 10 |
| `slide.addBlock` | `readKB` | 60 | 112 | 71 | 68 |
| `slide.addBlock` | `strKB` | 7,000 | 4,300 | 3,260 | 1,968 |

  No count is higher here than on main but `called` of `dash.addBlock` (3,497,479 against 3,493,899): two runs of the same code here gave 3,516,799
  and 3,497,479, so that is the run's own spread. On main the block added to a slide reads Chargeback (the first page its test page offers), here the
  walk's source: so `slide.addBlock` differs, and the three steps after it that move that block (`slide.blockNudge`, `slide.blockUndo`,
  `slide.pickBack`: `called` 319,950, 315,478 and 285,555 here against 254,690, 250,621 and 221,343; `strKB` 247 and 183 against 235 and 175) measure
  another block; their ceilings are main's, unchanged. Both runs name the same page error, `b.list.forEach is not a function`: it is main's.
- **Run for it**: `tests.test_budgets` and `tests.test_columns` (12 tests, pass); nine more modules (109 tests, pass); the block "CL8" on both pages (12
  checks); 19 neighbours on `.test/index.html`, each alone, all pass: SP1, SP2, SP3, SP5, FX12, FX13, FX21, FX23, "440", "Ideas offered without
  annoying" (where plan step PF12's first try lost a previewed idea's drawing), "Living blocks on dashboards", "A dashboard's tile follows a controller by
  itself", the filters', the tabs', the tiles' and the languages' blocks. The whole unit suite was not run again for it: the coordinator runs it on
  the joined head.

## 9. Main taken in once more (aa78b48: NW1, MS1a, DN1, SV1), 24 December, ~02:30 UTC

Fourteen files met. What each side had, and what stands now:

- `templates/canvas/renderer.js`: NW1 draws a slide's live charts in a small drawing inside `blocks()`, the function that also filled the kinds `page`
  and `live`, which this step took out. Now `charts()`: NW1's part alone, called where `blocks()` was (after the drawing is placed and again when the icons
  are read).
- `templates/editor/ends.js`, `screen.js`: NW1 took Save as out (`saveAsOn`, `dashActs`); this step took out "As the page was". The top line of a slide
  holds Duplicate and Remove, a dashboard's none.
- `templates/shell/watched.js` (the data build's): MS1a opens a source at its first tab (`tbWhere`, `tbAt`) and kept the built-in kinds' way through
  `srcGo(SRCS.pages(k)[0])` and `PORTAL.kpiWhere`, which left with the pages. Now: a source of the portal's own opens its own page (`SRCS.route`), any
  other where MS1a says. Told to the coordinator.
- `templates/shell/views.js`, `settings.js`: SF1's `figuresOf` and the wait for the rows (`pgFirst`) taken whole; `portalHtml(set, meta)` keeps this
  step's shape (no `only`).
- `templates/shell/shared.js`: NW1's `fromTemplate`, without `rename: docRename` (a built-in page's rename, gone here).
- `templates/workspace.js`: this step's `PLACED` (no `doc-<id>`), with NW1's `portal.saveas-said` in `LOCAL`.
- `templates/shell/languages.js`: NW1's lines whole, without "Where we work" (a word of the old pages, read by nothing).
- `engine/build/slice.py`: MS1a's `sheettabs.js` in, `views/lib/explore.js` stays out.
- `tools/check-served.js`: NW1's block "Save as left the app" where "a slide kept as a layout" stood; the Executive summary's block stays out. Headers:
  465 (main 500, less the 36 that left, plus "CL8").
- `.claude/rules/everywhere.md`, `docs/reference/editor.md`, `docs/workspace-contract.md`: this step's text, with NW1's words on Save as, `layouts` and
  `templates`.

No name this step took out of `templates/` is read again by what main brought (every identifier of main b2bf1c6 that this step's head no longer
held, looked for in the joined tree: none but a word of a sentence).

- **Run on the joined tree**: a fresh build equals `site/`; `tokens.py --check` 0; the lint of every joined script: 3 names undeclared, the same three as
  on main; `node --check tools/check-served.js`; `check-split` passes; 26 unit modules (211 tests, pass): `test_rules`, `test_core_engine`,
  `test_portal`, `test_walk`, `test_names`, `test_oldnames`, `test_adr`, `test_inplace`, `test_menu`, `test_panel_rows`, `test_grid`, `test_srctabs`,
  `test_filecut`, `test_sources`, `test_company`, `test_split`, `test_help`, `test_register`, `test_gallery`, `test_ledger`, `test_parts_names`,
  `test_chooser`, `test_canvas`, `test_bringin`, `test_theme`, `test_endless`; `test_points` (8 tests, pass); walk blocks, each alone, all pass: on `.test/index.html` "CL8" (12
  checks), "Save as left the app", "templates: a presentation from one", "Bring your own template on the New screen", "The New screen for a
  presentation", "NW1: the New screen", "SF1b", "MS1a", "SF1", "A source watches a folder", "Choose from my drive", DA3b2, DA3c2, DA3c4a, DA3c4b,
  DA3c4c, "HO1"; on `site/index.html` "CL8", "NW1: the New screen", "MS1a", "Save as left the app".
- **The size before the first screen**: 6,357.4 KB on main aa78b48, 5,858.4 KB here (499.0 KB less; the ceiling 6,430).
- **Not run on the joined tree**: the whole unit suite, `tests.test_budgets`, the whole walk.

### 9b. And once more (2f9dbbf: SF2 with FX28), ~03:10 UTC

Three files met: `templates/shell/settings.js` (this step's one line of "This page as HTML", with SF2's `extra: vx`), `templates/shell/views.js` (SF2's
`notes` in what a file is cut by and its cut of a dashboard's page, `PORTAL.filecut.page`, in `viewSpec`; "every block of Ops KPIs in one file",
`blocksHtml`, stays out) and `templates/workspace.js` (SF2's `portal.file-notes` in `LOCAL`). **A neighbour's check brought to the step**:
`tools/check-filecut.mjs` counted two writers of a dashboard's page that ask the cut; the second was `blocksWrite`, so it counts one and says so, and
`docs/reference/viewer.md` names the one writer. Headers of the walk: 467 (main 502).

- **Run**: a fresh build equals `site/`; `tokens.py --check` 0; the lint: the same three names as main; 13 unit modules (137 tests, pass after the
  check above was brought to the step: `test_rules`, `test_core_engine`, `test_portal`, `test_walk`, `test_names`, `test_oldnames`, `test_filecut`,
  `test_help`, `test_split`, `test_fileplay`, `test_company`, `test_adr`, `test_points`); walk blocks, each alone, all pass: on `.test/index.html`
  "CL8" (12 checks), "SF2", "FX28", "SF1", "SF1b" and nine blocks of downloaded files and notes ("filters apply to the whole page and to what is
  downloaded", "a downloaded HTML presentation", "presenting: notes for the speaker", "every form of a KPI in a dashboard's downloaded file", U11's,
  FD3's, DF1's, DT4's, TH-F's); on `site/index.html` "CL8", "SF2", "FX28".
- **The size before the first screen**: 6,362.5 KB on main 2f9dbbf, 5,863.5 KB here (499.0 KB less).

### 9c. And 55cd3d6 (the data build's formula columns), ~03:20 UTC
No file of `templates/` met, only `site/`, built again. A fresh build equals `site/`; the lint as main; `tokens.py --check` 0; headers 467 (main 502);
`test_portal` and `test_walk` (36 tests, pass); the block "CL8" on both pages (12 checks each).

### 9d. And a18de73 (the data build's AC1: one window to add a chart), ~03:50 UTC
Five files met. `templates/views/lib/widgets/model.js`: AC1's `farPages(still)` and `farWhere` (a data source by itself opens its own page), without the
portal's own pages of figures and `PORTAL.kpiWhere`, which left here. `templates/shell/languages.js`: AC1's lines, with this step's words for a chart
whose figures are gone. `templates/helpview.js`: AC1's row "Data source", with the example's own words ("Sales", "Country"). `.claude/rules/canvas.md`:
AC1's line, without the page of the portal in the editing screen and the Organization page. `tools/check-served.js`: the five blocks of the old pages
stay out, AC1's block stands before "CL8", N14's check is AC1's (its picture keeps the name without an old page's). Headers: 468 (main 503).

- **Run**: a fresh build equals `site/`; `tokens.py --check` 0; the lint: no finding main does not have; walk blocks, each alone, all pass: on
  `.test/index.html` "CL8" (12 checks), "AC1" (34), N14's, "a new chart's window is a format pane", "A chart on a slide: full options", "Charts on a
  slide stay live", "AM1", "EN7", "FX20"; on `site/index.html` "CL8" and "AC1".
  Fourteen unit modules (130 tests, pass): `test_rules`, `test_core_engine`, `test_portal`, `test_walk`, `test_names`, `test_oldnames`, `test_help`,
  `test_optrows`, `test_away`, `test_win`, `test_bringin`, `test_register`, `test_adr`, `test_points`.
- **The size before the first screen**: 6,369.1 KB on main a18de73, 5,870.0 KB here (499.1 KB less).

### 9e. FX26's head joined here (origin/claude/s17-FX26 at d68cf447), on the coordinator's word, ~04:40 UTC
FX26 was built on this step's 3014b35, so only its own lines were new; six files met what main brought since:

- `templates/editor/drawing.js`: FX26 gave the cards of "One of its columns" the person's own words (`words`); AC1 took that row out of the window, so
  the line has no place left. AC1's window as it is.
- `templates/shell/documents.js`: FX26's `pgFirst` (the message goes as the rows are in), AC1's `PG_LISTS` (no Chart chip in it).
- `templates/shell/languages.js`: SF2's line and FX26's (`"own"`), both.
- `templates/views/data.js` (the data build's): FX26's one line, `PORTAL.kpiHost.ownData(wrap, d)`, before the grid is put in; MS1a's `tabsHost` after it.
- `templates/views/lib/widgets/svpanel.js`: FX26's words on "Save what shows", without `end(shut)`, which NW1 took out.
- `docs/adr/index.md`: both rows.

**Two things the join itself needed**, both where FX26 meets AC1:
- FX26's walk block pressed the card "A new chart", which AC1 made the window's second way. The block's one line is brought to AC1: Create a chart,
  then its data source, the dashboard's own.
- **A fault the block then found**: AC1's new note under the charts ("Overview · 7 charts and figures") put the dashboard's name into the other
  language ("Vue d'ensemble"). A group of the chooser may now say whose name stands in its note (`named()`, `templates/chooser.js` `noted`), marked by
  FX26's one rule (`PORTAL.shell.lang.named`); AC1's group says it (`templates/editor/drawing.js`). FX26's block fails without it, in French and Spanish.

- **Run**: a fresh build equals `site/`; `tokens.py --check` 0; the lint: no finding main does not have; headers 469 (main 503, less 36, plus "CL8"
  and "FX26"); walk blocks, each alone, all pass, on `.test/index.html` and on `site/index.html`: "FX26" (23 checks), "CL8" (12), "AC1" (34), "HO1";
  on `.test/index.html` also "SF2", "SF1", "NW1: the New screen". Unit modules, all pass: 13 before the mend (135 tests: `test_rules`, `test_core_engine`,
  `test_portal`, `test_walk`, `test_names`, `test_oldnames`, `test_help`, `test_optrows`, `test_menu`, `test_adr`, `test_split`, `test_filecut`,
  `test_points`), and after it `test_chooser`, `test_portal`, `test_names`, `test_rules`, `test_walk` (46 tests), `test_core_engine`, `test_oldnames`.
- **The size before the first screen**: 5,877.4 KB (main a18de73: 6,369.1 KB; 491.7 KB less with FX26 in).
- **Not run**: the whole unit suite, `tests.test_budgets`, the whole walk.

### 9f. And 68aa9e7 (the data build's PT1a: the pivot's first part), ~05:00 UTC
One file met, `tools/check-served.js`: PT1a's block stood before two blocks that leave with the old pages; its block alone is kept. Headers: 470
(main 504, less 36, plus "CL8" and "FX26"). `tools/perf/budgets.json` joined by itself: `tileNow` 6 and 8 stand, PT1a's steps beside them.

- **Run**: a fresh build equals `site/`; `tokens.py --check` 0; the lint: no finding main does not have; walk blocks, each alone, all pass on both
  pages: "PT1a" (29 checks), "CL8" (12), "FX26" (23). Nine unit modules (111 tests, pass): `test_pivot`, `test_portal`, `test_walk`, `test_names`,
  `test_rules`, `test_core_engine`, `test_oldnames`, `test_split`, `test_ledger`.
- **The size before the first screen**: 6,392.9 KB on main 68aa9e7, 5,901.3 KB here (491.6 KB less; the ceiling 6,430).
- **Not run**: the whole unit suite, the whole walk; `tests.test_budgets` runs beside the coordinator's whole check, its result told to it.
