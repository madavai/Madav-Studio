# Status

Rewritten at every step, never added to. What it no longer needs moves to `docs/history/`.
One file a build: a second build has its own, `docs/status-<build>.md`, with these same parts.
It is for agents. The owner reads his own page, which takes "In one line" and "Waiting for the owner" from here (the skill `status-report`).

- The report's link: https://claude.ai/artifact/22nGnXG1HKZp1EWAY2MzG3 (slug `0858c84a-68d0-4f09-8815-00a196a638bc`)
- The Studio's link, where the owner sees the product (step 244): https://claude.ai/artifact/ALnimdxuPuTZs278jcpFXE
  (slug `4ba58e3d-50de-4c49-af52-592a7e00b159`, version `1798531865-de78` of 29 December 2026: the Studio built from `main` at `4580e47`, stage 2; `index.html` alone was renewed, the example's files are the same).

## In one line

Stage 2 is closed: its full walk has passed, after its one unsteady block was mended (the check was behind, the app is right).
Stage 3, the ground is drawn out, is being built: the program for the routine of a move is merged (step 300), and so is the first real move, "Figures and dates" (step 30 and step 31). "Counting" (step 38) and the first two moves of "Words" (step 32, step 33) are merged too.
The bridge's safety step is merged too. Two moves are being built: the third move of "Words" and the sheet's own rules.
  GitHub tests every change by itself.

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

- **The full walk has passed** (run 52587241642 on `main` at `03caa9d`, 29 December, 18:35 to 19:00 UTC): "Nothing new is red, and every check ran exactly once"; 28 red and known, 8 red beside others and right alone, none new.
  So stage 2 is closed (decision 80), with the program's step, "Figures and dates" and the mended block FX23 in the walk.
  Counting (96) is merged (19:03). Words (95) takes `main` in, lets the program make the lists anew and pushes once; its reviewer looks at that difference; then it is merged.
- The bridge's safety step is merged (101, 23:00 UTC), with no gap; its sessions are archived. Every made script is strict; `bridge.mjs --check` holds the downloaded files; `--write --with <the other side's names.json>` when two moves met.
  Its one limit, accepted: a handed script that asks an old moved name while it loads is not seen by the check. Every brief of a move says: open a downloaded dashboard and a downloaded presentation.
  Both workers below were told at 23:01 that it is merged: they take `main` in, carry, check and push.
- The owner (22:00 UTC): "I requested at least three worker sessions if there is room for parallel sessions without putting stability into risk", and (22:02): "Add additional sessions only if there is no risk. Don't put stability at risk."
  So two moves were started beside the safety step and only read, cut and wrote until it was merged; now they carry and check on the strict bridge:
  - "Words", step 34 alone (10 rows; Counting and the switchboard wait for it): brief `docs/briefs/034-words-move-3-of-6.md`, branch `claude/step-34-words-move-3-of-6`, `claude-opus-5-6` at `xhigh`; worker `session_01R7sWUNHfef1SjpUAVmbZhN`, started 22:14 UTC.
    Pull request 104, reported built 23:46; reviewer `session_01R7sWUL1yn6o1DB72dGigFC`, started 23:47. All ten rows moved, row 9 in part; 24 older check files wait for the reviewer's decision.
  - "The sheet's own rules", step 43 (`cells.js`): brief `docs/briefs/043-the-sheet-s-own-rules-are-drawn-out.md`, branch `claude/step-43-the-sheet-s-own-rules-are-drawn-out`, `claude-opus-5-6` at `xhigh`; worker `session_01R7sWUMZHUu2z1uNKVPrjM7`, started 22:14 UTC.
    Draft pull request 103, not reported built yet.
  Its plan is agreed (22:20): two pull requests: first the table's rules (`tableRules`, lines 1958-2871 of `cells.js`), by this worker; the sheet itself later, by a new worker on a branch ending in `-2`, into the same made script.
    Agreed with it: the row of figures and dates that stayed from the first move (2231-2596) goes along into `packages/ground-figures`; the cleaners (2017-2204) go along as one file of their own in `packages/ground-sheet`, which the cleaners' own move later lifts whole into `packages/ground-values`;
    the new made script joins the mark of the rules. About 45 older checks will need the made script handed to them. The rows of Counting that wait for `cells.js` are freed by it and are not its own.
  Ready on this papers branch for the moment step 34 is merged (their steps are then marked as being built in the same pull request as its papers, and their workers start):
  the briefs `docs/briefs/035-words-move-4-of-6.md` (the last three moves of Words), `039-counting-move-2-of-5.md` and `057-the-switchboard-moves.md`. Each sends its plan in ten lines before it cuts.
  then the second move of Counting, the switchboard and the last three moves of Words can run beside the sheet.
- Words (95) is merged (20:13 UTC), on top of Counting; its sessions are archived. No move runs.
  The rule for two moves side by side, kept:
  Their old files do not meet, but both change the same made lists (`names.json`, `scripts.json`, `where-every-file-goes.md`, the lock file). So: whichever is merged second merges `main` first, lets the program make the lists anew, pushes once,
  and its reviewer looks at that difference. Never merge a pull request whose head does not hold today's `main` when another move was merged since: GitHub does not test the two together by itself.
  How a move's older checks go (37 on the first move): the worker names each with its line and changes none; the reviewer decides; the coordinator writes the "Check behind" lines in one comment, one line a file; then the worker changes exactly those and pushes once.

- An old fault for a step after the move, not written as a step yet: `fhow.js` names the part `base` twice, so the card of LOG says OFFSET's words; LOG's own words left the code with the move and stand in `docs/reference/notes/ground-words.md`.
- A worker's session cannot stop with a commit that is not pushed: ask a worker to commit only when all is decided, so that it pushes once.
- Merge each with a message of its own (`commit_title`, `commit_message`): a squash takes the commits' words, and "[skip ci]" in them stops the job on `main` that keeps GitHub's installs.

### When a reviewer says "passes"

1. Look that both required checks are green on the pull request's newest commit, and that no other open pull request touches its files.
2. Merge it (squash, a message of its own), and archive the worker's and the reviewer's sessions.
   Then, in one pull request (decisions 49 and 68): the steps are Done, with what the reviewer tried under "Tried"; they leave "Running"; their brief is deleted; the report is made anew; the owner's link is updated.
3. Gaps instead: the same worker mends them in the same pull request, pushing once, then the reviewer looks at the difference alone. Each push starts GitHub's 14 minutes anew.

## What comes next

- **Read first:** `docs/reference/how-the-move-goes.md`, "The owner's rules for the move", and "Project rules" in `CLAUDE.md` (decisions 68 to 78). Stability comes first. Every brief names that table to its worker and its reviewer.
- **Stage 2 is closed** since the full walk passed on 29 December, 19:00 UTC (decision 80). What the coordinator did on 29 December, the two red walks and the proof of the same bytes: `docs/history/the-move-2026-12-29-the-close-of-stage-2.md`. Never close a stage on a red walk.
- **After the bridge's safety step**: the second half of Words (its moves 3 to 6) and the sheet's own rules first, then the second move of Counting, the switchboard and the first of Formulas, as their "Waits for" allow; up to five side by side, the later of two merged moves always taking `main` in.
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
  Merges since decision 68: work 63, 74, 76, 72, 62, 81, 82, 84; papers 71, 73, 75, 77, 79, 80, 86, 87, 88, 89, 90, 92, 94, 97; 99; work 85, 83, 91, 93, 98, 96, 95, 101. Before it, the third coordinator merged ten of papers one by one, and was corrected.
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

- `docs/reference/where-every-file-goes.md` says 2,216 rows and git has 2,228 files: new built scripts in `site/js` get no row; it was 9 short on `main` before Words and is 12 short now. For whoever keeps that list.
- Step 301 measured again by the reviewer of Words: the strip is missing in 38 of 98 openings of `main`'s file on a busy machine; a move does not change it.

- For the program of step 300, with the next papers: one line on "A move with the program" that `remembers` does not see `Object.assign` on a function brought in from another file, nor an object's own `map` that keeps something on what it is given.
- With the next move's papers: `old-studio/engine/scripts.json`, under `byHand`, still says "the six files whose text marks the rules": seven now. It is a worker's to change, with a move that touches that file.
- For the page of the red checks: `test_scales` (step 298) and `test_ownwords` (step 287) are red beside others in most runs on GitHub and right alone; both want their entry there, with their steps.
- Two, for steps 48 and 216 and for the step that takes the old page builder away, stand at the end of `docs/history/handover-the-move-2026-12-28-second.md`.
- For the brief of the step that builds the shell: the guard of the tiers refuses a name put together as it runs in `apps/` too.
- For the project template, not for this build: `tools/old-checks.mjs` does not protect `tools/check-tiers.mjs` itself; two `env` lines would let the gate read a pull request's comments with a key; and the learnings of 29 December (GitHub's checks first, required on `main`).
- For whoever takes files out (stages 3 to 8): what the doors do not say stands under "A door" on `how-the-move-goes.md`; the made lists of `E` and `LIVE` name only a field's first level.
- Before step 65, the first of stage 4: may a thing use another thing, a tool another tool, a layout another layout? The table "The parts, by tier" in `docs/reference/the-project-it-moves-into.md` names none, so the guard refuses them.
- Before step 65: step 29 is cut into one small step a thing, with new numbers, and read back with the details of stage 4 (decision 79; the list is `docs/reference/where-a-kind-is-named.md`).
- Before each of stages 4 to 11 begins: its details are read back to the owner (decision 44), with how well the program of step 300 fits it. Before step 218, the first of stage 10: its details were written without a talk with him.
