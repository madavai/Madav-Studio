// same.mjs <old cut file> <the part's file> [old=new ...]: takes the types off, gives the names back, and says every statement that is another one.
import fs from 'node:fs'; import { createRequire } from 'node:module';
const es = createRequire('/home/user/Madav-Studio/apps/bridge/package.json')('esbuild');
const [,, oldF, newF, ...more] = process.argv; let old = fs.readFileSync(oldF, 'utf8'); const neu = fs.readFileSync(newF, 'utf8');
const names = Object.fromEntries(more.map((m) => m.split('=')).map(([a, b]) => [b, a])); const hang = old.match(/  SHARED_NAME\.cut\w+ = \{([^}]*)\};\n\}\)\(\);\s*$/);
if (hang) { for (const m of hang[1].split(',')) { const [k, v] = m.split(':').map((x) => x && x.trim()); if (k && v) names[k] = v; } old = old.slice(old.indexOf('var SHARED_NAME')); old = old.slice(old.indexOf('\n') + 1, old.indexOf(hang[0])); }
const say = (t, loader) => es.transformSync(t, { loader, target: 'es2023', charset: 'utf8', legalComments: 'none' }).code;
let js = say(neu.replace(/^import .*$/gm, '').replace(/^export (?=(var|function|const|let|interface|type)\b)/gm, ''), 'ts');
for (const k in names) js = js.replace(new RegExp(`(?<![\\w$."])${k}(?![\\w$])`, 'g'), names[k]);
js = say(js, 'js');
const flat = (t) => { const out = {}; let cur = null; for (const l of t.split('\n')) { const m = /^(?:var|let|const|function|async function) ([\w$]+)/.exec(l); if (m) { cur = m[1]; out[cur] = l; } else if (cur) out[cur] += '\n' + l; } for (const k in out) out[k] = out[k].replace(/\n?\s*\/\/.*$/gm, '').trim(); return out; };
const A = flat(say(old, 'js')), B = flat(js); let same = 0;
for (const k of Object.keys(A)) { if (!(k in B)) { console.log('NOT IN THE PART:', k); continue; } if (A[k] === B[k]) same++; else { const a = A[k], b = B[k]; let i = 0; while (a[i] === b[i]) i++; console.log(`DIFFERS ${k}\n  old: …${JSON.stringify(a.slice(Math.max(0, i - 30), i + 100))}\n  new: …${JSON.stringify(b.slice(Math.max(0, i - 30), i + 100))}`); } }
for (const k of Object.keys(B)) if (!(k in A)) console.log('NEW IN THE PART:', k);
console.log(`${same} of ${Object.keys(A).length} the very same`);
