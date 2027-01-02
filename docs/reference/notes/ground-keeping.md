# Notes from "Keeping and sharing" (steps 50 to 53)

For steps 51 to 53. The first pull request of step 50 moved the small rows, its second the store (row 9); step 51 begins below. Only what is new beside the notes of the moves before it; `ground-reading.md` and `the-bridge.md` are read first.

## What moved, and what stays

| Row | Moved | Stays in the old folder, and why | Goes with |
|---|---|---|---|
| **1**, `functions/api/store.js`, lists joined | Nothing | It runs on a server: the web address takes the file as it lies, and the bridge carries a part into the page alone | Step 148 |
| **2**, `assist.js`, the talk | By hand, whole (`talkKept`) | Nothing of the row | |
| **3**, `collect.js`, the basket read and kept | By hand, whole (`basketKept`) | Nothing of the row. What a piece is and how a basket is cleaned is handed in (`clean`, `one`, `sig`) | Step 59, the cleaner |
| **4**, `drive.js`, the saved copy's rules | By hand, whole (`savedCopy`) | Nothing of the row. `text` is handed in | |
| **5**, `editor/head.js`, keeping | Nothing | Every line reads or sets the live state `E` or calls the screen. The one comparison in it that does not would be a call more at every key | Step 130 |
| **6**, `gridsheet.js`, two small choices | By hand, whole (`smallChoices`) | Nothing of the row | |
| **7**, `icons.js`, icons of one's own | By hand, in part (`ownIcons`): the cleaner, the list, its keeping, the rule for a backup, a name given, an icon taken away, the limits | `markOf` (it draws), `builtIn` (it reads a block of the page), `mineTake` (it fills the picker), `mineAdd` (it reads a file, by `PORTAL.pictures` and the canvas) | Step 74 |
| **8**, `ideabox.js`, ideas looked at | By hand, whole (`ideasLookedAt`) | Nothing of the row | |
| **9**, `ingest.js`, the database and unsaved typing | By hand, whole (`browserStore`) | Nothing of the row. What is the page's is handed in | |
| **10**, `sendto.js`, the old dashboard | By hand, whole (`oldBoardMoved`) | Nothing of the row. `rekey` was never of it | |

## Where the made scripts are

- **`keeping-app-alone.js`** holds the four pieces the app alone has (rows 2, 3, 7, 8), in the tag `shell-join`. That tag is read before all four and has no `data-part`.
- **A downloaded presentation carries every tag with `data-part`**, `shell-dbopen`, `shell-drive`, `shell-sendto` and `shell-icons` too, whatever `never` says in the one list: `never` keeps a script out of a downloaded dashboard alone.
  So the icons' piece may not stand beside `icons.js` or `dbopen.js`: it lay between the marks a file leaves out, and a made script has no marks.
- `drive-saved-copy-parts.js` and `sendto-old-moved.js` stand in the tags of their old files. A presentation carried those rules before, so it grows by the bridge's own code alone, 1.6 KB for each.
- The two small choices joined `gridsheet-french-spanish.js`, which `gridsheet.js` asks already.
- One made script instead of four saves 4.6 KB before the first screen. Its one name on the bridge's list, `cutKeepingAppAlone`, is asked by four old files, and the list does not see which piece each asks. The script goes when the last of steps 59, 74, 115 and 131 has taken its piece.

## How a store is handed in

- **As a question, asked inside the same `try`**: `small: function () { return localStorage; }`. A browser that refuses its store throws when the name is said, not when it is read. Handed over as a value it would stop the whole script as it loads.
- `test/handed.ts` has a store that can be full or refused, and writes down every asking. So the kept stories hold not only what comes out, but what was read and written, in its order.
- **A question is a call, and the nudge of a slide counts them.** The ideas are asked at every nudge: the first cut counted 29,775, two calls more than `main`: one for the rules of the ideas (`rules`, asked by `shown`), one for the visit's store (`visit`, asked by `meet`).
  The first is saved by handing the rules over by name, for `ideas.js` is read before and nobody replaces them; the other by asking what is held as `kept || load()`. The count is `main`'s again, 29,773. `tools/perf/budget.js`, stopped after its step `slide.undo`, says it in ten seconds.
- A time is handed in twice over: how a written time is read (`read`), and how a time stands in the reader's own day (`day`, five figures). `test/values-alone.test.ts` refuses a clock's own hours.

## Which old checks need what

| It loads | It needs too, before it |
|---|---|
| `icons.js` (`check-canvas.mjs`, which most checks of the canvas take their loader from, and `check-deckfile.mjs`) | `keeping-app-alone.js` |
| `assist.js` (`check-assist.mjs`, twice) | `keeping-app-alone.js` |
| `drive.js` (`check-drive.mjs`) | `drive-saved-copy-parts.js` |
| `sendto.js` (`check-sendto.mjs`) | `sendto-old-moved.js` |

- All are red as they load, none in silence (row 9 has one that is: below). `tests/test_ideas.py` looks for the rules of the ideas being asked in `ideabox.js`, and finds two of the three in the part.
- Right, and holding less: `check-drive.mjs` line 142, `tests/test_drive.py` line 67 and `tests/test_sendto.py` line 43 (no page and no store in the rules), `tests/test_slice.py` line 48 (what never goes into a downloaded dashboard, by name),
  `tests/test_assist.py` line 113 (the name of a secret), `tests/test_cells.py` line 63 (how a sheet is held), `check-ownforms.mjs` line 109 (the name of a shape in the icon picker).
  Five more were found by the reviewer: `check-grid.mjs` line 168 (how often the rows are drawn), `tests/test_away.py` line 62 (a window that listens to its own veil), `tests/test_menu.py` line 69 (the old rows of themes), `tests/test_inplace.py` line 33 (a name typed in place), `tests/test_rails.py` line 98 (the class `co-seg`).
- **The part's own tests are no reason to pass such a check over.** They hold that no piece names the page or a store. They do not know the words an older check forbids or counts (`.target === back`, `themeTiles`, `inplace.edit(`, `co-seg`, a fifth `rowsOf(sc, body`), and a piece with one of them in it stays green everywhere else.
- They were found by a small file before each check: in Python `assertIn`, `assertNotIn`, `assertRegex` and `re` are wrapped and every start of a program is skipped, so that all unit files take some minutes; in Node `includes`, `indexOf`, `match`, `test` and `exec`.
  Each notes its line where the text holds a word of the moved lines, on both builds. Then each is shown what it forbids, laid into the moved lines.
- `test_icons.py` holds that the tag `shell-icons` has `icons.js` alone, and `test_sec.py` that `icons.js` says `P.icons.keptRules[OWN] =`.

## Row 9: the browser's store and unsaved typing

- **One maker, `browserStore`**, called once in `ingest.js` (`KEEPS`), where the store's lines stood. The object `PORTAL.ingest` takes each member back at its old place, so its names keep their order.
- **It stands in the made script `ingest-file-plain-values.js`**, which `ingest.js` finds already: no script file is added, no name joins `RULED`, `names.json` does not change. Both files are of the mark of the rules, so the mark changes once with this move, and with each later change of the store.
  A kept source with a formula is then worked out once more as it is opened; no figure differs and nothing is said. Whoever moves `versions.js` or `dbopen.js` changes it too if their piece joins this script.
- **`dbopen.js`, `versions.js` and `unsaved.js` (steps 51 to 53) are asked by three lines of `ingest.js`**: `open`, `versions`, `late`. When they stand in this part, the store can ask them without the page; `late` stays, for it names a tag of the page.
- **`PORTAL.sources` is handed in by its nine names, or as nothing at all.** `return S ? { … } : S` made the bridge's list count `ingest.js` as one who asks for everything that hangs there: 29 names more. `: undefined` does not.
- **What one window tells another is a kept form too**: the locks `unsaved.last.<mark>` and `unsaved.last.put`, the slots `unsaved.last.<mark>.<id>`, `portal.records-by`, `unsaved.window`. Two builds stand open side by side for hours.
- **The old fault of `settle`** is carried as it was: `beside` is handed in by name and throws. Two tests hold it, one of them so that the words come back once the other window is gone. Who mends it after the move changes both.
- **An older store that could not be written over for want of room is not looked at again**, for the new one is there by then. Nothing is lost, but nobody sees it. It is so on `main` and was left; a test says it.

### Row 9: which old checks need what

- **Who loads the two scripts of the page** (`asPage`, and every list with both names) needs nothing.
- **Who makes the reader by hand needs the store beside it**, for `ingest.js` makes both as it loads: `reader(ROOT)` in `old-studio/tools/sourcekit.mjs`, which the checks that break a line on purpose take their reader from, and `packages/ground-reading/test/the-page.ts`. One line in each; no check of its own changes.
- **One was green for the wrong reason**: `check-cellrules.mjs` line 39 takes a reader that stops for a fault that is seen, so each of its faults was "seen" without being looked at. It is whole again with the line in `sourcekit.mjs`. Look at how many answers differ ("1 differ"), not only at the word "ok".
- **`check-parts.mjs` line 71 held less too, without a sign**: it looks for a name given twice in the reader and `ingest.js` taken together, and the store's names were in neither. The line in `sourcekit.mjs` brings them back. The reviewer found it.
- **The list of old names needs the new places of `dtc-portal-data`**: `tests/oldnames_allowed.json`, read by `test_oldnames.py`, names each file the old database's name may stand in. It stands in the part's file and in the made script now.
  GitHub found it, and no search of mine: every start of a program was skipped there, and this check asks git for the files. Run such checks by themselves (`grep -l ls-files tests/test_*.py`).
- **Who looks for a line of the store in the text of `ingest.js`** reads the part's file: `test_drive.py`, `test_records.py`, `test_sources.py`, `test_versions.py`, `test_cells.py`, `test_budgets.py`, `check-sources.mjs`, `check-unsaved.mjs`.
  The last of these had cut nothing out of the text since `unsaved` became a function, and so held half of what it says: it looked for `unsaved: {`.
- **Right, and holding less until the part's file is in their text**: `test_kinds.py`, `test_kindstay.py`, `test_merged.py`, `test_twice.py`, `test_srctabs.py` (two places), `test_pictures.py`, and the second list of `test_budgets.py`. What each forbids was laid into the store's lines.
- A check that reads the whole folder `templates` still sees the moved lines, in the made script.

## How it was proved

- Old and new beside each other, each old file whole in a box, each asking of a store written down: 1.5 million made-up questions, a quarter with a store that is full or refused. No answer and no asking differs. A fault laid in was seen.
- The kept stories were chosen by breaking one place at a time. Limits (60,000 letters, 200 outlines, 30 documents) are tests by hand: a made-up story that reaches them is too large to keep.
- **The old lines of a strict file have to be recorded strict.** `portal.sums` holding a bare number was written by the loose box and not by the page.
- **A browser's very first visit loads twice**: the example is laid in, and the page loads again by itself. What the example brings too is written whole as the page leaves, from a reading about a third of a second old: an idea looked at (`portal.ideas`) or a dashboard made (`portal.pages`) in between is gone, on `main` too.
  The basket, own icons, the talk and the two small choices stay. Keeping the same kind of thing again just after hides it, for that writes the whole list anew. In a test: wait, and load once more, before anything is kept.
- **Words typed into a source that other pages read go nowhere**, and a space among them scrolls the page. To try typing, make a source of one's own.
- The same address for both builds, and only the files behind it exchanged: so both have the very same stores.

### Row 9

- **The part without its types is the old text**: a program replaced each asking of the page by what is handed in, and compared piece by piece, 558 of 558. So what had to be looked at is the lines that stay.
- **A browser without a page** (`test/browser.ts`: databases with transactions, two small stores, locks, windows) ran the whole old `ingest.js`, the whole new one and the part by itself through the same made-up stories, every asking written down: 100,573 stories, and 53,719 more with the app's own rules of a source and of its versions. None differs.
- **Give each run a copy of its story.** What is kept may write into what it is handed: the first run changed the story for the second, and one story in 57,000 "differed".
- **Broken at one place at a time**: a break inside an `if` without brackets takes the `else` that follows it. The first count was wrong for that reason, and the run with no break at all was red. Look at that one first.
- **A full database in a browser**: the limit set over the debugging line is not felt for some seconds, for the browser remembers its free room. Leave the page, wait nine seconds, set it, open the page.
- Output of a browser test goes into a file, never through a pipe: a browser left behind holds the pipe open for ever.

## The time it took

About an hour and a half in one session, 1 January 2027, by its clock. The seven pieces stood, carried, compared and with their tests, a quarter of an hour after the word to cut.
The rest was the proof in a browser, one round of the old check programs on each side (half an hour each, two programs at once), and the walk's twelve blocks.

Row 9: about two hours in one session, 1 January 2027, by the clock of its commits. The cut was made once outside the project to have figures for the plan, so it stood, carried, a few minutes after the plan was sent.
The stories and the tests took about half an hour, the browser a quarter. The rest was the rounds of the old check programs on each build: the first was thrown away halfway, for `main` had moved meanwhile.
What would have been quicker: to take `main` in just before the round.

## Move 2 of 4 (step 51), its first pull request: rows 9, 8, 10 and 3

Only what is new beside step 50 above. The step comes in three pull requests, each by a worker of its own. The two later ones stand below it.

### What moved, and what stays

| Row | Moved | Stays in the old folder, and why | Goes with |
|---|---|---|---|
| **9**, `sources.js`, a source kept in parts | By hand, whole (`sourceParts`) | Nothing of the row. One line makes it and takes eight names back | |
| **8**, `shell/views.js`, answers between visits | By hand, whole (`answersKept`, `printOf`) | Nothing of the row but the lines that make it and hang it. `dataOf` was never of it | |
| **10**, `tcards.js`, the looks used last | By hand, whole (`looksUsedLast`) | `SHOWN` and `BRIEF`, which stood in the same `var`: how many chips a card shows and the words on them. They are the cards' own | Step 76 |
| **3**, `shell/settings.js`, a kept record counts | By hand, in part: how a call is wrapped (`countsAsChange`) | `WS`, `SEC` and the line that wraps the three names: it runs as the script loads and gives names of the shared home another value | Step 144 |

### Where the made scripts are

- **`shell-keeping-rules.js` is the one made script for every piece of the shell in this step**, in the tag `shell-app`, between `shell-speak-rules.js` and `shell.js`. The later two pull requests add to its carried file (`apps/bridge/src/carried/shell-keeping-rules.ts`) and make no other.
- Row 9 joined `sources-columns-changes-headings.js`, which now holds three parts' pieces, and row 10 `tcards-french-spanish-words.js`. Each old file asks that name already, so no check that loads one of the two alone needed a line.
- No script file, no thin line, one name that begins with `cut`. 2.1 KB more before the first screen, most of it the bridge's own code in the new script.
- **The program makes the new name known in two runs**: a stand-in of four lines that hangs the name, its row in the one list, `python3 -m engine.scripts --write`, `node tools/bridge.mjs --write`; then the carried file, the stand-in deleted, and `--write` again.

### What the next one has to know

- **`sources.js` knows the shared name as `P` alone.** `PORTAL` there works on the page and stops every check that hands it a `window`.
- **What is asked at each call has to stay asked at each call**: the old wrap said `WS.touch` and `PORTAL.ingest` inside the function, so whoever gives one of them another value later is heard. They are questions, not values.
- **A kept record tells the workspace twice**, on `main` too: once by the store itself (`moved` in `ingest-browser-store-unsaved.ts`), once by the wrap. Both only move a date. Nothing was changed.
- **The answers read their database while the shell loads.** It is the 15th thing the page asks of an empty browser and the 12th of one with answers, before and after. A spy on `indexedDB.open`, both stores, `fetch` and `setTimeout` that notes `document.currentScript` shows it: what is asked while the scripts load is a list that can be compared letter by letter.
- **A hoisted function becomes a `var`.** Nothing asks for `printOf`, `codePrint`, `lately` or the parts before their line. For the shell's other files look again: its parts share one function, and an earlier one may call what a later one declares.
- Strict changes nothing in the four pieces.

### How it was proved

- Old and new lines beside each other, the new ones as the page has them (the made script, then the lines that stay), every asking written down: 493,957 made-up stories, none differs. Six faults laid in were each seen.
- **The limits made small** (7 rows a piece instead of 100,000) let the dice reach every branch of the parts; 85 records at the true limits beside them.
- **A break that makes a loop endless takes all the memory of the machine**, not only its time: a limit of 1.8 seconds on each broken run, the test file started by itself (a test runner that is stopped leaves its file running).
- **A figure on the home counts up**: two builds read at the same second differ. `reducedMotion: 'reduce'` holds it still.
- **The record of a made-up block is swept away after eight seconds**, for it is no page of this browser. A test of two windows takes the name of a page that is there.

### Which old checks need what

27 files have their lines since this pull request: one was red, 26 were right and would have held less. The reviewer decided each, with the fault laid in.

- **The one that was red**: `tests/test_cells.py` line 78 read the list `SHEET_LISTS` out of the text of `sources.js`. It reads the part's file.
- **What the shell must not hold is read through one helper, `old-studio/tests/moved.py`**: the made script `shell-keeping-rules.js`, and every file of a part that script names itself. Twelve checks ask it: `test_assist`, `test_canvas`, `test_dlook`, `test_eyes`, `test_filefoot`, `test_frame`,
  `test_fullscale`, `test_handon`, `test_homeplan`, `test_layouts`, `test_menu`, `test_portal`.
- **The next two pull requests need no line in those twelve**: they add their files to the made script, and the helper reads them there by itself. It stops with an error if the made script names no file.
- Eight read the made script by its name, and so see what joins it too: `test_core_engine`, `test_dashreads`, `test_headdraw`, `test_records`, `test_split`, `check-filecut.mjs`, `check-history.mjs`, `check-judge.mjs`.
- **`test_pictures` holds that the made script opens no database**, and that `views-answers-kept-between.ts` asks the one opener once. A later piece that needs the database is handed the opener as row 8 is (`ask.open`), and that check gets one more line to count it.
- Who reads `sources.js` reads `sources-parts.ts` beside it: `test_cells` (lines 66 and 115 too), `test_daycases`, `test_formfollow`, `test_sources`, `test_srctabs` (three places), `check-sources.mjs` (two places).
- **`test_away.py` needs nothing**: a listener of its own is refused in this part by `packages/ground-keeping/test/values-alone.test.ts`.
- No check that loads a script alone needed a line: rows 9 and 10 stand in made scripts their old files ask already, and no check loads `views.js` or `settings.js` by itself.
- **How they were found**: every search each of the 214 unit files and 40 check programs makes of a text that holds a moved line was noted on both builds, no assertion stopping a test. What a search saw on `main` and no longer sees was laid into the moved lines, on `main`, as it is, and with the line: red, green and red.
  Most of what the list holds looks for something that stands where it always did: only a check that forbids or counts can go blind.
- **That search passed over four, which the reviewer found** (`test_eyes` 28, `test_menu` 72, `test_portal` 142, `test_split` 106): `parts.read("shell.js")` joins the pieces of the shell with `"".join`, which gives an ordinary string, and a `.count(` or an `in` of it is not heard.
  Wrap what `parts.read` gives back, keep every word of a line and not the first alone, and read by eye each check that joins files by itself (`grep -n '"".join' tests/test_*.py`).

## Move 2 of 4 (step 51), its second pull request: rows 1, 4, 7 and 2

Only what is new beside the first one above. What was written there for these rows is built, so it was taken out.

### What moved, and what stays

| Row | Moved, by hand, in part | Stays in the old folder, and why | Goes with |
|---|---|---|---|
| **1**, `shell/documents.js`, backup | `workBackup`: which names go along, the document's form and its file's name, what it counts, what is a backup, older names read | `bkSave`, `bkPick`: the cards, the button, the file chosen, the two writings and the fresh start | Step 135 |
| **4**, `shell/shared.js`, the shared store | `sharedStore`: what counts as a change and its time, what is gone and its 600 newest, how the answer is joined, what a send holds and takes back, the older ones, the three sentences | `acts` (`archive.js` sets it too), `trails`, `shPend` (`wrote` writes into it), `shared`, the timers, `fetch`, and the two lines run at load | Step 145 |
| **7**, `shell/themes.js`, the company's theme | `sharedTheme`: the form sent, a file in parts, what is taken field by field, the stamp | `coWords`, `coPost`, `coBusy`, `coTaking`, the calls, the order of the writings, the fresh start | Step 119 |
| **2**, `shell/drive.js`, the work in a drive | `driveWork`: the kept record, a request's form, a refusal read, the folder's name and the two questions, what the drive holds, which parts are needed | Signing in, every call, the order of a save: they share `kdSt`, `kdRun`, `drTok` and `drWays` with what stands between and below | Step 143 |

- All four stand in `shell-keeping-rules.js`. One line each makes them (`BKR`, `SHR`, `COS`, `KW`), where the stretch began. No thin line, no script file, no new name.
- 3.1 KB more before the first screen. One nudge and its Undo are `main`'s: none of the four is asked by it.

### What the next one has to know

- **A rule that needs a list others set is handed it and gives the new one back**; the old line sets it, and only then asks for the keeping (`shJoin`). `stamp` and `takeBack` write into what they are handed, as the old lines did.
- **Where a text stops being a rule**: the sentence comes from the rule, who says it and how often stays (`shSaid`, `coWords`).
- **`CO` is asked inside questions** (`names`, `basics`, `svg`, `admin`, `site`), each at the moment it was asked before: `admin` and `site` only as the form is made, after the files went.
- **The order of the keys in a record of files is kept too**: one this browser has already is set at once, one that is asked for when it has come. So `named` says which, and the old line sets.
- **Two old faults are carried, each with a test that says so.** `join` counts the places before it puts a new action in front, so a changed one that comes after it is written over a neighbour: a line vanishes and the changed one stands twice.
  Loaded again before anything is edited, all is right; any edit before that stamps the doubled one anew and saves it back, over a later change of somebody else. And where one file of a theme cannot be sent, the parts of the other still go.
- **The sign of a colour is made from its number** (`String.fromCharCode(35)`), in the part and in its tests.
- Strict changes nothing in the four pieces.

### How it was proved

- Old and new lines beside each other, each whole stretch in a box where every name it asks is handed in, by `with`, so that a store that refuses throws as its name is said. The real drive's rules, the real cleaner of the actions and the real logos' rule stood in the box.
- **Look whether the box reaches the lines at all.** The first round of row 2 compared 83,671 stories and none differed: the drive in it was "not set up", so nothing was ever saved. Five faults laid in were not seen, and that told it.
- **The store's own rules are two files that run in Node** (`functions/api/store.js`, `objects/rules.js`): a browser test takes them behind `page.route`, and a fault can be followed into the store and back.
- A drive at its own web address is stood in for the same way, so the page's real requests are read. What a real drive answers is not proved, and no test meets one.

### Which old checks need what

22 files have their lines since this pull request: seven were red, 15 were right and would have held less. The reviewer decided each, with the fault laid in.

- **Six of the seven** looked for a line in the old file that stands in the part now: `test_drive` (the one writing of the drive's record), `test_sec` (the sentences of a refused save), `test_doors` (who reads an emblem's drawing), `test_core` and `test_site` (`admin` and `site` go with the theme),
  `check-core.mjs` (the sections of a theme; `test_core_engine` runs it). The seventh is a list `test_oldnames` reads: `oldnames_allowed.json` names each old word and its file, and `dtc-backup` is read in the part.
- **What `documents.js` and `themes.js` must not hold is asked of `moved.left()` too**: `test_behind`, `test_budgets`, `test_cells`, `test_direct`, `test_formfollow`, `test_inplace`, `test_keptorder`, `test_kinds`, `test_kindstay`, `test_sources`, `test_srctabs`, `test_volume_line`. A piece that joins the made script later is read there by itself.
- Three check programs read the moved file beside the old one: `check-bringin.mjs`, `check-sources.mjs`, `check-offline.mjs`.
- **A rule of this part never says `localStorage`**: it is handed the small store. A check that counts or forbids a writing looks for `.setItem(`, whatever stands before it, or a second writing under another word passes unseen.
- Two of the 15 were the reviewer's own find, `test_budgets` and `test_direct`, and one more place in `test_srctabs`: each reads the shell under a name of its own (`shell`, `documents`), further down in a long test.

## Move 2 of 4 (step 51), its third pull request: rows 5 and 6

Only what is new beside the two above. A person's slides: what was written for these rows there is built, so it was taken out.

### What moved, and what stays

| Row | Moved, by hand, in part | Stays in the old folder, and why | Goes with |
|---|---|---|---|
| **5**, `shell/slides.js`, the database | `slidesKept`: a picture's key with the map it remembers by, what a picture is, a slide's text with its pictures put back, how a whole presentation is read, all that an open database holds, the journal laid over it, the pictures nobody names | The seam on the browser's `Storage.prototype`, the start (`cvBoot`), `cvSave`, `cvSync`, `cvPut`, `cvDone`, `cvDbRead`, the questions whether slides and records were read, the cover, the listeners, every name of a store, mark and journal. They set what the whole shell reads, or run as the script loads | Step 142 |
| **6**, `shell/slides.js`, two tabs | `tabsJoined`: which places of a dashboard's tiles are one value, what stays of a slide, a cover or a closing deleted there and changed here | `TABS` and the lines that say each kept name to it, run at load; `tabOpen`, `tabWhere`, `tabStands`, `tabMoved`, which ask the screen and the lists | Step 142 |

- Both stand in `shell-keeping-rules.js`. Two lines make them (`TBR`, `CVR`), where `tabTile` and the database's names stood. No script file, no new name.
- **Two lines hand on: `cvFrom` and `tabHold`.** The others are taken back as values, so no question costs a call more.
- 0.5 KB more before the first screen. One nudge and its Undo are `main`'s, 29,773 and 28,388.

### What the next one has to know

- **`cvFrom` empties its four records first and hands three of them over to be filled.** A rule that gives them back would leave the old ones standing where the canvas's cleaner stops; this way they stand as they always did.
- **`all` asks the database the same four questions in the same order in the same act, and answers at the same waiting point.** When the slides have been read decides when the app begins.
- **A sign nobody types is made from its number** (`String.fromCharCode(1)` before `pic:`). The builder writes `\u0001` bare into the made script; where one was lost on the way to a browser, no picture of a slide would be found again.
- `cvParse`, `cvPicKey`, `cvIsPic`, `cvBack`, `cvAll` and `tabTile` are `var` now. Nobody asks one before its line: `cvBoot` runs as the script loads, and it stands below them.
- **`cvSync` and `cvSave` can leave as one piece with the records they set** (`cvStored`, `cvSure`, `cvLost`, `cvPics`, `cvJour`), once step 142 moves the start with them. Cut apart, each would have to be handed all five.
- Strict changes nothing in the two pieces.
- **An old fault, found and left: the joining rule stops with an error where one side has an empty list, the other one whose things have no id, and the common start has no such list** (`PORTAL.join.three`: `bl` is then nothing and is gone through).
  `{ paras: [] }` and `{ paras: [{ t: "x" }] }` over `{}` shows it. In `cvSync` the error is caught and the slide is passed over; in the start it is not. Whether a slide of the app can hold an empty list is not known. For step 53, which moves `join.js`.

### How it was proved

- **Both stretches whole in a box**, the start, the seam, the listeners and the lines run at load with them: a stand-in for the small store, its events, and one database with transactions, several tabs over them, the real `join.js`. Each made-up story was run with the old lines, with the new, and with one tab of each.
  Every asking and every word was written down with the waiting point at which it came. 43,355 stories, none differs; 771,128 questions put to the moved functions by themselves, none differs.
- The database in it is there, empty, slow, stuck, fails, fails halfway, has no room, refuses to open, or is closed under the page; the small store full or refused; the cleaner stops. 31 faults laid into the moved lines: 30 were seen, among them one more waiting point and two questions changed round.
  The one not seen changes only how often a key is worked out; a test of the part counts it.
- **A story that cannot be told twice proves nothing**: the same seed was run twice with the old lines first.
- In a browser nine stories with four pairs of builds (`main` and `main`, one of each both ways, the new and the new): every record of the database, every writing, every word said and every slide drawn the same.
  To lose a writing with its page, the transaction is undone as it begins: the journal alone then holds the nudge.

### Which old checks need what

Three files have their lines since this pull request. None was red: each was right and would have held less. The reviewer decided each, with the fault laid in.

- `tests/test_join.py`, `tests/test_direct.py` and `tests/test_twotabs.py` ask `moved.left()` beside `slides.js`. A piece that joins the made script later is read there by itself.
- **A rule that has left `slides.js` may hold no writing at all** (`.setItem(`), under whatever word it is handed the store: `test_join.py` names the two files. Who adds a third file of `slides.js` adds it there.
- **A keeping is looked for as `IN.keep(` and as `ask.keep(`** (`test_twotabs.py`): a moved rule is handed what it asks under another word, and a check that knows the old word alone stays blind. The reviewer's own find, and so was the line before.
- **How they were found**: every search a unit file makes was noted where its text holds `function cvBoot()`, and whether that text holds what has left. Only one that forbids or counts can go blind; one that goes through every file of `templates/` reads the made script by itself.
  The text has to stay watched when two are put together (`"".join` gives a plain one), and a file whose class asks for a browser is passed over unless a program's start answers something.

### The part's own tests

- **An older test of the part is an older check too** (`node tools/old-checks.mjs`): a line changed in `test/handed.ts`, or `test/old/stories.json` written anew in another form, is named there, and only after it is committed. New pieces have files of their own: `handed-slides.ts`, `old/slides.json`, `old-slides.test.ts`.

### The time it took

The cut stood, pushed, a quarter of an hour after the session began, 1 January 2027, by its clock, for it was made in a copy outside the project while the plan was being written. The box, the browser and the search of the older checks took twenty minutes more, and the long checks the rest.
**A file of checks that runs ten minutes needs more than ten minutes' limit**, and who waits for its end must know how the end is written: forty minutes were lost to a wait for a line that never came.

## Move 3 of 4 (step 52): the name a page's answers are kept under

Only what is new beside the two moves above. One row, 23 lines of `views/sheet.js`.

### What moved, and what stays

| Moved, by hand | Stays in the old folder, and why | Goes with |
|---|---|---|
| `markOf`, `linesOf`, `ahead`, made by one function, `pageAnswersNamed` (`src/sheet-name-page-answers.ts`) | `after`: it waits for the kept answers, a quarter of a second at most, before the page is drawn. It keeps and names nothing: when a page is drawn is the drawing's own turn. In the ground a clock, a timer and the drawing would be handed in round one comparison | Step 139 |

- **It joined `views/lib/sheet-joined-source.js`** (step 40), which `sheet.js` asks already, in the same tag. Its carried file brings from two parts. So no script file, no name that begins with `cut`, no thin line, and **`names.json` did not change by a letter**: a move beside this one meets it in the built page alone.
- 0.35 KB more before the first screen, and as much in a downloaded presentation. A downloaded dashboard is the same byte for byte. One nudge and its Undo are `main`'s.

### The refusal, and what answered it

- "the file changed after these lines were read": with `--lines 1:15-37` the program's dry run takes the row, but it would hang the three names beside the view by thin lines and put its cut file into `views/`, where every file has to be a view. So it was cut by hand, and only `node tools/bridge.mjs --write` was used. The two rows of `where-every-file-goes.md` are by hand too.

### How each thing of the page is handed in

| Question | What the old line asks | Where it is missing |
|---|---|---|
| `mark(rows)` | `PORTAL.ingest.mark`, for a list of rows alone | `""`: nothing is kept |
| `ledger()` | `PORTAL.ledger`, as `print` and `once` by name | no name |
| `part()` | `PORTAL.sources.PART` | 100,000, said in the part |
| `derive(source)` | `PORTAL.sources.derive`, asked inside the `try` | caught, as before |
| `kept()` | `PORTAL.keptAnswers`; its `lines` is asked outside the `try` | nothing is worked out |

- **The script is read long before the shell**: when the view is made, four of the five may not be there. `apps/bridge/test/a-page-s-name.test.ts` makes the view from the two real scripts on an empty page, hangs each later, and takes each away once. The part's own tests cannot see what the old line hands in.
- **The ledger by its two functions, never whole**: `sheet.js` would be counted as asking for what hangs under it.

### What the next one has to know

- **Whoever lets the lines of a page read something new beside the rows adds it to `linesOf` in the same step.** Nothing else turns red: the figures are then simply old. The test "one thing changed is another name" has a line for each thing that is in the name today, 35 of them.
- **`views/sheet.js` has 155 lines now**, 17 fewer. For step 109 (its rows as a spreadsheet, `linesFile`): lines 45-62. For step 139: `after` is lines 19-20, and `NAMED`, which makes this piece, lines 15-18. When the rest moves, `desc` and `drawn` can be handed the made set.
- **The made script holds two parts' pieces under one name.** It goes when `sheet.js` asks for neither.
- **For step 53**: nothing here waits for it. `mark` is this part's own store, and `part` its own `sourceParts`; both are still asked by their old names, for the page has one of each, already made.
- A store that answered nothing at all (`undefined`) for a list would have its word taken for a mark, for the pattern reads it as the text "undefined". For the page's own rows that is no name all the same; of a joined source it stands in the list as `null`, not `""`. The store always gives a text. It was carried as it was, and a test says it.
- `sheet.js` is not strict, and strict changes nothing here: the piece writes into nothing it is handed (every kept story is told twice, once with all of it frozen).

### How it was proved

- Old and new beside each other, the new ones as the page has them, every asking written down: 844,396 made-up stories, three in ten of them frozen, none differs. Ten faults laid in were each seen.
- **Look how many stories get as far as a name**: in the first pool 4,751 of 169,152 questions gave one, for a made-up mark is nearly always none. Put good marks into the pool several times over.
- 40 kept stories, chosen so that each break of the piece is seen by three of them: 180 breaks, 167 seen by the tests as they are written. The 13 others put `undefined` or `0` where only "is it there" is asked, or another text that is no mark either. Each of the seven functions emptied once turns the tests red.
- **In a browser, one address and one set of stores, each window tied to the files of one build** (`page.route` for each page, service workers blocked): so two windows of two builds can stand open at once.
  `PORTAL.keptAnswers` was wrapped the moment it was hung (a setter on `Object.prototype`), so what was found, missed and kept was counted: 22 found, none missed, where the other build had kept 22.
- **`book().counts.kept` says 0 even where every answer was found**: it is no measure of it.
- A newer file is drawn at once by the window that took it, so the other build finds its answers ready. That is no stale name: look at the name, not only at the count.

### Which old checks need what

- **None turned red.** A check that walks over `templates/` reads the made script, and so sees the moved lines.
- **Seven files have their lines since this pull request, in eight places. None was red: each was right and would have held less.** `test_behind` 52, `test_dashreads` 209, `test_drive` 92, `test_pagetools` 16 and 25, `test_portal` after 142, `check-figures` 41, and `check-judge` 375, which reads the folder `views/` and not `views/lib/`. The reviewer decided each, with the fault laid in.
- **They read the made script, `views/lib/sheet-joined-source.js`, and not the part's file.** In TypeScript a call may carry a `!` (`P.data!(id)`, `L!.print!([v])`), and a text may stand in single quotes, so a check that looks for `drawn()`, `P.drop(` or `href: "` passes over it. In the made script the types are off and the quotes are one kind, as in the old lines.
  The lines I proposed read the part's file and were blind to all four such forms; I had laid in the faults as the old script writes them. **Lay each fault in as this part's TypeScript would write it.** A later piece that joins the script is read there by itself.
- `check-namesdoors` 75 names the made script itself and needs nothing. `check-divided` 139 cuts `linked` out as before.
- `test_pictures` counts who asks the one opener of the database. This piece asks none, it asks the kept answers, and `test_core_engine` looks in every script for one opened by itself. So it needs no line.

### The time it took

An hour and a half in one session, 1 and 2 January 2027, by its clock. The cut was made and measured in a copy outside the project while the plan was being written, so it stood in the project, pushed, nine minutes after the session began. The tests took six minutes more, the proof in a browser and the search of the older checks twenty.
The rest was waiting: two rounds of 180 old programs, three of them alone, and `test_budgets` (11 minutes). What would have been quicker: both rounds with two programs at once from the start.
**Times of two builds are compared on a quiet machine alone**: beside the rounds the large dashboard looked 200 ms later than `main`'s; with nothing beside it, 1,158 ms against 1,174, the middle of 12 openings each.

## Move 4 of 4 (step 53), its first pull request: row 2, the rule of two tabs

Only what is new beside the moves above. The step comes in three pull requests, each by a worker of its own.

### What moved, and what stays

| Moved, by hand, whole | Stays in the old folder, and why | Goes with |
|---|---|---|
| `join.js`, lines 52-323: every rule, as one closed maker, `joinRules()` (`src/join.ts`) | `join.js`, one line of code: it makes the rule once for the page and hangs it as `PORTAL.join`. Hung by the bridge, the rule would have to go into a downloaded presentation, which never had it | The last that asks for `PORTAL.join`: step 144 (`views/home.js`). Before it go 119 (`shell/themes.js`), 130 (`editor/head.js`), 139 (`widgets/twotabs.js`), 142 (`shell/decks.js`, `shell/slides.js`) and 143 (`workspace.js`) |

- The piece joined `keeping-app-alone.js`, which stands right before `join.js` in the same tag and goes into no downloaded file. No script file, no name that begins with `cut`, no thin line. Before the first screen 6,347.74 KB, `main` 6,347.78.
- One nudge and its Undo are `main`'s, 29,773 and 28,388: the page asks the very object it asked before, and no function was added, split or wrapped.

### The refusal, and what answered it

- **"join.js is not in every downloaded file that carries shell/decks.js, which asks it for "join": old-studio/templates/shell.html, `data-part` on its tag."** The program is right, and `--dry` does not know it ("0 refused, 1 to do"), as with `wired.js` in step 46. Giving the rule along would change what a file does; the old line stays instead.
- **A value made by a call at the top of a part's file goes into every made script of the part.** With `var PART = String.fromCharCode(1)` at the top, the program named `join.ts` in ten made scripts: the builder keeps what it cannot prove to be without effect. Inside a maker it is made only where it is asked for. So is every name a file has at its top, which could give a name of another made script another form.

### What the next one has to know

- **For rows 5 to 7 and 1, 3, 4**: nothing of this file is asked by them but `PORTAL.join`, by its old name (`workspace.js` lines 27, 60 and 190). Leave it so: the rule remembers, and a second one made in another script would not have heard the others.
- **`keeping-app-alone.js` is asked by five old files now.** A test of the bridge holds their list letter by letter (`ideas-handed-by-name.test.ts`): who adds a sixth names that line.
- **Rows 6 and 7 (`leftas.js`, `dbopen.js`)**: their tags have `data-part`, and who asks for them stands in tags that have it too, so this refusal does not come.
- **An older build in the other tab is the rule's own daily work**: what it writes is read by the mark of eight places, and both builds lay each change the same way. Any change of `three`, `put`, `change`, `wire` or `whole`, also a mend, lets two tabs of two builds come to two values. Whoever mends `three` (step 326) says so, and tries one tab of each build.
- **The known fault of `three`** has its own test in `test/two-tabs-forms.test.ts`, which names step 326. It stops with two sentences, by the shape: of nothing that is gone through, and of `5` where a list belongs ("is not a function").
- **The pool of 60 long texts cannot be seen by any test**: it saves room and changes no answer. Nor can whether `null` or nothing stands in a place that is only asked "is it there".

### How it was proved

- The part without its types is the old text: 10,163 signs of 10,163, in the same order, but for the two signs nobody types.
- Old and new beside each other, each asking of the store written down: 1,800,000 questions to one function and 21,828 stories of two or three tabs, each told with the old rule, the new one, and one tab of each both ways. None differs.
- 873 breaks of the moved lines, one at a time: 772 are seen by the kept tests, among them each of the 73 functions emptied once. The others change no answer, or one that no page comes to.
- **Two builds in a browser**: the old programs for two tabs do it once they give each page of a browser the files of one build. `check-twotabs.mjs` and the walk's blocks "HF6" and "HF6c", copied outside the project with one line changed (`page.route` for each page, by turns), ran with one tab of each build, both ways, and with two of the new.
- **A story that is compared letter by letter needs a clock that stands still** (`page.clock.setFixedTime`) and dice of its own in each tab, thrown anew before each act. And it opens the app once before: a browser's first visit loads twice.

### Which old checks need what

Two files have their lines since this pull request. Both were red; the reviewer decided each, with the fault laid in. None was found that holds less.

- **`check-join.mjs` line 11** loaded `join.js` alone: it reads `keeping-app-alone.js` before it. Line 12 (no page, no store, no clock, no chance) reads the text of `src/join.ts` beside both, or it would look at one line. `tests/test_join.py` runs it.
- **`apps/bridge/test/ideas-handed-by-name.test.ts` line 21**: the list of who asks the made script has `join.js` as its fifth.
- No other check reads `join.js` by its name. Those that walk over `templates/` (`test_start`, `test_sec`, `test_onename`, `test_example_rows`, `check-bringin.mjs`) read the made script by themselves. Found by a note at each opening of the file (Python's `sys.addaudithook`, every start of a program skipped): all 214 unit files in 48 seconds.

### The time it took

2 January 2027, by the clock of its commits. The cut was made and measured in a copy outside the project while the plan was being written. The tests stood a quarter of an hour after the session began, the pull request was open after thirty-five minutes.
The rest was the two rounds of the old check programs, one on each build, and the lists of two tabs (80 cases, twelve minutes a pair of builds). What was quick: to let the old programs for two tabs do the proof, with the files of two builds, and not to write new ones.

## Move 4 of 4 (step 53), its second pull request: rows 5, 6 and 7

Only what is new beside the moves above. Typed words kept (`unsaved.js`), how a dashboard was left (`leftas.js`), the database opened (`dbopen.js`).

### What moved, and what stays

| Row | Moved, by hand | Stays in the old folder, and why | Goes with |
|---|---|---|---|
| **5**, `unsaved.js` | `unsavedKept` (`src/unsaved-typed-kept.ts`): `keeper`, `since`, `leaving`, `left`, with the list of keepers and of who listens | The two listeners and the lines run at load (`settle`, a sheet's typed changes made): they hear the browser. The lines that hand the page in and hang it | Step 144, whose `views/home.js` is the last that asks it (`since`); before it go 136 (`views/data.js`) and 139 (`views/lib/kpihost.js`) |
| **6**, `leftas.js` | `leftAsKept` (`src/leftas-how-dashboard-left.ts`): what is kept, cleaned, cut to its limits and given back | The three listeners that count a person's presses, the end in a downloaded file, the line that makes and hangs it | Step 139, `views/lib/kpihost.js` |
| **7**, `dbopen.js` | `databaseOpener` (`src/dbopen-browser-database-opened.ts`), whole | One line: it hands over the browser's database and hangs `PORTAL.dbOpen` | Step 144, `shell/settings.js`; before it go 142 (`slides.js`) and 136 (`watched.js`) |

- Row 5 joined `unsaved-sheet-typed-changes.js`, row 6 `keeping-app-alone.js`, each asked by its old file already or standing before it. Row 7 has a made script of its own, the one new name that begins with `cut`: no made script that stands earlier goes into a downloaded presentation and into no dashboard.
- **The whole of `leftas.js` stands between the marks a downloaded file leaves out** (`/*app<*/`), as the picker in `icons.js` does. In a file it ended at its first line and did nothing; so the piece may stand in a script no file carries, and no second name was needed.

### The print of the code changed, once

- **Any letter changed in the tag `view-lib-kpi` or `shell-exact` gives every dashboard's kept answers another root**: they are worked out once more at its next opening. `leftas.js` stands in the first. There is no way round it but to leave the file.
- On "How to", the largest dashboard of the example: 363 answers missed and worked out, then 35 asked and all found. The same words each time.
- **Two builds open on one dashboard replace each other's block** at each opening. Neither ever takes the other's: the name does not fit. It costs the time of a first opening, and no figure is old.
- Step 55 changes the same tag (`viewlink.js`), and so will each later move of a dashboard's files.

### What the next one has to know

- **`unsaved.js` hands `store` over as the very function it asks itself**, so the store is still looked for at each asking: it comes later than the script, and the checks exchange it.
- **The keeper never waits as the page goes away.** `test/handed-typing.ts` writes each asking with the turn of the chain of answers at which it came: one `then` more is seen.
- **A store that says "no" for good is asked for ever** (`put` gives `false`, all is written anew, at once). It was so and is so; the store says "no" once only. In a made-up story the store has to fall silent at its end, or the loop runs on beside the next story.
- **An old race, found and left**: a word typed and written, taken back by Undo, and the tab shut within half a second. The record is then let go by the database alone, and a closing page does not always finish that: the word is offered again at the next opening.
  On `main` alone in 2 of 4 tries. Nothing is lost, and "Let them go" takes it away. A mend would write it beside the store, as the last words are.
- **The opener of the database says nothing of a tab that holds it back**: the page waits with six words on it, on `main` too.
- Strict changes nothing: the three files were strict.

### How it was proved

- Old and new beside each other, the new ones as the page has them (the made script, then the lines that stay): 300,000 stories of typed words, 620,000 of dashboards left, 120 of a database. None differs.
- 333 places broken, one at a time: the kept tests see 328. The other five change nothing (an empty text where any text that fits no name would do; a function that was empty). Each of the 50 functions emptied once turns them red, but for that one.
- **Put nothing in place of each value that is handed on, too.** Signs, numbers and texts broken one at a time had passed over four gaps and the reviewer's own find: whose the words were (`was`), as a page goes away between "Go on" and the store's answer. Of 163 such values the tests see 156 now; the other seven change nothing.
- **The walk's own blocks with two builds in turn**: `check-served.js` copied outside the project with the page's text exchanged at each opening (wrap `route` of the context and of each page, and look for the walk's own text in what `fulfill` is handed). `points.js` takes its page from `sheetview.js`: exchange it there.
  **Count how often each build was given out.** The first round passed and had exchanged nothing.
- **What a page writes as it is closed is noted in the small store itself**, which outlives it. What the database still takes in after that differs from run to run, on one build too: compare up to the last words written beside the store, and what the next page shows.
- **Look at the picture**: an address that leads nowhere in a downloaded presentation shows the slide before it, and both builds agree on it. The arrow key goes through the pages.

### Which old checks need what

Four files have their lines since this pull request. Two were red, two were right and held less; the reviewer decided each, with the fault laid in.

- **Red**: `tests/test_unsaved.py` lines 28 and 30 look for the half second in the made script, and for the browser's own timer where it is handed in. `apps/bridge/test/ideas-handed-by-name.test.ts` line 21 has `leftas.js` as the sixth that asks `keeping-app-alone.js`: who adds a seventh names that line.
- **Held less**: `tests/test_join.py` line 48 counts who hears the page go away in the made script too, and `tools/check-unsaved.mjs` line 15 reads the keeper's own file (no page and no store is named there).
- No check reads `leftas.js`, and the one that reads `dbopen.js` by its name (`test_core_engine.py`) walks over the made scripts too.

### The time it took

An hour and a half in one session, 2 January 2027, by the clock of its commits. The cut was made and measured in a copy outside the project while the plan was being written, so it stood in the branch, pushed, with its tests, about twenty-five minutes after the plan was sent. The browser took half an hour.
The rest was the round of the 180 old check programs, both builds side by side (half an hour), and `test_budgets` (10 minutes a build).
**The three programs that need the machine alone need it alone across both builds too**: `check-totalacts.mjs` ran on both at once, the machine ran out of memory, and the one it stopped looked like a fault of the move.

## Move 4 of 4 (step 53), its third pull request: rows 1, 3 and 4

Only what is new beside the moves above. Everything a person keeps as one document (`workspace.js`), earlier versions (`versions.js`), a person's own work carried to their other device (`shell/mine.js`).

### What moved, and what stays

| Row | Moved, by hand | Stays in the old folder, and why | Goes with |
|---|---|---|---|
| **1**, `workspace.js` | `workspaceDocument` (`src/workspace-one-document.ts`): the names of the document and of this device, the head's cleaner, the document written and read, a document from someone else cleaned, pieces and their mark, what `add` joins. `documentsPutAway` (`src/workspace-documents-put-away.ts`): the shelf, whole | The head and who sets it, the seam on the browser's `Storage.prototype`, `local`, `records`, `rules`, and `read`, `give`, `write`, `add` in their order: they hear the browser, write its store and set what the page reads | Step 145, whose `shell/archive.js` is the last that asks. The folders (lines 53-165 today): 143. Unused sources (lines 171-219): 134 |
| **3**, `versions.js` | `earlierVersions` (`src/versions-earlier-kept.ts`): every rule and the whole keeping | The lines that make the versions and hang them, and the seven that hand on to step 39's made script: they are handed the page, its clock and its store. And what a save did, as values and in words (`made`, `said`, lines 29-47): another part's | Step 136, whose `shell/versions.js` is the last that asks; before it step 102 takes what a save did |
| **4**, `shell/mine.js` | `ownWorkCarried` (`src/mine-own-work-carried.ts`): what is remembered, which typed sources go along, whether a kind is sent, taken or left, two sentences | Every call of the store, the waiting, the running state, `MINE` | Step 145, with the sending of `shell/shared.js`. The dashboards with `mdSteady` (lines 27-148): 137 |

- No new script file, name that begins with `cut` or thin line. Row 1 joined `keeping-app-alone.js`, row 3 `versions-rows-columns-two.js`, row 4 `shell-keeping-rules.js`. 1.7 KB more before the first screen. Row 3 is read after it and costs nothing there.
- The program refused all three ("is cut out of it first"): cut by hand, then `node tools/bridge.mjs --write` once, and `python3 -m engine.doors --write shell/mine.js`.

### What the next one has to know

- **`LOCAL` is asked at every writing of the small store, so at every nudge of a slide.** The seam has the part's very function (`LOCAL = KD.LOCAL`). A wrap there is a call more at each nudge.
- **`write` was not touched by a letter**, and a test of the bridge holds its order: cleaned, the records, the small store emptied and written, the other tabs told, the head.
- **Who adds a name to the document adds it in the part** (`PARTS`), and a line of `tabWay` in `shell/slides.js`. What is this device's alone: `ONLY`, there too.
- **`mineOne` is the one place with new wording.** It asks the part what to do (`turn`), makes the same calls at the same waiting points, and asks what to remember (`holds`). When the sending moves, the two can be one function again.
- **A time of nothing is two things**: `Date.parse(null)` is no number, `+new Date(null)` is 1970. So the versions are handed both (`read`, `time`).
- **`before` and `dayOf` are one question with a number of days back** (`day`): the page's calendar counts them, over a month's end and a change of the clocks too.
- `walkdash.js`, the helper that lays the walk's own dashboard, loads `workspace.js` by itself. 26 files use it, `test_budgets` and the count of a nudge too. Without its one line they all stop.
- Strict changes nothing: `workspace.js` and `versions.js` were strict. `shell/mine.js` was not, and its piece writes only into what it made.
- On `main` too: a bare word in a backup (no JSON, no `<`) is kept without its reader's rule being asked. Nothing comes of it: the readers clean again as they read.

### How it was proved

- Types off, by a program: 21 functions of row 1 and 18 of row 3 are the very same words. The others differ by what is handed in.
- The three whole files beside `main`'s, every asking written down: 96,505 stories of the workspace, 37,783 of versions over the part's own store (a save whose act fails among them), 118,213 of the carrying, each call with the turn it came at. 74,534 questions to the functions by themselves. None differs, and the faults laid in were seen.
- **Count what the stories reach.** Three levels deep, 65 levels deep and a thing inside the shelf were reached only when acts were written for them.
- 142 kept questions chosen by 1,918 breaks. Four were found by reading what nothing saw and by trying my own claims: a save that adds exactly one part, one that takes one away, a source kept before marks, a save where only the summary is new.
- **A test runner that is stopped leaves its endless file running, and that one takes all the memory.** Start it in a group of its own and stop the group (`detached`, `process.kill(-pid)`).
- In one browser, both builds behind one address, all four orders: a backup, two older kinds, a document from someone else, added beside and given piece by piece; 120,000 rows saved four times, two saves that fail half-way; the marks of 13 pieces on two devices.
- **Wait for the first visit's second load** (`portal.example` is there, and then two seconds): a story that does not wait differs from itself, and it looks like the move.
- The old program `check-objects.mjs`, copied with the files of two builds by turns, carries a person's work between devices by the store's own rules.

### Which old checks need what

- **Who runs `workspace.js` by itself needs `keeping-app-alone.js` before it**: the helper `walkdash.js`, `check-workspace.mjs`.
- **Who looks for a name of the document or of this device reads `keeping-app-alone.js`**: `check-core.mjs`, `test_canvas`, `test_drive`, `test_objects`, `test_site`, `test_sviews`, `test_watch`, `test_workspace`. The rule for older names is read in the part's file, and `oldnames_allowed.json` names both.
- **One was green and held nothing**: `test_twotabs.py` line 29 reads the names of the document out of a file, found none, and so found no fault. A list read out of a text is asked first whether it is empty.
- The three programs of the versions load `versions-rows-columns-two.js` already and needed nothing.
- The listener must not give its own names two underscores: inside a class Python rewrites them, every test stops, and the list looks clean.

### The time it took

2 January 2027, by the clock. The plan was sent with the cut measured in a copy a quarter of an hour after the session began, and the cut stood in the branch ten minutes later. The stories and the kept tests took half an hour, the browser another.
The rest was the round of the old programs on both builds. What would have been quicker: fewer things at once. At a load of fifteen on four processors every one of them took three times as long.
