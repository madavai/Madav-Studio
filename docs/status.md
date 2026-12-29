# Status

Rewritten at every step, never added to. What it no longer needs moves to `docs/history/`.
One file a build: a second build has its own, `docs/status-<build>.md`, with these same parts.
It is for agents. The owner reads his own page, which takes "In one line" and "Waiting for the owner" from here (the skill `status-report`).

- The report's link: https://claude.ai/artifact/22nGnXG1HKZp1EWAY2MzG3 (slug `0858c84a-68d0-4f09-8815-00a196a638bc`)
- The Studio's link, where the owner sees the product (step 244): https://claude.ai/artifact/ALnimdxuPuTZs278jcpFXE
  (slug `4ba58e3d-50de-4c49-af52-592a7e00b159`, version `1798531865-de78` of 29 December 2026: the Studio built from `main` at `4580e47`, stage 2; `index.html` alone was renewed, the example's files are the same).

## In one line

Stage 2, the knots are opened, is closed: every file of the five scripts has its door, and the built Studio is the same as before, file for file.
Stage 3, the ground is drawn out, has begun with step 300, the program for the routine of a move. GitHub tests every change by itself.

## Which build

The move: the Studio that exists is moved into this project, into three tiers, in TypeScript. Stage 3 of 11, "The ground is drawn out", is being built.

## Who coordinates

`session_01R7sWUJKD4cro9jt2mD1big`, the fourth coordinator of the move, since 29 December 2026, 06:15 UTC. It was told "The locks are on" at its start, and said so to the owner first (decision 59).
The third, `session_01R7sWUKtjTrxHvv2aTGpWhh`, has stopped: it starts, merges and writes nothing. If the owner writes there, it sends his words on. All four running sessions were told who coordinates now.
Model: `claude-fable-5-2`. The session has the Madav-Studio repository alone, and never adds a second. It hands over as the memory check says (decision 48).

## Merged

- Stage 1, "Before the move": steps 1 to 8, 244, 245 and 265, all approved by the owner. Its walkthrough passed (29 December, 02:14 UTC). What it left for every later step stands in `docs/history/handover-the-move-2026-12-29-third.md`.
- Stage 2, each with what its reviewer tried on its step in `docs/plan/`:
  - Step 9 (pull request 63): the one list of scripts, `old-studio/engine/scripts.json`; `python3 -m engine.scripts --write` makes the other lists.
  - Step 285 (74): the guard `tools/old-studio-checks.mjs`, in the gate. A step that changes an older check needs `Check behind: <file>: <the reason>` in its pull request, decided by its reviewer and written by the coordinator.
  - Step 289 (76): the point F348 is red beside others because the check is behind. Beside it a rare fault of the app: step 292.
  - Step 10 (72): how a door is written and held; `python3 -m engine.doors --write <files>` writes doors.
  - Step 284 (62): GitHub runs the old Studio's unit checks on every pull request (about 14 minutes) and the full walk by hand (Actions, "full walk", about 20 minutes). The rule of `main` asks for both checks, with no way round.
  - Steps 11 to 15 (81), 27 and 28 (82), 25 and 26 (84), 16 to 21 (85), 22 to 24 (83): the doors of the editing screen (54 files), the show (14), the canvas (20), the chart engine (52) and the shell (20; `languages.js` is a script of its own and has none).
    With 85, `engine/doors.py` says what goes through `PORTAL`, and `check-optrows.mjs` and `test_dashreads.py` take a file's door off before they look.

## Running

- Step 300, the program for the routine of a move: worker `session_01R7sWULg5VLdHGcfphjWhCA` (`claude-opus-5-6` at `high`, started 08:09 UTC), branch `claude/step-300-a-program-does-the-routine-part-of-a-move`,
  brief `docs/briefs/300-a-program-does-the-routine-part-of-a-move.md`. Pull request 91, head `b0cd753`, reported built at 09:07 UTC; reviewer `session_01R7sWUJtZWht76BM3Famatz` (`claude-opus-5-6` at `high`, started 09:07).
  Both were told "The locks are on". The command is `node tools/move.mjs <step>`. Decided by the coordinator on the worker's question: a piece cut out of a joined script answers under one new name on the bridge, beginning with `cut`,
  and the old file keeps one thin line a function; five conditions, each held by a test (only functions, the order of loading proven, downloaded files, the names counted, the page says it).
  The worker's doubts, given to the reviewer to judge: on the plan's lines the program cuts 16 of stage 3's 164 stretches, 60 wait for the worker to give the lines, 88 are refused (35 for values);
  old checks that load one old script alone turn red when a piece leaves it (13 of 56 in the trial); each made script holds its own copy of its part, so a store two pieces share would be doubled.
  The reviewer's first verdict (09:26 UTC): gaps, nine points, sent to the worker at 09:27 to mend in the same pull request with one push; the program is worth keeping and its way holds.
  The gaps: a thin line is another function than the piece's own (listeners, `instanceof`); the order of loading unproven for a piece that goes after its script; what a piece hangs not always seen; three smaller wrong cuts; a crash for a sentence;
  a guard no test holds; the built page's files not listed; and, decided by the coordinator, a file that stands in two made scripts is refused. Of the ten rows of the first move of "Figures and dates" only 2 and 9 go the whole way today.
  When the reviewer has judged them: the owner is told at the merge, in plain words, how much of the routine the program really takes.
  All of stage 2's sessions are archived. "Figures and dates" waits for it: it is the program's first real use, and its brief is written when step 300 is merged.

- A worker's session cannot stop with a commit that is not pushed: ask a worker to commit only when all is decided, so that it pushes once.
- Merge each with a message of its own (`commit_title`, `commit_message`): a squash takes the commits' words, and "[skip ci]" in them stops the job on `main` that keeps GitHub's installs.

### When a reviewer says "passes"

1. Look that both required checks are green on the pull request's newest commit, and that no other open pull request touches its files.
2. Merge it (squash, a message of its own), and archive the worker's and the reviewer's sessions.
   Then, in one pull request (decisions 49 and 68): the steps are Done, with what the reviewer tried under "Tried"; they leave "Running"; their brief is deleted; the report is made anew; the owner's link is updated.
3. Gaps instead: the same worker mends them in the same pull request, pushing once, then the reviewer looks at the difference alone. Each push starts GitHub's 14 minutes anew.

## What comes next

- **Read first:** `docs/reference/how-the-move-goes.md`, "The owner's rules for the move", and "Project rules" in `CLAUDE.md` (decisions 68 to 78). Stability comes first. Every brief names that table to its worker and its reviewer.
- **Stage 2 is closed** (29 December 2026, 08:08 UTC), on these grounds:
  1. The doors of all five scripts are merged (81, 82, 84, 85, 83), and step 29 left the stage on the owner's word (decision 79).
  2. The built Studio is the same, byte for byte, as when the full walk was last green (run 52445826778 on `3a1920d`, 04:04 UTC): built anew at `3a1920d` and at `main` `4580e47`, all 117 files of `old-studio/site` compared,
     one mark over them all: `13ef55a0…e63` for both. The walk's own program did not change between the two. By decision 62 the walk could have been left out.
  3. The full walk ran twice on GitHub all the same (runs 52468849575 on `17a9202` and 52473800011 on `4580e47`): everything ran exactly once, and the one red called new in both is the block FX23 of the app page, step 294, known as red now and then.
     It was red in both, with the same two lines ("a tile pasted takes the first hole it fits"). The bytes are the same, so the doors are not its cause; it is written on step 294. It is on no list of known ones yet, so every full walk that meets it says "did not pass".
  4. The Studio's link is renewed (08:11 UTC, decision 56); the page was opened in a browser first, served as the link serves it: no error, the home screen shows. The owner was given the list of what stage 2 completed.
     Opened as a file from the disk the page shows errors of letters: it must be served as UTF-8, as the link does.
- **Stage 3** (agreed, decision 73). Step 300 first, alone: the program for the routine of a move (decision 74), reviewed as hard as the doors' check, tried on "Figures and dates" (steps 30 and 31) before any other part.
  Then one part a brief, never two (decision 75); a worker's notes in a file of its own, listed on the main page by the coordinator (decision 77); up to five workers, never two in one part (decision 72).
  Stage 3's order stands on its steps' "Waits for": 30 first; words (32) and counting (38) after it; some parts can run side by side.
- **How each step is checked** (decision 71): GitHub runs the unit checks; no session runs them or the walk by hand. The same built Studio as `main`, byte for byte: no walk and no pressed point. A step that changes the built Studio runs the walk blocks and points of its part.
  A door or a note can turn an older check red although the built Studio is the same: `test_sendto` and `test_optrows` each search the scripts' text. The reviewer decides; the builder never changes the check alone.
- **The owner** (decisions 70, 74, 76): when woken with nothing for him, write only "No news."; a message that matters begins with "Merged:" or "Decision:".
  Written to slowly, a few plain lines, one thing at a time, only when a step is merged or a decision is his. He is no developer: an architect's advice, with the risk named in detail before anything else.
  A fault found on the way is written down as a step for after the move and he is not asked, unless it is highly critical. `CLAUDE.md` and `AGENTS.md` change only on his yes to the exact lines.
  A prompt that waits blocks the coordinator: use it only while he is in the chat. He asked not to get the measured time of every step.
- A papers branch is used once: after its squash it cannot be pushed again without force, which is refused. Take a new name each time (`claude/coordinator-4-papers-2`, `-3`).
- Papers wait on a branch `claude/coordinator-<number>` and go to `main` with the next merged step; a brief whose worker starts now, or a handover, goes at once (decision 68). Every pull request waits about 14 minutes for the unit checks, papers too (decision 76).
  Merges since decision 68: work 63, 74, 76, 72, 62, 81, 82, 84; papers 71, 73, 75, 77, 79, 80, 86, 87, 88, 89, 90; work 85, 83. Before it, the third coordinator merged ten of papers one by one, and was corrected.
- A worker's start: the guard takes a step that is Ready or Building and wants every step before it Building on `main`. So mark a batch Building in one pull request, then start its workers.
- The Studio's link is renewed after each stage that has closed, the same artifact: `python3 -m engine build` and `python3 -m engine artifact` in `old-studio/`,
  then the files `index.html` (from `.artifacts/dtc-portal.html`), `example/brenvo.json.gz` (unpacked first: an artifact refuses gz bytes) and `example/brenvo.v`,
  with the abilities of `old-studio/portal.config.json` declared after it. What the two commands write in `old-studio/` is not committed. The old Studio's own link is another artifact and is never touched.
- The owner's page: its link declares the capability `downloads`. Not tried: the download icon as claude.ai shows it. The rules were updated from the template at `26f858c` (pull request 69); the template is read from a clone, never added.
- The memory check says when to hand over (decision 48). The plan's seven-day limit shows a warning until 30 December 2026, 00:00 UTC: if sessions are refused, run fewer and tell the owner at once.
- The old Studio is `DTCKit/DTCKit`, paused by the owner at `0bb31357`; nothing of it is needed that is not in `old-studio/`. "Handoff review", `session_01R7sWUJQ9E8hUJX9bCEovBA`, is the owner's own session for the template: left alone.
- The red checks (decision 60), each Wish and read back when its stage comes: 261 at the end of stage 6; those behind or red only under load in stage 9; 250, 252, 254, 260, 262, 263, 264, 283, 292 and 293 in stage 11.

## The short list of the handover

Handed over by `session_01R7sWUKtjTrxHvv2aTGpWhh`. What this page held before: `docs/history/handover-the-move-2026-12-29-third.md`.

### Decided for the owner since the last handover

- Step 9: the five `parts.txt` stay as files, written by a program from the one list, because about fifty older checks open them by their path. He was told.
- Step 10: what lies on the shared object `E` is not in the doors but in a list the check makes; the mark of the rules is read without the doors. He was told.
- The doors of the five scripts were given out as five briefs, one a script, and merged in a chain. Step 24's one file gets no door. Two words-only gaps of reviewers were mended by the coordinator on the reference page.
- Four older checks were changed on their reviewers' decisions: one line of `tools/doors.test.mjs` (84), three lines of `test_sendto.py` (83), and one line each of `check-optrows.mjs` and `test_dashreads.py` (85).
- The models: every worker and reviewer of stage 2 on `claude-opus-5-6` at `high`, but step 285 at `medium`.

### Faults found since the last handover

- In the product, none that the move caused. Two old faults of the app were found by the checks and wait for after the move: step 292 (one short click on an arrow counts more when the browser hangs) and step 293 (`apartBy3` in `cells.js`).
- In the old checks: ten that are red only beside others or now and then, steps 287 to 291 and 294 to 299.
- In this session: the briefs of steps 9 and 10 asked for more checks than was agreed (decision 71); ten papers were merged one by one (decision 68); pull request 65 carries a title its content does not hold; pull request 78 was closed unmerged.
  It wrote to the owner too fast and too often, and he said so. It proposed two things (his points 4 and 5) that it had to withdraw when he asked for the risk.

### For the next coordinator

- Read little: this file, the owner's rules, the skill of the moment. A session's record (archiving one, too) costs about 1,500 tokens; a worker's or reviewer's report about 1,000 to 3,000.
- Start a reviewer the moment a worker reports built; it reads while GitHub runs. Tell a worker to push once: each push cuts GitHub's run off and starts it anew.
- Reviews found real things in every step of stage 2. Do not shorten them (decision 77).

## Waiting for the owner

None.

## Questions waiting for their step

- Two, for steps 48 and 216 and for the step that takes the old page builder away, stand at the end of `docs/history/handover-the-move-2026-12-28-second.md`.
- For the brief of the step that builds the shell: the guard of the tiers refuses a name put together as it runs in `apps/` too.
- For the project template, not for this build: `tools/old-checks.mjs` does not protect `tools/check-tiers.mjs` itself; two `env` lines would let the gate read a pull request's comments with a key; and the learnings of 29 December (GitHub's checks first, required on `main`).
- For whoever takes files out (stages 3 to 8): what the doors do not say stands under "A door" on `how-the-move-goes.md`; the made lists of `E` and `LIVE` name only a field's first level.
- Before step 65, the first of stage 4: may a thing use another thing, a tool another tool, a layout another layout? The table "The parts, by tier" in `docs/reference/the-project-it-moves-into.md` names none, so the guard refuses them.
- Before step 65: step 29 is cut into one small step a thing, with new numbers, and read back with the details of stage 4 (decision 79; the list is `docs/reference/where-a-kind-is-named.md`).
- Before each of stages 4 to 11 begins: its details are read back to the owner (decision 44), with how well the program of step 300 fits it. Before step 218, the first of stage 10: its details were written without a talk with him.
