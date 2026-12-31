# Notes from "The switchboard" (step 57)

For whoever takes out what is left of `core.js`, `register.js` and `register.json`, or moves another closed file that keeps something. Only what is new beside the notes of the moves before it.

## What moved, and what stays

| What | Where it is now | Goes with |
|---|---|---|
| **The table's rules and its switches** (`core.js`) | `packages/ground-switchboard/src/core.ts`, made by `switchboard(…)` | |
| **The descriptions cleaned, held and guarded** (`register.js`) | `src/register.ts`, made by `descriptions(…)` | |
| **The table itself**: 5 groups, 81 rows (`register.json`) | `src/register-table.json`, letter by letter | |
| The sections of a design theme: their cleaner and five questions | Still `core.js` | Design theme and templates |
| The galleries' cards (`GALLERY`, `gallery`) | Still `register.js` | Steps and motion |
| The library of combinations, the sentences, the suggestions, the search | Still `register.js` | Find, ideas and help |
| The 469 descriptions, and the theme's own six sections | Still `register.json` | The content; Design theme and templates |

- **The old file makes the part's object and hangs its own names on it.** `core.js` calls `PORTAL.cutCoreSwitchboard.switchboard({ company, cleanSect })` once, adds its five functions and hangs that very object as `PORTAL.core`. `register.js` does the same.
  So there is one object, as before: `PORTAL.core.tab` and `PORTAL.register.reg` stay live, and none of the scripts that ask had to change.
- **What others set is a question, never a value**: `company: function () { return P.company; }`. The switches in use change while the page runs.
- **`cleanSect` is handed in**, for the plan gives it to the tools. The table cleans it with every row, so whoever moves the tool hands its own cleaner to `switchboard`.
- **The part's own small helpers stand twice** until the old files are gone: `isObj`, `text`, `copy`, two patterns, and the one line that finds the table or the register in use.

## The refusals, and what answered each

| The program's reason | What was done |
|---|---|
| "something before it in its file is done while the script loads", "GALLERY is no function", "begins or ends inside a function" | By hand, as the table's rules went: what moves is a function that makes the whole, called by the old file. |
| "core.for-tool-themes.js is cut out of it first" | That file was not made: what is left of `core.js` is that file. The program carries nothing for such a row, so the carried files are by hand, then `node tools/bridge.mjs --write`. |
| **`"core.tab"` is asked for, and no moved part offers it** | The list reads a name under a home only where it is written out. The old file says it: `P.core = C; P.core.tab = null;`, which is what it holds at that moment. |
| `register.json` is no script | Its rows were taken out by a program that lays both files together again and compares. |

## What the next one has to know

- **A script file is counted.** An older check holds a ceiling of 120 for the page, and 117 stood there. A made script put into a tag that is there already adds none: `core-switchboard.js` stands in `shell-core`, `register-descriptions.js` in the tag of the register's words.
  The tag `shell-register` is read by an old check as it is, so nothing goes into it.
- **A value file of a part** (`import TABLE from './register-table.json' with { type: 'json' }`) is taken by the types, the tests and the builder. The builder keeps a row on its line, so the page did not grow by an indentation.
- **Take the table's shape along.** The file keeps `core` round its groups and rows. So an old check that reads `["core"]["rows"]` needs another path and nothing else: 32 of 38 did.
- **`take` lays the rows into a register that brings a `core` without them.** What is handed in goes before. A register with no `core` at all gives an empty table, as before.
- **A question handed in is one call more, and calls are counted.** `tests/test_budgets.py` holds how many functions one press of a key may call: 30,000 for a nudge on a slide, and `main` stood at 29,765.
  The first form of `now` asked for the company and then called `isObj`, as the old line did, and the nudge counted 30,157: one call more, 392 times. The reviewer found it. `now` looks at the switches itself since then, and the count is `main`'s again.
  This check names no script, so no search finds it. Run it, whole and alone, for every piece that is asked often.
- **None of the three files goes into a downloaded file**, and none is one of the files of the mark of the rules.
- **Who asks while the page loads**: `brand.js` alone, and only `clean`, where switches are kept in the browser. The table is empty until `register.take`; nobody asks for a capability before it.
  To record it, wait until no question comes for some seconds. A fixed wait cut the list off on a busy machine, and looked like a difference.

## Which old checks need what

| It loads | It needs too, before it |
|---|---|
| `core.js` | `core-switchboard.js` |
| `register.js` | `register-descriptions.js` |

- 16 programs and unit checks load one of the two by themselves; all are red at once, as they load, none in silence.
- **Right, and holding less**, each with a line that makes it whole: `tools/check-core.mjs` and `tools/check-register.mjs` (no page, no clock: the text of the two old files), `tests/test_bringin.py` (a word that is gone), `tests/test_filefoot.py` (words that are gone, in the register's text),
  `tests/test_slice.py` (the names that never go into a downloaded file), `tests/test_example_rows.py` (whether a note's words stand in the code: a made script that holds a row's name answers for the code), and in `check-core.mjs` the search for `"core": {` in the page, which the theme's sections answer alone now.
- **`tests/test_core_engine.py` reads all scripts and plants faults in a copy.** The table is laid back where it reads its files (`tree`), in one place, and every planted fault works as before.

## How it was proved

- The TypeScript was made from the old lines by a program that adds types alone, and compared statement by statement.
- Odd values were put at every place of a row, a table and a description, and the old and new files asked the same.
- The kept questions were chosen by breaking the piece at one place at a time. The unseen breaks are the list of the questions still to write: one letter too many, a list one entry too long, sixty days over the end of a century.

## The time it took

About an hour and a half in one session, on 30 and 31 December 2026. The two pieces were written, compared and carried in the first half hour; the rest was proof, and the lines for the older checks.
What cost most was not looking first at how the older checks open `register.json`: the plan said that each needs its path alone, and six do not.
