// The one reading of a presentation file: read once, slide by slide, into plain values: the places, looks, words, pictures and tables of every slide with what its layout, its master and the
// file's own defaults give it, its notes, its name, its sections, and what this app has no place for (`left`). Every way in is a use of what this read; none opens the file again.
//   read(bytes, name, o)  -> a promise of { name, size: [w, h] (inches), slides, parts, of }. o.step(n, of): told before each slide.
//        a slide: { screen, title, hide?, sec?, notes?, trans?, anim?, part, left: { <what>: how many } }
//        `screen`: { v, w, h (points), ground, items, under? }: what the canvas lays out as a slide of one's own; an item its box, its turn, its words, its drawing and `as`, what it is in values
//        `parts`: { <path>: { bytes, type } }, the pictures the slides name
//   plain(reading)        -> the same slides as titles and blocks (texts of lines, tables, pictures by their part) for the ways that lay them out again
//   pictures(deck, rd)    -> a promise of `plain`'s slides with their pictures made
//   LEFT                  -> { <what>: words }: how a thing that does not come along is said, in the order it is listed
//   left(reading)         -> [{ k, words, slides: [places from 1], n }]: what does not come along, a row a kind
import type { Loose, Mark, Opened, Raw } from './brand-file-opened.ts';
import { slideWhole, type WholeAsk } from './deckread-slide-whole.ts';

export interface PresentationAsk extends WholeAsk {
  unzip(): ((bytes: Uint8Array, rest: (raw: Uint8Array, full: number) => Uint8Array) => Promise<Opened>) | undefined;      // the reader's own, which opens the file
  anim(xml: string): Loose | null;                   // a slide's own movements
  LEFT: Record<string, string>;                      // what does not come along, in words, in the order it is listed
  THEME: [string, string][];                         // the colours of the plain theme a file is given that brings none
  lay(slide: Loose, laid: Loose): void;              // a slide's movements put on the things the canvas laid
  due(): boolean;                                    // whether the borders of countries still have to come
  lands(): Promise<unknown>;                         // asked for: here once it is kept
  pause(): Promise<unknown>;                         // a moment for the page between two slides
  picture(bytes: Uint8Array, type: string): Promise<{ src: string }>;      // a picture of the file made for a slide
}

export function presentationRead(ask: PresentationAsk) {
  var K = ask.core, A = K.A, P = K.P, R = K.R, LEFT = ask.LEFT, slide1 = slideWhole(ask), Whole = slide1.Whole as Raw, TS_ID = slide1.TS_ID, freeOf = slide1.freeOf, has = slide1.has, local = slide1.local, whole = slide1.whole, on = slide1.on, clip = slide1.clip, ext = slide1.ext, KIND: Raw = slide1.KIND, made = slide1.made, S14 = slide1.S14, rest = slide1.rest, damaged = slide1.damaged;
  // ---- the whole file ------------------------------------------------------------------------------------------------------------------------
  function titleOf(root: Mark): string {                                            // what a slide calls itself: the words of its title's place, "" where it has none
    var t = ""; root.iter(P + "sp").forEach(function (k) { var ph = k.find(P + "nvSpPr/" + P + "nvPr/" + P + "ph"); if (!t && ph && K.isTitle(ph.get("type"))) t = k.iter(A + "p").map(function (p) { return p.kids.map(function (x) { var n = local(x.tag); return n === "br" ? " " : n === "r" || n === "fld" ? K.words(x) : ""; }).join(""); }).join(" ").replace(/\s+/g, " ").trim(); });
    if (!t) { var c = root.find(P + "cSld"), n = c && c.get("name"); t = String(n || "").replace(/\s+/g, " ").trim(); }      // no title of its own: the name the file gives the slide
    return t.slice(0, 200);
  }
  function notesOf(z: Opened, links: Raw, lose: Raw): string {
    var out = ""; Object.keys(links).forEach(function (id) {
      var l = links[id]; if (l.kind !== "notesSlide" || l.ext) return; if (!z.has(l.to) || damaged(z, l.to)) lose("tNotes"); try { said(l); } catch (e) { lose("tNotes", 0); }
    });
    function said(l: Raw) {
      if (!z.has(l.to)) return;
      z.tree(l.to).iter(P + "sp").forEach(function (s) { var ph = s.find(P + "nvSpPr/" + P + "nvPr/" + P + "ph"); if (ph && ph.get("type") === "body") out = s.findall(P + "txBody/" + A + "p").map(function (p) { return p.kids.map(function (x) { var n = local(x.tag); return n === "br" ? "\n" : n === "r" || n === "fld" ? K.words(x) : ""; }).join(""); }).join("\n").trim(); });
    }
    return out;
  }
  function slidesOf(z: Opened): Loose[] {                                              // the slides in the presentation's own order, each with the section it stands in
    try { z.tree(K.PRES); } catch (e) { z.torn[K.PRES] = 1; var was = z.read; z.read = function (n) { return n === K.PRES ? "<p:presentation xmlns:p=\"" + P.slice(1, -1) + "\"/>" : was.call(z, n); }; }      // nothing of it can be read: its slides are found by their names
    var pres = z.tree(K.PRES), rl: Raw = {}, sec: Raw = {}, out: Raw = [], seen: Raw = {}, hurt = damaged(z, K.PRES) || damaged(z, K.relsOf(K.PRES)) || !z.has(K.relsOf(K.PRES)); if (z.has(K.relsOf(K.PRES))) K.rels(z.read(K.relsOf(K.PRES))).forEach(function (r) { if (K.attr(r, "TargetMode") !== "External") rl[K.attr(r, "Id")] = K.target(K.PRES, r); });
    pres.iter(S14 + "section").forEach(function (s) { var nm = clip(String(s.get("name") || "").replace(/\s+/g, " "), 60); s.iter(S14 + "sldId").forEach(function (q) { sec[q.get("id")] = nm; }); });
    pres.findall(P + "sldIdLst/" + P + "sldId").forEach(function (q) { var p = rl[q.get(R + "id")]; if (p && z.has(p) ? !seen[p] : !hurt) { if (p) seen[p] = 1; out.push({ part: p, sec: sec[q.get("id")] }); } });      // one the list names and the file has not is named as a slide that could not be read
    if (!out.some(function (s: Raw) { return s.part && z.has(s.part); })) { hurt = true; out = []; }      // it leads to none of them
    if (hurt) K.order(Object.assign(Object.create(z), { read: function (n: Raw) { return n === K.PRES ? "" : z.read(n); } })).forEach(function (p) { if (!seen[p]) out.push({ part: p }); });      // slides a damaged list no longer names
    z.listed = !hurt; return out.length ? out : K.order(z).map(function (p) { return { part: p }; });
  }
  function sizeOf(z: Opened): number[] {                                                // the slides' size; a file that says none has the format's own first one, four to three
    var pres = z.tree(K.PRES), q = pres.find(P + "sldSz"), w = q ? whole(q.get("cx"), 0) : 0, h = q ? whole(q.get("cy"), 0) : 0; if (w > 0 && h > 0) return [w, h];
    var own = damaged(z, K.PRES) ? [12192000, 6858000] : [9144000, 6858000];      // a damaged file that no longer says it: as wide as most are today
    pres.kids = pres.kids.filter(function (k) { return k !== q; }).concat(new (K.El as Raw)(P + "sldSz", { cx: String(own[0]), cy: String(own[1]) })); return own;
  }
  // a file some program wrote with less than the format asks for (a slide with no layout, a layout with no master, a master with no theme): what
  // is missing is a plain one of the app's own, laid beside the file's parts, so its slides open too: a title over a text, dark on white
  function based(z: Raw, list: Loose[], sz: number[]): void {
    var add: Raw = {}, was = { has: z.has, read: z.read }, OWN: Raw = { slideLayout: "ppt/slideLayouts/own0.xml", slideMaster: "ppt/slideMasters/own0.xml", theme: "ppt/theme/own0.xml" }, NEXT: Raw = { slideLayout: "slideMaster", slideMaster: "theme" }, done: Raw = {};
    var ns = ' xmlns:a="' + A.slice(1, -1) + '" xmlns:r="' + R.slice(1, -1) + '" xmlns:p="' + P.slice(1, -1) + '"', EMPTY = '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"></Relationships>';
    z.has = function (n: Raw) { return has(add, n) || was.has.call(z, n); }; z.read = function (n: Raw) { return has(add, n) ? add[n] : was.read.call(z, n); };
    function place(id: Raw, type: Raw, x: Raw, y: Raw, w: Raw, h: Raw) { return '<p:sp><p:nvSpPr><p:cNvPr id="' + id + '" name=""/><p:cNvSpPr/><p:nvPr><p:ph type="' + type + '"/></p:nvPr></p:nvSpPr><p:spPr><a:xfrm><a:off x="' + Math.round(sz[0] * x) + '" y="' + Math.round(sz[1] * y) + '"/><a:ext cx="' + Math.round(sz[0] * w) + '" cy="' + Math.round(sz[1] * h) + '"/></a:xfrm></p:spPr><p:txBody><a:bodyPr' + (type === "title" ? ' anchor="ctr"' : "") + "/><a:p/></p:txBody></p:sp>"; }
    function plainly(kind: Raw) {
      if (kind === "theme") return "<a:theme" + ns + ' name=""><a:themeElements><a:clrScheme name="">' + ask.THEME.map(function (c) { return "<a:" + c[0] + '><a:srgbClr val="' + c[1] + '"/></a:' + c[0] + ">"; }).join("") + '</a:clrScheme><a:fontScheme name=""><a:majorFont><a:latin typeface="Arial"/></a:majorFont><a:minorFont><a:latin typeface="Arial"/></a:minorFont></a:fontScheme></a:themeElements></a:theme>';
      var tree = kind === "slideMaster" ? place(2, "title", 0.07, 0.05, 0.86, 0.18) + place(3, "body", 0.07, 0.26, 0.86, 0.66) : "", lv = "";
      for (var i = 1; i < 10; i++) lv += "<a:lvl" + i + 'pPr marL="' + 228600 * i + '" indent="-228600"><a:spcBef><a:spcPts val="600"/></a:spcBef><a:buChar char="•"/><a:defRPr sz="' + Math.max(1400, 2200 - 200 * i) + '"><a:solidFill><a:schemeClr val="tx1"/></a:solidFill><a:latin typeface="+mn-lt"/></a:defRPr></a:lvl' + i + "pPr>";
      var tag = kind === "slideMaster" ? "sldMaster" : "sldLayout"; return "<p:" + tag + ns + "><p:cSld><p:spTree>" + tree + "</p:spTree></p:cSld>" + (tag === "sldMaster" ? '<p:clrMap bg1="lt1" tx1="dk1" bg2="lt2" tx2="dk2" accent1="accent1" accent2="accent2" accent3="accent3" accent4="accent4" accent5="accent5" accent6="accent6" hlink="hlink" folHlink="folHlink"/><p:txStyles><p:titleStyle><a:lvl1pPr><a:buNone/><a:defRPr sz="3200"><a:solidFill><a:schemeClr val="tx1"/></a:solidFill><a:latin typeface="+mj-lt"/></a:defRPr></a:lvl1pPr></p:titleStyle><p:bodyStyle>' + lv + "</p:bodyStyle></p:txStyles>" : "") + "</p:" + tag + ">";
    }
    function ready(p: Raw) { try { return z.has(p) && z.tree(p).kids.length > 0; } catch (e) { z.torn[p] = 1; return false; } }      // it is there, and something of it can be read
    z.plain = {}; z.led = {}; list.forEach(function (s) { if (s.part) z.led[s.part] = z.has(K.relsOf(s.part)); });      // whether a slide says what it leads to: without it its pictures and its notes cannot be found
    function sound(from: Raw, kind: Raw) {                                      // the part leads to one of that kind that is there, or is led to the plain one
      if (!kind || done[from]) return; done[from] = 1; var rn = K.relsOf(from), text = z.has(rn) ? z.read(rn) : EMPTY, r = K.rels(text).filter(function (x) { return new RegExp("/" + kind + "$").test(K.attr(x, "Type")); })[0], to = r ? K.target(from, r) : "";
      if (!to || !ready(to)) { if (r || damaged(z, rn) || z.names.some(function (n: Raw) { return n.indexOf("/" + kind) > 0; })) z.plain[from] = 1; if (!/<\/Relationships>|<Relationships[^>]*\/>/.test(text)) text = EMPTY.replace("></", ">" + K.rels(text).join("") + "</"); to = OWN[kind]; if (!z.has(to)) add[to] = plainly(kind); if (r) text = text.replace(r, ""); add[rn] = text.replace(/<\/Relationships>|<Relationships([^>]*)\/>/, function (m: Raw, x: Raw) { return (m.charAt(1) === "/" ? "" : "<Relationships" + x + ">") + '<Relationship Id="rIdOwn0" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/' + kind + '" Target="/' + to + '"/></Relationships>'; }); }
      sound(to, NEXT[kind]);
    }
    list.forEach(function (s) { if (s.part && z.has(s.part)) sound(s.part, "slideLayout"); });
  }
  // a file may write a part twice, for programs that know a newer thing and for those that do not (the format's own choice block), and does so round a slide's movements where one of them is
  // newer (an entrance with a bounce at its end). Of each such block that holds movements the first choice with any is read, else what stands for the others: a choice's effects are the
  // format's ordinary ones, with what is newer said beside them
  function chosen(xml: string): string {
    var pre = (/xmlns:([\w.-]+)\s*=\s*["']http:\/\/schemas\.openxmlformats\.org\/markup-compatibility\/2006["']/.exec(xml) || [])[1]; if (!pre || !/\bpresetClass\s*=/.test(xml)) return xml;
    var o = "<" + pre + ":AlternateContent\\b", block = new RegExp(o + "[^>]*>((?:(?!" + o + ")[\\s\\S])*?)</" + pre + ":AlternateContent\\s*>", "g"), way = new RegExp("<" + pre + ":(Choice|Fallback)\\b[^>]*?(?:/>|>([\\s\\S]*?)</" + pre + ":\\1\\s*>)", "g"), was;
    do { was = xml; xml = xml.replace(block, function (all, inner) {
      if (!/\bpresetClass\s*=/.test(inner)) return all.replace(new RegExp("(</?)" + pre + ":AlternateContent", "g"), "$1" + pre + ":Kept"); var l = [], m; way.lastIndex = 0; while ((m = way.exec(inner))) l.push(m[2] || ""); return l.filter(function (t) { return /\bpresetClass\s*=/.test(t); })[0] || "";
    }); } while (xml !== was);
    return xml;
  }
  // a slide's movements as the cover's reader reads them, and what an entrance needs beside: letters that come one by one, a chart or a drawing that comes part by part, a bounce at the end
  //. `more`: those beyond the steps that reader takes; `over`: those it passed over for any other reason. Neither is ever silent -> null where nothing moves
  function movesOf(xml: string, root: Mark): Loose | null {
    if (!root.iter(P + "timing").length) return null; var x = chosen(xml), t = x === xml ? root : K.parse(x), tm = t.iter(P + "timing")[0], mv = (tm && ask.anim(x)) || { steps: [], odd: [] }, left = 0, in0 = 0, all = 0, acts = /^(set|anim|animEffect|animMotion|animScale|animRot|animClr)$/; if (!tm) return null;
    mv.letters = {}; mv.parts = {}; mv.bounce = {};
    tm.iter(P + "cTn").forEach(function (c) {
      if (!c.get("presetClass")) return; left++; in0 += c.iter().filter(function (b) { return acts.test(local(b.tag)); }).length; if (c.get("presetClass") !== "entr") return;
      var g = c.iter(P + "spTgt")[0], id = g && g.get("spid"), it = c.find(P + "iterate"); if (!id) return; if (it && /^(lt|wd)$/.test(it.get("type") || "")) mv.letters[id] = { ms: whole((it.find(P + "tmAbs") || c).get("val"), 0), of: whole((it.find(P + "tmPct") || c).get("val"), 0) / 100000 }; if (g.find(P + "graphicEl")) mv.parts[id] = 1;
      if (c.iter().some(function (b) { return Object.keys(b.attrib).some(function (a) { return /[bB]ounceEnd$/.test(a) && whole(b.attrib[a], 0) > 0; }); })) mv.bounce[id] = 1;
    });
    all = tm.iter().filter(function (b) { return acts.test(local(b.tag)); }).length; left -= (mv.skip || 0) + mv.steps.reduce(function (n: Raw, q: Raw) { return n + q.fx.length; }, 0);
    var main = tm.iter(P + "cTn").filter(function (c) { return c.get("nodeType") === "mainSeq"; })[0], lst = main && main.find(P + "childTnLst"), full = !!lst && (lst.kids.length > 60 || lst.kids.some(function (g: Raw) { return g.iter(P + "cTn").filter(function (c: Raw) { return c.get("presetClass"); }).length > 40; }));
    mv.more = full ? Math.max(0, left) : 0; mv.over = (full ? 0 : Math.max(0, left)) + (all > in0 ? 1 : 0); return mv.steps.length || mv.skip || mv.more || mv.over ? mv : null;
  }
  function one(z: Raw, s: Raw, i: number): Loose {
    if (z.mend && z.torn[s.part]) placed(z, s.part); var was = z.led[s.part], r = new Whole(z, s.part, "d" + (i + 1)), root = r.roots[s.part], xml = z.read(s.part), d = r.read(), tl = titleOf(root), out: Raw = { screen: d, title: tl, part: s.part, left: r.miss }, tr = K.trans(xml), nt = notesOf(z, r.links, function (k: Raw, n: Raw) { if (n !== 0 || !r.miss[k]) r.lose(k); }), mv = null; try { mv = movesOf(xml, root); } catch (e) { r.lose("moves"); }
    if (!r.miss.tPic && root.iter().some(function (e: Raw) { var id = e.get(R + "embed"); return id && !r.links[id]; })) r.miss.tPic = 1;      // a picture nothing leads to
    if (damaged(z, s.part) || damaged(z, K.relsOf(s.part)) || (!was && z.plain[s.part])) r.miss.torn = 1; var theme = K.rels(z.read(K.relsOf(r.master))).filter(function (x) { return /\/theme$/.test(K.attr(x, "Type")); })[0], under = [r.lay, r.master].concat(theme ? [K.target(r.master, theme)] : []).concat(d.items.some(function (it: Raw) { return it.as && it.as.k === "table"; }) ? ["ppt/tableStyles.xml"] : []);
    if ([s.part, r.lay, r.master].some(function (p) { return z.plain[p]; }) || under.some(function (p) { return damaged(z, p) || damaged(z, K.relsOf(p)); })) r.miss.tLay = 1;
    d.title = tl; if (root.get("show") === "0" || root.get("show") === "false") out.hide = 1; if (s.sec != null) out.sec = s.sec; if (nt) out.notes = nt;
    if (tr) { if (tr.name) r.lose("trans"); out.trans = tr; } var adv = root.iter(P + "transition").some(function (t: Raw) { return t.get("advTm") !== null; }); if (adv) r.miss.times = 1;
    if (mv) out.anim = mv;
    Object.keys(r.links).forEach(function (id) { var l = r.links[id]; if (/comments?$/i.test(l.kind) && z.has(l.to)) { var cm = 1; try { cm = z.tree(l.to).iter().filter(function (x: Raw) { return local(x.tag) === "cm"; }).length; } catch (e) { cm = 1; } if (cm) r.lose("comment", cm); } });
    out.acts = /<a:hlinkClick\b/.test(xml) || /nodeType="interactiveSeq"/.test(xml) ? 1 : 0; return out;
  }
  function need(r: Loose, out: Loose, z: Opened): void {                                          // the pictures a slide names, handed along once; one that is damaged or missing is named, and stands in `out.hurt`
    var d = r.screen, parts = out.parts, want: Raw = {}, take = function (t: Raw) { String(t || "").replace(/\bdata-part="([^"]+)"/g, function (m, p) { want[p] = 1; return m; }); };
    if (d.ground.part) want[d.ground.part] = 1; if (d.under) take(d.under.svg); d.items.forEach(function (it: Raw) { take(it.svg); if (it.as && it.as.part) want[it.as.part] = 1; });
    Object.keys(want).forEach(function (p) { if (!z.has(p) || damaged(z, p)) { out.hurt[p] = 1; r.left.tPic = (r.left.tPic || 0) + 1; if (!z.has(p)) d.items = d.items.filter(function (it: Raw) { return !(it.as && it.as.k === "pic" && it.as.part === p); }); } if (!parts[p] && z.has(p) && KIND[ext(p)]) parts[p] = { bytes: z.bytes(p), type: "image/" + KIND[ext(p)] }; });
  }
  // where a thing's place is what is damaged: what of it can be read, else a plain place on the slide, so its words are not lost with it
  var PHS = /^(title|ctrTitle|subTitle|body|obj|pic|chart|tbl|clipArt|dgm|media|dt|ftr|sldNum|hdr|sldImg)$/;      // the format's own places
  function placed(z: Opened, part: string): Raw {
    var sz = sizeOf(z), D = { off: { x: sz[0] * 0.06, y: sz[1] * 0.25 }, ext: { cx: sz[0] * 0.6, cy: sz[1] * 0.4 } };
    z.tree(part).iter().filter(function (t) { return (t.tag === P + "sp" || t.tag === P + "graphicFrame") && K.words(t).trim(); }).forEach(function (t) {
      var e = t.find(P + "spPr/" + A + "xfrm") || t.find(P + "xfrm"), ph = t.iter(P + "ph")[0], pr = t.find(P + "spPr"), at: Raw = D;
      if (!e && pr && !(ph && PHS.test(ph.get("type") || "body"))) { e = made(A + "xfrm"); pr.kids.unshift(e); at = { off: { x: sz[0] * 0.06, y: sz[1] * 0.06 }, ext: { cx: sz[0] * 0.88, cy: sz[1] * 0.14 } }; } else if (!e || !e.kids.length) return;      // what it says of its place in the layout is no place: at the top
      ["off", "ext"].forEach(function (n, i) { var k = e.find(A + n); if (!k) { k = new (K.El as Raw)(A + n, {}); e.kids.splice(i, 0, k); } Object.keys(at[n]).forEach(function (v) { if (!/^-?\d+$/.test(k.get(v) || "")) k.attrib[v] = String(Math.round(at[n][v])); }); });
    });
  }
  // a slide of which a part is damaged is read both ways a damaged text can be read (`parse`: passing over what cannot be a mark, and mending it), and the reading that holds more
  // of it stands: never less than the first gives
  function best(z: Opened, s: Raw, i: number): Loose {
    var a = null, b: Raw = null, no = null; try { a = one(z, s, i); } catch (e) { no = e; } if (a && !Object.keys(a.left).some(function (k) { return /^(torn|thing|tLay|tNotes|tDia|nodiagram)$/.test(k); })) return a;
    z.mend = 1; try { b = one(z, s, i); } catch (e) { b = null; } finally { z.mend = 0; } if (!a && !b) throw no; return !a || (b && holds(b) > holds(a)) ? b : a;
  }
  function holds(r: Loose): number {                                                 // how much a reading of a slide holds: its things, the letters of its words and its cells, its notes
    return r.screen.items.reduce(function (n: Raw, it: Raw) {
      var as = it.as || {}; return n + 5 + (it.text ? it.text.paras.reduce(function (m: Raw, l: Raw) { return m + l.runs.reduce(function (k: Raw, x: Raw) { return k + String(x.t || "").length; }, 0); }, 0) : 0) + (as.tv ? as.tv.rows.reduce(function (m: Raw, w: Raw) { return m + w.reduce(function (k: Raw, c: Raw) { return k + 1 + String((c || {}).t || "").length; }, 0); }, 0) : 0) + (as.fig ? 50 : 0);
    }, String(r.notes || "").length);
  }
  function read(bytes: Uint8Array, name?: string, o?: Raw): Promise<Loose> {
    o = o || {}; var unzip = ask.unzip(); if (!unzip) return Promise.reject(K.said(K.NOT));
    return unzip(bytes, rest).then(function (z) {
      if (!z.has(K.PRES)) throw K.said(K.NOT); var list = slidesOf(z), sz = sizeOf(z), out: Raw = { name: name || "", size: [K.inches(sz[0]), K.inches(sz[1])], slides: [], parts: {}, of: list.length, bad: [], hurt: {} }; if (!z.listed) out.list = 1;
      if (!list.length) throw K.said("This file holds no slide.");
      based(z, list, sz);
      // a map in the file: which of its names are countries is asked of the borders, which come after the first screen
      var lands = ask.due() && z.names.some(function (n) { return /chartEx[^/]*\.xml$/i.test(n); }) ? ask.lands() : null;
      return list.reduce(function (pr, s, i) {
        return pr.then(function () { if (o.step) o.step(i + 1, list.length); return i ? (i % 2 ? null : ask.pause()) : lands || ask.pause(); }).then(function () { var r; try { r = best(z, s, i); } catch (e) { out.bad.push(i + 1); return; } r.at = i + 1; need(r, out, z); out.slides.push(r); });
      }, Promise.resolve()).then(function () { if (!out.slides.length) throw K.said("None of the slides of this file could be read."); return out; });
    }, function (e) { throw e && e.words ? e : K.said(K.NOT); });
  }
  // a slide as the canvas laid it , what did not come along told by its reason: a shape the app has, only smaller than its smallest
  // (the least its kind may be), stands as a picture for its size alone and is said so, never as a drawing without a shape
  function headed(s: Loose, g: Loose): void {                                             // the text that is the slide's title, marked so: a layout then gives it the title's place
    var it = s.screen.items.filter(function (x: Raw) { return K.isTitle(x.ph) && x.text; })[0], id = it ? "o" + ("000000" + (+it.sp).toString(36)).slice(-6) + "f" : ""; g.objs.forEach(function (q: Raw) { if (q.id === id && q.k === "text") q.hd = 1; });
  }
  function told(s: Loose, g: Raw): Raw {
    if (!g) return g; headed(s, g); if (s.anim) ask.lay(s, g); if (!g.lost || !g.lost.form) return g; var by: Raw = {}, tiny = 0, form = 0; s.screen.items.forEach(function (it: Raw) { if (it.as && !by[it.sp]) by[it.sp] = it.as; });
    g.objs.forEach(function (q: Raw) { var m = q.make && q.make.svg ? /^o([0-9a-z]{6})f$/.exec(q.id) : null, a = m && by[parseInt(m[1], 36)]; if (!m || (a && a.k === "table")) return; if (a && a.own === 1 && /^(shape|line)$/.test(a.k)) tiny++; else form++; });
    delete g.lost.form; if (form) g.lost.form = form; if (tiny) g.lost.tiny = tiny; return g;
  }
  function left(rd: Loose, more?: Raw): Loose[] {                                           // what does not come along, a row a kind, in the table's order
    var by: Raw = {}; (rd.slides || []).forEach(function (s: Raw) { Object.keys(s.left || {}).forEach(function (k) { if (!LEFT[k]) return; var b = by[k] || (by[k] = { k: k, words: LEFT[k], slides: [], n: 0 }); b.slides.push(s.at); b.n += s.left[k]; }); });
    if (rd.list) by.tList = { k: "tList", words: LEFT.tList, slides: (rd.slides || []).map(function (s: Raw) { return s.at; }), n: 1 };
    if ((rd.bad || []).length) by.bad = { k: "bad", words: LEFT.bad, slides: rd.bad.slice(), n: rd.bad.length }; Object.keys(more || {}).forEach(function (k) { if (LEFT[k] && more[k].length) by[k] = { k: k, words: LEFT[k], slides: more[k], n: more[k].length }; });
    return Object.keys(LEFT).filter(function (k) { return by[k]; }).map(function (k) { return by[k]; });
  }

  // ---- the same slides as titles and blocks, for the ways that lay them out again ---------------------------------------------------------------
  var MAXS = 60, MAXP = 24;
  function plain(rd: Loose): Loose {
    var deck: Raw = { name: rd.name, slides: [], pics: 0, left: [], hidden: 0, acts: [] };
    rd.slides.forEach(function (s: Raw) {
      if (s.hide) { deck.hidden++; return; } if (deck.slides.length >= MAXS) { if (deck.left.indexOf("slides") < 0) deck.left.push("slides"); return; }
      var o: Raw = { title: "", lead: "", blocks: [], notes: (s.notes || "").slice(0, 4000) }, found: Raw = []; if (s.sec != null) o.sec = s.sec; if (s.acts) deck.acts.push(deck.slides.length + 1);
      s.screen.items.forEach(function (it: Raw) {
        if (/^(sldNum|dt|ftr|hdr)$/.test(it.ph || "")) return; var as = it.as || {}, at = { y: it.box[1], x: it.box[0] };
        if (it.text) {
          var ls = it.text.paras.map(function (l: Raw) { return { s: clip(l.runs.map(function (r: Raw) { return r.t; }).join("").replace(/\n/g, " "), 400), lvl: l.lv || 0, bu: l.r === "n" ? 2 : l.r === "b" ? 1 : 0 }; }).filter(function (l: Raw) { return l.s; }), said = ls.map(function (l: Raw) { return l.s; }).join(" "); if (!ls.length) return;
          if (K.isTitle(it.ph) && !o.title) { o.title = clip(said, 120); return; } if (it.ph === "subTitle" && !o.lead) { o.lead = clip(said, 200); return; }
          found.push(Object.assign(at, { b: { t: "text", lines: ls } }));
        } else if (as.k === "table" && as.tv) { var rows = as.tv.rows.map(function (r: Raw) { return r.map(function (c: Raw) { return clip(String(c.t || "").replace(/\n/g, " "), 400); }); }).filter(function (r: Raw) { return r.some(Boolean); }); if (rows.length) found.push(Object.assign(at, { b: { t: "table", rows: rows } })); }
        else if (as.k === "chart" && as.fig) found.push(Object.assign(at, { b: { t: "table", rows: as.fig.rows, title: as.fig.title, chart: 1 } }));
        else if (as.part && rd.parts[as.part]) {
          if (it.box[2] - it.box[0] < 43.2 && it.box[3] - it.box[1] < 43.2) return;      // smaller than 0.6 inch: an icon, not a picture of the slide
          if (deck.pics >= MAXP) { if (deck.left.indexOf("pictures") < 0) deck.left.push("pictures"); return; }
          deck.pics++; found.push(Object.assign(at, { b: { t: "pic", img: "", part: as.part } }));
        }
      });
      found.sort(function (a: Raw, b: Raw) { return a.y - b.y || a.x - b.x; }); o.blocks = found.map(function (f: Raw) { return f.b; }); deck.slides.push(o);
    });
    return deck;
  }
  function pictures(deck: Loose, rd: Loose): Promise<Loose> {                                       // the pictures `plain` named, made; one that cannot be drawn goes
    var jobs: Raw = []; deck.slides.forEach(function (s: Raw) { s.blocks.forEach(function (b: Raw) { if (b.t !== "pic" || b.img || !b.part) return; var pt = rd.parts[b.part]; jobs.push(ask.picture(pt.bytes, pt.type).then(function (r) { b.img = r.src; delete b.part; }, function () { b.t = ""; })); }); });
    return Promise.all(jobs).then(function () { deck.slides.forEach(function (s: Raw) { s.blocks = s.blocks.filter(function (b: Raw) { return b.t; }); }); return deck; });
  }
  return { read: read, told: told, plain: plain, pictures: pictures, left: left, LEFT: LEFT, TS_ID: TS_ID, freeOf: freeOf };
}
