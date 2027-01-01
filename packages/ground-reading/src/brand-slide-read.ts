// The reader of a presentation slide: what a cover or a closing slide of a design theme's own file is drawn from, and what the reading of a whole presentation stands on
// (`deckread-slide-whole.ts`). It makes the pieces that ask each other, once, and hands them on: the file opened, a slide's parts, its drawing and values, its movements.
import { fileOpened, type Loose, type Opened, type Raw } from './brand-file-opened.ts';
import { slideDrawn, type DrawnAsk } from './brand-slide-drawn.ts';
import { slideMoves } from './brand-slide-moves.ts';
import { slideParts, type PartsAsk } from './brand-slide-parts.ts';

export type SlideAsk = PartsAsk & DrawnAsk;

export function slideReader(ask: SlideAsk) {
  var file = fileOpened(), unzip = file.unzip, b64 = file.b64, parse = file.parse, El = file.El, parts1 = slideParts(file, ask), drawing = slideDrawn(file, parts1, ask), moves = slideMoves(file, parts1.round);
  var A = file.A, P = file.P, R = file.R, EMU = file.EMU, PT = file.PT, PRES = file.PRES, NOT_DECK = file.NOT_DECK, said = file.said;
  var round = parts1.round, int = parts1.int, rels = parts1.rels, relsOf = parts1.relsOf, attr = parts1.attr, target = parts1.target, inches = parts1.inches, order = parts1.order, chain = parts1.chain, sizeOf = parts1.sizeOf, roles = parts1.roles, marks = parts1.marks, plain = parts1.plain;
  var dirname = parts1.dirname, basename = parts1.basename, join = parts1.join, XMLHEAD = parts1.XMLHEAD, special = drawing.special, animOf = moves.animOf, transOf = moves.transOf;
  // ---- a cover or a closing slide of its own: the FIRST slide of a presentation file, in the presentation's own order, with everything it needs to stand in another
  // deck: its layout, master, theme and media. Every part but the slide is given a name of its own (a prefix), so that no path meets one of the deck's. No rule names
  // a shape, a slide or a file
  var NO_FIRST = "This file has no slide. Its first slide is the one that is used: save a presentation with one slide and choose that file.";
  function one(z: Opened, which: string, name?: string): Loose {
    var list = order(z); if (!list.length) throw said(NO_FIRST);
    var S = list[0], cover = which === "cover", tag = cover ? "cv-" : "cl-", names: Raw = {}, keep: Raw = {}, ord: Raw = [];
    chain(z, S);                                                      // a slide without a layout is said in words
    z.names.forEach(function (x) { names[x] = 1; });
    function take(part: string): void {
      if (keep[part] || !names[part]) return;
      keep[part] = 1; ord.push(part);
      var r = relsOf(part); if (!names[r]) return;
      rels(z.read(r)).forEach(function (rel) {
        if (attr(rel, "TargetMode") === "External") return;
        var kind: Raw = attr(rel, "Type").split("/").pop();
        if (["notesSlide", "notesMaster", "handoutMaster", "tags", "comments", "slide"].indexOf(kind) >= 0) return;
        if (kind === "slideLayout" && part.indexOf("ppt/slideMasters/") === 0) return;      // a master lists all its layouts: only the used one is kept
        take(target(part, rel));
      });
    }
    take(S);
    var to = function (p: Raw) { return p === S ? p : join(dirname(p), tag + basename(p)); };
    function keptRels(part: string): string[] {                                          // a part's relationships to what is kept, each led to the part's new name
      var r = relsOf(part); if (!names[r]) return [];
      return rels(z.read(r)).filter(function (rel) { return attr(rel, "TargetMode") === "External" || keep[target(part, rel)]; }).map(function (rel) {
        if (attr(rel, "TargetMode") === "External") return rel;
        return rel.replace(/\bTarget="([^"]*)"/, function (m, t) { var i = t.lastIndexOf("/"); return 'Target="' + t.slice(0, i + 1) + tag + t.slice(i + 1) + '"'; });
      });
    }
    var parts: Raw = {}, masters: Raw = [], types: Raw = [], defaults: Raw = {}, ct = z.has("[Content_Types].xml") ? z.read("[Content_Types].xml") : "", over: Raw = {}, defs: Raw = {}, m, re;
    re = /<Override\b[^>]*?PartName="\/?([^"]+)"[^>]*?ContentType="([^"]+)"/g; while ((m = re.exec(ct))) over[m[1]] = m[2];
    re = /<Default\b[^>]*?Extension="([^"]+)"[^>]*?ContentType="([^"]+)"/g; while ((m = re.exec(ct))) defs[m[1].toLowerCase()] = m[2];
    ord.forEach(function (part: Raw) {
      if (part === S) return;
      var np = to(part), ext = part.split(".").pop().toLowerCase();
      if (over[part]) types.push([np, over[part]]); else if (defs[ext]) defaults[ext] = defs[ext];
      if (!/\.xml$/.test(part)) { parts[np] = { b64: b64(z.bytes(part)) }; return; }
      var text = z.read(part), rs = keptRels(part);
      if (part.indexOf("ppt/slideMasters/") === 0) {
        var ids: Raw = {}; rs.forEach(function (rel) { ids[attr(rel, "Id")] = 1; });
        text = text.replace(/<p:sldLayoutId\b[^>]*?r:id="([^"]+)"[^>]*\/>/g, function (m0, id) { return ids[id] ? m0 : ""; });
        masters.push(np);
      }
      parts[np] = text;
      if (rs.length) parts[relsOf(np)] = XMLHEAD + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' + rs.join("") + "</Relationships>";
    });
    var xml = z.read(S), slide: Raw = { xml: cover ? roles(xml) : xml, rels: keptRels(S).join("") };
    if (!cover) {
      var dk = marks(z, S, 9501); dk.pics.forEach(function (p) { p.part = to(p.part); });
      slide.dark = dk; slide.plain = plain(z, S);
    }
    var drawn = null;
    try {
      drawn = special(z, S, cover ? "cv" : "cl", cover, true);
      var an = animOf(xml), tr = transOf(xml); if (an) drawn.anim = an; if (tr) drawn.trans = tr;      // its own animations and the transition it comes in with
      if (drawn.ground && drawn.ground.part) drawn.ground.part = to(drawn.ground.part);
      drawn.items.forEach(function (it: Raw) { if (it.svg) it.svg = it.svg.replace(/\bdata-part="([^"]+)"/g, function (m0: Raw, p: Raw) { return 'data-part="' + to(p) + '"'; }); });
      drawn.items.forEach(function (it: Raw) { if (it.as && typeof it.as.part === "string") it.as.part = to(it.as.part); });      // a picture said as the page's own kind names its part the same way
    } catch (e) { drawn = null; }
    var sz = sizeOf(z);
    return { which: cover ? "cover" : "closing", name: name || "", parts: parts, slide: slide, screen: drawn, masters: masters.sort(), types: types, defaults: defaults, size: [inches(sz[0]), inches(sz[1])], of: list.length };
  }
  // what the reader stands on, for the one reading of a whole presentation
  var core = { Reader: drawing.Reader, parse: parse, rels: rels, relsOf: relsOf, attr: attr, target: target, order: order, chain: chain, El: El, trans: transOf, spid: drawing.spidOf, isTitle: drawing.isTitle, place: drawing.place, firstColour: drawing.firstColour, words: parts1.words, adjusts: drawing.adjusts, oneLook: drawing.oneLook, toHls: drawing.toHls, mixed: drawing.mixed, fromHls: drawing.fromHls,
      int: int, round: round, inches: inches, b64: b64, said: said, WARP: drawing.WARP, PRESET: drawing.PRESET, PRES: PRES, NOT: NOT_DECK, A: A, P: P, R: R, EMU: EMU, PT: PT };
  return { unzip: unzip, one: one, special: special, order: order, anim: animOf, trans: transOf, said: said, NOT_DECK: NOT_DECK, PRES: PRES, core: core };
}
