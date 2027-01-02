// What the old script newer-sentences-three-languages.js offered, and where each name comes from now. The comparing itself, and what is kept of it, cleaned, stand in the same script: newer.js asks for all three.
import { newerRules } from '@madav-studio/ground-counting';
import { keptComparison } from '@madav-studio/ground-values';
import { NEWER_WORDS, newerLine, newerSay } from '@madav-studio/ground-words';

export const names = {
  cutNewerSentencesThreeLanguages: { keptComparison, newerRules, NEWER_WORDS, newerLine, newerSay },
};
