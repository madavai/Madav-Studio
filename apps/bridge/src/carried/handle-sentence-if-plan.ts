// What the old script handle-sentence-if-plan.js offered, and where each name comes from now. The sums of a what-if and of a plan, and a person's marks cleaned, stand in the same script: handle.js asks for all three.
import { handleRules } from '@madav-studio/ground-counting';
import { movedMarks } from '@madav-studio/ground-values';
import { handleSays } from '@madav-studio/ground-words';

export const names = { cutHandleSentenceIfPlan: { handleRules, handleSays, movedMarks } };
