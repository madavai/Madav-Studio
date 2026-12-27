// Run one block of the browser walkthrough alone, in a minute instead of twenty.
//
//   node tools/check-block.js "<the block's first comment line>" "<the first comment line after it>" [file: the test company's page .test/index.html when left out]
//
// It takes the start of tools/check-served.js (the browser, the helpers of `tileKit`, `check`), the lines between the
// two comments, and reports. A block that uses `page` or `ctx` of the whole walk cannot be run this way.
// An error of the page on any page the block opens is a failure, whether or not the block listens for it (step HF1).
const fs = require("fs"), path = require("path");
const [a, b, site] = process.argv.slice(2);
if (!a || !b) { console.error('usage: node tools/check-block.js "<first comment>" "<comment after>" [file]'); process.exit(2); }
const src = process.env.WALK_SRC || path.join(__dirname, "check-served.js"), t = fs.readFileSync(src, "utf8");      // WALK_SRC: another copy of the walk (tools/check-heard.js: the walk with blocks of its own)
const j = t.indexOf("const ctx = await browser.newContext"), x = t.indexOf(a), y = t.indexOf(b, x + 1);
if (x < 0 || y < 0 || j < 0) { console.error("block not found"); process.exit(2); }
const out = path.join(__dirname, "_block_" + process.pid + ".js");  // one file a run: blocks can run side by side
fs.writeFileSync(out, t.slice(0, j) + "const errors = [];\n" + t.slice(x, y)
  + "\nconst pageSaid = heardOnce().filter((m) => !errors.includes(m)).map((m) => 'an error of the page: ' + m);"      // every page of the block is heard (step HF1): the walk's `heard`
  + "\nconsole.log(failures.length || errors.length || pageSaid.length ? 'FAILED: ' + failures.concat(errors, pageSaid).join(' | ') : 'Block passed');\nawait browser.close();\nprocess.exit(failures.length || errors.length || pageSaid.length ? 1 : 0);\n})();\n");
process.on("exit", () => { try { fs.unlinkSync(out); } catch (e) {} });
process.argv.length = 2; if (site) process.argv[2] = path.resolve(site);
require(out);
