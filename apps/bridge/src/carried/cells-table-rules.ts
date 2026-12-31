// What the old script cells-table-rules.js offered, and where each name comes from now. The sheet itself, which stood in cells.js, goes in the same script: what
// the two keep is kept once. The sentences a sheet says go with it, for a downloaded file says them too.
import { cellsSheet, cellsTableRules } from '@madav-studio/ground-sheet';
import { SHEET_WHY } from '@madav-studio/ground-words';

export const names = { cutCellsTableRules: { cellsSheet, cellsTableRules, SHEET_WHY } };
