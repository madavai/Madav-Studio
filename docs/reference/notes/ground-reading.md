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
