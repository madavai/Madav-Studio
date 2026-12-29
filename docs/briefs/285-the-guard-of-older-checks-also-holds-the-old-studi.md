Step 285: The guard of older checks also holds the old Studio's check programs

- Build: the move. Its status file: `docs/status.md`.
- Coordinator: `session_01R7sWUKtjTrxHvv2aTGpWhh`. You report there, and ask there.
- Branch: `claude/step-285-the-guard-holds-the-old-check-programs`. Pull request: "Step 285: The guard of older checks also holds the old Studio's check programs".
- Model: `claude-opus-5-6` at `medium`: a small step in the project's own tools.

## 1. Why

It builds step 285, `docs/plan/285-the-guard-of-older-checks-also-holds-the-old-studi.md`, which is Ready. Read the top of that step and
"What is always true" in `docs/blueprint.md`, and no other step. Every line of "Good looks like" and "Ifs and buts" is yours to make true.
Read also `tools/old-checks.mjs` with its test, `docs/reference/the-old-checks.md` and decision 66 in `docs/decisions.md`: the project gives the guard its own list, and the template is not changed.

## 2. What the owner will see

- Nothing on a screen. In his status report, step 285 is done.
- From then on a pull request that changes or removes one of the old Studio's check programs, or adds a line to an older check, is named by the gate until somebody who did not build it has decided.

## 3. What to build

Where it lands (the skill `add-feature`): the project's own tools in `tools/`, and one line in the project's own gate. No part, nothing in `old-studio/`.

What is there today: `tools/old-checks.mjs` comes from the project template and holds test files (by their names) and four named programs. It does not see `old-studio/tools/` (234 files, 182 of them `check-*`, with `check-served.js`, `points.js` and the walk), and it does not name a line that is only added to an older check.

1. **The project's own list**: a small data file in `tools/` that names, by pattern, the files of the old Studio that are checks though their names do not say so: the check programs and what they run by (`old-studio/tools/`), and the lists they read (as `old-studio/tests/points.json`). You work out the exact patterns from what `docs/reference/the-old-checks.md` and `tools/old-red.mjs` run, and say in the pull request which files it covers and which of `old-studio/tools/` it leaves out and why.
2. **The project's own guard**: a program of its own in `tools/` (not a change of `tools/old-checks.mjs`, which stays the template's, byte for byte). It uses what `tools/old-checks.mjs` exports where that serves, and holds, for the files of the list and for the test files of `old-studio/tests/`:
   a changed or removed line, a removed file, a line that switches a check off, and a line that is only added to an older check (named as "added", with the file).
   A decision frees a file the same way as today: a comment in the pull request, `Check behind: <file>: <the reason>`, by somebody who did not build the work. Read how `tools/old-checks.mjs --ci` finds such a comment and do the same.
3. **In the gate**: `tools/gate.mjs` is the project's own; add the guard to its checks, so that it runs in a session and on GitHub. The gate gives a command 150 seconds: stay well under.
4. **Tests that fail without the work** (`tools/<name>.test.mjs`), on small made repositories as `tools/old-checks.test.mjs` does: a line changed in `old-studio/tools/check-served.js`; a check program removed; a line only added to an older test; a new check file (not held); a file freed by its comment.
5. **The two checks mended on purpose** (steps 245 and 265) are on `main` already, so the guard, which compares with `main`, does not name them: show that in the pull request.
6. **The papers**: `docs/reference/the-old-checks.md` says what the guard holds now and how a decision is written. `README.md` if it says how the project is checked.

## 4. What not to do, and who else is in these files

- `tools/old-checks.mjs` and its test are not changed: they are the template's. Nor `tools/check-shape.mjs`, `tools/plan.mjs`, `tools/theme.mjs`, `tools/check-tiers.mjs`, `tools/memory-check.mjs`, or the gate's workflow in `.github/workflows/`.
- Nothing in `old-studio/` is changed. Do not edit `CLAUDE.md`, `AGENTS.md`, the status file, the status report or `docs/history/`.
- Add no second repository to your session. The template is not needed.
- Step 284 (pull request 62) changes `.github/workflows/`, `tools/old-red.mjs`, `tools/old-walk.mjs`, `docs/reference/how-the-move-goes.md` and `docs/reference/the-old-checks.md`: you meet it on that last page. Add your part as a part of its own and touch no other line.
  Step 10 (pull request 72) is in `old-studio/templates/editor/` and `old-studio/engine/`: you do not meet it. If its pull request or step 284's would be named by your guard as it stands, say so in your report: it is right to name them, and the coordinator has it decided.
- A choice that is the owner's: ask the coordinator, the recommended answer first, and carry on with what does not depend on it.

## 5. The checks

On your last commit, with their counts in the pull request:

- `npm run types`, `node --test "tools/*.test.mjs"`, `node tools/check-shape.mjs`, `node tools/gate.mjs --ci` (with its time), `node tools/old-checks.mjs`.
- Your guard on your own branch (nothing held), and on a scratch branch with each planted change of part 3.4, seen red; the scratch branch is not pushed.
- Your guard run against the heads of pull requests 62 and 72 (fetch the branches by name): what it names there, as a list.

No unit check of the old Studio and no walk: nothing of the app is touched.

## 6. The report

To the coordinator's session, in ten lines at most: the pull request, the list and what it covers and leaves out, how a decision frees a file, what the guard names in pull requests 62 and 72,
the checks with their counts, what was red and what you did about it, and what is not checked or not finished. The details stand once, in the pull request.
Say in your first line, word for word, whether the app told you at your start "The locks are on".
