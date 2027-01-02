// Business rules (PORTAL.judge), put together for the page. How a rule is cleaned has moved (`packages/ground-values/src/judge-rules-cleaned.ts`), and how it is asked, run, said and read too (`packages/ground-counting/src/judge.ts`, which says how a rule is kept). Values in, values
// out: no page, no element, no clock, no store, no model. RULES BUILT, SCREEN TO COME: no page reads this file yet (no line of shell.html). Checked by tools/check-judge.mjs (tests/test_judge.py)
/*app<*/
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis, P = (G.PORTAL = G.PORTAL || {});
  function tidy(v) { return P.sources.tidy(v); }
  function header(v) { return P.sources.header(v); }
  // how a rule is cleaned, asked of a table, run, said and read back, and the words of it, stand in judge-rule-sentence-read.js (steps 59, 41 and 33), reached through the bridge. The cleaner asks the other
  // for its lists, its limits and the days of a date, and is told them as soon as they are there: no rule is cleaned before
  var SAID = P.cutJudgeRuleSentenceRead, ASK = { tidy: tidy, header: header, BY: {} }, C = SAID.rulesCleaner(ASK), J = SAID.judgeRules({
    words: SAID,
    sources: function () { var S = P.sources; return S ? { tidy: S.tidy, header: S.header, heads: S.heads, dayAt: S.dayAt, linkable: S.linkable } : null; }, empty: function () { return P.profile && P.profile.empty; }, phrase: function () { return { words: P.phrase.words }; },
    clean: C.clean, loose: C.loose, cond: C.cond, tree: C.tree, flat: C.flat, levels: C.levels, val: C.val, named: C.named, texts: C.texts
  });
  ASK.DOS = J.DOS; ASK.KEY = J.KEY; ASK.MOST = J.MOST; ASK.span = J.span; J.OPS.forEach(function (o) { ASK.BY[o[0]] = o; });
  P.judge = { OPS: J.OPS, DOS: J.DOS, LANGS: J.LANGS, MOST: J.MOST, clean: C.clean, heads: J.heads, blank: J.blank, more: J.more, less: J.less, why: J.why, keep: J.keep, draft: J.draft, drop: J.drop, move: J.move, turn: J.turn, rename: J.rename, run: J.run, tryOn: J.tryOn, line: J.line, say: J.say, choices: J.choices, choose: J.choose, read: J.read };
})();
/*>app*/
