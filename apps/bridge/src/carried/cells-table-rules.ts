// What the old script cells-table-rules.js offered, and where each name comes from now. The sheet itself, which stood in cells.js, goes in the same script: what
// the two keep is kept once. The sentences a sheet says go with it, for a downloaded file says them too. So does the formula engine: whoever reads the sheet's rules works
// formulas out, and the old formula.js makes it as it is read.
import { formulaEngine } from '@madav-studio/ground-formulas';
import { cellsSheet, cellsTableRules } from '@madav-studio/ground-sheet';
import { SHEET_WHY } from '@madav-studio/ground-words';

export const names = { cutCellsTableRules: { cellsSheet, cellsTableRules, formulaEngine, SHEET_WHY } };
