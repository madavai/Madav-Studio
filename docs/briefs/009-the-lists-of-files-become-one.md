Step 9: The lists of files become one

- Build: the move. Its status file: `docs/status.md`.
- Coordinator: `session_01R7sWUKtjTrxHvv2aTGpWhh`. You report there, and ask there.
- Branch: `claude/step-9-the-lists-of-files-become-one`. Pull request: "Step 9: The lists of files become one".
- Model: `claude-opus-5-6` at `high`. More than the least, because every later step of the move follows a file through this list, and the built page may not differ by one byte.

## 1. Why

It builds step 9, `docs/plan/009-the-lists-of-files-become-one.md`, which is Ready. Read the top of that step and
"What is always true" in `docs/blueprint.md`, and no other step. Every line of "Good looks like" and "Ifs and buts" is yours to make true.
Read also `docs/reference/how-the-move-goes.md` ("How a part is put on the bridge", "Which checks, and when", "The commands of the old Studio's checks")
and decision 51 in `docs/decisions.md`: nothing green turns red.

## 2. What the owner will see

- Nothing new on a screen: the Studio opens and behaves as before, and the built page is the same byte for byte.
- In his status report, step 9 is done. On `docs/reference/how-the-move-goes.md` he can read where the one list is and how a file that moves is followed.

## 3. What to build

Where it lands (the skill `add-feature`): inside `old-studio/`, in the page builder (`old-studio/engine/`) and beside the scripts it joins (`old-studio/templates/`), and in this project's `tools/` where they read the lists. No part in `packages/` or `apps/`.

What is there today, as read on 28 December 2026 (check each before you build on it):

- Five lists of parts, `parts.txt` in `old-studio/templates/editor`, `views/lib/widgets`, `canvas`, `shell` and `present`: a file name a line, blank lines and `#` lines are notes. They are read through `old-studio/engine/parts.py`.
- The page's recipe: `old-studio/templates/shell.html`, the `/*@include path*/` marks, opened by `old-studio/engine/build/portal.py`.
- What a downloaded file carries: `old-studio/engine/build/slice.py` (`PARTS`, `SCRIPTS`, `ASKED`, `REFUSED`). `shell.html` repeats `PARTS` by hand in its `viewer-src` block; `old-studio/templates/shell/views.js` repeats the `ASKED` names.
- `tools/bridge-names.mjs` of this project reads the five lists too.

1. **One list.** One file, kept by hand, that names every script of the page once: where it is, which joined script it is a part of and at which place, and whether a downloaded file carries it.
   A plain data file that Python and Node both read, in `old-studio/templates/` or `old-studio/engine/`: you choose, and say why. The notes of the five lists (their `#` lines) are kept in it or beside it, none is lost.
2. **Everything else is made from it.** The page builder, `slice.py`, the `viewer-src` block and `tools/bridge-names.mjs` take the order from the one list.
3. **The five `parts.txt` are no longer kept by hand, and they stay as files for now.** About fifty older checks open them by their path (14 of `old-studio/tools/check-*.mjs`, 37 of `old-studio/tests/test_*.py`), and who builds never changes an older check.
   So each is written by a program from the one list, says in its first line that it is made and from what, and a check is red when one differs from what the list gives. They go when the page builder is written again, at the end of the move.
   If the first line itself would turn an older check red or change the built page, leave it out and say so.
4. **A check of its own**, with tests that fail without the work: the one list and the files on disk agree (a script in no list is named, a line with no file is named); every made list is what the one list gives;
   a file renamed in the one list is renamed in every list made from it (proven on a copy in a test, not on the real files).
5. **What stays by hand, with its reason beside it** (the step's "Ifs and buts"): the names inside `views.js` stay, because no script is changed in this step. Any other entry one list has and the others lack: kept, and its reason written in the one list. Name each in the pull request.
6. **The papers**: in `docs/reference/where-every-file-goes.md` the five rows of `parts.txt` are marked as moved, and the one list gets a row. `docs/reference/how-the-move-goes.md` says where the one list is,
   and its lines about a script kept in parts ("its line goes out of `parts.txt`") say what is true now. The old Studio's own pages in `old-studio/` that say how a part is added are brought in step, in as few words as it takes.

The step's count of the charts' engine (51 parts) is behind: the list has grown since it was read. Go by the file, not by the number.

## 4. What not to do, and who else is in these files

- No script is changed: no file under `old-studio/templates/` that ends in `.js`, and nothing the built page is made of, so that `old-studio/site` stays the same byte for byte. A change of `shell.html` is allowed only where the built page stays the same.
- No older check is changed, removed or skipped: nothing in `old-studio/tests/`, no `old-studio/tools/check-*`. One that turns red stays red and is named in your report: the reviewer decides.
- Nothing is moved into `packages/` or `apps/`. No door is opened: those are steps 10 to 28, which wait for you and change these same scripts next.
- Do not edit `CLAUDE.md`, `AGENTS.md`, the status file, the status report or `docs/history/`. Do not edit `tools/check-shape.mjs`, `tools/plan.mjs`, `tools/old-checks.mjs`, `tools/check-tiers.mjs` or `tools/memory-check.mjs`.
- Add no second repository to your session.
- Step 284 is built beside you, in `.github/workflows/` and in `tools/old-red.mjs` and `tools/old-walk.mjs`. You do not meet it. If you must touch one of those two tools, ask first.
- A row of the step's list is wrong, or the one list cannot give a list back byte for byte: nothing is done on a guess. Ask the coordinator, the recommended answer first, and carry on with what does not depend on it.

## 5. The checks

On your last commit, with their counts in the pull request. All but the first two run inside `old-studio/`:

- `npm run types`, `node --test "tools/*.test.mjs"`, `node tools/check-shape.mjs`, `node tools/gate.mjs --ci`, `node tools/old-checks.mjs`.
- `node tools/build-page.mjs` and `node tools/bridge.mjs` give what they gave on `main`: the marks in `tools/page-marks.txt` and the bridge's 512 names are unchanged.
- `python3 -m engine build`, then `git status` shows nothing changed in `old-studio/site`. Say in the pull request how you compared the built page with `main`'s, byte for byte.
- Each `parts.txt` compared with `main`'s: the same lines in the same order (and say what differs, if the first line is added).
- The unit checks that read the lists: `python3 -m unittest tests.test_parts tests.test_parts_names tests.test_slice tests.test_onename`, and every file `grep -rl "parts\.txt" tests` names.
  One that is long (over ten minutes) is run once, at the end. One red on `docs/reference/the-red-checks.md` is known: name it and leave it.
- The check programs that read the lists: `node tools/check-parts.mjs`, and every file `grep -l "parts\.txt" tools/check-*.mjs` names.
- A downloaded dashboard and a downloaded presentation still open: their blocks of the walk, `node tools/old-walk.mjs --only "<words of the block's first line>"`, three or four blocks you choose and name. Never the full walk.

A long run is made once, on the last commit. If the whole takes more than about two hours, send the coordinator one line on how far you are.

## 6. The report

To the coordinator's session, in ten lines at most: the pull request, where the one list is and what is made from it, what stays by hand and why,
how the built page was proven the same, the checks with their counts, what was red and what you did about it, and what is not checked or not finished. The details stand once, in the pull request.
