// The one rule of a picture brought in (templates/pictures.js, PORTAL.pictures; step EN11, row 20 of the engines' audit, observation 459)
// against stand-ins for a browser's picture, canvas and file reader: which files are taken, the words that refuse one, and what each
// place keeps of it. Run: node tools/check-pictures.mjs
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), read = (...p) => fs.readFileSync(path.join(ROOT, ...p), "utf8");
let bad = 0; const check = (ok, words, got) => { if (!ok) bad++; console.log((ok ? "  ok    " : "  FAIL  ") + words + (ok ? "" : "  (" + JSON.stringify(got) + ")")); };

// a picture's size and whether what is behind it shows through are written in its own bytes: "<w>x<h>[a]"; a canvas writes an address as
// long as its points say (a PNG eight to one of a JPEG)
const W = {}, drew = [];
const said = (src) => { const t = Buffer.from(src.slice(src.indexOf(",") + 1), "base64").toString("latin1"); return /^(\d+)x(\d+)(a?)/.exec(t.replace(/^[\s\S]*?<!--/, "").trim()); };
class Img { set src(v) { const m = said(v); setTimeout(() => { if (!m) return this.onerror(); this.naturalWidth = +m[1]; this.naturalHeight = +m[2]; this.clear = !!m[3]; this.onload(); }, 0); } }
const doc = { createElement: () => { const c = { getContext: () => cx, toDataURL: (t, q) => { const n = c.width * c.height, s = "data:" + t + ";base64,"; drew.push([t, c.width, c.height, q]); return s + "A".repeat(Math.round(t === "image/png" ? n : n / 8)); } }; let clear = false;
  const cx = { fillRect() { clear = false; c.ground = this.fillStyle; }, drawImage(im, ...a) { c.cut = a; if (im.clear && !c.ground) clear = true; }, getImageData: () => ({ data: [0, 0, 0, clear ? 0 : 255] }) }; return c; } };
class Reader { readAsDataURL(f) { setTimeout(() => { this.result = "data:" + f.type + ";base64," + Buffer.from(f.body).toString("base64"); this.onload(); }, 0); } }
new Function("window", "document", "Image", "FileReader", "URL", "btoa", read("templates", "pictures-brought-in.js") + read("templates", "pictures.js"))(W, doc, Img, Reader, { createObjectURL: (b) => b.at, revokeObjectURL() {} }, (t) => Buffer.from(t, "latin1").toString("base64"));
const P = W.PORTAL.pictures;
W.PORTAL.canvas = { LIMITS: { src: 700000 } };
W.PORTAL.logoStill = { moves: (src) => /MOVES/.test(Buffer.from(src.slice(src.indexOf(",") + 1), "base64").toString("latin1")) };
W.PORTAL.filelook = { htmlLogo: (t) => (/<svg/.test(t) ? { svg: t.replace(/<script[\s\S]*?<\/script>/g, "") } : { why: "This page holds no drawing or picture to use as a logo." }) };
const file = (name, type, body, size) => ({ name, type, body, size: size == null ? body.length : size, text: async () => body });
const take = (f, keep) => { drew.length = 0; return P.take(f, keep).then((r) => r, (e) => ({ why: e.message })); };
const svg = (w, h, more) => '<svg xmlns="http://www.w3.org/2000/svg"><!--' + w + "x" + h + "--><script>x()</script>" + (more || "") + "</svg>";

// 1. which files are taken
check(P.MB === 20 && ["a.png", "a.JPG", "a.jpeg", "a.webp", "a.gif", "a.apng", "a.svg"].map((n) => P.kind({ name: n })).join() === "png,jpeg,jpeg,webp,gif,png,svg" && P.kind({ name: "scan", type: "image/jpeg" }) === "jpeg" && P.kind({ name: "a.bmp", type: "image/bmp" }) === "" && P.kind({ name: "a.pdf" }) === "",
  "PNG, JPEG, WebP, GIF and SVG are the kinds, by a file's ending, else by its type; nothing else is a picture");
const words = [P.why(null), P.why(file("a.pdf", "application/pdf", "x")), P.why(file("a.png", "image/png", "x", 20 * 1048576 + 1)), P.why(file("a.png", "image/png", "x", 20 * 1048576))];
check(words[0] === "Choose a picture." && words[1] === "This file does not fit here. This place takes: PNG, JPEG, WebP, GIF or SVG." && words[2] === "This file is larger than 20 MB. Choose a lighter one." && words[3] === "", "one set of words: none chosen, no picture, larger than 20 MB; exactly 20 MB is taken", words);
const refused = []; for (const k of Object.keys(P.KEEPS)) refused.push([(await take(file("a.pdf", "application/pdf", "x"), k)).why, (await take(file("a.png", "image/png", "x", 21 * 1048576), k)).why, (await take(file("a.png", "image/png", "broken"), k)).why, (await take(file("a.svg", "image/svg+xml", "<p>none</p>"), k)).why].join("|"));
check(new Set(refused).size === 1 && refused[0] === [words[1], words[2], "This picture could not be shown: the file may be damaged.", "This file is not an SVG drawing."].join("|"), "every place refuses a file in the same words (" + refused.length + " places)", [...new Set(refused)]);

// 2. a phone's photo: 4032 by 3024, 4.8 MB
const phone = file("IMG_1.jpg", "image/jpeg", "4032x3024 " + "p".repeat(4.8 * 1048576)), got = {}; for (const k of Object.keys(P.KEEPS)) got[k] = await take(phone, k);
const over = Object.keys(got).filter((k) => got[k].why || got[k].src.length > (P.KEEPS[k].letters || 700000) || got[k].w !== 4032 || got[k].h !== 3024);
check(!over.length, "a phone's photo is taken in every place, no longer than the place keeps, and its own size is said", over.map((k) => [k, got[k].why || got[k].src.length]));
await take(phone, "slide"); check(drew.length === 1 && drew[0].slice(0, 3).join() === "image/jpeg,1600,1200", "on a slide it is drawn once, 1600 points across, as a JPEG", drew);
await take(phone, "block"); check(drew[0].slice(0, 3).join() === "image/jpeg,96,96" && !P.KEEPS.face, "a block's member is a square of 96 (a person's photo left with the Leadership page, step CL8)", drew[0]);

// 3. what fits stays as it is, what shows through stays so
const small = file("a.png", "image/png", "300x200a"), s1 = await take(small, "slide"); check(!drew.length && Buffer.from(s1.src.split(",")[1], "base64").toString() === "300x200a", "a picture the place can keep as it is is not drawn again", drew);
const clear = await take(file("a.png", "image/png", "2000x2000a " + "p".repeat(600000)), "slide"); check(/^data:image\/png/.test(clear.src) && clear.src.length <= 700000 && drew.every((d) => d[0] === "image/png"), "a picture that shows through stays a PNG, made smaller until it fits: it never gets a ground of its own", drew);
const full = await take(file("a.png", "image/png", "2000x2000 " + "p".repeat(600000)), "slide"); check(/^data:image\/jpeg/.test(full.src) && drew.length === 2, "one that covers its whole ground is written as a JPEG where a PNG is too long", drew);

// 4. a moving picture
const gif = (n) => file("a.gif", "image/gif", "400x300 MOVES" + "g".repeat(n)), moving = {}; for (const k of Object.keys(P.KEEPS)) moving[k] = await take(gif(1000), k);
const plays = Object.keys(moving).filter((k) => /^data:image\/gif/.test(moving[k].src || ""));
check(plays.join() === "slidelogo,band,file" && Object.keys(moving).every((k) => plays.includes(k) || (!moving[k].why && !/gif/.test(moving[k].src.slice(0, 20)))), "a moving picture moves in the band, as a logo and in a slide file as the file has it; everywhere else it is taken as its first picture", [plays, Object.keys(moving).filter((k) => moving[k].why)]);
const heavy = [(await take(gif(4 * 1048576), "band")).why, (await take(gif(700000), "slidelogo")).why, (await take(gif(4 * 1048576), "slide")).why || ""];
check(/^This moving picture is larger than 3 MB/.test(heavy[0]) && /^This animated logo is too large to keep on one slide/.test(heavy[1]) && !heavy[2], "one that moves and is too large to keep whole is said, never made still in silence; where it stands still its size does not matter", heavy);

// 5. a drawing
const d1 = await take(file("a.svg", "image/svg+xml", svg(40, 10)), "theme"), d2 = await take(file("a.svg", "image/svg+xml", svg(40, 10)), "slide"), at = drew[0], d3 = await take(file("a.svg", "image/svg+xml", svg(40, 10, "p".repeat(5000000))), "theme");
check(/^data:image\/svg/.test(d1.src) && !/script/.test(Buffer.from(d1.src.split(",")[1], "base64").toString()), "a drawing kept with a theme stays a drawing, cleaned by the logo's one rule", d1);
check(/^data:image\/png/.test(d2.src) && at[1] === 1600 && at[2] === 400 && d2.w === 40, "on a slide it is drawn once, sharp: 1600 points across", at);
check(/^data:image\/png/.test(d3.src) && d3.src.length <= 4200000, "one longer than its theme keeps is drawn as a picture", d3.why || d3.src.length);
const own = await P.fit("data:image/svg+xml;base64," + Buffer.from(svg(40, 10)).toString("base64"), "file", { w: 960, h: 192, ground: "#fff" }); check(own.src && drew[drew.length - 1].slice(1, 3).join() === "960,192", "a slide file's drawing is drawn at its size on its slide", drew[drew.length - 1]);

console.log("\n" + (bad ? bad + " check(s) failed" : "all passed")); process.exit(bad ? 1 : 0);
