// The scale of a page in full screen (templates/fullscale.js, plan step U15e; observation 135) against a stand-in browser: the page
// takes the screen's whole width, enlarged on a large screen, never below a laptop's size, never above the ceiling, never shrunk to fit
// its height. Run by tests/test_fullscale.py.
//   node tools/check-fullscale.mjs
import fs from "node:fs"; import path from "node:path"; import vm from "node:vm"; import { fileURLToPath } from "node:url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), SRC = fs.readFileSync(path.join(ROOT, "templates", "fullscale.js"), "utf8");
let bad = 0; const check = (ok, name, extra) => { if (!ok) bad++; console.log((ok ? "  ok    " : "  FAIL  ") + name + (extra ? "  (" + extra + ")" : "")); };
const ctx = { window: {} }; vm.createContext(ctx); vm.runInContext(SRC, ctx);
const F = ctx.window.PORTAL.fullscale, S = (width, height, natural) => F.scale({ width, height, natural }), J = (x) => JSON.stringify(x);

// 1. a laptop and anything smaller: the page as it reads (never shrunk)
check(S(1366, 768).scale === 1 && S(1366, 768).width === 1366, "a laptop (1366 × 768): scale 1, laid out at the screen's width", J(S(1366, 768)));
check(S(1280, 720).scale === 1 && S(390, 844).scale === 1 && S(1440, 900).scale === 1, "a smaller screen, a phone, a 1440 laptop: never below 1", J([S(1280, 720), S(390, 844), S(1440, 900)]));
// 2. larger screens: enlarged, the page still filling the width
const hd = S(1920, 1080), uhd = S(3840, 2160), qhd = S(2560, 1440);
check(hd.scale === 1.33 && hd.width === 1444, "a 1080 screen (a projector, a TV): enlarged by a third, laid out as on a laptop", J(hd));
check(qhd.scale > hd.scale && uhd.scale > qhd.scale, "the larger the screen, the larger the page", J([hd, qhd, uhd]));
check(uhd.scale === 2.67 && Math.abs(uhd.width * uhd.scale - 3840) < 3, "a 4K TV: the page as on a 1080 screen, filling the width", J(uhd));
check([hd, qhd, uhd].every((r) => Math.abs(r.width * r.scale - [1920, 2560, 3840][[hd, qhd, uhd].indexOf(r)]) < 3), "the page always takes the screen's whole width");
// 3. the ceiling, and the screen's height
check(S(7680, 4320).scale === F.ceiling && F.ceiling === 3, "an 8K screen: no larger than the ceiling", J(S(7680, 4320)));
check(S(3440, 1440).scale === 1.78 && S(3440, 1440).width === 1933, "a wide screen: enlarged as far as its height allows, laid out wider", J(S(3440, 1440)));
check(S(1920, 600).scale === 1, "a short window: never below 1 (a long page scrolls, it is never shrunk to fit)", J(S(1920, 600)));
// 4. the page's natural width
check(S(1920, 1080, 960).scale === 2 && S(1920, 1080, 960).width === 960, "a page that reads at 960: enlarged twice on a 1080 screen", J(S(1920, 1080, 960)));
check(S(1920, 1080, 1920).scale === 1, "a page as wide as the screen: as it is", J(S(1920, 1080, 1920)));
// 5. values only: nothing given, nothing broken
check(J(S()) === J({ scale: 1, width: 1440 }) && J(S("x", -1, 0)) === J({ scale: 1, width: 1440 }) && J(F.scale(null)) === J({ scale: 1, width: 1440 }), "nothing or nonsense given: a laptop's size", J([S(), S("x", -1, 0)]));
console.log(bad ? bad + " check(s) failed" : "All checks passed"); process.exit(bad ? 1 : 0);
