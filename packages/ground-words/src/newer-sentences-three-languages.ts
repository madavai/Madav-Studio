// What changed between two files of one data source, in sentences: each a list of pieces, a word of the app (said in the reader's language) or the
// reader's own ({ own }: a name, a figure). Then those words in the three languages.
import type { Said } from './languages.ts';

export type Piece = string | { own: string };
export interface Sentence { text: Piece[]; sub: Piece[] }
export interface Finding { kind: string; n?: number; key?: string; label?: unknown; was?: any; now?: unknown; had?: number; has?: number; low?: unknown; high?: unknown; of?: number }
export interface NewerWays { count?: (n: any) => string; figure?: (key: string | undefined, v: any) => string }

// Every kind of finding, as templates/newer.js names them: another kind is not said.
const KINDS = ["rows-in", "rows-out", "rows-changed", "cols-in", "cols-out", "cols-renamed", "values", "far", "twice", "alike", "total"];
export const NEWER_WORDS: readonly Said[] = [
  [" new row", " nouvelle ligne", " fila nueva"], [" new rows", " nouvelles lignes", " filas nuevas"],
  [" row is gone", " ligne a disparu", " fila ya no está"], [" rows are gone", " lignes ont disparu", " filas ya no están"],
  [" row reads otherwise", " ligne se lit autrement", " fila se lee de otro modo"], [" rows read otherwise", " lignes se lisent autrement", " filas se leen de otro modo"],
  [" new column", " nouvelle colonne", " columna nueva"], [" new columns", " nouvelles colonnes", " columnas nuevas"],
  [" column is gone", " colonne a disparu", " columna ya no está"], [" columns are gone", " colonnes ont disparu", " columnas ya no están"],
  [" column has a new name", " colonne a un nouveau nom", " columna tiene otro nombre"], [" columns have a new name", " colonnes ont un nouveau nom", " columnas tienen otro nombre"],
  [" value never seen before", " valeur jamais vue", " valor nunca visto"], [" values never seen before", " valeurs jamais vues", " valores nunca vistos"],
  [" figure far off", " chiffre très éloigné", " cifra muy alejada"], [" figures far off", " chiffres très éloignés", " cifras muy alejadas"],
  [" value stands more than once now", " valeur figure maintenant plus d’une fois", " valor aparece ahora más de una vez"], [" values stand more than once now", " valeurs figurent maintenant plus d’une fois", " valores aparecen ahora más de una vez"],
  [" row stands a second time, word for word", " ligne figure une seconde fois, mot pour mot", " fila aparece una segunda vez, palabra por palabra"], [" rows stand a second time, word for word", " lignes figurent une seconde fois, mot pour mot", " filas aparecen una segunda vez, palabra por palabra"],
  [" new value looks like one already there", " nouvelle valeur ressemble à une valeur déjà présente", " valor nuevo se parece a uno que ya está"], [" new values look like one already there", " nouvelles valeurs ressemblent à une valeur déjà présente", " valores nuevos se parecen a uno que ya está"],
  ["the total moved from ", "le total est passé de ", "el total pasó de "], [" to ", " à ", " a "], [": ", " : ", ": "], [", ", ", ", ", "],
  ["On ", "Sur ", "En "], [" row", " ligne", " fila"], [" rows", " lignes", " filas"], ["Outside ", "Hors de ", "Fuera de "], [" before", " avant", " antes"],
  ["The rows went from ", "Les lignes sont passées de ", "Las filas pasaron de "],
  ["Nothing changed since the last file.", "Rien n’a changé depuis le dernier fichier.", "Nada ha cambiado desde el último archivo."],
  ["The first file: there is none before it to compare with.", "Le premier fichier : aucun avant lui à comparer.", "El primer archivo: no hay ninguno anterior con el que comparar."],
  ["Show them", "Les afficher", "Mostrarlos"], ["Earlier versions", "Versions antérieures", "Versiones anteriores"], ["Rename a column", "Renommer une colonne", "Cambiar el nombre de una columna"],
  ["Column kinds", "Natures des colonnes", "Tipos de columna"], ["Checks", "Contrôles", "Comprobaciones"], ["Remove duplicates", "Supprimer les doublons", "Quitar duplicados"], ["Make look-alikes one", "Réunir les semblables", "Unir los parecidos"]];
const ONE: Readonly<Record<string, readonly [one: string, many: string]>> = { "rows-in": [" new row", " new rows"], "rows-out": [" row is gone", " rows are gone"], "rows-changed": [" row reads otherwise", " rows read otherwise"], "cols-in": [" new column", " new columns"], "cols-out": [" column is gone", " columns are gone"], "cols-renamed": [" column has a new name", " columns have a new name"],
  values: [" value never seen before", " values never seen before"], far: [" figure far off", " figures far off"], twice: [" value stands more than once now", " values stand more than once now"],
  rows2: [" row stands a second time, word for word", " rows stand a second time, word for word"], alike: [" new value looks like one already there", " new values look like one already there"] };

function ways(o?: NewerWays | null): Required<NewerWays> {
  o = o || {};
  const str = (v: unknown): string => String(v);
  return { count: typeof o.count === 'function' ? o.count : str, figure: typeof o.figure === 'function' ? o.figure : (_, v) => String(v) };
}
export function newerSay(f?: Finding | null, o?: NewerWays | null): Sentence | null {
  if (!f || KINDS.indexOf(f.kind) < 0) return null;
  const w = ways(o), own = (t: unknown): Piece => ({ own: String(t) }), n = own(w.count(f.n)), many = (k: string): string => ONE[k]![f.n === 1 ? 0 : 1];
  const fig = (v: unknown): Piece => own(w.figure(f.key, v)), out: Sentence = { text: [], sub: [] };
  if (f.kind === 'total') {
    out.text = [own(f.label), ': ', 'the total moved from ', fig(f.was), ' to ', fig(f.now)];
    if (f.had !== f.has) out.sub = ['The rows went from ', own(w.count(f.had)), ' to ', own(w.count(f.has))];
    return out;
  }
  if (f.kind === 'twice' && !f.key) { out.text = [n, many('rows2')]; if (f.was) out.sub = [own(w.count(f.was)), ' before']; return out; }
  out.text = f.key ? [own(f.label), ': ', n, many(f.kind)] : [n, many(f.kind)];
  if (f.kind === 'far') out.sub = ['Outside ', fig(f.low), ' to ', fig(f.high)];
  else if ((f.kind === 'values' || f.kind === 'twice' || f.kind === 'alike') && f.of) out.sub = ['On ', own(w.count(f.of)), f.of === 1 ? ' row' : ' rows'];
  return out;
}
// All of it in one line. `first`: there was no file before.
export function newerLine(d?: { first?: unknown; finds?: (Finding | null)[] } | null, o?: NewerWays | null): Piece[] {
  if (!d || d.first) return ['The first file: there is none before it to compare with.'];
  let out: Piece[] = [];
  (Array.isArray(d.finds) ? d.finds : []).forEach((f) => { const s = newerSay(f, o); if (!s) return; if (out.length) out.push(', '); out = out.concat(s.text); });
  return out.length ? out : ['Nothing changed since the last file.'];
}
