// Made by tools/bridge.mjs from apps/bridge/src/carried/views/lib/widgets-plot-whether-less-measure.ts: not written by hand. It hangs what the moved part offers on the old shared name.
(function() {
  "use strict";
  // apps/bridge/src/index.ts
  var isHolder = function(x) {
    return (typeof x === "object" || typeof x === "function") && x !== null;
  };
  function carry(shared, offered, list) {
    if (!isHolder(shared)) throw new Error("The bridge (".concat(list.from, "): the old shared name is not there."));
    var offers = Object.keys(offered);
    for (var i = 0; i < offers.length; i += 1) {
      var name = offers[i];
      if (!list.carried.includes(name) && !list.dropped.includes(name)) {
        throw new Error("The bridge (".concat(list.from, '): "').concat(name, '" is not on the list of what existed. The bridge only carries what existed: nothing new is written against it.'));
      }
    }
    var order = list.carried.slice().sort(function(a, b) {
      return a.split(".").length - b.split(".").length || (a < b ? -1 : a > b ? 1 : 0);
    });
    for (var i2 = 0; i2 < order.length; i2 += 1) hang(shared, offered, list, order[i2]);
  }
  function hang(shared, offered, list, name) {
    if (!Object.prototype.hasOwnProperty.call(offered, name) || offered[name] === void 0) {
      throw new Error("The bridge (".concat(list.from, '): "').concat(name, '" is still asked for by an old script, and the moved part does not offer it.'));
    }
    var steps = name.split(".");
    var last = steps.pop();
    var holder = shared;
    for (var i = 0; i < steps.length; i += 1) {
      var next = holder[steps[i]];
      if (!isHolder(next) && list.where.includes(name)) return;
      if (!isHolder(next)) {
        throw new Error("The bridge (".concat(list.from, '): "').concat(name, '" cannot be hung, because "').concat(steps.slice(0, i + 1).join("."), '" is not there yet. What offers it must stand earlier in the page.'));
      }
      holder = next;
    }
    holder[last] = offered[name];
  }

  // packages/ground-words/src/plot-whether-less-measure.ts
  var known = function(lines) {
    var o = {};
    lines.join(" ").split(" ").forEach(function(x) {
      o[x] = 1;
    });
    return o;
  };
  var LAST = /* @__PURE__ */ known([
    "cost costs expense expenses spend spending spent charge charges charged fee fees loss losses debt debts overrun overruns delay delays defect defects",
    "error errors fault faults failure failures complaint complaints incident incidents ticket tickets outage outages accident accidents injury injuries",
    "churn attrition refund refunds tax taxes waste scrap absence absences absenteeism downtime penalty penalties fine fines overtime backlog risk risks"
  ]);
  var FIRST = /* @__PURE__ */ known([
    "co\xFBt co\xFBts d\xE9pense d\xE9penses frais charges perte pertes dette dettes retard retards d\xE9faut d\xE9fauts erreur erreurs panne pannes r\xE9clamation r\xE9clamations",
    "plainte plaintes incident incidents remboursement remboursements imp\xF4t imp\xF4ts taxe taxes d\xE9chet d\xE9chets absence absences p\xE9nalit\xE9 p\xE9nalit\xE9s amende",
    "amendes accident accidents",
    "coste costes costo costos gasto gastos p\xE9rdida p\xE9rdidas deuda deudas retraso retrasos defecto defectos error errores aver\xEDa aver\xEDas queja quejas",
    "reclamaci\xF3n reclamaciones incidente incidentes incidencia incidencias reembolso reembolsos impuesto impuestos residuo residuos ausencia ausencias",
    "multa multas accidente accidentes"
  ]);
  var ANY = /* @__PURE__ */ known([
    "late overdue unpaid lost failed defective missed impay\xE9 impay\xE9s impay\xE9e impay\xE9es perdu perdus perdue perdues vencido vencidos vencida vencidas",
    "impagado impagados impagada impagadas perdido perdidos perdida perdidas"
  ]);
  var OWN = /* @__PURE__ */ known([
    "profit profits gain gains earnings b\xE9n\xE9fice b\xE9n\xE9fices beneficio beneficios ganancia ganancias"
  ]);
  var GOOD = /* @__PURE__ */ known([
    "free sold saved saving savings avoided avoidance solved resolved closed handled processed fixed recovered reduced reduction reductions prevented vendu",
    "vendus vendue vendues \xE9vit\xE9 \xE9vit\xE9s \xE9vit\xE9e \xE9vit\xE9es \xE9conomis\xE9 \xE9conomis\xE9s \xE9conomis\xE9e \xE9conomis\xE9es r\xE9solu r\xE9solus r\xE9solue r\xE9solues trait\xE9 trait\xE9s trait\xE9e",
    "trait\xE9es r\xE9cup\xE9r\xE9 r\xE9cup\xE9r\xE9s r\xE9cup\xE9r\xE9e r\xE9cup\xE9r\xE9es",
    "vendido vendidos vendida vendidas ahorrado ahorrados ahorrada ahorradas evitado evitados evitada evitadas resuelto resueltos resuelta resueltas",
    "cerrado cerrados cerrada cerradas recuperado recuperados recuperada recuperadas"
  ]);
  var COUNT = /* @__PURE__ */ known([
    "the a an rate rates ratio count counts number numbers total totals amount amounts sum value values share average mean avg percent percentage pct level",
    "levels volume hours hour days day minutes months ytd eur usd gbp chf net gross paid incurred reported open opened back made received raised logged",
    "actual forecast budgeted new all nombre taux total totale totaux montant somme valeur part moyenne niveau le la les l nb n\xFAmero n\xB0 tasa cantidad",
    "importe suma valor media nivel el los las"
  ]);
  var STOP = /\s(?:after|before|per|by|in|from|for|to|with|without|excluding|excl|including|incl|versus|vs|against|net of|apr\u00e8s|avant|par|en|hors|sans|pour|avec|incluant|compris|ttc|despu\u00e9s|antes|por|sin|para|con|incluyendo|incluido|incluida|incluidos|incluidas)(?=\s).*$/;
  function lessIsBetter(name) {
    var s = " " + String(name || "").toLowerCase().replace(/[(\[].*?[)\]]/g, " ").replace(/[^a-z\u00e0-\u00ff\u00b0]+/g, " ").trim() + " ";
    s = s.replace(STOP, " ");
    var words = function(x) {
      return x.split(" ").filter(function(w) {
        return w && !COUNT[w];
      });
    };
    var of = /^(.*?)\s(?:of|de|du|des|del|d)\s(.*)$/.exec(s), l = of ? words(of[1]) : words(s);
    if (of && !l.length) return lessIsBetter(of[2]);
    if (!l.length) return false;
    if (l.some(function(w) {
      return GOOD[w];
    })) return false;
    if (l.some(function(w) {
      return OWN[w];
    })) return l.some(function(w) {
      return ANY[w];
    });
    return !!(LAST[l[l.length - 1]] || FIRST[l[0]] || l.some(function(w) {
      return ANY[w];
    }));
  }

  // apps/bridge/src/carried/views/lib/widgets-plot-whether-less-measure.ts
  var names = { cutWidgetsPlotWhetherLessMeasure: { lessIsBetter: lessIsBetter } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/views/lib/widgets-plot-whether-less-measure.ts", "carried": ["cutWidgetsPlotWhetherLessMeasure"], "dropped": [], "where": [] });
})();
