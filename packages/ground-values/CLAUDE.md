# ground-values

What this part does: what is kept is values, cleaned by one rule. Values in, values out: what a cleaner does not know is left out, and never guessed.

- The cleaners of a table (`src/cells-cleaners.ts`, `cellsCleaners`): a cell, its form, its edges, a rule of colour by value, a filter, a list or a tick, and the table's own values.
- A board of cards (`src/board-cleaning-moving-cards.ts`, `boardCards`): its columns, its rows and their table cleaned, and a card moved.
- The notes on a chart's points (`src/callouts-kept-note-notes.ts`, `notesKept`): what is kept of them, and which have their point now. How a point is named is the canvas's rule, and is handed in.
- A chart's description as a slide keeps it (`src/tabletools-chart-cleaner.ts`, `chartCleaner`). The canvas cleans a slide at every nudge: its two rules are taken once, as the canvas is read, and nothing may be put round them.
- A description of something to draw (`src/assist-cleaner-description.ts`, `descriptionCleaner`): an assistant or a person hands it in; what is not understood is left out and said in words.
- A drawing somebody gives (`src/brand-cleaner-drawings.ts`, `drawingsCleaner`): an emblem, a cover's kept drawing, and a design theme's files from somebody else. Made once: it remembers the 48 drawings read last.
- A logo somebody gives (`src/filelook-logo-cleaner.ts`, `logoCleaner`): a page or a drawing read tag by tag and written again as one drawing, a logo's picture as it may be kept, and a design theme's logos from somebody else. Made once: it remembers the 24 drawings read last.
  **The logo's rule stands twice too**, here and in the store, between its own two marks: one text but for the types, held by `test/logo-one-rule.test.ts`. It asks the browser's own readers of a text (`atob`, `btoa` and five more) as they lie, as the store does.
- The description, the drawing and the logo stand at a door from outside. **The emblem's rule stands twice**, here and in `old-studio/functions/api/store.js`, between the same two marks: one text but for the types.
  Whoever changes one changes the other, in the same step; `test/emblem-one-rule.test.ts` is red otherwise, also for a type note it does not know.
- The basket of charts collected while reading (`src/collect-piece-cleaned.ts`, `basketPieces`): what a piece is, the basket cleaned, a piece put in and taken out, and a piece as a tile. Where it is kept is `ground-keeping`'s.
- A filter (`src/filters-filter-cleaned.ts`, `filterCleaner`); the marks a person moved on a chart (`src/handle-marks-person-moved.ts`, `movedMarks`); business rules and a rule as a draft (`src/judge-rules-cleaned.ts`, `rulesCleaner`);
  names accepted when they were matched to a list (`src/masters-was-accepted-cleaned.ts`, `acceptedNames`); what is kept of a comparison with a newer file (`src/newer-kept-comparison-cleaned.ts`, `keptComparison`).
  The rules that use each of the five stand in `ground-counting`, in the same made script. A filter's and a rule's cleaner asks them back: the old line hands over one object and puts `ends`, or the lists, the limits and `span`, into it as soon as they are there.
- The home's band as the editing screen holds it (`src/hero-band-kept.ts`, `bandGround`): its ground made of what is kept. The way back, and another tab's band, stay with the editing screen.
- A table of typed cells (`src/grid-pasted-text-split.ts`, `typedCells`): pasted text split into cells, the table grown and cut. Made once: it remembers the last paste into an empty table until the sheet says it is done (`pasted`).
- A record of a file as it goes on (`src/ingest-record-newer-file.ts`, `recordNewerFile`): a newer file under the source's keys, rows added, a column's kind changed, another table of its sheet counted, a column averaged by an act on its form.
  It asks 53 rules of the reader (`ground-reading`), each taken once as the set is made, and the reader asks five of it: the old line hands the reader one object and puts the five in when they are there. The page's sources, names, cells
  and signs of money are four questions, asked when a rule runs. Made once: it remembers which newer file it met (`MET`). Its test makes the reader from `ground-reading` by its path; `src/` brings nothing in.
- Other parts use it only through `src/index.ts`, its front door.
- It is the ground (tier 3). It uses the types of `ground-figures` and no other part: the sheet, counting, words and keeping all ask the cleaners, and two parts may not use each other.
- It names no page, store, database, network, clock or chance (`test/values-alone.test.ts`). What a cleaner needs of others is handed in (`ask`), by name, and asked when the rule runs.
- **A cleaner that lets one thing more through opens a door; one that keeps one thing less loses a person's work the next time it is opened; one that reads a value otherwise changes a figure on every page.** So no limit, no pattern and no order of the keys changes without the owner's yes.
- A thing cleaned once more stays as it is; a test holds it on the kept questions of every cleaner. One case is otherwise, as in the old lines: a board's name or a note cut right behind a blank loses that blank the next time; so does a text of a description.
- No colour and no currency's sign stands in a file of this part: a test makes one from its number.
- The made script `cells-table-rules.js` holds the table's cleaners and is one of the files of the mark of the rules: a change of `src/cells-cleaners.ts` works every kept source out anew, once, as it is opened. No other piece goes into that script.
- The made script `ingest-file-plain-values.js` holds the record's rules and is a file of the mark of the rules too: a change of `src/ingest-record-newer-file.ts`, a note aside, works every kept source out anew, once.

What never changes:

- **A table**: as many rows, columns and letters as it is handed (`LIMITS`); the forms, kinds and names of the lists at the top of `cellsCleaners`; a list of 30 values at most, 60 colours in a filter, figures up to 1e15 either way, merged cells never over one another.
- **A board**: 2 to 5 columns, a name of 24 letters, a per cent from -100 to 200, 200 places a board, 200 boards, the key `<page>|<chart>`, a day as YYYY-MM-DD, and the three sentences `parse` gives, letter by letter.
- **A chart's notes**: 6 a chart, each point once, 80 letters on two lines at most, kept as `{ p, t }`. `LIM` is one object: the drawing of the notes reads the very same one.
- **A chart's description**: words of 600 letters, 60 keys and 60 entries, six deep, a key of 40 letters by its pattern and never `__proto__`, `constructor` or `prototype`; a member's colour by its name of 200 letters at most, in capitals.
- **A description**: 30 slides, 12 parts a slide, 16 tiles, 20,000 rows, 40 columns, 4 columns of figures in a chart, 3 groupings; each text's own length; the kinds and forms of the lists at the top; and every sentence of what is left out, letter by letter.
- **The basket**: 40 pieces, each once; a page's key of 61 letters and a tile's of 40, by their patterns; a chart's description of 6,000 letters as JSON, without `id`, `tab`, `at`, `over`, `hide`, `shows`, `se`, `pk`; a name of 80 letters; a tile `far`, `w6` unless its own size is one of seven.
- **A filter**: the last 1 to 60 months, quarters or years, 1 to 400 days or weeks; the largest 1 to 1,000; a top of 1 to 100; a word of 80 letters, a key of 40 by its pattern, a month as YYYY-MM; two ends the wrong way round are turned.
- **Marks a person moved**: -50 to 50 per cent, whole, no nought; 24 names of 60 letters, each once.
- **Rules**: the limits stand in `ground-counting` (100 rules, 20 conditions, 3 results, 60 values, 120, 60 and 80 letters) and are handed in; two groups deep; a draft is never cut; ids `u` and `r` with 1 to 6 figures.
- **Accepted names**: a name as its source writes it, never cut; a key of 80 letters, 200 for what a person types; a pair once, the later one wins. **A comparison**: `v` is 1; 80 finds in the order of their kinds, 3 examples each, 4 sentences an example; texts of 40, 60 and 120 letters.
- **Typed cells**: 32,767 letters a cell, a new line in it one mark; a cell in quotes is one cell; three by three when none came, every row as wide as the widest, nothing past the place's limits.
  The made script `grid-pasted-text-split.js` stands in the tag the print of the code is made of: a change of this piece works every dashboard's kept answers out anew, once.
- **The band's ground**: the angle a quarter round from a stylesheet's, 90 left out; a picture takes the gradient's place, never the colour's.
- **A drawing**: 2,200,000 letters (8,000,000 for a kept one), 40 deep, 20,000 elements, 200 attributes an element, 200,000 letters a value; the elements and attributes of its lists and no other; an address names a part of the drawing alone; every id begins with `emb-`.
- **A logo**: 8 times 1,048,576 letters, 200 attributes an element, a picture inside a picture read to `deep > 3`, a record eight deep and never under `raw`; the elements and attributes of its two lists and no other;
  an address names a part of the drawing or carries a picture or a font inside itself; its two sentences, letter by letter. The made script `filelook-logo-cleaner.js` stands in every downloaded file.
- **A record**: the last six tables that are away are remembered (`KNEW`); what is carried to a newer file is the list `PG_CARRY`, what belongs to a reading `READING` with `CHOSEN`, and of a look `tot` and `per`;
  a day's number counts from the end of 1899, and a day and a month the other way round are told only where every day of the source stands on one day of the month. A made script is strict: `pgNoted` stops on a record it may not write into.

Its checks: `node --test "packages/ground-values/test/*.test.ts"`. `packages/ground-sheet/test/cells-cleaners.test.ts` asks the same cleaners through the sheet's rules.
