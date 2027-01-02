// What the old script cells-table-rules.js offered, and where each name comes from now. The sheet itself, which stood in cells.js, goes in the same script: what
// the two keep is kept once. The sentences a sheet says go with it, for a downloaded file says them too. So does the formula engine: whoever reads the sheet's rules works
// formulas out, and the old formula.js makes it as it is read; with the engine a term that names another source or tab. With them, for formula.js and the canvas ask no other script while they are read: a file's formula taken in, the
// language a workbook writes its months in, cells copied from a spreadsheet, a spreadsheet file read, and words copied from another program. The last three are no rules of a
// sheet and say no figure of a kept source: they stand here because every downloaded file carries them, as it carries this script.
import { formulaEngine } from '@madav-studio/ground-formulas';
import { sourceTerms } from '@madav-studio/ground-links';
import { copiedWords, fileFormula, pastedCells, workbookLanguage, workbookRead } from '@madav-studio/ground-reading';
import { cellsSheet, cellsTableRules } from '@madav-studio/ground-sheet';
import { SHEET_WHY } from '@madav-studio/ground-words';

export const names = { cutCellsTableRules: { cellsSheet, cellsTableRules, copiedWords, fileFormula, formulaEngine, pastedCells, SHEET_WHY, sourceTerms, workbookLanguage, workbookRead } };
