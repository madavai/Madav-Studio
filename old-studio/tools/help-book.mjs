// The manual as Node reads it (plan step H1): the pure rules (templates/help.js) loaded in a stand-in browser and the content
// (templates/help/manual.json) taken through them; the app's own word list read from templates/shell/languages.js, so a thing is named
// as the app names it. Shared by tools/check-help.mjs and tools/make-guide.mjs.
import fs from "node:fs"; import path from "node:path"; import vm from "node:vm"; import { fileURLToPath } from "node:url";
export const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
export const read = (...p) => fs.readFileSync(path.join(ROOT, ...p), "utf8");
export const SRC = read("templates", "help.js"), RAW = JSON.parse(read("templates", "help", "manual.json"));
const ctx = { window: {} }; vm.createContext(ctx); vm.runInContext(SRC, ctx);
export const H = ctx.window.PORTAL.help;
export const BOOK = H.take(RAW);
const LANGS = read("..", "packages", "ground-words", "src", "languages.ts") + read("..", "packages", "ground-words", "src", "tcards-french-spanish-words.ts") + read("..", "packages", "ground-words", "src", "tguide-sentences-search-words.ts") + read("..", "packages", "ground-words", "src", "fwords.ts") + read("..", "packages", "ground-words", "src", "fhow-sentences-parts-remedies.ts") + read("..", "packages", "ground-words", "src", "sourceout-sentences-french-spanish.ts") + read("..", "packages", "ground-words", "src", "sourcepaper-sentences-french-spanish.ts");      // a part read after the first screen hands its own words in (`PORTAL.shell.lang.more`, step TE3)
// a thing's word in a language, from the app's one word list: ["English", "French", "Spanish"]
export function word(thing, lang) {
  if (lang === "en" || !lang) return thing;
  const at = LANGS.indexOf("[" + JSON.stringify(thing) + ", \""); if (at < 0) return null;
  let row; try { row = JSON.parse(LANGS.slice(at, LANGS.indexOf("]", at) + 1)); } catch (e) { return null; }
  return row[lang === "fr" ? 1 : 2] || null;
}
