// Made by tools/bridge.mjs from apps/bridge/src/carried/sourceout-sentences-french-spanish.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-words/src/sourceout-sentences-french-spanish.ts
  var SOURCEOUT_WORDS = [
    ["CSV", "CSV", "CSV"],
    ["What goes in", "Ce qui y va", "Qu\xE9 contiene"],
    ["What shows", "Ce qui s\u2019affiche", "Lo que se ve"],
    ["The cells chosen", "Les cellules choisies", "Las celdas elegidas"],
    ["Choose cells in the sheet first.", "Choisissez d\u2019abord des cellules dans la feuille.", "Elija primero celdas en la hoja."],
    ["The ranges chosen do not make one block. Choose one range.", "Les plages choisies ne forment pas un seul bloc. Choisissez une seule plage.", "Los rangos elegidos no forman un solo bloque. Elija un solo rango."],
    ["Nothing is hidden or filtered out.", "Rien n\u2019est masqu\xE9 ni filtr\xE9.", "Nada est\xE1 oculto ni filtrado."],
    ["1 row stays out: the search or a filter hides it.", "1 ligne reste dehors : la recherche ou un filtre la masque.", "1 fila queda fuera: la b\xFAsqueda o un filtro la oculta."],
    ["1 hidden row stays out.", "1 ligne masqu\xE9e reste dehors.", "1 fila oculta queda fuera."],
    ["1 row in a shut group stays out.", "1 ligne d\u2019un groupe repli\xE9 reste dehors.", "1 fila de un grupo plegado queda fuera."],
    ["This column in a shut group stays out:", "Cette colonne d\u2019un groupe repli\xE9 reste dehors :", "Esta columna de un grupo plegado queda fuera:"],
    ["These columns in shut groups stay out:", "Ces colonnes de groupes repli\xE9s restent dehors :", "Estas columnas de grupos plegados quedan fuera:"],
    ["What is folded away in a shut group goes too.", "Ce qui est repli\xE9 dans un groupe y va aussi.", "Lo que est\xE1 plegado en un grupo tambi\xE9n va."],
    ["1 row stays out: it is a title or a total between the rows.", "1 ligne reste dehors : c\u2019est un titre ou un total entre les lignes.", "1 fila queda fuera: es un t\xEDtulo o un total entre las filas."],
    ["This hidden column stays out:", "Cette colonne masqu\xE9e reste dehors :", "Esta columna oculta queda fuera:"],
    ["These hidden columns stay out:", "Ces colonnes masqu\xE9es restent dehors :", "Estas columnas ocultas quedan fuera:"],
    ["The Total row stays out: it adds up rows that stay out.", "La ligne Total reste dehors : elle additionne des lignes qui restent dehors.", "La fila Total queda fuera: suma filas que quedan fuera."],
    ["The cells chosen, under their column names. All the rest stays out.", "Les cellules choisies, sous les noms de leurs colonnes. Tout le reste reste dehors.", "Las celdas elegidas, bajo los nombres de sus columnas. Todo lo dem\xE1s queda fuera."],
    ["What is hidden or filtered out on the page is in the file too.", "Ce qui est masqu\xE9 ou filtr\xE9 sur la page est aussi dans le fichier.", "Lo que est\xE1 oculto o filtrado en la p\xE1gina tambi\xE9n est\xE1 en el archivo."],
    ["What is hidden or filtered out on the page is printed too.", "Ce qui est masqu\xE9 ou filtr\xE9 sur la page est imprim\xE9 aussi.", "Lo que est\xE1 oculto o filtrado en la p\xE1gina tambi\xE9n se imprime."],
    ["A column worked out here is in the file as its figures:", "Une colonne calcul\xE9e ici est dans le fichier avec ses chiffres :", "Una columna calculada aqu\xED est\xE1 en el archivo con sus cifras:"],
    ["The columns worked out here are in the file as their figures:", "Les colonnes calcul\xE9es ici sont dans le fichier avec leurs chiffres :", "Las columnas calculadas aqu\xED est\xE1n en el archivo con sus cifras:"],
    ["Formulas are in the file as their results.", "Les formules sont dans le fichier avec leurs r\xE9sultats.", "Las f\xF3rmulas est\xE1n en el archivo con sus resultados."],
    ["Always the whole sheet, in its own order, so every formula reads the cells it names.", "Toujours la feuille enti\xE8re, dans son ordre \xE0 elle : chaque formule lit ainsi les cellules qu\u2019elle nomme.", "Siempre la hoja entera, en su propio orden, para que cada f\xF3rmula lea las celdas que nombra."],
    ["Every row and column of each tab, the hidden ones too; formulas as their results.", "Toutes les lignes et colonnes de chaque onglet, m\xEAme masqu\xE9es ; les formules avec leurs r\xE9sultats.", "Todas las filas y columnas de cada pesta\xF1a, tambi\xE9n las ocultas; las f\xF3rmulas con sus resultados."],
    ["Words that begin like a formula get an apostrophe, so they never run.", "Les mots qui commencent comme une formule re\xE7oivent une apostrophe : ils ne sont ainsi jamais ex\xE9cut\xE9s.", "Las palabras que empiezan como una f\xF3rmula reciben un ap\xF3strofo, as\xED nunca se ejecutan."],
    ["Plain text with commas, which nearly every program reads", "Du texte simple avec des virgules, que presque tous les programmes lisent", "Texto simple con comas, que casi todos los programas leen"],
    ["Every row on paper or as a PDF, the column names on each page", "Toutes les lignes sur papier ou en PDF, les noms des colonnes sur chaque page", "Todas las filas en papel o en PDF, los nombres de las columnas en cada p\xE1gina"]
  ];
  var SOURCEOUT_FRAMES = [
    [/^([\d,]+) of ([\d,]+) rows?, ([\d,]+) of ([\d,]+) columns?$/, ["$1 sur $2 lignes, $3 sur $4 colonnes", "$1 de $2 filas, $3 de $4 columnas"]],
    [/^([\d,]+) of ([\d,]+) rows?, ([\d,]+) columns?$/, ["$1 sur $2 lignes, $3 colonnes", "$1 de $2 filas, $3 columnas"]],
    [/^([\d,]+) rows?, ([\d,]+) of ([\d,]+) columns?$/, ["$1 lignes, $2 sur $3 colonnes", "$1 filas, $2 de $3 columnas"]],
    [/^([\d,]+) rows stay out: the search and the filters hide them\.$/, ["$1 lignes restent dehors : la recherche et les filtres les masquent.", "$1 filas quedan fuera: la b\xFAsqueda y los filtros las ocultan."]],
    [/^([\d,]+) rows in shut groups stay out\.$/, ["$1 lignes de groupes repli\xE9s restent dehors.", "$1 filas de grupos plegados quedan fuera."]],
    [/^([\d,]+) hidden rows stay out\.$/, ["$1 lignes masqu\xE9es restent dehors.", "$1 filas ocultas quedan fuera."]],
    [/^([\d,]+) rows stay out: they are titles or totals between the rows\.$/, ["$1 lignes restent dehors : ce sont des titres ou des totaux entre les lignes.", "$1 filas quedan fuera: son t\xEDtulos o totales entre las filas."]]
  ];

  // apps/bridge/src/carried/sourceout-sentences-french-spanish.ts
  var names = { cutSourceoutSentencesFrenchSpanish: { SOURCEOUT_WORDS: SOURCEOUT_WORDS, SOURCEOUT_FRAMES: SOURCEOUT_FRAMES } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/sourceout-sentences-french-spanish.ts", "carried": ["cutSourceoutSentencesFrenchSpanish"], "dropped": [], "where": [] });
})();
