// Made by tools/bridge.mjs from apps/bridge/src/carried/register-json-sentence-patterns-names.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-words/src/register-json-sentence-patterns-names.ts
  var REGISTER_FRAMES = {
    en: {
      mo: "{thing} {does} {ease} when {by}.",
      rc: "When {when}, {thing} {then}.",
      ctl: "{ctl} \u201C{nm}\u201D moves",
      ctl0: "{ctl} moves",
      and: " and ",
      sep: ", ",
      libMo: "{does} when {by}",
      libRc: "When {when}: {then}",
      libData: "{block}, with {data}",
      why: "Your data has {data}: {name}.",
      whyOn: "A ready effect for {thing}.",
      whyHas: "{thing} has {data}.",
      whyData: "Your data has {data}.",
      tile: "{form}: {m} by {by}.",
      tile0: "{form}: {m}.",
      blkLead: "{top} leads {m} with {v}, {p} of the whole.",
      blkLead1: "{top} leads {m} with {v}.",
      blkFig: "{m} stands at {v}.",
      blkFigT: "{m} stands at {v}, {p} of its target.",
      blkRise: "{m} rose {p} from {a} to {b}.",
      blkFall: "{m} fell {p} from {a} to {b}.",
      blkHeld: "{m} held at {v} from {a} to {b}.",
      workSum: "{v} = the sum of {m} over {rows}.",
      workAvg: "{v} = the average of {m} over {rows}.",
      workCount: "{v} = {m}, each counted once, in {rows}.",
      workRatio: "{v} = {m}, worked out from the totals of {rows}.",
      workIs: "{v} = {m}, read from {rows}.",
      workRows: "{n} rows",
      workRow: "one row",
      workFrom: "From {file}, {when}.",
      workFrom0: "From {file}.",
      workF: "Filters in force: {f}.",
      workF0: "Filters in force: none.",
      workOwn: "Its own filters, whatever the page says: {f}.",
      remHalf: "{n} alone is more than half of {t}: {p}.",
      remBig: "{n} is the largest of {t}: {v}, {p} of the whole.",
      remRise: "{n} rose fastest in {t}: up {p} in {m}, from {a} to {b}.",
      remFall: "{n} fell the most in {t}: down {p} in {m}, from {a} to {b}.",
      ntSpike: "{t}: {m} jumped to {v}, {p} above the average of {b}.",
      ntDip: "{t}: {m} dropped to {v}, {p} below the average of {b}.",
      ntHigh: "{t}: {m} is a record, {v}, the highest of {c}.",
      ntLow: "{t}: {m} is a record low, {v}, the lowest of {c}.",
      ntBreakUp: "{t}: a rise of {c} broke in {m}, down to {v}.",
      ntBreakDown: "{t}: a fall of {c} broke in {m}, up to {v}.",
      ntBd: "the {n} days before",
      ntBw: "the {n} weeks before",
      ntBm: "the {n} months before",
      ntBq: "the {n} quarters before",
      ntBy: "the {n} years before",
      ntCd: "{n} days",
      ntCw: "{n} weeks",
      ntCm: "{n} months",
      ntCq: "{n} quarters",
      ntCy: "{n} years",
      ntQ: "Q",
      ntW: "W"
    },
    fr: {
      mo: "{thing} {does} {ease} quand {by}.",
      rc: "Quand {when}, {thing} {then}.",
      ctl: "{ctl} \xAB {nm} \xBB bouge",
      ctl0: "{ctl} bouge",
      and: " et ",
      sep: ", ",
      libMo: "{does} quand {by}",
      libRc: "Quand {when} : {then}",
      libData: "{block}, avec {data}",
      why: "Vos donn\xE9es ont {data} : {name}.",
      whyOn: "Un effet pr\xEAt pour {thing}.",
      whyHas: "{thing} contient {data}.",
      whyData: "Vos donn\xE9es ont {data}.",
      tile: "{form} : {m} par {by}.",
      tile0: "{form} : {m}.",
      blkLead: "{top} m\xE8ne {m} avec {v}, {p} du total.",
      blkLead1: "{top} m\xE8ne {m} avec {v}.",
      blkFig: "{m} s\u2019\xE9tablit \xE0 {v}.",
      blkFigT: "{m} s\u2019\xE9tablit \xE0 {v}, {p} de son objectif.",
      blkRise: "{m} a augment\xE9 de {p} de {a} \xE0 {b}.",
      blkFall: "{m} a baiss\xE9 de {p} de {a} \xE0 {b}.",
      blkHeld: "{m} est rest\xE9 \xE0 {v} de {a} \xE0 {b}.",
      workSum: "{v} = la somme de {m} sur {rows}.",
      workAvg: "{v} = la moyenne de {m} sur {rows}.",
      workCount: "{v} = {m}, chacun compt\xE9 une fois, dans {rows}.",
      workRatio: "{v} = {m}, calcul\xE9 \xE0 partir des totaux de {rows}.",
      workIs: "{v} = {m}, lu dans {rows}.",
      workRows: "{n} lignes",
      workRow: "une ligne",
      workFrom: "De {file}, {when}.",
      workFrom0: "De {file}.",
      workF: "Filtres en vigueur : {f}.",
      workF0: "Filtres en vigueur : aucun.",
      workOwn: "Ses propres filtres, quoi que dise la page : {f}.",
      remHalf: "{n} fait \xE0 lui seul plus de la moiti\xE9 de {t} : {p}.",
      remBig: "{n} est le plus grand de {t} : {v}, {p} du total.",
      remRise: "{n} a le plus progress\xE9 dans {t} : en hausse de {p} en {m}, de {a} \xE0 {b}.",
      remFall: "{n} a le plus recul\xE9 dans {t} : en baisse de {p} en {m}, de {a} \xE0 {b}.",
      ntSpike: "{t} : {m} a bondi \xE0 {v}, {p} au-dessus de la moyenne des {b}.",
      ntDip: "{t} : {m} est tomb\xE9 \xE0 {v}, {p} sous la moyenne des {b}.",
      ntHigh: "{t} : {m} est un record, {v}, le plus haut de {c}.",
      ntLow: "{t} : {m} est un record \xE0 la baisse, {v}, le plus bas de {c}.",
      ntBreakUp: "{t} : une hausse de {c} s\u2019est rompue en {m}, \xE0 {v}.",
      ntBreakDown: "{t} : une baisse de {c} s\u2019est rompue en {m}, \xE0 {v}.",
      ntBd: "{n} jours pr\xE9c\xE9dents",
      ntBw: "{n} semaines pr\xE9c\xE9dentes",
      ntBm: "{n} mois pr\xE9c\xE9dents",
      ntBq: "{n} trimestres pr\xE9c\xE9dents",
      ntBy: "{n} ann\xE9es pr\xE9c\xE9dentes",
      ntCd: "{n} jours",
      ntCw: "{n} semaines",
      ntCm: "{n} mois",
      ntCq: "{n} trimestres",
      ntCy: "{n} ann\xE9es",
      ntQ: "T",
      ntW: "S"
    },
    es: {
      mo: "{thing} {does} {ease} cuando {by}.",
      rc: "Cuando {when}, {thing} {then}.",
      ctl: "{ctl} \xAB{nm}\xBB se mueve",
      ctl0: "{ctl} se mueve",
      and: " y ",
      sep: ", ",
      libMo: "{does} cuando {by}",
      libRc: "Cuando {when}: {then}",
      libData: "{block}, con {data}",
      why: "Sus datos tienen {data}: {name}.",
      whyOn: "Un efecto listo para {thing}.",
      whyHas: "{thing} tiene {data}.",
      whyData: "Sus datos tienen {data}.",
      tile: "{form}: {m} por {by}.",
      tile0: "{form}: {m}.",
      blkLead: "{top} lidera {m} con {v}, {p} del total.",
      blkLead1: "{top} lidera {m} con {v}.",
      blkFig: "{m} se sit\xFAa en {v}.",
      blkFigT: "{m} se sit\xFAa en {v}, {p} de su objetivo.",
      blkRise: "{m} subi\xF3 un {p} de {a} a {b}.",
      blkFall: "{m} baj\xF3 un {p} de {a} a {b}.",
      blkHeld: "{m} se mantuvo en {v} de {a} a {b}.",
      workSum: "{v} = la suma de {m} en {rows}.",
      workAvg: "{v} = el promedio de {m} en {rows}.",
      workCount: "{v} = {m}, cada uno contado una vez, en {rows}.",
      workRatio: "{v} = {m}, calculado a partir de los totales de {rows}.",
      workIs: "{v} = {m}, le\xEDdo en {rows}.",
      workRows: "{n} filas",
      workRow: "una fila",
      workFrom: "De {file}, {when}.",
      workFrom0: "De {file}.",
      workF: "Filtros vigentes: {f}.",
      workF0: "Filtros vigentes: ninguno.",
      workOwn: "Sus propios filtros, diga lo que diga la p\xE1gina: {f}.",
      remHalf: "{n} es por s\xED solo m\xE1s de la mitad de {t}: {p}.",
      remBig: "{n} es el mayor de {t}: {v}, {p} del total.",
      remRise: "{n} fue lo que m\xE1s subi\xF3 en {t}: {p} m\xE1s en {m}, de {a} a {b}.",
      remFall: "{n} fue lo que m\xE1s baj\xF3 en {t}: {p} menos en {m}, de {a} a {b}.",
      ntSpike: "{t}: {m} salt\xF3 a {v}, {p} por encima de la media de {b}.",
      ntDip: "{t}: {m} cay\xF3 a {v}, {p} por debajo de la media de {b}.",
      ntHigh: "{t}: {m} es un r\xE9cord, {v}, el m\xE1s alto de {c}.",
      ntLow: "{t}: {m} es un r\xE9cord a la baja, {v}, el m\xE1s bajo de {c}.",
      ntBreakUp: "{t}: una subida de {c} se rompi\xF3 en {m}, hasta {v}.",
      ntBreakDown: "{t}: una bajada de {c} se rompi\xF3 en {m}, hasta {v}.",
      ntBd: "los {n} d\xEDas anteriores",
      ntBw: "las {n} semanas anteriores",
      ntBm: "los {n} meses anteriores",
      ntBq: "los {n} trimestres anteriores",
      ntBy: "los {n} a\xF1os anteriores",
      ntCd: "{n} d\xEDas",
      ntCw: "{n} semanas",
      ntCm: "{n} meses",
      ntCq: "{n} trimestres",
      ntCy: "{n} a\xF1os",
      ntQ: "T",
      ntW: "S"
    }
  };
  var REGISTER_DATA = {
    measure: { en: "a measure", fr: "une mesure", es: "una medida", w: 0 },
    two: { en: "a second measure", fr: "une deuxi\xE8me mesure", es: "una segunda medida", w: 3 },
    month: { en: "months", fr: "des mois", es: "meses", w: 2 },
    grouping: { en: "a grouping", fr: "un regroupement", es: "una agrupaci\xF3n", w: 1 },
    countries: { en: "countries", fr: "des pays", es: "pa\xEDses", w: 5 },
    target: { en: "a target", fr: "un objectif", es: "un objetivo", w: 4 },
    range: { en: "a range of figures", fr: "une plage de chiffres", es: "un intervalo de cifras", w: 1 },
    figure: { en: "a figure in words", fr: "un chiffre dans le texte", es: "una cifra en el texto", w: 1 },
    stages: { en: "stages in order", fr: "des \xE9tapes dans l\u2019ordre", es: "etapas en orden", w: 3 },
    levels: { en: "a hierarchy of groupings", fr: "une hi\xE9rarchie de regroupements", es: "una jerarqu\xEDa de agrupaciones", w: 4 }
  };
  var REGISTER_PHRASE = {
    en: {
      by: ["by", "per", "over", "across"],
      of: ["of", "on", "about"],
      in: ["in", "for", "during", "at"],
      last: ["last", "past", "latest"],
      target: ["target", "goal", "to"],
      top: ["top", "first"],
      mo: ["monthly", "month by month", "over time"],
      skip: ["a", "an", "the", "and", "that", "which", "its", "show", "me", "make", "it", "with", "like", "please", "i", "want", "see", "give", "chart", "graph"],
      num: ["one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"],
      shape: ["shape", "shapes", "form", "pointing", "pointed", "facing", "towards", "toward", "going", "goes", "to", "sided", "side", "sides"],
      alias: ["3: triangle", "5: pentagon", "6: hexagon", "7: heptagon", "8: octagon", "10: decagon", "12: dodecagon", "circle: oval", "ellipse: oval", "round: oval", "square: rectangle", "box: rectangle", "rhombus: diamond", "cylinder: can", "bubble: callout", "speech: callout", "burst: explosion", "seal: explosion", "donut: ring", "doughnut: ring", "bolt: lightning", "smiley: smiling", "banner: ribbon"]
    },
    fr: {
      by: ["par", "selon"],
      of: ["de", "du", "des", "d", "sur"],
      in: ["en", "pour", "dans", "pendant", "au"],
      last: ["dernier", "derniers", "derni\xE8re", "derni\xE8res"],
      target: ["objectif", "cible", "jusqu"],
      top: ["premiers", "top"],
      mo: ["mensuel", "mois par mois", "dans le temps"],
      skip: ["le", "la", "les", "l", "un", "une", "et", "qui", "que", "se", "s", "montre", "moi", "montrez", "fais", "faire", "avec", "comme", "je", "veux", "voir", "graphique"],
      num: ["un", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf", "dix", "onze", "douze"],
      shape: ["forme", "formes", "pointant", "point\xE9e", "point\xE9", "orient\xE9e", "orient\xE9", "vers", "qui", "va", "c\xF4t\xE9", "c\xF4t\xE9s", "\xE0", "au", "aux"],
      alias: ["cercle: ovale", "ellipse: ovale", "rond: ovale", "carr\xE9: rectangle", "bo\xEEte: rectangle", "pointe: branche", "pointes: branches", "beignet: anneau", "banni\xE8re: ruban"]
    },
    es: {
      by: ["por", "seg\xFAn"],
      of: ["de", "del", "sobre"],
      in: ["en", "para", "durante"],
      last: ["\xFAltimo", "\xFAltimos", "\xFAltima", "\xFAltimas"],
      target: ["objetivo", "meta", "hasta"],
      top: ["primeros", "top"],
      mo: ["mensual", "mes a mes", "en el tiempo"],
      skip: ["el", "la", "los", "las", "un", "una", "y", "que", "se", "muestra", "mu\xE9strame", "me", "haz", "hacer", "con", "como", "quiero", "ver", "gr\xE1fico", "a"],
      num: ["uno", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve", "diez", "once", "doce"],
      shape: ["forma", "formas", "apuntando", "apunta", "orientada", "orientado", "hacia", "va", "lado", "lados", "al"],
      alias: ["c\xEDrculo: \xF3valo", "elipse: \xF3valo", "redondo: \xF3valo", "cuadrado: rect\xE1ngulo", "caja: rect\xE1ngulo", "bocadillo: llamada", "dona: anillo", "pancarta: cinta"]
    }
  };

  // apps/bridge/src/carried/register-json-sentence-patterns-names.ts
  var names = { cutRegisterJsonSentencePatternsNames: { REGISTER_FRAMES: REGISTER_FRAMES, REGISTER_DATA: REGISTER_DATA, REGISTER_PHRASE: REGISTER_PHRASE } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/register-json-sentence-patterns-names.ts", "carried": ["cutRegisterJsonSentencePatternsNames"], "dropped": [], "where": [] });
})();
