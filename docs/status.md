# Status

Rewritten at every step, never added to. What it no longer needs moves to `docs/history/`.
One file a build: a second build has its own, `docs/status-<build>.md`, with these same parts.
It is for agents. The owner reads his own page, which takes "In one line" and "Waiting for the owner" from here (the skill `status-report`).

- The report's link: https://claude.ai/artifact/22nGnXG1HKZp1EWAY2MzG3 (slug `0858c84a-68d0-4f09-8815-00a196a638bc`)
- The Studio's link, where the owner sees the product (step 244): https://claude.ai/artifact/ALnimdxuPuTZs278jcpFXE
  (slug `4ba58e3d-50de-4c49-af52-592a7e00b159`, version `1798531865-de78` of 29 December 2026: the Studio built from `main` at `4580e47`, the end of stage 2). It holds none of stage 3's moves: it is renewed when a stage has closed (decision 56).
  The owner asked on 30 December what is new in it: nothing a person sees, by design. He was offered a renewal with today's build and has not answered.

## In one line

Stage 3, the ground is drawn out, is being built: 19 of its 35 moves are merged, twelve of them on 31 December. The newest are step 46, the last move of Formulas, and step 42, the last move of Counting. Nothing a person sees has changed.
The page weighs 6,324 KB before the first screen, under its limit of 6,430 KB. One move is in review: step 47, the first of Reading a file.

## Which build

The move: the Studio that exists is moved into this project, into three tiers, in TypeScript. Stage 3 of 11, "The ground is drawn out", is being built. Stages 1 and 2 are closed, each on a full walk that passed.

## Who coordinates

`session_01R7sWUM1cUyQGuyP3sUPacT`, the sixth coordinator of the move, since 31 December 2026, 18:29 UTC, when the fifth (`session_01R7sWUKkZaWXZGhYbZrJEDz`) answered that it has stopped. It was told "The locks are on" at its start.
Every coordinator's session has the Madav-Studio repository alone and never adds a second (decision 59). Model: `claude-fable-5-2`.
The memory check said 60% at 20:30 UTC, not compacted: this file is whole as of step 42's merge.
The chain of sessions: the sixth is at depth 5 of 8, its workers at 6. A seventh can still start workers; the eighth could not, so the owner starts that one (the skill `handoff`, "When you cannot start it yourself").

## Merged

- Stages 1 and 2, and stage 3 up to the first cut of the sheet: `docs/history/handover-the-move-2026-12-30-fourth.md` and the steps themselves. Stage 2 closed on the full walk of 29 December (run 52587241642 on `03caa9d`).
- Stage 3, 19 of 35 moves, each with its reviewer's signature under "Tried" and its "Rows that stay" on its step: figures 1; Words 1 to 6; Counting 1 to 5 (the last: pull request 143, `f9a5d12`); the sheet's own rules (three cuts); the switchboard; 
  Formulas 1 to 3 (the engine: pull request 139, `88e369b`; the last: pull request 146, `2914be0`, the first merge of the sixth coordinator).
  The parts: `packages/ground-figures`, `ground-words`, `ground-counting`, `ground-sheet`, `ground-switchboard`, `ground-formulas`. Their notes: `docs/reference/notes/`.
- Beside the moves: the program of a move (step 300), strict made scripts (302), the rows that stayed and the helpers' counts on the owner's page (305, 307), the list of checks that hold less (306), 40 of them made whole (309), the made scripts shortened again (310, pull request 136, `a58b2f0`).
- What each pull request of 31 December was, word for word as this page held it: `docs/history/handover-the-move-2026-12-31-fifth.md`.
- On `main` now: `beforeAppKB` 6,324.0 of 6,430; 77 `cut` names, 68 thin lines; 119 script files of 120 (a way to take one back: the first move of Formulas, "Tried"); one nudge of a slide 29,773 of 30,000; a scroll through data 83,392.

## Running

One worker, `claude-opus-5-6` at `xhigh`, and its reviewer. Both report to the sixth coordinator.
Pull request 145 (step 47) is in review. `main` is at `f9a5d12` and these papers, and holds the last moves of Formulas and of Counting: the worker was told at 20:31 UTC to take it in and join before its one push.
No script file is added: the page stays at 119 of 120.

- Step 47, the first move of Reading a file, the new part `packages/ground-reading`: branch `claude/step-47-reading-a-file-move-1-of-3`, brief `docs/briefs/047-reading-a-file-move-1-of-3.md`, worker `session_01R7sWUKRRQKtVR69aYseppw` since 31 December, 18:03 UTC.
  Pull request 145, reported built at 19:48 UTC on `f01cc11`; its reviewer: `session_01R7sWUN7YgzUsYDZoWintZF` (`claude-opus-5-6`, `xhigh`) since 19:48 UTC.
  One table stays: 18 colour names in `canvas/tabletools.js`, for the third move of the table. The worker had used 701,000 tokens at 19:20 UTC: it may be compacted before its last push.
  Plan accepted and it cuts, all five rows by hand, none stays; no script file added (three pieces join `cells-table-rules.js`, one `cells-app-alone.js`, one new made script in the tag `shell-deckin`).
  By the coordinator's word no name joins `RULED`: the mark of the rules then also changes with a later change of the paste or the drawing reader.
  Conditions: no downloaded file comes to carry a reader it did not carry (it stops and tells the bytes if so); the drawing reader is read before `forms.js` asks it; the links' helpers handed in stay for the first move of Links; a kept test holds that the part names no page.

## What comes next

- **Every new coordinator reads `docs/reference/how-the-move-goes.md` first**: "The owner's rules for the move" and "What every coordinator of the move does". Then "Project rules" in `CLAUDE.md`, and decisions 82 to 94 in `docs/decisions.md`.
- **How many workers at once** is the coordinator's to decide, up to five, whenever it is safe (decision 94): no move before the one it waits for is merged, no two workers in the same files. `CLAUDE.md` is not changed, for decision 89 neither: "Do not change anything in CLAUDE.md."
- **After step 47** (nothing else is free before it is merged), as their "Waits for" allow: step 48 (Reading a file, move 2) after 47; then 49 and 50; step 58 (the cleaners) needs 42, 43, 49 and 56. `node tools/plan.mjs --next` and each step's "Waits for".
- **When a brief is written**: where a step's row names a file for another part's stretch (`*.for-*.js`) that was never made, the row is put right first, in the form `Take \`<the old file>\`: what is left of it, ...` (`node --test tools/move.test.mjs` holds the form).
  Done for `formula.js` (the first moves of Links and of Reading a file).
  Open: the rows that name stretches of the fourth and fifth moves of Counting (in the moves of the cleaners, the chart's forms, Hand on, Find) and of later moves.
- **What every reviewer's start says** since today: sign each step by its own number (decision 85); name each check that holds less or say none does (decision 83); a row never stays for the checks alone (decision 82);
  lay faults into the parts through `bridge.mjs --write` in the forms written today, and do not go by which checks are red: a check that looks in a made script for what must not be there goes blind when the words change (step 310's sentence stands on the list's page).
- **Papers**: tested by GitHub, merged by the coordinator without a reviewer (decision 89). Before pushing papers: `git fetch`, take `main` in, `node tools/report.mjs`, the shape check and the gate each alone, and `node --test tools/move.test.mjs` when a plan's row changed.
  Papers are held back while a move's pull request is about to merge and changes the report; a move's worker takes `main` in with its one push.
- **GitHub's "checks" job** is sometimes red for a refused reading of the comments (403): run that one job again once (step 311 mends it after the move). A reason in a "Check behind" line that is too short is refused too.
- **The full walk**: none has run since `03caa9d` (19 moves, the bridge's safety step, the shortening). It is due when stage 3 closes and may be run earlier. Two of its blocks are known red, the helper's fault and not the app's: step 312, at the end of stage 3 (decision 92).
- **Step 308** (the forecast, `docs/pages/the-forecast.md`: stage 3 closes about 5 to 7 January 2027): renewed at each close of a stage; Done at its first renewal.
- **Kept on the owner's word** ("Keep them."): `docs/materials/2026-12-30-five-observations.md`, and the briefs of the second move of Counting and of the rows that stayed.
- Small things open (from the reviewer of step 42): `mean` and `over` stop with an error when handed a frozen running state, where they passed over the write before; nobody hands one, and the part's page says it;
  line 332 of `tools/bridge.test.mjs` needs another example when `motion.js` moves.
- Small things open (from the reviewer of step 46): `docs/reference/notes/the-bridge.md`, line 71, says `test_grid` is kept from going blind; it was not, and step 46's lines closed it for every part;
  the last row of `ledger.js` (step 41) is written "moved whole" and that of `wired.js` (step 46) "in part", though both stand the same way: one form for both;
  `test_members` and `test_charts_file` were red beside others and right alone, as `test_scales` and `test_ownwords` are.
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
- By the coordinator, told to him at step 42's merge on 31 December: a period in words moved into `ground-counting` with `periods.js`, not into `ground-figures` (step 30, row 10);
  `had` moved inside `figures.ts` (step 40, row 7). Both stand on their steps.
- 31 December: about 180 more older checks were changed over ten moves and steps 309 and 310, every one decided by a reviewer, none by a builder.

### Faults found since the last handover

- In the product, none that the move caused. Old faults written as steps for after the move: the note after a sort (step 293, now in `packages/ground-sheet/src/cells-app-alone.ts`); GitHub's check without its key (step 311);
  a controller worked out from others does not follow them on a dashboard (step 313) nor in a downloaded presentation (step 314), found by the worker of step 46, told to the owner on 31 December.
- In the checks: two blocks of the full walk red since pull request 103 through the walk's own helper (step 312); one check that had gone blind (`test_frame`), mended with step 310.
- The page's weight grew unseen by 230 KB over stage 3 until an older check turned red; mended by step 310. The engine was first handed the whole shared name, which hid what it asks; found by its second worker and mended before its pull request.
- In this session, the coordinator's own: it paused workers clumsily on 30 December and told the owner one "looked stopped" from a stale time; it committed the status file several times while its shape check was red;
  on 31 December it pushed papers twice that were not ready (a plan's row a program could not read; papers without the newest `main`), about forty minutes lost; it told the owner the engine would add about 90 KB where it added 46, and corrected it;
  it read "three for now" as a wish to change `CLAUDE.md` and was corrected by him: "Do not change anything in CLAUDE.md."

## Waiting for the owner

- The Studio's link: on 30 December he asked what is new in it (nothing a person sees, by design) and was offered a renewal with today's build, ahead of the rule (decision 56: after a stage has closed).
  He has not answered, and nothing waits for it. On his yes: renew it as "The Studio's link" says in `docs/reference/how-the-move-goes.md`, "What every coordinator of the move does".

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
