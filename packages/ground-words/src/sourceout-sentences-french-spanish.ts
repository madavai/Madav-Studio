// A data source handed on as a file or on paper: what goes in and what stays out, in three languages; then the sentences with figures in them.
import type { Frame, Said } from './languages.ts';

export const SOURCEOUT_WORDS: readonly Said[] = [
  ["CSV", "CSV", "CSV"], ["What goes in", "Ce qui y va", "Qué contiene"], ["What shows", "Ce qui s’affiche", "Lo que se ve"], ["The cells chosen", "Les cellules choisies", "Las celdas elegidas"],
  ["Choose cells in the sheet first.", "Choisissez d’abord des cellules dans la feuille.", "Elija primero celdas en la hoja."],
  ["The ranges chosen do not make one block. Choose one range.", "Les plages choisies ne forment pas un seul bloc. Choisissez une seule plage.", "Los rangos elegidos no forman un solo bloque. Elija un solo rango."],
  ["Nothing is hidden or filtered out.", "Rien n’est masqué ni filtré.", "Nada está oculto ni filtrado."],
  ["1 row stays out: the search or a filter hides it.", "1 ligne reste dehors : la recherche ou un filtre la masque.", "1 fila queda fuera: la búsqueda o un filtro la oculta."],
  ["1 hidden row stays out.", "1 ligne masquée reste dehors.", "1 fila oculta queda fuera."],
  ["1 row in a shut group stays out.", "1 ligne d’un groupe replié reste dehors.", "1 fila de un grupo plegado queda fuera."],
  ["This column in a shut group stays out:", "Cette colonne d’un groupe replié reste dehors :", "Esta columna de un grupo plegado queda fuera:"], ["These columns in shut groups stay out:", "Ces colonnes de groupes repliés restent dehors :", "Estas columnas de grupos plegados quedan fuera:"],
  ["What is folded away in a shut group goes too.", "Ce qui est replié dans un groupe y va aussi.", "Lo que está plegado en un grupo también va."],
  ["1 row stays out: it is a title or a total between the rows.", "1 ligne reste dehors : c’est un titre ou un total entre les lignes.", "1 fila queda fuera: es un título o un total entre las filas."],
  ["This hidden column stays out:", "Cette colonne masquée reste dehors :", "Esta columna oculta queda fuera:"], ["These hidden columns stay out:", "Ces colonnes masquées restent dehors :", "Estas columnas ocultas quedan fuera:"],
  ["The Total row stays out: it adds up rows that stay out.", "La ligne Total reste dehors : elle additionne des lignes qui restent dehors.", "La fila Total queda fuera: suma filas que quedan fuera."],
  ["The cells chosen, under their column names. All the rest stays out.", "Les cellules choisies, sous les noms de leurs colonnes. Tout le reste reste dehors.", "Las celdas elegidas, bajo los nombres de sus columnas. Todo lo demás queda fuera."],
  ["What is hidden or filtered out on the page is in the file too.", "Ce qui est masqué ou filtré sur la page est aussi dans le fichier.", "Lo que está oculto o filtrado en la página también está en el archivo."],
  ["What is hidden or filtered out on the page is printed too.", "Ce qui est masqué ou filtré sur la page est imprimé aussi.", "Lo que está oculto o filtrado en la página también se imprime."],
  ["A column worked out here is in the file as its figures:", "Une colonne calculée ici est dans le fichier avec ses chiffres :", "Una columna calculada aquí está en el archivo con sus cifras:"],
  ["The columns worked out here are in the file as their figures:", "Les colonnes calculées ici sont dans le fichier avec leurs chiffres :", "Las columnas calculadas aquí están en el archivo con sus cifras:"],
  ["Formulas are in the file as their results.", "Les formules sont dans le fichier avec leurs résultats.", "Las fórmulas están en el archivo con sus resultados."],
  ["Always the whole sheet, in its own order, so every formula reads the cells it names.", "Toujours la feuille entière, dans son ordre à elle : chaque formule lit ainsi les cellules qu’elle nomme.", "Siempre la hoja entera, en su propio orden, para que cada fórmula lea las celdas que nombra."],
  ["Every row and column of each tab, the hidden ones too; formulas as their results.", "Toutes les lignes et colonnes de chaque onglet, même masquées ; les formules avec leurs résultats.", "Todas las filas y columnas de cada pestaña, también las ocultas; las fórmulas con sus resultados."],
  ["Words that begin like a formula get an apostrophe, so they never run.", "Les mots qui commencent comme une formule reçoivent une apostrophe : ils ne sont ainsi jamais exécutés.", "Las palabras que empiezan como una fórmula reciben un apóstrofo, así nunca se ejecutan."],
  ["Plain text with commas, which nearly every program reads", "Du texte simple avec des virgules, que presque tous les programmes lisent", "Texto simple con comas, que casi todos los programas leen"],
  ["Every row on paper or as a PDF, the column names on each page", "Toutes les lignes sur papier ou en PDF, les noms des colonnes sur chaque page", "Todas las filas en papel o en PDF, los nombres de las columnas en cada página"]
];
export const SOURCEOUT_FRAMES: readonly Frame[] = [
  [/^([\d,]+) of ([\d,]+) rows?, ([\d,]+) of ([\d,]+) columns?$/, ["$1 sur $2 lignes, $3 sur $4 colonnes", "$1 de $2 filas, $3 de $4 columnas"]],
  [/^([\d,]+) of ([\d,]+) rows?, ([\d,]+) columns?$/, ["$1 sur $2 lignes, $3 colonnes", "$1 de $2 filas, $3 columnas"]],
  [/^([\d,]+) rows?, ([\d,]+) of ([\d,]+) columns?$/, ["$1 lignes, $2 sur $3 colonnes", "$1 filas, $2 de $3 columnas"]],
  [/^([\d,]+) rows stay out: the search and the filters hide them\.$/, ["$1 lignes restent dehors : la recherche et les filtres les masquent.", "$1 filas quedan fuera: la búsqueda y los filtros las ocultan."]],
  [/^([\d,]+) rows in shut groups stay out\.$/, ["$1 lignes de groupes repliés restent dehors.", "$1 filas de grupos plegados quedan fuera."]],
  [/^([\d,]+) hidden rows stay out\.$/, ["$1 lignes masquées restent dehors.", "$1 filas ocultas quedan fuera."]],
  [/^([\d,]+) rows stay out: they are titles or totals between the rows\.$/, ["$1 lignes restent dehors : ce sont des titres ou des totaux entre les lignes.", "$1 filas quedan fuera: son títulos o totales entre las filas."]]
];
