// Reads any file of figures into plain values: a workbook, a text with any delimiter, a web page, a list in JSON. The file need not be tidy. Its twin in the page builder
// (`old-studio/engine/ingest/table.py`, `chargeback.py`) reads by the same rules: the two are kept in step.
// `fileReader` makes one reader from what it is handed. The page makes one, and the reader that works beside the page (a worker, started from the same script) makes its own.
// Its rules stand in three files that ask each other: the cells of a file (`ingest-cells.ts`), what a cell means (`ingest-figures.ts`), a table as a record (`ingest-tables.ts`).
import { fileCells, type AskedLater, type Loose, type Raw } from './ingest-cells.ts';
import { fileFigures } from './ingest-figures.ts';
import { fileTables } from './ingest-tables.ts';

// What the reader asks of others. Each is asked every time a rule runs: some of the page's scripts come later, and beside the page there are none.
export interface ReaderAsk {
  words(): Raw;                                    // the company's own words in a text (`{coe}`), as a function; nothing where there is none
  currency(): Raw;                                 // the currency of a source, as a function
  year(): number;                                  // the year of today, for months written without one
  headAt(): Raw;                                   // which line of a kept sheet holds the names, as a function
  sources(): Raw;                                  // three rules of a data source: `figWords`, `headAt`, `labelled`
  names(): Raw;                                    // how a name shows: `show`, `look`, `one`, `kept`, `sign`, `fig`
  tell(step: Loose): void;                         // how far a reading is
  // the rules of a record that has been read before, which have not moved yet: what was chosen for it, and by which names it was known
  pgBare(d: Raw): Raw;
  pgFile(x: Raw, w: string): string;
  pgOthers(d: Raw): Raw;
  pgKept(map: Raw): Raw;
  figForm(eu: Raw): Raw;                           // the number format a column of typed figures keeps
}

export function fileReader(ask: ReaderAsk) {
  const later = {} as AskedLater, cells = fileCells(later), figures = fileFigures(ask, cells, later), tables = fileTables(ask, cells, figures);
  later.currencyOf = figures.currencyOf;
  later.wideOf = tables.wideOf;
  later.wordAt = tables.wordAt;
  later.figCols = tables.figCols;
  later.sizeOf = tables.sizeOf;
  later.signOf = tables.signOf;
  later.linesOf = tables.linesOf;
  return Object.assign({}, cells, figures, tables);
}
