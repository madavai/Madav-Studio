# Status

Rewritten at every step, never added to. What it no longer needs moves to `docs/history/`.
One file a build: a second build has its own, `docs/status-<build>.md`, with these same parts.
It is for agents. The owner reads his own page, which takes "In one line" and "Waiting for the owner" from here (the skill `status-report`).

- The report's link: https://claude.ai/artifact/22nGnXG1HKZp1EWAY2MzG3 (slug `0858c84a-68d0-4f09-8815-00a196a638bc`)
- The Studio's link, where the owner sees the product (step 244): https://claude.ai/artifact/ALnimdxuPuTZs278jcpFXE
  (slug `4ba58e3d-50de-4c49-af52-592a7e00b159`, version `1798531865-de78` of 29 December 2026: the Studio built from `main` at `4580e47`, the end of stage 2). It holds none of stage 3's moves: it is renewed when a stage has closed (decision 56).
  The owner asked on 30 December what is new in it: nothing a person sees, by design. He was offered a renewal with today's build and has not answered.

## In one line

Stage 3, the ground is drawn out, is being built: 14 of its 35 moves are merged, seven of them on 31 December, with two cuts of the sheet; nothing a person sees has changed.
The page had grown heavier than an older check allows; on your word its limit is 6,600 KB for now, and step 310 makes the moved scripts short again and puts it back.
 The first half of the second move of Formulas is merged. Next to merge: the step that makes your list of checks whole, then the sheet's last cut.

## Which build

The move: the Studio that exists is moved into this project, into three tiers, in TypeScript. Stage 3 of 11, "The ground is drawn out", is being built. Stages 1 and 2 are closed, each on a full walk that passed.

## Who coordinates

`session_01R7sWUKkZaWXZGhYbZrJEDz`, the fifth coordinator of the move, since 30 December 2026, 02:05 UTC. It was told at its start "The locks are on"; its session has the Madav-Studio repository alone and never adds a second (decision 59).
It took over from `session_01R7sWUJKD4cro9jt2mD1big`, the fourth, which has stopped: it starts, merges and writes nothing, and sends the owner's words on if he writes there.
Model: `claude-fable-5-2`.

## Merged

- Stage 1, "Before the move", and stage 2, "The knots are opened" (the one list of scripts, a door on each of the 160 files of the five scripts, GitHub's checks on every pull request): `docs/history/handover-the-move-2026-12-30-fourth.md` and the steps themselves.
  Stage 2 closed on the full walk of 29 December, 19:00 UTC (run 52587241642 on `03caa9d`): "Nothing new is red, and every check ran exactly once" (decision 80).
- Stage 3 so far, each with what its reviewer tried on its step in `docs/plan/`, and the rows that stay written there under "Rows that stay":
  - Step 300 (pull request 91): `node tools/move.mjs <step>`, the program for the routine of a move. Step 302 (101): every made script is strict; `bridge.mjs --check` holds the downloaded files; `--write --with <the other side's names.json>` when two moves met.
  - Step 30 and step 31 (93): `packages/ground-figures`. Step 38 (96): `packages/ground-counting`. Step 32, step 33 (95) and step 34 (104): `packages/ground-words`.
  - The first cut of the sheet's own rules (103, 30 December, 01:44 UTC): `packages/ground-sheet`, the table's rules; with it row 4 of the first move of figures, and the cleaners as one file of their own.
  - Step 294 (98): the block FX23 of the walk was behind (two pages, one clipboard); the app is right.
- The notes of each part that has moved, for whoever moves the next: `docs/reference/notes/` (`ground-figures`, `ground-counting`, `ground-words`, `ground-sheet`, `the-bridge`).

## Running

Workers and reviewers each `claude-opus-5-6` at `xhigh`. `main` is at `6002c69` and these papers. Order of merging: step 309 (130), then the sheet's last cut (125), then Counting (134); each later one takes `main` in and joins.

- Step 309, the checks that hold less are made whole: branch `claude/step-309-the-old-checks-that-hold-less`, pull request 130 (draft, head `38eea06`), brief `docs/briefs/309-the-old-checks-that-hold-less-are-made-whole-again.md`, worker `session_01R7sWUM8UUvzJyb8T2QR1BW`.
  Signed by its reviewer `session_01R7sWUKpj7Kbe49AJFzoqc1` on `001358b` (40 checks, 68 lines, 20 of them corrected by the reviewer; 23 rows in 22 checks stay on the list).
  It takes `main` in once more and joins one line of `test_cells.py` that 132 also changed; the reviewer looks at that join; then GitHub green, then merge.
  The reviewer's full report is in the coordinator's messages of 11:57 UTC; for the papers at its merge: what stays (14 rows for the last move of the shell, 3 and 1 for two later moves, 5 for the sheet's cut until 125 is merged), and one limit (`test_canvas` 40).
- Step 41, the fourth move of Counting (ten whole files, about 2,300 lines): branch `claude/step-41-counting-move-4-of-5`, brief `docs/briefs/041-counting-move-4-of-5.md`, worker `session_01R7sWUMwMX52uYgcyCqwHy7` since 31 December, 09:38 UTC.
  Its plan is accepted: one pull request. Its counts: a nudge of a slide 29,773 as on `main`, small rises elsewhere far under their ceilings, no new script file; `ledger.js` keeps one old line; `exact()` stays asked at every call.
- Step 45, the second move of Formulas, in two pull requests. The first is merged: pull request 132, `6002c69` (`morefns`, `fillfns`, `fpicks`, `fhow`; signed for rows 2 to 5; its worker and reviewer are finished).
  The engine, row 1, goes to a new worker once the sheet's last cut is on `main` (the lock allows one branch a session): branch `claude/step-45-formulas-move-2-of-3-2`. No brief yet; the step stays Building and is named here for that.
  Its programs stand in two comments on pull request 132, "For the worker of the engine: the programs that cut it": run on that day's `main` they make it anew (247 of 247 statements the same; 473,000 formulas, 878,000 questions, none differs).
  Measured: 45.8 KB before the first screen, no script file. Not done: tests, old programs, counts, older checks' lines, the browser. The stricter clock check of `values-alone.test.ts` refuses four of its lines (named in the first comment).
  Open for its brief: the lines that stay (links, a workbook's formulas taken in, their languages) are inside `formula.js`; the first move of Links and the first move of Reading a file expect files of their own (`formula.for-ground-links.js`, `formula.for-ground-reading.js`).
  Decide and make plan and brief agree.
- Step 41's worker measures `beforeAppKB` 6,425.1 (`main` 6,404.8); pull request 134, head `155b377`, built; reviewer `session_01R7sWUKzPn8uE1H4AzPTSR4` since 31 December, 11:58 UTC decides its 47 lines in 37 files.
- Step 43, the sheet's third and last cut, pull request 125, head `052286a`: passed, both signatures given (the cut, and the third row of the first move of Words) by its reviewer `session_01R7sWULHQyBWy5LdeWb8hbx`; worker `session_01R7sWUKobQJgTHZDWE1DygY`.
  GitHub was red and right on it: `test_split.py::test_the_page_under_its_budgets`, `beforeAppKB` 6,437.05 over 6,430 (`old-studio/tools/perf/budgets.json`). Measured: `03caa9d` 6,227.4; `main` 6,404.8 with 118 script files; this cut 119.
  The owner's answer (decision 91): the limit is 6,600 until step 310 is merged. The worker lays that one number in, the reviewer looks at that change alone, then GitHub green, then merge.
- Step 310, the made scripts are shortened again: branch `claude/step-310-the-scripts-the-move-makes-are-shortened-again`, brief `docs/briefs/310-the-scripts-the-move-makes-are-shortened-again.md`, worker `session_01R7sWUJPmuZXcgTT8aEPyK5` since 31 December, 12:11 UTC.
  Its plan is accepted: esbuild writes no template text, arrow or short object; `carry` in counted loops; a new `tools/bridge-older.mjs` writes `var` for `const`/`let` only where sure and refuses otherwise; `shrink.py` untouched. First measure 6,404.8 to 6,303.9; 69 of 70 shortened.
  It puts the limit back to 6,430 only with 125, 134 and the engine's order decided by the coordinator. A script that stays long must stand on a short list in its test, or the check is red.
  The cause, measured by the worker of step 45: `shrink.py` gives up on words the bridge's `carry` and the bundler write, so all 70 made scripts are unshortened; written the older way, 6,404.8 becomes 6,299.8 (size only, run in no browser).
  At its merge, for the papers: the review is kept in the coordinator's scratch file `review-125.md` and in the reviewer's report; five rows of the list come off (`test_canvas.py` icons, `test_cells.py` 125, `test_keptorder.py`, `test_merged.py`, `test_twice.py`),
  and the worker of the checks' step leaves those five alone;
  the old fault with `apartBy3` now stands in `packages/ground-sheet/src/cells-app-alone.ts`, lines 45 and 50, to be written on its step; the page of the move says eight files of the mark where there are nine, and still names that fault under `nobodyDeclares`.
  The step is Done when this cut is merged.
- After each merge of a move the other open move joins `names.json` with `--write --with`; at each merge: the step's papers, the rows its reviewer handed over into `docs/reference/checks-that-hold-less.md`, the report from a branch that holds all of `main`, the owner's link,
  archive worker and reviewer.
- Merged on 31 December: the second move of Counting (pull request 113), the rows that stayed and the helpers' counts (111) with their mend (120), the switchboard (110), the last three moves of Words (115), the second cut of the sheet (116), the list of checks that hold less (122),
  the first move of Formulas (124, `0f5ba2e`).
- One nudge of a slide counts 29,773 on `main`; an older check holds 30,000. A scroll through data counts 83,392. The page has 118 script files of 120; a way to take one back is known (the first move of Formulas, "Tried").
- The rows of `shell/speak.js` and `shell-words.js` in `where-every-file-goes.md` name `apps/studio` as their home: a reviewer's advice, in no decision; the coordinator confirms it against the plan's rows of the shell, or asks the owner.
  No step takes what is left of `shell/speak.js` nor the new `shell-words.js` (two rows on the last move of the shell are advised); `how-the-move-goes.md`, lines 141, 217 and 219, still describe `languages.js` and `speak.js` as they were,
  and it says eight files in the mark of the rules where there will be nine.
- On `docs/pages/rows-that-stayed.md`, the third row of the first move of figures says "Not written on the step yet" under "Goes with": to be written on its step.
- Open with the owner: the exact new line of `CLAUDE.md` for decision 89 (papers are tested, code and checks are reviewed), as a selectable prompt.

## What comes next

- **Every new coordinator reads `docs/reference/how-the-move-goes.md` first**: "The owner's rules for the move" and "What every coordinator of the move does". Every rule that holds beyond a handover stands there, not here. Then "Project rules" in `CLAUDE.md`.
- **The owner's five observations of 30 December** are steps 305, 306, 307 and 308 and decisions 82 to 86; his words: `docs/materials/2026-12-30-five-observations.md`.
  The list of checks that hold less is merged and on his page; the step that makes them whole is being built (decision 87).
  Step 308 (the forecast): its first page is `docs/pages/the-forecast.md`; renewed at each close of a stage. Its first part is tried; the step is Done when its first renewal is.
  From the next review on, every reviewer's brief says: sign each step by its own number (decision 85), and name in plain words each check that holds less, or say that none does (decision 83).
  Step 32, row 3 (the two tables of sentences) stayed for the checks alone and moves (decision 82): with the third cut of the sheet, or a small step of its own once step 43's second cut is merged.
- **The full walk**: none has run on the moves merged after `03caa9d` (Counting, Words, the bridge's safety step, the table's rules). It is due when stage 3 closes, and may be run earlier.
- **The owner's four answers of 31 December** are decisions 87 to 90: the checks that hold less are made whole now (step 309, being built); a worker pushes after each piece; papers are tested only; a critical fault only on his word.
  `CLAUDE.md` still says every pull request is reviewed: its exact new line is to be proposed to him.
- **Kept on the owner's word** (31 December: "Keep them."): `docs/materials/2026-12-30-five-observations.md`, and the briefs of the second move of Counting and of the rows that stayed, though their steps are merged. They are not deleted.
- **After the five that run**, as their "Waits for" allow: the fourth move of Counting, the second of Formulas, then the rest of stage 3; most of it waits in a chain behind Formulas. Each worker sends its plan in ten lines before it cuts.

## The short list of the handover

Handed over by `session_01R7sWUJKD4cro9jt2mD1big` to `session_01R7sWUKkZaWXZGhYbZrJEDz`. What this page held before: `docs/history/handover-the-move-2026-12-30-fourth.md`.

### Decided for the owner since the last handover

- By the owner himself: the step that lets a thing say its own kind is built with each thing, after it has moved (decision 79); a stage closes only on a full walk that passes, and FX23 was mended first (decision 80); the bridge's safety step before the next moves (decision 81).
- By the coordinator, each told to him: a piece cut out of a joined script answers under one new name on the bridge, beginning with `cut`, with one thin line a function in the old file.
  The mark of the rules may change with a move, and a cut file's name joins it. `Object.hasOwn` was taken out of the bridge inside the first move (it shut older browsers out).
- Rows that stay: in every move some rows could not leave without changing what the app does. They stay untouched and are written on their step under "Rows that stay", with what they should go with.
  None has a step number of its own; "Done" on a move does not mean every row has moved. He was told.
- Row 3 of the first move of Words (two tables of sentences in `cells.js`) and row 8 of Counting (`exact.for-ground-counting.js`, for the live switch `PORTAL.exact.on`) stay by the coordinator's decision.
- The sheet's own rules are cut in two pull requests; the cleaners moved with the first cut as one file, `packages/ground-sheet/src/cells-cleaners.ts`, a temporary home.
- One limit of the bridge's new check was accepted: a handed script that asks an old moved name while it loads is not seen. Every move opens a downloaded dashboard and a downloaded presentation.
- About 215 older checks were changed over the moves, the safety step and FX23, every one decided by a reviewer as behind, none by a builder.

### Faults found since the last handover

- In the product, none that the move caused. One was caught before its merge: the first move showed an empty home in a browser without `Object.hasOwn`; mended, and held by a test.
- Old faults of the app, each written as a step for after the move: a downloaded presentation sometimes leaves out its strip; the card of LOG says another formula's words; the sentence after a paste that brings nothing does not fit a tile.
- **In this session, the gravest: the fourth coordinator closed stage 2 on two red walks and was corrected by the owner**: "This is a violation of coordinator responsibility. You cannot close when full walk shows red."
  What happened: `docs/history/the-move-2026-12-29-the-close-of-stage-2.md`.
- Also in this session: it wrote "No news." to the owner far too often; it ran one worker where he had asked for at least three; it let two workers sit for an hour and more before telling them to push; it committed the status file twice while its shape check was red.

### What the fifth coordinator found at its arrival

- Nothing ran and no pull request was open, as the page said. The fourth answered each point and then stopped.
- Pull request 101 (step 302) has no "Check behind" comment because it changed no older check: its check files are all new. Its reviewer's verdict came by message; what it tried stands on step 302, "Tried".
- `node tools/report.mjs` on a clean `main` changes one place of `docs/status-report.html` (same size): not looked into, small.
- About 55 old branches stand on GitHub (`claude/coordinator-*`, the first steps): merged, left alone, not urgent.
- "Madav Studio coordinator handoff", `session_01R7sWUMReqX6dfR2455aK6p`, is the owner's own session for the old Studio: left alone.

## Waiting for the owner

## Questions waiting for their step

- For the first move of the cleaners: take `packages/ground-sheet/src/cells-cleaners.ts` whole (`cellsCleaners`, 20 names) into `packages/ground-values/src/`, through its front door; `cells-table-rules.ts` then brings it in from there. Holding (`cells.js` 158-418) stays with the sheet.
- Freed by the table's rules and not yet moved: rows 4, 5 and 6 of the first move of Counting, and row 3 of the first move of figures; what each still needs stands in `docs/reference/notes/ground-sheet.md`.
- For the program (`tools/move.mjs`), limits found and not mended: it cuts few stretches by itself (most are cut by hand and carried by it); a hand-cut piece is refused at its first carrying and carried at the second run, and its sentence misleads;
  `--only mark` marks a stretch as moved whole where a part stays (the rows of `brand.js` and `judge.js` in `where-every-file-goes.md` are put right by hand after it); it writes `PORTAL` where a script knows only `G.PORTAL`.
- `docs/reference/where-every-file-goes.md` has fewer rows than git has files: new built scripts in `site/js` get no row. For whoever keeps that list.
- For the page of the red checks: `test_scales` and `test_ownwords` are red beside others in most runs on GitHub and right alone; both want their entry there, with their steps (298 and 287).
- `old-studio/engine/scripts.json`, under `byHand`, still says "the six files whose text marks the rules": eight now. A worker's to change, with a move that touches that file.
- Size: a made script is not shortened. The page grew by about 100 KB over the seven moves, a downloaded file by 30 to 50 KB. Look at it when stage 3 closes.
- Before the first step of stage 4: the step that lets a thing say its own kind is cut into one small step a thing, with new numbers, and read back with the details of stage 4 (decision 79; the list is `docs/reference/where-a-kind-is-named.md`).
  And: may a thing use another thing, a tool another tool, a layout another layout? The table "The parts, by tier" in `docs/reference/the-project-it-moves-into.md` names none, so the guard refuses them.
- Before each of stages 4 to 11 begins: its details are read back to the owner (decision 44). Before the first step of stage 10: its details were written without a talk with him.
- Older ones (two steps of later stages, the step that takes the old page builder away, the brief of the step that builds the shell, the project template): under "Questions waiting for their step" in `docs/history/handover-the-move-2026-12-30-fourth.md`.
