// What the old script judge-rule-sentence-read.js offered, and where each name comes from now. How a rule is asked, run, said and read stands in the same script: judge.js asks for both.
import { judgeRules } from '@madav-studio/ground-counting';
import { JUDGE_WORDS } from '@madav-studio/ground-words';

export const names = {
  cutJudgeRuleSentenceRead: { judgeRules, JUDGE_WORDS },
};
