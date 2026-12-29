Steps 30 and 31: Figures and dates: moves 1 and 2 of 2

- Build: the move. Its status file: `docs/status.md`.
- Coordinator: `session_01R7sWUJKD4cro9jt2mD1big`. You report there, and ask there.
- Branch: `claude/step-30-figures-and-dates-move-1-of-2`. Pull request: "Step 30: Figures and dates: move 1 of 2". It holds steps 30 and 31, the two moves of one part (decision 75).
- Model: `claude-opus-5-6` at `xhigh`. More than the least, because this is the first real move: the first step since the doors that changes what runs, the first use of the program of step 300, and the first part of the ground every later one follows.

## 1. Why

It builds step 30, `docs/plan/030-figures-and-dates-move-1-of-2.md`, and then step 31, `docs/plan/031-figures-and-dates-move-2-of-2.md`, in that order, each with a commit of its own. Read the top of both and "What is always true" in `docs/blueprint.md`, and no other step.
Every line of "Good looks like" and "Ifs and buts" of both is yours to make true. What the reading found for this part: `docs/materials/reading/ground-figures.md`.
Read first "The owner's rules for the move" in `docs/reference/how-the-move-goes.md` and "Project rules" in `CLAUDE.md`: stability comes first, and they hold for you.
Read on that page, whole: "How one part moves", "How a part is put on the bridge", "What a moving step has to know, beyond the bridge", "A move with the program" and "Which checks, and when"; and `docs/reference/the-framework.md` for what the ground may use.

## 2. What the owner will see

- Nothing new on a screen: the Studio opens and behaves as before. Figures, money, per cent and dates are written exactly as they were.
- In his status report, steps 30 and 31 are done, and `packages/ground-figures` is the first part of the ground.

## 3. What to build

Where it lands (the skill `add-feature`): the new part `packages/ground-figures`, agreed with stage 3 (decision 73), in the shape of a part (`CLAUDE.md`, `package.json`, `src/`, `test/`), copied from `packages/core`, its front door `src/index.ts`.
The carried files in `apps/bridge/src/carried/`, the made scripts in `old-studio/templates/`, the rows of `docs/reference/where-every-file-goes.md`: written by the program, never by hand.

1. **Use the program for the routine**, as "A move with the program" says: `node tools/move.mjs 30 --dry` first, then the four turns of its table. You write each piece as TypeScript, with its types, doing exactly what the old lines do: no behaviour is changed, mended or tidied, an old fault included.
2. **Of step 30's ten rows, only rows 2 and 9 went the whole way in the trial** (row 9 with `--lines 9:91-95`). For every other row: first try to get it cut without risk, as the page says (give today's lines; widen a stretch so that a value leaves with all its users; take a neighbour along, as row 8 with row 9).
   Never loosen a refusal, and never change the program to make a row pass. A row the program still refuses is yours to judge:
   - it can be moved by hand, exactly as "How one part moves" and the bridge page say, with the same care and the same checks: do so, and say in the pull request which and why;
   - it cannot leave yet without changing what the Studio does (row 5 needs the live state `E`; a value others set): it stays in the old folder, untouched, and you send the coordinator its row, the program's sentence and your advice. It is written on the step and waits for its own time. A step with rows left behind is still accepted.
3. **Step 31, the two whole files** `exact.js` and `stamp.js`: with the program where it takes them, by the bridge page's way where not. The stretches of other parts are cut out first into the files the step names, and stay in the old folder.
4. **Tests of the part** in `packages/ground-figures/test/`, which fail without the piece: for every piece, the old answers. Take the cases from the old checks that read these functions and from the old lines themselves; compare the new piece with the old one on many values (also empty, negative, very large, other languages' figures and dates) before the old one is taken away, and keep those cases as tests.
5. **The part's own `CLAUDE.md`**: what it does, its front door, its checks; nothing a reader sees in the code.
6. **The notes for the next worker** (decision 77), in a file of their own: `docs/reference/notes/ground-figures.md`. What you learned that the next mover of the ground must know: how the program served, which refusals you met and how each was answered, which old checks load one old script alone and what they needed, the time it took. Plain lines, short. Hand the program its name with `--also`.
   You do not write on `how-the-move-goes.md`: the coordinator adds the one line that names your file. A fault or a limit of the program you find is told to the coordinator, not mended here.

## 4. What not to do, and who else is in these files

- What a person sees does not change, and no figure or date is written differently, in the page, in a downloaded file or in the file's viewer.
- No older check is changed, removed or skipped. An old check that loads one old script alone turns red when a piece leaves it (13 of 56 in the trial; `check-homeplan` among them) and is right once it is handed the made script too: you do not change it.
  Name each in the pull request with the one line it would need; your reviewer decides (check behind, or the work wrong), and the coordinator writes the "Check behind" line. Only then you change exactly what was decided, and nothing more.
- Nothing outside the rows of the two steps is moved. No other part is made. `tools/move.mjs`, `tools/bridge.mjs`, `old-studio/engine/` and the guards (`tools/check-shape.mjs`, `tools/check-tiers.mjs`, `tools/old-checks.mjs`, `tools/old-studio-checks.mjs`, `tools/plan.mjs`, `tools/memory-check.mjs`) are used as they are.
- Do not edit `CLAUDE.md` (the project's), `AGENTS.md`, the status file, the status report, `docs/history/` or `docs/plan/`.
- Add no second repository to your session. Nobody else works in these files now.
- Run no long check by hand: not all the old Studio's unit checks, not the full walk. GitHub runs the unit checks on your pull request (about 14 minutes). Each push starts them anew: commit when all is decided, and push once.
- A choice that is the owner's goes to the coordinator as a question, the recommended answer first. Carry on with what does not depend on it.

## 5. The checks

On your last commit, with their counts in the pull request:

- `npm run types`, `node --test "packages/ground-figures/test/*.test.ts"`, `node --test "tools/*.test.mjs"`, `node tools/check-shape.mjs`, `node tools/check-tiers.mjs`, `node tools/gate.mjs --ci`.
- `node tools/build-page.mjs` and `node tools/bridge.mjs --check`. In `old-studio/`: `python3 -m engine build`, `python3 -m engine.scripts --check`, `python3 -m engine.doors`.
- This step changes the built Studio. Say exactly which built files differ from `main`'s and why, and that every other one is the same, byte for byte.
- The old check programs and unit check files that read a moved piece or the file it left (`grep -l` each function's and file's name in `old-studio/tools/check-*.mjs` and `old-studio/tests/`): each run, with its result.
- The blocks of the walk and the pressed points of this part, never the full walk: those that write figures, money, per cent and dates on a slide's table, in a formula, on a dashboard's tiles and its "Figures of" line, on the home plan and in a downloaded file.
  Choose them by their first lines (`node tools/old-walk.mjs --only "<words>"`), name each, and say which were red on `main` too.
- In a browser, beside `main`'s build: home, a presentation with a table of figures and dates, a dashboard, a downloaded presentation and a downloaded dashboard: the same in every element's words, with no error. A picture of each in the pull request.

## 6. The report

To the coordinator's session, in ten lines at most: the pull request; which rows moved with the program, which by hand, which stayed and why; which built files differ; the checks with their counts; every older check that is red and the line it would need;
what was red and what you did about it; what is broken, unfinished or not checked. The details stand once, in the pull request.
Say in your first line, word for word, whether the app told you at your start "The locks are on". Report "built" as soon as the pull request is ready: your reviewer starts then, while GitHub runs.
