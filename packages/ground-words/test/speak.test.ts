import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';
import { appWords, LANGUAGE_AT, LANGUAGES, longDay, speaker, type AppFrame, type PlacedFrame, type Said, type Speaker } from '../src/index.ts';

// What the old lines answered, recorded before they were taken away: a small list of words and frames of every kind, and what was asked of it.
// Each question was chosen because some break of the piece answers it otherwise.
interface Asked { f: 'say' | 'hover' | 'skips' | 'word' | 'given' | 'said'; l: string; s: string; own?: string[]; at?: string }
interface Kept { words: Said[]; notes: number; frames: AppFrame[]; placed: PlacedFrame[]; asked: [Asked, unknown][] }
const old = JSON.parse(fs.readFileSync(new URL('./old/speak.json', import.meta.url), 'utf8'), (_, v) => (v && typeof v === 'object' && 're' in v ? new RegExp(v.re as string) : v)) as Kept;
const HUB: Readonly<Record<string, string>> = { en: 'hub', fr: 'centre', es: 'centro' };
const words = (text: string, lang: string): string => text.replace(/\{(_?)coe(\+?)\}/g, (_all, _small, many: string) => (HUB[lang] ?? '?') + (many ? 's' : ''));

function made(lang: string): Speaker & { lang(l: string): void } {
  let now = lang;
  const sp = speaker({ now: () => now, words });
  sp.take(old.words, old.frames, old.notes, old.placed);
  sp.again();
  return { ...sp, lang: (l) => { now = l; sp.again(); } };
}

function ask(sp: Speaker, q: Asked): unknown {
  const one = (): unknown => {
    if (q.f === 'word') return sp.word(q.s, q.l);
    if (q.f !== 'said') return sp[q.f](q.s);
    sp.said(q.s);
    const then = sp.say(q.s);
    sp.again();
    return then;
  };
  const there = (): unknown => (q.at ? sp.at({ matches: (places) => places.split(',').includes(q.at!) }, one) : one());
  return q.own ? sp.own(() => new Set(q.own), there) : there();
}

test('a text is said in French and Spanish as before, question by question', () => {
  const by: Record<string, Speaker> = { fr: made('fr'), es: made('es') };
  for (const [q, answer] of old.asked) assert.deepEqual(ask(by[q.l]!, q), answer, JSON.stringify(q));
  assert.ok(old.asked.length > 150);
});

test('a person\'s own words stay as they are written, alone and inside a sentence', () => {
  const sp = made('fr');
  assert.equal(sp.say('Month'), 'Mois');
  assert.equal(sp.own(() => new Set(['Month']), () => sp.say('Month')), 'Month');
  assert.equal(sp.say('Month'), 'Mois', 'only while it runs');
  assert.throws(() => sp.own(() => new Set(['Month']), () => { throw new Error('stop'); }), /stop/);
  assert.equal(sp.say('Month'), 'Mois', 'also after an error');
  assert.equal(sp.own(null, () => sp.say('Month')), 'Mois');
});

test('a sentence of a scale is read in its own place alone', () => {
  const sp = made('fr'), here = { matches: (places: string) => places.split(',').includes('.wg-sc-g') };
  assert.equal(sp.at(here, () => sp.say('goal 60')), 'objectif 60');
  assert.equal(sp.say('goal 60'), null);
  assert.equal(sp.at({}, () => sp.say('goal 60')), null, 'a thing that cannot say where it is stands nowhere');
});

test('what was said is not taken apart again, and is forgotten after six thousand others', () => {
  const sp = made('fr');
  assert.equal(sp.say('Revenue total'), 'Total Revenue');
  assert.equal(sp.said('Revenue total'), 'Revenue total');
  assert.equal(sp.say('Revenue total'), null);
  for (let i = 1; i < 6000; i++) sp.said(`text ${i}`);
  assert.equal(sp.say('Revenue total'), null, 'six thousand are remembered');
  sp.said('text 1');
  assert.equal(sp.say('Revenue total'), null, 'one said twice counts once');
  sp.said('one more');
  assert.equal(sp.say('Revenue total'), 'Total Revenue', 'then the memory begins anew');
  assert.equal(sp.say('Part du total'), null, 'but for the list\'s own words');
  for (let i = 1; i < 6000; i++) sp.said(`again ${i} total`);
  assert.equal(sp.say('again 1 total'), null, 'the one that began it is counted too: six thousand again');
  sp.said('Revenue total');
  assert.equal(sp.say('again 1 total'), 'Total again 1');
});

test('a sentence holds up to two hundred of a person\'s names together, and the next is read as words', () => {
  const sp = made('fr'), names = new Set(['a b', 'Sum by Month']), here = { matches: (places: string) => places.includes('.wg-sc-g') };
  const text = (n: number): string => `Sum · ${Array(n).fill('a b').join(' ')} · Region by Sum by Month`;
  const say = (n: number): string | null => sp.at(here, () => sp.own(() => names, () => sp.say(text(n))));
  assert.ok(say(199)!.endsWith(' · Région par Sum by Month'));
  assert.ok(say(200)!.endsWith(' · Région par Somme par Mois'));
});

test('one value or several left out are a sentence of their own, and a template\'s name is the app\'s', () => {
  const sp = speaker({ now: () => 'fr', words });
  sp.take([['Sum', 'Somme', 'Suma'], ['Month', 'Mois', 'Mes']], [
    [/^(\d+) values? of its filter gone\.$/, ['$1 sans filtre.', '$1 sin filtro.']], [/^From the template (.+)$/, ['Du modèle « $1 »', 'De la plantilla «$1»']], [/^From (.+)$/, ['De « $1 »', 'De «$1»']],
  ], 2);
  sp.again();
  assert.equal(sp.say('Sum. 1 value of its filter gone.'), 'Somme. 1 sans filtre.');
  assert.equal(sp.say('Sum. 12 values of its filter gone.'), 'Somme. 12 sans filtre.');
  assert.deepEqual([sp.say('From the template Month'), sp.say('From Month')], ['Du modèle « Mois »', 'De « Month »'], 'between quotation marks stands a name, but for a template\'s');
  assert.deepEqual(['Slide 3', 'Slide', 'Slide ', 'My slide', 'Month'].map(sp.given), [true, true, false, true, false]);
});

test('in English nothing is remembered', () => {
  const sp = made('en');
  assert.equal(sp.said('Revenue total'), 'Revenue total');
  assert.equal(sp.word('Month', 'es'), 'Mes', 'a word is given in any language, whichever is in use');
  assert.equal(sp.word('Month', 'en'), 'Month');
  assert.equal(sp.word('no word of the list', 'fr'), 'no word of the list');
  assert.equal(sp.word('The hubs of a region', 'es'), 'Los centros de una región', 'found by the company\'s own word in English, given in its Spanish one');
  let now = 'en';
  const one = speaker({ now: () => now, words });
  one.take(old.words, old.frames, old.notes);
  one.said('Revenue total');
  now = 'fr';
  assert.equal(one.say('Revenue total'), 'Total Revenue');
});

test('the words of a part read later count from then on, and the app\'s list stands before what came earlier', () => {
  const sp = speaker({ now: () => 'fr', words });
  sp.more([['Early', 'Tôt', 'Pronto'], ['Twice', 'le second', 'el segundo']], [[/^early (.+)$/, ['tôt $1', 'pronto $1']]]);
  assert.equal(sp.say('Early'), 'Tôt', 'spoken at once');
  sp.take([['Twice', 'le premier', 'el primero']], [[/^(early) (.+)$/, ['avant $2', 'antes $2']]], 1);
  sp.again();
  assert.deepEqual([sp.say('Twice'), sp.say('early x')], ['le second', 'avant x'], 'the later word takes the place of the first; of the frames the first that fits is taken');
  assert.equal(sp.word('Late', 'es'), 'Late');
  sp.more([['Late', 'Tard', 'Tarde']]);
  assert.deepEqual([sp.say('Late'), sp.word('Late', 'es')], ['Tard', 'Tarde']);
});

test('the app\'s own list is spoken: a word, a frame, a tile\'s notes, a filter, a day', () => {
  const app = appWords({ short: 'Example', productShort: 'Studio', words: (text) => text });
  const say = (lang: string, text: string): string | null => {
    const sp = speaker({ now: () => lang, words: (t) => t });
    sp.take(app.words, app.frames, app.notes, app.placed);
    sp.again();
    return sp.say(text);
  };
  assert.equal(say('fr', 'This month'), 'Ce mois-ci');
  assert.equal(say('es', 'Fri 5 Mar 2025'), 'vie 5 mar 2025');
  assert.equal(say('fr', 'Only Region: Lyon · Month: Jan 2025, whatever the page\'s filters say.'), 'Seulement Région : Lyon · Mois : janv. 2025, quels que soient les filtres de la page.');
  assert.equal(say('fr', 'Nothing here is of the app at all'), null);
});

test('the languages by their own names, and a day written as a cover writes it', () => {
  assert.deepEqual(LANGUAGES, [['en', 'English'], ['fr', 'Français'], ['es', 'Español']]);
  assert.deepEqual(LANGUAGE_AT, { fr: 1, es: 2 });
  const day = new Date(2026, 11, 24);
  assert.deepEqual(['en', 'fr', 'es', 'de'].map((l) => longDay(day, l)), ['24 December 2026', '24 décembre 2026', '24 de diciembre de 2026', '24 December 2026']);
});

test('how deep a sentence is taken apart, how long a name is held together, and the edges of each pattern', () => {
  const sp = speaker({ now: () => 'fr', words }), place = { matches: () => true };
  sp.take([['Month', 'Mois', 'Mes'], ['Sum', 'Somme', 'Suma']], [
    [/^In (.+)$/, ['dans $1', 'en $1']], [/^All of (.+)$/, ['tout $1', 'todo $1'], true], [/^(.+) by (.+)$/, ['$1 par $2', '$1 por $2']], [/^Two (.+), (.+)$/, ['deux $1, $2', 'dos $1, $2'], 'all'],
  ], 0, [[/^goal (.+)$/, ['objectif $1', 'objetivo $1'], '.g']]);
  sp.again();
  const own = (name: string, text: string): string | null => sp.own(() => new Set([name]), () => sp.say(text));
  const five = 'In '.repeat(5), said = 'Dans '.repeat(5), all = 'All of '.repeat(5), name = (n: number): string => ['a', 'by', ...Array(n - 2).fill('b')].join(' ');
  assert.equal(sp.say(`Sum. ${five}Month.`), `Somme. ${said}Mois.`);
  assert.equal(sp.say(`Sum. ${five}In Month.`), `Somme. ${said}Dans Month.`, 'six frames deep, and no further');
  assert.equal(sp.say(`Only ${five}Month: ${five}Sum`), `Seulement ${said}Mois : ${said}Somme`);
  assert.equal(sp.say('Only Month: In Month, In Sum'), 'Seulement Mois : Dans Mois, Dans Somme');
  assert.equal(sp.say("Only Month: Sum · Sum, whatever the page's filters say."), "Seulement Mois : Somme · Sum, whatever the page's filters say.", 'a part with no column is no filter');
  assert.equal(sp.at(place, () => sp.say(`goal ${five}Month`)), `objectif ${said}Mois`);
  assert.equal(sp.at(place, () => sp.say(`goal ${five}In Month`)), `objectif ${said}Dans Month`);
  assert.equal(sp.say(`${all}Month · Sum`), `${'Tout '.repeat(5)}Mois · Somme`);
  assert.equal(sp.say(`${all}All of Month · Sum`), `${all}All of Month · Somme`);
  assert.equal(sp.hover(' · Sum'), null);
  assert.equal(sp.say('Two 12, Month'), 'Deux 12, Mois', 'a figure is no word left in English');
  assert.equal(own(name(24), `Sum by ${name(24)}`), `Somme par ${name(24)}`);
  assert.equal(own(name(25), `Sum by ${name(25)}`), `Somme par a par ${'b '.repeat(23).trim()}`, 'a name of more than twenty-four words is read as words');
  assert.equal(own('a b', 'x 2 a b'), null);
  assert.equal(own('a', 'a 2 by Month'), 'a 2 par Mois');
  assert.equal(sp.given('1a Main'), false);
  sp.more([], [[/^late (.+)$/, ['tard $1', 'tarde $1']]]);
  assert.equal(sp.say('late x'), 'tard x', 'a frame handed in later counts too');
});
