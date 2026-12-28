# DC2: a column's card, the deeper profile, the changes, and Change it (the worker's brief)

Written 23 December 2026 by the data build's fifth coordinator (`session_01AxkzwaS5fEBkp1SgDSqFz3`). The second part of the
owner's observation D-27 (`docs/handoff-data.md`, "a column's card says much more (D-27)": his words, his picture, the proposal he
said "yes" to, sections 4 and 6). DC1 is merged (#801, f9c15e93). Read `CLAUDE.md`, `AGENTS.md` (your role: worker),
`.claude/rules/data-column.md` with its reference, `.claude/rules/data-page.md`, `.claude/rules/data.md` (the one profile; the
checks; volume), `.claude/rules/everywhere.md`, `.claude/rules/checks.md`; `docs/briefs/DC1.md`, `docs/briefs/DA.md`. Decisions
9330 to 9341. Branch `claude/da-dc2`.

## The owner's words

"This is an interesting capability, showing details on the right bar for a column, but I think we can show more details, which
helps the user, than just a few ... What other properties of this column can be shown there?" To the proposal: "yes".

## What the owner sees after DC2

1. **Profile, by what the column is** (the section stays short: the facts of today first, the rest under them):
   - **a grouping**: every value with its count and its bar, not three, with a field to search them where they are many; a click on a
     value shows only its rows; values that are probably one ("north", "North ", "NORTH") named together, with their counts; the
     shortest and the longest;
   - **a figure**: total, average, middle value, smallest, largest, how many are zero and how many below zero, a small picture of
     how the values spread; the far-off values counted, with "Show them"; figures that were typed as words counted, with "Show them";
   - **a month or a day**: the first and the last, a small picture by month, the months with nothing in between, named;
   - **an ID** (nearly every row another value): how many values stand more than once, with "Show them";
   - **empty cells**, for every kind: how many, with "Show them".
2. **Changes** (only where there is something to say): how many cells of this column were changed by hand, that it was renamed and
   from what, that it came new with the newest file or is not in the newest file.
3. **Change it**, for a column of one's own, in place of "To change it, remove it and add it again.": opens Add a column filled in as
   the column was made; its button says Change; the column keeps its key, so every chart, filter and tile that draws on it stays.
   The Formula's sentence says what THIS column does ("Sales minus Cost, worked out for every row."), not an example of what one
   could make; Add a column's own line keeps its example.

## What to build, and where

- **The facts come from the one profile** (`templates/profile.js`), grown, asked for one column (`one`): the middle value, the spread
  (a fixed number of steps), the far-off values by one fixed rule written in words in the reference, the look-alikes (the same
  letters and digits with capitals, spaces and punctuation aside: ask the rule `PORTAL.sources.header` has if it fits, never a
  second), the values twice. Never a second reader; About this data and Bring your figures say what they said, word for word.
- **"Show them" is the grid's own state** (`only`, `filters`: `PORTAL.grid.only`, the way the card Checks shows its rows), with the
  one way back; never a filter of another kind, never a change to the data.
- **The small pictures are the app's own look** (the card's bars of today, the house tokens), light and dark, with the figures said
  for a screen reader; never a second chart engine.
- **What is off is not said twice**: where the section Checks already offers a check for the same thing, the profile's line leads to
  it.
- **Changes**: from what is kept (`names`, `source.edits`, the columns waiting for a newer file). Where a count per column is not kept
  today, it is counted at a save from this step on and kept with the head as a small list by key; what was saved before is not
  guessed: say nothing rather than a wrong figure.
- **Change it**: the shell's one act beside `pages.column` and `pages.drop`; a change that would leave a chart without its column (a
  grouping turned into a figure) is refused in words that name the chart. Section 17's EN6 is changing the makers of the windows in
  `templates/shell/documents.js`: use Add a column's window as it stands on `main` when you build, and merge `main` often.
- The words in the three languages, the Help's entry of the card.

## Volume

At 250,000 rows by 12 columns opening a card asks what it asks today at once; what is dearer (the middle value, the spread, the
look-alikes) is worked out when its section is shown, once per list of rows (the ledger's `once`), never at a scroll, a sort or a
key; a grouping of 100,000 values draws only what shows. Guard by counts in `tools/perf/budgets.json` (`data.card`), never by time.

## What not to do

No format of a column (the table engine's: TE3); no tidying of values (merging look-alikes is a later step: here they are only
named); nothing on a dashboard; no row of Admin Control; `pgSheet` and `pgRetype`'s kept lists are TE1c's (if the count per column
needs a line in `pgRetype`, that line alone); `pgFar` is DH3's.

## Checks

A check that fails without each new fact (`tools/check-profile.mjs`, `tools/check-sources.mjs`): small tables with known answers. The
unit tests (all, again after your last change), `python3 tools/tokens.py --check`, `check-grid`, `check-datarules`, `check-help`,
`check-core`, `node tools/perf/budget.js`, build and commit `site/`, `python3 -m engine build --test`. With
`node tools/check-block.js`: DC1, DA3e, DH2, DA5a, DA3c1, DA4j and a new block "DC2: …" (each kind of column, Show them and back,
Change it with a chart standing on it, light, dark, French at 390 px). `beforeAppKB` is 6,600 and the page stood at about 6,550
after DC1: say what yours measures; past the ceiling, stop and ask.

## Done when

The pull request from `claude/da-dc2` into `main` is open, ready, mergeable, the rules written (one line each in
`.claude/rules/data-column.md`, in full in its reference), and you have reported to the coordinator: what is seen, pictures of each
kind (light and dark), the rule of far-off and of look-alike in words, the counts at volume, shared files, limits. No product name of
another company in any file. Do not merge.
