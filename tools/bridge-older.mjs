// A made script written in the older words, so that the old page builder shortens it (old-studio/engine/build/shrink.py). That one reads the words the
// old scripts are written in and leaves a script long where it meets any other. The builder of the made scripts writes two of them the older way by its own
// switch (OLDER). The others `plain` writes: `const` and `let` as `var`, `const { a, b } = SHEET` as `var a = SHEET.a, b = SHEET.b`, and `(x) => x.a` as
// `function(x) { return x.a }`, on the line it stood on. (The builder could write an arrow too, over three lines. Many older checks look for two words on one line
// of a script, with nothing that ends a statement between them, and would no longer see them.)
// Made twice in one function, in two blocks side by side, the later one gets a name of its own: a `var` belongs to the whole function, and no old script gives one
// twice (old-studio/tests/test_onename.py).
// `plain` never guesses. It reads the script as a tree, and where one name would not be the same to every line that reads it, or a word stands there that it has no
// rule for, the whole script stays as it came and `why` says the reason. Used by tools/bridge.mjs; held by tools/bridge-older.test.mjs.
// Not seen: a function called before a name it reads is made. That stopped with an error, and would read nothing now (the builder does the same at a script's top).
import { NodeFlags, SyntaxKind as K } from 'typescript/ast';
import { API } from 'typescript/sync';

// What the builder writes the older way, by its own switch (esbuild, `supported`).
export const OLDER = { 'template-literal': false, 'object-extensions': false };

// The words and signs there is a rule for: those of the old scripts, `const`, `let` and an arrow. No other: a word that is missing here leaves its script long.
const kinds = (names) => new Set(names.trim().split(/\s+/).map((n) => { if (K[n] === undefined) throw new Error(`The reader of scripts knows no "${n}" any more.`); return K[n]; }));
const READ = kinds(`SourceFile EndOfFile Block VariableStatement VariableDeclarationList VariableDeclaration FunctionDeclaration FunctionExpression ArrowFunction Parameter
  ExpressionStatement EmptyStatement IfStatement ForStatement ForInStatement WhileStatement DoStatement ReturnStatement BreakStatement ContinueStatement ThrowStatement
  TryStatement CatchClause SwitchStatement CaseBlock CaseClause DefaultClause
  Identifier StringLiteral NumericLiteral RegularExpressionLiteral NullKeyword TrueKeyword FalseKeyword ThisKeyword
  ArrayLiteralExpression ObjectLiteralExpression PropertyAssignment GetAccessor SetAccessor PropertyAccessExpression ElementAccessExpression CallExpression NewExpression
  ParenthesizedExpression ConditionalExpression BinaryExpression PrefixUnaryExpression PostfixUnaryExpression TypeOfExpression VoidExpression DeleteExpression
  QuestionToken ColonToken CommaToken PlusToken MinusToken AsteriskToken SlashToken PercentToken AmpersandToken BarToken CaretToken
  LessThanLessThanToken GreaterThanGreaterThanToken GreaterThanGreaterThanGreaterThanToken AmpersandAmpersandToken BarBarToken InKeyword InstanceOfKeyword
  EqualsEqualsToken ExclamationEqualsToken EqualsEqualsEqualsToken ExclamationEqualsEqualsToken LessThanToken GreaterThanToken LessThanEqualsToken GreaterThanEqualsToken`);
const SETS = kinds(`EqualsToken PlusEqualsToken MinusEqualsToken AsteriskEqualsToken SlashEqualsToken PercentEqualsToken AmpersandEqualsToken BarEqualsToken CaretEqualsToken
  LessThanLessThanEqualsToken GreaterThanGreaterThanEqualsToken GreaterThanGreaterThanGreaterThanEqualsToken`);
const FUNCTIONS = kinds('FunctionDeclaration FunctionExpression ArrowFunction GetAccessor SetAccessor');
const LOOPS = kinds('ForStatement ForInStatement WhileStatement DoStatement');
const BLOCKS = kinds('Block CaseBlock CatchClause');
const ENDED = kinds('VariableStatement ExpressionStatement ReturnStatement ThrowStatement');      // a `;` ends them, or the browser where the next line cannot go on
const STEPS = kinds('PrefixUnaryExpression PostfixUnaryExpression');      // of these `++` and `--` give a name another value

class Stays extends Error { constructor(at, why) { super(why); this.at = at; } }

let reader;      // one for the whole run

// The script as a tree with every name resolved: `made` the names of `const` and `let`, `arrows`, `uses` where a name is read or set, `scopes` the functions and blocks,
// `ends` where a statement ends, `bound` the end of a name's place → what made it. `take` is handed all of it while the tree is there.
function read(text, take) {
  reader ??= new API();
  const held = reader.createSourceFile('made.js', text), file = held.sourceFile;
  const start = (n) => n.getStart(file), stays = (n, why) => { throw new Stays(start(n), why); };
  const scopes = [], uses = [], made = [], arrows = [], ends = new Set(), bound = new Map();
  const open = (up, fn, loop) => { const s = { up, home: null, loop, names: new Map() }; s.home = fn ? s : up.home; scopes.push(s); return s; };
  const declare = (scope, name, more = {}) => {
    const one = { name: name.text, at: start(name), scope, ...more };
    if (!scope.names.has(one.name)) scope.names.set(one.name, []);
    scope.names.get(one.name).push(one);
    bound.set(name.end, { scope, name: one.name });
    return one;
  };
  const use = (n, scope, sets) => uses.push({ name: n.text, at: start(n), end: n.end, scope, sets });

  const list = (n, scope, loop) => {
    if (n.flags & NodeFlags.Using) stays(n, '"using" has no rule here');
    const block = (n.flags & (NodeFlags.Let | NodeFlags.Const)) !== 0;
    for (const d of n.declarations) {
      const more = { list: n, fixed: (n.flags & NodeFlags.Const) !== 0, from: start(d), to: d.end, set: Boolean(d.initializer) || loop, asked: [], whole: d };
      if (d.name.kind === K.Identifier) { if (block) made.push(declare(scope, d.name, more)); else declare(scope.home, d.name); } else {
        if (!block || d.name.kind !== K.ObjectBindingPattern || d.initializer?.kind !== K.Identifier) stays(d, 'names are taken out of a value that is no plain name');
        for (const e of d.name.elements) {
          if (e.kind !== K.BindingElement || e.name?.kind !== K.Identifier || e.initializer || e.dotDotDotToken || (e.propertyName && e.propertyName.kind !== K.Identifier)) stays(e, 'a name is taken out of a value another way than by its own name');
          made.push(declare(scope, e.name, { ...more, out: (e.propertyName ?? e.name).text, value: d.initializer.text, valueEnd: d.initializer.end }));
        }
      }
      if (d.initializer) visit(d.initializer, scope);
    }
  };
  const visit = (n, scope) => {
    if (!READ.has(n.kind)) stays(n, `"${text.slice(start(n), n.end).split('\n')[0].slice(0, 40)}" (${K[n.kind]}) has no rule here`);
    if (ENDED.has(n.kind)) ends.add(n.end);
    if (FUNCTIONS.has(n.kind)) {
      if (n.asteriskToken || n.modifiers?.length) stays(n, 'a function that waits, or gives its answers one by one, has no rule here');
      if (n.kind === K.FunctionDeclaration) declare(scope, n.name);
      const own = open(scope, true, false);
      if (n.kind === K.ArrowFunction) { own.arrow = true; arrows.push(n); }
      if (n.kind === K.FunctionExpression && n.name) declare(own, n.name);
      if (/Accessor$/.test(K[n.kind]) && ![K.Identifier, K.StringLiteral, K.NumericLiteral].includes(n.name.kind)) stays(n, 'a name put together while the script runs has no rule here');
      for (const p of n.parameters) {
        if (p.name.kind !== K.Identifier || p.initializer || p.dotDotDotToken) stays(p, 'what a function is handed is more than a plain name');
        declare(own, p.name);
      }
      if (n.body.kind === K.Block) for (const s of n.body.statements) visit(s, own); else visit(n.body, own);
      return;
    }
    // an arrow has neither of its own, and reads those of the function round it
    if ((n.kind === K.ThisKeyword || (n.kind === K.Identifier && n.text === 'arguments')) && scope.home.arrow) stays(n, `an arrow asks for "${n.kind === K.ThisKeyword ? 'this' : 'arguments'}"`);
    if (n.kind === K.ExpressionStatement && arrowFirst(n.expression)) stays(n, 'a line that begins with an arrow has no rule here');
    if (n.kind === K.Identifier) { use(n, scope, false); return; }
    if (n.kind === K.PropertyAccessExpression) { if (n.questionDotToken) stays(n, '"?." has no rule here'); visit(n.expression, scope); return; }
    if (n.kind === K.PropertyAssignment) {
      if (![K.Identifier, K.StringLiteral, K.NumericLiteral].includes(n.name.kind)) stays(n, 'a name put together while the script runs has no rule here');
      visit(n.initializer, scope); return;
    }
    if ((n.kind === K.BreakStatement || n.kind === K.ContinueStatement) && n.label) stays(n, 'a labelled block has no rule here');
    if (n.kind === K.BinaryExpression && SETS.has(n.operatorToken.kind)) {
      if ([K.ArrayLiteralExpression, K.ObjectLiteralExpression].includes(n.left.kind)) stays(n, 'one value given to several names at once has no rule here');
      if (n.left.kind === K.Identifier) use(n.left, scope, true); else visit(n.left, scope);
      visit(n.right, scope); return;
    }
    if (STEPS.has(n.kind) && n.operand.kind === K.Identifier) { use(n.operand, scope, n.operator === K.PlusPlusToken || n.operator === K.MinusMinusToken); return; }
    if (n.kind === K.VariableStatement) { list(n.declarationList, scope, false); return; }
    if (LOOPS.has(n.kind)) {
      const inside = open(scope, false, true);
      n.forEachChild((c) => {
        if (c.kind === K.VariableDeclarationList) list(c, inside, n.kind === K.ForInStatement);
        else if (n.kind === K.ForInStatement && c === n.initializer) { if (c.kind === K.Identifier) use(c, inside, true); else stays(c, 'a loop gives its rounds to something that is no plain name'); }
        else visit(c, inside);
      });
      return;
    }
    const inside = BLOCKS.has(n.kind) ? open(scope, false, scope.loop) : scope;
    if (n.kind === K.CaseBlock) inside.cases = true;
    if (n.kind === K.CatchClause) {
      if (n.variableDeclaration) { if (n.variableDeclaration.name.kind !== K.Identifier) stays(n, 'what is caught is more than a plain name'); declare(inside, n.variableDeclaration.name); }
      visit(n.block, inside); return;
    }
    n.forEachChild((c) => visit(c, inside));
  };
  try {
    const top = { up: null, home: null, loop: false, names: new Map() };
    top.home = top; scopes.push(top);
    for (const s of file.statements) visit(s, top);
    // who reads what: the nearest block that makes the name
    for (const u of uses) {
      let s = u.scope;
      while (s && !s.names.has(u.name)) s = s.up;
      u.found = s;
      if (s) bound.set(u.end, { scope: s, name: u.name });
      for (const one of s?.names.get(u.name) ?? []) one.asked?.push(u);
    }
    return take({ file, start, scopes, uses, made, arrows, ends, bound });
  } finally { held.lease?.dispose?.(); }
}

// Written the older way, a line that begins with it would declare a function.
function arrowFirst(n) {
  if (n.kind === K.ArrowFunction) return true;
  const first = n.kind === K.BinaryExpression ? n.left : n.kind === K.ConditionalExpression ? n.condition : null;
  return first !== null && arrowFirst(first);
}

const within = (scope, outer) => { for (let s = scope; s; s = s.up) if (s === outer) return true; return false; };

// The other places in the function a name stands in that make the same name.
const beside = (one, scopes) => scopes.filter((s) => s.home === one.scope.home).flatMap((s) => (s.names.get(one.name) ?? []).filter((o) => o !== one));

// Why a name of `const` or `let` is not the same to every line once it is a `var`, or null.
function against(one, { scopes, uses, ends }) {
  const { name, scope } = one, home = scope.home;
  if (!home.up) return `"${name}" is made at the top of the script, where a var is a name of the page`;
  if (scope.cases) return `"${name}" is made in the middle of a switch`;
  if (beside(one, scopes).some((o) => !o.list || within(o.scope, scope) || within(scope, o.scope))) return `"${name}" is made twice in one function`;
  if (uses.some((u) => u.name === name && within(u.scope, home) && !(u.found && within(u.found, home)))) return `"${name}" is another name elsewhere in the same function`;
  if (one.fixed && one.asked.some((u) => u.sets)) return `"${name}" is a const that is given another value`;
  if (one.asked.some((u) => u.scope.home === home && u.at < one.to)) return `"${name}" is read before it is made`;
  if (scope.loop && one.asked.some((u) => u.scope.home !== home)) return `"${name}" is made anew in each round of a loop, and a function made there keeps it`;
  if (scope.loop && !one.set && ends.has(one.to)) return `"${name}" is made with nothing in it, in a loop, and no ";" after it`;      // the ` = void 0` would run on into the next line
  if (one.out) {
    const u = uses.find((x) => x.end === one.valueEnd), of = u.found?.names.get(one.value) ?? [];
    if (of.length !== 1 || uses.some((x) => x.found === u.found && x.name === one.value && x.sets)) return `"${name}" is taken out of "${one.value}", which may be given another value`;
    one.of = of[0];
  }
  return null;
}

// The script with `var` for each `const` and `let` and a function for each arrow, or as it came: { text, why }.
export function plain(text) {
  const line = (at) => text.slice(0, at).split('\n').length;
  try {
    return read(text, (all) => {
      for (const one of all.made) { const why = against(one, all); if (why) throw new Stays(one.from, why); }
      // The browser ends a statement after an arrow by itself, where the next line begins with `(`, `[`, `+`, `-` or `/`. After a function it would go on.
      for (const n of all.arrows) if (all.ends.has(n.end)) throw new Stays(all.start(n), 'a statement ends with an arrow and no ";"');
      const cuts = [], put = (from, to, words) => cuts.push({ from, to, words });
      // The first keeps its name, each later one is counted on, under a name the script has nowhere.
      const known = new Set(text.match(/[\w$]+/g)), order = [...all.made].sort((x, y) => x.at - y.at);
      for (const one of order) {
        one.as = one.name;
        if (!beside(one, all.scopes).some((o) => o.at < one.at)) continue;
        for (let n = 2; known.has(one.as); n += 1) one.as = one.name + n;
        known.add(one.as);
      }
      const taken = all.made.filter((o) => o.out), wholes = [...new Set(taken.map((o) => o.whole))];
      for (const one of order) {
        if (one.as !== one.name) for (const at of [...(one.out ? [] : [one.at]), ...one.asked.map((u) => u.at)]) if (!wholes.some((d) => all.start(d) <= at && at < d.end)) put(at, at + one.name.length, one.as);
        if (one.scope.loop && !one.set) put(one.to, one.to, ' = void 0');      // made anew in each round, it holds nothing again
      }
      for (const l of new Set(all.made.map((o) => o.list))) put(all.start(l), all.start(l) + (l.flags & NodeFlags.Const ? 5 : 3), 'var');
      for (const d of wholes) {
        const names = taken.filter((o) => o.whole === d), [a, b] = d.name.elements;
        put(names[0].from, names[0].to, names.map((o) => `${o.as} = ${o.of.as ?? o.value}.${o.out}`).join(b ? text.slice(a.end, all.start(b)) : ''));
      }
      for (const n of all.arrows) {
        const handed = n.parameters.map((p) => p.name.text).join(', '), block = n.body.kind === K.Block;
        put(all.start(n), all.start(n.body), `function(${handed}) ${block ? '' : '{ return '}`);
        if (!block) put(n.end, n.end, ' }');
      }
      let out = text;
      for (const c of cuts.sort((x, y) => y.from - x.from || y.to - x.to)) out = out.slice(0, c.from) + c.words + out.slice(c.to);
      return { text: out, why: null };
    });
  } catch (e) { if (!(e instanceof Stays)) throw e; return { text, why: `line ${line(e.at)}: ${e.message}` }; }
}

// What a script does, whatever its inner names are called: its tree, each name made in it as the number of what made it. Two texts with the same are one program.
// A name nothing in the script makes (the page's own), a property and a key stand as they are written; brackets round a whole expression say nothing.
// A script `plain` has no rule for stops it.
export function program(text) {
  return read(text, ({ file, bound }) => {
    const numbers = new Map(), out = [];
    const number = ({ scope, name }) => {
      if (!numbers.has(scope)) numbers.set(scope, { is: numbers.size, names: new Map() });
      const { is, names } = numbers.get(scope);
      if (!names.has(name)) names.set(name, names.size);
      return `${is}.${names.get(name)}`;
    };
    const visit = (n) => {
      if (n.kind === K.ParenthesizedExpression) { visit(n.expression); return; }
      const it = n.kind === K.Identifier && bound.get(n.end);
      const says = it ? `#${number(it)}` : n.kind === K.VariableDeclarationList ? n.flags & (NodeFlags.Let | NodeFlags.Const) : STEPS.has(n.kind) ? K[n.operator] : JSON.stringify(n.text ?? '');
      out.push(K[n.kind], n.kind === K.SourceFile ? '' : says);
      n.forEachChild((c) => { visit(c); });
      out.push(')');
    };
    visit(file);
    return out.join(' ');
  });
}
