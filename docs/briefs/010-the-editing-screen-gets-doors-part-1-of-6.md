Step 10: The editing screen gets doors: part 1 of 6

- Build: the move. Its status file: `docs/status.md`.
- Coordinator: `session_01R7sWUKtjTrxHvv2aTGpWhh`. You report there, and ask there.
- Branch: `claude/step-10-the-editing-screen-gets-doors-part-1`. Pull request: "Step 10: The editing screen gets doors: part 1 of 6".
- Model: `claude-opus-5-6` at `high`. More than the least, because this is the first door of nineteen steps: how a door is written and checked here is what every later one follows.

## 1. Why

It builds step 10, `docs/plan/010-the-editing-screen-gets-doors-part-1-of-6.md`, which is Ready. Read the top of that step and
"What is always true" in `docs/blueprint.md`, and no other step. Every line of "Good looks like" and "Ifs and buts" is yours to make true.
Read also `docs/reference/how-the-move-goes.md` ("The six steps", "How a part is put on the bridge" with "The one list of scripts", "Which checks, and when", "The commands of the old Studio's checks"),
`docs/reference/what-the-reading-found.md` ("The knots to open first") and decision 51 in `docs/decisions.md`: nothing green turns red.

## 2. What the owner will see

- Nothing new on a screen: the Studio opens and behaves as before.
- In his status report, step 10 is done. On `docs/reference/how-the-move-goes.md` he can read what a door is and how it is held.

## 3. What to build

Where it lands (the skill `add-feature`): inside `old-studio/`, in the ten files of the step's list under `old-studio/templates/editor/`, and a check beside the page builder in `old-studio/engine/`. No part in `packages/` or `apps/`.

What is there today (check before you build on it): the editing screen is one script joined from 54 files, in the order `old-studio/engine/scripts.json` gives. The files share one function, so a name one file declares is seen by every other without a word.

1. **How a door is written**, once, for all nineteen steps of doors. A door is a short list at the top of a file, in a form a program reads: what the file offers to other files of its joined script, and what it uses from them, each name with the file it comes from.
   It is a comment, or data beside the file that the one list names: you choose, and say why. It must not change what the script does.
2. **A check that holds a door**, with tests that fail without it: it reads each file that has a door and works out what the file really declares for others and really uses from others (by reading the script as a program does, not by searching words), and is red, with a sentence that names the file and the name, when
   a file uses a name of another file that its door does not list; a file uses a name that the other file's door does not offer; a door lists a name that is not used or not offered any more.
   A file of the joined script that has no door yet is named as "no door yet" and does not fail the check: parts 2 to 6 follow. The check counts them, so the number is seen to fall.
   It runs with the build of the old page, as `python3 -m engine.scripts --check` does, so that a forgotten doorway fails the build, not the user.
3. **The doors of the ten files** of the step's list: `head.js`, `screen.js`, `dash.js`, `hero.js`, `ground.js`, `insert.js`, `drawing.js`, `gestures.js`, `typing.js`, `tables.js`. Each says at its top what it offers and what it uses, and the check passes for all ten.
   What a file of the ten uses from one of the other 44 is listed too, with that file's name: its own door comes in its own step.
4. **A piece that cannot be given a door without changing what the screen does** (a name written by several files, a name put together while the page runs): it stays, its reason is written in the door and named in the pull request. Nothing is rewritten to make a door neat.
5. **The papers**: `docs/reference/how-the-move-goes.md` gets a short part "A door": what it is, how it is written, the command of the check, and what a later step of doors does. In `docs/reference/where-every-file-goes.md` nothing moves: no row changes, but a new file gets its row.

## 4. What not to do, and who else is in these files

- Nothing a person sees changes, and no behaviour of a script: no statement is moved, renamed or rewritten. If the built page changes at all (a comment that is carried into it), say so and write the marks anew (`node tools/build-page.mjs --write-marks`); if you can keep `old-studio/site` the same byte for byte, do that and say how.
- No older check is changed, removed or skipped: nothing in `old-studio/tests/`, no `old-studio/tools/check-*`. Before you call the unit checks green, run all of them, not a selection: step 9 missed a check that reads every file in `templates/` (`tests.test_sendto`).
- Only the ten files of the list get a door. The other 44 files of the editing screen and the four other joined scripts are steps 11 to 28.
- Nothing is moved into `packages/` or `apps/`. The made lists (`parts.txt`, the lines of `shell.html`, `slice.py`) are never changed by hand: `python3 -m engine.scripts --write`.
- Do not edit `CLAUDE.md`, `AGENTS.md`, the status file, the status report or `docs/history/`. Do not edit `tools/check-shape.mjs`, `tools/plan.mjs`, `tools/old-checks.mjs`, `tools/check-tiers.mjs` or `tools/memory-check.mjs`.
- Add no second repository to your session.
- Step 284 is built beside you (pull request 62), in `.github/workflows/`, `tools/old-red.mjs`, `tools/old-walk.mjs` and `docs/reference/how-the-move-goes.md`: you meet it on that page alone. Add your part "A door" as a part of its own and touch no other line of the page.
- A row of the step's list is wrong, or a door cannot be worked out for a file: nothing is done on a guess. Ask the coordinator, the recommended answer first, and carry on with what does not depend on it.

## 5. The checks

On your last commit, with their counts in the pull request. All but the first two run inside `old-studio/`:

- `npm run types`, `node --test "tools/*.test.mjs"`, `node tools/check-shape.mjs`, `node tools/gate.mjs --ci`, `node tools/old-checks.mjs`.
- `node tools/build-page.mjs` and `node tools/bridge.mjs --check`: the bridge's 512 names are unchanged.
- `python3 -m engine build`, then `python3 -m engine.scripts --check` and your own check. Say whether `old-studio/site` is the same as on `main` byte for byte, and if not, exactly what differs (only the doors' lines).
- A fault planted on a copy, each seen red: a use that the door does not list, a use of a name the other door does not offer, a door's line for a name no longer used.
- All unit checks, once, at the top of the project: `node tools/old-red.mjs --kind units` (about an hour). One red on `docs/reference/the-red-checks.md` is known: name it and leave it.
  `test_ownwords` is red only under load (over its 300 seconds beside others, about 110 alone, on `main` too) and is not on that page yet: name it and leave it.
- The check programs that read the editing screen: `grep -l "editor" tools/check-*.mjs`, each run.
- The editing screen's own blocks of the walk, `node tools/old-walk.mjs --only "<words of the block's first line>"`: six to eight blocks you choose and name, that open the screen, type, undo, save, draw a table and work in two tabs. Never the full walk.

A long run is made once, on the last commit. If the whole takes more than about two hours, send the coordinator one line on how far you are.

## 6. The report

To the coordinator's session, in ten lines at most: the pull request, how a door is written and where the check is, how many of the 54 files have a door, what could not be given one and why,
whether the built page is the same, the checks with their counts, what was red and what you did about it, and what is not checked or not finished. The details stand once, in the pull request.
Say in your first line, word for word, whether the app told you at your start "The locks are on".
