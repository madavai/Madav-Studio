// Made by tools/bridge.mjs from apps/bridge/src/carried/masters-sentences-three-languages.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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
      var name2 = offers[i];
      if (!list.carried.includes(name2) && !list.dropped.includes(name2)) {
        throw new Error("The bridge (".concat(list.from, '): "').concat(name2, '" is not on the list of what existed. The bridge only carries what existed: nothing new is written against it.'));
      }
    }
    var order = list.carried.slice().sort(function(a, b) {
      return a.split(".").length - b.split(".").length || (a < b ? -1 : a > b ? 1 : 0);
    });
    for (var i2 = 0; i2 < order.length; i2 += 1) hang(shared, offered, list, order[i2]);
  }
  function hang(shared, offered, list, name2) {
    if (!Object.prototype.hasOwnProperty.call(offered, name2) || offered[name2] === void 0) {
      throw new Error("The bridge (".concat(list.from, '): "').concat(name2, '" is still asked for by an old script, and the moved part does not offer it.'));
    }
    var steps = name2.split(".");
    var last = steps.pop();
    var holder = shared;
    for (var i = 0; i < steps.length; i += 1) {
      var next = holder[steps[i]];
      if (!isHolder(next) && list.where.includes(name2)) return;
      if (!isHolder(next)) {
        throw new Error("The bridge (".concat(list.from, '): "').concat(name2, '" cannot be hung, because "').concat(steps.slice(0, i + 1).join("."), '" is not there yet. What offers it must stand earlier in the page.'));
      }
      holder = next;
    }
    holder[last] = offered[name2];
  }

  // packages/ground-words/src/masters-sentences-three-languages.ts
  var MASTER_LANGS = ["en", "fr", "es"];
  var MASTER_WORDS = {
    en: {
      why: {
        same: "the same",
        "case": "the same, capitals aside",
        spaces: "the same, spaces aside",
        marks: "the same, punctuation aside",
        accents: "the same, without accents",
        form: "the same words, a company form",
        short: "the same words, a short ending that may be a company form",
        forms: "the same words, another company form",
        order: "the same words, another order",
        swap: "two letters swapped",
        letter: "one letter apart"
      },
      state: { same: "In the list", took: "Accepted", left: "Left as it is", sure: "Sure", likely: "Likely", none: "No match" },
      list: "the list",
      none: "No match. Add it to {list}, or leave it.",
      gone: "{was} is no longer in {list}. Add it to {list}, or leave it.",
      noNames: "No names found.",
      found: ["{n} name found", "{n} names found"],
      theSame: ["{n} the same", "{n} the same"],
      accepted: ["{n} accepted", "{n} accepted"],
      leftN: ["{n} left as it is", "{n} left as they are"],
      proposed: ["{n} proposed", "{n} proposed"],
      noMatch: ["{n} with no match", "{n} with no match"],
      holds: ["{n} accepted name holds", "{n} accepted names hold"],
      goneN: ["{n} right name is no longer in {list}", "{n} right names are no longer in {list}"],
      anew: ["{n} name to match again", "{n} names to match again"],
      fresh: ["{n} new name to look at", "{n} new names to look at"],
      colGone: "This column is no longer there.",
      notNames: "Only a column of names can be matched to a list.",
      noNamesYet: "This column has no names yet.",
      needs: "A name needs a letter or a digit.",
      has: "The list already has this name.",
      hasAs: "The list already has this name, written as {to}."
    },
    fr: {
      why: {
        same: "identique",
        "case": "identique, aux majuscules pr\xE8s",
        spaces: "identique, aux espaces pr\xE8s",
        marks: "identique, \xE0 la ponctuation pr\xE8s",
        accents: "identique, sans les accents",
        form: "les m\xEAmes mots, une forme de soci\xE9t\xE9",
        short: "les m\xEAmes mots, une terminaison courte qui peut \xEAtre une forme de soci\xE9t\xE9",
        forms: "les m\xEAmes mots, une autre forme de soci\xE9t\xE9",
        order: "les m\xEAmes mots, dans un autre ordre",
        swap: "deux lettres invers\xE9es",
        letter: "une lettre de diff\xE9rence"
      },
      state: { same: "Dans la liste", took: "Accept\xE9", left: "Laiss\xE9 tel quel", sure: "S\xFBr", likely: "Probable", none: "Aucune correspondance" },
      list: "la liste",
      none: "Aucune correspondance. Ajoutez-le \xE0 {list}, ou laissez-le.",
      gone: "{was} n\u2019est plus dans {list}. Ajoutez-le \xE0 {list}, ou laissez-le.",
      noNames: "Aucun nom trouv\xE9.",
      found: ["{n} nom trouv\xE9", "{n} noms trouv\xE9s"],
      theSame: ["{n} identique", "{n} identiques"],
      accepted: ["{n} accept\xE9", "{n} accept\xE9s"],
      leftN: ["{n} laiss\xE9 tel quel", "{n} laiss\xE9s tels quels"],
      proposed: ["{n} propos\xE9", "{n} propos\xE9s"],
      noMatch: ["{n} sans correspondance", "{n} sans correspondance"],
      holds: ["{n} nom accept\xE9 tient toujours", "{n} noms accept\xE9s tiennent toujours"],
      goneN: ["{n} bon nom n\u2019est plus dans {list}", "{n} bons noms ne sont plus dans {list}"],
      anew: ["{n} nom \xE0 rapprocher de nouveau", "{n} noms \xE0 rapprocher de nouveau"],
      fresh: ["{n} nouveau nom \xE0 regarder", "{n} nouveaux noms \xE0 regarder"],
      colGone: "Cette colonne n\u2019existe plus.",
      notNames: "Seule une colonne de noms peut \xEAtre rapproch\xE9e d\u2019une liste.",
      noNamesYet: "Cette colonne n\u2019a pas encore de noms.",
      needs: "Un nom doit contenir une lettre ou un chiffre.",
      has: "La liste contient d\xE9j\xE0 ce nom.",
      hasAs: "La liste contient d\xE9j\xE0 ce nom, \xE9crit {to}."
    },
    es: {
      why: {
        same: "igual",
        "case": "igual, salvo las may\xFAsculas",
        spaces: "igual, salvo los espacios",
        marks: "igual, salvo la puntuaci\xF3n",
        accents: "igual, sin los acentos",
        form: "las mismas palabras, una forma societaria",
        short: "las mismas palabras, una terminaci\xF3n corta que puede ser una forma societaria",
        forms: "las mismas palabras, otra forma societaria",
        order: "las mismas palabras, en otro orden",
        swap: "dos letras intercambiadas",
        letter: "una letra de diferencia"
      },
      state: { same: "En la lista", took: "Aceptado", left: "Se deja como est\xE1", sure: "Seguro", likely: "Probable", none: "Sin coincidencia" },
      list: "la lista",
      none: "Sin coincidencia. A\xF1\xE1dalo a {list}, o d\xE9jelo.",
      gone: "{was} ya no est\xE1 en {list}. A\xF1\xE1dalo a {list}, o d\xE9jelo.",
      noNames: "No se encontraron nombres.",
      found: ["{n} nombre encontrado", "{n} nombres encontrados"],
      theSame: ["{n} igual", "{n} iguales"],
      accepted: ["{n} aceptado", "{n} aceptados"],
      leftN: ["{n} se deja como est\xE1", "{n} se dejan como est\xE1n"],
      proposed: ["{n} propuesto", "{n} propuestos"],
      noMatch: ["{n} sin coincidencia", "{n} sin coincidencia"],
      holds: ["{n} nombre aceptado sigue valiendo", "{n} nombres aceptados siguen valiendo"],
      goneN: ["{n} nombre correcto ya no est\xE1 en {list}", "{n} nombres correctos ya no est\xE1n en {list}"],
      anew: ["{n} nombre por emparejar de nuevo", "{n} nombres por emparejar de nuevo"],
      fresh: ["{n} nombre nuevo por revisar", "{n} nombres nuevos por revisar"],
      colGone: "Esta columna ya no existe.",
      notNames: "Solo una columna de nombres puede emparejarse con una lista.",
      noNamesYet: "Esta columna a\xFAn no tiene nombres.",
      needs: "Un nombre necesita una letra o una cifra.",
      has: "La lista ya tiene este nombre.",
      hasAs: "La lista ya tiene este nombre, escrito {to}."
    }
  };
  var has = function(o, k) {
    return Object.prototype.hasOwnProperty.call(o, k);
  };
  var arr = function(v) {
    return Array.isArray(v) ? v : [];
  };
  var name = function(v) {
    return typeof v === "string" ? v : typeof v === "number" && isFinite(v) ? String(v) : v && typeof v === "object" && !Array.isArray(v) ? name(v.name) : "";
  };
  var text = function(v, n2) {
    return name(v).replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim().slice(0, n2);
  };
  function masterLang(o) {
    return o && MASTER_LANGS.indexOf(o.lang) >= 0 ? o.lang : "en";
  }
  function masterFill(t, v) {
    return t.replace(/\{(\w+)\}/g, function(m, k) {
      return has(v, k) ? String(v[k]) : m;
    });
  }
  function masterSay(what, v, o) {
    o = o || {};
    var la = masterLang(o), W = MASTER_WORDS[la], count2 = typeof o.count === "function" ? o.count : function(n2) {
      return String(n2);
    }, li = text(o.list, 80) || W.list;
    var s = function(n2, forms) {
      return masterFill(forms[n2 === 1 || la === "fr" && n2 === 0 ? 0 : 1], { n: count2(n2), list: li });
    };
    if (what === "why") {
      var h = typeof v === "string" ? v : v && v.how;
      return has(W.why, h) ? W.why[h] : "";
    }
    if (what === "state") return v && has(W.state, v.state) ? W.state[v.state] : "";
    if (what === "none") return v && v.was ? masterFill(W.gone, { was: v.was, list: li }) : masterFill(W.none, { list: li });
    if (what === "head") {
      v = v || {};
      var n2 = v.n | 0;
      if (!n2) return W.noNames;
      var line2 = [s(n2, W.found), s(v.same | 0, W.theSame)];
      if (v.took | 0) line2.push(s(v.took | 0, W.accepted));
      if (v.left | 0) line2.push(s(v.left | 0, W.leftN));
      return line2.concat([s((v.sure | 0) + (v.likely | 0), W.proposed), s(v.none | 0, W.noMatch)]).join(" \xB7 ");
    }
    if (what === "again") {
      v = v || {};
      var parts = [s(arr(v.holds).length, W.holds)];
      var rights = new Set(arr(v.gone).map(function(p) {
        return Array.isArray(p) ? p[1] : p;
      })).size;
      if (rights) parts.push(s(rights, W.goneN));
      if (arr(v.anew).length) parts.push(s(v.anew.length, W.anew));
      if (arr(v.fresh).length) parts.push(s(v.fresh.length, W.fresh));
      return parts.join(" \xB7 ");
    }
    return "";
  }

  // apps/bridge/src/carried/masters-sentences-three-languages.ts
  var names = {
    cutMastersSentencesThreeLanguages: { MASTER_LANGS: MASTER_LANGS, MASTER_WORDS: MASTER_WORDS, masterLang: masterLang, masterFill: masterFill, masterSay: masterSay }
  };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/masters-sentences-three-languages.ts", "carried": ["cutMastersSentencesThreeLanguages"], "dropped": [], "where": [] });
})();
