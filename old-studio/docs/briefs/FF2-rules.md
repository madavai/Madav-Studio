# FF2: the rule of merged cells, on one page of cases (D102, decision 10198)

**The rule**: what is written in cells merged over several rows counts for each row it covers where its column holds names or days, and once, on its first row, where its column holds figures; which of the two a column is, the one rule of a column's kind says (`colKind`, and the kind a person chose). The sheet itself shows it once, and a formula reads a covered cell as empty.

| # | The case | The answer, worked out beforehand |
|---|---|---|
| 1 | North over Pens 100, Ink 200, Pads 300; South over Pens 10, Ink 20; East 1 | North 600, South 30, East 1, no Not given; a filter on North: 3 rows |
| 2 | A bonus of 500 merged over North's three rows | 500 in every total, 500 for North; by a name of its own rows it stands on the first: for Pens 500, for Ink and Pads nothing (no value, never 0), in a pivot too; the Help says so in one sentence |
| 3 | A day or a month merged over three rows | each row stands on that day, in that month |
| 4 | An empty region with no merge over it | Not given, as before |
| 5 | A year merged (2025 over four rows: a name by the rule) | counts for each, as any number that names a thing does (store 12 over three rows); called a figure by hand: once, at once; set back: for each again |
| 6 | Merged across columns only (B3:C3) | the word in its first column; the covered column has nothing, as before |
| 7 | Merged over rows and columns (A2:B4) | the word for each of its rows, in its first column alone |
| 8 | A title merged over the list; a heading merged across or down onto the rows | counts for no row of data: only a merge that begins in the rows of the list counts. What a column is called stays as today |
| 9 | A merge that reaches past the last row, or over a row that holds nothing at all | makes no row |
| 10 | "Total" merged over two rows of sums | both are total rows, neither is counted |
| 11 | The last row holds one cell of its own under a merged region | it is a row, never a note under the table |
| 12 | Something of its own is written in a covered cell (other programs leave it there) | that merge is not taken: every cell stands and counts as it does today, so nothing is hidden and no formula answers otherwise |
| 13 | A formula over the column, `=COUNTA(A2:A7)`, `=SUMIF(A2:A7,"North",C2:C7)` | 3 and 100, as the file's own program says |
| 14 | A filter, a search or a sort in the view | the merged cells come apart while it stands, each row with its word, a figure on its first row alone; taken off, the sheet as in the file |
| 15 | A sort in Edit, which moves rows | said in one sentence, and done at the second press: the cells come apart, each row with its word and a figure on its first alone, and the rows are sorted, one step of Undo for both (the coordinator's word). So are Group by column, and Remove duplicates, whose card says it beside the count. A page's own table says no, as before. A filter in Edit works as it is |
| 16 | A row put in inside a merge; its first row taken out; Undo | the merge grows, goes on from the next row, comes back; after Save the figures follow |
| 17 | A cell merged or split here, then Save | the same rule: merged it counts for each, split it does not |
| 18 | A newer file, Replace | its own merges, whole; Add: the rows that come hold their words on each row |
| 19 | A source kept from before | does not know its merges, and nothing in it tells a covered cell from an empty one: it says what it said until its file is brought in again. Said in the Help, not on the page |
| 20 | A web page's `rowspan` and `colspan` | cells laid where the page shows them (today they slip to the left); kept as a list, so the word stands on each row and a figure once |
| 21 | Download as a workbook, with its values or its formulas | the merge kept where all its rows go; a list of text, or rows left out: the word on each row |
| 22 | 250,000 rows, a merge every three | read, drawn, filtered and saved within the budgets of today |
