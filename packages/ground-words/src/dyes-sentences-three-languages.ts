// The words of a column's colours in three languages: what stands round a colour's name, then every colour, light and dark where it has the two.
import { COLOUR_ES, COLOUR_FR } from './dyes-colour-name-shade.ts';
import type { Said } from './languages.ts';

// The list, made anew each time it is asked for.
export function dyeWords(): Said[] {
  const W: Said[] = [["this colour", "cette couleur", "este color"],
    ["words in", "mots en", "palabras en"], ["mark in", "marque en", "marca en"],
    ["Colours", "Couleurs", "Colores"], ["One colour on top", "Une couleur en haut", "Un color arriba"], ["Rows sorted, one colour on top", "Lignes triées, une couleur en haut", "Filas ordenadas, un color arriba"],
    ["Rows sorted, one colour at the end", "Lignes triées, une couleur à la fin", "Filas ordenadas, un color al final"], ["Only this value", "Cette valeur seule", "Solo este valor"], ["Press a cell with a value first.", "Appuyez d’abord sur une cellule avec une valeur.", "Pulse primero una celda con un valor."],
    ["This cell holds no figure.", "Cette cellule ne contient aucun chiffre.", "Esta celda no contiene ninguna cifra."], ["This cell holds no value to look for.", "Cette cellule ne contient aucune valeur à chercher.", "Esta celda no contiene ningún valor que buscar."]];
  Object.keys(COLOUR_FR).forEach((n) => {
    W.push([n, COLOUR_FR[n]!, COLOUR_ES[n]!]);
    if (n !== 'black' && n !== 'white' && n !== 'brown') {
      W.push(['light ' + n, COLOUR_FR[n] + ' clair', COLOUR_ES[n] + ' claro']);
      W.push(['dark ' + n, COLOUR_FR[n] + ' foncé', COLOUR_ES[n] + ' oscuro']);
    }
  });
  return W;
}
