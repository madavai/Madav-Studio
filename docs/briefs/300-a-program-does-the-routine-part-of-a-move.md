Step 300: A program does the routine part of a move

- Build: the move. Its status file: `docs/status.md`.
- Coordinator: `session_01R7sWUJKD4cro9jt2mD1big`. You report there, and ask there.
- Branch: `claude/step-300-a-program-does-the-routine-part-of-a-move`. Pull request: "Step 300: A program does the routine part of a move".
- Model: `claude-opus-5-6` at `high`. More than the least, because every later move of stages 3 to 8 relies on this program: a fault in it is repeated 192 times.

## 1. Why

It builds step 300, `docs/plan/300-a-program-does-the-routine-part-of-a-move.md`. Read the top of that step and "What is always true" in `docs/blueprint.md`, and no other step to build from.
Every line of "Good looks like" and "Ifs and buts" is yours to make true.
Read first "The owner's rules for the move" in `docs/reference/how-the-move-goes.md` and "Project rules" in `CLAUDE.md`: stability comes first, and they hold for you.
Read also, on that page, "How one part moves", "How a part is put on the bridge", "A door" and "Which checks, and when"; and `docs/reference/where-every-file-goes.md` for how a row is written.
To know what a move will ask of the program, you may read the lists of steps 30 and 31 (`docs/plan/030-…`, `031-…`, "Figures and dates", 12 pieces) as examples. You build nothing of them.

## 2. What the owner will see

- Nothing new on a screen: the Studio opens and behaves as before, and its built page is `main`'s, byte for byte.
- In his status report, step 300 is done. On `docs/reference/how-the-move-goes.md` he can read how a move is made with the program.

## 3. What to build

Where it lands (the skill `add-feature`): `tools/move.mjs` with its tests `tools/move.test.mjs`, beside `tools/bridge.mjs`, which is its example and which it calls, never copies.
Nothing new at the top of the project, no new part, nothing in `packages/` or `apps/` but what a trial on a copy writes and takes away again.

What is there today (check before you build on it): `tools/bridge.mjs --write` makes the made script of a moved part from `apps/bridge/src/carried/<name>.ts` and `apps/bridge/src/names.json`;
`old-studio/engine/scripts.py` holds the one list of scripts and `old-studio/engine/doors.py` the doors, which say what each file offers and uses; `tools/check-tiers.mjs` guards the tiers.

1. **One command for the routine of a move**, for the rows a step names (a file of the old Studio, or a stretch of one, and the part it goes to). It does, in this order, what "How one part moves" and "How a part is put on the bridge" ask around the real work:
   a stretch is cut out into a file of its own, still in the old folder, with the door of both files made true by the doors' own program; the old script is taken away once the part offers its names; the file `carried/<name>.ts` is written from the names the door offers;
   the bridge is written anew; the old page is built; the rows of `docs/reference/where-every-file-goes.md` are marked. Each of these can also be run alone, and a dry run says what it would do and changes nothing.
2. **It says in plain words what it did and what it could not do**, and its last line says whether anything is left for the worker.
3. **It refuses, and never guesses**, with a sentence that names the file and the reason: a stretch whose names are also declared elsewhere, a name put together while the page runs, a name the door does not hold, a file it was not asked about, a tree that is not clean.
   What it refuses is moved by hand; the sentence is what the worker writes on that piece's step.
4. **It changes nothing it was not asked to**: a test compares every other file before and after, byte for byte.
5. **Tests that hold it and fail without it**, on small copies made for the tests and on a copy of a real file of "Figures and dates": the cut, the refusal of each kind, the dry run, a second run that changes nothing, and the same result as the move by hand that `exact.js` on the bridge page describes.
6. **The trial on a copy**: in a copy of the project outside the repository's tree, make the routine of one piece of step 30 with the program, write the piece as TypeScript by hand as a worker would (as little as the trial needs), and run the checks of point 5 below there.
   Say what it showed: what the program did, what was left to you, and how long it took. Nothing of the trial is committed: the first real move is step 30.
7. **The papers**: `docs/reference/how-the-move-goes.md` gets a part "A move with the program": the command, what it does and refuses, what stays the worker's, and how it is taken out again if it does not help (which files, and that nothing else leans on it).
   `README.md` only if it becomes untrue.

Writing a piece as TypeScript is not the program's: it never writes or rewrites the body of a function.

## 4. What not to do, and who else is in these files

- Nothing in `old-studio/` changes in your pull request, and nothing in `packages/` or `apps/`: the built Studio is `main`'s, byte for byte. Say so with the two marks you compared.
- No older check is changed, removed or skipped. If one turns red, it stays red and you name it: your reviewer decides (check behind, or the work wrong).
- Do not edit `CLAUDE.md`, `AGENTS.md`, the status file, the status report, `docs/history/`, `docs/plan/`, or `tools/check-shape.mjs`, `tools/plan.mjs`, `tools/old-checks.mjs`, `tools/old-studio-checks.mjs`, `tools/check-tiers.mjs`, `tools/memory-check.mjs`.
  `tools/bridge.mjs` and `old-studio/engine/doors.py` are used as they are; if the program needs something of them that they do not give, ask the coordinator first, the recommended answer first.
- Add no second repository to your session. Nobody else works in these files now.
- Run no long check by hand: not the old Studio's unit checks, not the walk. GitHub runs the unit checks on your pull request (about 14 minutes). Each push starts them anew, so commit only when all is decided and push once.
- A choice that is the owner's goes to the coordinator as a question. Carry on with what does not depend on it.

## 5. The checks

On your last commit, with their counts in the pull request:

- `npm run types`, `node --test "tools/*.test.mjs"`, `node tools/check-shape.mjs`, `node tools/gate.mjs --ci`.
- `node tools/build-page.mjs` and `node tools/bridge.mjs --check`: the bridge's names are unchanged. In `old-studio/`: `python3 -m engine build`, `python3 -m engine.scripts --check`, `python3 -m engine.doors`: the built page is `main`'s, byte for byte.
- A fault planted on a copy for each refusal, each seen refused, and one planted in the program itself that a test turns red.
- In the trial's copy alone: the quick checks above and the check programs that read the moved piece (`grep -l` its name in `old-studio/tools/check-*.mjs` and `old-studio/tests/`), each run.

## 6. The report

To the coordinator's session, in ten lines at most: the pull request, the command and what it does, what it refuses, what the trial showed, whether the built page is the same, the checks with their counts,
what was red and what you did about it, and what is not checked or not finished. The details stand once, in the pull request.
Say in your first line, word for word, whether the app told you at your start "The locks are on".
