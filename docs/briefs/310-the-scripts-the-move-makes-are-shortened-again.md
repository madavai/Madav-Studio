Step 310: The scripts the move makes are shortened again

- Build: the move. Its status file: `docs/status.md`.
- Coordinator: `session_01R7sWUKkZaWXZGhYbZrJEDz`. You report there, and ask there.
- Branch: `claude/step-310-the-scripts-the-move-makes-are-shortened-again`. Pull request: "Step 310: The scripts the move makes are shortened again". It holds step 310 alone.
- Model: `claude-opus-5-6` at `xhigh`. More than the least, because this changes how every moved script is written into the page at once: one wrong renaming breaks code that already passed its review.

## 1. Why

It builds step 310, `docs/plan/310-the-scripts-the-move-makes-are-shortened-again.md`: read its top and "What is always true" in `docs/blueprint.md`, and no other step. The owner's word: decision 91.
Read `docs/reference/how-the-move-goes.md` ("The owner's rules for the move", "Which checks, and when"), `docs/reference/notes/the-bridge.md` and `docs/reference/notes/ground-figures.md` (it names this), and the comment "For the step that shortens the made scripts" on pull request 132: a first measure by another worker, of size alone, run in no browser. It is a lead, never a proof.
What is known: `old-studio/engine/build/shrink.py` shortens the inner names of every script, but gives up on a script that holds words it cannot read (a template text, an arrow, `const`, `for ... of`, `...`, an object written short, a label). The bridge's own small `carry` and the bundler write such words into every made script, so all 70 made scripts on `main` go into the page unshortened. `beforeAppKB` (`old-studio/tests/test_split.py`) stands at 6,404.8 KB on `main`; it was 6,227.4 KB before stage 3.

## 2. What the owner will see

- Nothing new in the Studio. On his status page, this step says what the page weighed before the first screen, before and after.
- The limit stands at 6,430 KB again and its check is green.

## 3. What to build

Where it lands (the skill `add-feature` was followed): `apps/bridge/src/` and `tools/bridge.mjs`, which write the made scripts, with their tests; the made scripts and lists they write anew; `old-studio/tools/perf/budgets.json`, the one number. `shrink.py` only if point 2 below says so.

1. **Send your plan in ten lines before you build**, and wait for the coordinator's word: which of the two ways below, why, what it changes, how you prove the page runs the same.
2. **Two ways, choose the surer.** (a) The bridge writes the made scripts in the older words the shortener reads (the bundler's target, and `carry` written the older way), and `shrink.py` is not touched. (b) The shortener learns the newer words. Advice: (a), because `shrink.py` shortens the whole old Studio and a fault there reaches everything; (b) only where (a) cannot be done, each case named. The parts' own sources in `packages/*/src` are not rewritten for it.
3. **Prove it runs the same, not only that it is smaller.** For every made script: the names it gives the bridge are the same before and after (`names.json`, the doors); loaded in a browser, old beside new, it answers the same for the kept questions of each part's tests; strict mode stays (step 302); `node tools/bridge.mjs --check` holds the downloaded files. Open the built page, a downloaded dashboard and a downloaded presentation, and press through them. A browser without the newest words must still open the home (the first move's fault with `Object.hasOwn` is the kind to look for).
4. **A made script that cannot be shortened safely** stays as it is and is named in the pull request with its reason; a smaller gain that is sure is wanted more than the whole.
5. **The number**: `beforeAppKB` stands at 6,600 when you start (raised with the sheet's last cut, decision 91). Put it back to 6,430 in this pull request, and say what `main` measures with your change. If it does not come under 6,430 with all that is merged by then, change nothing of the limit, report the number, and stop there: it is the owner's.
6. **Moves are open and are merged while you build** (the sheet's last cut, 125; Counting, step 41; Formulas, step 45, pull request 132 and a second for the engine). Each adds made scripts. Merge `main` often; after each, `node tools/bridge.mjs --write` makes them anew your way. Whichever merges later joins.
7. **Older checks**: some read a made script by its words and will be behind once it is shortened. Change none. Name each with its exact line in the pull request; your reviewer decides, posts the "Check behind" comment and sends you its lines; then you change exactly those and push once.

## 4. What not to do, and who else is in these files

- Nothing in `packages/*/src`, `old-studio/templates/`, nor in what a person sees. No script loaded later than today, no order of scripts changed.
- No budget other than the one number, and that one never upward.
- Run no long check by hand: not all the unit checks, not the full walk. GitHub runs them on your pull request.
- No step file, no status file, no brief, `CLAUDE.md`, `AGENTS.md`. Add no second repository. Subscribe to no pull request. Push to your branch after each finished piece, with no pull request until it is ready.
- `apps/bridge` and `tools/bridge.mjs` are closed to the workers of the moves; you are the only one in them.

## 5. The checks

`npm run types`; `node --test "apps/bridge/test/*.test.ts"`; `node --test "tools/*.test.mjs"`; `node tools/bridge.mjs --check`; `tests/test_split.py` alone, with its number; `node tools/check-shape.mjs`; `node tools/gate.mjs --ci`. The parts' own tests for each made script you changed.

## 6. The report

To the coordinator, in ten lines at most: the pull request; the way you took; `beforeAppKB` and the whole page before and after; how many made scripts are shortened and which are not, with the reason; how you showed that it runs the same, with counts; every older check that is behind; what was red and what you did; what is unfinished or not checked.
Say in your first line, word for word, whether the app told you at your start "The locks are on".
