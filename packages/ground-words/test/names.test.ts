import assert from 'node:assert/strict';
import { test } from 'node:test';
import { exact } from '@madav-studio/ground-figures';
import { lessIsBetter, ownWords, type OwnData } from '../src/index.ts';
import { asBefore } from './old-answers.ts';

const lower = (t: unknown): string => String(t).toLowerCase();
const data = (more: Partial<OwnData> = {}): OwnData => ({ title: 'Shops', DIMS: [], names: () => [], measures: {}, ...more });

test('whether less of a measure is better is told from its name as before, name by name', () => {
  assert.equal(asBefore('plot', { lessIsBetter }), 1163);
});

test('the head of a name decides, in the three languages', () => {
  for (const name of ['Error rate', 'Number of complaints', 'Costs (EUR)', 'Coût de la panne', 'Nombre de retards', 'Importe de las multas', 'Unpaid invoices', 'Lost profit']) {
    assert.equal(lessIsBetter(name), true, name);
  }
  for (const name of ['Revenue', 'Profit after tax', 'Profit and loss', 'Tickets sold', 'Coût évité', 'Sales per ticket', 'Constructor', '', undefined]) assert.equal(lessIsBetter(name), false, String(name));
});

test('the person\'s own words of a page\'s data are the old ones, page by page', () => {
  // a column's members are kept by its name, and the old list as a list
  const asked = (o: { names: Record<string, readonly unknown[]> }, day: string): unknown[] => [...ownWords({ ...o, names: (k: string) => o.names[k] } as unknown as OwnData, day, exact.word as (name: unknown) => string)];
  assert.equal(asBefore('kpihost', { ownWords: asked }), 111);
});

test('what a person named is in the list, and a word of the app is not', () => {
  const DIMS = [{ key: 'shop', label: 'Shop', many: 'shops' }], names = (): string[] => ['North', '', 'North'];
  assert.deepEqual([...ownWords(data({ DIMS, names }), null, lower)], ['Shops', 'Shop', 'shop', 'shops', 'North'], 'each once, no empty one');
  assert.deepEqual([...ownWords(data({ measures: { rows: { label: 'Rows', one: 'row', many: 'rows' } } }), 'Month', lower)], ['Shops'], 'rows and Month are the app\'s');
  assert.deepEqual([...ownWords(data({ measures: { rows: { label: 'Visits', one: 'visit', many: 'visits', things: true } } }), 'Order date', lower)], ['Shops', 'Visits', 'visits', 'visit', 'Order date', 'order date']);
});
