# Notes from "Keeping and sharing" (step 50)

For steps 51 to 53. Its first pull request moved the small rows, its second the store (row 9). Only what is new beside the notes of the moves before it; `ground-reading.md` and `the-bridge.md` are read first.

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
