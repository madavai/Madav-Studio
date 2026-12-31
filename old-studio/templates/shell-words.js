// The app's words (packages/ground-words/src/languages.ts; made here as shell/languages.js, which stands right before this) are handed to its languages (PORTAL.shell.lang, shell/speak.js).
// Both are the script `shell-words`, after the shell's blocks (step SZ1, decision 10080): the first screen in English never asks for it, one in French or Spanish waits for it (`begin`, shell/shared.js).
(function () {
  var L = PORTAL.cutShellLanguages.appWords({ short: PORTAL.company.short, productShort: PORTAL.company.productShort, words: PORTAL.words });
  PORTAL.shell.lang.give(L.words, L.frames, L.notes, L.placed);
})();
