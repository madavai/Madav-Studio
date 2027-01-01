// What the old script deckread-sentences-left-out.js offered, and where each name comes from now. It holds two things: the sentences for what does not come along from a presentation file,
// and, since step 49, the reading of a whole presentation (`presentationRead`), which stood in deckread.js. deckread.js asks for both, it is read right after this script, and neither is
// ever in a downloaded file. The reader of one slide is not here: it stands in brand-names-words-colours.js, is made once by brand.js, and is handed over.
import { presentationRead } from '@madav-studio/ground-reading';
import { LEFT_OUT } from '@madav-studio/ground-words';

export const names = { cutDeckreadSentencesLeftOut: { LEFT_OUT, presentationRead } };
