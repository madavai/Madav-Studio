# Notes from "Figures and dates" (steps 30 and 31)

For whoever moves the next part of the ground. What the program and the bridge do is on `docs/reference/how-the-move-goes.md`; here is only what was learned.

## How the program served

| What | What it was |
|---|---|
| **The whole way with the program** | Row 2 (rounding) as the plan has it; row 9 (a written figure read) with `--lines 9:91-95`; row 8 (a number written the same way) with `--lines 8:96,147-156`, so that `ease` leaves with those who use it. |
| **Its half that serves a cut made by hand** | `--only mark` gives a hand-cut file its row and marks it. `--only carry,bridge,build,mark` carries a whole file whose stretches were cut out by hand. |
| **What it asks of a hand-cut file** | Its first line reads `// Cut out of <old file> (step <n>, tools/move.mjs)`. Say behind it that a hand did it. |
| **Changed files** | It stops at every changed file it did not write. All at once: `--also "$(git status --short -uall \| cut -c4- \| paste -sd,)"`. |

- A value at the top of a file of the part that the builder cannot leave out (`Object.keys(...)`) went into every made script, and the program refused two rows for it. `/* @__PURE__ */` before the call mends it: only the script that uses it holds it.
- `npm install` is needed twice for a new part: when it is made, and when `apps/bridge/package.json` names it.

## The refusals, and what answered each

| Row | The program's reason | What was done |
|---|---|---|
| **1**, units of length | Its names are hung while the script loads, and it stands between the marks of a downloaded file | By hand. Its four names were on the bridge's list already (`canvas.unit` and three more), so no new name was needed. It is a script of its own right after the canvas, in no list of a downloaded file. |
| **31, 1**, `exact.js` | Its values `K` and `S` are used on both sides | By hand. The adding stays as `exact.for-ground-counting.js`, right after `exact.js`, and hangs itself on `PORTAL.exact`. |
| **31, 2**, `stamp.js` | None, but its thin line would have made the moved part ask the shared name | By hand, the same way: the drawing stays as `stamp.for-object-chart.js` and hangs itself on `PORTAL.stamp`. |
| **3** | Its values would be there before the whole canvas | Stays. It asks the page's list of currency signs, and four names of `cells.js` and `formula.js`. |
| **4** | `DAY0` and `MON` are values others use | Stays. It asks the page's signs and language, the formula engine, and the table's own cleaner. |
| **5, 6** | None at the cut | Stay. They need the live state `E` of the editing screen, row 6 seven more names of it. |
| **7** | Five values others use, one of them set while the script loads | Stays. It asks the formula engine's own readers and errors. |
| **10** | `PART` is a value others use | Stays. It asks `GROUPS`, `key`, `of` and `PARTS`, which stay in `periods.js`. |

**An old file that stays can hang its names on the home of a moved one.** That is the clean way out where one closed function holds two parts: the made script offers the home, the old file stands right after it. The list of names grows by what the old file hangs.

## What the next one has to know

- **The adding has not moved.** `exact.ts` has its own copy of `units`, four lines, because `plain` asks it. The step that moves `exact.for-ground-counting.js` makes the two one, and takes the names `exact.S`, `exact.add` and five more with it.
- **The mark of the rules.** `exact.js` is one of the files of `RULED` (`engine/build/portal.py`). Its text now holds the bridge's own code and the part's, so a change of either is another mark, and each kept source with a formula is worked out once more when it is opened.
  Nothing is said where no figure differs (`fmRules` in `shell/documents.js`). The adding stands in a file of its own now, so that file's name was added to `RULED`: a mend of it is still seen. Whoever cuts a piece out of one of these files does the same.
- **A made script is not shortened.** The old page builder renames what nobody outside a script asks for (`engine/build/shrink.py`), and does not follow what the bridge's own code is written in. It leaves such a script as it is, which is safe.
  Each made script brings the bridge's 2 KB with it: the page grew by 5 KB in six scripts, a downloaded file by 10 to 13. `tests/test_shrink.py` is red for it: it expects every script to be renamed.
- **A made script runs where the old scripts run.** The bridge first asked for `Object.hasOwn`. In a browser without it the home was empty, and nothing here had shown it. `apps/bridge/test/what-a-browser-needs.test.ts` holds it now: every made script runs with the newer functions taken away.
  A part is held by it as soon as it is carried: no `?.`, no `??`, nothing of the last years.

## Which old checks load one script alone

A check that loads one old script by itself is red as soon as a piece leaves it, and right once it is handed the script beside it, unchanged otherwise.

| It loads | It needs too |
|---|---|
| `canvas.js` | `canvas-model-rounding.js` before it; `canvas-guides-units.js` after it where it asks for a unit |
| `homeplan.js` | `homeplan-number-written-same.js` and `homeplan-written-figure-read.js`, before or after it |
| `exact.js` | `exact.for-ground-counting.js` right after it, where it adds |
| `stamp.js` | `stamp.for-object-chart.js` right after it, where it draws the line |

- **This project's own checks do it too.** `tools/move.test.mjs` and `tools/bridge.test.mjs` took the real `exact.js` and `homeplan.js` as their material, and four of them are red once those have moved.
  What a check needs of an old file it keeps beside itself: the two old texts stand in `apps/bridge/test/proof/before/`.
- **A check that hands a script its own `PORTAL` as a function's argument** has to hand it `window` too: a made script finds the shared name through `window` alone (`new Function("PORTAL", "window", text)(X, { PORTAL: X })`).
- To know which are right without touching one: run it with a small file under `NODE_OPTIONS=--require` that adds the made script as `templates/exact.js` is read.
- `check-totalacts.mjs` and `check-twice.mjs` each start four workers of up to 2 GB. Beside other checks the machine runs out of memory, and a check that was fine is red.
- The app's pages stand in shadow roots. A comparison of "every element's words" that does not go into them compares ten texts and says "the same".
- **A check that stays right can hold less.** Where a script goes on without a word when a name is missing (`exact.add ? … : a + b`), a check that loads the old script alone is green and proves nothing of what has left. Put something there that throws when it is asked for, and run every green check once.
- **Run all of them, not those a search finds.** Some load a script through another file (`sourcekit.mjs`, `panelstates.js`, `check-template.mjs` for `test_brand`), and one that is started without its arguments ends well and has checked nothing. All 176 take about a quarter of an hour, two at once.

## The time it took

About an hour in one session, 29 December 2026. Cutting, writing and carrying the six pieces took the first twenty minutes. The rest was proof: the old checks beside `main`'s, the blocks of the walk, and the two builds compared in a browser.
