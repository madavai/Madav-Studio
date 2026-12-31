// Made by tools/bridge.mjs from apps/bridge/src/carried/dyes-sentences-three-languages.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-words/src/dyes-colour-name-shade.ts
  var COLOUR_FR = /* @__PURE__ */ Object.freeze({ red: "rouge", orange: "orange", yellow: "jaune", green: "vert", blue: "bleu", purple: "violet", pink: "rose", brown: "brun", grey: "gris", black: "noir", white: "blanc" });
  var COLOUR_ES = /* @__PURE__ */ Object.freeze({ red: "rojo", orange: "naranja", yellow: "amarillo", green: "verde", blue: "azul", purple: "morado", pink: "rosa", brown: "marr\xF3n", grey: "gris", black: "negro", white: "blanco" });

  // packages/ground-words/src/dyes-sentences-three-languages.ts
  function dyeWords() {
    var W = [
      ["this colour", "cette couleur", "este color"],
      ["words in", "mots en", "palabras en"],
      ["mark in", "marque en", "marca en"],
      ["Colours", "Couleurs", "Colores"],
      ["One colour on top", "Une couleur en haut", "Un color arriba"],
      ["Rows sorted, one colour on top", "Lignes tri\xE9es, une couleur en haut", "Filas ordenadas, un color arriba"],
      ["Rows sorted, one colour at the end", "Lignes tri\xE9es, une couleur \xE0 la fin", "Filas ordenadas, un color al final"],
      ["Only this value", "Cette valeur seule", "Solo este valor"],
      ["Press a cell with a value first.", "Appuyez d\u2019abord sur une cellule avec une valeur.", "Pulse primero una celda con un valor."],
      ["This cell holds no figure.", "Cette cellule ne contient aucun chiffre.", "Esta celda no contiene ninguna cifra."],
      ["This cell holds no value to look for.", "Cette cellule ne contient aucune valeur \xE0 chercher.", "Esta celda no contiene ning\xFAn valor que buscar."]
    ];
    Object.keys(COLOUR_FR).forEach(function(n2) {
      W.push([n2, COLOUR_FR[n2], COLOUR_ES[n2]]);
      if (n2 !== "black" && n2 !== "white" && n2 !== "brown") {
        W.push(["light " + n2, COLOUR_FR[n2] + " clair", COLOUR_ES[n2] + " claro"]);
        W.push(["dark " + n2, COLOUR_FR[n2] + " fonc\xE9", COLOUR_ES[n2] + " oscuro"]);
      }
    });
    return W;
  }

  // apps/bridge/src/carried/dyes-sentences-three-languages.ts
  var names = { cutDyesSentencesThreeLanguages: { dyeWords: dyeWords } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/dyes-sentences-three-languages.ts", "carried": ["cutDyesSentencesThreeLanguages"], "dropped": [], "where": [] });
})();
