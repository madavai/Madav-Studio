// The story finds itself (PORTAL.remark; plan row AL4 of docs/plan-editor.md, section 17; the owner's observation 176, A4: "rules find the
// remarkable (largest, fastest riser, who fell, a share above half) and make the steps with a sentence each (RG1's sentences), restaged when
// the data changes"; group SC-G, decisions 3840 on). Pure: values in, values out; no page, no screen, no store, no clock, no chance and no
// model. The same figures always give the same steps. What it makes is ordinary steps through PORTAL.stepby.put (the strip's `steps`, each
// step's name and note, each thing's `shows` and `pk`), so the one step rule, drawer and player, a dashboard's steps and the presentation
// file's click animations take them with no code of their own.
//
// A thing's figures are its page engine's (`figs(it, L)`, widgets/reading.js): { m, months, names, rows: [{ n, v: [a month each], s, w?,
// ws? }], all: { v, s } }. Four fixed rules, in this order, a thing at a time (decision 3841):
//   half   a member whose whole is more than half of the thing's whole (then "big" is not said: it is the same member, said more strongly)
//   big    else the largest member by its whole (two members at least)
//   rise   the member that rose the most, in per cent, from the month before the last to the last (two months at least; a rise above 0)
//   fall   the member that fell the most so (a fall below 0); neither of a member with no row in one of the two months (`no`, the places of such months)
// Each fact is a sentence of the register's frames (RG1: `remHalf`, `remBig`, `remRise`, `remFall`, in English, French and Spanish), its
// figures written as the page writes them (`s`, `ws`), its share and change in whole per cent.
//
//   KINDS                        the four kinds, in their order
//   facts(things, o)             things: [{ id, name, F }] in reading order -> [{ id, part, kind, said }]
//   steps(things, o)             -> { steps: [{ name, nt }], lit: [[id]], pk: [{ id: [part] }], facts, sig } (nine steps at most)
//   name(q)                      a slide's chart or block by its name (its own, else its description's title)
//   sig(facts)                   a short fingerprint of what was found (its sentences): the steps are made again when it differs
//   stage(strip, all, figs, o)   the strip (`by: "rem"`) made again where what is found differs from its `rs`: `all` every thing of the place
//                                (the stepby rule's things), `figs` [{ id, name, F }] in reading order; o: { lang, frames, newId } -> true
//                                when anything changed. Nothing found: the steps stand as they are
// tools/check-remark.mjs checks it; run by tests/test_remark.py.
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis, P = (G.PORTAL = G.PORTAL || {});
  var MAX = 9, NAME = 40, NT = 400;
  // what is found, and its sentences, stand in remark-largest-riser-fell.js (step 42), reached through the bridge: made once, here. A chart's title as its tile says it comes later, so it is asked each time
  var FOUND = P.cutRemarkLargestRiserFell.remarkRules({ farTitle: function () { return P.farTitle; } }), facts = FOUND.facts, sig = FOUND.sig;
  function isObj(v) { return !!v && typeof v === "object" && !Array.isArray(v); }
  function cut(s) { s = String(s || ""); return s.length <= NAME ? s : s.slice(0, NAME - 1).replace(/\s+\S*$/, "") + "…"; }
  function steps(things, o) {
    var fs = facts(things, o).slice(0, MAX);
    return { steps: fs.map(function (f) { return { name: cut(f.said), nt: f.said.slice(0, NT) }; }), lit: fs.map(function (f) { return [f.id]; }),
      pk: fs.map(function (f) { var k = {}; k[f.id] = [f.part]; return k; }), facts: fs, sig: sig(fs) };
  }
  function stage(strip, all, figs, o) {
    o = o || {}; if (!isObj(strip) || strip.by !== "rem" || !P.stepby) return false;
    var r = steps(figs, o); if (!r.steps.length) return false;           // nothing remarkable found yet: the steps stand as they are
    if (strip.rs === r.sig && Array.isArray(strip.steps) && strip.steps.length === r.steps.length) return false;
    P.stepby.put(strip, all, r.steps, r.lit, r.pk, o.newId); strip.rs = r.sig;
    return true;
  }
  P.remark = { KINDS: FOUND.KINDS, MAX: MAX, F0: FOUND.F0, facts: facts, steps: steps, sig: sig, stage: stage, name: FOUND.name };
})();
