// What the reader of a presentation slide and the reading of a whole presentation are handed in these tests, and the questions they are asked. The canvas's rules are stand-ins,
// small and always the same, so a kept answer says what the readers do and nothing of the rules they ask. A file is made here from its parts as texts: a base every question
// shares, and the parts a question changes.
import type { presentationRead, slideReader } from '../src/index.ts';
import type { damagedPart } from '../src/deckread-damaged-part.ts';

type Any = any;
export interface SlideMakers { slideReader: typeof slideReader; presentationRead: typeof presentationRead; damagedPart: typeof damagedPart }

const num = (x: Any) => String(Number((Number(x) || 0).toFixed(3)));
const shift = (b: Any, f: Any) => { const kx = f.w / (f.cw || 1), ky = f.h / (f.ch || 1), o: Any = { x: f.x + (b.x - f.cx) * kx, y: f.y + (b.y - f.cy) * ky, w: b.w * kx, h: b.h * ky, rot: (b.rot || 0) + (f.rot || 0) }; if (!!b.fh !== !!f.fh) o.fh = 1; if (!!b.fv !== !!f.fv) o.fv = 1; return o; };

// What the canvas and the page answer.
export const canvas = () => ({
  fixed: (x: number, nd: number) => Number(x).toFixed(nd), n: num,
  DASHES: { dash: [4, 3], dot: [1, 3], lgDash: [8, 3], sysDash: [3, 1], sysDot: [1, 1], dashDot: [4, 3, 1, 3] } as Record<string, number[]>,
  preset: (kind: string, w: number, h: number, av: Any): Any => (/^(star5|triangle|diamond|chevron|cube|plus)$/.test(kind) ? [[`M${num(w / 2)} 0 L${num(w)} ${num(h)} L0 ${num(h)} Z ${kind} ${JSON.stringify(av)}`, true, true], ...(kind === 'cube' ? [[`M0 0 L${num(w)} 0`, true, false, 'dk'], ['M1 1 M2 2', true, true, 'none']] : [])] : null),
  groupIn: shift,
  standIn: (font: string) => (font ? `${font} stand-in` : 'sans'), FORMS: ['star5', 'flowChartProcess', 'flowChartTerminator', 'flowChartAlternateProcess'], PRESETS: ['triangle', 'chevron', 'cube', 'plus', 'line2', 'moon'], LINES: ['line2'], SHADED: { dk: ['@dark', 0.2], lt: ['@light', 0.4] } as Record<string, [string, number]>,
  web: (a: string) => (/^(https?:|mailto:)/.test(a) ? a : ''), wordsBox: (q: Any) => (q.p === 'chevron' ? [0.25, 0, 0.75, 1] : q.p === 'plus' ? null : (() => { if (q.p === 'moon') throw new Error('no such form'); return [0, 0, 1, 1]; })()),
  PATTERNS: { pct10: 1, pct25: 1, pct50: 1, pct75: 1, ltHorz: 1, dkHorz: 1, ltVert: 1, dkVert: 1, ltDnDiag: 1, dkDnDiag: 1, ltUpDiag: 1, dkUpDiag: 1, smGrid: 1, trellis: 1 } as Any,
});
export const page = (calls: string[] = []) => ({
  calls,                                              // what a reading asked of the page, in its order
  plan: (f: Any) => (f.kind === 'area' ? null : { near: f.near ? [f.near] : [] }), why: (f: Any) => ((f.rows || []).length > 3 ? 'long' : 'none'), lay: (s: Any, g: Any) => { g.moved = (s.anim.steps || []).length; },
  due: () => true, lands: () => { calls.push('the borders'); return Promise.resolve(1); }, pause: () => { calls.push('a moment'); return Promise.resolve(1); }, picture: (b: Uint8Array, type: string) => (b.length === 3 ? Promise.reject(new Error('no picture')) : Promise.resolve({ src: `made of ${b.length}, ${type}` })),
});
export const colours = { BLACK: '#000000', WHITE: '#FFFFFF', GLOW: '#FFC000', PLAIN: 'FFFFFF', ACCENT: '3F6C8F', NAMED: { black: '000000', white: 'FFFFFF', red: 'FF0000', gray: '808080' } as Record<string, string>, THEME: [['dk1', '111111'], ['lt1', 'FFFFFF'], ['accent1', '3F6C8F']] as [string, string][] };
// What does not come along, by the app's own keys in their order; the sentences are the words' part's, so each stands here by its key alone.
export const LEFT: Record<string, string> = Object.fromEntries('bad torn thing tChart tPic tDia tNotes tLay tList film sound object gone diagram nodiagram equation ink chart cNone cLong cBeside cAreas cLines cStock cSurface cRings cPies cMixed cKinds cDots cJoined cPoints cSums cAxis cFunnel cLands cMap cRadar cSeries control picture away tint form tiny table marks curve file inside field trans moves eTurn eBounce eStripes eShape eRound eNear eOut eSub ePts ePart eLater eCover eWays eLong eAgain eStay eMany emph times comment cell cut ground slides'.split(' ').map((k) => [k, `words of ${k}`]));

const NS = 'xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"', REL = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships/';
export const rels = (...l: [string, string, string, string?][]) => `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${l.map(([id, type, to, mode]) => `<Relationship Id="${id}" Type="${REL}${type}" Target="${to}"${mode ? ` TargetMode="${mode}"` : ''}/>`).join('')}</Relationships>`;
const tree = (tag: string, inner: string, more = '', at = '') => `<p:${tag} ${NS}${at}><p:cSld><p:spTree>${inner}</p:spTree></p:cSld>${more}</p:${tag}>`;
const place = (id: number, type: string, x: number, y: number, w: number, h: number) => `<p:sp><p:nvSpPr><p:cNvPr id="${id}" name=""/><p:cNvSpPr/><p:nvPr><p:ph type="${type}"/></p:nvPr></p:nvSpPr><p:spPr><a:xfrm><a:off x="${x}" y="${y}"/><a:ext cx="${w}" cy="${h}"/></a:xfrm></p:spPr></p:sp>`;
// The file every question shares: one slide with nothing on it, its layout, master and theme, a picture, and what the format says each part is.
export const BASE: Record<string, string> = {
  '[Content_Types].xml': '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="png" ContentType="image/png"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/ppt/slideLayouts/slideLayout1.xml" ContentType="application/layout"/><Override PartName="/ppt/slideMasters/slideMaster1.xml" ContentType="application/master"/></Types>',
  'ppt/presentation.xml': `<p:presentation ${NS}><p:sldMasterIdLst><p:sldMasterId id="2147483648" r:id="rId1"/></p:sldMasterIdLst><p:sldIdLst><p:sldId id="256" r:id="rId2"/></p:sldIdLst><p:sldSz cx="9144000" cy="5143500"/><p:defaultTextStyle><a:lvl1pPr><a:defRPr sz="1800"/></a:lvl1pPr></p:defaultTextStyle></p:presentation>`,
  'ppt/_rels/presentation.xml.rels': rels(['rId1', 'slideMaster', 'slideMasters/slideMaster1.xml'], ['rId2', 'slide', 'slides/slide1.xml'], ['rId3', 'theme', 'theme/theme1.xml']),
  'ppt/slides/slide1.xml': '', 'ppt/slides/_rels/slide1.xml.rels': rels(['rId1', 'slideLayout', '../slideLayouts/slideLayout1.xml'], ['rId2', 'image', '../media/image1.png'], ['rId3', 'image', '../media/image2.svg'], ['rId4', 'hyperlink', 'https://a.example/?a=1&amp;b=2', 'External'], ['rId5', 'slide', 'slide1.xml'], ['rId6', 'image', '../media/image3.wmf']),
  'ppt/slideLayouts/slideLayout1.xml': tree('sldLayout', place(2, 'title', 457200, 274638, 8229600, 857250) + place(3, 'body', 457200, 1200150, 8229600, 3394075)),
  'ppt/slideLayouts/_rels/slideLayout1.xml.rels': rels(['rId1', 'slideMaster', '../slideMasters/slideMaster1.xml']),
  'ppt/slideMasters/slideMaster1.xml': `<p:sldMaster ${NS}><p:cSld><p:bg><p:bgRef idx="1001"><a:schemeClr val="bg1"/></p:bgRef></p:bg><p:spTree>${place(2, 'title', 457200, 205979, 8229600, 857250)}${place(3, 'body', 457200, 1200150, 8229600, 3394472)}</p:spTree></p:cSld><p:clrMap bg1="lt1" tx1="dk1" bg2="lt2" tx2="dk2" accent1="accent1" accent2="accent2" hlink="hlink"/><p:sldLayoutIdLst><p:sldLayoutId id="2147483649" r:id="rId1"/><p:sldLayoutId id="2147483650" r:id="rId9"/></p:sldLayoutIdLst><p:txStyles><p:titleStyle><a:lvl1pPr algn="ctr"><a:buNone/><a:defRPr sz="4400"><a:solidFill><a:schemeClr val="tx1"/></a:solidFill><a:latin typeface="+mj-lt"/></a:defRPr></a:lvl1pPr></p:titleStyle><p:bodyStyle><a:lvl1pPr marL="342900" indent="-342900"><a:spcBef><a:spcPct val="20000"/></a:spcBef><a:buFont typeface="Arial"/><a:buChar char="•"/><a:defRPr sz="3200"><a:solidFill><a:schemeClr val="tx1"/></a:solidFill><a:latin typeface="+mn-lt"/></a:defRPr></a:lvl1pPr><a:lvl2pPr marL="742950" indent="-285750"><a:buChar char="–"/><a:defRPr sz="2800"/></a:lvl2pPr></p:bodyStyle></p:txStyles></p:sldMaster>`,
  'ppt/slideMasters/_rels/slideMaster1.xml.rels': rels(['rId1', 'slideLayout', '../slideLayouts/slideLayout1.xml'], ['rId9', 'slideLayout', '../slideLayouts/slideLayout2.xml'], ['rId2', 'theme', '../theme/theme1.xml'], ['rId3', 'image', '../media/image1.png']),
  'ppt/theme/theme1.xml': `<a:theme ${NS} name="T"><a:themeElements><a:clrScheme name="C"><a:dk1><a:sysClr val="windowText" lastClr="1F1F1F"/></a:dk1><a:lt1><a:sysClr val="window" lastClr="FFFFFF"/></a:lt1><a:dk2><a:srgbClr val="1F497D"/></a:dk2><a:lt2><a:srgbClr val="EEECE1"/></a:lt2><a:accent1><a:srgbClr val="2A6F97"/></a:accent1><a:accent2><a:srgbClr val="C0504D"/></a:accent2><a:hlink><a:srgbClr val="0000FF"/></a:hlink></a:clrScheme><a:fontScheme name="F"><a:majorFont><a:latin typeface="Georgia"/></a:majorFont><a:minorFont><a:latin typeface="Verdana"/></a:minorFont></a:fontScheme><a:fmtScheme name="S"><a:bgFillStyleLst><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:gradFill><a:gsLst><a:gs pos="0"><a:schemeClr val="phClr"/></a:gs><a:gs pos="100000"><a:srgbClr val="000000"/></a:gs></a:gsLst><a:lin ang="5400000"/></a:gradFill></a:bgFillStyleLst><a:lnStyleLst><a:ln w="9525"><a:solidFill/></a:ln><a:ln w="25400"><a:solidFill/></a:ln></a:lnStyleLst></a:fmtScheme></a:themeElements></a:theme>`,
  'ppt/media/image1.png': 'PNG one', 'ppt/media/image2.svg': '<svg/>', 'ppt/media/image3.wmf': 'WMF',
};
const SLIDE = 'ppt/slides/slide1.xml';

const TABLE = Int32Array.from({ length: 256 }, (_, i) => { let c = i; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; return c; });
const crc = (b: Uint8Array) => { let s = -1; for (const x of b) s = TABLE[(s ^ x) & 255]! ^ (s >>> 8); return (s ^ -1) >>> 0; };
// A file packed with nothing made smaller: each part as it is, and the list of them at its end. A part given as
// [text, way, sum, length] is written as if packed so: way 8 is what the packer gave, as letters, with the sum and the length the file says of it.
export function packed(parts: Record<string, string | [string, number, number, number?]>): Uint8Array {
  const text = new TextEncoder(), all: Uint8Array[] = [], list: Uint8Array[] = []; let at = 0;
  const add = (to: Uint8Array[], head: number, n: [number, number, number][], more: Uint8Array[]) => { const b = new DataView(new ArrayBuffer(head)); for (const [o, size, v] of n) size === 4 ? b.setUint32(o, v >>> 0, true) : b.setUint16(o, v, true); for (const x of [new Uint8Array(b.buffer), ...more]) to.push(x); return head + more.reduce((s, x) => s + x.length, 0); };
  for (const [name, part] of Object.entries(parts)) {
    const [t, way, sum, whole] = Array.isArray(part) ? part : [part, 0, -1], b = way === 8 ? Uint8Array.from(atob(t), (c) => c.charCodeAt(0)) : text.encode(t), nm = text.encode(name), s = sum === -1 ? crc(b) : sum, full = whole ?? b.length;
    add(list, 46, [[0, 4, 0x02014b50], [10, 2, way], [16, 4, s], [20, 4, b.length], [24, 4, full], [28, 2, nm.length], [42, 4, at]], [nm]); at += add(all, 30, [[0, 4, 0x04034b50], [8, 2, way], [14, 4, s], [18, 4, b.length], [22, 4, full], [26, 2, nm.length]], [nm, b]);
  }
  const n = Object.keys(parts).length, size = list.reduce((s, x) => s + x.length, 0); add(list, 22, [[0, 4, 0x06054b50], [8, 2, n], [10, 2, n], [12, 4, size], [16, 4, at]], []);
  const out = new Uint8Array(at + size + 22); let to = 0; for (const x of [...all, ...list]) { out.set(x, to); to += x.length; } return out;
}
// A question's file: what stands on its slide (the tree's inside, and what stands after it), and the parts it changes (nothing where one is left out).
export const file = (q: Any): Uint8Array => {
  const parts: Record<string, Any> = { ...BASE, [SLIDE]: tree('sld', q.on || '', q.after || '', q.says || '') };
  for (const [k, v] of Object.entries(q.parts || {})) if (v === null) delete parts[k]; else parts[k] = v;
  const b = packed(parts); return q.cut ? b.slice(0, Math.floor(b.length * q.cut)) : b;
};

// What stands on a slide, with the names of the format's marks it may use.
const named = (t: string) => `<p:sld ${NS} xmlns:mc="http://schemas.openxmlformats.org/markup-compatibility/2006" xmlns:p14="http://schemas.microsoft.com/office/powerpoint/2010/main" xmlns:p15="http://schemas.microsoft.com/office/powerpoint/2012/main">${t}</p:sld>`;

// The questions, by the two readers as the page makes them: `reader` once, and the reading of a whole presentation handed what that one gives.
export function questions(made: SlideMakers): Record<string, (...given: Any[]) => unknown> {
  const C = canvas(), G = page();
  const S = made.slideReader({ ...colours, fixed: C.fixed, n: C.n, DASHES: C.DASHES, preset: C.preset, groupIn: C.groupIn, standIn: () => C.standIn, forms: () => C.FORMS, presets: () => C.PRESETS, lines: () => C.LINES, shaded: () => C.SHADED });
  const D = made.presentationRead({ ...colours, ...G, core: S.core, unzip: () => S.unzip, anim: S.anim, LEFT, web: () => C.web, wordsBox: C.wordsBox, patterns: () => C.PATTERNS });
  return asked({ unzip: S.unzip, one: S.one, special: S.special, order: S.order, anim: S.anim, trans: S.trans, core: S.core, rest: made.damagedPart().rest }, D, G.calls);
}
// The same questions, whoever made the two: the old lines were asked them in this very form.
export function asked(S: Any, D: Any, calls: string[]): Record<string, (...given: Any[]) => unknown> {
  const K = S.core, text = new TextDecoder(), plain = (v: Any) => JSON.parse(JSON.stringify(v, (_, x) => (x instanceof Uint8Array ? `bytes ${text.decode(x)}` : typeof x === 'number' && !Number.isFinite(x) ? String(x) : x)) ?? 'null');
  const shown = (e: Any): Any => ({ [e.tag]: e.attrib, ...(e.text === null ? {} : { text: e.text }), ...(e.open ? { open: 1 } : {}), ...(e.kids.length ? { kids: e.kids.map(shown) } : {}) });
  return {
    one: (q, which, name) => S.unzip(file(q)).then((z: Any) => plain(S.one(z, which, name))),
    special: (q, roles, ids) => S.unzip(file(q)).then((z: Any) => plain(S.special(z, S.order(z)[0], 'k', roles, ids))),
    read: (q, name) => { const steps: Any[] = []; calls.length = 0; return D.read(file(q), name, q.steps ? { step: (i: number, n: number) => steps.push([i, n]) } : undefined).then((r: Any) => plain({ ...r, steps, asked: calls })); },
    rest1: (q) => D.read(file(q), 'a').then((r: Any) => plain([D.left(r, q.more), D.plain(r), r.slides.map((s: Any) => D.told(s, { objs: q.objs || [], lost: q.lost }))])),
    pictures: (q) => D.read(file(q), 'a').then((r: Any) => D.pictures(D.plain(r), r)).then(plain),
    opened: (q, rest) => S.unzip(file(q), rest ? (raw: Uint8Array) => raw : undefined).then((z: Any) => { if (q.mend) z.mend = 1; const say = (f: () => Any) => { try { return f(); } catch (e) { return { error: (e as Error).message }; } }; return plain([z.names, z.torn, (q.ask || []).map((n: string) => [z.has(n), say(() => z.bytes(n)), say(() => z.read(n)), say(() => shown(z.tree(n))), say(() => z.tree(n) === z.tree(n))]), z.torn]); }),
    marks: (t, mend) => shown(K.parse(t, mend)), found: (t, path) => K.parse(t).findall(path).map(shown), moves: (t) => S.anim(named(t)), comes: (l) => l.map((t: string) => S.trans(named(t))),
    small: (t) => [K.rels(t), K.relsOf(t), K.attr(t, 'Id'), K.target('ppt/slides/a.xml', `<Relationship Target="${t}"/>`), K.b64(new TextEncoder().encode(t))],
    rest: (b, full) => { const o = S.rest(Uint8Array.from(atob(b), (c) => c.charCodeAt(0)), full); return [o.length, text.decode(o)]; },      // what can be read of a packed part, as the packer gave it in letters
    form: (t, w, h) => D.freeOf(K.parse(named(t)).kids[0], w, h),
    doors: (names) => names.map((n: string) => K.Reader.prototype[n]()),      // what the second reader puts an answer of its own in place of: here each gives nothing
  };
}
