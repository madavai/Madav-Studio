# How the move goes

Like moving house, one room at a time, while still living in it.

## The six steps

| Step | What happens | Done when |
|---|---|---|
| **1. Bring it over** | The Studio that exists is laid into Madav-Studio unchanged, in one folder of its own. | The same app runs there, and every check passes there. |
| **2. Know every file** | Every file has its place. Prepared by the whole reading. | The list is brought up to date on the day of the copy. |
| **3. Open the knots** | The five joined scripts get doors: each piece says what it uses. The lists that name every file become one. A thing says its own kind. | A piece can be taken out without the rest falling. |
| **4. Cut and move, from the bottom up** | The ground first, then things, layouts, tools, processes, the shell last. Pieces are cut out, then files move and become TypeScript. The guard is switched on as each part lands. | The old folder holds nothing of that part any more. |
| **5. Make one what is written twice** | The table, the filter, the living blocks, the reader of a downloaded file, the cleaners, and six smaller doubles. | Each has one home. |
| **6. The last steps** | The page builder and the checks become TypeScript. The bridge is taken away. | One language. The old folder is empty. |

## How one part moves

| Step | What happens |
|---|---|
| **1. Its files and pieces are named** | By the list of the reading. Nothing is guessed. |
| **2. A piece is cut out first** | A stretch that belongs to this part becomes a file of its own, still in the old folder. What it does is not changed. The checks pass. |
| **3. The files move and get types** | Into the part's folder, as TypeScript. |
| **4. The bridge holds** | The part still answers under the old shared name until everything that calls it has moved too. How: "How a part is put on the bridge", below. |
| **5. The checks decide** | The old Studio's checks run. A failing check stops the step. |
| **6. Its page is written** | The part's own rules, from the old rules of its area. |

## How a part is put on the bridge

The old scripts hang what they offer on one shared name of the page, and ask each other through it. A moved part never reads or writes that name: the bridge (`apps/bridge`) does it for the part.
Row 4 above, for the step that moves an old script, for example `old-studio/templates/exact.js`:

| What the step does | Where |
|---|---|
| **1. It looks up what the script offers and who asks** | `docs/reference/what-goes-through-the-bridge.md`; every file named in `apps/bridge/src/names.json`. |
| **2. The part offers the same through its front door** | `packages/<part>/src/index.ts`. Nothing there names the shared name. |
| **3. The old script is taken away** | `old-studio/templates/exact.js` is deleted. Its row in the one list of scripts stays as it is, and so does the old page: the file has the same name again after row 5. |
| **4. It says what the old names are now** | `apps/bridge/src/carried/exact.ts`: `export const names = { exact }`, each old name written out and brought in from the part by its name. A name under another, in quotes: `"shell.lang": lang`. The part is added to `apps/bridge/package.json`. |
| **5. The list is written anew and the bridge is built** | `node tools/bridge.mjs --write`. It makes `old-studio/templates/exact.js` again, now as a made script that hangs the part's functions on the shared name. It is committed, and never changed by hand. |
| **6. The old page is built and the checks decide** | `python3 -m engine build` in `old-studio/`, then the checks of the part. |

- The made script stands where the old one stood, under its old file name. So the old page takes it in at the same place, before the scripts that ask for it, a downloaded file carries it as before, and an old check that reads the file by its name still finds it.
- The build refuses, with a sentence that names the name: a name that is not on the list (nothing new is written against the bridge); a name an old script still asks for that no moved part offers, and who asks;
  a name an old script still offers; a name the part does not bring.
- A name that has moved keeps on the list who asks for it. A name under another (`shell.lang`, `history.moved`) is hung as long as it is asked for by name, or the name it hangs under is: the reader does not see every way through a home.
- A name the old script hung only where its home stood (`if (PORTAL.history) PORTAL.history.moved = …`) is marked so on the list, read from the old script. The bridge hangs it the same way: where the home is absent, as in a downloaded file that takes the script without the home, it is silently absent.
  Only the home is carried over from the old condition; anything else the old script asked there (a setting, the kind of page) the moving step keeps in the part or says in its pull request. A name hung without that condition fails loudly where its home is missing.
- What the home already holds under a name is written over, as the old script did: a home often keeps the place (`moved: null` in `history.js`) or a working default (`seam.folder` in `bringin.js`) until the other script comes.
- **A script kept in parts** (`shell/`, `canvas/`, `editor/`, `present/`, `views/lib/widgets/`) is one script: its pieces share one function. A piece is carried only after it is cut free:
  it becomes a file of its own, its row in the one list goes from the joined script to a script of its own, and that script gets its tag in `shell.html` ("The one list of scripts", below; row 2 of "How one part moves"). So `shell.lang`, which `shell/speak.js` hangs, is cut free before it is carried.
  A piece that is deleted and still named in the one list stops `node tools/bridge.mjs --write`, and the build of the old page, with a sentence that says so.
- **A made script is strict**, as the old scripts are: a write to what may not be written (a figure the ledger has frozen, a text taken for a description) stops with an error, and is never passed over without a word.
  `"use strict"` stands first inside the made script's own function, so nothing beside it on the page becomes strict. `apps/bridge/test/strict.test.ts` is red for a made script that is not. Six old scripts were not strict before they moved (`docs/reference/notes/the-bridge.md`): whoever moves another of that kind looks for what strict changes.
- **A made script is written in the older words**, so that the old page builder shortens it: no arrow, no text with places in it, no `const` or `let`. `tools/bridge.mjs` writes them so by itself (`tools/bridge-older.mjs`); the part's own source is written as ever.
  Where it cannot do that without a risk, `--write` says which script stays long and why, and `apps/bridge/test/shortened.test.ts` is red until it can be shortened or stands on that check's short list with its reason. What to look for: `docs/reference/notes/the-bridge.md`.
- **A made script goes wherever a script goes that asks for it.** `node tools/bridge.mjs --check` reads which scripts a downloaded file carries, and is red, with both names, where one that asks for a made script is carried and the made script is not, or stands after it. There are two such files:
  a dashboard's (`handed`, `asked` and `viewer` in `old-studio/engine/scripts.json`) and one of the page's own scripts (`data-part` on their tags in `shell.html`).
  What stands between `/*app<*/` and `/*>app*/` is in neither, so a script that asks only there does not ask in a file, and its made script is rightly left out (`datarules.js`, `filterways.js`). No exception is written down anywhere.
  "After" is red for a name that begins with `cut`, and for any other name where both are carried the same way: a name of the old Studio may be asked for once the file runs, as `blocks.js` asks for `exact`.
- **Two moves that met**: each side's list knows only what its own move took along. Take one side's list, then `node tools/bridge.mjs --write --with <the other side's names.json>`: what either knows is kept. Without it `--write` and `--check` are red for each carried name the list does not know as moved.
- A name no old script asks for any more stays on the list, marked so, and is no longer hung. The build says that it can go from the carried file. A carried file with no name left is deleted, and its made script goes with it.
- `node tools/bridge.mjs --check` holds all of it, and the gate runs it: the list is what the old scripts say today, and every made script is what its carried file builds today.
  Who changes an old script so that a name or who asks for it changes writes the list anew, with `--write`.
- What the reader of the names cannot see: a name asked for from outside `old-studio/templates/` (the old checks, the old page builder), and a name put together while the page runs.
  A script that walks over the whole shared name is counted as asking for every name at the first level; the list names it.

### The one list of scripts

`old-studio/engine/scripts.json` names every script of the old page once, in a row of its own: where the file is, which script of the page or which joined script it is a part of and at which place, and whether a downloaded file carries it.
It is the only one kept by hand. What each field means stands at its top. `old-studio/engine/scripts.py` makes the others from it:

| Made from the one list | What it holds |
|---|---|
| The five `parts.txt` in `old-studio/templates/` | The parts of the joined scripts, in their order. No program of the build reads them: they stay for the older checks that open them, and go when the page builder is written again. |
| The scripts' lines in `old-studio/templates/shell.html` | The files of each script of the page, and the files of `viewer-src`, the text a downloaded file takes. |
| `PARTS`, `SCRIPTS`, `ASKED` and `REFUSED` in `old-studio/engine/build/slice.py` | What a downloaded file carries, and what never goes into one. |

- **A file that moves or gets another name inside `old-studio/templates/`**: move it, change its path in its one row, then `python3 -m engine.scripts --write` in `old-studio/`. Every list above follows. Never change a made list by hand.
- **A file that is carried into a part and comes back as a made script** ("How a part is put on the bridge") keeps its name, so its row does not change.
- **A new script of the page**: its row in the one list, and its tag with one line in `shell.html` by hand. **A new part of a joined script**: its row alone.
- **What does not agree is said**: `python3 -m engine.scripts --check` names a script in no list, a row with no file, a made list somebody changed by hand, and a file that is carried and refused at once.
  The build of the old page says the same and stops, so the gate holds it. `node --test tools/script-list.test.mjs` proves it on copies.
- **Still named by hand elsewhere**: the list says what, each with its reason, under `byHand`. A moving step reads those four lines.

### A door

The files of a joined script share one function, so a name one file declares is seen by every other without a word. A door says it: a note at the very top of a file,
with what the file offers to the other files of its script and what it uses from them. Nothing of the script changes, and the built page leaves notes out, so it stays the same byte for byte.

```
/* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
offers: dashCtx, dashTake
uses head.js: E, HANDT (set), P
uses screen.js: say
*/
```

| Line | What it says |
|---|---|
| `offers:` | The names this file declares and another file of the script uses. "nothing" where there is none. |
| `uses <file>:` | The names of that file this one uses, also where that file has no door yet. "(set)": this file also gives the name another value. |
| `set by <file>:` | In the door of the file that declares the name: another file gives it another value. One name a line, and the reason by hand after "Why:". |

- **It is held.** `python3 -m engine.doors` in `old-studio/` reads every file as a program does, by the functions a name stands in, and is red with a sentence that names the file and the name:
  a name used and not listed; a name used that the other file's door does not offer, whoever uses it; a name listed and no longer used or offered; a name declared by two files; a name that no file declares and that is not the browser's own (`BROWSER` in `engine/doors.py`: a script that asks the browser for something new adds it there).
  The build of the old page says the same and stops, so the gate holds it. `node --test tools/doors.test.mjs` proves it on copies.
- **A file with no door yet** is counted by name and fails nothing. Which files have a door stands in their rows of the one list (`door`, written by `--write`): one that is taken away, or cannot be read, is red with the file's name, and never becomes "no door yet" again.
- **What a step of doors does**: `python3 -m engine.doors --write editor/steps.js editor/panel.js` writes the doors of its files as the script is today.
  It reads what it wrote, gives every "set by" its reason, and names those in its pull request. Who changes a file that has a door writes it anew the same way, and the difference shows what now reaches where.
- **A name that is set by another file** cannot be handed over as it stands: whoever takes one of the two files out decides how it is kept. Nothing is rewritten to make a door neat.
- **A door holds the names a file declares. What lies on `E` is held by a made list.** The editing screen keeps its state on one object, `E`, which `head.js` offers as one name: 313 fields, 176 of them touched by more than one file, 61 put there by more than one (29 December 2026).
  `old-studio/engine/state-editor.txt` names each field, who puts it there and who reads it; "several" marks one with more than one owner, which is no fault. A file that is taken out is handed `E`, and reads there which fields it needs.
  - The check is red where a file reads a field no file puts, and where the list is not what the script gives: `python3 -m engine.doors --write` makes it anew, never by hand.
  - A field whose name is put together while the page runs, or `E` handed on whole, stands at the foot of the list as "not seen", with its file and line. There is none today. With one, a field nobody is seen to put is marked in the list and is no fault.
  - Another script with such an object gets its list by the field `state` in its row of `engine/scripts.json`.
  - One more such place in the editing screen, on neither list nor door: `SL.held`. `head.js` offers `SL` (how a dashboard's screen keeps) and asks for its `held` as it keeps; `dashtable.js` puts `held` there while a tile's own thing is in hand.
    Whoever takes out one of the two hands `held` over with `SL`.
- **The chart engine's files speak to each other through `PORTAL` too**, and their doors say it: `offers on PORTAL: beside` (what this file hangs there and another file of the script asks for) and `uses on PORTAL beside.js: beside`.
  - It is switched on by the field `through` in the script's row of `engine/scripts.json`, and is held as the other lines are. A second name is followed (`var P = PORTAL`, `var P = (window.PORTAL = window.PORTAL || {})`, `var P = a && PORTAL`), also from file to file (`LOOKS = PORTAL.cards` of `window.js`).
    A place where `PORTAL` is handed on whole is red, with its line. Not seen, and not said: `window["PORTAL"].x`, `"x" in PORTAL`, `w.PORTAL.x` after `var w = window`, `window.parent.PORTAL.x`.
  - The names are those of the bridge's list, and only what goes from file to file inside this script. "offers on PORTAL: nothing" does not say that nobody asks: what other scripts ask of a file stands in `what-goes-through-the-bridge.md`.
- **The chart engine has such an object too, `LIVE`** (which tab, step, view and engines show), made by `PORTAL.kpiLiveOf` in `model.js`: 29 fields, 19 of them touched by more than one file, 3 put there by more than one (29 December 2026).
  `old-studio/engine/state-views-lib-widgets.txt` names them. `model.js` reaches it in other functions through `PORTAL.kpiLiveOf()` and `PORTAL.kpiLive`: the field `stateBy` in the script's row names those two ways, and what is put and read by them is counted.
  Six places stand at the foot, with file and line: line 211 of `model.js` hands `LIVE` out, and `standing.js` puts field names together. Every field has a file that puts it. Other scripts reach it too: who, says the bridge's list under `kpiLive` and `kpiLiveOf`.
- **A "set by" says that a name is given another value, not that what lies in it is changed**: `layout[x] = d` or `EXPORT[id] = …` of another file stands in its door as a use alone.
- **One such name was known**: the sheet used `apartBy3`, which nobody declares. It is an old fault, mended after the move (step 293).
  With the sheet's third cut it left `cells.js` and `nobodyDeclares` in the one list, which is empty now; the moved code keeps the same error at the same moment (`packages/ground-sheet/src/cells-app-alone.ts`, lines 45 and 50).
  The check passes over what stands there, and is red for a line that is no longer true: the line goes out with the mend.
- **The show starts and ends in two files.** `start` in `show.js` fills what `stop` in `shapes.js` empties (`on`, `solo`, `soloL`, `DE`, `auto`, `bar`, `ctl`, `nav`), which is why so many names of `present.js` are "set by" another file: 41 names, in 60 lines.
  Whoever takes the first of its files out decides who keeps the running show. Five names stand in `show.js` and only `shapes.js` uses them (`armT`, `gLater`, `lock`, `playFrom`, `playT`).
- **A door does not say who writes a field of an offered thing.** In the show: `show` (by `pview.js`, `map.js`, `shapes.js`, `export.js`), `PG` (`paper.js`), `parts` (`pages.js`, `deck.js`), `built` (`shapes.js`), `ctl` (`show.js`) and `PAGES` (`export.js`).
  Also in the show: `stage` (written by `deck.js` and `pages.js`); `byStep`, which `shapes.js` declares, `mode.js` pushes an address into and `shapes.js` reads, real state shared by two files;
  the rows of the flow and of the show's list (`sec`, `soloL` of `deck.js`), changed in place by `export.js` and `show.js`; and `S` (`PORTAL.shell`, declared in `deck.js`), on which `paper.js`, `shapes.js` and `export.js` hang their own functions.
- **A door is no rule.** The page carries a mark of ten files that say what a formula answers (`RULED` in `engine/build/portal.py`; `formula.js` and `cells.js` are parts of the canvas), and a kept source is worked out anew when that mark changes.
  `portal.py` reads the eight without their door, so a door there changes neither the mark nor the page. A change below the door still does.
- **What the doors of the canvas do not say** (steps 25 and 26; whoever takes out one of these files reads it here):
  - `formula.js` and `cells.js` are closed functions of their own, so their doors name nothing. They reach the canvas through `PORTAL.formula`, `PORTAL.cells` and `PORTAL.canvas`.
    `tables.js` reads their rules as it loads, and hands `LIMITS`, `RUNS_ON` and a few cleaners back to both through `reads(...)`.
  - `guides.js` makes `PORTAL.canvas`; `grow.js`, `window.js`, `forms.js` and `ownforms.js`, read after it, hang their names on it.
  - Three more files use what others of the canvas hang on `PORTAL`, and no door shows it: `renderer.js` asks `PORTAL.canvas.own` (`lived`, `rooms`), which `ownforms.js` hangs, and goes on without a word when it is missing;
    `renderer.js` (`came`) and `tabletools.js` (`byCells`, `newly`) ask `PORTAL.formula`, and `tabletools.js` asks `PORTAL.cells`; `moving.js` asks `PORTAL.canvas.tcalc`. `formula.js` and `cells.js` ask each other the same way.
  - `objects.js` fills the list `PRESETS` of `model.js` with the names of the shapes as it loads. The name keeps its value, so no "set by" says it.
  - What a downloaded file leaves out begins in one file and ends in another: `guides.js` to the top of `window.js`, and the end of `window.js` to the top of `ownforms.js`. `grow.js` and `forms.js` lie in it whole.
- **A door adds lines at the top of its file.** The lines a plan's step or `where-every-file-goes.md` names are counted without the door.
- **The shell.** `shell/languages.js` is no part of the joined script: it is a script of its own (`shell-words`) that shares no name with the 20 files and hands its lists over by one call, `PORTAL.shell.lang.give` (`speak.js`). It has no door.
  Several files write into the same lists and tables without giving the name another value (`ROUTES`, `VIEWS`, `pagesData`, `slideList`, `decks`): a door shows who uses them, not who fills them. Whoever takes one of these files out looks for that by hand.
  What one file asks of another through `PORTAL.shell` is in no door of the shell either: its row in the one list has no `through`, as the chart engine's has.

### What a moving step has to know, beyond the bridge

- **The mark of the rules.** The old page builder marks the rules by the text of ten files (`old-studio/engine/build/portal.py`, `RULED`: `exact.js`, `exact.for-ground-counting.js`, `ingest-file-plain-values.js`, `ingest.js`, `formula.js`, `morefns.js`, `fillfns.js`, `cells.js`, `cells-table-rules.js`, `cells-app-alone.js`).
  With a made script in the place of one of them the mark (`PORTAL.RULES`) changes, and a kept source is worked out anew when it is opened. The step that moves one of the eight decides on it.
- **Asked by the walk alone.** Eight first-level names are asked for by no script but `workspace.js`, which walks over every name for its `keptRules`. They stay hung until it has moved.
- **Asked by the old checks alone.** `judge`, `masters` and `newer` are asked for by no script of the page. The list does not read the old checks: the step that moves one of them looks there itself.
- **Written by several scripts.** `kpiNames`, `land`, `recipes` and `phoneSheet.from` are written by more than one script, some while the page runs. The bridge hangs a name once: the step that moves one of them decides how it is kept.
- **Inside a carried object.** The list knows the name, not what the object holds: a new function inside it (`exact.brandNew`) is not seen by the bridge. The reviewer of the moving step compares the object with the old one.

## A move with the program

`tools/move.mjs` does the routine round a move, the same way every time (step 300). The worker writes the piece as TypeScript. It is run twice:

| Who | What |
|---|---|
| **1. The program** | `node tools/move.mjs 30 --dry` reads the rows of step 30 from the plan and says what it would do. Then the same without `--dry`: every stretch it can cut is cut out, with its doors, and the old page is built. |
| **2. The worker** | Looks at each cut file and its door, runs the old checks on the cut, and writes the pieces in the part, each offered through `src/index.ts` under its old name. For a new part: `npm install`. |
| **3. The program** | The same command again: the old script is taken away, the carried file and the bridge are written, the old page is built, the rows of `where-every-file-goes.md` are marked. |
| **4. The worker** | `npm install` once more where it is asked for, the checks of the part, and all the program names under "Left for the worker". |

| Asked with | What it does |
|---|---|
| `--row 2,8` | Only these rows of the step's list. |
| `--lines 2:81-98` | Where the stretch of row 2 stands today, its door not counted. It has to be said where the file changed after it was read, or another stretch was cut out of it since. |
| `--only cut` | One part alone: `cut`, `carry`, `bridge`, `build` or `mark`. |
| `--also docs/notes.md` | A changed file that belongs to this move, though the program did not write it. |

- **A piece of a joined script** stays a part of it after the cut, right beside the file it came from, with a door. When it is carried it is cut free: it is a script by itself, beside the folder and with the folder's name before its own
  (`canvas/model-rounding.js` becomes `canvas-model-rounding.js`), with its row in the one list and its tag in `shell.html`. An older check allows only parts in such a folder (`tests/test_parts.py`).
- **What its neighbours ask of it** was never on the shared name. It gets one new name a cut file there, `cutCanvasModelRounding: { fixed, int, n }`, and in the file it came from one thin line a function hands the question on:
  `function fixed(x, nd) { return PORTAL.cutCanvasModelRounding.fixed.apply(this, arguments); }`. These lines go when the file they stand in moves. A thin line is only for a function: a value, a list or an object is never wrapped.
  It is another function than the one inside the piece. So a function both sides keep, compare or hand on is refused, and one asked for by `instanceof` or read as text.
- **The new names begin with `cut`**, and no other name does. So on the bridge's list (`apps/bridge/src/names.json`) they are seen, counted and taken away when the bridge goes: `grep -c '"cut[A-Z]' apps/bridge/src/names.json`.
  Only the program writes one; `tools/move.test.mjs` is red for one it did not make.
- **The order of loading is proved, not hoped for.** A made script always stands before the script the piece was cut out of, never after it. The thin lines stand inside that script, so none can be called before it begins. The program proves from the one list, and from the rule which scripts wait for the first screen
  (`engine/build/split.py`), that the made script is read before that script, on the page and in a downloaded file. Where it cannot, it refuses.
- **A downloaded file carries the new script with the old one**, by the same way (`viewer`, `handed` or `asked`) and before it. A stretch between marks that leave it out of such a file (`/*app<*/`) is refused.
- **A piece of a closed function** (`homeplan.js`) is a script by itself from the cut on, reached the same way.
- **What runs while the script loads keeps its moment.** A piece holds functions, and values made from nothing but themselves. A line that hangs or sets something (`P.sums.area = area`), or reads something, stays in the old file.
- **What the program makes is strict, and is held in a downloaded file**: "How a part is put on the bridge", above. The program puts the made script beside the script it was cut out of, by the same way; the check holds it there afterwards, also where a row or a tag was written by hand.
- **What each made script holds of the part is listed**, by the builder: each has a copy of its own. A file in two made scripts that remembers nothing (functions, types, values that never change) goes on, and is named under "To know".
  A list or an object at the top of such a file counts as one that never changes only when it is frozen (`Object.freeze`), and a function only where it is called and nothing else.
  (Two copies are two objects: a frozen one that serves as a mark, compared with `===` by both pieces, is not the same in both. The program does not see that.)
  One that remembers something is refused, for the two copies would not know of each other; so is one of which that cannot be told. What an earlier move carried never stops a row that has nothing to do with it.
- **All is worked out on a copy.** A refused piece leaves everything as it was, and the other rows go on. Where the page cannot be built or the bridge does not hold, everything is put back.
- **In other files of a joined script only the door changes**, where it names the file a function stands in. The program compares the rest and stops if a letter of it is different. It says every file it changed, those of the built page too.
- A second run changes nothing. The last line says whether anything is left for the worker.
- **What a file two made scripts share may hold is judged from its text**, and two contrived forms are not seen: `Object.assign` on a function brought in from another file, and an object's own `map` that keeps something on what it is given.
- **The notes of each part that has moved**, one file a part, for whoever moves the next: `docs/reference/notes/ground-figures.md` (steps 30 and 31). Of the bridge itself: `docs/reference/notes/the-bridge.md` (step 302).
- **A piece mended after it was carried**: `node tools/move.mjs 30 --only bridge,build` makes its script and the page anew. What another program or a hand wrote is asked about first (`--also`).

**What it refuses**, each with a sentence that names the file and the reason. That piece is moved by hand, and the sentence is written on its step:

| Refused | Because |
|---|---|
| A stretch that begins or ends inside a statement, a function, a note or a text | It is no whole piece: the lines are wrong. |
| A name that is declared elsewhere too, or given another value from outside; a value, a list or an object that others use; a function that is set again, used as a value on both sides, made with `new`, or read as text | It cannot be handed on by a thin line. |
| A piece where another name hides `PORTAL` or `window`; a piece that stands in no function | A thin line would not reach the shared name; the names are the page's own, and any script may ask for them. |
| A name put together while the page runs (`P[k]`) | Nobody can read which name it asks for. |
| A line that hangs, sets or reads something while the script loads; a value that would be there earlier than something that runs before it; an order of loading that cannot be proved | In a file of its own it would be done at another moment. |
| A stretch a downloaded file leaves out by its marks | As a script by itself it would be carried there. |
| A piece of a closed function that uses what stands beside it | Nothing outside can reach that. |
| A file of the part that remembers something, in two made scripts | It would be remembered twice. Carry the pieces that share it as one, or leave all but one in the old folder, where they ask that one through the shared name. |
| A name the part does not offer, or a carried file that names what neither the door nor the list holds | The old script stays. |
| Lines that no longer hold; a file that is no script of `old-studio/templates/`; a changed file it did not write | It would be a guess. |

**What stays the worker's:**

- The piece as TypeScript, and what it uses that has not moved: the program names it, with its file. It never writes or changes a function of the Studio.
- **The old checks that load one old script by itself.** A check that reads `canvas.js` or `homeplan.js` alone does not find a piece that has left it, whoever moved it. On the trial 13 of the 56 check files that read those two scripts were red for this alone:
  with the made scripts handed to them too, all 13 were right. A check that looks for a moved line in the old text is red as well. Each is named in the pull request, and the reviewer decides (the skill `check-step`).
- **A function that is handed on outside the piece can still be turned into text** by whoever gets it, under another name or by `[f].join("")`. The text is then the thin line's. The program sees only `String(f)`, `f + ""` and `String(PORTAL.x)`.
- **`PORTAL.words` stands in `shell.html`**, and `ingest.js` hands its text to a worker (`String(PORTAL.words)`). Who moves it by hand decides how the worker gets it.
- The mark of the rules, where one of the ten files is touched. The program says so.
- A part of a joined script that was not cut out by the program (`shell/speak.js`) and that its neighbours use: it does not say which file would keep the thin lines.

**How much it does today.** Most stretches are not cut as the plan's lines stand. Of the ten rows of step 30, only 2 (rounding) and 9 (a written figure read, `--lines 9:91-95`) go the whole way. Rows 3, 5 and 6 are cut and cannot be carried yet:

| Row | Why it cannot be carried yet |
|---|---|
| **3**, a file's number format | Its lists would be there before the whole canvas, and something before them runs while that loads. It also asks its neighbours for five names. |
| **5**, units of length | It needs the live state `E` of the editing screen. |
| **6**, the clock's figures | It needs `E` and seven more names of the editing screen. |

**How a worker gets more cut, without a risk.** Look with `--dry` first, change the lines, look again:

- **Give the lines** where the file changed since the reading: `--lines 4:<from>-<to>`.
- **Leave a line out** that hangs or sets something: `--lines 2:10-20,24-40` takes several places as one piece.
- **Take the value along with all who use it.** A value may leave when no line that stays asks for it: widen the stretch until its last user is in it. Only what belongs to the same part; else it is asked about.
- **Take a neighbour along**, or wait for it: a small function the piece uses goes with it where it belongs to the same part. Otherwise its own row is moved first.
- **Never loosen the program for one piece.** What stays refused is moved by hand.

**If it does not help**, it is taken out: `tools/move.mjs`, `tools/move-read.py`, `tools/move.test.mjs` and this chapter are deleted. Nothing else leans on them, and what was moved with it stays as it is.

## The owner's rules for the move

They hold for every coordinator, worker and reviewer, in every stage. Each stands with his words in `docs/decisions.md`.

| Rule | What it means | Decision |
|---|---|---|
| **Stability comes first** | Nothing is proposed or built that puts the stability of the Studio at risk. A proposal to the owner names its risk in detail, before anything else. | 74, 76 |
| **The plan is followed** | The move and TypeScript come first, in the plan's order. A fault found on the way is written down as a step for after the move. Only a highly critical one is taken earlier, on his word. | 70, 90 |
| **Every change is tested** | GitHub runs the old Studio's unit checks on every pull request, and refuses a merge while a check is red or running. No pull request is let past them, papers included. | 64, 65, 76 |
| **Every change is reviewed** | By a session that did not build it, at the same strength as its step, also where a program did the work. | 77 |
| **No long check by hand** | A worker and a reviewer run only what reads the files a step changed. The unit checks are GitHub's; the full walk runs once at the end of a stage, on GitHub. | 62, 71 |
| **The same built Studio needs no walk** | A step whose built Studio is the same byte for byte as `main`'s runs no block of the walk and no pressed point. A program proves the bytes. | 62, 71 |
| **A program for what repeats** | Where the same work comes many times, the first step builds the program and the others use it: the doors (step 10), the routine of a move (step 300). It is tried small first and dropped without harm if it does not help. | 74 |
| **One part a brief** | A brief may hold all the steps of one part, never of two; a very large part is cut in two. Every step keeps its number, its order and its review. | 75 |
| **Notes in a file of their own** | What the next worker must know goes into a file of its own for that part. The coordinator writes the one line on this page that says where it is. | 77 |
| **Papers are tested, code is reviewed** | A papers pull request is tested by GitHub and merged by the coordinator. Every pull request that changes code or a check is reviewed, with no exception. | 89 |
| **Up to five workers** | Never two in the same files or the same part. The coordinator runs fewer when the plan's limit or its own memory calls for it. | 72 |
| **Papers wait** | The owner's answers, the status and the decisions go to `main` with the next merged step. Only a brief whose worker starts now, or a handover, goes at once. | 68 |
| **The owner is written to slowly** | Only when a step is merged or a decision is his: a few plain lines, one thing at a time, the advice of an architect. He is no developer. | 74 |
| **No row stays for the checks alone** | A row that could leave and stays only because older checks would need lines is moved. A step with rows that stayed is "Done in part", and each row stands on one list. | 82 |
| **A check that holds less is named** | The reviewer says in plain words on the step which check holds less after the move, or that none does. Each stands on one list with the step that makes it whole. | 83 |
| **The helpers are counted** | The "cut" names and the thin lines stand on the status page, and are zero before the move is called finished. | 84 |
| **One signature a step** | Several steps in one pull request: the reviewer signs each by its own number, with what was tried for that step. | 85 |

## What every coordinator of the move does

Moved here from the status file on 31 December 2026, on the owner's word, each with its full meaning: the status file says only what is happening now. A coordinator that learns a rule which holds beyond its own handover writes it here, never there.

- **A move, as it has gone seven times**: worker and reviewer both `claude-opus-5-6` at `xhigh`. The worker cuts mostly by hand and lets the program carry; it names every older check that turns red with its exact line and changes none.
  The reviewer decides each (so far always "check behind", and it often corrects the worker's lines where a check would hold less); the coordinator writes the "Check behind" lines in one comment on the pull request, one line a file,
  and sends the worker the reviewer's lines word for word; the worker changes exactly those and pushes once.
  Expect 3 to 50 older checks a move. Start the reviewer the moment the worker reports built. A worker that has not pushed 30 minutes after its checks are through is told to push.
- **Moves side by side**: up to five, never two in one part (decision 72), and only where it puts nothing at risk. The owner, 29 December: "Add additional sessions only if there is no risk. Don't put stability at risk."; he also asked for at least three where there is room.
  Their old files must not meet. All change the same made lists: whichever is merged later keeps the other side's `names.json`, merges `main`, runs `node tools/bridge.mjs --write --with <that file>`, pushes once, and its reviewer looks at that difference.
  Never merge a move whose head does not hold every move merged before it: GitHub does not test the two together by itself.
- **Before a worker starts**: its step says `- State: Building` on `main`, in papers that are merged. The start lock reads `main`, and refuses a step that waits for one not Done there. A start may name no step that is a Wish by its number: say it in words.
- **What makes kept work be worked out once more**: a change to any file under the mark of the rules, also to a note in a made script, and a change to a script the print of the code is made of. Two moves that change the same mark are never open at once; each is told to the owner before it merges.
- **Rows that run on the server** (`old-studio/functions/`) stay whole until the step that moves the server: the bridge carries a part into the page alone.
- **A stage closes only on a full walk that passes** (decision 80). A walk that ends "did not pass" is brought to the owner, never explained away.
  The walk: `gh api -X POST repos/madavai/madav-studio/actions/workflows/full-walk.yml/dispatches -f ref=main`, about 25 minutes; read the table of its job "the one list".
  A walk is due when a stage closes, and may be run earlier. Which moves no walk has run on yet stands in the status file.
- **How each step is checked** (decision 71): GitHub runs the unit checks on every pull request, papers too (about 14 minutes); no session runs them or the walk by hand.
  A step that changes the built Studio runs the walk blocks and points of its part, and is compared with `main`'s build in a browser.
- **The owner** (decisions 70, 74, 76): he is no developer. Written to slowly, a few plain lines, one thing at a time, only when a step is merged or a decision is his; a message that matters begins with "Merged:" or "Decision:"; when woken with nothing for him, only "No news.".
  Every wake ends in a line to him, and he asked why he got "No news." every two minutes: so keep wakes few. Subscribe to no pull request (unsubscribe after opening one); workers and reviewers write only for a question, "built" or a verdict, one complete message; one check-in about every half hour.
  Every proposal names its risk in detail first. A fault found on the way becomes a step for after the move, unless it is highly critical. `CLAUDE.md` and `AGENTS.md` change only on his yes to the exact lines.
- **Papers**: they wait on a branch and go to `main` with the next merged step; a brief whose worker starts now, or a handover, goes at once (decision 68).
  A papers branch is used once: after its squash it cannot be pushed again without force, which is refused; take a new name each time.
  A worker's start: the guard takes a step that is Ready or Building; mark a batch Building in one pull request, then start its workers. After taking `main` in with a new part: `npm install`, or the session's own gate is red.
  Merge each pull request with a message of its own (`commit_title`, `commit_message`); "[skip ci]" in it stops the job on `main` that keeps GitHub's installs.
- **The Studio's link** is renewed after each stage that has closed, the same artifact: `python3 -m engine build` and `python3 -m engine artifact` in a copy of `old-studio/`, then `index.html` from `.artifacts/dtc-portal.html` (the example's files only where they changed); its abilities stay.
  Open the build first, served as UTF-8 (from the disk it shows errors of letters). The old Studio's own link is another artifact and is never touched.
- The memory check says when to hand over (decision 48). Look at a session with `get_session` alone: one `list_events` cost about 10,000 tokens.
- The old Studio is `DTCKit/DTCKit`, paused by the owner; nothing of it is needed that is not in `old-studio/`. "Handoff review", `session_01R7sWUJQ9E8hUJX9bCEovBA`, is the owner's own session for the template: left alone.
- **Read too**: decisions 79, 80 and 81 in `docs/decisions.md`, and 82 to 86.
- **The coordinator's session** has the Madav-Studio repository alone and never adds a second; it tells the owner first whether it was told "The locks are on" (decision 59).
- **Each worker sends its plan in ten lines before it cuts**, and its coordinator answers it.
- **Every reviewer's brief says**: sign each step by its own number, with what was tried for that step (decision 85), and name in plain words each check that holds less, or say that none does (decision 83).
- **Before merging any pull request that changes `docs/status-report.html`**: fetch, and `git merge-base --is-ancestor origin/main origin/<the branch>` must succeed. If it does not: take `main` in, run `node tools/report.mjs`, commit, push, and wait for the new run.
  Never use GitHub's "re-run" for it: it tests the same merge as the first run, and a page with older numbers passes. Then merge on green, with no other merge in between. Keep every pull request on `main` (the reviewer of step 307, 31 December 2026, tried).
- **A reviewer posts its own "Check behind" comment and sends the worker its lines itself**, at the coordinator's word (since 31 December 2026), and reports to the coordinator only that both are done, with which lines are its own. The reviewer still changes no file.
- **The status file is never committed while its shape check is red.** Run the check and read its answer before the commit, not in one chain with it.
- **Rows that stay** (before step 305 is built): they stay untouched and are written on their step under "Rows that stay", with what they should go with. None has a step number of its own.
- **Before each of stages 4 to 11 begins**, its details are read back to the owner (decision 44).
- **Size**: a made script is shortened by the old page builder as the old scripts are (step 310), so a moved file weighs in the page about what it weighed. Look at the page's and a downloaded file's size when a stage closes.
- **The forecast** (`docs/pages/the-forecast.md`) is renewed at each close of a stage (decision 86).
- "Madav Studio coordinator handoff", `session_01R7sWUMReqX6dfR2455aK6p`, is the owner's own session for the old Studio: left alone.
- **The page's script files**: the page had 117 script files on 30 December 2026, and an older check holds a ceiling of 120. Each move says in its plan and its pull request how many it adds (a made script inside an existing tag adds none); one that alone would pass 120 stops and asks the coordinator before it carries.
- **Every move opens a downloaded dashboard and a downloaded presentation.** One limit of the bridge's check was accepted: a handed script that asks an old moved name while it loads is not seen by `bridge.mjs --check`.
- **A worker pushes to its own branch after each finished piece, with no pull request until the step is ready** (since 31 December 2026), so that a pause or a lost machine loses nothing. A push without a pull request starts no check on GitHub; once the pull request is open, each push starts the unit checks anew, so from then on what waits for a decision is pushed once.
- **A pause on the owner's word**: stopping a worker is not enough. A message that already waits in its session starts it again, and a state read once can be stale. Tell each worker to push what it has to its branch, with no pull request, and to stop; then look at every one again before telling the owner that all are stopped.
  A worker that was stopped by hand may refuse to carry on without the owner's own word in its session: one that has pushed nothing is archived and a new session builds its accepted plan.
- **A step in two pull requests** (since 1 January 2027): the lock of one step a session (`tools/one-step.mjs`) holds a worker to one branch and refuses every commit once a pull request of that branch is merged.
  So the second pull request always comes from a NEW worker session on a branch of its own (ending in `-2`), which reads the first worker's notes; never name a second branch to a running worker. A worker's start may name no step that is not on `main`.
- **For the next coordinator** (from the fourth):
  - Read little: the status file, the owner's rules, the skill of the moment. A worker's or reviewer's report costs about 1,000 to 3,000 tokens; archiving a session about 1,500.
  - The reviews found real things in every step. Do not shorten them (decision 77).
  - The owner follows the build closely and writes often. Answer what he asks, plainly, with what is not done or not checked.

## Which checks, and when

"The step's checks pass" on a step means the first three rows. The full walk is never run for one step.

| When | What is run | Who runs it |
|---|---|---|
| **After every step** | The quick checks: the types, this project's own checks, and that the built page is made without an error. | Whoever builds, and again whoever reviews. |
| **For every pull request, by itself** | All 208 unit check files of the old Studio, and this project's checks that open a page in a browser: the result "the old Studio's unit checks". | GitHub's machines. Nobody runs them all in a session. |
| **After every step** | The checks of the part that was touched: its check programs, and its own blocks of the walk in a browser. | Whoever builds, and again whoever reviews. |
| **At the end of every stage** | Everything: all checks, and the full walk through the app in a browser (its time here: below). | GitHub's machines, side by side, started by the coordinator (decision 64): "The old Studio's checks on GitHub's machines", below. |

- The full walk finds a fault: the stage is not closed, and the next stage does not begin before it is mended (decision 38).
- Every check runs exactly once. The last job, "the one list", adds up what each machine ran and compares it with the totals. A count that is short makes the run red: the walk is not complete, and the stage does not close.
- GitHub cannot run it: three sessions that did not build do it, side by side (decision 61), each with `node tools/old-red.mjs --part 1/3 --results <file>` and so on; `node tools/old-sum.mjs <the folder with the three files>` adds them up the same way.
- The full walk is left out when the built Studio is the same, byte for byte, as when every check last ran on it (decision 62). The coordinator writes the two marks it compared into the status file. A change in a check alone is proven by that check and those near it.
- The next stage never begins while the walk of the last one runs.

### Where each check runs

The owner's rule (decisions 63, 64 and 65): each kind of check runs where it is faster and as sure, on GitHub's machines or in a session. Not everything goes to GitHub. The repository is public, so GitHub's machines are free.

| Kind of check | Where | Why |
|---|---|---|
| **The gate** | GitHub, for every pull request | About a minute. |
| **The checks of the part a step touched** | The worker's session, and again the reviewer's | Seconds to minutes, and the session has the answer at once. |
| **The old Studio's unit checks** | GitHub, for every pull request | 13 to 15 minutes on ten machines, against 55 to 65 in a session, and no session has to run it. |
| **The full walk at the end of a stage** | GitHub, started by hand | About 20 minutes, against six and a half hours in one session or about two in three. The same checks, each exactly once. |
| **Building a step, reviewing it** | Sessions | They need judgement. |

- A coordinator may speed the build up without asking wherever that does not risk the stability of the solution (decision 63). It never starts the next stage while a walk runs, and never puts a mend inside a moving step.
- A coordinator that changes a row of this table writes the measured times beside it.
- A step touches what everything uses (the bridge, the build, the one list of files): the checks of every part it reaches are run, not only its own.
- Every red check has an entry of its own, with its reason: `docs/reference/the-red-checks.md`. One that is not on that page is new. `node tools/old-red.mjs` runs all of it and gives the list again, in about six and a half hours.
- What checks there are, and what a machine needs to run them: `docs/reference/the-old-checks.md`.
- A check that is red beside others is run again alone before anything is said of it. A check that was skipped did not pass.

### The commands of the old Studio's checks

The times are from 28 December 2026, on a machine with 4 cores. They run inside `old-studio/`; the programs with "old-red" or "old-walk" run at the top of the project.

| What | Command | Time here |
|---|---|---|
| **The quick checks** | | |
| The page is built | `python3 -m engine build`, then `git status` shows nothing changed | 13 seconds |
| The colours and sizes | `python3 tools/tokens.py --check` | 1 second |
| Two programs no unit check starts | `node tools/check-fictional.mjs`, `node tools/check-parts.mjs` | 15 and 44 seconds |
| All unit checks, four files at once | at the top of the project: `node tools/old-red.mjs --kind units` | 50 minutes, and 5 to 15 more for the red ones again, alone |
| **One part alone** | | |
| Which checks are the part's | `grep -rl "<its file or its name>" tests tools` | |
| Its unit checks | `python3 -m unittest tests.test_<name>` | 183 of the 214 files under a minute, the longest 26 minutes (`test_panel_living`) |
| Its check programs | `node tools/check-<name>.mjs` | seconds to a few minutes |
| Its blocks of the walk | `node tools/old-walk.mjs --only "<words of the block's first line>"` | about 2 minutes and a quarter for one block, the page built first; each further one about a minute |
| Its pressed points | `node tools/points.js <their numbers>` | from a few seconds to 2 minutes a point |
| **The full walk** | | |
| All 558 blocks, the opening and the end | `node tools/old-walk.mjs` | 3 hours and 10 minutes, three at once |
| The same in one long run, the old way | `python3 -m engine build --test`, then `node tools/check-served.js` | 9 hours and 5 minutes, most of it with other runs beside it |
| The app page's 240 blocks | `node tools/old-walk.mjs --app` | 1 hour and 36 minutes, three at once; 3 hours 43 minutes the old way (`node tools/check-served.js site/index.html`) |
| The empty start | `node tools/check-start.js` | 45 seconds |
| All 523 pressed points | `node tools/points.js all` | 42 minutes, run in groups of twenty, two groups at once; not run as one command |

`tools/old-walk.mjs` runs the very blocks of the old walk, each in a process of its own, by the old Studio's own program for one block. It runs a red one again alone, and says of each whether it is known.

**The gate runs three of the quick ones by itself**: the page is built and is the one that is kept, the colours and sizes, and `check-fictional.mjs`. Together about 40 seconds.

### The old Studio's checks on GitHub's machines

| | The unit checks of a pull request | The full walk |
|---|---|---|
| **Its file** | `.github/workflows/old-studio.yml` | `.github/workflows/full-walk.yml` |
| **It starts** | By itself, for every pull request and every newer commit of it | By hand alone: GitHub, Actions, "full walk", "Run workflow". Never for a pull request |
| **Its machines** | 10 for the unit checks, 1 for this project's checks that open a page | 33: the walk 13, the unit checks 10, the app page 6, the pressed points with the check programs and the built page 4 |
| **Its result** | "the old Studio's unit checks", a line of its own beside the gate | "the one list" |

- **Where to read it**: open the run. Its first page has the list: the counts by kind, every red check by name, every one red only beside others, and every known red one that was right this time.
- **What makes it red**: a red check that is not known; a skipped check that is not known; a check that ran in no part or in two; a part that did not come; fewer checks than the totals; a machine that ended badly without saying why.
- **What does not**: the known red checks, and one that is red beside others and right when the same machine runs it again alone. Both are named. One that is right alone and not yet on `docs/reference/the-red-checks.md` is marked so: the coordinator decides whether it gets an entry.
- **The split**: each machine works out its own share from the files themselves (`tools/old-split.mjs`), so a new check is taken in by itself. The totals stand in `tools/old-split.json`.
  **A step that takes an old check away brings its number down there**, in the same pull request. Otherwise the run is red, and that is meant: a check that is lost is never lost quietly. The guard holds that file, so the reviewer decides on the new number.
- The times in that file only share the work out evenly. Where a machine is often the last by far, they are written anew from a run's results.
- **What a check said**: each machine keeps the words of all its checks for 14 days, under "Artifacts" on the run's page.
- **A check that hangs** is stopped after 35 minutes, red and named (the longest one ever took 26). The log of each machine has a line for every check as it ends.
- **About 40 machines run at once** for this account, seen on 29 December 2026. A full walk and one pull request fill them. More wait in line, and the wait is no fault.
- **GitHub itself loses a machine** now and then: it could not fetch the code, on 29 December 2026. The list then says which part did not come.
  "Re-run failed jobs" on the run's page runs that machine and the list again, and nothing else.
- **What the machines have**: `docs/reference/the-old-checks.md`, "What the machine needs".
- **A stranger's pull request**: the workflows ask for no secret and may only read. Whether they start at all for somebody from outside is the owner's setting: Settings, Actions, General, "Require approval for all external contributors".

### The times, in a session and on GitHub

Three runs each on 29 December 2026, from the start of the run to the end of the kind's last machine, so with the set-up (about a minute). A session's machine and GitHub's both have 4 processors.

| Kind | In a session | On GitHub: three runs | Machines |
|---|---|---|---|
| **Unit checks**, 208 files, in the full walk | 50 minutes, and 5 to 15 for the red ones again | 13.7, 16.6 and 13.8 minutes | 10 |
| **Blocks of the walk**, 558, the opening and the end | 3 hours 10 minutes | 20.0, 20.4 and 20.2 minutes | 13 |
| **Blocks on the app page**, 240 | 1 hour 36 minutes | 17.3, 18.3 and 17.8 minutes | 6 |
| **Pressed points**, 523, with the four check programs and the built page | 42 minutes, and 2 for the programs | 15.4, 16.1 and 19.3 minutes | 4 |
| **The full walk**, all of it with its list | About six and a half hours; about two in three sessions | **20.4, 20.6 and 20.5 minutes** | 33 |
| **The unit checks of a pull request**, with its list | 55 to 65 minutes | **14.1, 14.8 and 13.2 minutes** | 11 |

- One machine is not faster than a session: the gain is that many stand side by side.
- In the first of the three walks GitHub lost a machine. It was run again after the 20.4 minutes, and the walk was complete then.
- What keeps the unit checks from going much lower: the longest files take 11 to 13 minutes each beside others (`test_panel_living`, `test_budgets`, `test_panel_pictures`), and a file is not cut. More machines do not help.
- Over six machines instead of ten the heaviest unit files met on one, and it took 37 minutes. So the full walk shares them out as a pull request does.

## Why from the bottom up

| Reason | What it means |
|---|---|
| **The ground has no screen** | Formulas, reading a file, counting: values in, values out. It is the easiest to move and to prove. |
| **What is above can then look down** | A tool that moves finds the ground already in its place. |
| **Things and layouts before tools** | A tool works on things, so the things stand in their place before the tools move. |
| **The shell last** | It puts everything together, so it moves when everything it puts together has a home. |
| **What is written twice comes after the move** | Two tables are made one when both stand in one part, side by side, behind the same checks. |

## What can go wrong

| Risk | What holds it |
|---|---|
| **The move stops halfway** | The order is fixed, and no new feature is taken while it runs. |
| **A cut changes what the app does** | A piece is cut out in the old folder first, behind the old checks. |
| **A doorway is forgotten** | A piece that still uses a hidden name fails the build, not the user. |
| **The bridge stays for good** | Taking it away is a step of its own. |

## What is not known

- How long steps 3 and 4 take.
- The line numbers of a piece are a reader's estimate.
- Each reader saw only its own lot, so more is written twice than was counted.
