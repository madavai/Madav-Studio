// What the old script brand-names-words-colours.js offered, and where each name comes from now. It holds two things: a company's names, words and colours, and, since step 49, the reader
// of a presentation slide (`slideReader`), which stood in brand.js. brand.js asks for both, it is read right after this script, and neither is ever in a downloaded file.
import { slideReader } from '@madav-studio/ground-reading';
import { rgbOf, contrast, darken, colours, coloursCss, rgbaOf, emblem, basics, companyWord, plural, terms, opsBlocks, OPS } from '@madav-studio/ground-words';

export const names = {
  cutBrandNamesWordsColours: { rgbOf, contrast, darken, colours, coloursCss, rgbaOf, emblem, basics, companyWord, plural, terms, opsBlocks, OPS, slideReader },
};
