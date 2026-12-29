# The status of the move, as the third coordinator left it

Handed over by `session_01R7sWUKtjTrxHvv2aTGpWhh`, the third coordinator, on 29 December 2026. What `docs/status.md` held before it was rewritten for the handover, word for word:

---

# Status

Rewritten at every step, never added to. What it no longer needs moves to `docs/history/`.
One file a build: a second build has its own, `docs/status-<build>.md`, with these same parts.
It is for agents. The owner reads his own page, which takes "In one line" and "Waiting for the owner" from here (the skill `status-report`).

- The report's link: https://claude.ai/artifact/22nGnXG1HKZp1EWAY2MzG3 (slug `0858c84a-68d0-4f09-8815-00a196a638bc`)
- The Studio's link, where the owner sees the product (step 244): https://claude.ai/artifact/ALnimdxuPuTZs278jcpFXE
  (slug `4ba58e3d-50de-4c49-af52-592a7e00b159`, version `1798493073-90f1` of 28 December 2026: the Studio built from the copy, stage 1).

## In one line

Stage 1 is closed: the old Studio is in the new project, unchanged and proven, and everything is ready to change its inside safely. Stage 2, the knots are opened: step 9 is done, the lists of files are one. 
Step 284, the old checks on GitHub's machines, is being built, and step 10, the first doors of the editing screen, starts beside it.

## Which build

The move: the Studio that exists is moved into this project, into three tiers, in TypeScript. Stage 2 of 11, "The knots are opened", is being built.

## Who coordinates

`session_01R7sWUKtjTrxHvv2aTGpWhh`, the third coordinator of the move, since 28 December 2026, 22:38 UTC. Model: `claude-fable-5-2`.
It was told "The locks are on" at its start. Its session has the Madav-Studio repository alone, and never adds a second.
The second, `session_01R7sWUJM9Pfy2V8BvR8bPLL`, has stopped: it starts, merges and writes nothing. If the owner writes there, it sends his words on.

## Merged

- Stage 2: step 9, pull request 63 (29 December 2026, 01:38 UTC). The one list of scripts is `old-studio/engine/scripts.json`; `python3 -m engine.scripts --write` makes the other lists (`how-the-move-goes.md`, "The one list of scripts").
  Its worker and its reviewer are archived. Found by it: `test_ownwords` is red only under load, on `main` too: step 287, Wish, not yet shown to the owner as placed.
- Stage 2: steps 27 and 28, pull request 82 (05:36 UTC), and steps 25 and 26, pull request 84 (05:41 UTC): the show's 14 and the canvas's 20 files have their doors.
- Stage 2: steps 11 to 15, pull request 81 (29 December 2026, 05:20 UTC): all 54 files of the editing screen have a door. The four other scripts are merged in a chain: show, shell, canvas, chart engine, each taking the one before it in.
- Stage 2: step 284, pull request 62 (29 December 2026, 05:00 UTC): GitHub runs the old Studio's unit checks on every pull request (about 14 minutes) and the full walk by hand (Actions, "full walk", about 20 minutes).
  The rule of `main` asks for both checks since 05:16 UTC (set by the owner). The owner also set "Require approval for all external contributors" and deleted the scratch branches (29 December).
- Stage 2: step 10, pull request 72 (29 December 2026, 04:53 UTC): how a door is written and held (`how-the-move-goes.md`, "A door"); `python3 -m engine.doors --write <files>` writes doors. Ten of 54 files of the editing screen have theirs.
- Stage 2: step 289, pull request 76 (29 December 2026, 03:50 UTC): F348 is red beside others because the check is behind; it is on the list of known red ones.
  Beside it a rare fault of the app was found: one short click on an arrow counts 2 or more when the browser itself hangs. Steps 292 and 293: after the move (decision 70: the move first, a rare fault last).
- Stage 2: step 285, pull request 74 (29 December 2026, 02:51 UTC): the guard `tools/old-studio-checks.mjs` runs in the gate and holds the old Studio's checks and the three `tools/old-*` files that run them.
  A step that changes one needs `Check behind: <file>: <the reason>` in its pull request, written after its reviewer decided. Proposed for the template: two `env` lines so the gate reads comments with a key.
- Stage 1, "Before the move": steps 1 to 8, 245 and 265, pull requests 4, 15, 39, 27, 16, 31, 34, 36, 54 and 48. What each built and what its reviewer tried stands on its step in `docs/plan/`.
- What stage 1 left for every later step:
  - `old-studio/`: the copy, 2,183 files, the old Studio's state `0bb31357`. Two of its checks were mended since (steps 245 and 265); nothing of the app.
  - `docs/reference/where-every-file-goes.md`: a row a file, with the part it goes to. A step that moves something marks its own rows.
  - `docs/reference/the-red-checks.md` and `tools/old-red-known.json`: the 36 checks that are red, each a step of its own (steps 246 to 282). `node tools/old-red.mjs` gives the list again; `node tools/old-walk.mjs` runs the walk by blocks.
  - `tools/check-tiers.mjs` (the guard of the tiers), `tools/build-page.mjs` (`npm run build`, esbuild 0.28.2), `apps/bridge` with `tools/bridge.mjs` (the bridge to `window.PORTAL`, 512 names), `design/house-theme/` (the theme of 28 December 2026).
  - `docs/reference/how-the-move-goes.md`: how one part moves, which checks run when and where, and what a moving step has to know.

- Step 244, a link where the owner sees the Studio: approved by the owner, "Madav Studio link looks good". The link is at the top of this file and, on his yes, in `CLAUDE.md`.
- The walkthrough of stage 1 ended 29 December 2026, 02:14 UTC, on `main` at `fe26dc0`: stage 1 passes, nothing new is red. `node tools/old-red.mjs` ran whole for the first time, 6 hours 22 minutes.
  Four checks were red beside others and right alone and not on the page: steps 288 to 291, Wish.
  Step 289 (the point F348 may be the app) is Ready on the owner's "Yes" of 29 December: looked at early in stage 2, after step 285 in the order. The tool ends with 0 for such a one: it shows only in its list. Its session is archived.
- Stage 1 closed on 28 December 2026 without waiting for a full walk (decision 62). The two marks compared: the old Studio's built page, `old-studio/site`, is tree `08c3473100d5` on `main` at `fe26dc0`, where every check ran on it in step 3, and the same on `main` after step 245;
  `old-studio/templates` (`d61207fdab6b`) and `old-studio/engine` (`2f33b36214a6`) are the same too. Since then only two checks changed (`old-studio/tests/points.json`, `old-studio/tools/check-served.js`), each proven by its own step.

## Running

- The doors of the five joined scripts, one worker a script, each brief for several steps, all `claude-opus-5-6` at `high`. One reviewer a script. Merged one after the other; each merges `main` after another's merge. Only the chart engine's worker changes `engine/doors.py`.
  - The chart engine, step 16, step 17, step 18, step 19, step 20 and step 21: `session_01R7sWUL2Ge1WoadRfAE8zdp`, started 05:02 UTC, branch `claude/step-16-the-chart-engine-gets-doors-part-1`.
  - The shell, step 22, step 23 and step 24: `session_01R7sWUJmhGBjXPmibjJVsPh`, started 05:02 UTC, branch `claude/step-22-the-shell-gets-doors-part-1`. Built 05:08: pull request 83; reviewer `session_01R7sWUKNCvkckTEdbmFqcnm`. Step 24's one file is a script of its own: no door.
  The start guard takes a step that is Ready or Building, and wants every step before it Building on `main`. A squash merge takes the commits' words: give it a message of its own without "[skip ci]", or the job on `main` that keeps GitHub's installs is skipped (started by hand, 05:05 UTC).

### When a reviewer says "passes"

1. Look that the pull request's checks are green on its newest commit, and that no other open pull request touches its files.
2. Merge it (squash), and archive the worker's and the reviewer's sessions: the owner asked for it on 28 December 2026, for every worker that completes.
   Then, in one pull request (decision 49): the step is Done, with what the reviewer tried under "Tried"; it leaves "Running"; its brief is deleted; the report is made anew; the owner's link is updated.
3. Gaps instead: the same worker mends them in the same pull request while it is not merged, then the reviewer looks again. A step that was merged and goes back gets a new worker and a new branch (the skill `write-brief`).

## What comes next

- **Then stage 2 starts, with no further word of the owner (decision 53).** `node tools/plan.mjs --next` gives the order. Up to five workers at once (decision 72), one a joined script; the later doors once step 10 is merged. The seven-day limit warns until 30 December.
  - The lock starts steps in the order of their numbers. So: write the brief of step 9 (the lists of files become one), start its worker, bring "Building" to `main`, and then start step 284 beside it. Its brief is written: the coordinator's session goes into it first.
    Step 284 puts the old Studio's unit checks on GitHub's machines for every pull request, and the full walk there for the end of a stage.
  - The doors, steps 10 to 28, wait for step 9 (written on them by the second coordinator): step 9 changes how the five scripts are joined, and the doors change those same scripts. Their briefs are not written.
    To know for step 9's brief: a script kept in parts is cut free of `parts.txt` before it is carried (`how-the-move-goes.md`); step 9 makes those lists one.
  - Step 29 waits for step 28: its exact list is written then and read back to the owner before it is built.
  - A step of stage 2 is accepted when nothing green turns red (decision 51). Nothing of stage 2 is put on a link by itself (decision 52); the Studio's link is renewed when the stage has closed (decision 56).
- The comparison before and with GitHub is given to the owner: `docs/pages/checks-on-github.md`. The measured time of the first door steps was given too (steps 11 to 15: 23 minutes); he does not want it for every step: "It's clear for me."
- **Read first, every coordinator:** `docs/reference/how-the-move-goes.md`, "The owner's rules for the move". Stability comes first; every brief names that part to its worker and its reviewer.
- **For every brief from step 11 on (decision 71):** the same built page as `main`: no walk, no points. The unit checks: GitHub's, on the pull request, not a session's. One reviewer may take the door steps of one script together.
- **The owner's rules for speed and for the checks** (decisions 61 to 65), in force on `docs/reference/how-the-move-goes.md`, "Which checks, and when" and "Where each check runs":
  - Each kind of check runs where it is faster and as sure, GitHub's machines or a session. Not everything goes to GitHub.
  - The full walk at the end of a stage is split: over GitHub's machines once step 284 is Done and measured as faster, until then over three sessions. Every check runs exactly once; the counts are added up against the totals.
  - The full walk is left out when the built Studio is the same byte for byte as when every check last ran. The coordinator writes down the two marks it compared.
  - The next stage never starts while a walk runs. A mend is never inside a step that moves something.
  - The coordinator speeds up without asking wherever the stability of the solution is not at risk, and says what it changed with the next merge.
- The owner approved the ten steps of stage 1 and agreed to steps 285 and 286 on 28 December 2026 ("Approve all ten", "Agree to both").
  Step 285 is Ready, early in stage 2: it is briefed when one of the two workers is free. Step 286 is for stage 9.
- Stage 3 is agreed (decision 73): steps 30 to 64 are Ready and start when stage 2 has closed, after step 300, the program for a move's routine (decision 74). Steps 252, 254 and 260 went to stage 11.
  The red checks (decision 60), each Wish and read back when its stage comes: 261 at the end of stage 6; those behind or red only under load in stage 9; 250, 262, 263, 264 and 283 in stage 11.
- The Studio's link is renewed after each stage that has closed, the same artifact: `python3 -m engine build` and `python3 -m engine artifact` in `old-studio/`,
  then the files `index.html` (from `.artifacts/dtc-portal.html`), `example/brenvo.json.gz` (unpacked first: an artifact refuses gz bytes) and `example/brenvo.v`,
  with the abilities of `old-studio/portal.config.json` declared after it. What the two commands write in `old-studio/` is not committed. The old Studio's own link is another artifact and is never touched.
- How the owner is spoken to (decision 74): slowly, a few plain lines, one thing at a time; an architect's advice, never a risk. Only for a decision that is his, and when a step is merged. No other details. Plain words; he asks "why" often, and wants the honest answer with a recommendation.
  29 December 2026: a point that needs his approval or his clarification is asked at once: "you can ping me".
  A prompt that waits (the tool for selectable prompts) blocks the coordinator until he answers: use it only while he is in the chat. Otherwise ask at the end of a message, and put the question under "Waiting for the owner".
- `CLAUDE.md` and `AGENTS.md` change only on his yes, each time, for the exact lines shown to him first. Never a command that the gate runs anyway or that stands in `docs/reference/` (decision 54).
- The repository is public since 28 December 2026 (decision 64). He set: pull requests by collaborators only (a session can still open one: tried), merged branches deleted by GitHub, squash merging alone.
  At about 22:15 UTC he switched on that GitHub deletes a merged branch, and at about 22:20 UTC he set a ruleset "Protect main". The older merged branches stay until he deletes them by hand.
  Advised and not known to be set: "Require approval for all external contributors" (Settings, Actions, General).
- The rules were updated from the template at `26f858c` on the owner's word of 29 December 2026 (pull request 69): his page is larger, full width and has a download.
  His link declares the capability `downloads` since then. Not tried: the download icon as claude.ai shows it. The template is read from a clone in the scratch folder, never added.
- The memory check says when to hand over (decision 48): one compaction is allowed; the handover is at 70% of the round after it, and at once after a second.
  After a first compaction the coordinator tells the owner what `node tools/memory-check.mjs --show` says: he asked for it.
- The coordinator's own changes go on a branch `claude/coordinator-<number>`, a new one after each merge: a forced push is not allowed here. The papers of a merge go to `main` in one pull request (decision 49).
- A worker's start is refused while a step before it in the plan is not being built on `main`: bring "Building" to `main` first, then start the next worker.
- The old Studio is `DTCKit/DTCKit`, paused by the owner at `0bb31357`. Stage 2 needs nothing of it that is not in `old-studio/` (checked 28 December 2026). Its five paused pull requests are done after the move (decision 13). `private/` is never fetched.
- "Handoff review", `session_01R7sWUJQ9E8hUJX9bCEovBA`, is the owner's own session for the project template and not of the move: it is left alone. The template is public: it is read by cloning, never by adding it.
- Owed to the owner at the end of stage 2 (his words of 29 December 2026): how many merges were papers and how many were work. He corrected the third coordinator: too many papers were merged one by one.
  Since decision 68: work 63 and 74; papers 71 (with 63), 73 (a brief, at once) and 75 (with 74). Then work 76 and its papers, work 72 and its papers with five briefs, work 62 and its papers, work 81, papers 86, work 82 and 84.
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

- Two more, for steps 48 and 216 and for the step that takes the old page builder away, stand at the end of `docs/history/handover-the-move-2026-12-28-second.md`.
- For the brief of the step that builds the shell: the guard of the tiers refuses a name put together as it runs in `apps/` too.
- For the project template, not for this build: `tools/old-checks.mjs` does not protect `tools/check-tiers.mjs` itself, and does not name a line that is only added to an older check.
- Before step 65, the first of stage 4: may a thing use another thing (the chart's forms and its living blocks use the chart), a tool another tool, a layout another layout?
  The table "The parts, by tier" in `docs/reference/the-project-it-moves-into.md` names none of these, so the guard refuses them. Asked with the details of stage 4.
- Before each of stages 3 to 11 begins: its details are asked and read back to the owner, as was done for stage 2 (decision 44).
- Before step 218, the first of stage 10: its details were written without a talk with the owner. They are asked before that stage begins.

## Moved here from the status file on 29 December 2026 by the fourth coordinator, word for word

Under "Decided for the owner since the last handover":

- Step 9: the five `parts.txt` stay as files, written by a program from the one list, because about fifty older checks open them by their path. He was told.
- Step 10: what lies on the shared object `E` is not in the doors but in a list the check makes; the mark of the rules is read without the doors. He was told.
- The models: every worker and reviewer of stage 2 on `claude-opus-5-6` at `high`, but step 285 at `medium`.
