# Notes from the bridge's safety step (step 302)

For whoever moves the next part, or changes the bridge. What the bridge does is on `docs/reference/how-the-move-goes.md`, "How a part is put on the bridge"; here is only what was learned.

## Which old scripts were strict before their pieces moved

| Strict | Not strict |
|---|---|
| `blocks`, `board`, `brand`, `canvas` (said once in `canvas/model.js`, for all its parts), `datarules`, `deckread`, `dive`, `dyes`, `fhow`, `figs`, `fpicks`, `gridsheet`, `handle`, `judge`, `masters`, `newer`, `notice`, `profile` | `exact`, `filters`, `filterways`, `homeplan`, `pivot`, `stamp` |

- The pieces of the six on the right are strict now and were not before. Nothing in them answers differently: they write only to what they made themselves, and none asks for `this`.
- To know it of a script: `grep -n '"use strict"' old-studio/templates/<file>`. About forty old scripts say nothing, `ledger.js`, `ingest.js`, `sources.js` and `periods.js` among them.

## What strict changed

The old lines, the made scripts as they were and the strict ones were asked the same 361,430 questions (353,386 of them could be put to the old lines word for word): those recorded in `packages/*/test/old/`, and each again with one value at a time changed for an odd one, and with everything handed in frozen. Two answers changed, and both are the old Studio's own again:

| Function | Handed | The old lines, and now | In between |
|---|---|---|---|
| `level` (`dive.js`) | a text, a figure or yes/no where the description of a chart belongs | stop: "Cannot create property 'dims' on …" | gave it back as it was |
| `terms` (`brand.js`) | a word the build has as a bare word (or a figure, or yes/no), given in French or Spanish alone | stop: "Cannot create property 'fr' on …" | left the French or Spanish out |

- **A part's own tests cannot see this.** A file with `import` in it is always strict, so `packages/*/test` asks the strict function also while the made script is not. What a made script does is asked of the made script: `apps/bridge/test/strict.test.ts`.
- What else strict changes is no danger here: a name set without being declared, a function declared inside a block, two parameters of one name and a number with a leading nought are refused by the build of a part before anything runs.
- When `dive.js` or the words of trade move on and their made scripts go, the two tests at the foot of `strict.test.ts` go with them, or are asked of the new one.

## What the builder does with "use strict"

Told by its own switch, or by a line in what it is handed, it writes it before the function. One script of the page holds several files (`shell-exact` holds three), so all of them would become strict. `strictly` in `tools/bridge.mjs` puts it inside, and stops when the builder's text no longer begins as it does today.

## The check of the downloaded files

- **The names list says too much for it.** A script that hands a home on whole (`return PORTAL.canvas`) is counted as asking for all that hangs there. `cells.js` and `dsteps.js` do, and use no unit. So a name under a home counts only where the script's text says its last word.
- **What it does not see**: a script of a page the file does not hold is left out as it is written (`PORTAL.from`), and the later functions of a formula go only where one is used. So a made script in the script of one page, asked for by another, is not noticed.
  Nor is a script written straight into `shell.html`. None asks for a moved name today.
- A made script that goes into some files only (`asked`) is right for the scripts beside it, or for those the same letter asks for (`by`). A script that every file has may not ask for it.

## Two moves side by side

Nothing is done by hand any more but this: keep the other side's list outside the project before the two are brought together, and name it with `--with`.
A name that has moved, that nobody asks for any more and that no carried file names can be lost without `--check` noticing it. `--with` keeps it.

## The mark of the rules

`exact.js` is one of the files of `RULED`, so any change of the bridge's own text changes the mark of the rules (`PORTAL.RULES`), and each kept source with a formula is worked out once more when it is opened. No figure differs.
Whoever changes `apps/bridge/src/index.ts` or how the scripts are made says it in the pull request.
