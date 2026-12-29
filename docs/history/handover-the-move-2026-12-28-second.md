Handed over by `session_01R7sWUJM9Pfy2V8BvR8bPLL`, the second coordinator of the move, on 28 December 2026, at the close of stage 1.
What follows is the status file as it stood before that handover, word for word.

---

# Status

Rewritten at every step, never added to. What it no longer needs moves to `docs/history/`.
One file a build: a second build has its own, `docs/status-<build>.md`, with these same parts.
It is for agents. The owner reads his own page, which takes "In one line" and "Waiting for the owner" from here (the skill `status-report`).

- The report's link: https://claude.ai/artifact/22nGnXG1HKZp1EWAY2MzG3
- The Studio's link, where the owner sees the product (step 244): https://claude.ai/artifact/ALnimdxuPuTZs278jcpFXE (slug `4ba58e3d-50de-4c49-af52-592a7e00b159`, version `1798493073-90f1` of 28 December 2026: the Studio built from the copy, stage 1).

## In one line

You agreed with the blueprint on 28 December 2026, and the move has begun. Every step of stage 1, steps 2 to 8, is built and merged. A session that did not build now runs all checks and the full walk, about six and a half hours. Then stage 2, steps 9 to 28, starts.

## Which build

The move: the Studio that exists is moved into this project, into three tiers, in TypeScript. Stage 1 of 11, "Before the move", is being built.

## Who coordinates

`session_01R7sWUJM9Pfy2V8BvR8bPLL`, the second coordinator of the move, since 28 December 2026, 07:00 UTC. Model: `claude-fable-5-2`.
It took over from `session_01R7sWUJiS4t6Wjso1Si98Nv`, which has stopped: if the owner writes there, it sends his words on.

## Merged

- Step 1, with the blueprint, the plan and the reference pages: pull request 4.
- Step 2, the old Studio is brought over unchanged: pull request 15, on `main` as `a3da7fe`. Its worker and its reviewer have ended.
- Step 4, every file has its place: pull request 27, on `main` as `9092e39`. `docs/reference/where-every-file-goes.md`, 2,183 rows.
- Step 265, a red check mended (the pressed point F516): pull request 48, on `main` as `3e78381`. 37 red checks are left on the page.
- Step 3, the old Studio's checks run here: pull request 39, on `main` as `fe26dc0`. 38 red checks on `docs/reference/the-red-checks.md`; `tools/old-walk.mjs`, `tools/old-red.mjs` with `tools/old-red-known.json`; three quick old checks in the gate.
- Step 8, the Madav look is taken in: pull request 36, on `main` as `a75291f`. The theme of 28 December 2026 in `design/house-theme/`, without four pictures of other companies (decision 55). `CLAUDE.md` names the theme and the screens (decision 54).
- Step 7, the bridge to the old shared name (`window.PORTAL`): pull request 34, on `main` as `b45d505`. The carrying in `apps/bridge`, its build side in `tools/bridge.mjs`; the list is `docs/reference/what-goes-through-the-bridge.md`, 512 names.
- Step 6, TypeScript for a page in a browser: pull request 31, on `main` as `d818cd2`. `npm run build`, then `dist/main/index.html`. esbuild 0.28.2.
- Step 5, the guard of the tiers: pull request 16, on `main` as `e265f90`. Its worker and its reviewer have ended.

## Running

- The close of stage 1: walkthrough `session_01R7sWUM7cdZ3fNRXMnogQqf`, started 19:50 UTC, `claude-opus-5-6` at `medium`. It runs this project's checks and `node tools/old-red.mjs` whole, about six and a half hours, on a fresh copy, and reports to the coordinator. It changes nothing.
- Step 245, a red check (the block of the walk at line 827): worker `session_01R7sWUJJ2NSdjMVpk6KHLQf`, started 20:23 UTC, `claude-opus-5-6` at `medium`, branch `claude/step-245-a-red-check-the-page-s-kpis`. No pull request yet.
  It may change that one check inside `old-studio/`, and nothing of the app. It meets the other mend of a check in `tools/old-red-known.json`, `the-red-checks.md` and `the-copy.md`.
- Step 244, a link where the owner sees the Studio: made by the coordinator at 21:24 UTC (the link is at the top of this file). It is Done when somebody who did not make it has tried it: the owner was given the link and asked to open it.
  For `CLAUDE.md`, on the owner's yes alone: "The link where the owner tries the app" is this link.

### When a reviewer says "passes"

1. Look that the pull request's checks are green on its newest commit, and that no other open pull request touches its files.
2. Merge it (squash), and archive the worker's and the reviewer's sessions: the owner asked for it on 28 December 2026, for every worker that completes.
   Then on a coordinator's branch: the step is Done, with what the reviewer tried under "Tried"; it leaves "Running"; its brief is deleted; the report is made anew; the owner's link is updated.
3. Gaps instead: a new worker on a new branch with the same number, and a changed brief (the skill `write-brief`).

## What comes next

- Steps 245 to 284 are placed as the owner agreed (decision 60). Steps 245 and 265 are Ready and are mended now, at the close of stage 1, each by a worker; their briefs are written. Step 284 is Ready in stage 2. The others are Wish, and are read back when their stage comes.
- Stage 1: all its steps are merged. It closes when the walkthrough above reports that nothing is red that is not on the page of red checks. A fault it finds is mended first (decision 38).
- Step 244's link is renewed after each stage that has closed, the same artifact: `python3 -m engine build` and `python3 -m engine artifact` in `old-studio/`,
  then the files `index.html` (from `.artifacts/dtc-portal.html`), `example/brenvo.json.gz` (unpacked first: an artifact refuses gz bytes) and `example/brenvo.v`,
  with the abilities of `old-studio/portal.config.json` declared after it. What the two commands write in `old-studio/` is not committed. The old Studio's own link is another artifact and is never touched.
- The coordinator speeds up where the stability of the solution is not at risk, without asking (decision 63).
- The repository is public since 28 December 2026 (decision 64), so GitHub's machines are free. Step 284, the first of stage 2 to start, puts the old Studio's unit checks on them for every pull request, and the full walk for the end of a stage. Its brief is written.
  Each kind of check is run where it is faster and as sure, GitHub's machines or a session (decision 65): step 284 measures both. Not everything goes to GitHub. The table is `docs/reference/how-the-move-goes.md`, "Where each check runs": every coordinator follows it.
  **Owed to the owner, asked on 28 December 2026: the comparison "before GitHub and with GitHub", for his knowledge.** When step 284 is merged, the coordinator tells him the measured times side by side, kind by kind
  (the unit checks for one step: 50 to 75 minutes in a session before; the full walk: 6.5 hours in one session, about 2 in three), what was gained, and which kind stays in sessions.
  It also writes them as a page he can read, `docs/pages/checks-on-github.md` (the skill `status-report`, a Comparison). Not done until he has it.
  Until step 284 is Done, the full walk is run by three sessions (decision 61). The owner set on 28 December 2026: pull requests by collaborators only, merged branches deleted by GitHub, squash merging alone,
  and a ruleset "Protect main" (a pull request with the check `checks` green, no forced push, no deletion, approvals at zero).
  Advised and not known to be set: approval for workflows of outside contributors (Settings, Actions, General).
- From stage 2 on, the full walk is split over three sessions side by side (decision 61): the walk's blocks in two halves, and the points, unit checks and programs. The counts are added up against 558 blocks, 523 points and 214 unit files, less what a mend took off.
  The full walk is left out when the built Studio is the same byte for byte as when every check last ran (decision 62). The next stage never starts while a walk runs: the owner did not want that. Both rules stand in `docs/reference/how-the-move-goes.md`, for every coordinator.
- The newest session records show the plan's seven-day limit with a warning. If it is reached, sessions stop until it resets: fewer side by side then.
- **Between stage 1 and stage 2, in this order (decision 59, the owner's words of 28 December 2026). Nothing that runs is stopped for it.**
  1. Stage 1 closes as planned: step 3 merged, the red checks written as steps and their sorting shown to the owner (decisions 57, 58), all checks and the full walk by a session that did not build, the link of step 244.
  2. Done on 28 December 2026, while the walk ran (the owner's yes): the rules are updated from the template at `f227ac7`.
     `AGENTS.md` has one new line under "Everyone" ("The locks are on") and two lines joined; `.claude/settings.json` tells a session and a subagent at their start that the locks are on; `tools/locks-on.test.mjs` is new.
     `tools/gate.mjs` and `tools/setup.mjs` keep the project's lines; the template did not change them.
  3. Checked on 28 December 2026: stage 2 needs nothing of `DTCKit/DTCKit` that is not in `old-studio/`. The copy lacks only `private/`; the old builder does not read it, and every check of step 3 ran without it.
     The old Studio's main branch is still at `0bb31357`, the state of the copy. Its five paused pull requests are not needed for stage 2 (decision 13). The owner was told.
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
- `node tools/old-checks.mjs` names an older line that is changed or removed, not one that is only added: a reviewer reads the added lines of a changed check.
- A change of the built page needs `node tools/build-page.mjs --write-marks`; two branches that change it meet in `tools/page-marks.txt`. The check that opens the page in a browser does not run on GitHub's machine.
- This session's worker process was restarted between 08:10 and 10:10 UTC; nothing was lost but two hours.
- A prompt that waits (the tool for selectable prompts) was closed unanswered three times while the owner was away, each with two hours lost: when he is not in the chat, ask at the end of a message.
- The sessions of steps 2 to 8 (workers and reviewers) are archived.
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

Moved here from the status file on 29 December 2026 by `session_01R7sWUKtjTrxHvv2aTGpWhh`, word for word, under "Questions waiting for their step":

- For a step for Later: `tests/test_load.py` reads the link in `report.json` and needs another place for it before that file goes. Two possible older faults in `ingest.js` (lines 2606, 3669) stand in `what-the-reading-found.md`, not tried.

Moved here on 29 December 2026 by `session_01R7sWUKtjTrxHvv2aTGpWhh`, word for word, from "What comes next" (step 285 now names an added line in the old Studio's checks):

- `node tools/old-checks.mjs` names an older line that is changed or removed, not one that is only added: a reviewer reads the added lines of a changed check.

Moved here on 29 December 2026 by `session_01R7sWUKtjTrxHvv2aTGpWhh`, word for word, from "Questions waiting for their step". They still wait for their steps:

- For the briefs of steps 48 and 216: in the copy, the left-behind stretch of `ingest.js` is lines 1039-1513 and 1594-1683. A step names lines as read on 27 December; `where-every-file-goes.md` has the copy's lines.
- For the step that takes the old page builder away: `old-studio/themes/house.json` stays behind (decision 50), and `engine/theme.py` reads it until then.

Moved here on 29 December 2026 by `session_01R7sWUKtjTrxHvv2aTGpWhh`, word for word (it stands in the briefs and on `how-the-move-goes.md`):

- A change of the built page needs `node tools/build-page.mjs --write-marks`; two branches that change it meet in `tools/page-marks.txt`.
