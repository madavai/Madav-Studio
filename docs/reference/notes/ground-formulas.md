# Notes from "Formulas" (step 44)

For whoever moves the next part of the ground, and steps 45 and 46 of this one. Only what is new beside the notes of the moves before it; `docs/reference/notes/ground-counting.md` is read first.

## What moved, and what stays

None of the seven rows is the engine (`formula.js`): they are pieces round it, and each asks the engine for what it needs.

| Row | Moved | Stays in the old folder, and why | Goes with |
|---|---|---|---|
| **1**, `editor/tabletools.js`, a formula typed, said | By hand, in part: a cell's words as the field shows them, what is typed put into the cell, the line under the field (`formulaTyped`) | `tbFmSet`, `tbFc`, `tbInOne` and the drawing of `tbFmBar`: they need the live state `E`, the page's elements and one step of Undo | Steps 75 to 78, `editor/tabletools.js` |
| **2**, `fcard.js`, headings and values | By hand: `fsWhole` to `fsBox`, `fsGive`, `fsLines` (`cardHeadings`) | `fsSet`: it shuts the card's list, takes the table's next press back and puts the focus | Steps 75 to 78, `fcard.js` |
| **3**, `fcard.js`, first rows tried | By hand, whole, with `told1` one place further down, which only `fsTitle` asks (`cardFirstRows`) | Nothing | |
| **4**, `living.js` | By hand, whole (`livingFigures`) | Nothing. `count` and `write` stay as the two lines that ask `PORTAL.homeplan` | |
| **5**, `sheetface.js` | By hand, whole (`columnWorks`, `digits`) | Nothing | |
| **6**, `sources.js`, a workbook's formulas | By hand, whole: 13 functions (`workbookFormulas`) | Nothing | |
| **7**, `unsaved.js` | By hand, whole (`typed`, `typedChanges`) | Nothing. `since` asks the clock and was never of the row | |

## The refusals, and what answered each

- **"the file changed after these lines were read"** (2, 3, 5, 6): today's lines are found by what they do. `sources.js` stood 330 lines higher than the list says, for step 39 had cut it.
- **"it uses AT, MANY, P"**, **"it uses FIG, G, LIM, isObj"** (4, 7): one function makes the set and is handed the rest by name.
- **Row 1 is cut without a word**, and could not have been carried: it makes page elements. The program looks at names, not at what a line does. Read the stretch before you trust its yes.
- **The engine is handed over as a question that gives its functions by name** (`formula: function () { var F = PORTAL.formula; return F ? { come: F.come, … } : null; }`), asked where the old line said `var F = PORTAL.formula`.
  So the moment is the same, a function that is missing is still missing, no line has a call more a cell, and the bridge's list grew by the six new names and nothing else.
- **What the card holds in hand (`FC`) is handed over as the object it is.** It is made once a card and never replaced, so both sides write into the one.

## Two faults of this move, and what found them

- **A set made by a line of the script is not there yet when the screen is painted.** The parts of the editing screen are one function, and it paints before it reaches `tabletools.js`. The old functions were there from its first line; `var TB_SAID = …` was not.
  `check-twotabs` and `check-direct` found it. The set is made when it is first asked for (`tbFmSaid`). Whoever cuts a piece out of `editor/`, `canvas/` or `shell/` does the same, or shows that nothing asks earlier.
- **A name handed on without a bracket.** `digits` was looked for as `digits(`, and `sheetface.js` also hands it on by itself. `check-late` and `check-ownwords` found it.
  The way that finds all of them at once stands in `docs/reference/notes/ground-words.md` (`tsc --checkJs`, beside `main`'s). It takes ten seconds: run it right after the cut, before any check.

## What the next one has to know

- **A piece can join a made script that its old file already asks for.** Row 6 stands in `sources-columns-changes-headings.js` beside step 39's rules, brought in from both parts by one carried file.
  So the 29 checks that load `sources.js` alone needed no second line, and the page is 2 KB less. The program does not know this way: it names the row as "cut out first", and its row in the list is written by hand.
- **A script that every downloaded file gets (`handed`) holds one file.** So `living.js` could not take its piece into its own tag: `living-figures-read-worked.js` has a tag of its own, and the page has 118 script files.
- **An old check counts `F.come(` in the text.** TypeScript's `F.come!(` is not found by it. Write the type so that the sign is not needed.
- **`sources.js` was not strict.** The piece writes into what it made itself, and into the reader's own notes (`notes.tg`), which nobody freezes. The other five files were strict.
- **The engine's own move (step 45 or 46)** can take the questions away one by one: the names each piece asks stand in its `…Ask` type, and nowhere else.

## How it was proved

- **Statement by statement**: types were put into the old lines by a program (rows 2, 3, 6) or by hand. Both sides printed by the builder, the names given back: what differs is what is handed in, and nothing else.
- **By questions**: the old lines were run as they stand on `main`, handed the same stand-ins as the new ones. 60,000 made-up questions, no answer differs.
- **The tests' questions were chosen by breaking one place at a time.** A made-up card reached half the lines only. Sentences shaped as the real cards are (Look up, Add up where) reached the rest: look at what stays unseen before trusting a number of questions.
