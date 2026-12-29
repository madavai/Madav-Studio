import assert from 'node:assert/strict';
import { test } from 'node:test';
import * as front from '../src/index.ts';
import { asBefore } from './old-answers.ts';

const { basics, clock, colourCalled, colours, coloursCss, companyWord, contrast, darken, emblem, opsBlocks, plural, rgbaOf, rgbOf, terms } = front;

test('the company\'s colours, words and blocks are the old ones, value by value', () => {
  assert.equal(asBefore('brand', { rgbOf, contrast, darken, colours, coloursCss, rgbaOf, emblem, basics, companyWord, plural, terms, opsBlocks } as never), 403);
});

test('every shade follows from the Brand colour, and the words on it can be read', () => {
  const c = colours({ brand: '#ffcc00', title: '#123' }, null, '#2F6FED');
  assert.equal(c.brand, '#FFCC00');
  assert.ok(contrast(rgbOf(c.ink), [255, 255, 255]) >= 4.4);
  assert.equal(colours({}, '#e60000', '#2F6FED').brand, '#E60000', 'no Brand colour given: the theme\'s own');
  assert.match(coloursCss(c, '#fff', '#fff', '#fff'), /^:root,:host\{--brand:#FFCC00;--brand-rgb:255,204,0;.*--brand-strong-lit:#fff\}$/);
});

test('a plural by each language\'s common rule; a name in capitals stays as it is in French and Spanish', () => {
  assert.deepEqual([plural('company', 'en'), plural('box', 'en'), plural('prix', 'fr'), plural('actividad', 'es')], ['companies', 'boxes', 'prix', 'actividades']);
  assert.deepEqual([plural('CHR', 'en'), plural('CHR', 'fr')], ['CHRs', 'CHR']);
});

test('a colour has a name, never a code', () => {
  assert.equal(asBefore('dyes', { colourCalled }), 764);
  assert.deepEqual(['#FF0000', '#8B4513', '#FFFFFF', '#d3d3d3', 'x'].map(colourCalled), ['red', 'brown', 'white', 'light grey', 'this colour']);
});

test('a clock figure is written as before, in three languages', () => {
  assert.equal(asBefore('figs', { clock } as never), 687);
  const at = { ms: 3723000, open: 0, y: 2026, mo: 12, d: 29, h: 7, mi: 5 };
  assert.deepEqual(['en', 'fr', 'es'].map((l) => clock({ ck: 'date' }, at, l)), ['29 December 2026', '29 décembre 2026', '29 de diciembre de 2026']);
  assert.deepEqual([clock({ ck: 'open' }, at), clock({ ck: 'left', to: '2027-01-01' }, at), clock({ ck: 'rate', r: 1.5, per: 's' }, at)], ['1:02:03', '3', '5,584']);
});
