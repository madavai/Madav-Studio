# Notes from "Formulas" (step 44)

For whoever moves the next part of the ground, and steps 45 and 46 of this one. Only what is new beside the notes of the moves before it; `docs/reference/notes/ground-counting.md` is read first.

## What moved, and what stays

None of the seven rows is the engine (`formula.js`): they are pieces round it, and each asks the engine for what it needs.

| Row | Moved | Stays in the old folder, and why | Goes with |
|---|---|---|---|
| **1**, `editor/tabletools.js`, a formula typed, said | By hand, in part: a cell's words as the field shows them, what is typed put into the cell, the line under the field (`formulaTyped`) | `tbFmSet`, `tbFc`, `tbInOne` and the drawing of `tbFmBar`: they need the live state `E`, the page's elements and one step of Undo | Step 77, which takes the rest of `editor/tabletools.js` |
| **2**, `fcard.js`, headings and values | By hand: `fsWhole` to `fsBox`, `fsGive`, `fsLines` (`cardHeadings`) | `fsSet`: it shuts the card's list, takes the table's next press back and puts the focus | Step 76, which takes the rest of `fcard.js` |
| **3**, `fcard.js`, first rows tried | By hand, whole, with `told1` one place further down, which only `fsTitle` asks (`cardFirstRows`) | Nothing | |
| **4**, `living.js` | By hand, whole (`livingFigures`) | Nothing. `count` and `write` stay as the two lines that ask `PORTAL.homeplan` | |
| **5**, `sheetface.js` | By hand, whole (`columnWorks`, `digits`) | Nothing | |
| **6**, `sources.js`, a workbook's formulas | By hand, whole: 14 functions (`workbookFormulas`) | Nothing | |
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
  The two parts meet only in that carried file of the bridge; neither brings in the other. **Whoever moves the rest of `sources.js` (step 136)** takes both sets away together: it asks `cutSourcesColumnsChangesHeadings` twice,
  for `sourcesRules` and for `workbookFormulas`, and brings each in from its own part. Three things to know before that:
  - Both sets hang under **one** name. So the carried file and its made script go only when both are asked for no more, and the bridge's list does not see inside that name: it cannot say that one of the two is still asked for.
  - `saidAt` and `shapeOf` are handed over as values, while `sources.js` loads. That is right only while they are function declarations, or stand above that line; as `var` further down they would be handed over empty.
  - The twelve names (`sheets`, `formulas`, `stoodFm` and nine more) are set by a line now. They are not there before it, as the functions were: nothing in `sources.js` may ask for them earlier while it loads. Today nothing does.
- **A script that every downloaded file gets (`handed`) holds one file.** So `living.js` could not take its piece into its own tag: `living-figures-read-worked.js` has a tag of its own, and the page has 118 script files.
- **An old check counts `F.come(` in the text.** TypeScript's `F.come!(` is not found by it. Write the type so that the sign is not needed.
- **`sources.js` was not strict.** The piece writes into what it made itself, and into the reader's own notes (`notes.tg`), which nobody freezes. The other five files were strict.
- **The engine's own move (step 45 or 46)** can take the questions away one by one: the names each piece asks stand in its `…Ask` type, and nowhere else.

## How it was proved

- **Statement by statement**: types were put into the old lines by a program (rows 2, 3, 6) or by hand. Both sides printed by the builder, the names given back: what differs is what is handed in, and nothing else.
- **By questions**: the old lines were run as they stand on `main`, handed the same stand-ins as the new ones. 50,000 made-up questions, no answer differs.
- **The tests' questions were chosen by breaking one place at a time.** A made-up card reached half the lines only. Sentences shaped as the real cards are (Look up, Add up where) reached the rest: look at what stays unseen before trusting a number of questions.
  3,558 breaks were run (a sign, a number, a text, a condition, a statement or an answer left out), and 135 are seen by no kept question. Read one by one, they change no answer, or a test written by hand holds them.
- **Run the breaks against the test files as they are written, never against the pool they were chosen from.** The first time most of the chosen questions were lost while they were written down: the pool was made anew with another seed.
  Every test was green and the count of unseen breaks looked good. The reviewer found it by breaking the pieces. It takes half a minute.
- **A trial of breaks needs a control**: run the tests without a break first. Red for another reason looks like a break that is seen.

## Which old checks need what

| It loads | It needs too, before it |
|---|---|
| `sheetface.js` (8 check programs, `sourcekit.mjs`) | `sheetface-column-formula-worked.js` |
| `unsaved.js` | `unsaved-sheet-typed-changes.js` |
| `living.js` | `living-figures-read-worked.js` |
| `editor/tabletools.js`, with a `P` of its own (`table-acts.mjs`, for `check-cells`) | `editor-tabletools-formula-typed-said.js`, and its name on that `P` |
| `sources.js` | Nothing new to load: the piece stands in the made script it already has. What reads its text needs the part's own file |

- **Right, and holding less**, each tried by planting what it forbids in the moved piece: `check-sheetface` line 16, `check-unsaved` line 15, `check-living` line 17, `tests/test_cells.py` lines 51, 63, 111, 145 and 153, `tests/test_daycases.py` line 25,
  `tests/test_sources.py` line 48, `tests/test_fhow.py` line 28, `tests/test_sheetface.py` line 71. Each reads the part's own file too.
- **The review found two files more**, both right and holding less: `tools/check-sources.mjs` lines 425, 651 and 830, which look for words that may not stand in the rules of a source, and `tests/test_slice.py` line 47:
  a piece cut free of `editor/` is no longer kept out of a downloaded file by that folder's name, so it is named there by itself.
- **Two more traps it found**: a search written for the old script misses the TypeScript (`FNS\s*=` does not see `var FNS: Record<…> =`), so the made script is read too; and a check that reads the whole editing screen as one text (`parts.read("editor.js")`) no longer sees a piece cut free of it.
  Eleven such still hold a little less and got no line: `test_canvas`, `test_cards`, `test_dlook`, `test_dsteps`, `test_frame`, `test_icons`, `test_menu`, `test_motion`, `test_optrows`, `test_tables`, `test_ticks`.
- **`check-cells` ends without a word of its own when the machine gives node too little memory** ("6: 0x4351737 [node]"), on `main` too. With `node --max-old-space-size=7000` it is right, 554 of 554.

## The time it took

About an hour and a quarter in one session, 31 December 2026. The pieces were written, compared and carried in the first twenty minutes. The rest was the tests and the older checks.
What would have been quicker: the compiler's look for missing names before the first round of the older checks. Two of the 176 had to say it instead, and part of the round was run again.

## Move 2 of 3 (step 45), its first pull request: the four files round the engine

Only what is new beside the first move above. The engine itself is the second pull request.

### What moved, and what stays

| Row | Moved | Stays in the old folder, and why | Goes with |
|---|---|---|---|
| **2**, `morefns.js` | By hand, whole (`laterFunctions`) | `morefns-handed.js`: the one call that hands it to the engine | The engine, when it asks for them itself |
| **3**, `fpicks.js` | By hand, in part (`formulaPicks`) | A formula written into a file (`fmOut`, `fmDayed`, `fileMeta` and what they ask, about 105 lines): it belongs to Hand on. And the lines that hang the picks, name by name | Step 107 |
| **4**, `fillfns.js` | By hand, whole (`fillingFunctions`) | `fillfns-handed.js`: its one call | The engine |
| **5**, `fhow.js` | By hand, whole (`howFormulasWork`) | Two lines: it is made once, and its sentences are handed to the app's dictionary at their moment | `fcard.js`, step 76 |

### The refusals, and what answered each

- **"neither its door nor the shared name says that anything is asked of it"** (`morefns.js`, `fillfns.js`): the script calls and is never called. The made script has the old name, and the call stands alone right after it, as `shell-words.js` does for the app's words.
  **One calling file for each of the two, not one for both**: `check-morefns` and `check-fillfns` load one set alone and look at what the engine does without the other.
- **"fpicks.for-tool-hand-on.js is cut out of it first"**: that file was not made. What is left of `fpicks.js` is that file.
- `fhow.js` was not refused; it was only told to be written.
- **No row of `RULED` changed**: `morefns.js` and `fillfns.js` are made scripts under their old names, so the mark still sees every rule. The mark itself is another one, for their text is.

### What the next one has to know

- **A type of "anything" can hide a name that is missing.** The old `fpicks.js` hung `F.farPast` at its end and asked for it further up. In the part nothing hangs it, and `F` had been given the type of "anything" to quiet one question of the compiler. No old check found it: a formula over a column of another source that is gone was asked by none of them.
  The two sides asked the same made-up questions did, in eight seconds. So what is handed in is always typed by name, and the first run of the two sides comes before the first round of the old checks.
- **Look for a file that asks what it hangs itself**: `grep -o "F\.\w*"` over the old file, its lines at the end left out.
- **A part that brings another part in can change scripts that have nothing to do with the step.** `ground-words` brought into this part gave a name in four other made scripts another spelling (`n2`). The sentences are handed in by the old line instead, and those four are the same, byte for byte.
- **The reader of the bridge's list does not know scopes.** A local `F` in the stretch that stays, below an `F` for the shared home, made it say that `fpicks.js` offers `formula`. The home is named where it was, right before the lines that hang things on it.
- **`--write` remembers.** A list written once with a wrong row marks it as "moved" the next time. Take `main`'s list back and write it anew.
- **A name for the bridge without an old script that hung it**: a line `PORTAL.cutMorefns = { … };` laid into the old file for one `--write`, then the carried file.
- **The part's tests ask the old engine** (`test/engine-stands-in.ts` reads `old-studio/templates/formula.js`). When the engine stands in the part, that one file changes; the kept questions and answers stay as they are.
- **`Date` is two things**: a clock and a calendar. `morefns.ts` reckons with a given day; the day of today comes from the engine (`fNow`). `test/values-alone.test.ts` tells the two apart since this move.

### How it was proved

- The types were put into the old lines by a program that asks the compiler and answers what it can (282 questions of `morefns.js`, all but five by itself). Types off, both sides read into a tree: every statement is the very same, in the same order.
- Old and new beside each other, each a whole canvas with the clock and the chance held still: made-up formulas over every function, and made-up questions to every pick and every explanation.
- **Formulas made by a table of what each function takes** reach far more than formulas made at random: seven of ten of those answered a mistake. For the picks, the cards themselves write the formulas.
- Every number, text, sign and condition was broken by itself, and one question kept for each break that is seen. A break in what is worked out once, as the piece is made, is seen only when it is made anew for each break.

## Move 2 of 3 (step 45), its second pull request: the engine

Only what is new beside the two chapters above.

### What moved, and what stays

| What | Where it is now | Goes with |
|---|---|---|
| **The engine** (`formula.js`): a formula read and worked out, its references said anew as cells move, 247 of the old file's 309 statements | `packages/ground-formulas/src/formula.ts`, one closed function `formulaEngine(ask)`. In the made script of the sheet's rules, `cells-table-rules.js` | |
| **How TEXT writes** (`TONGUES` to `fText`), row 7 of the first move of figures, whose home was to be `ground-figures` | Inside the engine: only the engine uses it, and it answers with the engine's own mistakes | |
| **A term that names another source or tab** | Still in `formula.js` | Step 54 |
| **A file's formula taken in, why one keeps the file's figure, the language a workbook writes its months in** | Still in `formula.js` | Step 47 |

- `formula.js` makes the engine once, as it loads, and hangs each name of `PORTAL.formula` in the old order. No script file and no name of the bridge was added. No row of `RULED` changed: `cells-table-rules.js` is one of its nine.
- **The two stretches that stay ask the engine through `inner`**, and the engine asks the first of them (`farOf`, `areaOf`, `farHome` …), handed in as it is made. Step 54 brings that stretch into the part, or hands it in from its own.

### What the next one has to know

- **What is given another value later stands in one object both sides look at** (`at`: `host`, `read`), never in a copy. No rule pays a call for it.
- **Never hand in the shared name whole, not even as "what stands on the page"** (`there: G.PORTAL`). It works, and the bridge's list then no longer says who asks for `ingest`, `late` and `cells`: the step that moves one of them would not be warned.
  Look at what *left* the list, not only at what came: `git diff origin/main -- docs/reference/what-goes-through-the-bridge.md`. The three are questions by name now (`units`, `late`, `rules`).
- **A made-up question can miss a rule and say nothing.** "Carried" was handed its box as a list where the rule wants named edges: 878,000 questions, and not one reached that rule's own lines. Note which places a question reaches, and read what no question reaches.
- **A control before the count.** A comparison of living sheets asked the size of a sheet the wrong way, looked at no cell, and said "none different" 68,000 times. Lay one fault into the new side first and see it found.
- **What a source gives (its columns, its cells) is made anew for every question**: the engine keeps what it has looked up with the very object, and the count of cells looked at then depends on the order of the questions.
- **A rule that stops by its own fault throws again later, on purpose** (`fBroke`), and that ends a test process. No kept question may lead there.
- **The notes in the old lines carry steps, decisions and quoted words.** They were taken out by a program that compares the code before and after, word by word.

### How it was proved

- The programs of the first worker (two comments on pull request 132) cut and typed it. The proof is another program: every statement of `main`'s own file is found by its name on one side or the other, and each word that differs is printed. 268 of 295 are the same, 27 differ by what is handed in and by nothing else.
- What is handed over once is never given another value later: a program that reads the scopes looked at each of the 38 names.
- Old and new beside each other: formulas over all 315 functions; the engine's other rules; stories of acts on a living sheet, with what each cell shows and how many cells were looked at; the calendar and the clock in eight time zones, half hour by half hour about each change of the clock.

### Which old checks need what

- **They load `formula.js` before `cells-table-rules.js`**: the order turns, for `formula.js` makes the engine as it loads. Nine check programs, `sourcekit.mjs` (which four more use) and `make-namesdoc.mjs`. Whoever reads the canvas itself has the made script before it already.
- **They look for the engine in the text of the sheet's made script, and must not find it**: `check-cells` line 63 and `test_no_second_formula_engine` read the sheet's own files instead.
- **They look for a line of the engine in the old file**: `test_cells`, `test_daycases`, `test_morefns`, `test_srctabs` read `formula.ts` too.
- **They look for a sign or a rule by its letters**: `test_canvas` line 438 (a currency's sign) reads `formula.ts` itself, for a made script writes such a sign as a code. A search for a name with its bracket or its `=` lets a type stand between (`function f<T>(`, `var X: T =`): nine faults of the reviewer stayed green without that.
- **A helper of the tests counts as an older check** (`tools/old-checks.mjs` holds every file in a folder `test/`): `engine-stands-in.ts` had to change with the engine, and that is named and decided before it is changed, as a test is. Ask the program first: `node tools/old-checks.mjs`.

## Move 3 of 3 (step 46): the controllers wired by a formula

Only what is new beside the chapters above. One whole file, `wired.js`, 75 lines.

### What moved, and what stays

| What | Where it is now | Goes with |
|---|---|---|
| **Every rule** (`KINDS`, `OPS`, `NIN`, `clean`, `make`, `opOf`, `words`, `value`, `follow`) | `packages/ground-formulas/src/wired.ts`, offered as one thing, `wired`. The made script: `wired-controllers-follow-formula.js` | |
| **The one line that hangs them** (`PORTAL.wired = …`) | Still `wired.js`, right after the made script in the same tag | Step 122, the rest of `canvas/moving.js`: the last that asks for it. Step 90 takes the others (`editor/forks.js`, and the one asking line of `motion.js`, 93) |

No script file was added, one name that begins with `cut`, no thin line.

### The refusal, and what answered it

- **"wired.js is not in every downloaded file that carries canvas/moving.js, which asks it for "wired""**. The program is right. A downloaded file has `moving.js` and `motion.js` and never had `wired.js`: both look first whether it is there, and go on without it.
  A made script that hangs `wired` by itself would have to go along, and controllers would begin to follow each other in a file. So the old file stays as one line that hangs it, as `ledger.js` in step 41: the check asks of a made script, never of an old line.
- **`--dry` does not know this refusal.** It said "0 refused, 1 to do": it stops at the piece that has still to be written, and the bridge is asked only when the carrying is done. So a plan made from `--dry` alone can promise too much, as this one did.
  To know it beforehand, for a whole file: is there somebody who asks for its name with `data-part`, `viewer`, `handed` or `asked` on their row or tag, and it has none itself? Then it goes this way.
- The program marks no row for such a file (`--only mark` says nothing and does nothing). The two rows and the three counts of `where-every-file-goes.md` are by hand, in the form of `ledger.js`.

### What the next one has to know

- **It never asked the engine, and does not now.** `value` and `follow` are handed the reader (`calc`) at each question by who asks, who takes `PORTAL.canvas.tcalc` at that moment. That the engine stands in the same part changes nothing: bringing it in would need a second engine, or the made one at another moment.
- **A dragged controller**: 41 moves of the pointer over a wired result are 238,000 calls of the page, 14,286 of them of these rules. `tests/test_budgets.py` drags no controller, so it would not see one call more. The part's own test holds the count (one question for a moved input, 62 for a moved result).
- **Whoever wants controllers to follow each other in a downloaded file** gives both scripts of the tag `shell-wired` their `data-part`, or their place in the one list for a dashboard. That is a change a person sees, so it is the owner's.
- **On a dashboard no wired controller follows, before the move as after it.** The page hands its controllers to the mover by a fixed list of names (`views/lib/widgets/kpi.js`, `movePaint`; `dmove.js`, `thing`), and `wf` is not on it, so `wire` in `canvas/moving.js` never sees a model there.
  An old fault, told to the coordinator. Whoever moves those lines (steps 90 and 122) keeps it as it is, or has its step.
- **A quick drag on a crowded machine loses its last move**, and the two sides then look different. Give each move 150 ms before its words are read on a dashboard: a tile is drawn 90 ms after the controller has moved.

### How it was proved

- Types off, every statement printed by one printer: 11 of 11 are the very same, in the same order. What differs is the closed function round them and the line that hangs them.
- 200,000 made-up questions with the real engine, every second one frozen, asked of the old file, of the part and of the two scripts as the page has them: no answer differs, nor how often the engine is asked. Two faults laid in as a control were seen 902 and 3,539 times.
- 709 breaks, each run against the tests as they are written: 678 are seen. The 31 others were read one by one and change no answer (a `+` before what is multiplied anyway, a text no one looks at).
  **What the choosing program had called seen was not all seen by the kept questions**: a smaller pool had lost two. Only the second round, against the written tests, showed it.
- **A stand-in that makes a figure of every letter it is handed** sees what the real engine passes over: a cell written `2.500000000` works out as `2.5` does.
- In a browser beside `main`: both downloaded files are the same byte for byte.

### Which old checks need what

| It loads | It needs too |
|---|---|
| `wired.js` (`check-wired.mjs`, which `tests/test_forks.py` runs) | `wired-controllers-follow-formula.js` before it |
| The text of `wired.js`, for "no page, no store, no clock, no chance, nothing run as a script" (`check-wired.mjs` line 16) | The text of `src/wired.ts` **and** of the made script. With the first line alone it is green and looks at one line. With the part's file alone it misses what is brought in from another file of the part, and `Math!.random()` |
| Every script of the page, for a second table of typed cells (`tests/test_grid.py`) | The files of every part (`packages/*/src/`), since this step |

- **A check that walks over every script is not safe because the made script is there too.** I took it to be, and the review showed `test_grid` holding less: a made script writes `"\t"` as a real tab, so a search for `.split("\t")` finds it in none of them.
  Lay the check's own planted line into the part, not a line of your own, and see it turn red.

