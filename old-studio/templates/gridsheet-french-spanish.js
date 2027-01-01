// Made by tools/bridge.mjs from apps/bridge/src/carried/gridsheet-french-spanish.ts: not written by hand. It hangs what the moved part offers on the old shared name.
(function() {
  "use strict";
  // apps/bridge/src/index.ts
  var isHolder = function(x) { return (typeof x === "object" || typeof x === "function") && x !== null };
  function carry(shared, offered, list) {
    if (!isHolder(shared)) throw new Error("The bridge (".concat(list.from, "): the old shared name is not there."));
    var offers = Object.keys(offered);
    for (var i = 0; i < offers.length; i += 1) {
      var name = offers[i];
      if (!list.carried.includes(name) && !list.dropped.includes(name)) {
        throw new Error("The bridge (".concat(list.from, '): "').concat(name, '" is not on the list of what existed. The bridge only carries what existed: nothing new is written against it.'));
      }
    }
    var order = list.carried.slice().sort(function(a, b) { return a.split(".").length - b.split(".").length || (a < b ? -1 : a > b ? 1 : 0) });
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

  // packages/ground-keeping/src/gridsheet-small-choices-kept.ts
  function smallChoices(ask) {
    function sums(k, on) {
      var o = {};
      try {
        o = JSON.parse(ask.small().getItem("portal.sums") || "{}") || {};
        if (k) {
          if (on) delete o[k];
          else o[k] = 0;
          ask.small().setItem("portal.sums", JSON.stringify(o));
        }
      } catch (e) {
      }
      return o;
    }
    function offers(on) {
      try {
        if (on === false) ask.small().setItem("portal.offers", "0");
        else if (on) ask.small().removeItem("portal.offers");
        return ask.small().getItem("portal.offers") !== "0";
      } catch (e) {
        return on !== false;
      }
    }
    return { sums: sums, offers: offers };
  }

  // packages/ground-words/src/gridsheet-french-spanish.ts
  var SHEET_WORDS = [
    // a row of the data that holds a total (step R-Twice)
    ["Make it the Total row", "En faire la ligne Total", "Convertirlo en la fila Total"],
    ["Leave it out", "Ne pas la compter", "No contarla"],
    ["Leave it as it is", "Laisser tel quel", "Dejarlo como est\xE1"],
    ["The total stands in the Total row now.", "Le total se trouve maintenant dans la ligne Total.", "El total est\xE1 ahora en la fila Total."],
    ["A row that holds a total is not counted any more.", "Une ligne qui contient un total n\u2019est plus compt\xE9e.", "Una fila que contiene un total ya no se cuenta."],
    ["Merged cells stand in the way. Press again to take them apart, each row with its word, and sort.", "Des cellules fusionn\xE9es g\xEAnent. Appuyez encore pour les s\xE9parer, chaque ligne avec son mot, et trier.", "Hay celdas combinadas en medio. Pulse otra vez para separarlas, cada fila con su palabra, y ordenar."],
    ["Newest day", "Dernier jour", "\xDAltimo d\xEDa"],
    ["The day before", "La veille", "El d\xEDa anterior"],
    ["This week", "Cette semaine", "Esta semana"],
    ["Last week", "La semaine derni\xE8re", "La semana pasada"],
    ["Last 7 days", "7 derniers jours", "\xDAltimos 7 d\xEDas"],
    ["Last quarter", "Le trimestre dernier", "El trimestre pasado"],
    ["Today", "Aujourd\u2019hui", "Hoy"],
    ["Yesterday", "Hier", "Ayer"],
    ["Put in", "Ins\xE9rer", "Insertar"],
    ["Take out", "Supprimer", "Quitar"],
    ["Filters are off. Ctrl+Shift+L brings them back.", "Les filtres sont retir\xE9s. Ctrl+Maj+L les remet.", "Los filtros est\xE1n quitados. Ctrl+May\xFAs+L los devuelve."],
    ["Filters are on.", "Les filtres sont en place.", "Los filtros est\xE1n puestos."],
    ["Copied in between.", "Copi\xE9 entre les autres.", "Copiado entre las dem\xE1s."],
    ["Moved in between.", "D\xE9plac\xE9 entre les autres.", "Movido entre las dem\xE1s."],
    ["Moved. The formulas that read these cells follow them.", "D\xE9plac\xE9. Les formules qui lisent ces cellules les suivent.", "Movido. Las f\xF3rmulas que leen estas celdas las siguen."],
    ["Copy cells of this sheet first: their look goes with them.", "Copiez d\u2019abord des cellules de cette feuille : leur aspect les suit.", "Copie antes celdas de esta hoja: su aspecto va con ellas."],
    ["Copy cells first.", "Copiez d\u2019abord des cellules.", "Copie antes unas celdas."],
    ["The values are pasted.", "Les valeurs sont coll\xE9es.", "Los valores est\xE1n pegados."],
    ["The look is pasted.", "L\u2019aspect est coll\xE9.", "El aspecto est\xE1 pegado."],
    ["Pasted turned.", "Coll\xE9 en tournant.", "Pegado girado."],
    ["What this line says", "Ce que dit cette ligne", "Lo que dice esta l\xEDnea"],
    ["Drop them clear of where they stand, or above or below in the same columns.", "D\xE9posez-les hors de leur place, ou plus haut ou plus bas dans les m\xEAmes colonnes.", "Su\xE9ltelas fuera de su sitio, o m\xE1s arriba o m\xE1s abajo en las mismas columnas."]
  ];
  var SHEET_FRAMES = [
    [/^Row ([\d,]+) holds a total of the rows over it and is counted as a row itself\.$/, ["La ligne $1 contient un total des lignes au-dessus et est elle-m\xEAme compt\xE9e comme une ligne.", "La fila $1 contiene un total de las filas de arriba y se cuenta tambi\xE9n como una fila."]],
    [/^([\d,]+) rows hold a total of the rows over them and are counted as rows themselves: ([\d, \u2026]+)\.$/, ["$1 lignes contiennent un total des lignes au-dessus et sont elles-m\xEAmes compt\xE9es comme des lignes : $2.", "$1 filas contienen un total de las filas de arriba y se cuentan tambi\xE9n como filas: $2."]]
  ];

  // apps/bridge/src/carried/gridsheet-french-spanish.ts
  var names = { cutGridsheetFrenchSpanish: { SHEET_WORDS: SHEET_WORDS, SHEET_FRAMES: SHEET_FRAMES, smallChoices: smallChoices } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/gridsheet-french-spanish.ts", "carried": ["cutGridsheetFrenchSpanish"], "dropped": [], "where": [] });
})();
