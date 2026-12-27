// The page the checks walk (step NV1; the owner, 20 December 2026: the built-in sections "Off the app, kept for testing", the
// made-up company "Keep as test data only"). The app people open (site/) lists no built-in page and carries no company's data;
// the checks walk the same app with every page on the made-up test company: `python3 -m engine build --test` -> .test/index.html,
// one file, never served or published. It is built again here whenever anything it is made from is newer than it, so a check never
// walks yesterday's code. No example stands beside it (`example/brenvo.json`): a check's browser is never given it unless the check
// serves it itself (the walk's block "The example every browser gets").
//
//   const T = require("./testpage.js"); T.file()  -> the page's path, fresh;  T.dir -> its folder (served by the perf tools)
const fs = require("fs"), path = require("path"), cp = require("child_process");
const ROOT = path.join(__dirname, ".."), DIR = path.join(ROOT, ".test"), FILE = path.join(DIR, "index.html");
const FROM = ["templates", "engine", "data", "themes", "assets", "sample/made-up/sample.config.json", "portal.config.json"];

function newest(p) {
  let st; try { st = fs.statSync(p); } catch (e) { return 0; }
  if (!st.isDirectory()) return st.mtimeMs;
  let m = 0; for (const n of fs.readdirSync(p)) { if (n === "__pycache__") continue; m = Math.max(m, newest(path.join(p, n))); }
  return m;
}
function fresh() {
  let made = 0; try { made = fs.statSync(FILE).mtimeMs; } catch (e) {}
  return made && FROM.every((rel) => newest(path.join(ROOT, rel)) <= made);
}
function file() {
  if (!fresh()) {
    for (const py of ["python3", "python"]) {
      try { cp.execFileSync(py, ["-m", "engine", "build", "--test"], { cwd: ROOT, stdio: "ignore" }); break; } catch (e) { if (py === "python") throw e; }
    }
  }
  return FILE;
}
module.exports = { file, dir: DIR, fresh };
if (require.main === module) console.log(file());
