import fs from 'node:fs'; import vm from 'node:vm'; import { createRequire } from 'node:module';
const es = createRequire('/home/user/Madav-Studio/apps/bridge/package.json')('esbuild'), acorn = createRequire('/opt/node-tools/node_modules/acorn/package.json')('./dist/acorn.js');
export const ROOT = '/home/user/Madav-Studio', MAIN = new URL('../main/old-studio/templates/', import.meta.url).pathname, PART = ROOT + '/packages/ground-counting/';
// ---- a value as the kept answers write it
export const enc = (v, seen = []) => {
  if (v === undefined) return { is: 'undefined' }; if (typeof v === 'number' && (!Number.isFinite(v) || Object.is(v, -0))) return { is: Object.is(v, -0) ? '-0' : String(v) };
  if (typeof v === 'function') return { is: 'function' }; if (v === null || typeof v !== 'object') return v; if (seen.includes(v)) return { is: 'round' }; seen = [...seen, v];
  if (Array.isArray(v)) return Array.from(v, (x) => enc(x, seen)); const o = Object.fromEntries(Object.entries(v).map(([k, x]) => [k, enc(x, seen)])); return Object.hasOwn(v, 'is') ? { is: 'object', of: o } : o;
};
const ODD = { NaN: NaN, Infinity: Infinity, '-Infinity': -Infinity, '-0': -0, undefined: undefined };
export const dec = (v) => Array.isArray(v) ? v.map(dec) : v && typeof v === 'object' ? 'is' in v ? v.is === 'object' ? Object.fromEntries(Object.entries(v.of).map(([k, x]) => [k, dec(x)])) : ODD[v.is] : Object.fromEntries(Object.entries(v).map(([k, x]) => [k, dec(x)])) : v;
export const answer = (f, given) => { try { return JSON.stringify(enc(f(...dec(given)))); } catch (e) { return JSON.stringify({ error: e.message }); } };
// ---- the old scripts of main, one shared name
export function oldHome(files, P = {}, change = (t) => t) { const w = { PORTAL: P }; for (const f of files) new Function('window', 'PORTAL', 'globalThis', change(fs.readFileSync(MAIN + f, 'utf8'), f))(w, P, w); return P; }
// ---- the piece without its types, as one text
export function textOf(entry) { const r = es.buildSync({ entryPoints: [PART + 'src/' + entry], bundle: true, write: false, format: 'iife', globalName: 'PIECE', target: 'es2023', charset: 'utf8', legalComments: 'none', treeShaking: true }); return r.outputFiles[0].text.replace(/^var PIECE = /m, 'PIECE = '); }
export const load = (text) => { vm.runInThisContext('var PIECE; ' + text); return globalThis.PIECE; };
// ---- every break: one sign, figure, word or letter of a pattern at a time
export function breaks(text) {
  const tree = acorn.parse(text, { ecmaVersion: 2023 }), out = [], put = (s, e, w) => out.push({ s, e, w });
  const OP = { '<': ['<=', '>'], '<=': ['<'], '>': ['>=', '<'], '>=': ['>'], '===': ['!=='], '!==': ['==='], '==': ['!='], '!=': ['=='], '+': ['-'], '-': ['+'], '*': ['/'], '/': ['*'], '%': ['+'], '&&': ['||'], '||': ['&&'], '|': ['&'], '&': ['|'], '>>': ['<<'], '>>>': ['>>'] };
  const go = (n, up) => {
    if (!n || typeof n.type !== 'string') return;
    if ((n.type === 'BinaryExpression' || n.type === 'LogicalExpression') && OP[n.operator]) { const i = text.indexOf(n.operator, n.left.end); for (const w of OP[n.operator]) put(i, i + n.operator.length, w); }
    if (n.type === 'AssignmentExpression' && n.operator === '+=') put(text.indexOf('+=', n.left.end), text.indexOf('+=', n.left.end) + 2, '=');
    if (n.type === 'Literal' && typeof n.value === 'number') { put(n.start, n.end, `(${n.value + 1})`); if (n.value) put(n.start, n.end, `(${n.value - 1})`); }
    if (n.type === 'Literal' && typeof n.value === 'string' && !(up && up.type === 'ExpressionStatement') && !(up && up.type === 'Property' && up.key === n)) put(n.start, n.end, JSON.stringify(n.value + '~'));
    if (n.type === 'Literal' && typeof n.value === 'boolean') put(n.start, n.end, String(!n.value));
    if (n.type === 'Literal' && n.regex) { const p = n.regex.pattern; for (let i = 0; i < p.length; i++) { const q = p.slice(0, i) + p.slice(i + 1); try { new RegExp(q, n.regex.flags); if (q) put(n.start, n.end, `/${q}/${n.regex.flags}`); } catch {} } for (const f of n.regex.flags) put(n.start, n.end, `/${p}/${n.regex.flags.replace(f, '')}`); }
    if (n.type === 'UnaryExpression' && n.operator === '!') put(n.start, n.start + 1, '!!');
    if ((n.type === 'IfStatement' || n.type === 'ConditionalExpression') && n.test) put(n.test.start, n.test.end, `!(${text.slice(n.test.start, n.test.end)})`);
    for (const k in n) { const v = n[k]; if (Array.isArray(v)) v.forEach((x) => go(x, n)); else if (v && typeof v === 'object' && k !== 'regex') go(v, n); }
  };
  const inside = tree.body.flatMap((s) => s.type === 'ExpressionStatement' && s.expression.type === 'AssignmentExpression' && s.expression.right.type === 'CallExpression' ? s.expression.right.callee.body.body : []);
  for (const s of inside) { if (s.type === 'ExpressionStatement' && text.slice(s.start, s.end).startsWith('__')) continue; if (s.type === 'VariableDeclaration' && /^var (__|\w+_exports)/.test(text.slice(s.start, s.end))) continue; if (s.type === 'ReturnStatement') continue; go(s, null); }
  return out;
}
// Picks the fewest questions that see every break. pool: { name: [given, ...] }; ask(piece) gives { name: function }.
export function pick(text, ask, pool, first = {}, most = 1e9, from = 0, part = 0, of = 1) {
  const good = ask(load(text)), Q = []; for (const name in pool) for (const g of pool[name]) Q.push({ name, g: JSON.stringify(enc(g)) });
  const seen = new Set(), L = Q.filter((q) => { const k = q.name + q.g; if (seen.has(k)) return false; seen.add(k); q.given = JSON.parse(q.g); q.a = answer(good[q.name], q.given); return true; });
  const kept = new Set(L.filter((q, i) => (first[q.name] || []).includes(q.given))), all = breaks(text).filter((b, i) => b.s >= from && i % of === part), left = [], t0 = Date.now(); let n = 0;
  globalThis.__one = (f, q) => answer(f[q.name], q.given) !== q.a;
  for (const b of all) {
    if (Date.now() - t0 > most) { left.push({ b, late: true }); continue; } n++;
    let f; try { f = ask(load(text.slice(0, b.s) + b.w + text.slice(b.e))); } catch { continue; }
    globalThis.__f = f; globalThis.__hit = null; const look = (list) => { globalThis.__l = list; try { vm.runInThisContext('__hit = null; for (const q of __l) if (__one(__f, q)) { __hit = q; break; }', { timeout: 1500 }); } catch { return 'stuck'; } return globalThis.__hit; };
    if (look([...kept])) continue; const h = look(L); if (!h) left.push({ b }); else if (h !== 'stuck') kept.add(h);
  }
  load(text); return { kept: L.filter((q) => kept.has(q)), asked: L.length, breaks: all.length, left, text };
}
export const where = (text, b) => `${JSON.stringify(text.slice(Math.max(0, b.s - 45), b.s))} [${text.slice(b.s, b.e)} -> ${b.w.slice(0, 40)}] ${JSON.stringify(text.slice(b.e, b.e + 30))}`;
export function keep(piece, kept) { const by = {}; for (const q of kept) (by[q.name] = by[q.name] || []).push(`    [${JSON.stringify(q.given)},${q.a}]`); fs.writeFileSync(`${PART}test/old/${piece}.json`, '{\n' + Object.keys(by).map((k) => `  ${JSON.stringify(k)}: [\n${by[k].join(',\n')}\n  ]`).join(',\n') + '\n}\n'); }
export function rnd(seed = 39) { let s = seed; const r = () => ((s = Math.imul(s ^ (s >>> 15), 2246822519) + 0x9e3779b9 | 0) >>> 0) / 4294967296; const o = { r, i: (n) => Math.floor(r() * n), of: (l) => l[Math.floor(r() * l.length)], some: (n, f) => Array.from({ length: Math.floor(r() * (n + 1)) }, (_, i) => f(i)) }; return o; }

// One share of the breaks a process, laid together at the end: node <file> <piece> share <i> <of>, then join.
export const share = (S, piece, r) => fs.writeFileSync(`${S}/${piece}.${r.part}.json`, JSON.stringify({ kept: r.kept.map((q) => ({ name: q.name, given: q.given, a: q.a })), breaks: r.breaks, left: r.left.map((l) => (l.late ? 'late' : where(r.text, l.b))) }));
export function joined(S, piece, of) { const L = Array.from({ length: of }, (_, i) => JSON.parse(fs.readFileSync(`${S}/${piece}.${i}.json`))), seen = new Set(), kept = L.flatMap((l) => l.kept).filter((q) => { const k = q.name + JSON.stringify(q.given); return !seen.has(k) && seen.add(k); }); keep(piece, kept); const left = L.flatMap((l) => l.left); console.log(`${piece}: ${L.reduce((n, l) => n + l.breaks, 0)} breaks, ${kept.length} questions kept, ${left.length} unseen, ${left.filter((x) => x === 'late').length} late`); return left; }
