Step 11: The editing screen gets doors: part 2 of 6

- Build: the move. Its status file: `docs/status.md`.
- This brief is for steps 11 to 15, built together by one worker: the doors of the editing screen. Each step keeps its number.
- Coordinator: `session_01R7sWUKtjTrxHvv2aTGpWhh`. You report there, and ask there.
- Branch: `claude/step-11-the-editing-screen-gets-doors-part-2`. One pull request: "Step 11: The editing screen gets doors: part 2 of 6", whose text names every step it holds, with the files of each.
- Model: `claude-opus-5-6` at `high`. More than the least, because a door that is not true lets a later step take a file out that still leans on another.

## 1. Why

It builds steps 11 to 15: `docs/plan/011-the-editing-screen-gets-doors-part-2-of-6.md`, `docs/plan/012-the-editing-screen-gets-doors-part-3-of-6.md`, `docs/plan/013-the-editing-screen-gets-doors-part-4-of-6.md`, `docs/plan/014-the-editing-screen-gets-doors-part-5-of-6.md`, `docs/plan/015-the-editing-screen-gets-doors-part-6-of-6.md`. Each is Ready. Read the top of each and "What is always true" in `docs/blueprint.md`, and no other step.
Every line of "Good looks like" and "Ifs and buts" of each is yours to make true.
Read also, in `docs/reference/how-the-move-goes.md`, "A door" (step 10 wrote it: how a door is written, held and made) and "The one list of scripts", and decisions 51, 70 and 71 in `docs/decisions.md`.

## 2. What the owner will see

- Nothing new on a screen: the Studio opens and behaves as before, and the built Studio is the same byte for byte.
- In his status report, steps 11 to 15 are done.

## 3. What to build

Where it lands (the skill `add-feature`): the files of your steps' lists in `old-studio/templates/editor` (and the few parts the one list names outside it), and their rows in `old-studio/engine/scripts.json`. No part in `packages/` or `apps/`.

1. **The doors are written by the program**, not by hand: in `old-studio/`, `python3 -m engine.doors --write <the files of your steps>`. It works out what each file offers and uses and writes the note at its top and `door` in its row of the one list.
2. **You read what it wrote**, file by file: does each door say what the file truly offers and uses? Where the program is wrong or blind, do not correct the door by hand: say it to the coordinator, with the file and the name.
3. **Every "set by" line gets its reason by hand** after "Why:", in plain words: which file gives the name another value, when, and what whoever takes one of the two files out has to decide. Name them all in the pull request.
4. **A piece that cannot be given a door without changing what the script does** stays as it is; its reason is written in the door and named in the pull request (the steps' "Ifs and buts"). Nothing is rewritten to make a door neat.
5. When you are through, every file of this joined script has a door, and the check counts none of it as "no door yet". Say the count before and after.

Special to this script:

- The editing screen keeps its state on `E`: the made list `old-studio/engine/state-editor.txt` is written anew by `--write` as files get their doors. Step 10 gave ten of the 54 files their doors: you give the other 44 theirs.
- Four names of `head.js` are set by other files (CARRY, HANDT, RCP, GN): read their reasons in its door, and write yours in the same plain way.

## 4. What not to do, and who else is in these files

- No statement of a script is moved, renamed or rewritten: the difference of each file against `main` is its door alone. The built page stays the same byte for byte.
- No older check is changed, removed or skipped. Do not edit `CLAUDE.md`, `AGENTS.md`, the status file, the status report, `docs/history/` or the plan, nor the guards (`tools/old-checks.mjs`, `tools/old-studio-checks.mjs` and its list, `tools/check-shape.mjs`).
- Add no second repository to your session.
- Four other workers give the other joined scripts their doors at the same time (the editing screen, the chart engine, the shell, the canvas, the show: one each). You never touch a file of another script.
  You all write into `old-studio/engine/scripts.json`, each in the rows of its own files alone: change no other line of it, and do not let a tool write the whole file anew in another order.
  `old-studio/engine/doors.py` and `tools/doors.test.mjs` are changed by the worker of the chart engine alone; if you need a change there, ask the coordinator first. `docs/reference/how-the-move-goes.md`: add at most a few lines under "A door" for what is special to your script.
- The coordinator merges the five one after the other. When it tells you that another is merged, merge `main` and see that the check is still true.
- No fault of the app is mended (decision 70). One you find is said in one line in your report, with the file and how to see it.
- A row of a step's list is wrong, or a door cannot be worked out: nothing is done on a guess. Ask the coordinator, the recommended answer first, and carry on with what does not depend on it.

## 5. The checks

Only these (decision 71). No unit run and no walk in your session:

- `npm run types`, `node --test "tools/*.test.mjs"`, `node tools/check-shape.mjs`, `node tools/gate.mjs --ci`, `node tools/old-checks.mjs`, `node tools/old-studio-checks.mjs`, `node tools/bridge.mjs --check` (512 names).
- In `old-studio/`: `python3 -m engine build`, then `python3 -m engine.doors` and `python3 -m engine.scripts --check`. `old-studio/site` is the same byte for byte as on `main`: say how you compared (its tree, or a fresh build of both).
- `git diff origin/main -- old-studio/templates` shows doors alone: say how you made sure (the files with their door taken off are `main`'s, byte for byte).
- The old Studio's unit checks: GitHub runs them on your pull request by itself, about 14 minutes ("the old Studio's unit checks"). Read its list and report it. Red only beside others and known: `test_members`, `test_notices`, `test_points`, `test_ownwords`, `test_scales`, `test_says`, `test_twotabs`, `test_charts_file`. Any other red one: name it and stop.

Open the pull request and report as soon as the doors are written and the quick checks are green: do not wait for GitHub's run. The reviewer reads while it runs.

## 6. The report

To the coordinator's session, in ten lines at most: the pull request, how many files got a door in each step, every "set by" with its reason in a few words, what could not be given a door and why, where the program was wrong or blind,
that the built page is the same, the checks with their counts, the time from your start to this report, and what is not checked or not finished. The details stand once, in the pull request.
Say in your first line, word for word, whether the app told you at your start "The locks are on".
