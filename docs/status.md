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

Stage 3, the ground is drawn out, is being built: 25 of its 35 moves are Done in the plan (the sixth coordinator counted one too many since 1 January and told the owner 24, then 26: corrected to him on 2 January); three more are partly in.
  The newest are step 52, the third move of Keeping, and step 56: the pure rules of who may see and change are in the new project, and no rule is looser. Links is half in. Nothing a person sees has changed.
The page weighs 6,351 KB before the first screen, under its limit of 6,430 KB. The full walk of 1 January did not pass, for two checks of its own that are behind and no fault of the app.

## Which build

The move: the Studio that exists is moved into this project, into three tiers, in TypeScript. Stage 3 of 11, "The ground is drawn out", is being built. Stages 1 and 2 are closed, each on a full walk that passed.

## Who coordinates

`session_01R7sWUKw66hDGnuRizbE6cY`, the seventh coordinator of the move, since 2 January 2027, 05:22 UTC, when the sixth (`session_01R7sWUM1cUyQGuyP3sUPacT`) answered that it has stopped. It was told "The locks are on" at its start.
Every coordinator's session has the Madav-Studio repository alone and never adds a second (decision 59). Model: `claude-fable-5-2`. Read first: `docs/reference/how-the-move-goes.md`.
The chain of sessions: the seventh is at depth 6 of 8, its workers at 7. The eighth could start no workers, so the owner starts that one (the skill `handoff`, "When you cannot start it yourself").

## Merged

- Stages 1 and 2, and stage 3 up to the first cut of the sheet: `docs/history/handover-the-move-2026-12-30-fourth.md` and the steps themselves. Stage 2 closed on the full walk of 29 December (run 52587241642 on `03caa9d`).
- Stage 3, 25 of 35 moves Done (steps 30 to 52, 56 and 57), each with its reviewer's signature under "Tried" and its "Rows that stay" on its step: figures 1; Words 1 to 6; Counting 1 to 5 (the last: pull request 143, `f9a5d12`);
  the sheet's own rules (three cuts); the switchboard; who may see and change (pull request 174, `4a4a289`); Keeping 1 to 3 (pull requests 154 and 158; 161, 166 and 169; 173, `6f2edc4`); Reading a file 1 to 3 (pull requests 145; 150 and 152; 155 and 160, the last `7d331a8`); 
  Formulas 1 to 3 (the engine: pull request 139, `88e369b`; the last: pull request 146, `2914be0`, the first merge of the sixth coordinator).
  The parts: `packages/ground-figures`, `ground-words`, `ground-counting`, `ground-sheet`, `ground-switchboard`, `ground-formulas`, `ground-reading`, `ground-keeping`, `ground-access`, `ground-links`. Their notes: `docs/reference/notes/`.
- Beside the moves: the program of a move (step 300), strict made scripts (302), the rows that stayed and the helpers' counts on the owner's page (305, 307), the list of checks that hold less (306), 40 of them made whole (309), the made scripts shortened again (310, pull request 136, `a58b2f0`).
- What each pull request of 31 December was, word for word as this page held it: `docs/history/handover-the-move-2026-12-31-fifth.md`.
- On `main` now: `beforeAppKB` 6,351.1 of 6,430; 86 `cut` names, 79 thin lines (the owner's page says 68 until step 320 mends its count); 119 script files of 120 (a way to take one back: the first move of Formulas, "Tried"); one nudge of a slide 29,773 of 30,000; a scroll through data 83,392.

## Running

`main` is at `19567ef` (pull request 178, the last merged move) and the papers after it. Pull request 180 is open and under review; pull request 184, the second of step 53, is built and under review. Three workers and two reviewers run, each `claude-opus-5-6` at `xhigh`.

- Step 53, the last move of Keeping, in THREE pull requests: brief `docs/briefs/053-keeping-move-4-of-4.md`. The first, 178 (row 2, the rules that join), merged on 2 January, 04:25 UTC as `19567ef`, signed for that part alone.
  The second, rows 5, 6 and 7 (`unsaved.js`, `leftas.js`, `dbopen.js`):
  NEW worker `session_01R7sWUJAb9ZqwTjHGfpJzg3` since 04:25 UTC on `claude/step-53-keeping-move-4-of-4-2`, draft pull request 184;
  its plan was accepted at 04:32 UTC: row 6 moves now and changes the print of the code once (`90e512ae1f` to `81a52c7bfa`), so every dashboard works its kept answers out once more;
  `leftas.js` is left out of a downloaded presentation if nothing there asks for it; row 7 moves with one new `cut` name. It stops before 6,358 KB. The third, rows 1, 3 and 4, by another NEW worker on `-3`.
  Built 06:02 UTC as pull request 184, head `6c26587`: 6,352.89 KB, 87 `cut` names; red `test_unsaved.py` 30 and the bridge's `ideas-handed-by-name.test.ts` 21. Reviewer `session_01R7sWULqpNCPfbpmrXPkzsh` since 06:03 UTC.
- Step 58, the first move of the cleaners, in TWO pull requests: brief `docs/briefs/058-the-cleaners-move-1-of-4.md`, branch `claude/step-58-the-cleaners-move-1-of-4`. The first makes `packages/ground-values` and moves rows 10, 6, 8 and 9; the second, rows 5 and 7, by a NEW worker.
  Rows 1 to 4 run on the server and stay whole. Row 10 changes the mark of the rules once, and so does the second part of Links: never both open at once; the cleaners go first.
  Worker of the first `session_01R7sWUKviXQUtJqVZ95gJcZ`: built 2 January, 04:37 UTC as pull request 180, head `3450884`, which holds `19567ef`: the mark goes from `848ead6167` to `1715656891` by one line of a note; 6,353.08 KB; one new `cut` name (87).
  GitHub is red on it for 31 unit files and 34 old check programs that load the canvas alone: 43 lines proposed in 39 files, none changed by the worker. Reviewer `session_01R7sWUKqcSNnBBhL1VLebh3` since 04:37 UTC decided each "check behind"; head `789b488` (06:06 UTC).
- Step 54, the first move of Links, in TWO pull requests: brief `docs/briefs/054-links-move-1-of-2.md`. The first, 175 (rows 1 and 5, the new `packages/ground-links`), merged on 2 January, 02:33 UTC as `c59d08e`, signed for that part alone.
  The second, rows 2, 3 and 4, by a NEW worker on `claude/step-54-links-move-1-of-2-2`: it starts only after the cleaners' first pull request is merged, for both change the mark of the rules.
- Step 63, the first move of the door for actions, in ONE pull request: brief `docs/briefs/063-the-door-for-actions-what-exists-move-1-of-2.md`, branch `claude/step-63-the-door-for-actions-what-exists-move-1-of-2`.
  A new part `packages/ground-door`. Its rows were put right on 2 January (`icons.js` lines 62-124, `shell/shared.js` lines 92-116). Its files meet no open pull request, but for the made lists.
  Worker `session_01R7sWUJZq8un9JAqjj5XrZv` since 2 January, 06:06 UTC; it sends its plan first. Open for its plan: where the made script of row 1 stands (a downloaded presentation must keep its icons), and how much of row 2 leaves by hand.
Who may see and change is Done: pull request 174, merged on 2 January, 01:36 UTC as `4a4a289`, signed on the step; a new part `packages/ground-access`; rows 1 to 4 stay whole on the server; no rule looser.

## What comes next

- **Every new coordinator reads `docs/reference/how-the-move-goes.md` first**: "The owner's rules for the move" and "What every coordinator of the move does". Then "Project rules" in `CLAUDE.md`, and decisions 82 to 100 in `docs/decisions.md`.
- **How many workers at once** is the coordinator's to decide, up to five, whenever it is safe (decision 94): no move before the one it waits for is merged, no two workers in the same files. `CLAUDE.md` is not changed, for decision 89 neither: "Do not change anything in CLAUDE.md."
- **What waits for what**: 55 for 54; 59 and 62 for 58; 60 and 61 after 59; the third part of 53 (rows 1, 3, 4; a NEW worker on `-3`) after its second is merged; 63 waits for 56 alone, which is Done: it may start once its brief is written and its rows are put right, and 64 after it.
  `node tools/plan.mjs --next`.
  A step is set to Building in the papers, and those merged, BEFORE its worker starts: the start lock reads `main`.
- **Told to the owner before it merges** (the coordinators' page): that the cleaners' first part changes the mark of the rules once, and row 6 of the last move of Keeping the print of the code once. Both were told to him on 2 January (02:28 and 04:33 UTC); say it again in the "Merged:" message.
- **No full walk has run on**: steps 49 to 52, 56, and the first parts of 53 and 54 (the walk of 1 January ran on `1c58899`, 21 moves in). The stage's own walk covers them.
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
  The stage's own walk is still due when stage 3 closes; steps 312, 317 and 320 are mended together just before it, by one worker and one reviewer (decisions 92, 97 and 99); step 327 too, by a worker and a reviewer of its own, since it changes what the product does (decision 100).
- **Step 308** (the forecast, `docs/pages/the-forecast.md`: stage 3 closes about 5 to 7 January 2027): renewed at each close of a stage; Done at its first renewal.
- **Kept on the owner's word** ("Keep them."): `docs/materials/2026-12-30-five-observations.md`, and the briefs of the second move of Counting and of the rows that stayed.
- Small things open (from pull request 178, seen by its worker and its reviewer): on a busy machine `main` itself counts 29,871 and once 29,909 calls for one nudge of a slide, of the ceiling of 30,000: the 98 calls of a timer of `portal.workspace` fall into the step. Quiet, it is 29,773.
- Small things open (from the reviewer of pull request 161): if the helper `old-studio/tests/moved.py` also read `shell-speak-rules.js`, ten of the rows step 37 left on the list of checks that hold less would be whole (tried green, no fault laid in yet);
  `test_scales` asks only that what was drawn is right, never how many, so a chart that never appears would pass.
- Small things open: `tools/bridge.test.mjs` line 382 was red once on papers (pull request 153): it counts the names on the page, 316 where it had counted 318, while scripts still come in after the first screen; a count that hangs on timing, for the page of the red checks.
- Small things open (from step 48): the signature of pull request 150 said no check held less, and two did (`test_versions` 32, `test_pictures` 55); pull request 152 closed both, and step 48 says so;
  the guard of older checks does not see a changed check program in `old-studio/tools/` (step 329, a tool's fault; only the reviewer holds those);
  `tools/move.mjs`, lines 297 and 419, still say "eight files" where the mark of the rules has ten names; so do lines 134 and 151 of `docs/reference/how-the-move-goes.md`.
- Small things open (from the reviewer of step 47): the table of 18 colour names stays in `canvas/tabletools.js` for the third move of the table, whose home is under the same guard against colours: that move decides where it stands;
  `bridge.mjs --check` does not see a reader carried into every downloaded file (a check of the part holds it now).
- Small things open (from the reviewer of step 42): `mean` and `over` stop with an error when handed a frozen running state, where they passed over the write before; nobody hands one, and the part's page says it;
  line 332 of `tools/bridge.test.mjs` needs another example when `motion.js` moves.
- Small things open (from the reviewer of step 46): `docs/reference/notes/the-bridge.md`, line 71, says `test_grid` is kept from going blind; it was not, and step 46's lines closed it for every part;
  the last row of `ledger.js` (step 41) is written "moved whole" and that of `wired.js` (step 46) "in part", though both stand the same way: one form for both;
- Small things open, older: `docs/reference/how-the-move-goes.md`, lines 141, 217 and 219, describe `shell/languages.js` and `speak.js` as they were; the rows of `shell/speak.js` and `shell-words.js` in `where-every-file-goes.md` name `apps/studio` as home on a reviewer's advice, in no decision,
  and no step takes them yet; on `docs/pages/rows-that-stayed.md` the third row of the first move of figures lacks its "Goes with".

## The short list of the handover

Handed over by `session_01R7sWUM1cUyQGuyP3sUPacT`. What this page held before: `docs/history/handover-the-move-2027-01-02-sixth.md`.

### Decided for the owner since the last handover

- By the owner himself: the Studio's link renewed ahead of the rule (decision 95); a full walk after step 48 (96); step 317 with step 312 at the end of stage 3 (97); step 323 after the whole move (98); step 320 at the end of stage 3 (99); step 327 at the end of stage 3 (100).
  On 2 January he said again: up to five workers where it disrupts nothing, by the coordinator's judgment (decision 94 already).
- By the coordinator, each told to him: step 51 in three pull requests with one made script; what stays of `shell/drive.js` with the first move of the shell; rows that run on the server stay whole (steps 50, 56, 58);
  `after` stays in `views/sheet.js` (step 52); the join's rule is carried in `keeping-app-alone.js` and `join.js` stays one line (step 53);
  the table's cleaners move with one change of the mark of the rules, and row 6 of step 53 with one change of the print of the code: each makes kept work be worked out once more, with no loss.
- About 150 more older checks were changed over steps 42 to 58, every one decided by a reviewer, none by a builder.

### Faults found since the last handover

- In the product, none that the move caused. Old faults written as steps for after the move: steps 313 to 316, 318, 319, 321 to 326, 328, 330.
  Placed by the owner: step 317 and step 327 at the end of stage 3, step 323 after the whole move. To be asked of him: step 331, where work is lost.
- In the move's own tools: the count of thin lines (step 320, the owner's page says 68 where 79 is true); the guard of older checks does not see a changed check program in `old-studio/tools/` (step 329);
  on a busy machine `main` itself counts up to 29,909 calls for a nudge of a slide, of 30,000 (a timer falls into the step; quiet it is 29,773).
- The sixth coordinator's own: it told a worker to build a second pull request on a second branch, which the lock refuses (about half an hour lost; the rule stands in `how-the-move-goes.md`);
  it asked the owner a question before giving him the walk's result; it passed on a worker's unproved sentence about a wide table and corrected it;
  it tried to start three workers before their steps said Building on `main`, and lost about half an hour (the rule stands in `how-the-move-goes.md` now).

## Waiting for the owner

### When is the slide lost in a private window mended (step 331)?

In a private window, where the browser gives no database, a slide deleted in one tab and changed in the other is said to be kept, but it is gone, also after opening again. Work is lost. Rare; old, on `main` too.
  Asked on 2 January, 04:28 UTC, in words and with the two buttons under the message; no selectable prompt was answered. Ask it as one when he next writes.

- **At the end of stage 3, with step 327** (recommended). For: work is lost, so it should not wait for weeks. Against: one more small mend before the stage's walk; the product changes during the move.
- **After the whole move**. For: your rule for faults found on the way. Against: the loss stays possible for weeks.

## Questions waiting for their step

- For the second part of the cleaners' first move: the emblem's rule (row 7) is held today as ONE TEXT with `store.js` by `test_doors.py` 36, 37, 55 and `check-store.mjs` 310-313; once it is TypeScript that promise needs another way to be held: the reviewer's decision, possibly the owner's.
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
