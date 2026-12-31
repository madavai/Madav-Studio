// A mini-dashboard on a slide (plan step Y8): node tools/check-chipf.mjs
// templates/chipf.js (PORTAL.chipf) is pure but for `members` and `lay` (they ask a page's engine and set a view). Read here with the
// motion engine, it must offer the groupings of the slide's charts' pages (never months), the members by size, and the controller's
// cleaner must keep a filter chip's page and grouping beside its list.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const read = (f) => fs.readFileSync(path.join(ROOT, "templates", f), "utf8"), W = {};
for (const f of ["motion.js", "chipf.js"]) new Function("window", "globalThis", read(f))(W, W);
const C = W.PORTAL.chipf, M = W.PORTAL.motion, J = JSON.stringify, SRC = read("chipf.js"), pure = SRC.slice(0, SRC.indexOf("// ---- what asks a page's engine"));
check(!/\b(document|localStorage|querySelector|addEventListener|Date|Math\.random)\b/.test(pure.replace(/^\s*\/\/.*$/gm, "")), "the pure rules name no page, no screen, no store, no clock and no chance");
const names = ["North", "South", "East", "West"];
check(J(C.pick([[0, 5], [1, 9], [2, 1], [3, 9]], (k) => names[k], 3)) === J(["South", "West", "North"]) && C.pick([[0, 1]], () => "", 3).length === 0, "pick: the members by how many lines each holds, the largest first, so many at most; a member with no name left out");
const filt = (pg) => pg === "sales" ? { dims: [{ key: "month", label: "Month" }, { key: "region", label: "Region" }] } : null;
const objs = [{ k: "chart", from: "sales" }, { k: "chart", from: "sales" }, { k: "chart", from: "none" }, { k: "text" }];
check(J(C.dims(objs, filt)) === J([{ pg: "sales", dim: "region", label: "Region" }]), "dims: the groupings of the pages whose charts stand on the slide, each page once, never its months");
const c = M.ctl({ ck: "chips", list: ["All", "North", "South"], fl: ["sales", "region"], at: 1 });
check(J(c.fl) === J(["sales", "region"]) && J(c.list) === J(["All", "North", "South"]) && C.chip(Object.assign({ k: "ctl" }, c)), "the controller's cleaner keeps a filter chip's page and grouping beside its list");
check(!M.ctl({ ck: "slider", fl: ["sales", "region"] }).fl && !M.ctl({ ck: "chips", list: ["a", "b"], fl: ["bad key!", "x"] }).fl && !C.chip({ k: "ctl", ck: "chips", list: ["a", "b"] }), "only chips keep one, of keys that are keys; chips without one are no filter chip");
// step AF-G2: "Drives" on a slide is the same path: a slider, a dial, a play bar keep `fl` too (a grouping or "month"), by the dashboard's
// one rule of which kind drives what (PORTAL.dctl.fits, read here from the engine's own file); a switch and a stepper never
["widgets-dctl-does-line-pass.js", "widgets-dctl-press-mark.js"].forEach((f) => new Function("window", read(path.join("views", "lib", f)))(W));
new Function("PORTAL", read(path.join("views", "lib", "widgets", "dctl.js")))(W.PORTAL);
const sl = Object.assign({ k: "ctl" }, M.ctl({ ck: "slider", list: ["All", "Jan 2026", "Feb 2026"], fl: ["sales", "month"], at: 2 })), dl = Object.assign({ k: "ctl" }, M.ctl({ ck: "dial", list: ["All", "North"], fl: ["sales", "region"] }));
check(J(sl.fl) === J(["sales", "month"]) && C.drives(sl) === "month" && C.drives(dl) === "member" && J(C.chip(dl)) === J(["sales", "region"]), "a slider driving the month and a dial driving a grouping keep their page and what they drive (Drives on a slide)");
check(!M.ctl({ ck: "switch", list: ["a", "b"], fl: ["sales", "region"] }).fl && !M.ctl({ ck: "stepper", fl: ["sales", "month"] }).fl && C.drives({ k: "ctl", ck: "switch", list: ["a", "b"], fl: ["sales", "region"] }) === "" && C.drives(Object.assign({ k: "ctl" }, M.ctl({ ck: "play", list: ["All", "Jan"], fl: ["s", "month"] }))) === "month", "a switch and a stepper drive nothing by themselves (the dashboard's rule); a play bar drives as a slider");
check(J(C.dims(objs, filt, { month: true })) === J([{ pg: "sales", dim: "month", label: "Month" }, { pg: "sales", dim: "region", label: "Region" }]), "dims with the months, for Drives: the month first where the page has it, then its groupings");
console.log(bad ? "\n" + bad + " failed" : "\nall passed"); process.exit(bad ? 1 : 0);
