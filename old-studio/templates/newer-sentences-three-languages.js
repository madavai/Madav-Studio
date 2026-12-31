// Made by tools/bridge.mjs from apps/bridge/src/carried/newer-sentences-three-languages.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-words/src/newer-sentences-three-languages.ts
  var KINDS = ["rows-in", "rows-out", "rows-changed", "cols-in", "cols-out", "cols-renamed", "values", "far", "twice", "alike", "total"];
  var NEWER_WORDS = [
    [" new row", " nouvelle ligne", " fila nueva"],
    [" new rows", " nouvelles lignes", " filas nuevas"],
    [" row is gone", " ligne a disparu", " fila ya no est\xE1"],
    [" rows are gone", " lignes ont disparu", " filas ya no est\xE1n"],
    [" row reads otherwise", " ligne se lit autrement", " fila se lee de otro modo"],
    [" rows read otherwise", " lignes se lisent autrement", " filas se leen de otro modo"],
    [" new column", " nouvelle colonne", " columna nueva"],
    [" new columns", " nouvelles colonnes", " columnas nuevas"],
    [" column is gone", " colonne a disparu", " columna ya no est\xE1"],
    [" columns are gone", " colonnes ont disparu", " columnas ya no est\xE1n"],
    [" column has a new name", " colonne a un nouveau nom", " columna tiene otro nombre"],
    [" columns have a new name", " colonnes ont un nouveau nom", " columnas tienen otro nombre"],
    [" value never seen before", " valeur jamais vue", " valor nunca visto"],
    [" values never seen before", " valeurs jamais vues", " valores nunca vistos"],
    [" figure far off", " chiffre tr\xE8s \xE9loign\xE9", " cifra muy alejada"],
    [" figures far off", " chiffres tr\xE8s \xE9loign\xE9s", " cifras muy alejadas"],
    [" value stands more than once now", " valeur figure maintenant plus d\u2019une fois", " valor aparece ahora m\xE1s de una vez"],
    [" values stand more than once now", " valeurs figurent maintenant plus d\u2019une fois", " valores aparecen ahora m\xE1s de una vez"],
    [" row stands a second time, word for word", " ligne figure une seconde fois, mot pour mot", " fila aparece una segunda vez, palabra por palabra"],
    [" rows stand a second time, word for word", " lignes figurent une seconde fois, mot pour mot", " filas aparecen una segunda vez, palabra por palabra"],
    [" new value looks like one already there", " nouvelle valeur ressemble \xE0 une valeur d\xE9j\xE0 pr\xE9sente", " valor nuevo se parece a uno que ya est\xE1"],
    [" new values look like one already there", " nouvelles valeurs ressemblent \xE0 une valeur d\xE9j\xE0 pr\xE9sente", " valores nuevos se parecen a uno que ya est\xE1"],
    ["the total moved from ", "le total est pass\xE9 de ", "el total pas\xF3 de "],
    [" to ", " \xE0 ", " a "],
    [": ", " : ", ": "],
    [", ", ", ", ", "],
    ["On ", "Sur ", "En "],
    [" row", " ligne", " fila"],
    [" rows", " lignes", " filas"],
    ["Outside ", "Hors de ", "Fuera de "],
    [" before", " avant", " antes"],
    ["The rows went from ", "Les lignes sont pass\xE9es de ", "Las filas pasaron de "],
    ["Nothing changed since the last file.", "Rien n\u2019a chang\xE9 depuis le dernier fichier.", "Nada ha cambiado desde el \xFAltimo archivo."],
    ["The first file: there is none before it to compare with.", "Le premier fichier : aucun avant lui \xE0 comparer.", "El primer archivo: no hay ninguno anterior con el que comparar."],
    ["Show them", "Les afficher", "Mostrarlos"],
    ["Earlier versions", "Versions ant\xE9rieures", "Versiones anteriores"],
    ["Rename a column", "Renommer une colonne", "Cambiar el nombre de una columna"],
    ["Column kinds", "Natures des colonnes", "Tipos de columna"],
    ["Checks", "Contr\xF4les", "Comprobaciones"],
    ["Remove duplicates", "Supprimer les doublons", "Quitar duplicados"],
    ["Make look-alikes one", "R\xE9unir les semblables", "Unir los parecidos"]
  ];
  var ONE = {
    "rows-in": [" new row", " new rows"],
    "rows-out": [" row is gone", " rows are gone"],
    "rows-changed": [" row reads otherwise", " rows read otherwise"],
    "cols-in": [" new column", " new columns"],
    "cols-out": [" column is gone", " columns are gone"],
    "cols-renamed": [" column has a new name", " columns have a new name"],
    values: [" value never seen before", " values never seen before"],
    far: [" figure far off", " figures far off"],
    twice: [" value stands more than once now", " values stand more than once now"],
    rows2: [" row stands a second time, word for word", " rows stand a second time, word for word"],
    alike: [" new value looks like one already there", " new values look like one already there"]
  };
  function ways(o) {
    o = o || {};
    var str = function(v) {
      return String(v);
    };
    return { count: typeof o.count === "function" ? o.count : str, figure: typeof o.figure === "function" ? o.figure : function(_, v) {
      return String(v);
    } };
  }
  function newerSay(f, o) {
    if (!f || KINDS.indexOf(f.kind) < 0) return null;
    var w = ways(o), own = function(t) {
      return { own: String(t) };
    }, n2 = own(w.count(f.n)), many = function(k) {
      return ONE[k][f.n === 1 ? 0 : 1];
    };
    var fig = function(v) {
      return own(w.figure(f.key, v));
    }, out = { text: [], sub: [] };
    if (f.kind === "total") {
      out.text = [own(f.label), ": ", "the total moved from ", fig(f.was), " to ", fig(f.now)];
      if (f.had !== f.has) out.sub = ["The rows went from ", own(w.count(f.had)), " to ", own(w.count(f.has))];
      return out;
    }
    if (f.kind === "twice" && !f.key) {
      out.text = [n2, many("rows2")];
      if (f.was) out.sub = [own(w.count(f.was)), " before"];
      return out;
    }
    out.text = f.key ? [own(f.label), ": ", n2, many(f.kind)] : [n2, many(f.kind)];
    if (f.kind === "far") out.sub = ["Outside ", fig(f.low), " to ", fig(f.high)];
    else if ((f.kind === "values" || f.kind === "twice" || f.kind === "alike") && f.of) out.sub = ["On ", own(w.count(f.of)), f.of === 1 ? " row" : " rows"];
    return out;
  }
  function newerLine(d, o) {
    if (!d || d.first) return ["The first file: there is none before it to compare with."];
    var out = [];
    (Array.isArray(d.finds) ? d.finds : []).forEach(function(f) {
      var s = newerSay(f, o);
      if (!s) return;
      if (out.length) out.push(", ");
      out = out.concat(s.text);
    });
    return out.length ? out : ["Nothing changed since the last file."];
  }

  // apps/bridge/src/carried/newer-sentences-three-languages.ts
  var names = { cutNewerSentencesThreeLanguages: { NEWER_WORDS: NEWER_WORDS, newerSay: newerSay, newerLine: newerLine } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/newer-sentences-three-languages.ts", "carried": ["cutNewerSentencesThreeLanguages"], "dropped": [], "where": [] });
})();
