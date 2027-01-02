// The camera, scenes and things that travel (plan steps FX1 and F1, CT8 and LO2's Scenes): node tools/check-frd.mjs
// templates/camera.js (PORTAL.camera), templates/scenes.js (PORTAL.scenes) and templates/travel.js (PORTAL.travel) are pure. Read here with
// the motion engine and the canvas, they must: keep a step's view as values and hold it inside the slide, follow a step's things, write the
// drawing's move, see a slide as a view sees it (a file's slide a stop) and tour a dashboard's board; keep where the controllers stand as
// named scenes on a controller (cleaned by the controller's one cleaner), take, add, rename and hold them, and say the value on the way; say
// a thing's identity (its data whatever its form, its picture, its name, its words, its id) and pair the things of two slides one to one.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8"), J = JSON.stringify;
const parts = (dir) => read(path.join(dir, "parts.txt")).split("\n").map((l) => l.trim()).filter((l) => l && !l.startsWith("#")).map((n) => read(path.join(dir, n))).join("\n");
const G = { PORTAL: {} }; G.window = G; G.self = G; G.globalThis = G;
for (const f of ["templates/motion.js", "templates/camera.js", "templates/scenes.js", "templates/travel.js"]) new Function("window", "globalThis", read(f))(G, G);
new Function("PORTAL", "window", "self", read("templates/canvas-model-rounding.js") + read("templates/cells-table-rules.js") + read("templates/cells-app-alone.js") + parts("templates/canvas"))(G.PORTAL, G, G);
const P = G.PORTAL, CAM = P.camera, SC = P.scenes, TV = P.travel, C = P.canvas, M = P.motion, S = { w: 10, h: 5.625 };

// ---- the camera
check(CAM.clean({ f: 1 }).f === 1 && J(CAM.clean({ x: 3, y: 2, z: 20 })) === J({ x: 3, y: 2, z: 8 }) && CAM.clean({ x: 1 }) === undefined && CAM.clean("f") === undefined, "a step's view is cleaned: its things, or a middle and a zoom held to eight; anything else is none");
const whole = CAM.view(null, [], S), v1 = CAM.view({ x: 9.9, y: 5.5, z: 2 }, [], S), v2 = CAM.view({ f: 1 }, [{ x: 1, y: 1, w: 2, h: 1 }], S), v3 = CAM.view({ f: 1 }, [], S);
check(whole.z === 1 && whole.x === 5 && v1.z === 2 && v1.x === 7.5 && Math.abs(v1.y - 4.22) < 0.01 && v2.z > 1.5 && v2.x >= S.w / (2 * v2.z) - 0.01 && CAM.same(v3, whole), "no view is the whole; a view is held inside the slide; its things are followed with room; nothing to follow is the whole", J([whole, v1, v2, v3]));
const t1 = CAM.css(v1, S, 100);
check(t1.s === 2 && t1.tx === (5 - 7.5 * 2) * 100 && Math.abs(t1.ty - (2.8125 - v1.y * 2) * 100) < 0.01 && CAM.css(whole, S, 100).tx === 0, "the drawing's move puts the view's middle at the slide's middle", J(t1));
const mid = CAM.mix(whole, v1, 0.5), fr = CAM.frame([{ id: "oaaaaaa1", k: "shape", x: 7, y: 4, w: 1, h: 0.5, f: { pt: 10 } }], v1, S, C.scaleObj)[0];
check(mid.z === 1.5 && fr.w === 2 && fr.h === 1 && fr.x === 4 && fr.f.pt === 20 && CAM.frame([{ id: "a", x: 1, y: 1, w: 1, h: 1 }], whole, S).length === 1, "between two views; a file's slide: a thing enlarged about the view's middle, its words in proportion (the canvas's own scaling)", J([mid, fr]));
const tr = CAM.tour([{ x: 100, y: 900, w: 400, h: 300 }], { x: 0, y: 0, w: 1400, h: 800 });
check(tr && tr.s > 1 && tr.s <= CAM.TOUR && Math.abs(tr.tx + 300 * tr.s - 700) <= 1 && Math.abs(tr.ty + 1050 * tr.s - 400) <= 1 && CAM.tour([], { x: 0, y: 0, w: 10, h: 10 }) === null, "a dashboard's tour: the step's tiles fill what the window shows of the board", J(tr));
const strip = C.obj({ k: "steps", x: 0, y: 0, w: 6, h: 0.4, steps: [{ id: "s1", cm: { f: 1 } }, { id: "s2", cm: { x: 2, y: 2, z: 3 } }, { id: "s3", cm: { z: 2 } }] }, "slide");
check(strip && strip.steps[0].cm.f === 1 && strip.steps[1].cm.z === 3 && !strip.steps[2].cm && CAM.has(strip.steps) && Object.keys(CAM.stops(strip.steps)).length === 2 && CAM.line(strip.steps[1].cm) === "A place of its own · 3×", "the strip's cleaning keeps a step's view by the camera's own rule", J(strip && strip.steps));

// ---- scenes
const ctl = M.ctl({ ck: "chips", nm: "Scenes", at: 1, sc: [{ nm: "Cautious", at: { octl0001: 20, octl0002: [1, 4], "bad id": 3 } }, { nm: "Cautious", at: { octl0001: 90 } }] });
check(ctl && ctl.sc.length === 2 && J(ctl.list) === J(["Cautious", "Scene 2"]) && ctl.at === 1 && J(ctl.sc[0].at) === J({ octl0001: 20, octl0002: [1, 4] }) && !M.ctl({ ck: "slider", sc: [{ nm: "A", at: { o: 1 } }] }).sc, "scenes are values on chips, cleaned by the controller's one cleaner; their names are its list, no two alike", J(ctl));
const took = SC.take([{ id: "octl0001", at: 20 }, { id: "octl0002", at: 1, at2: 4 }, { id: "octl0003", at: 0, sc: 1 }], { octl0001: 55 });
check(J(took) === J({ octl0001: 55, octl0002: [1, 4] }), "where the controllers stand now: a reader's value over the kept one, two values as a pair, a controller of scenes left out", J(took));
const s2 = SC.add(null, "", took), s3 = SC.add(s2, "Bold", { octl0001: 90 }), s4 = SC.rename(s3, 0, "Base"), s5 = SC.remove(s4, 0), s6 = SC.held(s3, { octl0001: true });
check(s2.length === 1 && s2[0].nm === "Scene 1" && s3.length === 2 && s4[0].nm === "Base" && s5.length === 1 && s5[0].nm === "Bold" && !("octl0002" in s6[0].at) && SC.add(s3, "x", {}) === null, "a scene added (named by its place), named, removed; a controller gone is dropped; nothing to keep adds nothing", J([s2, s5, s6]));
check(SC.at(20, 90, 0, M.ease) === 20 && SC.at(20, 90, 1, M.ease) === 90 && SC.at(20, 90, 0.5, M.ease) > 20 && SC.at(20, 90, 0.5, M.ease) < 90 && J(SC.at([0, 10], [4, 2], 1, M.ease)) === J([4, 2]) && Number.isInteger(SC.at(0, 5, 0.4, M.ease, true)), "a press glides: the value on the way, eased, two values each on their own, a place in a list whole");
const held = M.held([{ id: "octl0001", k: "ctl", ck: "slider" }, { id: "octl0009", k: "ctl", ck: "chips", sc: [{ nm: "A", at: { octl0001: 5, ogone001: 1 } }] }]);
check(J(held[1].sc[0].at) === J({ octl0001: 5 }) && /look keeps/.test(SC.said) && /scene keeps/.test(SC.said), "a scene never names a controller that is gone; the difference between a look and a scene is said in words");

// ---- things that travel
const cA = { id: "oaaaaaa1", k: "chart", from: "page-abcd", kpi: { form: "columns", m: "rev", dims: ["prod"] } }, cB = { id: "obbbbbb1", k: "chart", from: "page-abcd", kpi: { form: "ring", m: "rev", dims: ["prod"] } };
check(TV.key(cA) === TV.key(cB) && TV.key(cA) === TV.keyOf({ page: "page-abcd", m: "rev", dims: ["prod"] }) && TV.key({ id: "o1", k: "steps" }) === "" && TV.key({ id: "o2", k: "shape", of: "theme" }) === "", "a chart's identity is its data whatever its form (a tile's the same); a theme's part and the strip carry none", TV.key(cA));
const a = [cA, { id: "oaaaaaa2", k: "shape", nm: "Hero" }, { id: "oaaaaaa3", k: "text", paras: [{ runs: [{ t: "Revenue" }] }] }, { id: "osame001", k: "shape" }, { id: "oaaaaaa4", k: "shape", nm: "Hero" }];
const b = [{ id: "obbbbbb2", k: "shape", nm: "Hero" }, cB, { id: "obbbbbb3", k: "text", paras: [{ runs: [{ t: "Revenue" }] }] }, { id: "osame001", k: "shape" }, { id: "obbbbbb9", k: "shape", nm: "Other" }];
const pr = TV.pairs(a, b), nm = TV.names(a, b), nd = TV.named(a), nd2 = TV.named(b);
check(pr.length === 4 && pr[0].a === "oaaaaaa2" && pr[0].b === "obbbbbb2" && pr[1].a === "oaaaaaa1" && pr.some((x) => x.a === "osame001" && x.b === "osame001") && !pr.some((x) => x.b === "obbbbbb9"), "the things of two slides pair one to one: by data, by name (first with first), by words, by id", J(pr));
check(nm.a.oaaaaaa1 === nm.b.obbbbbb1 && /^!!/.test(nm.a.oaaaaaa1) && nd[0].nm === nd2[1].nm && /^!!/.test(nd[0].nm) && nd[1].nm !== nd[4].nm && nd[1].nm === nd2[0].nm, "in a file a pair carries one name on both slides (\"!!\"), two of one identity each their own", J([nd.map((q) => q.nm), nd2.map((q) => q.nm)]));
const f = TV.from({ x: 100, y: 100, w: 200, h: 100 }, { x: 500, y: 300, w: 400, h: 200 }, 0.5);
check(f.dx === -1000 && f.dy === -500 && f.sx === 0.5 && f.sy === 0.5, "the thing that arrives starts where the one that leaves stood: its middle's way in its own pixels, its size in proportion", J(f));

// ---- one endless canvas (plan step AL7): a presentation as a map of places, the camera over the plane
const ids7 = ["a", "b", "c", "d", "e", "f", "g"], m1 = CAM.map(ids7, null, S), m2 = CAM.map(ids7, ["", "", "North", "North", "North", "South", "South"], S), m3 = CAM.map(ids7.concat(["a", 7, ""]), (id) => (id < "d" ? "One" : "Two"), S);
const apart = (m) => m.order.every((p, i) => m.order.every((q, j) => i >= j || (() => { const A = m.places[p], B = m.places[q]; return A.x + A.w <= B.x || B.x + B.w <= A.x || A.y + A.h <= B.y || B.y + B.h <= A.y; })()));
const inside = (m) => m.order.every((p) => { const A = m.places[p], W = m.whole; return A.x >= 0 && A.y >= 0 && A.x + A.w <= W.w + 0.01 && A.y + A.h <= W.h + 0.01; });
check(m1.order.length === 7 && m1.secs.length === 0 && m1.places.a.x === 0 && m1.places.a.y === 0 && m1.places.b.x > S.w && m1.places.d.y > S.h && m1.places.g.n === 7 && apart(m1) && inside(m1) && J(CAM.map(ids7, null, S)) === J(m1), "a presentation's slides laid on one plane: each a place of the slide's size, in rows, none over another, all inside the whole; the same values give the same map", J(m1.whole));
check(m2.secs.length === 3 && m2.secs[0].name === "" && m2.secs[1].name === "North" && m2.places.c.sec === "North" && m2.places.c.x >= m2.secs[1].x && m2.places.c.y > m2.secs[1].y && m2.places.f.x > m2.places.e.x && apart(m2) && inside(m2) && m3.order.length === 7 && m3.secs.length === 2, "sections are districts: a run of slides of one section stands together under its name, the districts side by side; a doubled or empty address is no place", J(m2.secs));
const big = CAM.map(Array.from({ length: 40 }, (_, i) => "s" + i), (id) => "Part " + Math.floor(+id.slice(1) / 8), S);
check(big.secs.length === 5 && apart(big) && inside(big) && big.secs.some((d) => d.y > 0), "forty slides in five sections: the districts wrap into rows of districts", J(big.whole));
const st = { x: 0, y: 0, w: 1280, h: 720 }, pa = CAM.over(m1.places.a, st, 32), pg = CAM.over(m1.places.g, st, 32), wh = CAM.over(m1.whole, st, 32, CAM.MAP.ROOM);
check(Math.abs(pa.s - 4) < 0.001 && pa.tx === 0 && pa.ty === 0 && Math.abs(pg.tx + m1.places.g.x * 32 * pg.s) < 1 && wh.s < pa.s && wh.tx > 0, "the camera over the plane: a place fills the stage exactly, the whole stands inside it with room", J([pa, pg, wh]));
const f0 = CAM.fly(pa, pg, 0, st), f1 = CAM.fly(pa, pg, 1, st), fh = CAM.fly(pa, pg, 0.5, st), up = CAM.fly(pa, wh, 0.5, st);
check(f0 === pa && f1 === pg && fh.s < pa.s && fh.s > wh.s * 0.5 && up.s < pa.s && up.s > wh.s && CAM.far(pa, pa, st) === 0 && CAM.far(pa, pg, st) > 1 && CAM.flyMs(pa, pa, st) === CAM.GLIDE && CAM.flyMs(pa, pg, st) > CAM.GLIDE && CAM.flyMs(pa, pg, st) <= CAM.GLIDE * 1.5, "a flight starts and ends on its places, lifts in the middle by how far apart they are, and takes up to half as long again for a far place", J([fh, up]));
console.log(bad ? bad + " failed" : "all passed");
process.exit(bad ? 1 : 0);
