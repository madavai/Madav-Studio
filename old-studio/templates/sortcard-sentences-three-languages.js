// Made by tools/bridge.mjs from apps/bridge/src/carried/sortcard-sentences-three-languages.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-words/src/sortcard-sentences-three-languages.ts
  var SORTCARD_WORDS = [
    ["Sort the rows", "Trier les lignes", "Ordenar las filas"],
    ["First by, then by", "D\u2019abord par, puis par", "Primero por, luego por"],
    ["Press a column below, or drag it here", "Appuyez sur une colonne ci-dessous, ou glissez-la ici", "Pulse una columna de abajo o arr\xE1strela aqu\xED"],
    ["No column", "Aucune colonne", "Ninguna columna"],
    ["My own order", "Mon propre ordre", "Mi propio orden"],
    ["My own order from its end to its beginning", "Mon propre ordre, de la fin au d\xE9but", "Mi propio orden, del final al principio"],
    ["Smallest first", "Le plus petit d\u2019abord", "El menor primero"],
    ["Oldest first", "Le plus ancien d\u2019abord", "El m\xE1s antiguo primero"],
    ["Take it off", "Retirer", "Quitar"],
    ["This column holds nothing yet", "Cette colonne ne contient encore rien", "Esta columna a\xFAn no contiene nada"],
    ["New, so it stands at the end:", "Nouveau, donc plac\xE9 \xE0 la fin :", "Nuevo, as\xED que est\xE1 al final:"],
    ["New, so they stand at the end:", "Nouveaux, donc plac\xE9s \xE0 la fin :", "Nuevos, as\xED que est\xE1n al final:"],
    ["A column stands in the list above.", "Une colonne se place dans la liste du dessus.", "Una columna va en la lista de arriba."],
    ["Its values stand in their own list.", "Ses valeurs ont leur propre liste.", "Sus valores tienen su propia lista."],
    ["Press a value first.", "Appuyez d\u2019abord sur une valeur.", "Pulse primero un valor."],
    ["Let my own order go", "Abandonner mon propre ordre", "Dejar mi propio orden"],
    ["column found", "colonne trouv\xE9e", "columna encontrada"],
    ["columns found", "colonnes trouv\xE9es", "columnas encontradas"],
    ["No column by that name.", "Aucune colonne de ce nom.", "Ninguna columna con ese nombre."],
    ["The rows as they came", "Les lignes telles quelles", "Las filas como vinieron"],
    ["Its order", "Son ordre", "Su orden"],
    ["An order by hand is for up to 200 different values. This column has more:", "Un ordre \xE0 la main va jusqu\u2019\xE0 200 valeurs diff\xE9rentes. Cette colonne en a plus :", "Un orden a mano admite hasta 200 valores distintos. Esta columna tiene m\xE1s:"],
    ["Sort by several columns\u2026", "Trier par plusieurs colonnes\u2026", "Ordenar por varias columnas\u2026"],
    ["By several", "Par plusieurs", "Por varias"],
    ["Rows sorted in your own order", "Lignes tri\xE9es dans votre propre ordre", "Filas en su propio orden"],
    ["Rows sorted in your own order, turned round", "Lignes tri\xE9es dans votre propre ordre, invers\xE9", "Filas en su propio orden, al rev\xE9s"],
    ["is new in", "est nouveau dans", "es nuevo en"],
    ["are new in", "sont nouveaux dans", "son nuevos en"],
    [": it stands at the end of your own order.", " : il est \xE0 la fin de votre propre ordre.", ": est\xE1 al final de su propio orden."],
    [": they stand at the end of your own order.", " : ils sont \xE0 la fin de votre propre ordre.", ": est\xE1n al final de su propio orden."],
    ["Saved views of these rows", "Vues enregistr\xE9es de ces lignes", "Vistas guardadas de estas filas"],
    ["This filter and this order, kept under a name", "Ce filtre et ce tri, gard\xE9s sous un nom", "Este filtro y esta forma de ordenar, guardados con un nombre"],
    ["Sort by one or several columns", "Trier par une ou plusieurs colonnes", "Ordenar por una o varias columnas"],
    ["Filter:", "Filtre :", "Filtro:"],
    ["Order:", "Ordre :", "Orden:"],
    ["Every row, in the order of the data", "Toutes les lignes, dans l\u2019ordre des donn\xE9es", "Todas las filas, en el orden de los datos"],
    ["A view keeps the filter and the order of these rows, for you, on this device. No row, no figure and no dashboard is changed by it.", "Une vue garde le filtre et l\u2019ordre de ces lignes, pour vous, sur cet appareil. Aucune ligne, aucun chiffre et aucun tableau de bord n\u2019en est chang\xE9.", "Una vista guarda el filtro y el orden de estas filas, para usted, en este dispositivo. Ninguna fila, cifra ni panel cambia por ella."],
    ["A part of this view is left out: its column or its values are not in the data any more.", "Une partie de cette vue est laiss\xE9e de c\xF4t\xE9 : sa colonne ou ses valeurs ne sont plus dans les donn\xE9es.", "Una parte de esta vista queda fuera: su columna o sus valores ya no est\xE1n en los datos."],
    ["Give the view a name first.", "Donnez d\u2019abord un nom \xE0 la vue.", "D\xE9 primero un nombre a la vista."],
    ["A data source keeps up to 24 views. Remove one first.", "Une source de donn\xE9es garde jusqu\u2019\xE0 24 vues. Retirez-en une d\u2019abord.", "Una fuente de datos guarda hasta 24 vistas. Quite una primero."],
    ["Leave it there", "Le laisser l\xE0", "Dejarlo ah\xED"],
    ["Leave them there", "Les laisser l\xE0", "Dejarlos ah\xED"],
    ["Put it in its place", "Le mettre \xE0 sa place", "Ponerlo en su lugar"],
    ["Put them in their place", "Les mettre \xE0 leur place", "Ponerlos en su lugar"]
  ];
  var SORTCARD_FRAMES = [[/^Rows sorted by (\d+) columns$/, ["Lignes tri\xE9es par $1 colonnes", "Filas ordenadas por $1 columnas"]], [/^Level (\d+) of (\d+)$/, ["Niveau $1 sur $2", "Nivel $1 de $2"]]];

  // apps/bridge/src/carried/sortcard-sentences-three-languages.ts
  var names = { cutSortcardSentencesThreeLanguages: { SORTCARD_WORDS: SORTCARD_WORDS, SORTCARD_FRAMES: SORTCARD_FRAMES } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/sortcard-sentences-three-languages.ts", "carried": ["cutSortcardSentencesThreeLanguages"], "dropped": [], "where": [] });
})();
