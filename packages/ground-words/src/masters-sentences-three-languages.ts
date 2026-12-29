// What matching names to one list of right names says, in three languages: why two names are one, how a name stands, and the line over the list.
import type { Lang } from './languages.ts';

export type OneMany = readonly [one: string, many: string];
export interface MasterWords {
  why: Readonly<Record<string, string>>; state: Readonly<Record<string, string>>; list: string; none: string; gone: string; noNames: string;
  colGone: string; notNames: string; noNamesYet: string; needs: string; has: string; hasAs: string;
  found: OneMany; theSame: OneMany; accepted: OneMany; leftN: OneMany; proposed: OneMany; noMatch: OneMany; holds: OneMany; goneN: OneMany; anew: OneMany; fresh: OneMany;
}
export const MASTER_LANGS = ['en', 'fr', 'es'];
export const MASTER_WORDS: Readonly<Record<Lang, MasterWords>> = {
  en: {
    why: { same: "the same", "case": "the same, capitals aside", spaces: "the same, spaces aside", marks: "the same, punctuation aside", accents: "the same, without accents",
      form: "the same words, a company form", short: "the same words, a short ending that may be a company form", forms: "the same words, another company form", order: "the same words, another order", swap: "two letters swapped", letter: "one letter apart" },
    state: { same: "In the list", took: "Accepted", left: "Left as it is", sure: "Sure", likely: "Likely", none: "No match" },
    list: "the list", none: "No match. Add it to {list}, or leave it.", gone: "{was} is no longer in {list}. Add it to {list}, or leave it.", noNames: "No names found.",
    found: ["{n} name found", "{n} names found"], theSame: ["{n} the same", "{n} the same"], accepted: ["{n} accepted", "{n} accepted"], leftN: ["{n} left as it is", "{n} left as they are"], proposed: ["{n} proposed", "{n} proposed"], noMatch: ["{n} with no match", "{n} with no match"],
    holds: ["{n} accepted name holds", "{n} accepted names hold"], goneN: ["{n} right name is no longer in {list}", "{n} right names are no longer in {list}"], anew: ["{n} name to match again", "{n} names to match again"], fresh: ["{n} new name to look at", "{n} new names to look at"],
    colGone: "This column is no longer there.", notNames: "Only a column of names can be matched to a list.", noNamesYet: "This column has no names yet.",
    needs: "A name needs a letter or a digit.", has: "The list already has this name.", hasAs: "The list already has this name, written as {to}."
  },
  fr: {
    why: { same: "identique", "case": "identique, aux majuscules pr\u00e8s", spaces: "identique, aux espaces pr\u00e8s", marks: "identique, \u00e0 la ponctuation pr\u00e8s", accents: "identique, sans les accents",
      form: "les m\u00eames mots, une forme de soci\u00e9t\u00e9", short: "les m\u00eames mots, une terminaison courte qui peut \u00eatre une forme de soci\u00e9t\u00e9", forms: "les m\u00eames mots, une autre forme de soci\u00e9t\u00e9", order: "les m\u00eames mots, dans un autre ordre", swap: "deux lettres invers\u00e9es", letter: "une lettre de diff\u00e9rence" },
    state: { same: "Dans la liste", took: "Accept\u00e9", left: "Laiss\u00e9 tel quel", sure: "S\u00fbr", likely: "Probable", none: "Aucune correspondance" },
    list: "la liste", none: "Aucune correspondance. Ajoutez-le \u00e0 {list}, ou laissez-le.", gone: "{was} n\u2019est plus dans {list}. Ajoutez-le \u00e0 {list}, ou laissez-le.", noNames: "Aucun nom trouv\u00e9.",
    found: ["{n} nom trouv\u00e9", "{n} noms trouv\u00e9s"], theSame: ["{n} identique", "{n} identiques"], accepted: ["{n} accept\u00e9", "{n} accept\u00e9s"], leftN: ["{n} laiss\u00e9 tel quel", "{n} laiss\u00e9s tels quels"], proposed: ["{n} propos\u00e9", "{n} propos\u00e9s"], noMatch: ["{n} sans correspondance", "{n} sans correspondance"],
    holds: ["{n} nom accept\u00e9 tient toujours", "{n} noms accept\u00e9s tiennent toujours"], goneN: ["{n} bon nom n\u2019est plus dans {list}", "{n} bons noms ne sont plus dans {list}"], anew: ["{n} nom \u00e0 rapprocher de nouveau", "{n} noms \u00e0 rapprocher de nouveau"], fresh: ["{n} nouveau nom \u00e0 regarder", "{n} nouveaux noms \u00e0 regarder"],
    colGone: "Cette colonne n\u2019existe plus.", notNames: "Seule une colonne de noms peut \u00eatre rapproch\u00e9e d\u2019une liste.", noNamesYet: "Cette colonne n\u2019a pas encore de noms.",
    needs: "Un nom doit contenir une lettre ou un chiffre.", has: "La liste contient d\u00e9j\u00e0 ce nom.", hasAs: "La liste contient d\u00e9j\u00e0 ce nom, \u00e9crit {to}."
  },
  es: {
    why: { same: "igual", "case": "igual, salvo las may\u00fasculas", spaces: "igual, salvo los espacios", marks: "igual, salvo la puntuaci\u00f3n", accents: "igual, sin los acentos",
      form: "las mismas palabras, una forma societaria", short: "las mismas palabras, una terminaci\u00f3n corta que puede ser una forma societaria", forms: "las mismas palabras, otra forma societaria", order: "las mismas palabras, en otro orden", swap: "dos letras intercambiadas", letter: "una letra de diferencia" },
    state: { same: "En la lista", took: "Aceptado", left: "Se deja como est\u00e1", sure: "Seguro", likely: "Probable", none: "Sin coincidencia" },
    list: "la lista", none: "Sin coincidencia. A\u00f1\u00e1dalo a {list}, o d\u00e9jelo.", gone: "{was} ya no est\u00e1 en {list}. A\u00f1\u00e1dalo a {list}, o d\u00e9jelo.", noNames: "No se encontraron nombres.",
    found: ["{n} nombre encontrado", "{n} nombres encontrados"], theSame: ["{n} igual", "{n} iguales"], accepted: ["{n} aceptado", "{n} aceptados"], leftN: ["{n} se deja como est\u00e1", "{n} se dejan como est\u00e1n"], proposed: ["{n} propuesto", "{n} propuestos"], noMatch: ["{n} sin coincidencia", "{n} sin coincidencia"],
    holds: ["{n} nombre aceptado sigue valiendo", "{n} nombres aceptados siguen valiendo"], goneN: ["{n} nombre correcto ya no est\u00e1 en {list}", "{n} nombres correctos ya no est\u00e1n en {list}"], anew: ["{n} nombre por emparejar de nuevo", "{n} nombres por emparejar de nuevo"], fresh: ["{n} nombre nuevo por revisar", "{n} nombres nuevos por revisar"],
    colGone: "Esta columna ya no existe.", notNames: "Solo una columna de nombres puede emparejarse con una lista.", noNamesYet: "Esta columna a\u00fan no tiene nombres.",
    needs: "Un nombre necesita una letra o una cifra.", has: "La lista ya tiene este nombre.", hasAs: "La lista ya tiene este nombre, escrito {to}."
  }
};

const has = (o: unknown, k: unknown): boolean => Object.prototype.hasOwnProperty.call(o, k as PropertyKey);
const arr = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);
const name = (v: unknown): string => (typeof v === 'string' ? v : typeof v === 'number' && isFinite(v) ? String(v) : v && typeof v === 'object' && !Array.isArray(v) ? name((v as { name?: unknown }).name) : '');
const text = (v: unknown, n: number): string => name(v).replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);

export interface MasterWays { lang?: string; count?: (n: number) => string; list?: unknown }      // `list`: the name of the list of right names
export function masterLang(o?: { lang?: unknown } | null): Lang { return o && MASTER_LANGS.indexOf(o.lang as string) >= 0 ? o.lang as Lang : 'en'; }
export function masterFill(t: string, v: Readonly<Record<string, unknown>>): string { return t.replace(/\{(\w+)\}/g, (m, k: string) => (has(v, k) ? String(v[k]) : m)); }
// `what`: "why" (v: how two names are one), "state" and "none" (v: a name), "head" (v: how many of each), "again" (v: what a newer file did to those accepted).
export function masterSay(what: string, v: any, o?: MasterWays | null): string {
  o = o || {};
  const la = masterLang(o), W = MASTER_WORDS[la], count = typeof o.count === 'function' ? o.count : (n: number) => String(n), li = text(o.list, 80) || W.list;
  const s = (n: number, forms: OneMany): string => masterFill(forms[n === 1 || (la === 'fr' && n === 0) ? 0 : 1], { n: count(n), list: li });      // French counts none as one
  if (what === 'why') { const h = typeof v === 'string' ? v : v && v.how; return has(W.why, h) ? W.why[h]! : ''; }
  if (what === 'state') return v && has(W.state, v.state) ? W.state[v.state]! : '';
  if (what === 'none') return v && v.was ? masterFill(W.gone, { was: v.was, list: li }) : masterFill(W.none, { list: li });
  if (what === 'head') {
    v = v || {};
    const n = v.n | 0;
    if (!n) return W.noNames;
    // each name counted once, under what it is: accepted before and left as it is are said apart, where there are any
    const line = [s(n, W.found), s(v.same | 0, W.theSame)];
    if (v.took | 0) line.push(s(v.took | 0, W.accepted));
    if (v.left | 0) line.push(s(v.left | 0, W.leftN));
    return line.concat([s((v.sure | 0) + (v.likely | 0), W.proposed), s(v.none | 0, W.noMatch)]).join(' \u00b7 ');
  }
  if (what === 'again') {
    v = v || {};
    const parts = [s(arr(v.holds).length, W.holds)];
    const rights = new Set(arr(v.gone).map((p) => (Array.isArray(p) ? p[1] : p))).size;      // the right names that left, each once, however many names pointed to it
    if (rights) parts.push(s(rights, W.goneN));
    if (arr(v.anew).length) parts.push(s(v.anew.length, W.anew));
    if (arr(v.fresh).length) parts.push(s(v.fresh.length, W.fresh));
    return parts.join(' \u00b7 ');
  }
  return '';
}
