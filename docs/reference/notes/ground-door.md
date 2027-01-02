# Notes from "One door for every action" (steps 63 and 64)

For step 74 (the rest of `icons.js`), step 145 (the rest of `shell/shared.js`) and step 97 (`endless.js`, which stayed whole: the last chapter). Only what is new beside the notes of the moves before it; `ground-keeping.md` and `ground-access.md` are read first.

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

## Move 2 of 2 (step 64): `endless.js` stays whole

Nothing moved, and nothing was built. For whoever takes `endless.js` one day. The lines are those of 2 January 2027.

### What the file is, read whole

- 115 lines, 87 of them with code. 38 name the page, an element or a running animation; 8 more only what the watcher remembers. The rest is mostly what holds those together: a function's first line, a bracket, a list gone through.
- It finds what moves without an end, measures how far it goes, asks the browser to tell when its place is in view, and pauses it or lets it go on. That is the page from its first line to its last.
- **As it loads it changes the browser's own `attachShadow`** (lines 112-113), so that it hears every root from its making. `rowfit.js` changes the same one later (lines 147-151), round this one: a new root is heard here first, then watched there. No other script changes it; `away.js` only listens to the page.
- **Seven scripts ask it by name**: `canvas/moving.js`, `editor/blocks.js`, `editor/stepgal.js`, `figart.js`, `figs.js`, `present/mode.js`, `views/home.js`. The page of the bridge says 8, for it counts `workspace.js` too, which walks over every name. Both are right.

### The 15 rules without a page, and why none leaves alone

| Line | The rule | What the same line asks |
|---|---|---|
| **30** | A frame that scrolls is no frame (`auto`, `scroll`) | The element's computed style |
| **31** | What hides what leaves it is a frame | Two more fields of that style, beside what line 30 read |
| **37** | Which properties carry a thing | Nothing: a pattern, which line 40 alone uses |
| **40** | Whether an animation carries its thing at all | Its timing, its frames and its clock |
| **41-42** | A round is read at 17 moments | It sets the animation's clock to each |
| **43** | The smallest and the largest of each edge | The element's box |
| **45** | A quarter more than that | It puts the clock back |
| **48** | Inside the window, with room round it | The box, whether it is drawn, the window's size |
| **51** | What a watcher is known by | The watchers there are; the browser is handed the same text |
| **61** | Room in steps of 50, 5,000 at most | The thing's frame, and what is remembered of it |
| **63** | The room of a watcher only grows: the wider of the two | The browser watches the frame anew |
| **69** | What is idle or finished is let go | The animation's state |
| **79** | What is idle is let go, as in line 69 | Whether its thing is still on the page |
| **85** | Only what never ends counts (`iterations === Infinity`) | The animation's timing and its thing |
| **104** | The clock adds only while in view | The time of the frame, and of the one before |

- Each is a short expression or two. Taken out, its line stays, asks the page or the watcher's own memory as before, and asks for its rule as well. Line 37 alone would leave the old file.
- **Fourteen of the file's 17 functions name no word the part's test refuses**, and most are the page all the same. It refuses `later`, `hear` and `loop` alone, and lines 23 and 110: it does not know `getBoundingClientRect`, `getComputedStyle`, `IntersectionObserver`, `getAnimations`, `pause`, `play` or `attachShadow`, and sees no page behind `G` and `D`, the file's short names for the window and the document. Its yes is no proof here.

### Two trials, built in copies outside the project

| | `main` | A: the rules alone, in a made script of their own | B: the whole file under its own name, the page handed in |
|---|---|---|---|
| **Script files of the page** (120 at most) | 119 | **120** | 119 |
| **Before the first screen** | 6,358.52 KB | 6,360.64 KB | 6,360.40 KB |
| **A downloaded dashboard** | 3,494,997 bytes | 2,055 more | 1,909 more |
| **A downloaded presentation** | 6,120,042 bytes | 2,125 more | 1,917 more |
| **Calls of this script in one frame of `loop`** | 8 | 9 | 10 |
| **In one `sees`; with a reach** | 5; 5 | 5; 7 | 6; 6 |
| **As one endless animation begins** | 148 | 249 | 161 |
| **One nudge of a slide; its Undo** | 29,773; 28,388 | the same | the same |
| **`check-endless.mjs`** | all passed (37) | stops as it loads | all passed (37) |

- **A needs a tag of its own**, for the tag `shell-endless` is handed to every downloaded file and may hold one file. It also leaves `test_endless.py` line 31 green and holding less. `check-endless.mjs` lines 19 and 60 would need the made script first.
  A took the rules out of 12 lines: 63, 79 and 85, and the 17 moments of line 41, stayed where they are, so its figures are the least it would cost.
- **B works, and was turned down.** The ground's half passes its test only because the test does not know the words above, and the page's half (eleven questions and the lines that run at load) would stand in the bridge, which holds no function of the Studio. It would be the first script of the page and of every downloaded file. Its calls are not the reason: handed the window and the document themselves, and not eleven questions, it costs none more (counted by the reviewer: 8; 5; 5).
- **The program does not warn of B.** `--dry` says "0 refused, 1 to do", and `bridge.mjs --check` accepts a carried file that names the page.
  Only three tests of the bridge turn red, for they run each made script where there is no page ("window is not defined"): `apps/bridge/test/strict.test.ts` lines 26 and 37, `what-a-browser-needs.test.ts` line 30.
- **A third way, tried by the reviewer, is refused**: the rules joined to a made script every file carries already (`figs-dates-clock.js`), so with no script file more. `bridge.mjs --check` says that it "stands after endless.js in a downloaded file" and "has to stand before", and no script file stands before `endless.js`.
- Not tried on either: the other old programs, and the cases of movement beside `main`'s in a browser. Whoever builds one does both first.

### Why it stays, and with what it goes

- **No row stays for the checks alone** (decision 82), and this one does not: the file's own old check passes B as it stands. It stays because what would leave is fifteen short rules that cost calls, or the page itself under other names, and a part of the ground names no page.
- **It goes with step 97**, which takes `rowfit.js`, the other script that changes `attachShadow`, and `away.js`, which hears the whole page too. Then the order of the two can be held in one place, and the file moves once, as it is.
- **Its home is the owner's question, asked before step 69**, the first step that moves a script which asks for it (`views/home.js`, lines 28-105, with line 88). Decision 47 says `ground-door`.

| Home | For | Against |
|---|---|---|
| **The screen's tools**, `packages/tool-screen` | A tool may name the page. `rowfit.js` and `away.js` go there | None of the seven that ask may use it there (`tools/check-tiers.mjs`): four become things (`figs.js`, `figart.js`, `editor/blocks.js`, lines 28-105 of `views/home.js`), three another tool, `tool-steps` (`canvas/moving.js`, `editor/stepgal.js`, lines 306-496 of `present/mode.js`). The watcher is handed to each |
| **The ground's door**, `packages/ground-door` | All who ask may use the ground directly | A part of the ground names no page: it would be trial B |

### The time it took

2 January 2027, by its clock. Seven minutes from the start to the plan, with both trials built and measured in them; the downloaded files, these notes and the checks came after the coordinator's answer.
**What was quick: to build both ways in copies and count, before saying that neither is worth it.** Reading alone had not shown that B works, nor that a nudge costs the same.
