# Notes from "The sheet's own rules" (step 43, with step 30, row 4)

For whoever takes the next cut of `cells.js`, and for the steps this one frees. Only what is new beside the notes of the moves before it.

## What moved, and what stays

| What | Where it is now |
|---|---|
| **The table's rules** (`tableRules`: merged and hidden cells, colour by value, filters, groups, totals, what a cell says, words found, `tmend`) | `packages/ground-sheet/src/cells-table-rules.ts` |
| **The cleaners** (cell, form, edge, a rule of colour, filter, list, the table's own values) | `packages/ground-values/src/cells-cleaners.ts`, since step 58; until then it stood alone in its file here |
| **How a figure and a day are read and written** (step 30, row 4) | `packages/ground-figures/src/cells-figures-dates.ts` |
| **A table's styles and signs** (`HAIR`, `FIRM`, `RULE`, `TSTYLES`, `TSTYLE`, `signOf`) | Still in `cells.js`, inside `tableRules`, and handed in: they are drawing. For step 75 |
| **The sheet itself**, about 3,100 lines | Still in `cells.js`: the second cut |

- The three files are three closed functions that ask each other through one object (`given`), as the old scope's names did. Nothing stands at the top of a file that remembers something, so a part may stand in two made scripts.
- `cells.js` calls `PORTAL.cutCellsTableRules.cellsTableRules({ … })` once and hangs the answer as `PORTAL.cells.rules`. That is one object, as before, so nobody who asks it had to change. No thin lines.
- What the canvas hands in goes the old way (`PORTAL.cells.rules.reads`). What the page holds is handed in as questions (`page.goal()`), asked each time: some of it comes later, and a downloaded file has not all of it.

## Why the program refused the row, and what was done

It wants `cells.for-ground-values.js` and `cells.for-object-table.js` cut out first, as the plan's row says. Neither was made (the coordinator's word): the cleaners went along, the styles stayed.
So the row was carried by hand: the cut file in the program's own form, its row and its tag, `node tools/move.mjs 43 --only bridge` (it puts the new name on the bridge's list), then the carried file, then `node tools/bridge.mjs --write`.

## How to know that it is the same

- **The TypeScript was made from the old lines by a program**, not typed: only types were added, and `ask.` before what is handed in. Take the types off with the builder, give the names back, and compare the two as a program reads them: 109 of 109 names are the very same statements.
  That proof costs a minute and is worth more than any number of values. It also finds a new name that hides an old one: the hand-in was first called `held`, and `tmend` has a `held` of its own.
- **Keep `var` and the old order.** Turning them into `let` is a change nobody can see is right.
- **A name of the part may not be one that stays in the old folder.** `tests/test_core_engine.py` holds that `tableRules` is defined once among the scripts, and a made script is one of them. The part's function was called that too, at first; the check was right.
- **The whole old canvas beside the new rules in one sandbox**, both handed the same things: five million questions in three time zones and three languages.
- **The tests' questions were chosen by breaking the piece**: every number, comparison, sign and letter of a pattern by itself, and for each break one small question that sees it. A near miss (a text with one sign too many) finds most of the breaks in a pattern.

## What strict changes here

Nothing. `cells.js` said `"use strict"` inside its own closed function, so these pieces were strict before they moved, and the made script says it too.

## Which old checks need what

- **The canvas asks for the table's rules while it loads** (`canvas/tables.js`: `var TRULES = G.PORTAL.cells.rules`), and `cells.js` makes them while it loads. So every check that loads the canvas by itself is red at once, and none stays green with a piece missing: 59 of the 176 programs.
  39 of them have a line of their own; the other 20 take their loader from `check-canvas.mjs` or `sourcekit.mjs`. `tools/make-namesdoc.mjs`, which is no check, loads it too.
- **What they need**: `cells-table-rules.js` before `canvas.js`, or before `cells.js` where a check loads that by itself. In one text, the two joined, or as two scripts.
- **Four read the text of `cells.js`** for something that has left it: `check-parts` (the letters of the currencies), `check-cells` (no page, no store, no clock: it stayed right and held less), `tests/test_cells.py` and `tests/test_canvas.py` (which rule stands where).

## What the next one has to know

- **A made script inside the canvas is no way out.** `cells.js` could be carried where it stands, as a part of the canvas, and no old check would need a line. But the old page builder cannot shorten a script that holds the bridge's code, so the whole canvas would grow by 106 KB, on the page and in every downloaded file.
  As a script by itself the page and each downloaded file grew by 20 KB: its names were no longer shortened, and it brought the bridge's 2 KB. (Since step 310 a made script is shortened: `the-bridge.md`.)
- **The second cut can join the same made script**: its carried file names `cells` beside `cutCellsTableRules`, and `cells.js` goes. Then the checks that load the canvas need no second line. Two checks then hold no longer that `cells.js` is the canvas's second part: `tests/test_cells.py` line 217 and `tests/test_parts.py` line 35.
- **What the second cut meets**, counted on 29 December 2026: about 615 names; some 40 caches; `hit` and `seen`, given another value by 33 functions; `AWAY`, given its value by the half that a downloaded file leaves out.
  - That half (from `/*app<*/` on, about 1,200 lines) asks 134 names of the other, and is asked for 30. It cannot stand in the script a downloaded file carries, and as a second made script it would bring caches of its own. So it has to be a function that is handed the first half's names, called by an old line.
  - "Holding" (lines 158-418) and the rest ask each other: 45 names one way, 11 back. It is the sheet itself, and cannot go to `ground-values` without a circle between two parts.
  - `apartBy3` in `stayed` is asked for and not there (step 293). TypeScript refuses it: the fault has to be kept by a line that throws the same.
- **`cellsTableRules` gives a set made for one place.** A part that needs `tnum` or `tfmt` of the sheet cannot bring it in ready: it is handed the made set by the old line that has it (`PORTAL.cells.rules`), or makes its own with `figuresDates` and hands in the names of the months.
- **The bridge's list says too much for `cells.js`.** It names it for 121 names more than it asks (75 under `shell`, 46 under `kpiHost`), because `tableRules` hands both on whole; it asks `shell.lang.now` and `kpiHost.today` alone.
  For 18 of them, whose last word stands in `cells.js` for something else (for example `kpiHost.page`, `kpiHost.words`, `kpiHost.filters`, `shell.pages`, `shell.kept`, `shell.mine`), `bridge.mjs --check` can be red for a downloaded file without a reason, until `cells.js` has gone. The same kind of thing stands in `the-bridge.md` for `PORTAL.canvas`.

## What it frees, and what each still needs

| Row | What it still needs |
|---|---|
| **Step 38, row 4**, series (`canvas/guides.js`, `seriesOf`) | `tdays`, `tnum`, `roundUp`, `tfmt` of the set, and `RUNS_ON`, a list beside it that the rules and the formulas are handed too. It is hung on `PORTAL.canvas` while the canvas loads |
| **Step 38, row 5**, sort (`orderOf`) | `tnum`, `tdate` of the set. Its two halves hang on the function itself (`orderOf.rank`, `orderOf.apart`), and the sheet asks them there |
| **Step 38, row 6**, a table as figures (`canvas/tabletools.js`, `tfigs`) | `tview`, `tbody`, `tfig`, `hundred` of the set, and the canvas's `isObj` |
| **Step 30, row 3**, a file's number format (`canvas/sheetbook.js`, `nfCode`) | `NF_FR` of the set, the page's signs of money, and `NF_NAMED` and `nfPart`, which stand beside it |

## The time it took

About an hour and a half in one session, 29 December 2026, a part of it waiting for the bridge's safety step. Reading and the plan took a quarter of an hour, the TypeScript with its proof half an hour. The rest was the tests and the old checks.
What cost most was running too much at once: three rounds of the 176 old checks with a browser beside them put 25 programs on four processors, and figures on the home were caught while they still counted up. One round at a time is quicker, and says less that is not so.

## The second cut: the sheet itself, the half a downloaded file carries

Only what is new beside the first cut above.

### What moved, and what stays

| What | Where it is now |
|---|---|
| **How a sheet is held, what a cell holds, says and wears, every change to it** (`cells.js` lines 144-1946 as they stood: 408 names) | `packages/ground-sheet/src/cells.ts`, one closed function `cellsSheet(ask)`, "Holding" inside it. In the same made script as the table's rules |
| **The half a downloaded file leaves out** (from `/*app<*/` on, about 1,210 lines, 179 names): how a sheet is drawn, groups made by hand, columns that calculate, totals, carrying a range, tidying, tables, answers that fill | Still in `cells.js`, line for line, but for 10 lines (below). A third cut |
| **Three small things outside the marks** | Still in `cells.js`: the sentences (`SAY`, row 3 of step 32, with `TIDIES`), the table's styles and signs (step 75), and `stayed`, which asks for a name nobody declares. The owner placed that mend last (step 293), and the check of the doors names it until then. Only the left-out half asks for `stayed` |

- `cells.js` calls `PORTAL.cutCellsTableRules.cellsSheet({ … })` once, as it loads, and takes 213 names back: 60 before the marks, 153 inside them, so a downloaded file does not carry those.
- What the part needs of the left-out half (35 names) is handed over in one line at the end of that half (`SHEET.theirs({ … })`). It stands last because one of them, `GROW`, is a value and not a function. In a downloaded file the line is not there, and the rules go on without them, as before.

### What remembers, and where

| What | Where it lives | Why it is one |
|---|---|---|
| **39 caches, the lists a page puts its own rules into** (`FIGS`, `AVGS`, `DIVS`) **and the counters** (`seen`, `lastS`, `FILLS`, `THROWS`, `ROOMS`) | In the closed function, made once | Both sets of rules stand in one made script, and nobody else calls `cellsSheet` |
| **`SRC`, `CUTS`, `CALC`, `TWIN`, and the lists `ACTS`, `WORKS`, `TIDIES`** | In the closed function (`TIDIES`: in `cells.js`) | The left-out half has the very object, and only puts into it |
| **`hit` and `AWAY`**, given another value by the left-out half | In the closed function | They are taken back by nobody. `SHEET.hit = false` sets it there, `SHEET.hit` reads it there |
| **The left-out half's own 12** (`PLANS`, `TIES`, `SUMS`, `ANSWERS` ...) | In `cells.js` | Nobody else asks them |

**A name that is given another value later must never be taken back into a name of one's own**: the copy would keep the old value and nothing would say so. A program that reads the scopes finds them all; `apps/bridge/test/the-sheet-in-two-halves.test.ts` holds it.

### How it was made and proved

- The whole file was made by a program: the old text, with `: type` put behind names, `app.` before what the left-out half hands in, `ask.page.x()` for `G.PORTAL.x`, and the numbers of old steps taken out of the notes. The types came from asking TypeScript again and again; about 180 of 1,100 questions were answered by hand.
- Take the types off with **TypeScript**, not with the builder of the page: that one gives a name that hides another a new name (`rows2`), and a third of the functions look different.
- **Chance is handed in** (`chance`). A part of the ground names none, and its older test was right to be red.
- Run old and new beside each other from **one made-up list of sheets and acts, each side in a process of its own, with the same chance**, and compare the two lists line by line. It asks everything `PORTAL.cells` offers, in the page's form and in a downloaded file's, and needs no knowledge of what is right.
- What differs, and is no answer: where a rule asks in a downloaded file for something of the left-out half without looking first (`plan`, `whyLay`), it stopped with "is not defined" and stops now with "is not a function". It stops in the same place.

### The refusals

The program refuses the row with the first cut's sentence: "cells.js: cells.for-ground-values.js, cells.for-object-table.js is cut out of it first (row 1)". It was moved by hand, and the program's bridge made the script and the lists.
The three rows of `where-every-file-goes.md` are by hand too.

### What the third cut has to know

- It asks 188 names of the part and 5 more things (`SHEET.hit`, `SHEET.AWAY`, `SAY`, `TIDIES`, `G`). Most of its names go when it moves, and with them the long list at its top.
- It cannot go into the made script a downloaded file carries. A second made script for the page alone works, because all that is remembered on both sides is handed over by this one: it is a function that is given the made sheet.
- It hangs its names on `PORTAL.cells` with `Object.assign`, five times, and puts acts into `ACTS` as it loads. Both keep their moment.
- `theirs` can then be called by the part's own old line, and `app.x` stays as it is: a downloaded file still goes without.

### Which old checks need what

Ten files, 27 lines (22 changed, 5 added), all because they read the text of `cells.js` or patch it: `check-cells.mjs`, `test_cells.py`, `test_keptorder.py`, `test_merged.py`, `test_srctabs.py`, `test_twice.py` are red without theirs or hold less; `test_canvas.py`, `test_cards.py`, `test_tables.py` and `test_dsteps.py` only hold a little less. No check that only loads the canvas needed anything: the first cut had given each the made script.
**A check that patches a line of a script before it runs it** (`SRC.replace("BAND = 256", "BAND = 3")`) is told apart from the others only by running it: nothing is thrown, the patch simply does not take. `check-cells.mjs` says so itself for one of its two.
**How to find what stays green and holds less** (decision 83): run each test file on `main` and on the move with every search it makes of a text noted by its line, wherever that text holds one name of the moved lines. What looks at them on `main` and no longer here is the list. It takes three minutes and found four places no reading had. It does not see a check that counts what may stand once in a text (`cv.count("function boxStyle(")`): the review found those.
**A search written for the old script can miss the TypeScript**: `var FNS: Loose = {}` is not found by `FNS\s*=`, `'acc'` not by `"acc"`. Read the made script for such a one, or say both signs.

### How the tests were chosen

- Every number, comparison, sign and text of the piece was broken by itself (6,511), and made-up stories of acts were kept where one sees a break: 545 stories, 4,562 breaks. The last story is the review's: a single row pasted over a merged cell. In 787 of the others the broken place gave the very same value in 7,000 stories. The rest cannot be seen, or only by input nobody thought of.
- **Ask first whether the broken place gives another value at all.** Each number and each comparison notes, story by story, whether it would differ. Only those stories are tried, and a round of a quarter of an hour takes one minute.
- The stand-ins decide how much is reached: an engine that answers `#SPILL!`, the rows that show, the columns that are averaged. A rule never reached is not tested, however many stories there are.

### The time it took

About two hours in one session, 31 December 2026. The TypeScript with its proof stood after half an hour. The rest was the old checks, twice for each side, and the tests.
What cost most was again too much at once: the break-testing beside `check-totalacts.mjs`, whose workers take 2 GB each, ended with a program killed for want of memory.

## The third cut: the half a downloaded file leaves out

Only what is new beside the two cuts above. The step has no cut left after it.

### What moved, and what is left of `cells.js`

| What | Where it is now |
|---|---|
| **How a sheet is drawn, groups made by hand, a sheet read as it is asked, columns made by a formula, totals, what chosen cells wear, finding, carrying, tidying, a sheet's tables, answers that fill** (151 functions), with `stayed` | `packages/ground-sheet/src/cells-app-alone.ts`, one closed function `cellsAppAlone(SHEET, ask)`. A made script of its own, `cells-app-alone.js` |
| **The two tables of sentences** (step 32, row 3) | `packages/ground-words/src/cells-sentences.ts`: `SHEET_WHY`, `COLUMN_WHY` |
| **What is left in `cells.js`**, 116 lines | It makes both halves once, hands in what they ask of the page, hangs `PORTAL.cells`, and holds the table's styles and signs (step 75). It goes when the canvas goes |

### How the half is kept out of a downloaded file

- Its script has a tag of its own without `data-part`, and a row without `handed`. `cells.js` asks for it between the marks alone, so in a file nobody asks for it.
- **The marks cannot stand in a made script**: the bridge's builder drops every note, and the file would carry the half without a word.
- **The tag stands beside that of `anywhere.js`**, which no file carries either. Right before the canvas it turned `tests/test_motion.py` red: that check holds that only scripts a file carries stand between the motion engine and the canvas.

### What nearly went wrong

- **A name nobody declares changes other scripts.** `declare const apartBy3` in one file of the part made the builder call the real `apartBy3` of the figures `apartBy32` in the other made script. The fault is kept by a line that throws the same words.
- **A home handed on whole says too much** (`profile: function () { return G.PORTAL.profile; }`): 40 names of three scripts were counted as asked by `cells.js`. The rules are handed one by one (`empty`, `alike`, `mix` ...).
- **A rule that is handed on as a value is no call** (`x.every(P.profile.empty)`). A search for `P.profile.empty(` passes over it, `any` hides it from TypeScript, and a comparison that maps the new way of asking onto the old one says "the same". What found it was a replacement that had to be found exactly once.
  So let a value brought in from outside keep its type, and look at every place a home is named, not at the calls.
- **Dice of one's own**: `seed * 1103515245` is larger than a number holds exactly, and the made-up stories repeated themselves after a while. `Math.imul` does it rightly: the places reached went from 3,300 to 4,500.

### How to put the types in

TypeScript 6 stands on the machine beside the project's own (`/opt/node-tools/node_modules/typescript`), and that one has the interface a program can ask. A program put `: type` in, asked again, and answered what was left: 1,200 questions in eight rounds of half a second, seven by hand.
Then it took every `any` away once and gave back only those that were needed. The project's compiler has the last word.

### The sentences

The carried files bring them in from `ground-words` and the old line hands them to the sheet, as it did. `ground-sheet` does not bring them in itself: its kept stories answer with the names of the sentences, and all of them would have become others.
`colour` ("That is not a colour this sheet can use.") has no French and no Spanish in the app's list: an old fault, held as it is by the test.

### The old checks, and the time

- **40 files in `old-studio/tools/` load the canvas by themselves**: each needs `cells-app-alone.js` right behind `cells-table-rules.js`. `cells.js` makes both halves while it loads, so none stays green with half a sheet.
- **28 lines in 9 files look into the text the half stood in.** One turned red; the others stayed green and held less. They were found by noting every search a check makes of a text that holds the moved words, on both sides, and by planting in the moved lines what each check forbids.
  Count only words that stand in the moved half alone: a word the other half has too says "still looked at" when it is not.
- **A part asks by another name than the old script did**: `ask.page.formula().tcalc(`, not `F().tcalc(`. A check that forbids the old way of asking alone is shown the moved text and still sees nothing.
- **A refusal wants a story of its own.** Made-up stories pass over it: six breaks of two refusals (cells cut or slid under a filter, over a worked-out column) went unseen by 800 of them, and three written by hand see all.
- **A made script writes each sign outside plain letters as a code** (`\u20AC`). A check that looks for such a sign has to read the TypeScript.
- Two hours by the clock of the commits: 25 minutes from the start to the half and the sentences moved, half an hour to the tests and these notes, an hour and more for the proofs and the old checks.
