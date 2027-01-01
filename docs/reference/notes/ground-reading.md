# Notes from "Reading a file" (step 47)

For whoever moves the next piece of this part (steps 48 and 49), and for the first move of Links (step 54). Only what is new beside the notes of the moves before it; `ground-formulas.md` and `ground-sheet.md` are read first.

## What moved, and what stays

| Row | Moved | Stays in the old folder, and why | Goes with |
|---|---|---|---|
| **1**, `canvas/forms.js`, a drawing file | By hand, whole (`drawingRead`) | Nothing of the row. The rules of a form's points are asked by the drawing of forms too, and are handed in | Step 72, the rest of `forms.js` |
| **2**, `canvas/tabletools.js`, pasted cells | By hand (`pastedCells`) | The table of 18 names of colours (`CSS_NAMES`): no part may hold a colour, and the shape check is right. It is handed in. The same guard meets it in `packages/object-table/src/`, its home by the plan: that step decides where the table stands | Step 77, the rest of `tabletools.js` |
| **3**, `deckin.js`, text and web page | By hand, whole (`deckTexts`) | Nothing of the row. `read`, `beautify`, `figures`, `csv` and `pictures` were never of it | Step 105, the rest of `deckin.js` |
| **4**, `formula.js`, a file's formula taken in | By hand, whole (`fileFormula`) | Nothing of the row. One line that asks both the engine and this piece (`dayNames`) stays with the lines that hang the names | |
| **5**, `formula.js`, the language of a workbook | By hand, whole (`workbookLanguage`) | Nothing | |

## Where the made scripts are, and what that costs

- **No script file was added**, and no older check that loads one old script needed a line: four pieces joined a made script their old file finds there already.
- `cells-table-rules.js` holds the pasted cells, a file's formula and the language: `tabletools.js` and `formula.js` are read after it wherever they are read, a downloaded file too, which carried all three before.
- `cells-app-alone.js` holds the drawing: `forms.js` stands whole between the marks a downloaded file leaves out, and so does the script. Joined to the other one, every downloaded file would have come to carry a reader it never had.
- `deckin-text-web-page.js` is a file of its own inside the tag `shell-deckin`.
- **Two of these scripts are files of the mark of the rules** (`RULED`), and the pasted cells and the drawing are no rules of a formula. So a later change of either changes the mark, and each kept source with a formula is worked out once more when it is opened; nothing is said, for no figure differs.
  Agreed with the coordinator on 31 December 2026. Whoever takes the bridge away, or sorts `RULED`, knows it from here.

## For the first move of Links (step 54)

**The links' helpers handed to `fileFormula` stay in `formula.js` for that move**: `fmMask`, `sheetSay`, `sheetEach`, `runArea`, `NAME1` and `AREA_RE` (its `links`). When they stand in `ground-links`, the old line hands them over from there; neither part brings the other in.
The links and the workbook's language look at the same object, `AT`: while the language is looked for, `AT.host` is given another value and put back. So it is never copied.

## The refusals, and what answered each

- **"is taken whole by row 4 and by row 5"** (`formula.js`): both are made by one line after the engine, for they need its readers.
- **"it stands between marks that leave it out of a downloaded file"** (row 1): the script the app alone has, above.
- **"PORTAL, a name of the function round it, hides it"** (row 3): the made script stands before `deckin.js` in the same tag, and the old line asks `PORTAL` itself.
- `--only mark` does row 3 alone. The rows of `forms.js`, `tabletools.js`, `formula.js` and of the two made scripts in `where-every-file-goes.md` are by hand.

## What the next one has to know

- **A value that is read later in a joined script is a question**: `BOOK` stands in `sheetbook.js`, which comes after `tabletools.js`. Handed over as it is, it would be nothing (`most: function () { return BOOK.html; }`).
- **A reader of markup is the page's**: `DOMParser` and what is asked of an element (`querySelector`) are handed in, so `test/values-alone.test.ts` can hold that the part names no page. An element's own words and children are asked of it as they are.
- **No colour in `src/`**: the shape check reads a colour in quotes as one written by hand. The word for black is asked of the table that is handed in.
- **`wordsin.js` and `sheetbook.js` come into this part with step 49**: `wordsin.js` asks `cssDecl` and `hat` and can bring them in; `xun`, `nfCode`, `figWords`, `gridTable` and `BOOK`, which are handed in today, stand beside them then.

## How it was proved

- The TypeScript was made from the old lines by a program that adds types alone. Types and notes off on both sides: what differs is what is handed in, and two names that begin as nothing at all where they began as `null`; one place reads them, and asks only whether they are there.
- Old and new canvas beside each other, each whole, in a box with the clock held still: 1,019,482 made-up questions, no answer differs. A fault laid in first was seen.
- **The kept questions were chosen by breaking one place at a time**, with the real engine for the formulas. Made-up inputs pass over lists of words (which elements are left out, which endings a file has) and over a workbook that names another sheet: those were written by hand.
- **A small workbook whose days begin in January proves little**: where nothing is read, a day of nothing is January too. It begins in February.
- The limits (400 KB, 60 slides, 4,000 points) have a test by hand, each at the limit and one past it (`test/limits.test.ts`).
- `Promise.reject(e)` in the language's reader is on purpose: a fault is heard as an error of the page and stops no file. A test that breaks the piece has to take it.

## Which old checks need what

- **No check needed a line to load a script.** What turned red reads the text of a script and finds the engine's names in it:
  `check-cells.mjs` line 63, `tests/test_cells.py` (no second formula engine), `tests/test_srctabs.py` lines 98 and 132, and two of this project's own: `packages/ground-formulas/test/engine-stands-in.ts`, which makes the engine by the old line,
  and `apps/bridge/test/the-app-alone.test.ts`, for a function `found` stands in two parts.
- **A made script holds several parts now.** A check that leaves the formula engine out of the text of `cells-table-rules.js` leaves this part out too, and then looks at this part's own files by themselves: they are handed `FNS` and `fmTree`, and may make none.
- **Right, and holding less**: `tests/test_canvas.py` line 204 (the points name no slide and no colour) and line 438 (no sign of a currency), `tests/test_cells.py` lines 39, 136, 211, 215 and in `second()`, `tests/test_opendeck.py` line 34, `tests/test_daycases.py` line 29. Each reads the part's own file too.
  They were found by noting every search each check makes in a text that holds a moved line, on both sides (a text that is its own class, and `re` wrapped), and by planting what each forbids: fifteen faults.
  The review planted more and found four that stayed green: a way of writing a figure decided in a formula's reader, a second rule and a second value of the table in the pasted cells, and a reader the app alone has, carried into every downloaded file.
  The last is seen by `apps/bridge/test/the-app-alone.test.ts` alone, not by `bridge.mjs --check`: so leave out of what it reads one file, never this whole part.
- **A line put into a stretch a check cuts out can turn it red**: `test_canvas` reads `forms.js` from `var KINDN` to the line that hangs `points`, and refuses `PORTAL` there. So the drawing's reader is made where it is hung, after that line.
- **A comparison in a browser says "the same" of a screen that never opened.** The editing screen was "the same" twice, and was the dashboard behind it: `slides.edit` wants `slide-` before the name. Wait for something only that screen has (`#ed-done`), and look at the picture.

## The time it took

About an hour and three quarters in one session, 31 December 2026, by the clock of the commits. The five pieces stood, carried and compared, after twenty minutes. The kept questions, the older checks and the walk took the rest, most of it waiting for one round of the old check programs after another.
What would have been quicker: to look for the engine's names in the text of the made scripts (`FNS`, `fmTree`) before the first round, for that is all the older checks met.

## Move 2 of 3 (step 48), its first pull request: the rules of reading

Only what is new beside the first move above. One old file, `ingest.js`; the second pull request takes reading in parts and the reader beside the page.

### What moved, and what stays

| What | Where it is now | Goes with |
|---|---|---|
| **The cells of a file** (text, web page, JSON, workbook), **what a cell means** (figures, units, money, months, days, how it shows), **a table as a record** (`anyRead` and what it asks): 291 of the old file's 491 names | `packages/ground-reading/src/ingest-cells.ts`, `ingest-figures.ts`, `ingest-tables.ts`, made by `fileReader` (`ingest.ts`). The made script is `ingest-file-plain-values.js` | |
| **Reading in parts, the queue, the reader beside the page**, and **what starts every reading**: `mapped`, `JOBS`, `job`, `cellNames`, which stand among the fixed readers and which every reading runs through | `packages/ground-reading/src/ingest.ts` | Moved with this step's second pull request, below |
| **A record: a newer file, rows added, a kind changed, another table counted** | Still `ingest.js` | Step 59, row 7 |
| **The browser's store, unsaved typing** | Still `ingest.js` | Step 50, row 9 |
| **Five fixed readers**, and **`front`** (front page totals), which only counts what one of them read and which nobody asks for | Still `ingest.js` | Left behind (decision 22) |

**Five small rules went along though they stood in the stretches of others**, for the reader cannot run without them: `has`, `pgLow`, `I_MON3` (in the stretch of step 59) and `blank`, `stem` (among the fixed readers).
Each stands once, in this part; the old file reads it back (`has = READS.has`). Whoever takes step 59 finds them here, not in the old file. `test/ingest.test.ts` holds it.

### How the reader beside the page gets the moved rules

- The page starts it from the text of its script `shell-ingest`. The made script stands **in that same tag, before `ingest.js`**, so the text holds both, read once. Nothing of `worker()` was changed.
- A made script finds the shared name without a page: it asks `window`, and where there is none `globalThis`, and the first line of the worker's text is `var PORTAL = …`. A copy of a page's script in a tag of its own would not have reached the worker.
- What the reader asks of the page is asked each time (`words`, `names`, `sources`): beside the page two of the three are not there, and it goes on as it always did.

### What the next one has to know

- **`bestT` was declared by nobody**, so it was a name of the page. A made script is strict and would have stopped there. It stands once in the closed function of the tables, **beside the rules and not inside `anyRead`**: a reading inside a reading shares it, as before.
- **Step 59 hands five functions to `fileReader`** (`pgBare`, `pgFile`, `pgOthers`, `pgKept`, `figForm`): the reader asks them of a record that was read before. When they stand in `ground-values`, the old line hands them over from there. That part asks about fifty names of this one.
- **The names the old file takes back stand at its very top** (`var READS = …`), for lines further down run while it loads. A name that is given another value later is not among them: what a reading was told of its columns stands in one object both sides look at (`MATCH.told`, `MATCH.seen`).
- **The bridge's list found one more who asks**: `currency`. The old line reached it through a name of its own (`var P = PORTAL`), and the list had not seen it.
- `new Date((n - 25569) * 86400000)` became `new Date(Date.UTC(1970, 0, 1) + (n - 25569) * 86400000)`: the same day, in the form `test/values-alone.test.ts` allows. The year of today is handed in (`year`).
- **No refusal of the program was met**: `--dry` says 0 refused, and the file was cut by hand all the same, for most of it stays. The made script was carried at the first try, because its name was put on the bridge's list first, by a line laid into a stand-in.

### How it was proved

- The TypeScript was made from the old lines by a program that adds types alone; the types of what a function is handed came from **noting what the old checks really hand it** (every function of the old file told its parameters while 120 checks ran). 287 of the 291 statements are the very same with the types off; four differ in how they ask the page.
- Old and new beside each other, each in a box of its own: 1,500,000 words of cells, 1,800 made files asked in 23 ways, 21 untidy files, 1,200 sources followed through their life. No answer differs; a fault laid in was seen.
- In a browser, both builds, with the reader beside the page and without: the same values, the same steps told, the same refusals.
- **To break one place at a time in a large file, write all breaks into one script and switch them on by a number.** 13,669 places were tried so, without building anything anew. Note for each question which places would give another value at all, and ask only those.

### Which old checks need what

- **They load `ingest.js` by itself**: `ingest-file-plain-values.js` before it, in the same list or the same text. `ingest.js` makes the reader as it loads, so each is red at once and none stays green with half a reader.
- **The right answers are asked of what the page has**, its two scripts in one text (`asPage` in `tools/sourcekit.mjs`); only a line broken on purpose is broken in the part's own lines (`reader(ROOT)`). A check that asks its right answers of the part's lines says nothing of the made script.
- **They break a line of the reader on purpose** (`check-cellrules`, `-headfigs`, `-headrow`, `-kindpressed`, `-misread`, `-nextfile`, `-printed`, `-twotables`): the made script writes the same line over three lines, and leaves out brackets that say nothing. So they are handed the part's own lines with the types taken off
  (`stripTypeScriptTypes` of Node puts white space where a type stood), and look for a line whatever white space stands in it. No line they look for had to change. 111 such lines were looked up.
- **`check-tablepressed` passes over its own fault without a word** where it does not find the line (`if (code.split(A1).length === 2)`): look that it does.
- **In a made script a name can be another one** (`names2`, `has2`): the bridge's own `names` stands above it. A check that looks for a name in brackets reads the TypeScript.
- **`tools/make-namesdoc.mjs` is no check and still needs the line**: `tools/points.js` starts it, so no pressed point runs without it.
- **A list of words can turn an old check red**: `what-a-browser-needs.test.ts` looks for the sign `??`, and one of the words for "not known yet" is the text `"??"`.
- `check-twotabs`, `check-totalacts` and `check-twice` want the machine for themselves: beside others they were red or killed for want of memory, on `main` too, and are right alone.

### Found on the way

- **An old race**: the order of a workbook's named tables (`tabled`) hangs on which of its sheets is unpacked first (`beside`, `out.tabled` grows as each is done). The old reader differs from itself in it. A kept question with two such tables would be red now and then, so there is none.

### The time it took

About three hours in one session, 31 December 2026, by the clock of the commits. The three files stood, carried and compared, after half an hour. The rest was the kept questions and one round of old checks after another.
What would have been quicker: one round at a time. Three at once made each three times as slow, and four checks had to be run again alone.

## Move 2 of 3 (step 48), its second pull request: reading in parts and the background

Only what is new beside the first pull request above.

### What moved, and what stays

| What | Where it is now |
|---|---|
| **Reading in parts, the queue, Cancel, the reader beside the page, what starts every reading** (`run` to `stop`; `mapped`, `JOBS`, `job`, `cellNames`): 36 of the old file's statements | `packages/ground-reading/src/ingest.ts`, one closed function, `readings`. The made script is the same one, `ingest-file-plain-values.js`: no script file is added and no name of the bridge changes |
| **What is the page's**: the worker and its address, the clock, who listens, the page's ledger (`ruledDid`, `didPart`) | `ingest.js`, in what it hands to `fileReader`. The bridge's list knows `ledger.done.cellRule` and `cellAsk` as offered by `ingest.js`, so `ruledDid` stays there |
| **The five lines only the worker runs** (`onmessage`, `postMessage`) | `ingest.js`. They take their work from `READS.serve(post, now)` |

What is left of `ingest.js` (1,592 lines) is no piece of this part any more: values (step 59), the store (step 50), the five fixed readers with `front` (left behind), and the object that hangs the names.

### What the next one has to know

- **The worker's text is made by the page** (`worker.text`): both scripts of the tag, with the company's words before them. Whoever takes the last stretch out of `ingest.js` has to leave a script in the tag `shell-ingest` that makes the reader and runs the five lines, or the worker never says that it is ready and the page reads by itself, without a word.
- **A reader made for a test hands in the page's things too**: `test/the-page.ts` has a worker, a clock and addresses without a browser. Its clock stands still until a test winds it.
- **`STOP`, `CACHE`, `W`, `LINE` and the others are one reader's**: two readers made in one page would each have a line and a worker of their own. The app makes one.
- **The two ways of reading are two sets of lines** (`delimited` and `lines`, `decode` and `textParts`, the workbook whole and `xlsxParts`): a rule changed in one is changed in both. `old-studio/tools/check-parts.mjs` holds them together.

### How it was proved

- **A box that notes every call is worth more than answers alone.** The worker, its address, the timers, the clock and the file itself were stand-ins that wrote down each call; old and new wrote the same list, in the same order, for 143 stories. Run `main` twice first: what differs from itself (one story did) is the box's own clock.
- **A downloaded dashboard opened empty and was "the same" on both builds.** It was asked for by a call (`saveHtml`) that takes slides. A dashboard's file comes the way a person gets it: `#portal-save`, `#dl-as-html`, `#dl-go`, with the dashboard open. Count the tiles in it, and look at the picture.
- A break that makes a reading go round for ever eats the memory of the machine: give each broken reader a limit of time and of room. A stand-in for the worker waits on its own clock, never on real milliseconds.
- Nothing heavy beside two rounds of the old checks: with a browser and a third round beside them the load was 28 on four processors, a page was closed for want of memory and `check-membernames` was red on its time limit. Each was right alone.

### Which old checks need what

- **No check program needed a line**: each that reads the reader's lines already reads `ingest.ts` (`reader(ROOT)`) or both scripts of the page (`asPage`).
- **Red**: `tests/test_srctabs.py` (it counts who asks `beside`), `tests/test_budgets.py` (it looks for the count of a text read here, `didPart("readHere")`, in `ingest.js` alone).
- **Right, and holding less until `ingest.ts` is in their list of files**: `test_kinds.py`, `test_merged.py`, `test_twice.py`, and two more places of `test_srctabs.py`. They were found by planting in a moved line what each forbids.
- **The same for `test_versions.py` and `test_pictures.py`** (found by the review): a store that is handed in is seen by neither until the part's files are read with the old one.

### The time it took

About an hour and a half in this session, 1 January 2027, by its clock, and what the first worker had spent before it on making the cut. The cut stood, carried and compared, after ten minutes; the rest was waiting for rounds, which ran too many at once at first.

## Move 3 of 3 (step 49), its first pull request: a spreadsheet file, copied words, rough strokes, a picture

Only what is new beside the two moves above. Rows 3 to 6; rows 1 and 2, the reader of a presentation file, are the second pull request (below, "For the reader of a presentation file").

### What moved, and what stays

| Row | Moved | Stays in the old folder, and why | Goes with |
|---|---|---|---|
| **3**, `canvas/sheetbook.js`, a spreadsheet file | By hand (`workbookRead`, `src/sheetbook-workbook-read.ts`) | A file's number format (`NF_BUILT` to `nfBook`): figures' own, handed in as `nfBook`. And the lines that make the reader and hand nine of its names on | Step 77: the nine lines, with `canvas/tabletools.js`. The number format: step 30, row 3 |
| **4**, `sketch.js`, rough strokes | By hand (`strokesRead`, `src/sketch-strokes-read.ts`) | Which figures a drawn chart is filled with (`fill`), and the line that hangs the names | Step 79, row 6 |
| **5**, `canvas/wordsin.js`, copied words | By hand, whole (`copiedWords`, `src/wordsin-copied-words.ts`) | One line, which makes it | The canvas |
| **6**, `pictures.js`, a picture brought in | By hand, in part (`pictureRules`, `src/pictures-brought-in.ts`): which files, how large, `KEEPS`, `kind`, `why`, `text`, the words | `read`, `image`, `through`, `drawn`, `fit`, `take`: they need a reader of files, an image and a drawing surface | Media (step 73; no row names them yet) |

### Where the made scripts are, and what that costs

- **No script file was added.** Rows 3 and 5 joined `cells-table-rules.js`, which every downloaded file carries, as it carried both readers before. It is one of the files of the mark of the rules, so the mark changed once. Rows 4 and 6 each have a made script inside the tag of their old file.
- **A downloaded presentation carries `sketch.js`**, on `main` too: its tag has `data-part`. So it carries the made script as well. A downloaded dashboard carries neither.
  The brief said that no file carries it: a row with no `viewer`, `handed` or `asked` says nothing of the tag. Look at the tag in `shell.html`.

### The refusals, and what answered each

- **`canvas/sheetbook.js`: "boxOf is used as a value both in the stretch and outside it"**, and "BOOK is no function": `tabletools.js` is read before this file and takes nine of its names while it is read (`var sheet = { book: book, ... }`). As functions they were there; as names of a made set they would be empty.
  The order of the files was not touched. Nine functions stand in `sheetbook.js` and hand on: `function book(read, names) { return WORKBOOK.book.apply(this, arguments); }`.
  **The count of thin lines on the status page does not see them**, for it counts only lines that ask the shared name itself. So say them by hand.
- **`canvas/wordsin.js`: "it sets or hangs something while the script loads"** (`wordsIn.plain = ...`): inside the part these hang on the function that is given back.

### What the next one has to know

- **`PORTAL.canvas.sheet.LIMITS` is not there, and was not before**: the line that hangs it runs before `BOOK` has its value. An old fault that nobody asks about. Had the order of the two files been changed, it would have appeared. It is kept.
- **A pattern that begins with `(#x` turns `what-a-browser-needs.test.ts` red**: it is taken for the private name of a class. `[#]x` is the same pattern. The reader of markup in `brand.js` has the same one.
- **What pasted cells are handed has not changed** (`PastedAsk`): an older test of the part hands it in. `xun`, `figWords` and `gridTable` come from this part's own set now, through the old line.
- **No colour**: black, which a cell keeps as no colour, is handed in (`BLACK`). `test/values-alone-colours.test.ts` holds it for every file of the part.
- **For the movers of Values, Hand on and Chart**: nothing of this move waits for you but `fill` in `sketch.js` (chart). What waits in `brand.js` is the second pull request's.

### For the reader of a presentation file (rows 1 and 2)

- **`deckread.js` stands on `PORTAL.brand.core`**, and goes on unchanged as long as `core` is hung with the very same members: it writes on `core.Reader.prototype`. So row 1 can be cut and carried first, and the page works between the two.
- **They cannot share one made script**: `brand.js` is read before the first screen, `deckread.js` (106 KB) after it.
- **The colours**, by the shape check's own pattern: `brand.js` lines 432, 474, 564, 572, 758, 761 and 762 (black, white, and a glow's own), `deckread.js` lines 179, 218 and 369 (black, white). `NEUTRAL` and `rgb` (32, 33, 1659) belong to what stays.
- **What it asks of the canvas**: `fixed`, `n`, `DASHES`, `preset`, `groupIn`, `standIn`, `FORMS`, `PRESETS`, `LINES`, `SHADED` in the reader's lines; `onAcc`, `lit`, `litShade`, `fitIn` and `fromFile` only in lines that stay. `deckread.js`: `web`, `wordsBox`, `PATTERNS`, `design`.
- **Of the page**: `deckread.js` waits a moment between slides (`setTimeout`, 708), asks the borders (`PORTAL.late`, 719-720) and makes pictures (`PORTAL.pictures.fit` with a `Blob`, its last function). Unpacking uses what Node and a worker have too, as `ingest-cells.ts` does.
- **About thirty old programs load `brand.js` by itself**, or `deckread.js`. `tests/test_doors.py` and `tools/check-store.mjs` read the emblem's rule, which stays.

### How it was proved

- **The whole canvas in a box, not the files alone.** Both builds' joined canvas ran side by side, each with the same dice and with a page that writes down every call: 198,631 questions, none different. Faults were laid in first and were seen.
  A made-up workbook has to be one that the reader can read: cells, formats, colours, filters, formulas and damage drawn by the dice, or nearly every answer is "no table".
- **Statements printed by one printer** (types and notes taken off): 63 of 68 are the very same, and the five others are named in the pull request. It takes a minute and finds a slip of the hand that no dice find.
- **Kept questions chosen by breaking**: one place broken at a time, and a question kept when it alone sees a break. Then each moved function emptied by itself, inner ones and those handed on without a name too: 193, and each turns the test files red.
  A number that is wrong only past a limit wants the limit itself: `limits-books.test.ts` stands at each one and one past it.
- **A kept source opened by the other build**, both ways, on one address: the mark changes, the record is the same letter for letter otherwise.
- **Pictures for the pull request**: the page pictured about once a second while a block of the walk runs, and the good ones taken. No program for each screen.

### Which old checks need what

- **Red, for they load one old script alone**: `check-sketch`, `check-pictures`, `check-bringin`, `check-core`; `test_pictures.py` and `test_core_engine.py` look for the list of pictures in the old file.
- **Right, and holding less until the part's file is read too**: `test_pictures.py` (words in one language alone), `test_pasteany.py` (a copy put into a page), `test_cells.py` in three places (a cell read past its form, how a figure is written, a second of the table's rules).
- **How they were found**: every search a check makes in a text was noted, in both trees, by standing in for Python's and Node's own searches. A search that met a moved line on `main` and no longer does is a check to look at. Then the fault was planted, on `main`, as it is, and with the line.
- **A check that looks for a second of something reads both files, the old and the part's**: with the part's file alone, a second table of places laid into the old `pictures.js` passed unseen. The builder's own line had this fault; the review found it.
- **Most needed nothing**: a check that loads the joined canvas or the built page has the made scripts with it.

### The time it took

About two hours in this session, 1 January 2027, by its clock. The cut stood, carried, after about ten minutes of work; the rest was the proof: the dice, the kept questions, two rounds of the 176 old programs, and the search for checks that hold less.

## Move 3 of 3 (step 49), its second pull request: the reader of a presentation file

Only what is new beside the moves above. Rows 1 and 2, the last of this part.

### What moved, and what stays

| Row | Moved | Stays in the old folder, and why | Goes with |
|---|---|---|---|
| **1**, `brand.js`, a slide as a drawing and as values, its movements, a cover or a closing with all it needs | By hand (`slideReader`, `src/brand-slide-read.ts` and the four files it makes) | The lines that make it and hand on nine of its names; the company's names, words and colours that need the page; `esc`, which a written cover asks too | Hand on (`scaleXml`, `graft`, `sameSize`), the cleaners (the emblem's rule, `drawing`, `filesRule`, `keptRules`), the shell (the rest) |
| **2**, `deckread.js`, a whole presentation read once | By hand, whole (`presentationRead`, `src/deckread-presentation-read.ts` and the three files it stands on) | The lines that make it: what is asked of the page and of the canvas, and the colours | The canvas and Media |

### Where the made scripts are, and what each holds now

- **No script file and no name that begins with `cut` was added.** Each reader joined the made script its old file asks already: **`brand-names-words-colours.js` holds a company's names, words and colours and the reader of a slide**;
  **`deckread-sentences-left-out.js` holds the sentences for what is left out and the reading of a whole presentation**. The names say half of it; the first lines of the two carried files say all.
- So every check that loads `brand.js` or `deckread.js` by itself had the new lines already, and none needed a line to load them.
- **The page has one reader of a slide, not two.** The second reader is handed what `brand.js` made (`core`, `unzip`) and brings in its types alone. A value brought in from `brand-*.ts` would put a second copy on the page, of about 60 KB. `test/slides-alone.test.ts` holds it.
- Neither script is in a downloaded file: their tags have no `data-part`, and both files are `never`.

### What the next one has to know

- **A short name at the top of a file of a part changes scripts that have nothing to do with it.** `A`, `P`, `R` and `said` stood there at first, and five other made scripts came out with other names in them (`P2`), three of them files of the mark of the rules.
  So nothing but the makers stands at the top of these files. After each `--write`, `git status` is to name only the made scripts of the step.
- **For Hand on**: `graft` asks `PRES` of the reader (`READER.PRES`), and `esc`, which stands twice now, once in each. `graft` lays over a package what `one` gave; the two meet in that value alone.
- **For the cleaners**: nothing of their stretch asks the reader.
- **`Reader.prototype` is a door.** The second reader hangs nothing on it: it makes its own (`Object.create`) and answers `formMore`, `photoMore`, `fillMore`, `lineMore`, `seeMore`, `cellFill`, `cellMore`, `runMore` and `laid`, which give nothing here.
- **What is asked of the canvas is handed in as it was asked**: what the old file took while it loaded (`fixed`, `n`, `DASHES`) as it is; the rest as a question, so a name that comes later is still found, and one that is missing is still missing.
- **Colours without their sign.** The guard of the shape looks for the sign. The format writes a colour as six letters alone, and four places held some: the table of 14 named colours, white twice as a ground, the 12 colours of the plain theme given to a file that brings none, and an accent used twice for a chart.
  All are handed in. The last one was found by the test, not by reading.
- A key of a table can be a name of the page (`window`, a transition of the format): written with its quotes.

### How it was proved

- **Statements printed by one printer**: of what moved, 175 are the very same; 44 differ only by what is handed in or by a name the printer writes anew; two lines (the pause, the table of sentences) stay in the old file.
- **Files taken apart.** The repository's 20 presentation files do not reach the rare lines: faults laid there were not seen. So their shapes, tables, charts and movements were taken out one by one, each put alone on a slide of a small file, and changed by the dice.
  Lay a fault in a rare line first, and see whether the files you have find it.
- **Kept questions chosen by breaking**, as in the moves before. What is worked out once, as a reader is made, is seen broken only when the reader is made anew for that break.
- A date in a chart is `Date.UTC(1970, 0, 1) + n` now: 5.7 million numbers, also negative, very large, missing and no number, give the same day or the same text.

### Which old checks need what

- **None turned red.** Each check that loads one of the two old files by itself loads its made script before it since step 32, and the readers stand in those.
- **Right, and holding less, until each read every `brand-*.ts` of `packages/ground-reading/src/` with the old file** (the reviewer's four lines, in this pull request): `tests/test_canvas.py` line 40 (a function of the canvas written a second time, the ribbon's drawings),
  `tests/test_doors.py` line 52 (scripts searched for in place of the rule), `tests/test_theme.py` line 190 (rules that are gone), `tests/test_brand.py` line 101 (a shape read by its name). They ask the folder, not a list of names, so a file cut in two later is still read.
- **A made script is no place for a pattern that wants one line.** `tests/test_brand.py` reads the made script already, and is blind all the same: it looks for two words on one line, and the bridge writes them on two.

### Found on the way

- **A chart whose point has a very large number makes the page stand still**, before this move too: with a point numbered 99,999,999 every row up to it is walked, about half a minute. Nothing of it was mended here. A cell of a table said to be as wide or as high does nothing of the kind.

### The time it took

About three hours in this session, 1 January 2027, by its clock. The draft was made and compared while the plan waited for its word, so both rows stood, carried, half an hour after it. The rest was the proof: small files for the rare lines, the kept questions, two rounds of the 176 old programs of 23 minutes each, and the checks that hold less.
What would have been quicker: to look for the faults the repository's own files do not find before the long comparison, not after it.
