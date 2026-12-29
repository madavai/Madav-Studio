Step 302: The bridge's scripts are strict, and held in a downloaded file

- Build: the move. Its status file: `docs/status.md`.
- Coordinator: `session_01R7sWUJKD4cro9jt2mD1big`. You report there, and ask there.
- Branch: `claude/step-302-the-bridge-s-scripts-are-strict-and-held-in-a-downloaded-file`. Pull request: "Step 302: The bridge's scripts are strict, and held in a downloaded file".
- Model: `claude-opus-5-6` at `xhigh`. More than the least, because it changes every script the bridge has made, and every later move stands on it.

## 1. Why

It builds step 302, `docs/plan/302-the-bridge-s-scripts-are-strict-and-held-in-a-downloaded-file.md`. Read the top of that step and "What is always true" in `docs/blueprint.md`, and no other step.
Read first "The owner's rules for the move" in `docs/reference/how-the-move-goes.md` and "Project rules" in `CLAUDE.md`: stability comes first. Read on that page "How a part is put on the bridge" and "A move with the program", and the notes of the parts that have moved: `docs/reference/notes/`.

## 2. What the owner will see

- Nothing new on a screen: the Studio opens and behaves as before.
- In his status report, step 302 is done.

## 3. What to build

Where it lands (the skill `add-feature`): `tools/bridge.mjs` and `apps/bridge/` with their tests; the made scripts in `old-studio/templates/` are written anew by the bridge, never by hand. No part of `packages/` changes, unless point 2 finds a piece that needs it: then ask first.

1. **Every made script is strict**: "use strict" inside the made script's own function, so that it reaches the bridge's code and the part's and nothing outside. A test fails when a made script is not strict.
2. **Before you switch it on, find what it changes**: read every carried piece of `packages/ground-figures`, `packages/ground-counting` and `packages/ground-words` for what behaves differently when strict: what `this` is in a function called plainly, a write to a frozen or read-only thing, a name set without being declared, `arguments` and its parameters, a function declared inside a block, `delete` of a plain name, a number with a leading nought, two parameters of one name.
   The old lines each piece came from were strict or not: say for each old file which it was (`git show` the file before its move), because a piece that came from a script that was NOT strict would behave differently now. The reviewers found two places where the old code stopped with an error and the made script goes on:
   `level` of the living blocks handed something that is no chart description, and a word of trade given as a bare word with only French or Spanish. Both must stop again as the old code did, and nothing else may change.
   Compare every answer of every moved function, old lines against the new made script, on the recorded questions and on odd values: the same, but for those cases, which you name one by one.
3. **A write to a protected figure fails loudly**: `ledger.js` freezes the figures it hands out. Show with a test that a carried piece which writes to such a figure stops with an error, as a strict old script does.
4. **A made script is held in a downloaded file**: a check in `tools/bridge.mjs --check` (or beside it, where the one list of scripts is read) that is red, with a sentence naming both scripts, when a script that asks for a made script is carried into a downloaded file or the file's viewer (`viewer`, `handed`, `asked` in `old-studio/engine/scripts.json`) and the made script is not, or stands after it.
   Tests: `handed` taken off one row is red; the made script put after its asker is red; today's list is green. Where a made script is rightly left out of a download (the two scripts for the data rules and the filter's days, says a reviewer: look whether that is so and why), the check knows it from the list, not from a list of exceptions of its own; if it cannot, ask the coordinator.
5. **The list keeps what has moved when two moves meet**: `apps/bridge/src/names.json` remembers for each moved name "moved, was …". When a move takes `main` in after another move was merged, `tools/bridge.mjs --write` on one side's list loses that for the other side, says nothing, and `--check` still passes
   (seen in pull request 95: 13 moved in place of 32; its worker gave `listOf` and `listText` the lists of both sides by hand). Mend it where it is sure: `--write` keeps what the list on disk already knows as moved, or `--check` is red when a carried name is not marked as moved. A test for it, made from two small lists that are merged.
   Read the note "When another move was merged first" in `docs/reference/notes/ground-words.md`. If the mend is not small, say so and name what the next two moves side by side must do by hand.
6. **The papers**: `docs/reference/how-the-move-goes.md`, in "A move with the program" and "How a part is put on the bridge": a made script is strict, and what the new check holds. Your notes for the next worker: `docs/reference/notes/the-bridge.md`.

## 4. What not to do, and who else is in these files

- What a person sees does not change. No piece is moved, mended or tidied.
- No older check is changed, removed or skipped by you alone: name each that turns red with the exact line it would need; your reviewer decides, the coordinator writes the "Check behind" line, then you change exactly that.
- Do not edit `CLAUDE.md`, `AGENTS.md`, the status file, the status report, `docs/history/` or `docs/plan/`, nor the guards (`tools/check-shape.mjs`, `tools/check-tiers.mjs`, `tools/old-checks.mjs`, `tools/old-studio-checks.mjs`, `tools/plan.mjs`, `tools/memory-check.mjs`), nor `tools/move.mjs` (if it must follow, ask first).
- Add no second repository to your session. Nobody else works in these files: no move runs beside you.
- Run no long check by hand: not all the old Studio's unit checks, not the full walk. GitHub runs the unit checks on your pull request. Keep what waits for a decision outside the project's folder, commit when all is decided, and push once.
- Write to the coordinator only for a question that is the coordinator's and for "built": few messages, each complete.

## 5. The checks

On your last commit, with their counts in the pull request:

- `npm run types`, `node --test "tools/*.test.mjs"`, the tests of `apps/bridge` and of the three parts, `node tools/check-shape.mjs`, `node tools/check-tiers.mjs`, `node tools/gate.mjs --ci`, `node tools/build-page.mjs`, `node tools/bridge.mjs --check`; in `old-studio/`: `python3 -m engine build`, `python3 -m engine.scripts --check`, `python3 -m engine.doors`.
- Which built files differ from `main`'s (the made scripts, the page, `sw.js`, and no other), and exactly how each made script differs.
- All 176 old check programs once, each with `main`'s count of right answers or named.
- The blocks of the walk and the pressed points the three moves named in their pull requests (93, 96, 95), never the full walk.
- In a browser beside `main`'s build, into the shadow roots: home, a dashboard with living blocks, a presentation with a table of figures and dates, the editing screen, both downloads, in English and French: the same in every element's words, no error. A browser without the newer functions still opens the page (`apps/bridge/test/what-a-browser-needs.test.ts` stays green).

## 6. The report

To the coordinator's session, in ten lines at most: the pull request; what strict changed, case by case; which old files were strict before their move; the new check and its tests; which built files differ; the checks with their counts; every older check that is red and the line it would need; what is not settled or not checked.
Say in your first line, word for word, whether the app told you at your start "The locks are on". Report "built" as soon as the pull request is ready: your reviewer starts then.
