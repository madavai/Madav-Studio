Step 55: Links: move 2 of 2

- Build: the move. Its status file: `docs/status.md`.
- Coordinator: `session_01R7sWUKw66hDGnuRizbE6cY` (the seventh). You report there, and ask there.
- Branch: `claude/step-55-links-move-2-of-2`, your ONLY branch. Pull request: "Step 55: Links: move 2 of 2". It holds step 55 alone, 2 rows.
  A lock holds a session to one branch, and refuses every commit once a pull request of that branch is merged.
  Should the step come in two pull requests, you build the first alone, and a NEW worker builds the second on the same name ending in `-2`.
- Your start names the step as "step 55", this branch, the tag `worker`, the model and the effort: a start without one of them is refused.
- Model: `claude-opus-5-6` at `xhigh`. More than the least, because a move changes what runs: as every move of stage 3.
- Step 54 is Done (pull requests 175 and 191): `packages/ground-links` stands, with five pieces. You add two files to it and make no part.
- **The first pull request of step 59 is merged before you start** (the cleaners; it takes a stretch of `grid.js`, and so changes the print of the code, as you will).
  If the status file on `main` does not say that it is merged, stop and say so: two moves that change the same print are never open at once.
- Written on 2 January 2027, on `main` at `9fad7db`. Every number here is of that hour, each with the command that gave it: look again after you merge `main`.
- The lines of both rows hold today as the plan says them (41-82 and 39-53; neither file has a door). What the rows say of a file `*.for-apps-studio.js` does not hold: see section 3.

## 1. Why

It builds step 55, `docs/plan/055-links-move-2-of-2.md`. Read its top and "What is always true" in `docs/blueprint.md`, and no other step.
Every line of "Good looks like" and "Ifs and buts" is yours to make true. What the reading found for this part: `docs/materials/reading/ground-links.md`.
Read first "The owner's rules for the move" in `docs/reference/how-the-move-goes.md` and "Project rules" in `CLAUDE.md`: stability comes first, and they hold for you.
Read on that page, whole: "How one part moves", "How a part is put on the bridge", "A door", "What a moving step has to know, beyond the bridge", "A move with the program" and "Which checks, and when"; `docs/reference/the-framework.md` for what the ground may use;
and, whole, every file in `docs/reference/notes/`. Read first and twice: `ground-links.md` (what the two workers of step 54 left; it names you three times) and `ground-keeping.md`, "The print of the code changed, once". Then the part's own `packages/ground-links/CLAUDE.md`.
**For this step above all: the form of a link is a promise to the people who kept or sent one.** A link made today must open the same view tomorrow. A link made by the old build must open the same in yours, and one made by yours the same in the old build.
The names in the address and their order never change. A fault here opens another view than the one somebody sent, or nothing. Where you are not sure, the line stays and you ask.

## 2. What the owner will see

- Nothing new on a screen: the Studio opens and behaves as before. "Copy a link to this view" gives the same address, letter by letter; a link opened shows the same filters, tab, saved view and controllers.
  "See the detail" on a chart far from its page opens that page at the chart's view, and Back returns, as today.
- Once, at its next opening, every dashboard works its kept answers out once more (the print of the code is another). No figure changes, and nothing is said. The coordinator tells him before it merges.
- In his status report, the step is done or done in part, and all of "Links between documents" has its home.

## 3. What to build

Where it lands (the skill `add-feature`): the part `packages/ground-links`, which stands; two new files in `src/`, offered through its front door `src/index.ts`. The plan proposes `src/chapters.ts` and `src/viewlink.ts`.
The five files there are named by what they hold (`anywhere-description-cleaned-written.ts`): say in your plan the two names you advise. No new part, no `npm install` for one.
The ground may use other parts of the ground only, and a part of its own tier is handed in by name, never brought in (only its types: `import type`). A file of this same part may be brought in; read the trap of `anywhere` below before you do.
The carried files in `apps/bridge/src/carried/`, the made scripts in `old-studio/templates/`, the rows of `docs/reference/where-every-file-goes.md`: written by the program, never by hand (a row cut by hand has its two rows there by hand, as steps 51 and 56 had).

1. **The program, and why it is not the way here.** `node tools/move.mjs 55 --dry` said today "Something is left for the worker: 4 refused, 0 to do", and changed no file (`git status` was empty after it):
   - "chapters.js, lines 41-82: it sets or hangs something while the script loads (`R.go=go`, `R.back=back`, `R.first=first`, `R.now=…`, `G.PORTAL.chapters=R`) […]; it reads window, R, G while the script loads";
   - "viewlink.js, lines 39-53: the stretch begins or ends inside a function or a list" (line 53 is the closing line of the whole file);
   - and each row itself: "chapters.for-apps-studio.js is cut out of it first (row 1)", "viewlink.for-apps-studio.js is cut out of it first (row 2)".
   - **No file `*.for-apps-studio.js` is made.** Neither exists (`ls old-studio/templates/*for-apps-studio*`: none), and the program cannot cut one. As in steps 41, 43, 45, 53 and 57: what is left of the old file IS that file, and step 143 finds its stretch in it.
   - **A trap.** If the rows are put right so that they name no such file, the same command says "0 refused, 2 to do", and means each WHOLE file, the page's lines with it. Never run it so. Both rows are cut by hand, in part,
     exactly as "How one part moves" and the bridge page say; the program carries what was cut by hand, as in steps 51 to 54 (their notes). `--dry` can say 0 refused where the real run refuses.
   - Never loosen a refusal, and never change the program to make a row pass. A fault or a limit of the program you find is told to the coordinator, not mended here.
   You write each piece as TypeScript, with its types, doing exactly what the old lines do: no behaviour is changed, mended or tidied, an old fault included.
   A carried part runs where the old scripts run: nothing newer than they use (no `?.`, no `??`); `apps/bridge/test/what-a-browser-needs.test.ts` holds it (a `#` before a letter inside a pattern turns it red: write `[#]`; `ground-links.md`).
2. **Tests of the part** in `packages/ground-links/test/`, in new files of their own (an older test or helper of the part is an older check too): for every piece, the old answers, old lines beside new on many values
   (also empty, broken, very large, odd types, a list that is no list, letters of every script, a sign outside the first plane of letters, a control character, a name with a quote, a bracket, a `&`, a `#`, a `?`).
   **Each moved function has a kept test that fails when the function is emptied**: empty each one once, see its test turn red, and say the count. Lay one fault in as a control first.
   `test/values-alone.test.ts` stays unchanged in what it refuses: `document`, `window`, `location`, `history`, `localStorage`, `setTimeout`, `Date`, `PORTAL` and more. A line that needs one of them stays in the old file, or is handed it as a question.
3. **One test more, left to you by the reviewer of step 54** (`docs/plan/054-links-move-1-of-2.md`, "Tried", its last line): nothing, old or new, sees it if a tab's name that stands in two workbooks took the first one
   (`=Jan!B2` typed from a third source, `Jan` a tab of two others). Find the rule by what it does (the terms and `acrossSources`, "two of one name are told apart"), ask `main`'s lines what they answer, and keep that answer as a test of one line.
   Then lay the fault in (it takes the first one) and see the test turn red. You change nothing of the rule. If `main` itself takes the first one, keep no test: tell the coordinator, it is a fault of the app for after the move.
4. **The part's own `CLAUDE.md`** (60 lines at most; it has 35): the two pieces in its list, and the form of a link to a view among "What was written is always read", with the test that holds it.
5. **The notes for the next worker** (decision 77): a chapter of your own at the foot of `docs/reference/notes/ground-links.md`, "Step 55". Only what is new: what the program refused, how each page thing is handed in, where the made scripts stand,
   how the print of the code was measured and what a dashboard did at its next opening, which old checks needed what, what step 143 must know, the time it took. Hand the program its name with `--also`. You do not write on `how-the-move-goes.md`.

Its two rows are what is left of two old files, 80 lines together with their notes (41 and 39). Both files are one closed function each, strict, with no door (`wc -l`: 83 and 53; `cat -n`). Every script asks their names only after looking whether they are there.

- **Row 1 is `chapters.js`: lines 1-40 and the closing line 83. Lines 41-82 stay, for step 143.**
  - What is yours, by content: the note at the top (1-16), `NAME` (21), `list` (22), `fOf` (23), `view` (24-34, from `function view(kpi, lens, alone)` to its `return fOf(n ? out : got);`), `on` (35-37). Five names, 17 lines of code.
  - **It needs nothing of the page**: no `location`, no `history`, no `document`, no store. All of it is values: which name of a column counts (`NAME`, 80 letters), a list cleaned (no empty member, text, 200 at most),
    the view a chart shows as `{ months, F }` or nothing, and whether "See the detail" stands on a surface (`"slide"`, `"dash"`).
  - **What it asks, each looked for at each asking, each with its old answer where it is not there**, handed in as a question by name and never the shared name whole:
    `PORTAL.sviews.fOf` (a higher tier, Dashboard; where it is missing, line 23's own stand-in answers: keep both ways), `PORTAL.filters.rule` (where it is missing, the value is taken as a list),
    `PORTAL.core` (`tab`, `row("chap")`, `allowed`, `surface`, asked in this order; where the core is missing or has no such row: `true`). `lens.get()` is asked inside its own `try`, once.
  - **What stays, lines 38-82**: line 38 (`var R = { view: view, on: on }`) and line 39 (the way out where there is no `document`, which hangs the two names) hang and read while the script loads; then "the going":
    `at`, `hashOf`, `board`, `say`, `pill`, `shut`, `lay`, `go`, `back`, `first`, the listener of `hashchange` (80), and the lines that hang `go`, `back`, `first`, `now` and `PORTAL.chapters` (81, 82).
    They read `location.hash`, set it, make the Back button (`#chap-back`) and wait 160 ms. No ground may do that. `PORTAL.chapters` is hung by the old file at the old moment, with the same six names.
  - **Who asks it** (`grep -rn 'PORTAL\.chapters' old-studio/templates`; `apps/bridge/src/names.json` line 54): `views/lib/widgets/model.js` 502 (`go`, `view`), `views/lib/widgets/chead.js` 126 (`on`), `shell/bar.js` 346 (`first`), `views/lib/kpihost.js` 1543 (`first`) and 1558 (`now`).
    `view` and `on` are yours; `on` is asked for every chart's head that is drawn: taken back as a value by the old line, it costs no call more (a thin line would).
  - **Its tag**: alone in the script `shell-chapters` (`old-studio/engine/scripts.json` line 52; `shell.html` line 136), which has `data-part` and none of `viewer`, `handed`, `asked`, `never`. So no downloaded dashboard carries it,
    and a downloaded presentation carries the tag whole (`ground-keeping.md`, "Where the made scripts are"). It arrives before the first screen (it stands before `shell-app`).
  - **Nothing of it is kept**: a chapter lasts as long as the visit to its page. So no link of this row is a promise; what must hold is the view a chart opens its page with, for every chart.
  - The note at its top names `tools/check-chapters.mjs`: there is no such file (`ls old-studio/tools/check-chapters*`). Say so in the pull request; you write no old check.
- **Row 2 is `viewlink.js`: lines 1-38 and the closing line 53. Lines 39-52 stay, for step 143.**
  - What is yours, by content: the note at the top (1-15), `MOST`, `KEY`, `ID` (18), `isObj` (19), `word` (20), `clean` (21-28), `code` (29), `read` (30), `of` (31), `address` (32), `base` (33-36). Eleven names, 19 lines of code.
  - Lines 37 and 38 make `PORTAL.viewlink` and hold `WAIT`, with `take` and `put`: what a link said, handed to its page once. `catch` (which stays) writes into `WAIT` itself, and the part remembers nothing between two questions.
    Most likely these two lines stay, and take your eleven back as values in the old order of the names (`MOST`, `clean`, `code`, `read`, `of`, `address`, `base`, `take`, `put`). Say in your plan which way, and why.
  - **What stays, lines 39-52**: the way out in Node and in a downloaded file (39: `data-file`), `here` (40: `location.href`, `location.protocol`, the host app, the company's address), `say` (43: 900 ms, `PORTAL.said`),
    `catch` (44-50: `location.hash`, `history.state`, `history.replaceState`, the listener of `portal:route`, `PORTAL.shell.shown`), `behind` (51), and the start (52: `catch` run once, `on`, the listener of `hashchange`, taken first).
    The two sentences it says stay with them, letter by letter. It must run before the shell reads the address: the order of loading is a rule here.
  - **It needs nothing of the page**: `base(o)` is HANDED the address, the protocol, whether it is a file and whether it stands in another app, as values, by line 40, which stays. All of yours is values in and out.
  - **What it asks, each looked for at each asking**: `PORTAL.filters.clean` (every filter of a link goes through it, on the way out and on the way in) and `PORTAL.anywhere` (`pack`, `unpack`, `baseOf`).
  - **A trap: `pack` and `unpack` stand in this part now, and must still be ASKED, never brought in.** `code` gives `""` and `read` gives `null` where `PORTAL.anywhere` is not there, and it is not there in a downloaded presentation:
    the tag `shell-anywhere` has no `data-part`, `view-lib-kpi` has. Brought in by name, a file would write a link where it wrote none, and carry the rules a second time. Hand the question in: is the home there, and then its three names.
    The code is the one of a tile's address, never a second one; what is read back is cleaned by `clean` again, as today.
  - **Who asks it** (`grep -rn 'PORTAL\.viewlink' old-studio/templates`; `names.json` line 606): `views/lib/kpihost.js` 1540 (`take`), 1584 (`clean`) and 1808 (whether it is there), `views/lib/widgets/heads.js` 706 (whether it is there),
    `views/lib/widgets/way.js` 36 (`here`), `linkcard.js` 8 (`address`, `here`), and `leftas.js` 10, which hands the whole of `PORTAL.viewlink` to Keeping: `leftas-how-dashboard-left.ts` asks `clean` and `behind` ON it.
    `apps/bridge/test/what-the-page-hands-the-keeping.test.ts` line 28 holds that `clean` is asked with `this` being `PORTAL.viewlink`. None of yours reads `this`; keep it so, and the names hang where they hung.
  - **Its tag**: the sixth file of the script `view-lib-kpi` (`scripts.json` line 112; `shell.html` line 241), between `periods.js` and `leftas.js`. The tag has `data-part`; the file has no `viewer`: no downloaded dashboard carries it,
    a downloaded presentation carries the tag whole, and there the script ends at line 39. It arrives before the first screen.
- **The form of a link to a view never changes. Each line below is held by a kept test, letter by letter, in `test/kept-forms.test.ts`'s kind (a new file of yours), written out and not worked out by the rule it tests:**
  - the address: `<base>#page-<id>?view=<code>`, the id 4 to 12 of `a-z0-9`; read by `^#(page-[a-z0-9]{4,12})\?view=([^&]*)$`; nothing after the code, no `&`; a base that is empty or a key of another form gives `""`;
  - the names in the value and their order, as `clean` writes them: `f` (`months` always an empty list, `F` the filters by column), `l` (a filter's column: its name), `t` (the tab), `w` (the saved view's id), `n` (its name), `c` (the controllers).
    The code is the text of that value: another order of the names is another code, and a link somebody kept would no longer be the link the app gives. The filters stand in the order they came, the first 40, `month` from `months` last where `F` has none;
  - what counts: a column `^[A-Za-z][\w|-]{0,89}$`; a column's name 200 letters, only where its filter stands; the tab 24 letters; `w` empty (Standard) or `^[a-z0-9]{4,12}$`; `n` 40 letters and only with a `w`;
    a controller `^[A-Za-z][\w-]{0,60}$`, 40 at most, a number that is finite or a text of 80 letters; a control character becomes a space; a value with nothing set is `null`;
  - the limits: nothing is written where the value's text is longer than 6,000 letters (`MOST`; the card then says so); nothing is read from a code longer than 24,000. `anywhere`'s own reader stops at 12,000 (step 330, carried as it is): keep what happens between the two as it is;
  - `base`: `""` in a downloaded file; the page's own address without what follows `?` or `#` at `http:`, `https:` and `file:` outside another app; else the company's own address, by `baseOf`;
  - the name `view9` in the browser's own history and the two sentences stay in the old file: they are step 143's, and must read the same after your move.
  Old beside new on every one of these, also on what `tools/check-viewlink.mjs` feeds it (names with letters of several scripts, `<`, a sign outside the first plane), and on codes cut short, doubled, and with one letter changed.
- **Where the made scripts stand is yours to advise; the coordinator answers.** What was found today:
  - Row 2's piece must stand inside the tag `view-lib-kpi`, before `viewlink.js`: a made script in a tag without `data-part` (`anywhere-description-cleaned-written.js`, in `shell-anywhere`) is in no downloaded presentation,
    and `viewlink.js` would ask a name that is missing there while it loads. A made script in an existing tag adds no script file.
  - Row 1's piece: a made script of its own in `shell-chapters`, before `chapters.js`. Or both pieces in ONE made script there: `shell-chapters` stands before `view-lib-kpi`, both have `data-part`, and one costs one name that begins with `cut`, two cost two.
    Then the print still changes, by the text of `viewlink.js` alone. Say which you advise, what each costs in bytes, and that the program proves the order on the page and in a downloaded file.
  - The order of every existing script stays exactly as it is. A made script is read before the script its piece was cut out of.
- **A set made by a line is not there before that line.** The old functions were there from their script's first line. Show for each piece that nothing asks it earlier while its script loads (`ground-links.md`, "What is handed on while a script loads"),
  and that no question is asked while the set is made. Right after each cut, before any check: the compiler's look for missing names, beside `main`'s (`tsc --checkJs`; `ground-words.md` says how).
- **THE PRINT OF THE CODE changes, once, and it cannot be helped.** It is made of the text of the two tags `view-lib-kpi` and `shell-exact` (`codePrint` in `old-studio/templates/shell-keeping-rules.js`, line 716). `viewlink.js` stands in the first:
  any letter of it that changes gives every dashboard's kept answers another root, and they are worked out once more at its next opening. `chapters.js` stands in neither tag.
  - On `main` the print is `81a52c7bfa` by the coordinator's count, and another once the first pull request of step 59 is merged: measure `main`'s yourself, and yours, and say both, with how you measured.
  - Change the tag once: every other file of it is `main`'s, byte for byte, and `shell-exact` is `main`'s whole. Show it.
  - Show on "How to", the largest dashboard of the example, what `ground-keeping.md` shows: the answers missed and worked out at the first opening, all found at the second, the same words each time.
  - The coordinator tells the owner before it merges. If your move would change `shell-exact`, or the tag a second time in a later push that could have been the first, stop and ask.
- **Neither file is one of the ten names of the mark of the rules** (`RULED` in `old-studio/engine/build/portal.py`, line 22), and no name joins it. The mark on `main` is `1989094b2e` by the coordinator's count: show that yours is `main`'s, letter by letter.
- **Script files.** The page has 119 script files of a ceiling of 120 (`ls old-studio/site/js | wc -l`; `scriptFiles` in `old-studio/tools/perf/budgets.json`, held by `tests/test_split.py`). Advised: you add none.
  The one free script file is not yours: if your move would add ANY script file, stop and ask before you carry.
- **The helpers**: 90 names that begin with `cut` (`grep -c '"cut[A-Z]' apps/bridge/src/names.json`). Say the count and that of the thin lines (`node tools/move-helpers.mjs`), before and after. Advised: no thin line; one new `cut` name, two at most.
- **Since step 310 every made script is written in older words and shortened** (`tools/bridge-older.mjs`; `docs/reference/notes/the-bridge.md`). A check that looks in a made script for what must NOT be there can go blind when the words change: lay the fault in and see it turn red.
- **What must arrive before the first screen** is held at 6,430 KB (`tests/test_split.py`, `beforeAppKB`); `main` stands at about 6,360.1 KB by the coordinator's count. Both tags arrive before it.
  Say what `main` and your branch measure. Before yours is 3 KB over `main`'s, stop and tell the coordinator. Never change the limit.
- **One nudge of a slide** counts 29,773 calls on a quiet `main` of a ceiling of 30,000, and its Undo 28,388 of 29,000 (`tests/test_budgets.py`, `old-studio/tools/perf/budgets.json`; a busy machine counts more on `main` itself).
  A slide's chart far from its page asks `on` as its head is drawn. Measure BEFORE you push a carried script (the notes say how, in ten seconds), quiet, `main` beside yours. If a nudge or its Undo is more than `main`'s, stop and tell the coordinator.
- **A downloaded file carries after your move exactly what it carried before**, but for the bridge's own code where a made script joins a tag a file carries: a presentation carries both tags, a dashboard neither.
  If the program wants to add more to either, stop and tell the coordinator the bytes. Open a downloaded dashboard and a downloaded presentation yourself:
  a slide with a chart far from its page says "See the detail" as on `main`, and nothing is said that `main` does not say.
- **No colour and no currency's sign stands in a part's files** (`tools/check-shape.mjs`): not in code, a test or a comment. No address of a real person or company either: a test's addresses end in `example.com`.

Before you cut, send the coordinator your plan in ten lines, and wait for the coordinator's word:
one pull request or two, with the risk of each; row by row whole, in part, stays, and why, with today's lines and the step what stays goes with; the two names of the new files;
where each made script stands, how many script files and `cut` names it adds, and what a downloaded presentation carries then; what is handed in and by whom, `anywhere` and the filter's cleaner first; where `WAIT`, `take` and `put` stand;
the print of the code on `main` and what you expect; the forms that never change, with a kept test for each; which older checks you expect to need a line, grouped by kind;
and what your move adds to the page, before the first screen, to a downloaded dashboard and presentation, and to one nudge of a slide and its Undo.
**Advised: one pull request.** The two rows are small, share no old file, and the part stands. Two only if the coordinator wants the print changed apart from row 1.

## 4. What not to do, and who else is in these files

- What a person sees does not change. No link is written in another form, read otherwise or found no longer. The kept names and their order in the address never change.
- **The promise is proved old beside new, in a real browser**: `main`'s build and yours behind the same address, one profile, only the files exchanged (`ground-links.md`, "Two builds behind one address"). In all four orders of the two builds:
  - a link made on a dashboard with filters set (a list, a rule of the last months, a figure's limits, all but one), on its second tab, under a saved view, with its controllers moved: made by one build, opened by the other.
    The same address, letter by letter, from both; opened, the same filters, tab, saved view, controllers, the same rows, the same words on the line of filters;
  - a link whose names hold odd letters (several scripts, a sign outside the first plane, a quote, `<`, `&`, `#`, `%`, a space): the same address and the same view;
  - a very long one: a view just under 6,000 letters (a link, and it opens) and just over (no link, and what the card says); a code of more than 12,000 and of more than 24,000 letters typed into the address;
  - a broken one: cut short, one letter changed, `?view=` with nothing, a second `&`: the page opens as it does by itself, with the old sentence, once;
  - one for a dashboard that is gone, or is not in this browser: the old sentence, and the address that stands afterwards; one whose saved view, tab or column is there no longer: what is said, never passed over;
  - the page read again (the link shows again), a step back and forward in the browser's history, something changed after the link was opened and the page read again (it is not set back), a second link opened over the first;
  - a page with no address (opened inside another app, a downloaded file): the greyed button and its words; a link opened while another tab of the browser has the same dashboard (`tools/check-twotabs.mjs`, line 280);
  - "See the detail": on a slide's chart and on a dashboard's tile, a chart that keeps to its own filters and one that does not, under a view that is filtered; the page opens at that view; Back gives the page its filters as they were; presented too; the row `chap` off.
  - How a dashboard was left (`leftas.js`, Keeping) is cleaned by your `clean`: left by one build and opened by the other, the same.
  Say in the pull request, case by case, what `main` gave and what yours gave. Count the cases. A case you could not try is named as not tried.
- No older check and no older test of any part is changed, removed or skipped. Run `node tools/old-checks.mjs` before every "built". An old check that loads one old script alone turns red when a piece leaves it and is right once it is handed the made script too;
  one that stays green can hold less (the notes say how to find those: wrap what a check looks with, note its line on both builds, then show it what it forbids, laid into the moved lines; read by eye each check that joins files by itself).
  By name, counted today in `old-studio/tests/`, `old-studio/tools/` and `old-studio/engine/` with `grep -rnE`:
  - `tools/check-viewlink.mjs` line 9 loads `viewlink.js` by itself, after `anywhere-description-cleaned-written.js` and `anywhere.js` (`tests/test_filters.py` line 22 runs it). It will want your made script before it.
    Its line 8 loads `filters.js`: step 59 may have decided a line there. An older check both sides changed is joined by hand so that both sides' decided lines stand.
  - `tools/check-served.js` asks `PORTAL.viewlink.address` (lines 45089, 45097, 45121; the block "FL3", from line 45062) and `PORTAL.chapters.go` with `#chap-back` (lines 16874 to 16877; the block "Chapters", from line 16861); lines 1232 and 3920 name the row `chap`.
  - `tools/check-twotabs.mjs` lines 280 and 281 (`PORTAL.viewlink.code`, `?view=`); `tools/check-register.mjs` line 136 (the word `viewlink`); `tests/points.json` line 18083 (`#page-\w+\?view=`); `tests/rules/retired.txt` line 764 (`PORTAL.chapters.go`).
  - No file of the three folders names `chapters.js` but `engine/scripts.json`, and none loads it by itself. More read a folder, a tag or the built page as one text: run all the old check programs, not those a search finds.
  You do not change one. Name each in the pull request with the exact line it would need; your reviewer decides (check behind, or the work wrong), posts the "Check behind" comment on the pull request itself and sends you its lines word for word.
  Only then you change exactly what it names.
- Nothing outside the rows of your step is moved. No other part is made. `tools/move.mjs`, `tools/bridge.mjs`, `apps/bridge/src/index.ts`, `old-studio/engine/`, `old-studio/functions/`, the other parts of `packages/`
  and the guards (`tools/check-shape.mjs`, `tools/check-tiers.mjs`, `tools/old-checks.mjs`, `tools/old-studio-checks.mjs`, `tools/plan.mjs`, `tools/memory-check.mjs`) are used as they are. The five files of this part that stand are not changed.
- Do not edit `CLAUDE.md` (the project's), `AGENTS.md`, the status file, the status report, `docs/history/` or `docs/plan/`. Where a row is wrong or stays, you tell the coordinator what "Rows that stay" and "Tried" should say, and the coordinator writes it.
- Add no second repository to your session. No key, token or real sign-in is asked for or used: every address and every store in your proofs is a stand-in.
- **A fault of the app found on the way is told to the coordinator and not mended**: it becomes a step for after the move. Known and carried as it is: a code longer than 12,000 letters opens nothing (step 330).
- **Who else is in these files.** Three moves are being built; none has `chapters.js` or `viewlink.js` in hand:
  - **Step 59, its first pull request** (the cleaners: `collect.js`, `editor/hero.js`, `filters.js`, `handle.js`, `judge.js`, `masters.js`, `newer.js`, `grid.js`), merged before you start. You meet it in three places:
    `grid.js` stands in your tag `view-lib-kpi` (the same print, and rows side by side in `scripts.json` and `shell.html`); its stretch of `filters.js` holds `clean` and `rule`, which your two pieces ask through `PORTAL.filters`: they hang where they hung;
    and `check-viewlink.mjs` line 8. Its second and third pull requests (`filelook.js`, `ingest.js`) meet none of yours.
  - **Step 62** (`assist.js`, a new part `packages/ground-host`): none of your files. It adds a part, so `apps/bridge/package.json` and the lock file change where the made lists do.
  - **Step 53, its third pull request** (`workspace.js`, `versions.js`, `shell/mine.js`; it joins `keeping-app-alone.js`, `versions-rows-columns-two.js` and `shell-keeping-rules.js`): none of your files and none of your made scripts. It must change neither mark.
    `shell-keeping-rules.js` holds `codePrint`, which reads your tag: you read it, and change nothing there.
  - Every move changes the same made lists: `apps/bridge/src/names.json`, `apps/bridge/package.json`, the lock file, `old-studio/engine/scripts.json` with what is made from it, `docs/reference/where-every-file-goes.md`, the built page's marks.
    The rule of the join: whichever is merged later keeps `main`'s `apps/bridge/src/names.json` with its own names added, takes `main` in,
    runs `node tools/bridge.mjs --write --with <that file>` (`--check` is red for a carried name that lost its "moved"), writes the doors anew with `python3 -m engine.doors --write <the files>`,
    never mends a made list or a carried file by hand, runs its checks again, and pushes once; its reviewer looks at the join. The coordinator tells you each time.
  - **Two moves that each add a file raise the same counts in `where-every-file-goes.md`, and git joins equal numbers silently, one too few.** After every join, count them from the rows, and say the counts.
  - After taking `main` in with a new part: `npm install`, or the session's own gate is red. Measure the print, the size and the nudge again on what you took in.
  Step 143 takes what you leave of both files, and is not yours.
- **By the owner's word and what the last moves taught** ("What every coordinator of the move does" in `docs/reference/how-the-move-goes.md`; decisions 82 and 83):
  - "A row never stays only to save work on checks. If that is the only reason, it moves." Whatever you leave behind needs a reason that is not about checks,
    written for "Rows that stay" in the form "- Row N (`file`), in part: <what stays and why>. With step <number>, <what that step takes>." What stays of both rows goes with step 143, the shell's first move.
  - Where a check would hold less after your move (it stays green and tests less), name it in plain words in the pull request, with the line that makes it whole. The part's own tests are no reason to pass such a check over.
  - Push to your branch after each finished piece, with no pull request until the step is ready. Once the pull request is open, each push starts GitHub's checks anew: push once for each round.
  - Say the size of the page and of a downloaded dashboard and presentation, before and after, and the count of names that begin with `cut` and of thin lines.
  - Count exactly: files, tests, right answers, programs run, cases proved. Never "about".
- `bridge.mjs --check` holds the downloaded files, but not a script that asks an old moved name while it loads: lines 37 and 38 of `viewlink.js` and line 38 of `chapters.js` are such lines. That is why you open the two downloaded files yourself.
- Since step 302 the program refuses a hand-cut piece at its first carrying where the list does not know its name yet; the same command a second time carries it. Say so in the pull request if you meet it.
- Run no long check by hand: not all the old Studio's unit checks, not the full walk. Those are GitHub's: it runs the unit checks on your pull request (about 14 minutes), and each push starts them anew.
  One file of them you do run, whole and alone, before "built": `tests/test_budgets.py`.
  Your session cannot rest with changes that are not pushed: keep what waits for a decision outside the project's folder, commit when all is decided, and push once.
- A choice that is the owner's goes to the coordinator as a question, the recommended answer first. Carry on with what does not depend on it.

## 5. The checks

On your last commit, with their counts in the pull request, each count exact:

- `npm run types`, `node --test "packages/ground-links/test/*.test.ts"`, `node --test "apps/bridge/test/*.test.ts"`, `node --test "tools/*.test.mjs"`, `node tools/check-shape.mjs`, `node tools/check-tiers.mjs`, `node tools/gate.mjs --ci`.
  `node --test "packages/ground-keeping/test/*.test.ts"` too: Keeping asks your `clean`.
- `node tools/build-page.mjs` and `node tools/bridge.mjs --check`. In `old-studio/`: `python3 -m engine build`, `python3 -m engine.scripts --check`, `python3 -m engine.doors`.
- `node tools/old-checks.mjs`, and `tests/test_budgets.py` whole and alone: before every "built".
- Say exactly which built files differ from `main`'s and why, and that every other one is the same, byte for byte; the tag `shell-exact` among those that are the same. Say the mark of the rules and the print of the code on `main`'s page and on yours.
- All the old check programs once (two at once; `check-twotabs`, `check-totalacts` and `check-twice` alone, they need the machine's memory), each with `main`'s count of right answers or named. Say how many programs you ran.
  `check-viewlink.mjs`, `check-anywhere.mjs`, `check-twotabs.mjs` and `check-register.mjs` are among them, by their names.
- The blocks of the walk and the pressed points of this part, never the full walk: choose them by their first lines (`node tools/old-walk.mjs --only "<words>"`), name each, and say which were red on `main` too.
  Those of a link to a view are found in `tools/check-served.js` by "FL3" and "B35", and in `tests/points.json` by "Copy a link to this view"; those of "See the detail" by "Chapters" and "Y12".
- In a browser, beside `main`'s build, going into the shadow roots: home, a dashboard with its line of filters and the card "Copy a link to this view" open, the same on a phone's width, a dashboard opened by a link,
  a slide with a chart far from its page and its "See the detail", the page it opens with the Back button, a presentation presented, a downloaded presentation and a downloaded dashboard: the same in every element's words, with no error.
  A picture of each in the pull request.
- What section 4 asks: the promise old beside new, in all four orders, case by case; and a dashboard's kept answers worked out once more and found the second time.

## 6. The report

To the coordinator's session, in ten lines at most: the pull request; which rows moved with the program, which by hand, which lines stayed and why; which built files differ; the print of the code before and after, and that the mark of the rules is `main`'s;
the checks with their exact counts; the cases proved, by count, and each that differs; every older check that is red and the line it would need; what was red and what you did about it; what is broken, unfinished or not checked.
The details stand once, in the pull request.
Say in your first line, word for word, whether the app told you at your start "The locks are on". Report "built" as soon as the pull request is ready: your reviewer starts then, while GitHub runs.

## 7. The model

`claude-opus-5-6` at `xhigh`, named by your start. Why more than the least: a move changes what runs, a link is a promise to people who kept one, and every move of stage 3 was built so.
