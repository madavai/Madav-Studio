Step 43: The sheet's own rules are drawn out

- Build: the move. Its status file: `docs/status.md`.
- Coordinator: `session_01R7sWUJKD4cro9jt2mD1big`. You report there, and ask there.
- Branch: `claude/step-43-the-sheet-s-own-rules-are-drawn-out`. Pull request: "Step 43: The sheet's own rules are drawn out". It holds step 43 alone.
- Model: `claude-opus-5-6` at `xhigh`. More than the least, because a move changes what runs, and the ground is what every later tier stands on.

## 0. Before anything else: the bridge's safety step is not merged yet

Step 302 (pull request 101) makes every script the bridge writes strict and changes all the made scripts; it is in review and will be merged before your move. Until the coordinator tells you it is merged:
read, plan, cut on your branch in your own tree, and write your pieces as TypeScript with their tests, comparing each with the old lines. Do NOT carry, do not let the program write the bridge's lists or made scripts into a commit, and push nothing.
When the coordinator says it is merged: take `main` in, then carry, build, and run every check of part 5 on that. Your pieces then run strict, as the old strict scripts did: a piece cut out of an old file that was NOT strict must be looked at for what strict changes (the brief of step 302, point 2, lists it).

## 1. Why

It builds step 43, `docs/plan/043-the-sheet-s-own-rules-are-drawn-out.md`. Read its top and "What is always true" in `docs/blueprint.md`, and no other step.
Every line of "Good looks like" and "Ifs and buts" is yours to make true. What the reading found for this part: `docs/materials/reading/ground-sheet.md`.
Read first "The owner's rules for the move" in `docs/reference/how-the-move-goes.md` and "Project rules" in `CLAUDE.md`: stability comes first, and they hold for you.
Read on that page, whole: "How one part moves", "How a part is put on the bridge", "What a moving step has to know, beyond the bridge", "A move with the program" and "Which checks, and when"; `docs/reference/the-framework.md` for what the ground may use;
and, whole, the notes of the moves before you, every file in `docs/reference/notes/`: what they learned is yours to use, and the merged moves (pull requests 93, 96 and 95) are your examples.

## 2. What the owner will see

- Nothing new on a screen: the Studio opens and behaves as before. Every table behaves as before: what a cell says and wears, every change to a sheet, sorting, filtering, formats.
- In his status report, the steps are done, and `packages/ground-sheet` is a part of the ground.

## 3. What to build

Where it lands (the skill `add-feature`): the new part `packages/ground-sheet`, agreed with stage 3 (decision 73), in the shape of a part (`CLAUDE.md`, `package.json`, `src/`, `test/`), copied from `packages/ground-figures`, its front door `src/index.ts`.
The carried files in `apps/bridge/src/carried/`, the made scripts in `old-studio/templates/`, the rows of `docs/reference/where-every-file-goes.md`: written by the program, never by hand.

1. **Use the program for the routine**, as "A move with the program" says: `node tools/move.mjs <step> --dry` first, then the four turns of its table. You write each piece as TypeScript, with its types, doing exactly what the old lines do: no behaviour is changed, mended or tidied, an old fault included.
   A carried part runs where the old scripts run: nothing newer than they use (no `?.`, no `??`); `apps/bridge/test/what-a-browser-needs.test.ts` holds it.
2. **A row the program refuses**: first try to get it cut without risk, as the page and the notes say (give today's lines; widen a stretch so that a value leaves with all its users; take a neighbour along; let an old file that stays hang its names on the home of a moved one).
   Never loosen a refusal, and never change the program to make a row pass. A row it still refuses is yours to judge:
   - it can be moved by hand, exactly as "How one part moves" and the bridge page say, with the same care and the same checks: do so, and say in the pull request which and why;
   - it cannot leave yet without changing what the Studio does (it needs the live state `E`, a value others set, something that has not moved): it stays in the old folder, untouched, and you send the coordinator its row, the program's sentence and your advice. A step with rows left behind is still accepted.
3. **Tests of the part** in `packages/ground-sheet/test/`, which fail without the piece: for every piece, the old answers. Compare the new piece with the old one on many values (also empty, negative, very large, odd types, other languages) before the old one is taken away, and keep those cases as tests.
4. **The part's own `CLAUDE.md`**: what it does, its front door, its checks; nothing a reader sees in the code.
5. **Where a piece leaves one of the files of the mark of the rules** (`RULED` in `old-studio/engine/build/portal.py`), or a file cut from one: the cut file's name joins `RULED`, as pull request 93 did, and with it `tools/move.mjs` line 28, `tools/doors.test.mjs` (its count) and the page's count. Tell the coordinator before you touch them: each is an older check or a closed file, and needs its decision. Show that a kept source opens with the same figures and nothing said.
6. **The notes for the next worker** (decision 77), in a file of their own: `docs/reference/notes/ground-sheet.md`. Only what is new beside the first notes: which refusals you met and how each was answered, which old checks load one old script alone and what they needed, what the next mover of this part must know, the time it took. Hand the program its name with `--also`.
   You do not write on `how-the-move-goes.md`. A fault or a limit of the program you find is told to the coordinator, not mended here.

This row is `cells.js`, 4,000 lines: the rules of every table. It is the heaviest file of the ground so far, and three things meet in it:
- It is one of the files of the mark of the rules (point 5): a piece that leaves it changes the mark, and the cut file's name joins `RULED`. Tell the coordinator before you touch `portal.py`, `tools/move.mjs` line 28 or the count in `tools/doors.test.mjs`.
- Nearly every old check loads the canvas by itself (27 of them stood in the way of a 15-line cut of `cells.js` in step 32): expect many older checks that need the made script handed to them, name each with its exact line, and change none before the reviewer has decided.
- Rows of earlier steps wait for it and are NOT yours unless the coordinator says so: step 30 rows 3 and 4 (a file's number format; figures and dates), step 32 row 3 (two tables of sentences), step 38 rows 4, 5 and 6 (series, sort, a table as figures). Read them on their steps under "Rows that stay". Say in your first report which of them your move would free, and which could go with it at little risk; the coordinator decides.
Before you cut anything, send the coordinator your plan in ten lines: which stretches of `cells.js` are the sheet's own rules, in how many pieces, which stay and why, and how many older checks you expect to need a line. It is a closed function of its own that reaches the canvas through `PORTAL.cells`: say how the pieces that stay reach those that leave. If the whole is too large for one pull request, say where you would cut it in two.

## 4. What not to do, and who else is in these files

- What a person sees does not change: every table behaves as before, cell for cell, in the page, in a downloaded file and in the file's viewer.
- No older check is changed, removed or skipped. An old check that loads one old script alone turns red when a piece leaves it and is right once it is handed the made script too; one that stays green can hold less (the notes say how to find those: put something that throws in place of a missing name, and run every green check once). Run all the old check programs, not those a search finds.
  You do not change one. Name each in the pull request with the exact line it would need; your reviewer decides (check behind, or the work wrong), and the coordinator writes the "Check behind" lines. Only then you change exactly what was decided, and nothing more.
- Nothing outside the rows of your steps is moved. No other part is made. `tools/move.mjs`, `tools/bridge.mjs`, `apps/bridge/src/index.ts`, `old-studio/engine/` and the guards (`tools/check-shape.mjs`, `tools/check-tiers.mjs`, `tools/old-checks.mjs`, `tools/old-studio-checks.mjs`, `tools/plan.mjs`, `tools/memory-check.mjs`) are used as they are, but for point 5 on the coordinator's word.
- Do not edit `CLAUDE.md` (the project's), `AGENTS.md`, the status file, the status report, `docs/history/` or `docs/plan/`.
- Add no second repository to your session.
- **Another worker builds "Words", steps 34 to 37, beside you (branch `claude/step-34-words-move-3-of-6`, part `packages/ground-words`).** Your old files and its old files are not the same, but both pull requests change the same made lists: `apps/bridge/src/names.json`, `apps/bridge/package.json`, the lock file, `old-studio/engine/scripts.json` with what is made from it, `docs/reference/where-every-file-goes.md`, the built page's marks.
  Whichever of the two is merged second keeps the other side's `names.json` before it merges `main`, merges, and lets the program make the lists anew with `node tools/bridge.mjs --write --with <the other side's names.json>` (step 302; `--check` is red for a carried name that lost its "moved"), never mends a made list by hand, runs its checks again, and pushes once; its reviewer looks at that difference. The coordinator tells you when the other is merged.
- Run no long check by hand: not all the old Studio's unit checks, not the full walk. GitHub runs the unit checks on your pull request (about 14 minutes). Each push starts them anew.
  Your session cannot rest with changes that are not pushed: keep what waits for a decision outside the project's folder, commit when all is decided, and push once.
- A choice that is the owner's goes to the coordinator as a question, the recommended answer first. Carry on with what does not depend on it.

## 5. The checks

On your last commit, with their counts in the pull request:

- `npm run types`, `node --test "packages/ground-sheet/test/*.test.ts"`, `node --test "tools/*.test.mjs"`, `node tools/check-shape.mjs`, `node tools/check-tiers.mjs`, `node tools/gate.mjs --ci`.
- `node tools/build-page.mjs` and `node tools/bridge.mjs --check`. In `old-studio/`: `python3 -m engine build`, `python3 -m engine.scripts --check`, `python3 -m engine.doors`.
- Say exactly which built files differ from `main`'s and why, and that every other one is the same, byte for byte.
- All 176 old check programs once (about a quarter of an hour, two at once; `check-totalacts` and `check-twice` alone, they need the machine's memory), each with `main`'s count of right answers or named.
- The blocks of the walk and the pressed points of this part, never the full walk: choose them by their first lines (`node tools/old-walk.mjs --only "<words>"`), name each, and say which were red on `main` too.
- In a browser, beside `main`'s build, going into the shadow roots: home, a presentation, a dashboard, the editing screen, a downloaded presentation and a downloaded dashboard: the same in every element's words, with no error. A picture of each in the pull request.

## 6. The report

To the coordinator's session, in ten lines at most: the pull request; which rows moved with the program, which by hand, which stayed and why; which built files differ; the checks with their counts; every older check that is red and the line it would need;
what was red and what you did about it; what is broken, unfinished or not checked. The details stand once, in the pull request.
Say in your first line, word for word, whether the app told you at your start "The locks are on". Report "built" as soon as the pull request is ready: your reviewer starts then, while GitHub runs.
