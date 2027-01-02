# ground-links

What this part does: says what one document tells of another, and finds it again. A formula that reads another data source, a chart on somebody's web page, a dashboard drawn from a source: each points at a thing that lives elsewhere. Seven pieces today:

- a chart's description cleaned, written into an address and read back, and the code to paste on a web page (`src/anywhere-description-cleaned-written.ts`);
- who reads what, how two sources are joined, a column renamed, and a sheet read by its address (`src/sources-who-reads-joins.ts`): one closed set of rules, `sourceLinks(ask)`;
- a formula's term that names another source or tab (`src/formula-term-names-another.ts`): `sourceTerms({ at })`, made once by the old `formula.js`;
- what such a formula is answered with, and what follows a change there (`src/documents-formulas-across-sources.ts`): `acrossSources()`;
- a saved view opened from a slide's Link (`src/archive-saved-view.ts`): `savedViews()`;
- a link that opens a dashboard with the same filters, tab, saved view and controllers, made and read (`src/viewlink-view-in-address.ts`): `viewLinks(ask)`;
- the view a chart shows, for the page it opens, and where "See the detail" stands (`src/chapters-view-chart-shows.ts`): `chartViews(ask)`.

What holds for it:

- **What was written is always read, letter by letter.** An address pasted into a web page years ago, a link to a view somebody kept, what a source keeps of another: each was written by an older build.
  Changed forms need a way for what is kept, and the owner's yes. `test/kept-forms.test.ts` holds them, written out:
  - a tile's address `?tile=<code>`, the letters of the code, 6,000 letters of a description at most, the three sizes in pixels, every letter of the pasted code;
  - with a source: `reads` (`at`, `to`, `key`, `name`, `head`), `keys`, `names`, `called` (20 at most), `links`, `source.shape` (five letters for the columns, five for the rows), `source.past` (`w`, `out`, the last 8);
  - a link to a view: `<base>#page-<id>?view=<code>`; in the code, in this order, `f` (`months` always empty, `F`), `l`, `t`, `w`, `n`, `c`;
    6,000 letters written, 24,000 read, so every link that is written is read; what counts as a column, a tab, a saved view and a controller (`test/view-link-forms.test.ts`);
  - a saved view: its address `#bm-<id>`, an older bookmark (`id`, `name`, `at`, `eng`; the first 60), the fields of a view handed to its page (`test/across-forms.test.ts`);
  - in a formula: `'#<id>'[<key>]`, `'#<id>'!B2`, `'#<id>~<mark>'!$A$2:$C$9`, `'#<id>'!A:B`, `HSTACK(…)` of such terms, the mark `off`; typed and shown a `'` in a name twice, a `]` in a heading twice, `#REF!` for what is gone (`test/terms-forms.test.ts`);
  - the order of the keys in what `adopt`, `rekey` and `renamed` give, for it is kept as it comes.
- **A wrong row is worse than none.** Where it is not certain that the rows of a newer file stand where they stood (`stoodBy`, `apartRows`), the address is not followed: the cell says so, never another cell's figure.
- Other parts use it only through `src/index.ts`, its front door.
- It is the ground (tier 3): it uses no part of a higher tier, brings in no other part, and names no page, store, clock or chance (`test/values-alone.test.ts`).
- **What is handed in** (`LinksAsk`): as values, the rules of a source that are there from the first line of the old script and the names of the months; as questions, what the counting rules give back (`derive`, `labelled`, `rowsOf`, `rowsAt`, `headAt`), a sentence, and all of the page.
  A question is asked when a rule needs it, never while the set is made: the set stands before the counting rules, which are handed `keyNow` and `renamed` as they load (`test/made-first.test.ts`).
- No question is asked for each row of a table, only once for each. An older check counts every call of a scroll and of a nudge.
- **The terms and the one formula engine need each other.** The terms are made first and hand the engine eight names as it is made; then `reads(engine.inner)` hands the engine's own readers back, once. No rule asks for a reader by a question: it would be a call more for each cell.
  What only the page knows (`at.host`) is given another value while it runs: the one object both look at is handed in, never a copy. `apps/bridge/test/the-links-and-the-engine.test.ts` holds the order.
- **The shell keeps its lists and its page.** `shell/documents.js` holds the sources, what was worked out of them, the reading, the drawing and the saving; `shell/archive.js` the two stores, the address and the fresh start. They ask the rules here once for a source as it stands, never for a cell.
  The old line says `loop`, `gone`, `order`, `lost` and `reading` itself: each asks what the shell holds, in an order that counts (`apps/bridge/test/what-the-shell-hands-the-links.test.ts`).
- The terms are a rule of what a formula answers: they stay in the made script `cells-table-rules.js`, under the mark of the rules. Any change of them has every kept source worked out once more.
- Nothing is remembered between two questions.
- **The code of a link to a view is asked for, never brought in** (`anywhere` in `ViewLinksAsk`), though it stands in this part: a downloaded presentation has not got that home, and must go on writing no link and reading none.
  The page catches the address, says what is missing, makes the Back button and goes (`viewlink.js`, `chapters.js`); `apps/bridge/test/a-view-in-an-address.test.ts` holds what it hands in.
- What two columns are joined by is their heading alone (`header`), never their values. There is no second rule of it.
- Signs nobody types: the two that stand between the cells of a row's name are made from their number.
- No answer changes without the owner: the files of `test/old/` hold what the old Studio answered, and `test/handed*.ts` the stand-ins it was asked with.
- Its checks: `node --test "packages/ground-links/test/*.test.ts"`
