// The reader of the old shared name. In the old Studio every script hangs its functions on one object of the page, PORTAL,
// and asks the others through it. This reads, from the scripts themselves, which names are hung there, by which file, and who asks.
// It follows a script as words and signs, never as running code: a second name for the shared name (`var P = PORTAL`) and for
// what hangs on it (`var W = PORTAL.widgets`) is followed inside the function that makes it.
// Used by tools/bridge.mjs. What it cannot follow it says, in `unread`.
import fs from 'node:fs';
import path from 'node:path';

export const SHARED = 'PORTAL';
export const MADE = '// Made by tools/bridge.mjs from';      // the first line of a script the bridge made: no old script, and not read
const LIST = '../engine/scripts.json';      // from the folder of the scripts, the one list of them: a script kept in parts is its parts joined in its order (old-studio/engine/scripts.py)
const PARTS = 'parts.txt';      // a folder of scripts with no such list says the order beside the parts themselves

const ID = /[A-Za-z_$\u00c0-\uffff][\w$\u00c0-\uffff]*/y;
const NUM = /0[xXoObB][\da-fA-F_]+n?|(?:\d[\d_]*\.?[\d_]*|\.\d[\d_]*)(?:[eE][+-]?\d+)?n?/y;
const SIGN = />>>=|\.\.\.|===|!==|\*\*=|<<=|>>=|>>>|\?\.|\?\?|=>|==|!=|<=|>=|&&|\|\||\+\+|--|[-+*/%&|^]=|<<|>>|\*\*|[{}()[\];,<>+\-*/%&|^!~?:=.@#]/y;
const BEFORE_REGEX = new Set(['return', 'typeof', 'instanceof', 'in', 'of', 'new', 'delete', 'void', 'throw', 'case', 'do', 'else']);

// A script as words and signs: { k: 'id' | 'sign' | 'text' | 'other', v, file }. Notes are left out.
export function words(text, file) {
  const out = [];
  let i = 0;
  const last = () => out[out.length - 1];
  const push = (k, v) => out.push({ k, v, file });
  while (i < text.length) {
    const c = text[i];
    if (/\s/.test(c)) { i += 1; continue; }
    if (text.startsWith('//', i)) { const end = text.indexOf('\n', i); i = end < 0 ? text.length : end; continue; }
    if (text.startsWith('/*', i)) { const end = text.indexOf('*/', i + 2); i = end < 0 ? text.length : end + 2; continue; }
    if (c === '"' || c === "'" || c === '`') {
      let j = i + 1;
      while (j < text.length && text[j] !== c) j += text[j] === '\\' ? 2 : 1;
      const inside = text.slice(i + 1, j);
      // What stands in ${...} of a text is code. It is not followed: the caller is told when the shared name stands in one.
      push(c === '`' && inside.includes('${') ? 'template' : 'text', inside);
      i = j + 1;
      continue;
    }
    if (c === '/') {
      const p = last();
      const divides = p && (p.k === 'other' || p.k === 'text' || p.k === 'template' || (p.k === 'id' && !BEFORE_REGEX.has(p.v)) || (p.k === 'sign' && (p.v === ')' || p.v === ']' || p.v === '}')));
      if (!divides) {
        let j = i + 1;
        let set = false;
        while (j < text.length && (set || text[j] !== '/') && text[j] !== '\n') { if (text[j] === '\\') j += 1; else if (text[j] === '[') set = true; else if (text[j] === ']') set = false; j += 1; }
        if (text[j] === '/') { j += 1; while (/[a-z]/.test(text[j] ?? '')) j += 1; push('other', text.slice(i, j)); i = j; continue; }
      }
    }
    ID.lastIndex = i;
    let m = ID.exec(text);
    if (m) { push('id', m[0]); i = ID.lastIndex; continue; }
    NUM.lastIndex = i;
    m = NUM.exec(text);
    if (m && m[0]) { push('other', m[0]); i = NUM.lastIndex; continue; }
    SIGN.lastIndex = i;
    m = SIGN.exec(text);
    if (m) { push('sign', m[0]); i = SIGN.lastIndex; continue; }
    push('other', c);
    i += 1;
  }
  return out;
}

// The scripts the one list joins from parts: the folder of the parts, and the parts in their order, both from the folder of all scripts.
const joinedIn = (list) => new Map([...list.page.flatMap((s) => s.files), ...list.beside].filter((f) => f.parts).map((f) => [f.file.replace(/\.js$/, ''), f.parts.map((p) => p.file)]));

// The scripts of a folder of the old Studio, each as it is read by the page: [{ name, pieces: [{ file, text }] }].
// A script kept in parts is one script; the scripts written inside a page (.html) are one script each.
export function scripts(folder) {
  const out = [];
  const one = path.join(folder, LIST);
  const joined = fs.existsSync(one) ? joinedIn(JSON.parse(fs.readFileSync(one, 'utf8'))) : null;
  const walk = (dir) => {
    const here = fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : 1));
    const rel = (name) => path.relative(folder, path.join(dir, name)).split(path.sep).join('/');
    const text = (name) => fs.readFileSync(path.join(dir, name), 'utf8').replace(/\r\n/g, '\n');
    const at = rel('');      // this folder, from the folder of all scripts
    if (joined ? joined.has(at) : here.some((e) => e.name === PARTS)) {
      const list = joined ? joined.get(at).map((f) => path.posix.relative(at, f)) : text(PARTS).split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#'));
      for (const name of list) {
        if (!fs.existsSync(path.join(dir, name)) && joined) throw new Error(`${one} names ${path.posix.join(at, name)}, which is not there. A piece of a script kept in parts is cut free of it before it is carried: it gets a script of its own in the list and in the page.`);
        if (!fs.existsSync(path.join(dir, name))) throw new Error(`${path.join(dir, PARTS)} names ${name}, which is not there. A piece of a script kept in parts is cut free of ${PARTS} before it is carried: it gets a file and a line of its own in the page.`);
      }
      out.push({ name: `${rel('')}.js`.replace('/.js', '.js'), pieces: list.map((name) => ({ file: rel(name), text: text(name) })) });
      for (const e of here) if (e.isFile() && e.name.endsWith('.js') && !list.includes(e.name)) out.push({ name: rel(e.name), pieces: [{ file: rel(e.name), text: text(e.name) }] });
    } else {
      for (const e of here) {
        if (e.isFile() && e.name.endsWith('.js')) out.push({ name: rel(e.name), pieces: [{ file: rel(e.name), text: text(e.name) }] });
        if (e.isFile() && e.name.endsWith('.html')) {
          let n = 0;
          for (const m of text(e.name).matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
            n += 1;
            if (/type="(?!text\/javascript|module)/.test(m[1])) continue;      // a block of values or of text, not a script
            out.push({ name: `${rel(e.name)}#${n}`, pieces: [{ file: rel(e.name), text: m[2] }] });
          }
        }
      }
    }
    for (const e of here) if (e.isDirectory()) walk(path.join(dir, e.name));
  };
  walk(folder);
  return out.filter((s) => !s.pieces.some((p) => p.text.startsWith(MADE)));
}

// A script without what a downloaded file leaves out: all from one mark to the next, also where the two stand in different parts (`pack`, templates/shell/views.js).
const [FROM, TO] = ['/*app<*/', '/*>app*/'];
export function withoutMarked(pieces) {
  let marked = false;
  return pieces.map(({ file, text }) => {
    let kept = '';
    for (let i = 0; i < text.length;) {
      const mark = marked ? TO : FROM;
      const at = text.indexOf(mark, i);
      if (!marked) kept += text.slice(i, at < 0 ? text.length : at);
      if (at < 0) break;
      marked = !marked;
      i = at + mark.length;
    }
    return { file, text: kept };
  });
}

const PLACES = new Set(['typeof', 'window', 'globalThis', 'self', 'global', 'this']);
const WHOLE = new Set(['.', '=', '||', '?', ':', '!==', '===', '!=', '==']);
const is = (t, v) => t !== undefined && t.k === 'sign' && t.v === v;
const TESTS = new Set(['&&', '||', '?', '===', '!==', '==', '!=', ')', ';', ',', ':', ']', '}', '.', '(', '[', '=', 'in', 'instanceof']);

// One script read: what it hangs on the shared name (`offers`), what it asks of it (`asks`), and what could not be followed (`unread`).
// A name is a path under the shared name, its steps joined by a dot: "exact", "shell.lang".
export function readScript(pieces) {
  const w = pieces.flatMap((p) => words(p.text, p.file));
  const offers = [];      // { name, file }
  const asks = [];        // { name, file, all }: `all` when the whole of it is handed on, so that whatever hangs under it is asked for too
  const unread = [];      // { file, why }
  for (const t of w) if (t.k === 'template' && t.v.includes(SHARED)) unread.push({ file: t.file, why: `the shared name stands inside a text with \${...}: ${t.v.slice(0, 60)}` });

  // The functions that are open, innermost last: the names each one makes, and what they stand for (a path, or null for "something else").
  const open = [{ names: new Map(), depth: -1 }];
  let depth = 0;
  const pending = [];     // a function whose opening brace has not come yet
  // `if (PORTAL.history) PORTAL.history.moved = ...`: what is hung only where its home stands. The tests that hold now, innermost last:
  // { names: what the test found there, depth, block: it holds for a { ... }, else up to the next ";" }.
  const tests = [];
  const tested = (i) => {
    let d = 0;
    const names = [];
    for (let at = i; at < w.length; at += 1) {
      if (is(w[at], '(')) d += 1;
      else if (is(w[at], ')')) { d -= 1; if (d === 0) return { names, end: at }; }
      else if (w[at].k === 'id' && !is(w[at - 1], '!')) { const c = chain(at); if (c && c.steps.length && !is(w[c.end], '(')) names.push(c.steps.join('.')); }
    }
    return { names, end: w.length };
  };
  const onlyWhere = (name) => tests.some((t) => t.names.some((n) => name.startsWith(`${n}.`)));
  const find = (name) => { for (let s = open.length - 1; s >= 0; s -= 1) if (open[s].names.has(name)) return open[s]; return null; };
  const standsFor = (name) => find(name)?.names.get(name) ?? null;

  // A path that starts at word i: PORTAL, window.PORTAL, or a second name of it, and the steps after it. Null when none starts here.
  const chain = (i) => {
    let at = i;
    let steps;
    if (w[at]?.k !== 'id' || is(w[at - 1], '.') || is(w[at - 1], '?.')) return null;
    if (w[at].v === SHARED) { steps = []; at += 1; }
    else if (is(w[at + 1], '.') && w[at + 2]?.k === 'id' && w[at + 2].v === SHARED) { steps = []; at += 3; }      // window.PORTAL, G.PORTAL
    else { const s = standsFor(w[at].v); if (!s) return null; steps = [...s]; at += 1; }
    while ((is(w[at], '.') || is(w[at], '?.')) && w[at + 1]?.k === 'id') { steps.push(w[at + 1].v); at += 2; }
    return { steps, end: at };
  };
  // What stands right of "=": a path this name now stands for, or null. `(window.PORTAL = window.PORTAL || {})` and `G.PORTAL && G.PORTAL.shell` are read too.
  const value = (i) => {
    let at = i;
    while (is(w[at], '(')) at += 1;
    const c = chain(at);
    if (!c) return whole(i);
    const next = w[c.end];
    if (is(next, '=')) return value(c.end + 1) ? c.steps : null;
    if (is(next, '&&')) { const more = value(c.end + 1); return more && more.join('.').startsWith(c.steps.join('.')) ? more : null; }
    if (is(next, '||') && ((is(w[c.end + 1], '{') && is(w[c.end + 2], '}')) || w[c.end + 1]?.v === 'null')) return c.steps;      // `PORTAL.drive || null`
    if (next === undefined || is(next, ')') || is(next, ',') || is(next, ';') || is(next, '}') || (next.k === 'id' && !TESTS.has(next.v))) return c.steps;
    return null;
  };
  // `(typeof window !== "undefined" ? (window.PORTAL = window.PORTAL || {}) : this.PORTAL || (this.PORTAL = {}))`: the shared name itself,
  // found wherever the script runs. Every word up to the end of the value is one of these, and the shared name is among them.
  function whole(i) {
    let d = 0;
    let seen = false;
    for (let at = i; at < w.length; at += 1) {
      const t = w[at];
      if (is(t, '(') || is(t, '{')) d += 1;
      else if (is(t, ')') || is(t, '}')) { d -= 1; if (d < 0) break; }
      else if (d === 0 && (is(t, ',') || is(t, ';'))) break;
      else if (t.k === 'id' && t.v === SHARED) { seen = true; if (is(w[at + 1], '.')) return null; }
      else if (t.k === 'id' ? !PLACES.has(t.v) : t.k === 'text' ? t.v !== 'undefined' : !(t.k === 'sign' && WHOLE.has(t.v))) return null;
    }
    return seen ? [] : null;
  }
  // The keys of `{ ... }` that opens at word i, as they are written at its first level.
  const keys = (i) => {
    const out = [];
    let d = 0;
    for (let at = i; at < w.length; at += 1) {
      if (is(w[at], '{') || is(w[at], '(') || is(w[at], '[')) d += 1;
      else if (is(w[at], '}') || is(w[at], ')') || is(w[at], ']')) { d -= 1; if (d === 0) break; }
      else if (d === 1 && (w[at].k === 'id' || w[at].k === 'text') && is(w[at + 1], ':') && (is(w[at - 1], '{') || is(w[at - 1], ','))) out.push({ name: w[at].v, file: w[at].file });
    }
    return out;
  };

  for (let i = 0; i < w.length; i += 1) {
    const t = w[i];
    if (is(t, '{')) {
      const f = pending.length && pending[pending.length - 1].at === i ? pending.pop() : null;
      if (f) open.push({ names: f.names, depth });
      depth += 1;
      continue;
    }
    if (is(t, '}')) {
      depth -= 1;
      if (open.length > 1 && open[open.length - 1].depth === depth) open.pop();
      while (tests.length && (tests[tests.length - 1].depth > depth || (tests[tests.length - 1].depth === depth && tests[tests.length - 1].block))) tests.pop();
      continue;
    }
    if (is(t, ';')) { while (tests.length && !tests[tests.length - 1].block && tests[tests.length - 1].depth === depth) tests.pop(); continue; }
    if (t.k !== 'id') continue;
    if (t.v === 'if' && is(w[i + 1], '(') && !is(w[i - 1], '.')) {
      const found = tested(i + 1);
      const sure = !w.slice(i + 1, found.end).some((x) => is(x, '||') || is(x, '?'));
      tests.push({ names: sure ? found.names : [], depth, block: is(w[found.end + 1], '{') });
      continue;      // what stands in the test is read as the walk comes to it
    }
    if (t.v === 'function' && !is(w[i - 1], '.')) {
      let at = i + 1;
      if (is(w[at], '*')) at += 1;
      if (w[at]?.k === 'id') at += 1;
      if (!is(w[at], '(')) continue;
      const names = new Map();
      let d = 0;
      for (; at < w.length; at += 1) {
        if (is(w[at], '(')) d += 1;
        else if (is(w[at], ')')) { d -= 1; if (d === 0) break; }
        else if (d === 1 && w[at].k === 'id' && (is(w[at - 1], '(') || is(w[at - 1], ','))) names.set(w[at].v, null);      // what a function is handed is something else, whatever its name
      }
      if (is(w[at + 1], '{')) pending.push({ at: at + 1, names });
      i = at;
      continue;
    }
    if (is(w[i - 1], '.') || is(w[i - 1], '?.')) continue;
    const scope = open[open.length - 1];
    const made = w[i - 1]?.k === 'id' && (w[i - 1].v === 'var' || w[i - 1].v === 'let' || w[i - 1].v === 'const');
    // a second name: `var P = PORTAL`, `W = P.widgets`
    if (is(w[i + 1], '=') && t.v !== SHARED && !(is(w[i + 2], '(') && w[i + 3]?.v === 'function')) {
      const v = value(i + 2);
      if (v) { (made ? scope : find(t.v) ?? scope).names.set(t.v, v); }
      else if (standsFor(t.v) && (made || is(w[i - 1], ','))) scope.names.set(t.v, null);
      if (v) continue;      // what stands right of "=" is read when the walk comes to it
    }
    if ((is(w[i + 1], ':') && (is(w[i - 1], '{') || is(w[i - 1], ','))) && t.v !== SHARED) continue;      // a key of that name, not the name
    const c = chain(i);
    if (!c) continue;
    const next = w[c.end];
    const name = c.steps.join('.');
    if (is(next, '=')) {
      if (c.steps.length) offers.push({ name, file: t.file, where: onlyWhere(name) });
      const lit = is(w[c.end + 1], '{') ? c.end + 1
        : (chain(c.end + 1) && is(w[chain(c.end + 1).end], '||') && is(w[chain(c.end + 1).end + 1], '{')) ? chain(c.end + 1).end + 1 : -1;
      if (!c.steps.length && lit >= 0) for (const k of keys(lit)) offers.push(k);      // window.PORTAL = { views: {}, view: function ... }
    } else if (c.steps.length) {
      const before = w[i - 1];
      const tested = is(before, '!') || (before?.k === 'id' && before.v === 'typeof') || (is(before, '(') && (w[i - 2]?.v === 'if' || w[i - 2]?.v === 'while'));
      const handedOn = !tested && (is(before, '(') || is(before, ',') || is(before, ':') || is(before, '[') || before?.v === 'return')
        && (is(next, ',') || is(next, ')') || is(next, ';') || is(next, ']') || is(next, '}'));
      // `PORTAL.kpiHost[which]`: any of what hangs under it may be meant
      asks.push({ name, file: t.file, all: handedOn || is(next, '[') });
    } else {
      const before = w[i - 1];
      const fine = !next || TESTS.has(next.v) || is(before, '!') || before?.v === 'typeof' || before?.v === 'var' || is(before, '=');
      const handedOn = (is(before, '(') || is(before, ',') || before?.v === 'return') && (is(next, ',') || is(next, ')') || is(next, ';')) && !(w[i - 2]?.v === 'if');
      if (handedOn || !fine) unread.push({ file: t.file, walks: true, why: `the whole shared name is handed on: ${w.slice(Math.max(0, i - 4), c.end + 3).map((x) => x.v).join(' ')}` });
    }
    i = c.end - 1;
  }
  return { offers, asks, unread };
}

// Everything the scripts of a folder hang on the shared name and ask of it:
// { names: Map(name → { offers: [file], asks: [file] }), unread: [{ file, why }] }, the files sorted.
// `known`: names that are on the list already. A name that has moved is offered by no old script, and is still what is asked for.
// `carried`: the scripts as a downloaded file has them, without what stands between the marks.
export function readNames(folder, known = [], carried = false) {
  const read = scripts(folder).map((s) => readScript(carried ? withoutMarked(s.pieces) : s.pieces));
  const offered = new Map();
  const always = new Set();      // the names some script hangs whether their home stands or not
  for (const r of read) for (const o of r.offers) { if (!offered.has(o.name)) offered.set(o.name, new Set()); offered.get(o.name).add(o.file); if (!o.where) always.add(o.name); }
  const names0 = new Set([...offered.keys(), ...known]);
  // What is asked belongs to the longest name that is offered: `exact.add(1, 2)` asks for "exact". Offered by no script: its first step.
  const home = (name) => {
    const steps = name.split('.');
    for (let n = steps.length; n > 0; n -= 1) if (names0.has(steps.slice(0, n).join('.'))) return steps.slice(0, n).join('.');
    return steps[0];
  };
  const asked = new Map();
  const ask = (name, file) => {
    if (offered.get(name)?.has(file)) return;      // a file does not ask itself
    if (!asked.has(name)) asked.set(name, new Set());
    asked.get(name).add(file);
  };
  for (const r of read) {
    for (const a of r.asks) {
      const name = home(a.name);
      ask(name, a.file);
      if (a.all && name === a.name) for (const under of names0) if (under.startsWith(`${name}.`)) ask(under, a.file);
    }
    // Who hangs something under another's name needs that name to be there.
    for (const o of r.offers) if (o.name.includes('.')) ask(home(o.name.slice(0, o.name.lastIndexOf('.'))), o.file);
  }
  const names = new Map();
  for (const name of [...new Set([...offered.keys(), ...asked.keys()])].sort()) {
    names.set(name, { offers: [...(offered.get(name) ?? [])].sort(), asks: [...(asked.get(name) ?? [])].sort(), ...(offered.has(name) && !always.has(name) ? { where: true } : {}) });
  }
  const unread = read.flatMap((r) => r.unread).sort((a, b) => (a.file + a.why < b.file + b.why ? -1 : 1));
  return { names, unread };
}
