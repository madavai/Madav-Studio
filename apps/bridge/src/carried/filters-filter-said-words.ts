// What the old script filters-filter-said-words.js offered, and where each name comes from now. What a filter lets through stands in the same script: filters.js asks for both.
import { filterRules } from '@madav-studio/ground-counting';
import { filterGone, period, filterSays, FILTER_TIMES, FILTER_READY, FILTER_OLD } from '@madav-studio/ground-words';

export const names = {
  cutFiltersFilterSaidWords: { filterRules, filterGone, period, filterSays, FILTER_TIMES, FILTER_READY, FILTER_OLD },
};
