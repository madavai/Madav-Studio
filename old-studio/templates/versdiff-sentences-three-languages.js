// Made by tools/bridge.mjs from apps/bridge/src/carried/versdiff-sentences-three-languages.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-words/src/versdiff-sentences-three-languages.ts
  var VERSDIFF_WORDS = [
    ["Looking for what was changed\u2026", "Recherche de ce qui a chang\xE9\u2026", "Buscando qu\xE9 cambi\xF3\u2026"],
    ["Nothing was changed here since the version before.", "Rien n\u2019a chang\xE9 ici depuis la version pr\xE9c\xE9dente.", "Nada cambi\xF3 aqu\xED desde la versi\xF3n anterior."],
    ["The first version kept: there is none before it to compare with.", "La premi\xE8re version gard\xE9e : aucune avant elle \xE0 comparer.", "La primera versi\xF3n guardada: no hay otra anterior con la que comparar."],
    ["This tab came in with this version.", "Cet onglet est arriv\xE9 avec cette version.", "Esta pesta\xF1a lleg\xF3 con esta versi\xF3n."],
    ["Its state before is let go, so nothing can be compared.", "Son \xE9tat d\u2019avant n\u2019est plus gard\xE9 : rien \xE0 comparer.", "Su estado anterior ya no se guarda: no hay nada que comparar."],
    ["nothing", "rien", "nada"],
    ["Row added", "Ligne ajout\xE9e", "Fila a\xF1adida"],
    ["Row moved", "Ligne d\xE9plac\xE9e", "Fila movida"],
    ["It stood in row", "Elle \xE9tait \xE0 la ligne", "Estaba en la fila"],
    ["Row deleted here", "Ligne supprim\xE9e ici", "Fila eliminada aqu\xED"],
    ["Column added", "Colonne ajout\xE9e", "Columna a\xF1adida"],
    ["Column deleted here", "Colonne supprim\xE9e ici", "Columna eliminada aqu\xED"],
    ["Worked out another way", "Calcul\xE9e autrement", "Calculada de otra forma"],
    ["1 column worked out another way", "1 colonne calcul\xE9e autrement", "1 columna calculada de otra forma"],
    ["Taken off", "Retir\xE9", "Quitado"],
    ["Number format", "Format des nombres", "Formato de los n\xFAmeros"],
    ["Words in a cell", "Mots dans une cellule", "Palabras de una celda"],
    ["Merged cells", "Cellules fusionn\xE9es", "Celdas combinadas"],
    ["Groups", "Groupes", "Grupos"],
    ["Column moved", "Colonne d\xE9plac\xE9e", "Columna movida"],
    ["Hidden now", "Masqu\xE9 maintenant", "Oculto ahora"],
    ["Shown again", "De nouveau affich\xE9", "Mostrado de nuevo"],
    ["It is hidden here", "C\u2019est masqu\xE9 ici", "Aqu\xED est\xE1 oculto"],
    ["It is not among the rows that show", "Ce n\u2019est pas parmi les lignes affich\xE9es", "No est\xE1 entre las filas que se ven"],
    ["Fill colour", "Couleur de fond", "Color de relleno"],
    ["Wrap", "Retour \xE0 la ligne", "Ajustar texto"]
  ];
  var VERSDIFF_FRAMES = [
    [/^([\d,]+) rows deleted here$/, ["$1 lignes supprim\xE9es ici", "$1 filas eliminadas aqu\xED"]],
    [/^([\d,]+) columns deleted here$/, ["$1 colonnes supprim\xE9es ici", "$1 columnas eliminadas aqu\xED"]],
    [/^([\d,]+) columns worked out another way$/, ["$1 colonnes calcul\xE9es autrement", "$1 columnas calculadas de otra forma"]],
    [/^Change ([\d,]+) of ([\d,]+)$/, ["Changement $1 sur $2", "Cambio $1 de $2"]]
  ];

  // apps/bridge/src/carried/versdiff-sentences-three-languages.ts
  var names = { cutVersdiffSentencesThreeLanguages: { VERSDIFF_WORDS: VERSDIFF_WORDS, VERSDIFF_FRAMES: VERSDIFF_FRAMES } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/versdiff-sentences-three-languages.ts", "carried": ["cutVersdiffSentencesThreeLanguages"], "dropped": [], "where": [] });
})();
