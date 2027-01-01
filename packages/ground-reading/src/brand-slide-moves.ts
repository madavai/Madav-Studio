// A slide's own movements and how it comes in, read from the file's own words by fixed rules into values, never code: what plays them asks nothing of the file. What a movement is
// called and what plays it stands in one table by the format's published numbers; a rare one plays as the nearest common one, and is named as that.
import type { fileOpened, Loose, Mark, Raw } from './brand-file-opened.ts';

export function slideMoves(file: ReturnType<typeof fileOpened>, round: (x: number, nd?: number) => number) {
  var P = file.P, parse = file.parse;
  // ---- a slide's own movements. Each effect: when it starts within its step (`at`, ms), how long it takes (`dur`), how often (`rep`, 0 for ever), the shape (`sp`, its
  // own number) and its paragraphs (`p`, first and last), its class (`c`: in, em, out, path), what plays it (`k`) and how (`d`, `x`), a presentation program's name
  // for it (`name`) and, where it plays as the nearest common effect, that effect's name (`as`). A step waits for a click or follows by itself (`on`). What cannot be
  // played (an effect a click on a shape starts, a sound, a video) is counted (`skip`)
  var AN_KINDS: Raw = { appear: "Appear", fade: "Fade", fly: "Fly In", float: "Float In", wipe: "Wipe", split: "Split", shape: "Shape", wheel: "Wheel", bars: "Random Bars", grow: "Grow & Turn", zoom: "Zoom", swivel: "Swivel", bounce: "Bounce", blinds: "Blinds", wedge: "Wedge",
    pulse: "Pulse", cpulse: "Colour Pulse", scale: "Grow/Shrink", spin: "Spin", teeter: "Teeter", fadeTo: "Transparency", dark: "Darken", light: "Lighten", grey: "Desaturate", blink: "Blink", path: "Motion path" };
  // a presentation program's entrance (and exit) effects by their preset number: [its name, what plays it, 1 where that is the nearest common one]
  var AN_ENTR: Raw = { 1: ["Appear", "appear"], 2: ["Fly In", "fly"], 3: ["Blinds", "blinds"], 4: ["Box", "shape"], 5: ["Checkerboard", "blinds", 1], 6: ["Circle", "shape"], 7: ["Crawl In", "fly", 1], 8: ["Diamond", "shape"], 9: ["Dissolve In", "fade", 1], 10: ["Fade", "fade"],
    11: ["Flash Once", "fade", 1], 12: ["Peek In", "wipe", 1], 13: ["Plus", "shape"], 14: ["Random Bars", "bars"], 15: ["Spiral In", "grow", 1], 16: ["Split", "split"], 17: ["Stretch", "zoom", 1], 18: ["Strips", "wipe", 1], 19: ["Swivel", "swivel"], 20: ["Wedge", "wedge"],
    21: ["Wheel", "wheel"], 22: ["Wipe", "wipe"], 23: ["Zoom", "zoom"], 24: ["Random Effects", "fade", 1], 25: ["Boomerang", "swivel", 1], 26: ["Bounce", "bounce"], 27: ["Colour Typewriter", "appear", 1], 28: ["Credits", "fly", 1], 29: ["Ease In", "zoom", 1], 30: ["Float", "float", 1],
    31: ["Grow & Turn", "grow"], 34: ["Light Speed", "fly", 1], 35: ["Pinwheel", "grow", 1], 37: ["Rise Up", "float", 1], 38: ["Swish", "fly", 1], 39: ["Thin Line", "split", 1], 40: ["Unfold", "zoom", 1], 41: ["Whip", "fly", 1], 42: ["Float In", "float"], 43: ["Centre Revolve", "swivel", 1],
    45: ["Fade Swivel", "swivel", 1], 47: ["Float Down", "float"], 48: ["Sling", "fly", 1], 49: ["Spinner", "grow", 1], 50: ["Compress", "zoom", 1], 51: ["Zip", "fly", 1], 52: ["Arc Up", "float", 1], 53: ["Zoom", "zoom"], 54: ["Glide", "float", 1], 55: ["Expand", "zoom", 1], 56: ["Flip", "swivel", 1], 58: ["Fold", "wipe", 1] };
  var AN_EMPH: Raw = { 1: ["Fill Colour", "cpulse", 1], 2: ["Change Font", "pulse", 1], 3: ["Font Colour", "cpulse", 1], 4: ["Font Size", "scale", 1], 5: ["Font Style", "pulse", 1], 6: ["Grow/Shrink", "scale"], 7: ["Line Colour", "cpulse", 1], 8: ["Spin", "spin"], 9: ["Transparency", "fadeTo"], 10: ["Bold Flash", "pulse", 1],
    14: ["Blast", "pulse", 1], 15: ["Bold Reveal", "pulse", 1], 16: ["Brush Colour", "cpulse", 1], 18: ["Underline", "pulse", 1], 19: ["Object Colour", "cpulse", 1], 20: ["Colour Wave", "cpulse", 1], 21: ["Complementary Colour", "cpulse", 1], 22: ["Complementary Colour 2", "cpulse", 1], 23: ["Contrasting Colour", "cpulse", 1],
    24: ["Darken", "dark"], 25: ["Desaturate", "grey"], 26: ["Pulse", "pulse"], 27: ["Colour Pulse", "cpulse"], 28: ["Grow With Colour", "scale", 1], 30: ["Lighten", "light"], 31: ["Style Emphasis", "pulse", 1], 32: ["Teeter", "teeter"], 33: ["Vertical Highlight", "cpulse", 1], 34: ["Wave", "teeter", 1], 35: ["Blink", "blink"], 36: ["Shimmer", "teeter", 1] };
  // an effect a presentation program draws with a filter of its own: what plays it, read from the filter's name (for a preset this reader does not know)
  var AN_FILTER: Raw = { fade: "fade", dissolve: "fade", wipe: "wipe", strips: "wipe", barn: "split", blinds: "blinds", checkerboard: "blinds", box: "shape", circle: "shape", diamond: "shape", plus: "shape", randombar: "bars", wheel: "wheel", wedge: "wedge", slide: "fly" };
  var AN_FLY: Raw = { 1: "t", 2: "r", 3: "tr", 4: "b", 6: "br", 8: "l", 9: "tl", 12: "bl" }, AN_SLIDE: Raw = { fromTop: "t", fromBottom: "b", fromLeft: "l", fromRight: "r" };
  function anOut(n: string): string { return n === "Appear" ? "Disappear" : n === "Grow & Turn" ? "Shrink & Turn" : n === "Rise Up" ? "Sink Down" : n.replace(/\bIn\b/, "Out"); }
  function anLocal(tag: Raw): string { return String(tag || "").replace(/^\{[^}]*\}/, ""); }
  function anMs(v: Raw): number { v = String(v == null ? "" : v); return /^\d+(\.\d+)?$/.test(v) ? Math.min(600000, +v) : 0; }
  function anDelay(cTn: Mark | null): number {                                          // when a node starts, from its first condition with a time
    var c = cTn && cTn.find(P + "stCondLst"); if (!c) return 0;
    for (var i = 0; i < c.kids.length; i++) if (/^\d+(\.\d+)?$/.test(c.kids[i].get("delay") || "") && !c.kids[i].get("evt")) return anMs(c.kids[i].get("delay"));
    return 0;
  }
  function anPars(cTn: Mark | null): Mark[] { var l = cTn && cTn.find(P + "childTnLst"); return l ? l.kids.filter(function (k: Raw) { return k.tag === P + "par"; }) : []; }
  function anPath(t: Raw): number[][] | null {                                             // a motion path (the presentation format's own, in shares of the slide) -> its points, curves sampled
    var tok = String(t || "").match(/[MLCZEmlcze]|-?\d*\.?\d+(?:e-?\d+)?/g) || [], pts = [], cur = [0, 0], start = [0, 0], cmd = "", i = 0, num = function () { var v = +tok[i++]; return isFinite(v) ? Math.max(-4, Math.min(4, v)) : 0; };
    while (i < tok.length && pts.length < 96) {
      if (/^[A-Za-z]$/.test(tok[i])) { cmd = tok[i++].toUpperCase(); if (cmd === "Z") { pts.push(start.slice()); cur = start.slice(); } if (cmd === "E") break; continue; }
      if (cmd === "M") { cur = [num(), num()]; start = cur.slice(); if (!pts.length) pts.push(cur.slice()); cmd = "L"; }
      else if (cmd === "L") { cur = [num(), num()]; pts.push(cur.slice()); }
      else if (cmd === "C") { var a = cur, b = [num(), num()], c = [num(), num()], e = [num(), num()]; for (var s = 1; s <= 8; s++) { var u = s / 8, v = 1 - u; pts.push([v * v * v * a[0] + 3 * v * v * u * b[0] + 3 * v * u * u * c[0] + u * u * u * e[0], v * v * v * a[1] + 3 * v * v * u * b[1] + 3 * v * u * u * c[1] + u * u * u * e[1]]); } cur = e; }
      else i++;
    }
    if (pts.length && (pts[0][0] || pts[0][1])) pts.unshift([0, 0]);
    return pts.length > 1 ? pts.map(function (p) { return [round(p[0], 4), round(p[1], 4)]; }) : null;
  }
  function anEffect(ec: Mark, off: number): Loose {                                     // one effect node -> its description, or { skip } when it cannot be played
    var cls = ({ entr: "in", emph: "em", exit: "out", path: "path" } as Loose)[ec.get("presetClass")]; if (!cls) return { skip: 1 };
    var id = /^\d+$/.test(ec.get("presetID") || "") ? +ec.get("presetID") : 0, sub = /^\d+$/.test(ec.get("presetSubtype") || "") ? +ec.get("presetSubtype") : 0;
    var lst = ec.find(P + "childTnLst"), bs = lst ? lst.kids : [], tg = ec.iter(P + "spTgt")[0], sp = tg && /^\d{1,9}$/.test(tg.get("spid") || "") ? tg.get("spid") : "";
    if (!sp) return { skip: 1 };
    var pr = tg.find(P + "txEl/" + P + "pRg"), span = 0, back = false, flt = "", has: Raw = {};
    bs.forEach(function (b: Raw) {
      var t = b.find(P + "cBhvr/" + P + "cTn"); has[anLocal(b.tag)] = b;
      if (b.tag === P + "animEffect" && !flt) flt = b.get("filter") || "";
      if (!t) return;
      var rc = t.get("repeatCount"), times = /^\d+$/.test(rc || "") ? Math.max(0.1, +rc / 1000) : 1, ar = t.get("autoRev") === "1" || t.get("autoRev") === "true";
      if (ar) back = true;
      span = Math.max(span, anDelay(t) + anMs(t.get("dur")) * times * (ar ? 2 : 1));
    });
    var fm = /^([a-zA-Z]+)(?:\(([^)]*)\))?/.exec(flt) || [], fn = fm[1] || "", fa = fm[2] || "";
    var row = cls === "em" ? AN_EMPH[id] : cls === "path" ? ["Motion path", "path"] : AN_ENTR[id], k, name, near;
    if (row) { name = row[0]; k = row[1]; near = !!row[2]; }
    else {                                                         // a preset this reader does not know: what its behaviours say, the nearest common one
      name = "Effect " + id; near = true;
      if (cls === "em") k = has.animRot ? "spin" : has.animScale ? "scale" : has.animClr ? "cpulse" : "pulse";
      else k = AN_FILTER[fn] || (has.animScale ? "zoom" : "fade");
    }
    if (cls === "out") name = anOut(name);
    var o: Raw = { at: Math.min(600000, off + anDelay(ec)), dur: Math.round(span), sp: sp, c: cls, k: k, name: name };
    if (pr && /^\d+$/.test(pr.get("st") || "") && /^\d+$/.test(pr.get("end") || "")) o.p = [Math.min(999, +pr.get("st")), Math.min(999, Math.max(+pr.get("st"), +pr.get("end")))];
    var rc = ec.get("repeatCount"); o.rep = rc === "indefinite" ? 0 : /^\d+$/.test(rc || "") ? Math.max(0.1, Math.min(100, +rc / 1000)) : 1;
    if (near) o.as = cls === "out" ? anOut(AN_KINDS[k]) : AN_KINDS[k];
    // how it plays: its side, its form, its spokes; a size, a turn, a transparency, a path
    var d = "";
    if (k === "fly") d = fn === "slide" ? AN_SLIDE[fa] || "b" : AN_FLY[sub] || "b";
    else if (k === "float") d = id === 47 ? "d" : "u";
    else if (k === "wipe") d = fn === "wipe" && /^(down|up|left|right)$/.test(fa) ? fa : fn === "strips" ? "down" : { 1: "down", 4: "up", 8: "right", 2: "left" }[sub] || "up";
    else if (k === "split") d = { inVertical: "iv", outVertical: "ov", inHorizontal: "ih", outHorizontal: "oh" }[fa] || "ov";
    else if (k === "shape") d = ({ box: "b", circle: "c", diamond: "d", plus: "p" }[fn] || { 4: "b", 6: "c", 8: "d", 13: "p" }[id] || "c") + (fa === "in" ? "i" : fa === "out" ? "o" : sub === 16 ? "i" : "o");
    else if (k === "wheel") d = String(/^[1-8]$/.test(fa) ? +fa : [1, 2, 3, 4, 8].indexOf(sub) >= 0 ? sub : 1);
    else if (k === "bars" || k === "blinds") d = fa === "vertical" || sub === 5 ? "v" : "h";
    else if (k === "zoom") d = id === 23 && sub === 32 ? "o" : "i";
    if (d) o.d = d;
    if (k === "scale") { var by = has.animScale && (has.animScale.find(P + "by") || has.animScale.find(P + "to")), sx = by ? anMs(by.get("x")) / 100000 : 1.5, sy = by ? anMs(by.get("y")) / 100000 : sx; o.x = { s: [round(Math.max(0.05, Math.min(8, sx || 1.5)), 3), round(Math.max(0.05, Math.min(8, sy || sx || 1.5)), 3)] }; }
    else if (k === "spin") { var rb = has.animRot && /^-?\d+$/.test(has.animRot.get("by") || "") ? +has.animRot.get("by") / 60000 : 360; o.x = { r: round(Math.max(-3600, Math.min(3600, rb)), 2) }; }
    else if (k === "fadeTo") {
      var op = 0.5; bs.forEach(function (b: Raw) { var an = b.find(P + "cBhvr/" + P + "attrNameLst/" + P + "attrName"), v = b.find(P + "to/" + P + "strVal"); if (an && an.text === "style.opacity" && v && /^\d*\.?\d+$/.test(v.get("val") || "")) op = +v.get("val"); });
      if (has.animEffect && /opacity:\s*(\d*\.?\d+)/.test(has.animEffect.get("prLst") || "")) op = +/opacity:\s*(\d*\.?\d+)/.exec(has.animEffect.get("prLst"))![1];
      o.x = { o: round(Math.max(0, Math.min(1, op)), 3) };
    } else if (k === "path") { var pts = anPath(has.animMotion && has.animMotion.get("path")); if (!pts) return { skip: 1 }; o.x = { pts: pts }; }
    if (back && (k === "scale" || k === "spin")) o.back = 1;      // it goes there and back: nothing of it stays
    return o;
  }
  function animOf(xml: string): Loose | null {
    var root; try { root = parse(xml); } catch (e) { return null; }
    var tm = root.iter(P + "timing")[0]; if (!tm) return null;
    var nodes = tm.iter(P + "cTn"), main = nodes.filter(function (c) { return c.get("nodeType") === "mainSeq"; })[0], steps: Raw = [], odd: Raw = {}, skip = 0;
    nodes.forEach(function (c) { if (c.get("nodeType") === "interactiveSeq") skip += c.iter(P + "cTn").filter(function (x) { return !!x.get("presetClass"); }).length; });
    anPars(main).slice(0, 60).forEach(function (g) {               // a step: what one click (or nothing) starts
      var gc = g.find(P + "cTn"), fx: Raw = [], first = "";
      anPars(gc).forEach(function (s) {                            // the effects that start together, at their own time in the step
        var sc = s.find(P + "cTn"), off = anDelay(sc);
        anPars(sc).forEach(function (e) {
          var ec = e.find(P + "cTn"); if (!ec || !ec.get("presetClass") || fx.length >= 40) return;
          var f = anEffect(ec, off); if (f.skip) { skip++; return; }
          if (!first) first = ec.get("nodeType") || "";
          if (f.as) odd[f.name] = f.as;
          fx.push(f);
        });
      });
      if (fx.length) steps.push({ on: first === "clickEffect" || (steps.length && first !== "withEffect" && first !== "afterEffect") ? "click" : "auto", fx: fx });
    });
    if (!steps.length && !skip) return null;
    var out: Raw = { steps: steps, odd: Object.keys(odd).sort().map(function (n) { return [n, odd[n]]; }) };
    if (skip) out.skip = skip;
    return out;
  }
  // the transition a slide comes in with -> one of the show's own (its key, side and seconds): the newer one is written first, else the older one beside it for older
  // programs; a presentation program's name for it where the show's is only the nearest; null when it has none (the show's transition is then used)
  var TR_SIDE: Raw = { l: "r", r: "l", u: "b", d: "t", lu: "b", ru: "b", ld: "t", rd: "t" };
  var TR_OF: Raw = { fade: ["fade"], dissolve: ["fade", "", "Dissolve"], cut: ["none"], push: ["push", "s"], wipe: ["wipe", "s"], split: ["split", "o"], reveal: ["reveal", "s"], circle: ["shape", "c"], diamond: ["shape", "d"], plus: ["shape", "d", "Plus"],
    pull: ["uncover", "s"], cover: ["cover", "s"], pan: ["pan", "s"], warp: ["zoom", "io"], flip: ["flip", "s"], doors: ["doors", "o"], zoom: ["box"], wheel: ["clock", "c"], wheelReverse: ["clock", "a"], wedge: ["clock", "c", "Wedge"],
    blinds: ["blinds", "o"], checker: ["blinds", "o", "Checkerboard"], comb: ["blinds", "o", "Comb"], randomBar: ["blinds", "o", "Random Bars"], strips: ["wipe", "s", "Strips"], newsflash: ["zoom", "i", "Newsflash"], random: ["random"], gallery: ["gallery", "s"],
    "switch": ["switch", "s"], ferris: ["ferris", "s"], conveyor: ["conveyor", "s"], flythrough: ["fly", "io"], vortex: ["rotate", "s", "Vortex"], ripple: ["zoom", "i", "Ripple"], honeycomb: ["fade", "", "Honeycomb"], glitter: ["fade", "", "Glitter"], shred: ["fade", "", "Shred"],
    flash: ["fade", "", "Flash"], "window": ["doors", "o", "Window"], morph: ["fade", "", "Morph"] };
  var TR_PRST: Raw = { curtains: "Curtains", wind: "Wind", prestige: "Prestige", fracture: "Fracture", crush: "Crush", peelOff: "Peel Off", pageCurlDouble: "Page Curl", pageCurlSingle: "Page Curl", airplane: "Airplane", origami: "Origami", drape: "Drape" };
  var TR_TWO: Raw = { flip: 1, reveal: 1, gallery: 1, "switch": 1, ferris: 1, conveyor: 1, rotate: 1, orbit: 1, cube: 1, fall: 1 };
  function transOf(xml: string): Loose | null {
    var root; try { root = parse(xml); } catch (e) { return null; }
    var list = root.iter(P + "transition"), t: Raw = null, eff = null;
    for (var i = 0; i < list.length && !eff; i++) { var e = list[i].kids.filter(function (k) { return !/^(sndAc|extLst)$/.test(anLocal(k.tag)); })[0]; if (e) { t = list[i]; eff = e; } }
    if (!eff) return null;
    var nm = anLocal(eff.tag), dir = eff.get("dir") || "", o: Raw;
    if (nm === "prism") o = { m: eff.get("isContent") === "1" ? eff.get("isInverted") === "1" ? "orbit" : "rotate" : "cube", d: TR_SIDE[dir || "l"] };
    else if (nm === "prstTrans") { var pk = eff.get("prst") || ""; o = pk === "fallOver" ? { m: "fall", d: eff.get("invX") === "1" ? "l" : "r" } : { m: "fade", name: TR_PRST[pk] || "A transition of its own" }; }
    else {
      var row = TR_OF[nm] || ["fade", "", "A transition of its own"];
      o = { m: row[0] };
      if (row[1] === "s") o.d = TR_SIDE[dir || "l"] || "r";
      else if (row[1] === "o") o.d = (eff.get("orient") || dir || "horz") === "vert" ? "v" : "h";
      else if (row[1] === "io") o.d = dir === "out" ? "o" : "i";
      else if (row[1]) o.d = row[1];
      if (row[2]) o.name = row[2];
    }
    if (TR_TWO[o.m] && o.d !== "l") o.d = "r";                     // a transition with two sides only
    var ms = anMs(t.get("{http://schemas.microsoft.com/office/powerpoint/2010/main}dur")) || ({ fast: 500, med: 750, slow: 1000 } as Loose)[t.get("spd") || "fast"] || 500;
    o.s = Math.max(0.2, Math.min(3, Math.round(ms / 100) / 10));
    return o;
  }
  return { animOf: animOf, transOf: transOf };
}
