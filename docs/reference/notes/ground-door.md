# Notes from "One door for every action" (step 63)

For step 64 (`endless.js`, the second move of this part), step 74 (the rest of `icons.js`) and step 145 (the rest of `shell/shared.js`). Only what is new beside the notes of the moves before it; `ground-keeping.md` and `ground-access.md` are read first.

## What moved, and what stays

| Row | Moved, by hand | Stays in the old folder, and why | Goes with |
|---|---|---|---|
| **1**, `icons.js`, unpacking | Whole (`gunzip`, `unzip`): gzip to bytes and to text, and the five tables | Nothing of the row. One line takes the two functions as values | |
| **2**, `shell/shared.js`, the trail of changes | In part (`trailLines`): what counts as a line, the mark of a line (`known`), what the opening app keeps (`kept`), the lines of two tabs (`clean`), what is left when one is cleared (`without`) | `trails`, `TR_KEY`, `TR_MAX`, the small store, the way of two tabs: the whole shell reads them, or they run as the script loads. `wrote` with its three rules: below | Step 145 |

- **`wrote` stays whole, with its three rules inside it**: it is the page's own act from its first line to its last (the address, the clock, who signed in, the small store, the sending), and goes whole with step 145.
  Taken out now, the same seven lines would be cut twice, and a nudge and its Undo would each count one call more (29,774 and 28,389) where no move makes them heavier. No time can be measured for that call.
- Row 1 has a made script of its own, `icons-unpacking.js`, in the tag `shell-icons` right before `icons.js`. Row 2 stands in `shell-keeping-rules.js`, beside the pieces of `ground-keeping` and `ground-access`.
- No script file, no thin line, one name that begins with `cut` (`cutIconsUnpacking`). 1.7 KB more before the first screen and in a downloaded presentation, nearly all of it the bridge's own code in the new script. A downloaded dashboard is the same.

## The refusals of the program

- Both rows: "the file changed after these lines were read", until the lines are said.
- Row 1 with its lines: "1 to do", nothing refused. It would hand both names on by thin lines, and `PORTAL.icons.gunzip` would be the thin line and not the piece. So it was cut by hand.
- Row 2 with its lines: three values that others read or set, a function handed on as a value, and two lines that run as the script loads. Right, each of them.
- **A new made script is carried in two runs** (step 302): a stand-in of two lines that hangs the name, its row in the one list, `python3 -m engine.scripts --write`, `node tools/bridge.mjs --write` **without the carried file**; then the carried file, the stand-in deleted, and `--write` again.
  With both there at once it refuses: the name "is still offered by an old script".

## What the next one has to know

- **`icons.js` asks for `gunzip` as it loads**, to hang it. Whatever carries `icons.js` has to carry the made script, before it. The same tag does both.
- **A downloaded presentation may hold the block packed.** While the icons are not read yet the block goes into the file whole (`shell/views.js`), and then the file unpacks it itself. So unpacking is not the app's alone.
- **`DecompressionStream`, `Response`, `Blob`, `TextDecoder` and `atob` are named in the piece**, not handed in: they take bytes and give bytes. `ground-reading` does the same.
- **`trId` is a value now, no declared function.** Nobody asks for it before its line: `trails[0]` would stop first.
- Strict changes nothing in either piece. `known` writes into the line it is given, and no line is ever frozen: each comes from `wrote`, from the small store, from another tab or from an answer.
- **Two more copies of unpacking** lie in `shell/example.js` and in `packages/ground-reading`. Making them one is stage 8.

## Two old faults, carried or seen, none mended

- **`gunzip` reads on for ever where the bytes break off**: past the end it reads noughts, and noughts are an empty block that is not the last. Only a browser without `DecompressionStream` and with a broken block meets it; the page then stands still. A test ends such a reading from outside, in the old lines and the new.
- **In a downloaded presentation the small copies in the list of slides are empty as the file opens, by chance, on `main` too**: in 26 of 80 openings of `main`'s file and 20 of 80 of this one's.
  Nobody sees it: the list is hidden while the show runs, and in 40 of 40 openings the copies were whole once the list showed (Escape). Most likely what step 332 describes. **So two builds are compared without them, or with the list showing.**

## How it was proved

- **The trail**: the page's own lines, as they stood and as they stand, in a box that writes down all they ask, in its order, and which lines are one and the same object: 60,000 made-up stories, none differs; 1,500 stay as a test.
- **Unpacking**: 15,000 packed texts, two thirds of them broken, none differs; 600 stay. Bytes that break off are read through a stand-in that counts how often it is asked past the end.
- 55 faults laid in, 55 seen: each of the 13 functions emptied once, 27 in the moved lines, 15 in the lines that stay. **A break that never ends holds the machine long after the test was stopped**, for `node --test` starts each file in a program of its own: start the file by itself, with a limit that kills.
- **A story is handed to both, so neither may write into it**: the first 1,500 "differed" because the lines of a story had got their marks in the first telling.
- To make the presentation with the block packed, the browser's reader has to be slow: on the home the icons are read within a second.

## Which old checks need what

Nine files have their lines since this pull request, in ten places. The reviewer decided each, with the fault laid in.

- **Who loads `icons.js` needs `icons-unpacking.js` before it**: `check-canvas.mjs` line 17, from which 16 more programs take their loader, and `check-deckfile.mjs` line 273. All are red as they load.
  `check-cells.mjs` starts the first of them for its tables, and is red after a minute and not at once: a try that was cut off at 25 seconds passed it over.
- `test_icons.py` line 62 holds what stands in the tag `shell-icons`.
- **Seven were right and would have held less**: `test_icons` 67, `test_away` 62, `test_inplace` 34, `test_rails` 98, `test_core_engine` 104, `check-ownforms` 109 forbid or count something in `icons.js`; `check-offline` 47 forbids a writing in `shared.js`.
  The first six read the made script, for there the types are off and the quotes are of one kind.
- **For row 2 nothing else is needed**: what the shell must not hold is asked of `moved.left()`, which reads every file the made script names.
- A fault laid into a copy in which a round of checks is running spoils the round. Lay it into a copy of its own.

## The time it took

2 January 2027, by its clock. An hour and a half in one session. The cut stood in a copy, measured, before the plan was sent, and the part with its tests and both cuts was pushed a quarter of an hour after the start. The proof in a browser took a quarter of an hour.
The rest was the rounds of the old programs, and `main` taken in twice. **What cost the most was too much at once**: a round on each build, a search of the checks and a loop that never ended stood side by side on four cores, and each took three times as long.
