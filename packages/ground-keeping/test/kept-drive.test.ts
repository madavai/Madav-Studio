// The work kept in a person's drive: what this browser keeps of it, and what stands in the drive. Another name of the folder or of the main file, and the work kept there by another build would not be found again.
// No test of this project meets a real drive: what a request says is held here, what the drive answers to it is not.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { driveWork } from '../src/index.ts';
import { Page } from './handed.ts';

const made = (small: Record<string, string> = {}, chances: number[] = [0.123456789, 0.987654321]) => { const page = new Page(), left = [...chances]; for (const [k, t] of Object.entries(small)) page.stores.small.set(k, t); return { page, left, set: driveWork({ small: page.small, chance: () => left.shift() ?? 0.5, read: (t) => Date.parse(t) }) }; };
const KEY = 'portal.drive-keep', KEPT = '{"device":"abcd1234ef56","on":true,"drive":"d1","sent":{"main":"x","data-page-ab.json":"60e1a0f4-i"},"seen":1767225600000,"first":1767225601000,"last":1767225602000}';

test('the record: portal.drive-keep, with device, on, drive, sent, seen, first, last; kept as it is handed and read as it lies', () => {
  const now = made(); now.set.keep(JSON.parse(KEPT)); assert.deepEqual(Object.fromEntries(now.page.stores.small), { [KEY]: KEPT });
  const back = made({ [KEY]: KEPT }); assert.equal(JSON.stringify(back.set.kept()), KEPT); assert.equal(back.left.length, 2, 'a device that has a name is given none'); assert.deepEqual(back.page.log, [`small get ${KEY}`], 'reading writes nothing');
});
test('a device without a name of its own is given one of twelve small letters and figures, and keeps the rest of its record', () => {
  assert.equal(made().set.kept().device, '4fzzzxjylrxz'); assert.equal(made().set.kept().device.length, 12);
  assert.equal(made({}, [0.5, 0.25]).set.kept().device, 'i9', 'the two numbers, one after the other, in thirty-sixes');
  for (const device of ['', 'ABCD1234', 'short12', 'x'.repeat(17), 'abcd-1234', undefined, {}]) { const got = made({ [KEY]: JSON.stringify({ device, on: true }) }).set.kept(); assert.match(got.device, /^[a-z0-9]{12}$/, String(device)); assert.equal(got.on, true); }
  for (const device of ['abcd1234', 'x'.repeat(16)]) assert.equal(made({ [KEY]: JSON.stringify({ device }) }).set.kept().device, device);
});
test('what is no record is an empty one; a store that is refused gives one for this visit, a full one is passed over', () => {
  for (const t of ['{x', 'null', '[]', '5', '"x"', '']) assert.deepEqual(Object.keys(made({ [KEY]: t }).set.kept()), ['device'], t);
  const no = made(); no.page.mode = 'refused'; assert.match(no.set.kept().device, /^[a-z0-9]{12}$/); no.set.keep({ device: 'abcd1234' }); no.page.mode = 'full'; no.set.keep({ device: 'abcd1234' }); assert.equal(no.page.stores.small.size, 0);
});
test('the folder "<product> work", the main file workspace.json, and the two questions by which they are found', () => {
  const { set } = made(); assert.equal(set.MAIN, 'workspace.json'); assert.equal(set.FOLDER, 'application/vnd.google-apps.folder');
  assert.equal(set.folderName('Madav Studio'), 'Madav Studio work'); for (const none of [undefined, '', null]) assert.equal(set.folderName(none), 'Madav work');
  assert.equal(set.folderAsk('Madav work'), "name='Madav work' and mimeType='application/vnd.google-apps.folder' and trashed=false");
  assert.equal(set.folderAsk("O'Neil \\ Co's work"), "name='O\\'Neil \\\\ Co\\'s work' and mimeType='application/vnd.google-apps.folder' and trashed=false", 'a name with a mark or a slash in it cannot end the question');
  assert.equal(set.listAsk('f0ld3r'), "'f0ld3r' in parents and trashed=false");
});
test('a request of two parts, line by line', () => {
  const got = made({}, [0.5]).set.body({ name: 'workspace.json', parents: ['f'] }, '{"v":1}');
  assert.equal(got.type, 'multipart/related; boundary=madavi'); assert.equal(got.text, '--madavi\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n{"name":"workspace.json","parents":["f"]}\r\n--madavi\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n{"v":1}\r\n--madavi--');
});
test('a refusal by its number, in the word the status is said by', () => {
  const { set } = made();
  assert.deepEqual([[200, true], [204, true], [401, false], [404, false], [400, false], [429, false], [500, false], [503, false]].map(([n, ok]) => set.refused(n as number, ok as boolean)), ['', '', 'again', 'gone', 'net', 'net', 'net', 'net']);
  assert.deepEqual([[200, true], [401, false], [403, false], [404, false], [500, false]].map(([n, ok]) => set.lost(n as number, ok as boolean)), ['', 'again', 'gone', 'gone', 'net']);
  assert.deepEqual(['{"reason":"storageQuotaExceeded"}', 'quotaExceeded', 'rateLimitExceeded', 'userRateLimitExceeded', 'insufficientPermissions', ''].map(set.why), ['full', 'full', 'net', 'net', 'again', 'again']);
});
test('what the drive holds: the first file of each name, never one thrown away, and what the main file says of itself', () => {
  const { set } = made(), main = { id: 'm', name: 'workspace.json', modifiedTime: '2026-01-01T00:00:05Z', appProperties: { kind: 'main', device: 'abcd1234', label: 'a phone', saved: 'x' } }, part = { id: 'p', name: 'data-a.json' };
  assert.deepEqual(set.holds('f', [null, { id: 'x' }, { ...main, id: 'gone', trashed: true }, main, { ...main, id: 'second' }, part]), { folder: 'f', names: { 'workspace.json': main, 'data-a.json': part }, main, there: { device: 'abcd1234', label: 'a phone', when: 1767225605000 } });
  assert.deepEqual(set.holds('f', []), { folder: 'f', names: {}, main: null, there: null }); assert.deepEqual(set.holds('f', [{ name: 'workspace.json' }]).there, { device: '', label: '', when: 0 });
});
test('which parts a copy needs, each once, and their signs once it is put in place', () => {
  const { set } = made(); assert.deepEqual(set.needed({ v: 1, datasets: { a: { part: 'data-a.json' }, b: { part: 'data-b.json' }, c: null, d: {} }, files: { x: { part: 'file-x.json' }, y: { part: 'data-a.json' } }, more: { z: { part: 'no' } } }), ['data-a.json', 'data-b.json', 'file-x.json']);
  assert.deepEqual(set.needed({}), []); assert.throws(() => set.needed(null), TypeError, 'a main file that holds nothing stops');
  assert.equal(JSON.stringify(set.signs([{ name: 'data-a.json', hash: 'h1' }, { name: 'file-x.json', hash: 'h2' }])), '{"main":"x","data-a.json":"h1","file-x.json":"h2"}');
});
