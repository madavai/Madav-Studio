# ground-links

What this part does: says what one document tells of another. A formula that reads another data source, a chart on somebody's web page, a dashboard drawn from a source: each points at a thing that lives elsewhere, and this part finds it again. Two pieces today:

- a chart's description cleaned, written into an address and read back, and the code to paste on a web page (`src/anywhere-description-cleaned-written.ts`);
- who reads what, how two sources are joined, a column renamed, and a sheet read by its address (`src/sources-who-reads-joins.ts`): one closed set of rules, `sourceLinks(ask)`.

What holds for it:

- **What was written is always read, letter by letter.** An address pasted into a web page years ago, a link to a view somebody kept, what a source keeps of another: each was written by an older build. Changed forms need a way for what is kept, and the owner's yes. `test/kept-forms.test.ts` holds them, written out:
  - a tile's address `?tile=<code>`, the letters of the code, 6,000 letters of a description at most, the three sizes in pixels, every letter of the pasted code;
  - with a source: `reads` (`at`, `to`, `key`, `name`, `head`), `keys`, `names`, `called` (20 at most), `links`, `source.shape` (five letters for the columns, five for the rows), `source.past` (`w`, `out`, the last 8);
  - the order of the keys in what `adopt`, `rekey` and `renamed` give, for it is kept as it comes.
- **A wrong row is worse than none.** Where it is not certain that the rows of a newer file stand where they stood (`stoodBy`, `apartRows`), the address is not followed: the cell says so, never another cell's figure.
- Other parts use it only through `src/index.ts`, its front door.
- It is the ground (tier 3): it uses no part of a higher tier, brings in no other part, and names no page, store, clock or chance (`test/values-alone.test.ts`).
- **What is handed in** (`LinksAsk`): as values, the rules of a source that are there from the first line of the old script and the names of the months; as questions, what the counting rules give back (`derive`, `labelled`, `rowsOf`, `rowsAt`, `headAt`), a sentence, and all of the page.
  A question is asked when a rule needs it, never while the set is made: the set stands before the counting rules, which are handed `keyNow` and `renamed` as they load (`test/made-first.test.ts`).
- No question is asked for each row of a table, only once for each. An older check counts every call of a scroll and of a nudge.
- Nothing is remembered between two questions.
- What two columns are joined by is their heading alone (`header`), never their values. There is no second rule of it.
- Signs nobody types: the two that stand between the cells of a row's name are made from their number.
- No answer changes without the owner: `test/old/links.json` holds what the old Studio answered. `test/handed.ts` has the stand-ins it was asked with.
- Its checks: `node --test "packages/ground-links/test/*.test.ts"`
