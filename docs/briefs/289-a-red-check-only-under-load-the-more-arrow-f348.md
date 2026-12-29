Step 289: A red check only under load: the More arrow beside an empty Target (F348)

- Build: the move. Its status file: `docs/status.md`.
- Coordinator: `session_01R7sWUKtjTrxHvv2aTGpWhh`. You report there, and ask there.
- Branch: `claude/step-289-the-more-arrow-f348`. Pull request: "Step 289: A red check only under load: the More arrow beside an empty Target (F348)".
- Model: `claude-opus-5-6` at `high`. More than the least, because a fault that shows only on a busy computer is found by reasoning about time, and a wrong "it is only the check" would hide a fault of the app.

## 1. Why

It builds step 289, `docs/plan/289-a-red-check-only-under-load-the-more-arrow-f348.md`, which is Ready. Read the top of that step and
"What is always true" in `docs/blueprint.md`, and no other step. Every line of "Good looks like" and "Ifs and buts" is yours to make true.
Read also `docs/reference/the-red-checks.md`, `docs/reference/the-old-checks.md` (with its last part, the guard) and, in `docs/reference/how-the-move-goes.md`, "The commands of the old Studio's checks".

## 2. What the owner will see

- Nothing on a screen. In his status report, step 289 is done, and he reads in plain words which it is: the check is behind, or the Studio counts one click more than once on a busy computer.

## 3. What to find out

Nothing of the app is mended in this step. It lands (the skill `add-feature`) in the papers and, if it is the check, in the lists of known red checks.

What is known: pressed point `F348` in `old-studio/tests/points.json`, "One click on the More arrow beside an empty Target or limit of a chart". Wanted: one click is one step, a held arrow stops the moment the pointer lifts, nothing is written to a chart that was only chosen.
Its own entry says what the app once did: the target counted on by itself without end. In the walkthrough of stage 1 (`main` at `fe26dc0`, all points run in groups side by side) the target became 3 and 4 where 1 and 2 are wanted, in presses a, b, d and e; alone it was right.

1. **See it red again.** Run the point alone (`node tools/points.js F348` in `old-studio/`) several times, then under load as the walkthrough ran it (other points or unit files beside it, or the processor held busy), until you can make it red when you want. Say how often it is red in how many runs, alone and under load.
2. **Find which it is**, by reading the point's steps and the app's code for the arrow (find it from the point: the Target's spinner in the chart's card), and by watching what happens in a browser under load:
   does the app step twice for one click (a held-arrow timer that starts before the pointer's lift is seen, a click counted on both down and up), or does the check press twice or read too early?
   Prove it: a small script of your own, not committed to `old-studio/`, that shows the app stepping twice for one true click under a slowed page, or shows that it never does and the check's own presses overlap.
3. **If it is the check**: it goes on `docs/reference/the-red-checks.md` and in `tools/old-red-known.json` as red only beside others, with its reason, as the others of its kind stand there. The check itself is not changed.
   The guard will name the line added to `tools/old-red-known.json`: that is right, say so in your report, and the reviewer decides.
4. **If it is the app**: mend nothing. Write in the pull request and in your report, in plain words: what a person does, what happens, on which kind of computer, how to see it in two minutes, the file and lines, and what a mend would have to change. Put the same on `docs/reference/the-red-checks.md` under the point, marked as a fault of the app that is not mended. The coordinator makes it a step and reads it back to the owner.
5. **If you cannot tell after about two hours**: stop, and report what you saw and what you ruled out. That is a result.

## 4. What not to do, and who else is in these files

- Nothing in `old-studio/` is changed: no script, no check, no list of points. No older check is changed, removed or skipped.
- Do not edit `CLAUDE.md`, `AGENTS.md`, the status file, the status report, `docs/history/` or the plan. Do not edit the guards (`tools/old-checks.mjs`, `tools/old-studio-checks.mjs` and its list, `tools/check-shape.mjs`).
- Add no second repository to your session.
- Step 284 (pull request 62) changes `tools/old-red.mjs`, `tools/old-walk.mjs`, `docs/reference/how-the-move-goes.md` and `docs/reference/the-old-checks.md`; it may touch `docs/reference/the-red-checks.md` too. Add your lines on that page under the point alone and touch no other line. Step 10 (pull request 72) is in the editing screen's files: you read there, you change nothing.
- The other three checks of the walkthrough (block 17044, points F631 and V4) are steps 288, 290 and 291: not yours. If you see by the way that one of them has the same cause, say so in one line.

## 5. The checks

- The runs of part 3.1, with their counts, in the pull request.
- If a file changed: `npm run types`, `node --test "tools/*.test.mjs"`, `node tools/check-shape.mjs`, `node tools/gate.mjs --ci`. If only the pull request's words carry the finding, open it with the page `docs/reference/the-red-checks.md` changed all the same, so that there is something to review and merge.

No full run of the unit checks and no walk.

## 6. The report

To the coordinator's session, in ten lines at most: which it is and how sure, how to see it, the counts of the runs, what changed in which file, what the guard names, and what you could not find out.
Say in your first line, word for word, whether the app told you at your start "The locks are on".
