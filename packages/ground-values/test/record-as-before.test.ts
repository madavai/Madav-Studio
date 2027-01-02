// A record of a file as it goes on (`recordNewerFile`): the old Studio's own lines answered these lives of a source before they were taken out of `ingest.js`; the piece answers them again,
// act by act. Each life stands in `old/ingest-record-newer-file.json` because a break of the piece, at one place, is seen by it.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';
import { recordNewerFile } from '../src/index.ts';
import { life, mark, page, type Life } from './record-page.ts';

type Any = any;
const KEPT: { q: Life; a: Record<string, string> }[] = JSON.parse(fs.readFileSync(new URL('old/ingest-record-newer-file.json', import.meta.url), 'utf8'));
const INGEST = fs.readFileSync(new URL('../../../old-studio/templates/ingest.js', import.meta.url), 'utf8');

test('every kept life of a source is answered as the old lines answered it, act by act', async () => {
  const P = page(recordNewerFile); let acts = 0;
  assert.ok(KEPT.length > 50, 'the kept lives are there');
  for (const { q, a } of KEPT) { const got = await life(P, q); assert.deepEqual(Object.keys(got), Object.keys(a), q.t); for (const k of Object.keys(a)) { assert.equal(mark(got[k]), a[k], `${k}\n${q.t}\n${q.t2}`); acts++; } }
  assert.ok(acts > 500, `${acts} acts were asked`);
});

test('the kept lives reach every rule the page asks: a kind changed and back, another table counted, a newer file, rows added', () => {
  const acts = new Set(KEPT.flatMap((x) => Object.keys(x.a).map((k) => k.split(' ')[0]!)));
  assert.deepEqual([...acts].sort(), ['bare', 'coins', 'counted', 'given', 'lookOf', 'newer', 'noted', 'rekind', 'turns', 'typed', 'went']);
});

test('the old script takes the rules from the part, hands the reader its five when they are there, and keeps no rule of its own', () => {
  assert.equal(INGEST.split('PORTAL.cutIngestFilePlainValues.recordNewerFile(').length, 2);
  assert.ok(INGEST.includes('ASK.pgBare = pgBare; ASK.pgFile = pgFile; ASK.pgOthers = pgOthers; ASK.pgKept = pgKept; ASK.figForm = figForm;'));
  for (const n of ['pgPer', 'pgBare', 'pgNoted', 'pgPerWorn', 'pgLookOf', 'pgRaw', 'pgFile', 'pgTurn', 'pgOthers', 'pgSleep', 'pgCounted', 'pgKind', 'pgWent', 'pgWhere', 'pgKept', 'pgChose', 'pgObjs', 'pgPack', 'pgKeyed', 'went', 'placed', 'calledSo', 'tablesKept', 'tablesAlone',
    'pgAlign', 'pgUnits', 'pgCoins', 'coins2', 'coined', 'pgSigns', 'pgTyped', 'signedAs', 'pgMeet', 'pgUnread', 'pgSwapped', 'pgAdd', 'keysGiven', 'keepGiven', 'figForm', 'pgRekind']) assert.ok(!INGEST.includes(`function ${n}(`), n);
  for (const n of ['CHOSEN', 'READING', 'IN_LOOK', 'KNEW', 'MET', 'PG_CARRY']) assert.ok(!new RegExp(`\\bvar ${n}\\b|, ${n} = `).test(INGEST), n);
});

test('the set offers the twenty names the old script hangs or hands on, and no other', () => {
  const P = page(recordNewerFile), seen: string[] = []; page((ask: Any) => { const R = recordNewerFile(ask); seen.push(...Object.keys(R)); return R; });
  assert.deepEqual(seen, ['pgBare', 'pgFile', 'pgOthers', 'pgKept', 'figForm', 'pgCounted', 'pgAlign', 'tablesAlone', 'keysGiven', 'pgWent', 'pgAdd', 'pgMeet', 'pgUnread', 'pgSwapped', 'pgTyped', 'coins2', 'coined', 'pgRekind', 'pgNoted', 'pgLookOf']);
  assert.equal(typeof P.ingest.counted, 'function');
});

test('what is asked of the page is asked when a rule runs, never as the set is made, and a page without it is passed over as before', async () => {
  const asked: string[] = []; let made = false;
  const P = page((ask: Any) => { const R = recordNewerFile({ ...ask, sources: () => { asked.push('sources'); return ask.sources(); }, names: () => { asked.push('names'); return ask.names(); }, cells: () => { asked.push('cells'); return ask.cells(); }, signs: () => { asked.push('signs'); return ask.signs(); } }); made = true; return R; });
  assert.ok(made); assert.equal(asked.length, 0, 'nothing is asked while the scripts load');
  await life(P, KEPT[0]!.q); assert.ok(asked.includes('sources'));
  const bare = recordNewerFile({ ...Object.fromEntries(['has', 'PLAIN'].map((n) => [n, n === 'has' ? (o: Any, k: string) => Object.prototype.hasOwnProperty.call(o, k) : /^-?\d+(\.\d+)?$/])), sources: () => undefined, names: () => undefined, cells: () => undefined, signs: () => undefined } as Any);
  assert.equal(bare.coined('12', { k: 'cur', cur: 'EUR', d: 2 }, { cur: 'EUR' }), '12'); assert.equal(bare.pgTyped({ sums: ['m0'] }, 'the cells', null), 'the cells');
});

// A day of a sheet is a number of days since the end of 1899. The old lines said `new Date((n - 25569) * 86400000)`; a part of the ground names no clock, so the piece counts from the first day of 1970 by the calendar.
test('a day read back from its number is the old day to the millisecond: before 1900, at a year\'s turn, on a leap day, and very far', () => {
  const days = [-40000.5, -1, 0, 0.25, 1, 59, 60, 61, 366, 25568, 25569, 25570, 36525, 36526, 45350, 45351, 45352, 46022, 46023, 46387, 46388, 2958465, 1e7, 8.64e10, -8.64e10, 1e15, NaN, Infinity];
  for (const n of days) assert.ok(Object.is(new Date((n - 25569) * 86400000).getTime(), new Date(Date.UTC(1970, 0, 1) + (n - 25569) * 86400000).getTime()), String(n));
  for (let n = -60000; n < 80000; n += 37) assert.equal(new Date((n - 25569) * 86400000).getTime(), new Date(Date.UTC(1970, 0, 1) + (n - 25569) * 86400000).getTime());
});

test('a column whose days came the other way round is found on the same days as the old lines found it', () => {
  // the old lines of `pgSwapped`, letter for letter, with the old form of a day
  function swappedOld(old: Any, nw: Any) {
    var out: Any[] = [], daysOf = function (d: Any, k: Any) {
      var c = d.cols.indexOf(k), j = (d.said || []).indexOf(k), s = new Set(), last: Any = null, names = (d.dims || {})[k]; if (c < 0) return s;
      d.rows.forEach(function (r: Any) { var t = j < 0 ? null : r[d.cols.length + j], m; if (typeof t === "number") { t = Math.floor(t); if (t !== last) s.add(last = t); return; } if (t != null) return; m = /^([0-9]{4})-([0-9]{2})$/.exec(String(names ? names[r[c]] : r[c])); if (m) s.add(Date.UTC(+m[1]!, +m[2]! - 1, 1) / 86400000 + 25569); }); return s;
    }, over = function (n: Any) { var x = new Date((n - 25569) * 86400000), d = x.getUTCDate(), m = x.getUTCMonth() + 1; return d > 12 || d === m ? null : Date.UTC(x.getUTCFullYear(), d - 1, m) / 86400000 + 25569; };
    nw.cols.forEach(function (k: Any) {
      if ((nw.said || []).indexOf(k) < 0 || old.cols.indexOf(k) < 0 || (k !== "month" && !(nw.dims || {})[k])) return;
      var was = daysOf(old, k), now = daysOf(nw, k), n = 0, hit = 0, one: Any = null, same = false, on: Any = {}; was.forEach(function (d: Any) { on[new Date((d - 25569) * 86400000).getUTCDate()] = 1; if (over(d) !== null) n++; }); if (Object.keys(on).length !== 1 || was.size < 2) return;
      now.forEach(function (d: Any) { var o = over(d); if (o === null) return; if (was.has(d)) same = true; if (was.has(o)) { hit++; if (one === null) one = [o, d]; } }); if (hit && !same && hit * 2 >= n) out.push({ key: k, label: nw.labels[k], was: one[0], now: one[1] });
    }); return out;
  }
  const PG = page(recordNewerFile).ingest.page, day = (y: number, m: number, d: number) => Date.UTC(y, m - 1, d) / 86400000 + 25569; let found = 0;
  const rec = (days: number[]) => ({ cols: ['d0', 'm0'], said: ['d0'], dims: { d0: days.map(String) }, labels: { d0: 'Seen', m0: 'Sales' }, rows: days.map((n, i) => [i, 1, n]) });
  for (const y of [1850, 1899, 1900, 1904, 1999, 2000, 2024, 2025, 2026, 2100, 9999]) for (const dd of [1, 2, 5, 12]) {
    const was = [2, 3, 4, 7, 11, 12].filter((m) => m !== dd).map((m) => day(y, m, dd)), now = [2, 3, 4, 7, 11, 12].filter((m) => m !== dd).map((m) => day(y, dd, m));      // the same days, day and month the other way round
    for (const [a, b] of [[was, now], [now, was], [was, was], [was.concat([day(y, 2, 29), day(y, 12, 31), day(y + 1, 1, 1)]), now], [was.map((n) => n + 0.75), now]] as [number[], number[]][]) {
      const got = PG.swapped(rec(a), rec(b)); assert.deepEqual(got, swappedOld(rec(a), rec(b)), `${y} ${dd}`); found += got.length; }
  }
  assert.ok(found > 40, `${found} columns were found the other way round`);
});

test('a thing taken up once more stays as it is: the act taken off and laid on again, a look of a reading, a kind chosen twice', async () => {
  const P = page(recordNewerFile), PG = P.ingest.page, enc = (t: string) => new TextEncoder().encode(t); let n = 0;
  for (const { q } of KEPT.slice(0, 40)) {
    const g = (await P.ingest.sheets(q.n, enc(q.t)))[0], d = structuredClone(g.data), sum = d.sums[0]; if (!sum) continue;
    d.look = { per: { [sum]: 3 }, wear: { [sum]: { k: 'pct', d: 0 } } };
    const once = PG.noted(structuredClone(d)); assert.deepEqual(PG.noted(structuredClone(PG.bare(once))), once);      // (the act is laid on the record as it is without it: every reading is made on that one) assert.deepEqual(PG.bare(PG.bare(once)), PG.bare(once));
    const l = PG.lookOf(d.look, { per: { [sum]: 1 } }); assert.deepEqual(PG.lookOf(l, { per: { [sum]: 1 } }), l);
    const k = PG.rekind(structuredClone(g.data), { [sum]: 'avg' }); assert.deepEqual(PG.rekind(structuredClone(k), { [sum]: 'avg' }), k); n++;
  }
  assert.ok(n > 20, `${n} sources were asked`);
});

// The old script was loose, a made script is strict. One rule writes into the record it is handed: `pgNoted` lays the act on the record itself. Loose, a record that may not be written into was passed over without
// a word and came back without the act; strict, it stops. Every other rule answers a frozen record as it answers any other.
test('a record that may not be written into stops the one rule that writes into it, and changes no other answer', async () => {
  const P = page(recordNewerFile); let stops = 0, same = 0;
  for (const { q } of KEPT.slice(0, 60)) {
    const open = await life(P, q), cold = await life(P, q, true);
    for (const k of Object.keys(open)) {
      if (mark(open[k]) === mark(cold[k])) { same++; continue; }
      assert.equal(k, 'noted', `${k}\n${q.t}`); assert.match((cold[k] as Any).stopped, /read only|not extensible/); stops++;
    }
  }
  assert.ok(stops > 10 && same > 300, `${stops} stops, ${same} the same`);
});
