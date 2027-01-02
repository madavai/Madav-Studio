Step 63: The door for actions: what exists: move 1 of 2

- Build: the move. Its status file: `docs/status.md`.
- Coordinator: `session_01R7sWUKw66hDGnuRizbE6cY` (the seventh). You report there, and ask there.
- Branch: `claude/step-63-the-door-for-actions-what-exists-move-1-of-2`, your ONLY branch. Pull request: "Step 63: The door for actions: what exists: move 1 of 2". It holds step 63 alone, 2 rows.
  A lock holds a session to one branch, and refuses every commit once a pull request of that branch is merged.
  Should the step come in two pull requests, you build the first alone, and a NEW worker builds the second on the same name ending in `-2`.
- Your start names the step as "step 63", this branch, the tag `worker`, the model and the effort: a start without one of them is refused.
- Model: `claude-opus-5-6` at `xhigh`. More than the least, because a move changes what runs: as every move of stage 3.
- Step 56 is merged (pull request 174). If `packages/ground-access` is not on `main` when you read this, stop and say so.
- Written on 2 January 2027, on `main` at `912c840`. Every number here is of that hour, each with the command that gave it: look again after you merge `main`.
- Rows 1 and 2 of the step were put right on 2 January 2027: each names the lines of its file as it stands that day, its door not counted.

## 1. Why

It builds step 63, `docs/plan/063-the-door-for-actions-what-exists-move-1-of-2.md`. Read its top and "What is always true" in `docs/blueprint.md`, and no other step.
Every line of "Good looks like" and "Ifs and buts" is yours to make true. What the reading found for this part: `docs/materials/reading/ground-door.md`; what the part is meant to be: `docs/reference/tier-3-the-ground.md`, "One door for every action".
Read first "The owner's rules for the move" in `docs/reference/how-the-move-goes.md` and "Project rules" in `CLAUDE.md`: stability comes first, and they hold for you.
Read on that page, whole: "How one part moves", "How a part is put on the bridge", "A door", "What a moving step has to know, beyond the bridge", "A move with the program" and "Which checks, and when"; `docs/reference/the-framework.md` for what the ground may use;
and, whole, every file in `docs/reference/notes/`. `ground-keeping.md` says how step 50 cut a piece of `icons.js` and step 51 the shared store of `shell/shared.js`; `ground-access.md` says how step 56 cut who reads, the stretch just above yours. Read those two first and twice.
**The door itself is not built here.** The step takes two stretches that exist to their new home, as they are. No action, no door, no new ability: what each stretch does is not changed, mended or tidied, an old fault included.

## 2. What the owner will see

- Nothing new on a screen: the Studio opens and behaves as before. The icons are drawn, and Settings shows what was changed here, line for line, as today.
- In his status report, the step is done or done in part, and `packages/ground-door` is a part of the ground if a piece moved.

## 3. What to build

Where it lands (the skill `add-feature`): the NEW part `packages/ground-door`, agreed with stage 3, in the shape of a part (`CLAUDE.md`, `package.json`, `src/`, `test/`), copied from `packages/ground-access`, its front door `src/index.ts`. After making it: `npm install`.
Its row in the tiers stands already (`docs/reference/the-project-it-moves-into.md`, "The parts, by tier"), and `tools/check-tiers.mjs` judges a part by the first word of its name: you add nothing there.
The ground may use other parts of the ground only, and a part of its own tier is handed in by name, never brought in (only its types: `import type`).
The carried files in `apps/bridge/src/carried/`, the made scripts in `old-studio/templates/`, the rows of `docs/reference/where-every-file-goes.md`: written by the program, never by hand (a row cut by hand has its two rows there by hand, as steps 51 and 56 had).
Make the part only once the coordinator has answered your plan: if no piece can leave without risk, no part is made and the whole step stays.

1. **Use the program for the routine**, as "A move with the program" says. `node tools/move.mjs 63 --dry` refuses both rows today ("the file changed after these lines were read"): it wants the lines said.
   `node tools/move.mjs 63 --dry --lines 1:62-124 --lines 2:92-116` said today "1 refused, 1 to do" and changed no file:
   row 1 "cut lines 62-124 of icons.js into icons-unpacking.js; it offers gunzip, unzip", and it leaves you `packages/ground-door/src/icons-unpacking.ts` to write; row 2 is refused, with six reasons (below).
   You write each piece as TypeScript, with its types, doing exactly what the old lines do. A carried part runs where the old scripts run: nothing newer than they use (no `?.`, no `??`); `apps/bridge/test/what-a-browser-needs.test.ts` holds it.
   `--dry` can say 0 refused where the real run refuses.
2. **A row the program refuses**: never loosen a refusal, and never change the program to make a row pass. A row it still refuses is yours to judge:
   it can be moved by hand, exactly as "How one part moves" and the bridge page say, with the same care and the same checks; or it cannot leave yet without changing what the Studio does:
   it stays in the old folder, untouched, and you send the coordinator its row, the program's sentence and your advice. A step with rows left behind is still accepted.
3. **Tests of the part** in `packages/ground-door/test/`, which fail without the piece: for every piece, the old answers, old lines beside new on many values (also empty, broken, very large, odd types, a list that is no list).
   **Each moved function has a kept test that fails when the function is emptied**: empty each one once, see its test turn red, and say the count.
   `test/values-alone.test.ts` comes with the copy and stays unchanged in what it refuses: `document`, `window`, `fetch`, `localStorage`, `setTimeout`, `Date` and more. A piece that needs one of them is handed it, or that line stays.
4. **The part's own `CLAUDE.md`** (60 lines at most): what it does today (two pieces that exist, no door yet), its front door, its checks, what is handed in.
5. **The notes for the next worker** (decision 77), in a file of their own that begins with you: `docs/reference/notes/ground-door.md`. Only what is new beside the other notes:
   which refusals of the program you met, how each page thing is handed in, which old checks needed what, the time it took. Step 64 (`endless.js`, move 2 of 2) and step 145 (the rest of `shell/shared.js`) read it.
   Hand the program its name with `--also`. You do not write on `how-the-move-goes.md`. A fault or a limit of the program you find is told to the coordinator, not mended here.

Its two rows are stretches of two old files, 88 lines together (63 and 25). Both run in the page.

- **Row 1 is `icons.js`, unpacking: lines 62-124 of the file as it stands today** (455 lines, no door; `wc -l`). Step 50 took its stretch out below this one, so the lines are those of the reading still.
  From `function bytes(b64)` (line 62) to the closing brace of `gunzip` (line 124), just above the note "---- one icon: its settings, its drawing". What is in the 63 lines:
  - `bytes` (letters of base64 to bytes, by `atob`), `unzip` (gzip to text: by the browser's own `DecompressionStream`, `Response` and `Blob` where it has them, else by `gunzip` and `TextDecoder`),
    the five tables `LB`, `LX`, `DB`, `DX`, `ORD`, and `gunzip` (the page's own reader of gzip: bytes in, bytes out, it throws "not gzip", "bad code", "bad block").
  - **It reads no name of its file and writes none**: nothing of `DATA`, `BY`, `LOADING`, `WAIT`, `G` or `P`. It asks the browser alone. `gunzip` and its tables are values alone; `bytes` and `unzip` ask page things.
    Say in your plan how `values-alone.test.ts` stands with `atob`, `DecompressionStream`, `Response`, `Blob` and `TextDecoder`: handed in as questions (`…Ask`) by the line that stays, or `unzip` stays in `icons.js` and `gunzip` leaves alone.
    Which way `unzip` goes must stay the old one, asked at the old moment: the browser's own reader first, where both names are there; the own reader else. No turn more in the chain of `ready()` (line 59).
  - **Who asks it**: `ready()` asks `unzip` (line 59), only where the page's block `ic-data` is packed (`b.z`); `PORTAL.icons.gunzip` is hung at line 218, **as the script loads**. No other template asks either (`grep -rn '\.gunzip\b' templates`: `icons.js` alone).
    `tools/check-canvas.mjs` line 649 asks `I.gunzip` in Node and holds that it reads the icons' data whole.
  - **Where its made script stands is the question of this row. Say in your plan which way, and why; the coordinator answers.** What was found today:
    - `icons.js` stands alone in the tag `shell-icons`, which has `data-part` (`old-studio/engine/scripts.json` line 99). `tests/test_icons.py` line 62 holds that the tag is `icons.js` alone, by its text in `shell.html`: a made script in that tag turns it red.
    - A downloaded presentation carries every tag with `data-part`, `shell-icons` too (`ground-keeping.md`, "Where the made scripts are"). There the block is plain and `unzip` is never asked, but line 218 runs as the script loads:
      a name that is not there stops `icons.js`, and the slides lose their icons. A made script has no marks a file leaves out.
    - `keeping-app-alone.js` (tag `shell-join`, read before `icons.js`, `icons.js` asks it already) costs no script file and no bridge code twice, but no downloaded file carries it: line 218 would ask a name that is missing there.
    - `shell-keeping-rules.js` is read after `icons.js` (tag `shell-app`): not for this row.
    - Three other copies of unpacking lie in `shell/example.js`, `brand-names-words-colours.js` and `ingest-file-plain-values.js`. Making one what is written twice is stage 8 and not yours: touch none.
    Most likely: a made script of its own in `shell-icons`, before `icons.js`, as the program proposes (`icons-unpacking.js`), with `test_icons.py` line 62 named as an older check that needs a line. Show what a downloaded presentation and a downloaded dashboard carry before and after, in bytes.
  - **Older checks that load `icons.js` alone** and will want the made script too: `tools/check-canvas.mjs` line 17 (most checks of the canvas take their loader from it), `tools/check-deckfile.mjs` line 273, `tools/check-ownforms.mjs` line 109.
    18 files of `old-studio/tests/`, `tools/` and `engine/` name `icons.js` (`grep -rl 'icons\.js'`); `tests/test_sec.py` and `tests/test_icons.py` read its text. `engine/build/icons.py` packs the block: it is closed to you, and the block `ic-data` of your built page is `main`'s.
  - **The names that never change, each held by a kept test**: `PORTAL.icons.gunzip`; the three sentences it throws; the order browser's reader first; a block that cannot be unpacked ends in `false` and `LOADING` empty, as line 59 says.
    Prove old beside new on real packed data (the icons' own block, `engine/build/icons.py`'s pack), on stored, fixed and dynamic blocks, on a header with each of its four flags, and on broken bytes: the same bytes out, or the same sentence thrown.
- **Row 2 is `shell/shared.js`, the trail of changes: lines 109-133 of the file as it lies today, 92-116 without its door, as the row says** (465 lines, its door 17; `wc -l`).
  From the note "---- what was changed here (the audit trail)" to the closing brace of `trailDrop`, just above the note "---- the shared store". One of the parts of `shell.js`, the script `shell-app`; no part says strict, and every made script is strict.
  The program refuses it whole, in its words: "trails is given another value from outside it; trId is used as a value both in the stretch and outside it …; TR_KEY is no function …; TR_MAX is no function …; trails is no function …;
  it sets or hangs something while the script loads (`try{var tr0=JSON.parse(localStorage.getItem(TR_KEY`)". So it is cut by hand, in part, as step 56 cut who reads. What is in the 25 lines:
  - **Values the whole shell reads, never wrapped and never moved**: `trails` (offered by the door; read by `shell/settings.js`, `shell/archive.js`, `shell/views.js`, `shell/slides.js`;
    given another value by the shared store at lines 158 and 162 and by the answer of another tab), `TR_KEY` (`"portal.trail"`; line 165 asks it too) and `TR_MAX` (200).
  - **Lines that run as the script loads, and stay**: line 114 (the small store read once, inside its `try`) and line 118 (`tabWay(TR_KEY, …)`, which tells the rule of two tabs how the trail is cleaned and taken).
    `tests/test_twotabs.py` line 24 looks in the shell's own files for `tabWay(TR_KEY,`: that line stays where it is, letter for letter.
  - **`wrote` and `trailDrop` stay functions declared in `shared.js`**, offered by its door. `wrote` is asked in 120 lines of 14 files of the shell (`grep -c '\bwrote(' templates/shell/*.js`) and hung as `PORTAL.shell.trail` at line 201.
    It reads `FILE`, `HOSTED`, `location.hash`, the clock, `who.name` (who reads, just above), and writes `trails`, `shPend` (the shared store's, declared below at line 147), the small store, and asks `shSoon`. `trailDrop` reads `shared.on` (`archive.js`).
  - **`trId` is handed on as a value**: line 141 hands it and `TR_MAX` to the shared store of `packages/ground-keeping` (`known: trId, most: TR_MAX`). It writes `id` into the line it is given and gives the same line back: yours does the same, with the same object.
    The ground-keeping piece takes it by name as before; you bring nothing of `ground-keeping` in, and change nothing there.
  - **What has no page in it, and may leave**, a handful of lines: what counts as a line of the trail (`what` and `at` are text); `trId` (the mark of a line by when, what and where); `trClean` (lines that count, marked, each once, newest first, 200 at most);
    in `wrote`: the text cut to 160 letters, "the same thing within a minute is one line", the new line's four names (`at`, `what`, `page`, `who`); in `trailDrop`: which lines are left.
    Expect the row to move in part, small, by hand; if even that cannot be had without risk, advise that it stays whole.
  - **What must not move by a hair**: the order in `wrote` (nothing in a downloaded file; nothing at a host without words; the page read before the text is cut; an empty text ends it; then the minute's rule; then `trails`, `shPend`, the small store, `shSoon`);
    a small store that refuses is swallowed where it is today, and `shSoon` is still asked after it; in `trailDrop` nothing happens where the trail is shared; `shPend` loses the same object (`x !== t`), `trails` the same mark (`x.id !== t.id`).
  - **The names that never change, each held by a kept test, letter by letter**: `portal.trail` in the small store; the four names of a line and its `id` (a `t`, the mark in base 36, the length in base 36); 200 and 160; the first 16 letters of the time for the minute.
    Kept trails of today must read the same tomorrow: a mark worked out by yours is the old one for every line, also for letters outside ASCII and an empty page.
  - **Not of the row, and left alone**: `trailPage`, `trailXlsx` and the two hung names of lines 197 to 201 (step 145), and the shared store (step 145, with what `ground-keeping.md` says stays).
  - **The made script: join `shell-keeping-rules.js`**, as step 56 did: in the tag `shell-app` before `shell.js`, `shared.js` asks it already (`PORTAL.cutShellKeepingRules`, lines 91 and 141), and the helper `old-studio/tests/moved.py` reads every file that script names by itself.
    Recommended: one line takes the piece, beside `WR`; no new name that begins with `cut`, no thin line.
- **Script files.** The page has 119 script files of a ceiling of 120 (`ls old-studio/site/js | wc -l`; `scriptFiles` in `old-studio/tools/perf/budgets.json`, held by `tests/test_split.py`). A made script inside an existing tag adds none.
  Say in your plan and your pull request how many yours adds. Advised: none. The one free script file is not yours: if your move would add ANY script file, stop and ask before you carry.
- **Where a made script stands**: the order of every existing script stays exactly as it is. A made script is read before the script its piece was cut out of.
  `tests/test_icons.py` line 61 holds `shell-canvas` before `shell-icons` before `view-home` before `shell-app`.
- **Since step 310 every made script is written in older words and shortened** (`tools/bridge-older.mjs`; `docs/reference/notes/the-bridge.md`). A check that looks in a made script for what must NOT be there can go blind when the words change: lay the fault in and see it turn red.
- **What must arrive before the first screen** is held at 6,430 KB (`tests/test_split.py`, `beforeAppKB`); `main` stands at 6,351.1 KB by the status file. `shell-icons` and `shell-app` both arrive before it.
  Say what `main` and your branch measure. Before yours is 3 KB over `main`'s, stop and tell the coordinator. Never change the limit.
- **One nudge of a slide** counts 29,773 calls on a quiet `main` of a ceiling of 30,000 (`tests/test_budgets.py`, `old-studio/tools/perf/budgets.json`; the status file's count, not measured again for this brief; a busy machine counts up to 29,909 on `main` itself).
  `shell/slides.js` asks `wrote` in ten lines, and every call of a rule from `wrote` is one call more where a nudge writes a line. Measure BEFORE you push a carried script (the notes say how, in ten seconds), quiet, `main` beside yours.
  If a nudge or its Undo is more than `main`'s, stop and tell the coordinator.
- **The helpers**: 86 names that begin with `cut` and 79 thin lines on `main` by the status file. Say both counts before and after. Recommended: no thin line; at most one new `cut` name, for row 1's made script, if the coordinator takes that way.
- **A downloaded file carries after your move exactly what it carried before**, but for the bridge's own code where a made script joins a tag a file carries. If the program wants to add more to either, stop and tell the coordinator the bytes.
  Open a downloaded dashboard and a downloaded presentation yourself: a slide with icons draws them, and nothing is said that `main` does not say.
- **Neither of your files is one of the ten names of the mark of the rules** (`RULED` in `old-studio/engine/build/portal.py`, line 22), and no name joins it. Show that the mark on your built page is `main`'s, letter by letter.
  **The print of the code** is made of the text of the tags `view-lib-kpi` and `shell-exact` alone: your pieces stand in neither. Show that the two tags of your built page are `main`'s, byte for byte. If either would change, stop and ask.
- **No colour and no currency's sign stands in a part's files** (`tools/check-shape.mjs`): not in code, a test or a comment. No address of a real person either: a test's addresses end in `example.com`.

Before you cut, send the coordinator your plan in ten lines, and wait for the coordinator's word:
one pull request or two, with the risk of each; row by row whole, in part, stays, and why, with the step it goes with; for row 1 where its made script stands, and what a downloaded presentation carries then; how each page thing is handed in;
the kept names that never change, with a kept test for each; how many script files it adds; which older checks you expect to need a line, grouped by kind;
and what your move adds to the page, before the first screen, to a downloaded dashboard and presentation, and to one nudge of a slide and its Undo.
**Advised: one pull request.** The two rows share no old file and no made script, and both are small.

## 4. What not to do, and who else is in these files

- What a person sees does not change. No line of the trail is written that was not written before, none is lost, and none is written twice.
- **The trail is proved old beside new, in a real browser**: `main`'s build and yours at the same address, only the files behind it exchanged. For each case the same `portal.trail` in the small store, letter by letter, and the same rows in Settings. At least:
  - a change written; the same change twice within a minute (one line) and after it (two); a text of more than 160 letters; an empty text; the 201st line;
  - a kept trail that is no list, that holds lines without `what` or `at`, that holds one line twice; a small store that refuses, when read and when written;
  - two tabs, each writing a line: both stand in both; a line cleared by hand in Settings; the same with a shared store that is on (nothing is offered);
  - a downloaded presentation (nothing is written) and the artifact's one file.
  And the icons: the page with its packed block, in a browser with `DecompressionStream` and in one where it is taken away before the page loads: the same icons, by count and by the markup of ten of them.
  Say in the pull request, case by case, what `main` gave and what yours gave. A case you could not try is named as not tried.
- No older check and no older test of any part is changed, removed or skipped. Run `node tools/old-checks.mjs` before every "built". An old check that loads one old script alone turns red when a piece leaves it and is right once it is handed the made script too;
  one that stays green can hold less (the notes say how to find those: wrap what a check looks with, note its line on both builds, then show it what it forbids, laid into the moved lines; read by eye each check that joins files by itself).
  By name, counted today in `old-studio/tests/` and `old-studio/tools/` with `grep -rlE`: 3 files name `shell/shared.js` (`tests/test_dashreads.py`, `tools/check-offline.mjs`, `tools/perf/budget.js`);
  5 hold `portal.trail` (`tests/test_twotabs.py`, `tools/check-served.js`, `tools/check-direct.mjs`, `tools/check-twotabs.mjs`, `tools/make-example.py`); 3 hold `shell.trail` (`tests/rules/retired.txt`, `check-served.js`, `check-twotabs.mjs`);
  `test_twotabs.py` alone names `TR_KEY`; none names `trId`, `trClean`, `TR_MAX` or `trailDrop`. For row 1: the checks named under it above.
  Run all the old check programs, not those a search finds. You do not change one. Name each in the pull request with the exact line it would need;
  your reviewer decides (check behind, or the work wrong), posts the "Check behind" comment on the pull request itself and sends you its lines word for word. Only then you change exactly what it names.
- Nothing outside the rows of your step is moved. No other part is made. `tools/move.mjs`, `tools/bridge.mjs`, `apps/bridge/src/index.ts`, `old-studio/engine/`, `old-studio/functions/`, `old-studio/objects/`, `packages/ground-keeping`, `packages/ground-access`
  and the guards (`tools/check-shape.mjs`, `tools/check-tiers.mjs`, `tools/old-checks.mjs`, `tools/old-studio-checks.mjs`, `tools/plan.mjs`, `tools/memory-check.mjs`) are used as they are.
- Do not edit `CLAUDE.md` (the project's), `AGENTS.md`, the status file, the status report, `docs/history/` or `docs/plan/`. Where a row is wrong or stays, you tell the coordinator what "Rows that stay" and "Tried" should say, and the coordinator writes it.
- Add no second repository to your session. No key, token or real sign-in is asked for or used: every sign-in and every store in your proofs is a stand-in.
- **A fault of the app found on the way is told to the coordinator and not mended**: it becomes a step for after the move.
- **Who else is in these files.** Two pull requests are open: 180 (step 58, its first part, branch `claude/step-58-the-cleaners-move-1-of-4`) and the draft 184 (step 53, its second part).
  Neither has `icons.js` or `shell/shared.js` in hand, nor any other file of this step. Both change `apps/bridge/src/names.json` and the made lists, as every move does:
  `apps/bridge/package.json`, the lock file, `old-studio/engine/scripts.json` with what is made from it, `docs/reference/where-every-file-goes.md`, the built page's marks.
  The rule of the join: whichever is merged later keeps `main`'s `apps/bridge/src/names.json` with its own names added, takes `main` in,
  runs `node tools/bridge.mjs --write --with <that file>` (`--check` is red for a carried name that lost its "moved"), writes the doors anew with `python3 -m engine.doors --write <the files>`,
  never mends a made list or a carried file by hand, runs its checks again, and pushes once; its reviewer looks at the join. An older check both sides changed is joined by hand so that both sides' decided lines stand. The coordinator tells you each time.
  After taking `main` in with a new part: `npm install`, or the session's own gate is red.
  Later steps take the rest of your files and are not yours: the rest of `shared.js` (step 145), the rest of `icons.js` (step 74), `endless.js` for this part (step 64).
- **By the owner's word and what the last moves taught** ("What every coordinator of the move does" in `docs/reference/how-the-move-goes.md`; decisions 82 and 83):
  - "A row never stays only to save work on checks. If that is the only reason, it moves." Whatever you leave behind needs a reason that is not about checks,
    written for "Rows that stay" in the form "- Row N (`file`), in part: <what stays and why>. With step <number>, <what that step takes>."
    What stays of row 2 goes with step 145, which takes the rest of `shell/shared.js`; what stays of row 1 with step 74, which takes the rest of `icons.js`.
  - Where a check would hold less after your move (it stays green and tests less), name it in plain words in the pull request, with the line that makes it whole. The part's own tests are no reason to pass such a check over.
  - Push to your branch after each finished piece, with no pull request until the step is ready. Once the pull request is open, each push starts GitHub's checks anew: push once for each round.
  - Say the size of the page and of a downloaded dashboard and presentation, before and after, and the count of names that begin with `cut` and of thin lines.
  - Count exactly: files, tests, right answers, programs run, cases proved. Never "about".
- `bridge.mjs --check` holds the downloaded files, but not a handed script that asks an old moved name while it loads: line 218 of `icons.js` is such a line. That is why you open the two downloaded files yourself.
- Since step 302 the program refuses a hand-cut piece at its first carrying where the list does not know its name yet; the same command a second time carries it. Say so in the pull request if you meet it.
- Run no long check by hand: not all the old Studio's unit checks, not the full walk. Those are GitHub's: it runs the unit checks on your pull request (about 14 minutes), and each push starts them anew.
  One file of them you do run, whole and alone, before "built": `tests/test_budgets.py`.
  Your session cannot rest with changes that are not pushed: keep what waits for a decision outside the project's folder, commit when all is decided, and push once.
- A choice that is the owner's goes to the coordinator as a question, the recommended answer first. Carry on with what does not depend on it.

## 5. The checks

On your last commit, with their counts in the pull request, each count exact:

- `npm run types`, `node --test "packages/ground-door/test/*.test.ts"`, `node --test "tools/*.test.mjs"`, `node tools/check-shape.mjs`, `node tools/check-tiers.mjs`, `node tools/gate.mjs --ci`.
- `node tools/build-page.mjs` and `node tools/bridge.mjs --check`. In `old-studio/`: `python3 -m engine build`, `python3 -m engine.scripts --check`, `python3 -m engine.doors`.
- `node tools/old-checks.mjs`, and `tests/test_budgets.py` whole and alone: before every "built".
- Say exactly which built files differ from `main`'s and why, and that every other one is the same, byte for byte; the block `ic-data` and the tags `view-lib-kpi` and `shell-exact` among those that are the same.
- All the old check programs once (two at once; `check-twotabs`, `check-totalacts` and `check-twice` alone, they need the machine's memory), each with `main`'s count of right answers or named. Say how many programs you ran.
  `check-twotabs.mjs`, `check-canvas.mjs`, `check-deckfile.mjs`, `check-ownforms.mjs` and `check-direct.mjs` are among them, by their names.
- The blocks of the walk and the pressed points of this part, never the full walk: choose them by their first lines (`node tools/old-walk.mjs --only "<words>"`), name each, and say which were red on `main` too.
  Those of the trail are found in `tools/check-served.js` by `portal.trail`, `trailList` and "what was changed here"; those of the icons by the picker.
- In a browser, beside `main`'s build, going into the shadow roots: home, a presentation with a slide that has icons, its editing screen with the icon picker open, a dashboard, Settings with its list of what was changed here,
  a downloaded presentation and a downloaded dashboard: the same in every element's words, with no error. A picture of each in the pull request.
- What section 4 asks: the trail and the icons old beside new, case by case.

## 6. The report

To the coordinator's session, in ten lines at most: the pull request; which rows moved with the program, which by hand, which stayed and why; which built files differ; the checks with their exact counts; the cases proved, by count, and each that differs;
every older check that is red and the line it would need; what was red and what you did about it; what is broken, unfinished or not checked. The details stand once, in the pull request.
Say in your first line, word for word, whether the app told you at your start "The locks are on". Report "built" as soon as the pull request is ready: your reviewer starts then, while GitHub runs.

## 7. The model

`claude-opus-5-6` at `xhigh`, named by your start. Why more than the least: a move changes what runs, and every move of stage 3 was built so.
