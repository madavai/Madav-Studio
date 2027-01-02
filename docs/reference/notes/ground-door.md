# Notes from "One door for every action" (step 63)

For step 64 (`endless.js`, the second move of this part), step 74 (the rest of `icons.js`) and step 145 (the rest of `shell/shared.js`). Only what is new beside the notes of the moves before it; `ground-keeping.md` and `ground-access.md` are read first.

## What moved, and what stays

| Row | Moved, by hand | Stays in the old folder, and why | Goes with |
|---|---|---|---|
| **1**, `icons.js`, unpacking | Whole (`gunzip`, `unzip`): gzip to bytes and to text, and the five tables | Nothing of the row. One line takes the two functions as values | |
| **2**, `shell/shared.js`, the trail of changes | In part (`trailLines`): what counts as a line, the mark of a line (`known`), what the opening app keeps (`kept`), the lines of two tabs (`clean`), what is left when one is cleared (`without`) | `trails`, `TR_KEY`, `TR_MAX`, the small store, the way of two tabs: the whole shell reads them, or they run as the script loads. `wrote` with its three rules: below | Step 145 |

- **The three rules of `wrote` stay for what they would cost a person's machine**: each nudge of a slide asks `wrote` once, and so does its Undo. A nudge counts 29,773 calls and its Undo 28,388.
  The 160 letters, the one line a minute and the new line's form would each be one call more, at every nudge. When `wrote` itself moves, they go along and cost nothing.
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
- **In a downloaded presentation the small copies in the list of slides sometimes lack their icons**, by chance, on `main` too: 5 of 6 openings of `main`'s own file, 0 of 6 of the same file with 1,745 letters of a note more. The slide itself has them each time.
  They are drawn while the block of icons is still on its way, and nobody draws them again. **So two builds are compared without them**, or chance says that they differ.

## How it was proved

- **The trail**: the page's own lines, as they stood and as they stand, in a box that writes down all they ask, in its order, and which lines are one and the same object: 60,000 made-up stories, none differs; 1,500 stay as a test.
- **Unpacking**: 15,000 packed texts, two thirds of them broken, none differs; 600 stay. Bytes that break off are read through a stand-in that counts how often it is asked past the end.
- 55 faults laid in, 55 seen: each of the 13 functions emptied once, 27 in the moved lines, 15 in the lines that stay. **A break that never ends holds the machine long after the test was stopped**, for `node --test` starts each file in a program of its own: start the file by itself, with a limit that kills.
- **A story is handed to both, so neither may write into it**: the first 1,500 "differed" because the lines of a story had got their marks in the first telling.
- To make the presentation with the block packed, the browser's reader has to be slow: on the home the icons are read within a second.
