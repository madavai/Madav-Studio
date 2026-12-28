// node shapefile.js <out.xlsx> <rows>: a workbook whose columns are the thirteen shapes of tools/perf/shapes.js, figures as figures and words as words (makefile.js's own writer)
const fs = require("fs"), path = require("path"), N = +process.argv[3], H = N / 2, code = (i) => "ORD-" + i;
const list = fs.readFileSync(path.join(__dirname, "../../../tools/perf/shapes.js"), "utf8").split("SHAPES = {")[1].split(" };\nconst over")[0], SHAPES = new Function("N", "H", "code", "return {" + list + "}")(N, H, code), K = Object.keys(SHAPES);
const src = fs.readFileSync(path.join(__dirname, "makefile.js"), "utf8").replace(/^const HEAD = .*$/m, "const HEAD = SH.K;").replace(/for \(const r of rows\(n\)\)/g, "for (const r of SH.rows(n))").split("if (require.main")[0], mod = { exports: {} };
new Function("require", "module", "SH", src)(require, mod, { K, rows: function* (n) { for (let i = 0; i < n; i++) yield K.map((k) => { const v = SHAPES[k](i); return [typeof v === "number" ? "n" : "s", v]; }); } });
mod.exports.xlsx(process.argv[2], N).then((b) => console.log(b + " bytes"));
