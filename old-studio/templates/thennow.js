// Then and now (plan step Y5; the owner's observation 95, idea G, "Then and now as switches of a chart's card"): a slider on a chart,
// on a slide and on a dashboard's tile alike, between two periods. The chart is drawn twice by its own page's engine, once under each
// period (a view of its own, `lens`, its month set; never the page's filters changed), the one over the other, and the slider wipes from
// then to now, as L4's before and after does. What is kept is values on the chart, `tn`: { a, b } (each a month "2025-03" or a year
// "2025"; none said, the rule's own). Which periods are offered (decided, plan step Y5): the page's months and its years; none chosen,
// the first year against the latest where the page holds two years or more, else its first month against its latest. Read and
// presented the slider is the reader's (the visit's); a file stands half wiped, each half named. Allowed by the core engine's row `tn`.
//
//   clean(tn)            -> { a?, b? } cleaned, or null
//   periods(months)      -> [{ k, n }] what may be chosen: the years, then the months, in order (`n` its name: "2025", "Mar 2025")
//   pick(months, tn)     -> { a: { k, n, m: [months] }, b: {…} } the two periods and their months, or null (fewer than two months)
//   lay(node, o)         -> the chart's drawing made then and now (impure: o { page, spec, base (the view it stands under), tn, still })
// tools/check-thennow.mjs runs the pure rules in Node; tests/test_thennow.py runs it.
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis;
  G.PORTAL = G.PORTAL || {};
  // thennow-years-months-may.js stands in a file of its own (step 39); what is asked of it here goes through the bridge
  function clean(tn) { return G.PORTAL.cutThennowYearsMonthsMay.thenNowClean.apply(this, arguments); }
  function name(k) { return G.PORTAL.cutThennowYearsMonthsMay.thenNowName.apply(this, arguments); }
  function periods(months) { return G.PORTAL.cutThennowYearsMonthsMay.thenNowPeriods.apply(this, arguments); }
  function pick(months, tn) { return G.PORTAL.cutThennowYearsMonthsMay.thenNowPick.apply(this, arguments); }
  // ---- the drawing
  function lay(node, o) {
    var D = G.document, P = G.PORTAL; if (!D || !node || !o) return false;
    var e = o.eng || null; try { e = e || (P.farWake ? P.farWake(o.page) : null); } catch (x) { e = null; } if (!e || !e.pin || !e.lens || !e.about) return false;
    var ab = null; try { ab = e.about(o.spec, true); } catch (x) { ab = null; }
    var pk = pick(ab && ab.months, o.tn); if (!pk) return false;
    function half(p) { var L = e.lens(); try { if (o.base && o.base.get && L.put) L.put(o.base.get()); L.set("month", p.m); } catch (x) {} var n = null; try { n = e.pin(o.spec, L); } catch (x) { n = null; } return n; }
    var na = half(pk.a), nb = half(pk.b); if (!na || !nb) return false;
    var host = node.classList && node.classList.contains("panel") ? node : node.querySelector(".panel") || node;
    Array.prototype.forEach.call(host.children, function (c) { if (!c.classList.contains("panel-head") && !c.classList.contains("tn-box")) c.classList.add("tn-off"); });
    var old = host.querySelector(":scope > .tn-box"); if (old) old.remove();
    function el(t, c, kids) { var n = D.createElement(t); if (c) n.className = c; (kids || []).forEach(function (k) { n.appendChild(typeof k === "string" ? D.createTextNode(k) : k); }); return n; }
    var top = el("div", "tn-half tn-a", [na]), under = el("div", "tn-half tn-b", [nb]), bar = el("div", "tn-line"), stage = el("div", "tn-stage", [under, top, bar]);
    var la = el("span", "tn-lab tn-la", [pk.a.n]), lb = el("span", "tn-lab tn-lb", [pk.b.n]); la.setAttribute("translate", "no"); lb.setAttribute("translate", "no");
    var box = el("div", "tn-box", [stage]), k = 50;
    function at(v) { k = Math.max(0, Math.min(100, v)); top.style.clipPath = "inset(0 " + (100 - k) + "% 0 0)"; bar.style.left = k + "%"; if (rg) { rg.value = String(Math.round(k)); rg.setAttribute("aria-valuetext", Math.round(k) + "% " + pk.a.n); } }
    var rg = null;
    if (!o.still) {
      rg = el("input", "tn-range"); rg.type = "range"; rg.min = "0"; rg.max = "100"; rg.step = "1"; rg.setAttribute("aria-label", "Then and now: " + pk.a.n + " – " + pk.b.n);
      ["pointerdown", "click", "keydown"].forEach(function (t) { rg.addEventListener(t, function (ev) { ev.stopPropagation(); }); });
      rg.addEventListener("input", function () { at(+rg.value); });
      box.appendChild(el("div", "tn-ctl", [la, rg, lb]));
    } else box.appendChild(el("div", "tn-ctl", [la, lb]));
    host.appendChild(box); at(k);
    return true;
  }
  G.PORTAL.thenNow = { clean: clean, periods: periods, pick: pick, name: name, lay: lay };
})();
