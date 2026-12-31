// Made by tools/bridge.mjs from apps/bridge/src/carried/sourcepaper-sentences-french-spanish.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-words/src/sourcepaper-sentences-french-spanish.ts
  var SOURCEPAPER_WORDS = [
    ["The page as it will be printed", "La page telle qu\u2019elle sera imprim\xE9e", "La p\xE1gina tal como se imprimir\xE1"],
    ["The page before", "La page pr\xE9c\xE9dente", "La p\xE1gina anterior"],
    ["The next page", "La page suivante", "La p\xE1gina siguiente"],
    ["The paper stands", "Sens du papier", "Posici\xF3n del papel"],
    ["Upright", "Portrait", "Vertical"],
    ["On its side", "Paysage", "Horizontal"],
    ["From page", "De la page", "Desde la p\xE1gina"],
    ["To page", "\xC0 la page", "Hasta la p\xE1gina"],
    ["Done. Open the report and print it, or save it as PDF.", "Termin\xE9. Ouvrez le rapport et imprimez-le, ou enregistrez-le en PDF.", "Listo. Abra el informe e impr\xEDmalo, o gu\xE1rdelo como PDF."],
    ["Print the pages", "Imprimer les pages", "Imprimir las p\xE1ginas"],
    ["Counting the pages\u2026", "Comptage des pages\u2026", "Contando las p\xE1ginas\u2026"],
    ["Making the pages\u2026", "Cr\xE9ation des pages\u2026", "Creando las p\xE1ginas\u2026"],
    ["So many columns stand very narrow. Hide some first, or turn the paper on its side.", "Tant de colonnes sont tr\xE8s \xE9troites. Masquez-en d\u2019abord, ou choisissez Paysage.", "Tantas columnas quedan muy estrechas. Oculte antes algunas, o ponga el papel en horizontal."],
    ["So many pages keep the browser busy for a while. From page and To page make fewer.", "Autant de pages occupent le navigateur un moment. De la page et \xC0 la page en font moins.", "Tantas p\xE1ginas ocupan el navegador un rato. Desde la p\xE1gina y Hasta la p\xE1gina hacen menos."],
    ["The words are small, so that every column fits.", "Les mots sont petits, pour que chaque colonne tienne.", "Las palabras son peque\xF1as, para que quepan todas las columnas."]
  ];
  var SOURCEPAPER_FRAMES = [
    [/^Page ([\d,]+) of ([\d,]+)$/, ["Page $1 sur $2", "P\xE1gina $1 de $2"]],
    [/^([\d,]+) pages?$/, ["$1 pages", "$1 p\xE1ginas"]],
    [/^([\d,]+) of ([\d,]+) pages$/, ["$1 sur $2 pages", "$1 de $2 p\xE1ginas"]],
    [/^Could not count the pages: (.+)$/, ["Les pages n\u2019ont pas pu \xEAtre compt\xE9es : $1", "No se pudieron contar las p\xE1ginas: $1"]]
  ];

  // apps/bridge/src/carried/sourcepaper-sentences-french-spanish.ts
  var names = { cutSourcepaperSentencesFrenchSpanish: { SOURCEPAPER_WORDS: SOURCEPAPER_WORDS, SOURCEPAPER_FRAMES: SOURCEPAPER_FRAMES } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/sourcepaper-sentences-french-spanish.ts", "carried": ["cutSourcepaperSentencesFrenchSpanish"], "dropped": [], "where": [] });
})();
