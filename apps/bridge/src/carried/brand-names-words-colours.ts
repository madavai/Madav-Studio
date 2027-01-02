// What the old script brand-names-words-colours.js offered, and where each name comes from now. It holds three things: a company's names, words and colours; since step 49 the
// reader of a presentation slide (`slideReader`); and the cleaner of a drawing somebody gives (`drawingsCleaner`). The last two stood in brand.js, which asks for all three: it is
// read right after this script, and neither is ever in a downloaded file.
import { slideReader } from '@madav-studio/ground-reading';
import { drawingsCleaner } from '@madav-studio/ground-values';
import { rgbOf, contrast, darken, colours, coloursCss, rgbaOf, emblem, basics, companyWord, plural, terms, opsBlocks, OPS } from '@madav-studio/ground-words';

export const names = {
  cutBrandNamesWordsColours: { rgbOf, contrast, darken, colours, coloursCss, rgbaOf, emblem, basics, companyWord, plural, terms, opsBlocks, OPS, slideReader, drawingsCleaner },
};
