// A made script in a downloaded file: wherever a script goes that asks for it, it goes too, and it stands before the lines cut out of that script.
// Used by tools/bridge.mjs --check. Which script goes where is read, never kept here. There are two such files (old-studio/templates/shell/views.js):
//   a dashboard's: the scripts handed to every file, then those only some files ask for, then the viewer's own files, each kind by its places
//     in the one list (old-studio/engine/scripts.json: `handed`, `asked`, `viewer`)
//   the page's own: every script whose tag in shell.html says `data-part`, in the page's order
// Both leave out what stands between the marks /*app<*/ and /*>app*/. So a script whose only asking lines stand there does not ask in a file,
// and the made script is rightly not in it. (The viewer's own files are taken as they are, marks and all.)
import fs from 'node:fs';
import path from 'node:path';
import { readNames, scripts, withoutMarked, words } from './bridge-names.mjs';

const LIST = 'old-studio/engine/scripts.json';
const PAGE = 'old-studio/templates/shell.html';
const KINDS = ['handed', 'asked', 'viewer'];      // in the order a dashboard's file has them
// A name the program of a move gave a piece it cut out (tools/move.mjs): the script it was cut out of asks for it, some as it loads. Any other name is
// one of the old Studio's own, and what asks for it stood before it in a file already where it asks only once it is called (exact.js, asked by blocks.js).
const isCut = (name) => /^cut[A-Z]/.test(name);

// Where each file stands: { handed, asked, viewer: its place, by: what asks, script, at: its place in that script, tagged: its script goes with the page's own }.
function standing(data, page) {
  const tagged = new Set([...page.matchAll(/<script\b[^>]*>/g)].filter(([tag]) => /\sdata-part\b/.test(tag)).map(([tag]) => /\bid="([\w-]+)"/.exec(tag)?.[1]));
  const out = new Map();
  data.page.forEach((s, i) => s.files.forEach((f, at) => {
    for (const one of f.parts ?? [f]) out.set(one.file, { handed: s.handed, asked: s.asked, viewer: one.viewer, by: s.by, script: s.script, at, page: i * 1000 + at, tagged: tagged.has(s.script) });
  }));
  return out;
}

// Where the made script stands to the one that asks for it, in a dashboard's file that holds the asking one: 'before', 'after' or 'missing'.
// "After" is wrong for a name of a cut piece, and for any name where the two are of one kind.
function inDashboard(mine, its, kind, cut) {
  const there = KINDS.filter((k) => mine[k] !== undefined && (k !== 'asked' || (kind === 'asked' && (mine.script === its.script || (mine.by !== undefined && mine.by === its.by)))));
  if (!there.length) return 'missing';
  const place = (of, k) => [KINDS.indexOf(k), of[k], k === 'viewer' ? 0 : of.at];
  const before = (a, b) => { const i = a.findIndex((x, n) => x !== b[n]); return i >= 0 && a[i] < b[i]; };
  if (there.some((k) => before(place(mine, k), place(its, kind)))) return 'before';
  return cut || there.includes(kind) ? 'after' : 'before';
}

// The sentences. `made`: [{ stands, names }], the made scripts and what each hangs. `asks(name, whole)`: the old scripts that ask for a name,
// as a downloaded file has them, or whole.
export function heldProblems({ data, page, made, asks }) {
  const problems = [];
  const where = standing(data, page);
  for (const { stands, names } of made) {
    const mine = where.get(stands) ?? {};      // in no script of the page: in no file either
    const said = new Set();
    const say = (file, name, how, by) => {
      if (said.has(`${file} ${by}`)) return;
      said.add(`${file} ${by}`);
      problems.push(how === 'missing'
        ? `${stands} is not in every downloaded file that carries ${file}, which asks it for "${name}": ${by}.`
        : `${stands} stands after ${file} in a downloaded file, and ${file} asks it for "${name}": ${by}. It has to stand before.`);
    };
    for (const name of names) {
      const [cut, whole] = [asks(name, false), asks(name, true)];
      for (const file of new Set([...cut, ...whole])) {
        const its = where.get(file);
        if (!its) continue;
        for (const kind of KINDS) {
          if (its[kind] === undefined || !(kind === 'viewer' ? whole : cut).includes(file)) continue;
          const how = inDashboard(mine, its, kind, isCut(name));
          if (how !== 'before') say(file, name, how, `${LIST}, "${kind}"`);
        }
        if (!its.tagged || !cut.includes(file)) continue;
        if (!mine.tagged) say(file, name, 'missing', `${PAGE}, \`data-part\` on its tag`);
        else if (isCut(name) && mine.page > its.page) say(file, name, 'after', `${PAGE}, the order of the tags`);
      }
    }
  }
  return problems;
}

// The same for the project as it stands. A project with no such list hands no script to a downloaded file.
export function heldIn(root, list, carried) {
  if (!fs.existsSync(path.join(root, LIST))) return [];
  const old = path.join(root, 'old-studio/templates');
  const read = scripts(old);
  const texts = (all) => new Map(all.flat().map((p) => [p.file, p.text]));
  const [whole, cut] = [texts(read.map((s) => s.pieces)), texts(read.map((s) => withoutMarked(s.pieces)))];
  const { names } = readNames(old, Object.keys(list.names), true);
  // A script that hands a home on whole (`return PORTAL.canvas`) counts as asking for all that hangs under it. In a file it asks for a name there only
  // where its own text says that name's last word.
  const says = (text, name) => {
    if (!name.includes('.')) return true;
    const last = name.split('.').at(-1);
    return words(text ?? '').some((t, n, all) => t.v === last && (t.k === 'text' || (t.k === 'id' && ['.', '?.'].includes(all[n - 1]?.v))));
  };
  return heldProblems({
    data: JSON.parse(fs.readFileSync(path.join(root, LIST), 'utf8')),
    page: fs.readFileSync(path.join(root, PAGE), 'utf8'),
    made: carried,
    asks: (name, all) => ((all ? list.names[name]?.asks : names.get(name)?.asks) ?? []).filter((f) => says((all ? whole : cut).get(f), name)),
  });
}
