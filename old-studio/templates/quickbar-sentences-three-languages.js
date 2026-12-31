// Made by tools/bridge.mjs from apps/bridge/src/carried/quickbar-sentences-three-languages.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-words/src/quickbar-sentences-three-languages.ts
  var QUICKBAR_WORDS = [
    ["Quick bar", "Barre rapide", "Barra r\xE1pida"],
    ["Drag to put the quick bar anywhere. Press twice to put it back in the middle.", "Faites glisser la barre rapide o\xF9 vous voulez. Cliquez deux fois pour la remettre au milieu.", "Arrastre la barra r\xE1pida a donde quiera. Pulse dos veces para devolverla al centro."],
    ["Open the quick bar", "Ouvrir la barre rapide", "Abrir la barra r\xE1pida"],
    ["Choose what the quick bar holds", "Choisir le contenu de la barre rapide", "Elegir qu\xE9 contiene la barra r\xE1pida"],
    ["Make the quick bar small", "R\xE9duire la barre rapide", "Reducir la barra r\xE1pida"],
    ["There is nothing to set with it for what is chosen.", "Rien \xE0 r\xE9gler ici pour ce qui est choisi.", "No hay nada que ajustar aqu\xED para lo elegido."],
    ["{n} of 30", "{n} sur 30", "{n} de 30"],
    ["The bar holds 30. Take one off first.", "La barre en contient 30. Retirez-en un d\u2019abord.", "La barra tiene 30. Quite uno primero."],
    ["The whole group, one button", "Tout le groupe, en un bouton", "Todo el grupo, en un bot\xF3n"],
    ["Back to the usual", "Revenir \xE0 l\u2019habituel", "Volver a lo habitual"],
    ["Another colour\u2026", "Une autre couleur\u2026", "Otro color\u2026"],
    ["Search what the panel offers", "Chercher dans le panneau", "Buscar en el panel"],
    ["Smaller words", "Mots plus petits", "Palabras m\xE1s peque\xF1as"],
    ["Larger words", "Mots plus grands", "Palabras m\xE1s grandes"],
    ["One decimal fewer", "Une d\xE9cimale de moins", "Un decimal menos"],
    ["One decimal more", "Une d\xE9cimale de plus", "Un decimal m\xE1s"],
    ["Merge and centre", "Fusionner et centrer", "Combinar y centrar"],
    ["Your colour", "Votre couleur", "Su color"],
    ["It opens in the middle while a sheet is edited.", "Elle s\u2019ouvre au milieu pendant la modification d\u2019une feuille.", "Se abre en el centro mientras se edita una hoja."],
    ["It is off on this device.", "Elle est d\xE9sactiv\xE9e sur cet appareil.", "Est\xE1 desactivada en este dispositivo."],
    ["The small bar over a sheet that is edited", "La petite barre au-dessus d\u2019une feuille en cours de modification", "La barra peque\xF1a sobre una hoja que se edita"],
    ["Turn off", "D\xE9sactiver", "Desactivar"],
    ["Turn on", "Activer", "Activar"],
    ["less", "moins", "menos"],
    ["more", "plus", "m\xE1s"]
  ];

  // apps/bridge/src/carried/quickbar-sentences-three-languages.ts
  var names = { cutQuickbarSentencesThreeLanguages: { QUICKBAR_WORDS: QUICKBAR_WORDS } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/quickbar-sentences-three-languages.ts", "carried": ["cutQuickbarSentencesThreeLanguages"], "dropped": [], "where": [] });
})();
