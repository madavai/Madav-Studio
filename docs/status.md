# Status

Rewritten at every step, never added to. What it no longer needs moves to `docs/history/`.
One file a build: a second build has its own, `docs/status-<build>.md`, with these same parts.
It is for agents. The owner reads his own page, which takes "In one line" and "Waiting for the owner" from here (the skill `status-report`).

- The report's link: https://claude.ai/artifact/22nGnXG1HKZp1EWAY2MzG3 (slug `0858c84a-68d0-4f09-8815-00a196a638bc`)
- The Studio's link, where the owner sees the product (step 244): https://claude.ai/artifact/ALnimdxuPuTZs278jcpFXE
  (slug `4ba58e3d-50de-4c49-af52-592a7e00b159`, version `1798493073-90f1` of 28 December 2026: the Studio built from the copy, stage 1).

## In one line

Stage 1 is closed: the old Studio is in the new project, unchanged and proven, and everything is ready to change its inside safely. Stage 2, the knots are opened, has started: step 9, the lists of files become one, and step 284, the old checks on GitHub's machines, are being built side by side.

## Which build

The move: the Studio that exists is moved into this project, into three tiers, in TypeScript. Stage 2 of 11, "The knots are opened", is being built.

## Who coordinates

`session_01R7sWUKtjTrxHvv2aTGpWhh`, the third coordinator of the move, since 28 December 2026, 22:38 UTC. Model: `claude-fable-5-2`.
It was told "The locks are on" at its start. Its session has the Madav-Studio repository alone, and never adds a second.
The second, `session_01R7sWUJM9Pfy2V8BvR8bPLL`, has stopped: it starts, merges and writes nothing. If the owner writes there, it sends his words on.

## Merged

- Stage 1, "Before the move": steps 1 to 8, 245 and 265, pull requests 4, 15, 39, 27, 16, 31, 34, 36, 54 and 48. What each built and what its reviewer tried stands on its step in `docs/plan/`.
- What stage 1 left for every later step:
  - `old-studio/`: the copy, 2,183 files, the old Studio's state `0bb31357`. Two of its checks were mended since (steps 245 and 265); nothing of the app.
  - `docs/reference/where-every-file-goes.md`: a row a file, with the part it goes to. A step that moves something marks its own rows.
  - `docs/reference/the-red-checks.md` and `tools/old-red-known.json`: the 36 checks that are red, each a step of its own (steps 246 to 282). `node tools/old-red.mjs` gives the list again; `node tools/old-walk.mjs` runs the walk by blocks.
  - `tools/check-tiers.mjs` (the guard of the tiers), `tools/build-page.mjs` (`npm run build`, esbuild 0.28.2), `apps/bridge` with `tools/bridge.mjs` (the bridge to `window.PORTAL`, 512 names), `design/house-theme/` (the theme of 28 December 2026).
  - `docs/reference/how-the-move-goes.md`: how one part moves, which checks run when and where, and what a moving step has to know.

- Step 244, a link where the owner sees the Studio: approved by the owner, "Madav Studio link looks good". The link is at the top of this file and, on his yes, in `CLAUDE.md`.
- Stage 1 closed on 28 December 2026 without waiting for a full walk (decision 62). The two marks compared: the old Studio's built page, `old-studio/site`, is tree `08c3473100d5` on `main` at `fe26dc0`, where every check ran on it in step 3, and the same on `main` after step 245;
  `old-studio/templates` (`d61207fdab6b`) and `old-studio/engine` (`2f33b36214a6`) are the same too. Since then only two checks changed (`old-studio/tests/points.json`, `old-studio/tools/check-served.js`), each proven by its own step.

## Running

- The walkthrough `session_01R7sWUM7cdZ3fNRXMnogQqf`, started 28 December 2026, 19:50 UTC, `claude-opus-5-6` at `medium`: `node tools/old-red.mjs` whole on `main` as it was then, about six and a half hours.
  Nothing waits for it (decision 62). It reports to the third coordinator (told 22:38 UTC). Its copy is `fe26dc0`, older than the two checks mended since: those two may be red there.
  At 00:06 UTC of 29 December: block 488 of 559, and the blocks 25562, 37466 and 37680 seen red, not yet said whether known.
  Silent for 30 minutes: ask it, and look that its run is alive. A red check it finds that is not on the page becomes a new one in the plan; a fault of `tools/old-red.mjs` itself goes to whoever puts the checks on GitHub's machines.
- Step 9, the lists of files become one: the worker `session_01R7sWUMEhnHPo4shF5z5S37`, started 28 December 2026, 22:44 UTC, `claude-opus-5-6` at `high`,
  on the branch `claude/step-9-the-lists-of-files-become-one`. It was told "The locks are on". Its brief: `docs/briefs/009-the-lists-of-files-become-one.md`.
  Built: pull request 63, head `bdf673b`, reported 23:18 UTC. The one list is `old-studio/templates/scripts.json`; `old-studio/engine/scripts.py` makes the other lists from it.
  Its reviewer: `session_01R7sWUK42Xcf6vU8BMuWZsF`, `claude-opus-5-6` at `high`, was told "The locks are on". At 00:08 UTC of 29 December it said "gaps", at `bdf673b`:
  `tests.test_sendto` is red because the one list is a `.json` in `templates/` that names `shell/mine.js`; the list moves to `old-studio/engine/`. And "three stylesheets" are four.
  The worker was told at 00:09 UTC and mends it in pull request 63; then the reviewer looks again. All else passed: the built page is the same, 206 of 208 unit files green, 15 check programs, 4 walk blocks.
  Decided for its brief: the five `parts.txt` stay as files, written by a program from the one list, because about fifty older checks open them by their path. The owner is told with the merge.

- Step 284, the old Studio's unit checks run on GitHub's machine: the worker `session_01R7sWUKqZxsRVuAviAcv8xV`, started 28 December 2026, 22:45 UTC, `claude-opus-5-6` at `high`,
  on the branch `claude/step-284-the-old-studio-s-checks-on-github`. It was told "The locks are on". Draft pull request 62.
  At 23:38 UTC: both workflows run; first times about 15 minutes for the units (8 machines) and over 30 for the walk (20 machines), not balanced. GitHub drew words at other widths: it tests a session's font settings. Its brief: `docs/briefs/284-the-old-studio-s-unit-checks-run-on-github-s-machi.md`.

### When a reviewer says "passes"

1. Look that the pull request's checks are green on its newest commit, and that no other open pull request touches its files.
2. Merge it (squash), and archive the worker's and the reviewer's sessions: the owner asked for it on 28 December 2026, for every worker that completes.
   Then, in one pull request (decision 49): the step is Done, with what the reviewer tried under "Tried"; it leaves "Running"; its brief is deleted; the report is made anew; the owner's link is updated.
3. Gaps instead: the same worker mends them in the same pull request while it is not merged, then the reviewer looks again. A step that was merged and goes back gets a new worker and a new branch (the skill `write-brief`).

## What comes next

- **Then stage 2 starts, with no further word of the owner (decision 53).** `node tools/plan.mjs --next` gives the order. Two workers at once (`CLAUDE.md`).
  - The lock starts steps in the order of their numbers. So: write the brief of step 9 (the lists of files become one), start its worker, bring "Building" to `main`, and then start step 284 beside it. Its brief is written: the coordinator's session goes into it first.
    Step 284 puts the old Studio's unit checks on GitHub's machines for every pull request, and the full walk there for the end of a stage.
  - The doors, steps 10 to 28, wait for step 9 (written on them by the second coordinator): step 9 changes how the five scripts are joined, and the doors change those same scripts. Their briefs are not written.
    To know for step 9's brief: a script kept in parts is cut free of `parts.txt` before it is carried (`how-the-move-goes.md`); step 9 makes those lists one.
  - Step 29 waits for step 28: its exact list is written then and read back to the owner before it is built.
  - A step of stage 2 is accepted when nothing green turns red (decision 51). Nothing of stage 2 is put on a link by itself (decision 52); the Studio's link is renewed when the stage has closed (decision 56).
- **Owed to the owner: the comparison "before GitHub and with GitHub", for his knowledge.** When step 284 is merged, the coordinator tells him the measured times side by side, kind by kind
  (before: the unit checks for one step 50 to 75 minutes in a session; the full walk 6.5 hours in one session, about 2 in three), what was gained, and which kind stays in sessions.
  It also writes them as a page he can read, `docs/pages/checks-on-github.md` (the skill `status-report`, a Comparison). Not done until he has it.
- **The owner's rules for speed and for the checks** (decisions 61 to 65), in force on `docs/reference/how-the-move-goes.md`, "Which checks, and when" and "Where each check runs":
  - Each kind of check runs where it is faster and as sure, GitHub's machines or a session. Not everything goes to GitHub.
  - The full walk at the end of a stage is split: over GitHub's machines once step 284 is Done and measured as faster, until then over three sessions. Every check runs exactly once; the counts are added up against the totals.
  - The full walk is left out when the built Studio is the same byte for byte as when every check last ran. The coordinator writes down the two marks it compared.
  - The next stage never starts while a walk runs. A mend is never inside a step that moves something.
  - The coordinator speeds up without asking wherever the stability of the solution is not at risk, and says what it changed with the next merge.
- The owner approved the ten steps of stage 1 and agreed to steps 285 and 286 on 28 December 2026 ("Approve all ten", "Agree to both").
  Step 285 is Ready, early in stage 2: it is briefed when one of the two workers is free. Step 286 is for stage 9.
  Until step 285 is built, a reviewer of any step that touches `old-studio/tools/` or `old-studio/tests/` compares those files with `main` itself.
- The red checks (decision 60): steps 246 to 283 are Wish, each placed in a stage: 252, 254 and 260 at the end of stage 3; 261 at the end of stage 6; the checks that are behind or red only under load in stage 9; 250, 262, 263, 264 and 283 in stage 11.
  Each is read back and agreed when its stage comes.
- The Studio's link is renewed after each stage that has closed, the same artifact: `python3 -m engine build` and `python3 -m engine artifact` in `old-studio/`,
  then the files `index.html` (from `.artifacts/dtc-portal.html`), `example/brenvo.json.gz` (unpacked first: an artifact refuses gz bytes) and `example/brenvo.v`,
  with the abilities of `old-studio/portal.config.json` declared after it. What the two commands write in `old-studio/` is not committed. The old Studio's own link is another artifact and is never touched.
- How the owner is spoken to (his words of 28 December 2026): only for a decision that is his, and when a step is merged. No other details. Plain words; he asks "why" often, and wants the honest answer with a recommendation.
  A prompt that waits (the tool for selectable prompts) blocks the coordinator until he answers: use it only while he is in the chat. Otherwise ask at the end of a message, and put the question under "Waiting for the owner".
- `CLAUDE.md` and `AGENTS.md` change only on his yes, each time, for the exact lines shown to him first. Never a command that the gate runs anyway or that stands in `docs/reference/` (decision 54).
- The repository is public since 28 December 2026 (decision 64). He set: pull requests by collaborators only (a session can still open one: tried), merged branches deleted by GitHub, squash merging alone.
  At about 22:15 UTC he switched on that GitHub deletes a merged branch, and at about 22:20 UTC he set a ruleset "Protect main". The older merged branches stay until he deletes them by hand.
  Advised and not known to be set: "Require approval for all external contributors" (Settings, Actions, General).
- The plan's seven-day limit showed a warning in session records of 28 December 2026. If it is reached, sessions stop until it resets: fewer side by side then.
- The rules were updated from the template at `26f858c` on the owner's word of 29 December 2026 (pull request 69): his page is larger, full width and has a download.
  His link declares the capability `downloads` since then. Not tried: the download icon as claude.ai shows it. The template is read from a clone in the scratch folder, never added.
- The memory check says when to hand over (decision 48): one compaction is allowed; the handover is at 70% of the round after it, and at once after a second.
  After a first compaction the coordinator tells the owner what `node tools/memory-check.mjs --show` says: he asked for it.
- The coordinator's own changes go on a branch `claude/coordinator-<number>`, a new one after each merge: a forced push is not allowed here. The papers of a merge go to `main` in one pull request (decision 49).
- A worker's start is refused while a step before it in the plan is not being built on `main`: bring "Building" to `main` first, then start the next worker.
- `node tools/old-checks.mjs` names an older line that is changed or removed, not one that is only added: a reviewer reads the added lines of a changed check.
- A change of the built page needs `node tools/build-page.mjs --write-marks`; two branches that change it meet in `tools/page-marks.txt`.
- The old Studio is `DTCKit/DTCKit`, paused by the owner at `0bb31357`. Stage 2 needs nothing of it that is not in `old-studio/` (checked 28 December 2026). Its five paused pull requests are done after the move (decision 13). `private/` is never fetched.
- "Handoff review", `session_01R7sWUJQ9E8hUJX9bCEovBA`, is the owner's own session for the project template and not of the move: it is left alone. The template is public: it is read by cloning, never by adding it.
- Owed to the owner at the end of stage 2 (his words of 29 December 2026): how many merges were papers and how many were work. He corrected the third coordinator: too many papers were merged one by one.
  Until 00:42 UTC of 29 December it merged ten, all papers: 58 (handover), 59 (a brief), 60, 61, 64, 65, 66, 67, 69 (the rules, asked for alone), 70. From then on, for every coordinator (decision 68): papers wait on the branch and go with the next merged step.

## The short list of the handover

Handed over by `session_01R7sWUJM9Pfy2V8BvR8bPLL`. What this page held before: `docs/history/handover-the-move-2026-12-28-second.md`.
It hands over on the owner's word, at the close of stage 1 (decision 59), not on its memory: it was never compacted.

### Decided for the owner since the last handover

- Step 4: `connectors.json`, `report.json` and their two checks are left behind with the scripts they serve, which decision 22 leaves behind. He was told.
- Step 3: two programs beyond the brief (`tools/old-walk.mjs`, `tools/old-red.mjs`), and three quick old checks in the gate, as the step's own words say. Its reviewer decided that six unit files test only the old rule pages and stay behind.
- Step 8 was merged with the theme's four pictures of other companies left out; he then said to leave them out (decision 55).
- The capabilities of the Studio's link were declared as the old Studio's own settings name them (`old-studio/portal.config.json`): shared data, the viewer's name, asking Claude, dictation, downloads.
- The models: steps 3, 5, 6 and 284 on `claude-opus-5-6` at `high`; steps 4 and 7 on `claude-fable-5-2` at `medium`; the others on `claude-opus-5-6` at `medium`; each reviewer as its step.

### Faults found since the last handover

- None in the product that the move caused. In the old Studio: the 36 red checks, each a step.
- In this session: three prompts to the owner blocked it for about two hours each while he was away. It added the old Studio's repository to itself at 07:14 UTC to read file names, so its own locks were off from then on (the new line of `AGENTS.md`); it told the owner.
- In the tools: the shape check refuses a status line over 300 characters only after a commit is tried: run it before `git commit`.

### For the next coordinator

- Read little: this file, the skill of the moment and the step being briefed. Read a worker's pull request with one call, never its whole diff. A session's record (archiving one, too) costs about 1,500 tokens.
- Give a reviewer a time to report by, and ask it at that time. Reviews found real faults in steps 3, 4, 5 and 7: do not shorten them.
- A step that only runs things can take very long (step 3: almost 13 hours). Say in its brief how often a long run is made, and ask after 30 minutes of silence.

## Waiting for the owner

None.

## Questions waiting for their step

- For the brief of the step that builds the shell: the guard of the tiers refuses a name put together as it runs in `apps/` too.
- For the briefs of steps 48 and 216: in the copy, the left-behind stretch of `ingest.js` is lines 1039-1513 and 1594-1683. A step names lines as read on 27 December; `where-every-file-goes.md` has the copy's lines.
- For the step that takes the old page builder away: `old-studio/themes/house.json` stays behind (decision 50), and `engine/theme.py` reads it until then.
- For a step for Later: `tests/test_load.py` reads the link in `report.json` and needs another place for it before that file goes. Two possible older faults in `ingest.js` (lines 2606, 3669) stand in `what-the-reading-found.md`, not tried.
- For the project template, not for this build: `tools/old-checks.mjs` does not protect `tools/check-tiers.mjs` itself, and does not name a line that is only added to an older check.
- For the owner, by hand on GitHub: the branch `claude/scratch-since-the-reading` (a patch for step 4, never merged) could not be deleted from a session.
- Before step 65, the first of stage 4: may a thing use another thing (the chart's forms and its living blocks use the chart), a tool another tool, a layout another layout?
  The table "The parts, by tier" in `docs/reference/the-project-it-moves-into.md` names none of these, so the guard refuses them. Asked with the details of stage 4.
- Before each of stages 3 to 11 begins: its details are asked and read back to the owner, as was done for stage 2 (decision 44).
- Before step 218, the first of stage 10: its details were written without a talk with the owner. They are asked before that stage begins.
