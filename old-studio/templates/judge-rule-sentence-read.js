// Made by tools/bridge.mjs from apps/bridge/src/carried/judge-rule-sentence-read.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-words/src/judge-rule-sentence-read.ts
  var JUDGE_WORDS = {
    en: {
      when: "When",
      then: "then",
      and: "and",
      or: "or",
      to: "to",
      by: "by",
      dot: " \xB7 ",
      yes: "Yes",
      no: "No",
      group: "Group",
      sep: [",", "."],
      does: { mark: "mark", set: "set", group: "put in group" },
      op: { is: "is", not: "is not", in: "is one of", out: "is none of", has: "contains", starts: "starts with", ends: "ends with", over: "is over", under: "is under", least: "is at least", most: "is at most", between: "is between", before: "is before", after: "is after", empty: "is empty", given: "is not empty", found: "is in", lost: "is not in" },
      why: { none: "Add a condition.", value: "Give {a} a value.", gone: "A column this rule reads is no longer here.", fit: '{a} cannot be asked "{b}".', link: "{a} cannot be looked up in {b}: the two data sources have no column under the same header. Rename one in Data Factory.", result: "Say what the rule does.", name: "Give the column a name.", taken: "This data source already has a column {a}.", twice: "A rule writes a column once.", conds: "A rule holds {n} conditions at most.", list: "A list holds {n} values at most.", results: "A rule has {n} results at most.", rules: "A data source holds {n} rules at most.", deep: "A group can stand inside one other group, not deeper.", long: '"{a}" is too long: {n} letters at most.', junk: "A part of this rule cannot be read." },
      tried: { n0: "No row matches.", n1: "1 row matches.", n: "{n} rows match.", mark: 'A column "{a}" will be added ({y} / {x}).', add: 'A column "{a}" will be added.', into: 'It writes into the column "{a}".' }
    },
    fr: {
      when: "Quand",
      then: "alors",
      and: "et",
      or: "ou",
      to: "\xE0",
      by: "par",
      dot: " \xB7 ",
      yes: "Oui",
      no: "Non",
      group: "Groupe",
      sep: [" ", ","],
      does: { mark: "marquer", set: "mettre", group: "mettre dans le groupe" },
      op: { is: "est", not: "n'est pas", in: "est parmi", out: "n'est pas parmi", has: "contient", starts: "commence par", ends: "finit par", over: "est sup\xE9rieur \xE0", under: "est inf\xE9rieur \xE0", least: "est au moins", most: "est au plus", between: "est entre", before: "est avant", after: "est apr\xE8s", empty: "est vide", given: "n'est pas vide", found: "est dans", lost: "n'est pas dans" },
      why: { none: "Ajoutez une condition.", value: "Donnez une valeur \xE0 {a}.", gone: "Une colonne que cette r\xE8gle lit n'est plus l\xE0.", fit: "{a} ne peut pas \xEAtre demand\xE9 \xAB {b} \xBB.", link: "{a} ne peut pas \xEAtre cherch\xE9 dans {b} : les deux sources de donn\xE9es n'ont aucune colonne sous le m\xEAme en-t\xEAte. Renommez-en une dans la Fabrique de donn\xE9es.", result: "Dites ce que fait la r\xE8gle.", name: "Donnez un nom \xE0 la colonne.", taken: "Cette source de donn\xE9es a d\xE9j\xE0 une colonne {a}.", twice: "Une r\xE8gle \xE9crit une colonne une seule fois.", conds: "Une r\xE8gle contient {n} conditions au plus.", list: "Une liste contient {n} valeurs au plus.", results: "Une r\xE8gle a {n} r\xE9sultats au plus.", rules: "Une source de donn\xE9es contient {n} r\xE8gles au plus.", deep: "Un groupe peut se trouver dans un autre groupe, pas plus profond.", long: "\xAB {a} \xBB est trop long : {n} lettres au plus.", junk: "Une partie de cette r\xE8gle ne peut pas \xEAtre lue." },
      tried: { n0: "Aucune ligne ne correspond.", n1: "1 ligne correspond.", n: "{n} lignes correspondent.", mark: "Une colonne \xAB {a} \xBB sera ajout\xE9e ({y} / {x}).", add: "Une colonne \xAB {a} \xBB sera ajout\xE9e.", into: "Elle \xE9crit dans la colonne \xAB {a} \xBB." }
    },
    es: {
      when: "Cuando",
      then: "entonces",
      and: "y",
      or: "o",
      to: "a",
      by: "por",
      dot: " \xB7 ",
      yes: "S\xED",
      no: "No",
      group: "Grupo",
      sep: [".", ","],
      does: { mark: "marcar", set: "poner", group: "poner en el grupo" },
      op: { is: "es", not: "no es", in: "es uno de", out: "no es ninguno de", has: "contiene", starts: "empieza por", ends: "termina en", over: "es mayor que", under: "es menor que", least: "es al menos", most: "es como m\xE1ximo", between: "est\xE1 entre", before: "es anterior a", after: "es posterior a", empty: "est\xE1 vac\xEDo", given: "no est\xE1 vac\xEDo", found: "est\xE1 en", lost: "no est\xE1 en" },
      why: { none: "A\xF1ada una condici\xF3n.", value: "D\xE9 un valor a {a}.", gone: "Una columna que esta regla lee ya no est\xE1.", fit: "A {a} no se le puede preguntar \xAB{b}\xBB.", link: "{a} no se puede buscar en {b}: las dos fuentes de datos no tienen ninguna columna bajo el mismo encabezado. Cambie el nombre de una en la F\xE1brica de datos.", result: "Diga qu\xE9 hace la regla.", name: "D\xE9 un nombre a la columna.", taken: "Esta fuente de datos ya tiene una columna {a}.", twice: "Una regla escribe una columna una sola vez.", conds: "Una regla admite {n} condiciones como m\xE1ximo.", list: "Una lista admite {n} valores como m\xE1ximo.", results: "Una regla tiene {n} resultados como m\xE1ximo.", rules: "Una fuente de datos admite {n} reglas como m\xE1ximo.", deep: "Un grupo puede estar dentro de otro grupo, no m\xE1s adentro.", long: "\xAB{a}\xBB es demasiado largo: {n} letras como m\xE1ximo.", junk: "Una parte de esta regla no se puede leer." },
      tried: { n0: "Ninguna fila coincide.", n1: "1 fila coincide.", n: "{n} filas coinciden.", mark: "Se a\xF1adir\xE1 una columna \xAB{a}\xBB ({y} / {x}).", add: "Se a\xF1adir\xE1 una columna \xAB{a}\xBB.", into: "Escribe en la columna \xAB{a}\xBB." }
    }
  };

  // apps/bridge/src/carried/judge-rule-sentence-read.ts
  var names = { cutJudgeRuleSentenceRead: { JUDGE_WORDS: JUDGE_WORDS } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/judge-rule-sentence-read.ts", "carried": ["cutJudgeRuleSentenceRead"], "dropped": [], "where": [] });
})();
