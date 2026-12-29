Step 294: A red check now and then: the block FX23

- Build: the move. Its status file: `docs/status.md`.
- Coordinator: `session_01R7sWUJKD4cro9jt2mD1big`. You report there, and ask there.
- Branch: `claude/step-294-a-red-check-now-and-then-the-block-fx23`. Pull request: "Step 294: A red check now and then: the block FX23".
- Model: `claude-opus-5-6` at `xhigh`. More than the least, because a check that is red by turns is hard to pin down, and every stage's full walk waits for it (decision 80).

## 1. Why

It builds step 294, `docs/plan/294-a-red-check-now-and-then-the-block-fx23.md`. Read the top of that step and "What is always true" in `docs/blueprint.md`, and no other step.
Read first "The owner's rules for the move" in `docs/reference/how-the-move-goes.md` and "Project rules" in `CLAUDE.md`: stability comes first. Read `docs/reference/the-red-checks.md` for how a red check is found out and written down, and "The commands of the old Studio's checks" on the move's page.
The owner's rule: a stage closes only on a full walk that passes. This block was red in 4 of the last 9 full walks on GitHub, among them both walks at the end of stage 2 (runs 52468849575 and 52473800011), while the built Studio was the same, byte for byte, as in four green walks before. So the move did not cause it.

## 2. What the owner will see

- A full walk no longer ends "did not pass" for this block.
- Nothing else on a screen changes, unless the app itself is wrong: then tiles on a dashboard close up rightly every time, as they do most times today.

## 3. What to build

The block: "FX23: on a dashboard the tiles close up by themselves" among the blocks on the app page (line 41164 of the walk on 29 December 2026; find it by its first line). The two lines that were red both times: "FX23: a tile pasted takes the first hole it fits (1440)" and "FX23: a table added from the insert bar stands in the first free place, the others closed up (1440)".
In both walks the pasted tile stood at `[5,1,4,6]` and the others as `aa [7,12,4,5], bb [7,7,6,5], cc [1,7,6,5], dd [9,1,3,6], ee [1,1,4,5], ff [1,12,6,5]`. Read the two runs' logs on GitHub for the whole lines.

1. **Find out which it is, with proof**: the check is behind (it looks too early, or expects a place that depends on timing or on the machine's width), or the app is wrong (a race in pasting, placing or closing up: `views/lib/widgets/places.js`, `hand.js`, `dmove.js`, `tilecopy.js` and the workbench that calls them).
   Make it red on purpose, many times: the block alone, the block beside others, under load, on a slower machine setting. Say how often it is red in each, and what differs between a red run and a green one (the order of events, a frame, a timer, a size).
2. **Tell the coordinator before you mend anything**: which it is, the proof, and the mend you advise, the smallest that is sure, with its risk. Wait for the answer. Carry on meanwhile only with proof.
3. **If the check is behind**: you do not change it. Name the exact lines it would need and what it still holds afterwards; your reviewer decides, the coordinator writes the "Check behind" line, then you change exactly that.
   It must still turn red when a pasted tile takes a wrong place: show it with a fault planted in the app's placing.
4. **If the app is wrong**: the mend is as small as it can be, in the file where the cause lives, with a check that fails without it. It changes what runs: say exactly which built files differ from `main`'s, and run the checks of point 5 on it.
5. **If it cannot be settled in this step**: it is written on `docs/reference/the-red-checks.md` and in `tools/old-red-known.json` with its reason and everything you found, as the step allows. Say so plainly; that is the weakest end, and the coordinator decides on it.
6. `docs/reference/the-red-checks.md` gets its entry either way: what it was, how it was found, what was done.

## 4. What not to do, and who else is in these files

- Nothing a person sees changes but what point 4 mends. No other block, check or file of the app is touched.
- No older check is changed, removed or skipped by you alone (point 3).
- Do not edit `CLAUDE.md`, `AGENTS.md`, the status file, the status report, `docs/history/` or `docs/plan/`, nor the guards (`tools/check-shape.mjs`, `tools/check-tiers.mjs`, `tools/old-checks.mjs`, `tools/old-studio-checks.mjs`, `tools/plan.mjs`, `tools/memory-check.mjs`).
- Add no second repository to your session.
- Two moves are in review beside you (pull requests 95 and 96, `packages/ground-words` and `packages/ground-counting`); they touch `blocks.js` and `dive.js` among the old scripts, and none of the files named in point 1. Nothing is merged before your step and the walk after it.
- Never the full walk in a session: the coordinator starts it on GitHub when your step is merged. You run this block and those near it (`node tools/old-walk.mjs --only "<words>"`), as often as the proof needs.
  Your session cannot rest with changes that are not pushed: keep what waits for a decision outside the project's folder, commit when all is decided, and push once.

## 5. The checks

On your last commit, with their counts in the pull request:

- `npm run types`, `node --test "tools/*.test.mjs"`, `node tools/check-shape.mjs`, `node tools/gate.mjs --ci`, `node tools/build-page.mjs`, `node tools/bridge.mjs --check`; in `old-studio/`: `python3 -m engine build`, `python3 -m engine.scripts --check`, `python3 -m engine.doors`.
- The block FX23: at least 40 runs after the mend, alone and beside others and under load, none red; and the same count before the mend, with how many were red.
- The blocks of the walk and the pressed points near it (a dashboard's tiles moved, pasted, added, removed, resized; Undo after each), and the check programs that read the files you touched: each run, each with `main`'s result.
- Where the app changed: in a browser beside `main`'s build, a dashboard with tiles pasted, added from the insert bar, moved and removed: the same places as `main` in every case where `main` is right.

## 6. The report

To the coordinator's session, in ten lines at most: first the finding of point 2, as soon as you have it. At the end: the pull request, which it was, the mend, how often it was red before and after, which built files differ, the checks with their counts, what is not settled or not checked.
Say in your first line, word for word, whether the app told you at your start "The locks are on". Report "built" as soon as the pull request is ready: your reviewer starts then.
