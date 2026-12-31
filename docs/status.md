# Status

Rewritten at every step, never added to. What it no longer needs moves to `docs/history/`.
One file a build: a second build has its own, `docs/status-<build>.md`, with these same parts.
It is for agents. The owner reads his own page, which takes "In one line" and "Waiting for the owner" from here (the skill `status-report`).

- The report's link: https://claude.ai/artifact/22nGnXG1HKZp1EWAY2MzG3 (slug `0858c84a-68d0-4f09-8815-00a196a638bc`)
- The Studio's link, where the owner sees the product (step 244): https://claude.ai/artifact/ALnimdxuPuTZs278jcpFXE
  (slug `4ba58e3d-50de-4c49-af52-592a7e00b159`, version `1798531865-de78` of 29 December 2026: the Studio built from `main` at `4580e47`, the end of stage 2). It holds none of stage 3's moves: it is renewed when a stage has closed (decision 56).
  The owner asked on 30 December what is new in it: nothing a person sees, by design. He was offered a renewal with today's build and has not answered.

## In one line

Stage 3, the ground is drawn out, is being built: 16 of its 35 moves are merged, nine of them on 31 December, the sheet's own rules whole among them; nothing a person sees has changed.
The page had grown heavier than an older check allows; on your word its limit is 6,600 KB for now, and step 310 makes the moved scripts short again and puts it back.
Step 310 is built and in review: the page comes back to 6,311 KB before the first screen, under the old limit. The formula engine is being built by a new worker and merges after it.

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
  - Step 309 (pull request 130, `d73a73b`): 40 older checks see the moved code again, 68 lines, each decided and tried with a fault by its reviewer.
    Its reviewer's warning for step 310: a check that looks in a made script for what must NOT be there goes blind, not red, when the script is written in other words; 56 of the 68 lines read a made script.
  The fourth move of Counting (pull request 134, `aae5cd8`): ten files in `packages/ground-counting`; six rows stay in part, each for a part not there yet; eleven checks hold less and are on the list, their 15 lines ready in a comment on that pull request.
  The sheet's third and last cut (pull request 125, `a828558`): step 43 is Done; with it the two tables of sentences of the first move of Words. `beforeAppKB` on `main` 6,457.4 of 6,600 (decision 91); 119 script files of 120.
- The notes of each part that has moved, for whoever moves the next: `docs/reference/notes/` (`ground-figures`, `ground-counting`, `ground-words`, `ground-sheet`, `the-bridge`).

## Running

At most three workers at once, in the plan's order (the owner, decision 94); reviewers beside them.
Workers and reviewers each `claude-opus-5-6` at `xhigh`.
Next to start: the fifth move of Counting, once step 310 is merged (it takes the 15 lines for eleven checks from the comment on pull request 134);
then, at the engine's merge, the last move of Formulas and the first of Reading a file. `main` is at `a828558` and these papers. No move is open. The engine starts once its brief is on `main`; step 310 merges before it, so that it is not joined again.

- Step 45, the second move of Formulas, in two pull requests. The first is merged: pull request 132, `6002c69` (`morefns`, `fillfns`, `fpicks`, `fhow`; signed for rows 2 to 5; its worker and reviewer are finished).
  The engine, row 1, goes to a new worker (the lock allows one branch a session), now that the sheet's last cut is on `main`: branch `claude/step-45-formulas-move-2-of-3-2`. Its worker: `session_01R7sWULMxKS6uJzoiuBvo7i` since 31 December, 15:09 UTC;
  Plan accepted (one piece, `formulaEngine(ask)` whole into `formula.ts`, joined to the made script `cells-table-rules.js`; three calendar lines stay word for word).
  The engine is cut and pushed, no pull request before step 310 is merged. With step 310 it adds about 1.4 KB before the first screen. Row 7 of the first move of figures (how TEXT writes) stays inside the engine (decision 93): put that step's row right at the merge.
  Its programs stand in two comments on pull request 132, "For the worker of the engine: the programs that cut it": run on that day's `main` they make it anew (247 of 247 statements the same; 473,000 formulas, 878,000 questions, none differs).
  Measured: 45.8 KB before the first screen, no script file. Not done: tests, old programs, counts, older checks' lines, the browser. The stricter clock check of `values-alone.test.ts` refuses four of its lines (named in the first comment).
  Decided for its brief (section 7 of `docs/briefs/045-formulas-move-2-of-3.md`): the lines that stay (links, a workbook's formulas taken in, their languages) stay inside `formula.js`, as in the moves before; no file of their own is made.
  At its merge the rows of the first move of Links and of Reading a file, which name `formula.for-ground-links.js` and `formula.for-ground-reading.js`, are put right in the form `Take \`old-studio/templates/formula.js\`: what is left of it, ...`;
  so are the rows of five later moves that name files the fourth move of Counting did not make (`pivot.for-ground-values.js` and the like).
- Step 310, the made scripts are shortened again: branch `claude/step-310-the-scripts-the-move-makes-are-shortened-again`, brief `docs/briefs/310-the-scripts-the-move-makes-are-shortened-again.md`, worker `session_01R7sWUJPmuZXcgTT8aEPyK5` since 31 December, 12:11 UTC.
  Its plan is accepted: esbuild writes no template text, arrow or short object; `carry` in counted loops; a new `tools/bridge-older.mjs` writes `var` for `const`/`let` only where sure and refuses otherwise; `shrink.py` untouched. First measure 6,404.8 to 6,303.9; 69 of 70 shortened.
  Draft pull request 136: 74 of 75 made scripts shortened, `beforeAppKB` 6,309.5 before the sheet's last cut.
  It puts the limit back to 6,430 and reports built once its proofs are run again on `main` with every move in; it merges before the engine.
  Built: pull request 136, head `ff5a758`: `beforeAppKB` 6,457.4 to 6,311.2, the limit back at 6,430; 75 of 76 made scripts shortened. Four lines red and behind, six green that would go blind, none changed. Reviewer `session_01R7sWUNcawsuw4JMvcH3VLy` since 31 December, 15:19 UTC.
  It goes through every search an old check makes in a made script by program (1,117 searches, 465 that must find nothing), lays real faults in for those that could go blind,,
  and names the lines; its reviewer lays the faults in again by itself. A script that stays long must stand on a short list in its test, or the check is red.
  The cause, measured by the worker of step 45: `shrink.py` gives up on words the bridge's `carry` and the bundler write, so all 70 made scripts are unshortened; written the older way, 6,404.8 becomes 6,299.8 (size only, run in no browser).
- After each merge of a move every other open move joins `names.json` with `--write --with`; at each merge: the step's papers, the rows its reviewer handed over into `docs/reference/checks-that-hold-less.md`, the report from a branch that holds all of `main`, the owner's link,
  archive worker and reviewer.
- Step 310 found two blocks of the walk red on `main` itself (`6002c69`): `check-served.js` 939 and 3546, whose helper on line 419 takes the moved `kpiHost()` in a downloaded file for a name of the app.
  Looked into by that worker: green at `6fb1a73`, red at `1d1460e`, so since pull request 103 (the first cut of the sheet). The app is right: a downloaded file asks `P9.kpiHost()` only where it is there; the helper knows only the old writing.
  The owner's answer (decision 92): at the end of stage 3, before the stage's walk. A step is written for it, Wish, not started (the newest of the plan).
- Merged on 31 December: the second move of Counting (pull request 113), the rows that stayed and the helpers' counts (111) with their mend (120), the switchboard (110), the last three moves of Words (115), the second cut of the sheet (116), the list of checks that hold less (122),
  the first move of Formulas (124, `0f5ba2e`).
- One nudge of a slide counts 29,773 on `main`; an older check holds 30,000. A scroll through data counts 83,392. The page has 119 script files of 120; a way to take one back is known (the first move of Formulas, "Tried").
- The rows of `shell/speak.js` and `shell-words.js` in `where-every-file-goes.md` name `apps/studio` as their home: a reviewer's advice, in no decision; the coordinator confirms it against the plan's rows of the shell, or asks the owner.
  No step takes what is left of `shell/speak.js` nor the new `shell-words.js` (two rows on the last move of the shell are advised); `how-the-move-goes.md`, lines 141, 217 and 219, still describe `languages.js` and `speak.js` as they were,
  the mark of the rules and the old fault with `apartBy3` are put right there.
- On `docs/pages/rows-that-stayed.md`, the third row of the first move of figures says "Not written on the step yet" under "Goes with": to be written on its step.
- Open with the owner: the exact new line of `CLAUDE.md` for decision 89 (papers are tested, code and checks are reviewed), as a selectable prompt.

## What comes next

- **Every new coordinator reads `docs/reference/how-the-move-goes.md` first**: "The owner's rules for the move" and "What every coordinator of the move does". Every rule that holds beyond a handover stands there, not here. Then "Project rules" in `CLAUDE.md`.
- **The owner's five observations of 30 December** are steps 305, 306, 307 and 308 and decisions 82 to 86; his words: `docs/materials/2026-12-30-five-observations.md`.
  The list of checks that hold less is merged and on his page; the step that made 40 of them whole is merged (step 309, decision 87); 23 rows in 22 checks stay, each with its step.
  Step 308 (the forecast): its first page is `docs/pages/the-forecast.md`; renewed at each close of a stage. Its first part is tried; the step is Done when its first renewal is.
  From the next review on, every reviewer's brief says: sign each step by its own number (decision 85), and name in plain words each check that holds less, or say that none does (decision 83).
  Step 32, row 3 (the two tables of sentences) has moved with the third cut of the sheet and is signed (decision 82).
- **The full walk**: none has run on the moves merged after `03caa9d` (sixteen moves and the bridge's safety step). It is due when stage 3 closes, and may be run earlier.
- **The owner's four answers of 31 December** are decisions 87 to 90: the checks that hold less are made whole now (step 309, merged); a worker pushes after each piece; papers are tested only; a critical fault only on his word.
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

- The Studio's link: on 30 December he asked what is new in it (nothing a person sees, by design) and was offered a renewal with today's build, ahead of the rule (decision 56: after a stage has closed).
  He has not answered, and nothing waits for it. On his yes: renew it as "The Studio's link" says in `docs/reference/how-the-move-goes.md`, "What every coordinator of the move does".
- The exact new lines of `CLAUDE.md` for decision 89 (papers are tested, code and checks are reviewed) and for decision 94 (three workers at once): to be put to him as selectable prompts.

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
