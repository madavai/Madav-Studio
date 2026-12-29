// What the sheet of a data source says, in French and Spanish: its words, then its sentences with a figure in them.
import type { Frame, Said } from './languages.ts';

export const SHEET_WORDS: readonly Said[] = [
  // a row of the data that holds a total (step R-Twice)
  ["Make it the Total row", "En faire la ligne Total", "Convertirlo en la fila Total"], ["Leave it out", "Ne pas la compter", "No contarla"], ["Leave it as it is", "Laisser tel quel", "Dejarlo como está"],
  ["The total stands in the Total row now.", "Le total se trouve maintenant dans la ligne Total.", "El total está ahora en la fila Total."], ["A row that holds a total is not counted any more.", "Une ligne qui contient un total n’est plus comptée.", "Una fila que contiene un total ya no se cuenta."],
  ["Merged cells stand in the way. Press again to take them apart, each row with its word, and sort.", "Des cellules fusionnées gênent. Appuyez encore pour les séparer, chaque ligne avec son mot, et trier.", "Hay celdas combinadas en medio. Pulse otra vez para separarlas, cada fila con su palabra, y ordenar."],
  ["Newest day", "Dernier jour", "Último día"], ["The day before", "La veille", "El día anterior"], ["This week", "Cette semaine", "Esta semana"], ["Last week", "La semaine dernière", "La semana pasada"], ["Last 7 days", "7 derniers jours", "Últimos 7 días"], ["Last quarter", "Le trimestre dernier", "El trimestre pasado"],
  ["Today", "Aujourd’hui", "Hoy"], ["Yesterday", "Hier", "Ayer"],
  ["Put in", "Insérer", "Insertar"], ["Take out", "Supprimer", "Quitar"], ["Filters are off. Ctrl+Shift+L brings them back.", "Les filtres sont retirés. Ctrl+Maj+L les remet.", "Los filtros están quitados. Ctrl+Mayús+L los devuelve."], ["Filters are on.", "Les filtres sont en place.", "Los filtros están puestos."],
  ["Copied in between.", "Copié entre les autres.", "Copiado entre las demás."], ["Moved in between.", "Déplacé entre les autres.", "Movido entre las demás."], ["Moved. The formulas that read these cells follow them.", "Déplacé. Les formules qui lisent ces cellules les suivent.", "Movido. Las fórmulas que leen estas celdas las siguen."], ["Copy cells of this sheet first: their look goes with them.", "Copiez d’abord des cellules de cette feuille : leur aspect les suit.", "Copie antes celdas de esta hoja: su aspecto va con ellas."],
  ["Copy cells first.", "Copiez d’abord des cellules.", "Copie antes unas celdas."], ["The values are pasted.", "Les valeurs sont collées.", "Los valores están pegados."], ["The look is pasted.", "L’aspect est collé.", "El aspecto está pegado."], ["Pasted turned.", "Collé en tournant.", "Pegado girado."],
  ["What this line says", "Ce que dit cette ligne", "Lo que dice esta línea"], ["Drop them clear of where they stand, or above or below in the same columns.", "Déposez-les hors de leur place, ou plus haut ou plus bas dans les mêmes colonnes.", "Suéltelas fuera de su sitio, o más arriba o más abajo en las mismas columnas."]
];
export const SHEET_FRAMES: readonly Frame[] = [
  [/^Row ([\d,]+) holds a total of the rows over it and is counted as a row itself\.$/, ["La ligne $1 contient un total des lignes au-dessus et est elle-même comptée comme une ligne.", "La fila $1 contiene un total de las filas de arriba y se cuenta también como una fila."]],
  [/^([\d,]+) rows hold a total of the rows over them and are counted as rows themselves: ([\d, \u2026]+)\.$/, ["$1 lignes contiennent un total des lignes au-dessus et sont elles-mêmes comptées comme des lignes : $2.", "$1 filas contienen un total de las filas de arriba y se cuentan también como filas: $2."]]
];
