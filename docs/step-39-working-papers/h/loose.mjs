// The cut lines as they were (loose) and as they will be (strict), asked the same with everything frozen, and with one value at a time odd.
import fs from 'node:fs'; import { enc, rnd } from './lib.mjs'; import { asked, setRules, stand, calls } from './src.mjs';
const text = fs.readFileSync('../sources-cut.js', 'utf8'), make = (t) => { const w = { PORTAL: {} }; new Function('window', 'globalThis', t)(w, w); return w.PORTAL.cutSourcesColumnsChangesHeadings.sourcesRules(stand); };
const L0 = make(text.replace('  "use strict";\n', '')), loose = asked(L0), strict = asked(make(text)), freeze = (v) => { if (v && typeof v === 'object' && !Object.isFrozen(v)) { Object.freeze(v); Object.values(v).forEach(freeze); } return v; };
setRules(L0); const ODD = [null, undefined, 0, -1, NaN, '', 'x', 'constructor', '__proto__', true, false, [], {}, [null], 40, 'Not given']; const R = rnd(+process.argv[2] || 11); let n = 0, bad = 0; const by = {};
const ask = (f, g) => { try { return JSON.stringify(enc(f(...g))); } catch (e) { return 'ERR ' + e.message; } };
const spots = (v, at = []) => v && typeof v === 'object' ? Object.keys(v).flatMap((k) => [[...at, k], ...spots(v[k], [...at, k])]) : []; const set = (g, at, x) => { let o = g; for (const k of at.slice(0, -1)) o = o[k]; o[at.at(-1)] = x; };
const t0 = Date.now(); while (Date.now() - t0 < 25000) for (const [name, given] of calls(R)) {
  const one = (g, how) => { const a = ask(loose[name], structuredClone(g).map((x) => (how ? freeze(x) : x))), b = ask(strict[name], structuredClone(g).map((x) => (how ? freeze(x) : x))); n++; by[name] = (by[name] || 0) + 1; if (a !== b && bad++ < 5) console.log('OTHER', name, how, JSON.stringify(enc(g)).slice(0, 250), a.slice(0, 160), b.slice(0, 160)); };
  one(given, true); const sp = spots(given); if (sp.length) for (let i = 0; i < 6; i++) { const g = structuredClone(given); set(g, R.of(sp), R.of(ODD)); one(g, i % 2 === 0); }
}
console.log(`${n} questions of ${Object.keys(by).length} functions, ${bad} answered otherwise by strict`);
