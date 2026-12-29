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

- **`apps/bridge/src/names.json` remembers what the scripts no longer say**: "moved, was `board-foot-words-three.js`". `node tools/bridge.mjs --write` on one side's list loses that of the other side, says nothing, and `--check` holds all the same.
  So both lists are handed to the program's own `listOf` (`tools/bridge.mjs`) as what stood before, and `listText` writes the new one. Then look that each name reads as one of the two sides had it, and that "moved" on its page is the sum.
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
