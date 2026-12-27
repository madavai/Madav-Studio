# The status of section 17 as it stood at the handover from part 11 to part 12 (23 December 2026, ~16:00 UTC), word for word

# Status: section 17 (the slides round) of Madav Studio

Rewritten on 22 December 2026, ~11:40 UTC, by section 17's coordinator, part 10; kept by part 11 since ~16:03 UTC (its log:
`docs/history/handover-section-17-part11.md`). It holds only what is in force.
Everything older, word for word: `docs/history/handover-section-17-2026-12-22.md` (this file as it stood before, with the
blocks START HERE PART 10, PART 9 and all before them), the running log `docs/history/handover-section-17-part10.md`, and
`docs/history/handover-section-17-part9.md`. The working rules are `AGENTS.md`; this project's settings are in `CLAUDE.md`.

## Who coordinates
- **Section 17**: `session_01AxkzwXMnNBXCFzsqpGqsbz` ("Section 17 coordinator, part 11", branch `claude/s17-coordinator-11`), started
  22 December 2026, ~16:03 UTC, by part 10's coordinator on the owner's word ("Start a new session and handover"). Workers, the
  analysis session and the data build's coordinator report to it. Part 10's coordinator (`session_01AxkzwY17CM9cjqHhZkTAW8`) stopped
  at the 70% mark of its context window; it answers a question but starts and merges nothing more.
- **The data build** (its own status: `docs/handoff-data.md`): its FIFTH coordinator `session_01AxkzwaS5fEBkp1SgDSqFz3` (branch
  `claude/data-coordinator-5`, since ~21:30 UTC; the fourth, `session_01AxkzwZz5yHTn9shkD6jDft`, holds nothing any more). It builds
  the table engine since ~00:18 UTC, 23 December (see "Running"). Write to it before a step touches `templates/core.js`, `register.json`,
  `ingest.js`, `sources.js`, `views/data.js`, `shell/documents.js`, `formula.js`, `grid.js`, `cells.js`, `bringin.js`. **It updates the
  one link after each of section 17's merges on the words "update the link" with the commit**, and answers with the version id.
- **The owner's analysis session**: `session_01AxkzwafFRfUnuawzUo47VG` (read-only; observation 476 is its work); open for the owner.
- Older sessions, idle: the capture session `session_01AxkzwaswRWvGQbmvQSZYRF`, the design theme walkthrough
  `session_01AxkzwYWm98mhWzVBgJs6zH`, part 9's coordinator `session_01Axkzwa9QKeJzBVSHkBQuX4`. The draft #657 (the Boards plan) is another session's.

## Main and the link
- **main** at cdc3e174 (#886) or later.
- **The one link**: https://claude.ai/artifact/6U1MCtC7kwLZYehUKNJ8RF (slug `2c42fd61-d9e9-4dd9-86c4-4ea19dc56572`), version id
  1798030077-c97b from main c2fc8571 (23 December ~12:48 UTC): everything merged below up to #860 and the data build's work up to FS1.

## Merged in part 10 (22 December 2026), each checked by the coordinator on the worker's head with main merged in
| Step | Pull request | Decisions | Record | What a person sees |
|---|---|---|---|---|
| TH-A (463, 472) | #706 | 5480-5486 | `docs/briefs/TH-A-build.md` | no section of a theme changes another; Data's own Total colour, Bar colour, two fonts |
| FX7 | #707 | 5510 | the pull request | a dashboard chart's panel button reads "Edit the figures in Data Factory" |
| WR1, WR1b, WR1c | #711, #713, #717 | 5536-5540 | `docs/briefs/WR.md` | `AGENTS.md`, the skill `handoff`, the skills and `checks.md` by role |
| TH-D (469-471) | #718 | 5490-5503 | `docs/briefs/TH-D-build.md` | one card "Background" (`editor/ground.js`), one order of cards, "Ground" reads "Background" |
| TH-F (473) | #720 | 5550-5557 | `docs/briefs/TH-F-build.md` | downloaded files without logos, "Created by", "File made"; a card "The foot" per theme |
| FC1 | #725 | 5430-5439 | `docs/briefs/FC1-build.md` | a card "Build a formula" on a slide's and a dashboard's table (`templates/fcard.js`; the row `fcard`) |
| TH-E (468) | #723 | 5541-5548 | `docs/briefs/TH-E-build.md` | animated logos on slides and in Basics; one rule reads a logo tag by tag |
| TH-G (474) | #721 | 5565-5570 | `docs/briefs/TH-G-build.md` | a theme's Preview shows the whole theme (`editor/preview.js`; `themeOrder()`) |
| TH-B (464), merged by part 11 | #737 | 5511-5534 | `docs/briefs/TH-B-build.md` | the theme chosen in Settings dresses the app (Brand colour, Title font, Reading font; nothing by itself: the mark `app: 1`); readable on every Brand colour; the Hero's card Fonts |
| FX8, merged by part 11 | #735 | none | the pull request | the walk's "Observation 458" check asks the logo's one rule (no product code) |
| TH-C (466, 467, 475), merged by part 11 | #746 | 5577-5584 | `docs/briefs/TH-C-build.md` | Settings > Design themes as small tiles at the Madav card size (logo, name, star, change, copy, delete; rename by a double click); one order Basics, Hero, Dashboards, Slides, Data, Downloaded file; Done and the arrow lead back where the theme was opened from, also over a fresh page (`portal.theme-way`) |
| FX9, merged by part 11 | #750 | none | the pull request | the rulers' menu and every gallery of the editing screen shut at a press elsewhere again (`galAt` handed to `PORTAL.away`, one line of `templates/editor/insert.js`; the fault was #627's); the walk's "Shared company settings" check knows TH-B's mark `app` |
| FX10, merged by part 11 | #753 | none | the pull request; `docs/reference/ui.md` | the list of Insert a figure shuts at a press elsewhere (every menu of the editing screen is handed to `PORTAL.away` at one place, `menuHeld`); on a tablet the Text chip no longer closes the band's editor (`templates/away.js`: what a key on a panel's own ground opens stays with it; `of`); the walk's "Objects on a canvas" waits for "Saving…" to end (a race in the check, no product fault) |
| SP1 (476, step 1 of 5), merged by part 11 | #756 | 5587-5599 | `docs/briefs/SP1-build.md` | a dashboard draws only what shows: a tile of another tab or below the fold is not drawn; the alerts, the weather and the story read figures after the page shows, in short pieces ("Last reading, then refresh": the last reading kept in this browser's `portal.answers`); How to after a fresh load 14.4 s frozen -> 3.1 s, a tab seen before 0.57 s -> 0.09 s (the coordinator's own run); the very first opening in a new browser 10.6 s in 3 stretches -> 9.4 s in 74 short pieces |
| SP2 (476, step 2 of 5), merged by part 11 | #760 | 5600-5607 | `docs/briefs/SP2-build.md` | one draw a change: a tile, a card of the home or a slide that shows another dashboard's figure makes that dashboard's data ready and draws no board of it; when its rows arrive only the tiles that show them are drawn again; an opening draws once (a data source's page too: one line of `templates/views/data.js`). The coordinator's own run: How to after a fresh load 3.05 s frozen -> 1.11 s (tiles drawn 131 -> 21); the app's start in a new browser 1.31 s -> 0.31 s (passes 81 -> 14); the very first opening of How to 9.4 s -> 6.5 s; home and How to again 0.26 s -> 0.15 s; at a window 1500 high Sales after a fresh load is slower (0.48 s -> 0.66 s, 37 -> 46 passes: its alerts are read when it opens, not at the start) |
| EN4 (the engines' audit, row 5), merged by part 11 | #774 | 5620-5624 | `docs/briefs/EN4-build.md` | one way to rename, typed in place everywhere (`PORTAL.inplace`: `edit`, `field`): on the home a presentation's, a dashboard's and a slide's "Rename…" types on the tile (the window that asked only for a title is deleted; a dashboard has Rename now), a folder, a saved view, a step, a look, a page in the show's list (the pencil: one name at a time, Tab to the next), an icon of one's own, the editing screen's top line and strip; Enter and a press elsewhere keep, Escape gives the old name back, an empty name is refused and said; "Renamed: …" with Undo; the guard `namers` |
| EN9 (the engines' audit, rows 16 to 18), merged by part 11 | #772 | 5635-5639 | `docs/briefs/EN9-build.md` | what was just done is said in one place: at the foot in the middle, 8 seconds, Undo beside it (`templates/said.js`, `PORTAL.said.say`), above "+ Add", the insert bar, a phone's tabs; "click again" stands on the button itself, in red, 4 seconds (`sure`); one maker of the corner notices (`corner`); the guard refuses a second maker of any |
| EN2 (the engines' audit, rows 1 and 12), merged by part 11 | #775 | 5610-5616 | `docs/briefs/EN2-build.md` | one menu for the whole app (`templates/menu.js`, `PORTAL.menu`): it opens above its button where there is no room below and never covers it, the arrows go round, a press elsewhere or Escape shuts it; a chart's lists are no longer cut by a small tile; one dropdown chooses a design theme everywhere (a slide's panel, Make it beautiful, the assistant's card too) |
| EN6 (the engines' audit, rows 6 and 19), merged by part 11 | #787 | 5625-5634 | `docs/briefs/EN6-build.md` | one window for the whole app (`PORTAL.win.open`, `templates/win.js`): title and a line under it, a × at the corner, full screen beside it on the large ones (Download and Presentation too), the main button last at the right, the page behind only dimmed, no foot where nothing is confirmed; the two windows to type figures are one; on a phone a chart's window rises from the foot |
| EN11 (the engines' audit, rows 20, 21, 22, 26), merged by part 11 | #808 (#803) | 5650-5654 | `docs/briefs/EN11-build.md` | a picture is taken everywhere by one rule (PNG, JPEG, WebP, GIF, SVG, up to 20 MB, made smaller by the app: `PORTAL.pictures`); a tap on a home tile's bar opens the dashboard and no card flashes; a home tile's bars wear its dashboard's colour; one opener of the browser's database (`PORTAL.dbOpen`) |
| EN5 (row 4) | #808 (#822) | 5670-5675 | `docs/briefs/EN5-build.md` | one list of values to tick (`PORTAL.ticks`): a chart's funnel, "A new chart" and the right panel have the page filter's list: a search, how many lines each value has, the largest first, acting at once |
| EN10 (rows 14, 15) | #808 | 5655-5661 | `docs/briefs/EN10-build.md` | one drag in every list (`PORTAL.reorder`): a line shows where a thing lands, Alt and an arrow move it, what was moved is said with its Undo; one list of pages in Present, Download and the show, with the section names, and the pencil in Present and the show |
| SP3 (476, step 3 of 5), merged by part 11 | #842 (#798) | 5640-5649 | `docs/briefs/SP3-build.md` | every data source is read by columns and what was read of a file is kept between visits: the longest freeze of How to 0.66 s -> 0.24 s in a new browser, 0.18 s on a fresh load, 0.14 s when the browser is opened again; a tab 0.23 s -> 0.08 s (the coordinator's own run; every figure of twelve dashboards the same) |
| EN3 (rows 2, 3, 11) | #842 (#833) | 5662-5669 | `docs/briefs/EN3-build.md` | one small card from a button (`PORTAL.menu.card`), one panel Saved views (`PORTAL.sviews.open`), one gallery of transitions |
| EN8 (rows 10, 13) | #842 (#835) | 5686-5695 | `docs/briefs/EN8-build.md` | one kind of row in every window (`PORTAL.panel.rows`); the cards to start from as small tiles |
| FX11 | #842 (#831) | 5696 | `docs/briefs/FX11-build.md` | nine small faults |
| CL4 (the cleanup, 1) | #842 | 5708-5712 | `docs/briefs/CL4-build.md` | nothing to see: the walk's own small dashboard, 47 walk blocks on it |
| FX12 | #853 (#852) | 5730-5734 | `docs/briefs/FX12-build.md` | a dashboard's HTML file is the dashboard on the screen (the same tiles, tabs, places, look, notes, steps, looks); what the file cannot count stands still and says so; one ⋯ on the title's row; chips wrap on a phone |
| CL5a (the cleanup, 2) | #853 | none used | `docs/briefs/CL5a-build.md` | nothing to see: 71 more walk blocks on the walk's own dashboard |
| SP4 (476, step 4 of 5) | #860 (#849) | 5700-5704 | `docs/briefs/SP4-build.md` | what moves without an end moves only while the place it moves in is in view (`PORTAL.endless`); How to at rest: 300 layouts in five seconds -> none |
| SP5 (476, step 5 of 5: the series is complete) | #860 (#858) | 5705-5707 | `docs/briefs/SP5-build.md` | How to is a measured case, its counts held in `tools/perf/budgets.json`; a window open draws no tile again (`dash.addBlock` 18 -> 12: `tests.test_budgets` is green). The longest freeze since before the series, 900 high: first opening in a new browser 4.12 s -> 0.12 s, a fresh load 3.71 s -> 0.10 s, a tab not seen 0.58 s -> none, home and back 0.66 s -> 0.07 s; "No freeze over 0.2 s" is reached in every act measured on this machine (a slower computer, a phone and the link are not measured) |
| CL5b (the cleanup, 3) | #860 | none used | `docs/briefs/CL5b-build.md` | nothing to see: 21 more walk blocks moved; seven checks behind the app mended |
| FX13 | #874 (#861) | 5755-5761 | `docs/briefs/FX13-build.md` | every dashboard made from a file: its own figures in the home's "Add a block", a spreadsheet of its lines in Download, From and To of "what changed" in a downloaded HTML file; a dashboard's slide in a presentation file holds no tool of the page |
| CL5c, CL5e (the cleanup, 4 and 5) | #874 (#868) | none used | `docs/briefs/CL5c-build.md`, `CL5e-build.md` | nothing to see: 34 more walk blocks moved |
| CL5d (the cleanup, 6) | #875 | none used | `docs/briefs/CL5d-build.md` | nothing to see: the walk's three largest blocks are 86 small ones, off the old pages |
| EN7 (rows 7, 23) | #886 | 5676-5685 | `docs/briefs/EN7-build.md` | "A new chart" and "Change a KPI" hold the right panel's own cards (`PORTAL.optRows`); one list of a chart's forms; one answer for a chart's ideas |
| FX14 | #886 (#878) | 5765-5772 | `docs/briefs/FX14-build.md` | each dashboard keeps its own filters; "Two months of your choice" on every dashboard; the report and the show without the page's tools; the first return to the home without a stop |
| FX15 | #886 (#880) | 5775-5779 | `docs/briefs/FX15-build.md` | the presenter window no longer ends the show; "Saved filters" on the home's tile; a tile's notes in French and Spanish |
| CL5f | #886 (#881) | none | the pull request | nothing to see: the walk's list held by a check |
| Observation 476 | #709, #716, #743, #763 | none | `docs/briefs/OB476-analysis.md` | captured only: why a large dashboard freezes, five steps and a ninth cause |

## Running
- **THE NEXT MERGE IS ONE JOINED HEAD THROUGH #889** (`claude/s17-CL5g`, joined by CL4's worker `session_01AxkzwbRH523kkxRe6EpXyJ`): main cdc3e174, CL6
  (#885, c23376e4, final: Review, the story and Follow out, a full row on a second line, the scorecard and the pies inside their tile;
  `session_01AxkzwYqs6pkBtrueGPoxne`, decisions 5713-5719), FX16 (#895, cbaf4e1, final: `session_01AxkzwbXkG97zpH42iXaxvq`, 5780), CL5g (the last walk blocks) and
  two walk checks behind in French (S13b, S13c). Whole check once, "merging now" to the data build, merge, close #885 and #895, archive.
  **For the owner's host: `objects/rules.js` changed (FX16, CL6): the object must be published with the store.**
- **Leftovers named by CL6**: a list of bars in a two-column tile runs out of it at 1024; a controller in a narrow tile of a downloaded file.
- **What the whole check on FX14 with FX15 (9434257f) found**: the page 2.5 KB over `beforeAppKB` (6,430; mended, and EN7 takes about 18 KB off), OL-3c (the
  check was behind), the late check on a loaded machine (mended), `tests.test_load` (a real fault of paging: FX16).
- **CL7 is BUILDING with the stronger model** (`session_01AxkzwZ44a9wEEgE5N31bs8`, #888; its list and the eight points decided: `docs/briefs/CL7-build.md`; the
  data build agreed to its lines, `shell/watched.js` included). It goes in after #889.
- **The stronger model is available again (the owner, 23 December, ~14:33 UTC: "Fable credits are back. For high-complexity sessions,
  feel free to use Fable.")**: CL7 has it, CL8 is started with it; small and middle steps stay on the standard model.
- **CL8 may start once CL6 and CL7 are on main** (every walk block that stays has moved with #889, but the two of the data build's TE2d; what
  each block still names: `docs/briefs/CL5g-build.md`). After CL7: a small step gives the few tile notes FX15 left in English their French and
  Spanish (its record lists them).
- **The whole check takes about 11 minutes**: the unit suite by module and every `tools/check-*.mjs`, side by side in three copies of the
  repository (a script of the coordinator's scratchpad, `whole2.py`; `tests/` itself is unchanged).
- **FX14** (`docs/briefs/FX14.md`): what FX13 found (all file dashboards keep their filters under one name; "Two months of your choice" only on the
  built-in pages; small faults of a file, a report and the show); built by FX13's worker, before CL8.
- **FX15** (`docs/briefs/FX15.md`): the presenter window that ends the show, and four smaller faults CL5d's worker found; started ~13:10 UTC.
- **Then**: CL8 (the old pages), CL9 (readers, jobs, data, the test company, what is left over); the full walk once; the complete list. **The
  data build agrees that section 17's workers take the lines out of its files in CL7, CL8 and CL9** (its conditions stand in the three briefs);
  write "starting CL8", "starting CL9" to it. Its own next: TE2d, TE4a, TE3b, TE4b, FS2b, FN1.
- **All known failing walk checks were behind the app and are mended by CL5b** ("A dashboard's steps", RN1, "Looks", DT4, "Spotlight while
  presenting", 457, EN10's race: three undeclared names shared by four windows).
- **#842 had one check behind on the app's page, found as it merged**: "Observation 457" waits for the mark `kept` on a message that now
  carries `dash`; the app is right (Undo gives the old figure back in half a second). CL5b mends the check.
- **What went well: steps that are ready together are joined by their workers into one head, checked whole once, and merged as one pull
  request** (#808 first).
- **SP3 (observation 476, step 3 of 5)**: what it does and the numbers are in the running log (~05:12 UTC). **Then SP4** (animations),
  **SP5** (How to as a measured case): one after another, never two at once (the same files).
  **SP2's question for the owner, not blocking**: a tile that shows a figure of one of the BUILT-IN pages (Chargeback, Projects,
  People; the test company and a company that lists its pages: the app people open has none) still has that page mounted with its
  board. Drawing none of its tiles until it is opened only moves the work (a block added on a slide 34 passes -> 25, opening
  Chargeback after it 30 -> 39; 64 in all either way) and would need three ceilings of `dash.open` raised in
  `tools/perf/budgets.json` (`cube0` 35, `sums` 35, `strKB` 1600): the owner's word; if wanted, built with SP5.
  **SP2 left, said in its record**: a slide whose charts come from several dashboards still draws itself whole when each one's rows
  arrive (`views/lib/slide.js` `again`); found and not mended, for FX11: charts of other pages put on a dashboard by the assistant
  all get the id "undefined" (`widgets/heads.js` `foreign`), so of two only the first is there after a reload.
- **Merges to main go one at a time between the two builds**: each coordinator writes "merging now" and "merged" to the other (site/
  conflicts at every merge otherwise).
- **The page before the first screen**: 6,224.9 KB since the data build's WL1; the ceiling `beforeAppKB` is 6,430. What stands after the
  shell is asked through `PORTAL.late.ask(id, fn)`, `comes(id)`, `of(id)` (`.claude/rules/build.md`, `tools/check-late.mjs`).
- **The coordinator's branch is squash-merged: after each of its merges take `origin/main` back in AT ONCE, and stop at any conflict or
  marker before a commit** (a chained command left markers on main twice on 23 December).
- **For SP3 (answered 23 December)**: the line `mark` in `templates/ingest.js` is agreed by the data build's coordinator, with the
  rule that the name of a file's answers is the mark TOGETHER WITH a print of the head's parts that `derive` and the lines read
  (`calc`, `links` and the linked sources' marks, `names`, `cols`, `dims`, `sums`, `avg`, `month`), nothing kept where the mark is
  ""; the count of Needs attention following "Last reading, then refresh" (`QBOOK`, `qualSoft`) is kept (built before the owner's
  observation 477; it falls away with the cleanup); sparing the read of a borrowed dashboard's rows is NOT done in SP3 (it needs an
  engine made from names alone: a step of its own if wanted). **For the owner with SP5**: 300 answers are kept a record (the
  built-in pages' rule); How to's twelve tabs make 703, so 374 are asked again on a second visit, each a short pass; about 800
  would ask nothing again (about 2.7 MB of the browser's store for How to).
- **The owner's analysis session measures "Only at the end" (his choice there)**: when SP5 is merged and the link carries it, send
  `session_01AxkzwafFRfUnuawzUo47VG` one line (the main commit and the link's version); it runs the analysis's journey once
  against "No freeze over 0.2 s" and reports to the owner and the coordinator.
- **The data build, for this status (23 December)**: its TE5 (the owner there: "Tables on dashboards only as a view of a data source
  … do this in your build list"): a dashboard's table shows a data source, a table is typed by hand in the Data Factory alone,
  typed tables on dashboards become small data sources once; slides keep theirs. No step of section 17 builds on a typed table on a
  dashboard. For the cleanup's list of what hangs on Needs attention, from that coordinator: DA5b's "In the data" group in the bell
  (`srcFound`, `PORTAL.sources.attn`), the bell on a data source's page (DA3f), the watch's notices told through the bell; a
  source's health keeps two homes that do not depend on the list (its tile's line on the home, `.doc-health`; the Checks tile on
  its page), so the question to the owner is only its line in the bell's list. EN8's two row kinds for TE3: `docs/briefs/EN8-notes.md`.
- **(As it stood: EN2, #775, EN4, #774, and EN9, #772, are merged; EN6 is next) beside the 476 series (the owner, 23 December 2026, ~00:05 UTC: "Then why have you stopped?
  Put workers to work and complete everything so that we can go to 19.")**: so every step whose files allow it runs at once (five
  workers at most), not one after another. Each brief is in the repository: `docs/briefs/EN2.md` (one menu, `PORTAL.menu`, and the
  theme dropdown everywhere; rows 1 and 12; decisions 5610-5619), `EN4.md` (every name through `PORTAL.inplace`; row 5; 5620-5624),
  `EN6.md` (one window, `PORTAL.win.open`; rows 6 and 19; 5625-5634), `EN9.md` (one message at the foot, "click again", the notices;
  rows 16 to 18; 5635-5639); branches `claude/s17-EN2`, `-EN4`, `-EN6`, `-EN9`; the standard model (EN2 and EN6 high, EN4 and EN9
  medium); the sessions: EN2 `session_01AxkzwaSoLCnsfPpzCCksnr`, EN4
  `session_01AxkzwZPJTKzHhrPWrKNVT8`, EN6 `session_01AxkzwbBikQ5Knq7WPvMETe`, EN9 `session_01AxkzwZ2ZXQpiCWcVkebLKT` (started ~00:10 UTC). The data build's coordinator is told (the EN steps change in its files only the lines
  that build a menu, a window, a rename or a message, and name them). **EN3 (row 3) does NOT rebuild the Needs attention panel: the owner takes it out of the code (observation 477); Saved
  views alone.** **The order that still holds** (`docs/briefs/EN1-audit.md`,
  part 9): EN3 and EN5 after EN2 is merged; EN7 after EN5 and EN6; EN8 after EN6; EN10 after EN9; EN11 after EN4 (both change the
  home). When a worker reports: the check as under "How a step is checked", the merge, then the next step that became free starts at
  once. Reviews are one at a time (one unit suite at a time); after each merge the others merge main and rebuild `site/`.
- **The data build builds the table engine since ~00:18 UTC, 23 December (the owner there: "Yes, start building the table
  engine.")**: DH1 runs (`session_01AxkzwZr9VJX8FBbacXpCna`, `claude/da-dh1`: a data source's head in `templates/views/data.js`,
  where EN2, EN4, EN6 and EN9 change their own lines), TE1a is in review there (#779). **THE DATA BUILD OWNS THE WHOLE TABLE ENGINE (the owner there, 23 December, asked which of the
  two builds: "Data build owns it"; `docs/handoff-data.md`, #790)**: everything that is a table or a sheet is the data build's, a
  slide's and a dashboard's table included: **TE4 is a data worker's step, section 17 writes no brief for it**; the table's files
  are that build's to change (`templates/canvas/tables.js`, `canvas/tabletools.js`, `canvas/slides.js`'s `tlook` and `sparkCols`,
  `templates/editor/tables.js`, `editor/tabletools.js`, the table's rows of `editor/head.js`, `views/lib/widgets/tables.js`,
  `templates/fcard.js`, `cells.js`, `grid.js`); every other file of `templates/canvas/`, `editor/`, `present/` stays section 17's.
  **EN5, EN7 and EN8 leave the table's parts alone** (sent to that coordinator, 23 December: EN5's row 4 for a table's column, the
  whole of it; EN8 offers `PORTAL.panel` the two row kinds TE3 needs once that coordinator sends their spec; EN7 has no table part
  known). **So EN5 is no longer held for TE1a: it waits for EN2 alone.** What follows in this item is the cut as it stood before. The owner answered D-22, D-23 and D-24 there ("go
  with your recommendation") (`docs/handoff-data.md`, "The owner's answers to D-22, D-23 and D-24"). D-23, the owner: "I do not want to
  see two engines: one table engine ... Whenever a user draws a table, be it in a dashboard, be it in a presentation, be it in a data
  source, or be it in future capabilities, it has to be one engine"; nothing a table has today is deleted. **The cut agreed between
  the two coordinators (23 December, ~00:16 UTC)**: TE1 (a data worker: the one cell shape and its pure rules in `PORTAL.cells`,
  the table's pure rules MOVED word for word out of `templates/canvas/tables.js`, the canvas answering under the same names); TE2 (a
  data worker: `templates/grid.js` `sheetEdit` draws all of it); TE3 (a data worker, after EN8: the panel through `PORTAL.panel`);
  **TE4 (a worker of section 17, after EN5 and EN8: a slide's and a dashboard's table ask the one engine; the 60 by 12 limit ends
  with its budgets, the owner's ceilings)**; DH1 (a data worker, after EN2 and EN6 are merged: `views/data.js`). In
  `templates/canvas/tables.js` one step at a time: whichever of TE1 and EN5 starts first is merged before the other starts (the data
  build's coordinator says when the owner starts it). This is a round of its own: it does not hold section 17 open.

## Next, in this order (the owner's words; nothing below is started)
1. **The themes round's twelve observations (463, 464, 466 to 475) are all merged** (TH-A, TH-D, TH-F, TH-E, TH-G, TH-B, TH-C).
   Proposed by TH-C's worker, not built, the owner's to release: pressing a star where the page must open afresh ends on the page
   under the window, as does "The build's settings: Go back" (keeping the person in the list is a small change by TH-C's rule);
   Delete on a theme acts at once with no Undo (the mock shows one).
2. **Small follow-ups**: see item 4 (the two faults go to FX11; the three proposals wait for the owner).
3. **Observation 476's series**: SP1 (#756) and SP2 (#760) are merged; SP3 is building (see "Running"); SP4 and SP5 after it, one at a time, in
   the KPI engine's files (`docs/briefs/OB476-analysis.md`, parts 4 and 6; `docs/briefs/SP1-build.md`, "For steps 2 to 5"). The
   ceiling "No freeze over 0.2 s" is NOT reached yet (after SP2 an opening's longest task is 0.7 to 0.9 s): SP3 is what brings it. Not measured yet:
   inside the artifact service's own frame, the owner's computer, a phone.
4. **EN2 to EN11** (`docs/briefs/EN1-audit.md` parts 8 and 9): EN2, EN4, EN6, EN9 are building (see "Running"); then EN3, EN5
   (after EN2), EN7 (after EN5 and EN6), EN8 (after EN6), EN10 (after EN9), EN11 (after EN4). The data build's D-23 (one table engine,
   one right panel) meets EN3, EN5, EN7 and EN8: its coordinator proposes a cut before any brief of its own.
   **A small worker FX11, when a place is free**: the two faults among the follow-ups (on a phone a tap on a cell of a chosen table
   takes no cell in use; the walk's N15c block's timing race), SP2's finding (the id "undefined" of a chart of another page put on a
   dashboard by the assistant) and EN4's (a slide renamed in the show's list keeps that as a page label, the slide's own name does
   not change: its worker recommends renaming the slide; the owner's word first), and EN9's two: the walk's "A design theme's Look and
   Main" fails on main's app page (6 of 6 runs; EN6's worker saw the same); `shell/languages.js` names "Undo" twice in French, the
   long "Annuler la dernière action" wins on every Undo button where "Annuler" would read better. EN6 adds two walk blocks that fail
   on main alike: RL1b in the dark, and "The file acts stand in the Data Factory alone" (stops after 8 checks). The three proposals nobody asked for in the owner's words (a Preview
   button in the section Hero; staying in the list of themes after a star that needs a fresh page; an Undo for deleting a theme) are
   NOT built: they wait for the owner's word and do not hold section 17 open.
5. **The cleanup, in steps**: CL4 (the ground; building), then the walk's other blocks moved in batches (CL5a, b, ... by CL4's record), CL6
   (Review, Tell it as a story, Follow one thing out; the second line of observation 479: `docs/briefs/CL6.md`, after EN7) and CL7 (Needs
   attention with everything about out of range: `docs/briefs/CL7.md`, after SP4 and CL6), then CL8 (the old pages: `docs/briefs/CL8.md`, when
   every walk block that stays has moved) and CL9 (readers, jobs, data, the test company, what is left over: `docs/briefs/CL9.md`).
   **The cleanup** by the owner's seven answers (`docs/briefs/CL2-list.md` part 7): first move the walk blocks off the old pages; never
   while another worker adds walk blocks.
   **The owner added four removals to it (23 December 2026, observations 477 and 478; chosen "With the cleanup at the end")**, each
   "Out of the code": **Needs attention with "Everything about out of range"** (the bar's triangle and its list, the home's warning
   marks, the line "N KPIs out of range" on a dashboard, the red and amber marks on tiles, the ranges set on a KPI), **Review**
   (`templates/review.js`, the row `review`), **Tell it as a story** (`templates/storytell.js`, `shell/tell.js`, the row `story`) and
   **Follow one thing** (`templates/follow.js`, the row `follow`). **Actions and decisions is kept.** The cleanup's brief first lists
   everything that hangs on each; what was not named to the owner and hangs on the alerts (the weather of the business, the
   notices, the story's steps, a data source's health of step DA5b: the data build's coordinator is told) is asked before it is
   cut. Until then the speed steps keep the alerts working as they are and build nothing new for them.
   **And observation 479 (the owner, 23 December; "With the cleanup at the end")**: a row that is full goes on a second line, never
   scrolls sideways: chosen "Filters and a tile's icons" (the page's row of filters, `.xp-headmain .filters`; the small icons of a
   tile's head, `.panel-head>.wg-hr.rf-scroll`; `templates/rowfit.js`), "Phone stays as it is" (from a tablet's width up); it
   replaces the last resort of step U16 (observations 124, 131) for those two rows.
6. **The full walk** once (the skill `full-walk`), its fixes handed to workers; then the complete list of section 17; then section 19
   (`docs/plan-editor.md`) on the owner's word.

## Waiting for the owner
- **WRITE TO THE OWNER ONLY AT A MERGE (23 December 2026, ~15:38 UTC): "I clearly said the coordinator gives me details only when the session
  is merged. What is accomplished? Where to check? Don't waste tokens by repeating the same topic of your work sessions here."** One short
  summary a merge: what is accomplished, where to check. A turn woken by a worker, a check or GitHub ends with a word or two, never a report.
- **THE OWNER IS AWAY; HIS STANDING WORD (23 December 2026, ~04:55 UTC): "I will be away from the laptop. If you have any questions
  for me, I will go with your recommendations. Do not wait for me. Do not stop for me. Go ahead with your recommendations."** So a
  question that comes up is decided by the recommended answer, written down with it (here and in the running log) and told to him in
  one list when he is back; no prompt is raised meanwhile. The workers' calls below, each built as its worker recommended, stand as
  built by this word; he may still change any of them. What he has ruled out stays ruled out, and what cannot be undone (data deleted,
  a ceiling raised beyond his words) is not done on it.
  **Decided so far by this word** (the list to tell him): (1) SP3: a tile's marker of ideas comes in a moment after the tiles, so How
  to opens without the last 0.2 s stop. (2) The built-in pages keep their board when a figure of theirs is asked elsewhere (SP2's
  question: nothing gained; they leave in the cleanup). (3) 300 answers are kept a record (SP3's question). (4) What hangs on "out of
  range" and was not named to him leaves with it in the cleanup, since it cannot work without the ranges: a tile's breathing, beating
  and trembling, and the weather of the business; the notices that need no range (a record, a spike) stay; a data source's health
  stays on its tile and on its page, only its line in the bell's list goes. (5) A slide renamed in the show's list renames the slide
  itself (FX11). (7) The home's Present starts with every page switched on, as Download does (it opened with everything off: FX11,
  5696). (8) The sticker "Per person" leaves with the old pages: in today's app it is always greyed (CL4). (6) French: "Annuler" alone on every Undo button (FX11).
  (9) What only the built-in pages can do today (the home's Figures, a spreadsheet of a dashboard's lines, the choice of two months in
  a file) is built for every dashboard made from a file before those pages leave (FX13). (10) In a downloaded dashboard a tile the file
  cannot count (another dashboard's chart, a calculation, a controller) stands still and says so (FX12); making those live is his to say.
  (11) SP4's three: a page opened again starts its animations anew; a breathing tile no longer pulls its connector; a clock out of view
  is not written each second.
- **The owner's standing word on merging (22 December 2026, ~17:50 UTC): "I approve the merge every time you finish a build and
  pass."** So a step that passed the coordinator's check is merged without asking; if the session's auto mode refuses a merge call
  again, the owner is told once, with this word quoted.
- **The owner's word on the round's length (~17:45 UTC, asked after "I see this is never-ending"): "Everything as ordered"**: no
  earlier closing point; TH-C, the follow-ups, 476, EN2 to EN11, the cleanup, then the full walk and the complete list.
- **The workers' unconfirmed calls: the owner chose "One by one" (~18:15 UTC)**: TH-B's thirteen first, then TH-C's six, SP1's
  seven, TH-D's nine and "Ground" outside the editing screen, TH-F's four, FC1's four, TH-E's two, TH-G's five (51 in all), and
  since then SP2's five (`docs/briefs/SP2-build.md`, "Calls made"), EN3's five, EN8's six, EN5's four (`docs/briefs/EN5-build.md`; and may `CLAUDE.md` name `PORTAL.ticks`), EN10's four (`docs/briefs/EN10-build.md`), EN2's six (`docs/briefs/EN2-build.md`; the sixth: may `CLAUDE.md` name "a menu through `PORTAL.menu`" under "One central component per thing"), EN11's three (`docs/briefs/EN11-build.md`: a moving picture over 3 MB; a GIF inside a template's slide file; a small animated picture put on a slide by hand stands still now), EN9's two (`docs/briefs/EN9-build.md`: "Your change is kept" at the foot too, 8 seconds in place of 10, no Close; a hint has no Undo and what waits stays longer), EN6's six (`docs/briefs/EN6-build.md`, once merged) and EN4's four (`docs/briefs/EN4-build.md`: an empty name no
  longer takes a given name off, the words say how its own comes back; the show's pencil opens one name at a time; a slide standing
  by itself on the home has Rename too; renaming from the home drops a name the front page gave that tile, Undo brings both back):
  85; each answer is written
  into `docs/observations.md` under "The owner's choices on the builds of 22 December 2026" and counted here. **None is answered
  yet: the prompt was shown three times (~18:25 and ~18:45 UTC with TH-B's first four, ~19:40 UTC with the first one alone) and
  closed each time, the session restarting, before an answer.** The owner is told in words; the coordinator does not raise the prompt
  again by itself: it asks when the owner says so, one question a prompt.
- **Calls the workers made, told to the owner, not yet confirmed** (each list is in the step's record and in
  `docs/history/handover-section-17-2026-12-22.md`): TH-D's nine, and whether "Ground" also changes outside the editing screen (the
  show's option "Ground of the slide", the Templates screen's sentences); TH-F's four (slides as a web page get no foot; a PDF report
  takes its last sheet's theme's foot; Follow Basics lets typed words go; "My theme" where Standard was the default); FC1's four;
  TH-E's two (an SVG given to the band is cleaned too; the PDF report prints the still); TH-G's five. Confirmed already: TH-A's five.
- **The owner's own two tests**: Brenvo on the phone (435); the laptop-to-phone round trip (the host's two bindings, `docs/access.md`).
- **Trying the owner's own animated logo file once** (not in the repository).
- **Five sentences of skills that still speak to every session** (publish, tell the owner; found by WR1c: `full-walk` description and
  step 2, `check-step` lines 9, 10, step 8 and its last line, `merge-and-report` step 1, `swap-in-data`): proposed for the later
  rule-files brief that `docs/briefs/WR.md` names.

## Known to fail on main (for the full walk; not from any step of today)
`tests.test_budgets` (dash.addBlock cube0 and sums 18 > 16); the walk's "Your data sources, a place to act on data" (U17: on a phone, dark, French, "Utilisée sur"), "Older sources" (DM3, two checks) and "The mock compared, section 16 closed" (S18: "Used on") fail on main a887a15's test page, each alone (the Data Factory's pages: told to the data build's coordinator, 23 December ~01:41 UTC); `tests.test_split` flaky ("execution context was destroyed", right after the Help checks, about one run in three, also alone: a race in the check or in a reload the app makes there; the data build's coordinator saw the same); walk blocks
"The editing screen's frame" (the Hand chip folds into More), "Spotlight while presenting" (the double click on a presented
dashboard's tile), "RN1" check RN1c (on a phone the pill Add meets the note); S14b and S6 flaky under load; TH-A's block can miss a
check when several browsers run at once (it reads what is kept before the save). In a downloaded file read in the dark, living blocks
keep their light colours.

## How a step is checked before its merge (what part 10 did, and learned)
- In a worktree at the worker's head with `origin/main` merged in (LOOK at every conflict outside `site/` before `git add`: a text both
  sides added is kept on both, e.g. `tools/walk-app.json`, `docs/adr/index.md`; only the walk's blocks named in `tools/walk-app.json` run
  on `site/index.html`, any other block ends there with a Node error): a fresh build equals `site/`; `python3 tools/tokens.py --check`; the
  `tools/check-*.mjs` of the files touched; **the whole unit suite** (about 15 minutes; run one suite at a time, a second one makes
  browser tests fail by load); the step's walk block on `.test/index.html` and `site/index.html` and its neighbours
  (`node tools/check-block.js "<a block's first line>" "<the next block's first line>" [file]`); the screens looked at in light, dark
  and at 390; then the pull request merged pinned: `gh api -X PUT repos/DTCKit/DTCKit/pulls/N/merge -f merge_method=squash -f sha=<head>`.
- **After merging main by hand**: `rm -rf site && git checkout origin/main -- site`, rebuild, `git add -A site`; for a text both sides
  added to keep both, then `node --check tools/check-served.js`, load every JSON file touched, and count the walk's block headers
  against both sides (a merge split two blocks once; each was rebuilt whole from its side).
- **Rule files at their line limit** (under 200): `.claude/rules/canvas.md` 199, `data-page.md` 198. Two steps that each add a line
  pass alone and fail together: run `tests.test_rules` again after every merge of main.
- A worker's message can arrive late or not at all: what a worker must know is also written here and in `docs/observations.md`.
- After a merge: "update the link" to the data build's coordinator, archive the worker, record it here and in the running log, tell
  the owner in a short summary with a picture.

## Numbers
- **Next free decision number: 5785** (FX15 holds 5775-5784, FX14 holds 5765-5774, FX13 5755-5764, CL9 5745-5754, CL8 5735-5744, FX12 5730-5734, CL5a 5728-5729; CL7 holds 5720-5727, CL6 5713-5719; CL4 holds 5708-5712; SP5 holds 5705-5707, SP4 5700-5704, FX11 5696-5699, EN8 5686-5695, EN7 5676-5685; EN5 holds 5670-5675; EN3 holds 5662-5669; EN10 holds 5655-5661; EN11 holds 5650-5654; SP3 holds 5640-5649; EN2 5610-5619, EN4 5620-5624, EN6 5625-5634, EN9 5635-5639; SP2 used 5600-5607; SP1 used 5587-5599; 5586 was given to FX9 and FX10 and not used; TH-C used 5577-5584, 5585 was given and not used; 5576 is the owner's rulebook step #745) (5575 is the owner's rule of #736; 5504-5509, 5549, 5558-5564, 5571-5574 were given and not used; TH-B holds 5511-5535).
- **Next observation number: 480.**
