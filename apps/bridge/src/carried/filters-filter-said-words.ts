// What the old script filters-filter-said-words.js offered, and where each name comes from now. What a filter lets through and how it is cleaned stand in the same script: filters.js asks for all three.
import { filterRules } from '@madav-studio/ground-counting';
import { filterCleaner } from '@madav-studio/ground-values';
import { filterGone, period, filterSays, FILTER_TIMES, FILTER_READY, FILTER_OLD } from '@madav-studio/ground-words';

export const names = {
  cutFiltersFilterSaidWords: { filterCleaner, filterRules, filterGone, period, filterSays, FILTER_TIMES, FILTER_READY, FILTER_OLD },
};
