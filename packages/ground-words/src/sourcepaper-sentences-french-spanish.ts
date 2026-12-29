// A data source on paper, page by page, in three languages; then the sentences with a figure in them.
import type { Frame, Said } from './languages.ts';

export const SOURCEPAPER_WORDS: readonly Said[] = [
  ["The page as it will be printed", "La page telle qu’elle sera imprimée", "La página tal como se imprimirá"], ["The page before", "La page précédente", "La página anterior"], ["The next page", "La page suivante", "La página siguiente"],
  ["The paper stands", "Sens du papier", "Posición del papel"], ["Upright", "Portrait", "Vertical"], ["On its side", "Paysage", "Horizontal"], ["From page", "De la page", "Desde la página"], ["To page", "À la page", "Hasta la página"],
  ["Done. Open the report and print it, or save it as PDF.", "Terminé. Ouvrez le rapport et imprimez-le, ou enregistrez-le en PDF.", "Listo. Abra el informe e imprímalo, o guárdelo como PDF."],
  ["Print the pages", "Imprimer les pages", "Imprimir las páginas"], ["Counting the pages\u2026", "Comptage des pages\u2026", "Contando las páginas\u2026"], ["Making the pages\u2026", "Création des pages\u2026", "Creando las páginas\u2026"],
  ["So many columns stand very narrow. Hide some first, or turn the paper on its side.", "Tant de colonnes sont très étroites. Masquez-en d’abord, ou choisissez Paysage.", "Tantas columnas quedan muy estrechas. Oculte antes algunas, o ponga el papel en horizontal."],
  ["So many pages keep the browser busy for a while. From page and To page make fewer.", "Autant de pages occupent le navigateur un moment. De la page et À la page en font moins.", "Tantas páginas ocupan el navegador un rato. Desde la página y Hasta la página hacen menos."],
  ["The words are small, so that every column fits.", "Les mots sont petits, pour que chaque colonne tienne.", "Las palabras son pequeñas, para que quepan todas las columnas."]
];
export const SOURCEPAPER_FRAMES: readonly Frame[] = [
  [/^Page ([\d,]+) of ([\d,]+)$/, ["Page $1 sur $2", "Página $1 de $2"]], [/^([\d,]+) pages?$/, ["$1 pages", "$1 páginas"]], [/^([\d,]+) of ([\d,]+) pages$/, ["$1 sur $2 pages", "$1 de $2 páginas"]],
  [/^Could not count the pages: (.+)$/, ["Les pages n’ont pas pu être comptées : $1", "No se pudieron contar las páginas: $1"]]
];
