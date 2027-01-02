// A tab's name that stands in two workbooks, typed from a third source, means neither: it is left as it was typed. Typed in one of the two it is that one's own tab.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { host, made } from './handed-terms.ts';

test('a tab of two workbooks is taken from neither when a third source names it', () => {
  const { at, T } = made(), tab = (id: string, name: string, book: string) => ({ id, name, book, tab: 'Jan', no: 0, cols: [] }); at.host = host({ list: [tab('a1', 'North Jan', 'N'), tab('b1', 'South Jan', 'S'), { id: 'c1', name: 'Plan', cols: [] }] });
  assert.deepEqual([T.farHome('=Jan!B2', 'c1'), T.farHome('=Jan!B2', 'a1'), T.farHome('=Jan!B2', 'b1'), T.farHome("='South Jan'!B2", 'c1')], ['=Jan!B2', "='#a1'!B2", "='#b1'!B2", "='#b1'!B2"]);
});
