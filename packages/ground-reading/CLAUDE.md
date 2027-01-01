# ground-reading

What this part does: reads what comes in from outside into plain values: a file, or what was copied from another program. It holds twelve readers and rules today:

- any file of figures (a workbook, a text with any delimiter, a web page, a list in JSON) read into plain values, in four files that ask each other:
  how a reading goes (`src/ingest.ts`: whole or a piece at a time, on the page or beside it, one after the other, told and stopped),
  its cells (`src/ingest-cells.ts`), what a cell means (`src/ingest-figures.ts`), a table of it as a record (`src/ingest-tables.ts`);
- a drawing file read into outlines (`src/forms-drawing-file-read.ts`);
- cells copied from a spreadsheet, as a table with its look (`src/tabletools-pasted-cells.ts`);
- a text or a web page read into plain slides, and which kind a file is (`src/deckin-text-web-page.ts`);
- a file's formula taken in as the app's own, or why it keeps the figure its file saved (`src/formula-file-taken.ts`);
- the language a workbook writes its months and days in (`src/formula-language-workbook-writes.ts`);
- a spreadsheet file read as it is, with its look, formulas, filters and rules, and a range of it, or a grid of copied cells, as the app's table (`src/sheetbook-workbook-read.ts`);
- words copied from another program as the values of a text: bold, links, lists, line by line (`src/wordsin-copied-words.ts`);
- rough strokes read as one of thirteen simple drawings (`src/sketch-strokes-read.ts`);
- a slide of a presentation file as a drawing and as values, and a cover or a closing slide with all it needs to stand in another deck, in five files: the file opened
  (`src/brand-file-opened.ts`), a slide's parts (`src/brand-slide-parts.ts`), its drawing and values (`src/brand-slide-drawn.ts`), its movements (`src/brand-slide-moves.ts`), and the one that makes them (`src/brand-slide-read.ts`);
- a whole presentation file read once, slide by slide, with what cannot come along named (`src/deckread-presentation-read.ts`), on the reader of its slides (`src/deckread-slide-whole.ts`),
  what can be read of a damaged part (`src/deckread-damaged-part.ts`) and the looks of a table the format has built in (`src/deckread-table-styles.ts`);
- the one rule for a picture brought in: which files, how large, what each place keeps, the words when refused (`src/pictures-brought-in.ts`).

What holds for it:

- Other parts use it only through `src/index.ts`, its front door.
- It is the ground (tier 3): it uses no part of a higher tier, and names no page, store, network, clock or chance (`test/values-alone.test.ts`). A web page's text is read by the page's own reader of markup, which is handed in.
  A picture is read, drawn again and made smaller by the page (`old-studio/templates/pictures.js`); only the rule stands here.
- No colour is written here, with its sign or without: what a file means where it says none, the colours a format names by a word and those of a plain theme are handed in
  (`test/values-alone-colours.test.ts`, `test/slides-alone.test.ts`).
- The page has one reader of a slide. `presentationRead` is handed what `slideReader` made (`core`, `unzip`) and brings in its types alone: a value brought in would put a second one on the page.
  It asks the first one wherever it says more of a thing (`formMore`, `fillMore` and the others): a rule of both is changed in the first.
- In these files nothing but a maker stands at the top: a short name there (`A`, `P`) makes the bundler write other names into made scripts that have nothing to do with it.
- Nothing of a file is ever run, and no markup of a file or of a copy is put into a page.
- The one formula engine and the sheet's rules stand in other parts of the ground: they are handed in by name (each file's `…Ask` type), never brought in. There is no second reader of a formula here.
  A file's number format is handed to the reader of a spreadsheet file (`nfBook`).
- A formula that cannot be said exactly as its file meant it keeps the file's figure and says why. Never one that looks right and means another row.
- Each reader is a function that is handed what it asks and gives its rules; a page makes one of each. Two remember something between two calls: `workbookLanguage` the names of the
  months and days; `fileReader` what a cell's words were found to mean while one file is read (`forgetCells` lets it go), the sheet it read last (`bestT`),
  the tables of the file it read last in parts, for two minutes, the readings that wait for their turn, and the worker it started.
- While it looks for a workbook's language it answers for the other sheets itself (`at.host`), and puts back who answered before, also when it stops with an error.
- `fileReader` is made twice in the app: by the page, and by the reader beside the page (a worker), which starts from the text of the same script and has no page round it. So nothing may stand in it that only a page has:
  the worker and its address, the clock, who listens and the page's ledger are handed in (`ReaderAsk`), and a worker answers through `serve`.
- A file read in parts gives the very tables it gives read whole, whatever the size of a piece: a rule of cells changed in one way of reading is changed in both (`delimited` and `lines`, `decode` and `textParts`, the workbook in `ingest-cells.ts` and `xlsxParts`).
- Its rules have a twin in the page builder (`old-studio/engine/ingest/table.py`): a rule changed here is changed there too. A change here is another mark of the rules (`RULED`).
- No answer changes without the owner: `test/` holds what the old Studio answered, value by value.
- Its checks: `node --test "packages/ground-reading/test/*.test.ts"`
