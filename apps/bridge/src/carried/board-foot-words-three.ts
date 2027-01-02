// What the old script board-foot-words-three.js offered, and where each name comes from now. The sums and the decision of a board stand in the same script, and so does how a
// board is cleaned and its cards moved: board.js asks for all three.
import { boardRules } from '@madav-studio/ground-counting';
import { boardCards } from '@madav-studio/ground-values';
import { boardSays } from '@madav-studio/ground-words';

export const names = { cutBoardFootWordsThree: { boardCards, boardRules, boardSays } };
