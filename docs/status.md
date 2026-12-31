# Status

Rewritten at every step, never added to. What it no longer needs moves to `docs/history/`.
One file a build: a second build has its own, `docs/status-<build>.md`, with these same parts.
It is for agents. The owner reads his own page, which takes "In one line" and "Waiting for the owner" from here (the skill `status-report`).

- The report's link: https://claude.ai/artifact/22nGnXG1HKZp1EWAY2MzG3 (slug `0858c84a-68d0-4f09-8815-00a196a638bc`)
- The Studio's link, where the owner sees the product (step 244): https://claude.ai/artifact/ALnimdxuPuTZs278jcpFXE
  (slug `4ba58e3d-50de-4c49-af52-592a7e00b159`, version `1798531865-de78` of 29 December 2026: the Studio built from `main` at `4580e47`, the end of stage 2). It holds none of stage 3's moves: it is renewed when a stage has closed (decision 56).
  The owner asked on 30 December what is new in it: nothing a person sees, by design. He was offered a renewal with today's build and has not answered.

## In one line

Stage 3, the ground is drawn out, is being built: 7 of its 35 moves are merged, in four new parts, and nothing a person sees has changed.
Four parts are being moved side by side; step 39 is merged, and step 35 to step 37, step 43 and step 57 are built and in review. Of your five observations, the list of rows that stayed and "Done in part" are merged (step 305); the helpers' count is on your page and needs one mend (step 307).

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

Four workers, each `claude-opus-5-6` at `xhigh`, started on 30 December 2026, 02:24 UTC, from `main` at `9985f2c`. No reviewer runs and no pull request is open. All four sent their plans, and each plan was answered.
Paused on the owner's word on 30 December, 02:30 UTC (credits); restarted on his word on 31 December ("Credits are back. Continue"), each told to carry on and to push after each finished piece.
The first worker of step 43's second cut (`session_01R7sWUKEQcdeXdDgTVN5sG4`) would not carry on without the owner's word in its own session; it had pushed nothing, is archived,
and a second session builds its accepted plan since 31 December, 00:25 UTC.
What was decided on the plans: step 43, the smaller cut (the carried half, `cells.js` 144-1952), the left-out half a third cut.
Step 57: rows 1 and 2 are built (`2db0129`); row 3 (`register.json`) moves last, a commit of its own (decision 82): 32 older checks need a path, 6 need more, each named for the reviewer.
Step 307 stays Building after its merge: its count of "cut" names cannot go down and cannot reach zero, and the helpers' numbers can go stale unseen (its step, "Tried"). A second worker mends both; not started yet.
**Where the coordinator stands, 31 December, 02:33 UTC** (its memory is at 96% before its one compaction; after it, read this first):
`main` is at `54341e1` (pull request 114, papers). The owner's page is at version `1798684314-3ac3`. No papers pull request is open; this branch, `claude/papers-after-39`, waits for the next merged step.
- Pull request 110, step 57: the worker (`session_01R7sWUNZHFconBXerpm41kA`) mends the nudge (it must count `main`'s 29,765), applies the decided lines (the "Check behind" comment stands, 49 files),
  takes `main` in with `--write --with`, pushes once and sends the head; then its reviewer looks at the difference, signs, and it is merged when GitHub is green.
- Pull request 115, step 35 to step 37: each step signed on `4b72aae` for the moved work (written on the steps, with "Rows that stay"), not passed yet for four gaps.
  The reviewer posts the "Check behind" comment (20 files, `check-served.js` for the walk's block SF2 among them) and sends the worker its lines; the worker pushes once and sends the head; the reviewer signs that push.
  At its merge: the three steps become Done. One nudge counts 29,773 on it, 227 under the ceiling. It and pull request 110 both change `check-core.mjs`, `check-register.mjs` and `check-working.mjs`: whichever merges second joins them by hand.
  The rows of `shell/speak.js` and `shell-words.js` in `where-every-file-goes.md` name `apps/studio` as their home: the reviewer's advice, in no decision; the coordinator confirms it against the plan's rows of the shell, or asks the owner.
  Pull request 116 is at `9e08a8e` with the reviewer's 27 lines in ten files; its reviewer looks at that difference.
  For the coordinator after it: no step takes what is left of `shell/speak.js` nor the new `shell-words.js` (the reviewer advises two rows on the last move of the shell); `how-the-move-goes.md`, lines 141, 217 and 219, still describe `languages.js` and `speak.js` as they were.
- Pull request 116, step 43's second cut: passed and signed on `b87775b` (its step, "Tried"). The reviewer posts the "Check behind" comment and sends the worker (`session_01R7sWUNKmALsXTPbLFcXor9`) its lines;
  the worker applies them, pushes once and sends the head; the reviewer looks at the difference; merge when GitHub is green.
  The step stays Building after it: a third cut (the left-out half of `cells.js`, with `stayed`) needs a brief.
- After each merge: the other open moves join `names.json` again; the step's papers (Done or still Building, "Rows that stay", the signature under "Tried"), the report, the owner's link; archive the worker and the reviewer.
- Since 31 December a reviewer posts its own "Check behind" comment at the coordinator's word, and reports only that it stands: it saves the coordinator's memory. To be written onto the page of the move.

Built and in review since 31 December, 01:10 UTC, each reviewer `claude-opus-5-6`:
pull request 113, the second move of Counting, is merged (31 December, 02:11 UTC): rows 1 and 9 stay, and of row 4 `perLaid`; every other open move takes its `names.json` in with `bridge.mjs --write --with`.
Pull request 110, step 57, reviewer `session_01R7sWUKtZnwS7k7PCGtqgzn`: not passed yet. `tests/test_budgets.py` is red because of the move (30,157 calls for one nudge of a slide, the ceiling 30,000, `main` 29,765): the work is wrong, the worker mends it.
`main` is only 235 calls under that ceiling: every move says what it adds to a nudge.
Pull request 115, step 35 with step 36 and step 37, and pull request 116, step 43's second cut (page +45 KB), are built and in review since 02:12 UTC: reviewers `session_01R7sWUMspTSyYnwMvzTVLxV` (115) and `session_01R7sWUMJawGzydnAjSxhioz` (116).
Each reviewer sends the text of its "Check behind" comment, one line a file; the coordinator posts it.
The walk's block SF2 is red on `main` since the first moves of Words (it finds two of the bridge's names where it looks for "Said…"): a full walk would be red until its line is decided; the reviewer of pull request 115 decides it.
pull request 111 is merged, 31 December, 01:36 UTC: the rows that stayed, "Done in part" and the helpers' counts.
Both moves change the same made lists: whichever merges second takes the other's `names.json`, merges `main`, and runs `bridge.mjs --write --with` (the page of the move).
To ask the owner, not yet answered: three pairs of rules that differ (when a worker pushes; whether papers are reviewed; a critical fault "on his word").
The fourth, decision 62 against decision 80, is answered by the rulebook since pull request 112: a stage closes only on a full walk that passes. The owner's page is at version `1798677746-b3cc`.

- Step 43, the sheet's own rules, the second cut, worker `session_01R7sWUNKmALsXTPbLFcXor9`: branch `claude/step-43-the-sheet-s-own-rules-are-drawn-out-2`, brief `docs/briefs/043-the-sheet-s-own-rules-are-drawn-out.md`.
  Its first cut is merged (pull request 103). It goes into the same made script, so that no older check is touched twice. The step is Done when both cuts are merged. The worker may propose a smaller cut where the whole is not sure.
- Step 35, with step 36 and step 37, the last three moves of Words, worker `session_01R7sWUKaXLDPjutVYBDmH3v`: branch `claude/step-35-words-move-4-of-6`, brief `docs/briefs/035-words-move-4-of-6.md`.
- Step 57, the switchboard, worker `session_01R7sWUNZHFconBXerpm41kA`: branch `claude/step-57-the-switchboard-moves`, brief `docs/briefs/057-the-switchboard-moves.md`.

## What comes next

- **Every new coordinator reads `docs/reference/how-the-move-goes.md` first**: "The owner's rules for the move" and "What every coordinator of the move does". Every rule that holds beyond a handover stands there, not here. Then "Project rules" in `CLAUDE.md`.
- **The owner's five observations of 30 December** are steps 305, 306, 307 and 308 and decisions 82 to 86; his words: `docs/materials/2026-12-30-five-observations.md`.
  Step 306 (every old check that holds less): a reviewer session reads all changed old check files once; its brief is not written yet, and it starts when a worker's place is free.
  Step 308 (the forecast): its first page is `docs/pages/the-forecast.md`; renewed at each close of a stage. Its first part is tried; the step is Done when its first renewal is.
  From the next review on, every reviewer's brief says: sign each step by its own number (decision 85), and name in plain words each check that holds less, or say that none does (decision 83).
  Step 32, row 3 (the two tables of sentences) stayed for the checks alone and moves (decision 82): with the third cut of the sheet, or a small step of its own once step 43's second cut is merged.
- **The full walk**: none has run on the moves merged after `03caa9d` (Counting, Words, the bridge's safety step, the table's rules). It is due when stage 3 closes, and may be run earlier.
- **Not started, a worker's place is free for each**: the reading of every changed old check, which lists those that hold less (step 306; its brief is not written),
  and the second worker of the helpers' count (step 307; branch `claude/step-307-the-move-s-temporary-helpers-2`; brief not written):
  the count that goes down is the "cut" names an old script still asks for, and the numbers must not go stale unseen.
- **Kept on the owner's word** (31 December: "Keep them."): `docs/materials/2026-12-30-five-observations.md`, and the briefs of the second move of Counting and of the rows that stayed, though their steps are merged. They are not deleted.
- **After the four that run**, as their "Waits for" allow: the first of Formulas (step 44, after step 39), the third move of Counting (step 40), then the rest of stage 3. Each worker sends its plan in ten lines before it cuts.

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
