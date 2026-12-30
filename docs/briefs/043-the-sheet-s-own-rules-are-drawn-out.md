Step 43: The sheet's own rules are drawn out

- Build: the move. Its status file: `docs/status.md`.
- Coordinator: `session_01R7sWUKkZaWXZGhYbZrJEDz`. You report there, and ask there.
- Branch: `claude/step-43-the-sheet-s-own-rules-are-drawn-out-2`. Pull request: "Step 43: The sheet's own rules: the second cut, the sheet itself". It holds the second cut of step 43 alone. The first cut is merged (pull request 103).
- Model: `claude-opus-5-6` at `xhigh`. More than the least, because a move changes what runs, and the ground is what every later tier stands on.

## 0. Before anything else: this is the second cut

The first cut (pull request 103, merged) took the table's rules, the cleaners and the reading of figures and days out of `cells.js` into `packages/ground-sheet` and `packages/ground-figures`. What is left is the sheet itself: about 3,100 lines, about 615 names, some 40 caches.
Read `docs/reference/notes/ground-sheet.md` whole before anything else, and the body of pull request 103: "What the next one has to know" there is written for you, and this brief does not repeat it.
The step is Done when your cut is merged too.

## 1. Why

It builds step 43, `docs/plan/043-the-sheet-s-own-rules-are-drawn-out.md`. Read its top and "What is always true" in `docs/blueprint.md`, and no other step.
Every line of "Good looks like" and "Ifs and buts" is yours to make true. What the reading found for this part: `docs/materials/reading/ground-sheet.md`.
Read first "The owner's rules for the move" in `docs/reference/how-the-move-goes.md` and "Project rules" in `CLAUDE.md`: stability comes first, and they hold for you.
Read on that page, whole: "How one part moves", "How a part is put on the bridge", "What a moving step has to know, beyond the bridge", "A move with the program" and "Which checks, and when"; `docs/reference/the-framework.md` for what the ground may use;
and, whole, the notes of the moves before you, every file in `docs/reference/notes/`: what they learned is yours to use, and the merged moves (pull requests 93, 96, 95, 104 and above all 103) are your examples.

## 2. What the owner will see

- Nothing new on a screen: the Studio opens and behaves as before. Every table behaves as before: what a cell says and wears, every change to a sheet, sorting, filtering, formats.
- In his status report, the steps are done, and `packages/ground-sheet` is a part of the ground.

## 3. What to build

Where it lands (the skill `add-feature`): the part `packages/ground-sheet`, which the first cut made (decision 73), through its front door `src/index.ts`. The first cut's files there (`cells-table-rules.ts`, `cells-cleaners.ts`) are changed only where your pieces must reach them, and you say where.
The carried files in `apps/bridge/src/carried/`, the made scripts in `old-studio/templates/`, the rows of `docs/reference/where-every-file-goes.md`: written by the program, never by hand.

1. **Use the program for the routine**, as "A move with the program" says: `node tools/move.mjs <step> --dry` first, then the four turns of its table. You write each piece as TypeScript, with its types, doing exactly what the old lines do: no behaviour is changed, mended or tidied, an old fault included.
   A carried part runs where the old scripts run: nothing newer than they use (no `?.`, no `??`); `apps/bridge/test/what-a-browser-needs.test.ts` holds it.
2. **A row the program refuses**: first try to get it cut without risk, as the page and the notes say (give today's lines; widen a stretch so that a value leaves with all its users; take a neighbour along; let an old file that stays hang its names on the home of a moved one).
   Never loosen a refusal, and never change the program to make a row pass. A row it still refuses is yours to judge:
   - it can be moved by hand, exactly as "How one part moves" and the bridge page say, with the same care and the same checks: do so, and say in the pull request which and why;
   - it cannot leave yet without changing what the Studio does (it needs the live state `E`, a value others set, something that has not moved): it stays in the old folder, untouched, and you send the coordinator its row, the program's sentence and your advice. A step with rows left behind is still accepted.
3. **Tests of the part** in `packages/ground-sheet/test/`, which fail without the piece: for every piece, the old answers. Compare the new piece with the old one on many values (also empty, negative, very large, odd types, other languages) before the old one is taken away, and keep those cases as tests.
4. **The part's own `CLAUDE.md`** is kept true: what the part does now, its front door, its checks; nothing a reader sees in the code.
5. **Where a piece leaves one of the files of the mark of the rules** (`RULED` in `old-studio/engine/build/portal.py`), or a file cut from one: the cut file's name joins `RULED`, as pull request 93 did, and with it `tools/move.mjs` line 28, `tools/doors.test.mjs` (its count) and the page's count. Tell the coordinator before you touch them: each is an older check or a closed file, and needs its decision. Show that a kept source opens with the same figures and nothing said.
6. **The notes for the next worker** (decision 77), in a file of their own: `docs/reference/notes/ground-sheet.md`. Add to that file, below what stands there, only what is new beside it: which refusals you met and how each was answered, which old checks load one old script alone and what they needed, what the next mover of this part must know, the time it took. Hand the program its name with `--also`.
   You do not write on `how-the-move-goes.md`. A fault or a limit of the program you find is told to the coordinator, not mended here.

This cut is the heaviest of the ground so far. What meets in it, each from the notes:
- **It goes into the same made script as the first cut**: its carried file names `cells` beside `cutCellsTableRules`, and `cells.js` goes, so that the 59 old checks that load the canvas need no second line. Two checks then no longer hold that `cells.js` is the canvas's second part (`tests/test_cells.py` line 217, `tests/test_parts.py` line 35): name them with their lines, change neither.
- **The half a downloaded file leaves out** (from `/*app<*/` on, about 1,200 lines) asks 134 names of the other half and is asked for 30. It cannot stand in the script a downloaded file carries, and a second made script would bring caches of its own. The notes' advice: a function that is handed the first half's names, called by an old line. Say in your plan how you keep it, and prove that a downloaded file carries no line of it, as before.
- **What remembers** (some 40 caches; `hit` and `seen`, given another value by 33 functions; `AWAY`, given its value by the left-out half) must be remembered once, in one made script. Say for each kind where it lives after the move.
- **"Holding"** (lines 158-418) stays with the sheet: it and the rest ask each other. The cleaners stay where the first cut put them.
- **`apartBy3`** in `stayed` is asked for and not there (step 293, for after the move): the fault is kept, by a line that throws the same. It is not mended here.
- **The mark of the rules** (point 5): `cells.js` is one of the eight files of `RULED`. Tell the coordinator before you touch `portal.py`, `tools/move.mjs` line 28 or the count in `tools/doors.test.mjs`.
- **A table's styles and signs** (`HAIR`, `FIRM`, `RULE`, `TSTYLES`, `TSTYLE`, `signOf`) are drawing, for step 75: say how they are kept when `cells.js` goes (they may stay in a small old file that hands them in), and move none of them into the ground.
- **Rows of earlier steps that wait for the sheet are NOT yours** unless the coordinator says so: step 30 row 3, step 32 row 3, step 38 rows 4, 5 and 6. Say in your first report which of them your cut frees.
- **Prove the same the first cut's way**: make the TypeScript from the old lines by a program, keep `var` and the old order, take the types off again and compare name by name; then the whole old canvas beside the new in one sandbox, both handed the same things.
Before you cut anything, send the coordinator your plan in ten lines: in how many pieces the sheet goes, how the left-out half is kept, where what remembers lives, what stays and why, how many older checks you expect to need a line, and by how much the page and a downloaded file grow.
**If the whole cannot go in one pull request without a risk to stability, say so in that plan and propose the smaller cut** (for example the carried half first, the left-out half as a third cut). A smaller cut that is sure is wanted more than the whole. Then wait for the coordinator's word before you cut.

## 4. What not to do, and who else is in these files

- What a person sees does not change: every table behaves as before, cell for cell, in the page, in a downloaded file and in the file's viewer.
- No older check is changed, removed or skipped. An old check that loads one old script alone turns red when a piece leaves it and is right once it is handed the made script too; one that stays green can hold less (the notes say how to find those: put something that throws in place of a missing name, and run every green check once). Run all the old check programs, not those a search finds.
  You do not change one. Name each in the pull request with the exact line it would need; your reviewer decides (check behind, or the work wrong), and the coordinator writes the "Check behind" lines. Only then you change exactly what was decided, and nothing more.
- Nothing outside the rows of your steps is moved. No other part is made. `tools/move.mjs`, `tools/bridge.mjs`, `apps/bridge/src/index.ts`, `old-studio/engine/` and the guards (`tools/check-shape.mjs`, `tools/check-tiers.mjs`, `tools/old-checks.mjs`, `tools/old-studio-checks.mjs`, `tools/plan.mjs`, `tools/memory-check.mjs`) are used as they are, but for point 5 on the coordinator's word.
- Do not edit `CLAUDE.md` (the project's), `AGENTS.md`, the status file, the status report, `docs/history/` or `docs/plan/`.
- Add no second repository to your session.
- **Other workers build other parts beside you**: "Words", moves 4 to 6 (steps 35 to 37), "Counting", move 2 (step 39) and "The switchboard" (step 57). Your old files and theirs are not the same, but every move changes the same made lists: `apps/bridge/src/names.json`, `apps/bridge/package.json`, the lock file, `old-studio/engine/scripts.json` with what is made from it, `docs/reference/where-every-file-goes.md`, the built page's marks.
  Whenever another move is merged before yours, you keep that side's `names.json`, merge `main`, and let the program make the lists anew with `node tools/bridge.mjs --write --with <the other side's names.json>` (`--check` is red for a carried name that lost its "moved"), never mend a made list by hand, run your checks again, and push once; your reviewer looks at that difference. The coordinator tells you each time.
  "Counting" may ask the coordinator for rows 4 to 6 of step 38, which touch `canvas/guides.js` and `canvas/tabletools.js`, not `cells.js`: if your cut needs a line in one of those two files, ask the coordinator first.
- Every made script is strict since step 302; `cells.js` was strict before, so nothing changes here: say so, and say it again for any other old file you touch. `bridge.mjs --check` holds the downloaded files, but not a handed script that asks an old moved name while it loads: open a downloaded dashboard and a downloaded presentation yourself.
  Until `cells.js` has gone, `--check` can be red for a downloaded file without a reason for 18 names (the notes, last point of "What the next one has to know"): say whether it is right once your cut is in.
- Since step 302 the program refuses a hand-cut piece at its first carrying (the list does not know its name yet); the same command a second time carries it. Say so in the pull request if you meet it.
- Run no long check by hand: not all the old Studio's unit checks, not the full walk. GitHub runs the unit checks on your pull request (about 14 minutes). Each push starts them anew.
  Your session cannot rest with changes that are not pushed: keep what waits for a decision outside the project's folder, commit when all is decided, and push once.
- A choice that is the owner's goes to the coordinator as a question, the recommended answer first. Carry on with what does not depend on it.

## 5. The checks

On your last commit, with their counts in the pull request:

- `npm run types`, `node --test "packages/ground-sheet/test/*.test.ts"`, `node --test "tools/*.test.mjs"`, `node tools/check-shape.mjs`, `node tools/check-tiers.mjs`, `node tools/gate.mjs --ci`.
- `node tools/build-page.mjs` and `node tools/bridge.mjs --check`. In `old-studio/`: `python3 -m engine build`, `python3 -m engine.scripts --check`, `python3 -m engine.doors`.
- Say exactly which built files differ from `main`'s and why, and that every other one is the same, byte for byte. Say the size of the page and of a downloaded dashboard and presentation, before and after.
- All 176 old check programs once, one round at a time and no browser beside it (about a quarter of an hour, two at once; `check-totalacts` and `check-twice` alone, they need the machine's memory), each with `main`'s count of right answers or named.
- The blocks of the walk and the pressed points of this part, never the full walk: choose them by their first lines (`node tools/old-walk.mjs --only "<words>"`), name each, and say which were red on `main` too.
- In a browser, beside `main`'s build, going into the shadow roots: home, a presentation, a dashboard, the editing screen, a downloaded presentation and a downloaded dashboard: the same in every element's words, with no error. A picture of each in the pull request.

## 6. The report

To the coordinator's session, in ten lines at most: the pull request; which rows moved with the program, which by hand, which stayed and why; which built files differ; the checks with their counts; every older check that is red and the line it would need;
what was red and what you did about it; what is broken, unfinished or not checked. The details stand once, in the pull request.
Say in your first line, word for word, whether the app told you at your start "The locks are on". Report "built" as soon as the pull request is ready: your reviewer starts then, while GitHub runs.
