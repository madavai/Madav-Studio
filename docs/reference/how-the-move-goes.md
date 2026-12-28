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
| **3. The old script is taken away** | `old-studio/templates/exact.js` is deleted. Where the old page names it (`shell.html`, the old builder's lists) stays as it is. |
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
- **A script kept in parts** (`shell/`, `canvas/`, `editor/`, `present/`, `views/lib/widgets/`, each with a `parts.txt`) is one script: its pieces share one function. A piece is carried only after it is cut free:
  it becomes a file of its own, its line goes out of `parts.txt`, and it gets a line of its own in `shell.html` (row 2 of "How one part moves"). So `shell.lang`, which `shell/speak.js` hangs, is cut free before it is carried.
  A piece that is deleted and still named in `parts.txt` stops `--write` with a sentence that says so.
- A name no old script asks for any more stays on the list, marked so, and is no longer hung. The build says that it can go from the carried file. A carried file with no name left is deleted, and its made script goes with it.
- `node tools/bridge.mjs --check` holds all of it, and the gate runs it: the list is what the old scripts say today, and every made script is what its carried file builds today.
  Who changes an old script so that a name or who asks for it changes writes the list anew, with `--write`.
- What the reader of the names cannot see: a name asked for from outside `old-studio/templates/` (the old checks, the old page builder), and a name put together while the page runs.
  A script that walks over the whole shared name is counted as asking for every name at the first level; the list names it.

### What a moving step has to know, beyond the bridge

- **The mark of the rules.** The old page builder marks the rules by the text of six files (`old-studio/engine/build/portal.py`, `RULED`: `exact.js`, `ingest.js`, `formula.js`, `morefns.js`, `fillfns.js`, `cells.js`).
  With a made script in the place of one of them the mark (`PORTAL.RULES`) changes, and a kept source is worked out anew when it is opened. The step that moves one of the six decides on it.
- **Asked by the walk alone.** Eight first-level names are asked for by no script but `workspace.js`, which walks over every name for its `keptRules`. They stay hung until it has moved.
- **Asked by the old checks alone.** `judge`, `masters` and `newer` are asked for by no script of the page. The list does not read the old checks: the step that moves one of them looks there itself.
- **Written by several scripts.** `kpiNames`, `land`, `recipes` and `phoneSheet.from` are written by more than one script, some while the page runs. The bridge hangs a name once: the step that moves one of them decides how it is kept.
- **Inside a carried object.** The list knows the name, not what the object holds: a new function inside it (`exact.brandNew`) is not seen by the bridge. The reviewer of the moving step compares the object with the old one.

## Which checks, and when

"The step's checks pass" on a step means the first two rows. The full walk is never run for one step.

| When | What is run | Who runs it |
|---|---|---|
| **After every step** | The quick checks: the types, the unit checks, and that the built page is made without an error. | Whoever builds, and again whoever reviews. |
| **After every step** | The checks of the part that was touched: its check programs, and its own blocks of the walk in a browser. | Whoever builds, and again whoever reviews. |
| **At the end of every stage** | Everything: all checks, and the full walk through the app in a browser (25 to 30 minutes in the old Studio). | One session that did not build. |

- The full walk finds a fault: the stage is not closed, and the next stage does not begin before it is mended (decision 38).
- A step touches what everything uses (the bridge, the build, the one list of files): the checks of every part it reaches are run, not only its own.
- Step 3 writes the commands and their times here, once they have run on the copy.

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
