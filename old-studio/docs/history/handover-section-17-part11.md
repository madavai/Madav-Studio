# Section 17, part 11: the coordinator's running log

Part 11's coordinator is `session_01AxkzwXMnNBXCFzsqpGqsbz` (branch `claude/s17-coordinator-11`), started 22 December 2026, ~16:03 UTC, by
part 10's coordinator (`session_01AxkzwY17CM9cjqHhZkTAW8`) on the owner's word ("Start a new session and handover"). What came before:
`docs/history/handover-section-17-part10.md`. Where things stand at any moment: `docs/handoff.md`. Every merge and every choice of the
owner in part 11 is logged below.

- ~16:04 UTC: the start state checked against the repository and the sessions. main 7569c93 (#733, part 10's handover, merged; the
  status already named this session). Open pull requests: #726 (the data build's DA5a), #657 (a draft, another session's). TH-B's head
  3d5ef14 on `claude/s17-TH-B`, main 63a3985 merged in, no pull request; its worker idle. The owner told in a few lines and a table.
- ~16:06 UTC: worker FX8 started (`session_01AxkzwZcirJwE9MPBfVz6iB`, `claude/s17-FX8`, the standard model at medium): the walk's
  "Observation 458" check brought to the logo's one rule (decision 5542), no product code.
- ~16:07 UTC: the data build's coordinator: it stays the one link's last writer; its workers DA5a, DA4e1, DA4g2 and their files; it asks
  to be told before a merge that changes `shell/themes.js`'s `PORTAL.shell.pages` line, `kpihost.js` or `formula.js`.
- ~16:10 UTC: FX8 reported with #735 (head 6adaa32): one condition of `tools/check-served.js`; the carried logo equals
  `PORTAL.filelook.logoSrc` of it and that reading read again by `htmlLogo` gives itself; no decision taken.
- ~16:20 UTC: the analysis session: its third notes on `claude/s17-analysis` (head 1b60532d): the published link measured on the
  owner's word "Measure the link"; the link freezes exactly as the app on main; no pull request opened by it.
- ~16:25 UTC: the owner: the handover rule changed (#736, decision 5575: a coordinator hands over by itself; at 60% it brings the status
  up to date and carries on, at 70% it starts the new coordinator itself and tells the owner in one message); 5575 is used; five
  questions answered in five lines, nothing changed for the answer.
- ~16:05 to 16:45 UTC: TH-B checked in a worktree at 3d5ef14 with main merged in. The whole diff read (the brand's rule and its twin,
  the canvas's tokens, the store's mark, Settings, the themes' list, the Hero, the file's look, about sixty rules of the two
  stylesheets, the rule files). A fresh build equals `site/`; `python3 tools/tokens.py --check`; `check-store`, `-cards`, `-dlook`,
  `-filelook`, `-workspace`, `-core`, `-register`, `-help`, `-history`, `-canvas`, `-bringin`; the whole unit suite: 667 tests, one
  failure, the known `tests.test_budgets`. Walk blocks on the test page, all passing: TH-B (175), DT2 (99), DT3 (137), TH-A (60), TH-G
  (77), DT1 (71), DT4 (66), TH-F (43), DT5 (72), TH-D (17), TH-E (14), Settings' Font (11), Design themes (12), Madav by default (9),
  The house theme kept everywhere (9), One default colour and Pick a colour (7), Settings compact (10), The colour window (12), A
  dashboard may wear a design theme (8), the front page's band (12), The band: its own pencil (13), The bottom rail (35); "Observation
  458" 9 of 10 (the known check). On the app's page, all passing: TH-B (175), DT2 (99), DT3 (131), TH-A (54), TH-G (77), DT1 (71), DT4
  (66), TH-F (42), DT5 (72), TH-D (17), Settings' Font (11), Design themes (12); "Observation 458" 9 of 10. The screens looked at:
  the home, Settings, the Design themes window with Madav's blue, `#FFE066`, `#101820` and `#7A5AF8`, light and dark, at 1440 and 390:
  Madav's tokens unchanged in both faces (`--acc` `#06AEFE`, `--acc-strong` `#0586C4`), the pale brand's words dark on its fills, the
  very dark brand lightened in the dark face (`#919598`), the violet `#9A82FA` there. Pull request #737 opened as a draft.
- ~16:45 UTC: with main 57834ac and FX8 merged in too (locally): the build clean, `tests.test_rules` passes, "Observation 458" passes on
  both pages (10 and 10). TH-B and the data build's #726 meet only in `site/`.
- ~16:35 UTC: **the merge call was refused by the session's auto mode** (the first one tried: the analysis notes). Nothing merged. The
  owner asked (~16:50 UTC) for the word to merge #737, #735, the analysis notes and the status (#740); TH-C's open point (rename by a
  double click) is to be asked once TH-B is merged.
- ~17:10 UTC: the data build merged DA5a (#726): TH-B's `site/` no longer merges into main.
- ~17:43 UTC: the owner asked for a status report ("I see this is never-ending"). Given: 8 of the 12 theme observations merged, 464
  checked and waiting, 466, 467 and 475 in one last step (TH-C); about eighteen steps left in the section. Asked as two prompts.
  **The owner: "Merge all four"; the round's closing point: "Everything as ordered".**
- ~17:45 UTC: TH-B's worker asked to merge main, rebuild `site/`, run the quick checks and push. **#735 (FX8) merged (main 6fddaf2)**;
  the worker archived. **#743 (the analysis notes on 476) opened and merged (main 7951127)**; the analysis session told.
- ~17:50 UTC: **the owner: "I approve the merge every time you finish a build and pass."** Written into the status as the standing word.
- ~17:50 UTC: the data build's coordinator asked to hold its merges that change `site/` while TH-B lands (main had moved three times
  in half an hour). TH-B's worker pushed dbac554, then f1fc2d9 (main 0a87cde merged in). The coordinator's re-check on that tree: the
  merge clean, 346 walk blocks (main's 345 and TH-B's), a fresh build equals `site/`, the token check, `tests.test_rules`,
  `tests.test_brand`, `check-store`, `-cards`, `-dlook`, `-filelook`, `-core`, `-register`, `-help`, `-datarules`, `-grid`; on the test
  page TH-B (175), DT2 (99), TH-G (77), Observation 458 (10), Settings' Font (11); on the app's page TH-B (175), Design themes (12),
  Observation 458 (10): all passing.
- ~17:58 UTC: **#737 (TH-B) merged, pinned by f1fc2d9 (main b6b1639)**; the worker archived; the hold lifted; "update the link" with
  b6b1639 written to the data build's coordinator.
- ~18:00 UTC: worker TH-C started (`session_01AxkzwWznKdtTWmaDSRM1yA`, `claude/s17-TH-C`, 5576-5585, the standard model at high).
- ~18:00 UTC: the data build's coordinator: the one link updated from b6b1639, version id 1797962443-1e1b; the owner told it to
  start no new data worker (it finishes DA4e1 #739 and DA5b #742, then stops). #740 (the status) merged (main 1c466cf). Main's
  `AGENTS.md` and `CLAUDE.md` changed (#745): a Reviewer role; here the coordinator reviews itself (`CLAUDE.md`); a coordinator does
  not end with proposed next steps, it builds on.
- ~18:15 UTC: **the owner: the workers' 38 unconfirmed calls "One by one"; a theme's rename on the small tile "Double click the
  name".** TH-C's worker told.
- ~18:25 and ~18:45 UTC: the prompt with TH-B's first four calls shown twice; each time the session's worker process restarted
  before an answer (the tool: "nobody refused it"). Not asked a third time at once; the build went on.
- ~18:43 UTC: the data build merged DA4e1 (#739, main 88d0862) and updated the link: version id 1797964938-6bab.
- ~18:58 UTC: TH-C reported: #746, head 41c3ef9 with main 88d0862 merged in; six calls for the owner; decisions 5577-5584; found on
  main, not its own: the "Shared company settings" check (TH-B's mark `app`) and one check of "The rulers".
- ~19:00 to 19:32 UTC: TH-C reviewed by the coordinator (it does the reviewer's work, `CLAUDE.md`): the brief against the whole diff;
  a fresh build equals `site/`; the token check; 348 walk blocks (main's 347 and its own); the whole unit suite: 668 tests, two
  failures, both known (`tests.test_budgets`; `tests.test_split`'s flaky walk); `check-core`, `-register`, `-help`, `-cards`,
  `-store`, `-filelook`, `-canvas`. Walk blocks on the test page, all passing: TH-C (89), Design themes (11), DT1 (71), DT2 (99), DT5
  (72), TH-B (175), TH-G (77), TH-D (17), TH-A (60), Settings compact (10), DT3 (137), DT4 (66), TH-F (43), TH-E (14), the front
  page's band (12), The band: its own pencil (13), Observation 458 (10). On the app's page, all passing: TH-C (88), DT1 (71), DT2
  (99), TH-B (175), TH-G (77), Design themes (11), DT5 (72). The coordinator's own probe: Done and the arrow on the front page's band
  still leave the person on the front page (no Design themes window); the tile 301 by 166, three in a row, twelve themes in four
  rows, one in a row at 390 with buttons of 44; rename by a double click kept; Done from a theme opens the list again; the rail reads
  basics, hero, dash, slides, data, file. The screens looked at: the list with 3 and 12 themes, light and dark, at 1440, 1024 and 390.
  "The rulers" run on main 88d0862: the same one check fails there.
- ~19:33 UTC: **#746 (TH-C) merged, pinned by 41c3ef9 (main bb6ed6c)**; the worker archived; "update the link" with bb6ed6c written to
  the data build's coordinator. Worker FX9 started (`session_01AxkzwXDACxfZKubPBRyXw5`, `claude/s17-FX9`, 5586).
- ~19:35 UTC: #747 (the status) merged (main 089a393). The owner sent a picture of the theme tiles.
- ~19:37 UTC: the data build's coordinator told that 476's series enters the KPI engine's files. Worker SP1 started
  (`session_01AxkzwZc3RCE6dDUNQioHtU`, `claude/s17-SP1`, 5587-5599, the stronger model at xhigh): 476's first step.
- ~19:40 UTC: the first call asked alone as a prompt; closed again by a restart before an answer (the third time). The coordinator
  stops raising it by itself and tells the owner in words.
- ~19:57 UTC: the data build's coordinator: the one link updated from main 35c18e7 (TH-C in it), version id 1797969335-6f2d; no data
  worker enters the KPI engine's files; `tests.test_split` fails about one run in three on main (a race); the owner asked it for the
  sheet's right panel made premium as ONE engine for slides, dashboards and the Data Factory (captured there as D-23; the cut to be
  agreed with section 17 before any brief: it reaches `PORTAL.panel`, the table engine and the editor).
- ~20:00 UTC: the data build merged DA5b (#742, main bce4c7e), the link at version id 1797969586-945c; it is at a clean point and
  starts nothing until the owner's word.
- ~20:02 UTC: FX9 reported: #750, head 54aac60 with main bce4c7e merged in. The shared settings' check was behind TH-B's rule (the key
  `app`). The rulers: the product at fault since #627 (observation 451, 21 December): `galAt` was not handed to `PORTAL.away`, so the
  rulers' menu and the galleries stayed open at a press elsewhere; mended in one line of `templates/editor/insert.js`, the check
  unchanged. Found, not changed: the figure menu left out the same way; on a tablet the Text chip closes the band's editor.
- ~20:05 to 20:40 UTC: FX9 reviewed by the coordinator: the whole diff (one line of the product, one condition of the walk); a fresh
  build equals `site/`; the token check; 349 walk blocks as on main; the whole unit suite: 668 tests, the two known failures
  (`tests.test_budgets`, `tests.test_split`'s flaky walk). On the test page, passing: The rulers (15), Merge shapes (9), The chart
  gallery (7), The Shapes window (16), The Steps and Controllers galleries (10), Living blocks (23), The insert bar on a dashboard
  (15), Observation 451 (14), Observation 457 (20); "The editing screen's frame": the one known check (the Hand chip); "Objects on a
  canvas": one check about Crop on the slide fails, and fails the same on main run alone (not FX9's). On the app's page: The rulers
  (15) passes; "Objects on a canvas" and "Observation 451" are not among the app page's blocks (`tools/walk-app.json`).
- ~20:40 UTC: **#750 (FX9) merged, pinned by 54aac60 (main adf5313)**; the worker archived; "update the link" with adf5313 written to
  the data build's coordinator. Worker FX10 started (`session_01AxkzwZcUDPfZ3oWUia8FDa`, `claude/s17-FX10`, 5586).
- ~20:42 UTC: the link updated from adf5313 (FX9): version id 1797972132-9942. #752 (the status) merged.
- ~21:22 UTC: the owner asked "Did we finish everything?": answered in words: the themes round is finished and on the link; section
  17 has about sixteen steps left (SP1 and FX10 building; 476's steps 2 to 5; EN2 to EN11; the cleanup; the full walk).
- ~21:30 UTC: FX10 reported: #753, head ccf4dbd with main 06aa313 merged in; all three mended, no decision. ~21:33 UTC: the data
  build's fifth coordinator (`session_01AxkzwaS5fEBkp1SgDSqFz3`) took over there (checked in `docs/handoff-data.md`, #754, and the
  session list); the owner stopped the data build; D-23 to be cut with section 17 before any brief.
- ~21:32 to 22:04 UTC: FX10 reviewed by the coordinator: the whole diff (`templates/away.js`: `from`, `of`; the editing screen's
  `menuHeld`; the figure list's key; three checks of the walk; `tools/check-away.mjs`); a fresh build equals `site/`; the token check;
  349 walk blocks as on main; `check-away`; the whole unit suite: 668 tests, one failure, the known `tests.test_budgets`. On the test
  page, all passing: Observation 451 (15), 457 (21), 454 (6), Chapters and review mode (4), Objects on a canvas (34), The rulers (15),
  The band: its own pencil (13), the front page's band (12), Observation 458 (10), The insert bar on a dashboard (15), The Shapes
  window (16), Living blocks (23), TH-B (175), and, for the review box (the only other place that hands `PORTAL.away` a function),
  The top bar the same on every page (10) and CS1 (9). On the app's page, all passing: The rulers (15), Observation 457 (21), 458
  (10), The Shapes window (16), Merge shapes (9).
- ~22:04 UTC: **#753 (FX10) merged, pinned by ccf4dbd (main cd5fea6)**; the worker archived; "update the link" with cd5fea6 written to
  the data build's fifth coordinator.
- ~21:38 UTC: SP1 reported (the message reached the coordinator at ~22:05 UTC, after FX10's merge): #756, decisions 5587-5599,
  seven calls for the owner, its two tables of measurements. ~22:10 UTC: on request its worker merged main (ac3696a) and rebuilt
  `site/`: head 001c103. ~22:14 UTC: the link updated from cd5fea6 (FX10): version id 1797977125-344c.
- ~22:06 to 22:48 UTC: SP1 reviewed by the coordinator: the whole diff of the page code (the readings, the drawer run dry, `lateFrom`,
  `remOpen`, the print, the last reading kept); a fresh build equals `site/`; the token check; 350 walk blocks (main's 349 and its
  own); `check-ledger`, `-tabs`, `-dsteps`, `-dmove`, `-weather`, `-remark`, `-notice`, `-core`, `-register`, `-cards`, `-away`; the
  whole unit suite: 668 tests, the two known failures (`tests.test_budgets`; `tests.test_split`'s flaky walk), the exact-figure
  checks among them. Walk blocks on the test page, all passing, none of them changed by the step: SP1 (13), the weather (6), 441 (8),
  the story finds itself (6), the notices (7), Steps on a dashboard (14), One drawer and one player (10), Tell it as a story (5), The
  looks' row (20), 440 tabs (8), A dashboard downloaded as HTML (11), A downloaded dashboard plays like the app (19), A dashboard in
  the slide's editing screen (21), DA5b (11); on the app's page SP1 (13). The coordinator's own measurement, `node
  tools/perf/large.js 900` on main and on SP1 in the same container: the passes equal the worker's (new profile 556 -> 394; after a
  fresh load 859 -> 132; a tab seen before 53 -> 2); frozen: How to after a fresh load 14.44 s (longest 6.42) -> 3.05 s (longest
  0.89); a tab seen before 0.57 -> 0.09 s; home and How to again 1.11 -> 0.26 s; a new profile's first opening 10.63 s in 3
  (longest 6.75) -> 9.38 s in 74 (longest 1.05); a tab not seen yet after a fresh load 0.95 s in 1 -> 1.54 s in 19 (longest 0.19).
  The coordinator's own comparison of main against SP1, the example's twelve dashboards, every tab, once settled and scrolled: the
  line of alerts, each pill, the weather and the count of tiles: all the same.
- ~22:49 UTC: **#756 (SP1) merged, pinned by 001c103 (main 4afd1ea)**; the worker archived; "update the link" with 4afd1ea written to
  the data build's fifth coordinator, with the question on a data source's page. Worker SP2 started
  (`session_01AxkzwaFgLnVToQ9a9YyHgr`, `claude/s17-SP2`, 5600-5609, the standard model at xhigh).
- ~22:51 UTC: the link updated from 4afd1ea (SP1): version id 1797979831-c631. The data build's coordinator agreed that SP2 mends
  the data page's double draw in `templates/views/data.js`, that one place, under four conditions; SP2's worker told. #758 (the
  status) merged. "The editing screen's frame" run on main's app page: only the known Hand chip check fails (the second failure
  that coordinator read on the served copy of cd5fea6 is not seen locally).
- 23 December, ~00:01 UTC: SP2's worker: draft #760, the code complete; a question for the owner on the built-in pages (three
  ceilings of `dash.open`), not blocking: it builds without raising a ceiling; recorded in the status for the owner and for SP5.
- 23 December, ~00:03 UTC: the owner asked again whether everything is finished; answered (about fifteen steps left). **~00:05 UTC:
  the owner: "Then why have you stopped? Put workers to work and complete everything so that we can go to 19."** So every step whose
  files allow it runs at once. The data build's coordinator told before the EN steps enter its files. The briefs written into the
  repository (`docs/briefs/EN2.md`, `EN4.md`, `EN6.md`, `EN9.md`; #761, main 4d9c0e6).
- ~00:10 UTC: four workers started beside SP2 (five at once, the most `CLAUDE.md` allows), each the standard model: EN2
  `session_01AxkzwaSoLCnsfPpzCCksnr` (`claude/s17-EN2`, high, 5610-5619), EN4 `session_01AxkzwZPJTKzHhrPWrKNVT8` (`claude/s17-EN4`,
  medium, 5620-5624), EN6 `session_01AxkzwbBikQ5Knq7WPvMETe` (`claude/s17-EN6`, high, 5625-5634), EN9
  `session_01AxkzwZ2ZXQpiCWcVkebLKT` (`claude/s17-EN9`, medium, 5635-5639).
- ~00:11 UTC: #763 merged (the analysis session's fourth note: the owner's "Yes, this performance is critical. I want this to be
  implemented."; its own run after SP1 agrees with the coordinator's). ~00:12 and ~00:16 UTC: the data build's coordinator on D-23
  (one table engine, the owner's words) and its cut TE1 to TE4 and DH1: agreed, with TE4 a worker of section 17 after EN5 and EN8,
  and one step at a time in `templates/canvas/tables.js`; written into the status.
- ~00:18 UTC: the data build's coordinator: the owner said there "Yes, start building the table engine."; DH1 started
  (`session_01AxkzwZr9VJX8FBbacXpCna`, `claude/da-dh1`), TE1 being started. Answered: TE1 may move the table's pure rules out of
  `templates/canvas/tables.js` now; EN5 is held until TE1 is merged.
- ~00:33 UTC: the session was compacted; the status read again and checked (five workers running, #760 ready). The status file on
  main carried three stale copies of "Running", "Main and the link" and the merged table (left by merges of main into the
  coordinator's branch): taken out; one copy of each stands.
- ~00:30 to ~01:40 UTC: **SP2 (#760) checked on its head 120f23c**: a fresh build equals `site/`; tokens; 351 walk blocks; 15
  component checks pass (ledger, tabs, dsteps, dmove, weather, remark, notice, core, register, cards, away, sources, grid, workspace,
  store); the whole unit suite 668 tests, one failure, the known `tests.test_budgets` (`dash.addBlock` 18 > 16, nothing else);
  the walk on the test page: SP2 and SP1's blocks and 15 neighbours pass (F32, 441, SC-G, FR-N, U6, AF-B2/3, Tell it as a story,
  OL-3d, 440, U11, DF1, U1, DA5b, DA3a, DA4i, SC-I); U17, DM3 and S18 fail there AND on main's own test page (run by the
  coordinator, the same checks), Y3 is the known one; on the app's page SP2, SP1, DA5b and DA4i pass. The coordinator's own
  `node tools/perf/large.js` (main = SP1's head, no page code changed since): at 900, the app's start in a new profile 1.31 s
  frozen in 8 (81 passes, 51 tiles) -> 0.31 s in 3 (14 passes, 0 tiles, 0 boards); How to in a new profile 9.38 s in 74 (longest
  1.05) -> 6.46 s in 62 (longest 0.74), 394 passes both; a tab not seen 1.07 -> 0.45 s; home and How to again 0.26 s (42 tiles) ->
  0.15 s (21); How to after a fresh load 3.05 s in 9 (longest 0.89; 132 passes, 131 tiles) -> 1.11 s in 3 (longest 0.70; 86
  passes, 21 tiles, 1 board); a tab after a fresh load 1.54 -> 1.46 s; Sales after a fresh load 0.69 -> 0.68 s. At 1500: the start
  1.77 s (94 passes, 58 tiles) -> 0.32 s (14, 0); How to in a new profile 8.38 -> 5.80 s; How to after a fresh load 1.67 -> 1.64 s
  (81 passes both: the two cards in view paid at the start before); Sales after a fresh load 0.48 s (37 passes) -> 0.66 s (46:
  slower, as the worker said). The coordinator's comparison of main against SP2, the twelve dashboards, 36 tabs (alerts, pills,
  weather, tiles): all the same.
- ~01:16 UTC: the data build merged DH1 (#773, main 36dbe64, then f00ecbd): `templates/views/data.js`, the walk, `site/`; the link
  updated by its coordinator from 36dbe64: version id 1797988521-8bae. SP2 met it in ONE line (the hashchange line at the end of
  `views/data.js`): both kept (DH1's `ABT` in the condition, SP2's single draw). On that merge, in the coordinator's copy: build
  clean, 352 blocks, `check-sources`, `check-grid`, `tests.test_rules`, `test_site`, `test_sources`, `test_grid`, `test_datarules`,
  the walk's SP2, DH1, DA3a, DA4i, SP1, DA5b on the test page and SP2 on the app's page, the budgets (only the known one over;
  `data.page` partGet 6, gridOrder 1; `data.pageAgain` 0). The worker's new head fd15763 equal to that copy, tree for tree.
- ~01:40 UTC: **#760 (SP2) merged, pinned by fd15763 (main 6544139)**, the squash message written by the coordinator (the worker's
  commits carried a model name in a "Co-Authored-By" line, against the brief: none of it on main); the worker archived; "update
  the link" with 6544139 written to the data build's coordinator, with the line of `views/data.js` and the three blocks failing on
  main. **SP3 started** (`session_01AxkzwXWAe5kYBKi9gbiu1s`, `claude/s17-SP3`, 5640-5649, the stronger model at xhigh; its brief
  `docs/briefs/SP3.md`).
- ~01:20 UTC: EN4's worker reported (#774, head fbbaecf): the check started ~01:44 UTC on its head with main 6544139 merged in.
- ~01:50 to ~02:10 UTC: the owner asked three things. (1) "Data build sessions are also working on Sheet Engine. Can you check with
  coordinator?": the data build's coordinator asked (what runs, the files, whether D-25 to D-30 change the cut, the link's
  version after SP2); its answer is to be passed on to the owner. (2) With a marked picture: "What is the real value of these 3-4
  items? If not, let's remove it. They also contribute to performance impact." and (3) "what is the difference between 'follow one
  thing' and 'filter'? Aren't they the same?": answered, captured as observations 477 and 478, asked as prompts. **Chosen: Needs
  attention "Out of the code", "Everything about out of range"; Actions and decisions "Keep it"; Review, Tell it as a story and
  Follow one thing "Out of the code"; when: "With the cleanup at the end".** Written into the status under the cleanup.
- EN4 (#774) on its head with main 6544139 merged in: the whole unit suite 673 tests, one failure, the known `tests.test_budgets`.
- The data build's coordinator, on the owner's question about the sheet engine: TE1a (in review) and DH2 run; next DC1, TE1b, TE1d,
  TE1c, then TE2a to TE2f and DK1 after EN2 and EN6, TE3 after EN8; D-25 to D-30 do not change the cut. **The owner decided there:
  "Data build owns it"** (the whole table engine, a slide's and a dashboard's table included; #790): TE4 is a data worker's step;
  EN5, EN7 and EN8 leave the table's parts alone; the list of those parts sent to that coordinator. Told to the owner. The link
  after SP2: version 1797990143-79b3 from 6bc2333. SP3's worker asked for one added line in `templates/ingest.js` (`mark`: the name
  of a writing of a source's rows): passed to that coordinator with the recommendation yes; its answer is awaited.
- Observation 479 captured and chosen: a full row goes on a second line, never scrolls sideways: "Filters and a tile's icons",
  "Phone stays as it is", "With the cleanup at the end".
- **EN4 (#774) checked on its head 5037624 (main 6544139 merged in; equal to the coordinator's copy, tree for tree)**: a fresh build
  equals `site/`; tokens; 353 walk blocks; the whole unit suite 673 tests, one failure, the known `tests.test_budgets`; `check-inplace`
  (21), core, register, away, cards pass; the walk on the test page: EN4's block and 17 neighbours pass (OL-6, TH-C, the list of
  everything, Folders, CS1 twice, U6, OL-3d, 457, FX4, Rename a column, 440, U15, SP2, AF-F, N2, and "Under the pointer" whole, which
  the worker could not finish), RN1 fails its known check RN1c; on the app's page EN4's block and six neighbours pass. The
  coordinator's own try on the app's page with the example: Rename… of a presentation at 1440 and of a dashboard at 390 in the dark
  types on the tile (no window), Enter keeps, "Renamed: … Undo" is said, the field 44 high on a phone.
- **#774 (EN4) merged, pinned by 5037624 (main 7b29c99)**, the squash message written by the coordinator; "update the link" written
  to the data build's coordinator. EN11's brief written (`docs/briefs/EN11.md`, decisions 5650-5654).
- ~02:37 UTC: EN4's worker archived; **EN11 started** (`session_01AxkzwZedhWnNnyyi4XbYyC`, `claude/s17-EN11`, the standard model at medium, 5650-5654). EN2's, EN6's and EN9's workers told: main moved (SP2, DH1, EN4), EN4's notes for each, the table engine is the data build's (their lines in the table's files named in their reports), the owner's choices of observations 477 to 479.
- ~02:59 UTC: the session's container restarted in the middle of EN9's walk; nothing was lost, the walk run again.
- **EN9 (#772) checked**: first on 703b0d9 (the whole unit suite 675, the known `test_budgets` and `test_split`'s race, which passes
  alone; the coordinator's own try on the app's page: a tile deleted on the home at 1440 and at 390 in the dark, the message in the
  middle at the foot, above the tabs, Undo brings it back), then whole again on its newest head 5bea492 (product code changed: the
  French phone, `said.css` gone; main up to 191143c in it): build clean; tokens; the whole unit suite 676, one failure, the known one;
  ten component checks; EN9's block (41) and 12 neighbours on the test page, EN9's and 4 more on the app's page, all pass.
  **Merged, pinned by 5bea492 (main 5b4dafe)**, ~04:04 UTC; the worker archived; "update the link" written.
- The data build merged TE1a (#779) and DH2 (#793); the link 1797995044-413c from 08d1ece. It agreed to EN11's lines in
  `ingest.js` and `bringin.js` on conditions, passed to EN11's worker.
- A slip of the coordinator: a merge of main left five conflict markers in `docs/handoff.md` on main (from ~02:36 to ~03:35 UTC);
  taken out with #802, the newer side kept.
- ~03:50 UTC: the owner: "What is the status of the build?": answered.
- EN10's brief written (`docs/briefs/EN10.md`, 5655-5661).
- ~04:06 UTC: **EN10 started** (`session_01AxkzwZpaUfcqTb1xAJEU7d`, `claude/s17-EN10`, the standard model at high). EN2 (#775) and EN11 (#803) reported ready; the order of merging EN2, EN6, EN11 told to the three workers. EN3's and EN5's briefs written. The link: 1797998699-cbcf from 5b4dafe (EN9).
- 23 December, ~04:55 UTC: **the owner: "I will be away from the laptop. If you have any questions for me, I will go with your
  recommendations. Do not wait for me. Do not stop for me. Go ahead with your recommendations."** Written into the status under
  "Waiting for the owner".
- EN2 (#775) checked on 50383bb (EN9 merged in): build clean; tokens; 11 component checks; the whole unit suite 679, one failure, the
  known one; its block (38) and 21 neighbours on the test page, all pass; the coordinator's own try on the app's page (a tile low on
  the screen: the menu opens above its key and never covers it; the arrows go round, which main's do not; Escape and a press
  elsewhere shut it; a chart's three dots at 1440 and, as a sheet, at 390 in the dark, equal to main's). TE1b (#800) landed
  meanwhile: its worker merges main once more. Seen on main and on the branch alike, for FX11: on a phone the sheet of a chart's
  three dots shows its row "Width" squeezed (five short grey bars beside the word).
- What EN6's worker measured (04:16 UTC), for a later step: scripts the home does not need for its first screen, about 206 KB in 18
  files, drew the home with no error when their tags stood after `shell-app`: icons 25.8, bringin 19.2, deckin 18.6, chooser 16.3,
  figart 12.8, phrase 12.7, camera 12.5, spotlight 12.3, ideabox 10.5, review 10.3, drive 8.9, dive 8.7, sketch 8.6, anywhere 7.7,
  livecode 7.7, storytell 5.7, eyelist 4.6, stickers 3.3; `viewer-src` is 292.8 KB of text for the downloaded file. Not tried: a
  dashboard or a slide as the first page, a press before they arrive, the one-file copy.
- **#775 (EN2) merged, pinned by cdbe8b6 (main 20301e9)**, ~05:12 UTC, with TE1b and TE1a2 merged in (each time only site/ in
  conflict; check-canvas and test_canvas, slice, cells, rules, core_engine, site run by the coordinator on the last head); the worker
  archived; "update the link" written. The two coordinators merge one at a time from now on. EN6 told to merge main; EN5 started.
- ~05:12 UTC: the link 1798002707-8663 from 20301e9 (EN2). **EN5 started** (`session_01AxkzwZzTJNuo6BhUcD2TtL`, `claude/s17-EN5`, the
  standard model at high). SP3's worker (~04:50 UTC, #798, a draft): built and passing but for the page's size (6,532.28 KB against
  the 6,530 of then: solved by the owner's 6,600); the longest single task of How to after a fresh load 0.55 -> 0.22 s, the browser
  opened again 0.55 -> 0.28 s, the very first opening 0.56 -> 0.25 s, a tab's first click 0.15 -> 0.07 s; what is left there is each
  tile working out its ideas for the marker in its head (`quickTools` -> `ideaOf`, about 10 ms a tile): decided by the coordinator on
  the owner's word of ~04:55 UTC: built (the marker comes in a moment after the tiles), in SP3 if it is a few lines, else with SP4.
- The status was pushed with conflict markers once more (~05:11 UTC, #813); taken out at once.
- **EN6 (#787) checked** on 772bf8e (EN2 merged in): build clean; tokens; 14 component checks; the whole unit suite 687, the known
  `test_budgets` and `test_split`'s race (passes alone); its block (25) and 21 neighbours on the test page, five more on the app's
  page, all pass; the coordinator's own try of Download, Admin Control and Archived at 1440 and at 390 in the dark. On its last head
  df8a7b8 (the data build's DH3 in): build clean, win, sources, bringin, menu, `test_core_engine`, rules, win, site, sources, help.
  **Merged, pinned by df8a7b8 (main 17064c9)**, ~06:21 UTC; the worker archived; the data build's TE1c and DC2 go next.
- SP3, EN11, EN10 and EN5 are all built (EN5 in an hour): one stack, one check, one merge (see the status). EN3, EN8 and FX11 started
  ~06:24 UTC.
- **#808 (EN11, EN5, EN10 joined) checked**: on a927e07 every `tools/check-*.mjs` passes; the whole unit suite 702 tests: the known
  `test_budgets`, and `test_win` (EN10's rule for the pencil stood in one stylesheet of the two that must be alike: mended by its
  worker); the walk on the test page: the seven engines' blocks (EN2, EN4, EN5, EN6, EN9, EN10, EN11) and 15 neighbours pass; on the last
  head fd55691 (the data build's DK1 in it): build clean, `test_win`, split, sources, core_engine, rules, EN10, DK1 and EN6 on the test
  page and nine blocks on the app's page pass; the coordinator's own look at the window Present, a chart's funnel, a tap on a phone's
  home tile. **Merged, pinned by fd55691 (main 456031d)**, ~07:56 UTC; #803 and #822 closed (they are in it); three workers archived.
  EN7 and CL4 started. SP3 is ready (#798): How to's longest single task at 900 high 0.55 -> 0.12 s after a fresh load, 0.13 s in a
  browser opened again, 0.16 to 0.21 s the very first time; at 1,500 high 0.20 to 0.25 s.
- **SP3 (#798) checked whole on bcb9d5f** (main with WL1 in it): build clean; every `tools/check-*.mjs`; the whole unit suite 705, the known
  one; the four exact checks quick: none differs; the walk's SP1, SP2, SP3 and seven neighbours on the test page, four on the app's
  page. The coordinator's own `large.js 900`, main 7cc0926 against SP3, the longest single task: How to in a new profile 0.66 ->
  0.24 s (frozen 4.71 s -> 1.99 s), after a fresh load 0.66 -> 0.18 s (86 passes -> 4, 82 answers read from what was kept), the browser
  opened again 0.14 s, a tab not seen 0.23 -> 0.08 s, a tab after a fresh load 0.22 -> 0.15 s, Sales 0.52 -> 0.14 s; at rest unchanged (SP4).
  The comparison of all twelve dashboards, 36 tabs (alerts, pills, weather, tiles): all the same.
- ~09:08 UTC: the stronger model's allowance used up until 11:00 UTC; SP3's and EN7's workers stopped. SP3 joins through FX11's worker.
  EN3, EN8, FX11 and CL4 reported ready (~08:36 to ~09:32 UTC). SP4 started ~09:35 UTC.
- **~11:02 UTC, 23 December: #842 merged (main 5b5481c3)**: SP3, EN3, EN8, FX11 and CL4 as one head (a94db144), checked whole: a fresh
  build equals `site/`, every component check, the suite 712 (only `dash.addBlock` 18 over 16), the walk's 25 blocks on the test page and
  10 on the app's page. EN10's block failed once in seven runs (a race in the check: CL5b). "Observation 457" fails on the app's page at
  most runs since the merge: looked into at once with a probe: the app is right, Undo gives the old figure back within half a second;
  "Your change is kept" and "The figures of ... were changed" are now one message with the mark `dash`, and the check waits for `kept`:
  the check is behind (CL5b). **My fault in the order: the merge command stood in the same line as the last look at that log, so the
  failure was read after the merge, not before; the look at the last log and the merge are two steps from now on.** #798, #831, #833,
  #835 closed; SP3's, EN3's, EN8's and FX11's workers archived.
- **~11:20 UTC**: SP4 (#849, 99cc67a), FX12 (#852, f9dca2c) and CL5a (#853, a0145e93) are done; CL4's worker joins them on
  `claude/s17-CL5a`, then builds CL5b. EN7 woken. **SP5 started: `session_01AxkzwaTKahXycs4PwRvKi6`** (`claude/s17-SP5`); **FX13 started:
  `session_01AxkzwZzMrXasFUcuGwb87U`** (`claude/s17-FX13`, brief `docs/briefs/FX13.md`): what only the built-in pages could do, found by
  CL5a's and FX12's workers, is built for every dashboard made from a file before those pages leave.
- **Decided on the owner's word of 23 December ("go ahead with your recommendations")**: FX12's still tiles in a downloaded file (making
  them live is a step of its own, for the owner to say); SP4's three (a page opened again starts its animations anew; a breathing
  tile no longer pulls its connector; a clock out of view is not written each second); FX13 before CL8.
- **~12:00 UTC: #853 merged (main 2eb7d7a6)**: FX12 and CL5a (head 844ede81 with the data build's TE2b and FS1). Checked: all components, the
  suite 712 on a0145e93 (only `dash.addBlock`), 23 walk blocks on both pages, and three of the example's dashboards (Finance, Executive
  overview, Marketing) downloaded and opened beside the screen, light, dark and at 390: the same tiles in the same order. #852 closed,
  FX12's worker archived.
- **SP4's review found a fault**: `PORTAL.endless` watched the moving thing's own box, so a thing whose own movement takes it out of its
  frame (a shape that crosses a slide) stopped at the edge for ever. Probe written, sent back, mended (66f9d33c, 3ea3c3c): the PLACE a
  thing moves in is watched. The probe agrees: runs, stands still when scrolled away, goes on when back.
- **The data build agreed (~11:25 UTC) to CL7, CL8 and CL9 taking the lines out of its files**, with its conditions (in the briefs); its
  TE3 mends the colour row's `off` in `templates/panel.js` (EN8's finding) with its own check.
- **~12:42 UTC: #860 merged (main 78864234)**: SP4, SP5 and CL5b on one head (e23e5a40). 718 unit tests and 106 component checks, none failing
  (the first green suite since the budgets were made: SP5 found why `dash.addBlock` was over: a window's class on the page's root was part of
  a tile's signature, so the board was drawn again, #635), 17 walk blocks on both pages. #849 and #858 closed, both workers archived.
  **Observation 476's series is complete.** FX13 reported (#861); its three calls and seven decisions accepted on the owner's word; FX14
  follows with the same worker. CL5b counted 77 walk blocks still on the old pages: CL5c and CL5d (new) move them before CL8.
- **~12:57 UTC: the analysis session measured the series at the end** (the owner's "Only at the end"), on main and on the link's files: no
  stop over 0.2 s in any act on How to; the longest 0.18 s (its first opening, 5.9 s before). One thing beside the five steps: the first return to
  the home stops 0.16 to 0.23 s: given to FX14 (9). Its fifth note is merged with this commit.
- **~13:22 UTC: #874 merged (main b971bfad)**: FX13, CL5c and CL5e. The whole suite (718) and 106 component checks green on e04e0b66, then a short
  check after the data build's TE2c was taken in. #861 and #868 closed. FX15 started ~13:07 UTC (the presenter window that ends the show, found
  by CL5d's worker). The data build agreed to three lines of `documents.js` (FX14) and `budOwn` of `ingest.js` (FX15).
- **~13:35 UTC: #875 (CL5d) merged (main 553d8e6f)**; its worker archived. CL5f (#881): a wrong name in the walk's list and a check for it.
- **~14:14 UTC: EN7's worker stopped by the coordinator, and held since.** Two messages asking it to push had not reached it inside one long
  turn, so the coordinator interrupted that turn. The session's permission check then refused `git commit` and `git push`: a stopped turn
  waits for the person, a coordinator's message is not the person's word. The worker did not go round it, and the coordinator did not ask
  it to. The owner was notified. **Learned: never interrupt a worker that holds unpushed work; ask for a push early, in the brief, and again at
  each merge.**
- **~15:58 UTC: #886 merged (main cdc3e174)**: EN7, FX14, FX15 and CL5f. The whole check: 725 tests and 107 component checks; what it found was
  mended first (6,432.5 KB before the first screen, over the ceiling; OL-3c, S457-like checks behind; `test_rails`; the late check on a loaded
  machine; the paging fault that became FX16). #878, #880, #881 closed; EN7's and FX14's workers archived. The owner wrote "Carry on" in
  EN7's session at ~14:30 UTC.
- **~15:38 UTC, the owner**: written to only at a merge, short: what is accomplished, where to check.
- **~16:05 UTC: part 11 hands over to part 12** at 71% of its context, right after #886, by the skill `handoff`: the status rewritten, the one before it
  word for word in `docs/history/handover-section-17-2026-12-23.md`, the table of what is merged in `docs/history/section-17-merged.md`, the coordinator's three
  scripts in `docs/briefs/coordinator-scripts.md`. Running: the join of #889 (CL4's worker), CL7.
