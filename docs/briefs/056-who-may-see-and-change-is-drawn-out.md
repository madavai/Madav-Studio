Step 56: Who may see and change is drawn out

- Build: the move. Its status file: `docs/status.md`.
- Coordinator: `session_01R7sWUM1cUyQGuyP3sUPacT` (the sixth). You report there, and ask there.
- Branch: `claude/step-56-who-may-see-and-change`, your ONLY branch. Pull request: "Step 56: Who may see and change is drawn out". It holds step 56 alone, 5 rows.
  A lock holds a session to one branch, and refuses every commit once a pull request of that branch is merged.
  Should the step come in two pull requests, you build the first alone, and a NEW worker builds the second on `claude/step-56-who-may-see-and-change-2`.
- Your start names the step as "step 56", this branch, the tag `worker`, the model and the effort: a start without one of them is refused.
- Model: `claude-opus-5-6` at `xhigh`. More than the least, because a move changes what runs, and this part says who may see and change: a mistake here shows a person what they should not see.
- Step 51 is merged in all three of its pull requests before you start (161, 166 and its third, the pure bits of `shell/slides.js`). If the third is not on `main` when you read this, stop and say so.
- Written on 1 January 2027, about 20:00 UTC, on `main` at `9c1316a` with the papers `99f3380`. Every number here is of that hour, each with the command that gave it: look again after you merge `main`.
- Rows 3 and 4 of the step were put right on 1 January 2027, after this brief was drafted (step 50 took nothing out of `store.js`). By the coordinator's word, unless your plan shows otherwise: rows 1 to 4 run on the server and stay whole, with step 148, as row 1 of step 50 did.

## 1. Why

It builds step 56, `docs/plan/056-who-may-see-and-change-is-drawn-out.md`. Read its top and "What is always true" in `docs/blueprint.md`, and no other step.
Every line of "Good looks like" and "Ifs and buts" is yours to make true. What the reading found for this part: `docs/materials/reading/ground-access.md`; what the part is meant to be: `docs/reference/tier-3-the-ground.md`, "Who may see and change".
Read first "The owner's rules for the move" in `docs/reference/how-the-move-goes.md` and "Project rules" in `CLAUDE.md`: stability comes first, and they hold for you.
Read on that page, whole: "How one part moves", "How a part is put on the bridge", "A door", "What a moving step has to know, beyond the bridge", "A move with the program" and "Which checks, and when"; `docs/reference/the-framework.md` for what the ground may use;
and, whole, every file in `docs/reference/notes/`. `docs/reference/notes/ground-keeping.md` says how pieces of the shell were moved by steps 50 and 51, `shell/shared.js` among them: read it first and twice.
**For this part above all: no rule becomes looser, and none is skipped, on any path.** Who is refused today is refused after your move, at the same moment, with the same words, whatever fails on the way (no answer, a late one, a broken one, a store that refuses).
Where the old lines let somebody through, yours let the same person through and nobody else; where you are not sure, the stretch stays and you ask. You mend nothing, an old fault included.

## 2. What the owner will see

- Nothing new on a screen: the Studio opens and behaves as before. An editor has every tool; a viewer reads, filters, searches and downloads, and finds nothing to upload, edit or arrange, exactly as today.
- In his status report, the step is done or done in part, and `packages/ground-access` is a part of the ground if a piece moved.

## 3. What to build

Where it lands (the skill `add-feature`): the NEW part `packages/ground-access`, agreed with stage 3 (decision 73), in the shape of a part (`CLAUDE.md`, `package.json`, `src/`, `test/`), copied from `packages/ground-keeping`, its front door `src/index.ts`. After making it: `npm install`.
Its row in the tiers stands already (`docs/reference/the-project-it-moves-into.md`, "The parts, by tier"), and `tools/check-tiers.mjs` judges a part by the first word of its name: you add nothing there.
The ground may use other parts of the ground only, and a part of its own tier is handed in by name, never brought in (only its types: `import type`).
The carried files in `apps/bridge/src/carried/`, the made scripts in `old-studio/templates/`, the rows of `docs/reference/where-every-file-goes.md`: written by the program, never by hand.
Make the part only once the coordinator has answered your plan: if no piece can leave without risk, no part is made and the whole step stays.

1. **Use the program for the routine**, as "A move with the program" says. `node tools/move.mjs 56 --dry` said today "5 refused, 0 to do" and changed no file:
   rows 1 to 4 "is no script of the old page. The program moves scripts of old-studio/templates/ alone"; row 5 "the file changed after these lines were read": it wants `--lines 5:46-89`.
   You write each piece as TypeScript, with its types, doing exactly what the old lines do: no behaviour is changed, mended or tidied, an old fault included.
   A carried part runs where the old scripts run: nothing newer than they use (no `?.`, no `??`); `apps/bridge/test/what-a-browser-needs.test.ts` holds it. `--dry` can say 0 refused where the real run refuses.
2. **A row the program refuses**: never loosen a refusal, and never change the program to make a row pass. A row it still refuses is yours to judge:
   it can be moved by hand, exactly as "How one part moves" and the bridge page say, with the same care and the same checks; or it cannot leave yet without changing what the Studio does:
   it stays in the old folder, untouched, and you send the coordinator its row, the program's sentence and your advice. A step with rows left behind is still accepted.
3. **Tests of the part** in `packages/ground-access/test/`, which fail without the piece: for every piece, the old answers, old lines beside new on many values (also empty, broken, very large, odd types, a list that is no list, a role of another word).
   **Each moved function has a kept test that fails when the function is emptied**: empty each one once, see its test turn red, and say the count.
   **Every refusal has a kept test of its own, written out**: who is a viewer, and when; each is laid in as a fault once (the rule made looser by one case) and seen red. Say the count of refusals and of faults laid in.
   `test/values-alone.test.ts` comes with the copy and stays unchanged in what it refuses: `document`, `window`, `fetch`, `crypto`, `location`, `localStorage`, `setTimeout`, `Date` and more.
4. **The part's own `CLAUDE.md`** (60 lines at most): what it does, its front door, its checks, what is handed in, and that the page's rule is a convenience and the store's is the lock.
5. **The notes for the next worker** (decision 77), in a file of their own that begins with you: `docs/reference/notes/ground-access.md`. Only what is new beside the other notes:
   which refusals of the program you met, how each page thing is handed in, which old checks needed what, every place where the old code decides by something the page or the asker could change (the list below, made whole), the time it took.
   Hand the program its name with `--also`. You do not write on `how-the-move-goes.md`. A fault or a limit of the program you find is told to the coordinator, not mended here.

Its five rows are stretches of three old files, 228 lines together (58, 9, 59, 58 and 44). Four of the five run on a server.

- **Rows 1 to 4 are two files that run on a server, not in the page.** `functions/api/assist.js` (193 lines) and `functions/api/store.js` (1,269 lines) are modules the web address runs.
  The page builder copies them there as they lie, three files by name (`FUNCTIONS` in `old-studio/engine/host.py`, line 49), with no step that joins or shortens them; `store.js` brings in `objects/rules.js`, which the store's own Worker runs too.
  The bridge carries a part into the page, on the shared name `PORTAL`: there is no page and no shared name on a server. `old-studio/engine/` and `old-studio/functions/` are closed to you.
  Row 1 of step 50 (`merge` in `store.js`) stayed whole for this reason, "with step 148, which takes the rest of `store.js`": `docs/reference/notes/ground-keeping.md`, its first table.
  **Say in your plan, as a question with the recommended answer first, what you advise. Most likely all four stay whole, untouched by a letter, with step 148**, and the coordinator answers. Nothing of them is moved, copied or written a second time on a guess.
  Both files are as they were read: `git log --oneline -- old-studio/functions` shows one commit, `bb03799`, the copy. The rows' lines are right today:
  - Row 1, `assist.js` 99-156: the note, `WHO_KEYS`, `whoBytes`, `whoJson`, `whoSet`, `whoKeys`, `who`, `foreign`, between the marks "who is asking: begin" and "end". It remembers (`WHO_KEYS`: the sign-in's keys, an hour), and asks `fetch`, `crypto.subtle`, `atob`, the clock.
  - Row 2, `assist.js` 33-41: `editor(roles, by)`. It asks `hex` (line 31) and `crypto.subtle`.
  - Row 3, `store.js` 918-976: `hex` (line 1133 asks it too), `editor`, `rolesOf` (reads `roles.json` beside the page through the host's `ASSETS`), `groupsOf`, `roleOf`, `NO_TOKEN`, `maySave` (it answers with the host's `Response`, through `json` of line 1125).
    `maySave` is asked at lines 996, 1053, 1165 and 1262, `roleOf` and `rolesOf` by `whoAsk` (1231-1238), `who` and `foreign` by `onRequest` (1242, 1245).
  - Row 4, `store.js` 1064-1121: the same text as row 1, letter for letter. `tests/test_doors.py` (lines 85-86) and `tools/check-assist.mjs` (line 107) hold the two the same, by the two marks; `tools/check-store.mjs` brings `editor`, `who`, `roleOf` and `foreign` in by name.
  - Rows 1 and 4 are one text twice, and row 2 is the first function of row 3 again. Making one what is written twice is stage 8 and not yours.
  - **An old fault that is known, and stays: step 230.** With roles by the company's groups, the assistant's `editor` (row 2) takes everyone who is signed in for an editor, where the store's `roleOf` says viewer
    (tried today in Node with `{ by: "groups", … }`: `true` beside `"viewer"`). It is carried as it is. Never make the two rules one, and never let row 2 ask `roleOf`.
- **Row 5 is the page's half: `shell/shared.js`, "who is reading".** The file has 464 lines today, its door 17 (`wc -l`; it had 491 before step 51's second pull request took the shared store out below this stretch).
  The stretch stands at lines 63-106 of the file as it lies, 46-89 without the door, as the row says: from the note "who is reading" to `PORTAL.shell.viewer = viewer`. One of the 21 parts of `shell.js`, the script `shell-app`; no part says strict, and every made script is strict.
  The page's rule is a convenience and no lock, by its own note: a viewer still receives the page with its data, and the store is the lock. It is still what a viewer sees and is offered, so it is moved with the same care. What is in the 44 lines:
  - **Values the whole shell reads, never wrapped and never moved**: `RO` (read from the page's block `ro-data` as the script loads), `who` (`role`, `name`, `known`; written in five places of the stretch), `whoIn`. `shell/settings.js` reads `RO` and `who` by the door.
  - **`viewer()` stays a function declared in `shared.js`, exactly as it stands.** Its own note says it is "also asked while the page is put together, before who reads is known": it is asked before its lines have run, so a `var` in its place would be empty then and the page would stop.
    66 lines in 18 files of the shell ask it, and ten files name `shell.viewer` (`grep -c 'viewer()' templates/shell/*.js`, `grep -rl 'shell\.viewer' templates`). A thin line is one more call each time, and one nudge of a slide has 227 calls left: no thin line for it.
  - **Lines that run as the script loads, and stay**: 68-69 (`RO` read), the `if` of lines 79-98 (who is asked, the wait of 1,200 ms, the first `whoSet`), 105-106 (`PORTAL.shell.who` and `PORTAL.shell.viewer` hung). They hang and ask the same things at the same moment, in the same order.
  - **The page's things, each handed in as a question with a type of its own (`…Ask`) by the line that stays**: the block `ro-data`, `SNAP`, `HOSTED`, `FILE`, `location.protocol`, `fetch`, `crypto.subtle`, `TextEncoder`, `setTimeout`, the small store, `caches`,
    the attribute `data-viewer` and the three painters (`paintSec`, `paintEdit`, `paintUp`). Say in your plan what is handed in and by whom.
  - **What has no page in it, and may leave**, about ten lines: the role until the sign-in is known (`byGroups || RO.others === "viewer"`: a viewer, else an editor); how the store's answer is read (`you` trimmed and in small letters; a role taken only when it is `editor` or `viewer`);
    how the sign-in's own answer is read (`email`); the role by the two lists (an editor's mark first, then a viewer's, else as it was);
    a hash written as letters (`whoHash`'s second half); whose offline copies are cleared (`signedAs`: another mark than the kept one, names that begin `portal-`);
    what `PORTAL.shell.who()` gives (`role`, `name`, `known`, `on`). Expect the row to move in part, small, by hand; if even that cannot be had without risk, advise that it stays whole.
  - **What must not move by a hair**: the order of the condition of line 79 (each thing is asked only when the one before it held: `crypto.subtle` is never read where `window.crypto` is missing);
    the order of the answers (a role that comes after the wait is shown when it comes, `whoLate`; before it, once); which failure is swallowed where (the groups' asking has a catch of its own, the lists' has none and ends in the wait's second answer); no turn more in any chain of answers.
  - **The names that never change, each held by a kept test, letter by letter**: `portal.signed` in the small store;
    the addresses `/api/store?who=1` and `/cdn-cgi/access/get-identity`, both asked with `credentials: "same-origin"`; the block `ro-data` and its fields (`on`, `by`, `others`, `editors`, `viewers`);
    the attribute `data-viewer`; the words `editor`, `viewer`, `groups`; the wait of 1,200 ms; the four names of `PORTAL.shell.who()`.
- **Every place where the old code decides by something the page or the asker could change is named, and none is changed.** Write the list whole in the pull request and in the notes, row by row, with its line. What reading found today, as a start:
  - in the page: the block `ro-data` (`on` switches the roles off, `others`, `by`, both lists); `who.role` itself and the attribute `data-viewer`;
    `SNAP`, `HOSTED`, `FILE` and `data-file` (each ends the asking, and an editor stays); not `https:`, or no `fetch`, `crypto` or `TextEncoder` (the same);
    an answer that fails or comes late (the role until then stays: an editor where `others` is not `viewer` and the roles are by lists); the role by lists worked out in the page from the two lists it holds; `portal.signed`, which the page writes itself.
  - on the server: until the host's two settings are set, the address is the header `cf-access-authenticated-user-email`; roles that cannot be read, or two empty lists, make everyone an editor; `foreign` goes by `Origin` and `sec-fetch-site`, which only a browser sends truly;
    `maySave` refuses nobody while the settings are not set and the roles cannot be read; the groups are read from the claim named in `roles.json`, at the token's top or under `custom`; step 230 above.
  These are how the Studio stands, some by design and written in the old notes. You report them; you mend none, and you tell the coordinator at once if you find one that lets a person see or change more than the old notes say.
- **The made script: none new.** The page has 119 script files of a ceiling of 120 (`ls old-studio/site/js | wc -l`; `scriptFiles` in `old-studio/tools/perf/budgets.json`, held by `tests/test_split.py`). Your move adds no script file.
  Recommended: your piece joins `shell-keeping-rules.js`, the one made script of the shell's pieces, in the tag `shell-app` between `shell-speak-rules.js` and `shell.js` (its carried file: `apps/bridge/src/carried/shell-keeping-rules.ts`).
  A made script may hold pieces of several parts (`sources-columns-changes-headings.js` holds three parts'), it costs no bridge code a second time, and the helper `old-studio/tests/moved.py` reads every file that script names by itself.
  The other way, a made script of its own in the same tag (`shell-access-rules.js`), adds no script file either, but about 2 KB, one more name that begins with `cut`, and a line in `moved.py`, which is an older check's helper. Say in your plan which, and why.
  The one free script file is not yours. Step 54 (Links, a new part too) may be built beside you and is the one that may need it; if your move would add ANY script file, stop and ask before you carry.
  If both ever wanted one, only the first merged has it: the other joins an existing tag, or the coordinator takes one back (step 44, "Tried": "a way without the new file exists and is kept for when a move would pass 120").
- **Where the made script stands**: the order of every existing script stays exactly as it is. A made script is read before the script its piece was cut out of, in the same tag. `shell-app` has `data-part` and is read before the first screen.
- **Since step 310 every made script is written in older words and shortened** (`tools/bridge-older.mjs`; `docs/reference/notes/the-bridge.md`). A check that looks in a made script for what must NOT be there can go blind when the words change: lay the fault in and see it turn red.
- **What must arrive before the first screen** is held at 6,430 KB (`tests/test_split.py`, `beforeAppKB`); `main` stands at 6,346.35 KB (worked out today from `old-studio/site/index.html` and `site/js/` by the sum of that test's line 78).
  Say what `main` and your branch measure. Before yours is 3 KB over `main`'s, stop and tell the coordinator. Never change the limit.
- **One nudge of a slide** counts 29,773 calls on `main` of a ceiling of 30,000, and its Undo 28,388 of 29,000 (`tests/test_budgets.py`, `old-studio/tools/perf/budgets.json`; the two counts are the coordinator's of today, not measured again for this brief).
  `shell/slides.js` asks `viewer()` in seven places. Measure BEFORE you push a carried script (the notes say how, in ten seconds). If either is more than `main`'s, stop and tell the coordinator.
- **The helpers**: 85 names that begin with `cut` and 68 thin lines by `node tools/move-helpers.mjs` today; 77 thin lines is the truth (nine that hand on are not counted: step 320). Recommended for yours: no thin line, and no new `cut` name if you join the made script.
- **A downloaded file carries after your move exactly what it carried before.** A downloaded dashboard has nothing of the shell; a downloaded presentation carries `shell-app` whole, and in it `FILE` ends the asking: nobody is asked, and an editor stays.
  If the program wants to add something to either, stop and tell the coordinator the bytes. Open a downloaded dashboard and a downloaded presentation yourself.
- **None of your three files is one of the ten names of the mark of the rules** (`RULED` in `old-studio/engine/build/portal.py`), and no name joins it. Show that the mark on your built page is `main`'s, letter by letter.
- **No colour and no currency's sign stands in a part's files** (`tools/check-shape.mjs`): not in code, a test or a comment. No address of a real person either: a test's addresses end in `example.com`.

Before you cut, send the coordinator your plan in ten lines, and wait for the coordinator's word:
one pull request or two, with the risk of each; row by row whole, in part, stays, and why, with the step it goes with; for rows 1 to 4 your question and the recommended answer; how each page thing is handed in;
the list of refusals you will prove, by count; the kept names that never change, with a kept test for each; where the piece stands (which made script) and how many script files it adds;
which older checks you expect to need a line, grouped by kind; and what your move adds to the page, before the first screen and to one nudge of a slide and its Undo.
**Advised: one pull request.** What can leave is at most the pure lines of one stretch of 44. A second would only come if the coordinator decided, with the owner, that the server's rows move: that changes what is published at the web address, and is no worker's choice.

## 4. What not to do, and who else is in these files

- What a person sees does not change. Nobody sees, is offered or may change more than before, and nobody less.
- **Every refusal is proved old beside new, in a real browser**: `main`'s build and yours at the same address, only the files behind it exchanged,
  the sign-in's answer and the store's stood in for (`page.route`; the store's own rule is `functions/api/store.js` itself, run in Node behind it).
  For each, the same role, the same name, the same tools shown, the same attribute, the same requests in the same order, nothing said that `main` does not say. At least:
  - roles off (the example's build): an editor, nobody asked;
  - roles by lists: an editor; a viewer; a person on neither list, with `others` a viewer, an editor, and missing; an address written with capitals and spaces; the sign-in answering nothing (404), no address, not JSON, a network fault, after 1.2 seconds, never;
  - roles by groups: the store answering editor, viewer, a role of another word, `ok: false`, 401, 404, no `you`, after 1.2 seconds, never, a network fault;
  - a viewer in each of the 18 files of the shell that ask `viewer()`: what is hidden and what does nothing (Arrange Home Page, the eye list, a new dashboard, a file dropped on the home, moving a document, the shared actions, Settings' row "Viewer");
  - another person signing in on the same computer: `portal.signed` written, the offline copies that begin `portal-` cleared and no other; the same with a small store that refuses;
  - where nobody is asked: a downloaded presentation, the artifact's one file, a snapshot, an address that is not `https:`.
  Say in the pull request, case by case, what `main` gave and what yours gave. A case you could not try is named as not tried.
- **The server is not touched unless the coordinator says so.** Show that `old-studio/functions/`, `old-studio/objects/` and `old-studio/engine/` are `main`'s byte for byte (`git diff --stat origin/main -- old-studio/functions old-studio/objects old-studio/engine`: nothing),
  and that `site/roles.json` and the block `ro-data` of your built page are `main`'s.
- No older check and no older test of any part is changed, removed or skipped. Run `node tools/old-checks.mjs` before every "built". An old check that loads one old script alone turns red when a piece leaves it and is right once it is handed the made script too;
  one that stays green can hold less (the notes say how to find those: wrap what a check looks with, note its line on both builds, then show it what it forbids, laid into the moved lines; read by eye each check that joins files by itself).
  By name, counted today in `old-studio/tests/` and `old-studio/tools/` with `grep -rl`: 3 files name `shell/shared.js` (`tests/test_dashreads.py`, `tools/check-offline.mjs`, `tools/perf/budget.js`); 26 name `shell.js`, 14 of them through `parts.read("shell.js")`;
  14 name `functions/api/store.js` (`test_host`, `test_icons`, `test_objects`, `test_site`, `test_store`, `test_theme`, `check-assist.mjs`, `check-canvas.mjs`,
  `check-objects.mjs`, `check-served.js`, `check-store.mjs`, `load/standin.mjs`, and two lists, `oldnames_allowed.json`, `rules/retired.txt`);
  4 name `functions/api/assist.js` (`test_host`, `check-assist.mjs`, `check-served.js`, `load/standin.mjs`); 8 hold a word of the stretch itself (`ro-data`, `who=1`, `get-identity`, `data-viewer`, `portal.signed`):
  `tests/rules/retired.txt`, `test_load.py`, `check-objects.mjs`, `check-offline.mjs`, `check-served.js`, `check-store.mjs`, `load/roles.md`, `load/run.mjs`. `test_sec.py` and `test_doors.py` read both server files.
  **The helper `old-studio/tests/moved.py`** reads `shell-keeping-rules.js` and every file of a part that script names; 25 unit files ask it (`moved.left()`, `moved.shell()`).
  A piece that joins that script is read there by itself; one in another made script is not, and the checks that forbid go blind for it.
  Run all the old check programs, not those a search finds (182 files `tools/check-*` today); `check-store.mjs`, `check-assist.mjs`, `check-objects.mjs`, `check-offline.mjs` and `check-served.js` are among them, by their names.
  You do not change one. Name each in the pull request with the exact line it would need; your reviewer decides (check behind, or the work wrong), posts the "Check behind" comment on the pull request itself and sends you its lines word for word. Only then you change exactly what it names.
- Nothing outside the rows of your step is moved. No other part is made. `tools/move.mjs`, `tools/bridge.mjs`, `apps/bridge/src/index.ts`, `old-studio/engine/`, `old-studio/functions/`, `old-studio/objects/` and the guards (`tools/check-shape.mjs`,
  `tools/check-tiers.mjs`, `tools/old-checks.mjs`, `tools/old-studio-checks.mjs`, `tools/plan.mjs`, `tools/memory-check.mjs`) are used as they are.
- Do not edit `CLAUDE.md` (the project's), `AGENTS.md`, the status file, the status report, `docs/history/` or `docs/plan/`. Where a row is wrong or stays, you tell the coordinator what "Rows that stay" and "Tried" should say, and the coordinator writes it.
- Add no second repository to your session. No key, token or real sign-in is asked for or used: every sign-in and every store in your proofs is a stand-in.
- **A fault of the app found on the way is told to the coordinator and not mended**: it becomes a step for after the move. Step 230 is one already. One that lets a person see or change what they should not is told at once, before anything else, and is the owner's to decide (decision 90).
- **Who else is in these files.** None of your three old files is a row of step 52 (`views/sheet.js`, into `packages/ground-keeping`) or of step 54 (`anywhere.js`,
  `formula.js`, `shell/archive.js`, `shell/documents.js`, `sources.js`, into the new `packages/ground-links`): both may be built beside you.
  With step 52 you share nothing but the made lists. With step 54 you share more, though no old file: `shell/archive.js` and `shell/documents.js` are parts of the same joined script as `shell/shared.js`, in the same tag `shell-app` with its one row in `old-studio/engine/scripts.json`;
  their doors name each other (`shared.js` uses 24 names of `documents.js` and 6 of `archive.js`; both use `viewer` and `wrote` of yours), so a door of your file can change through their cut; and if both pieces join `shell-keeping-rules.js`, both change its carried file.
  Every move changes the same made lists: `apps/bridge/src/names.json`, `apps/bridge/package.json`, the lock file, `old-studio/engine/scripts.json` with what is made from it, `docs/reference/where-every-file-goes.md`, the built page's marks.
  The rule of the join: whichever is merged later keeps the other side's `apps/bridge/src/names.json`, takes `main` in,
  runs `node tools/bridge.mjs --write --with <that file>` (`--check` is red for a carried name that lost its "moved"), writes the doors anew with `python3 -m engine.doors --write <the files>`,
  never mends a made list or a carried file by hand, runs its checks again, and pushes once; its reviewer looks at the join. An older check both sides changed is joined by hand so that both sides' decided lines stand. The coordinator tells you each time.
  Later steps take the rest of your files and are not yours: the trail of changes in `shared.js` (step 63), the rest of `shared.js` (step 145), the cleaners in both server files (step 58), the rest of both (step 148).
- **By the owner's word and what the last moves taught** (decisions 82 and 83; "What every coordinator of the move does" in `docs/reference/how-the-move-goes.md`):
  - "A row never stays only to save work on checks. If that is the only reason, it moves." Whatever you leave behind needs a reason that is not about checks,
    written for "Rows that stay" in the form "- Row N (`file`), in part: <what stays and why>. With step <number>, <what that step takes>."
    What stays of rows 1 to 4 goes with step 148, which takes the rest of `store.js` and `assist.js`; what stays of row 5 with step 145, which takes the rest of `shell/shared.js`.
  - Where a check would hold less after your move (it stays green and tests less), name it in plain words in the pull request, with the line that makes it whole. The part's own tests are no reason to pass such a check over.
  - Push to your branch after each finished piece, with no pull request until the step is ready. Once the pull request is open, each push starts GitHub's checks anew: push once for each round.
  - Say the size of the page and of a downloaded dashboard and presentation, before and after, and the count of names that begin with `cut` and of thin lines.
  - Count exactly: files, tests, right answers, programs run, refusals proved. Never "about".
- `bridge.mjs --check` holds the downloaded files, but not a handed script that asks an old moved name while it loads: that is why you open the two downloaded files yourself.
- Since step 302 the program refuses a hand-cut piece at its first carrying (the list does not know its name yet); the same command a second time carries it. Say so in the pull request if you meet it.
- Run no long check by hand: not all the old Studio's unit checks, not the full walk. GitHub runs the unit checks on your pull request (about 14 minutes). Each push starts them anew.
  One file of them you do run, whole and alone, before "built": `tests/test_budgets.py`.
  Your session cannot rest with changes that are not pushed: keep what waits for a decision outside the project's folder, commit when all is decided, and push once.
- A choice that is the owner's goes to the coordinator as a question, the recommended answer first. Carry on with what does not depend on it.

## 5. The checks

On your last commit, with their counts in the pull request, each count exact:

- `npm run types`, `node --test "packages/ground-access/test/*.test.ts"`, `node --test "tools/*.test.mjs"`, `node tools/check-shape.mjs`, `node tools/check-tiers.mjs`, `node tools/gate.mjs --ci`.
- `node tools/build-page.mjs` and `node tools/bridge.mjs --check`. In `old-studio/`: `python3 -m engine build`, `python3 -m engine.scripts --check`, `python3 -m engine.doors`.
- `node tools/old-checks.mjs`, and `tests/test_budgets.py` whole and alone: before every "built".
- Say exactly which built files differ from `main`'s and why, and that every other one is the same, byte for byte; the server's files and `site/roles.json` among those that are the same.
- All the old check programs once (two at once; `check-twotabs`, `check-totalacts` and `check-twice` alone, they need the machine's memory), each with `main`'s count of right answers or named. Say how many programs you ran.
- The blocks of the walk and the pressed points of this part, never the full walk: choose them by their first lines (`node tools/old-walk.mjs --only "<words>"`), name each, and say which were red on `main` too.
  Those of the roles stand in `tools/check-served.js` about its lines 2402 to 2430 (roles by lists and by groups), 3253 and 3905 (as a viewer).
- In a browser, beside `main`'s build, going into the shadow roots, once as an editor and once as a viewer: home, a presentation with a slide of one's own, its editing screen, a dashboard, a data source's sheet, Settings with its row of who reads,
  a downloaded presentation and a downloaded dashboard: the same in every element's words, with no error. A picture of each in the pull request.
- What section 4 asks: every refusal old beside new, case by case, with the requests each build made.

## 6. The report

To the coordinator's session, in ten lines at most: the pull request; which rows moved with the program, which by hand, which stayed and why; which built files differ; the checks with their exact counts; the refusals proved, by count, and each that differs;
every older check that is red and the line it would need; what was red and what you did about it; what is broken, unfinished or not checked. The details stand once, in the pull request.
Say in your first line, word for word, whether the app told you at your start "The locks are on". Report "built" as soon as the pull request is ready: your reviewer starts then, while GitHub runs.
