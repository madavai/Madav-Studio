// A logo somebody gives, at a door from outside: beside what the old Studio's own lines answered, its two lists written out name by name, every limit at itself and one past it,
// what it remembers, and the old faults it carries.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { logoCleaner } from '../src/index.ts';
import { asBefore, kept } from './old-answers.ts';

const L = logoCleaner();
const url = (t: string): string => 'data:image/svg+xml;base64,' + Buffer.from(t).toString('base64');
const back = (src: string): string => Buffer.from(src.slice(src.indexOf(',') + 1), 'base64').toString();
const svg = (t: string): string => L.htmlLogo(t).svg ?? '';
const HEAD = '<svg xmlns="http://www.w3.org/2000/svg">', PNG = 'data:image/png;base64,iVBORw0KGgo=';
const list = (text: string): string[] => text.trim().split(/\s+/);

test('it gives these names, and every function of it has its old answers', () => {
  assert.deepEqual(Object.keys(L), ['htmlLogo', 'logoSrc', 'filesRule']);
  assert.deepEqual(Object.keys(kept('filelook-logo-cleaner')), ['htmlLogo', 'logoSrc', 'filesRule']);
});
test('every answer is the old one, letter for letter', () => { assert.ok(asBefore('filelook-logo-cleaner', L, ['filesRule']) >= 340, 'every kept question is asked'); });
test('the answer read again gives itself: a drawing, a kept picture and a record', () => {
  let n = 0;
  // an old fault is otherwise: a name no list holds and every object has (below) is written as words that are no name
  const sound = (t: string): boolean => !/\[native code\]|\[object Object\]/.test(t);
  // and one more, as in the old lines: several style sheets are joined by a new line, which the next reading writes as a blank; the reading after that changes nothing
  const lines = (t: string): string => t.replace(/<style>[\s\S]*?<\/style>/, (x) => x.replace(/\n/g, ' '));
  let joined = 0;
  for (const [, a] of kept('filelook-logo-cleaner')['htmlLogo']!) if (a.svg && sound(a.svg)) {
    const again = L.htmlLogo(a.svg); assert.deepEqual(again, { svg: lines(a.svg) }); assert.deepEqual(L.htmlLogo(again.svg), again); n += 1; if (again.svg !== a.svg) joined += 1;
  }
  assert.ok(joined > 0 && joined < 4, `${joined} with several style sheets`);
  for (const [, a] of kept('filelook-logo-cleaner')['logoSrc']!) if (a && (!a.startsWith('data:image/svg') || sound(back(a)))) { assert.equal(L.logoSrc(a), a); n += 1; }
  for (const [, a] of kept('filelook-logo-cleaner')['filesRule']!) if (a && !a.stops && sound(JSON.stringify(a, (_, v) => (typeof v === 'string' && v.startsWith('data:image/svg') ? back(v) : v)))) { const s = JSON.stringify(a); assert.equal(JSON.stringify(L.filesRule(a)), s); n += 1; }
  assert.ok(n > 150, `${n} things`);
});

// The two lists of the rule, written out once more: a name lost from one takes a part of somebody's logo away, and a name more lets something in.
const ELEMENTS = list(`svg g defs symbol use title desc path rect circle ellipse line polyline polygon text tspan textPath image a switch style linearGradient radialGradient stop pattern
  clipPath mask marker filter feBlend feColorMatrix feComponentTransfer feComposite feConvolveMatrix feDiffuseLighting feDisplacementMap feDistantLight feDropShadow
  feFlood feFuncA feFuncB feFuncG feFuncR feGaussianBlur feImage feMerge feMergeNode feMorphology feOffset fePointLight feSpecularLighting feSpotLight feTile
  feTurbulence animate animateTransform animateMotion mpath set`);
const CASED = list(`viewBox preserveAspectRatio gradientUnits gradientTransform spreadMethod patternUnits patternContentUnits patternTransform clipPathUnits maskUnits maskContentUnits
  filterUnits primitiveUnits markerUnits markerWidth markerHeight refX refY textLength lengthAdjust startOffset pathLength stdDeviation baseFrequency numOctaves
  stitchTiles tableValues kernelMatrix kernelUnitLength edgeMode targetX targetY preserveAlpha surfaceScale specularConstant specularExponent diffuseConstant
  limitingConeAngle pointsAtX pointsAtY pointsAtZ xChannelSelector yChannelSelector attributeName attributeType repeatCount repeatDur calcMode keyTimes keySplines
  keyPoints systemLanguage`);
// What acts, brings a page in or belongs to a page and not to a drawing: none of them is an element of a logo.
const NEVER = list(`script iframe object embed foreignObject foreignobject img video audio source track canvas link meta base form input button textarea select option html head body div span p b i
  frame frameset applet noscript template xmp plaintext listing math annotation-xml handler listener discard animateColor cursor font font-face glyph metadata view tref altGlyph
  hatch mesh meshgradient solidcolor audio-level slot portal object2 svgx xsvg gg uses ima styles sets as`);
// An attribute by these names has no place, whatever it says.
const REFUSED = list('src srcset srcdoc base action formaction ping data target download xmlns nonce');

test('every element of the list comes through under its own name, and no other does', () => {
  assert.equal(ELEMENTS.length, 59); assert.equal(new Set(ELEMENTS).size, 59);
  for (const n of ELEMENTS) {
    if (n === 'style') { assert.equal(svg('<svg><style>a{b:c}</style><g/></svg>'), HEAD + '<style>a{b:c}</style><g/></svg>'); continue; }
    for (const given of [n, n.toLowerCase(), n.toUpperCase()]) assert.equal(svg(`<svg><${given} id="a">x</${given}><g/></svg>`), `${HEAD}<${n} id="a">${/^(text|tspan|textPath|title|desc|a)$/.test(n) ? 'x' : ''}</${n}><g/></svg>`, given);
  }
  for (const n of NEVER) {
    assert.ok(!ELEMENTS.includes(n), n);
    assert.equal(svg(`<svg><${n} id="a"><g id="in"/></${n}><g/></svg>`), HEAD + '<g/></svg>', n);
    assert.equal(svg(`<svg><${n} id="a"/><g/></svg>`), HEAD + '<g/></svg>', n + ', closed in itself');
  }
});
test('an attribute is written as its list spells it, each name by itself', () => {
  assert.equal(CASED.length, 52); assert.equal(new Set(CASED).size, 52);
  for (const n of CASED) for (const given of [n, n.toLowerCase(), n.toUpperCase()]) assert.equal(svg(`<svg><g ${given}="fill"/></svg>`), `${HEAD}<g ${n}="fill"/></svg>`, given);
  for (const n of ['viewbox2', 'refZ', 'Data-a', 'aria-Label']) assert.equal(svg(`<svg><g ${n}="1"/></svg>`), `${HEAD}<g ${n}="1"/></svg>`, 'a name on no list stays as it was given: ' + n);
});
test('no handler, no address of a page and no name of another kind is an attribute, whatever its value', () => {
  const none = HEAD + '<g/></svg>';
  for (const n of [...REFUSED, ...REFUSED.map((x) => x.toUpperCase()), 'onload', 'onclick', 'ONLOAD', 'OnBegin', 'onx', 'on', 'on-a', 'x:y', 'xmlns:xlink', 'xml:base', 'xml:id', 'xlink:title', 'xlink:show', 'a:b:c', '9a', '-a', '.a', 'a(b', 'a,b', 'a"b', "a'b", 'a;b', 'a{'])
    for (const v of ['1', 'x', '#a', 'fill']) assert.equal(svg(`<svg><g ${n}="${v}"/></svg>`), none, n);
  // a name beside each of them that is none of them passes: the pattern is neither wider nor narrower
  for (const n of [...REFUSED.map((x) => x + 'q'), ...REFUSED.map((x) => 'x' + x), 'xon', 'non', 'o', '_on', 'xml:space', 'xml:lang', 'a.b-c', '_a', 'a_b', 'A9'])
    assert.equal(svg(`<svg><g ${n}="1"/></svg>`), `${HEAD}<g ${n}="1"/></svg>`, n);
  assert.equal(svg('<svg><g id="a" ID="b" id="c"/></svg>'), HEAD + '<g id="a" ID="b"/></svg>', 'a name once, as it was written');
});
test('an address names a part of the drawing, or carries a picture inside itself on a picture alone', () => {
  for (const h of ['href', 'xlink:href']) {
    const x = h === 'href' ? '' : ' xmlns:xlink="http://www.w3.org/1999/xlink"', head = HEAD.slice(0, -1) + x + '>';
    assert.equal(svg(`<svg><use ${h}=" #a.b-c "/></svg>`), `${head}<use ${h}="#a.b-c"/></svg>`);
    for (const v of ['a.svg#b', 'https://elsewhere.example/a.svg', '//elsewhere.example', 'java' + 'script:x()', '#a b', '#a"b', '#a(b', '#a)b', '#a<b', '#a\\b', '#', '', PNG, 'data:text/html;base64,AAAA']) assert.equal(svg(`<svg><use ${h}='${v}'/></svg>`), HEAD + '<use/></svg>', v);
    for (const el of ['image', 'feImage']) {
      assert.equal(svg(`<svg><${el} ${h}="${PNG}"/></svg>`), `${head}<${el} ${h}="${PNG}"/></svg>`);
      for (const v of ['a.png', 'https://elsewhere.example/a.png', 'data:text/html;base64,AAAA', 'data:image/bmp;base64,AAAA', 'data:image/png,AAAA', 'data:image/png;base64,AA*A', 'xdata:image/png;base64,AAAA']) assert.equal(svg(`<svg><${el} ${h}="${v}"/></svg>`), `${HEAD}<${el}/></svg>`, v);
    }
  }
  for (const [given, as] of [['png', 'png'], ['apng', 'png'], ['jpg', 'jpeg'], ['jpeg', 'jpeg'], ['webp', 'webp'], ['gif', 'gif'], ['PNG', 'png'], ['JPG', 'jpeg']] as const) assert.equal(L.logoSrc(`data:image/${given};base64,AA AA`), `data:image/${as};base64,AAAA`);
  for (const given of ['bmp', 'tiff', 'x-icon', 'avif', 'pngx', 'xpng', 'jpegg', 'jpe', 'svg', 'svg+xmlx']) assert.equal(L.logoSrc(`data:image/${given};base64,AAAA`), '', given);
  const long = (n: number): string => 'data:image/png;' + 'a'.repeat(n - 22) + ';base64,AAAA';      // its comma is the letter after the nth
  assert.equal(long(199).indexOf(','), 199); assert.equal(L.logoSrc(long(199)), 'data:image/png;base64,AAAA'); assert.equal(L.logoSrc(long(200)), '', 'a head of 200 letters is none');
  for (const v of [null, undefined, 7, {}, [PNG], true]) assert.equal(L.logoSrc(v), '', String(v));
});
test('nothing moves an address or a handler, and the words of a style fetch nothing', () => {
  for (const n of ['href', 'xlink:href', ' href', 'HREF', 'onload', 'ONCLICK', 'on', 'hrefx']) assert.equal(svg(`<svg><animate attributeName="${n}" to="x"><g/></animate><set attributeName="${n}"/><g/></svg>`), HEAD + '<g/></svg>', n);
  for (const n of ['fill', 'xhref', 'x-on', 'opacity']) assert.equal(svg(`<svg><set attributeName="${n}"/></svg>`), `${HEAD}<set attributeName="${n}"/></svg>`, n);
  const style = (t: string): string => /<style>([\s\S]*)<\/style>/.exec(svg(`<svg><style>${t}</style><g/></svg>`))?.[1] ?? '';
  for (const f of ['url', 'src', 'image', 'element', 'expression', 'cross-fade', 'image-set', '-webkit-image-set', 'URL', 'Image-Set']) assert.equal(style(`a{b:${f}(x)}`), 'a{b:none(x)}'.replace('none(x)', /^url$/i.test(f) ? 'none' : 'none(x)'), f);
  for (const f of ['rgb', 'var', 'xurl', 'urls', 'images', 'translate']) assert.equal(style(`a{b:${f}(x)}`), `a{b:${f}(x)}`, f);
  for (const s of ['http', 'https', 'ftp', 'file', 'ws', 'wss', 'javascript', 'vbscript', 'data', 'HTTPS', 'JavaScript']) assert.equal(style(`a{b:${s}:x}`), 'a{b: x}', s);
  for (const s of ['mailto', 'xhttp', 'https2', 'blob']) assert.equal(style(`a{b:${s}:x}`), `a{b:${s}:x}`, s);
  for (const r of ['import', 'namespace', 'charset', 'IMPORT']) assert.equal(style(`@${r} "x"; a{b:c}`), 'a{b:c}', r);
  for (const r of ['media', 'font-face', 'keyframes', 'imports']) assert.ok(style(`@${r} x{a{b:c}}`).startsWith(`@${r} `), r);
  assert.equal(style('a{b:url(#c) url( "#d" ) url(\'#e\') url(x.png) url("' + PNG + '") //elsewhere.example/a}'), 'a{b:url(#c) url(#d) url(#e) none url("' + PNG + '")', 'an address with two strokes is taken away to the next blank');
  assert.equal(style('a{b:u\\72l(x);c:\\65 xpression(1);d:\\g}'), 'a{b:none;c:none(1);d:g}', 'a letter written as an escape is that letter');
  for (const font of ['font/woff2', 'application/font-woff', 'application/x-font-ttf', 'application/vnd.ms-fontobject', 'application/octet-stream', 'font/woff2;charset=utf-8']) assert.equal(style(`a{src:url(data:${font};base64,AAAA)}`), `a{src:url("data:${font};base64,AAAA")}`, font);
  for (const no of ['text/css', 'text/html', 'application/javascript', 'application/fontx/y', 'font/', 'font/woff2;x=y']) assert.equal(style(`a{src:url(data:${no};base64,AAAA)}`), 'a{src:none}', no);
});

test('its limits, each at itself and one past it', () => {
  const MAX = 8 * 1048576, fill = (n: number): string => '<svg><g/></svg>' + ' '.repeat(n - 15);
  assert.deepEqual(L.htmlLogo(fill(MAX)), { svg: HEAD + '<g/></svg>' });
  assert.deepEqual(L.htmlLogo(fill(MAX + 1)), { why: 'This page is too large for a logo.' });
  for (const none of ['', '<p>words</p>', '<svg></svg>', '<svg/>', null, undefined]) assert.deepEqual(L.htmlLogo(none), { why: 'This page holds no drawing or picture to use as a logo.' });
  const many = (n: number): string => '<svg><g' + Array.from({ length: n }, (_, i) => ` a${i}="1"`).join('') + '/></svg>';
  for (const [n, k] of [[199, 199], [200, 200], [201, 200], [260, 200]] as const) assert.equal((svg(many(n)).match(/ a\d+=/g) ?? []).length, k, `${n} attributes`);
  // a picture inside a picture: read by the same rule four times inside itself, and no deeper
  const inside = (n: number): string => { let t = '<svg><circle r="1"/></svg>'; for (let i = 0; i < n; i++) t = `<svg><image href="${url(t)}"/></svg>`; return t; };
  const depth = (t: string): number => { let n = 0, m; while ((m = /href="(data:image\/svg[^"]*)"/.exec(t))) { t = back(m[1]!); n += 1; } return /<circle/.test(t) ? n : -1 - n; };
  for (const [n, d] of [[1, 1], [3, 3], [4, 4], [5, -5], [6, -5]] as const) assert.equal(depth(svg(inside(n))), d, `${n} deep`);
  for (const [n, d] of [[0, 0], [2, 2], [3, 3], [4, -4], [5, -4]] as const) assert.equal(depth(back(L.logoSrc(url(inside(n))))), d, `a kept picture, ${n} deep`);
  for (const [n, d] of [[3, 3], [4, -4]] as const) assert.equal(depth(back(L.logoSrc(' ' + url(inside(n))))), d, `the same behind a blank, ${n} deep`);
  // a record: eight deep and no deeper, and never what stands under `raw`
  const bad = url('<svg onload="x()"><g/></svg>'), good = url(HEAD + '<g/></svg>');
  const nest = (n: number): any => { let r: any = { src: bad }; for (let i = 0; i < n; i++) r = { a: r }; return r; }, at = (r: any, n: number): string => { for (let i = 0; i < n; i++) r = r.a; return r.src; };
  for (const [n, out] of [[0, good], [7, good], [8, good], [9, bad], [10, bad]] as const) assert.equal(at(L.filesRule(nest(n)), n), out, `${n} deep`);
  const rec = { logos: [{ name: 'a', src: bad }, { src: PNG }, { src: 7 }, null, 'x'], band: { logo: { src: bad } }, raw: { src: bad, a: { src: bad } }, Raw: { src: bad }, src: 'data:image/SVG+xml;base64,' + bad.split(',')[1], other: { src: 'https://elsewhere.example/a.svg' }, more: { src: 'x' + bad }, less: { src: 'data:image/svx;base64,AAAA' } };
  assert.equal(L.filesRule(rec), rec, 'the record itself, cleaned where it stands');
  assert.deepEqual(rec, { logos: [{ name: 'a', src: good }, { src: PNG }, { src: 7 }, null, 'x'], band: { logo: { src: good } }, raw: { src: bad, a: { src: bad } }, Raw: { src: good }, src: good, other: { src: 'https://elsewhere.example/a.svg' }, more: { src: 'x' + bad }, less: { src: 'data:image/svx;base64,AAAA' } });
  for (const v of [null, undefined, 7, 'x', []]) assert.equal(L.filesRule(v), v);
});
test('its own size: the width and height where both are plain lengths, else those of its box', () => {
  const size = (at: string): string => svg(`<svg ${at}><g/></svg>`).slice(HEAD.length - 1).replace('><g/></svg>', '');
  assert.equal(size('width="10" height="20px" viewBox="0 0 30 40"'), ' viewBox="0 0 30 40" width="10" height="20"');
  assert.equal(size('width="10%" height="20" viewBox="0 0 30 40"'), ' viewBox="0 0 30 40" width="30" height="40"');
  assert.equal(size('width=".5" height="2.5px"'), ' width=".5" height="2.5"');
  assert.equal(size('width="10" viewBox="-1,-2.5 3 4"'), ' viewBox="-1,-2.5 3 4" width="3" height="4"');
  for (const none of ['width="10"', 'height="1em" width="2"', 'viewBox="0 0 3"', 'viewBox="0 0 -3 4"', 'viewBox="a 0 3 4"', 'width="1e2" height="5"']) assert.equal(size(none), / viewBox="[^"]*"/.exec(' ' + none)?.[0] ?? '', none);
  assert.equal(L.htmlLogo('<svg><g/></svg><svg><g/><g/></svg><svg><rect/></svg>').svg, HEAD + '<g/><g/></svg>', 'of several drawings the largest');
  assert.deepEqual(L.htmlLogo(`<p><img src="a.png"><img alt="" SRC="${PNG}"><img src="data:image/gif;base64,AAAA"></p>`), { src: PNG }, 'with no drawing, the first picture it carries');
});
// What a cleaner remembers is told by what it reads: the browser's own reader of a packed text is asked once for a drawing it knows.
test('the 24 drawings read last are remembered, by what was given and by what was answered', () => {
  const M = logoCleaner(), real = globalThis.atob; let asked = 0;
  globalThis.atob = (t: string) => { asked += 1; return real(t); };
  try {
    const src = (i: number): string => url(`<svg id="n${i}" onload="x()"><g/></svg>`), reads = (s: string): number => { asked = 0; M.logoSrc(s); return asked; };
    const first = M.logoSrc(src(0)); assert.notEqual(first, src(0));
    assert.equal(reads(src(0)), 0, 'known by what was given'); assert.equal(reads(first), 0, 'and by what was answered'); assert.equal(M.logoSrc(first), first);
    for (let i = 1; i <= 23; i++) assert.equal(reads(src(i)), 1);
    assert.equal(reads(src(0)), 0, 'the 24th before the last is still known');
    assert.equal(reads(src(24)), 1); assert.equal(reads(src(0)), 1, 'the 25th is not');
    assert.equal(reads(src(1)), 1, 'and the oldest went first'); assert.equal(reads(src(24)), 0); assert.equal(reads(src(3)), 0);
    const caps = 'DATA:IMAGE/SVG+XML;BASE64,' + src(30).split(',')[1]; assert.equal(reads(caps), 1); assert.equal(reads(caps), 0, 'however its kind is written');
    for (let i = 0; i < 30; i++) { M.logoSrc('x' + src(40 + i)); M.logoSrc('data:image/svx;base64,' + i); M.logoSrc(7 + i); }
    assert.equal(reads(caps), 0, 'what is no drawing by its first letters takes no place in the memory');
    assert.equal(reads(PNG), 0); assert.equal(M.logoSrc(PNG), PNG, 'a picture that is no drawing is never kept in mind');
    const other = logoCleaner(); asked = 0; other.logoSrc(src(24)); assert.equal(asked, 1, 'each set has a memory of its own');
  } finally { globalThis.atob = real; }
});
// Old faults, carried as they were and the same in the store: every list of the rule is a plain object, so it knows names nobody wrote into it. Whoever mends one changes this
// test and both texts.
test('the names every object has by itself: an attribute of two of them is written under words that are no name, the others are left out, an element of one is left out whole', () => {
  assert.equal(svg('<svg><g constructor="1" id="a"/></svg>'), HEAD + '<g function Object() { [native code] }="1" id="a"/></svg>');
  assert.equal(svg('<svg><g __proto__="2" id="a"/></svg>'), HEAD + '<g [object Object]="2" id="a"/></svg>');
  for (const n of ['toString', 'valueOf', 'hasOwnProperty', 'isPrototypeOf', 'toLocaleString', 'propertyIsEnumerable', '__defineGetter__', '__lookupSetter__']) assert.equal(svg(`<svg><g ${n}="1" id="a"/></svg>`), HEAD + '<g id="a"/></svg>', n);
  assert.equal(svg('<svg><g Constructor="1" tostring="2"/></svg>'), HEAD + '<g function Object() { [native code] }="1" tostring="2"/></svg>');
  assert.equal(svg('<svg><constructor onload="x()" id="a">words<g id="in"/></constructor><g/></svg>'), HEAD + '<g/></svg>');
  for (const n of ['constructor', 'script']) assert.deepEqual(L.htmlLogo(`<svg><g/><${n}><g id="in"/></svg>`), { svg: HEAD + '<g/></svg>' }, 'one that is never closed takes the rest with it, as a script does');
  assert.equal(svg('<svg><text>&constructor;&__proto__;&toString;</text></svg>'), HEAD + '<text>&amp;constructor;&amp;__proto__;&amp;toString;</text></svg>', 'a reference by such a name is no reference');
});
// A made script is strict, and so is this file: the rule of a theme's files writes into the record it is handed. The old script passed over a record that may not be written.
test('a record that may not be written stops the rule of a theme\'s files, where a logo in it would change', () => {
  const bad = url('<svg onload="x()"><g/></svg>');
  assert.throws(() => L.filesRule(Object.freeze({ src: bad })), TypeError);
  const same = Object.freeze({ src: PNG, a: Object.freeze({ n: 1 }) }); assert.equal(L.filesRule(same), same, 'one with nothing to clean is left as it is');
});
