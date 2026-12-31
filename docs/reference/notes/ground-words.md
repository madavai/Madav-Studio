# Notes from "Words and the look", moves 1 and 2 of 6 (steps 32 and 33)

For whoever moves the next pieces of this part (steps 34 to 37), or another part that is mostly words. Only what is new beside `docs/reference/notes/ground-figures.md`.

## How the program served

| What | What it was |
|---|---|
| **The whole way with the program** | One row of twenty: `profile.js` (step 33, row 10), as the plan has it. |
| **Its half that serves a cut made by hand** | Eighteen others: `--only mark`, then `--only carry,bridge,build,mark`. It wrote every carried file, made script, name and row. |

**Why so few.** A piece of words is mostly a table, and the program hands on functions alone. The rest is a function that uses a small helper of its closed file (`num`, `fin`, `isObj`), or a list handed to the app's dictionary while the script loads.

## The refusals, and what answered each

| The program's reason | What was done | Where |
|---|---|---|
| **A table is no function** | The cut file offers the table itself, and the old file reads it once where the table stood: `var LEFT = PORTAL.cut….LEFT_OUT;`. The same object is used by all, as before. It holds because the made script is read first, which the program's own rule proves. | `deckread`, `fhow`, `fpicks`, `judge`, `masters`, `newer`, `notice`, `filters` |
| **It uses a helper that stays** | The piece has its own copy of a helper of one line, as `exact.ts` has of `units`. | `board`, `handle`, `figs`, `filters`, `masters`, `notice` |
| **It asks something that has not moved** | The old line asks, and hands the answer in: the theme's accent, the canvas's rule of what can be read on a colour, the word of a period, how a label stands inside a sentence. | `brand`, `pivot`, `datarules`, `fpicks` |
| **It hands words to the dictionary while it loads** | The line `lang.more(…)` stays in the old file, at its moment. Only the list has moved. | `dyes`, `gridsheet`, `filterways`, `newer`, `fhow` |
| **It stands between the marks that leave it out of a downloaded file** | A script of its own, with its tag by hand, before the script that asks it, without `data-part`: so no downloaded file carries it. | `datarules`, `filterways` |
| **It is on no page yet** (`judge`, `masters`, `newer`) | Its cut file stands under `beside` in the one list, before the old file. No built file changes. | |

## What stays, and why

| Row | Why |
|---|---|
| **32, 3**, `cells.js`, its two tables of sentences | They could go, and stay by decision until `cells.js` itself moves. Nearly every old check loads the canvas by itself: 27 more of them would have needed a line for fifteen lines of sentences, and the mark of the rules (`RULED`) would have changed. |
| **32, 2**, `brand.js` in part | What the browser keeps and the page's own texts: `own`, `dress`, `adminOwn`, `siteOwn`, `merged`, `texts`, `accent`, `split` and what runs as it loads. They need the page, and two values that change (`BUILT`, `ACC`). The cleaners of a web address (`address`, `siteClean`) are no words. |
| **33, 5**, `judge.js` lines 460-644 | The sentence of a rule is put together and read back by the rule's own cleaner, tables and finders (`loose`, `lite`, `BY`, `OPS`, `colOf`, `pairOf`, `cond`, `why`), which belong to counting, and by `PORTAL.phrase`. Half of it changes a rule (`choose`, `more`, `less`). It goes with `judge.js`. |

The program marks a stretch as moved whole in `where-every-file-goes.md`, also where a part of it stayed. The rows of `brand.js`, `judge.js` and `judge-rule-sentence-read.js` were put right by hand, allowed by the coordinator.
**`node tools/move.mjs 32 --only mark` and the same for 33 write "(moved, step …)" behind the first two again.** Who runs them, also after `main` was taken in, takes those words out again.

## What the next one has to know

- **A name of the front door has to be the only one of its kind in the whole part.** Half of the old pieces call their function `say` or `says`. The keys a hand-cut file hangs (`SHARED_NAME.cutX = { boardSays: says }`) are the names the program asks of the front door, so a clear name is chosen there. A piece the program cuts keeps its old name: `say` and `line` are the profile's, and are taken.
- **Look for a second name at the end of a table's statement**, such as `TIDIES` behind the sentences of `cells.js`. The build sees it in a joined script, by its doors. A closed file has none. This finds them all: `npx tsc --ignoreConfig --allowJs --checkJs --noEmit --target es2023 --lib es2023,dom <old file>`, its lines with "Cannot find name", beside `main`'s.
- **A key that stands twice in an old table** is an error in TypeScript. The later value has always answered, at the place of the first: write it so, once. One such stands in `HOW_TAKES` (`base`), and is an old fault of the app: the card of LOG says of its base what OFFSET says of its first cell.
  LOG's own words were in the old table and never shown, and have left the code with the move. For whoever mends it: "The base", "La base", "La base"; "10 when it is left out.", "10 si elle n’est pas donnée.", "10 si no se indica."
- **A table made by a call** (`.map`, `.concat`, `Object.freeze`) at the top of a file needs `/* @__PURE__ */`, or it goes into every made script. `FILTER_READY` and `HOW_KINDS` have it.
- **No colour may stand in a part**, also as a value, and the shape check takes a function named `rgb(` for one. The neutral colour of a company without a brand is handed in by `brand.js`.
- **The bridge's builder writes every accent as a sign** (`\xE9`). What is said is the same; the text of a made script is not. A check that looks for French in a script reads `packages/ground-words/src/` instead.
- **A guard that looks idle is not.** `String(fr || "")` in the notice's sentence was left out, for every frame is there. But `{…}["constructor"]` is there too, in every object, and the old line said nothing for it. TypeScript does not see it.
  What finds such a thing: ask the old lines and the new ones the recorded questions again, one value at a time changed for an odd one (`"constructor"`, `"__proto__"`, `null`, `NaN`, a list), and compare. 304,825 questions take four seconds.
- **Eleven old checks also read the text of the file they load**, for "no page, no store, no clock". A line that has moved is not in that text any more. `test/values-alone.test.ts` reads every file of the part for it, by the names in its code, so a sentence may say "Date". A new piece is held by it as soon as it stands in `src/`.
- **Large tables are held by a print** (`test/old/tables.json`: how many texts, and a mark over all of them, letter by letter and in order), so that the words do not stand twice.

## When another move was merged first

Counting (step 38) was merged while this one waited. Both had written the same eleven files. What worked, on 29 December 2026:

- **`apps/bridge/src/names.json` remembers what the scripts no longer say**: "moved, was `board-foot-words-three.js`". `node tools/bridge.mjs --write` on one side's list lost that of the other side, said nothing, and `--check` held all the same.
  Since step 302 it says so, and `node tools/bridge.mjs --write --with <the other side's list>` keeps what both know. The other side's list: `git show origin/main:apps/bridge/src/names.json > <a file outside the project>`.
- `docs/reference/where-every-file-goes.md`: take `main`'s, then `--only bridge,build,mark` for each step writes this side's rows and counts again. Then the two rows above.
- `apps/bridge/package.json`: the program writes a part into it only when it carries a piece for the first time. Take `main`'s, add the part's one line, then `npm install` makes the lock file.
- `scripts.json`, `slice.py` and `shell.html` came together without a conflict; `python3 -m engine.scripts --check` holds them. The built page is built anew, never taken from a side.

## Which old checks need what

- **A check that loads one old script by itself** needs its made script before it, as the first notes say. The name is that of the cut file: `ls old-studio/templates | grep "^<name>-"`.
- **Three read words as text**, and are pointed at their new home: `tools/help-book.mjs` (the lists the Help names things by), `tests/test_wordsonce.py` (every list handed to the dictionary is read, so that no word stands twice with other words) and
  `tests/test_opendeck.py` (the table of what is left out).
  Steps 34 to 37 move more such lists (`tcards`, `tguide`, `quickbar`, `sortcard`, `sourceout`, `sourcepaper`, `versdiff` hand theirs in the same way): the first of these checks names some of them and is red, and loses the others in silence, as it would have lost `filterways`: its reader is given each new file.
- **To find a check that stays right and holds less**: put a call that writes a line and throws in place of every missing name, and run each green check once. The name of that call must be a bare one (`typeof __miss`): some checks hand a script a `window` and a `globalThis` of their own, and in those a trap on `globalThis` is never seen.

## The time it took

A little over an hour in one session, 29 December 2026. The two steps were cut, written as TypeScript and carried in the first half of it. The rest was proof, most of it running beside the work, and a second, clean build after row 3 was decided.
What would have been quicker: to count, before the first cut, which old checks load the file a row is cut out of. That count decided `cells.js`.

## Move 3 of 6 (step 34)

Only what is new beside the two moves above.

### How the ten rows went

| Rows | What was done |
|---|---|
| **1, 3 to 8**, the lists handed to the dictionary | By hand, as in the first two moves: the list has moved, the line `lang.more(…)` stays at its moment. The program refuses all seven for that line. |
| **2**, `register.json` lines 2-4 | By hand. It is no script, so the program refuses it whole. Its frames, its kinds of data and the words a typed sentence is read by are a part's tables now; `take` in `register.js` puts them back into the register before it cleans it. |
| **9**, `kpihost.js` | By hand, in part: `mineOf`, which gathers the words, has moved as `ownWords`. `own`, `ownTitle`, `words` and `ownData` stay: they ask the page's elements and the list of open pages (`BLOCKS`). They go with `kpihost.js`. |
| **10**, `plot.js` | By hand: `less` and its six lists of words. `LATER`, `mute` and `RO` stood in the same lines and stay: they say nothing about a name. |

### What the next one has to know

- **A value file (`.json`) can give up a part of itself** where the one line that takes it in is in a script the bridge reads. A line written straight into `shell.html` is not read, so a name asked for only there counts as asked by nobody and is not hung.
- **A script whose lines on the page an old check reads** (`shell-register`) is left as it is: the made script gets a tag of its own right before it.
- **The program carries only what was cut out of a script.** For the piece of `register.json` three things are done by hand: its carried file is written, the cut file is deleted, then `node tools/bridge.mjs --write`; and its two rows in `where-every-file-goes.md` with the three counts at its top.
- **A hand-cut piece needs `--only carry,bridge,build,mark` twice.** The first time it is refused: the bridge does not know the new name yet ("is carried, and the list does not know that it has moved"). That run writes the name on the list, and the second one carries. Nothing is to be laid beside with `--with`, whatever the sentence says.
- **`--only mark` writes "(moved, step 34)" behind the row of `kpihost.js`**, of which a part stays. Who runs it again puts the words "in part" back, as for `brand.js` and `judge.js`.
- **Two holes stood in the list of `sortcard.js`** (`, ,` between two sentences). The dictionary passes over a hole (`forEach`), and TypeScript refuses one: they are left out.
- **The third place of a frame** is "m" or "own" (`src/languages.ts`): "own" says that what stands in it is a name a person gave.
- **A test that keeps old answers can miss a word.** Of 408 breaks made one at a time in the lists of `less`, 170 were not seen by the first 817 questions. One question for each word, beside a word it changes the answer of, found them all.

### What steps 35 to 37 will need

- `shell/languages.js` (`shell-words`) hands over the largest list. `tests/test_wordsonce.py`, `tools/help-book.mjs`, `tools/check-fhow.mjs` and `tools/check-newer.mjs` read it as text, each by its own pattern, and look at a list under its new home only when they are given its name.
- `shell/speak.js` holds the dictionary itself: what `more` does with a list (it keeps each entry as it is handed, and speaks it at once) is what every table of this part leans on.
- `fwords.js` and `present/words.js` are lists like the seven here.
- `working.js` (step 35) says its sentences by the register's frames (`work…`), which stand in `REGISTER_FRAMES` here now.

### Which old checks need what

| It loads | It needs too, before it |
|---|---|
| `register.js` and hands it `register.json` | `register-json-sentence-patterns-names.js` |
| `register.json` alone, for its `frames` or its `phrase` | The same made script, or the part's own file |
| `tcards.js`, `sourceout.js`, `sourcepaper.js` with a dictionary (`shell.lang.more`) | Their made scripts. `sortcard.js` and `versdiff.js` hand their words over only where a dictionary stands, so no check needed theirs |
| `views/lib/widgets/plot.js` and asks whether less is better | `views/lib/widgets-plot-whether-less-measure.js` |
| `views/lib/kpihost.js` | Nothing: no check asks for the words of a page's data without the whole app |

- **Read as text, and pointed at their new home**: `tests/test_wordsonce.py`, `tests/test_sourceout.py`, `tests/test_phrase.py`, `tests/test_notice.py`, `tools/help-book.mjs`.
- **The order of the scripts in `shell.html`** is held by `tests/test_sheetface.py` and `tests/test_versions.py`: they are red for every made script put between, and each is given its line.
- **Right, and holding less**: `tools/check-fhow.mjs` and `tools/check-newer.mjs` look whether a word is said elsewhere with other words, `tests/test_filefoot.py` for words that are gone. None turns red when a list has left; each is given the new file.

### The time it took

About an hour and a quarter in one session, 29 December 2026, part of it beside step 302. The pieces were written and compared in the first quarter of it. The rest was proof.

## Moves 4 to 6 of 6 (steps 35 to 37), the last of this part

Only what is new beside the moves above.

### How the five rows went

| Row | What was done |
|---|---|
| **35, 1**, `working.js` | By hand: `say`, `rows` and the list `HOW` moved as `workSay`, `workRows`, `WORK_HOW`. The hold, its card and its timing are the screen, and stay. |
| **36, 1**, `shell/languages.js` | By hand, whole. The made script has the old name, so a check that reads the file by its name still finds it. The one call that hands the lists over stands alone in `templates/shell-words.js`, right after it in the same script. |
| **37, 1**, `fwords.js` | By hand: its lists moved, its two calls stay at their moment. There are two, and the order counts: a later word takes the place of an earlier one. |
| **37, 2**, `shell/speak.js` | By hand, in part: how a text is said moved as `speaker` (`src/speak.ts`). Below: what stays, and why. |
| **37, 3**, `present/words.js` | By hand: its lists moved, the call stays. |

The program refused all five. Its sentence for `languages.js` and `fwords.js` ("neither its door nor the shared name says that anything is asked of it") means: the script calls, and is never called.

### What stays in `speak.js`, and why

| What | Why it cannot be in the ground |
|---|---|
| The watcher (`trText`, `trAttr`, `trTree`, `watch`, `held`, `tSays`) | It reads and writes the page's texts and hovers |
| Whose words stand where (`OWNS`, `ownAt`), `like`, `told` | They walk the page's elements |
| `langSet`, the language kept in the browser, the page's `lang` mark | They ask the browser's store and the document |
| `lang`, the language in use | `shared.js` and `slides.js` read this one name. The speaker asks for it each time, so there is one |
| `PORTAL.shell.lang` itself | It puts the two halves together |

They go with the shell. `speak.for-process-presentation.js` (notes and captions) waits for step 141; it is a part of the shell's script still, and the built page was the same byte for byte after that cut.

### What the next one has to know

- **A piece that remembers something moves as a maker.** `speaker({ now, words })` gives a set of functions round one memory, and the old file makes one. Nothing stands at the top of the file that remembers, so the ground stays clean of it.
- **What a place answers is handed in as a thing with one question**: `{ matches }` for where a text stands, `{ has }` for whose words they are. The part never sees an element.
- **How to know that it is the same**: the TypeScript was made from the old lines by a program that adds types alone. Take the types off with the builder, and compare name by name: 41 of 41 pieces of the speaker are the very same statements. The list of words differs from the old file in 22 of 3,610 lines, all of them types and names.
- **The doors caught a name that was taken**: `RULES` is `documents.js`'s. All parts of a joined script share one function, and a second `var` of one name would have replaced it without a word. Run `python3 -m engine.doors` before anything else.
- **A made script can stand in the tag of the script that asks it**, before it. The page may have 120 script files (`tools/perf/budgets.json`) and has 117. A tag of its own for each made script would soon reach that.
- **A new name for the bridge's list**: the list takes a name only from an old script that hangs it. For a whole file that offered none, write the hanging line into the old file first, `node tools/bridge.mjs --write`, then carry it.
- **`node tools/move.mjs 36 --only mark`** marks the row of `languages.js` rightly. The rows of step 37 were written by hand: it would mark `speak.js` whole.
- **Two holes stood in the app's list** (`, ,`). The dictionary passes over a hole; they are left out.
- **`PORTAL.words` was not touched.** No row names it. The part gets it handed in, and `ingest.js` hands its worker the same text as before.

### Strict

None of the five said `"use strict"` but `working.js`. The pieces write only to what they made themselves, and none asks for `this`: strict changes nothing in them.

### Size

`shell-words` grew by 63 KB (6 in a hundred): each accent is written as a sign, and a made script was not shortened then (it is since step 310, `the-bridge.md`). A downloaded presentation grew by 70 KB of 6.6 MB, a downloaded dashboard by nothing.

### Which old checks need what

| It loads or reads | It needs |
|---|---|
| `working.js` | `working-said-sentences.js` before it |
| `shell/languages.js`, to have the lists handed over | `shell-words.js` right after it |
| `shell/speak.js` | `shell-speak-rules.js` before it |
| `fwords.js` | `fwords-french-spanish.js` before it |
| The French or Spanish in the text of `languages.js` or `fwords.js` | `packages/ground-words/src/languages.ts`, `fwords.ts`: in a made script an accent is a sign. English is found in both |

**A check that reads every file names none**, so a search for a file's name does not find it. `tests/test_names.py` was missed that way: it knows allowed sentences by their letters, and did not know them again in a made script. It reads the parts themselves now.
A check that reads the words with `JSON.parse` and passes over what it cannot read loses the French without a word (`check-fhow` did, and was red only for two words of a beginner).

- **A name made for the bridge can meet a check's own search word.** The walk's block SF2 plants notes named "Said…" and looked for any such word in a downloaded file. It found `cutFiltersFilterSaidWords` and `cutPivotSaidSentences`, and was red from steps 32 and 33 on. No unit check showed it: only the walk. It looks for its own five notes now.
- **The name of a carried file follows the file's own name, without its folder**: `shell/languages.js` is `cutLanguages`. `tools/move.test.mjs` holds it.

### The time it took

About an hour and a quarter in one session, on 30 and 31 December 2026, with a pause between. The pieces were written and compared in the first half. The rest was proof.

## Since step 41: seven of its made scripts hold a second part's piece

`pivot-said-sentences.js`, `judge-rule-sentence-read.js`, `masters-sentences-three-languages.js`, `newer-sentences-three-languages.js`, `filters-filter-said-words.js`, `profile-findings-facts-said.js` and `datarules-check-result-said.js` also hang the rules of `packages/ground-counting`.
One carried file of the bridge brings both in, under one name. This part knows nothing of the other; the old file hands the words over, and `ground-counting` brings in their types alone.

- Whoever takes the last lines of one of these old files brings each in from its own part. The made script goes when both are unasked. More: `docs/reference/notes/ground-counting.md`, "Move 4 of 5".
- A word renamed here is renamed in `ground-counting` by its types: `npm run types` says so.
