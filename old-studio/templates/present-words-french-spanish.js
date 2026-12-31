// Made by tools/bridge.mjs from apps/bridge/src/carried/present-words-french-spanish.ts: not written by hand. It hangs what the moved part offers on the old shared name.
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

  // packages/ground-words/src/present-words.ts
  var SHOW_WORDS = [
    // the bar and the two keys at the top
    ["Previous (Left)", "Pr\xE9c\xE9dente (Gauche)", "Anterior (Izquierda)"],
    ["Next (Right or Space)", "Suivante (Droite ou Espace)", "Siguiente (Derecha o Espacio)"],
    ["Slides: go to another one", "Diapositives : aller \xE0 une autre", "Diapositivas: ir a otra"],
    ["Leave presentation (Esc)", "Quitter la pr\xE9sentation (\xC9chap)", "Salir de la presentaci\xF3n (Esc)"],
    ["Leave presentation", "Quitter la pr\xE9sentation", "Salir de la presentaci\xF3n"],
    ["Full screen (F)", "Plein \xE9cran (F)", "Pantalla completa (F)"],
    ["Leave full screen (F)", "Quitter le plein \xE9cran (F)", "Salir de pantalla completa (F)"],
    ["Smaller text (-)", "Texte plus petit (-)", "Texto m\xE1s peque\xF1o (-)"],
    ["Larger text (+)", "Texte plus grand (+)", "Texto m\xE1s grande (+)"],
    ["Notes for the speaker (N)", "Notes de l\u2019orateur (N)", "Notas del orador (N)"],
    ["Draw on the slide (D)", "Dessiner sur la diapositive (D)", "Dibujar en la diapositiva (D)"],
    ["Play: the slides move on by themselves (P)", "Lire : les diapositives avancent toutes seules (P)", "Reproducir: las diapositivas avanzan solas (P)"],
    ["Pause (P)", "Pause (P)", "Pausa (P)"],
    ["Options of the show: build steps, auto-play, captions, ground", "Options de la pr\xE9sentation : apparition par \xE9tapes, lecture automatique, l\xE9gendes, arri\xE8re-plan", "Opciones de la presentaci\xF3n: aparici\xF3n por pasos, reproducci\xF3n autom\xE1tica, subt\xEDtulos, fondo"],
    ["Options of the show", "Options de la pr\xE9sentation", "Opciones de la presentaci\xF3n"],
    // its options and its transitions
    ["A slide's tiles appear one at a time (B)", "Les tuiles d\u2019une diapositive apparaissent une \xE0 une (B)", "Las fichas de una diapositiva aparecen una a una (B)"],
    ["The story under each slide, for everyone (C)", "Le r\xE9cit sous chaque diapositive, pour tous (C)", "El relato bajo cada diapositiva, para todos (C)"],
    ["A guided story: the other slides are passed", "Un r\xE9cit guid\xE9 : les autres diapositives sont pass\xE9es", "Un relato guiado: las dem\xE1s diapositivas se saltan"],
    ["A sentence or two that everyone sees under this slide", "Une phrase ou deux que tout le monde voit sous cette diapositive", "Una o dos frases que todos ven bajo esta diapositiva"],
    ["The cover and the closing slide take no caption.", "La couverture et la diapositive de fin n\u2019ont pas de l\xE9gende.", "La portada y la diapositiva de cierre no llevan subt\xEDtulo."],
    ["No caption for this slide.", "Pas de l\xE9gende pour cette diapositive.", "Esta diapositiva no tiene subt\xEDtulo."],
    ["No slide has a caption yet. Write one first.", "Aucune diapositive n\u2019a encore de l\xE9gende. \xC9crivez-en une d\u2019abord.", "Ninguna diapositiva tiene subt\xEDtulo todav\xEDa. Escriba uno primero."],
    ["How long the transition takes, in seconds", "Dur\xE9e de la transition, en secondes", "Cu\xE1nto dura la transici\xF3n, en segundos"],
    ["As every slide of this presentation.", "Comme toutes les diapositives de cette pr\xE9sentation.", "Como todas las diapositivas de esta presentaci\xF3n."],
    ["Every slide of this presentation comes in this way.", "Toutes les diapositives de cette pr\xE9sentation arrivent ainsi.", "Todas las diapositivas de esta presentaci\xF3n entran as\xED."],
    // its list of slides
    ["Close (Esc)", "Fermer (\xC9chap)", "Cerrar (Esc)"],
    ["Close the list", "Fermer la liste", "Cerrar la lista"],
    ["Change the names", "Changer les noms", "Cambiar los nombres"],
    ["Change the names of the pages", "Changer les noms des pages", "Cambiar los nombres de las p\xE1ginas"],
    ["Switch the page on to bring it into the flow first.", "Activez d\u2019abord la page pour l\u2019ajouter au d\xE9roul\xE9.", "Active primero la p\xE1gina para incluirla en el recorrido."],
    ["For this show only. The presentation stays as it is.", "Pour cette projection seulement. La pr\xE9sentation reste telle quelle.", "Solo para esta proyecci\xF3n. La presentaci\xF3n queda como est\xE1."],
    ["Saved as you change it. It opens the same way next time.", "Enregistr\xE9 \xE0 chaque changement. Il s\u2019ouvrira de la m\xEAme fa\xE7on la prochaine fois.", "Se guarda al cambiarlo. La pr\xF3xima vez se abre igual."],
    ["Switch on at least one page to present.", "Activez au moins une page \xE0 pr\xE9senter.", "Active al menos una p\xE1gina para presentar."],
    ["Keep at least one page in the flow.", "Gardez au moins une page dans le d\xE9roul\xE9.", "Deje al menos una p\xE1gina en el recorrido."],
    // its notes and its pen
    ["Notes for this slide", "Notes de cette diapositive", "Notas de esta diapositiva"],
    ["Close the notes (N)", "Fermer les notes (N)", "Cerrar las notas (N)"],
    ["Close the notes", "Fermer les notes", "Cerrar las notas"],
    ["Time since the presentation started", "Temps depuis le d\xE9but de la pr\xE9sentation", "Tiempo desde el comienzo de la presentaci\xF3n"],
    ["This is the last slide", "C\u2019est la derni\xE8re diapositive", "Esta es la \xFAltima diapositiva"],
    ["Drawing on the slide", "Dessin sur la diapositive", "Dibujo en la diapositiva"],
    ["Pen", "Stylo", "L\xE1piz"],
    ["Highlighter", "Surligneur", "Resaltador"],
    ["Yellow", "Jaune", "Amarillo"],
    ["Laser point: it follows the pointer and leaves no line", "Point laser : il suit le pointeur et ne laisse pas de trait", "Punto l\xE1ser: sigue el puntero y no deja trazo"],
    ["Take the last line back", "Annuler le dernier trait", "Deshacer el \xFAltimo trazo"],
    ["Clear this slide", "Effacer cette diapositive", "Borrar esta diapositiva"],
    ["Clear the drawing on this slide", "Effacer le dessin de cette diapositive", "Borrar el dibujo de esta diapositiva"],
    ["Stop drawing (D)", "Arr\xEAter de dessiner (D)", "Dejar de dibujar (D)"],
    ["Stop drawing", "Arr\xEAter de dessiner", "Dejar de dibujar"],
    // what it says at the foot
    ["Nothing to present yet: this presentation has no slide.", "Rien \xE0 pr\xE9senter pour l\u2019instant : cette pr\xE9sentation n\u2019a pas de diapositive.", "A\xFAn no hay nada que presentar: esta presentaci\xF3n no tiene diapositivas."],
    ["Nothing to download yet: this presentation has no slide.", "Rien \xE0 t\xE9l\xE9charger pour l\u2019instant : cette pr\xE9sentation n\u2019a pas de diapositive.", "A\xFAn no hay nada que descargar: esta presentaci\xF3n no tiene diapositivas."],
    ["Build steps: a slide's tiles appear one at a time.", "Apparition par \xE9tapes : les tuiles d\u2019une diapositive apparaissent une \xE0 une.", "Aparici\xF3n por pasos: las fichas de una diapositiva aparecen una a una."],
    ["Build steps are off.", "L\u2019apparition par \xE9tapes est d\xE9sactiv\xE9e.", "La aparici\xF3n por pasos est\xE1 desactivada."],
    ["Captions are showing.", "Les l\xE9gendes sont affich\xE9es.", "Los subt\xEDtulos se muestran."],
    ["Captions are hidden.", "Les l\xE9gendes sont masqu\xE9es.", "Los subt\xEDtulos est\xE1n ocultos."],
    ["Save or cancel your changes first.", "Enregistrez ou annulez d\u2019abord vos modifications.", "Guarde o cancele primero sus cambios."],
    ["This browser cannot go full screen from here.", "Ce navigateur ne peut pas passer en plein \xE9cran d\u2019ici.", "Este navegador no puede pasar a pantalla completa desde aqu\xED."],
    ["Full screen is not allowed here.", "Le plein \xE9cran n\u2019est pas autoris\xE9 ici.", "Aqu\xED no se permite la pantalla completa."],
    ["Full screen is not allowed here. Open the page in its own browser tab, or download it as HTML.", "Le plein \xE9cran n\u2019est pas autoris\xE9 ici. Ouvrez la page dans son propre onglet, ou t\xE9l\xE9chargez-la en HTML.", "Aqu\xED no se permite la pantalla completa. Abra la p\xE1gina en su propia pesta\xF1a o desc\xE1rguela como HTML."],
    ["This browser did not allow a second window here. The notes stay in this one.", "Ce navigateur n\u2019a pas autoris\xE9 une seconde fen\xEAtre ici. Les notes restent dans celle-ci.", "Este navegador no permiti\xF3 una segunda ventana aqu\xED. Las notas se quedan en esta."]
  ];
  var SHOW_FRAMES = [
    [/^Slide ([\d–]+) \/ (\d+), (.+): not in the flow, any arrow returns$/, ["Diapositive $1 / $2, $3 : hors du d\xE9roul\xE9, une fl\xE8che y ram\xE8ne", "Diapositiva $1 / $2, $3: fuera del recorrido, cualquier flecha vuelve a \xE9l"], "own"],
    [/^(.+): not in the flow, any arrow returns$/, ["$1 : hors du d\xE9roul\xE9, une fl\xE8che y ram\xE8ne", "$1: fuera del recorrido, cualquier flecha vuelve a \xE9l"], "own"],
    [/^Slide ([\d–]+) \/ (\d+), (.+)$/, ["Diapositive $1 / $2, $3", "Diapositiva $1 / $2, $3"], "own"],
    [/^Slide text (\d+)%$/, ["Texte des diapositives $1 %", "Texto de las diapositivas $1 %"]],
    [/^(\d+) of (\d+) pages in this presentation$/, ["$1 sur $2 pages de cette pr\xE9sentation", "$1 de $2 p\xE1ginas de esta presentaci\xF3n"]],
    [/^Show (.+) in the flow$/, ["Montrer $1 dans le d\xE9roul\xE9", "Mostrar $1 en el recorrido"], "own"],
    [/^Go to (.+)$/, ["Aller \xE0 $1", "Ir a $1"], "own"],
    [/^Next: (.+)$/, ["Suivante : $1", "Siguiente: $1"], "own"],
    [/^(.+) front page$/, ["Page d\u2019accueil de $1", "P\xE1gina de inicio de $1"], "own"],
    [/^(\d+) more on this slide$/, ["Encore $1 sur cette diapositive", "$1 m\xE1s en esta diapositiva"]]
  ];

  // apps/bridge/src/carried/present-words-french-spanish.ts
  var names = { cutPresentWordsFrenchSpanish: { SHOW_WORDS: SHOW_WORDS, SHOW_FRAMES: SHOW_FRAMES } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/present-words-french-spanish.ts", "carried": ["cutPresentWordsFrenchSpanish"], "dropped": [], "where": [] });
})();
