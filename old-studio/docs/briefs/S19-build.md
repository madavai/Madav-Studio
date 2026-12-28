# S19 build document · The whole walk once, before section 19

Worker for S19 of section 17, on `claude/s17-S19` (made from `origin/main` at `46fe93a`, after #513). The brief: `docs/briefs/S19.md`
and the skill `full-walk`. Coordinator: `session_01Axkzwa9QKeJzBVSHkBQuX4` (section 17, part 9, the new account). Decisions 4950 to 4989.

## The owner's words
- Observation 337: the whole walk once before section 19; "Perform a full walk with [the stronger model] extra"; "After the merges".
- 4874 (19 December 2026, WF5): "Per-month time in menu": a living block's Speed row shows the preset and the whole time
  ("Normal · 8 s"); the time per month shows in its menu and on hover, in every language (LD1's rule otherwise as it is).
- 4870 confirmed as built (a chart's double click is the spotlight where Admin Control's `spot` is on; Dive in on the title row).
- The coordinator (part 9): the served copy is the new account's preview (version 1797786825-8776, from main d39773e), read only;
  fix what is clearly the app being wrong or a check being stale, smallest change, never removing a capability; the owner's choices
  listed with options, pros and cons, never decided here.

## What is walked
| Walk | What | How |
|---|---|---|
| Test page | `.test/index.html` (the test company Orveno, every page), every block | `node tools/check-served.js` |
| App page | `site/index.html` (no built-in page), the app's own blocks: the shell, the home, NV1, BX7, the Data Factory on the home | each block by `tools/check-block.js` with the file |
| Served copy | the preview's `index.html` read back (from d39773e), the same blocks but DA3b1's (built after d39773e) | the same |
| Empty start | `tools/check-start.js` | `node tools/check-start.js` |

The served copy was compared with `python3 -m engine artifact` at d39773e: the same bytes but the service's head line, the closing
`</body></html>` and the title ("Madav Studio preview"); its `example/brenvo.json.gz` (served unpacked as JSON) equals the local example.

## Known before the walk
- S6 Fit Crop is flaky; on main already failing: "phone: no page scrolls sideways as a whole (benchmark)" and "One control height (HT6)"
  in the block "a downloaded HTML presentation … HT8"; `tests.test_names` and `npm run check:start`'s upload check failed on main at NV1.
- `docs/briefs/BX2-handoff.md` 6e: OL0's and RL1's rail, HT8's canvas slide in its files, Recipes' ten chips, Y3 reduced motion (WF5 fixed
  the last three).

## Order of work
1. Build, unit tests, tokens; the four walks started at once (before).
2. 4874: the Speed row, its menu and its hover; the LD1 block's checks brought to it; Help and rules.
3. Each failure: app wrong (fixed) or check stale (brought to the owner's choice, naming the step); its block run again alone.
4. The walks again (after); main merged; scratch deleted; report.

## Progress
- [x] 1. Build, unit tests (626 OK, 1 skipped), tokens (clean), walks before started
- [x] 2. 4874 (decision 4950)
- [x] 3. Fixes (as the before walks report)
- [x] 4. Walks after, main merged (three times), report

## How the walk is run here
The whole walk crashed at its fifth check (a stale Settings key since CS1), so every later block had never run in one walk since then.
The walk is run in two parts that cover it all: its first part alone (the lines before the block "Under the pointer (step HT8)", one
sequence that shares its pages), and every block after it alone by `tools/check-block.js`, in four lanes side by side. The whole walk in
one run is the after-walk.

## Results
| Walk | Before | After |
|---|---|---|
| Unit tests | 626 OK (1 skipped) | 635 OK (1 skipped), after main merged twice (`test_oldnames` met once on the way: two first-company titles the walk no longer types, out of its list) |
| `tools/tokens.py --check` | clean | clean |
| Test page, the whole walk in one run (`node tools/check-served.js`) | crashed at its 5th check (a stale Settings key since CS1): nothing after it ran | **3666 ok, 0 FAIL: "All checks passed"** (built after main's first merge, 21:16 UTC; 3 h 50 min with other walks beside it) |
| Test page, the walk's first part (to "Under the pointer") | 120 ok, 5 FAIL, then crashed | 405 ok, all passed (after main merged twice) |
| Test page, blocks 12 to 276 alone | 265 blocks: 3103 ok, 46 FAIL, 7 crashed; 30 blocks failing | 265 blocks: 3211 ok, 3 FAIL, none crashed (three lanes side by side, after main merged); the 3 (HT8's file too large and quick presses, S14b's steps) pass alone: timing under load |
| App page `site/index.html`, the app's own blocks (27) | 189 ok, 19 FAIL, 12 blocks stopped early | 191 ok, 16 FAIL, 12 stopped early (after main merged twice): every one asks for a built-in page (Chargeback, Organization, "every page", the test company's sources), which the app has none of since NV1 |
| Served copy (preview 1797786825-8776, from d39773e), the same blocks but DA3b1's (26) | 170 ok, 18 FAIL, 12 stopped early | 174 ok, 14 FAIL, 12 stopped early: the same kind as the app page's; NV1 and BX7 pass |
| Empty start `tools/check-start.js` | 23 ok, 1 FAIL (the Upload, failing on main since NV1) | 24 ok, all passed |
| `tests.test_names` (failing on main at NV1) | passes on main now | passes |

## Fixes
| Block | Check | Cause | Fix | Now passes |
|---|---|---|---|---|
| (the walk's start) | A+ and Reset all of Settings | check stale since CS1 (observation 392: the keys of the one rail, `.seg-b`) | `.menu.set .seg-b`, `#set-reset` | yes |
| (the walk's start) | the leaders shown with whole photos | check stale since NV1 (the test company's people have no photo) | a face is the photo or the initials, read from `lt-data` | yes |
| the Organization pages always open as slides | leaving a slide: the bar and Download back | check stale since CS1 (observation 402: Download among the page's tools under the bar) | Download anywhere, visible | yes |
| the Organization pages always open as slides | benchmark and maturity: the title | check stale since NV1 (a title typed of the first company) | the title read from `bm-data`, `mt-data` | yes |
| the Organization pages always open as slides | Chargeback: every list that holds more has arrows | check stale since NV1 (the lines' table's pager is `.pager`; the test company's heat map holds one part) | every two-arrow `.pager` counted | yes |
| the page's KPIs arranged by the reader | the builder's By row | check timing (a busy machine draws the form's rows later than 100 ms) | waits for the row | (rerun) |
| a page's PDF report | opens and shows its tiles | check stale (the report opens with its cover page, `rp-cover`) | the first page past the cover | (rerun) |
| HT8: a downloaded HTML presentation | the title moves with its slide | check stale since NV1 (titles typed of the first company) | the two titles read from `ov-data`, `vi-data` | (rerun) |
| The panel's words fit | the state icon on the top line at 390 and 360 | check stale since PHN7 (observation 356: on a phone the name keeps the room; only saving or a fault is said) | the icon asked above 640 | (rerun) |
| Connectors that stay joined; Connectors redesigned | (the block crashed: call stack) | check bug since WF5 (`TOOL` shadowed by the blocks' own helper, which called itself) | their helper renamed `LINE` | (rerun) |
| The core engine's one table and Admin Control | DA0's Data Factory column; Not on all | check stale since DA3c2 (Upload, Folder, Drive are switches on data) | read from the page's own table | (rerun) |
| The top bar and the New menu (N2) | a presentation's head is one line | check stale since CS1 (observation 402: the head holds the page's tools, 32 high: 45 in all) | one line = a control and the head's own room | (rerun) |
| The Templates screen compact (N7) | Paste a description: both house tiles | check stale since CS1 (observation 400: the one field has no shadow at rest) | the field as the one field, the preview a tile | (rerun) |
| LD1 | a click on a chart filters the block | check stale since NV1 (a month clicked holds more than the last one) | the figure differs | (rerun) |
| LD1 | on a phone Blocks on the bar | check stale since PHN7 and WF5 4865 (the bar folds its last chips into More) | pressed where it stands (`TOOL`) | (rerun) |
| Living blocks (L4) | the file holds the race's names | check stale since NV1 (the test company's long names cut by the block's own rule, as on the slide) | a cut name read by its start | (rerun) |
| LD1 | Speed's row, list and French card | the owner's choice 4874 | built (decision 4950) | yes |
| One panel and one formatting model on a dashboard (U3) | a slide's panel as it was | check stale since BX6 (observation 363: a new text starts empty; an empty one left is no text) | words typed before leaving it | (rerun) |
| The foot of a page downloaded (BR1); The app's web address (DM2); U11; U15d; U16; NF2; D6 | Download, Settings, the eye list, the pencil on a phone | check stale since PHN1 (observation 356: on a phone they are keys of the three-line sheet) | `BARKEY` presses a bar button where it stands; `NEWCHART` reaches the pencil there | (rerun) |
| Arrange Home Page (U15); One click adds (U15f) | a figure block counts up to its figure; reduced motion | check stale since NV1 (the first company's total typed) | the figure the page counts to, or the block with Animate off stands at | (rerun) |
| One row of controls everywhere (U16) | the home at 390: two rows or more | check stale since observation 371 (on a phone the home's row is its search alone, the kinds on the tab bar) | one row asked there | (rerun) |
| Your data sources (U17) | on a phone the folder beside the Upload | check stale since observation 367 (on a phone a dashboard's own tools are keys of the three-line sheet's "This page") | the folder's key read in the sheet | (rerun) |
| The mock compared (S18) | a far tile's head order at 390 | check stale since PHN3a ("Title and one ⋯": Measure among the ⋯ sheet's keys) | no Measure asked on a phone | (rerun) |
| Wrong figures on a dashboard (NF1) | the column of one's own listed | check stale since DA3c1 (the reader's columns are listed on the data source's page) | read from the page's data | (rerun) |
| (a downloaded People file, the walk's start) | People as a file: its lists are the page's own | app wrong: "Where people are" listed a place with no people ("India 0") under a title that counted 8; the file left it out | a list that counts its members (`def.count`) leaves out a member whose figure is nothing (decision 4952) | yes (the file and the page compared) |
| The design options (LO1) | a member's picture; colour by a rule | check stale since NV1 (a member of the first company seeded) | the largest member of the page's data | yes |
| A step points at a part (ST2) | the largest column; a tile's part | check stale since NV1 (members of the first company typed) | `CB_TOP` reads the members from the page's data | yes |
| PT1 | on a phone the title's row | check stale since PHN3a (the title row wraps; the page's tools are keys of the three-line sheet) and DA3c3 (three tools) | the tools read in the sheet | yes |
| A dashboard presented (DP1) | the same layout on an upright phone | check stale since observation 368 (b) (held upright a presented dashboard reads at the screen's width) | asked for the staged screens; upright reads at the screen's width | yes |
| CS1: the home's and a presentation's tools | the tools at the left of All; three kinds in words | check stale since observation 407 (New, the rail, the search, the tools at the right) and DA3b1 (four kinds) | measured as built | yes |
| Controllers on a dashboard (CT1); a tile follows a controller (CT1c) | the page's lines; fewer projects in a month | check stale since NV1 (the test company's 9,908 lines; a month holds every project) | asked from the page | yes |
| OL-3c | Undo gives the charts back | check stale since NV1 (the test company's chart has an alert whose sentence stands beside its figures a while) | the figures compared | yes |
| FR-N | three charts in red | check stale since NV1 (the cost-centre rule read the first company's credits below zero) | a rule out of range on any figures | yes |
| AM1 | the window on a phone | check stale since PHN1 (the pencil in the three-line sheet) | `BARKEY` | yes |
| One row of controls (U16) | filters on a phone; icons on a phone; the dark bar | check stale since observations 358 (a funnel key opens the Filters sheet), 394 and 371 (nothing on a phone's bar and home row has words to fold), and a see-through dark bar | measured as built | (rerun) |
| (the walk's start) | Every page: a short choice is a row of buttons | check stale since NV1 (the test company's one year of CHRs: one short choice, no change line) | the charts' words compared | (rerun) |
| (the walk's start) | phone: no page scrolls sideways as a whole (benchmark) — failing on main | app wrong: the bar's note could not give way and pushed the bar past the window; the benchmark card's column took the width of its "Swipe sideways" line; its source did not wrap | the note gives way, cut with … and whole on hover; the card's column `minmax(0,1fr)`; the source wraps under 1000 (decision 4953) | yes (both pages fit 400) |
| D6 | (crashed on a phone) | check stale since PHN3a (a tile's ⋯ opens its sheet on a phone) | the walk's `TILE` reads the sheet | (rerun) |
| empty start (`tools/check-start.js`) | a file loaded with Upload fills the page | app wrong: an empty page of figures said "Upload, in the bar above" with no Upload anywhere (the bar's went in observation 340) | the page's own Upload, Folder, Drive beside its title (decision 4951) | yes |
| empty start | (the same check) | check stale since CS1 (observation 393: Upload acts at once, no window) | the device's picker, or the window or offer where one stands | yes |

## Decisions
- **4950** (app, the owner's 4874) a living block's Speed row says the preset and the whole time; its list gives each preset's time and the
  time a month or stage takes; the row's hover says the time a month or stage takes (`bkSpeedOf`, `bkSpeedPer`, `templates/editor/blocks.js`);
  the Help's entry `block-speed`, the editor's rule and reference say so.
- **4951** (app) a page of figures with no data (an empty start) draws its title row with the page's own Upload, Folder and Drive
  (`PORTAL.shell.pages.here`), as a page with figures does, and says "Load a file with Upload, beside the title"
  (`templates/views/lib/explore.js`); nothing removed.
- **4952** (app) a list of the KPI engine that counts its members in its title (`def.count`, plan step OL-5) lists only the members it counts:
  one whose figure is nothing under the filters is left out, as the count and the downloaded file (`templates/viewer.js`, `rank`) leave it
  (`templates/views/lib/widgets/kpi.js`). Found on People's "Where people are" (the test company's place "India", cost lines with no hours).
- **4953** (app) on a phone nothing runs past the window: the bar's note gives way, cut with … and whole on hover (`.bar .tools>.note`,
  `say` sets its title, `templates/shell/bar.js`, `shell.css`); the benchmark card's column is `minmax(0,1fr)` and its source wraps under
  1000 pixels (`styles/portal.css`), so its chart swipes inside the card ("Swipe sideways", BX2's kept choice) and the page never does.

After main merged a second time (the data build's DA3g, DA3b3; observations 437 to 439), the blocks either side touched were run again on
the new build, alone: N2, U12, DS1, U17, DM3, S18, CS1 (366, 393), WIN1, PT1, TH1, OL-SD, BG1, BX4, DA3a, DA3c1, DA3b1, DA3c2, DA3c3,
DA3b2, DA3f, DA3b3 and HT8: all pass (HT8's Your documents brought to DA3b3's "Data sources").

After main merged a third time (DA3h, DA3c4a, observations 440 and 448), unit tests 635 OK; the blocks either side touched pass alone
(440, U1, DA3g, DA3a, DT1, DA3h, PT1, DA3c1, DA3c2, OL-3d, DA3b2, DA3b3, N2, CS1 401, U16, S18, U11, U15d, NF1, LD1, LO1, ST2) but two,
both from the data build's DA3c4a (#535, the page of a source of the portal's own, `#data-k-<source>`), on main as on this branch:
- **U17 stops** at "a source's link opens the Data Factory" (its DA3b3 part): a source of the portal's own now opens its own page, where
  the home's `PORTAL.docsKind` is not there, so the block (and a whole walk) ends on an error.
- **The walk's start**, "slide list: every page of the portal has a tick box": the Present window's list holds 29 rows, the five pages of
  the portal's own sources (Budget, Tickets file, People roster, Project plan, List of CHRs) among the slides.
Not changed here: the data build's own pages and checks, in work (DA3c4b); for its coordinator.

## Left, and the owner's choices
- **The app page and the served copy** have no built-in page since NV1, so most shell and home blocks of the walk cannot run there (they
  open Chargeback, Organization, the build's sections or the test company's sources). Their failures are of that kind only; the app's
  own blocks (NV1: the example every browser gets; BX7; the Help; Admin Control; the home's row; one field; Settings' How to) pass.
- **Flaky under load** (each passes alone): HT8's "Both slides move: quick presses" (its pages delivered as slides take longer than its 30 s
  wait) and "A file too large for this device" (the read with room takes longer than its wait); S14b's "a chip of the strip chosen takes its
  step in hand"; S6 Fit Crop (known). The walk's fixed waits are short for a machine running several browsers.
- The served copy is from main d39773e: it does not carry what main merged since (the data build) nor S19's fixes; a new preview from main
  after S19 merges is the coordinator's.
- After main merged a fourth time (observation 441), its two blocks (441, F32) and FR-N pass alone on the new build.

**For the owner to choose** (each option with what speaks for and against it; nothing decided here):
1. **What the walk asks of the app page and the preview**, which have no built-in page since NV1. (a) *Recommended*: mark the blocks that
   open a built-in page as test-page-only, and give the app page and the preview their own short list (the example, BX7, the Help, Admin
   Control, Settings, the home's row): a clean signal on what users open, but the shell is then walked on the test page alone. (b) Walk the
   app page with the example beside it in every block: walks what users see, but many checks read the test company's data and would need
   a second set of expectations. (c) As now: no work, but every full walk reports about thirty failures there that are no fault.
2. **A long note on the top bar on a phone** (4953, built as the smallest fix). (a) Cut with … and whole on hover: nothing runs past the
   window, but a finger cannot hover, so the end of a long note is not read on a phone. (b) *Recommended*: on a phone a long note wraps
   under the bar for its four seconds: read whole, but the bar grows for a moment. (c) On a phone the note as the house's pill at the foot,
   as the editing screen says things: read whole and the bar stays one row, but a new place for the shell's words.
3. **A counted list leaves out a member with no figure** (4952, built): (a) *Recommended*, keep: the list, its count and its file agree;
   a member with nothing under the filters is not shown. (b) Every member shown with its 0 and counted: nothing hidden, but "India 0" in
   "Where people are" reads as a fault.

## The owner's choices, built (step S19b, on `claude/s17-S19b`; decisions 5160 to 5169)
1. **"Own short list"** (choice 1, a): decision **5160**. `tools/check-served.js` reads the page it walks: a page that lists no page
   (`PORTAL.company.pages` empty: `site/index.html`, the preview) runs only the blocks of `tools/walk-app.json`, each alone as
   `tools/check-block.js` runs one; every other block is test-page-only. The list was found by running every block that names no
   built-in page, and the app's own named ones, on `site/index.html`: those that pass there. The test page keeps the whole walk.
2. **"Wrap under the bar"** (choice 2, b): decision **5161**. On a phone (640 and narrower) a long note of the top bar stands under the
   bar across its width, wrapping, for its four seconds, read whole (`templates/shell.css`); it replaces 4953's cut with … on a phone; a
   computer and a tablet unchanged. Decision **5162**: the walk's block "S19b: a long note of the top bar" (390 and 1440), on the app's list.
3. **"Keep as built"** (choice 3, a): decision **5163**. 4952 stands as the owner's choice: a list that counts its members in its title
   lists only the members it counts; one with nothing under the filters is left out, as the count and the downloaded file leave it. No code.
