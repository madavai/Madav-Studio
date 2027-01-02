// What the old script judge-rule-sentence-read.js offered, and where each name comes from now. How a rule is asked, run, said and read, and how it is cleaned, stand in the same script: judge.js asks for all three.
import { judgeRules } from '@madav-studio/ground-counting';
import { rulesCleaner } from '@madav-studio/ground-values';
import { JUDGE_WORDS } from '@madav-studio/ground-words';

export const names = {
  cutJudgeRuleSentenceRead: { judgeRules, JUDGE_WORDS, rulesCleaner },
};
