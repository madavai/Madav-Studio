# Status

Rewritten at every step, never added to. What it no longer needs moves to `docs/history/`.
One file a build: a second build has its own, `docs/status-<build>.md`, with these same parts.
It is for agents. The owner reads his own page, which takes "In one line" and "Waiting for the owner" from here (the skill `status-report`).

- The report's link: https://claude.ai/artifact/22nGnXG1HKZp1EWAY2MzG3 (slug `0858c84a-68d0-4f09-8815-00a196a638bc`)
- The Studio's link, where the owner sees the product (step 244): https://claude.ai/artifact/ALnimdxuPuTZs278jcpFXE
  (slug `4ba58e3d-50de-4c49-af52-592a7e00b159`, version `1798751871-fbb9` of 31 December 2026, 21:17 UTC: the Studio built from `main` at `f0bfa3e`, with 20 moves of stage 3).
  Renewed ahead of the rule on the owner's word, "Renew it now" (decision 95); only `index.html` was replaced, the example's files and its abilities stayed.
  The build is `main`'s built page byte for byte and was opened first, served as UTF-8: the home screen, no error but two files not found (404), not looked into.
  It is renewed again when stage 3 has closed (decision 56).

## In one line

Stage 3, the ground is drawn out, is being built: 31 of its 35 moves are Done in the plan; one more is partly in.
  The newest are the first part of step 59, the second move of the cleaners (pull request 196), and step 53, the last move of Keeping (pull request 197): backup and restore, earlier versions and a person's own work between devices are in the new project. Nothing a person sees has changed.
The page weighs 6,366 KB before the first screen, under its limit of 6,430 KB. The full walk of 1 January did not pass, for two checks of its own that are behind and no fault of the app.

## Which build

The move: the Studio that exists is moved into this project, into three tiers, in TypeScript. Stage 3 of 11, "The ground is drawn out", is being built. Stages 1 and 2 are closed, each on a full walk that passed.

## Who coordinates

`session_01R7sWUKw66hDGnuRizbE6cY`, the seventh coordinator of the move, since 2 January 2027, 05:22 UTC, when the sixth (`session_01R7sWUM1cUyQGuyP3sUPacT`) answered that it has stopped. It was told "The locks are on" at its start.
Every coordinator's session has the Madav-Studio repository alone and never adds a second (decision 59). Model: `claude-fable-5-2`. Read first: `docs/reference/how-the-move-goes.md`.
The chain of sessions: the seventh is at depth 6 of 8, its workers at 7. The eighth could start no workers, so the owner starts that one (the skill `handoff`, "When you cannot start it yourself").

## Merged

- Stages 1 and 2, and stage 3 up to the first cut of the sheet: `docs/history/handover-the-move-2026-12-30-fourth.md` and the steps themselves. Stage 2 closed on the full walk of 29 December (run 52587241642 on `03caa9d`).
- Stage 3, 31 of 35 moves Done (steps 30 to 54, 56, 57, 58, 62, 63 and 64, whose one row stays whole), each with its reviewer's signature under "Tried" and its "Rows that stay" on its step: figures 1; Words 1 to 6; Counting 1 to 5 (the last: pull request 143, `f9a5d12`);
  the sheet's own rules (three cuts); the switchboard; who may see and change (pull request 174, `4a4a289`); Keeping 1 to 3 (pull requests 154 and 158; 161, 166 and 169; 173, `6f2edc4`); Reading a file 1 to 3 (pull requests 145; 150 and 152; 155 and 160, the last `7d331a8`); 
  Formulas 1 to 3 (the engine: pull request 139, `88e369b`; the last: pull request 146, `2914be0`, the first merge of the sixth coordinator).
  The parts: `packages/ground-figures`, `ground-words`, `ground-counting`, `ground-sheet`, `ground-switchboard`, `ground-formulas`, `ground-reading`, `ground-keeping`, `ground-access`, `ground-links`, `ground-values`, `ground-door`. Their notes: `docs/reference/notes/`.
- Beside the moves: the program of a move (step 300), strict made scripts (302), the rows that stayed and the helpers' counts on the owner's page (305, 307), the list of checks that hold less (306), 40 of them made whole (309), the made scripts shortened again (310, pull request 136, `a58b2f0`).
- What each pull request of 31 December was, word for word as this page held it: `docs/history/handover-the-move-2026-12-31-fifth.md`.
- On `main` now: `beforeAppKB` 6,366.3 of 6,430; 92 `cut` names, 79 thin lines (the owner's page says 68 until step 320 mends its count); 119 script files of 120 (a way to take one back: the first move of Formulas, "Tried"); one nudge of a slide 29,773 of 30,000; a scroll through data 83,392.

## Running

`main` is at `8077d76` (pull request 197, Keeping's last move) and the papers after it. Pull requests 201 (row 3 of step 59) and 202 (step 55) are open and under review. Two workers and two reviewers run: row 3 of step 59 (`claude-fable-5-2` at `medium`) and step 55 (`claude-opus-5-6` at `xhigh`).

- Step 59, the second move of the cleaners (ten rows into `packages/ground-values`), in THREE pull requests: brief `docs/briefs/059-the-cleaners-move-2-of-4.md`, branch `claude/step-59-the-cleaners-move-2-of-4`.
  The first, 196 (rows 1, 2 in part, 4, 5, 6, 8, 9 and 10), merged on 2 January, 15:00 UTC as `291c948`, signed for that part alone; the print of the code went from `81a52c7bfa` to `1a8281d1cc`.
  The second, row 3 (`filelook.js`, the logo's cleaner, a safety door; its twin stands in the server's `store.js`): NEW worker `session_01R7sWUKp5vC4FaKxBbuRKU2` since 15:00 UTC on `-2`, `claude-fable-5-2` at `medium`.
  Its plan was accepted at 15:10 UTC: the row whole, one text with the store held as for the emblem's rule.
  Built 16:37 UTC as pull request 201, head `3f93203`: 6,367.87 KB, 93 `cut` names, neither mark changes; 8 lines in 6 older checks and one of the bridge's tests proposed. Reviewer `session_01R7sWUM2zpqciHYJ4sQJe8z` (`claude-fable-5-2`) since 16:38 UTC.
  The third, row 7 (`ingest.js`, it changes the mark of the rules), by a NEW worker on `-3` with `claude-fable-5-2`, after the second is merged.
- Step 55, the second and last move of Links (`chapters.js`, `viewlink.js`; both cut by hand): brief `docs/briefs/055-links-move-2-of-2.md`, branch `claude/step-55-links-move-2-of-2`. `viewlink.js` changes the print of the code once more.
  The form of a link is a promise: one made by either build opens the same in the other. Worker `session_01R7sWUJgPnJuiGfmx3b92TQ` since 15:46 UTC; built 17:13 UTC as pull request 202, head `b010128`: both rows in part; the print of the code goes from `1a8281d1cc` to `2c444a0a4c`; 6,368.46 KB, 93 `cut` names.
  Two older checks red, one of them this project's own `tools/bridge-held.test.mjs` 103. Reviewer `session_01R7sWUJLJ3x8YwErzwFzcxw` since 17:13 UTC.

## What comes next

- **Every new coordinator reads `docs/reference/how-the-move-goes.md` first**: "The owner's rules for the move" and "What every coordinator of the move does". Then "Project rules" in `CLAUDE.md`, and decisions 82 to 103 in `docs/decisions.md`.
- **Which model** (decision 103, the owner on 2 January): `claude-fable-5-2` at `medium` for the complex pieces, worker and reviewer: row 3 and row 7 of step 59, step 338; `claude-opus-5-6` at `xhigh` for the others. The brief or the start says which and why.
- **How many workers at once** is the coordinator's to decide, up to five, whenever it is safe (decision 94): no move before the one it waits for is merged, no two workers in the same files. `CLAUDE.md` is not changed, for decision 89 neither: "Do not change anything in CLAUDE.md."
- **What waits for what**: 60 after 59, 61 after 60; their briefs are written and their rows put right (2 January), neither is Building yet. Step 60: ONE pull request, `claude-opus-5-6`; its rows 2 and 3 change the print of the code, so not beside step 55.
  Step 61 (two parts of `canvas.js`, both safety doors, carried by every downloaded file): TWO pull requests in turn, row 2 first, `claude-fable-5-2`; all by hand, never the program without `--dry`.
  Also: the third part of 59 after its second (never two workers in one part); no two open moves that change the same mark or print (55 the print, row 7 of 59 the mark).
  `node tools/plan.mjs --next`. A step is set to Building in the papers, and those merged, BEFORE its worker starts: the start lock reads `main`.
- **Told to the owner before it merges**: step 55 changes the print of the code once more; row 7 of step 59 the mark of the rules. Each in its "Merged:" line too.
- **When the last move of stage 3 is merged** (left: 55, 59's rows 3 and 7, 60, 61): steps 312, 317 and 320 by one worker and one reviewer; step 327 and step 338 each by a worker and a reviewer of its own
  (338 with `claude-fable-5-2`, and only with the two facts from Madav's side; its way in is NOT in the papers, the repository is public: it stands in the seventh coordinator's session, the reviewer's messages of 13:13 and 13:17 UTC; the same holds for step 346, the reviewer's message of 16:46 UTC).
  Then the stage's full walk; the forecast (step 308); the Studio's link renewed; stage 4 read back to the owner, with his question on the home of `endless.js`.
- **The page's weight** grows by about 1.7 KB a move: 6,366.3 KB on `main`, of 6,430; five pieces are left in stage 3, so about 6,375 at its end. If the moves left would pass it, stop and tell the owner first: a shortening step as step 310 was.
- **No full walk has run on**: steps 49 to 52, 56, 53, 54, 58, 62, 63, and what is merged of 59 (the walk of 1 January ran on `1c58899`, 21 moves in). The stage's own walk covers them.
- **For the plan**: row 6 of step 79 still names `sketch.for-object-chart.js`, never made. No step has a row yet for: the rest of `pictures.js` (reads and draws a picture); what is left of `brand.js` for the shell (the company's names, words and colours, the object on the shared name;
  `isObj` and the three `keptRules` lines, left by step 58);
  the 19 lines of `deckread.js` that make the reader (step 105 takes two of its three askers). Row 3 of step 107 and row 7 of step 58 were put right on 1 January (`brand.js` itself, today's lines).
- **Rows that name a file never made**, with today's lines: row 6 of step 102 (`versions.js` 29-47), row 6 of 134 (`workspace.js` 171-219), row 5 of 137 (`shell/mine.js` 27-148), row 7 of 143 (`workspace.js` 53-165).
- **When a brief is written**: where a step's row names a file for another part's stretch (`*.for-*.js`) that was never made, the row is put right first, in the form `Take \`<the old file>\`: what is left of it, ...` (`node --test tools/move.test.mjs` holds the form).
  Done for `ingest.js` on step 48 too, with today's lines. Open for it: row 9 of step 50 and the cleaners' row still name `ingest.for-ground-keeping.js` and `ingest.for-ground-values.js`, never made.
  Open: the rows that name stretches of the fourth and fifth moves of Counting (in the moves of the cleaners, the chart's forms, Hand on, Find) and of later moves.
- **What every reviewer's start says** since today: sign each step by its own number (decision 85); name each check that holds less or say none does (decision 83); a row never stays for the checks alone (decision 82);
  lay faults into the parts through `bridge.mjs --write` in the forms written today, and do not go by which checks are red: a check that looks in a made script for what must not be there goes blind when the words change (step 310's sentence stands on the list's page).
- **Papers**: tested by GitHub, merged by the coordinator without a reviewer (decision 89). Before pushing papers: `git fetch`, take `main` in, `node tools/report.mjs`, the shape check and the gate each alone, and `node --test tools/move.test.mjs` when a plan's row changed.
  Papers are held back while a move's pull request is about to merge and changes the report; a move's worker takes `main` in with its one push.
- **GitHub's "checks" job** is sometimes red for a refused reading of the comments (403): run that one job again once (step 311 mends it after the move). A reason in a "Check behind" line that is too short is refused too.
- **The full walk of 1 January** (run 53090164186, `1c58899`, 21 moves in): unit check files 208 ran, 202 green, 5 red beside others and right alone, 1 skipped; pressed points 523, 514 green; blocks of the walk 559, 541 green; blocks on the app page 240, 228 green.
  Red and new by its own list, 5: four are the two blocks of step 312 (939 and 3546, each on the walk and on the app page; the list calls them new because `tools/old-red-known.json` does not hold them),
  and one is the pressed point `F466`, a check that went behind at the turn of the year (the app writes a stamp's year when it is not this year's): step 317. Red and known 27; red beside others and right alone 12.
  Not found out: block 17044, "A table on a dashboard as on a slide", stopped once on a null element beside others and was right alone; `F354`, `F263`, 17044 and 40539 are new on the right-alone list and not yet on the page of the red checks.
  "Reading in parts" (line 3486, the empty field `face`) is entry 5 of `docs/reference/the-red-checks.md`, an old known red, not step 312.
  The stage's own walk is still due when stage 3 closes; steps 312, 317 and 320 are mended together just before it, by one worker and one reviewer (decisions 92, 97 and 99); step 327 too, by a worker and a reviewer of its own, since it changes what the product does (decision 100).
- **Step 308** (the forecast, `docs/pages/the-forecast.md`: stage 3 closes about 5 to 7 January 2027): renewed at each close of a stage; Done at its first renewal.
- **Kept on the owner's word** ("Keep them."): `docs/materials/2026-12-30-five-observations.md`, and the briefs of the second move of Counting and of the rows that stayed.
- Small things open: `where-every-file-goes.md` says "Files that have moved: 110" where 115 rows say moved whole; no step names the 47 lines left of `formula.js` (for step 77), nor lines 76-92 of `assist.js`, the app in Madav's own window (for step 115; its sentence stands in pull request 195).
- Small things open (pull request 190, papers): "unit checks / 8" hung for 35 minutes with a browser left open and was stopped and started once more at 10:25 UTC; the machine says nothing of which check until it ends.
- Small things open (from pull request 178, seen by its worker and its reviewer): on a busy machine `main` itself counts 29,871 and once 29,909 calls for one nudge of a slide, of the ceiling of 30,000: the 98 calls of a timer of `portal.workspace` fall into the step. Quiet, it is 29,773.
- Small things open (from the reviewer of pull request 161): if the helper `old-studio/tests/moved.py` also read `shell-speak-rules.js`, ten of the rows step 37 left on the list of checks that hold less would be whole (tried green, no fault laid in yet);
  `test_scales` asks only that what was drawn is right, never how many, so a chart that never appears would pass.
- Small things open: `tools/bridge.test.mjs` line 382 was red once on papers (pull request 153): it counts the names on the page, 316 where it had counted 318, while scripts still come in after the first screen; a count that hangs on timing, for the page of the red checks.
- Small things open (from step 48): the signature of pull request 150 said no check held less, and two did (`test_versions` 32, `test_pictures` 55); pull request 152 closed both, and step 48 says so;
  the guard of older checks does not see a changed check program in `old-studio/tools/` (step 329, a tool's fault; only the reviewer holds those);
  `tools/move.mjs`, lines 297 and 419, still say "eight files" where the mark of the rules has ten names; so do lines 134 and 151 of `docs/reference/how-the-move-goes.md`.
- Small things open (from the reviewer of step 47): the table of 18 colour names stays in `canvas/tabletools.js` for the third move of the table, whose home is under the same guard against colours: that move decides where it stands;
  `bridge.mjs --check` does not see a reader carried into every downloaded file (a check of the part holds it now).
- Small things open (from the reviewer of step 42): `mean` and `over` stop with an error when handed a frozen running state, where they passed over the write before; nobody hands one, and the part's page says it;
  line 332 of `tools/bridge.test.mjs` needs another example when `motion.js` moves.
- Small things open (from the reviewer of step 46): `docs/reference/notes/the-bridge.md`, line 71, says `test_grid` is kept from going blind; it was not, and step 46's lines closed it for every part;
  the last row of `ledger.js` (step 41) is written "moved whole" and that of `wired.js` (step 46) "in part", though both stand the same way: one form for both;
- Small things open, older: `docs/reference/how-the-move-goes.md`, lines 141, 217 and 219, describe `shell/languages.js` and `speak.js` as they were; the rows of `shell/speak.js` and `shell-words.js` in `where-every-file-goes.md` name `apps/studio` as home on a reviewer's advice, in no decision,
  and no step takes them yet; on `docs/pages/rows-that-stayed.md` the third row of the first move of figures lacks its "Goes with".

## The short list of the handover

Handed over by `session_01R7sWUM1cUyQGuyP3sUPacT`. What this page held before: `docs/history/handover-the-move-2027-01-02-sixth.md`.

### Decided for the owner since the last handover

- By the owner himself: the Studio's link renewed ahead of the rule (decision 95); a full walk after step 48 (96); step 317 with step 312 at the end of stage 3 (97); step 323 after the whole move (98); step 320 at the end of stage 3 (99); step 327 at the end of stage 3 (100).
  On 2 January he said again: up to five workers where it disrupts nothing, by the coordinator's judgment (decision 94 already).
- By the coordinator, each told to him: step 51 in three pull requests with one made script; what stays of `shell/drive.js` with the first move of the shell; rows that run on the server stay whole (steps 50, 56, 58);
  `after` stays in `views/sheet.js` (step 52); the join's rule is carried in `keeping-app-alone.js` and `join.js` stays one line (step 53);
  the table's cleaners move with one change of the mark of the rules, and row 6 of step 53 with one change of the print of the code: each makes kept work be worked out once more, with no loss.
- About 150 more older checks were changed over steps 42 to 58, every one decided by a reviewer, none by a builder.

### Faults found since the last handover

- In the product, none that the move caused. Old faults written as steps for after the move: steps 313 to 316, 318, 319, 321 to 326, 328, 330, 332 to 337, 339 to 346.
  Placed by the owner: step 317, step 327 and step 338 (decision 101) at the end of stage 3, steps 323 and 331 (decision 102) after the whole move.
- In the move's own tools: the count of thin lines (step 320, the owner's page says 68 where 79 is true); the guard of older checks does not see a changed check program in `old-studio/tools/` (step 329);
  on a busy machine `main` itself counts up to 29,909 calls for a nudge of a slide, of 30,000 (a timer falls into the step; quiet it is 29,773).
- The sixth coordinator's own: it told a worker to build a second pull request on a second branch, which the lock refuses (about half an hour lost; the rule stands in `how-the-move-goes.md`);
  it asked the owner a question before giving him the walk's result; it passed on a worker's unproved sentence about a wide table and corrected it;
  it tried to start three workers before their steps said Building on `main`, and lost about half an hour (the rule stands in `how-the-move-goes.md` now).

## Waiting for the owner

- Before step 338 is built (end of stage 3, decision 101), two facts from Madav's side: does Madav already forbid other pages to hold a product; and what is the address of the page that holds a product, and is it always the same?

## Questions waiting for their step

- For the second part of the cleaners' first move: the emblem's rule (row 7) is held today as ONE TEXT with `store.js` by `test_doors.py` 36, 37, 55 and `check-store.mjs` 310-313; once it is TypeScript that promise needs another way to be held: the reviewer's decision, possibly the owner's.
- For the owner, before the move that takes `rowfit.js` and `away.js` (before step 69, the first that moves a script which asks for it; step 97 needs a row for it):
  is the home of `endless.js` the ground's door (decision 47) or the screen's tools? It hears and patches the page, and a part of the ground names no page; three things ask it, and a thing may not use a tool.
- Freed by the table's rules and not yet moved: rows 4, 5 and 6 of the first move of Counting, and row 3 of the first move of figures; what each still needs stands in `docs/reference/notes/ground-sheet.md`.
- For the program (`tools/move.mjs`), limits found and not mended: it cuts few stretches by itself (most are cut by hand and carried by it); a hand-cut piece is refused at its first carrying and carried at the second run, and its sentence misleads;
  `--dry` said 0 refused for step 46 where the real run refuses;
  `--only mark` marks a stretch as moved whole where a part stays (the rows of `brand.js` and `judge.js` in `where-every-file-goes.md` are put right by hand after it); it writes `PORTAL` where a script knows only `G.PORTAL`.
- `docs/reference/where-every-file-goes.md` has fewer rows than git has files: new built scripts in `site/js` get no row. For whoever keeps that list.
- For the page of the red checks: `test_scales` and `test_ownwords` are red beside others in most runs on GitHub and right alone; both want their entry there, with their steps (298 and 287).
- Before the first step of stage 4: the step that lets a thing say its own kind is cut into one small step a thing, with new numbers, and read back with the details of stage 4 (decision 79; the list is `docs/reference/where-a-kind-is-named.md`).
  And: may a thing use another thing, a tool another tool, a layout another layout? The table "The parts, by tier" in `docs/reference/the-project-it-moves-into.md` names none, so the guard refuses them.
- Before each of stages 4 to 11 begins: its details are read back to the owner (decision 44). Before the first step of stage 10: its details were written without a talk with him.
- Older ones (two steps of later stages, the step that takes the old page builder away, the brief of the step that builds the shell, the project template): under "Questions waiting for their step" in `docs/history/handover-the-move-2026-12-30-fourth.md`.
