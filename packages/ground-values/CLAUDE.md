# ground-values

What this part does: what is kept is values, cleaned by one rule. Values in, values out: what a cleaner does not know is left out, and never guessed.

- The cleaners of a table (`src/cells-cleaners.ts`, `cellsCleaners`): a cell, its form, its edges, a rule of colour by value, a filter, a list or a tick, and the table's own values.
- A board of cards (`src/board-cleaning-moving-cards.ts`, `boardCards`): its columns, its rows and their table cleaned, and a card moved.
- The notes on a chart's points (`src/callouts-kept-note-notes.ts`, `notesKept`): what is kept of them, and which have their point now. How a point is named is the canvas's rule, and is handed in.
- A chart's description as a slide keeps it (`src/tabletools-chart-cleaner.ts`, `chartCleaner`). The canvas cleans a slide at every nudge: its two rules are taken once, as the canvas is read, and nothing may be put round them.
- Other parts use it only through `src/index.ts`, its front door.
- It is the ground (tier 3). It uses the types of `ground-figures` and no other part: the sheet, counting, words and keeping all ask the cleaners, and two parts may not use each other.
- It names no page, store, database, network, clock or chance (`test/values-alone.test.ts`). What a cleaner needs of others is handed in (`ask`), by name, and asked when the rule runs.
- **A cleaner that lets one thing more through opens a door; one that keeps one thing less loses a person's work the next time it is opened; one that reads a value otherwise changes a figure on every page.** So no limit, no pattern and no order of the keys changes without the owner's yes.
- A thing cleaned once more stays as it is; a test holds it on the kept questions of every cleaner. One case is otherwise, as in the old lines: a board's name or a note cut right behind a blank loses that blank the next time.
- No colour and no currency's sign stands in a file of this part: a test makes one from its number.
- The made script `cells-table-rules.js` holds the table's cleaners and is one of the files of the mark of the rules: a change of `src/cells-cleaners.ts` works every kept source out anew, once, as it is opened. No other piece goes into that script.

What never changes:

- **A table**: as many rows, columns and letters as it is handed (`LIMITS`); the forms, kinds and names of the lists at the top of `cellsCleaners`; a list of 30 values at most, 60 colours in a filter, figures up to 1e15 either way, merged cells never over one another.
- **A board**: 2 to 5 columns, a name of 24 letters, a per cent from -100 to 200, 200 places a board, 200 boards, the key `<page>|<chart>`, a day as YYYY-MM-DD, and the three sentences `parse` gives, letter by letter.
- **A chart's notes**: 6 a chart, each point once, 80 letters on two lines at most, kept as `{ p, t }`. `LIM` is one object: the drawing of the notes reads the very same one.
- **A chart's description**: words of 600 letters, 60 keys and 60 entries, six deep, a key of 40 letters by its pattern and never `__proto__`, `constructor` or `prototype`; a member's colour by its name of 200 letters at most, in capitals.

Its checks: `node --test "packages/ground-values/test/*.test.ts"`. `packages/ground-sheet/test/cells-cleaners.test.ts` asks the same cleaners through the sheet's rules.
