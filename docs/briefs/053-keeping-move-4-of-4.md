Step 53: Keeping: move 4 of 4

- Build: the move. Its status file: `docs/status.md`.
- Coordinator: `session_01R7sWUM1cUyQGuyP3sUPacT` (the sixth). You report there, and ask there.
- Branch: `claude/step-53-keeping-move-4-of-4`, your ONLY branch. Pull request: "Step 53: Keeping: move 4 of 4". It holds step 53 alone, 7 rows.
  A lock holds a session to one branch, and refuses every commit once a pull request of that branch is merged (`tools/one-step.mjs`).
  If the step comes in more than one pull request, you build the first alone. Each later one is built by a NEW worker, on a branch of its own: `claude/step-53-keeping-move-4-of-4-2`, then `-3`. It reads this brief and your notes.
- Model: `claude-opus-5-6` at `xhigh`. More than the least, because a move changes what runs, and the ground is what every later tier stands on.
- Step 53 waits for step 52, which is merged (pull request 173, `6f2edc4`). The part `packages/ground-keeping` stands, with the browser's store and eighteen smaller pieces: you add to it. This is the last move of the part.
- Written on 2 January 2027, about 01:30 UTC. Every number here is `main`'s of that hour (`6f2edc4`): look again after you merge `main`. Pull requests 174 and 175 were open then and not merged: section 4 says what you share with them.
- The step's rows may be put right after this brief was drafted. Where this brief says "the plan says" or "the row says", go by the row as it stands when you start.
- Row 3 of the step was put right on 2 January 2027, after this brief was drafted (today's lines, 108-126). By the coordinator's word: three pull requests; the first is row 2 (`join.js`) alone; the second and third come from NEW workers on `-2` and `-3`.

## 1. Why

It builds step 53, `docs/plan/053-keeping-move-4-of-4.md`. Read its top and "What is always true" in `docs/blueprint.md`, and no other step.
Every line of "Good looks like" and "Ifs and buts" is yours to make true. What the reading found for this part: `docs/materials/reading/ground-keeping.md`.
Read first "The owner's rules for the move" in `docs/reference/how-the-move-goes.md` and "Project rules" in `CLAUDE.md`: stability comes first, and they hold for you.
Read on that page, whole: "How one part moves", "How a part is put on the bridge", "A door", "What a moving step has to know, beyond the bridge", "A move with the program" and "Which checks, and when"; `docs/reference/the-framework.md` for what the ground may use;
and, whole, every file in `docs/reference/notes/`: what the moves before you learned is yours to use. `docs/reference/notes/ground-keeping.md` is this part's own, by the workers of steps 50 to 52: read it first and twice.
**For Keeping above all: what a person has saved must open the same.** A fault here does not draw a wrong figure, it loses somebody's work.
These seven files are the heart of it: the document a backup and a restore are made of, the one rule by which two tabs never take each other's work, the earlier versions, a person's own work at the store, what was typed and not saved.
Where you are not sure, the stretch stays and you ask.

## 2. What the owner will see

- Nothing new on a screen: the Studio opens and behaves as before. What he saved before your move is there after it: a backup made and put back, his work continued from his drive, the earlier versions of a data source, what he typed and did not save,
  a dashboard that opens as he left it, and what two open tabs made of the same slide, the same list or the same folders: neither takes the other's work.
- In his status report, the step is done, and "Keeping and sharing" has made its last move.

## 3. What to build

Where it lands (the skill `add-feature`): the part `packages/ground-keeping`, through its front door `src/index.ts`. Its own `CLAUDE.md` holds its rules: read it, and keep it true.
It stood at 50 lines today (`wc -l`) and may have 60 at most: seven rows have ten lines between them, so a rule that is said there already is not said again.
The ground may use other parts of the ground only, and a part of its own tier is handed in by name, never brought in (only its types: `import type`).
The carried files in `apps/bridge/src/carried/`, the made scripts in `old-studio/templates/`, the rows of `docs/reference/where-every-file-goes.md`: written by the program, never by hand, except where the notes say a row was by hand and why.

1. **Use the program for the routine**, as "A move with the program" says: `node tools/move.mjs 53 --dry` first, then the four turns of its table.
   You write each piece as TypeScript, with its types, doing exactly what the old lines do: no behaviour is changed, mended or tidied, an old fault included.
   A carried part runs where the old scripts run: nothing newer than they use (no `?.`, no `??`); `apps/bridge/test/what-a-browser-needs.test.ts` holds it.
   `--dry` can say "to do" where the real run refuses (the notes of `ground-formulas`, "Move 3 of 3", say how to know it beforehand for a whole file). Do not plan on it.
2. **What the program said today** (`node tools/move.mjs 53 --dry`, 2 January, on `6f2edc4`): "7 refused, 4 to do".
   - To do, as whole files: row 2 (`join.js`), row 5 (`unsaved.js`), row 6 (`leftas.js`), row 7 (`dbopen.js`). Only `join.js` is pure; the other three name the page in nearly every line, which the program does not judge: they are yours to judge, below.
   - Refused: "workspace.js, lines 88-197: it gives head, which is declared outside it, another value; sections is no function […]; something in it is done while the script loads";
     "workspace.js, lines 235-283: keeps is no function"; "versions.js, lines 136-154: the file changed after these lines were read";
     "shell/mine.js, lines 22-143: mdSteady is used as a value both in the stretch and outside it […]; MD is no function […]; it reads Promise while the script loads";
     and rows 1, 3 and 4 themselves, each with "… is cut out of it first".
   - **No file `*.for-….js` is made.** Rows 1, 3 and 4 name four (`workspace.for-apps-studio.js`, `workspace.for-process-data-source.js`, `versions.for-tool-undo.js`, `shell/mine.for-process-dashboard.js`): none exists, and the program cannot cut one.
     As in steps 41, 43, 45 and 57 (the notes of those parts): what is left of the old file is that file. The later steps find their stretch in it: 143 (the home's folders), 134 (unused sources), 102 (what a save did, in words), 137 (a dashboard packed and sent).
     If you see a way to cut one without changing what the Studio does, say so in your plan and wait; never on a guess.
   - First try to get a row cut without risk, as the page and the notes say. Never loosen a refusal, and never change the program to make a row pass.
     Every row of steps 50 to 52 that moved was moved by hand, exactly as "How one part moves" and the bridge page say, with the same care and the same checks: expect the same for six of the seven, and say in the pull request which and why.
     What cannot leave without changing what the Studio does stays in the old folder, untouched, and you send the coordinator its lines, the program's sentence and your advice. A step with lines left behind is still accepted.
3. **Tests of the part** in `packages/ground-keeping/test/`, which fail without the piece: for every piece, the old answers.
   Compare the new piece with the old lines on many values (also empty, broken, very large, odd types, a store that is full or refused, a database that is not there, stuck or closed under the page) before the old ones are taken away, and keep those cases as tests.
   `test/handed.ts` has the store that can be full or refused, `test/browser.ts` a browser without a page. An older test or helper of the part is an older check too: new pieces have files of their own.
   **Each moved function has a kept test that fails when the function is emptied**: empty each one once, see its test turn red, and say the count. All seven files say strict already, except `shell/mine.js`, a part of the shell, which does not: its old lines are recorded loose.
4. **The notes for the next worker** (decision 77): add to `docs/reference/notes/ground-keeping.md`, under a heading of this step and of your pull request. Only what is new beside what stands there:
   the refusals you met and how each was answered, how each page thing is handed in, which old checks needed what, what the next worker of this step and the movers of steps 102, 134, 137 and 143 must know (today's lines of what you left for them), the time it took.
   Hand the program its name with `--also`. You do not write on `how-the-move-goes.md`. A fault or a limit of the program you find is told to the coordinator, not mended here.

Its seven rows are seven old files, 1,396 lines together today (`wc -l`; `shell/mine.js` with its door of 11 lines). Each as it lies today (`awk` with line numbers, read whole on 2 January); look again after you merge `main`, and say in your plan the lines you found.

- **Row 2, `join.js`** (325 lines, strict, the script `shell-join`, right after the made script `keeping-app-alone.js`): the one rule of two tabs, `PORTAL.join`.
  Its eleven names: `three`, `wire`, `whole`, `order`, `pictures`, `files`, `sameFile`, `sameFiles`, `same`, `change`, `tabs`.
  - **It is pure already**: "values in, values out; no page, no store, no clock". The store, the tab's own name, the mark's name and the time are handed to `tabs(S)` by who asks (`shell/slides.js`, `TABS`). Nothing runs as the script loads but the hanging of `P.join` (line 324).
    It takes the shared name from `window` or, in a check that runs in Node, from `globalThis` (line 325). The row that moves whole, and the only one the program may carry as a whole file, under its own name, with no name that begins with `cut`.
  - Seven old files ask it (`apps/bridge/src/names.json`): `editor/head.js`, `shell/decks.js`, `shell/slides.js`, `shell/themes.js`, `views/home.js`, `views/lib/widgets/twotabs.js`, `workspace.js`. Compare the object after your move with the old one, member by member.
  - **The rule of two tabs is asked at every nudge of a slide** (`cvSave` keeps through `TABS`: `keep`, `change`, `put`, `three`, `same`, `say`, `wire`, `sum`). One nudge counts 29,773 calls of a ceiling of 30,000. **NOT ONE call more**: no wrap, no question handed in, no thin line,
    no function split in two or put together. Each function of the old file is one function of the new, called as often. Measure before you push a carried script (the notes say how, in ten seconds).
  - **`tabs(S)` remembers** (`L`, `WAYS`, `POOL`, `making`), once a call: the page makes one set and keeps it, as today. At its top the file holds only functions and three values that never change (`PART`, `GONE`, `LARGE`).
    So it stands in ONE made script and is brought in by no other file of the part (`slides-two-tabs-joined.ts` stands in `shell-keeping-rules.js` and asks the rule through the page, as today: leave it so).
  - **What one tab tells another is a kept form, letter by letter**, and two builds stand open side by side for hours: the mark of eight places `[whose, the how manieth, the change (0, 1 or the pair), the whole's sum, what is in it, this tab's change before, young, when]`,
    `PART` (`\u0001`) and `GONE` (`\u0002`), a large thing named by its sum from 1,000 letters on, the form of `sum` (two numbers in base 36, a point, the length), 40 changes of one's own and 80 of the log kept, 12 tabs known, 60 long texts held once, 100,000 letters, 10,000 ms, 300
    letters.
    A sign nobody types is made from its number in the part (`String.fromCharCode(1)`), as the notes say, and a kept test holds each of these written out.
  - **A KNOWN FAULT, CARRIED EXACTLY AS IT IS, NEVER MENDED IN THIS STEP** (step 326, `docs/plan/326-two-windows-that-set-the-same-new-filter-on-one-ch.md`; the notes, "Move 2 of 4, its third pull request"):
    `three` stops with an error where one side has an empty list, the other a list whose things have no id, and the common start has no such list: `three({}, { paras: [] }, { paras: [{ t: "x" }] })`.
    `records([])` says `"id"`, so line 86 takes the lists as records; `kw` is then `""`, `bl` is what the start holds there, which is nothing, and `by(bl)` goes through it (lines 87-88): "Cannot read properties of undefined" (run today, in Node, on the old file). In `cvSync` the
    error is caught and the slide is passed over; at the app's start it is not.
    You hold today's behaviour with a kept test that names it a known fault and names step 326: the same error for that shape, from the old lines and from yours, and the shapes round it (both lists empty; the start an empty list; ids on one side) answering as the old lines answer.
    Whoever mends it after the move changes that test. If your TypeScript cannot say the line without a cast, cast: the error is the behaviour.
- **Row 7, `dbopen.js`** (21 lines, strict, the script `shell-dbopen`, which has `data-part`): `PORTAL.dbOpen(name, stores)`, the one opener of the browser's database. Five old files ask it: `ingest.js`, `shell/settings.js`, `shell/slides.js`, `shell/views.js`, `shell/watched.js`.
  - Every line is the page's database: `window.indexedDB` is asked twice inside the `try` (lines 13 and 14), a refusing browser throws there and is caught there. What is rule: version 1, a store it lacks made as it is first opened, `made`, the error held back (`preventDefault`), "no
    store" where there is none.
  - In the ground the database is handed in as a question, asked at each call inside the same `try`, as often as today (`ask.open` of `views-answers-kept-between.ts` is the precedent). The old file would stay as the line that makes it and hangs `P.dbOpen`.
  - Or it stays whole: then it needs a reason that is not about checks and a later step, and no step has a row for it. **Say in your plan which you advise**; my advice is to move it, in the second pull request.
  - A downloaded presentation carries this tag ("Settings and the kept answers run there too"), a downloaded dashboard does not (`never`). A made script beside it goes the same way: say the bytes.
- **Row 6, `leftas.js`** (38 lines, strict, one of the files of the script `view-lib-kpi`, which has `data-part`; no older check names it): `PORTAL.leftAs`, how a dashboard was left. Three old files ask it: `shell/documents.js`, `views/lib/kpihost.js`, `views/lib/widgets/heads.js`.
  - What leaves as a pure rule: `all`, `put`, `flat`, `parts`, `whole`, `mine` and the five names of the object, made by one maker. The two stores are questions already (`tab()`, `own()`), asked inside each `try`: keep them so.
    `PORTAL.viewlink.clean` and `behind` are handed in by name, asked at each call (`viewlink.js` is step 55's, of `packages/ground-links`, the same tier). `MINE` remembers what this tab left: one set a page.
  - What stays: line 15, which ends the script in a downloaded file before anything is made (the making line stands after it); line 24, which counts a person's presses by three listeners hung as the script loads (`HAND`: its count is handed in as a question); the line that hangs it.
  - Kept forms: `portal.left` in the tab's store and in the browser's, 200 dashboards and 400,000 letters at most (the oldest goes first), a value with `p` (80 letters) and `d` (one to four of `f`, `t`, `w`, `c`), and which names of a value go with each letter.
  - **Its tag is one of the two the print of the code is made of** (`codePrint` in `views-answers-kept-between.ts`: the text of `view-lib-kpi` and `shell-exact`). Any change of that tag's text gives every kept block of answers another root: each dashboard's answers are worked out
    once more at its next opening.
    That costs time and loses nothing, and every change of that tag did so before (step 41 among them). Say it in your plan and in the pull request. Two windows of two builds on one dashboard then replace each other's block: show that neither shows old figures.
- **Row 5, `unsaved.js`** (72 lines, strict, the last file of the script `shell-tcards`, read after the first screen; the made script `unsaved-sheet-typed-changes.js` of step 44 stands right before it): `PORTAL.unsaved`. Six old files ask it.
  - What leaves: `keeper` (lines 30-57), the one keeping of what is changed and saved later: when it is written, brought back and let go. It remembers (`parts`, `last`, `was`, `busy`, `off`, `full`), once a keeper.
    Handed in as questions: the store (`P.ingest.unsaved`, this part's own since step 50, asked at each call: `store()`), the timer and its clearing, the clock, chance (`by`, line 31), and the lists `LIVE`. `since` (line 58) asks the clock twice and `P.sources.when`.
  - What stays: the two listeners hung as the script loads (line 63: the page hidden, the page going away) with `left`; `CHANGES`, made as the script loads from `P.cells` (lines 65-69, step 44's, another part's); `settle`, called as the script loads (line 70); the line that hangs it.
    `leaving` and `EARS` (lines 61-62) are the one hearing of the page going away, which a slide's editing screen asks: they go with `LIVE` or stay with the listeners, never half.
  - **The order of what is written as the page goes away is the keeping** (lines 36-40: `take`, then `put` with `true`, then nothing awaited): the same askings of the store, in the same order, at the same waiting points. The old fault of late typing (step 318) is in the store's
    `settle`, not here; do not meet it halfway.
  - Kept forms: the head `{ when, base, by }` with what `more()` adds, `lost`, a part's `{ keep, acts }`, half a second (`REST`), the four words `""`, `"other"`, `"back"`. What one window tells another here goes through the store, whose locks and slots are kept forms of step 50.
- **Row 3, `versions.js`** (201 lines, strict, the script `shell-versions`, read after the first screen; the made script `versions-rows-columns-two.js` of step 39 stands right before it): `PORTAL.versions`, 24 names. Six old files ask it.
  - **The row's lines are stale.** It says 136-154 for what a save did, said in words (for `packages/tool-undo`). Step 39 took 41 lines out above it: the stretch is lines 108-126 today (the note, `made` 109-118, `said` 119-126). It stays, for step 102.
  - What leaves as pure rules: `two`, `dayOf`, `before`, `keep`, `oldest`, `marks`, `same`, `recut`, `plan`, `lines`, `days` (lines 24-94), and of the keeping `namesOf`, `tidy`, `bare` (130-140). `dayOf` and `before` read a day in the reader's own hours: handed in as `LocalDay` is in
    `drive-saved-copy-parts.ts`.
    `marks` asks `P.sources.SHEET_LISTS` and `MAPS`, this part's own since step 51, still asked by their old names at each call.
  - The keeping itself (`put`, `list`, `load`, `room`, `told`, lines 142-199) is handed its store (`T`) and a transaction already. Beside them it asks the clock, chance (`fresh`), `IDBKeyRange`, the small store (`portal.versions`) and `P.sources` (`bulk`, `rowsOf`, `whole`).
    `put` runs inside the store's own transaction, at every save of a source: every `st.get`, `st.put` and `st["delete"]` in the same order, at the same waiting point, and `T.did` counted as often (an older check holds `partPut`, `partGet` and `headPut`).
    Most likely it moves with those handed in, as the store moved in step 50; if a piece of it cannot, it stays whole and not half. Say which in your plan.
  - What stays: lines 100-107, the seven lines that hand on to step 39's made script (they go when the file is empty), `made` and `said`, and the lines that make and hang.
  - Kept forms: `was:` with `~<version>` and `#<name>` and the store's tail; an index entry `{ id, at, left, made, rows, names }`; 30 days; a part's name (`fresh`: the time, a count, five letters of chance); `rows.v`, `rows.names`, `rows.cuts` in a head; what `bare` leaves out; a
    quarter of the oldest let go where there is no room.
- **Row 1, `workspace.js`** (535 lines, strict, the script `shell-workspace`, read before the first screen; `never` in a downloaded dashboard, and no `data-part`): `PORTAL.workspace`. Eleven old files ask it (`names.json`). The row's lines hold today: 88-197 are the home's folders
  (step 143), 235-283 the rule for unused sources (`keeps`, step 134).
  - **It is one closed function that remembers and runs as the script loads**: `head` is read from the small store (line 58) and written on a first visit (64); a seam is laid on the browser's own `Storage.prototype` (73-83), through which every writing of the small store in the page
    goes, a nudge's too;
    the sections are laid into the page's block (`lay()`, line 126); `nm` takes `PORTAL.renamed` once (311). `sound` (41-57) is asked by the folders, by `tabs` (line 61, which `shell/slides.js` says to the rule of two tabs) and by the document. None of that is taken on a guess: it stays.
  - What leaves as pure rules, by my reading (yours decides): `parse`, `text`, `ids`, `sound` with chance handed in (`id6`); `PARTS`, `ONLY` and `LOCAL`; the shelf's rule (`shelfClean`, `shelfDays`, `left`, what `sweep` lets go; lines 205-233) with the clock handed in;
    the document (`val`, `raw`, `isFile`, `doc`, `nm`, `apart`; 294-325); the cleaner of a document from someone else (`bytes`, `plain`, `byRules`, `clean`; 336-383; `rules()` reads every name of the page and is handed in);
    a document's pieces and their mark (`ofIds`, `cut`, `steady`, `hash`, `pieces`, `only`, and what `mark` and `piece` work out; 390-437); and the joining inside `add` (`idOf`, `join`; 493-505).
  - What stays: `head` and whoever sets it, `keep`, `touch`, `relay`, the seam, `lay`, `local` (it reads the small store), `records`, and the order of `read`, `give`, `write` and `add` (439-534): the records first, then the small store emptied and written, `quiet` raised round it.
    **`write` replaces everything a person keeps here**: its lines are not reordered, not shortened and not split between two files.
  - **The seam asks `OWN.test` and `LOCAL(k)` at every writing, so at every nudge.** If `LOCAL` or `ONLY` leaves, the seam takes it back as the very function and the very list (`var LOCAL = …`), never through a wrap: a call more at each writing is a call more at each nudge.
  - Kept forms, letter by letter: the 26 pairs of `PARTS`, in their order (a document's keys follow it); the 27 names of `ONLY` and the ending `-by`; `portal.workspace` as name and as kind, `v: 1`, the older kinds `dtc-workspace`, `portal.backup`, `dtc-backup`;
    a document's own names (`kind`, `v`, `id`, `name`, `made`, `changed`, `when`, `app`, `sections`, `settings`, `datasets`, `files`, `more`); what is a file by its name (`isFile`); `PLACED`, a folder's id, 48 folders, 400 places; `portal.shelf` with 7 and 30 days; `portal.recent`
    with 120;
    64 levels and the three keys never taken; the two names a mark leaves out; and `steady` with `hash`: **a piece's mark is compared between this browser, a drive and another device**, so one letter of it changed makes every dashboard look changed everywhere.
- **Row 4, `shell/mine.js`** (204 lines with its door of 11; a part of `shell.js`, the script `shell-app`, which has `data-part`; not strict): a person's own work at the shared store. The row counts without the door: its 22-143 are lines 33-154 of the file, a dashboard packed, sent
  and put in place (step 137). That holds today.
  - What is left for this part is lines 12-32 and 155-204, and nearly all of it calls the store (`fetch`), waits (a timer of three seconds), says a sentence, reads the shell's lists or sets the running state (`mineOn`, `mineBusy`, `mineAgain`, `mineT`, `mineSaid`, and `MD`, which
    both halves use).
    **The sending is never here** (the part's `CLAUDE.md`). What has no page in it is small: `mineSig` and `stampOk`; how the kept record is read (`mineRec`, with `shared.you` handed in); what `mineOne` decides (send, take or nothing) and what it remembers after each; which typed
    sources are carried and in what form (`mineSources`).
    `mdSteady` stands in the dashboards' stretch and is used on both sides: it stays.
  - Its other half runs on a server (`old-studio/functions/api/store.js`, "change the two together"), and stays. Kept forms: `portal.mine` (`you`, `k` with `at` and `sig` a kind, `dash`, `gone`), the form of `mineSig` (the length, a point, a number in base 36), the kinds `boards`,
    `plans`, `sources`, `dashboards`,
    the addresses `/api/store?mine=stamps`, `?mine=<kind>` and what is sent (`v`, `base`) and taken (`ok`, `joined`, `v`, `at`, `status`, 413).
  - Most likely in part, small, and the row that may stay whole. For what stays, say which step you advise (step 51 gave the sending of `shell/drive.js` to step 143).
- **A ground part names no page and no store.** `test/values-alone.test.ts` refuses `localStorage`, `indexedDB`, `document`, `window`, `fetch`, `navigator`, `crypto`, `setTimeout`, `Date`, `Math.random` and more, and stays unchanged in what it refuses.
  So every page thing is handed in by the old line that stays, as a question with a type of its own (`…Ask`), asked inside the same `try` as today, at the moment it is asked today. A store that throws must throw at the same place and be caught at the same place: each `try` keeps its
  reach.
  "What is asked at each call has to stay asked at each call" (the notes). Say in your plan, for each row, what is handed in and by whom.
- **Which made script carries each piece. The page has 119 script files of a ceiling of 120** (`ls old-studio/site/js | wc -l`; `scriptFiles` in `old-studio/tools/perf/budgets.json`): no new one.
  Every row has a tag that stands, and a made script inside an existing tag adds no file. If your move would add ANY script file, stop and ask before you carry. My reading, for your plan to confirm or correct:
  - `join.js`: carried whole under its own name by the program (as `periods.js`, `stack.js`, `exact.js`), in its tag `shell-join`. No `cut` name.
  - `versions.js`: its piece joins `versions-rows-columns-two.js`, and that of `unsaved.js` joins `unsaved-sheet-typed-changes.js`: each stands right before its old file, which asks it already, and its carried file then brings from two parts, as step 52 did.
    No `cut` name, `names.json` unchanged, and a check that loads the old file alone loads that made script already. The two parts never bring each other in.
  - `shell/mine.js`: `shell-keeping-rules.js`, the one made script of the shell's pieces of this part; `old-studio/tests/moved.py` then reads it by itself. **Pull request 174 changes that script and its carried file**: section 4.
  - `workspace.js`: `keeping-app-alone.js` (the script `shell-join`, 49 tags before it, and like `workspace.js` in no downloaded file), or a made script of its own in `shell-workspace` (one `cut` name, the bridge's code once more, about 1.6 KB before the first screen). Say which, and why.
  - `leftas.js` and `dbopen.js`: each tag has `data-part`, so a downloaded presentation carries it, and `keeping-app-alone.js` is in no downloaded file. Most likely a made script of its own in each tag: one `cut` name each, about 1.6 KB each before the first screen and in a presentation.
    For `leftas.js` the made scripts of its tag that stand before it are another part's and go into a downloaded dashboard (`periods.js`, `viewer`): nothing of yours joins one of those.
  - A made script is read before the script its piece was cut out of; the order of every existing script stays exactly as it is. The program proves the order and `node tools/bridge.mjs --check` holds the downloaded files: where either refuses, say its sentence and ask before you make
    another script.
- **The proposed files** are the row's: `join.ts`, `workspace.ts`, `versions.ts`, `mine.ts`, `unsaved.ts`, `leftas.ts`, `dbopen.ts`. A clearer name is written on the step by the coordinator, so say yours in your plan (the part's files say what they hold: `sources-parts.ts`,
  `documents-backup.ts`).
  The part's `CLAUDE.md` gets its lines, and "eighteen smaller pieces" its count.
- **None of your seven files is one of the ten names of the mark of the rules** (`RULED` in `old-studio/engine/build/portal.py`), and no name joins it. `ingest-file-plain-values.js`, where the browser's store stands, is one: put nothing of this step into it or into any other of the ten.
  Show that the mark on your built page is `main`'s, letter by letter.
- **No colour and no currency's sign stands in a part's files** (`tools/check-shape.mjs`): not in code, a test or a comment. `workspace.js` tests the form of a folder's colour (lines 45 and 174, both in the folders' stretch, which stays): if a line of it comes your way, make the sign
  from its number.
- **Since step 310 every made script is written in older words and shortened** (`tools/bridge-older.mjs`; `docs/reference/notes/the-bridge.md`). A made script that cannot be shortened must stand on a short list in a test of the bridge with its reason: if yours is refused, say why and ask.
  A check that looks in a made script for what must NOT be there can go blind when the words change: lay the fault in and see it turn red.
- **What must arrive before the first screen** is held at 6,430 KB (`old-studio/tests/test_split.py`, `beforeAppKB`). `main` stands at 6,347.25 KB (`docs/status.md` and the signature of step 52; pull request 174 measures 6,347.43).
  Read before the first screen: `shell-dbopen`, `shell-join`, `view-lib-kpi`, `shell-workspace`, `shell-app`. After it (`defer`): `shell-tcards`, `shell-versions` (`grep -o '<script[^>]*src="js/…' old-studio/site/index.html`).
  A moved file weighs about what it weighed; each new made script adds the bridge's own code. Say what `main` and your branch measure. Before a pull request of this step is 4 KB over `main`'s, stop and tell the coordinator. Never change the limit.
- **A downloaded file carries after your move exactly what it carried before**, and the bridge's own code for a made script that goes the way its old file went, nothing else.
  A downloaded dashboard has none of your seven files. A downloaded presentation carries the tags with `data-part`: `shell-dbopen`, `view-lib-kpi` (where `leftas.js` ends at its line 15) and `shell-app` (with `shell/mine.js`, where "in a file […] nothing here runs").
  It does not carry `shell-join`, `shell-workspace`, `shell-tcards` or `shell-versions`: the shell asks `PORTAL.join` and `PORTAL.workspace` there and finds none, today. If the program wants to add something to either file, stop and tell the coordinator the bytes.
  Open a downloaded dashboard and a downloaded presentation yourself: the presentation has no database, and shows its slides with no error.
- **One nudge of a slide** counts 29,773 calls on `main`, of a ceiling of 30,000, and its Undo 28,388 of 29,000 (`old-studio/tests/test_budgets.py`, `old-studio/tools/perf/budgets.json`; `docs/status.md`). A question handed in is a call each time it is asked, and a thin line is one more.
  At a nudge the rule of two tabs is asked (row 2), the workspace's seam at each writing of the small store (row 1), and whoever hears the page hidden (row 5). **Not one call more, in any pull request of this step**: if either count is more than `main`'s, stop and tell the coordinator.
  Measure BEFORE you push a carried script: `old-studio/tools/perf/budget.js`, stopped after its step `slide.undo`, says both in ten seconds (the notes).
- **The helpers are counted** (decision 84): 85 names that begin with `cut` (`grep -c '"cut[A-Z]' apps/bridge/src/names.json`) and 79 thin lines (`docs/status.md`) on `main`. Say both counts, before and after, and for each new `cut` name why no made script that stands could carry the
  piece.
  A thin line is only for a function, and none is laid where a nudge passes.

Before you cut, send the coordinator your plan in ten lines, and wait for the coordinator's word:
how many pull requests, with the risk of each; the lines you found today; row by row whole, in part, stays, and why, with the step that takes what stays; how each page thing is handed in, and that each is asked at each call;
the kept names and forms that never change, with a kept test for each; the known fault of `three` and its test; which made script carries each piece and where it stands; that each downloaded file carries after exactly what it carried before;
how many script files, `cut` names and thin lines it adds; which older checks you expect to need a line, grouped by kind; and what your move adds to the page before the first screen, to one nudge of a slide and to its Undo.

**My advice: three pull requests**, each small enough for one reviewer to hold whole, each by a worker of its own:
- **The first, yours: row 2, `join.js`, alone.** Pure and whole, 325 lines, and the rule every list of the app is joined by: its proof is two tabs and two builds side by side, and nothing else should stand in its diff. The risk: a call more at a nudge; a letter of the mark changed,
  so that two builds no longer understand each other.
- **The second, a NEW worker on `claude/step-53-keeping-move-4-of-4-2`: rows 5, 6 and 7** (`unsaved.js`, `leftas.js`, `dbopen.js`), about 130 lines. Small makers with the page handed in. The risk: the one opener of every database; the last words typed as a page goes away; every kept
  answer worked out once more (row 6).
- **The third, a NEW worker on `claude/step-53-keeping-move-4-of-4-3`: rows 1, 3 and 4** (`workspace.js`, `versions.js`, `shell/mine.js`), each in part. The risk: a restore that replaces everything kept; a save inside the store's transaction; a mark compared between devices.
  It starts only when pull request 174 is merged, for row 4 joins the made script 174 changes.
If your plan shows a safer cut, say it: two pull requests (row 2; then the other six) is the least I would take, and one pull request for all seven is too much for one review.

## 4. What not to do, and who else is in these files

- What a person sees does not change, and nothing a person saved is lost, moved to another name or written in another form.
- **Two tabs, in a real browser, and two builds.** The same address for both builds, and only the files behind it exchanged (`page.route` for each page, service workers blocked), so both have the very same stores and two windows of two builds can stand open at once.
  For each pair of builds (`main` and `main`, one of each both ways, yours and yours), with a presentation of your own that has a slide with a picture:
  - **a slide changed in both tabs**: another thing moved in each, and both stand in both tabs; the same thing moved in both, and the later stands, and what gave way is said, with the way back (Undo);
  - **a slide deleted in one tab and changed in the other**: it is kept, as changed, and that is said; one only open and not changed goes, and the screen moves on;
  - a slide made in each tab: both stand, in the same order in both tabs; the order of slides changed in one and a slide added in the other;
  - the same for a list written whole into the small store: a folder made in each tab (`portal.workspace`), a dashboard's tiles arranged in each (`portal.widgets`), a filter saved in each; and a cover's two pictures given one place (`files`);
  - a tab left open from `main`'s build while yours writes, and the other way round, for some minutes of work: every record of the database, every writing of the small store with its mark, every word said and every slide drawn the same as with two tabs of `main`;
  - a small store that is full (the notes of the changes are shortened and the work is kept: `room`), one that refuses for good (`refused`: said, and nothing after it held up), a private window that gives no database;
  - Restore while another tab is open (`over`, `gone`, `settle`): the other tab takes the restored work and loses nothing made after it.
  Say in the pull request, story by story, which build wrote, which read, and what stood in each tab at the end.
- **Kept by one build, opened by the other, both ways**, for each thing your pull request touches: a backup made and restored, and one of the older kinds (`dtc-backup`, `dtc-workspace`); "Continue from my drive", the drive stood in for; a dashboard added beside what is kept (`add`,
  `give`) and its mark the same from both builds;
  the earlier versions of a source of more than 100,000 rows (saved three times, one brought back, one let go after its days, the store without room); words typed into a sheet and not saved, the page closed, opened by the other build (`back`, `other`, and Undo after it);
  a dashboard left with a filter, a tab and a saved view, opened by the other build in the same tab and in a new one; every database opened fresh by each build and then by the other (`made`); a person's boards and plans carried to the store, the store stood in for.
  The same values, the same words, nothing said that `main` does not say.
- No older check and no older test of any part is changed, removed or skipped. Run `node tools/old-checks.mjs` before every "built". An old check that loads one old script alone turns red when a piece leaves it and is right once it is handed the made script too;
  one that stays green can hold less (the notes say how to find those: wrap what a check looks with, note its line on both builds, then show it what it forbids, laid into the moved lines as this part's TypeScript would write it; wrap what `parts.read` gives back too, and read by eye
  each check that joins files by itself).
  - By name in `old-studio/tests/` and `old-studio/tools/` (`grep -rlE`, 2 January):
    - `workspace.js`, 19 files: `test_canvas`, `test_direct`, `test_drive`, `test_frame`, `test_objects`, `test_records`, `test_sec`, `test_site`, `test_slice`, `test_sviews`, `test_twotabs`, `test_watch`, `test_workspace`, `tests/rules/retired.txt`, `tests/oldnames_allowed.json`;
      `check-core.mjs`, `check-served.js`, `check-workspace.mjs`, `walkdash.js`;
    - `join.js`, 3: `test_join`, `check-join.mjs`, `check-served.js`. `check-join.mjs` line 11 reads the text of `join.js` and holds that it names no page, no store and no clock: as a made script that text holds the bridge's own code too. See what it reads, and say the line it needs;
    - `versions.js`, 4: `test_versions`, `check-versions.mjs`, `check-kindstay.mjs`, `check-newer.mjs`: the three programs load it by itself, after `versions-rows-columns-two.js`;
    - `unsaved.js`, 6: `test_unsaved`, `test_sheetface`, `test_join`, `check-unsaved.mjs`, `check-totalacts.mjs`, `check-served.js`. `check-unsaved.mjs` line 15 reads its text beside the part's file of step 44;
    - `shell/mine.js`, 4: `test_sendto`, `test_direct`, `test_objects`, `check-names.mjs`; `dbopen.js`, 2: `test_core_engine` (its `smalls`: no script opens a database by itself) and `test_pictures` (who asks the one opener, counted); `leftas.js`, none.
    - Twelve files name one of the tags (`shell-join`, `shell-workspace`, `shell-versions`, `shell-tcards`, `shell-dbopen`, `view-lib-kpi`): `test_fhow`, `test_join`, `test_morefns`, `test_pictures`, `test_sheetface`, `test_split`, `test_versions`, `test_workspace`;
      `check-history.mjs`, `check-late.mjs`, `check-profile.mjs`, `check-served.js`. More read the folder `templates/`, the one list or the built page; `check-twotabs.mjs` and `check-cvstore.js` run the built page.
  - **The helper `old-studio/tests/moved.py`** reads what has left the shell: the made script `shell-keeping-rules.js` and every file of a part that script names (`left()`), and the shell with it (`shell()`). 29 unit files name it (`grep -l`).
    A piece of `shell/mine.js` that joins that script is read there by itself. It does NOT read a piece that left `workspace.js`, `join.js`, `versions.js`, `unsaved.js`, `leftas.js` or `dbopen.js`: for those, each check that forbids or counts needs its own line, or holds less.
    It reads lines of the form `  // packages/….ts` in the made script; after pull request 174 that script names files of `packages/ground-access` too.
  - `test_join.py` holds that a rule which has left `slides.js` holds no writing (`.setItem(`), and names the files; `test_twotabs.py` looks for a keeping as `IN.keep(` and as `ask.keep(`. A rule of this part never says `localStorage`: a check that forbids a writing looks for `.setItem(`.
  - Run all the old check programs (182 files `check-*` in `old-studio/tools/`; the 214 unit files are GitHub's), not those a search finds.
  You do not change one. Name each in the pull request with the exact line it would need; your reviewer decides (check behind, or the work wrong),
  posts the "Check behind" comment on the pull request itself and sends you its lines word for word. Only then you change exactly what it names.
- Nothing outside the rows of your step is moved: not the home's folders, not the rule for unused sources, not what a save did in words, not a dashboard packed and sent. No other part is made.
  `tools/move.mjs`, `tools/bridge.mjs`, `apps/bridge/src/index.ts`, `old-studio/engine/`, `old-studio/functions/` and the guards (`tools/check-shape.mjs`,
  `tools/check-tiers.mjs`, `tools/old-checks.mjs`, `tools/old-studio-checks.mjs`, `tools/plan.mjs`, `tools/memory-check.mjs`) are used as they are.
- Do not edit `CLAUDE.md` (the project's), `AGENTS.md`, the status file, the status report, `docs/history/` or `docs/plan/`. Where a row is wrong or something stays, you tell the coordinator what "Rows that stay" and "Tried" should say, and the coordinator writes it.
- Add no second repository to your session.
- **A fault of the app found on the way is told to the coordinator and not mended**: it becomes a step for after the move (decisions 90 and 98). Those known in this part: `three` and its empty lists (step 326, above); late typing offered back (318); a first visit that loads twice (319);
  an older store that found no room (321); `join` of the shared store (323); a theme whose cover cannot be shared (324); a kept record told twice. None is mended here, and none is made worse.
- **Two pull requests are open beside this step and not merged** (2 January, 01:30 UTC). Neither changes one of your seven old files.
  - **Pull request 174, step 56** (`claude/step-56-who-may-see-and-change`, the new part `packages/ground-access`): it changes `old-studio/templates/shell/shared.js`, and it carries its piece in **`shell-keeping-rules.js`** with `apps/bridge/src/carried/shell-keeping-rules.ts`.
    You share that made script and its carried file (row 4 alone), the built file of `shell-app`, and `apps/bridge/package.json`, the lock file, `docs/reference/where-every-file-goes.md`, `old-studio/site/index.html` and `sw.js`.
    `shell/mine.js` asks `viewer` of `shared.js`, which is 174's subject ("who reads"): leave that line as it asks today. Row 4 is not carried before 174 is merged and taken in.
  - **Pull request 175, step 54** (`claude/step-54-links-move-1-of-2`, the new part `packages/ground-links`): it changes `anywhere.js` and `sources.js`, makes `anywhere-description-cleaned-written.js` and adds to `sources-columns-changes-headings.js`. You share no old file and no
    made script with it.
    You share the made lists: `apps/bridge/src/names.json`, `old-studio/engine/scripts.json`, `old-studio/templates/shell.html`, `apps/bridge/package.json`, the lock file, `docs/reference/where-every-file-goes.md`, `docs/reference/what-goes-through-the-bridge.md`, the built page's marks.
    `versions.js`, `unsaved.js` and `shell/mine.js` ask names of `PORTAL.sources` (`SHEET_LISTS`, `MAPS`, `bulk`, `rowsOf`, `whole`, `labelled`, `when`, `alone`): leave each asked by its old name. Step 54's second pull request (rows 2 to 4: `formula.js`, `shell/archive.js`,
    `shell/documents.js`) may run beside you too.
  - Step 55 (`viewlink.js`, which `leftas.js` asks) and step 58 wait and are not started. The coordinator tells you which moves run.
  - The rule of the join: whichever is merged later keeps the other side's `apps/bridge/src/names.json`, takes `main` in, runs `node tools/bridge.mjs --write --with <that file>` (`--check` is red for a carried name that lost its "moved"),
    never mends a made list by hand, runs its checks again, and pushes once; its reviewer looks at the join. An older check both sides changed is joined by hand so that both sides' decided lines stand. After taking `main` in with a new part: `npm install`. The coordinator tells you
    each time.
- **By the owner's word and what the last moves taught** (decisions 82 to 85; "What every coordinator of the move does" in `docs/reference/how-the-move-goes.md`):
  - "A row never stays only to save work on checks. If that is the only reason, it moves." Whatever you leave behind needs a reason that is not about checks, written for "Rows that stay" in the form
    "- Row N (`file`), in part: <what stays and why>. With step <number>, <what that step takes>." The steps that wait for these files: 143 (`workspace.js`, the folders), 134 (`workspace.js`, unused sources), 102 (`versions.js`), 137 (`shell/mine.js`).
    For what stays of `unsaved.js`, `leftas.js`, `dbopen.js` and of the sending in `shell/mine.js`, no step has a row: say which step you advise for each.
  - Where a check would hold less after your move (it stays green and tests less), name it in plain words in the pull request, with the line that makes it whole. The part's own tests are no reason to pass such a check over.
  - Push to your branch after each finished piece, with no pull request until your pull request is ready. Once it is open, each push starts GitHub's checks anew: push once for each round.
  - Say the size of the page and of a downloaded dashboard and presentation, before and after, and the count of names that begin with `cut` and of thin lines.
  - Count exactly: files, tests, right answers, programs run. Never "about".
- `bridge.mjs --check` holds the downloaded files, but not a handed script that asks an old moved name while it loads: that is why you open the two downloaded files yourself.
- Since step 302 the program refuses a hand-cut piece at its first carrying (the list does not know its name yet); the same command a second time carries it. Say so in the pull request if you meet it.
- Run no long check by hand: not all the old Studio's unit checks, not the full walk. GitHub runs the unit checks on your pull request (about 14 minutes). Each push starts them anew.
  One file of them you do run, whole and alone, before "built": `tests/test_budgets.py` (give it more than ten minutes, and know how its end is written); and by themselves those that ask git for the files (`grep -l ls-files tests/test_*.py`).
  Your session cannot rest with changes that are not pushed: keep what waits for a decision outside the project's folder, commit when all is decided, and push once.
- A choice that is the owner's goes to the coordinator as a question, the recommended answer first. Carry on with what does not depend on it. You never speak to the owner.

## 5. The checks

On your last commit, with their counts in the pull request, each count exact:

- `npm run types`, `node --test "packages/ground-keeping/test/*.test.ts"`, `node --test "tools/*.test.mjs"`, `node tools/check-shape.mjs`, `node tools/check-tiers.mjs`, `node tools/gate.mjs --ci`.
- `node tools/build-page.mjs` and `node tools/bridge.mjs --check`. In `old-studio/`: `python3 -m engine build`, `python3 -m engine.scripts --check`, `python3 -m engine.doors`.
- `node tools/old-checks.mjs`, and `tests/test_budgets.py` whole and alone: before every "built". One nudge and its Undo, counted on `main`'s build and on yours: the same two numbers.
- Say exactly which built files differ from `main`'s and why, and that every other one is the same, byte for byte.
- All the old check programs once (two at once; `check-twotabs`, `check-totalacts` and `check-twice` alone, they need the machine's memory), each with `main`'s count of right answers or named. Say how many programs you ran.
  `check-join.mjs`, `check-twotabs.mjs`, `check-cvstore.js`, `check-workspace.mjs`, `check-versions.mjs`, `check-unsaved.mjs`, `check-store.mjs` and `check-drive.mjs` are among them, by their names.
- The blocks of the walk and the pressed points of this part, never the full walk: choose them by their first lines (`node tools/old-walk.mjs --only "<words>"`), name each, and say which were red on `main` too.
- In a browser, beside `main`'s build, going into the shadow roots: home with a folder of one's own, a presentation with a slide of one's own and its editing screen (a change kept, the page loaded again), a dashboard left with a filter and opened again,
  a data source's sheet with its earlier versions, Settings with Back up and Restore, a downloaded presentation and a downloaded dashboard: the same in every element's words, with no error. A picture of each in the pull request.
- What section 4 asks: two tabs and two builds, a slide changed in both and deleted in one; kept by one build and opened by the other, both ways; a store that is full, one that refuses, a private window.

## 6. The report

To the coordinator's session, in ten lines at most: the pull request; which rows moved with the program, which by hand, which stayed and why; which built files differ; the checks with their exact counts; one nudge and its Undo; every older check that is red or would hold less and the
line it would need;
what was red and what you did about it; what is broken, unfinished or not checked. The details stand once, in the pull request.
Say in your first line, word for word, whether the app told you at your start "The locks are on". Report "built" as soon as the pull request is ready: your reviewer starts then, while GitHub runs.

## 7. The model

`claude-opus-5-6` at `xhigh`, as every move of the ground so far, and here with more reason than before: the rule of two tabs, the document of a restore and the versions of a source are what a person's work is kept by, and a fault in them is seen by no screen until the work is gone.
