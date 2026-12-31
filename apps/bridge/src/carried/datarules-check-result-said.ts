// What the old script datarules-check-result-said.js offered, and where each name comes from now. The checks themselves stand in the same script: datarules.js asks for both.
import { dataRules } from '@madav-studio/ground-counting';
import { checkSaid, checkFound, checksHead } from '@madav-studio/ground-words';

export const names = {
  cutDatarulesCheckResultSaid: { dataRules, checkSaid, checkFound, checksHead },
};
