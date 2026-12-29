# Status

Rewritten at every step, never added to. What it no longer needs moves to `docs/history/`.
One file a build: a second build has its own, `docs/status-<build>.md`, with these same parts.
It is for agents. The owner reads his own page, which takes "In one line" and "Waiting for the owner" from here (the skill `status-report`).

- The report's link: https://claude.ai/artifact/22nGnXG1HKZp1EWAY2MzG3 (slug `0858c84a-68d0-4f09-8815-00a196a638bc`)
- The Studio's link, where the owner sees the product (step 244): https://claude.ai/artifact/ALnimdxuPuTZs278jcpFXE
  (slug `4ba58e3d-50de-4c49-af52-592a7e00b159`, version `1798531865-de78` of 29 December 2026: the Studio built from `main` at `4580e47`, stage 2; `index.html` alone was renewed, the example's files are the same).

## In one line

Stage 2 has its doors, but its full walk has not passed yet: one unsteady block, step 294, is being mended first, and nothing more is merged until the walk passes (decision 80).
Stage 3, the ground is drawn out, is being built: the program for the routine of a move is merged (step 300), and so is the first real move, "Figures and dates" (step 30 and step 31). "Words" and "Counting" are next, side by side. GitHub tests every change by itself.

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

- **Nothing is merged until the full walk has passed clean** (decision 80, 16:05 UTC). The owner corrected the close of stage 2: its two walks ended "did not pass" for FX23, and that is no passed walk.
  First step 294, the block FX23, is built: brief `docs/briefs/294-a-red-check-now-and-then-the-block-fx23.md`, branch `claude/step-294-a-red-check-now-and-then-the-block-fx23`, `claude-opus-5-6` at `xhigh`; worker `session_01R7sWUJcPRbdvSXVqFiqKtu`, started 16:20 UTC.
  It finds out first whether the check or the app is wrong and tells the coordinator before it mends anything. Then the full walk on GitHub, again until one passes with nothing red and new. Only then pull requests 95 and 96 are merged, each on today's `main`.
- "Words", step 32 and step 33: brief `docs/briefs/032-words-move-1-of-6.md`, branch `claude/step-32-words-move-1-of-6`, part `packages/ground-words`, `claude-opus-5-6` at `xhigh`; worker `session_01R7sWUN6tWvLoji1CeDWmPK`, started 14:07 UTC; pull request 95, reported built 15:30;
  reviewer `session_01R7sWUMzBC31RtoCg9iL24X`, started 15:31; earlier
  (14:38: all rows cut and carried in its tree, the long checks running).
  Decided: row 3 of the first Words move (two tables of sentences in `cells.js`) stays, untouched, until `cells.js` moves: 27 older checks and the mark of the rules stay as they are. Of `brand.js` and `judge.js` a part stays. About 24 older checks wait for its reviewer.
- "Counting", step 38: brief `docs/briefs/038-counting-move-1-of-5.md`, branch `claude/step-38-counting-move-1-of-5`, part `packages/ground-counting`, `claude-opus-5-6` at `xhigh`; worker `session_01R7sWUJE9Cwg5V8TNzPDq3R`, started 14:07 UTC; pull request 96, head `2f30438`, reported built 15:22;
  reviewer `session_01R7sWULQoUCyofMhdGjKP7i`, started 15:23. All three were told "The locks are on".
  Moved: row 7 whole, rows 1, 2 and 3 in part. Stay: the rest of those, and rows 4, 5, 6, 8, 9, 10; row 8 (`exact.for-ground-counting.js`) by the coordinator's decision, for the live switch `PORTAL.exact.on`; a line for each stands in the pull request, for the step.
  Its three older checks are decided, written and changed (`check-blocks.mjs`, `check-dive.mjs`, `test_blocks.py`); the reviewer says "passes" on `2f30438` (16:23 UTC), and what it tried stands on the step already. It waits for the walk;
  before its merge it takes `main` in and the reviewer looks at that difference.
  The reviewer advises two small steps for the bridge, to be read back to the owner: "use strict" inside a made script, so that a wrong write fails loudly (`ledger.js` freezes its figures);
  and a check in `tools/bridge.mjs` that a made script is handed to a downloaded file wherever the script that asks it is (today nothing quick notices if `handed` is lost).
  Their old files do not meet, but both change the same made lists (`names.json`, `scripts.json`, `where-every-file-goes.md`, the lock file). So: whichever is merged second merges `main` first, lets the program make the lists anew, pushes once,
  and its reviewer looks at that difference. Never merge a pull request whose head does not hold today's `main` when another move was merged since: GitHub does not test the two together by itself.
  Counting's row `exact.for-ground-counting.js` reaches into `packages/ground-figures`: its worker asks the coordinator before it changes anything there.
  How a move's older checks go (37 on the first move): the worker names each with its line and changes none; the reviewer decides; the coordinator writes the "Check behind" lines in one comment, one line a file; then the worker changes exactly those and pushes once.

- Words at 15:30: 19 of 20 rows moved (18 cut by hand and carried by the program), `brand.js` and `judge.js` in part. 48 old check programs are red, 49 files would need 67 lines, none changed: the reviewer decides, the coordinator writes the lines.
  An old fault found, for a step after the move: `fhow.js` names the part `base` twice, so the card of LOG says OFFSET's words. Two limits of the tools: `--only mark` marks a stretch as moved whole where a part stays; the bridge's builder writes accents as signs.
- A worker's session cannot stop with a commit that is not pushed: ask a worker to commit only when all is decided, so that it pushes once.
- Merge each with a message of its own (`commit_title`, `commit_message`): a squash takes the commits' words, and "[skip ci]" in them stops the job on `main` that keeps GitHub's installs.

### When a reviewer says "passes"

1. Look that both required checks are green on the pull request's newest commit, and that no other open pull request touches its files.
2. Merge it (squash, a message of its own), and archive the worker's and the reviewer's sessions.
   Then, in one pull request (decisions 49 and 68): the steps are Done, with what the reviewer tried under "Tried"; they leave "Running"; their brief is deleted; the report is made anew; the owner's link is updated.
3. Gaps instead: the same worker mends them in the same pull request, pushing once, then the reviewer looks at the difference alone. Each push starts GitHub's 14 minutes anew.

## What comes next

- **Read first:** `docs/reference/how-the-move-goes.md`, "The owner's rules for the move", and "Project rules" in `CLAUDE.md` (decisions 68 to 78). Stability comes first. Every brief names that table to its worker and its reviewer.
- **Stage 2 was closed by the coordinator** (29 December 2026, 08:08 UTC) on the grounds below, **and the owner corrected it** (decision 80): it is closed only when a full walk has passed. Never close a stage on a red walk.
  1. The doors of all five scripts are merged (81, 82, 84, 85, 83), and step 29 left the stage on the owner's word (decision 79).
  2. The built Studio is the same, byte for byte, as when the full walk was last green (run 52445826778 on `3a1920d`, 04:04 UTC): built anew at `3a1920d` and at `main` `4580e47`, all 117 files of `old-studio/site` compared,
     one mark over them all: `13ef55a0…e63` for both. The walk's own program did not change between the two. By decision 62 the walk could have been left out.
  3. The full walk ran twice on GitHub all the same (runs 52468849575 on `17a9202` and 52473800011 on `4580e47`): everything ran exactly once, and the one red called new in both is the block FX23 of the app page, step 294, known as red now and then.
     It was red in both, with the same two lines ("a tile pasted takes the first hole it fits"). The bytes are the same, so the doors are not its cause; it is written on step 294. It is on no list of known ones yet, so every full walk that meets it says "did not pass".
  4. The Studio's link is renewed (08:11 UTC, decision 56); the page was opened in a browser first, served as the link serves it: no error, the home screen shows. The owner was given the list of what stage 2 completed.
     Opened as a file from the disk the page shows errors of letters: it must be served as UTF-8, as the link does.
- **Stage 3** (agreed, decision 73). Step 300 is merged (91): `node tools/move.mjs <step>`, on the page "A move with the program".
  It was first, alone: the program for the routine of a move (decision 74), reviewed as hard as the doors' check, tried on "Figures and dates" (steps 30 and 31) before any other part.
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
  Merges since decision 68: work 63, 74, 76, 72, 62, 81, 82, 84; papers 71, 73, 75, 77, 79, 80, 86, 87, 88, 89, 90, 92, 94, 97; work 85, 83, 91, 93. Before it, the third coordinator merged ten of papers one by one, and was corrected.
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

- The doors of the five scripts were given out as five briefs, one a script, and merged in a chain. Step 24's one file gets no door. Two words-only gaps of reviewers were mended by the coordinator on the reference page.
- Four older checks were changed on their reviewers' decisions: one line of `tools/doors.test.mjs` (84), three lines of `test_sendto.py` (83), and one line each of `check-optrows.mjs` and `test_dashreads.py` (85).

### Faults found since the last handover

- In the product, none that the move caused. Two old faults of the app were found by the checks and wait for after the move: step 292 (one short click on an arrow counts more when the browser hangs) and step 293 (`apartBy3` in `cells.js`).
- In the old checks: ten that are red only beside others or now and then, steps 287 to 291 and 294 to 299.
- In this session: the briefs of steps 9 and 10 asked for more checks than was agreed (decision 71); ten papers were merged one by one (decision 68); pull request 65 carries a title its content does not hold; pull request 78 was closed unmerged.
  It wrote to the owner too fast and too often, and he said so. It proposed two things (his points 4 and 5) that it had to withdraw when he asked for the risk.

### For the next coordinator

- Read little: this file, the owner's rules, the skill of the moment. Look at a session with `get_session` alone: one `list_events` of its results cost about 10,000 tokens. A session's record (archiving one, too) costs about 1,500 tokens; a worker's or reviewer's report about 1,000 to 3,000.
- Start a reviewer the moment a worker reports built; it reads while GitHub runs. Tell a worker to push once: each push cuts GitHub's run off and starts it anew.
- Reviews found real things in every step of stage 2. Do not shorten them (decision 77).

## Waiting for the owner

None.

### Since the fourth coordinator took over

- The owner asked why he gets "No news." every two minutes (16:05 UTC). Every wake ends in a line to him: so fewer wakes. No pull request is subscribed to; workers and reviewers write only for a question, "built" or a verdict, one complete message; one check-in about every half hour.
- **The fourth coordinator closed stage 2 on a red walk and was corrected by the owner**: "This is a violation of coordinator responsibility. You cannot close when full walk shows red." Decision 80. Never again: a red walk is asked about, not explained away.
- Decided for the owner: a piece cut out of a joined script answers under one new name on the bridge (step 300); the mark of the rules may change with `exact.js`; `apps/bridge/src/index.ts` is mended inside pull request 93 (`Object.hasOwn` shut older browsers out).
- Faults found: step 301 (a downloaded presentation sometimes leaves out its strip, an old race, for after the move). The block FX23 was red in both walks that closed stage 2 (step 294).

## Questions waiting for their step

- For the program of step 300, with the next papers: one line on "A move with the program" that `remembers` does not see `Object.assign` on a function brought in from another file, nor an object's own `map` that keeps something on what it is given.
- The program after its first real use: of twelve rows it took three the whole way (2, 8, 9, two with lines given), and served the three hand-cut ones by half (`--only carry,bridge,build,mark`); six rows stayed. The move took about an hour, twenty minutes of it cutting and carrying, the rest proof.
  It is kept. The owner was told. Look again after "Words" and "Counting".
- With the next move's papers: `old-studio/engine/scripts.json`, under `byHand`, still says "the six files whose text marks the rules": seven now. It is a worker's to change, with a move that touches that file.
- For the page of the red checks: `test_scales` (step 298) and `test_ownwords` (step 287) are red beside others in most runs on GitHub and right alone; both want their entry there, with their steps.
- Two, for steps 48 and 216 and for the step that takes the old page builder away, stand at the end of `docs/history/handover-the-move-2026-12-28-second.md`.
- For the brief of the step that builds the shell: the guard of the tiers refuses a name put together as it runs in `apps/` too.
- For the project template, not for this build: `tools/old-checks.mjs` does not protect `tools/check-tiers.mjs` itself; two `env` lines would let the gate read a pull request's comments with a key; and the learnings of 29 December (GitHub's checks first, required on `main`).
- For whoever takes files out (stages 3 to 8): what the doors do not say stands under "A door" on `how-the-move-goes.md`; the made lists of `E` and `LIVE` name only a field's first level.
- Before step 65, the first of stage 4: may a thing use another thing, a tool another tool, a layout another layout? The table "The parts, by tier" in `docs/reference/the-project-it-moves-into.md` names none, so the guard refuses them.
- Before step 65: step 29 is cut into one small step a thing, with new numbers, and read back with the details of stage 4 (decision 79; the list is `docs/reference/where-a-kind-is-named.md`).
- Before each of stages 4 to 11 begins: its details are read back to the owner (decision 44), with how well the program of step 300 fits it. Before step 218, the first of stage 10: its details were written without a talk with him.
