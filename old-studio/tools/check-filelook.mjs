// A dashboard's file as the dashboard, as values (plan step U11): node tools/check-filelook.mjs
// The rules of templates/filelook.js (PORTAL.filelook) are pure: no page, no screen, no store. Read here alone, they must give the front
// page and every dashboard file the same band (its logo, ground, picture or icon, height and places; in a file its text the dashboard's
// name; none with the band off, none in a presentation file), the forms a file's viewer offers, the count of lines and what a step lights.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const SRC = fs.readFileSync(path.join(ROOT, "templates", "filelook-logo-cleaner.js"), "utf8") + fs.readFileSync(path.join(ROOT, "templates", "filelook.js"), "utf8");
const P = {}; new Function("window", SRC)({ PORTAL: P });
const F = P.filelook, J = JSON.stringify;
check(!/\b(document|localStorage|querySelector|addEventListener|getComputedStyle)\b/.test(SRC.replace(/^\s*\/\/.*$/gm, "")), "the part names no page, no screen and no store: values only");

const given = { logo: "data:image/png;base64,AAAA", art: "", mark: true, product: "Madav Studio" };
const home = F.band({}, given, { kind: "home" }), file = F.band({}, given, { name: "Chargeback", kind: "html" });
check(home.text === "Madav Studio" && file.text === "Chargeback" && J(home.logo) === J(file.logo) && J(home.art) === J(file.art) && home.h === 124 && file.h === 124 && !file.bg,
  "the front page and a file get the same band; in a file its text is the dashboard's name", J([home, file]));
const typed = F.band({ text: "Our numbers" }, given, { kind: "home" }), typedFile = F.band({ text: "Our numbers" }, given, { name: "Projects", kind: "pdf" });
check(typed.text === "Our numbers" && typedFile.text === "Projects" && typedFile.own, "the band's own words stand on the front page; a file says the dashboard's name there instead, so it is not said twice", J([typed.text, typedFile.text]));
check(F.band({ off: true }, given, { name: "X", kind: "html" }) === null && F.band({ off: true }, given, { name: "X", kind: "pdf" }) === null && F.band({ off: true }, given, { kind: "home" }) !== null && F.band({}, given, { name: "X", kind: "deck" }) === null,
  "the band off in Settings: no band in any file (the front page draws its own switch); a presentation file never has one");
const col = F.band({ colour: "#1D4E5F", h: 150 }, given, { name: "X", kind: "html" }), lite = F.band({ colour: "#f4f1ea" }, given, { name: "X", kind: "html" });
check(col.bg === "#1d4e5f" && col.ink === "#ffffff" && !col.lite && col.h === 150 && lite.ink === "#101418" && lite.lite && F.band({ h: 9999 }, given, { kind: "html" }).h === 360,
  "its own colour and height: white words on a dark ground, dark words on a light one; the height kept between 64 and 360", J([col, lite]));
const gr = F.band({ g: { k: "lin", a: 90, s: [{ p: 0, c: "#012333" }, { p: 100, c: "#0586c4", a: 20 }] } }, given, { kind: "html", name: "X" });
check(gr.bg === "linear-gradient(90deg,rgba(1,35,51,1) 0%,rgba(5,134,196,0.8) 100%)" && F.ground({ g: { k: "rad", s: [{ p: 0, c: "#000000" }, { p: 100, c: "#ffffff" }] } }).indexOf("radial-gradient(ellipse at center,") === 0,
  "its gradient as the front page's ground", gr.bg);
// a picture on its ground (observation 471), in the gradient's place: over the band's colour, its transparency a veil of that colour
const PICB = "data:image/png;base64,iVBORw0KGgo=", pb = F.band({ colour: "#1D4E5F", g: { k: "lin", a: 90, s: [{ p: 0, c: "#012333" }, { p: 100, c: "#0586c4" }] }, pic: { src: PICB, fit: "fit", a: 40 } }, given, { kind: "html", name: "X" });
check(pb.bg === "linear-gradient(rgba(29,78,95,0.4),rgba(29,78,95,0.4)),url(" + PICB + ") center / contain no-repeat,#1d4e5f" && pb.ink === "#ffffff" && F.ground({ pic: { src: PICB } }, "#f4f1ea") === "url(" + PICB + ") center / cover no-repeat,#f4f1ea"
  && J(F.cols({ pic: { src: PICB } }, "#f4f1ea")) === '["#f4f1ea"]' && /0 0 \/ auto repeat/.test(F.ground({ pic: { src: PICB, fit: "tile" } })) && /100% 100%/.test(F.ground({ pic: { src: PICB, fit: "stretch" } }))
  && F.ground({ colour: "#1d4e5f", pic: { src: "https://elsewhere.example/x.png" } }) === "#1d4e5f" && F.ground({ pic: { src: "data:text/html;base64,AA==" } }) === "",
  "its picture as the front page's ground: over the band's own colour (else the colour it stands on), filling it as it says, its transparency a veil of that colour; the words read against that colour; a picture only, kept inside, never an address elsewhere", pb.bg);
const mine = F.band({ logo: { name: "a.png", src: "data:image/png;base64,BBBB" }, icon: { ic: "rocket" } }, given, { kind: "html", name: "X" }), none = F.band({ logo: "none", art: "none" }, given, { kind: "html", name: "X" });
check(mine.logo.src === "data:image/png;base64,BBBB" && mine.art.icon.ic === "rocket" && none.logo === null && none.art === null && F.band({ art: { src: "data:image/png;base64,CC" } }, given, { kind: "html" }).art.pic === "data:image/png;base64,CC",
  "its own logo (drawn as it is), an icon or a picture in the picture's place, either taken away", J([mine.logo, mine.art, none]));
const fr = F.band({ lay: { w0: 1000, logo: { x: 20, y: 40, w: 200, h: 50 }, text: { x: 300, y: 50, w: 500, s: 30 } }, h: 200 }, given, { kind: "html", name: "X" });
check(fr.free && fr.free.w0 === 1000 && fr.free.h === 200 && J(fr.free.logo) === J({ l: 2, t: 20, w: 20, h: 25 }) && fr.free.text.l === 30 && fr.free.text.s === 3 && fr.free.art.l === 87.6,
  "a band laid out freely: each place as a share of the band, the name's size as a share of its width; a place never set stands where it stands on the front page", J(fr.free));
check(J(F.spot("logo", 1000, 124)) === J({ x: 24, y: 41, w: 176, h: 42 }), "where a thing stands when nothing says so is the front page's");
check(J(F.forms("month").map((f) => f[0])) === J(["columns", "line", "area"]) && F.forms("coe").length === 12 && F.forms("coe")[0][1] === "Columns", "the forms a file draws: by month those that follow the months, else twelve, in the app's words");
const S = F.steps([{ id: "a", mark: "1", name: "Costs", c: "#B4432E" }, { id: "b", mark: "2" }], { a: ["", "lit", "dim", "faint"], b: ["", "hide", "lit", "zz"] });
check(S && S.chips[0].c === "#b4432e" && F.lit(S, "a", 0) === "on" && F.lit(S, "a", 2) === "dim" && F.lit(S, "b", 1) === "hide" && F.lit(S, null, 2) === "on" && F.lit(S, "zz", 2) === "on" && F.steps([], {}) === null,
  "a dashboard's strip carried as values: what each tile does in each step, as the app's rule said it; no step chosen, every tile shows", J(S));
// step DF1 (observation 349): a step keeps all four ways, and the strip goes as the canvas's own thing with each tile's place in it
check(F.lit(S, "a", 1) === "lit" && F.lit(S, "a", 3) === "faint" && F.lit(S, "b", 2) === "lit" && F.lit(S, "b", 3) === "on" && S.thing === undefined && S.of === undefined,
  "a step keeps \"lit\" (its own tiles, outlined) and \"faint\" (a step already past) beside \"dim\" and \"hide\"; a way the rule does not know is none", J(S.ways));
{
  const thing = { id: "steps", k: "steps", tile: 1, steps: [{ id: "a", name: "Costs" }, { id: "b" }], out: "trail", play: 1, s: 3 }, of = [null, { shows: ["a"], se: { in: "fade" } }, { shows: ["b"] }, "x"];
  const T = F.steps([{ id: "a", mark: "1" }, { id: "b", mark: "2" }], {}, thing, of);
  thing.steps[0].name = "changed"; of[1].shows.push("b");
  check(T.thing.steps[0].name === "Costs" && T.thing.out === "trail" && T.thing.play === 1 && J(T.of) === J([null, { shows: ["a"], se: { in: "fade" } }, { shows: ["b"] }, null]) && F.steps([{ id: "a" }], {}, "no", "no").thing === undefined,
    "the strip as the thing the canvas's one drawer and player take, and each tile's place in it: copies of values, what came in left as it was", J(T));
}
// step DF1 (observation 350): the icons of a dashboard file's bar, in the owner's order, each the app's own drawing
{
  const B = F.bar(), ids = B.map((b) => b.id);
  check(J(ids) === J(["present", "eyes", "full", "play", "time"]) && !("read" in F.ICON) && !("lines" in F) && B.every((b) => b.name && b.tip) && B.filter((b) => b.id !== "eyes").every((b) => Array.isArray(b.icon) && b.icon.length && b.icon.every((d) => /^M[\d\s.a-zA-Z-]+$/.test(d))) && B[1].icon === null
    && J(F.bar({ story: false, present: false }).map((b) => b.id)) === J(["eyes", "full", "play", "time"]) && J(F.ICON.play) === J(["M6.75 5.5v13l10.5-6.5z"]),
    "a dashboard file's bar: Present, Everything on this dashboard, Full screen, Play this dashboard, Time, in that order, each icon path data (the eye list's drawn from the cards' own); one that cannot be offered is left out", J(ids));
  B[0].icon.push("x"); check(F.ICON.present.length === 3, "the icons handed are copies");
}
// plan step U15c (observation 132): the band as a small canvas of one's own objects: values in, values out, nothing changed in place
{
  const K = F.kit, Fr = { w: 1200, h: 124 }, frozen = (v) => J(v);
  // an older band read into ordinary objects with nothing lost (its logo, name and mark; its own logo and an icon; its places)
  const old = K.read({}, given), mine = K.read({ logo: { name: "a.png", src: "data:image/png;base64,BBBB" }, icon: { ic: "rocket" }, text: "Our numbers" }, given);
  const laid = K.read({ lay: { w0: 1000, logo: { x: 20, y: 40, w: 200, h: 50 }, text: { x: 300, y: 50, w: 500, s: 30 } }, h: 200 }, given), gone = K.read({ logo: "none", art: "none" }, given);
  check(J(old.objs.map((o) => [o.id, o.k, o.r, o.from || ""])) === J([["logo", "pic", "logo", "logo"], ["name", "text", "name", ""], ["art", "pic", "art", "mark"]]) && old.w0 === 1200 && old.h === 124
    && mine.objs[0].src === "data:image/png;base64,BBBB" && mine.objs[1].x === "Our numbers" && mine.objs[2].k === "icon" && mine.objs[2].ic.ic === "rocket"
    && J(laid.objs[0]) === J({ id: "logo", k: "pic", l: 2, t: 20, w: 20, h: 25, r: "logo", from: "logo" }) && laid.objs[1].l === 30 && laid.objs[1].s === 3 && laid.w0 === 1000 && J(gone.objs.map((o) => o.id)) === J(["name"]),
    "an older band is read as ordinary objects (the logo, the name, the mark or picture or icon) at its places, nothing lost; what was taken away stays away", J([old, laid.objs[0]]));
  // the record's objects of an older band cleaned; and what a file drew of them: the given pictures resolved, the name the dashboard's
  const L = old.objs.concat([{ id: "o4", k: "text", x: "Hello", l: 40, t: 10, w: 20, h: 30, s: 1.667, wt: 400 }, { id: "o5", k: "text", x: "", l: 42, t: 20, w: 20, h: 30, s: 1.667, wt: 400 }, { id: "o6", k: "pic", src: "data:image/png;base64,CC", l: 44, t: 30, w: 6, h: 60 }, { id: "o7", k: "icon", ic: { ic: "star", iw: 1.5 }, l: 46, t: 40, w: 5, h: 50 }, { id: "o8", k: "line", l: 48, t: 50, w: 20, h: 9.6, th: 0.15 }]);
  const cl = K.clean([{ k: "text", x: "a\u0001b", l: -5, t: 200, w: 0, h: 50, s: 0 }, { k: "pic", from: "nowhere" }, { k: "line", d: "v", th: 9 }, { k: "icon", ic: { ic: "x" } }].concat(Array(40).fill({ k: "line" })), (v) => v && v.ic === "x" ? { ic: "x" } : null);
  const v = F.band({ objs: L, w0: 1200, h: 150 }, given, { kind: "html", name: "Chargeback" }), vh = F.band({ objs: L, w0: 1200 }, given, { kind: "home" });
  check(cl.length === K.MAX && cl[0].x === "a b" && cl[0].l === 0 && cl[0].t === 100 && cl[0].w === 0.5 && cl[0].s === 0.4 && cl[1].k === "line" && cl[1].d === "v" && cl[1].th === 2 && cl[2].ic.ic === "x"
    && v.objs.length === 8 && v.w0 === 1200 && v.h === 150 && v.named && v.objs[0].src === given.logo && v.objs[1].x === "Chargeback" && v.objs[2].mark && v.objs[3].x === "Hello" && vh.objs[1].x === "Madav Studio"
    && F.band({ objs: L.filter((o) => o.r !== "name"), w0: 1200 }, given, { kind: "html", name: "X" }).named === false && F.band({ objs: L, w0: 1200 }, { product: "P" }, { kind: "html", name: "X" }).objs.length === 6,
    "an older band's objects cleaned (at most " + K.MAX + "); a file draws them in their order: the given logo and mark resolved (none where none is given), the name says the dashboard's name, a band without its name says so", J([cl.slice(0, 3), v.objs.map((o) => o.id)]));
  check(!["add", "remove", "dup", "move", "size", "resize", "put", "order", "row", "set", "tall"].some((k) => k in K) && !("place" in F), "the band's own editing is gone from the rules: a thing of the band is made, moved, sized and dressed by the slide's editing screen (observation 458)", Object.keys(K).join());
}
// observation 458 (chosen "Band on the slide engine"): a band kept before carried into the canvas's own things, once, nothing lost
{
  const G2 = Object.assign({}, given, { face: "Fraunces", art: "data:image/png;base64,BB" }), near = (a, b, e) => Math.abs(a - b) <= (e || 0.011), by = (c, id) => c.objs.filter((q) => q.id === id)[0];
  // a band never arranged: its logo, its name, its mark, where the front page puts them
  const c0 = F.carry({}, G2), n0 = by(c0, c0.roles.name);
  check(c0.v === 2 && c0.w0 === 1200 && c0.objs.length === 3 && J(c0.objs.map((q) => q.k)) === J(["logo", "text", "logo"]) && by(c0, c0.roles.logo).lg === 0 && by(c0, c0.roles.art).lg === 1 && n0.paras[0].t === "Madav Studio"
    && !("font" in n0.f) && n0.f.pt === 21 && n0.f.fw === 500 && n0.f.pad === 0 && near(n0.x * 96, 232, 1) && !("h" in c0) && !("colour" in c0) && c0.objs.every((q) => /^o[0-9a-z]{7}$/.test(q.id)),
    "a band never arranged becomes three things: the company's logo and the house's mark as logo boxes (named, never copied), the name a text at its size with no font of its own (step TH-B, observation 464: it wears the band's Title font), each where it stood; their roles are named", J(c0));
  // a band with its own objects: every one carried at its place and size, with its look
  const oldR = { w0: 1000, h: 200, colour: "#336699", g: { k: "rad", a: 0, s: [{ p: 0, c: "#012333" }, { p: 100, c: "#0586c4", a: 20 }] }, objs: [
    { id: "logo", k: "pic", r: "logo", src: "data:image/svg+xml;base64,PHN2Zz4=", name: "mine.svg", l: 2, t: 20, w: 20, h: 25 },
    { id: "name", k: "text", r: "name", x: "Our numbers", l: 30, t: 25, w: 50, h: 20, s: 3, wt: 600, al: "c", c: "#ffcc00" },
    { id: "o3", k: "text", x: "A second line", l: 30, t: 60, w: 40, h: 12, s: 1.6, wt: 400 },
    { id: "o4", k: "pic", src: "data:image/png;base64,CC", name: "p.png", l: 85, t: 10, w: 10, h: 50 },
    { id: "o5", k: "icon", ic: { ic: "rocket", iw: 2, motion: "animated", play: "hover", c: "#00ff00" }, l: 70, t: 10, w: 6, h: 30 },
    { id: "o6", k: "line", l: 10, t: 90, w: 30, h: 6, th: 0.3, c: "#ff0000" }, { id: "o7", k: "line", d: "v", l: 50, t: 5, w: 1.2, h: 60, th: 0.2 }] };
  const was = J(oldR), c1 = F.carry(oldR, G2), q = c1.objs, tx = q[1], ln = q[5], lv = q[6];
  check(J(oldR) === was && c1.v === 2 && c1.w0 === 1000 && c1.h === 200 && c1.colour === "#336699" && J(c1.g) === J(oldR.g) && q.length === 7 && J(q.map((x) => x.k)) === J(["pic", "text", "text", "pic", "icon", "shape", "shape"])
    && q[0].src === oldR.objs[0].src && q[0].alt === "mine.svg" && c1.roles.logo === q[0].id && c1.roles.name === tx.id && !c1.roles.art
    && tx.paras[0].t === "Our numbers" && near(tx.f.pt, 30 * 0.75) && tx.f.fw === 600 && tx.f.al === "center" && tx.f.c === "#FFCC00" && near(tx.x, 300 / 96) && near(tx.y, 50 / 96) && near(tx.w, 500 / 96) && near(tx.h, 40 / 96)
    && q[2].paras[0].t === "A second line" && q[2].f.fw === 400 && !q[2].f.c && q[3].src === "data:image/png;base64,CC" && q[3].fit === "fit"
    && q[4].ic === "rocket" && q[4].iw === 2 && q[4].motion === "animated" && q[4].play === "hover" && q[4].f.c === "#00FF00"
    && ln.p === "line" && ln.h === 0 && near(ln.y, (180 + 6) / 96) && near(ln.w, 300 / 96) && ln.f.ln === "#FF0000" && near(ln.f.lw, 3 * 0.75) && lv.w === 0 && near(lv.x, (500 + 6) / 96) && near(lv.h, 120 / 96) && !lv.f.ln,
    "a band of its own objects carried whole: a text its words, size, weight, alignment and colour; a picture its file (an SVG stays an SVG); an icon its icon, weight, motion and colour; a line across or down at its thickness and colour; the places and sizes in inches; the ground, the gradient and the height as they were; the record given left as it was", J(c1));
  // a band laid out by its places (step N10): the three things at those places; one taken away stays away; its own picture and icon
  const c2 = F.carry({ lay: { w0: 1000, logo: { x: 20, y: 40, w: 200, h: 50 }, text: { x: 300, y: 50, w: 500, s: 30 } }, h: 200, text: "Typed", art: "none" }, G2), c3 = F.carry({ logo: "none", icon: { ic: "rocket", iw: 1.5 } }, G2);
  check(c2.objs.length === 2 && near(c2.objs[0].x, 20 / 96) && near(c2.objs[0].w, 200 / 96) && c2.objs[1].paras[0].t === "Typed" && near(c2.objs[1].f.pt, 22.5) && c2.h === 200 && J(c3.objs.map((x) => x.k)) === J(["text", "icon"]) && c3.roles.art === c3.objs[1].id && !c3.roles.logo,
    "a band laid out by its places keeps them; a logo or a picture taken away stays away; an icon in the picture's place is an icon", J([c2, c3]));
  // carried once: a record that says v 2 comes back as it is; the switch and the measured places
  const off = F.carry({ off: true }, G2), at = F.carry({}, G2, { w0: 900, logo: { x: 10, y: 30, w: 150, h: 40 }, text: { x: 200, y: 40, w: 300, s: 24 }, art: { x: 780, y: 12, w: 100, h: 100 } });
  check(F.carry(c1, G2) === c1 && off.off === true && at.w0 === 900 && near(at.objs[0].x, 10 / 96) && near(at.objs[1].f.pt, 18) && near(at.objs[2].x, 780 / 96), "a record already carried is not carried again; the switch is kept; a band measured as it stands is carried at those places", J(at));
  // what the band shows from its things: the compact row's logo, name and picture; a file's name; what a file draws
  const hm = F.band(c1, G2, { kind: "home" }), fl = F.band(c1, G2, { kind: "html", name: "Chargeback", hex: (c) => c === "brand" ? "#112233" : "" }), d0 = F.band(c0, G2, { kind: "html", name: "X" }), fo = F.band(oldR, G2, { kind: "html", name: "Chargeback" });
  const same = (a, b) => ["l", "t", "w", "h"].every((k) => near(a[k], b[k], 0.5));      // within a hundredth of an inch, half a pixel
  check(hm.text === "Our numbers" && hm.own && hm.logo.src === oldR.objs[0].src && hm.art === null && hm.bg && hm.h === 200 && F.band(c0, G2, { kind: "home" }).art.pic === G2.art && F.band(c0, given, { kind: "home" }).art.mark === true && F.band(c3, G2, { kind: "home" }).art.icon.ic === "rocket" && F.band(c3, G2, { kind: "home" }).logo === null
    && fl.objs.length === 7 && fl.w0 === 1000 && fl.named && fl.objs[1].x === "Chargeback" && fl.objs[1].r === "name" && fl.objs[1].c === "#ffcc00" && fl.objs[1].al === "c" && fl.objs[1].wt === 600 && near(fl.objs[1].s, 3, 0.01) && fl.objs[2].x === "A second line"
    && fl.objs.every((o, i) => o.k === fo.objs[i].k && (o.k === "line" || same(o, fo.objs[i]))) && near(fl.objs[5].th, 0.3, 0.01) && fl.objs[5].c === "#ff0000" && fl.objs[6].d === "v" && fl.objs[4].ic.ic === "rocket" && fl.objs[4].ic.c === "#00ff00"
    && d0.objs[0].given === "logo" && d0.objs[0].src === given.logo && d0.objs[2].mark && d0.objs[2].src === G2.art && F.band(Object.assign({}, c1, { off: true }), G2, { kind: "html", name: "X" }) === null,
    "a band of things shows what it showed: on a phone its logo, its name and its picture by their roles; in a file each thing at the place and size the older form drew it, the name the dashboard's, the given logo and mark resolved; none with the band off", J([hm.text, fl.objs]));
  // what the editing screen adds is said to a file as plain values
  const rich = F.band({ v: 2, w0: 1200, objs: [{ id: "o0000000", k: "text", x: 1, y: 0.2, w: 3, h: 0.5, paras: [{ t: "One" }, { t: "Two" }], f: { pt: 18, i: 1, u: 1, font: "Poppins", fill: "brand", ln: "#FF0000", lw: 2, ld: "dash", r: 8, c: "white" }, rot: 10 },
    { id: "o0000001", k: "shape", p: "line", x: 1, y: 1, w: 2, h: 0.5, fh: 1, f: { ln: "#00FF00", lw: 3 } }, { id: "o0000002", k: "pic", x: 5, y: 0.1, w: 1, h: 1, hide: 1, src: "data:image/png;base64,CC" }, { id: "o0000003", k: "table", x: 0, y: 0, w: 2, h: 1 }] }, G2, { kind: "html", name: "X", hex: (c) => ({ brand: "#112233", white: "#ffffff" })[c] || "" }).objs;
  check(rich.length === 2 && rich[0].x === "One\nTwo" && rich[0].it === 1 && rich[0].u === 1 && rich[0].ff === "Poppins" && rich[0].bg === "#112233" && rich[0].c === "#ffffff" && rich[0].bd.c === "#ff0000" && rich[0].bd.d === "dash" && rich[0].rot === 10 && rich[0].rd > 0
    && rich[1].k === "line" && J(rich[1].to) === J([1, 0]) && rich[1].c === "#00ff00",
    "a text's italic, underline, family, fill, border, corner and turn, and a line that slants, are said to a file as plain values (a colour of the theme by the app's own word for it); a hidden thing and a kind a band does not hold are left out", J(rich));
  // in a row across the band
  const row = F.inRow(c1.objs, { w: 1000 / 96, h: 200 / 96 }), xs = row.slice().sort((a, b) => a.x - b.x);
  check(J(c1.objs) === J(F.carry(oldR, G2).objs) && xs.every((x, i) => i === 0 || x.x >= xs[i - 1].x + xs[i - 1].w - 0.011) && xs[0].x >= 0.24 && xs[xs.length - 1].x + xs[xs.length - 1].w <= 1000 / 96 + 0.02 && row.every((x) => x.y >= 0) && row.length === 7,
    "the things laid in a row across the band, none over another, all inside it; the list given is left as it was", J(xs.map((x) => [x.x, x.w])));
}
// an animated logo made as a web page (observation 353): the drawing and its CSS animation kept as one SVG picture, every script,
// event attribute, outside address and embedded page removed; a page with only a picture gives that picture; nothing usable says why
{
  const page = '<html><head><style>@import url(https://x.test/a.css);.a{animation:spin 2s infinite}@keyframes spin{to{transform:rotate(1turn)}}.b{background:url(https://x.test/p.png)}</style>'
    + '<script>alert(1)</script></head><body onload="x()"><iframe src="https://x.test"></iframe><svg viewBox="0 0 40 20" class="logo"><style>.c{fill:red}</style>'
    + '<rect class="a" width="10" height="10" onclick="steal()"/><image href="https://x.test/t.png"/><image href="data:image/png;base64,AAAA"/><use href="#r"/><a href="javascript:x()"><text>M</text></a></svg>'
    + '<script>more()</script></body></html>';
  const r = F.htmlLogo(page), v = r.svg || "";
  check(/^<svg /.test(v) && /xmlns="http:\/\/www\.w3\.org\/2000\/svg"/.test(v) && /width="40" height="20"/.test(v) && /@keyframes spin/.test(v) && /\.c\{fill:red\}/.test(v) && /class="a"/.test(v),
    "an HTML logo becomes one SVG picture: its own size from its viewBox, the page's and the drawing's styles with the animation kept", v.slice(0, 160));
  check(!/<script|onclick|onload|<iframe|https:|javascript:|@import/i.test(v) && /data:image\/png;base64,AAAA/.test(v) && /href="#r"/.test(v),
    "nothing of it can run or reach out: no script, event attribute, embedded page, outside address, import or link to a script; its own embedded pictures and inner links kept", v);
  const one = F.htmlLogo('<html><body><img src="data:image/gif;base64,R0lGOD"></body></html>'), none = F.htmlLogo("<html><body><p>Hi</p></body></html>");
  check(one.src === "data:image/gif;base64,R0lGOD" && !one.svg && typeof none.why === "string" && !none.svg && !none.src, "a page with only a picture gives that picture (a GIF animates too); a page with neither says why", J([one, none]));
}
// the logo's one rule on what a logo may try (step TH-E, observation 468): the same corpus is run against the store's copy in
// tools/check-store.mjs. Nothing of a script, an event attribute or an outside address is left, whatever way it is spelt; the
// answer read again gives itself; what moves is kept
{
  const { LOGOS, badIn } = await import("./logo-corpus.mjs");
  const bad = LOGOS.map((t, i) => [i, F.htmlLogo(t)]).filter(([, r]) => r.why || badIn(r.svg || r.src));
  check(LOGOS.length > 30 && !bad.length, "a script, an event attribute and an outside address are gone from every logo of the corpus (" + LOGOS.length + "), its drawing left", J(bad.slice(0, 2)).slice(0, 900));
  const again = LOGOS.map((t) => F.htmlLogo(t).svg).filter((v) => v && F.htmlLogo(v).svg !== v);
  check(!again.length, "the answer read again gives itself", again.slice(0, 1).map((v) => v + "\n" + F.htmlLogo(v).svg).join("").slice(0, 900));
  const url = (t) => "data:image/svg+xml;base64," + Buffer.from(t).toString("base64"), o = F.logoSrc(url(LOGOS[0]));
  check(/^data:image\/svg/.test(o) && !badIn(o) && F.logoSrc(o) === o && F.logoSrc("data:image/apng;base64,AAAA") === "data:image/png;base64,AAAA" && F.logoSrc("data:text/html;base64,AAAA") === "" && F.logoSrc("https://x.test/a.png") === "" && F.logoSrc("javascript:alert(1)") === "",
    "a logo kept as an address is read by the same rule: a drawing written again, a picture as it is, an address elsewhere none", o.slice(0, 200));
  const mv = F.htmlLogo('<svg viewBox="0 0 10 10"><style>@keyframes a{to{opacity:1}} .x{animation:a 1s forwards;fill:url(#g)}</style><linearGradient id="g"/><rect class="x" width="5" height="5"><animate attributeName="x" from="0" to="5" dur="1s" repeatCount="indefinite"/></rect></svg>').svg;
  check(/@keyframes a\{to\{opacity:1\}\}/.test(mv) && /fill:url\(#g\)/.test(mv) && /<animate attributeName="x" from="0" to="5" dur="1s" repeatCount="indefinite"\/>/.test(mv) && /<linearGradient id="g"\/>/.test(mv), "a logo's CSS animation, its SVG animation and its own parts by their names stay", mv);
  const rec = F.keptRules["@files"]({ logos: [{ name: "a", src: url(LOGOS[0]) }], logo: { src: url(LOGOS[1]) }, hero: { objs: [{ k: "logo", src: url(LOGOS[2]) }] } });
  check([rec.logos[0].src, rec.logo.src, rec.hero.objs[0].src].every((s) => /^data:image\/svg/.test(s) && !badIn(s)), "a theme's files in a document from someone else (a backup, a drive's copy): its logos and its band's read by the rule before they are kept", J(rec).slice(0, 300));
}
// the foot of a downloaded page (step TH-F, observation 473): the settings' words with those a theme sets over them, by one rule, the twin
// of `foot` in engine/company.py (tests/test_filefoot.py runs both on the same values); what is empty is left out, an address only https
// (a link also mailto), at most six links each a plain shape, none in a presentation file; no logo and no word about the app
{
  const V = { about: " Made <b>here</b> ", web: "https://example.test/", rights: "Example",
    links: [{ name: "Net", url: "https://a.test", shape: "people" }, { name: "Mail", url: "mailto:a@b.test", shape: "mail" }, { name: "Bad", url: "javascript:alert(1)" }, { name: "Odd", url: "https://c.test", shape: "brand" }, { name: "", url: "https://d.test" }] };
  const f = F.foot(V, { year: 2026, date: "18 December 2026", kind: "html" });
  check(f.about === "Made b here /b" && f.web === "https://example.test/" && f.rights === "Copyright 2026 Example" && f.date === "18 December 2026" && J(Object.keys(f).sort()) === J(["about", "date", "links", "rights", "web", "webIcon"])
    && J(f.links.map((l) => [l.name, l.shape])) === J([["Net", "people"], ["Mail", "mail"], ["Odd", "link"]]) && f.links.every((l) => Array.isArray(l.icon) && l.icon.length) && f.webIcon.length,
    "the foot's values: words without markup, the website, the copyright with the file's year, links each a name, an address and a plain shape; a script's address and an unnamed link left out; nothing else", J(f));
  const e = F.foot({}, { year: 2026, date: "1 May 2026", kind: "pdf" });
  check(e.about === "" && e.web === "" && e.rights === "" && !e.links.length && e.date === "1 May 2026" && F.foot(V, { kind: "deck" }) === null && F.foot({ web: "http://x.test", links: Array.from({ length: 9 }, (_, i) => ({ name: "L" + i, url: "https://x.test/" + i })) }, {}).links.length === 6
    && F.foot({ web: "http://x.test" }, {}).web === "" && Object.keys(F.FOOT_SHAPES).join() === "globe,people,play,chat,camera,mail,link",
    "nothing given: only the day; no foot in a presentation file; at most six links; an address that is not https is left out");
  const t = F.foot(V, { set: { band: 1, about: "", rights: "Clay Ltd", links: [] }, year: 2027, date: "2 January 2027", kind: "html" }), o = F.footOf({ rights: "Example" }, null);
  check(t.about === "" && t.rights === "Copyright 2027 Clay Ltd" && !t.links.length && t.web === "https://example.test/" && J(o) === J({ about: "", web: "", rights: "Example", links: [] }),
    "a theme's own words stand over the settings', a word it emptied is empty, one it does not say stays the settings'", J([t, o]));
  check(J(F.footSet({ about: " a ", x: 1 })) === J({ about: "a" }) && J(F.footSet({ links: [] })) === J({ links: [] }) && J(F.footSet({ web: "http://x.test", links: 3 })) === J({ web: "" }) && J(F.footSet(null)) === "{}" && J(F.footSet([1])) === "{}", "only what was set is kept: a key present is set, also when empty");
}
// step DT2 (observation 430): one `given` for a front page's block, the ground of the theme a band follows, the mark "Set its own" carried
{
  const D = { logo: "data:image/png;base64,TTTT", band: { logo: "data:image/png;base64,BBBB", art: "data:image/png;base64,AAAA" }, mark: "<svg/>", wear: { deep: "#240806", brand: "#B3261E", face: "Lora" } };
  const gv = F.given(D, { product: "P", face: "House" }), g0 = F.given({ band: D.band }, { product: "P", face: "House" });
  check(gv.logo === D.logo && !("logoAsIs" in gv) && gv.art === D.band.art && gv.mark && gv.product === "P" && gv.face === "Lora" && gv.deep === "#240806" && gv.brand === "#b3261e" && g0.logo === D.band.logo && g0.face === "House" && !("deep" in g0) && J(F.given(null)) === J(F.given({})),
    "what the house gives a band, read from a front page's block: the default theme's logo before the build's own, the house's picture and mark, and what the band wears of the theme it follows", J([gv, g0]));
  const fb = F.band({}, gv, { kind: "html", name: "X" }), ob = F.band({ colour: "#1D4E5F" }, gv, { kind: "html", name: "X" }), nb = F.band({}, g0, { kind: "html", name: "X" }), tb = F.band({ v: 2, w0: 1200, objs: [] }, gv, { kind: "pdf", name: "X" });
  check(fb.bg === "#240806" && fb.ink === "#ffffff" && !fb.lite && ob.bg === "#1d4e5f" && nb.bg === "" && tb.bg === "#240806",
    "a band with no ground of its own stands, in a file too, on the ground of the theme it follows; its own ground comes first; following nothing, the house's", J([fb.bg, ob.bg, nb.bg, tb.bg]));
  const c = F.carry({ text: "T", own: 1, colour: "#1d4e5f" }, given), c0 = F.carry({ text: "T" }, given);
  check(c.v === 2 && c.own === 1 && c.colour === "#1d4e5f" && !("own" in c0), "the carry-over keeps the mark Set its own with the ground, the height and the switch", J([c.own, c0.own]));
}
// step DT4 (observation 430): a theme's section Downloaded file, and the band of a theme that waits read as any band is
{
  const K = F.fileKeep;
  check(K(null) === null && K([]) === null && K("x") === null && J(K({})) === J({ band: 1, name: 1, foot: 1 }) && J(K({ band: 0, name: 0, foot: 0, x: 1 })) === J({ band: 0, name: 0, foot: 0 }) && J(K({ band: "0", foot: false })) === J({ band: 1, name: 1, foot: 1 }),
    "what a file shows by its theme: the band, the name in it and the foot, each 1 or 0 and nothing else; none kept: it follows", J(K({ band: 0 })));
  const w = { band: 1, name: 1, foot: 1, about: " A <i>line</i> ", web: "http://x.test", rights: "", links: [{ name: "N", url: "https://n.test", shape: "zz" }, { name: "", url: "https://n.test" }], mark: "data:image/png;base64,AAAA" };
  check(J(K(w)) === J({ band: 1, name: 1, foot: 1, about: "A i line /i", web: "", rights: "", links: [{ name: "N", url: "https://n.test", shape: "link" }] }), "and of the foot's words those the theme sets (step TH-F), cleaned, never a mark", J(K(w)));
  const b = F.band({ v: 2, w0: 1200, own: 1, colour: "#5B1A6B", roles: { name: "oname001" }, objs: [{ id: "oname001", k: "text", x: 0, y: 0, w: 4, h: 1, f: {}, paras: [{ t: "Clay" }] }, { id: "omore001", k: "text", x: 5, y: 0, w: 4, h: 1, f: {}, paras: [{ t: "By Clay" }] }] }, F.given({}, { product: "P" }), { kind: "html", name: "Stock" });
  check(b.bg === "#5b1a6b" && J(b.objs.map((o) => [o.r || "", o.x])) === J([["name", "Stock"], ["", "By Clay"]]), "a theme's own band in a file: the dashboard's name stands in the place of its name, marked so that a file may say it below the band", J(b.objs));
}
// step TH-B (observation 464): the band's two fonts. Its own (the section Hero's rows) before Basics', "" the house's; its name wears
// the Title font, every other word the Reading font; a font chosen on a word stays
{
  const D = { wear: { deep: "#240806", brand: "#B3261E", face: "Lora", read: "Karla" } }, gv = F.given(D, { product: "P", face: "House" }), g0 = F.given({}, { product: "P", face: "House" });
  check(gv.heading === "Lora" && gv.body === "Karla" && gv.face === "Lora" && !("heading" in g0) && !("body" in g0) && g0.face === "House",
    "what a band is given of the theme it follows: Basics' Title font and Reading font; following nothing, neither", J([gv, g0]));
  check(J(F.fonts({}, gv)) === J({ heading: "Lora", body: "Karla" }) && J(F.fonts({ fonts: { heading: "Georgia" } }, gv)) === J({ heading: "Georgia", body: "Karla" }) && J(F.fonts({ fonts: { body: "Verdana" } }, g0)) === J({ heading: "", body: "Verdana" }) && J(F.fonts(null, null)) === J({ heading: "", body: "" }),
    "the band's two fonts: its own before Basics', the house's (none said) where neither says one", J(F.fonts({ fonts: { heading: "Georgia" } }, gv)));
  const rec = { v: 2, w0: 1200, roles: { name: "oname001" }, objs: [{ id: "oname001", k: "text", x: 0, y: 0, w: 4, h: 1, paras: [{ t: "Clay" }] }, { id: "omore001", k: "text", x: 5, y: 0, w: 4, h: 1, f: { pt: 12 }, paras: [{ t: "By Clay" }] },
    { id: "ohand001", k: "text", x: 5, y: 1, w: 4, h: 1, f: { font: "Poppins" }, paras: [{ t: "Set" }] }, { id: "oline001", k: "shape", p: "line", x: 0, y: 1, w: 4, h: 0 }] };
  const was = J(rec), fa = F.faced(rec, gv), fh = F.faced(rec, g0), fo = F.faced(Object.assign({}, rec, { fonts: { heading: "Georgia", body: "Verdana" } }), gv);
  check(J(fa.map((q) => (q.f || {}).font || "")) === J(["Lora", "Karla", "Poppins", ""]) && fa[1].f.pt === 12 && J(fh.map((q) => (q.f || {}).font || "")) === J(["House", "", "Poppins", ""]) && fh[1] === rec.objs[1]
    && J(fo.map((q) => (q.f || {}).font || "")) === J(["Georgia", "Verdana", "Poppins", ""]) && J(rec) === was && J(F.faced(null, null)) === "[]",
    "a band's things for the renderer: its name in the Title font (following nothing, the house's title face), every other word in the Reading font, a font chosen on a word kept; the section's own two before Basics'; nothing handed in is changed", J([fa, fh]));
  const ff = (r, g) => F.band(r, g, { kind: "html", name: "X" }).objs.map((o) => o.ff || "");
  check(J(ff(rec, gv)) === J(["Lora", "Karla", "Poppins", ""]) && J(ff(rec, F.given({}, { product: "P" }))) === J(["", "", "Poppins", ""]) && J(ff(Object.assign({}, rec, { fonts: { heading: "Georgia" } }), gv)) === J(["Georgia", "Karla", "Poppins", ""]),
    "in a file a word says the family it wears: its own, else the band's Title font (its name) or Reading font; none where the house's stand", J(ff(rec, gv)));
  const named = Object.assign({}, rec, { objs: rec.objs.map((q) => q.id === "oname001" ? Object.assign({}, q, { f: { font: "Bitter" } }) : q) });
  check(F.band({}, gv, { kind: "home" }).face === "Lora" && F.band({}, g0, { kind: "home" }).face === "" && F.band(rec, gv, { kind: "home" }).face === "Lora" && F.band(Object.assign({}, rec, { fonts: { heading: "Georgia" } }), gv, { kind: "home" }).face === "Georgia" && F.band(named, gv, { kind: "home" }).face === "Bitter",
    "the family the name wears in a row (a band never arranged, a phone's compact row): a font chosen on the name, else the band's own Title font, else Basics'; none: the house's", F.band(named, gv, { kind: "home" }).face);
  const oc = F.carry({ w0: 1000, objs: [{ id: "name", k: "text", r: "name", x: "Our numbers", l: 30, t: 25, w: 50, h: 20, s: 3 }, { id: "o3", k: "text", x: "A second line", l: 30, t: 60, w: 40, h: 12, s: 1.6 }] }, gv);
  check(!("font" in oc.objs[0].f) && oc.objs[1].f.font === "Lora" && oc.roles.name === oc.objs[0].id, "a band carried over: its name is given no font (it follows the band's Title font), its other words stay in the face they were written in", J(oc.objs.map((q) => q.f)));
}
console.log(bad ? bad + " failed" : "all passed");
process.exit(bad ? 1 : 0);
