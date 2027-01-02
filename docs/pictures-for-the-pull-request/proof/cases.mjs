// The door of messages, old beside new: node cases.mjs <old|now> <out.json> [group,...]. OLD and NOW name the two old-studio folders.
import fs from 'node:fs'; import path from 'node:path'; import { chromium, open, quiet, look, appPage, served, HOST, ROOT } from './lib.mjs';
const which = process.argv[2], out = process.argv[3], only = process.argv[4] ? process.argv[4].split(',') : null, res = {};
const two = ['https://host.test', 'https://second.test'];
// one case: what the pages heard since, what went wrong in the app, and what the app shows
function teller(group, a, more = []) {
  let e = 0, w = 0; const pages = () => [a.page, ...more];
  return async (name, act, o = {}) => {
    const n = []; for (const p of pages()) n.push(p.isClosed() ? 0 : await p.evaluate(() => (window.got || []).length));
    let gave; try { gave = await act(); } catch (x) { gave = 'proof stopped: ' + x.message.split('\n')[0]; }
    for (const p of pages()) if (!p.isClosed()) await quiet(p, o.ms || 160);
    const heard = []; for (const [i, p] of pages().entries()) heard.push(p.isClosed() ? ['closed'] : await p.evaluate((k) => (window.got || []).slice(k), n[i]));
    const f = a.frame && a.frame(), shows = f ? await f.evaluate(look).catch((x) => 'no look') : '';
    if (res[group + ': ' + name]) throw new Error('twice: ' + name);
    res[group + ': ' + name] = { heard, errors: a.errors.slice(e), words: a.words.slice(w).filter((x) => !/Service Worker/.test(x)), shows, gave: gave === undefined ? null : gave }; e = a.errors.length; w = a.words.length;
  };
}
// a browser's first visit lays the example in and loads once more by itself: the door is asked at a visit after that
const laid = async (a, f) => { for (let i = 0; i < 200; i++) { const x = f || a.frame(); if (x && await x.evaluate(() => PORTAL.shell.decks.list().length > 0).catch(() => false)) return; await a.page.waitForTimeout(100); } throw new Error('the example did not come'); };
const again = async (a, f) => { await a.ready(f); await laid(a, f); await a.page.waitForTimeout(900); await a.ready(f); await laid(a, f); };
const begin = async (b, o) => { const a = await open(b, which, o); await again(a); await a.page.reload(); await a.ready(); await laid(a); await quiet(a.page, 700); a.errors.length = 0; a.words.length = 0; return a; };
const say = (p, o) => p.evaluate((o) => window.say(o), o);
const DECK = { make: 'deck', title: 'From the host', slides: [{ title: 'One', parts: [{ kind: 'list', text: 'a\nb' }] }] };
const last = (f, s) => f.evaluate((s) => { const c = [...document.querySelectorAll('#assist .as-card')].pop(), x = c && c.querySelector(s); if (!x) return 'no ' + s; x.click(); return 'pressed'; }, s);
const G = {
  async good(b) {
    const a = await begin(b), t = teller('good', a), { page } = a;
    res['good: ready, as the app starts'] = { heard: [await page.evaluate(() => got.slice())], errors: a.errors.slice(), words: [], shows: await a.frame().evaluate(look), gave: null };
    await t('read before any hello', () => say(page, { op: 'read', id: 'r0' }));
    await t('hello without answers', () => say(page, { op: 'hello', id: 'h1' }));
    await t('hello with answers', () => say(page, { op: 'hello', id: 'h2', name: 'Madav.ai', answers: true }));
    await t('read', () => say(page, { op: 'read', id: 'r1' })); await t('sources', () => say(page, { op: 'sources', id: 's1' }));
    const id = await a.frame().evaluate(() => PORTAL.assist.sources().then((r) => ((r.yours || [])[0] || {}).id)); res['good: the id of a data set'] = { gave: id };
    for (const [k, rows] of Object.entries({ 'rows missing': undefined, 'rows 0': 0, 'rows 1': 1, 'rows 200': 200, 'rows 201': 201, 'rows -5': -5, 'rows a text': '7', 'rows words': 'many', 'rows 2.5': 2.5, 'rows 2.4': 2.4, 'rows null': null, 'rows yes': true, 'rows a list of one': [3], 'rows an object': {} })) await t('source, ' + k, () => page.evaluate(([i, r, has]) => window.say(has ? { op: 'source', id: 'q', source: i, rows: r } : { op: 'source', id: 'q', source: i }), [id, rows, rows !== undefined]));
    for (const [k, v] of [['NaN', 'NaN'], ['Infinity', 'Infinity'], ['a BigInt', '5n'], ['an object that is no figure', '({ valueOf: 1, toString: 2 })'], ['a date', 'new Date(5)']]) await t('source, rows ' + k, () => page.evaluate(([i, v]) => window.say({ op: 'source', id: 'q', source: i, rows: (0, eval)('(' + v + ')') }), [id, v]));
    await t('source, unknown', () => say(page, { op: 'source', id: 'q', source: 'nobody' })); await t('source, none said', () => say(page, { op: 'source', id: 'q' })); await t('source, an object', () => say(page, { op: 'source', id: 'q', source: { a: 1 } })); await t('source, an id with blanks round it', () => say(page, { op: 'source', id: 'q', source: '  ' + id + ' \n' }));
    await t('open', () => say(page, { op: 'open', id: 'o1' })); await t('open once more', () => say(page, { op: 'open' }));
    await t('draw, shown and not drawn', () => say(page, { op: 'draw', id: 'd1', description: DECK })); await t('draw, refused by the reader', () => last(a.frame(), '.as-skip'), { ms: 400 });
    await t('draw, a second one', () => say(page, { op: 'draw', id: 'd2', description: DECK })); await t('draw, drawn on a press', () => last(a.frame(), '.as-draw'), { ms: 1500 });
    await t('hello while the panel is open', () => say(page, { op: 'hello', id: 'h3', name: 'Again', answers: true }), { ms: 400 }); await t('close', () => a.frame().evaluate(() => PORTAL.assist.close()));
    await a.close();
  },
  async asked(b) {
    const a = await begin(b), t = teller('asked', a), { page } = a, f = () => a.frame(), ask = (w) => f().evaluate((w) => { PORTAL.assist.ask(w); }, w), id = () => page.evaluate(() => { const m = got.filter((x) => /op:"ask"/.test(x)).pop(); return m ? /id:"([^"]+)"/.exec(m)[1] : 'none'; });
    await say(page, { op: 'hello', name: 'Madav.ai', answers: true }); await t('a question goes to the host', () => ask('What shows?'), { ms: 400 });
    await t('an answer for nobody', () => say(page, { op: 'answer', id: 'nobody', text: 'x' })); let i = await id();
    await t('the answer', () => say(page, { op: 'answer', id: i, text: 'It shows the year.' }), { ms: 400 }); await t('the same answer once more', () => say(page, { op: 'answer', id: i, text: 'Twice.' }), { ms: 300 });
    await ask('And then?'); await quiet(page, 400); i = await id(); await t('an answer with a description', () => say(page, { op: 'answer', id: i, text: 'Here.', description: DECK }), { ms: 500 }); await t('its card drawn', () => last(f(), '.as-draw'), { ms: 1500 });
    await ask('A third'); await quiet(page, 400); i = await id(); await t('an answer with a description that is none', () => say(page, { op: 'answer', id: i, text: 'Here.', description: { make: 'erase' } }), { ms: 400 });
    await ask('A fourth'); await quiet(page, 400); i = await id(); await t('an answer without a text', () => say(page, { op: 'answer', id: i }), { ms: 400 });
    await ask('A fifth'); await quiet(page, 400); i = await id(); for (const k of ['constructor', 'toString', '__proto__', 'valueOf', 'hasOwnProperty', 'isPrototypeOf', 'propertyIsEnumerable', 'toLocaleString', '__defineGetter__', '__defineSetter__', '__lookupGetter__', '__lookupSetter__']) await t('an answer whose id is ' + k, () => say(page, { op: 'answer', id: k, text: 'x', description: DECK }));
    await t('after those the real one still arrives', () => say(page, { op: 'answer', id: i, text: 'Still here.' }), { ms: 400 });
    await ask('A sixth'); await quiet(page, 400); i = await id(); await t('an answer under its id with blanks round it', () => say(page, { op: 'answer', id: ' ' + i + ' ', text: 'Blanks.' }), { ms: 400 });
    await a.close();
  },
  async late(b) {
    const a = await begin(b, { clock: true }), t = teller('late', a), { page } = a; await page.clock.pauseAt(new Date('2027-01-02T10:00:00Z')); await say(page, { op: 'hello', name: 'Madav.ai', answers: true }); await quiet(page, 300); await a.frame().evaluate(() => { PORTAL.assist.ask('Are you there?'); }); await page.clock.runFor(1000); await quiet(page, 300);
    await t('after 119 seconds', async () => { await page.clock.runFor(118000); }); await t('after 120 seconds: no answer in time', async () => { await page.clock.runFor(2500); });
    await t('an answer that comes after', async () => { const i = await page.evaluate(() => /id:"([^"]+)"/.exec(got.filter((x) => /op:"ask"/.test(x)).pop())[1]); await say(page, { op: 'answer', id: i, text: 'Too late.' }); await page.clock.runFor(1000); }); await a.close();
  },
  async origin(b) {
    const three = async (t, say) => { for (const o of [{ op: 'hello', answers: true, id: 'h' }, { op: 'read', id: 'r' }, { op: 'draw', id: 'd', description: DECK }]) await t(o.op, () => say(o)); };
    for (const [name, hosts, at] of [['not listed', ['https://host.test'], 'https://other.test/'], ['another scheme', ['https://host.test'], 'http://host.test/'], ['another port', ['https://host.test'], 'https://host.test:8443/'], ['a name below it', ['https://host.test'], 'https://a.host.test/'], ['a name that begins so', ['https://host.test'], 'https://host.test.example/'],
      ['listed with a capital letter', ['https://Host.test'], 'https://host.test/'], ['listed with a slash', ['https://host.test/'], 'https://host.test/'], ['listed with its own port written out', ['https://host.test:443'], 'https://host.test/'], ['a list that is a text', 'https://host.test', 'https://host.test/'], ['no list', undefined, 'https://host.test/'], ['"*" on the list', ['*'], 'https://host.test/'], ['"null" on the list', ['null'], 'https://host.test/']]) {
      const a = await begin(b, { hosts, goto: at }), t = teller('origin, ' + name, a); await t('what it heard as the app started', () => a.page.evaluate(() => got.slice())); await three(t, (o) => say(a.page, o)); await a.close();
    }
    const a = await begin(b, { hosts: two }), { page } = a, t = teller('origin', a);
    const inner = (who, src) => t(who, () => page.evaluate((src) => new Promise((ok) => { const f = document.createElement('iframe'); f.setAttribute('sandbox', 'allow-scripts'); f.srcdoc = src; f.onload = () => setTimeout(ok, 400); document.body.appendChild(f); }), src));
    await inner('a sandboxed frame of the listed page', '<script>onmessage = function (e) { parent.postMessage("heard " + JSON.stringify(e.data), "*"); }; [{ op: "hello", answers: true }, { op: "read" }].forEach(function (o) { o.type = "portal.assist"; parent.frames[0].postMessage(o, "*"); });</scr' + 'ipt>');
    for (const [name, act] of [['the app\'s own window', () => { window.__own = []; addEventListener('message', (e) => { if (e.data && e.data.op) __own.push(JSON.stringify(e.data)); }); ['hello', 'read'].forEach((op) => postMessage({ type: 'portal.assist', op, answers: true }, '*')); }], ['a frame inside the app', () => { const f = document.createElement('iframe'); f.srcdoc = '<script>onmessage = function (e) { parent.__own.push("frame " + JSON.stringify(e.data)); }; ["hello", "read"].forEach(function (op) { parent.postMessage({ type: "portal.assist", op: op, answers: true }, "*"); });</scr' + 'ipt>'; document.body.appendChild(f); }]])
      await t(name, async () => { await a.frame().evaluate(act); await page.waitForTimeout(500); return a.frame().evaluate(() => __own.splice(0)); });
    await a.close();
    const c = await begin(b, { hosts: two }); await c.page.evaluate(() => { window.open('https://second.test/bare'); }); await c.page.waitForTimeout(600); const pop = c.ctx.pages().find((p) => /second/.test(p.url())); await pop.evaluate(() => { window.target = opener.frames[0]; });
    const u = teller('two listed', c, [pop]), s = (o) => say(pop, o), h = (o) => say(c.page, o), ask = (w) => c.frame().evaluate((w) => { PORTAL.assist.ask(w); }, w);
    await u('a listed window that is not the parent: hello', () => s({ op: 'hello', id: 'x', name: 'Second', answers: true })); await u('it reads', () => s({ op: 'read', id: 'x' })); await u('the panel asks it', () => ask('Who?'), { ms: 400 });
    await u('the other listed page answers in its place', async () => { const i = await pop.evaluate(() => /id:"([^"]+)"/.exec(got.filter((x) => /op:"ask"/.test(x)).pop())[1]); await h({ op: 'answer', id: i, text: 'From the other.' }); }, { ms: 400 });
    await u('then the first greets too', () => h({ op: 'hello', id: 'y', name: 'First', answers: true })); await u('the panel asks the one that greeted last', () => ask('And now?'), { ms: 400 });
    await u('answered', async () => { const i = await c.page.evaluate(() => /id:"([^"]+)"/.exec(got.filter((x) => /op:"ask"/.test(x)).pop())[1]); await h({ op: 'answer', id: i, text: 'Yes.' }); }, { ms: 400 });
    await u('the second greets and says it does not answer', () => s({ op: 'hello', name: 'Second' })); await u('the panel asks it all the same (an old fault)', () => ask('Still?'), { ms: 400 }); await u('a hundred hello in turn', async () => { for (let i = 0; i < 50; i++) { await s({ op: 'hello', name: 'S' + i, answers: true }); await h({ op: 'hello', name: 'F' + i, answers: true }); } });
    await u('its window is closed', () => pop.close()); await c.close();
  },
  async shape(b) {
    const a = await begin(b), t = teller('shape', a), { page } = a, raw = (code) => page.evaluate((code) => { window.raw((0, eval)('(' + code + ')')); }, code);
    for (const v of ['null', '"portal.assist"', '"{\\"type\\":\\"portal.assist\\",\\"op\\":\\"read\\"}"', '5', '0', 'true', 'undefined', '[]', '["portal.assist"]', '{}', '{ op: "read" }', '{ type: "portal.assist " , op: "read" }', '{ type: "Portal.Assist", op: "read" }', '{ type: "portal.draw", op: "read" }', '{ type: ["portal.assist"], op: "read" }', '{ type: new String("portal.assist"), op: "read" }', '{ type: 1, op: "read" }', '{ type: null, op: "read" }', '{ data: { type: "portal.assist", op: "read" } }', 'new Map([["type", "portal.assist"]])', 'new Date(5)', '10n', 'new Uint8Array(3)'])
      await t('not meant for it: ' + v, () => raw(v));
    for (const v of ['{ type: "portal.assist" }', '{ type: "portal.assist", op: "nothing", id: "n" }', '{ type: "portal.assist", op: "Read", id: "n" }', '{ type: "portal.assist", op: "read ", id: "n" }', '{ type: "portal.assist", op: 5 }', '{ type: "portal.assist", op: ["read"] }', '{ type: "portal.assist", op: { a: 1 } }', '{ type: "portal.assist", op: null }', '{ type: "portal.assist", op: "ready" }', '{ type: "portal.assist", op: "ask", id: "n", text: "x" }', '{ type: "portal.assist", op: "constructor" }', '{ type: "portal.assist", op: "__proto__" }',
      'new Blob(["x"], { type: "portal.assist" })', 'Object.assign(["a list"], { type: "portal.assist", op: "read", id: "l" })', 'JSON.parse(\'{"type":"portal.assist","op":"open","id":"p","__proto__":{"op":"read"}}\')',
      '{ type: "portal.assist", op: "open", id: { a: 1 } }', '{ type: "portal.assist", op: "open", id: 5 }', '{ type: "portal.assist", op: "open", id: 0 }', '{ type: "portal.assist", op: "open", id: 0.1 }', '{ type: "portal.assist", op: "open", id: NaN }', '{ type: "portal.assist", op: "open", id: 7n }', '{ type: "portal.assist", op: "open", id: "" }', '{ type: "portal.assist", op: "open", id: "   " }', '{ type: "portal.assist", op: "open", id: null }', '{ type: "portal.assist", op: "open", id: ["a"] }', '{ type: "portal.assist", op: "open", id: "x".repeat(40) }', '{ type: "portal.assist", op: "open", id: "x".repeat(41) }', '{ type: "portal.assist", op: "open", id: "x".repeat(39) + " y" }', '{ type: "portal.assist", op: "open", id: "a\\nb\\tc\\u0000d\\u007f" }', '{ type: "portal.assist", op: "open", id: "constructor" }', '{ type: "portal.assist", op: "open", id: "__proto__" }', '{ type: "portal.assist", op: "open", id: "toString" }', '{ type: "portal.assist", op: "open", id: "<img src=x onerror=alert(1)>" }', '{ type: "portal.assist", op: "open", id: "\\ud83d\\ude42".repeat(25) }',
      '{ type: "portal.assist", op: "read", id: "k", ok: false, result: "mine", why: "x" }'])
      await t(v.slice(0, 90), () => raw(v));
    await a.frame().evaluate(() => PORTAL.assist.open());
    for (const v of ['5', 'null', '{ a: 1 }', '["Madav"]', '"x".repeat(41)', '"  two\\n lines "', '""', '"<b>bold</b>"', '"constructor"']) { await t('hello, its name ' + v, () => raw('{ type: "portal.assist", op: "hello", answers: 1, name: ' + v + ' }'), { ms: 250 }); }
    for (const v of ['"no"', '0', 'null', '""', '[]', '{}', '"false"']) await t('hello, answers ' + v, () => raw('{ type: "portal.assist", op: "hello", name: "N", answers: ' + v + ' }'), { ms: 250 });
    for (const v of ['undefined', 'null', '5', '[]', '"a text"', '"{ \\"make\\": \\"deck\\", \\"title\\": \\"T\\", \\"slides\\": [ { \\"title\\": \\"One\\" } ] }"', '{}', '{ make: "erase" }', '{ make: "deck", slides: "none" }', '{ d: { make: "deck", title: "Past the cleaner", slides: [] }, left: [] }', '{ make: "deck", title: "<script>window.__ran = 1</scr" + "ipt>", slides: [ { title: "<img src=x onerror=\'window.__ran = 1\'>", parts: [ { kind: "para", text: "javascript:window.__ran = 1" } ] } ] }', '{ description: { make: "tile", tile: { form: "columns", m: "Nothing" } } }', '{ make: "tile", tile: null }'])
      await t('draw, described as ' + v.slice(0, 80), async () => { await raw('{ type: "portal.assist", op: "draw", id: "d", description: ' + v + ' }'); await page.waitForTimeout(250); return a.frame().evaluate(() => String(window.__ran)); }, { ms: 250 });
    await a.close();
  },
  async large(b) {
    const a = await begin(b), t = teller('large', a), { page } = a; const raw = (code) => page.evaluate((code) => { window.raw((0, eval)('(' + code + ')')); }, code);
    await t('an id of a million letters', () => raw('{ type: "portal.assist", op: "open", id: "x".repeat(1e6) }'), { ms: 500 }); await t('an id of a million blanks and a letter', () => raw('{ type: "portal.assist", op: "open", id: " ".repeat(1e6) + "y" }'), { ms: 800 }); await t('a name of a million letters', () => raw('{ type: "portal.assist", op: "hello", name: "n".repeat(1e6), answers: true }'), { ms: 500 }); await t('a source of a million letters', () => raw('{ type: "portal.assist", op: "source", source: "s".repeat(1e6) }'), { ms: 500 });
    await t('an op of a million letters', () => raw('{ type: "portal.assist", op: "o".repeat(1e6), id: "n" }'), { ms: 500 }); await t('a description of five megabytes', () => raw('{ type: "portal.assist", op: "draw", id: "big", description: { make: "deck", title: "Large", slides: Array.from({ length: 50 }, function (_, i) { return { title: "S" + i, parts: [ { kind: "para", text: "w".repeat(1e5) } ] }; }) } }'), { ms: 1200 });
    await t('a description a thousand deep', () => raw('{ type: "portal.assist", op: "draw", id: "deep", description: (function () { var o = { make: "deck" }; for (var i = 0; i < 1000; i++) o = { description: o }; return o; })() }'), { ms: 500 }); await t('rows a thousand lists deep', () => raw('{ type: "portal.assist", op: "source", id: "q", rows: (function () { var o = [9]; for (var i = 0; i < 1000; i++) o = [o]; return o; })() }'), { ms: 500 });
    await t('a description that holds itself', () => raw('{ type: "portal.assist", op: "draw", id: "ring", description: (function () { var o = { make: "deck", title: "Ring", slides: [] }; o.description = o; o.slides.push({ title: "One", parts: [o] }); return o; })() }'), { ms: 500 });
    await t('thirty megabytes that are not believed', () => raw('{ type: "someone.else", op: "draw", description: "z".repeat(3e7) }'), { ms: 800 }); await t('after all that it still reads', () => say(page, { op: 'read', id: 'end' })); await a.close();
    const c = await begin(b, { goto: 'https://other.test/' }), u = teller('large, not listed', c); await u('thirty megabytes of an origin that is not listed', () => c.page.evaluate(() => { raw({ type: 'portal.assist', op: 'draw', description: 'z'.repeat(3e7) }); }), { ms: 800 });
    // whether the app so much as opens what a stranger sent: the question `data` is counted
    await u('what a stranger sent is not opened', async () => { await c.frame().evaluate(() => { const d = Object.getOwnPropertyDescriptor(MessageEvent.prototype, 'data'); window.__asks = 0; Object.defineProperty(MessageEvent.prototype, 'data', { configurable: true, get() { if (/^https:\/\/other/.test(this.origin)) window.__asks++; return d.get.call(this); } }); }); await say(c.page, { op: 'read' }); await c.page.waitForTimeout(300); return c.frame().evaluate(() => 'asked ' + window.__asks + ' times'); }); await c.close();
  },
  async often(b) {
    const a = await begin(b), t = teller('often', a), { page } = a;
    await t('a thousand hello in a row', () => page.evaluate(() => { for (let i = 0; i < 1000; i++) say({ op: 'hello', id: 'h' + i, name: 'N' + i, answers: i % 2 === 0 }); }), { ms: 900 }); await t('a thousand open at once', () => page.evaluate(() => { for (let i = 0; i < 1000; i++) say({ op: 'open', id: 'o' + i }); }), { ms: 900 });
    await t('a thousand read at once', () => page.evaluate(() => { for (let i = 0; i < 1000; i++) say({ op: 'read', id: 'r' + i }); }), { ms: 1500 }); await t('a thousand hello with the panel open', () => page.evaluate(() => { for (let i = 0; i < 1000; i++) say({ op: 'hello', name: 'P' + i, answers: true }); }), { ms: 900 });
    await t('read, sources and hello mixed: in which order they come back', () => page.evaluate(() => { ['read', 'hello', 'sources', 'open', 'read', 'source', 'hello'].forEach((op, i) => say({ op, id: 'm' + i })); }), { ms: 500 });
    await t('the same draw twice', () => page.evaluate((d) => { say({ op: 'draw', id: 'd1', description: d }); say({ op: 'draw', id: 'd1', description: d }); }, DECK), { ms: 600 }); await t('the second of them drawn', () => last(a.frame(), '.as-draw'), { ms: 1500 }); await a.close();
  },
  async early(b) {
    let go; const hold = { on: false, file: /shell-app\./, held: new Promise((ok) => { go = ok; }) }, a = await open(b, which, { hold }), { page } = a; await again(a); hold.on = true; await page.reload({ waitUntil: 'commit' }); for (let i = 0; i < 200; i++) { const f = a.frame(); if (f && await f.evaluate(() => !!(window.PORTAL && PORTAL.assist)).catch(() => false)) break; await page.waitForTimeout(50); }
    const t = teller('early', { ...a, frame: () => null }); for (const o of [{ op: 'hello', id: 'h', answers: true }, { op: 'read', id: 'r' }, { op: 'draw', id: 'd', description: DECK }, { op: 'nothing' }, { op: { a: [1] }, id: 'o' }, { op: 'answer', id: 'constructor' }, { id: 'no op' }]) await t('before the shell stands: ' + JSON.stringify(o).slice(0, 50), () => say(page, o));
    await t('a Blob of that type', () => page.evaluate(() => { raw(new Blob(['x'], { type: 'portal.assist' })); })); go(); await a.ready(); await quiet(page, 900); const u = teller('early, then', a); await u('the shell stands: what was said before is forgotten', () => a.frame().evaluate(() => PORTAL.assist.probe().then((w) => JSON.stringify(w)))); await u('read', () => say(page, { op: 'read', id: 'r2' })); await a.close();
  },
  async window(b) {
    const a = await open(b, which, { goto: 'https://host.test/bare' }), { page } = a; await page.evaluate(() => { window.target = window.open('https://portal.test/index.html#home'); }); await page.waitForTimeout(500); const app = a.ctx.pages().find((p) => /portal\.test/.test(p.url())); await app.waitForLoadState(); const fr = () => app.mainFrame(); await again(a, fr()); await app.reload(); await a.ready(fr()); await quiet(page, 700);
    const t = teller('in a window of its own', { ...a, frame: fr }); await t('no ready', () => page.evaluate(() => got.slice())); await t('hello', () => say(page, { op: 'hello', name: 'Opener', answers: true })); await t('sources', () => say(page, { op: 'sources', id: 's' }));
    await t('the host closes with a question under way', async () => { await page.evaluate(() => { say({ op: 'read', id: 'r' }); say({ op: 'sources', id: 's' }); }); await page.close(); await app.waitForTimeout(600); }); await t('a question to a host that is gone', async () => { await app.evaluate(() => { PORTAL.assist.ask('Anybody?'); }); await app.waitForTimeout(600); return app.evaluate(() => JSON.stringify(PORTAL.assist.who())); }); await a.close();
  },
  async nodraw(b) {
    const all = async (t, page) => { for (const o of [{ op: 'hello', id: 'h', name: 'M', answers: true }, { op: 'read', id: 'r' }, { op: 'sources', id: 's' }, { op: 'source', id: 'q', source: 'abcd' }, { op: 'draw', id: 'd', description: DECK }, { op: 'open', id: 'o' }, { op: 'answer', id: '__proto__' }, { op: 'nothing', id: 'n' }, { op: 5 }]) await t(JSON.stringify(o).slice(0, 48), () => say(page, o)); };
    const v = await open(b, which, { turn: (x) => x.replace(/(<script type="application\/json" id="ro-data"[^>]*>)([\s\S]*?)(<\/script>)/, (m, p, j, z) => p + JSON.stringify({ on: true, others: 'viewer', editors: [], viewers: [] }) + z) }); await v.page.waitForTimeout(2500); await v.page.reload(); await v.page.waitForTimeout(1500); await quiet(v.page, 700); const t = teller('a viewer', v); await t('can it draw', () => v.frame().evaluate(() => JSON.stringify([PORTAL.assist.can(), document.documentElement.hasAttribute('data-viewer')]))); await all(t, v.page); await v.close();
    for (const [name, file] of [['the one file of the artifact', path.join(ROOT[which], '../artifact.html')], ['a downloaded dashboard', path.join(ROOT[which], '../dashboard.html')], ['a downloaded presentation', path.join(ROOT[which], '../presentation.html')]]) {
      if (!fs.existsSync(file)) { res[name + ': NOT TRIED'] = { gave: 'no file' }; continue; } const body = fs.readFileSync(file, 'utf8').replace(/(<script type="application\/json" id="as-data">)([\s\S]*?)(<\/script>)/, (m, p, j, z) => { const d = JSON.parse(j); d.hosts = ['https://host.test']; return p + JSON.stringify(d).replace(/</g, '\\u003c') + z; });
      const c = await open(b, which, { body }); await c.page.waitForTimeout(3500); await quiet(c.page, 700); const u = teller(name, c); await u('what it says as it opens', () => c.page.evaluate(() => got.slice())); await u('the assistant in it', () => c.frame().evaluate(() => JSON.stringify([!!window.PORTAL, !!(window.PORTAL && PORTAL.assist), document.title, document.body.innerText.length > 50]))); await all(u, c.page); await c.close();
    }
  },
};
const b = await chromium.launch(), t0 = Date.now();
for (const g of Object.keys(G)) { if (only && !only.includes(g)) continue; try { await G[g](b); } catch (e) { res[g + ': THE PROOF STOPPED'] = { gave: String(e.stack).slice(0, 600) }; } }
await b.close(); fs.writeFileSync(out, JSON.stringify(res, null, 1)); console.log(which, only || 'all', Object.keys(res).length, 'cases,', served[which], 'pages given out,', Date.now() - t0, 'ms', Object.keys(res).filter((k) => /STOPPED|NOT TRIED/.test(k)).join());
