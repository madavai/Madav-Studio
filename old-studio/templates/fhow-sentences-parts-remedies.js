// Made by tools/bridge.mjs from apps/bridge/src/carried/fhow-sentences-parts-remedies.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-formulas/src/fhow.ts
  function howFormulasWork(ask) {
    var SAID = [];
    function own(o, k) {
      return Object.prototype.hasOwnProperty.call(o, k) ? o[k] : null;
    }
    var SPOKEN = ask.said, GROUPS = SPOKEN.HOW_GROUPS, KINDS = SPOKEN.HOW_KINDS, CARDS = SPOKEN.HOW_CARDS, TAKES = SPOKEN.HOW_TAKES, PARTS = SPOKEN.HOW_PARTS, MEND = SPOKEN.HOW_MEND, KIND = SPOKEN.HOW_KIND, FASKS = SPOKEN.HOW_ASKS, MORE = SPOKEN.HOW_MORE;
    function cut(p, of) {
      var out = [], l = String(p).split(/\{([^{}]+)\}/), i, x;
      for (i = 0; i < l.length; i++) {
        if (!(i % 2)) {
          if (l[i]) out.push({ t: l[i] });
          continue;
        }
        x = of(l[i]);
        if (x == null) return x;
        out = out.concat(typeof x === "string" ? { v: x } : x);
      }
      return out;
    }
    function told(p, q) {
      var out = [];
      q.say(p[0]).split("|").forEach(function(s) {
        var x = cut(s, q.of);
        if (x) out = out.concat(out.length ? { t: " " } : [], x);
      });
      return out;
    }
    function read(k, q) {
      var c = own(CARDS, k);
      if (!c) return null;
      var pic = [], l = c.pic.split(/ (?=[^ ])/), i, x;
      for (i = 0; i < l.length; i++) {
        x = cut(l[i], q.of);
        if (!x) {
          pic = [];
          break;
        }
        pic = pic.concat(x);
      }
      return { what: q.say(c.what[0]), steps: c.steps.map(function(s) {
        return told(s, q);
      }).filter(function(s) {
        return s.length;
      }), pic: pic, tip: q.say(c.tip[0]) };
    }
    function shape(n2) {
      var t = own(PARTS, n2), l = [];
      if (!t) return l;
      t.replace(/\(([^)]+)\)(\*?)|([a-z]+)([?*]?)/g, function(m, g, gs, w, s) {
        l.push({ k: g ? g.split(" ") : [w], opt: s === "?", many: gs === "*" || s === "*" });
        return m;
      });
      return l;
    }
    function parts(n2) {
      var out = [];
      shape(n2).forEach(function(g) {
        g.k.forEach(function(k) {
          var may = /\?$/.test(k), x;
          k = k.replace("?", "");
          x = own(TAKES, k);
          out.push({ k: k, name: x ? x[0][0] : "", takes: x ? x[1][0] : "", opt: g.opt || may, many: g.many });
        });
      });
      return out;
    }
    function part(n2, i, all) {
      var P = parts(n2), a = 0, b, m;
      while (a < P.length && !P[a].many) a++;
      b = a;
      while (b < P.length && P[b].many) b++;
      if (i < a || a === P.length) return P[i] || null;
      m = b - a;
      if (b < P.length && all != null && i === all - 1 && (i - a) % m === 0 && i - a >= m) return P[b];
      return P[a + (i - a) % m];
    }
    function inside(text, at2) {
      text = String(text || "");
      if (!/^=/.test(text)) return null;
      var st = [], done = [], i, c, q = "", m, x, caret = at2 == null ? -1 : at2, hit = null;
      for (i = 1; i < text.length; i++) {
        c = text.charAt(i);
        if (q) {
          if (c === q) q = "";
          continue;
        }
        if (c === '"' || c === "'") {
          q = c;
          continue;
        }
        if (c === "(") {
          m = /([A-Za-z][A-Za-z0-9.]*)$/.exec(text.slice(0, i));
          st.push({ n: m ? m[1].toUpperCase() : "", a: m ? i - m[1].length : i, s: i + 1, args: [], c: i + 1 });
        } else if ((c === "," || c === ";") && st.length) {
          x = st[st.length - 1];
          x.args.push({ a: x.c, b: i });
          x.c = i + 1;
        } else if (c === ")" && st.length) {
          x = st.pop();
          x.args.push({ a: x.c, b: i });
          x.e = i;
          done.push(x);
        }
      }
      var open = st.length;
      st.slice().reverse().forEach(function(y) {
        y.args.push({ a: y.c, b: text.length });
        y.e = text.length;
        y.un = 1;
        done.push(y);
      });
      done.forEach(function(y) {
        if (y.n && caret >= y.s && caret <= y.e && (!hit || y.s > hit.s)) hit = y;
      });
      if (!hit) hit = done.filter(function(y) {
        return y.n && y.a === 1;
      })[0] || null;
      if (!hit) return null;
      if (hit.args.length === 1 && !text.slice(hit.args[0].a, hit.args[0].b).trim() && !parts(hit.n).length) hit.args = [];
      x = -1;
      hit.args.forEach(function(y, j) {
        if (caret >= y.a && caret <= y.b) x = j;
      });
      return { n: hit.n, a: hit.a, args: hit.args.map(function(y) {
        return { a: y.a, b: y.b, t: text.slice(y.a, y.b).trim() };
      }), i: x, whole: hit.a === 1 && (hit.un || hit.e === text.trim().length - 1) ? true : false, open: open, quote: q };
    }
    function used(text) {
      var l = [], t = String(text || "").replace(/"[^"]*"|'[^']*'/g, " "), m, re = /([A-Za-z][A-Za-z0-9.]*)\(/g;
      while (m = re.exec(t)) {
        m = m[1].toUpperCase();
        if (ask.all().indexOf(m) >= 0 && l.indexOf(m) < 0) l.push(m);
      }
      return l;
    }
    function fold(t) {
      return String(t || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\u2019/g, "'").toLowerCase().trim();
    }
    function find(q, words, list) {
      var w = fold(q).split(/[\s,.;:!?]+/).filter(Boolean), l = [];
      if (!w.length) return l;
      list.forEach(function(x, i) {
        var s = " " + fold(words(x)).replace(/[^a-z0-9.']+/g, " ") + " ", n2 = 0, big = 0, name = fold(x.n || x.k) === w.join(" ");
        w.forEach(function(y) {
          if (s.indexOf(" " + y) >= 0 || s.indexOf("'" + y) >= 0) {
            n2++;
            if (y.length > 2) big++;
          }
        });
        l.push({ x: x, i: i, n: n2, big: big, name: name });
      });
      var all = l.filter(function(y) {
        return y.n === w.length;
      }), some = all.length ? all : l.filter(function(y) {
        return y.big;
      }), top = some.reduce(function(m, y) {
        return Math.max(m, y.big);
      }, 0);
      return (all.length ? all : some.filter(function(y) {
        return y.big === top;
      })).sort(function(a, b) {
        return b.name - a.name || a.i - b.i;
      }).map(function(y) {
        return y.x;
      });
    }
    var triple = function(x) {
      return Array.isArray(x) && x.length === 3 && x.every(function(t) {
        return typeof t === "string";
      });
    };
    (function walk(o) {
      if (triple(o)) {
        SAID.push(o);
        return;
      }
      if (o && typeof o === "object") Object.keys(o).forEach(function(k) {
        walk(o[k]);
      });
    })([GROUPS.map(function(g) {
      return g[1];
    }), KINDS.map(function(g) {
      return g[1];
    }), CARDS, TAKES, MEND, KIND, MORE]);
    return {
      groups: GROUPS.map(function(g) {
        return [g[0], g[1][0], g[2]];
      }),
      kinds: KINDS.map(function(g) {
        return [g[0], g[1][0], g[2]];
      }),
      read: read,
      parts: parts,
      part: part,
      inside: inside,
      used: used,
      find: find,
      asks: function(k) {
        var c = own(CARDS, k);
        return c ? c.ask : own(FASKS, k) || "";
      },
      mend: function(e) {
        var m = own(MEND, e && e.form ? "form" : e && e.q ? "q" + e.q[0] : "") || own(MEND, String(e && e.e || e));
        return m ? m[0] : "";
      },
      kind: function(k) {
        return KIND[k][0];
      },
      list: { cards: CARDS, takes: TAKES, parts: PARTS, mend: MEND, kind: KIND, more: MORE, said: SAID }
    };
  }

  // packages/ground-words/src/fhow-sentences-parts-remedies.ts
  var HOW_GROUPS = [
    ["count", ["Add and count", "Additionner et compter", "Sumar y contar"], ["sum", "sumif", "count", "countif", "avg", "avgif", "max", "maxif", "min", "minif"]],
    ["rows", ["For every row", "Pour chaque ligne", "Para cada fila"], ["math", "share", "grow", "run", "rank", "round"]],
    ["finds", ["Find something", "Trouver quelque chose", "Encontrar algo"], ["find", "look"]],
    ["choices", ["Choices", "Choix", "Opciones"], ["if"]],
    ["words", ["Words", "Mots", "Palabras"], ["join", "part"]],
    ["dates", ["Dates", "Dates", "Fechas"], ["today", "days", "work", "month"]]
  ];
  var NAMES_OF = [
    ["count", ["Add and count", "Additionner et compter", "Sumar y contar"], "SUM SUMIFS SUMIF COUNT COUNTA COUNTIF COUNTIFS AVERAGE AVERAGEIF AVERAGEIFS MIN MAX MINIFS MAXIFS SUBTOTAL COUNTBLANK SUMPRODUCT PRODUCT AGGREGATE AVERAGEA MAXA MINA DSUM DCOUNT DCOUNTA DAVERAGE DMAX DMIN DGET SUMSQ SUMXMY2 SUMX2MY2 SUMX2PY2 PERCENTOF"],
    ["finds", ["Find something", "Trouver quelque chose", "Encontrar algo"], "XLOOKUP VLOOKUP INDEX MATCH HLOOKUP LOOKUP CHOOSE XMATCH OFFSET INDIRECT HYPERLINK ROW COLUMN ROWS COLUMNS ADDRESS AREAS FORMULATEXT"],
    ["lists", ["Lists, and functions of your own", "Listes, et fonctions \xE0 vous", "Listas, y funciones propias"], "FILTER SORT UNIQUE SORTBY GROUPBY PIVOTBY SEQUENCE TRANSPOSE TAKE DROP CHOOSECOLS CHOOSEROWS VSTACK HSTACK TOCOL TOROW WRAPROWS WRAPCOLS EXPAND RANDARRAY LET LAMBDA MAP BYROW BYCOL SCAN REDUCE MAKEARRAY ISOMITTED"],
    ["choices", ["Choices", "Choix", "Opciones"], "IF IFS IFERROR AND OR NOT IFNA SWITCH XOR TRUE FALSE"],
    ["words", ["Words", "Mots", "Palabras"], "TEXT CONCAT TEXTJOIN LEFT RIGHT MID LEN TRIM UPPER LOWER PROPER SUBSTITUTE FIND SEARCH REPLACE VALUE TEXTBEFORE TEXTAFTER TEXTSPLIT CONCATENATE EXACT REPT CLEAN NUMBERVALUE FIXED DOLLAR CHAR CODE REGEXTEST REGEXEXTRACT REGEXREPLACE UNICHAR UNICODE VALUETOTEXT ARRAYTOTEXT ENCODEURL"],
    ["dates", ["Dates", "Dates", "Fechas"], "TODAY DATE YEAR MONTH DAY DAYS DATEDIF EDATE EOMONTH WEEKDAY NETWORKDAYS WORKDAY NOW WEEKNUM ISOWEEKNUM TIME HOUR MINUTE SECOND DATEVALUE TIMEVALUE NETWORKDAYS.INTL WORKDAY.INTL YEARFRAC DAYS360"],
    ["figures", ["Round and work out", "Arrondir et calculer", "Redondear y calcular"], "ROUND ROUNDUP ROUNDDOWN INT ABS MOD POWER SQRT TRUNC MROUND CEILING FLOOR CEILING.MATH FLOOR.MATH SIGN EVEN ODD QUOTIENT RAND RANDBETWEEN CONVERT EXP LN LOG10 LOG PI GCD LCM FACT COMBIN COMBINA PERMUT ROMAN ARABIC BASE DECIMAL SERIESSUM SIN COS TAN ASIN ACOS ATAN ATAN2 SINH COSH TANH RADIANS DEGREES SQRTPI MMULT"],
    ["spread", ["Rank, spread and trend", "Rang, dispersion et tendance", "Puesto, dispersi\xF3n y tendencia"], "MEDIAN LARGE SMALL RANK MODE PERCENTILE QUARTILE STDEV STDEV.S STDEV.P STDEVP VAR VAR.S VAR.P VARP RANK.EQ RANK.AVG FREQUENCY MODE.SNGL MODE.MULT PERCENTILE.INC PERCENTILE.EXC QUARTILE.INC QUARTILE.EXC PERCENTRANK PERCENTRANK.INC PERCENTRANK.EXC GEOMEAN HARMEAN TRIMMEAN AVEDEV DEVSQ STDEVA VARA SKEW KURT FORECAST FORECAST.LINEAR TREND GROWTH LINEST SLOPE INTERCEPT CORREL PEARSON RSQ STEYX COVARIANCE.P COVARIANCE.S COVAR STANDARDIZE NORM.DIST NORM.INV NORM.S.DIST NORM.S.INV CONFIDENCE.NORM BINOM.DIST POISSON.DIST NORMDIST NORMINV NORMSDIST NORMSINV CONFIDENCE BINOMDIST POISSON"],
    ["money", ["Loans and savings", "Pr\xEAts et \xE9pargne", "Pr\xE9stamos y ahorro"], "PMT PV FV NPER RATE NPV IRR IPMT PPMT CUMIPMT CUMPRINC XNPV XIRR MIRR RRI PDURATION FVSCHEDULE EFFECT NOMINAL SLN DB DDB SYD VDB DOLLARDE DOLLARFR"],
    ["cell", ["What a cell holds", "Ce que contient une cellule", "Lo que contiene una celda"], "ISBLANK ISNUMBER ISTEXT ISERROR ISNA ISERR ISNONTEXT ISLOGICAL ISEVEN ISODD ISFORMULA ISREF TYPE ERROR.TYPE N T NA CELL SHEET SHEETS"]
  ];
  var HOW_KINDS = /* @__PURE__ */ NAMES_OF.map(function(g) {
    return [g[0], g[1], g[2].split(" ")];
  });
  var COL = ["Choose the column: {0}.", "Choisissez la colonne : {0}.", "Elija la columna: {0}."];
  var ROWS = ["Choose which rows count: {when}.|That is {yes} of {all} rows, lit in the sheet.", "Choisissez les lignes qui comptent : {when}.|Soit {yes} lignes sur {all}, \xE9clair\xE9es dans la feuille.", "Elija qu\xE9 filas cuentan: {when}.|Son {yes} de {all} filas, iluminadas en la hoja."];
  var LOOKS = ["The app looks at its {n0} figures.", "L\u2019application regarde ses {n0} chiffres.", "La aplicaci\xF3n mira sus {n0} cifras."];
  var HOW_CARDS = {
    sum: {
      what: ["It adds every number in a column, like adding up a till receipt.", "Elle additionne tous les nombres d\u2019une colonne, comme un ticket de caisse.", "Suma todos los n\xFAmeros de una columna, como un recibo de compra."],
      steps: [["Choose the column with the numbers: {0}.", "Choisissez la colonne des nombres : {0}.", "Elija la columna con los n\xFAmeros: {0}."], ["The app adds its {n0} figures.", "L\u2019application additionne ses {n0} chiffres.", "La aplicaci\xF3n suma sus {n0} cifras."], ["The total goes into {at}.", "Le total va dans {at}.", "El total va a {at}."]],
      pic: "{l0+} = {=}",
      tip: ["A cell with words in it is left out, so nothing breaks.", "Une cellule qui contient des mots est laiss\xE9e de c\xF4t\xE9 : rien ne se casse.", "Una celda con palabras se deja fuera, as\xED que nada se rompe."],
      ask: "total sum plus altogether everything together somme tout ensemble suma todo junto"
    },
    avg: {
      what: ["It tells you the typical value: everything added up, then shared equally.", "Elle donne la valeur typique : tout est additionn\xE9, puis partag\xE9 \xE0 parts \xE9gales.", "Le dice el valor t\xEDpico: todo se suma y luego se reparte por igual."],
      steps: [COL, ["The app adds it all up: {s0}.", "L\u2019application additionne tout : {s0}.", "La aplicaci\xF3n lo suma todo: {s0}."], ["It divides by {n0}, the number of figures.", "Elle divise par {n0}, le nombre de chiffres.", "Divide entre {n0}, el n\xFAmero de cifras."]],
      pic: "{s0} \xF7 {n0} = {=}",
      tip: ["An empty cell does not count as zero: it is left out.", "Une cellule vide ne compte pas comme z\xE9ro : elle est laiss\xE9e de c\xF4t\xE9.", "Una celda vac\xEDa no cuenta como cero: se deja fuera."],
      ask: "average mean typical middle usual moyenne promedio moyen habituel media t\xEDpico"
    },
    count: {
      what: ["It answers \u201Chow many figures are there?\u201D.", "Elle r\xE9pond \xE0 \xAB combien de chiffres y a-t-il ? \xBB.", "Responde a \xAB\xBFcu\xE1ntas cifras hay?\xBB."],
      steps: [COL, ["The app counts the cells that hold a figure.", "L\u2019application compte les cellules qui contiennent un chiffre.", "La aplicaci\xF3n cuenta las celdas que tienen una cifra."], ["The count goes into {at}.", "Le compte va dans {at}.", "El recuento va a {at}."]],
      pic: "{l0,} = {=}",
      tip: ["Words are not counted. To count rows by what they say, use Count where\u2026", "Les mots ne sont pas compt\xE9s. Pour compter des lignes selon leur contenu, prenez Compter si\u2026", "Las palabras no se cuentan. Para contar filas por lo que dicen, use Contar si\u2026"],
      ask: "how many number of combien nombre cu\xE1ntos cu\xE1ntas n\xFAmero"
    },
    min: {
      what: ["It finds the smallest number for you.", "Elle trouve pour vous le plus petit nombre.", "Encuentra por usted el n\xFAmero m\xE1s peque\xF1o."],
      steps: [COL, LOOKS, ["The smallest goes into {at}.", "Le plus petit va dans {at}.", "El menor va a {at}."]],
      pic: "{l0,} \u2192 {=}",
      tip: ["Useful for the lowest price or the shortest time.", "Utile pour le prix le plus bas ou le temps le plus court.", "\xDAtil para el precio m\xE1s bajo o el tiempo m\xE1s corto."],
      ask: "lowest least minimum cheapest bas moins cher minimum bajo menos barato m\xEDnimo"
    },
    max: {
      what: ["It finds the largest number for you.", "Elle trouve pour vous le plus grand nombre.", "Encuentra por usted el n\xFAmero m\xE1s grande."],
      steps: [COL, LOOKS, ["The largest goes into {at}.", "Le plus grand va dans {at}.", "El mayor va a {at}."]],
      pic: "{l0,} \u2192 {=}",
      tip: ["Useful for the best month or the highest price.", "Utile pour le meilleur mois ou le prix le plus haut.", "\xDAtil para el mejor mes o el precio m\xE1s alto."],
      ask: "biggest highest most maximum best top haut meilleur maximum alto mejor m\xE1s grande m\xE1ximo"
    },
    sumif: {
      what: ["It adds only the rows you care about and skips the rest.", "Elle additionne seulement les lignes qui vous int\xE9ressent et saute les autres.", "Suma solo las filas que le interesan y salta las dem\xE1s."],
      steps: [["Choose what to add up: {0}.", "Choisissez ce qu\u2019il faut additionner : {0}.", "Elija qu\xE9 sumar: {0}."], ROWS, ["Only those are added up.", "Seules celles-ci sont additionn\xE9es.", "Solo esas se suman."]],
      pic: "{w} = {=}",
      tip: ["Capitals do not matter: north and North are the same.", "Les majuscules ne comptent pas : nord et Nord sont pareils.", "Las may\xFAsculas no importan: norte y Norte son lo mismo."],
      ask: "only total for filter some rows seulement pour filtre solo para filtro"
    },
    countif: {
      what: ["It answers \u201Chow many rows are like this?\u201D.", "Elle r\xE9pond \xE0 \xAB combien de lignes sont ainsi ? \xBB.", "Responde a \xAB\xBFcu\xE1ntas filas son as\xED?\xBB."],
      steps: [["Say which rows to count: {when}.", "Dites quelles lignes compter : {when}.", "Diga qu\xE9 filas contar: {when}."], ["The app looks at every row.|{yes} of {all} match, lit in the sheet.", "L\u2019application regarde chaque ligne.|{yes} sur {all} correspondent, \xE9clair\xE9es dans la feuille.", "La aplicaci\xF3n mira cada fila.|{yes} de {all} coinciden, iluminadas en la hoja."], ["That number goes into {at}.", "Ce nombre va dans {at}.", "Ese n\xFAmero va a {at}."]],
      pic: "{w} = {=}",
      tip: ["It counts rows, not the numbers in them.", "Elle compte les lignes, pas les nombres qu\u2019elles contiennent.", "Cuenta filas, no los n\xFAmeros que hay en ellas."],
      ask: "how many number of only combien nombre cu\xE1ntos cu\xE1ntas n\xFAmero"
    },
    avgif: {
      what: ["It gives the typical value of the rows you care about.", "Elle donne la valeur typique des lignes qui vous int\xE9ressent.", "Da el valor t\xEDpico de las filas que le interesan."],
      steps: [["Choose what to average: {0}.", "Choisissez ce dont il faut la moyenne : {0}.", "Elija de qu\xE9 sacar el promedio: {0}."], ROWS, ["Only those are added up, then shared equally.", "Seules celles-ci sont additionn\xE9es, puis partag\xE9es \xE0 parts \xE9gales.", "Solo esas se suman y luego se reparten por igual."]],
      pic: "{w} = {=}",
      tip: ["When no row matches there is nothing to share, and the app says so.", "Quand aucune ligne ne correspond, il n\u2019y a rien \xE0 partager, et l\u2019application le dit.", "Si ninguna fila coincide no hay nada que repartir, y la aplicaci\xF3n lo dice."],
      ask: "mean typical only moyen seulement media solo"
    },
    maxif: {
      what: ["It finds the largest number among the rows you care about.", "Elle trouve le plus grand nombre parmi les lignes qui vous int\xE9ressent.", "Encuentra el n\xFAmero m\xE1s grande entre las filas que le interesan."],
      steps: [["Choose what to look through: {0}.", "Choisissez o\xF9 regarder : {0}.", "Elija d\xF3nde mirar: {0}."], ROWS, ["The largest of those is the answer.", "Le plus grand de ceux-ci est la r\xE9ponse.", "El mayor de esos es la respuesta."]],
      pic: "{w} \u2192 {=}",
      tip: ["When no row matches, the answer is 0.", "Quand aucune ligne ne correspond, la r\xE9ponse est 0.", "Si ninguna fila coincide, la respuesta es 0."],
      ask: "biggest highest most best only haut meilleur alto mejor"
    },
    minif: {
      what: ["It finds the smallest number among the rows you care about.", "Elle trouve le plus petit nombre parmi les lignes qui vous int\xE9ressent.", "Encuentra el n\xFAmero m\xE1s peque\xF1o entre las filas que le interesan."],
      steps: [["Choose what to look through: {0}.", "Choisissez o\xF9 regarder : {0}.", "Elija d\xF3nde mirar: {0}."], ROWS, ["The smallest of those is the answer.", "Le plus petit de ceux-ci est la r\xE9ponse.", "El menor de esos es la respuesta."]],
      pic: "{w} \u2192 {=}",
      tip: ["When no row matches, the answer is 0.", "Quand aucune ligne ne correspond, la r\xE9ponse est 0.", "Si ninguna fila coincide, la respuesta es 0."],
      ask: "lowest least cheapest only bas moins cher bajo barato"
    },
    math: {
      what: ["It works out two figures, one row at a time. A quantity times a price gives the amount.", "Elle calcule avec deux chiffres, une ligne \xE0 la fois. La quantit\xE9 fois le prix donne le montant.", "Calcula con dos cifras, una fila cada vez. La cantidad por el precio da el importe."],
      steps: [["Choose the first figure: {0}.", "Choisissez le premier chiffre : {0}.", "Elija la primera cifra: {0}."], ["Say what to do with the second: {1} {2}.", "Dites quoi faire avec le second : {1} {2}.", "Diga qu\xE9 hacer con la segunda: {1} {2}."], ["Every row gets its own answer, shown in the sheet before you keep it.", "Chaque ligne re\xE7oit sa r\xE9ponse, montr\xE9e dans la feuille avant de la garder.", "Cada fila recibe su respuesta, que se ve en la hoja antes de guardarla."]],
      pic: "{a0} {op1} {a2} = {=}",
      tip: ["A figure you type works too: times 1.2, for example.", "Un chiffre que vous saisissez marche aussi : fois 1,2, par exemple.", "Tambi\xE9n vale una cifra que escriba: por 1,2, por ejemplo."],
      ask: "multiply times product amount revenue price plus add minus subtract difference divide multiplier fois produit montant prix plus ajouter moins soustraire diff\xE9rence diviser multiplicar por producto importe precio m\xE1s sumar menos restar diferencia dividir"
    },
    share: {
      what: ["It shows how big each row is next to the whole, like a slice of a cake.", "Elle montre la taille de chaque ligne par rapport au tout, comme une part de g\xE2teau.", "Muestra cu\xE1nto es cada fila frente al total, como una porci\xF3n de un pastel."],
      steps: [["Choose the figure of each row: {0}.", "Choisissez le chiffre de chaque ligne : {0}.", "Elija la cifra de cada fila: {0}."], ["The app adds the whole column up: {1}.|That makes {s1}.", "L\u2019application additionne toute la colonne : {1}.|Cela fait {s1}.", "La aplicaci\xF3n suma toda la columna: {1}.|Eso da {s1}."], ["Each row is divided by that total.", "Chaque ligne est divis\xE9e par ce total.", "Cada fila se divide entre ese total."]],
      pic: "{a0} \xF7 {s1} = {=}",
      tip: ["All the shares together make 100%.", "Toutes les parts ensemble font 100 %.", "Todas las partes juntas suman el 100 %."],
      ask: "percent percentage part of slice pourcentage part pour cent porcentaje parte por ciento"
    },
    grow: {
      what: ["It tells you how much a figure went up or down since the row above.", "Elle dit de combien un chiffre a mont\xE9 ou baiss\xE9 depuis la ligne du dessus.", "Le dice cu\xE1nto subi\xF3 o baj\xF3 una cifra desde la fila de arriba."],
      steps: [["Choose the figure: {0}.", "Choisissez le chiffre : {0}.", "Elija la cifra: {0}."], ["The app looks at the row just above.", "L\u2019application regarde la ligne juste au-dessus.", "La aplicaci\xF3n mira la fila de justo arriba."], ["The change is shown as a per cent: above zero it grew, below zero it fell.", "L\u2019\xE9volution est montr\xE9e en pour cent : au-dessus de z\xE9ro il a mont\xE9, en dessous il a baiss\xE9.", "El cambio se muestra en porcentaje: sobre cero subi\xF3, bajo cero baj\xF3."]],
      pic: "{a0} \u2192 {b0} = {=b}",
      tip: ["The first row has nothing above it, so its cell stays empty. Put the rows in order first, by month for example.", "La premi\xE8re ligne n\u2019a rien au-dessus : sa cellule reste vide. Mettez d\u2019abord les lignes en ordre, par mois par exemple.", "La primera fila no tiene nada arriba, as\xED que su celda queda vac\xEDa. Ordene antes las filas, por mes por ejemplo."],
      ask: "change went up down increase decrease difference hausse baisse \xE9volution subida bajada cambio"
    },
    run: {
      what: ["It keeps a total as it goes, like the balance of an account.", "Elle tient un total au fur et \xE0 mesure, comme le solde d\u2019un compte.", "Lleva un total a medida que avanza, como el saldo de una cuenta."],
      steps: [["Choose what to add up: {0}.", "Choisissez ce qu\u2019il faut additionner : {0}.", "Elija qu\xE9 sumar: {0}."], ["The first row shows its own figure; each row after adds its own.", "La premi\xE8re ligne montre son chiffre ; chaque ligne suivante ajoute le sien.", "La primera fila muestra su cifra; cada fila siguiente a\xF1ade la suya."], ["The last row shows the whole total.", "La derni\xE8re ligne montre le total entier.", "La \xFAltima fila muestra el total entero."]],
      pic: "{a0} + {b0} = {=b}",
      tip: ["The order of the rows matters: sort them first, by date for example.", "L\u2019ordre des lignes compte : triez-les d\u2019abord, par date par exemple.", "El orden de las filas importa: ord\xE9nelas antes, por fecha por ejemplo."],
      ask: "so far balance as it goes solde jusqu\u2019ici saldo hasta ahora"
    },
    rank: {
      what: ["It gives each row its place, like the end of a race.", "Elle donne \xE0 chaque ligne sa place, comme \xE0 l\u2019arriv\xE9e d\u2019une course.", "Da a cada fila su puesto, como al final de una carrera."],
      steps: [["Choose the figure: {0}.", "Choisissez le chiffre : {0}.", "Elija la cifra: {0}."], ["It is compared with every figure in {1}.", "Il est compar\xE9 \xE0 chaque chiffre de {1}.", "Se compara con cada cifra de {1}."], ["The places are given {2}.", "Les places sont donn\xE9es {2}.", "Los puestos se dan {2}."]],
      pic: "{a0} \u2192 {=}",
      tip: ["Two rows with the same figure share the same place.", "Deux lignes au m\xEAme chiffre partagent la m\xEAme place.", "Dos filas con la misma cifra comparten el puesto."],
      ask: "best first winner top meilleur premier mejor primero"
    },
    round: {
      what: ["It makes a number shorter, so it is easier to read.", "Elle raccourcit un nombre, pour qu\u2019il se lise mieux.", "Acorta un n\xFAmero para que se lea mejor."],
      steps: [["Choose the figure: {0}.", "Choisissez le chiffre : {0}.", "Elija la cifra: {0}."], ["Say how short: {1}.", "Dites jusqu\u2019o\xF9 : {1}.", "Diga hasta d\xF3nde: {1}."], ["Every row gets its own rounded figure.", "Chaque ligne re\xE7oit son chiffre arrondi.", "Cada fila recibe su cifra redondeada."]],
      pic: "{a0} \u2192 {=}",
      tip: ["The new cell holds the rounded figure. To change only how a figure looks, use the card Number.", "La nouvelle cellule contient le chiffre arrondi. Pour changer seulement son apparence, prenez la carte Nombre.", "La celda nueva tiene la cifra redondeada. Para cambiar solo su aspecto, use la tarjeta N\xFAmero."],
      ask: "decimals shorter arrondi d\xE9cimales redondear decimales"
    },
    find: {
      what: ["It is like a phone book: you know the name, it finds the number.", "C\u2019est comme un annuaire : vous connaissez le nom, elle trouve le num\xE9ro.", "Es como una gu\xEDa telef\xF3nica: usted sabe el nombre, ella encuentra el n\xFAmero."],
      steps: [["Say what you know: {2}.", "Dites ce que vous connaissez : {2}.", "Diga lo que sabe: {2}."], ["The app finds the same in {1}.", "L\u2019application trouve le m\xEAme dans {1}.", "La aplicaci\xF3n encuentra lo mismo en {1}."], ["It brings back {0}, which stands beside it.|Where nothing is found, the cell shows {3}.", "Elle rapporte {0}, qui se trouve \xE0 c\xF4t\xE9.|Si rien n\u2019est trouv\xE9, la cellule affiche {3}.", "Trae {0}, que est\xE1 al lado.|Donde no se encuentra nada, la celda muestra {3}."]],
      pic: "{a2} \u2192 {src} \u2192 {=}",
      tip: ["Both lists must write it the same way. The app tells you how many rows were not found.", "Les deux listes doivent l\u2019\xE9crire de la m\xEAme fa\xE7on. L\u2019application dit combien de lignes n\u2019ont pas \xE9t\xE9 trouv\xE9es.", "Las dos listas deben escribirlo igual. La aplicaci\xF3n le dice cu\xE1ntas filas no se encontraron."],
      ask: "find bring get other list match trouver rapporter autre liste encontrar otra"
    },
    look: {
      what: ["It shows what another cell holds, and follows it.", "Elle montre ce que contient une autre cellule, et la suit.", "Muestra lo que tiene otra celda y la sigue."],
      steps: [["Choose the cell: {0}.", "Choisissez la cellule : {0}.", "Elija la celda: {0}."], ["The app shows the same here.", "L\u2019application montre la m\xEAme chose ici.", "La aplicaci\xF3n muestra lo mismo aqu\xED."], ["When that cell changes, this one changes too.", "Quand cette cellule change, celle-ci change aussi.", "Cuando esa celda cambia, esta tambi\xE9n."]],
      pic: "{a0} \u2192 {=}",
      tip: ["There is still only one figure to keep right: the first.", "Il n\u2019y a toujours qu\u2019un seul chiffre \xE0 tenir juste : le premier.", "Sigue habiendo una sola cifra que mantener correcta: la primera."],
      ask: "copy same link copier m\xEAme lien copiar mismo enlace"
    },
    if: {
      what: ["It makes a choice for you: one answer when something is true, another when it is not.", "Elle choisit pour vous : une r\xE9ponse quand c\u2019est vrai, une autre quand \xE7a ne l\u2019est pas.", "Elige por usted: una respuesta cuando algo es cierto y otra cuando no lo es."],
      steps: [["Say what to check: {0} {1} {2}.", "Dites quoi v\xE9rifier : {0} {1} {2}.", "Diga qu\xE9 comprobar: {0} {1} {2}."], ["Say what to show when it is true: {3}.", "Dites quoi afficher quand c\u2019est vrai : {3}.", "Diga qu\xE9 mostrar cuando es cierto: {3}."], ["Say what to show when it is not: {4}.", "Dites quoi afficher quand \xE7a ne l\u2019est pas : {4}.", "Diga qu\xE9 mostrar cuando no lo es: {4}."]],
      pic: "{a0} {op1} {a2} \u2192 {test} \u2192 {=}",
      tip: ["Exactly the same is not \u201Cmore than\u201D. For that, choose \u201Cis at least\u201D.", "Exactement pareil n\u2019est pas \xAB plus que \xBB. Pour cela, choisissez \xAB est au moins \xBB.", "Exactamente igual no es \xABm\xE1s que\xBB. Para eso, elija \xABes al menos\xBB."],
      ask: "when otherwise condition yes no label si sinon quand condition oui non cuando si no condici\xF3n s\xED"
    },
    join: {
      what: ["It puts two pieces of text into one cell.", "Elle met deux morceaux de texte dans une cellule.", "Pone dos trozos de texto en una celda."],
      steps: [["Choose the first words: {0}.", "Choisissez les premiers mots : {0}.", "Elija las primeras palabras: {0}."], ["Choose the second words: {2}.", "Choisissez les seconds mots : {2}.", "Elija las segundas palabras: {2}."], ["They are written together, {1}.", "Ils sont \xE9crits ensemble, {1}.", "Se escriben juntas, {1}."]],
      pic: "{a0} + {a2} = {=}",
      tip: ["The two columns stay as they are.", "Les deux colonnes restent comme elles sont.", "Las dos columnas quedan como est\xE1n."],
      ask: "combine merge together first last name text assembler r\xE9unir ensemble pr\xE9nom nom unir combinar nombre apellido"
    },
    part: {
      what: ["It takes a few letters out of longer words, such as the first three of a code.", "Elle prend quelques lettres dans des mots plus longs, comme les trois premi\xE8res d\u2019un code.", "Toma unas letras de palabras m\xE1s largas, como las tres primeras de un c\xF3digo."],
      steps: [["Choose the words: {2}.", "Choisissez les mots : {2}.", "Elija las palabras: {2}."], ["Say which letters: {0} {1}.", "Dites quelles lettres : {0} {1}.", "Diga qu\xE9 letras: {0} {1}."], ["Only those stand in the new cell.", "Seules celles-ci sont dans la nouvelle cellule.", "Solo esas quedan en la celda nueva."]],
      pic: "{a2} \u2192 {=}",
      tip: ["A space counts as a letter too.", "Une espace compte aussi comme une lettre.", "Un espacio tambi\xE9n cuenta como letra."],
      ask: "letters first last cut code extract lettres couper extraire letras cortar extraer"
    },
    today: {
      what: ["It always shows the date of the day you look at it.", "Elle montre toujours la date du jour o\xF9 vous la regardez.", "Muestra siempre la fecha del d\xEDa en que la mira."],
      steps: [["There is nothing to choose.", "Il n\u2019y a rien \xE0 choisir.", "No hay nada que elegir."], ["The date goes into {at}.", "La date va dans {at}.", "La fecha va a {at}."], ["Tomorrow it shows tomorrow\u2019s date by itself.", "Demain, elle montre d\u2019elle-m\xEAme la date de demain.", "Ma\xF1ana muestra por s\xED sola la fecha de ma\xF1ana."]],
      pic: "{=}",
      tip: ["For a date that must stay, type the date itself.", "Pour une date qui doit rester, saisissez la date elle-m\xEAme.", "Para una fecha que deba quedarse, escriba la fecha."],
      ask: "now date day aujourd\u2019hui date jour hoy fecha d\xEDa"
    },
    days: {
      what: ["It counts the days between two dates.", "Elle compte les jours entre deux dates.", "Cuenta los d\xEDas entre dos fechas."],
      steps: [["Choose the first date: {0}.", "Choisissez la premi\xE8re date : {0}.", "Elija la primera fecha: {0}."], ["Choose the second date: {1}.", "Choisissez la seconde date : {1}.", "Elija la segunda fecha: {1}."], ["The app counts from one to the other.", "L\u2019application compte de l\u2019une \xE0 l\u2019autre.", "La aplicaci\xF3n cuenta de una a otra."]],
      pic: "{a0} \u2192 {a1} = {=}",
      tip: ["If the second date comes first, the answer is below zero.", "Si la seconde date vient avant, la r\xE9ponse est sous z\xE9ro.", "Si la segunda fecha es anterior, la respuesta queda bajo cero."],
      ask: "how long how many days age duration combien de jours dur\xE9e cu\xE1ntos d\xEDas duraci\xF3n edad"
    },
    work: {
      what: ["It counts the days people work, leaving Saturdays and Sundays out.", "Elle compte les jours travaill\xE9s, sans les samedis ni les dimanches.", "Cuenta los d\xEDas que se trabaja, sin s\xE1bados ni domingos."],
      steps: [["Choose the first date: {0}.", "Choisissez la premi\xE8re date : {0}.", "Elija la primera fecha: {0}."], ["Choose the last date: {1}.", "Choisissez la derni\xE8re date : {1}.", "Elija la \xFAltima fecha: {1}."], ["The app counts Monday to Friday, both dates included.", "L\u2019application compte du lundi au vendredi, les deux dates comprises.", "La aplicaci\xF3n cuenta de lunes a viernes, con ambas fechas incluidas."]],
      pic: "{a0} \u2192 {a1} = {=}",
      tip: ["It does not know public holidays. The function NETWORKDAYS takes a list of them.", "Elle ne conna\xEEt pas les jours f\xE9ri\xE9s. La fonction NETWORKDAYS en prend la liste.", "No conoce los festivos. La funci\xF3n NETWORKDAYS toma una lista de ellos."],
      ask: "weekdays office days jours de travail d\xEDas de trabajo"
    },
    month: {
      what: ["It takes the month out of a date, as a number.", "Elle prend le mois d\u2019une date, sous forme de nombre.", "Saca el mes de una fecha, como n\xFAmero."],
      steps: [["Choose the date: {0}.", "Choisissez la date : {0}.", "Elija la fecha: {0}."], ["The app reads its month.", "L\u2019application lit son mois.", "La aplicaci\xF3n lee su mes."], ["January is 1, December is 12.", "Janvier est 1, d\xE9cembre est 12.", "Enero es 1, diciembre es 12."]],
      pic: "{a0} \u2192 {=}",
      tip: ["Use it to add up or count by month.", "Utile pour additionner ou compter par mois.", "\xDAselo para sumar o contar por mes."],
      ask: "which month quel mois qu\xE9 mes"
    }
  };
  var RUN = ["A column or a run of cells, such as B2:B9.", "Une colonne ou une suite de cellules, comme B2:B9.", "Una columna o una serie de celdas, como B2:B9."];
  var SHOWS = ["A figure, words in quotes or a cell.", "Un chiffre, des mots entre guillemets ou une cellule.", "Una cifra, palabras entre comillas o una celda."];
  var ADATE = ["A cell with a date.", "Une cellule avec une date.", "Una celda con una fecha."];
  var ANUM = ["A number.", "Un nombre.", "Un n\xFAmero."];
  var HOW_TAKES = {
    figs: [["The figures", "Les chiffres", "Las cifras"], RUN],
    cells: [["The cells", "Les cellules", "Las celdas"], RUN],
    fig: [["The figure", "Le chiffre", "La cifra"], ["One cell, or a figure you type.", "Une cellule, ou un chiffre que vous saisissez.", "Una celda, o una cifra que escriba."]],
    cond: [["The question", "La question", "La pregunta"], ["Something that is true or not, such as B2>10.", "Quelque chose de vrai ou non, comme B2>10.", "Algo que es cierto o no, como B2>10."]],
    then: [["When it is true", "Quand c\u2019est vrai", "Cuando es cierto"], SHOWS],
    other: [["When it is not", "Quand \xE7a ne l\u2019est pas", "Cuando no lo es"], SHOWS],
    look: [["The cells to look in", "Les cellules \xE0 regarder", "Las celdas donde mirar"], ["The column the test reads, such as A2:A9.", "La colonne que lit le test, comme A2:A9.", "La columna que lee la condici\xF3n, como A2:A9."]],
    test: [["What to look for", "Ce qu\u2019il faut chercher", "Qu\xE9 buscar"], ['Words in quotes, a figure, or a comparison such as ">10".', 'Des mots entre guillemets, un chiffre, ou une comparaison comme ">10".', 'Palabras entre comillas, una cifra o una comparaci\xF3n como ">10".']],
    try: [["The formula to try", "La formule \xE0 essayer", "La f\xF3rmula que probar"], ["Any formula or cell that may fail.", "Toute formule ou cellule qui peut \xE9chouer.", "Cualquier f\xF3rmula o celda que pueda fallar."]],
    inst: [["What to show instead", "Ce qu\u2019il faut afficher \xE0 la place", "Qu\xE9 mostrar en su lugar"], ['A figure, words in quotes, or "" for an empty cell.', 'Un chiffre, des mots entre guillemets, ou "" pour une cellule vide.', 'Una cifra, palabras entre comillas, o "" para una celda vac\xEDa.']],
    key: [["What you know", "Ce que vous connaissez", "Lo que sabe"], ["The cell with the name or the number to find.", "La cellule avec le nom ou le num\xE9ro \xE0 trouver.", "La celda con el nombre o el n\xFAmero que buscar."]],
    table: [["The table", "Le tableau", "La tabla"], ["All its cells, the column to look in first.", "Toutes ses cellules, la colonne o\xF9 chercher en premier.", "Todas sus celdas, con la columna donde buscar primero."]],
    tableh: [["The table", "Le tableau", "La tabla"], ["All its cells, the row to look in first.", "Toutes ses cellules, la ligne o\xF9 chercher en premier.", "Todas sus celdas, con la fila donde buscar primero."]],
    nth: [["Which column to bring", "Quelle colonne rapporter", "Qu\xE9 columna traer"], ["A number: 1 is the table\u2019s first column.", "Un nombre : 1 est la premi\xE8re colonne du tableau.", "Un n\xFAmero: 1 es la primera columna de la tabla."]],
    nthrow: [["Which row to bring", "Quelle ligne rapporter", "Qu\xE9 fila traer"], ["A number: 1 is the table\u2019s first row.", "Un nombre : 1 est la premi\xE8re ligne du tableau.", "Un n\xFAmero: 1 es la primera fila de la tabla."]],
    near: [["Exact or near", "Exact ou proche", "Exacto o cercano"], ["FALSE for exactly the same, TRUE for the nearest.", "FALSE pour exactement pareil, TRUE pour le plus proche.", "FALSE para exactamente igual, TRUE para el m\xE1s cercano."]],
    where: [["Where to look", "O\xF9 chercher", "D\xF3nde buscar"], ["The column that holds what you know.", "La colonne qui contient ce que vous connaissez.", "La columna que contiene lo que sabe."]],
    bring: [["What to bring", "Ce qu\u2019il faut rapporter", "Qu\xE9 traer"], ["The column with the answer, as long as the one before.", "La colonne avec la r\xE9ponse, aussi longue que la pr\xE9c\xE9dente.", "La columna con la respuesta, tan larga como la anterior."]],
    way: [["How to match", "Comment comparer", "C\xF3mo comparar"], ["0 for exactly the same.", "0 pour exactement pareil.", "0 para exactamente igual."]],
    rown: [["Which row", "Quelle ligne", "Qu\xE9 fila"], ["A number: 1 is the first row of the cells.", "Un nombre : 1 est la premi\xE8re ligne des cellules.", "Un n\xFAmero: 1 es la primera fila de las celdas."]],
    coln: [["Which column", "Quelle colonne", "Qu\xE9 columna"], ["A number: 1 is the first column of the cells.", "Un nombre : 1 est la premi\xE8re colonne des cellules.", "Un n\xFAmero: 1 es la primera columna de las celdas."]],
    form: [["How to write it", "Comment l\u2019\xE9crire", "C\xF3mo escribirlo"], ['A pattern in quotes, such as "#,##0.00".', 'Un mod\xE8le entre guillemets, comme "#,##0.00".', 'Un modelo entre comillas, como "#,##0.00".']],
    words: [["The words", "Les mots", "Las palabras"], ["A cell with words, or words in quotes.", "Une cellule avec des mots, ou des mots entre guillemets.", "Una celda con palabras, o palabras entre comillas."]],
    many: [["How many letters", "Combien de lettres", "Cu\xE1ntas letras"], ANUM],
    from: [["From which letter", "\xC0 partir de quelle lettre", "Desde qu\xE9 letra"], ["A number: 1 is the first letter.", "Un nombre : 1 est la premi\xE8re lettre.", "Un n\xFAmero: 1 es la primera letra."]],
    dec: [["How many decimals", "Combien de d\xE9cimales", "Cu\xE1ntos decimales"], ["A number: 0 for a whole number.", "Un nombre : 0 pour un nombre entier.", "Un n\xFAmero: 0 para un n\xFAmero entero."]],
    by: [["What to divide by", "Par quoi diviser", "Entre qu\xE9 dividir"], ["A figure other than zero.", "Un chiffre autre que z\xE9ro.", "Una cifra distinta de cero."]],
    pow: [["The power", "La puissance", "La potencia"], ["2 for squared, 3 for cubed.", "2 pour le carr\xE9, 3 pour le cube.", "2 para el cuadrado, 3 para el cubo."]],
    base: [["The cell to start from", "La cellule de d\xE9part", "La celda de partida"], ["One cell, or a run of cells.", "Une cellule, ou une suite de cellules.", "Una celda, o una serie de celdas."]],
    mult: [["The multiple", "Le multiple", "El m\xFAltiplo"], ["The step to round to, such as 5.", "Le pas d\u2019arrondi, comme 5.", "El paso al que redondear, como 5."]],
    old: [["What to replace", "Ce qu\u2019il faut remplacer", "Qu\xE9 reemplazar"], ["The words to take out, in quotes.", "Les mots \xE0 retirer, entre guillemets.", "Las palabras que quitar, entre comillas."]],
    new: [["What to put instead", "Ce qu\u2019il faut mettre \xE0 la place", "Qu\xE9 poner en su lugar"], ["The new words, in quotes.", "Les nouveaux mots, entre guillemets.", "Las palabras nuevas, entre comillas."]],
    piece: [["What to find", "Ce qu\u2019il faut trouver", "Qu\xE9 encontrar"], ["The letters to look for, in quotes.", "Les lettres \xE0 chercher, entre guillemets.", "Las letras que buscar, entre comillas."]],
    start: [["Where to start", "O\xF9 commencer", "D\xF3nde empezar"], ["The number of a letter; 1 when it is left out.", "Le num\xE9ro d\u2019une lettre ; 1 s\u2019il n\u2019est pas donn\xE9.", "El n\xFAmero de una letra; 1 si no se indica."]],
    sep: [["What goes between", "Ce qu\u2019il y a entre", "Qu\xE9 va en medio"], ['A sign in quotes, such as ", ".', 'Un signe entre guillemets, comme ", ".', 'Un signo entre comillas, como ", ".']],
    skip: [["Leave empty cells out", "Sauter les cellules vides", "Saltar las celdas vac\xEDas"], ["TRUE to skip them, FALSE to keep them.", "TRUE pour les sauter, FALSE pour les garder.", "TRUE para saltarlas, FALSE para dejarlas."]],
    date: [["The date", "La date", "La fecha"], ADATE],
    first: [["The first date", "La premi\xE8re date", "La primera fecha"], ADATE],
    last: [["The last date", "La derni\xE8re date", "La \xFAltima fecha"], ADATE],
    year: [["The year", "L\u2019ann\xE9e", "El a\xF1o"], ["A number, such as 2026.", "Un nombre, comme 2026.", "Un n\xFAmero, como 2026."]],
    month: [["The month", "Le mois", "El mes"], ["A number from 1 to 12.", "Un nombre de 1 \xE0 12.", "Un n\xFAmero de 1 a 12."]],
    day: [["The day", "Le jour", "El d\xEDa"], ["A number from 1 to 31.", "Un nombre de 1 \xE0 31.", "Un n\xFAmero de 1 a 31."]],
    unit: [["Counted in", "Compt\xE9 en", "Contado en"], ['"D" for days, "M" for months, "Y" for years.', '"D" pour les jours, "M" pour les mois, "Y" pour les ann\xE9es.', '"D" para d\xEDas, "M" para meses, "Y" para a\xF1os.']],
    months: [["How many months", "Combien de mois", "Cu\xE1ntos meses"], ["A number; below zero it goes back.", "Un nombre ; sous z\xE9ro, on recule.", "Un n\xFAmero; bajo cero retrocede."]],
    week: [["The first day of the week", "Le premier jour de la semaine", "El primer d\xEDa de la semana"], ["1 for Sunday, 2 for Monday.", "1 pour dimanche, 2 pour lundi.", "1 para domingo, 2 para lunes."]],
    among: [["Among which figures", "Parmi quels chiffres", "Entre qu\xE9 cifras"], ["The whole column, held by $ signs.", "Toute la colonne, tenue par des signes $.", "Toda la columna, fijada con signos $."]],
    order: [["In which order", "Dans quel ordre", "En qu\xE9 orden"], ["0 for the largest first, 1 for the smallest first.", "0 pour le plus grand d\u2019abord, 1 pour le plus petit d\u2019abord.", "0 para el mayor primero, 1 para el menor primero."]],
    kind: [["What to work out", "Ce qu\u2019il faut calculer", "Qu\xE9 calcular"], ["9 for a sum, 1 for an average, 2 for a count.", "9 pour une somme, 1 pour une moyenne, 2 pour un compte.", "9 para una suma, 1 para un promedio, 2 para un recuento."]],
    place: [["Which place", "Quelle place", "Qu\xE9 puesto"], ["1 for the first, 2 for the second.", "1 pour le premier, 2 pour le deuxi\xE8me.", "1 para el primero, 2 para el segundo."]],
    share: [["Which share", "Quelle part", "Qu\xE9 parte"], ["A per cent, such as 90%.", "Un pour cent, comme 90 %.", "Un porcentaje, como 90 %."]],
    quarter: [["Which quarter", "Quel quart", "Qu\xE9 cuarto"], ["1, 2 or 3.", "1, 2 ou 3.", "1, 2 o 3."]],
    value: [["The value", "La valeur", "El valor"], ["The cell to compare.", "La cellule \xE0 comparer.", "La celda que comparar."]],
    is: [["When it is", "Quand elle est", "Cuando es"], ["One value it may have.", "Une valeur qu\u2019elle peut avoir.", "Un valor que puede tener."]],
    show: [["What to show then", "Ce qu\u2019il faut afficher alors", "Qu\xE9 mostrar entonces"], SHOWS],
    rest: [["For any other", "Pour toute autre", "Para cualquier otro"], SHOWS],
    num: [["Which choice", "Quel choix", "Qu\xE9 opci\xF3n"], ["A cell with 1, 2, 3 and so on.", "Une cellule avec 1, 2, 3 et ainsi de suite.", "Una celda con 1, 2, 3 y as\xED."]],
    choice: [["The choices", "Les choix", "Las opciones"], ["What to show for 1, for 2, and so on.", "Ce qu\u2019il faut afficher pour 1, pour 2, et ainsi de suite.", "Qu\xE9 mostrar para 1, para 2 y as\xED."]],
    any: [["The cell", "La cellule", "La celda"], ["Any cell.", "N\u2019importe quelle cellule.", "Cualquier celda."]],
    code: [["The code", "Le code", "El c\xF3digo"], ["A number from 1 to 255.", "Un nombre de 1 \xE0 255.", "Un n\xFAmero de 1 a 255."]],
    times: [["How many times", "Combien de fois", "Cu\xE1ntas veces"], ANUM],
    sign: [["The sign", "Le signe", "El signo"], ['A sign in quotes, such as "-".', 'Un signe entre guillemets, comme "-".', 'Un signo entre comillas, como "-".']],
    which: [["Which of them", "Lequel d\u2019entre eux", "Cu\xE1l de ellos"], ["1 for the first, -1 for the last.", "1 pour le premier, -1 pour le dernier.", "1 para el primero, -1 para el \xFAltimo."]],
    nthone: [["Which of them", "Lequel d\u2019entre eux", "Cu\xE1l de ellos"], ["1 for the first; all of them when it is left out.", "1 pour le premier ; tous s\u2019il n\u2019est pas donn\xE9.", "1 para el primero; todos si no se indica."]],
    side: [["From which end", "\xC0 partir de quel bout", "Desde qu\xE9 extremo"], ["1 from the first row, -1 from the last.", "1 depuis la premi\xE8re ligne, -1 depuis la derni\xE8re.", "1 desde la primera fila, -1 desde la \xFAltima."]],
    caps: [["Whether capitals matter", "Si les majuscules comptent", "Si importan las may\xFAsculas"], ["0 if they matter, 1 if they do not.", "0 si elles comptent, 1 sinon.", "0 si importan, 1 si no."]],
    ends: [["The end counts as a sign", "La fin compte comme un signe", "El final cuenta como signo"], ["1 for yes, 0 for no.", "1 pour oui, 0 pour non.", "1 para s\xED, 0 para no."]],
    point: [["The decimal sign", "Le signe d\xE9cimal", "El signo decimal"], ['In quotes, such as ",".', 'Entre guillemets, comme ",".', 'Entre comillas, como ",".']],
    thou: [["The thousands sign", "Le signe des milliers", "El signo de los miles"], ['In quotes, such as ".".', 'Entre guillemets, comme ".".', 'Entre comillas, como ".".']],
    hour: [["The hours", "Les heures", "Las horas"], ["A number from 0 to 23.", "Un nombre de 0 \xE0 23.", "Un n\xFAmero de 0 a 23."]],
    min: [["The minutes", "Les minutes", "Los minutos"], ["A number from 0 to 59.", "Un nombre de 0 \xE0 59.", "Un n\xFAmero de 0 a 59."]],
    sec: [["The seconds", "Les secondes", "Los segundos"], ["A number from 0 to 59.", "Un nombre de 0 \xE0 59.", "Un n\xFAmero de 0 a 59."]],
    clock: [["The time", "L\u2019heure", "La hora"], ["A cell with a time.", "Une cellule avec une heure.", "Una celda con una hora."]],
    wdays: [["How many working days", "Combien de jours ouvr\xE9s", "Cu\xE1ntos d\xEDas laborables"], ["A number; below zero it goes back.", "Un nombre ; sous z\xE9ro, on recule.", "Un n\xFAmero; bajo cero retrocede."]],
    hol: [["The holidays", "Les jours f\xE9ri\xE9s", "Los festivos"], ["A column of dates to leave out.", "Une colonne de dates \xE0 exclure.", "Una columna de fechas que excluir."]],
    rate: [["The interest for one period", "L\u2019int\xE9r\xEAt d\u2019une p\xE9riode", "El inter\xE9s de un periodo"], ["For monthly payments, a year\u2019s rate divided by 12: 5%/12.", "Pour des versements mensuels, le taux annuel divis\xE9 par 12 : 5%/12.", "Para pagos mensuales, el tipo anual dividido entre 12: 5%/12."]],
    pays: [["How many payments", "Combien de versements", "Cu\xE1ntos pagos"], ["36 for three years of monthly payments.", "36 pour trois ans de versements mensuels.", "36 para tres a\xF1os de pagos mensuales."]],
    pay: [["Each payment", "Chaque versement", "Cada pago"], ["Below zero for money you pay.", "Sous z\xE9ro pour l\u2019argent que vous versez.", "Bajo cero para el dinero que paga."]],
    loan: [["What it is worth today", "Ce que cela vaut aujourd\u2019hui", "Lo que vale hoy"], ["For a loan, the amount borrowed.", "Pour un pr\xEAt, le montant emprunt\xE9.", "Para un pr\xE9stamo, el importe prestado."]],
    left: [["What is left at the end", "Ce qu\u2019il reste \xE0 la fin", "Lo que queda al final"], ["0 when it is left out.", "0 si ce n\u2019est pas donn\xE9.", "0 si no se indica."]],
    when: [["When it is paid", "Quand c\u2019est vers\xE9", "Cu\xE1ndo se paga"], ["0 for the end of each period, 1 for its beginning.", "0 pour la fin de chaque p\xE9riode, 1 pour le d\xE9but.", "0 para el final de cada periodo, 1 para el principio."]],
    guess: [["A first guess", "Une premi\xE8re estimation", "Una primera estimaci\xF3n"], ["Leave it out if you are not sure.", "Laissez-la de c\xF4t\xE9 si vous h\xE9sitez.", "Om\xEDtala si no est\xE1 seguro."]],
    flows: [["The amounts", "Les montants", "Los importes"], ["What is paid, below zero, and what comes back, in order.", "Ce qui est vers\xE9, sous z\xE9ro, et ce qui revient, dans l\u2019ordre.", "Lo que se paga, bajo cero, y lo que vuelve, en orden."]],
    cols: [["The columns", "Les colonnes", "Las columnas"], ["Columns of the same length, multiplied row by row.", "Des colonnes de m\xEAme longueur, multipli\xE9es ligne \xE0 ligne.", "Columnas de la misma longitud, multiplicadas fila a fila."]],
    down: [["How many rows down", "Combien de lignes plus bas", "Cu\xE1ntas filas hacia abajo"], ["A number; below zero goes up.", "Un nombre ; sous z\xE9ro, vers le haut.", "Un n\xFAmero; bajo cero, hacia arriba."]],
    across: [["How many columns across", "Combien de colonnes plus loin", "Cu\xE1ntas columnas hacia la derecha"], ["A number; below zero goes to the left.", "Un nombre ; sous z\xE9ro, vers la gauche.", "Un n\xFAmero; bajo cero, hacia la izquierda."]],
    tall: [["How many rows to take", "Combien de lignes prendre", "Cu\xE1ntas filas tomar"], ["As many as the start when it is left out.", "Autant que le d\xE9part si ce n\u2019est pas donn\xE9.", "Tantas como la partida si no se indica."]],
    wide: [["How many columns to take", "Combien de colonnes prendre", "Cu\xE1ntas columnas tomar"], ["As many as the start when it is left out.", "Autant que le d\xE9part si ce n\u2019est pas donn\xE9.", "Tantas como la partida si no se indica."]],
    addr: [["The address in words", "L\u2019adresse en mots", "La direcci\xF3n en palabras"], ['Such as "B2" or "B2:B9", or a cell that holds one.', 'Comme "B2" ou "B2:B9", ou une cellule qui en contient une.', 'Como "B2" o "B2:B9", o una celda que contenga una.']],
    letters: [["How it is written", "Comment elle est \xE9crite", "C\xF3mo est\xE1 escrita"], ["TRUE for B2, FALSE for R2C2.", "TRUE pour B2, FALSE pour R2C2.", "TRUE para B2, FALSE para R2C2."]],
    rowno: [["The row", "La ligne", "La fila"], ["Its number: 1 is the first row.", "Son num\xE9ro : 1 est la premi\xE8re ligne.", "Su n\xFAmero: 1 es la primera fila."]],
    colno: [["The column", "La colonne", "La columna"], ["Its number: 1 is column A.", "Son num\xE9ro : 1 est la colonne A.", "Su n\xFAmero: 1 es la columna A."]],
    held: [["Which $ signs it has", "Quels signes $ elle porte", "Qu\xE9 signos $ lleva"], ["1 for $B$2, 2 for B$2, 3 for $B2, 4 for B2.", "1 pour $B$2, 2 pour B$2, 3 pour $B2, 4 pour B2.", "1 para $B$2, 2 para B$2, 3 para $B2, 4 para B2."]],
    tab: [["The name of the tab", "Le nom de l\u2019onglet", "El nombre de la pesta\xF1a"], ["In quotes; put before the address.", "Entre guillemets ; mis avant l\u2019adresse.", "Entre comillas; va antes de la direcci\xF3n."]],
    link: [["The web address", "L\u2019adresse web", "La direcci\xF3n web"], ["In quotes, or a cell that holds it.", "Entre guillemets, ou une cellule qui la contient.", "Entre comillas, o una celda que la contenga."]],
    name: [["The words to show", "Les mots \xE0 afficher", "Las palabras que mostrar"], ["The address itself when they are left out.", "L\u2019adresse elle-m\xEAme s\u2019ils ne sont pas donn\xE9s.", "La propia direcci\xF3n si no se indican."]],
    digits: [["How many digits", "Combien de chiffres", "Cu\xE1ntas cifras"], ["3 when it is left out: 0.333.", "3 si ce n\u2019est pas donn\xE9 : 0,333.", "3 si no se indica: 0,333."]],
    cola: [["The first column", "La premi\xE8re colonne", "La primera columna"], ["A column or a run of cells, such as B2:B9.", "Une colonne ou une suite de cellules, comme B2:B9.", "Una columna o una serie de celdas, como B2:B9."]],
    colb: [["The second column", "La seconde colonne", "La segunda columna"], ["As long as the first.", "Aussi longue que la premi\xE8re.", "Tan larga como la primera."]],
    toldy: [["What you want to know", "Ce que vous voulez savoir", "Lo que quiere saber"], ["Its known figures, such as the sales of each month.", "Ses chiffres connus, comme les ventes de chaque mois.", "Sus cifras conocidas, como las ventas de cada mes."]],
    fromx: [["What it goes by", "De quoi cela d\xE9pend", "De qu\xE9 depende"], ["The figures beside them, such as each month\u2019s visits.", "Les chiffres \xE0 c\xF4t\xE9, comme les visites de chaque mois.", "Las cifras al lado, como las visitas de cada mes."]],
    newx: [["The new figure", "Le nouveau chiffre", "La cifra nueva"], ["The one to tell an answer for, such as next month\u2019s visits.", "Celui dont on veut la r\xE9ponse, comme les visites du mois prochain.", "Aquella para la que se quiere respuesta, como las visitas del mes que viene."]],
    trim: [["Which share to leave out", "Quelle part laisser de c\xF4t\xE9", "Qu\xE9 parte dejar fuera"], ["20% leaves out a tenth at each end.", "20 % laisse de c\xF4t\xE9 un dixi\xE8me \xE0 chaque bout.", "20 % deja fuera un d\xE9cimo en cada extremo."]],
    mean: [["The average", "La moyenne", "El promedio"], ["The middle of the curve: a figure or a cell.", "Le milieu de la courbe : un chiffre ou une cellule.", "El centro de la curva: una cifra o una celda."]],
    spread: [["The spread", "L\u2019\xE9cart", "La desviaci\xF3n"], ["How far figures lie from the average, as STDEV gives it.", "La distance des chiffres \xE0 la moyenne, comme la donne STDEV.", "Lo que las cifras se apartan del promedio, como lo da STDEV."]],
    sumup: [["This figure alone, or up to it", "Ce chiffre seul, ou jusqu\u2019\xE0 lui", "Solo esta cifra, o hasta ella"], ["TRUE for this figure or less, FALSE for it alone.", "TRUE pour ce chiffre ou moins, FALSE pour lui seul.", "TRUE para esta cifra o menos, FALSE para ella sola."]],
    chance: [["The share", "La part", "La parte"], ["A share from 0 to 1, such as 95%.", "Une part de 0 \xE0 1, comme 95 %.", "Una parte de 0 a 1, como 95 %."]],
    zed: [["The figure", "Le chiffre", "La cifra"], ["How many spreads from the average, such as 1.96.", "\xC0 combien d\u2019\xE9carts de la moyenne, comme 1.96.", "A cu\xE1ntas desviaciones del promedio, como 1.96."]],
    doubt: [["How much doubt to allow", "Quel doute accepter", "Cu\xE1nta duda admitir"], ["5% to be 95% sure.", "5 % pour \xEAtre s\xFBr \xE0 95 %.", "5 % para estar seguro al 95 %."]],
    sample: [["How many were asked", "Combien ont \xE9t\xE9 interrog\xE9s", "A cu\xE1ntos se pregunt\xF3"], ["The size of the sample, such as 50.", "La taille de l\u2019\xE9chantillon, comme 50.", "El tama\xF1o de la muestra, como 50."]],
    hits: [["How many times it happens", "Combien de fois cela arrive", "Cu\xE1ntas veces ocurre"], ["A whole number.", "Un nombre entier.", "Un n\xFAmero entero."]],
    tries: [["How many tries", "Combien d\u2019essais", "Cu\xE1ntos intentos"], ["A whole number.", "Un nombre entier.", "Un n\xFAmero entero."]],
    luck: [["The chance of each try", "La probabilit\xE9 de chaque essai", "La probabilidad de cada intento"], ["A share from 0 to 1, such as 50%.", "Une part de 0 \xE0 1, comme 50 %.", "Una parte de 0 a 1, como 50 %."]],
    usual: [["How many there usually are", "Combien il y en a d\u2019habitude", "Cu\xE1ntos suele haber"], ["The average number, such as 5.", "Le nombre moyen, comme 5.", "El n\xFAmero medio, como 5."]],
    europe: [["The European way", "La m\xE9thode europ\xE9enne", "El m\xE9todo europeo"], ["TRUE for it; the American way when it is left out.", "TRUE pour l\u2019appliquer ; la m\xE9thode am\xE9ricaine si ce n\u2019est pas donn\xE9.", "TRUE para aplicarlo; el americano si no se indica."]],
    basis: [["How days are counted", "Comment compter les jours", "C\xF3mo contar los d\xEDas"], ["1 for the real days, 0 for months of thirty days.", "1 pour les vrais jours, 0 pour des mois de trente jours.", "1 para los d\xEDas reales, 0 para meses de treinta d\xEDas."]],
    freedays: [["The free days of the week", "Les jours de repos", "Los d\xEDas libres"], ["1 for Saturday and Sunday, 7 for Friday and Saturday, 11 for Sunday alone.", "1 pour samedi et dimanche, 7 pour vendredi et samedi, 11 pour dimanche seul.", "1 para s\xE1bado y domingo, 7 para viernes y s\xE1bado, 11 para solo domingo."]],
    whichpay: [["Which payment", "Quel versement", "Qu\xE9 pago"], ["1 for the first, up to the last.", "1 pour le premier, jusqu\u2019au dernier.", "1 para el primero, hasta el \xFAltimo."]],
    frompay: [["From which payment", "\xC0 partir de quel versement", "Desde qu\xE9 pago"], ["1 for the first.", "1 pour le premier.", "1 para el primero."]],
    topay: [["To which payment", "Jusqu\u2019\xE0 quel versement", "Hasta qu\xE9 pago"], ["12 for a year of monthly payments.", "12 pour un an de versements mensuels.", "12 para un a\xF1o de pagos mensuales."]],
    cost: [["What it cost", "Ce qu\u2019il a co\xFBt\xE9", "Lo que cost\xF3"], ["The price it was bought for.", "Le prix d\u2019achat.", "El precio de compra."]],
    worth: [["What it is worth at the end", "Ce qu\u2019il vaut \xE0 la fin", "Lo que vale al final"], ["0 if nothing is left of it.", "0 s\u2019il n\u2019en reste rien.", "0 si no queda nada."]],
    life: [["How long it lasts", "Combien de temps il dure", "Cu\xE1nto dura"], ["In years, or in months for each month.", "En ann\xE9es, ou en mois pour chaque mois.", "En a\xF1os, o en meses para cada mes."]],
    period: [["Which year", "Quelle ann\xE9e", "Qu\xE9 a\xF1o"], ["1 for the first; counted as its life is.", "1 pour la premi\xE8re ; compt\xE9e comme sa dur\xE9e.", "1 para el primero; contado como su duraci\xF3n."]],
    firstm: [["Months in the first year", "Mois de la premi\xE8re ann\xE9e", "Meses del primer a\xF1o"], ["12 when it is left out.", "12 si ce n\u2019est pas donn\xE9.", "12 si no se indica."]],
    pace: [["How fast", "\xC0 quel rythme", "A qu\xE9 ritmo"], ["2 for twice the even pace, when it is left out too.", "2 pour le double du rythme r\xE9gulier, aussi si ce n\u2019est pas donn\xE9.", "2 para el doble del ritmo constante, tambi\xE9n si no se indica."]],
    begin: [["From when", "\xC0 partir de quand", "Desde cu\xE1ndo"], ["0 for the day it was bought.", "0 pour le jour de l\u2019achat.", "0 para el d\xEDa de la compra."]],
    end: [["Until when", "Jusqu\u2019\xE0 quand", "Hasta cu\xE1ndo"], ["2 for the end of the second year.", "2 pour la fin de la deuxi\xE8me ann\xE9e.", "2 para el final del segundo a\xF1o."]],
    hold: [["Stay with that pace", "Garder ce rythme", "Mantener ese ritmo"], ["TRUE to stay with it; the even pace takes over when it is left out.", "TRUE pour le garder ; le rythme r\xE9gulier prend le relais sinon.", "TRUE para mantenerlo; si no, sigue el ritmo constante."]],
    yearly: [["The rate for a year", "Le taux d\u2019une ann\xE9e", "El tipo de un a\xF1o"], ["Such as 5%.", "Comme 5 %.", "Como 5 %."]],
    often: [["How many times a year", "Combien de fois par an", "Cu\xE1ntas veces al a\xF1o"], ["12 for every month, 4 for every quarter.", "12 pour chaque mois, 4 pour chaque trimestre.", "12 para cada mes, 4 para cada trimestre."]],
    ondays: [["Their dates", "Leurs dates", "Sus fechas"], ["One beside each amount, the first the earliest.", "Une \xE0 c\xF4t\xE9 de chaque montant, la premi\xE8re la plus ancienne.", "Una junto a cada importe, la primera la m\xE1s antigua."]],
    lent: [["The rate of what is borrowed", "Le taux de l\u2019emprunt", "El tipo de lo prestado"], ["Such as 10%.", "Comme 10 %.", "Como 10 %."]],
    again: [["The rate of what is put back to work", "Le taux de ce qui est replac\xE9", "El tipo de lo reinvertido"], ["Such as 12%.", "Comme 12 %.", "Como 12 %."]],
    spans: [["How many periods", "Combien de p\xE9riodes", "Cu\xE1ntos periodos"], ["8 for eight years.", "8 pour huit ans.", "8 para ocho a\xF1os."]],
    fromamt: [["The amount at first", "Le montant au d\xE9but", "El importe al principio"], ["What it starts as.", "Ce qu\u2019il est au d\xE9part.", "Lo que es al empezar."]],
    toamt: [["The amount at last", "Le montant \xE0 la fin", "El importe al final"], ["What it becomes.", "Ce qu\u2019il devient.", "En lo que se convierte."]],
    rates: [["The rates", "Les taux", "Los tipos"], ["One for each period, in order.", "Un par p\xE9riode, dans l\u2019ordre.", "Uno por periodo, en orden."]],
    piecesof: [["Parts of how many", "Des fractions de combien", "Fracciones de cu\xE1nto"], ["16 for sixteenths, 32 for thirty-seconds.", "16 pour des seizi\xE8mes, 32 pour des trente-deuxi\xE8mes.", "16 para dieciseisavos, 32 para treintaidosavos."]],
    lowest: [["The smallest it may be", "Le plus petit possible", "El menor posible"], ["A whole number, such as 1.", "Un nombre entier, comme 1.", "Un n\xFAmero entero, como 1."]],
    highest: [["The largest it may be", "Le plus grand possible", "El mayor posible"], ["A whole number, such as 100.", "Un nombre entier, comme 100.", "Un n\xFAmero entero, como 100."]],
    firstpow: [["The first power", "La premi\xE8re puissance", "La primera potencia"], ["0 or 1 most of the time.", "0 ou 1 le plus souvent.", "0 o 1 casi siempre."]],
    steppow: [["How much each next power adds", "De combien monte chaque puissance", "Cu\xE1nto sube cada potencia"], ["1 for every power, 2 for every second one.", "1 pour chaque puissance, 2 pour une sur deux.", "1 para cada potencia, 2 para una de cada dos."]],
    factors: [["The factors", "Les facteurs", "Los factores"], ["One for each power, in order.", "Un par puissance, dans l\u2019ordre.", "Uno por potencia, en orden."]],
    outof: [["How many there are", "Combien il y en a", "Cu\xE1ntos hay"], ["Such as 8 people.", "Comme 8 personnes.", "Como 8 personas."]],
    chosen: [["How many are chosen", "Combien on en choisit", "Cu\xE1ntos se eligen"], ["Such as 2 of them.", "Comme 2 d\u2019entre elles.", "Como 2 de ellas."]],
    kindall: [["Which working out", "Quel calcul", "Qu\xE9 c\xE1lculo"], ["9 for a sum, 1 for an average, 14 for the largest.", "9 pour une somme, 1 pour une moyenne, 14 pour le plus grand.", "9 para una suma, 1 para un promedio, 14 para el mayor."]],
    passby: [["What to pass by", "Ce qu\u2019il faut ignorer", "Qu\xE9 pasar por alto"], ["6 for errors, 5 for hidden rows, 7 for both.", "6 pour les erreurs, 5 pour les lignes masqu\xE9es, 7 pour les deux.", "6 para errores, 5 para filas ocultas, 7 para ambos."]],
    otherway: [["The other way below zero", "L\u2019autre sens sous z\xE9ro", "El otro sentido bajo cero"], ["1 to turn it round for figures below zero.", "1 pour l\u2019inverser pour les chiffres sous z\xE9ro.", "1 para invertirlo en las cifras bajo cero."]],
    short: [["How short", "\xC0 quel point court", "Cu\xE1n corto"], ["0 as it is taught, 4 the shortest.", "0 comme on l\u2019apprend, 4 le plus court.", "0 como se ense\xF1a, 4 el m\xE1s corto."]],
    howmany: [["How many digits there are", "Combien de chiffres existent", "Cu\xE1ntas cifras hay"], ["2 for 0 and 1, 16 for 0 to F.", "2 pour 0 et 1, 16 pour 0 \xE0 F.", "2 para 0 y 1, 16 para 0 a F."]],
    atleast: [["How long at the least", "Quelle longueur au moins", "Qu\xE9 longitud como m\xEDnimo"], ["Filled up with 0 at the front.", "Compl\xE9t\xE9e par des 0 au d\xE9but.", "Completada con 0 al principio."]],
    unitfrom: [["The unit it is in", "Son unit\xE9", "Su unidad"], ['In quotes: "mi", "lbm", "F".', 'Entre guillemets : "mi", "lbm", "F".', 'Entre comillas: "mi", "lbm", "F".']],
    unitto: [["The unit you want", "L\u2019unit\xE9 voulue", "La unidad deseada"], ['In quotes: "km", "kg", "C".', 'Entre guillemets : "km", "kg", "C".', 'Entre comillas: "km", "kg", "C".']],
    angle: [["The angle", "L\u2019angle", "El \xE1ngulo"], ["In radians: RADIANS turns degrees into them.", "En radians : RADIANS y convertit les degr\xE9s.", "En radianes: RADIANS convierte los grados."]],
    ratio: [["The figure", "Le chiffre", "La cifra"], ["From -1 to 1.", "De -1 \xE0 1.", "De -1 a 1."]],
    acrossx: [["How far across", "\xC0 quelle distance de c\xF4t\xE9", "A qu\xE9 distancia de lado"], ["Below zero to the left.", "Sous z\xE9ro vers la gauche.", "Bajo cero hacia la izquierda."]],
    upy: [["How far up", "\xC0 quelle hauteur", "A qu\xE9 altura"], ["Below zero downward.", "Sous z\xE9ro vers le bas.", "Bajo cero hacia abajo."]],
    nosep: [["Without a sign between thousands", "Sans signe entre les milliers", "Sin signo entre los miles"], ["TRUE for 1234.5, FALSE for 1,234.5.", "TRUE pour 1234.5, FALSE pour 1,234.5.", "TRUE para 1234.5, FALSE para 1,234.5."]],
    anycode: [["The number of the sign", "Le num\xE9ro du signe", "El n\xFAmero del signo"], ["A number, such as 9733.", "Un nombre, comme 9733.", "Un n\xFAmero, como 9733."]],
    quotes: [["With quotes round words", "Avec des guillemets autour des mots", "Con comillas en las palabras"], ["1 to put them, 0 to leave them out.", "1 pour les mettre, 0 pour les omettre.", "1 para ponerlas, 0 para omitirlas."]],
    shape: [["The pattern", "Le mod\xE8le", "El patr\xF3n"], ["In quotes: [0-9] a digit, [A-Z] a capital, + one or more.", "Entre guillemets : [0-9] un chiffre, [A-Z] une majuscule, + un ou plusieurs.", "Entre comillas: [0-9] una cifra, [A-Z] una may\xFAscula, + uno o m\xE1s."]],
    whichparts: [["Which part to take", "Quelle partie prendre", "Qu\xE9 parte tomar"], ["0 for the first that fits, 1 for all, 2 for what stands in brackets.", "0 pour le premier trouv\xE9, 1 pour tous, 2 pour ce qui est entre parenth\xE8ses.", "0 para el primero que cumple, 1 para todos, 2 para lo que est\xE1 entre par\xE9ntesis."]],
    nthor: [["Which of them", "Lequel d\u2019entre eux", "Cu\xE1l de ellos"], ["0 for all, 1 for the first, -1 for the last.", "0 pour tous, 1 pour le premier, -1 pour le dernier.", "0 para todos, 1 para el primero, -1 para el \xFAltimo."]],
    whichtab: [["Which tab", "Quel onglet", "Qu\xE9 pesta\xF1a"], ["Its name in quotes; this one when it is left out.", "Son nom entre guillemets ; celui-ci si ce n\u2019est pas donn\xE9.", "Su nombre entre comillas; esta si no se indica."]],
    about: [["What to tell", "Ce qu\u2019il faut dire", "Qu\xE9 decir"], ['In quotes: "address", "row", "col", "contents" or "type".', 'Entre guillemets : "address", "row", "col", "contents" ou "type".', 'Entre comillas: "address", "row", "col", "contents" o "type".']],
    list: [["The list", "La liste", "La lista"], ["All its cells, with the row of headings.", "Toutes ses cellules, avec la ligne d\u2019en-t\xEAtes.", "Todas sus celdas, con la fila de encabezados."]],
    incol: [["Which of its columns", "Laquelle de ses colonnes", "Cu\xE1l de sus columnas"], ["Its heading in quotes, or its number.", "Son en-t\xEAte entre guillemets, ou son num\xE9ro.", "Su encabezado entre comillas, o su n\xFAmero."]],
    asks: [["The conditions", "Les conditions", "Las condiciones"], ["A heading with what it must be under it, such as F1:F2.", "Un en-t\xEAte avec, dessous, ce qu\u2019il doit \xEAtre, comme F1:F2.", "Un encabezado con lo que debe ser debajo, como F1:F2."]],
    rowslist: [["The list", "La liste", "La lista"], ["Its cells, such as A2:C9, or A:C for whole columns.", "Ses cellules, comme A2:C9, ou A:C pour des colonnes enti\xE8res.", "Sus celdas, como A2:C9, o A:C para columnas enteras."]],
    keep: [["Which rows to keep", "Quelles lignes garder", "Qu\xE9 filas conservar"], ["A question asked of a column as long as the list, such as B2:B9>10.", "Une question pos\xE9e \xE0 une colonne aussi longue que la liste, comme B2:B9>10.", "Una pregunta a una columna tan larga como la lista, como B2:B9>10."]],
    none: [["What to show when none is left", "Ce qu\u2019il faut afficher s\u2019il n\u2019en reste aucune", "Qu\xE9 mostrar cuando no queda ninguna"], ['Words in quotes, such as "None"; #CALC! when it is left out.', 'Des mots entre guillemets, comme "None" ; #CALC! si rien n\u2019est donn\xE9.', 'Palabras entre comillas, como "None"; #CALC! si no se indica.']],
    bycol: [["Which column to order by", "Selon quelle colonne trier", "Por qu\xE9 columna ordenar"], ["A number: 1 is the first column of the list.", "Un nombre : 1 est la premi\xE8re colonne de la liste.", "Un n\xFAmero: 1 es la primera columna de la lista."]],
    updown: [["Up or down", "Croissant ou d\xE9croissant", "Ascendente o descendente"], ["1 for the smallest first, -1 for the largest first.", "1 pour le plus petit d\u2019abord, -1 pour le plus grand d\u2019abord.", "1 para la menor primero, -1 para la mayor primero."]],
    sideways: [["Rows or columns", "Lignes ou colonnes", "Filas o columnas"], ["FALSE goes down the rows, TRUE across the columns.", "FALSE suit les lignes, TRUE les colonnes.", "FALSE recorre las filas, TRUE las columnas."]],
    orderby: [["The column to order by", "La colonne qui donne l\u2019ordre", "La columna que da el orden"], ["As long as the list, inside it or beside it.", "Aussi longue que la liste, dedans ou \xE0 c\xF4t\xE9.", "Tan larga como la lista, dentro o al lado."]],
    single: [["Only what stands once", "Seulement ce qui est unique", "Solo lo que est\xE1 una vez"], ["TRUE leaves out everything that stands twice.", "TRUE \xE9carte tout ce qui appara\xEEt deux fois.", "TRUE deja fuera todo lo que aparece dos veces."]],
    high: [["How many rows", "Combien de lignes", "Cu\xE1ntas filas"], ["A number of rows to fill.", "Un nombre de lignes \xE0 remplir.", "Un n\xFAmero de filas que llenar."]],
    colsmany: [["How many columns", "Combien de colonnes", "Cu\xE1ntas columnas"], ["A number of columns to fill; 1 when it is left out.", "Un nombre de colonnes \xE0 remplir ; 1 si rien n\u2019est donn\xE9.", "Un n\xFAmero de columnas que llenar; 1 si no se indica."]],
    firstno: [["The first number", "Le premier nombre", "El primer n\xFAmero"], ["Where to begin; 1 when it is left out.", "O\xF9 commencer ; 1 si rien n\u2019est donn\xE9.", "D\xF3nde empezar; 1 si no se indica."]],
    step: [["The step", "Le pas", "El paso"], ["How much each number is more than the last.", "De combien chaque nombre d\xE9passe le pr\xE9c\xE9dent.", "Cu\xE1nto supera cada n\xFAmero al anterior."]],
    endrows: [["How many rows", "Combien de lignes", "Cu\xE1ntas filas"], ["3 counts from the top, -3 from the bottom.", "3 compte depuis le haut, -3 depuis le bas.", "3 cuenta desde arriba, -3 desde abajo."]],
    endcols: [["How many columns", "Combien de colonnes", "Cu\xE1ntas columnas"], ["2 counts from the left, -2 from the right.", "2 compte depuis la gauche, -2 depuis la droite.", "2 cuenta desde la izquierda, -2 desde la derecha."]],
    whichno: [["Which one", "Laquelle", "Cu\xE1l"], ["Its number: 1 the first, -1 the last.", "Son num\xE9ro : 1 la premi\xE8re, -1 la derni\xE8re.", "Su n\xFAmero: 1 la primera, -1 la \xFAltima."]],
    leave: [["What to leave out", "Ce qu\u2019il faut \xE9carter", "Qu\xE9 dejar fuera"], ["0 nothing, 1 empty cells, 2 errors, 3 both.", "0 rien, 1 les cellules vides, 2 les erreurs, 3 les deux.", "0 nada, 1 celdas vac\xEDas, 2 errores, 3 ambas."]],
    bycols: [["Column by column", "Colonne par colonne", "Columna a columna"], ["TRUE goes down each column first; FALSE along each row.", "TRUE suit d\u2019abord chaque colonne ; FALSE chaque ligne.", "TRUE recorre primero cada columna; FALSE cada fila."]],
    line: [["The line of cells", "La suite de cellules", "La serie de celdas"], ["One row or one column, such as A2:A9.", "Une ligne ou une colonne, comme A2:A9.", "Una fila o una columna, como A2:A9."]],
    fold: [["How many in each", "Combien dans chacune", "Cu\xE1ntas en cada una"], ["A number: where the line is folded.", "Un nombre : l\xE0 o\xF9 la suite est repli\xE9e.", "Un n\xFAmero: donde se pliega la serie."]],
    fill: [["What to put in empty places", "Ce qu\u2019il faut mettre dans les places vides", "Qu\xE9 poner en los lugares vac\xEDos"], ["Words in quotes or a figure; #N/A when it is left out.", "Des mots entre guillemets ou un chiffre ; #N/A si rien n\u2019est donn\xE9.", "Palabras entre comillas o una cifra; #N/A si no se indica."]],
    newrows: [["Rows in all", "Lignes en tout", "Filas en total"], ["At least as many as the list has.", "Au moins autant que la liste en a.", "Al menos tantas como tiene la lista."]],
    newcols: [["Columns in all", "Colonnes en tout", "Columnas en total"], ["At least as many as the list has.", "Au moins autant que la liste en a.", "Al menos tantas como tiene la lista."]],
    signdown: [["The sign that begins a new row", "Le signe qui ouvre une nouvelle ligne", "El signo que abre una fila nueva"], ['A sign in quotes, such as ";".', 'Un signe entre guillemets, comme ";".', 'Un signo entre comillas, como ";".']],
    limits: [["The upper limits", "Les limites sup\xE9rieures", "Los l\xEDmites superiores"], ["A column with the largest figure of each range.", "Une colonne avec le plus grand chiffre de chaque tranche.", "Una columna con la cifra mayor de cada tramo."]],
    knowny: [["The figures known", "Les chiffres connus", "Las cifras conocidas"], ["What was measured, such as sales a month.", "Ce qui a \xE9t\xE9 mesur\xE9, comme les ventes par mois.", "Lo que se midi\xF3, como las ventas al mes."]],
    knownx: [["What they go with", "Ce \xE0 quoi ils r\xE9pondent", "A qu\xE9 corresponden"], ["Figures as many as the first; 1, 2, 3 when left out.", "Autant de chiffres que les premiers ; 1, 2, 3 si rien n\u2019est donn\xE9.", "Tantas cifras como las primeras; 1, 2, 3 si no se indica."]],
    newfigs: [["The new figures", "Les nouveaux chiffres", "Las cifras nuevas"], ["What to say the answer for, such as months 13 to 15.", "Ce dont on veut la r\xE9ponse, comme les mois 13 \xE0 15.", "Para qu\xE9 dar la respuesta, como los meses 13 a 15."]],
    freebase: [["Begins anywhere", "D\xE9part libre", "Inicio libre"], ["FALSE makes the line begin at 0.", "FALSE fait partir la droite de 0.", "FALSE hace que la recta empiece en 0."]],
    facts: [["With its facts", "Avec ses mesures", "Con sus datos"], ["TRUE adds how well the line fits, in rows under it.", "TRUE ajoute la qualit\xE9 de l\u2019ajustement, dans des lignes en dessous.", "TRUE a\xF1ade lo bien que se ajusta la recta, en filas debajo."]],
    own: [["A name", "Un nom", "Un nombre"], ["A word of your own, such as total.", "Un mot \xE0 vous, comme total.", "Una palabra suya, como total."]],
    stands: [["What it stands for", "Ce qu\u2019il repr\xE9sente", "Lo que representa"], ["Cells, a figure or a formula.", "Des cellules, un chiffre ou une formule.", "Celdas, una cifra o una f\xF3rmula."]],
    work: [["What to work out", "Ce qu\u2019il faut calculer", "Qu\xE9 calcular"], ["A formula that uses the names before it.", "Une formule qui emploie les noms qui pr\xE9c\xE8dent.", "Una f\xF3rmula que usa los nombres anteriores."]],
    fun: [["The function", "La fonction", "La funci\xF3n"], ["SUM, COUNT and so on, or one of your own: LAMBDA(x,x*2).", "SUM, COUNT, etc., ou une \xE0 vous : LAMBDA(x,x*2).", "SUM, COUNT, etc., o una propia: LAMBDA(x,x*2)."]],
    seed: [["What to begin with", "Par quoi commencer", "Con qu\xE9 empezar"], ['A figure such as 0, or "" for words.', 'Un chiffre comme 0, ou "" pour des mots.', 'Una cifra como 0, o "" para palabras.']],
    groups: [["What to group by", "Selon quoi regrouper", "Por qu\xE9 agrupar"], ["One column or several, such as A2:A9.", "Une colonne ou plusieurs, comme A2:A9.", "Una columna o varias, como A2:A9."]],
    acrossby: [["What to put across", "Quoi mettre en colonnes", "Qu\xE9 poner en columnas"], ["One column or several, as long as the first.", "Une colonne ou plusieurs, aussi longues que la premi\xE8re.", "Una columna o varias, tan largas como la primera."]],
    heads: [["The headings", "Les en-t\xEAtes", "Los encabezados"], ["0 there are none, 1 there are, 3 there are and they show.", "0 il n\u2019y en a pas, 1 il y en a, 3 il y en a et ils s\u2019affichent.", "0 no hay, 1 hay, 3 hay y se muestran."]],
    totals: [["The totals", "Les totaux", "Los totales"], ["0 none, 1 one at the foot, 2 also in between; -1 and -2 at the top.", "0 aucun, 1 un en bas, 2 aussi entre les groupes ; -1 et -2 en haut.", "0 ninguno, 1 uno al pie, 2 tambi\xE9n entre los grupos; -1 y -2 arriba."]],
    sorted: [["The order", "L\u2019ordre", "El orden"], ["The number of a column, below zero the other way round.", "Le num\xE9ro d\u2019une colonne, sous z\xE9ro dans l\u2019autre sens.", "El n\xFAmero de una columna, bajo cero al rev\xE9s."]],
    tabled: [["As a table", "Comme un tableau", "Como tabla"], ["1 orders every column by itself, with no totals in between.", "1 trie chaque colonne pour elle-m\xEAme, sans totaux entre les groupes.", "1 ordena cada columna por s\xED misma, sin totales entre los grupos."]],
    against: [["Shares of what", "Des parts de quoi", "Partes de qu\xE9"], ["For PERCENTOF: 0 its column, 1 its row, 2 everything.", "Pour PERCENTOF : 0 sa colonne, 1 sa ligne, 2 le tout.", "Para PERCENTOF: 0 su columna, 1 su fila, 2 todo."]],
    allfigs: [["All the figures", "Tous les chiffres", "Todas las cifras"], ["What the share is of.", "Ce dont on prend la part.", "De qu\xE9 se toma la parte."]],
    wholefig: [["Whole numbers", "Nombres entiers", "N\xFAmeros enteros"], ["TRUE for whole numbers alone.", "TRUE pour des nombres entiers seulement.", "TRUE solo para n\xFAmeros enteros."]],
    values: [["The figures to add up", "Les chiffres \xE0 additionner", "Las cifras que sumar"], ["One column or several, as long as the one it groups by.", "Une colonne ou plusieurs, aussi longues que celle du regroupement.", "Una columna o varias, tan largas como la que agrupa."]]
  };
  var IFS = "figs (look test)*";
  var ONE = "fig";
  var W = "words";
  var HOW_PARTS = {
    SUM: "figs*",
    AVERAGE: "figs*",
    MIN: "figs*",
    MAX: "figs*",
    COUNT: "figs*",
    COUNTA: "cells*",
    IF: "cond then other?",
    AND: "cond*",
    OR: "cond*",
    ROUND: "fig dec?",
    ABS: ONE,
    SUMIF: "look test figs?",
    COUNTIF: "look test",
    AVERAGEIF: "look test figs?",
    IFERROR: "try inst",
    VLOOKUP: "key table nth near?",
    XLOOKUP: "key where bring inst? way? side?",
    INDEX: "cells rown coln?",
    MATCH: "key where way?",
    TEXT: "fig form",
    CONCAT: "words*",
    LEFT: "words many?",
    RIGHT: "words many?",
    MID: "words from many",
    LEN: W,
    TODAY: "",
    DATE: "year month day",
    ROUNDUP: "fig dec?",
    ROUNDDOWN: "fig dec?",
    INT: ONE,
    MOD: "fig by",
    POWER: "fig pow",
    SQRT: ONE,
    MEDIAN: "figs*",
    PRODUCT: "figs*",
    COUNTBLANK: "cells*",
    NOT: "cond",
    IFS: "(cond then)*",
    ISBLANK: "any",
    ISNUMBER: "any",
    ISTEXT: "any",
    TRIM: W,
    UPPER: W,
    LOWER: W,
    PROPER: W,
    SUBSTITUTE: "words old new nthone?",
    FIND: "piece words start?",
    VALUE: W,
    TEXTJOIN: "sep skip words*",
    YEAR: "date",
    MONTH: "date",
    DAY: "date",
    WEEKDAY: "date week?",
    DAYS: "last first",
    DATEDIF: "first last unit",
    EDATE: "date months",
    EOMONTH: "date months",
    SUMIFS: IFS,
    COUNTIFS: "(look test)*",
    AVERAGEIFS: IFS,
    RANK: "fig among order?",
    MAXIFS: IFS,
    MINIFS: IFS,
    SUMPRODUCT: "cols*",
    SUBTOTAL: "kind figs*",
    LARGE: "figs place",
    SMALL: "figs place",
    PERCENTILE: "figs share",
    QUARTILE: "figs quarter",
    MODE: "figs*",
    STDEV: "figs*",
    "STDEV.S": "figs*",
    STDEVP: "figs*",
    "STDEV.P": "figs*",
    VAR: "figs*",
    "VAR.S": "figs*",
    VARP: "figs*",
    "VAR.P": "figs*",
    GEOMEAN: "figs*",
    IFNA: "try inst",
    SWITCH: "value (is show)* rest?",
    CHOOSE: "num choice*",
    XOR: "cond*",
    ISERROR: "any",
    ISNA: "any",
    ISEVEN: ONE,
    ISODD: ONE,
    NA: "",
    HLOOKUP: "key tableh nthrow near?",
    LOOKUP: "key where bring?",
    ROW: "any?",
    COLUMN: "any?",
    ROWS: "cells",
    COLUMNS: "cells",
    CEILING: "fig mult",
    FLOOR: "fig mult",
    MROUND: "fig mult",
    TRUNC: "fig dec?",
    SIGN: ONE,
    EVEN: ONE,
    ODD: ONE,
    EXP: ONE,
    LN: ONE,
    LOG10: ONE,
    LOG: "fig base?",
    PI: "",
    SEARCH: "piece words start?",
    REPLACE: "words from many new",
    EXACT: "words words",
    REPT: "words times",
    CHAR: "code",
    CODE: W,
    CLEAN: W,
    TEXTBEFORE: "words sign which? caps? ends? inst?",
    TEXTAFTER: "words sign which? caps? ends? inst?",
    NUMBERVALUE: "words point? thou?",
    NOW: "",
    TIME: "hour min sec",
    HOUR: "clock",
    MINUTE: "clock",
    SECOND: "clock",
    WEEKNUM: "date week?",
    ISOWEEKNUM: "date",
    WORKDAY: "date wdays hol?",
    NETWORKDAYS: "first last hol?",
    PMT: "rate pays loan left? when?",
    PV: "rate pays pay left? when?",
    FV: "rate pays pay loan? when?",
    NPER: "rate pay loan left? when?",
    RATE: "pays pay loan left? when? guess?",
    NPV: "rate flows*",
    IRR: "flows guess?",
    XMATCH: "key where way? side?",
    OFFSET: "base down across tall? wide?",
    INDIRECT: "addr letters?",
    ADDRESS: "rowno colno held? letters? tab?",
    AREAS: "cells",
    FORMULATEXT: "any",
    HYPERLINK: "link name?",
    AVERAGEA: "cells*",
    MAXA: "cells*",
    MINA: "cells*",
    STDEVA: "cells*",
    VARA: "cells*",
    "MODE.SNGL": "figs*",
    "RANK.EQ": "fig among order?",
    "RANK.AVG": "fig among order?",
    "PERCENTILE.INC": "figs share",
    "PERCENTILE.EXC": "figs share",
    "QUARTILE.INC": "figs quarter",
    "QUARTILE.EXC": "figs quarter",
    PERCENTRANK: "figs fig digits?",
    "PERCENTRANK.INC": "figs fig digits?",
    "PERCENTRANK.EXC": "figs fig digits?",
    CORREL: "cola colb",
    PEARSON: "cola colb",
    RSQ: "toldy fromx",
    SLOPE: "toldy fromx",
    INTERCEPT: "toldy fromx",
    STEYX: "toldy fromx",
    FORECAST: "newx toldy fromx",
    "FORECAST.LINEAR": "newx toldy fromx",
    "COVARIANCE.P": "cola colb",
    "COVARIANCE.S": "cola colb",
    COVAR: "cola colb",
    TRIMMEAN: "figs trim",
    HARMEAN: "figs*",
    AVEDEV: "figs*",
    DEVSQ: "figs*",
    SKEW: "figs*",
    KURT: "figs*",
    STANDARDIZE: "fig mean spread",
    "NORM.DIST": "fig mean spread sumup",
    NORMDIST: "fig mean spread sumup",
    "NORM.INV": "chance mean spread",
    NORMINV: "chance mean spread",
    "NORM.S.DIST": "zed sumup",
    NORMSDIST: "zed",
    "NORM.S.INV": "chance",
    NORMSINV: "chance",
    "CONFIDENCE.NORM": "doubt spread sample",
    CONFIDENCE: "doubt spread sample",
    "BINOM.DIST": "hits tries luck sumup",
    BINOMDIST: "hits tries luck sumup",
    "POISSON.DIST": "hits usual sumup",
    POISSON: "hits usual sumup",
    DATEVALUE: "words",
    TIMEVALUE: "words",
    DAYS360: "first last europe?",
    YEARFRAC: "first last basis?",
    "NETWORKDAYS.INTL": "first last freedays? hol?",
    "WORKDAY.INTL": "date wdays freedays? hol?",
    IPMT: "rate whichpay pays loan left? when?",
    PPMT: "rate whichpay pays loan left? when?",
    CUMIPMT: "rate pays loan frompay topay when",
    CUMPRINC: "rate pays loan frompay topay when",
    SLN: "cost worth life",
    SYD: "cost worth life period",
    DB: "cost worth life period firstm?",
    DDB: "cost worth life period pace?",
    VDB: "cost worth life begin end pace? hold?",
    EFFECT: "yearly often",
    NOMINAL: "yearly often",
    XNPV: "yearly flows ondays",
    XIRR: "flows ondays guess?",
    MIRR: "flows lent again",
    RRI: "spans fromamt toamt",
    PDURATION: "rate fromamt toamt",
    FVSCHEDULE: "fromamt rates",
    DOLLARDE: "fig piecesof",
    DOLLARFR: "fig piecesof",
    RAND: "",
    RANDBETWEEN: "lowest highest",
    SUMSQ: "figs*",
    SUMXMY2: "cola colb",
    SUMX2MY2: "cola colb",
    SUMX2PY2: "cola colb",
    SERIESSUM: "fig firstpow steppow factors",
    QUOTIENT: "fig by",
    GCD: "figs*",
    LCM: "figs*",
    FACT: "fig",
    COMBIN: "outof chosen",
    COMBINA: "outof chosen",
    PERMUT: "outof chosen",
    AGGREGATE: "kindall passby figs*",
    "CEILING.MATH": "fig mult? otherway?",
    "FLOOR.MATH": "fig mult? otherway?",
    ROMAN: "fig short?",
    ARABIC: "words",
    BASE: "fig howmany atleast?",
    DECIMAL: "words howmany",
    CONVERT: "fig unitfrom unitto",
    SIN: "angle",
    COS: "angle",
    TAN: "angle",
    ASIN: "ratio",
    ACOS: "ratio",
    ATAN: "fig",
    ATAN2: "acrossx upy",
    SINH: "fig",
    COSH: "fig",
    TANH: "fig",
    RADIANS: "fig",
    DEGREES: "angle",
    SQRTPI: "fig",
    CONCATENATE: "words*",
    FIXED: "fig dec? nosep?",
    DOLLAR: "fig dec?",
    T: "any",
    N: "any",
    UNICHAR: "anycode",
    UNICODE: "words",
    VALUETOTEXT: "any quotes?",
    ARRAYTOTEXT: "cells quotes?",
    REGEXTEST: "words shape caps?",
    REGEXEXTRACT: "words shape whichparts? caps?",
    REGEXREPLACE: "words shape new nthor? caps?",
    ENCODEURL: "words",
    TRUE: "",
    FALSE: "",
    ISERR: "any",
    ISLOGICAL: "any",
    ISNONTEXT: "any",
    ISFORMULA: "any",
    ISREF: "any",
    TYPE: "any",
    "ERROR.TYPE": "any",
    SHEET: "whichtab?",
    SHEETS: "any?",
    CELL: "about any?",
    DSUM: "list incol asks",
    DCOUNT: "list incol asks",
    DCOUNTA: "list incol asks",
    DAVERAGE: "list incol asks",
    DMAX: "list incol asks",
    DMIN: "list incol asks",
    DGET: "list incol asks",
    FILTER: "rowslist keep none?",
    SORT: "rowslist bycol? updown? sideways?",
    SORTBY: "rowslist (orderby updown?)*",
    UNIQUE: "rowslist sideways? single?",
    SEQUENCE: "high colsmany? firstno? step?",
    TRANSPOSE: "rowslist",
    TAKE: "rowslist endrows endcols?",
    DROP: "rowslist endrows endcols?",
    CHOOSECOLS: "rowslist whichno*",
    CHOOSEROWS: "rowslist whichno*",
    VSTACK: "rowslist*",
    HSTACK: "rowslist*",
    TOCOL: "cells leave? bycols?",
    TOROW: "cells leave? bycols?",
    WRAPROWS: "line fold fill?",
    WRAPCOLS: "line fold fill?",
    EXPAND: "rowslist newrows newcols? fill?",
    TEXTSPLIT: "words sign signdown? skip? caps? fill?",
    RANDARRAY: "high? colsmany? lowest? highest? wholefig?",
    FREQUENCY: "figs limits",
    "MODE.MULT": "figs*",
    MMULT: "figs figs",
    TREND: "knowny knownx? newfigs? freebase?",
    GROWTH: "knowny knownx? newfigs? freebase?",
    LINEST: "knowny knownx? freebase? facts?",
    LET: "(own stands)* work",
    LAMBDA: "own* work",
    MAP: "rowslist* fun",
    REDUCE: "seed rowslist fun",
    SCAN: "seed rowslist fun",
    BYROW: "rowslist fun",
    BYCOL: "rowslist fun",
    MAKEARRAY: "high colsmany fun",
    ISOMITTED: "own",
    GROUPBY: "groups values fun heads? totals? sorted? keep? tabled?",
    PIVOTBY: "groups acrossby values fun heads? totals? sorted? totals? sorted? keep? against?",
    PERCENTOF: "figs allfigs"
  };
  var HOW_MEND = {
    qfew: ["Fill in what is missing between the brackets.", "Compl\xE9tez ce qui manque entre les parenth\xE8ses.", "Complete lo que falta entre los par\xE9ntesis."],
    qmany: ["Take out what is too much between the brackets.", "Retirez ce qui est en trop entre les parenth\xE8ses.", "Quite lo que sobra entre los par\xE9ntesis."],
    qrow: ["Ask for a smaller number, or choose more cells.", "Demandez un nombre plus petit, ou choisissez plus de cellules.", "Pida un n\xFAmero menor, o elija m\xE1s celdas."],
    qcol: ["Ask for a smaller number, or choose more cells.", "Demandez un nombre plus petit, ou choisissez plus de cellules.", "Pida un n\xFAmero menor, o elija m\xE1s celdas."],
    qwild3: ["Look at the spelling, or write 2 as its third part.", "V\xE9rifiez l\u2019orthographe, ou \xE9crivez 2 en troisi\xE8me partie.", "Revise la ortograf\xEDa, o escriba 2 como tercera parte."],
    qpat: ["Write it with plain signs: [0-9] for a digit, [A-Z] for a capital, + for one or more.", "\xC9crivez-le avec des signes simples : [0-9] pour un chiffre, [A-Z] pour une majuscule, + pour un ou plusieurs.", "Escr\xEDbalo con signos sencillos: [0-9] para una cifra, [A-Z] para una may\xFAscula, + para uno o m\xE1s."],
    qpatread: ["Look for a bracket that is not closed, or put \\ before a sign that stands for itself.", "Cherchez une parenth\xE8se non ferm\xE9e, ou mettez \\ devant un signe qui vaut pour lui-m\xEAme.", "Busque un par\xE9ntesis sin cerrar, o ponga \\ delante de un signo que vale por s\xED mismo."],
    qpatlong: ["Make it shorter, or do it in two steps.", "Raccourcissez-le, ou proc\xE9dez en deux \xE9tapes.", "Ac\xF3rtelo, o h\xE1galo en dos pasos."],
    qcells: ["Choose one cell, or put a function round them, such as SUM.", "Choisissez une cellule, ou mettez une fonction autour, comme SUM.", "Elija una celda, o ponga una funci\xF3n alrededor, como SUM."],
    form: ["Write words in quotes, a figure as #,##0.00 and a date as dd/mm/yyyy.", "Mettez les mots entre guillemets, un chiffre comme #,##0.00 et une date comme dd/mm/yyyy.", "Ponga las palabras entre comillas, una cifra como #,##0.00 y una fecha como dd/mm/yyyy."],
    "#REF!": ["Choose that part of the formula again.", "Choisissez \xE0 nouveau cette partie de la formule.", "Elija de nuevo esa parte de la f\xF3rmula."],
    "#DIV/0!": ["Look at the cell it divides by: it is empty or holds 0.", "Regardez la cellule par laquelle elle divise : elle est vide ou contient 0.", "Mire la celda entre la que divide: est\xE1 vac\xEDa o contiene 0."],
    "#NAME?": ['Look at the spelling, and put words in quotes: "North".', 'V\xE9rifiez l\u2019orthographe, et mettez les mots entre guillemets : "Nord".', 'Revise la ortograf\xEDa y ponga las palabras entre comillas: "Norte".'],
    "#VALUE!": ["Choose a column of figures, or correct the cell that holds words.", "Choisissez une colonne de chiffres, ou corrigez la cellule qui contient des mots.", "Elija una columna de cifras, o corrija la celda que contiene palabras."],
    "#N/A": ["Look at the spelling: both places must write it the same way.", "V\xE9rifiez l\u2019orthographe : les deux endroits doivent l\u2019\xE9crire de la m\xEAme fa\xE7on.", "Revise la ortograf\xEDa: los dos sitios deben escribirlo igual."],
    "#NUM!": ["Look at the figures it is given: one may be far too large, or below zero where it cannot be.", "Regardez les chiffres donn\xE9s : l\u2019un est peut-\xEAtre bien trop grand, ou sous z\xE9ro l\xE0 o\xF9 c\u2019est impossible.", "Mire las cifras que recibe: una puede ser demasiado grande, o estar bajo cero donde no puede."],
    "#CYCLE!": ["Choose a cell the formula does not read, in an empty column.", "Choisissez une cellule que la formule ne lit pas, dans une colonne vide.", "Elija una celda que la f\xF3rmula no lea, en una columna vac\xEDa."],
    "#ERROR!": ["Look for a bracket that is not closed, or a comma that is missing.", "Cherchez une parenth\xE8se non ferm\xE9e, ou une virgule qui manque.", "Busque un par\xE9ntesis sin cerrar, o una coma que falta."],
    qcell: ["Empty that cell, or move the formula to a free place.", "Videz cette cellule, ou placez la formule \xE0 un endroit libre.", "Vac\xEDe esa celda, o lleve la f\xF3rmula a un lugar libre."],
    qmerge: ["Split the merged cell, or move the formula to a free place.", "S\xE9parez la cellule fusionn\xE9e, ou placez la formule \xE0 un endroit libre.", "Separe la celda combinada, o lleve la f\xF3rmula a un lugar libre."],
    qlies: ["Move one of the two formulas to a free place.", "Placez l\u2019une des deux formules \xE0 un endroit libre.", "Lleve una de las dos f\xF3rmulas a un lugar libre."],
    qfoot: ["Add rows over the Total row, or move the formula.", "Ajoutez des lignes au-dessus de la ligne Total, ou d\xE9placez la formule.", "A\xF1ada filas sobre la fila Total, o mueva la f\xF3rmula."],
    qroom: ["Add the rows or columns that are missing, or move the formula.", "Ajoutez les lignes ou colonnes qui manquent, ou d\xE9placez la formule.", "A\xF1ada las filas o columnas que faltan, o mueva la f\xF3rmula."],
    qnorow: ["Look at the test, or say what to show when nothing is left.", "V\xE9rifiez le test, ou dites quoi afficher quand il ne reste rien.", "Revise la condici\xF3n, o diga qu\xE9 mostrar cuando no queda nada."],
    qbefore: ["Open its cell and press Enter.", "Ouvrez sa cellule et appuyez sur Entr\xE9e.", "Abra su celda y pulse Intro."],
    qname: ["Choose a word of your own, such as total.", "Choisissez un mot \xE0 vous, comme total.", "Elija una palabra suya, como total."],
    qlambda: ["Put its parts in brackets after it, or give it to MAP.", "Mettez ses parties entre parenth\xE8ses apr\xE8s elle, ou donnez-la \xE0 MAP.", "Ponga sus partes entre par\xE9ntesis despu\xE9s, o d\xE9sela a MAP."],
    qhash: ["Name the cell that holds the formula.", "Nommez la cellule qui contient la formule.", "Nombre la celda que contiene la f\xF3rmula."],
    qsides: ["Choose both from the same row to the same row.", "Choisissez les deux de la m\xEAme ligne \xE0 la m\xEAme ligne.", "Elija ambas de la misma fila a la misma fila."],
    "#SPILL!": ["Empty the cells it needs, or move it to a free place.", "Videz les cellules dont elle a besoin, ou placez-la \xE0 un endroit libre.", "Vac\xEDe las celdas que necesita, o ll\xE9vela a un lugar libre."],
    "#CALC!": ["Look at what it is given: nothing is left to show.", "V\xE9rifiez ce qu\u2019elle re\xE7oit : il ne reste rien \xE0 afficher.", "Mire lo que recibe: no queda nada que mostrar."]
  };
  var HOW_KIND = {
    ask: ["Choose what is still open in the sentence, or press its column in the sheet.", "Choisissez ce qui est encore ouvert dans la phrase, ou cliquez sur sa colonne dans la feuille.", "Elija lo que a\xFAn est\xE1 abierto en la frase, o pulse su columna en la hoja."],
    word1: ["1 row holds words, not figures: it is left out.", "1 ligne contient des mots, pas des chiffres : elle est laiss\xE9e de c\xF4t\xE9.", "1 fila tiene palabras, no cifras: se deja fuera."],
    words: ["{n} rows hold words, not figures: they are left out.", "{n} lignes contiennent des mots, pas des chiffres : elles sont laiss\xE9es de c\xF4t\xE9.", "{n} filas tienen palabras, no cifras: se dejan fuera."],
    row1: ["1 row holds words, not figures: it gets no answer.", "1 ligne contient des mots, pas des chiffres : elle n\u2019a pas de r\xE9ponse.", "1 fila tiene palabras, no cifras: no recibe respuesta."],
    rows: ["{n} rows hold words, not figures: they get no answer.", "{n} lignes contiennent des mots, pas des chiffres : elles n\u2019ont pas de r\xE9ponse.", "{n} filas tienen palabras, no cifras: no reciben respuesta."],
    nofig: ["This column holds words, not figures. Choose a column of figures.", "Cette colonne contient des mots, pas des chiffres. Choisissez une colonne de chiffres.", "Esta columna tiene palabras, no cifras. Elija una columna de cifras."],
    norow: ["No row matches, so there is nothing to work with. Choose the value again from its list.", "Aucune ligne ne correspond : il n\u2019y a rien \xE0 calculer. Choisissez \xE0 nouveau la valeur dans sa liste.", "Ninguna fila coincide, as\xED que no hay nada que calcular. Elija otra vez el valor de su lista."],
    lost: ["For those not found, look at the spelling: both lists must write it the same way.", "Pour celles non trouv\xE9es, v\xE9rifiez l\u2019orthographe : les deux listes doivent l\u2019\xE9crire de la m\xEAme fa\xE7on.", "Para las no encontradas, revise la ortograf\xEDa: las dos listas deben escribirlo igual."],
    here: ["{at} holds something: it is replaced. To keep it, press an empty cell in the sheet first.", "{at} contient quelque chose : ce sera remplac\xE9. Pour le garder, cliquez d\u2019abord sur une cellule vide.", "{at} contiene algo: se reemplaza. Para conservarlo, pulse antes una celda vac\xEDa de la hoja."]
  };
  var HOW_ASKS = {
    FILTER: "filter only keep matching filtrer garder correspondent filtrar quedarse",
    SORT: "sort order trier tri classer ordenar orden",
    SORTBY: "sort order trier tri classer ordenar orden",
    UNIQUE: "unique distinct duplicates different doublons distincts sans duplicados distintos repetidos",
    SEQUENCE: "series numbered suite serie numerar",
    TRANSPOSE: "transpose turn swap retourner pivoter girar trasponer",
    GROUPBY: "group subtotal pivot grouper regrouper agrupar",
    PIVOTBY: "pivot crosstab croise dynamique dinamica cruzada",
    TAKE: "first last top premieres dernieres primeras ultimas",
    DROP: "skip without sauter omitir",
    VSTACK: "stack append empiler apilar",
    HSTACK: "stack accoler juntar",
    LET: "variable nommer nombrar",
    LAMBDA: "custom own propre propia",
    RANDARRAY: "random chance hasard aleatoire azar aleatorio"
  };
  var HOW_MORE = [
    ["Formulas", "Formules", "F\xF3rmulas"],
    ["All formulas", "Toutes les formules", "Todas las f\xF3rmulas"],
    ["Back to the other cards", "Retour aux autres cartes", "Volver a las otras tarjetas"],
    ["How it works", "Comment \xE7a marche", "C\xF3mo funciona"],
    ["With your own numbers", "Avec vos propres chiffres", "Con sus propios n\xFAmeros"],
    ["Good to know:", "Bon \xE0 savoir :", "Conviene saber:"],
    ["What do you want to work out?", "Que voulez-vous calculer ?", "\xBFQu\xE9 quiere calcular?"],
    ["Say it in your words: total, how many, find", "Dites-le avec vos mots : total, combien, trouver", "D\xEDgalo con sus palabras: total, cu\xE1ntos, buscar"],
    ["Nothing by that word yet. Try \u201Ctotal\u201D, \u201Chow many\u201D or \u201Cfind\u201D.", "Rien pour ce mot. Essayez \xAB total \xBB, \xAB combien \xBB ou \xAB trouver \xBB.", "Nada con esa palabra. Pruebe \xABtotal\xBB, \xABcu\xE1ntos\xBB o \xABbuscar\xBB."],
    ["the answer", "la r\xE9ponse", "la respuesta"],
    ["for this row", "pour cette ligne", "para esta fila"],
    ["for this row; every row is shown in the sheet", "pour cette ligne ; chaque ligne est montr\xE9e dans la feuille", "para esta fila; todas se ven en la hoja"],
    ["for the first row; every row is shown in the sheet", "pour la premi\xE8re ligne ; chaque ligne est montr\xE9e dans la feuille", "para la primera fila; todas se ven en la hoja"],
    ["Written as", "S\u2019\xE9crit", "Se escribe"],
    ["Put it in", "La mettre dans", "Ponerla en"],
    ["Only in", "Seulement dans", "Solo en"],
    ["Fill the whole column", "Remplir toute la colonne", "Rellenar toda la columna"],
    ["Start again", "Recommencer", "Empezar de nuevo"],
    ["An example", "Un exemple", "Un ejemplo"],
    ["You may leave this out.", "Vous pouvez l\u2019omettre.", "Puede omitirlo."],
    ["You may give several.", "Vous pouvez en donner plusieurs.", "Puede dar varios."],
    ["This cell holds a formula written by hand. Change it in the bar over the sheet, or start again with what you want to work out.", "Cette cellule contient une formule \xE9crite \xE0 la main. Modifiez-la dans la barre au-dessus de la feuille, ou recommencez avec ce que vous voulez calculer.", "Esta celda contiene una f\xF3rmula escrita a mano. C\xE1mbiela en la barra sobre la hoja, o empiece de nuevo con lo que quiere calcular."],
    ["This formula uses:", "Cette formule utilise :", "Esta f\xF3rmula usa:"],
    ["yes", "oui", "s\xED"],
    ["no", "non", "no"],
    ["this list", "cette liste", "esta lista"],
    ["Press a part to fill it in: its cells can be pressed in the sheet.", "Appuyez sur une partie pour la remplir : ses cellules se choisissent dans la feuille.", "Pulse una parte para rellenarla: sus celdas se pueden pulsar en la hoja."],
    ["Multiply", "Produit", "Multiplicar"],
    ["Multiply, add, subtract or divide", "Multiplier, ajouter, soustraire ou diviser", "Multiplicar, sumar, restar o dividir"],
    ["Works out", "Calcule", "Calcula"],
    ["times", "fois", "por"],
    ["plus", "plus", "m\xE1s"],
    ["minus", "moins", "menos"],
    ["divided by", "divis\xE9 par", "dividido por"],
    ["The second figure", "Le second chiffre", "La segunda cifra"],
    ["The first figure", "Le premier chiffre", "La primera cifra"],
    ["What to do", "Que faire", "Qu\xE9 hacer"],
    ["This is the row of the headings: fill the whole column, or press a cell under it.", "C\u2019est la ligne des en-t\xEAtes : remplissez toute la colonne, ou cliquez sur une cellule en dessous.", "Es la fila de los encabezados: rellene toda la columna, o pulse una celda debajo."],
    ["What stands in this column now is replaced when you fill it.", "Ce qui se trouve dans cette colonne est remplac\xE9 quand vous la remplissez.", "Lo que hay en esta columna se reemplaza al rellenarla."],
    ["Or type how many", "Ou saisissez combien", "O escriba cu\xE1ntas"],
    ["Rounded", "Arrondi", "Redondeado"],
    ["Days", "Jours", "D\xEDas"]
  ];

  // apps/bridge/src/carried/fhow-sentences-parts-remedies.ts
  var names = {
    cutFhowSentencesPartsRemedies: { HOW_GROUPS: HOW_GROUPS, HOW_KINDS: HOW_KINDS, HOW_CARDS: HOW_CARDS, HOW_TAKES: HOW_TAKES, HOW_PARTS: HOW_PARTS, HOW_MEND: HOW_MEND, HOW_KIND: HOW_KIND, HOW_ASKS: HOW_ASKS, HOW_MORE: HOW_MORE, howFormulasWork: howFormulasWork }
  };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/fhow-sentences-parts-remedies.ts", "carried": ["cutFhowSentencesPartsRemedies"], "dropped": [], "where": [] });
})();
