// Made by tools/bridge.mjs from apps/bridge/src/carried/tguide-sentences-search-words.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-words/src/tguide-sentences-search-words.ts
  var TGUIDE_WORDS = [
    ["Sum is ready: press Formula.", "Somme est pr\xEAte : cliquez sur Formule.", "Suma est\xE1 lista: pulse F\xF3rmula."],
    ["Number is open because you chose figures.", "Nombre est ouvert parce que vous avez choisi des chiffres.", "N\xFAmero est\xE1 abierto porque eligi\xF3 cifras."],
    ["Number is open because you chose dates.", "Nombre est ouvert parce que vous avez choisi des dates.", "N\xFAmero est\xE1 abierto porque eligi\xF3 fechas."],
    ["Look is open because you chose words.", "Aspect est ouvert parce que vous avez choisi des mots.", "Aspecto est\xE1 abierto porque eligi\xF3 palabras."],
    ["Rows and columns is open because you chose a whole column.", "Lignes et colonnes est ouvert parce que vous avez choisi une colonne enti\xE8re.", "Filas y columnas est\xE1 abierto porque eligi\xF3 una columna entera."],
    ["Rows and columns is open because you chose a whole row.", "Lignes et colonnes est ouvert parce que vous avez choisi une ligne enti\xE8re.", "Filas y columnas est\xE1 abierto porque eligi\xF3 una fila entera."],
    ["Rows and columns is open because you chose the whole sheet.", "Lignes et colonnes est ouvert parce que vous avez choisi toute la feuille.", "Filas y columnas est\xE1 abierto porque eligi\xF3 toda la hoja."],
    ["Formula is open because this empty cell stands by figures: Sum is ready.", "Formule est ouvert parce que cette cellule vide est pr\xE8s de chiffres : Somme est pr\xEAte.", "F\xF3rmula est\xE1 abierto porque esta celda vac\xEDa est\xE1 junto a cifras: Suma est\xE1 lista."],
    ["Your last choices stand here.", "Vos derniers choix se tiennent ici.", "Aqu\xED est\xE1n sus \xFAltimas elecciones."],
    ["The chosen cells wear it already.", "Les cellules choisies l\u2019ont d\xE9j\xE0.", "Las celdas elegidas ya lo tienen."],
    ["Find a setting", "Trouver un r\xE9glage", "Buscar un ajuste"],
    ["Find a setting: border, euro, sort", "Trouver un r\xE9glage : bordure, euro, tri", "Buscar un ajuste: borde, euro, ordenar"],
    ["Settings found", "R\xE9glages trouv\xE9s", "Ajustes encontrados"],
    ["setting found", "r\xE9glage trouv\xE9", "ajuste encontrado"],
    ["settings found", "r\xE9glages trouv\xE9s", "ajustes encontrados"],
    ["Nothing by that word. Try border, euro or sort.", "Rien avec ce mot. Essayez bordure, euro ou tri.", "Nada con esa palabra. Pruebe borde, euro u ordenar."],
    ["Choose first:", "Choisissez d\u2019abord :", "Elija primero:"],
    ["centre middle", "centrer milieu", "centrar medio"],
    ["typeface", "police caract\xE8res", "tipograf\xEDa letra"],
    ["frame edge line", "cadre bord trait", "marco borde l\xEDnea"],
    ["frame edge", "cadre bord", "marco borde"],
    ["background shade", "arri\xE8re-plan ombrage", "fondo sombreado"],
    ["text font colour", "texte police couleur", "texto fuente color"],
    ["marker", "surligneur", "marcador"],
    ["format painter", "reproduire mise en forme", "copiar formato"],
    ["currency euro dollar percent", "monnaie devise euro dollar pourcentage", "moneda divisa euro d\xF3lar porcentaje"],
    ["round places", "arrondir virgule", "redondear coma"],
    ["currency euro dollar pound", "monnaie devise euro dollar livre", "moneda divisa euro d\xF3lar libra"],
    ["negative", "n\xE9gatif", "negativo"],
    ["conditional heat map", "conditionnelle carte de chaleur", "condicional mapa de calor"],
    ["banded theme", "bandes th\xE8me", "bandas tema"],
    ["add new", "ajouter nouvelle", "a\xF1adir nueva"],
    ["remove", "supprimer enlever", "quitar eliminar"],
    ["pin lock", "\xE9pingler verrouiller", "fijar bloquear"],
    ["search replace", "chercher remplacer", "buscar reemplazar"],
    ["join", "joindre r\xE9unir", "unir juntar"],
    ["order", "ordre ranger", "orden clasificar"],
    ["checkbox drop-down", "case \xE0 cocher liste d\xE9roulante", "casilla lista desplegable"],
    ["clean duplicates spaces", "nettoyer doublons espaces", "limpiar duplicados espacios"],
    ["total add up", "total additionner", "total sumar"]
  ];

  // apps/bridge/src/carried/tguide-sentences-search-words.ts
  var names = { cutTguideSentencesSearchWords: { TGUIDE_WORDS: TGUIDE_WORDS } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/tguide-sentences-search-words.ts", "carried": ["cutTguideSentencesSearchWords"], "dropped": [], "where": [] });
})();
