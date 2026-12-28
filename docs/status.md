# Status

Rewritten at every step, never added to. What it no longer needs moves to `docs/history/`.
One file a build: a second build has its own, `docs/status-<build>.md`, with these same parts.
It is for agents. The owner reads his own page, which takes "In one line" and "Waiting for the owner" from here (the skill `status-report`).

- The report's link: https://claude.ai/artifact/22nGnXG1HKZp1EWAY2MzG3

## In one line

You agreed with the blueprint on 28 December 2026, and the move has begun. Stage 1 is being built: steps 2 to 8. Steps 2 and 5 are done: the copy of the old Studio and the guard of the tiers. Steps 3 and 4 are being built. You chose esbuild for step 6.

## Which build

The move: the Studio that exists is moved into this project, into three tiers, in TypeScript. Stage 1 of 11, "Before the move", is being built.

## Who coordinates

`session_01R7sWUJM9Pfy2V8BvR8bPLL`, the second coordinator of the move, since 28 December 2026, 07:00 UTC. Model: `claude-fable-5-2`.
It took over from `session_01R7sWUJiS4t6Wjso1Si98Nv`, which has stopped: if the owner writes there, it sends his words on.

## Merged

- Step 1, with the blueprint, the plan and the reference pages: pull request 4.
- Step 2, the old Studio is brought over unchanged: pull request 15, on `main` as `a3da7fe`. Its worker and its reviewer have ended.
- Step 5, the guard of the tiers: pull request 16, on `main` as `e265f90`. Its worker and its reviewer have ended.

## Running

- Step 3, the old Studio's checks run here: worker `session_01R7sWUJSLgTNCC2QAsKJSm3`, started 07:03 UTC, `claude-opus-5-6` at `high`, branch `claude/step-3-the-old-studio-s-checks-run-here`. No pull request yet.
  Its reviewer also decides on each check that tests the old project's rule pages and not the app: does it stay behind?
- Step 4, every file has its place: worker `session_01R7sWUKRZLNnArDQBsxHey2`, started 07:11 UTC, `claude-fable-5-2` at `medium`, branch `claude/step-4-every-file-has-its-place`, pull request 27, ready at 07:24 UTC: 2,183 rows, its checks pass.
  In review since 07:25 UTC: reviewer `session_01R7sWUKhNLfxatDWTqdx7U9`, `claude-fable-5-2` at `medium`. The seven rows are changed (decision 50).
  The review found three small gaps at `6457704` (07:28 UTC), all in rows outside the app; the same worker mends them in pull request 27 (told 07:29 UTC), then the reviewer looks again:
  "Read by" names readers that do not read the file (a loose word match), and 11 test-file rows name none; `connectors.json`, `report.json` and their two checks cite decision 22, which does not name them; one sentence of `the-copy.md` is true of 39 of 85 files.
  Decided by the coordinator, for the owner to know: those four files are left behind with the scripts they serve (`engine/pull.py`, `engine/report.py`, which decision 22 leaves behind), written as "placed in step 4".
  It asked ten places at 07:16 UTC (the eight, the new `madav/`, the old project's own papers). The owner answered them all (decision 47), and the worker was told at 07:20 UTC.
  It has `docs/materials/changed-since-the-reading.md`, and the patch of `templates/` and `engine/` on the branch `claude/scratch-since-the-reading`: never merged, deleted when step 4 merges.
  The old Studio, `DTCKit/DTCKit`, is added to the coordinator's session to read. Names and those two folders alone were fetched.

### When a reviewer says "passes"

1. Look that the pull request's checks are green on its newest commit, and that no other open pull request touches its files.
2. Merge it (squash), and archive the worker's and the reviewer's sessions: the owner asked for it on 28 December 2026, for every worker that completes.
   Then on a coordinator's branch: the step is Done, with what the reviewer tried under "Tried"; it leaves "Running"; its brief is deleted; the report is made anew; the owner's link is updated.
3. Gaps instead: a new worker on a new branch with the same number, and a changed brief (the skill `write-brief`).

## What comes next

- The order of stage 1: steps 3 and 4 run, two workers at once. Then steps 6 and 8, each as soon as a worker is free, with a brief written first.
  Step 6 is built with esbuild (decision 46): its brief names the exact version.
  Step 8: its worker adds the repository `madavai/madav-house-theme` to read, and runs the skill `update-theme`. It reports the theme's date; the coordinator writes "The House theme" and "Screens" into `CLAUDE.md`. `old-studio/` is no screen for that check.
- Each pull request of a worker is reviewed by a session of its own, tagged `reviewer`, before it merges. The step is Done when the reviewer has tried every line and it stands under "Tried".
- The coordinator's own changes go on a branch `claude/coordinator-<number>`, a new one after each merge: a forced push is not allowed here.
- The memory check is repaired (pull request 21, decision 48): it counts to where this session is compacted, and says when. One compaction is allowed; the handover is at 70% of the round after it, and at once after a second.
  After its first compaction the coordinator tells the owner what `node tools/memory-check.mjs --show` says: he asked for it.
- The papers of a merge go to `main` in one pull request (decision 49). Between merges the status file is kept on the coordinator's own branch.
- The sessions of steps 2 and 5 (two workers, two reviewers) are archived.
- The briefs: `docs/briefs/`, one a step, written before its worker starts. A worker is a session of its own, tagged `worker`; a reviewer too, tagged `reviewer`.
- The old Studio is `DTCKit/DTCKit`, branch `main`. The owner paused it on 28 December 2026, 06:20 UTC ("Pause everything."). Its newest state then: `0bb31357`, 2,183 files outside `private/`.
  Five pull requests are open and paused there, half done (its numbers 1499 to 1502 and 1504). They are not on its main branch, so they are not in the copy. By decision 13 they are done after the move.
- `private/` is tracked in the old Studio. It is never fetched: the brief of step 2 says how (a clone without that folder).
- `CLAUDE.md` asks the owner at every edit. The layout line for `old-studio/` is written (decision 41). For step 8 the worker reports the theme's date, and the coordinator writes the two settings.
- At the end of stage 1: all checks and the full walk, by a session that did not build. Before stage 2 begins, its details are asked and read back to the owner.

## The short list of the handover

Handed over by `session_01R7sWUJiS4t6Wjso1Si98Nv`. What this page held before: `docs/history/handover-the-move-2026-12-28.md`.
It hands over at 66% of the memory check's count, with two reviews running: what is left of its count could not carry a merge.

### Decided for the owner since the last handover

- Step 2 took the copy from the old Studio's main branch as it stood when he paused it (`0bb31357`). The five paused pull requests there are left out (decision 13). He was told, and has not answered.
- Step 5: the guard holds the table "The parts, by tier" exactly as it is written. What the table does not name is refused until he decides (the question before step 65 below).
- The models: step 2 on `claude-opus-5-6` at `medium`, step 5 at `high`; the reviewers the same as their step (decision 42).
- His page has a new link, at the top of this file: the old one could not be reached from this account. He was told.

### Faults found since the last handover

None in the product. In the tools: the memory check counted wrongly. It is repaired on `main` (pull request 21).

### What the second coordinator found missing

- The review of step 2 had ended with "passes" before the handover merged; the page said "in review". Its report for "Tried" stood nowhere: the reviewer has sent it again.
- The review of step 5 ended with one gap after the handover. It stands under "Running".
- The first coordinator has no reminder set, and the owner has answered nothing since "Start building".

### For the next coordinator

- Read little. The blueprint, stage 1, the tools and the notices of the pull requests took 265,000 tokens here in 35 minutes. This file, the skill of the moment and the step being briefed are enough.
- Every notice of a pull request this session opens costs about 1,200 tokens. Read a worker's pull request with one call, never its whole diff.
- The owner hears from the coordinator only for a decision that is his, and when a step is merged (28 December 2026). No other details.
- If the owner writes in the first coordinator's chat, it sends his words on. It did so for decision 46.

## Waiting for the owner

None.

## Questions waiting for their step

- For the brief of step 4: since the reading (`1b653ab0`), 39 files in `templates/` and `engine/` of the old Studio changed and one is new (`templates/views/lib/widgets/apiece.js`).
  New too: `madav/` (5 files) and `madav.product.json`. No page of the plan or the reference names them: they are read and given their place in step 4.
  Its reviewer adds: `docs/reference/the-copy.md` names only `madav/` and `madav.product.json` as new outside those two folders. More is new, among it 13 files in `tools/`, 14 in `tests/` and `site/madav-connector.js`. The command on that page lists them all.
- For the brief of the step that builds the shell: the guard of step 5 refuses a name put together as it runs in `apps/` too.
- For the brief of step 8: the old copy of the theme's values, `old-studio/themes/house.json`, stays behind (decision 50), and `engine/theme.py` reads it until the page builder is replaced.
- For the briefs of steps 48 and 216: in the copy, the left-behind stretch of `ingest.js` is lines 1039-1513 and 1594-1683. A step names lines as read on 27 December; `where-every-file-goes.md` has the copy's lines.
- For the brief of step 6: no short names for parts in `tsconfig.json` or in the tool that builds the page. The guard of step 5 does not see through them.
- For the owner, after step 5 merges: one line for `CLAUDE.md`, under "Commands", proposed by its worker: "The guard of the tiers: `node tools/check-tiers.mjs` (the gate runs it too)".
- For the project template, not for this build: `tools/old-checks.mjs` does not protect `tools/check-tiers.mjs` itself. Its worker advises adding it to the guards there.

- Before step 65, the first of stage 4: may a thing use another thing (the chart's forms and its living blocks use the chart), a tool another tool, a layout another layout?
  The table "The parts, by tier" in `docs/reference/the-project-it-moves-into.md` names none of these, so the guard of step 5 refuses them. Asked with the details of stage 4.
- Before step 218, the first of stage 10: its details were written without a talk with the owner. They are asked before that stage begins.
