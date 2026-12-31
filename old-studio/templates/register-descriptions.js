// Made by tools/bridge.mjs from apps/bridge/src/carried/register-descriptions.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-switchboard/src/register-table.json
  var register_table_default = {
    core: {
      groups: [
        { id: "rail", words: { en: "Add to the page (the bottom rail)", fr: "Ajouter \xE0 la page (la barre du bas)", es: "A\xF1adir a la p\xE1gina (la barra inferior)" } },
        { id: "move", words: { en: "Make it move and react", fr: "Faire bouger et r\xE9agir", es: "Dar movimiento y reacci\xF3n" } },
        { id: "look", words: { en: "Look and words", fr: "Aspect et mots", es: "Aspecto y palabras" } },
        { id: "data", words: { en: "Bring data in", fr: "Faire entrer des donn\xE9es", es: "Traer datos" } },
        { id: "keep", words: { en: "Keep and tidy", fr: "Conserver et ranger", es: "Guardar y ordenar" } }
      ],
      rows: [
        { id: "text", group: "rail", icon: ["M5 7V5h14v2", "M12 5v14", "M9 19h6"], words: { en: { name: "Text", line: "Headings, paragraphs and lists" }, fr: { name: "Texte", line: "Titres, paragraphes et listes" }, es: { name: "Texto", line: "T\xEDtulos, p\xE1rrafos y listas" } }, caps: ["block:text", "form:text", "deck:footer", "deck:dfind"], tool: "text", rail: 1, at: ["slide", "theme", "end", "dash"], slides: "on", dashboards: "on" },
        { id: "shape", group: "rail", icon: ["M8 3l4.5 7.5h-9z", "M14 13.5h6.5V20H14z", "M7 13.5a3.25 3.25 0 1 0 0 6.5a3.25 3.25 0 1 0 0-6.5z"], words: { en: { name: "Shapes", line: "Every shape, line and connector, with depth and symbols" }, fr: { name: "Formes", line: "Chaque forme, ligne et connecteur, avec relief et symboles" }, es: { name: "Formas", line: "Cada forma, l\xEDnea y conector, con relieve y s\xEDmbolos" } }, caps: ["block:shape", "deck:shapes", "deck:shapefind", "deck:grow", "deck:shapedials", "deck:shapelooks", "deck:shapesown", "deck:shapesdepth", "deck:shapefigure", "deck:shapefit", "deck:shapetail", "dash:shapetile", "dash:connector", "dash:shapeown", "dash:zone", "dash:fileshape"], tool: "shape", rail: 2, at: ["slide", "theme", "end", "dash"], slides: "on", dashboards: "on" },
        { id: "table", group: "rail", icon: ["M3.5 4.5h17v15h-17z", "M3.5 9.5h17", "M3.5 14.5h17", "M9.17 4.5v15", "M14.83 4.5v15"], words: { en: { name: "Table", line: "Your own table or a table of figures" }, fr: { name: "Tableau", line: "Votre propre tableau ou un tableau de chiffres" }, es: { name: "Tabla", line: "Su propia tabla o una tabla de cifras" } }, caps: ["block:table", "form:table", "form:pivot"], tool: "table", rail: 3, at: ["slide", "theme", "dash", "data"], slides: "on", dashboards: "on", data: "on" },
        { id: "chart", group: "rail", icon: ["M4 3.5V20h16.5", "M8.5 16.5V12", "M13 16.5V7.5", "M17.5 16.5V10"], words: { en: { name: "Chart", line: "Any chart from your data, the big figure first" }, fr: { name: "Graphique", line: "Tout graphique de vos donn\xE9es, le grand chiffre d\u2019abord" }, es: { name: "Gr\xE1fico", line: "Cualquier gr\xE1fico de sus datos, la cifra grande primero" } }, caps: ["block:chart", "form:*", "dash:whatif", "dash:fileplay", "dash:copyto", "dash:stdhead", "dash:chartmany", "deck:chartmany", "dash:chartinto", "deck:chartinto", "dash:asdata", "deck:asdata", "deck:filecharts"], tool: "chart", rail: 4, at: ["slide", "theme", "dash"], slides: "on", dashboards: "on" },
        { id: "blk", group: "rail", icon: ["M3.25 8h8", "M3.25 13.5h13", "M3.25 19h6", "M17.75 5l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9z"], words: { en: { name: "Living blocks", line: "Blocks that move with the data" }, fr: { name: "Blocs vivants", line: "Des blocs qui bougent avec les donn\xE9es" }, es: { name: "Bloques vivos", line: "Bloques que se mueven con los datos" } }, caps: ["block:blk", "living:*", "option:*", "phrase:box", "dash:blocks", "dash:blockspeed"], tool: "blk", rail: 5, at: ["slide", "dash"], slides: "on", dashboards: "on" },
        { id: "steps", group: "rail", icon: ["M5 9.7a2.3 2.3 0 1 0 0 4.6a2.3 2.3 0 1 0 0-4.6z", "M12 9.7a2.3 2.3 0 1 0 0 4.6a2.3 2.3 0 1 0 0-4.6z", "M19 9.7a2.3 2.3 0 1 0 0 4.6a2.3 2.3 0 1 0 0-4.6z", "M7.3 12h2.4", "M14.3 12h2.4"], words: { en: { name: "Steps", line: "A strip of steps, its timeline, how things come in" }, fr: { name: "\xC9tapes", line: "Une bande d\u2019\xE9tapes, sa chronologie, les entr\xE9es" }, es: { name: "Pasos", line: "Una tira de pasos, su cronolog\xEDa, las entradas" } }, caps: ["block:steps", "enter:*", "follow:*", "out:*", "pace:*", "deck:steps", "deck:appears", "deck:timeline", "deck:point", "dash:stepplay", "dash:timeline", "dash:play", "deck:play"], tool: "steps", rail: 6, at: ["slide", "theme", "dash"], slides: "on", dashboards: "on" },
        { id: "ctl", group: "rail", icon: ["M3 12h3.5", "M11.5 12H21", "M9 9.5a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0-5z"], words: { en: { name: "Controllers", line: "Slider, dial, play bar, chips, switch, stepper, range, dropdown, list, pad, knob" }, fr: { name: "Contr\xF4leurs", line: "Curseur, cadran, barre de lecture, pastilles, bascule, pas \xE0 pas, plage, liste d\xE9roulante, liste, pav\xE9, bouton \xE0 crans" }, es: { name: "Controladores", line: "Deslizador, dial, barra de reproducci\xF3n, fichas, conmutador, paso a paso, rango, desplegable, lista, panel, perilla" } }, caps: ["block:ctl", "controller:*", "deck:controllers", "deck:stands", "deck:drives", "dash:cockpit", "dash:ctltabs"], tool: "ctl", rail: 7, at: ["slide", "dash"], slides: "on", dashboards: "on" },
        { id: "pic", group: "rail", icon: ["M3.5 5h17v14h-17z", "M3.5 16.5l5-5 4 4 2.5-2.5 5.5 5.5", "M16.5 8.5a1.5 1.5 0 1 1-3 0a1.5 1.5 0 1 1 3 0z"], words: { en: { name: "Picture", line: "A picture from your files" }, fr: { name: "Image", line: "Une image de vos fichiers" }, es: { name: "Imagen", line: "Una imagen de sus archivos" } }, caps: ["block:pic"], tool: "pic", rail: 8, at: ["slide", "theme", "end", "dash"], slides: "on", dashboards: "on" },
        { id: "icon", group: "rail", icon: ["M12 3.75l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 17.35 6.6 20.25l1.2-6L3.3 10.05l6.1-.7z"], words: { en: { name: "Icons", line: "The icon library" }, fr: { name: "Ic\xF4nes", line: "La biblioth\xE8que d\u2019ic\xF4nes" }, es: { name: "Iconos", line: "La biblioteca de iconos" } }, caps: ["block:icon", "dash:icontile"], tool: "icon", rail: 9, at: ["slide", "theme", "end", "dash"], slides: "on", dashboards: "on" },
        { id: "logo", group: "rail", icon: ["M9.5 11.1V7.9a2.5 2.5 0 1 1 5 0V11.1", "M5 11.1h14v4H5z", "M7 18.6h10"], words: { en: { name: "Logo", line: "A box for the theme\u2019s logo, or a logo of the slide\u2019s own" }, fr: { name: "Logo", line: "Une zone pour le logo du th\xE8me, ou un logo propre \xE0 la diapositive" }, es: { name: "Logotipo", line: "Un recuadro para el logotipo del tema, o uno propio de la diapositiva" } }, caps: ["block:logo"], tool: "logo", rail: 10, at: ["slide", "theme", "end"], slides: "on", dashboards: "none" },
        { id: "hand", group: "rail", icon: ["M18 11V6a2 2 0 0 0-4 0v5", "M14 10V4a2 2 0 0 0-4 0v6", "M10 10.5V6a2 2 0 0 0-4 0v8", "M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.9-6-2.3l-3.6-3.6a2 2 0 0 1 2.8-2.8L7 15"], words: { en: { name: "Hand", line: "Select and move only: a click chooses, a drag moves, nothing starts typing" }, fr: { name: "Main", line: "Choisir et d\xE9placer seulement : un clic choisit, un glisser d\xE9place, rien ne se met \xE0 \xE9crire" }, es: { name: "Mano", line: "Solo elegir y mover: un clic elige, arrastrar mueve, nada empieza a escribir" } }, caps: ["block:hand"], tool: "hand", rail: 11, at: ["slide", "theme", "end", "dash"], slides: "on", dashboards: "on" },
        { id: "readadd", group: "rail", icon: ["M12 5v14", "M5 12h14"], words: { en: { name: "Add from reading", line: "A pill at the foot of a page that opens the rail without Change" }, fr: { name: "Ajouter en lecture", line: "Une pastille au bas de la page qui ouvre la barre sans Modifier" }, es: { name: "A\xF1adir al leer", line: "Una p\xEDldora al pie de la p\xE1gina que abre la barra sin Cambiar" } }, caps: ["dash:railread", "deck:railread"], slides: "on", dashboards: "on", since: "2026-12-16" },
        { id: "motion", group: "move", icon: ["M4 12h9", "M4 7h6", "M4 17h6", "M14 8l5 4-5 4z"], words: { en: { name: "Motion", line: "Things follow a controller, the pointer or time" }, fr: { name: "Mouvement", line: "Les \xE9l\xE9ments suivent un contr\xF4leur, le pointeur ou le temps" }, es: { name: "Movimiento", line: "Las cosas siguen un controlador, el puntero o el tiempo" } }, caps: ["driver:*", "follower:*", "ease:*", "dash:tilemove", "dash:tilefollow", "dash:pulse"], slides: "on", dashboards: "on" },
        { id: "when", group: "move", icon: ["M13 2L4 14h7l-1 8 9-12h-7z"], words: { en: { name: "When \u2026 then", line: "A click or a figure sets off an action" }, fr: { name: "Quand \u2026 alors", line: "Un clic ou un chiffre d\xE9clenche une action" }, es: { name: "Cuando \u2026 entonces", line: "Un clic o una cifra desencadena una acci\xF3n" } }, caps: ["when:*", "then:*", "dash:tilerecipes", "dash:tileclick"], slides: "on", dashboards: "on" },
        { id: "spot", group: "move", icon: ["M12 5a7 7 0 1 0 0 14a7 7 0 1 0 0-14z", "M12 9.5a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0-5z"], words: { en: { name: "Spotlight step", line: "A step that lights up one part" }, fr: { name: "\xC9tape projecteur", line: "Une \xE9tape qui \xE9claire une partie" }, es: { name: "Paso con foco", line: "Un paso que ilumina una parte" } }, caps: ["out:spot", "dash:spotlight", "dash:spotstep"], slides: "on", dashboards: "on" },
        { id: "look", group: "look", icon: ["M12 4a8 8 0 1 0 0 16a8 8 0 1 0 0-16z", "M12 4a8 8 0 0 0 0 16z"], words: { en: { name: "Looks", line: "The same things arranged more than once" }, fr: { name: "Aspects", line: "Les m\xEAmes \xE9l\xE9ments dispos\xE9s plusieurs fois" }, es: { name: "Aspectos", line: "Las mismas cosas dispuestas m\xE1s de una vez" } }, caps: ["look:*", "then:look", "dash:looks", "dash:lookrow", "deck:lookrow"], slides: "on", dashboards: "on" },
        { id: "words", group: "look", icon: ["M5 6h14v9H9l-4 4z"], words: { en: { name: "In words", line: "A sentence that says what a thing does" }, fr: { name: "En mots", line: "Une phrase qui dit ce que fait un \xE9l\xE9ment" }, es: { name: "En palabras", line: "Una frase que dice lo que hace una cosa" } }, caps: ["idea:sentence", "dash:inwords"], slides: "on", dashboards: "on" },
        { id: "figin", group: "look", icon: ["M4 6h10", "M4 11h7", "M4 16h6", "M15 19v-5", "M18 19v-9", "M21 19v-7"], words: { en: { name: "Live figures", line: "A figure of any dashboard inside a sentence" }, fr: { name: "Chiffres vivants", line: "Un chiffre de n\u2019importe quel tableau de bord dans une phrase" }, es: { name: "Cifras vivas", line: "Una cifra de cualquier panel dentro de una frase" } }, caps: ["deck:figin", "dash:figin"], at: ["slide", "dash"], slides: "on", dashboards: "on", since: "2026-12-18" },
        { id: "notes", group: "look", icon: ["M4 5h12v8H9l-4 3z", "M17 14l3 5"], words: { en: { name: "Callouts", line: "A note pinned to a point of a chart" }, fr: { name: "Annotations", line: "Une note \xE9pingl\xE9e sur un point d\u2019un graphique" }, es: { name: "Anotaciones", line: "Una nota fijada en un punto de un gr\xE1fico" } }, caps: ["deck:notes", "dash:notes"], at: ["slide", "dash"], slides: "on", dashboards: "on", since: "2026-12-18" },
        { id: "lvs", group: "look", icon: ["M4 8h6", "M14 8h6", "M4 14h16", "M10 6v4", "M15 17l2 2 3-4"], words: { en: { name: "Living sentence", line: "A figure dragged, the rest worked out" }, fr: { name: "Phrase vivante", line: "Un chiffre gliss\xE9, le reste calcul\xE9" }, es: { name: "Frase viva", line: "Una cifra arrastrada, el resto calculado" } }, caps: ["deck:lvs", "dash:lvs"], at: ["slide", "dash"], slides: "on", dashboards: "on", since: "2026-12-18" },
        { id: "fcard", group: "look", icon: ["M9 20c2 0 2.5-1.5 3-4l1.5-8c.5-2.5 1-4 3-4", "M8 11h7"], words: { en: { name: "Build a formula", line: "A cell\u2019s formula made by clicks: what it should show, then its cells" }, fr: { name: "Construire une formule", line: "La formule d\u2019une cellule faite par des clics : ce qu\u2019elle doit montrer, puis ses cellules" }, es: { name: "Crear una f\xF3rmula", line: "La f\xF3rmula de una celda hecha con clics: qu\xE9 debe mostrar y luego sus celdas" } }, caps: ["deck:fcard", "dash:fcard"], slides: "on", dashboards: "on", data: "on", since: "2026-12-22" },
        { id: "quick", group: "look", icon: ["M3 9h18v6H3z", "M7 12h.01", "M11 12h.01", "M15 12h2"], words: { en: { name: "Quick bar", line: "A small bar for the chosen cells with what is used most" }, fr: { name: "Barre rapide", line: "Une petite barre pour les cellules choisies, avec le plus utilis\xE9" }, es: { name: "Barra r\xE1pida", line: "Una barra peque\xF1a para las celdas elegidas, con lo m\xE1s usado" } }, caps: [], slides: "later:TE4b", dashboards: "later:TE4b", data: "on", since: "2026-12-23" },
        { id: "tn", group: "look", icon: ["M4 5h16v14H4z", "M12 5v14", "M9 12h-3", "M15 12h3"], words: { en: { name: "Then and now", line: "A slider on a chart between two periods" }, fr: { name: "Avant et maintenant", line: "Un curseur sur un graphique entre deux p\xE9riodes" }, es: { name: "Antes y ahora", line: "Un deslizador en un gr\xE1fico entre dos periodos" } }, caps: ["deck:tn", "dash:tn"], at: ["slide", "dash"], slides: "on", dashboards: "on", since: "2026-12-18" },
        { id: "tplay", group: "look", icon: ["M4 19h16", "M7 15v-4", "M12 15V7", "M17 15v-6", "M15 3l4 2-4 2z"], words: { en: { name: "Play through time", line: "A monthly chart drawn month by month on Play" }, fr: { name: "Lire dans le temps", line: "Un graphique mensuel dessin\xE9 mois par mois sur Lire" }, es: { name: "Reproducir en el tiempo", line: "Un gr\xE1fico mensual dibujado mes a mes al reproducir" } }, caps: ["deck:tplay", "dash:tplay"], at: ["slide", "dash"], slides: "on", dashboards: "on", since: "2026-12-18" },
        { id: "mh", group: "move", icon: ["M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z", "M12 7v5l3 2"], words: { en: { name: "One handle of time", line: "One month for every chart while presenting" }, fr: { name: "Une poign\xE9e du temps", line: "Un seul mois pour tous les graphiques en pr\xE9sentation" }, es: { name: "Un control del tiempo", line: "Un solo mes para todos los gr\xE1ficos al presentar" } }, caps: ["deck:mh", "dash:mh"], slides: "on", dashboards: "on", since: "2026-12-18" },
        { id: "remote", group: "move", icon: ["M8 3h8v18H8z", "M12 7v2", "M10 13h4", "M10 16h4"], words: { en: { name: "The presenter's remote", line: "Pause, replay, step by month, jump" }, fr: { name: "La t\xE9l\xE9commande du pr\xE9sentateur", line: "Pause, rejouer, mois par mois, sauter" }, es: { name: "El mando del presentador", line: "Pausa, repetir, mes a mes, saltar" } }, caps: ["deck:remote", "dash:remote"], slides: "on", dashboards: "on", since: "2026-12-18" },
        { id: "depth", group: "look", icon: ["M5 9h10v10H5z", "M9 5h10v10", "M15 19l4-4", "M5 9l4-4"], words: { en: { name: "Depth and light", line: "A thing's height above the page, lit by the pointer" }, fr: { name: "Profondeur et lumi\xE8re", line: "La hauteur d\u2019un \xE9l\xE9ment au-dessus de la page, \xE9clair\xE9e par le pointeur" }, es: { name: "Profundidad y luz", line: "La altura de un elemento sobre la p\xE1gina, iluminada por el puntero" } }, caps: ["deck:depth", "dash:depth"], at: ["slide", "dash"], slides: "on", dashboards: "on", since: "2026-12-18" },
        { id: "matter", group: "look", icon: ["M4 6h7v7H4z", "M13 11h7v7h-7z", "M6.5 11l2.5-2.5", "M15 13.500l3 3"], words: { en: { name: "Material", line: "Glass, paper or neon on any thing" }, fr: { name: "Mati\xE8re", line: "Verre, papier ou n\xE9on sur tout \xE9l\xE9ment" }, es: { name: "Material", line: "Vidrio, papel o ne\xF3n en cualquier elemento" } }, caps: ["deck:matter", "dash:matter"], at: ["slide", "dash"], slides: "on", dashboards: "on", since: "2026-12-18" },
        { id: "weight", group: "look", icon: ["M4 20h16", "M7 17a2 2 0 1 0 0-4a2 2 0 1 0 0 4z", "M12 17a2 2 0 1 0 0-4a2 2 0 1 0 0 4z", "M9.500 12a2 2 0 1 0 0-4a2 2 0 1 0 0 4z", "M17 7a2 2 0 1 0 0-4a2 2 0 1 0 0 4z", "M17 9v3"], words: { en: { name: "Figures with weight", line: "A chart's figures as pieces that fall and pile up" }, fr: { name: "Des chiffres qui p\xE8sent", line: "Les chiffres d\u2019un graphique en pi\xE8ces qui tombent et s\u2019empilent" }, es: { name: "Cifras con peso", line: "Las cifras de un gr\xE1fico como piezas que caen y se apilan" } }, caps: ["deck:weight", "dash:weight"], at: ["slide", "dash"], slides: "on", dashboards: "on", since: "2026-12-18" },
        { id: "liquid", group: "look", icon: ["M6 4v14a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V4", "M6 12c2-1.500 4 1.500 6 0s4 1.500 6 0"], words: { en: { name: "Figures as liquid", line: "A chart's marks as tanks filled to the figure" }, fr: { name: "Des chiffres liquides", line: "Les marques d\u2019un graphique en r\xE9servoirs remplis jusqu\u2019au chiffre" }, es: { name: "Cifras l\xEDquidas", line: "Las marcas de un gr\xE1fico como dep\xF3sitos llenos hasta la cifra" } }, caps: ["deck:liquid", "dash:liquid"], at: ["slide", "dash"], slides: "on", dashboards: "on", since: "2026-12-18" },
        { id: "walk", group: "move", icon: ["M4 10h12v10H4z", "M7 7h12v10", "M10 4h10v10"], words: { en: { name: "Walk through the year", line: "A chart's periods standing in depth, flown through" }, fr: { name: "Traverser l\u2019ann\xE9e", line: "Les p\xE9riodes d\u2019un graphique en profondeur, que l\u2019on traverse" }, es: { name: "Recorrer el a\xF1o", line: "Los periodos de un gr\xE1fico en profundidad, que se recorren" } }, caps: ["deck:walk", "dash:walk"], at: ["slide", "dash"], slides: "on", dashboards: "on", since: "2026-12-18" },
        { id: "art", group: "look", icon: ["M12 4a8 8 0 1 0 8 8", "M12 8a4 4 0 1 0 4 4", "M16 4h4v4"], words: { en: { name: "Art made from the figures", line: "A chart drawn as art, for a cover or a backdrop" }, fr: { name: "De l\u2019art fait des chiffres", line: "Un graphique dessin\xE9 comme une \u0153uvre, pour une couverture ou un fond" }, es: { name: "Arte hecho con las cifras", line: "Un gr\xE1fico dibujado como arte, para una portada o un fondo" } }, caps: ["deck:art", "dash:art"], at: ["slide", "dash"], slides: "on", dashboards: "on", since: "2026-12-18" },
        { id: "mini", group: "look", icon: ["M3 20h18", "M5 20V9h5v11", "M12 20V5h6v15", "M7 12h1", "M14.500 8h1", "M14.500 12h1"], words: { en: { name: "A living miniature", line: "A chart drawn as a small town that moves with the figures" }, fr: { name: "Une miniature vivante", line: "Un graphique dessin\xE9 comme une petite ville qui vit avec les chiffres" }, es: { name: "Una miniatura viva", line: "Un gr\xE1fico dibujado como una peque\xF1a ciudad que se mueve con las cifras" } }, caps: ["deck:mini", "dash:mini"], at: ["slide", "dash"], slides: "on", dashboards: "on", since: "2026-12-18" },
        { id: "anywhere", group: "look", icon: ["M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z", "M3 12h18", "M12 3c3.500 3.500 3.500 14.500 0 18", "M12 3c-3.500 3.500-3.500 14.500 0 18"], words: { en: { name: "A tile that lives anywhere", line: "A chart's code to put it, alive, on any web page" }, fr: { name: "Une tuile qui vit partout", line: "Le code d\u2019un graphique pour le mettre, vivant, sur n\u2019importe quelle page web" }, es: { name: "Un mosaico que vive en cualquier parte", line: "El c\xF3digo de un gr\xE1fico para ponerlo, vivo, en cualquier p\xE1gina web" } }, caps: ["deck:anywhere", "dash:anywhere"], at: ["slide", "dash"], slides: "on", dashboards: "on", since: "2026-12-19" },
        { id: "chipf", group: "look", icon: ["M3 9h7.5v6H3z", "M13.5 9H21v6h-7.5z", "M6 4h12l-4 3"], words: { en: { name: "Filter chips", line: "Chips that filter a slide's charts together" }, fr: { name: "Pastilles de filtre", line: "Des pastilles qui filtrent ensemble les graphiques d\u2019une diapositive" }, es: { name: "P\xEDldoras de filtro", line: "P\xEDldoras que filtran juntos los gr\xE1ficos de una diapositiva" } }, caps: ["deck:chipf", "dash:chipf"], at: ["slide", "dash"], slides: "on", dashboards: "on", since: "2026-12-18" },
        { id: "stepvw", group: "move", icon: ["M4 6h16l-6 7v5l-4 2v-7z", "M18 16l3 3", "M21 16l-3 3"], words: { en: { name: "Steps that change the view", line: "Each step puts its filters or a saved view on the charts" }, fr: { name: "Des \xE9tapes qui changent la vue", line: "Chaque \xE9tape applique ses filtres ou une vue enregistr\xE9e aux graphiques" }, es: { name: "Pasos que cambian la vista", line: "Cada paso aplica sus filtros o una vista guardada a los gr\xE1ficos" } }, caps: ["deck:stepvw", "dash:stepvw"], at: ["slide", "dash"], slides: "on", dashboards: "on", since: "2026-12-18" },
        { id: "rec", group: "move", icon: ["M12 7a5 5 0 1 0 0 10a5 5 0 1 0 0-10z", "M12 10.5a1.5 1.5 0 1 0 0 3a1.5 1.5 0 1 0 0-3z"], words: { en: { name: "Record a walkthrough", line: "Your clicks become the steps, then play back" }, fr: { name: "Enregistrer une visite", line: "Vos clics deviennent les \xE9tapes, puis se rejouent" }, es: { name: "Grabar un recorrido", line: "Sus clics se convierten en los pasos y se reproducen" } }, caps: ["deck:rec", "dash:rec"], at: ["slide", "dash"], slides: "on", dashboards: "on", since: "2026-12-18" },
        { id: "shfollow", group: "look", icon: ["M12 3a4 4 0 1 0 0 8a4 4 0 1 0 0-8z", "M12 13a4 4 0 1 0 0 8a4 4 0 1 0 0-8z", "M18 7l3-3", "M21 4v3"], words: { en: { name: "A shape as a traffic light", line: "A shape's colour, size or turn follows a KPI" }, fr: { name: "Un feu tricolore vivant", line: "La couleur, la taille ou l\u2019angle suivent un KPI" }, es: { name: "Una forma como sem\xE1foro", line: "El color, el tama\xF1o o el giro de una forma siguen un KPI" } }, caps: ["deck:shapefollow", "dash:shapefollow"], at: ["slide", "dash"], slides: "on", dashboards: "on", since: "2026-12-18" },
        { id: "infog", group: "look", icon: ["M4 5h16v4H4z", "M4 13h10", "M4 17h16", "M17 11v8"], words: { en: { name: "Infographics", line: "A KPI strip, a progress bar, a timeline, a comparison pair" }, fr: { name: "Infographies", line: "Une bande de KPI, une barre de progression, une frise, une paire \xE0 comparer" }, es: { name: "Infograf\xEDas", line: "Una franja de KPI, una barra de progreso, una l\xEDnea de tiempo, un par para comparar" } }, caps: ["deck:infographic", "dash:infographic"], at: ["slide", "dash"], slides: "on", dashboards: "on", since: "2026-12-18" },
        { id: "ideas", group: "look", icon: ["M9 18h6", "M10 21h4", "M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"], words: { en: { name: "Ideas", line: "A marker that offers the three best ideas" }, fr: { name: "Id\xE9es", line: "Un rep\xE8re qui propose les trois meilleures id\xE9es" }, es: { name: "Ideas", line: "Una marca que ofrece las tres mejores ideas" } }, caps: ["idea:marker", "idea:list"], slides: "on", dashboards: "on" },
        { id: "sections", group: "look", icon: ["M4 5h16", "M4 10h7", "M4 15h16", "M4 20h7"], words: { en: { name: "Sections", line: "A presentation\u2019s slides in named sections" }, fr: { name: "Sections", line: "Les diapositives d\u2019une pr\xE9sentation en sections nomm\xE9es" }, es: { name: "Secciones", line: "Las diapositivas de una presentaci\xF3n en secciones con nombre" } }, caps: ["deck:sections"], slides: "on", dashboards: "none" },
        { id: "filt", group: "look", icon: ["M4 6h16l-6 7v5l-4 2v-7z"], words: { en: { name: "Page filters", line: "Filters at the top of the page" }, fr: { name: "Filtres de page", line: "Des filtres en haut de la page" }, es: { name: "Filtros de p\xE1gina", line: "Filtros en la parte superior de la p\xE1gina" } }, caps: ["deck:pagefilt", "dash:filtways", "dash:viewlink"], slides: "on", dashboards: "on" },
        { id: "dashname", group: "look", icon: ["M4 20h4l10-10-4-4L4 16z", "M13.5 6.5l4 4"], words: { en: { name: "Rename by a double click", line: "A double click on a dashboard's title or a presentation's name renames it where it stands" }, fr: { name: "Renommer d\u2019un double clic", line: "Un double clic sur le titre d\u2019un tableau de bord ou le nom d\u2019une pr\xE9sentation le renomme sur place" }, es: { name: "Renombrar con un doble clic", line: "Un doble clic en el t\xEDtulo de un panel o en el nombre de una presentaci\xF3n lo renombra en su sitio" } }, caps: ["dash:rename", "deck:rename"], slides: "on", dashboards: "on", since: "2026-12-16" },
        { id: "collect", group: "look", icon: ["M5 8h14l-1.5 11h-11z", "M9 8V6a3 3 0 0 1 6 0v2"], words: { en: { name: "Collect while reading", line: "Collect on a tile, and a basket to make a dashboard or slides from" }, fr: { name: "Collecter en lisant", line: "Collecter sur une tuile, et un panier pour en faire un tableau de bord ou des diapositives" }, es: { name: "Recoger al leer", line: "Recoger en un mosaico, y una cesta para hacer un panel o diapositivas" } }, caps: ["dash:collect", "deck:collect"], slides: "on", dashboards: "on", since: "2026-12-17" },
        { id: "chead", group: "look", icon: ["M4 5h16v14H4z", "M4 10h16", "M7 7.5h5", "M16 7.5h.01", "M18 7.5h.01"], words: { en: { name: "A chart\u2019s head", line: "Measure, By and the three dots on a chart" }, fr: { name: "L\u2019en-t\xEAte d\u2019un graphique", line: "Mesure, Par et les trois points sur un graphique" }, es: { name: "La cabecera de un gr\xE1fico", line: "Medida, Por y los tres puntos en un gr\xE1fico" } }, caps: [], slides: "on", dashboards: "on", offAt: ["slides"], since: "2026-12-18" },
        { id: "pvbox", group: "look", icon: ["M4 5h16v14H4z", "M4 10h16", "M10 5v14", "M13 13h4", "M13 16h4"], words: { en: { name: "A pivot built by dragging", line: "Fields dragged into Filters, Columns, Rows and Values in the right panel" }, fr: { name: "Un tableau crois\xE9 construit en glissant", line: "Des champs gliss\xE9s dans Filtres, Colonnes, Lignes et Valeurs, dans le panneau de droite" }, es: { name: "Una tabla din\xE1mica hecha arrastrando", line: "Campos arrastrados a Filtros, Columnas, Filas y Valores en el panel derecho" } }, caps: ["dash:pivotbox"], slides: "on", dashboards: "on", since: "2026-12-24" },
        { id: "chbox", group: "look", icon: ["M4 20h16", "M4 20V4", "M9 20v-6", "M14 20V9", "M15 4h5v4h-5z"], words: { en: { name: "A chart built by dragging", line: "Fields dragged onto the axis, into Values, the colours and the filters in the right panel" }, fr: { name: "Un graphique construit en glissant", line: "Des champs gliss\xE9s sur l\u2019axe, dans Valeurs, les couleurs et les filtres, dans le panneau de droite" }, es: { name: "Un gr\xE1fico hecho arrastrando", line: "Campos arrastrados al eje, a Valores, a los colores y a los filtros en el panel derecho" } }, caps: ["dash:chartbox"], slides: "on", dashboards: "on", since: "2026-12-24" },
        { id: "chap", group: "look", icon: ["M4 12h11", "M11 6l6 6-6 6", "M20 5v14"], words: { en: { name: "Chapters", line: "See the detail: a chart opens its page at its view, and Back" }, fr: { name: "Chapitres", line: "Voir le d\xE9tail : un graphique ouvre sa page \xE0 sa vue, puis Retour" }, es: { name: "Cap\xEDtulos", line: "Ver el detalle: un gr\xE1fico abre su p\xE1gina en su vista, y Volver" } }, caps: [], slides: "on", dashboards: "on", since: "2026-12-18" },
        { id: "ffoot", group: "look", icon: ["M4 4h16v16H4z", "M4 15h16", "M7 18h4", "M15 18h2"], words: { en: { name: "The foot of a downloaded page", line: "The date, the copyright, a line of text and links at the bottom of a page downloaded as HTML or PDF" }, fr: { name: "Le pied d\u2019une page t\xE9l\xE9charg\xE9e", line: "La date, le copyright, une ligne de texte et des liens en bas d\u2019une page t\xE9l\xE9charg\xE9e en HTML ou PDF" }, es: { name: "El pie de una p\xE1gina descargada", line: "La fecha, el copyright, una l\xEDnea de texto y enlaces al pie de una p\xE1gina descargada en HTML o PDF" } }, caps: [], slides: "on", dashboards: "on", since: "2026-12-18" },
        { id: "shwin", group: "look", icon: ["M12 3l2.6 5.6 6 .6-4.5 4 1.3 6L12 16.2 6.6 19.2l1.3-6-4.5-4 6-.6z", "M8 13l2.5-2.5 2 2 1.5-1.5 2 2"], words: { en: { name: "Any shape as a window", line: "A picture, a chart, a live object or a block seen through a shape" }, fr: { name: "Fen\xEAtre d\xE9coup\xE9e", line: "Une image, un graphique, un objet vivant ou un bloc vus \xE0 travers un contour" }, es: { name: "Cualquier forma como ventana", line: "Una imagen, un gr\xE1fico, un objeto vivo o un bloque vistos a trav\xE9s de una forma" } }, caps: ["deck:window"], slides: "on", dashboards: "on", since: "2026-12-18" },
        { id: "up", group: "data", icon: ["M12 16V5", "M7 10l5-5 5 5", "M5 19h14"], words: { en: { name: "Upload a file", line: "Spreadsheet, export or presentation" }, fr: { name: "Importer un fichier", line: "Feuille de calcul, export ou pr\xE9sentation" }, es: { name: "Subir un archivo", line: "Hoja de c\xE1lculo, exportaci\xF3n o presentaci\xF3n" } }, caps: [], slides: "on", dashboards: "none", data: "on" },
        { id: "fold", group: "data", icon: ["M4 7h6l2 2h8v10H4z"], words: { en: { name: "Connect a folder", line: "The newest file of a folder, kept fresh" }, fr: { name: "Connecter un dossier", line: "Le fichier le plus r\xE9cent d\u2019un dossier, tenu \xE0 jour" }, es: { name: "Conectar una carpeta", line: "El archivo m\xE1s reciente de una carpeta, siempre al d\xEDa" } }, caps: [], slides: "on", dashboards: "none", data: "on" },
        { id: "drive", group: "data", icon: ["M4 15h16l-2-9H6z", "M4 15v3h16v-3"], words: { en: { name: "Connect a drive", line: "Files from your drive" }, fr: { name: "Connecter un espace de stockage", line: "Des fichiers de votre espace de stockage" }, es: { name: "Conectar una unidad", line: "Archivos de su unidad" } }, caps: [], slides: "on", dashboards: "none", data: "on" },
        { id: "older", group: "keep", icon: ["M4 7h16v13H4z", "M3 4h18v3H3z", "M10 11h4"], words: { en: { name: "Older sources set aside", line: "Sources unused for a while listed apart, brought back or removed by you" }, fr: { name: "Anciennes sources mises de c\xF4t\xE9", line: "Les sources inutilis\xE9es depuis un moment list\xE9es \xE0 part, reprises ou retir\xE9es par vous" }, es: { name: "Fuentes antiguas apartadas", line: "Las fuentes sin uso desde hace tiempo listadas aparte, recuperadas o quitadas por usted" } }, caps: [], slides: "on", dashboards: "on", since: "2026-12-19" },
        { id: "script", group: "move", icon: ["M5 6h14", "M5 10h14", "M5 14h9", "M17 15l3 3-3 3"], words: { en: { name: "The script is the steps", line: "Each sentence of the notes a step" }, fr: { name: "Le texte fait les \xE9tapes", line: "Chaque phrase des notes, une \xE9tape" }, es: { name: "El guion son los pasos", line: "Cada frase de las notas, un paso" } }, caps: ["deck:script", "dash:script"], at: ["slide", "dash"], slides: "on", dashboards: "on", since: "2026-12-18" },
        { id: "arrows", group: "move", icon: ["M4 7h6", "M14 17h6", "M10 7l4 10", "M17 14l3 3-3 3"], words: { en: { name: "The arrows are the steps", line: "Lines between things give the steps' order" }, fr: { name: "Les fl\xE8ches font les \xE9tapes", line: "Les lignes entre les \xE9l\xE9ments donnent l\u2019ordre des \xE9tapes" }, es: { name: "Las flechas son los pasos", line: "Las l\xEDneas entre las cosas dan el orden de los pasos" } }, caps: ["deck:arrows", "dash:arrows"], at: ["slide", "dash"], slides: "on", dashboards: "on", since: "2026-12-18" },
        { id: "remark", group: "move", icon: ["M12 3l2.4 5.2 5.6.6-4.2 3.8 1.2 5.6L12 15.4 7 18.2l1.2-5.6L4 8.8l5.6-.6z"], words: { en: { name: "The story finds itself", line: "Rules find the remarkable and make the steps, a sentence each" }, fr: { name: "L\u2019histoire se trouve seule", line: "Des r\xE8gles trouvent le remarquable et font les \xE9tapes, une phrase chacune" }, es: { name: "La historia se encuentra sola", line: "Unas reglas encuentran lo destacable y hacen los pasos, una frase cada uno" } }, caps: ["deck:remark", "dash:remark"], at: ["slide", "dash"], slides: "on", dashboards: "on", since: "2026-12-18" },
        { id: "clock", group: "move", icon: ["M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z", "M12 7v5l3 2"], words: { en: { name: "The clock and the date", line: "The time drives things; since the slide opened, days left and a rate as figures" }, fr: { name: "L\u2019horloge et la date", line: "L\u2019heure anime les \xE9l\xE9ments ; depuis l\u2019ouverture, les jours restants et un rythme en chiffres" }, es: { name: "El reloj y la fecha", line: "La hora mueve las cosas; desde que se abri\xF3, los d\xEDas restantes y un ritmo como cifras" } }, caps: ["deck:clock", "dash:clock"], at: ["slide", "dash"], slides: "on", dashboards: "on", since: "2026-12-18" },
        { id: "work", group: "look", icon: ["M12 4a8 8 0 1 0 0 16a8 8 0 1 0 0-16z", "M12 8v4l3 2"], words: { en: { name: "Hold to see the working", line: "Each figure says its file, rows, sum and filters" }, fr: { name: "Maintenir pour voir le calcul", line: "Chaque chiffre dit son fichier, ses lignes, sa somme et ses filtres" }, es: { name: "Mantener para ver el c\xE1lculo", line: "Cada cifra dice su archivo, filas, suma y filtros" } }, caps: ["deck:work", "dash:work"], at: ["slide", "dash"], slides: "on", dashboards: "on", since: "2026-12-18" },
        { id: "handle", group: "move", icon: ["M5 20V11", "M12 20V6", "M19 20V14", "M9.5 6h5", "M12 3v3"], words: { en: { name: "A handle on the chart", line: "Drag a mark for a what-if; the total and the gap follow" }, fr: { name: "Une poign\xE9e sur le graphique", line: "Faites glisser une marque pour un et si ; le total et l\u2019\xE9cart suivent" }, es: { name: "Un tirador en el gr\xE1fico", line: "Arrastre una marca para un qu\xE9 pasar\xEDa si; el total y la diferencia siguen" } }, caps: ["deck:handle", "dash:handle"], at: ["slide", "dash"], slides: "on", dashboards: "on", since: "2026-12-18" },
        { id: "steer", group: "move", icon: ["M4 20V12", "M9 20V8", "M14 20V11", "M19 20V6", "M9 3v2"], words: { en: { name: "The chart steers", line: "The month under the pointer drives the other charts" }, fr: { name: "Le graphique pilote", line: "Le mois sous le pointeur pilote les autres graphiques" }, es: { name: "El gr\xE1fico dirige", line: "El mes bajo el puntero dirige los otros gr\xE1ficos" } }, caps: ["deck:steer", "dash:steer"], at: ["slide", "dash"], slides: "on", dashboards: "on", since: "2026-12-18" },
        { id: "pour", group: "move", icon: ["M6 20V9", "M18 20V13", "M8 6c3-2 7-2 9 3", "M15 9h2.5V6.5"], words: { en: { name: "Pour between marks", line: "Drag a mark onto another; the total kept, as a plan" }, fr: { name: "Verser d\u2019une marque \xE0 l\u2019autre", line: "Faites glisser une marque sur une autre ; le total gard\xE9, comme un plan" }, es: { name: "Verter de una marca a otra", line: "Arrastre una marca sobre otra; el total conservado, como un plan" } }, caps: ["deck:pour", "dash:pour"], at: ["slide", "dash"], slides: "on", dashboards: "on", since: "2026-12-18" },
        { id: "msteps", group: "move", icon: ["M4 19h16", "M7 15v-3", "M12 15V9", "M17 15V6", "M19 4l2 2-2 2"], words: { en: { name: "A chart's months as steps", line: "Each click adds a month" }, fr: { name: "Les mois d\u2019un graphique en \xE9tapes", line: "Chaque clic ajoute un mois" }, es: { name: "Los meses de un gr\xE1fico como pasos", line: "Cada clic a\xF1ade un mes" } }, caps: ["deck:msteps", "dash:msteps"], at: ["slide", "dash"], slides: "on", dashboards: "on", since: "2026-12-18" },
        { id: "guess", group: "move", icon: ["M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z", "M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6", "M12 17h.01"], words: { en: { name: "A step that waits for a guess", line: "Moves on once the room has answered" }, fr: { name: "Une \xE9tape qui attend une estimation", line: "Avance une fois que la salle a r\xE9pondu" }, es: { name: "Un paso que espera una estimaci\xF3n", line: "Avanza cuando la sala ha respondido" } }, caps: ["deck:guess", "dash:guess"], at: ["slide", "dash"], slides: "on", dashboards: "on", since: "2026-12-18" },
        { id: "pace", group: "move", icon: ["M12 7a5 5 0 1 0 0 10a5 5 0 1 0 0-10z", "M12 9v3l2 1.5", "M4 4l2 2", "M20 4l-2 2"], words: { en: { name: "Record my pace", line: "Walk the steps once; they replay at your pace" }, fr: { name: "Enregistrer mon rythme", line: "Parcourez les \xE9tapes une fois ; elles se rejouent \xE0 votre rythme" }, es: { name: "Grabar mi ritmo", line: "Recorra los pasos una vez; se reproducen a su ritmo" } }, caps: ["deck:pace", "dash:pace"], at: ["slide", "dash"], slides: "on", dashboards: "on", since: "2026-12-18" },
        { id: "stick", group: "move", icon: ["M5 5h10l4 4v10H5z", "M15 5v4h4", "M9 13h6"], words: { en: { name: "Stickers", line: "Drop an operation on a chart; peel it off" }, fr: { name: "Autocollants", line: "D\xE9posez une op\xE9ration sur un graphique ; d\xE9collez-la" }, es: { name: "Pegatinas", line: "Suelte una operaci\xF3n sobre un gr\xE1fico; desp\xE9guela" } }, caps: ["deck:stick", "dash:stick", "sticker:ly", "sticker:top", "sticker:share", "sticker:run"], at: ["slide", "dash"], slides: "on", dashboards: "on", since: "2026-12-18" },
        { id: "board", group: "move", icon: ["M4 5h4v14H4z", "M10 5h4v10h-4z", "M16 5h4v7h-4z"], words: { en: { name: "A board to decide at", line: "Move cards between columns; the total follows" }, fr: { name: "Un tableau pour d\xE9cider", line: "D\xE9placez des cartes entre des colonnes ; le total suit" }, es: { name: "Un tablero para decidir", line: "Mueva tarjetas entre columnas; el total sigue" } }, caps: ["deck:board", "dash:board"], at: ["slide", "dash"], slides: "on", dashboards: "on", since: "2026-12-18" },
        { id: "camera", group: "move", icon: ["M4 7h11v10H4z", "M15 10l5-3v10l-5-3"], words: { en: { name: "The camera", line: "A step moves the view: zoom and pan" }, fr: { name: "La cam\xE9ra", line: "Une \xE9tape d\xE9place la vue : zoom et panoramique" }, es: { name: "La c\xE1mara", line: "Un paso mueve la vista: acercar y desplazar" } }, caps: ["deck:camera", "dash:camera"], at: ["slide", "dash"], slides: "on", dashboards: "on", since: "2026-12-18" },
        { id: "scenes", group: "move", icon: ["M4 6h7v5H4z", "M13 6h7v5h-7z", "M4 13h7v5H4z", "M13 15.5h7"], words: { en: { name: "Scenes", line: "Where every controller stands, kept by name" }, fr: { name: "Sc\xE8nes", line: "La position de chaque contr\xF4leur, gard\xE9e sous un nom" }, es: { name: "Escenas", line: "D\xF3nde est\xE1 cada control, guardado con un nombre" } }, caps: ["deck:scenes", "dash:scenes"], at: ["slide", "dash"], slides: "on", dashboards: "on", since: "2026-12-18" },
        { id: "travel", group: "move", icon: ["M4 5h6v6H4z", "M14 13h6v6h-6z", "M10 8c5 0 7 2 7 5", "M15 11l2 2 2-2"], words: { en: { name: "Things that travel", line: "The same thing moves to its place on the next slide" }, fr: { name: "Des \xE9l\xE9ments qui voyagent", line: "Le m\xEAme \xE9l\xE9ment rejoint sa place sur la diapositive suivante" }, es: { name: "Cosas que viajan", line: "La misma cosa va a su lugar en la diapositiva siguiente" } }, caps: ["deck:travel", "dash:travel"], at: ["slide", "dash"], slides: "on", dashboards: "on", since: "2026-12-18" },
        { id: "notice", group: "move", icon: ["M4 17l5-5 3 3 8-8", "M15 7h5v5"], words: { en: { name: "The dashboard notices", line: "A spike, a record or a broken trend: the chart pulses and says so" }, fr: { name: "Le tableau de bord remarque", line: "Un pic, un record ou une tendance rompue : le graphique pulse et le dit" }, es: { name: "El panel se da cuenta", line: "Un pico, un r\xE9cord o una tendencia rota: el gr\xE1fico late y lo dice" } }, caps: ["deck:notice", "dash:notice"], at: ["slide", "dash"], slides: "on", dashboards: "on", since: "2026-12-18" },
        { id: "glass", group: "move", icon: ["M10.5 17a6.5 6.5 0 1 0 0-13a6.5 6.5 0 1 0 0 13z", "M15.5 15.5L20 20", "M7.5 12.5l2-2.5 2 1.5 2-3"], words: { en: { name: "A lens you drag", line: "The same figures a year before, in a circle under the pointer" }, fr: { name: "Une loupe \xE0 d\xE9placer", line: "Les m\xEAmes chiffres un an avant, dans un cercle sous le pointeur" }, es: { name: "Una lupa que se arrastra", line: "Las mismas cifras un a\xF1o antes, en un c\xEDrculo bajo el puntero" } }, caps: ["deck:glass", "dash:glass"], at: ["slide", "dash"], slides: "on", dashboards: "on", since: "2026-12-19" },
        { id: "dive", group: "move", icon: ["M12 3v12", "M7 10l5 5 5-5", "M5 19h14", "M8 21h8"], words: { en: { name: "Dive in", line: "Zoom into a chart for more detail, again and again" }, fr: { name: "Plonger", line: "Zoomer dans un graphique pour plus de d\xE9tail, encore et encore" }, es: { name: "Sumergirse", line: "Acercarse a un gr\xE1fico para ver m\xE1s detalle, una y otra vez" } }, caps: ["deck:dive", "dash:dive"], at: ["slide", "dash"], slides: "on", dashboards: "on", since: "2026-12-19" },
        { id: "fork", group: "move", icon: ["M6 4v6", "M6 10c0 4 12 2 12 8", "M6 10c0 4 -0 4 0 10", "M18 18v2"], words: { en: { name: "A story that forks", line: "The room chooses the next steps" }, fr: { name: "Une histoire qui bifurque", line: "La salle choisit les \xE9tapes suivantes" }, es: { name: "Una historia que se bifurca", line: "La sala elige los pasos siguientes" } }, caps: ["deck:fork", "dash:fork"], at: ["slide", "dash"], slides: "on", dashboards: "on", since: "2026-12-18" },
        { id: "stepif", group: "move", icon: ["M4 6h10", "M4 12h7", "M4 18h10", "M16 10l4 4", "M20 10l-4 4"], words: { en: { name: "A step with a condition on the data", line: "In the story only while its rule holds" }, fr: { name: "Une \xE9tape sous condition des donn\xE9es", line: "Dans l\u2019histoire seulement tant que sa r\xE8gle tient" }, es: { name: "Un paso con condici\xF3n sobre los datos", line: "En la historia solo mientras se cumple su regla" } }, caps: ["deck:stepif", "dash:stepif"], at: ["slide", "dash"], slides: "on", dashboards: "on", since: "2026-12-18" },
        { id: "wired", group: "move", icon: ["M3 7h5", "M16 7h5", "M3 17h18", "M10 4l4 6", "M14 4l-4 6"], words: { en: { name: "Controllers wired by a formula", line: "Move one, the others follow" }, fr: { name: "Des contr\xF4leurs reli\xE9s par une formule", line: "Bougez-en un, les autres suivent" }, es: { name: "Controladores unidos por una f\xF3rmula", line: "Mueva uno, los dem\xE1s siguen" } }, caps: ["deck:wired", "dash:wired"], at: ["slide", "dash"], slides: "on", dashboards: "on", since: "2026-12-18" },
        { id: "scrolly", group: "move", icon: ["M7 3h10v8H7z", "M12 14v7", "M9 18l3 3 3-3"], words: { en: { name: "Told by scrolling", line: "Read, the steps follow the scroll; a thing can follow it too" }, fr: { name: "Racont\xE9 au d\xE9filement", line: "\xC0 la lecture, les \xE9tapes suivent le d\xE9filement ; un \xE9l\xE9ment peut le suivre aussi" }, es: { name: "Contado al desplazar", line: "Al leer, los pasos siguen el desplazamiento; algo puede seguirlo tambi\xE9n" } }, caps: ["deck:scrolly", "dash:scrolly"], at: ["slide", "dash"], slides: "on", dashboards: "on", since: "2026-12-19" },
        { id: "livecode", group: "look", icon: ["M4 4h6v6H4z", "M14 4h6v6h-6z", "M4 14h6v6H4z", "M14 14h2v2h-2z", "M18 18h2v2h-2z"], words: { en: { name: "A code to the live version", line: "A small code on every printed page, PDF and presentation file leads a phone to the page live" }, fr: { name: "Un code vers la version en direct", line: "Un petit code sur chaque page imprim\xE9e, PDF et fichier de pr\xE9sentation m\xE8ne un t\xE9l\xE9phone \xE0 la page en direct" }, es: { name: "Un c\xF3digo a la versi\xF3n en vivo", line: "Un peque\xF1o c\xF3digo en cada p\xE1gina impresa, PDF y archivo de presentaci\xF3n lleva un tel\xE9fono a la p\xE1gina en vivo" } }, caps: [], slides: "on", dashboards: "on", since: "2026-12-19" },
        { id: "sketch", group: "look", icon: ["M4 20l3-1 11-11-2-2L5 17z", "M14 8l2 2", "M4 20h5"], words: { en: { name: "Sketch to slide", line: "A rough drawing read into a real shape, table or chart" }, fr: { name: "Du croquis \xE0 la diapositive", line: "Un croquis lu en un vrai trac\xE9, un tableau ou un graphique" }, es: { name: "Del boceto a la diapositiva", line: "Un boceto le\xEDdo como una forma real, una tabla o un gr\xE1fico" } }, caps: ["deck:sketch", "dash:sketch"], at: ["slide", "dash"], slides: "on", dashboards: "on", since: "2026-12-18" },
        { id: "pasteany", group: "move", icon: ["M9 4h6v3H9z", "M7 5.5H5V21h14V5.5h-2", "M9 17v-3", "M12 17v-6", "M15 17v-4"], words: { en: { name: "Paste anything", line: "A pasted table of figures lands as a living block" }, fr: { name: "Coller n\u2019importe quoi", line: "Un tableau de chiffres coll\xE9 devient un bloc vivant" }, es: { name: "Pegar cualquier cosa", line: "Una tabla de cifras pegada llega como un bloque vivo" } }, caps: ["deck:pasteany", "dash:pasteany"], at: ["slide", "dash"], slides: "on", dashboards: "on", since: "2026-12-18" },
        { id: "places", group: "move", icon: ["M4 6l5-2 6 2 5-2v14l-5 2-6-2-5 2z", "M9 4v14", "M15 6v14"], words: { en: { name: "One endless canvas", line: "The show flies between slides on one map" }, fr: { name: "Une toile sans fin", line: "La pr\xE9sentation vole d\u2019une diapositive \xE0 l\u2019autre sur une carte" }, es: { name: "Un lienzo sin fin", line: "La presentaci\xF3n vuela entre diapositivas en un mapa" } }, caps: ["deck:places", "dash:places"], at: ["slide", "dash"], slides: "on", dashboards: "on", since: "2026-12-19" }
      ]
    }
  };

  // packages/ground-switchboard/src/register.ts
  function descriptions(ask) {
    var KINDS = ["controller", "driver", "follower", "ease", "when", "then", "block", "form", "dash", "deck", "look", "living", "phrase", "idea", "enter", "follow", "option", "out", "pace", "sticker"], LANGS = ["en", "fr", "es"];
    var BEATS = ["show", "hover", "press", "drag", "move", "set", "play", "wait"], ONS = ["slide", "dashboard", "slides"];
    var PHRASE_KEYS = ["by", "of", "in", "last", "target", "top", "mo", "skip", "num", "shape", "alias"];
    var FRAME_KEYS = ["mo", "rc", "ctl", "ctl0", "and", "sep", "libMo", "libRc", "libData", "why", "whyOn", "whyHas", "whyData", "tile", "tile0", "blkLead", "blkLead1", "blkFig", "blkFigT", "workSum", "workAvg", "workCount", "workRatio", "workIs", "workRows", "workRow", "workFrom", "workFrom0", "workF", "workF0", "workOwn", "remHalf", "remBig", "remRise", "remFall", "ntSpike", "ntDip", "ntHigh", "ntLow", "ntBreakUp", "ntBreakDown", "ntBd", "ntBw", "ntBm", "ntBq", "ntBy", "ntCd", "ntCw", "ntCm", "ntCq", "ntCy", "ntQ", "ntW"];
    var SRC = { controller: "controllers", driver: "drivers", follower: "followers", ease: "eases", when: "whens", then: "thens", block: "blocks", form: "forms", dash: "dash", deck: "deck", look: "looks", living: "livings", phrase: "phrases", idea: "ideas", enter: "enters", follow: "follows", option: "options", out: "outs", pace: "paces", sticker: "stickers" };
    var ID = /^[a-z]+:[a-z0-9-]{1,30}$/, ACT = /^[a-z]+:([a-z0-9-]{1,30}|\*)$/, STEP = /^[A-Za-z0-9-]{1,12}$/;
    var THING = { shape: "block:shape", text: "block:text", pic: "block:pic", icon: "block:icon", table: "block:table", chart: "block:chart", ctl: "block:ctl", logo: "block:logo", blk: "block:blk" };
    var DATA_KINDS = ["controller", "form", "dash", "living"];
    function isObj(v) {
      return !!v && typeof v === "object" && !Array.isArray(v);
    }
    function text(t, n) {
      return typeof t === "string" ? t.replace(/[\u0000-\u001f\u007f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n) : "";
    }
    var GALS = ["steps", "controllers"];
    function clean(d, data) {
      if (!isObj(d) || typeof d.id !== "string" || !ID.test(d.id)) return null;
      var kind = d.id.split(":")[0];
      if (KINDS.indexOf(kind) < 0 || d.kind != null && d.kind !== kind) return null;
      var out = { id: d.id, kind: kind, words: {} }, w = isObj(d.words) ? d.words : {}, ok = true;
      LANGS.forEach(function(l) {
        var x = isObj(w[l]) ? w[l] : {}, name = text(x.name, 80);
        if (!name) {
          ok = false;
          return;
        }
        out.words[l] = { name: name, syn: (Array.isArray(x.syn) ? x.syn : []).map(function(s) {
          return text(s, 40);
        }).filter(Boolean).slice(0, 12), say: text(x.say, 120) || name.toLowerCase() };
        if (text(x.sayd, 120)) out.words[l].sayd = text(x.sayd, 120);
        if (text(x.line, 140)) out.words[l].line = text(x.line, 140);
      });
      if (!ok) return null;
      var dk = isObj(data) ? data : null, isData = function(k) {
        return typeof k === "string" && (!dk || Object.prototype.hasOwnProperty.call(dk, k));
      };
      if (isObj(d.needs)) {
        var n = {}, a = (Array.isArray(d.needs.data) ? d.needs.data : []).filter(isData), b = (Array.isArray(d.needs.any) ? d.needs.any : []).filter(isData);
        var th = (Array.isArray(d.needs.thing) ? d.needs.thing : []).filter(function(t) {
          return t === "*" || typeof t === "string" && /^block:[a-z0-9-]+$/.test(t);
        });
        if (a.length) n.data = a.slice(0, 6);
        if (b.length) n.any = b.slice(0, 6);
        if (th.length) n.thing = th.slice(0, 12);
        if (n.data || n.any || n.thing) out.needs = n;
      }
      var acts = (Array.isArray(d.acts) ? d.acts : []).filter(function(x) {
        return typeof x === "string" && ACT.test(x);
      }).slice(0, 12);
      if (acts.length) out.acts = acts;
      var of = Math.round(+d.offer);
      if (of > 0) out.offer = Math.min(3, of);
      var pv = isObj(d.preview) ? d.preview : {}, beats = (Array.isArray(pv.beats) ? pv.beats : []).filter(function(x) {
        return isObj(x) && BEATS.indexOf(x.a) >= 0;
      }).slice(0, 12).map(function(x) {
        var o = { t: Math.max(0, Math.min(2e4, Math.round(+x.t || 0))), a: x.a };
        if (typeof x.v === "number" && isFinite(x.v)) o.v = x.v;
        else if (typeof x.v === "string" && text(x.v, 30)) o.v = text(x.v, 30);
        return o;
      });
      out.preview = { on: ONS.indexOf(pv.on) >= 0 ? pv.on : "slide", beats: beats.length ? beats : [{ t: 0, a: "show" }] };
      if (typeof d.step === "string" && STEP.test(d.step)) out.step = d.step;
      if (isObj(d.set)) {
        var st = {};
        Object.keys(d.set).slice(0, 6).forEach(function(k) {
          var v = d.set[k];
          if (!/^[a-z][a-z0-9]{0,11}$/.test(k)) return;
          if (typeof v === "boolean" || typeof v === "number" && isFinite(v)) st[k] = v;
          else if (text(v, 40)) st[k] = text(v, 40);
        });
        if (Object.keys(st).length) out.set = st;
      }
      if (GALS.indexOf(d.gal) >= 0) out.gal = d.gal;
      return out;
    }
    function cleanAll(raw) {
      raw = isObj(raw) ? raw : {};
      var frames = {}, data = {}, caps = [], seen = {};
      LANGS.forEach(function(l) {
        var f = isObj(raw.frames) && isObj(raw.frames[l]) ? raw.frames[l] : {};
        frames[l] = {};
        FRAME_KEYS.forEach(function(k) {
          frames[l][k] = typeof f[k] === "string" ? f[k].replace(/[\u0000-\u001f<>]/g, "").slice(0, 120) : "";
        });
      });
      Object.keys(isObj(raw.data) ? raw.data : {}).forEach(function(k) {
        var x = raw.data[k];
        if (!/^[a-z]{1,20}$/.test(k) || !isObj(x)) return;
        var o = { w: Math.max(0, Math.min(9, Math.round(+x.w || 0))) };
        LANGS.forEach(function(l) {
          o[l] = text(x[l], 60) || k;
        });
        data[k] = o;
      });
      (Array.isArray(raw.caps) ? raw.caps : []).forEach(function(d) {
        var c = clean(d, data);
        if (c && !seen[c.id]) {
          seen[c.id] = 1;
          caps.push(c);
        }
      });
      var phrase = {};
      LANGS.forEach(function(l) {
        var f = isObj(raw.phrase) && isObj(raw.phrase[l]) ? raw.phrase[l] : {};
        phrase[l] = {};
        PHRASE_KEYS.forEach(function(k) {
          phrase[l][k] = (Array.isArray(f[k]) ? f[k] : []).map(function(x) {
            return text(x, 30);
          }).filter(Boolean).slice(0, 40);
        });
      });
      return { frames: frames, data: data, caps: caps, phrase: phrase };
    }
    function whole(raw) {
      var W = ask.words();
      if (!isObj(raw)) return raw;
      var all = Object.assign({ frames: W.REGISTER_FRAMES, data: W.REGISTER_DATA, phrase: W.REGISTER_PHRASE }, raw);
      if (isObj(raw.core)) all.core = Object.assign({ groups: register_table_default.core.groups, rows: register_table_default.core.rows }, raw.core);
      return all;
    }
    function take(raw) {
      raw = whole(raw);
      made.reg = cleanAll(raw);
      var core = ask.core();
      if (core && core.take) core.take(isObj(raw) ? raw.core : null);
      return made.reg;
    }
    function R(reg) {
      return reg || made.reg || cleanAll({});
    }
    function byId(reg) {
      var m = {};
      R(reg).caps.forEach(function(c) {
        m[c.id] = c;
      });
      return m;
    }
    function expected(src) {
      src = isObj(src) ? src : {};
      var out = [];
      KINDS.forEach(function(k) {
        (Array.isArray(src[SRC[k]]) ? src[SRC[k]] : []).forEach(function(x) {
          var id = k + ":" + x;
          if (out.indexOf(id) < 0) out.push(id);
        });
      });
      return out;
    }
    function guard(reg, src) {
      var want = expected(src), have = R(reg).caps.map(function(c) {
        return c.id;
      });
      return { none: want.filter(function(id) {
        return have.indexOf(id) < 0;
      }), stray: have.filter(function(id) {
        return want.indexOf(id) < 0;
      }) };
    }
    function words(id, lang, reg) {
      var c = byId(reg)[id];
      return c ? c.words[LANGS.indexOf(lang) >= 0 ? lang : "en"] : null;
    }
    var made = { GALS: GALS, KINDS: KINDS, DATA: DATA_KINDS, BEATS: BEATS, SRC: SRC, LANGS: LANGS, THING: THING, reg: null, clean: clean, cleanAll: cleanAll, take: take, expected: expected, guard: guard, words: words };
    return made;
  }

  // apps/bridge/src/carried/register-descriptions.ts
  var names = { cutRegisterDescriptions: { descriptions: descriptions } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/register-descriptions.ts", "carried": ["cutRegisterDescriptions"], "dropped": [], "where": [] });
})();
