# The cleanup's list (step CL2): what would be deleted, for the owner's word

Worker of section 17's coordinator (`session_01Axkzwa9QKeJzBVSHkBQuX4`), branch `claude/s17-CL2` from `origin/main` (b76bc55), 22 December 2026.
Decisions 5440 to 5444 (the end of this document). **The real figures (B2, eleven pictures of B1, sixteen of B5, the lines of 2a) were deleted by
step CL3 on 22 December 2026 (decision 5470); what is named here stands in git history.** **Nothing is deleted by this step**: no code, style, check, data or page was changed.
The cleanup runs later, after design themes (DT5) and the EN steps, on the owner's word to each group. The line numbers are of b76bc55 and
will have moved by then: each step finds its lines again by the names given here.

The owner (observation 461): "Delete that old code. I don't want any such code. That should be part of the code cleanup. What stays in the
application codebase is what will be used. Remove everything related to the organization features and [the first company] example."

## 1. In plain words, for the owner

**Three groups would go.**

| Group | What it is | How big | What you would see change |
|---|---|---|---|
| **A. The old built-in pages** | Chargeback, Projects, People, Ops KPIs with its four blocks, the 21 Organization pages, their readers, their data, the jobs that feed them, and what is left of the first company's example | 126 whole files, about 13,000 lines, 1.4 MB; about 1,300 lines inside files that stay; about 670 style rules. With the made-up test company: 136 files, 5.0 MB | In the app: almost nothing (below). In a build for one company: all 25 pages |
| **B. Papers and pictures nobody reads** | Screenshots left in the repository's first folder, notes of finished steps, old pictures of the editor's first design | 41 files, 3.8 MB, sure; 40 more, 6.2 MB, on your word; 31 later, 0.3 MB | Nothing |
| **C. Small leftovers in the code** | 14 functions, 44 values, 52 style rules, 69 texts, two buttons that never show | About 25 KB | Nothing |

Together 15 MB of the repository's 102 MB. The app itself would be about 0.4 MB lighter of its 10.4 MB, so about 4%: the old pages' code
goes to every browser today although nobody can open one of them.

**What you would see differently in the app you use**
- Home, Dashboards, Presentations, Data Factory, Settings and every menu: the same. The app has shown no built-in page since step NV1.
- **Help**: one entry goes ("Change a tile of Chargeback, Projects or People"); about eight others use Chargeback as their example and would
  use Brenvo instead.
- **Settings**: the row "Earlier months" could never appear again (it does not show today: there is no saved month).
- **A build for one company** (the repository holds only two made-up ones, for the tests; tell us if a real one is in use): it keeps its name, colours, logo, foot, address and sign-in, and starts empty like
  the app. Its settings no longer list pages.

**What stays**: Brenvo, everything in it and its files; your own dashboards, presentations, data sources, themes and templates; every chart,
filter, tab and download; the Budget in the Data Factory with "Set against: The budget"; bringing in any file; the world map.

**Three things to know before you decide**
1. **Real figures of the first company are still in the repository** (it is private). Step NV1 took its data out of the app, but 11 of the 16
   pictures in the first folder and 12 in `docs/house-audit/` were taken on its data: they show its real totals, project names and
   organization figures. One note (`docs/briefs/PF9-build.md`) names its projects with amounts, and one Help example quotes its yearly total. This
   document does not repeat any of them. I recommend these go first, before the rest. The git history would still hold them.
2. **The checks lean on the old pages.** Of the walk's 361 blocks, 223 open an old page or read its data, and 193 of those check something
   you keep (filters, charts, steps, downloads). They must move to a dashboard made from a file first, or those capabilities lose their
   checks. This is the largest part of the work, larger than the deleting.
3. **A fault found on the way, not mended here: maps do not draw in the app.** A map chart says "The map is not part of this file, so this
   KPI cannot be drawn here", also in Brenvo's Sales and How to dashboards. The outline of the world is handed to the app by the old
   Footprint page, which the app no longer lists. It should be mended now, not in the cleanup.

## 2. Group A: observation 461, the built-in pages, the organization features, the first company's example

### 2a. What "the first company's example" is today
- **Gone since NV1**: its data, its workbook and presentation, its emblem and its leaders' photographs. The example everyone gets is Brenvo.
- **Left, its real figures**: `b71-home.png`, the six `ip-*.png`, `tab-cb-*.png` and `tab-dash-*.png` in the first folder (the other five beside them
  show only settings and menus, `labels.svg` only shapes); the 12 pictures of `docs/house-audit/ht2/`; `docs/briefs/PF9-build.md` lines 30 to 61; the example of the Help entry
  `live-figure` (`templates/help/manual.json`, three languages, and `docs/guide/how-to.md` line 1010). How known: their total is the one
  PF9 measured before NV1 and not the test company's (`data/chargeback.json`: 9,908 lines).
- **Left, its look**: the 27 mock pictures of `docs/history/build-editor/mock/` wear its colour, its product's short name and its mark (question 6).
- **Left, its shape**: the pages, the readers and the column names were made for its files (its words for a person's ID, a project's ID and a
  company code stand in `engine/ingest/`, `inbox/`, `templates/ingest.js`). They go with the pages; one stays unless changed by hand: the
  general reader knows two of its words for an ID column (`A_NAMING`, `templates/ingest.js`), harmless.
- **Left, its name**: only where `tests/oldnames_allowed.json` allows it: the records (the owner's words, plans, briefs), the host's names
  (the store's binding, the web address), and the reader of what older browsers kept.
- **Unsure**: whether the records (`docs/observations.md`, `docs/handoff.md`, `docs/plan-editor.md`) quote other real figures or names of
  people. I searched for the known totals and project names only; nobody can search for a name they do not know.
- **Never touched**: the git history, the branches, the private repository with the real data.

### 2b. What must stay by decision 4896 ("Do not delete Norvelo data")
- Norvelo is Brenvo since NV1: `sample/brenvo/` (62 files), `site/example/`, `tools/make-fictional.py`, `tools/make-example.py`,
  `tools/check-fictional.mjs`; the branch `claude/fictional-data`.
- The papers that name it or were held until after section 19: `FD1.md`, `FD1-finish.md`, `FD2.md`, `FD3.md`, `NF1.md` to `NF4.md`,
  `NF5-build.md`, `SB.md`, `CT1-build.md`, `OL-0-build.md`, `OL-2-build.md`, `BX4-handoff.md`, `BX5-handoff.md`, `NV1-build.md`,
  `docs/briefs/fd1/`, the skill `swap-in-data`.
- **One clash**: 4896 says "all of `sample/`", so it also covers `sample/made-up/`, the made-up **test** company Orveno, which is neither
  Norvelo nor Brenvo. After the pages go, nothing reads it (question 3).

### 2c. Whole files

| # | What | Files | Lines | Bytes | Who still uses it | First |
|---|---|---|---|---|---|---|
| A1 | The Organization pages: `templates/views/` `americas`, `benchmark` (also Maturity), `capabilities`, `catalogue`, `coverage`, `delivery`, `evolution`, `executive`, `finance`, `footprint`, `governance`, `impact`, `leadership`, `operations`, `overview`, `peoplestory`, `raci` (also Inside the company), `sla`, `vision`; `lib/edit.js`, `lib/story.js`; `styles/leadership.css` | 22 | 2,675 | 209,729 | Each other only: no other script names `PORTAL.editable`, `PORTAL.story`, `PORTAL.edits`, `PORTAL.detailTabs` | The walk (2e); the map's land (2d) |
| A2 | The figure pages: `chargeback`, `projects`, `people`; `lib/explore.js`, `lib/chrkpi.js`, `lib/projectkpi.js`, `lib/incidentkpi.js`, `lib/support.js` | 8 | 2,248 | 233,925 | **`PORTAL.flow` (`explore.js` lines 12 to 27) draws the engine's lines** (`widgets/forms.js` 271, 272, 645, 646): it moves first. The rest: `home.js`, `kpihost.js` 1062 to 1065, `shell/settings.js` 554, 581, `shell/views.js` 754, 769 | Move `PORTAL.flow` into the engine |
| A3 | A page read into slides: `templates/canvas/apart.js` | 1 | 383 | 38,694 | One caller, `present/pages.js` 512, itself asked by `shell/slides.js` 925 for a page of a built-in section only | With A1; **unsure** until read whole in the step |
| A4 | The Organization pages' builders in `engine/build/` | 16 | 274 | 8,213 | `portal.py` (`SECTIONS`, `FOR`); `footprint.py` also hands the map's land | The map's land gets a builder of its own |
| A5 | The figure pages' builders: `chargeback`, `chr`, `incidents`, `projectplan`, `resources`, `budget` | 6 | 87 | 2,440 | `portal.py`. The budget's block `bg-data` stays in the page: a budget brought in fills it | |
| A6 | The empty forms, `engine/start/` | 17 | 1,522 | 20,569 | **The app's own build reads two**: `leadership.json` (the front page's block needs it) and `sections.json` | `frontpage.py` and the home's start rewritten without them |
| A7 | The readers `engine/ingest/` `chargeback`, `chr`, `incidents`, `leadership`, `projectplan`, `resources` | 6 | 913 | 44,963 | `inbox.py`, `tests/messy.py`, `tests/test_portal.py`, `tools/make-sample.py` | A8, A10 |
| A8 | The jobs: `engine/inbox.py`, `pull.py`, `report.py`, `snapshot.py`; `connectors.json`, `report.json`; the workflows `refresh-data.yml` (every night) and `email-report.yml` (every Monday); `site/snapshots/` | 9 | 752 | 37,407 | Nothing in the app but Settings' "Earlier months". Today they could only bring or send the test company's figures | Question 4 |
| A9 | The data files `data/`, all but `worldmap.json` | 23 | 2,863 | 731,069 | The test build, `frontpage.py`, `report.py`, tests | The walk; the land moved |
| A10 | `inbox/`, `sources/` (their descriptions; no file in them) | 7 | 276 | 12,936 | `inbox.py`, `refresh-data` | A8 |
| A11 | Tests of the above: `messy.py`, `test_inbox.py`, `test_pull.py`, `test_report.py`, `test_start.py`, `test_sections.py` | 6 | 912 | 49,388 | `messy.py` also feeds `tools/check-parts.mjs` (reading in parts, which stays) | A test file of any shape for `check-parts.mjs` |
| A12 | `assets/people/`, `assets/brand/` (descriptions of the leaders' photographs and the certification logos) | 3 | 16 | 1,087 | `leadership.py`, `evolution.py` | A4 |
| A13 | The skills `add-section`, `refresh-data` | 2 | 66 | 5,562 | `.claude/rules/checks.md`, `docs/reference/checks.md` | |
| | **Together** | **126** | **12,987** | **1,395,982** | | |
| A14 | The made-up test company: `sample/made-up/`, `tools/make-sample.py`, `tools/sample_pages.py` | 10 | 1,250 | 3,591,438 | The test build, `tools/check-start.js` (its upload), `tests/` | Question 3 |

**Unsure**: `engine/ingest/table.py`, `budget.py`, `worldmap.py` (3 files, 35,313 bytes). No page would need them, but `tests/test_budget_own.py`
holds the app's budget reader against `budget.py`, and `worldmap.py` is the only way to make the land again. Kept until the step has read them.

### 2d. Inside files that stay

| Where | What goes | Lines | What of it stays |
|---|---|---|---|
| `templates/views/home.js` | The sections' figures and pictures (`cut`, `teamNow`, `use`, `FIGS`, `team`, `VIS`, `HAS`, `SECTIONS`: 33 to 70, 225 to 371), their alerts (502), a section's head and Ops KPIs' page (`folderHead`, `kpiWake`, `ownOf`, `ownBlock`, `opsSummary`, `section`: 1639 to 1836), their small columns (93 to 130) | about 378 | **The home shows "No data yet." without `fp-data.chargeback` (line 5)**: that test goes first. `rows` and `runTo` serve a dashboard's tile |
| `templates/shell/head.js` | The addresses of the 25 pages and Organization (`ROUTES` 13 to 37, `VIEWS`, `ORDER`), a company's list of pages (`GONE`, `prune`: 52 to 72) | about 60 | Home, sheet, data and the routes made as the app runs |
| `templates/shell/slides.js` | A page of the build as a slide (`plKey` to `plPack`, 815 to 976) | 162 | **Unsure**: read whole first; a dashboard shown on a slide must not lose anything |
| `templates/shell/documents.js` | The chargeback and roster uploads (`useUpload`, `pickUpload`, `cbCard`, `pickOther`, `otherCard`, `restoreData`, `opsOn`) | about 80 | The Budget's upload uses `pickOther`, `otherCard`, `matchWin`, `restoreData`: they stay for it, their other branches go |
| `templates/shell/views.js` | One file of the four blocks (`BLOCKS`, `blocksHtml`: 788 to 822) | 35 | `viewParts`, `viewHtml`: a dashboard's own file |
| `templates/views/lib/kpihost.js` | A company's own blocks and their join to the chargeback lines (`joinOn`, `opsList`, `ownData`, `ownDesc`, `ownSummary`, `opsSums`: 988 to 1070) | 83 | **All the rest: `kpiHost.page` is every dashboard** |
| `templates/views/lib/widgets/` | The old pages' names (`kpiWhere`, `kpiLive.pages` in `model.js` 98, 193; the wakes of `ops-` in `model.js` 116, 236, `heads.js` 121) | few | **The whole engine stays**: a file's dashboard is drawn by it |
| `templates/ingest.js` | The chargeback, roster, plan, change request and ticket readers (`load`, `build`, `front`, `teamRead`, `planRead`, `chrRead`, `incRead`, `addChargeback` and their helpers; the kinds `team`, `plan`, `chr`, `inc`, `ob-…`) | 495, 41 KB of 154 | The reader of any file, sheets, reading in parts, the budget, what is kept |
| `templates/sources.js`, `shell/watched.js`, `shell/archive.js`, `shell/bar.js`, `shell/tell.js`, `shell/shared.js`, `present/deck.js`, `present/shapes.js` | The old sources and pages by name (`BUILT`, `PAGE`, `NAMED`; the keys g then c, p, o; the four `ops-` keys) | few each | The rest |
| `templates/shell.html` | 24 view scripts, `lib-support`, about 20 data blocks | about 110 | `fp-data` (the band and mark), `bg-data`, `fo-data` or its new block, `tp`, `yo`, `sm`, `as`, `ic`, `ro` |
| `templates/styles/portal.css` | 553 rules only those scripts name (430 to 669, 676 to 1000, 1020 to 1269, 1912 to 1927 in runs) and 118 more **unsure** (their names are put together in code) | 671 rules, 65 KB | |
| `templates/shell/languages.js` | 140 texts only those pages say (12.6 KB); some of the patterns after it (2203 to 2561), **unsure** which | | |
| `engine/build/portal.py`, `frontpage.py`, `sections.py`, `engine/__main__.py`, `engine/host.py`, `engine/company.py`, `templates/brand.js`, `functions/api/store.js` | `FOR`, `_started`, `bare`, `test_company`; the commands `ingest`, `inbox`, `pull`, `snapshot`, `report`, `--test`, `--empty`; a company's `data`; the settings `pages`, `ops` | | Question 5 for `ops` and the words of the trade |
| `portal.config.json` | `company.pages`, the database rules for `leadership` and `photos`, the two oldest links of `retiredArtifacts` | | The rule `pages` stays: renamed pages and the presentation's order are kept there |

**What `--company` keeps**: name, colours, logo, emblem, icons, foot, address, drives, sign-in, Admin Control, currency, templates folder.
`engine host` goes on making a company's host folder; its steps lose "To refresh the company's figures".

### 2e. The walk (`tools/check-served.js`, 34,086 lines, 361 blocks)

| | Blocks | Lines | |
|---|---|---|---|
| On the app's own list, need nothing | 98 | | 7 of them name an old page and pass without it |
| Open or read nothing old | 40 | 3,394 | They may run on the app's page once tried there |
| **Go with the pages** | 11 | 1,191 | The Organization pages open as slides; support team; Chargeback by itself; Projects and People arranged; Ops KPIs' blocks; uploading an export; an Organization page in the editing screen; Organization is a presentation; what R8 left of it; the Organization pages' tiles; AF-C's summary |
| **To be split**: part goes, part stays | 19 | 2,527 | Among them filters and downloads, matching columns by hand, the front page from a file, joined on IDs, the budget's groupings, DA3b2, DA3b3, DA3c4a to c |
| **To be moved first**: a capability that stays | 193 | 17,040 | 19 of them only use an Organization page as "any page" |

How counted: by a script over the file cut at its block headings (WF4's rule), a block counted when its code (not its notes) holds an old
page's address, its name in quotes, one of its data blocks or an `ops-` key; 127 by address, 96 by name or data. A few either way.
**Where they move**: one small dashboard made from a file, given to the walk's browser as the example is given today (a workspace document),
with a month, five groupings and three measures, so a block changes its page's name and its measures' names and little else. Also to
move: `tools/check-start.js` (its second half goes), `tools/check-headdraw.mjs`, `check-parts.mjs`, `check-sources.mjs`, the measurements
`tools/perf/` `budget`, `columns-check`, `exact-list`, `joined-check`, `late-check`, `still`, `save`, `start`, `run`, `calls`, `idle`, `moments`
(all walk the test build), and about 17 of the 35 tests of `tests/test_portal.py` (those that read the old data or its readers).

### 2f. Order, checks, risks
1. **The real figures out** (2a), on the owner's word, at once.
2. **The map's land its own block** (the fault), and `PORTAL.flow` into the engine.
3. **The walk's new dashboard**, then its 193 and 19 blocks in batches of about 40, each batch green on the new page before the next.
4. **The figure pages** (A2, their part of 2d), then **the Organization pages** (A1, A3, their part of 2d).
5. **Readers, jobs, data, test build** (A4 to A14).
6. **What is left over**: styles, texts, Help, company settings, the store's rule, the rules and documents (`.claude/rules/` `pages`, `kpi`, `ingest`,
   `company`, `build`, `checks`; their references; `docs/data-contract.md`, `data-home.md`, `company-audit.md`, `company-settings.md`,
   `presentation-guidelines.md`; `CLAUDE.md`'s commands), reworded lines into `tests/rules/retired.txt`. Then group C's search once more.

**After each step**: a fresh build equals `site/`; `python3 -m unittest discover -s tests`; `python3 tools/tokens.py --check`; the blocks of the
part touched; `npm run check:start`; `node tools/check-split.mjs`. **At the end**: the full walk on the page and on the published artifact.

**Risks**
- A capability that only an old page showed is lost unseen. Against it: no page goes before its blocks are green elsewhere.
- Someone's older slide or dashboard still holds a chart sent from Chargeback, or a page's texts edited in the artifact. It has had no
  figures since NV1; the step must show that it says so calmly and opens. **Unsure**, not tried.
- Another session (the data build) works in `ingest.js`, `documents.js` and `sources.js`: the two must not run on those files at once.
- `CLAUDE.md` says never remove a capability already built. This is the owner's own removal; the jobs of A8 and a company's own blocks were
  asked for too, so they are asked again below.

## 3. Group B: papers and pictures nothing reads (CL1's rule)

Searched for each file's name in `CLAUDE.md`, `.claude/`, `docs/reference/`, `docs/README.md`, the contracts, `engine/`, `templates/`, `functions/`,
`objects/`, `tests/`, `tools/`, `.github/`. "Named by" is a history or a plan: it gets a note instead (CL1's rule).

| # | What | Files | Bytes | Read by | |
|---|---|---|---|---|---|
| B1 | `b71-*.png` (4), `ip-*.png` (6), `tab-*.png` (6), `labels.svg` in the first folder | 17 | 3,406,147 | Nothing, named nowhere | **Sure.** 11 show the first company's real figures (2a) |
| B2 | `docs/house-audit/ht2/` | 12 | 316,813 | Nothing. `docs/reference/ui.md` 93, 103 name `docs/house-audit.md`, which stands in `docs/history/`: mend the path | **Sure.** The same |
| B3 | `440-build`, `441-build`, `442-build`, `WF5-build`, `OB458-build`, `S19`, `S19-build`, `BX6-handoff` in `docs/briefs/` | 8 | 60,524 | Nothing; named by the handoff, observations, handovers | **Sure**, all merged by the handoff and the observations (`BX6-handoff`: the step confirms it once more) |
| B4 | `tools/perf/` `a11y.js`, `leaks.js`, `sizes.py`, `slide-focus.js` | 4 | 17,355 | Nothing runs them; named by two audits in `docs/history/` and by `OL-2p-build.md` | **Sure** nobody runs them; they still work as measuring tools |
| | **Sure, together** | **41** | **3,800,839** | | |
| B5 | `docs/history/build-editor/` (32) and `.claude/workflows/editor-build.js` | 33 | 5,612,452 | Each other, and `CLAUDE.md`'s line on one session per step. The workflow's steps S1 to D4 are built | Question 6 |
| B6 | `audit-one-logic-3.md`, `audit-one-logic-after.md`, `section-16-complete.md`, `handover-section-15.md`, `handover-section-16.md` in `docs/history/` | 5 | 84,289 | `docs/README.md` names one | Records, which CL1 kept; the handoff's older parts name three of them. With question 6 |
| B7 | `docs/history/observations-files/44/` | 2 | 481,978 | Observation 44 names them | The owner's own logo pictures, replaced since: with question 6 |
| | **On the owner's word, together** | **40** | **6,178,719** | | |
| B8 | `DT1-build`, `DT2-build`, `DT3-build` | 3 | 18,371 | Nothing | After DT5 |
| B9 | The data build's finished briefs (`DA0` to `DA4g1` without `DA.md`, `DA3e.md`, `DA3p2d.md`) | 28 | 258,410 | `docs/handoff-data.md`, `plan-data.md` | That build still runs: its coordinator deletes them |
| B10 | `EN1-audit.md`, `CL1-build.md`, this list | 3 | | The EN steps; `docs/reference/checks.md` | After the EN steps and the cleanup |

**Kept, and why**: `DT.md`, `DRV-build`, `FR-D-build`, `LB-I-build`, `OL-2p-build`, `PF2` to `PF9`, `SEC`, `SEC2`, `SC-store` (a rule, a reference, code or a
tool reads each); `PF9-build.md` keeps its decisions and loses the real names (question 1); `SC-co`, `SC-sign`, `SC-load`, `DM3` (CL1: until the
host is set); `docs/sections-15-to-19.md` (section 19 is open); the handovers of section 17; the two mocks (both builds are open).
**Unsure**: `BX2-handoff.md` (is any of its list still open?); the 15 drawings `assets/icons/madav-brand-icons/**.svg` (436,149 bytes): the build
reads only the package's data file, but the package is the owner's own; `docs/records.md` (only `docs/adr/index.md` reads it).

**Order**: B1 and B2 first; B3, B4 with the first cleanup step; B5 to B7 on the owner's word; B8 to B10 as their builds end. **Checks**:
`tests.test_rules`, `test_adr`, `test_names`, `test_oldnames` (its list must lose every entry nothing holds), a fresh build equal to `site/`.
**Risk**: small; everything stays in git history.

## 4. Group C: code nothing calls any more

**How searched**: every page script joined as the build joins it, read with a parser and its scopes (not by words): a name is on the list when
nothing reads it but itself or another name on the list. Styles: a class that no script, page or register holds, whole or as the beginning
of a name put together. Texts: an entry of the word list found in no script, page, register, manual, function or data file, whole or put
together from pieces. Python the same way. The scripts were scratch work and are not kept.

| # | What | Count | Size | Proof |
|---|---|---|---|---|
| C1 | Functions nobody calls | 14 | in C2 | No reader in their scope |
| C2 | Values nobody reads (group A's files left out) | 44 | 4.4 KB with C1 | The same |
| C3 | Names offered to other scripts that no script, test, tool or function takes | 90 or so | about 2 KB; one function (`sameSize`, `brand.js` 1230) goes with them | The name stands nowhere else. More than half are single functions of the blocks (`blocks.js` 4069, 4072) that work inside their own file: only the offer goes |
| C4 | Offered and called by checks alone | 9 functions | 3.4 KB | `undecide`, `tRgba`, `guard` (in `core.js`, `register.js`, `help.js`), `expected`, `dump`, `fromTemplate`, `bringDeck`: **keep where the check is worth it** |
| C5 | Style rules no element can match | 52 | 4.6 KB | No script holds the class |
| C6 | One movement (`wg-hdin`, `portal.css` 2522) and about ten colour names never used | 11 | small | The colour names **unsure** (`--cb1` and its row) |
| C7 | Texts in the French and Spanish list nobody shows | 69 | 10.5 KB | Listed below; another 169 (22.7 KB) **unsure**: they may be put together as the app runs |
| C8 | Two buttons made and always hidden: `#portal-assist` and `#portal-sections` (`shell/bar.js` 54 to 62: `hidden = true || …`) | 2 | 1.5 KB | Off the bar since step N2. The walk presses `#portal-sections` (4716 to 4776): it takes the eye icon first |
| C9 | A choice carried from a screen deleted in step D1: `portal.theme-screen` (`editor/head.js` 264 to 278) | 1 | 0.8 KB | Read once, then removed; no script writes it |
| C10 | Python: `_STMT_BEFORE` (`engine/build/shrink.py` 165), `WORK` (`tools/make-sample.py` 67), three unused imports in tests | 5 | small | No reader |
| C11 | Readers of what older browsers kept | about 12 places | about 3 KB | **In use** for an old browser or backup: question 7 |

Settings, stored values and Admin Control: every row of the core table is named in the code; apart from C9, the stored names I found that
only the old pages use are theirs and go with them (`portal.team-list`, `plan-list`, `chr-list`, `inc-list`, `leadership-draft`, `ops-tab`, `apart`,
`portal-whole`). I did not follow every other stored name from its writer to its reader.
**Not searched whole**: the values the shared store takes that no page sends; the language patterns; checks that test what is gone on
purpose.

**C1**: `review.js` 77 `tiles`; `canvas/ownforms.js` 722 `ruleN`; `views/home.js` 378 `inkOn`; `views/lib/widgets/kpi.js` 580 `stepWalk`; `heads.js` 352 `btn`,
525 `ib`; `shell/watched.js` 32 `wtAdds`; `editor/head.js` 504 `railNow`; `stepsby.js` 16 `sbByRow`; `looks.js` 23 `lkPage`; `panel.js` 653 `gradIc`;
`dashpanel.js` 147 `dStepInk`; `dashtable.js` 36 `dtIs`; `motion.js` 375 `n`.
**C2**: `blocks.js` 300 `SIZES`, 301 `CORNERS` `THICK` `GAPS` `GROUNDS`, 901 `fx`, 2124 `WL11`, 3457 `F0`; `canvas/model.js` 307 `FX_NUM`; `objects.js` 902 `L`;
`ownforms.js` 250 `q`, 354 `p`; `widgets/model.js` 250 `W`; `more.js` 119 `inA`; `kpi.js` 910 `DM`; `hand.js` 231 `pt`; `heads.js` 668 `std`; `dmove.js` 53 `FIG`;
`kpihost.js` 791 `lead`; `views/data.js` 213 `SL`, 438 `n` `m`; `brand.js` 615 `self`, 623 `strokeNode`; `cells.js` 195 `d`; `shell/bar.js` 105 `last`;
`documents.js` 295 `K`, 758 `d`; `drive.js` 303 `d`; `archive.js` 50 `shut0`; `templates.js` 476 `can`; `helpview.js` 302 `Hh`, 308 `hubs`; `deckfile.js` 405 `pts`,
467 `segs`, 1607 `byE`, 1729 `at`; `present/pages.js` 19 `wf`, 317 `sr`; `editor/screen.js` 357 `theirs`; `insert.js` 230 `k`; `typing.js` 217 `q`;
`motion.js` 375 `stp`; `files.js` 240 `win`. A value set by a call keeps the call where the call does something.
**C5**: `shell.css` 756, 769 `sx-on`; 880 to 885 `tp-chip(s)`; 1284, 2052 `pl-steps`; 2050 `pn-locked`; 2071 to 2073 `pn-low`; 2148 to 2151 `ed-gbody`, `ed-gdrop`;
2872 to 2879, 3124, 3125 `pn-sw(b, d, l, s)`; 3378 `wt-card`; 3731 `hs-i`; `portal.css` 130, 151, 152, 162 `kp-ico`; 1314 `wg-add`; 1323, 1324 `wg-cols`; 1816, 2089
`wg-lay`; 1865 to 1867 `wg-start`; 1997, 1998, 2035 `wg-chg`; 2481 `docs-folders`, `docs-chip`. **Not on the list**: `.brand-mark .ring-…` and `.cities`:
no script names them, but a company's emblem may (`docs/company-settings.md`).

**C7**, by the line of `templates/shell/languages.js`:
- 26: "A name: cube, ribbon, flowchart, star"
- 95: "Decrease indent"
- 95: "Increase indent"
- 95: "Letter spacing"
- 95: "Gradient to"
- 95: "Second colour of a gradient"
- 95: "One colour, no gradient"
- 95: "Corner roundness"
- 95: "Shrink the text to fit"
- 95: "Grow the box to fit"
- 95: "Text direction"
- 95: "Rotated 90°"
- 95: "Rotated 270°"
- 114: "{_workId}"
- 114: "{_personId}"
- 137: "Standard colours"
- 151: "Bring back the original"
- 252: "Type here"
- 253: "A line under it (optional)"
- 259: "Design themes: make a theme, change one, choose the default"
- 287: "As your company's settings give it"
- 289: "Choose a picture: PNG, JPG, WebP, GIF or SVG."
- 319: "Actions and decisions and Full screen. A chart is added with the pencil, then Chart."
- 322: "Upload data"
- 363: "Nothing (total only)"
- 374: "Send any KPI of any dashboard here with “Send to…” on its tile."
- 375: "On any dashboard, choose “Send to…” in a tile's three dots and this dashboard's name. It appears here with its figures, and you can place it on tabs or on a free canvas. The plus on top adds a heading, a text, a figure, a table or a picture of your own."
- 376: "Full window"
- 390: "Free canvas: every tile at any place and size"
- 416: "A title, then the slide's first layout"
- 426: "Folders: add one, name them, change their order"
- 431: "KPIs and components on it"
- 431: "KPI or component on it"
- 464: "Cut by"
- 507: "Darker means more that month. Largest first; click a name to show only its figures."
- 513: "Click one to show only its figures."
- 516: "Explore the detail"
- 606: "Leads to (optional)"
- 607: "Write a title or a text."
- 698: "A layout and a storyline, always in your company's design. A template holds no figure: yours come in when you use it."
- 701: "No template here yet."
- 735: "A template file holds 2 MB at most."
- 987: "Draw the table on the slide, or click where it goes."
- 1020: "None yet: the + adds a shadow."
- 1134: "as your company's settings give it"
- 1208: "Draw the text's place on the slide, or click where it goes."
- 1214: "PNG, JPEG, WebP or SVG, up to 3 MB. It is cleaned as a logo is, and kept with the theme."
- 1226: "None yet: the + adds a shadow or a blur."
- 1239: "Layer blur"
- 1272: "It stands as it is."
- 1283: "It stays drawn from your file: its words follow a curve or stand in a form."
- 1299: "PNG, JPEG, WebP or SVG, up to 3 MB. It is cleaned as a logo is, and kept with the slide."
- 1416: "Layout saved. It is offered when you make a new slide."
- 1471: "An icon instead"
- 1471: "Another icon"
- 1477: "A slide of this presentation: it starts from a theme, or from scratch."
- 1478: "A slide of your own in this section: it starts from a theme, or from scratch."
- 1534: "Any measure, any grouping, in its page's own window"
- 1536: "Live: drawn by its page from its data, with a view of its own that the slide keeps."
- 1538: "A small table written here, or pasted from a spreadsheet"
- 1548: "Described in its page's own window"
- 1550: "A new chart, described in its page's own window."
- 1556: "Drawn as its page draws it: change it in its page's window."
- 1559: "Drawn as its page draws it, under that page's filters: change it in its page's own window to give it a view of its own."
- 1701: "When the block is clicked"
- 1884: "Draw the table on the dashboard, or click where it goes."
- 1885: "Draw the chart on the dashboard, or click where it goes."
- 1886: "Draw the text's place on the dashboard, or click where it goes."
- 1902: "Another page draws it from its own figures, under its own filters. Change what it shows there."

**Order**: after group A (its removal frees more, and this search is run again then); C1 to C3, C5, C6 and C10 in one step, C7 in one, C8 and C9
in one. **Checks**: the unit tests, `tokens.py --check`, the blocks of the parts touched, French and Spanish looked at once, light and dark at
phone width, then the full walk. **Risk**: small; a text removed wrongly stays English, a style removed wrongly shows at once.

## 5. The questions for the owner

The recommended answer first; each with what speaks for and against.

**1. The pictures and lines with the first company's real figures: when?**
- **Delete them now (recommended).** For: real figures leave main at once; nothing reads the pictures; needs no other step. Against: a small
  extra step before the cleanup.
- **With the rest of the cleanup.** For: one round. Against: they stay for days or weeks more.
- **Now, and out of the git history too.** For: nothing of them left anywhere. Against: the history of every branch is rewritten, every
  running session must start again, and it cannot be undone.

**2. The old pages: how do they go?**
- **Move the checks first, then delete everything (recommended).** For: nothing you use loses its check; one clean end. Against: the longest way;
  the code stays until the last batch has moved.
- **Out of the app now, out of the repository later.** For: the app is lighter at once. Against: the checks then walk another app than yours, and
  the old code stays longer.
- **Delete now, write new checks later.** For: the shortest way. Against: 193 blocks are gone for a time, and a fault in filters, charts or
  downloads would not be seen.

**3. The made-up test company (Orveno, 3.6 MB): your word "Do not delete Norvelo data" covered its folder too.**
- **Delete it with the pages (recommended).** For: nothing would read it; Brenvo stays whole. Against: none found, once the checks have their own
  small file.
- **Keep it.** For: files in untidy shapes stay at hand for tests. Against: unused data, which you asked not to keep.

**4. The weekly email of figures, the saved months, and the nightly job with its connectors: you asked for them once; they read the old pages' data
only.**
- **Delete them (recommended).** For: they cannot read a dashboard; the email and the nightly job run for nothing today. Against: if you want one
  for your own dashboards later, it is built new.
- **Delete them and write the three wishes down for later.** For: the ideas are kept, no dead code. Against: a list to look after.
- **Keep them.** For: nothing to rebuild. Against: they would keep the old readers and data alive, so most of group A would stay.

**5. A company's own KPI blocks and its own words (for "CoE", "Work ID" and the like)?**
- **Delete the blocks, keep the words (recommended).** For: a dashboard from a file with a link between sources does what the blocks did; the
  Budget's template still uses the words. Against: the words then serve little.
- **Delete both.** For: the simplest settings. Against: the Budget's template gets fixed English words.
- **Keep both.** For: nothing changes for a company. Against: the blocks need the chargeback lines and the old page that shows them.

**6. The editor's first design: its workflow and 32 files (5.6 MB), your two older logo pictures and five old records (0.6 MB)?**
- **Delete them all (recommended).** For: every step they describe is built; the pictures wear the first company's colours. Against: the first
  design is then only in git history.
- **Delete the pictures, keep the written records.** For: 95% of the size goes. Against: papers stay that nothing reads.
- **Keep them.** For: nothing to do. Against: 6 MB nobody reads.

**7. The code that still reads what a browser kept under the names of before December?**
- **Keep it until the app stands at its own address for everyone (recommended).** For: an old browser or backup still opens; it is only 3 KB. Against:
  a little old code stays.
- **Delete it now.** For: the last trace of the old names leaves the app. Against: a backup or browser from before loses what it kept, without a
  word.

## 6. Decisions
- **5440**: this step lists and deletes nothing; whatever is not proven is marked "unsure", never safe.
- **5441**: this document repeats no real figure, project or person of the first company; it says where they stand.
- **5442**: a walk block counts as leaning on an old page when its code, not its notes, holds the page's address, name, data block or key.
- **5443**: "nothing calls it" is said from the scopes a parser finds, not from a search for the word; a class or a text put together as the app
  runs counts as unsure.
- **5444**: the map without its land is reported, not mended, since this step changes no code.

## 7. The owner's answers (22 December 2026, about 05:15 UTC, asked by section 17's coordinator)
1. The pictures and lines with the first company's real figures: **"Delete them now"** (from main; git history is not rewritten). Step CL3.
2. The old pages: **"Move checks first, then delete"**: the walk's blocks that check something that stays move to a dashboard made from a
   file first; then the pages, their readers, their data and their code are deleted from the codebase.
3. The made-up test company and every other example: the owner's words: **"Except Brenvo, delete all other example pages. I have mentioned
   this many times. Only example data that remains is related to the Brenvo use case."** So Orveno and every example other than Brenvo are
   deleted (with the pages, once the checks have their own small files). This replaces decision 4896 ("Norvelo is never deleted") for
   everything that is not Brenvo's own: Brenvo, the example every browser gets, stays whole.
4. The weekly email of figures, the saved months, and the nightly job with its connectors: **"Delete them"** (no note kept for later).
5. A company's own KPI blocks and its own words: **"Delete both"**.
6. The editor's first design (its workflow and 32 files), the two older logo pictures and the five old records: **"Delete them all"**.
7. The code that reads what a browser kept under the names of before December: **"Delete it now"**.
