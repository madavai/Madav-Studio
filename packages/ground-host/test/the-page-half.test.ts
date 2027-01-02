// A page that holds the app, heard and answered by the very lines of assist.js: what this part says and what the old lines keep doing round it. Each story is told with the lines as they stood and as they stand.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { type Act, made, NOW, OLD, type Story, tell } from './the-page-half.ts';

type Raw = any;
const HOST = 'https://host.example', SECOND = 'https://second.example', T = 'portal.assist';
const both = async (s: Story): Promise<string[]> => { const was = await tell(OLD, s), now = await tell(NOW, s); assert.deepEqual(now, was); return now; };
const run = (...acts: Act[]): Promise<string[]> => both({ acts });
const sent = (log: string[]): string[] => log.filter((l) => /(^|\] )to /.test(l)).map((l) => l.replace(/^\[\d+\] /, ''));
const hear = (m: Raw, more: Raw = {}): Act => ['hear', more.origin === undefined ? HOST : more.origin, m, more.from || 'page'];
const say = (op: Raw, more: Raw = {}): Act => hear({ type: T, op, ...more });
// what is written between one act and the next
const after = (log: string[], n: number): string[] => { const at = log.map((l, i) => (l.startsWith('- ') ? i : -1)).filter((i) => i >= 0); return log.slice(at[n]! + 1, at[n + 1] ?? -1); };

test('it hears as the script loads, once, and asks for nothing else then', async () => { assert.deepEqual(await run(), ['hears "message"', 'at the end: waits for ; its own true']); });
test('an origin that is not listed: what it sent is not even opened, and nothing is asked, set or sent', async () => {
  for (const origin of ['https://other.example', 'http://host.example', `${HOST}:8443`, `${HOST}/`, 'https://Host.example', `${HOST}.test`, 'https://a.host.example', 'null', '', '*', null, 5]) assert.deepEqual(after(await run(hear({ type: T, op: 'read' }, { origin })), 0), ['asks origin'], String(origin));
  assert.deepEqual(after(await both({ hosts: [], acts: [say('read')] }), 0), ['asks origin']);
});
test('what an origin that is not listed sent is never read: neither the lines as they stood nor those of today ask for it, and a listed one is asked', async () => {
  for (const text of [OLD, NOW]) { let reads = 0; const sealed = (origin: string): Act => ['hear', origin, { get type() { reads++; return T; }, get op() { reads++; return 'read'; }, get id() { reads++; return 'x'; } }]; const l = await tell(text, { acts: [sealed('https://other.example')] }); assert.equal(reads, 0); assert.ok(!l.some((x) => /asks data|^(\[\d\] )?to /.test(x))); await tell(text, { acts: [sealed(HOST)] }); assert.ok(reads > 2); }
});
test('a listed origin that says something else: opened, and passed over without a word', async () => {
  for (const m of [null, undefined, 0, 5, true, '', T, `{"type":"${T}","op":"read"}`, 10n, [], ['portal.assist'], {}, { op: 'read' }, { type: 'Portal.Assist', op: 'read' }, { type: `${T} `, op: 'read' }, { type: [T], op: 'read' }, { type: 1 }, { type: null }]) assert.deepEqual(after(await run(hear(m)), 0), ['asks origin', 'asks data'], JSON.stringify(String(m)));
});
test('believed: a list and every other object of that type, from any listed origin, whichever window sent it', async () => {
  assert.deepEqual(sent(await run(hear(Object.assign(['x'], { type: T, op: 'open' })), hear({ type: T, op: 'open' }, { origin: SECOND, from: 'second' }))), [`to page: {op:"open",ok:true,type:"${T}"} at "${HOST}"`, `to second: {op:"open",ok:true,type:"${T}"} at "${SECOND}"`]);
});
test('an old oddity, as it is: a file (a Blob) whose kind is "portal.assist" counts as a message without an op', async () => {
  const blob = new Blob(['x'], { type: T }); assert.equal(after(await run(hear(blob)), 0).at(-1), 'asks can'); assert.deepEqual(sent(await run(['mount', false], hear(blob))), [`to page: {op:undefined,ok:false,why:"Nothing can be drawn or read in this copy of the portal.",type:"${T}"} at "${HOST}"`]);
});
test('a copy that cannot draw: every believed message is answered with its own op as it came, and nothing more is asked', async () => {
  const why = 'Nothing can be drawn or read in this copy of the portal.';
  for (const op of ['hello', 'read', 'draw', 'answer', 'nothing', 5, { a: [1] }, undefined]) { const l = await run(['mount', false], say(op, { id: 'x' })); assert.deepEqual(after(l, 1).filter((x) => x !== 'asks data').slice(0, -1), ['asks origin', 'asks source', 'asks origin', 'asks can'], String(op)); assert.equal(sent(l).length, 1); assert.match(sent(l)[0]!, /^to page: \{op:.*,ok:false,why:"Nothing can/); assert.ok(sent(l)[0]!.includes(`why:"${why}",type:"${T}",id:"x"} at "${HOST}"`)); }
});
test('hello: who greets, whether it answers, the five ops in their order; an open panel asks again who answers, after the answer', async () => {
  const l = await run(say('hello', { id: 'h', name: ' Madav \n two ', answers: 'yes' }), ['panel', true], say('hello')), a = after(l, 0), b = after(l, 2);
  assert.deepEqual(a.slice(-5), [`host is {origin:"${HOST}",name:"Madav two",answers:true,post:a function}`, 'probed is null', 'who is null', `to page: {op:"hello",ok:true,v:1,ops:["read","sources","source","draw","open"],type:"${T}",id:"h"} at "${HOST}"`, 'asks isOpen']);
  assert.deepEqual(b.slice(-4), [`host is {origin:"${HOST}",name:"Madav.ai",answers:false,post:a function}`, `to page: {op:"hello",ok:true,v:1,ops:["read","sources","source","draw","open"],type:"${T}"} at "${HOST}"`, 'asks isOpen', 'asks who answers'], 'where it does not answer, who answered before still stands');
});
test('read, sources and source: asked at once, answered one turn later, each in its own form', async () => {
  const l = await run(say('read', { id: 'r' }), say('sources'), say('source', { source: 'abcdefghijklmn', rows: '7.6' }), ['gives', 'source', undefined], say('source'), ['gives', 'source', 0], say('source', { rows: 0 }));
  assert.deepEqual(after(l, 0).slice(-2), ['asks read()', `[1] to page: {op:"read",ok:true,result:{kind:"home"},type:"${T}",id:"r"} at "${HOST}"`]); assert.deepEqual(after(l, 1).slice(-2), ['asks sources()', `[1] to page: {op:"sources",ok:true,result:{yours:[]},type:"${T}"} at "${HOST}"`]);
  assert.deepEqual(after(l, 2).slice(-2), ['asks source("abcdefghijkl",8)', `[1] to page: {op:"source",ok:true,result:{id:"abcd",rows:3},type:"${T}"} at "${HOST}"`]); for (const n of [4, 6]) assert.deepEqual(after(l, n).slice(-2), ['asks source("",50)', `[1] to page: {op:"source",ok:false,result:null,type:"${T}"} at "${HOST}"`]);
});
test('rows that are no figure stop the message, with the browser\'s own error, before a data set is asked for', async () => { for (const rows of [10n, { valueOf: 1, toString: 2 }]) { const a = after(await run(say('source', { rows })), 0); assert.equal(a.filter((x) => x.startsWith('stops: ')).length, 1); assert.ok(!a.some((x) => /asks source\(|^to /.test(x))); } });
test('draw: what is described goes to the one entry point as it came, and the answer says whether it was made', async () => {
  const l = await run(say('draw', { id: 'd', description: { make: 'deck' } }), ['gives', 'draw', { made: false, why: 'no' }], say('draw'));
  assert.deepEqual(after(l, 0).slice(-2), ['asks draw({make:"deck"},"host")', `[1] to page: {op:"draw",ok:true,result:{made:true,what:"deck"},type:"${T}",id:"d"} at "${HOST}"`]); assert.deepEqual(after(l, 2).slice(-2), ['asks draw(undefined,"host")', `[1] to page: {op:"draw",ok:false,result:{made:false,why:"no"},type:"${T}"} at "${HOST}"`]);
});
test('open: the panel first, then the answer. An op it does not know: nothing', async () => { assert.deepEqual(after(await run(say('open')), 0).slice(-2), ['opens the panel', `to page: {op:"open",ok:true,type:"${T}"} at "${HOST}"`]); for (const op of ['Hello', 'ready', 'ask', 'constructor', '', null, 5, ['read']]) assert.equal(after(await run(say(op, { id: 'x' })), 0).at(-1), 'asks can', String(op)); });
test('answer: who waits under that id is told the whole message, once; for an id nobody waits for nothing happens', async () => {
  const l = await run(['waits for', 'a1'], say('answer', { id: 'b2', text: 'x' }), say('answer', { id: ' a1 ', text: 'yes' }), say('answer', { id: 'a1', text: 'again' })); assert.equal(after(l, 1).at(-1), 'asks can'); assert.equal(after(l, 2).at(-1), `a1 is answered: {type:"${T}",op:"answer",id:" a1 ",text:"yes"}`); assert.equal(after(l, 3).at(-1), 'asks can'); assert.deepEqual(sent(l), []);
});
test('an old fault, as it is: an answer under a name every object knows finds something. Nine do nothing, three stop with an error; nothing is sent, set or lost', async () => {
  for (const id of ['constructor', 'toString', 'valueOf', 'hasOwnProperty', 'isPrototypeOf', 'propertyIsEnumerable', 'toLocaleString', '__lookupGetter__', '__lookupSetter__']) assert.equal(after(await run(say('answer', { id })), 0).at(-1), 'asks can', id);
  for (const [id, why] of [['__proto__', 'waits[id] is not a function'], ['__defineGetter__', 'Object.prototype.__defineGetter__: Expecting function'], ['__defineSetter__', 'Object.prototype.__defineSetter__: Expecting function']] as const) { const l = await run(['waits for', 'a1'], say('answer', { id, text: 'x' }), say('answer', { id: 'a1' })); assert.equal(after(l, 1).at(-1), `stops: ${why}`, id); assert.match(after(l, 2).at(-1)!, /^a1 is answered/); assert.match(l.at(-1)!, /its own true$/); }
});
test('another old fault, as it is: a second listed page that greets without answering takes the place of the one that answers, and is asked', async () => {
  const l = await run(say('hello', { answers: true }), hear({ type: T, op: 'hello', name: 'Second' }, { origin: SECOND, from: 'second' }), ['ask it', { op: 'ask', id: 'a1', text: 'x' }]); assert.ok(!after(l, 1).some((x) => /^(probed|who) is/.test(x))); assert.deepEqual(after(l, 2), [`to second: {op:"ask",id:"a1",text:"x",type:"${T}"} at "${SECOND}"`, `posted, gives undefined, it is {op:"ask",id:"a1",text:"x",type:"${T}"} now`]);
});
test('a send that fails is passed over: a window that is gone, one that never was, an answer no window can take', async () => {
  for (const from of ['gone', 'none'] as const) { const l = await run(hear({ type: T, op: 'hello', answers: true }, { from }), hear({ type: T, op: 'read' }, { from }), ['ask it', { op: 'ask' }]); assert.ok(!l.some((x) => /stops|lost/.test(x)), from); assert.deepEqual(sent(l), []); assert.match(after(l, 2).at(-1)!, /^posted, gives undefined/); }
  const l = await run(['gives', 'read', { f: () => 1 }], say('read')); assert.deepEqual(sent(l), []); assert.ok(!l.some((x) => /stops|lost/.test(x)));
});
test('a reading that fails is lost without an answer, as before', async () => { const l = await run(['fails', 'read'], say('read', { id: 'r' })); assert.deepEqual(sent(l), []); assert.ok(l.some((x) => x.endsWith('lost: read failed'))); });
test('ready: once for each listed origin, to that origin alone, in the list\'s order; nothing where none is listed or the app stands in no frame', async () => {
  assert.deepEqual(after(await run(['ready']), 0), [HOST, SECOND].map((o) => `to page: {type:"${T}",op:"ready",v:1} at "${o}"`)); assert.deepEqual(after(await both({ hosts: [], acts: [['ready']] }), 0), []); assert.deepEqual(after(await both({ framed: false, acts: [['ready']] }), 0), []);
});
test('no answer ever goes anywhere but to the one that asked, at its own origin', async () => {
  let n = 0; for (let i = 0; i < 400; i++) { let from = '', origin = ''; for (const l of await both(made(i))) { const h = /^- hear (.*) from (\w+)$/.exec(l); if (h) { origin = h[1]!; from = h[2]!; } else if (/^- /.test(l)) origin = ''; const m = /(?:^|\] )to (\w+): .* at (.*)$/.exec(l); if (m && origin) { n++; assert.equal(`${m[1]} ${m[2]}`, `${from} ${origin}`, l); } } } assert.ok(n > 300, `${n} answers looked at`);
});
test('made-up stories, 2,000 of them, asking by asking and turn by turn', async () => { for (let i = 1000; i < 3000; i++) await both(made(i)); });
