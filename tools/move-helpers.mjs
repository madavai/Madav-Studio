#!/usr/bin/env node
// The temporary helpers of the move, counted by a program (step 307). Both must be zero before the move is called finished (decision 84).
//   node tools/move-helpers.mjs    says the numbers as they are here. Changes nothing.
// The rules, read from the scripts as words and signs, so a note or a text never counts:
//   a "cut" name     a name on the bridge's list (apps/bridge/src/names.json) that begins with "cut" and a capital letter.
//   a thin line      a function in an old script whose whole body hands on: function f(a) { return PORTAL.cut<Name>.<name>.apply(this, arguments); }
//                    PORTAL may stand there by a second name of the script (P, G.PORTAL, window.PORTAL).
//   an old line that calls a cut name    any other call of what hangs under a "cut" name of the list: PORTAL.cut<Name>.<name>( ... )
//   an old line that reads from one      any other use: a list of words, or the name on whole.
// An old script is one of old-studio/templates/ that the bridge did not make. What cannot be worked out is null, never 0: the page says "not counted".
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { scripts, words } from './bridge-names.mjs';

const LIST = 'apps/bridge/src/names.json', OLD = 'old-studio/templates';
const CUT = /^cut[A-Z]/;

// The end of the brackets that open at i.
function shut(w, i) {
  let deep = 0;
  for (let k = i; k < w.length; k += 1) {
    if (w[k].k === 'sign' && /^[({[]$/.test(w[k].v)) deep += 1;
    else if (w[k].k === 'sign' && /^[)}\]]$/.test(w[k].v)) { deep -= 1; if (!deep) return k; }
  }
  return -1;
}

// One script's text: its thin lines, and the other places that ask one of these names.
export function inScript(text, names) {
  const w = words(text), v = (i) => (w[i]?.k === 'id' || w[i]?.k === 'sign' ? w[i].v : null);
  const reads = (i, list) => list.every((x, k) => v(i + k) === x);
  const thin = new Set();      // where the cut name of each thin line stands
  for (let i = 0; i < w.length; i += 1) {
    if (v(i) !== 'function' || w[i + 1]?.k !== 'id' || v(i + 2) !== '(') continue;
    let k = shut(w, i + 2) + 1;
    if (!k || !reads(k, ['{', 'return'])) continue;
    k += 2;
    while (w[k]?.k === 'id' && !CUT.test(w[k].v) && v(k + 1) === '.') k += 2;
    if (!CUT.test(v(k) ?? '') || v(k - 1) !== '.' || v(k + 1) !== '.' || w[k + 2]?.k !== 'id' || !reads(k + 3, ['.', 'apply', '(', 'this', ',', 'arguments', ')'])) continue;
    const end = k + 10 + (v(k + 10) === ';' ? 1 : 0);
    if (v(end) === '}') thin.add(k);
  }
  const out = { thin: thin.size, calls: 0, reads: 0 };
  w.forEach((x, i) => {
    if (x.k !== 'id' || !names.has(x.v) || v(i - 1) !== '.' || thin.has(i)) return;
    const called = v(i + 1) === '.' && w[i + 2]?.k === 'id' && (v(i + 3) === '(' || (v(i + 3) === '.' && ['apply', 'call'].includes(v(i + 4)) && v(i + 5) === '('));
    out[called ? 'calls' : 'reads'] += 1;
  });
  return out;
}

// { cut, thin, calls, reads }, each a number or null; null for a project that has neither the bridge nor the old scripts.
export function helpers(root) {
  const at = (p) => path.join(root, p);
  if (!fs.existsSync(at('apps/bridge')) && !fs.existsSync(at(OLD))) return null;
  const out = { cut: null, thin: null, calls: null, reads: null };
  let names = null;
  try { names = new Set(Object.keys(JSON.parse(fs.readFileSync(at(LIST), 'utf8')).names).filter((n) => CUT.test(n))); out.cut = names.size; } catch { /* no list that can be read: not counted */ }
  try {
    // A file can be a script by itself and a part of a joined one (cells.js): it is counted once.
    const all = [...new Map(scripts(at(OLD)).flatMap((s) => s.pieces).map((p) => [`${p.file}\n${p.text}`, p])).values()];
    if (!all.length) return out;      // an old folder without a script is not the old Studio
    const got = all.filter((p) => /\bcut[A-Z]/.test(p.text)).map((p) => inScript(p.text, names ?? new Set()));
    const sum = (k) => got.reduce((n, g) => n + g[k], 0);
    out.thin = sum('thin');
    if (names) { out.calls = sum('calls'); out.reads = sum('reads'); }
  } catch { /* the scripts cannot be read: not counted */ }
  return out;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const h = helpers(path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')) ?? {}, say = (n) => n ?? 'not counted';
  console.log(`Names that begin with "cut": ${say(h.cut)}\nThin lines: ${say(h.thin)}\nOld lines that call a cut name: ${say(h.calls)}\nOld lines that read from one: ${say(h.reads)}`);
}
