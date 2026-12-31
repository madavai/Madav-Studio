// What the old script cells-table-rules.js offered, and where each name comes from now. The sheet itself, which stood in cells.js, goes in the same script: what
// the two keep is kept once. The sentences a sheet says go with it, for a downloaded file says them too. So does the formula engine: whoever reads the sheet's rules works
// formulas out, and the old formula.js makes it as it is read. With them, for formula.js and the canvas ask no other script while they are read: a file's formula taken in, the
// language a workbook writes its months in, and cells copied from a spreadsheet. The last is no rule of a sheet and says no figure of a kept source.
import { formulaEngine } from '@madav-studio/ground-formulas';
import { fileFormula, pastedCells, workbookLanguage } from '@madav-studio/ground-reading';
import { cellsSheet, cellsTableRules } from '@madav-studio/ground-sheet';
import { SHEET_WHY } from '@madav-studio/ground-words';

export const names = { cutCellsTableRules: { cellsSheet, cellsTableRules, fileFormula, formulaEngine, pastedCells, SHEET_WHY, workbookLanguage } };
