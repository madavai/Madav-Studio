// The words of a filter's days and tiles in French and Spanish, then its sentences with a date in them.
import type { Frame, Said } from './languages.ts';

export const FILTERWAY_WORDS: readonly Said[] = [
  ["Last quarter", "Le trimestre dernier", "El trimestre pasado"], ["Between", "Entre", "Entre"], ["Ends with", "Finit par", "Termina en"], ["Is empty", "Vide", "Vacía"], ["Conditions", "Conditions", "Condiciones"],
  ["No cell of it is empty.", "Aucune cellule n’en est vide.", "Ninguna de sus celdas está vacía."], ["Calendar", "Calendrier", "Calendario"], ["The month before", "Le mois précédent", "El mes anterior"], ["The month after", "Le mois suivant", "El mes siguiente"],
  ["Mon", "lun.", "lun"], ["Tue", "mar.", "mar"], ["Wed", "mer.", "mié"], ["Thu", "jeu.", "jue"], ["Fri", "ven.", "vie"], ["Sat", "sam.", "sáb"], ["Sun", "dim.", "dom"], ["This is no day: ", "Ce n’est pas un jour : ", "No es un día: "],
  ["Counted from the newest day in the data: it moves on by itself.", "Compté depuis le jour le plus récent des données : il avance tout seul.", "Se cuenta desde el día más reciente de los datos: avanza solo."],
  ["Counted from today, since the data goes past it: it moves on by itself.", "Compté depuis aujourd’hui, car les données vont au-delà : il avance tout seul.", "Se cuenta desde hoy, porque los datos van más allá: avanza solo."]
];
export const FILTERWAY_FRAMES: readonly Frame[] = [
  [/^(\d+) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) to (\d+) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)$/, ["$1 m2 au $3 m4", "$1 m2 a $3 m4"], "m"], [/^(\d+) to (\d+) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)$/, ["$1 au $2 m3", "$1 a $2 m3"], "m"],
  [/^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d\d) to (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d\d)$/, ["m1 $2 à m3 $4", "m1 $2 a m3 $4"], "m"]
];
