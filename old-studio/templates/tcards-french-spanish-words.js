// Made by tools/bridge.mjs from apps/bridge/src/carried/tcards-french-spanish-words.ts: not written by hand. It hangs what the moved part offers on the old shared name.
(function() {
  "use strict";
  // apps/bridge/src/index.ts
  var isHolder = function(x) { return (typeof x === "object" || typeof x === "function") && x !== null };
  function carry(shared, offered, list) {
    if (!isHolder(shared)) throw new Error("The bridge (".concat(list.from, "): the old shared name is not there."));
    var offers = Object.keys(offered);
    for (var i = 0; i < offers.length; i += 1) {
      var name = offers[i];
      if (!list.carried.includes(name) && !list.dropped.includes(name)) {
        throw new Error("The bridge (".concat(list.from, '): "').concat(name, '" is not on the list of what existed. The bridge only carries what existed: nothing new is written against it.'));
      }
    }
    var order = list.carried.slice().sort(function(a, b) { return a.split(".").length - b.split(".").length || (a < b ? -1 : a > b ? 1 : 0) });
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

  // packages/ground-keeping/src/tcards-looks-used-last.ts
  function looksUsedLast(ask) {
    var LATELY = "portal.lately", KEPT = 24;
    var LOOK = /^(f\.(b|i|u|s|al|an|font|pt|wrap|ind|fill|c|hl|fw|case|dir|list|lh)|nf\.(k|p|d|cur|th|ng)|cv\.k|cs|bd)$/;
    function lately(put) {
      var l = null;
      try {
        l = JSON.parse(ask.small().getItem(LATELY) || "null");
      } catch (e) {
      }
      l = (Array.isArray(l) ? l : []).filter(function(x) {
        return Array.isArray(x) && x.length === 2 && LOOK.test(x[0]) && (typeof x[1] === "number" ? isFinite(x[1]) : typeof x[1] === "string" && x[1].length <= 80);
      });
      if (put) {
        l = [put].concat(l.filter(function(x) {
          return x[0] !== put[0] || x[1] !== put[1] && !/^(f\.(pt|ind|lh)|nf\.d)$/.test(x[0]);
        })).filter(function(x, i, a) {
          return i < KEPT || !a.slice(0, i).some(function(y) {
            return y[0] === x[0];
          });
        });
        try {
          ask.small().setItem(LATELY, JSON.stringify(l));
        } catch (e) {
        }
      }
      return l;
    }
    return { LOOK: LOOK, lately: lately };
  }

  // packages/ground-words/src/tcards-french-spanish-words.ts
  var TCARDS_WORDS = [
    ["Looking for changes you have not saved\u2026", "Recherche de modifications non enregistr\xE9es\u2026", "Buscando cambios sin guardar\u2026"],
    ["You have changes that are not saved, from", "Vous avez des modifications non enregistr\xE9es, depuis", "Tiene cambios sin guardar, desde"],
    ["Go on", "Continuer", "Continuar"],
    ["Let them go", "Les abandonner", "Descartarlos"],
    ["A new sheet that is not saved, from", "Une nouvelle feuille n\u2019est pas enregistr\xE9e, depuis", "Una hoja nueva sin guardar, desde"],
    ["A new sheet that is not saved", "Une nouvelle feuille non enregistr\xE9e", "Una hoja nueva sin guardar"],
    ["Let it go", "L\u2019abandonner", "Descartarla"],
    ["Your changes are back. Save keeps them.", "Vos modifications sont revenues. Enregistrer les garde.", "Sus cambios han vuelto. Guardar los conserva."],
    ["Bringing your changes back\u2026", "Vos modifications reviennent\u2026", "Recuperando sus cambios\u2026"],
    ["This data source was changed since. What you typed before does not fit it any more:", "Cette source a chang\xE9 depuis. Ce que vous aviez saisi ne lui correspond plus :", "Esta fuente ha cambiado desde entonces. Lo que escribi\xF3 antes ya no encaja en ella:"],
    ["This data source was changed since. What was changed before does not fit it any more.", "Cette source a chang\xE9 depuis. Ce qui avait \xE9t\xE9 modifi\xE9 ne lui correspond plus.", "Esta fuente ha cambiado desde entonces. Lo que se modific\xF3 antes ya no encaja en ella."],
    ["This browser had no room for the last thing you typed: it was not kept.", "Ce navigateur n\u2019avait plus de place pour votre derni\xE8re saisie : elle n\u2019a pas \xE9t\xE9 gard\xE9e.", "Este navegador no ten\xEDa sitio para lo \xFAltimo que escribi\xF3: no se ha conservado."],
    ["This browser has no room to keep what is not saved: press Save.", "Ce navigateur n\u2019a plus de place pour garder ce qui n\u2019est pas enregistr\xE9 : enregistrez.", "Este navegador no tiene sitio para conservar lo que no est\xE1 guardado: guarde."],
    ["1 cell holds a word that is neither yes nor no: it keeps its word. Press again to put the tick on.", "1 cellule contient un mot qui n\u2019est ni oui ni non : elle garde son mot. Appuyez de nouveau pour mettre la coche.", "1 celda contiene una palabra que no es ni s\xED ni no: conserva su palabra. Pulse de nuevo para poner la marca."],
    ["more rows are not printed.", "autres lignes ne sont pas imprim\xE9es.", "filas m\xE1s no se imprimen."],
    ["1 more row is not printed.", "1 autre ligne n\u2019est pas imprim\xE9e.", "1 fila m\xE1s no se imprime."],
    ["Download writes every row.", "T\xE9l\xE9charger \xE9crit toutes les lignes.", "Descargar escribe todas las filas."],
    ["Only this value", "Cette valeur seulement", "Solo este valor"],
    ["Not this value", "Sauf cette valeur", "Este valor no"],
    ["This column has a filter of another kind: take it off first.", "Cette colonne a un filtre d\u2019un autre genre : retirez-le d\u2019abord.", "Esta columna tiene un filtro de otro tipo: qu\xEDtelo primero."],
    ["It is the only value of this column.", "C\u2019est la seule valeur de cette colonne.", "Es el \xFAnico valor de esta columna."],
    ["Clear the words", "Effacer les mots", "Borrar las palabras"],
    ["Clear the look", "Effacer l\u2019aspect", "Borrar el aspecto"],
    ["Clear all of it", "Tout effacer", "Borrar todo"],
    ["More forms\u2026", "Autres formats\u2026", "M\xE1s formatos\u2026"],
    ["More looks\u2026", "Autres aspects\u2026", "M\xE1s aspectos\u2026"],
    ["Set the width\u2026", "R\xE9gler la largeur\u2026", "Fijar el ancho\u2026"],
    ["Set the height\u2026", "R\xE9gler la hauteur\u2026", "Fijar el alto\u2026"],
    ["Sort and filter", "Trier et filtrer", "Ordenar y filtrar"],
    ["Format cells\u2026", "Format des cellules\u2026", "Formato de celdas\u2026"],
    ["Offer words from this column", "Proposer les mots de cette colonne", "Ofrecer palabras de esta columna"],
    ["Filter this column\u2026", "Filtrer cette colonne\u2026", "Filtrar esta columna\u2026"],
    ["Filter buttons", "Boutons de filtre", "Botones de filtro"],
    ["Build a formula\u2026", "Construire une formule\u2026", "Crear una f\xF3rmula\u2026"],
    ["This column", "Cette colonne", "Esta columna"],
    ["By a code", "Par un code", "Con un c\xF3digo"],
    ["Ready codes", "Codes tout pr\xEAts", "C\xF3digos listos"],
    ["Write it so", "L\u2019\xE9crire ainsi", "Escribirlo as\xED"],
    ["It shows:", "Il s\u2019affiche :", "Se muestra:"],
    ["No form here has this part:", "Aucun format d\u2019ici n\u2019a cette partie :", "Ning\xFAn formato de aqu\xED tiene esta parte:"],
    ["Paste only", "Coller seulement", "Pegar solo"],
    ["The values", "Les valeurs", "Los valores"],
    ["Turned", "En tournant", "Girado"],
    ["Look copied: it stays in hand until Escape.", "Aspect copi\xE9 : il reste en main jusqu\u2019\xE0 \xC9chap.", "Aspecto copiado: sigue en mano hasta Escape."],
    ["The data is as it was; how the sheet looks is kept.", "Les donn\xE9es n\u2019ont pas chang\xE9 ; l\u2019aspect de la feuille est enregistr\xE9.", "Los datos siguen igual; se guarda el aspecto de la hoja."],
    ["A column without a heading is now called", "Une colonne sans titre s\u2019appelle d\xE9sormais", "Una columna sin t\xEDtulo se llama ahora"],
    ["Columns without a heading are now called", "Des colonnes sans titre s\u2019appellent d\xE9sormais", "Unas columnas sin t\xEDtulo se llaman ahora"],
    ["This is the total row: a figure typed here is no row of the data.", "C\u2019est la ligne de total : un chiffre saisi ici n\u2019est pas une ligne des donn\xE9es.", "Esta es la fila de total: una cifra escrita aqu\xED no es una fila de los datos."],
    ["The total row stays the last row.", "La ligne de total reste la derni\xE8re ligne.", "La fila de total sigue siendo la \xFAltima."],
    ["There is nothing to paste. Nothing was changed.", "Il n\u2019y a rien \xE0 coller. Rien n\u2019a \xE9t\xE9 modifi\xE9.", "No hay nada que pegar. No se ha cambiado nada."],
    ["The values are pasted. Copied, not moved.", "Les valeurs sont coll\xE9es. Copi\xE9es, non d\xE9plac\xE9es.", "Los valores est\xE1n pegados. Copiados, no movidos."],
    ["A picture cannot stand in a cell yet. Nothing was changed.", "Une image ne peut pas encore se placer dans une cellule. Rien n\u2019a \xE9t\xE9 modifi\xE9.", "Una imagen a\xFAn no puede ponerse en una celda. No se ha cambiado nada."],
    ["Group", "Grouper", "Agrupar"],
    ["Ungroup", "D\xE9grouper", "Desagrupar"],
    ["Group the rows", "Grouper les lignes", "Agrupar las filas"],
    ["Group the columns", "Grouper les colonnes", "Agrupar las columnas"],
    ["Ungroup the rows", "D\xE9grouper les lignes", "Desagrupar las filas"],
    ["Ungroup the columns", "D\xE9grouper les colonnes", "Desagrupar las columnas"],
    ["Chosen lines", "La s\xE9lection", "La selecci\xF3n"],
    ["Every group", "Tous les groupes", "Todos los grupos"],
    ["The other columns are folded away: open a group first.", "Les autres colonnes sont repli\xE9es : d\xE9pliez d\u2019abord un groupe.", "Las dem\xE1s columnas est\xE1n plegadas: abra antes un grupo."],
    ["It holds every column that shows: show another one first.", "Il contient toutes les colonnes affich\xE9es : affichez-en d\u2019abord une autre.", "Contiene todas las columnas visibles: muestre antes otra."],
    ["Group rows or columns first.", "Groupez d\u2019abord des lignes ou des colonnes.", "Agrupe primero filas o columnas."],
    ["No group is chosen.", "Aucun groupe n\u2019est choisi.", "No hay ning\xFAn grupo elegido."],
    ["These are a group already.", "C\u2019est d\xE9j\xE0 un groupe.", "Ya son un grupo."],
    ["Merged cells stand in the way. Press again to take them apart, each row with its word, and group.", "Des cellules fusionn\xE9es g\xEAnent. Appuyez encore pour les s\xE9parer, chaque ligne avec son mot, et grouper.", "Hay celdas combinadas en medio. Pulse otra vez para separarlas, cada fila con su palabra, y agrupar."],
    ["The merged cells are taken apart too, each row with its word.", "Les cellules fusionn\xE9es sont s\xE9par\xE9es aussi, chaque ligne avec son mot.", "Las celdas combinadas tambi\xE9n se separan, cada fila con su palabra."],
    ["Choose rows under the headings to group them.", "Choisissez des lignes sous les titres pour les grouper.", "Elija filas bajo los t\xEDtulos para agruparlas."],
    ["These would cut through a group that stands there: ungroup it first.", "Elles couperaient un groupe d\xE9j\xE0 en place : d\xE9groupez-le d\u2019abord.", "Cortar\xEDan un grupo que ya est\xE1 ah\xED: desagr\xFApelo primero."],
    ["Groups stand seven deep at the most.", "Sept groupes au plus s\u2019embo\xEEtent.", "Como m\xE1ximo, siete grupos uno dentro de otro."],
    ["A merged cell stands half in it: split it first, or choose all of it.", "Une cellule fusionn\xE9e n\u2019y est qu\u2019\xE0 moiti\xE9 : scindez-la d\u2019abord, ou choisissez-la en entier.", "Una celda combinada queda a medias: sep\xE1rela primero o el\xEDjala entera."],
    ["The rows are grouped by a column: take that off first.", "Les lignes sont group\xE9es par une colonne : retirez d\u2019abord ce groupement.", "Las filas est\xE1n agrupadas por una columna: quite eso primero."],
    ["Rows grouped by hand keep their places: ungroup them first.", "Les lignes group\xE9es \xE0 la main gardent leur place : d\xE9groupez-les d\u2019abord.", "Las filas agrupadas a mano conservan su lugar: desagr\xFApelas primero."],
    ["The rows are grouped by a column. Press again to take that off and group these rows.", "Les lignes sont group\xE9es par une colonne. Appuyez encore pour retirer ce groupement et grouper ces lignes.", "Las filas est\xE1n agrupadas por una columna. Pulse otra vez para quitarlo y agrupar estas filas."],
    ["Rows are grouped by hand. Press again to take those groups off and group by the column.", "Des lignes sont group\xE9es \xE0 la main. Appuyez encore pour retirer ces groupes et grouper par la colonne.", "Hay filas agrupadas a mano. Pulse otra vez para quitar esos grupos y agrupar por la columna."],
    ["The groups of rows went with the rows of the older file.", "Les groupes de lignes sont partis avec les lignes de l\u2019ancien fichier.", "Los grupos de filas se fueron con las filas del archivo anterior."],
    ["Fold rows", "Replier les lignes", "Plegar filas"],
    ["Open rows", "D\xE9plier les lignes", "Abrir filas"],
    ["Fold columns", "Replier les colonnes", "Plegar columnas"],
    ["Open columns", "D\xE9plier les colonnes", "Abrir columnas"],
    ["Fold every group of rows", "Replier tous les groupes de lignes", "Plegar todos los grupos de filas"],
    ["Open every group of rows", "D\xE9plier tous les groupes de lignes", "Abrir todos los grupos de filas"],
    ["Fold every group of columns", "Replier tous les groupes de colonnes", "Plegar todos los grupos de columnas"],
    ["Open every group of columns", "D\xE9plier tous les groupes de colonnes", "Abrir todos los grupos de columnas"],
    ["Fold the rows from depth", "Replier les lignes \xE0 partir du niveau", "Plegar las filas desde el nivel"],
    ["Fold the columns from depth", "Replier les colonnes \xE0 partir du niveau", "Plegar las columnas desde el nivel"],
    ["The group it stands in was opened.", "Le groupe o\xF9 elle se trouve a \xE9t\xE9 d\xE9pli\xE9.", "Se abri\xF3 el grupo en el que est\xE1."],
    ["The groups it stands in were opened.", "Les groupes o\xF9 elle se trouve ont \xE9t\xE9 d\xE9pli\xE9s.", "Se abrieron los grupos en los que est\xE1."],
    ["It stands first already.", "C\u2019est d\xE9j\xE0 la premi\xE8re place.", "Ya est\xE1 en primer lugar."],
    ["It stands last already.", "C\u2019est d\xE9j\xE0 la derni\xE8re place.", "Ya est\xE1 en \xFAltimo lugar."],
    ["Choose two cells or more to merge them.", "Choisissez au moins deux cellules \xE0 fusionner.", "Elija al menos dos celdas para combinarlas."],
    ["A file\u2019s rows hold a value in every cell: only a sheet made by hand merges cells.", "Les lignes d\u2019un fichier ont une valeur par cellule : seule une feuille faite \xE0 la main fusionne des cellules.", "Las filas de un archivo tienen un valor en cada celda: solo una hoja hecha a mano combina celdas."],
    ["No merged cell is chosen.", "Aucune cellule fusionn\xE9e n\u2019est choisie.", "No hay ninguna celda combinada elegida."],
    ["Nothing is hidden.", "Rien n\u2019est masqu\xE9.", "No hay nada oculto."],
    ["Choose two columns or more.", "Choisissez au moins deux colonnes.", "Elija al menos dos columnas."],
    ["Choose two rows or more.", "Choisissez au moins deux lignes.", "Elija al menos dos filas."],
    ["All of it is chosen: choose the rows or the columns to take out.", "Tout est choisi : choisissez les lignes ou les colonnes \xE0 supprimer.", "Todo est\xE1 elegido: elija las filas o las columnas que quiere quitar."],
    ["Row below", "Ligne en dessous", "Fila debajo"],
    ["Column left", "Colonne \xE0 gauche", "Columna izquierda"],
    ["Column right", "Colonne \xE0 droite", "Columna derecha"],
    ["Fit width", "Ajuster la largeur", "Ajustar ancho"],
    ["Fit height", "Ajuster la hauteur", "Ajustar alto"],
    ["Even columns", "Colonnes \xE9gales", "Columnas iguales"],
    ["Even rows", "Lignes \xE9gales", "Filas iguales"],
    ["Set all", "Tout remplir", "Poner en todas"],
    ["Sort A to Z", "Trier de A \xE0 Z", "Ordenar de A a Z"],
    ["Sort Z to A", "Trier de Z \xE0 A", "Ordenar de Z a A"],
    ["Hide the row", "Masquer la ligne", "Ocultar la fila"],
    ["Hide the column", "Masquer la colonne", "Ocultar la columna"],
    ["A rule", "Une r\xE8gle", "Una regla"],
    ["Small chart", "Petit graphique", "Gr\xE1fico peque\xF1o"],
    ["They differ", "Ils diff\xE8rent", "Son distintos"],
    ["Accounting", "Comptable", "Contable"],
    ["Scientific", "Scientifique", "Cient\xEDfico"],
    ["Fraction", "Fraction", "Fracci\xF3n"],
    ["Duration", "Dur\xE9e", "Duraci\xF3n"],
    ["Your own", "Le v\xF4tre", "El suyo"],
    ["Weekday", "Jour nomm\xE9", "D\xEDa escrito"],
    ["Full month", "Mois entier", "Mes entero"],
    ["Seconds", "Secondes", "Segundos"],
    ["Minutes", "Minutes", "Minutos"],
    ["Halves", "Demis", "Medios"],
    ["Quarters", "Quarts", "Cuartos"],
    ["Eighths", "Huiti\xE8mes", "Octavos"],
    ["Tenths", "Dixi\xE8mes", "D\xE9cimos"],
    ["Up to two digits", "Jusqu\u2019\xE0 deux chiffres", "Hasta dos cifras"],
    ["Fraction as", "Fraction en", "Fracci\xF3n en"],
    ["Duration as", "Dur\xE9e en", "Duraci\xF3n en"],
    ["Words before", "Mots avant", "Palabras antes"],
    ["Words after", "Mots apr\xE8s", "Palabras despu\xE9s"],
    ["A space typed here shows.", "Une espace tap\xE9e ici se voit.", "Un espacio escrito aqu\xED se ve."],
    ["At an angle, upward", "En biais, vers le haut", "En \xE1ngulo, hacia arriba"],
    ["At an angle, downward", "En biais, vers le bas", "En \xE1ngulo, hacia abajo"],
    ["Cell style", "Style de cellule", "Estilo de celda"],
    ["Good", "Bon", "Bueno"],
    ["Bad", "Mauvais", "Malo"],
    ["Input", "Saisie", "Entrada"],
    ["No sign", "Sans symbole", "Sin s\xEDmbolo"],
    ["The app\u2019s own", "Celui de l\u2019application", "El de la aplicaci\xF3n"],
    ["Another\u2026", "Un autre\u2026", "Otro\u2026"],
    ["Wrap and borders", "Renvoi et bordures", "Ajuste y bordes"],
    ["Wrap", "Retour \xE0 la ligne", "Ajustar texto"],
    ["Under", "En dessous", "Debajo"],
    ["Left edge", "Bord gauche", "Borde izquierdo"],
    ["Right edge", "Bord droit", "Borde derecho"],
    ["Fill colour", "Couleur de fond", "Color de relleno"],
    ["Line colour", "Couleur du trait", "Color de l\xEDnea"],
    ["Line width", "\xC9paisseur du trait", "Grosor de l\xEDnea"],
    ["The look", "L\u2019aspect", "El aspecto"],
    ["Copy look", "Copier l\u2019aspect", "Copiar aspecto"],
    ["Clear look", "Effacer l\u2019aspect", "Borrar aspecto"],
    ["Money\u2019s sign", "Symbole mon\xE9taire", "S\xEDmbolo monetario"],
    ["Three letters", "Trois lettres", "Tres letras"],
    ["Where it is", "Quand c\u2019est", "Cuando es"],
    ["Parts of the table", "Parties du tableau", "Partes de la tabla"],
    ["By column", "Par colonne", "Por columna"],
    ["Open all", "Tout ouvrir", "Abrir todo"],
    ["Shut all", "Tout fermer", "Cerrar todo"],
    ["Group the rows by a column first.", "Groupez d\u2019abord les lignes par une colonne.", "Agrupe primero las filas por una columna."],
    ["A to Z", "De A \xE0 Z", "De A a Z"],
    ["Z to A", "De Z \xE0 A", "De Z a A"],
    ["To the left", "Vers la gauche", "Hacia la izquierda"],
    ["To the right", "Vers la droite", "Hacia la derecha"],
    ["Further up", "Plus haut", "M\xE1s arriba"],
    ["Further down", "Plus bas", "M\xE1s abajo"],
    ["Cut: paste it here or into any spreadsheet program.", "Coup\xE9 : collez-le ici ou dans un tableur.", "Cortado: p\xE9guelo aqu\xED o en cualquier hoja de c\xE1lculo."],
    ["This browser did not let the page copy: press Ctrl+X.", "Ce navigateur n\u2019a pas laiss\xE9 la page copier : appuyez sur Ctrl+X.", "Este navegador no dej\xF3 copiar a la p\xE1gina: pulse Ctrl+X."],
    ["Look\u2026", "Aspect\u2026", "Aspecto\u2026"],
    ["Number\u2026", "Nombre\u2026", "N\xFAmero\u2026"],
    ["Colour by value\u2026", "Couleur par valeur\u2026", "Color por valor\u2026"],
    ["Set all\u2026", "Tout remplir\u2026", "Poner en todas\u2026"],
    ["1 figure", "1 chiffre", "1 cifra"],
    ["Strike", "Barr\xE9", "Tachado"],
    ["Colour of the words", "Couleur des mots", "Color de las palabras"],
    ["Each word", "Chaque mot", "Cada palabra"],
    ["Slant up", "Biais haut", "Sesgo arriba"],
    ["Slant down", "Biais bas", "Sesgo abajo"],
    ["Apart", "S\xE9par\xE9s", "Separados"],
    ["Thousands", "Milliers", "Miles"],
    ["Red brackets", "Parenth. rouges", "Par\xE9nt. rojos"],
    ["Choose a style", "Choisir un style", "Elegir un estilo"],
    ["Colour the figures by", "Colorer les chiffres par", "Colorear las cifras por"],
    ["Holds", "Contient", "Contiene"],
    ["Copy and paste", "Copier et coller", "Copiar y pegar"],
    ["Find and fill", "Trouver, remplir", "Buscar y rellenar"],
    ["Move and hide", "D\xE9placer et masquer", "Mover y ocultar"],
    ["Light\u2060", "Maigre", "Fina"],
    ["Left\u2060", "\xC0 gauche", "Izquierda"],
    ["Brackets\u2060", "Parenth\xE8se", "Par\xE9ntesis"],
    ["Capitals\u2060", "Majuscules", "May\xFAsculas"],
    ["Regular", "Normal", "Normal"],
    ["Semi-bold", "Demi-gras", "Semi-negrita"],
    ["Add up where", "Total si", "Sumar si"],
    ["Count where", "Compter si", "Contar si"],
    ["Average where", "Moyenne si", "Promedio si"],
    ["Two digits", "Deux chiffres", "Dos cifras"],
    ["Top, bottom", "Hauts, bas", "Altos, bajos"],
    ["Lower case", "Minuscules", "Min\xFAsculas"],
    ["Look up\u2060", "Rechercher", "Buscar"],
    ["In one press", "En un clic", "Con un clic"],
    ["Largest where", "Maximum si", "M\xE1ximo si"],
    ["Smallest where", "Minimum si", "M\xEDnimo si"],
    ["What to tidy", "Quoi ranger", "Qu\xE9 ordenar"],
    ["Fill these too", "Remplir aussi", "Rellenar tambi\xE9n"],
    ["n/a, unknown", "n/a, inconnu", "n/a, desconocido"],
    ["Sentence", "Phrase", "Frase"],
    ["A part", "Une partie", "Una parte"],
    ["Another cell", "Autre cellule", "Otra celda"],
    ["More than", "Plus de", "M\xE1s de"],
    ["Equal to", "\xC9gal \xE0", "Igual a"],
    ["Is not", "Diff\xE9rent", "Distinto"],
    ["No decimal", "Sans d\xE9cimale", "Sin decimal"],
    ["1 decimal", "1 d\xE9cimale", "1 decimal"],
    ["2 decimals", "2 d\xE9cimales", "2 decimales"],
    ["The list", "La liste", "La lista"],
    // a data source whose data is not changed on its page
    ["A newer file keeps the look of a column, not of a row: choose columns, or the row of headings.", "Un fichier plus r\xE9cent garde l\u2019aspect d\u2019une colonne, pas d\u2019une ligne : choisissez des colonnes, ou la ligne des titres.", "Un archivo m\xE1s nuevo conserva el aspecto de una columna, no el de una fila: elija columnas, o la fila de encabezados."],
    ["A small chart needs two columns of figures beside it.", "Un petit graphique a besoin de deux colonnes de chiffres \xE0 c\xF4t\xE9 de lui.", "Un gr\xE1fico peque\xF1o necesita dos columnas de cifras a su lado."],
    ["Look is open: here a look goes on whole columns.", "Aspect est ouvert : ici, un aspect s\u2019applique \xE0 des colonnes enti\xE8res.", "Aspecto est\xE1 abierto: aqu\xED un aspecto se aplica a columnas enteras."],
    ["A dashboard draws on it now, so its data is kept. These words can be copied:", "Un tableau de bord y puise maintenant, ses donn\xE9es sont donc conserv\xE9es. Ces mots peuvent \xEAtre copi\xE9s :", "Un panel la usa ahora, por eso sus datos se conservan. Estas palabras se pueden copiar:"],
    ["A chart draws on it now, so its data is kept. These words can be copied:", "Un graphique y puise maintenant, ses donn\xE9es sont donc conserv\xE9es. Ces mots peuvent \xEAtre copi\xE9s :", "Un gr\xE1fico la usa ahora, por eso sus datos se conservan. Estas palabras se pueden copiar:"],
    ["Copy them", "Les copier", "Copiarlas"],
    ["Its look can be changed.", "Son aspect peut \xEAtre modifi\xE9.", "Su aspecto se puede cambiar."],
    ["Its data is kept as it was brought in.", "Ses donn\xE9es restent telles qu\u2019elles ont \xE9t\xE9 import\xE9es.", "Sus datos se conservan tal como se trajeron."],
    ["Its data is kept as it was brought in, because a chart on a slide or another page reads it.", "Ses donn\xE9es restent telles qu\u2019elles ont \xE9t\xE9 import\xE9es, car un graphique d\u2019une diapositive ou d\u2019une autre page les lit.", "Sus datos se conservan tal como se trajeron, porque los lee un gr\xE1fico de una diapositiva o de otra p\xE1gina."],
    ["Its data is kept as it was brought in, because charts on slides or other pages read it.", "Ses donn\xE9es restent telles qu\u2019elles ont \xE9t\xE9 import\xE9es, car des graphiques de diapositives ou d\u2019autres pages les lisent.", "Sus datos se conservan tal como se trajeron, porque los leen gr\xE1ficos de diapositivas o de otras p\xE1ginas."],
    ["To change it, copy this data source or correct the file.", "Pour les modifier, copiez cette source de donn\xE9es ou corrigez le fichier.", "Para cambiarlos, copie esta fuente de datos o corrija el archivo."],
    ["To change it, correct the file and bring it in again.", "Pour les modifier, corrigez le fichier et importez-le de nouveau.", "Para cambiarlos, corrija el archivo y vuelva a traerlo."],
    ["Copy this data source", "Copier cette source de donn\xE9es", "Copiar esta fuente de datos"],
    ["Save the look", "Enregistrer l\u2019aspect", "Guardar el aspecto"],
    ["The look is kept: this data source shows it from now on.", "L\u2019aspect est enregistr\xE9 : cette source de donn\xE9es le montre d\xE9sormais.", "El aspecto se ha guardado: esta fuente de datos lo muestra desde ahora."],
    ["Here a look goes on the whole column: a newer file keeps it by its column, and could not keep that of one cell.", "Ici, un aspect s\u2019applique \xE0 toute la colonne : un fichier plus r\xE9cent le garde par sa colonne et ne pourrait pas garder celui d\u2019une seule cellule.", "Aqu\xED un aspecto se aplica a toda la columna: un archivo m\xE1s nuevo lo conserva por su columna y no podr\xEDa conservar el de una sola celda."],
    ["Here a look goes on whole columns: a newer file could not keep that of one row.", "Ici, un aspect s\u2019applique \xE0 des colonnes enti\xE8res : un fichier plus r\xE9cent ne pourrait pas garder celui d\u2019une seule ligne.", "Aqu\xED un aspecto se aplica a columnas enteras: un archivo m\xE1s nuevo no podr\xEDa conservar el de una sola fila."],
    ["A formula", "Une formule", "Una f\xF3rmula"],
    ["A column is made here: the cells of the data source stay as they are.", "Une colonne se fait ici : les cellules de la source de donn\xE9es restent telles quelles.", "Aqu\xED se hace una columna: las celdas de la fuente de datos quedan como est\xE1n."],
    ["A column is made here, so the cells stay as they are. To change them, press Save or Cancel, then Edit.", "Une colonne se fait ici, les cellules restent donc telles quelles. Pour les modifier, appuyez sur Enregistrer ou Annuler, puis sur Modifier.", "Aqu\xED se hace una columna, as\xED que las celdas quedan como est\xE1n. Para cambiarlas, pulse Guardar o Cancelar y luego Editar."],
    ["Its table as the app reads it. A column is made here: the sheet itself stays as it is.", "Son tableau tel que l\u2019application le lit. Une colonne se fait ici : la feuille elle-m\xEAme reste telle quelle.", "Su tabla tal como la lee la aplicaci\xF3n. Aqu\xED se hace una columna: la hoja misma queda como est\xE1."],
    ["This sheet is not one table from its first row on. Press Add a column, then Calculate: the column is made on its table.", "Cette feuille n\u2019est pas un seul tableau d\xE8s sa premi\xE8re ligne. Appuyez sur Ajouter une colonne, puis Calculer : la colonne se fait sur son tableau.", "Esta hoja no es una sola tabla desde su primera fila. Pulse A\xF1adir una columna y luego Calcular: la columna se hace en su tabla."],
    ["Here a column is made: the look of the others is changed in Edit.", "Ici se fait une colonne : l\u2019aspect des autres se change dans Modifier.", "Aqu\xED se hace una columna: el aspecto de las dem\xE1s se cambia en Editar."],
    ["The column is kept: it is worked out again when the figures change.", "La colonne est enregistr\xE9e : elle est recalcul\xE9e quand les chiffres changent.", "La columna se ha guardado: se vuelve a calcular cuando cambian las cifras."],
    ["Its look can be changed, and columns added.", "Son aspect peut \xEAtre modifi\xE9 et des colonnes ajout\xE9es.", "Su aspecto se puede cambiar y se pueden a\xF1adir columnas."],
    ["Add a column worked out by a formula", "Ajouter une colonne calcul\xE9e par une formule", "A\xF1adir una columna calculada con una f\xF3rmula"],
    ["The formula of this column", "La formule de cette colonne", "La f\xF3rmula de esta columna"],
    ["Working out the new figures\u2026", "Calcul des nouveaux chiffres\u2026", "Calculando las nuevas cifras\u2026"],
    ["The column is kept: a newer file works it out again.", "La colonne est enregistr\xE9e : un fichier plus r\xE9cent la recalcule.", "La columna se ha guardado: un archivo m\xE1s nuevo la vuelve a calcular."],
    ["A column without a formula was left out.", "Une colonne sans formule a \xE9t\xE9 laiss\xE9e de c\xF4t\xE9.", "Una columna sin f\xF3rmula se ha dejado fuera."],
    ["Save the new column first: its formula reads the rows in the order of the data source.", "Enregistrez d\u2019abord la nouvelle colonne : sa formule lit les lignes dans l\u2019ordre de la source de donn\xE9es.", "Guarde antes la columna nueva: su f\xF3rmula lee las filas en el orden de la fuente de datos."],
    ["A data source holds up to twelve columns of your own. Remove one first.", "Une source de donn\xE9es contient jusqu\u2019\xE0 douze colonnes \xE0 vous. Retirez-en une d\u2019abord.", "Una fuente de datos admite hasta doce columnas propias. Quite una antes."],
    ["This column is worked out by its formula: a value is not typed in it. Change the formula, and every row follows.", "Cette colonne est calcul\xE9e par sa formule : on n\u2019y saisit pas de valeur. Modifiez la formule et chaque ligne suit.", "Esta columna se calcula con su f\xF3rmula: no se escribe un valor en ella. Cambie la f\xF3rmula y todas las filas la siguen."],
    ["A formula here reads columns, not one cell: a newer file has another value there. Type the figure itself, or use the whole column.", "Ici, une formule lit des colonnes, pas une seule cellule : un fichier plus r\xE9cent y a une autre valeur. Saisissez le chiffre lui-m\xEAme ou utilisez toute la colonne.", "Aqu\xED una f\xF3rmula lee columnas, no una sola celda: un archivo m\xE1s nuevo tiene ah\xED otro valor. Escriba la cifra misma o use toda la columna."],
    ["A formula cannot read its own column.", "Une formule ne peut pas lire sa propre colonne.", "Una f\xF3rmula no puede leer su propia columna."],
    ["A formula here reads the columns of this data source. To use another one, join the two by a column they both have.", "Ici, une formule lit les colonnes de cette source de donn\xE9es. Pour en utiliser une autre, joignez les deux par une colonne commune.", "Aqu\xED una f\xF3rmula lee las columnas de esta fuente de datos. Para usar otra, una las dos por una columna que ambas tengan."],
    ["This formula cannot be read: look at its quotes and brackets.", "Cette formule est illisible : v\xE9rifiez ses guillemets et ses parenth\xE8ses.", "Esta f\xF3rmula no se puede leer: revise sus comillas y par\xE9ntesis."],
    ["This formula reads a column that is not there.", "Cette formule lit une colonne qui n\u2019existe pas.", "Esta f\xF3rmula lee una columna que no est\xE1."],
    ["Worked out for every row:", "Calcul\xE9 pour chaque ligne :", "Calculado para cada fila:"],
    [", every row", ", toutes les lignes", ", todas las filas"],
    [", the row above", ", la ligne au-dessus", ", la fila de arriba"],
    [", so far", ", jusqu\u2019ici", ", hasta aqu\xED"],
    ["This formula gives words now.", "Cette formule donne maintenant des mots.", "Esta f\xF3rmula da ahora palabras."],
    ["This formula gives figures now.", "Cette formule donne maintenant des chiffres.", "Esta f\xF3rmula da ahora cifras."]
  ];
  var TCARDS_FRAMES = [
    [/^Its data is kept as it was brought in, because (.+), (.+) and (\d+) more read it\.$/, ["Ses donn\xE9es restent telles qu\u2019elles ont \xE9t\xE9 import\xE9es, car $1, $2 et $3 de plus les lisent.", "Sus datos se conservan tal como se trajeron, porque los leen $1, $2 y $3 m\xE1s."], "own"],
    [/^Its data is kept as it was brought in, because (.+) and (.+) read it\.$/, ["Ses donn\xE9es restent telles qu\u2019elles ont \xE9t\xE9 import\xE9es, car $1 et $2 les lisent.", "Sus datos se conservan tal como se trajeron, porque los leen $1 y $2."], "own"],
    [/^Its data is kept as it was brought in, because (.+) reads it\.$/, ["Ses donn\xE9es restent telles qu\u2019elles ont \xE9t\xE9 import\xE9es, car $1 les lit.", "Sus datos se conservan tal como se trajeron, porque los lee $1."], "own"]
  ];

  // apps/bridge/src/carried/tcards-french-spanish-words.ts
  var names = { cutTcardsFrenchSpanishWords: { TCARDS_WORDS: TCARDS_WORDS, TCARDS_FRAMES: TCARDS_FRAMES, looksUsedLast: looksUsedLast } };

  // apps/bridge/src/the-bridge.ts
  carry(typeof window !== "undefined" ? window.PORTAL = window.PORTAL || {} : globalThis.PORTAL = globalThis.PORTAL || {}, names, { "from": "apps/bridge/src/carried/tcards-french-spanish-words.ts", "carried": ["cutTcardsFrenchSpanishWords"], "dropped": [], "where": [] });
})();
