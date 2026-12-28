# Status

Rewritten at every step, never added to. What it no longer needs moves to `docs/history/`.
One file a build: a second build has its own, `docs/status-<build>.md`, with these same parts.
It is for agents. The owner reads his own page, which takes "In one line" and "Waiting for the owner" from here (the skill `status-report`).

- The report's link: https://claude.ai/artifact/22nGnXG1HKZp1EWAY2MzG3

## In one line

You agreed with the blueprint on 28 December 2026, and the move has begun. Stage 1, steps 2 to 8: all are done but step 3, which runs the old Studio's checks on the copy. Stage 2, steps 9 to 28, is agreed and starts by itself once stage 1 has closed.

## Which build

The move: the Studio that exists is moved into this project, into three tiers, in TypeScript. Stage 1 of 11, "Before the move", is being built.

## Who coordinates

`session_01R7sWUJM9Pfy2V8BvR8bPLL`, the second coordinator of the move, since 28 December 2026, 07:00 UTC. Model: `claude-fable-5-2`.
It took over from `session_01R7sWUJiS4t6Wjso1Si98Nv`, which has stopped: if the owner writes there, it sends his words on.

## Merged

- Step 1, with the blueprint, the plan and the reference pages: pull request 4.
- Step 2, the old Studio is brought over unchanged: pull request 15, on `main` as `a3da7fe`. Its worker and its reviewer have ended.
- Step 4, every file has its place: pull request 27, on `main` as `9092e39`. `docs/reference/where-every-file-goes.md`, 2,183 rows.
- Step 8, the Madav look is taken in: pull request 36, on `main` as `a75291f`. The theme of 28 December 2026 in `design/house-theme/`, without four pictures of other companies (decision 55). `CLAUDE.md` names the theme and the screens (decision 54).
- Step 7, the bridge to the old shared name (`window.PORTAL`): pull request 34, on `main` as `b45d505`. The carrying in `apps/bridge`, its build side in `tools/bridge.mjs`; the list is `docs/reference/what-goes-through-the-bridge.md`, 512 names.
- Step 6, TypeScript for a page in a browser: pull request 31, on `main` as `d818cd2`. `npm run build`, then `dist/main/index.html`. esbuild 0.28.2.
- Step 5, the guard of the tiers: pull request 16, on `main` as `e265f90`. Its worker and its reviewer have ended.

## Running

- Step 3, the old Studio's checks run here: worker `session_01R7sWUJSLgTNCC2QAsKJSm3`, `claude-opus-5-6` at `high`, branch `claude/step-3-the-old-studio-s-checks-run-here`, pull request 39, ready at 17:20 UTC at `3acb69d`.
  Every check ran on the copy: 214 unit files, 558 blocks of the walk, 523 pressed points. 33 red, each an entry on `docs/reference/the-red-checks.md`: 21 always or by turns, 12 only beside other runs. None comes from the copy.
  Two programs beyond the brief, allowed by the coordinator, each with its test: `tools/old-walk.mjs` (the walk by blocks, 3 h 10 min against 9 h the old way) and `tools/old-red.mjs` (the same list again, about 6.5 hours, or one kind or part alone; known red ones in `tools/old-red-known.json`).
  Reviewer `session_01R7sWUL4nh1xn34wqnaFVCF`, `claude-opus-5-6` at `high`, at 19:12 UTC: two small gaps (`old-red.mjs` counts skipped checks as green; three rows of the table in `the-old-checks.md`), and five more unit files red only under load to write down.
  The reviewer decided: six unit files test only the old rule pages and stay behind (`test_rules`, `test_adr`, `test_handover_lock`, `test_one_step`, `test_older_checks`, `test_points_list`); TE2f is an old fault of the app, the check is right.
  The coordinator decided: three quick checks without a browser go into the gate (`tokens.py --check`, `engine build`, `check-fictional.mjs`), as the step says; the unit checks need a job of their own on GitHub, which becomes a step.
  The same worker mends it in pull request 39 (told 19:14 UTC), then the reviewer looks again.
  Decisions 57 and 58: when it has passed, the coordinator writes every red check as its own step (`node tools/plan.mjs --new`) from that page, one entry a check, and the fault no check is red for (the list of slides jumps to the top), and proposes a place for each:
  when stage 1 closes (red only by timing), at the end of the stage in which its part has moved (a check that is behind moves with the checks, stage 9), or stage 11. The owner sees the sorting before anything is mended. A mend is never inside a moving step.

### When a reviewer says "passes"

1. Look that the pull request's checks are green on its newest commit, and that no other open pull request touches its files.
2. Merge it (squash), and archive the worker's and the reviewer's sessions: the owner asked for it on 28 December 2026, for every worker that completes.
   Then on a coordinator's branch: the step is Done, with what the reviewer tried under "Tried"; it leaves "Running"; its brief is deleted; the report is made anew; the owner's link is updated.
3. Gaps instead: a new worker on a new branch with the same number, and a changed brief (the skill `write-brief`).

## What comes next

- The order of stage 1: step 3 runs. Step 3 is being built (pull request 39 is open, not ready), It is the last step of stage 1. Then: all checks and the full walk by a session that did not build.
- Step 244, a link where the owner sees the Studio (decision 56), is Ready and waits for step 3: when stage 1 has closed, the coordinator makes a new private artifact, the old Studio's way
  (`old-studio/.claude/skills/publish/SKILL.md`: `python3 -m engine artifact`, the example unpacked beside it), writes its link here and into `CLAUDE.md` only on the owner's yes, and has a session that did not make it try it.
  It is renewed after each stage, the same link. The old Studio's own link is another artifact and is not touched.
- **Between stage 1 and stage 2, in this order (decision 59, the owner's words of 28 December 2026). Nothing that runs is stopped for it.**
  1. Stage 1 closes as planned: step 3 merged, the red checks written as steps and their sorting shown to the owner (decisions 57, 58), all checks and the full walk by a session that did not build, the link of step 244.
  2. The rules are updated from the template (the skill `update-rules`). The owner's yes to the change of `AGENTS.md` is given for this: a session is told at its start that its locks are on, and says so if they are not.
  3. Does stage 2 need anything of `DTCKit/DTCKit` that is not in `old-studio/`? If it does, the owner is told before anything goes on.
  4. Handover (the skill `handoff`) to a new coordinator, started with the Madav-Studio repository alone. This session has two (it added `DTCKit/DTCKit` at 07:14 UTC), and then the app does not run the project's own locks.
  5. The new coordinator first tells the owner whether it was told "The locks are on". If it was not, it starts no worker and tells him.
  6. Then it starts stage 2, as agreed. It and its workers add no second repository to their sessions: a brief never asks for one.
- Stage 2, steps 9 to 28, is agreed and Ready (decision 53): it starts by itself once stage 1 has closed, with no word of the owner needed. Its steps are accepted when nothing green turns red (decision 51); nothing is put on a link (decision 52).
  Step 29 waits for step 28: its exact list is written then and read back to the owner.
  To know for step 9's brief: step 7 found that a script kept in parts is cut free of `parts.txt` before it is carried (`how-the-move-goes.md`); step 9 makes those lists one.
  Step 6 is built with esbuild (decision 46): its brief names the exact version.
- Each pull request of a worker is reviewed by a session of its own, tagged `reviewer`, before it merges. The step is Done when the reviewer has tried every line and it stands under "Tried".
- The coordinator's own changes go on a branch `claude/coordinator-<number>`, a new one after each merge: a forced push is not allowed here.
- The memory check is repaired (pull request 21, decision 48): it counts to where this session is compacted, and says when. One compaction is allowed; the handover is at 70% of the round after it, and at once after a second.
  After its first compaction the coordinator tells the owner what `node tools/memory-check.mjs --show` says: he asked for it.
- The papers of a merge go to `main` in one pull request (decision 49). Between merges the status file is kept on the coordinator's own branch.
- The branch `claude/scratch-since-the-reading` (a patch for step 4, never merged) could not be deleted from a session: the owner was told, and may delete it.
- A change of the built page needs `node tools/build-page.mjs --write-marks`; two branches that change it meet in `tools/page-marks.txt`. The check that opens the page in a browser does not run on GitHub's machine.
- This session's worker process was restarted between 08:10 and 10:10 UTC; nothing was lost but two hours.
- A prompt that waits (the tool for selectable prompts) was closed unanswered three times while the owner was away, each with two hours lost: when he is not in the chat, ask at the end of a message.
- The sessions of steps 2, 4, 5, 6, 7 and 8 (workers and reviewers) are archived.
- Decided by the coordinator, for the owner to know: `connectors.json`, `report.json` and their two checks are left behind with the scripts they serve, which decision 22 leaves behind.
- For a step for Later: `tests/test_load.py` reads the link in `report.json` and needs another place for it before that file goes. Two possible older faults in `ingest.js` (lines 2606, 3669) stand in `what-the-reading-found.md`, not tried.
- The briefs: `docs/briefs/`, one a step, written before its worker starts. A worker is a session of its own, tagged `worker`; a reviewer too, tagged `reviewer`.
- The old Studio is `DTCKit/DTCKit`, branch `main`. The owner paused it on 28 December 2026, 06:20 UTC ("Pause everything."). Its newest state then: `0bb31357`, 2,183 files outside `private/`.
  Five pull requests are open and paused there, half done (its numbers 1499 to 1502 and 1504). They are not on its main branch, so they are not in the copy. By decision 13 they are done after the move.
- `private/` is tracked in the old Studio. It is never fetched: the brief of step 2 says how (a clone without that folder).
- `CLAUDE.md` asks the owner at every edit. It names the layout line for `old-studio/` (decision 41), the theme, the screens and the build (decision 54). The guard's and the bridge's commands are not written there.
- At the end of stage 1: all checks and the full walk, by a session that did not build.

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
- For the project template, not for this build: `tools/old-checks.mjs` does not protect `tools/check-tiers.mjs` itself. Its worker advises adding it to the guards there.

- Before step 65, the first of stage 4: may a thing use another thing (the chart's forms and its living blocks use the chart), a tool another tool, a layout another layout?
  The table "The parts, by tier" in `docs/reference/the-project-it-moves-into.md` names none of these, so the guard of step 5 refuses them. Asked with the details of stage 4.
- Before step 218, the first of stage 10: its details were written without a talk with the owner. They are asked before that stage begins.
