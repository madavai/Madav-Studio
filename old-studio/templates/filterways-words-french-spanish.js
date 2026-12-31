// Made by tools/bridge.mjs from apps/bridge/src/carried/filterways-words-french-spanish.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-words/src/filterways-words-french-spanish.ts
  var FILTERWAY_WORDS = [
    ["Last quarter", "Le trimestre dernier", "El trimestre pasado"],
    ["Between", "Entre", "Entre"],
    ["Ends with", "Finit par", "Termina en"],
    ["Is empty", "Vide", "Vac\xEDa"],
    ["Conditions", "Conditions", "Condiciones"],
    ["No cell of it is empty.", "Aucune cellule n\u2019en est vide.", "Ninguna de sus celdas est\xE1 vac\xEDa."],
    ["Calendar", "Calendrier", "Calendario"],
    ["The month before", "Le mois pr\xE9c\xE9dent", "El mes anterior"],
    ["The month after", "Le mois suivant", "El mes siguiente"],
    ["Mon", "lun.", "lun"],
    ["Tue", "mar.", "mar"],
    ["Wed", "mer.", "mi\xE9"],
    ["Thu", "jeu.", "jue"],
    ["Fri", "ven.", "vie"],
    ["Sat", "sam.", "s\xE1b"],
    ["Sun", "dim.", "dom"],
    ["This is no day: ", "Ce n\u2019est pas un jour : ", "No es un d\xEDa: "],
    ["Counted from the newest day in the data: it moves on by itself.", "Compt\xE9 depuis le jour le plus r\xE9cent des donn\xE9es : il avance tout seul.", "Se cuenta desde el d\xEDa m\xE1s reciente de los datos: avanza solo."],
    ["Counted from today, since the data goes past it: it moves on by itself.", "Compt\xE9 depuis aujourd\u2019hui, car les donn\xE9es vont au-del\xE0 : il avance tout seul.", "Se cuenta desde hoy, porque los datos van m\xE1s all\xE1: avanza solo."]
  ];
  var FILTERWAY_FRAMES = [
    [/^(\d+) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) to (\d+) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)$/, ["$1 m2 au $3 m4", "$1 m2 a $3 m4"], "m"],
    [/^(\d+) to (\d+) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)$/, ["$1 au $2 m3", "$1 a $2 m3"], "m"],
    [/^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d\d) to (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d\d)$/, ["m1 $2 \xE0 m3 $4", "m1 $2 a m3 $4"], "m"]
  ];

  // apps/bridge/src/carried/filterways-words-french-spanish.ts
  var names = { cutFilterwaysWordsFrenchSpanish: { FILTERWAY_WORDS: FILTERWAY_WORDS, FILTERWAY_FRAMES: FILTERWAY_FRAMES } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/filterways-words-french-spanish.ts", "carried": ["cutFilterwaysWordsFrenchSpanish"], "dropped": [], "where": [] });
})();
