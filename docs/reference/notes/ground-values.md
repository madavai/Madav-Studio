# Notes from "The cleaners" (step 58)

For whoever moves the next cleaner: rows 5 and 7 of this step (its second pull request), and steps 59 to 61. Only what is new beside the notes of the moves before it; `ground-sheet.md` is read first.

## Move 1 of 4 (step 58), its first pull request: rows 10, 6, 8 and 9

### What moved, and what stays

| Row | Moved | Stays in the old folder, and why | Goes with |
|---|---|---|---|
| **10**, the cleaners of a table | The file itself, out of `ground-sheet`, not a line changed (`cellsCleaners`) | Nothing. Holding stays with the sheet for good: the two ask each other, 45 names one way and 11 back | |
| **6**, `board.js`, a board cleaned, its cards moved | By hand, whole (`boardCards`) | The lines that make both sets of rules, say the foot's words and hang the fifteen names | Step 85, which draws the board |
| **8**, `callouts.js`, what is kept of a note | By hand (`notesKept`) | `name`: one line that asks the canvas how a point is named, handed in as it is; where a note stands, and its drawing | Step 82 |
| **9**, `canvas/tabletools.js`, a chart's description | By hand, whole (`chartCleaner`) | Nothing of the row but the line that makes it | |
| **1 to 4**, the two files of the web address | Nothing | They run on a server, which takes the file as it lies | Step 148 |

### Where each stands

- Row 10 stays in `cells-table-rules.js`, row 6 joined `board-foot-words-three.js`, row 9 `canvas-model-rounding.js`. Row 8 has a made script of its own inside the tag `shell-callouts`: that tag is read before the canvas, and a downloaded dashboard has it only where a chart holds a note.
  One name that begins with `cut`, no script file, no thin line, 2 KB more before the first screen.
- **The mark of the rules is taken over the text with its notes.** The builder writes the path of each source file as a note, so a file that only changes its folder changes the mark. `ground-values` is brought in before `ground-figures` in `cells-table-rules.ts`: so the order of the pieces is `main`'s, and that one note is all that differs.

### The refusals of the program

"is no script of the old page" (rows 1 to 4 and 10), "the file changed after these lines were read" (row 9), "LIM is no function" (row 8). Row 6 was not refused. All four went by hand: the cut, `node tools/bridge.mjs --write`, and the rows of `where-every-file-goes.md`.

### What the next one has to know

- **A cleaner in a closed function of its own** (`boardCards()`), also where nothing is handed in: a bare `clean`, `text` or `row` at the top of a file gives names in other made scripts another spelling.
- **`ask.DAY0`**: `test/values-alone.test.ts` here lets `new Date(ask.DAY0 + days * 864e5)` pass beside `new Date(DAY0 + …)`, and nothing wider; a test holds 21 near misses. The copies in the other parts do not.
- **Only what a check loads can be asked while the canvas is read.** `canvas-model-rounding.js` was asked by thin lines alone until now, so a check that loaded the canvas without it was right as long as nothing was rounded.
  Row 9 takes its two rules while the canvas is read, so every such check is red at once, and none is silent. Since this step every check that loads the canvas has both made scripts before it, so a later piece of the canvas that joins one of the two needs no line.
- **A cleaner is not always done after one turn where it cuts after it trims**: a name cut at 24 letters can end in a blank, which the next turn takes off. It is so in the old lines and was left.
- **For steps 59 to 61**: twelve rows name a file `*.for-ground-values.js` that was never made. What is left of each old file is that file; take the row's lines as they stand today.

### How it was proved

- Types off, each statement printed by one printer: 43 of 43 are the very same.
- 2,160,000 made-up questions, half of them with all that is handed in frozen: none differs. A fault laid into each piece first was found.
- **426 kept questions, each there because one break is seen by it**: 2,450 breaks, one place at a time, run against the tests as they are written. 2,390 are seen; the 60 others were read one by one and change no answer. The one loop that would never end was left out. Each of the 31 functions emptied once turns the tests red.
- The same tests pass on the old lines, laid into a copy of the part: so what the tests say is what the old Studio said, also where a hand wrote it.
