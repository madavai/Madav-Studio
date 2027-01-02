// A page that holds the app, heard by the two real scripts of the page (assist-cleaner-description.js, then assist.js), on a page that holds nothing else yet. The rules are packages/ground-host's; these hold that
// the made script hands them over, that the old lines hear at once and not only when the shell stands, and the names a holding page and the shell ask by. Before them no quick check heard a message.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';
import vm from 'node:vm';

type Raw = any;
const read = (f: string): string => fs.readFileSync(new URL(`../../../old-studio/templates/${f}`, import.meta.url), 'utf8');
const SCRIPTS = ['keeping-app-alone.js', 'assist-cleaner-description.js', 'assist.js'], HOST = 'https://host.example', WHY = 'Nothing can be drawn or read in this copy of the portal.';

function page(hosts: unknown, framed = true) {
  const got: Raw[] = [], ears: [string, Raw][] = [], other = { postMessage: (o: Raw, to: string) => { got.push([structuredClone(o), to]); } };
  const box: Raw = vm.createContext({ document: { getElementById: (id: string) => (id === 'as-data' ? { textContent: JSON.stringify({ hosts }) } : null), documentElement: { hasAttribute: () => false } }, location: { hash: '' }, localStorage: { getItem: () => null, setItem() {} }, setTimeout, clearTimeout, addEventListener: (k: string, f: Raw) => { ears.push([k, f]); } });
  vm.runInContext('var window = this;', box); box.parent = framed ? other : box; for (const f of SCRIPTS) vm.runInContext(read(f), box, { filename: f });
  const hear = (data: Raw, origin = HOST): Raw[] => { got.length = 0; for (const [k, f] of ears) if (k === 'message') f({ origin, data, source: other }); return JSON.parse(JSON.stringify(got)); };
  return { P: box.PORTAL, got, ears, hear };
}

test('it hears as the scripts load, once, and before the shell stands', () => { const p = page([HOST]); assert.deepEqual(p.ears.map(([k]) => k), ['message']); assert.deepEqual(p.hear({ type: 'portal.assist', op: 'hello', id: 'h' }), [[{ op: 'hello', ok: false, why: WHY, type: 'portal.assist', id: 'h' }, HOST]]); });
test('an origin that is not on the company\'s list, or a message of another kind, hears nothing', () => {
  const p = page([HOST, 'https://UPPER.example', 'https://slash.example/', '*', 'null', 5]); for (const o of ['https://other.example', 'https://upper.example', 'https://slash.example', 'https://slash.example/', '*', 'null', `${HOST}/`]) assert.deepEqual(p.hear({ type: 'portal.assist', op: 'read' }, o), [], o); for (const d of [null, 'portal.assist', { type: 'portal' }]) assert.deepEqual(p.hear(d), []);
  for (const none of [undefined, [], HOST]) assert.deepEqual(page(none).hear({ type: 'portal.assist', op: 'read' }), []);
});
test('`PORTAL.assist.hello` says ready to each origin on the list; the list others see is a copy', () => {
  const p = page([HOST, 'https://second.example', 'nowhere']); assert.deepEqual([...p.P.assist.hosts], [HOST, 'https://second.example']); p.P.assist.hosts.push('https://other.example'); p.P.assist.hello();
  assert.deepEqual(JSON.parse(JSON.stringify(p.got)), [[{ type: 'portal.assist', op: 'ready', v: 1 }, HOST], [{ type: 'portal.assist', op: 'ready', v: 1 }, 'https://second.example']]); assert.deepEqual(p.hear({ type: 'portal.assist', op: 'read' }, 'https://other.example'), []); const alone = page([HOST], false); alone.P.assist.hello(); assert.deepEqual(alone.got, []);
});
test('once the shell has handed over what the page has, the same page is greeted and reads', async () => {
  const p = page([HOST]), el = (): Raw => ({ classList: { add() {}, toggle() {} }, appendChild() {}, addEventListener() {}, setAttribute() {}, querySelector: () => null }); let asked: Raw[] = [];
  const kit = { file: () => false, viewer: () => false, el, icon: () => null, read: () => ({ kind: 'home' }), sources: () => ({ yours: [] }), source: (...a: Raw[]) => { asked = a; return null; } }; try { p.P.assist.mount(kit); } catch { /* it draws its panel, and this page has no body */ }
  assert.deepEqual(p.hear({ type: 'portal.assist', op: 'hello', name: 'Madav.ai' }), [[{ op: 'hello', ok: true, v: 1, ops: ['read', 'sources', 'source', 'draw', 'open'], type: 'portal.assist' }, HOST]]);
  for (const [m, answer] of [[{ op: 'read', id: 'r' }, { op: 'read', ok: true, result: { kind: 'home' }, type: 'portal.assist', id: 'r' }], [{ op: 'source', source: 'abcd', rows: 900 }, { op: 'source', ok: false, result: null, type: 'portal.assist' }]] as [Raw, Raw][]) { assert.deepEqual(p.hear({ type: 'portal.assist', ...m }), []); await new Promise((ok) => setImmediate(ok)); assert.deepEqual(JSON.parse(JSON.stringify(p.got)), [[answer, HOST]]); } assert.deepEqual([...asked], ['abcd', 200]);
});
