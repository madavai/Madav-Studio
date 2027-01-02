// Names matched to one list (PORTAL.masters), put together for the page. What was accepted, cleaned and changed, has moved (`packages/ground-values/src/masters-was-accepted-cleaned.ts`, which says what is kept and what each name gives), and how a name finds the one it most
// likely is too (`packages/ground-counting/src/masters.ts`). Values in, values out: no page, no element, no clock, no store, no model. RULES BUILT, SCREEN TO COME: no page reads this part yet
// Played again on a newer file by `propose` and `again`: a pair holds while its right name stands in the list; a pair whose name the
// file no longer has waits and is kept; a pair whose right name left the list is said and its name asked anew; a new name is proposed.
(function () {
  "use strict";
  var P = (window.PORTAL = window.PORTAL || {});
  function nothing(s) { return P.profile.empty(s); }
  // what was accepted, cleaned and changed, how a name finds the one it most likely is, and the words of it, stand in masters-sentences-three-languages.js (steps 59, 41 and 33), reached through the bridge
  var SAID = P.cutMastersSentencesThreeLanguages, C = SAID.acceptedNames({ nothing: nothing }), R = SAID.mastersRules({
    words: SAID,
    header: function (s) { return P.sources.header(s); }, nothing: nothing, of: function (T) { return P.profile.of(T); }, id: function (c) { return P.profile.id(c); }, one: function (T, k) { return P.profile.one(T, k); },
    alike: function (l) { return P.profile.alike(l); }, clean: C.clean, entries: C.entries, listed: C.listed
  });
  R.clean = C.clean; R.take = C.take; R.accept = C.accept; R.leave = C.leave; R.add = C.add; R.listed = C.listed;
  P.masters = R;
})();
