// What the old script sources-columns-changes-headings.js offered, and where each name comes from now. A workbook's formulas stand in the same script: sources.js asks for both.
import { sourcesRules } from '@madav-studio/ground-counting';
import { workbookFormulas } from '@madav-studio/ground-formulas';

export const names = { cutSourcesColumnsChangesHeadings: { sourcesRules, workbookFormulas } };
