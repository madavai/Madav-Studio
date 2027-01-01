# Status

Rewritten at every step, never added to. What it no longer needs moves to `docs/history/`.
One file a build: a second build has its own, `docs/status-<build>.md`, with these same parts.
It is for agents. The owner reads his own page, which takes "In one line" and "Waiting for the owner" from here (the skill `status-report`).

- The report's link: https://claude.ai/artifact/22nGnXG1HKZp1EWAY2MzG3 (slug `0858c84a-68d0-4f09-8815-00a196a638bc`)
- The Studio's link, where the owner sees the product (step 244): https://claude.ai/artifact/ALnimdxuPuTZs278jcpFXE
  (slug `4ba58e3d-50de-4c49-af52-592a7e00b159`, version `1798751871-fbb9` of 31 December 2026, 21:17 UTC: the Studio built from `main` at `f0bfa3e`, with 20 moves of stage 3).
  Renewed ahead of the rule on the owner's word, "Renew it now" (decision 95); only `index.html` was replaced, the example's files and its abilities stayed.
  The build is `main`'s built page byte for byte and was opened first, served as UTF-8: the home screen, no error but two files not found (404), not looked into.
  It is renewed again when stage 3 has closed (decision 56).

## In one line

Stage 3, the ground is drawn out, is being built: 23 of its 35 moves are merged. The newest is step 49, the last move of Reading a file: the reader of presentation files is in the new project. Step 51 is a third in. Nothing a person sees has changed.
The page weighs 6,343 KB before the first screen, under its limit of 6,430 KB. The full walk of 1 January did not pass, for two checks of its own that are behind and no fault of the app.

## Which build

The move: the Studio that exists is moved into this project, into three tiers, in TypeScript. Stage 3 of 11, "The ground is drawn out", is being built. Stages 1 and 2 are closed, each on a full walk that passed.

## Who coordinates

`session_01R7sWUM1cUyQGuyP3sUPacT`, the sixth coordinator of the move, since 31 December 2026, 18:29 UTC, when the fifth (`session_01R7sWUKkZaWXZGhYbZrJEDz`) answered that it has stopped. It was told "The locks are on" at its start.
Every coordinator's session has the Madav-Studio repository alone and never adds a second (decision 59). Model: `claude-fable-5-2`.
Compacted once, on 1 January about 15:10 UTC; the memory check said 14% at 15:16 UTC. It hands over at 70% of this round, or at once after a second compaction.
The chain of sessions: the sixth is at depth 5 of 8, its workers at 6. A seventh can still start workers; the eighth could not, so the owner starts that one (the skill `handoff`, "When you cannot start it yourself").

## Merged

- Stages 1 and 2, and stage 3 up to the first cut of the sheet: `docs/history/handover-the-move-2026-12-30-fourth.md` and the steps themselves. Stage 2 closed on the full walk of 29 December (run 52587241642 on `03caa9d`).
- Stage 3, 23 of 35 moves, each with its reviewer's signature under "Tried" and its "Rows that stay" on its step: figures 1; Words 1 to 6; Counting 1 to 5 (the last: pull request 143, `f9a5d12`);
  the sheet's own rules (three cuts); the switchboard; Keeping 1 (pull requests 154 and 158, `aff02f2` and `f09b975`); Reading a file 1 to 3 (pull requests 145; 150 and 152; 155 and 160, the last `7d331a8`); 
  Formulas 1 to 3 (the engine: pull request 139, `88e369b`; the last: pull request 146, `2914be0`, the first merge of the sixth coordinator).
  The parts: `packages/ground-figures`, `ground-words`, `ground-counting`, `ground-sheet`, `ground-switchboard`, `ground-formulas`, `ground-reading`, `ground-keeping`. Their notes: `docs/reference/notes/`.
- Beside the moves: the program of a move (step 300), strict made scripts (302), the rows that stayed and the helpers' counts on the owner's page (305, 307), the list of checks that hold less (306), 40 of them made whole (309), the made scripts shortened again (310, pull request 136, `a58b2f0`).
- What each pull request of 31 December was, word for word as this page held it: `docs/history/handover-the-move-2026-12-31-fifth.md`.
- On `main` now: `beforeAppKB` 6,343.2 of 6,430; 85 `cut` names, 77 thin lines (the owner's page says 68 until step 320 mends its count); 119 script files of 120 (a way to take one back: the first move of Formulas, "Tried"); one nudge of a slide 29,773 of 30,000; a scroll through data 83,392.

## Running

`main` is at `3c27434` (papers, pull request 163) and these papers. No pull request of a move is open, and no reviewer runs. One worker runs, `claude-opus-5-6` at `xhigh`, on ONE branch of its own.

- Step 51, the second move of Keeping, into `packages/ground-keeping`, in THREE pull requests: brief `docs/briefs/051-keeping-move-2-of-4.md`. The first, 161 (rows 3, 8, 9, 10), merged on 1 January, 15:08 UTC as `36c1a99`, signed for that part alone on the step.
  The second, rows 1, 4, 7 and 2 (backup, shared store, theme, drive): NEW worker `session_01R7sWUMF2dFsXvet4AAHjMu` since 15:09 UTC, on `claude/step-51-keeping-move-2-of-4-2`; its plan was accepted at 15:17 UTC, with a little more of rows 4 and 2 that is pure rule;
  the cut is pushed (`ddb453f`), 6,346.3 KB, no thin line, no new `cut` name; the older checks and the browser are next.
  All of it goes into the one made script `shell-keeping-rules.js`; no order changes; it stops before 6,358 KB. The third, alone and last: the pure bits of rows 5 and 6 (a person's slides), by a third worker.
  By the coordinator's word: what stays of row 2 (`shell/drive.js`: sign-in, the calls, the order of a save) goes with the first move of the shell; of rows 5 and 6 the seam, the start and the lines run at load stay, with the second move of Presentation.

## What comes next

- **Every new coordinator reads `docs/reference/how-the-move-goes.md` first**: "The owner's rules for the move" and "What every coordinator of the move does". Then "Project rules" in `CLAUDE.md`, and decisions 82 to 94 in `docs/decisions.md`.
- **How many workers at once** is the coordinator's to decide, up to five, whenever it is safe (decision 94): no move before the one it waits for is merged, no two workers in the same files. `CLAUDE.md` is not changed, for decision 89 neither: "Do not change anything in CLAUDE.md."
- **After step 51**, as the "Waits for" allow: 52, 54 and 56 after 51; 58 (the cleaners) needs 49 and 56. `node tools/plan.mjs --next`.
- **For the plan**: row 6 of step 79 still names `sketch.for-object-chart.js`, never made. No step has a row yet for: the rest of `pictures.js` (reads and draws a picture); what is left of `brand.js` for the shell (the company's names, words and colours, the object on the shared name);
  the 19 lines of `deckread.js` that make the reader (step 105 takes two of its three askers). Row 3 of step 107 and row 7 of step 58 were put right on 1 January (`brand.js` itself, today's lines).
- **When a brief is written**: where a step's row names a file for another part's stretch (`*.for-*.js`) that was never made, the row is put right first, in the form `Take \`<the old file>\`: what is left of it, ...` (`node --test tools/move.test.mjs` holds the form).
  Done for `ingest.js` on step 48 too, with today's lines. Open for it: row 9 of step 50 and the cleaners' row still name `ingest.for-ground-keeping.js` and `ingest.for-ground-values.js`, never made.
  Open: the rows that name stretches of the fourth and fifth moves of Counting (in the moves of the cleaners, the chart's forms, Hand on, Find) and of later moves.
- **What every reviewer's start says** since today: sign each step by its own number (decision 85); name each check that holds less or say none does (decision 83); a row never stays for the checks alone (decision 82);
  lay faults into the parts through `bridge.mjs --write` in the forms written today, and do not go by which checks are red: a check that looks in a made script for what must not be there goes blind when the words change (step 310's sentence stands on the list's page).
- **Papers**: tested by GitHub, merged by the coordinator without a reviewer (decision 89). Before pushing papers: `git fetch`, take `main` in, `node tools/report.mjs`, the shape check and the gate each alone, and `node --test tools/move.test.mjs` when a plan's row changed.
  Papers are held back while a move's pull request is about to merge and changes the report; a move's worker takes `main` in with its one push.
- **GitHub's "checks" job** is sometimes red for a refused reading of the comments (403): run that one job again once (step 311 mends it after the move). A reason in a "Check behind" line that is too short is refused too.
- **The full walk of 1 January** (run 53090164186, `1c58899`, 21 moves in): unit check files 208 ran, 202 green, 5 red beside others and right alone, 1 skipped; pressed points 523, 514 green; blocks of the walk 559, 541 green; blocks on the app page 240, 228 green.
  Red and new by its own list, 5: four are the two blocks of step 312 (939 and 3546, each on the walk and on the app page; the list calls them new because `tools/old-red-known.json` does not hold them),
  and one is the pressed point `F466`, a check that went behind at the turn of the year (the app writes a stamp's year when it is not this year's): step 317. Red and known 27; red beside others and right alone 12.
  Not found out: block 17044, "A table on a dashboard as on a slide", stopped once on a null element beside others and was right alone; `F354`, `F263`, 17044 and 40539 are new on the right-alone list and not yet on the page of the red checks.
  "Reading in parts" (line 3486, the empty field `face`) is entry 5 of `docs/reference/the-red-checks.md`, an old known red, not step 312.
  The stage's own walk is still due when stage 3 closes; steps 312 and 317 are mended together just before it, by one worker and one reviewer (decisions 92 and 97).
- **Step 308** (the forecast, `docs/pages/the-forecast.md`: stage 3 closes about 5 to 7 January 2027): renewed at each close of a stage; Done at its first renewal.
- **Kept on the owner's word** ("Keep them."): `docs/materials/2026-12-30-five-observations.md`, and the briefs of the second move of Counting and of the rows that stayed.
- Small things open (from the reviewer of pull request 161): if the helper `old-studio/tests/moved.py` also read `shell-speak-rules.js`, ten of the rows step 37 left on the list of checks that hold less would be whole (tried green, no fault laid in yet);
  `test_scales` asks only that what was drawn is right, never how many, so a chart that never appears would pass.
- Small things open: `tools/bridge.test.mjs` line 382 was red once on papers (pull request 153): it counts the names on the page, 316 where it had counted 318, while scripts still come in after the first screen; a count that hangs on timing, for the page of the red checks.
- Small things open (from step 48): the signature of pull request 150 said no check held less, and two did (`test_versions` 32, `test_pictures` 55); pull request 152 closed both, and step 48 says so;
  `tools/move.mjs`, lines 297 and 419, still say "eight files" where the mark of the rules has ten names; so do lines 134 and 151 of `docs/reference/how-the-move-goes.md`.
- Small things open (from the reviewer of step 47): the table of 18 colour names stays in `canvas/tabletools.js` for the third move of the table, whose home is under the same guard against colours: that move decides where it stands;
  `bridge.mjs --check` does not see a reader carried into every downloaded file (a check of the part holds it now).
- Small things open (from the reviewer of step 42): `mean` and `over` stop with an error when handed a frozen running state, where they passed over the write before; nobody hands one, and the part's page says it;
  line 332 of `tools/bridge.test.mjs` needs another example when `motion.js` moves.
- Small things open (from the reviewer of step 46): `docs/reference/notes/the-bridge.md`, line 71, says `test_grid` is kept from going blind; it was not, and step 46's lines closed it for every part;
  the last row of `ledger.js` (step 41) is written "moved whole" and that of `wired.js` (step 46) "in part", though both stand the same way: one form for both;
- Small things open, older: `docs/reference/how-the-move-goes.md`, lines 141, 217 and 219, describe `shell/languages.js` and `speak.js` as they were; the rows of `shell/speak.js` and `shell-words.js` in `where-every-file-goes.md` name `apps/studio` as home on a reviewer's advice, in no decision,
  and no step takes them yet;
  on `docs/pages/rows-that-stayed.md` the third row of the first move of figures lacks its "Goes with".

## The short list of the handover

Handed over by `session_01R7sWUKkZaWXZGhYbZrJEDz`. What this page held before: `docs/history/handover-the-move-2026-12-31-fifth.md`.

### Decided for the owner since the last handover

- By the owner himself: his five observations of 30 December (decisions 82 to 86); the checks that hold less made whole now, a worker pushes after each piece, papers tested only, a critical fault only on his word (87 to 90);
  the page's limit raised to 6,600 KB while the made scripts were shortened, and back to 6,430 (91, fulfilled); the walk's helper at the end of stage 3 (92); the number of workers left to the coordinator, and no change to `CLAUDE.md` (94).
- By the coordinator, each told to him: how TEXT writes stays inside the formula engine, not in `ground-figures` (decision 93);
  the formula engine was built in two pull requests, the second by a new worker; what another part will take of an old file stays in that file, and no file of its own is made for it.
- By the owner himself, to the sixth coordinator: the Studio's link renewed now, ahead of the rule (decision 95). He asked on 31 December whether anything on the Studio's screen changes through the new moves: nothing, by design.
- By the coordinator, to tell him at step 51's first merge: what stays of `shell/drive.js` goes with step 143.
- By the owner himself, 1 January: step 317 with step 312 at the end of stage 3 (decision 97).
- By the owner himself, 1 January: a full walk after step 48, ahead of the stage's close (decision 96). He asked about the status and why one session runs: every move left waits for step 48.

### Faults found since the last handover

- In the product, none that the move caused. Old faults written as steps for after the move: a workbook's named tables in two orders (step 315) and a cancelled reading that leaves its helper (step 316), found with step 48;
  a pressed point behind since the year changed (step 317); unsaved typing offered back late (step 318); a first visit's own reload that takes half-typed words away (step 319); an older store that found no room and is not looked at again (step 321); 
  a chart point numbered very high that makes the page stand still for half a minute (step 322); a shared list of actions that can lose a colleague's change for good (step 323, asked of the owner); a theme's closing slide sent though "Nothing was changed" is said (step 324);
  the note after a sort (step 293, now in `packages/ground-sheet/src/cells-app-alone.ts`); GitHub's check without its key (step 311);
  a controller worked out from others does not follow them on a dashboard (step 313) nor in a downloaded presentation (step 314), found by the worker of step 46, told to the owner on 31 December.
- In the checks: two blocks of the full walk red since pull request 103 through the walk's own helper (step 312); one check that had gone blind (`test_frame`), mended with step 310.
- The page's weight grew unseen by 230 KB over stage 3 until an older check turned red; mended by step 310. The engine was first handed the whole shared name, which hid what it asks; found by its second worker and mended before its pull request.
- The sixth coordinator's own, 1 January: it told the worker of step 48 to build its second pull request on a second branch, which the lock of one step a session refuses; the worker stopped and asked, about half an hour of its work had to be laid again.
  A second pull request of one step always comes from a NEW worker session on a branch of its own: the lock refuses the first worker every branch once its pull request is merged.
- In this session, the coordinator's own: it paused workers clumsily on 30 December and told the owner one "looked stopped" from a stale time; it committed the status file several times while its shape check was red;
  on 31 December it pushed papers twice that were not ready (a plan's row a program could not read; papers without the newest `main`), about forty minutes lost; it told the owner the engine would add about 90 KB where it added 46, and corrected it;
  it read "three for now" as a wish to change `CLAUDE.md` and was corrected by him: "Do not change anything in CLAUDE.md."

## Waiting for the owner

### When is the count of helper lines on your page mended (step 320)?

Your page says 68 thin lines and 77 is true: nine that hand on are not seen by the counting program. Asked twice on 1 January; both times the question was closed by a restart before an answer.

- **With step 312 and step 317, at the end of stage 3** (recommended). For: one worker and one reviewer mend the three small tool faults together, and the moves are not interrupted. Against: until then the page shows 68.
- **Now**. For: the page is true within hours. Against: a worker and a reviewer beside the moves, on the program that makes the page.
- **After the whole move**. For: your rule for faults found on the way. Against: the count stays too low the whole way; it can never read zero too early.

### When is the fault in the shared list of actions mended (step 323)?

Two people at one shared list: a colleague changes one action and adds another; on the other's screen one line vanishes and one stands twice, and an edit made then can overwrite the colleague's later change for good.
Old, on `main` too; it needs the shared store behind the sign-in. Asked on 1 January, 15:40 UTC.

- **At the end of stage 3, as a step of its own** (recommended). For: a change can be lost silently, the cause is one line in the new part, a check already shows it. Against: one worker and one reviewer more before the stage's walk; it changes what the product does, during the move.
- **Now, beside step 51**. For: mended within hours. Against: it touches the very file step 51 is moving; the two would meet.
- **After the whole move**. For: your rule for faults found on the way; nobody real uses the shared store yet. Against: the fault stays for weeks.

## Questions waiting for their step

- For the first move of the cleaners: take `packages/ground-sheet/src/cells-cleaners.ts` whole (`cellsCleaners`, 20 names) into `packages/ground-values/src/`, through its front door; `cells-table-rules.ts` then brings it in from there. Holding (`cells.js` 158-418) stays with the sheet.
- Freed by the table's rules and not yet moved: rows 4, 5 and 6 of the first move of Counting, and row 3 of the first move of figures; what each still needs stands in `docs/reference/notes/ground-sheet.md`.
- For the program (`tools/move.mjs`), limits found and not mended: it cuts few stretches by itself (most are cut by hand and carried by it); a hand-cut piece is refused at its first carrying and carried at the second run, and its sentence misleads;
  `--dry` said 0 refused for step 46 where the real run refuses;
  `--only mark` marks a stretch as moved whole where a part stays (the rows of `brand.js` and `judge.js` in `where-every-file-goes.md` are put right by hand after it); it writes `PORTAL` where a script knows only `G.PORTAL`.
- `docs/reference/where-every-file-goes.md` has fewer rows than git has files: new built scripts in `site/js` get no row. For whoever keeps that list.
- For the page of the red checks: `test_scales` and `test_ownwords` are red beside others in most runs on GitHub and right alone; both want their entry there, with their steps (298 and 287).
- Before the first step of stage 4: the step that lets a thing say its own kind is cut into one small step a thing, with new numbers, and read back with the details of stage 4 (decision 79; the list is `docs/reference/where-a-kind-is-named.md`).
  And: may a thing use another thing, a tool another tool, a layout another layout? The table "The parts, by tier" in `docs/reference/the-project-it-moves-into.md` names none, so the guard refuses them.
- Before each of stages 4 to 11 begins: its details are read back to the owner (decision 44). Before the first step of stage 10: its details were written without a talk with him.
- Older ones (two steps of later stages, the step that takes the old page builder away, the brief of the step that builds the shell, the project template): under "Questions waiting for their step" in `docs/history/handover-the-move-2026-12-30-fourth.md`.
