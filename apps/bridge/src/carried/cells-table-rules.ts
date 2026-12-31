// What the old script cells-table-rules.js offered, and where each name comes from now. The sheet itself, which stood in cells.js, goes in the same script: what
// the two keep is kept once.
import { cellsSheet, cellsTableRules } from '@madav-studio/ground-sheet';

export const names = { cutCellsTableRules: { cellsSheet, cellsTableRules } };
