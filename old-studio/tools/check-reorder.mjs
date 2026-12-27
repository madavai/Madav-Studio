// The one drag (PORTAL.reorder; step EN10): node tools/check-reorder.mjs
// templates/reorder.js read alone: the pure rule of an order (several together, before or after another, nothing where it names nothing), and
// that no page is touched as it is read. What it does on the page: the walkthrough's block "EN10".
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), W = {};
let bad = 0; const J = JSON.stringify, check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
new Function("window", "document", fs.readFileSync(path.join(ROOT, "templates", "reorder.js"), "utf8"))(W, undefined);
const put = W.PORTAL.reorder.put, L = ["a", "b", "c", "d", "e"];
check(J(put(L, ["a"], "c", true)) === J(["b", "c", "a", "d", "e"]) && J(put(L, ["e"], "a", false)) === J(["e", "a", "b", "c", "d"]), "one thing stands right after or right before another");
check(J(put(L, ["d", "a"], "b", true)) === J(["b", "a", "d", "c", "e"]), "several go together, in the order they stood in", J(put(L, ["d", "a"], "b", true)));
check(J(put(L, ["b"], "a", true)) === J(L) && J(put(L, ["b"], "c", false)) === J(L), "put beside where it stands: the same order");
check(J(put(L, ["b"], "b", true)) === J(L) && J(put(L, ["x"], "b", true)) === J(L) && J(put(L, ["a"], "x", true)) === J(L) && J(L) === J(["a", "b", "c", "d", "e"]), "beside itself, beside nothing, or nothing at all: the same order; what was handed in is not changed");
check(W.PORTAL.reorder.on() === false, "nothing is dragged as it is read");
console.log(bad ? "\n" + bad + " FAILED" : "\nOne drag"); process.exit(bad ? 1 : 0);
