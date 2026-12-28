// A made-up list of sales for the measures of a large data source's Save and Copy (step HF8; the owner's own was 93,781 rows): n rows by 20 columns as such
// a list has them: an order's ID, its day, seven columns of words (a region, a way, a country, a product, a kind, a customer, a seller), figures (units, a
// price, sales, a cost, a margin, freight, a weight, returns), two columns of per cents (one mostly empty) and a rating some rows lack. Pure and seeded:
// the same n gives the same text on any machine. Nothing is kept in the repository.
//
//   const F = require("./sales-file.js");   F.HEAD -> the column names;   F.csv(n) -> the file's text
//   node tools/perf/sales-file.js <file.csv> <rows>
function rand(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const REGION = ["North", "South", "East", "West", "Central"], WAY = ["Online", "Dealer", "Shop", "Phone", "Partner", "Fair", "Tender", "Other"], KIND = ["Home", "Office", "School", "Clinic", "Hotel", "Farm"];
const A = ["Ar", "Bel", "Cor", "Dan", "El", "Fen", "Gar", "Hol", "Iv", "Jor", "Kel", "Lor", "Mar", "Nor", "Ol", "Per", "Quin", "Ros", "Sel", "Tor"], B = ["a", "en", "ia", "o", "us", "ar", "el", "in", "on", "ey"], C = ["dale", "ford", "mont", "wick", "stead", "ham", "by", "ton", "well", "field"];
const name = (i) => A[i % 20] + B[Math.floor(i / 20) % 10] + C[Math.floor(i / 200) % 10] + (i >= 2000 ? " " + A[Math.floor(i / 2000) % 20] + C[Math.floor(i / 40000) % 10] : "");
const HEAD = ["Order ID", "Order date", "Region", "Channel", "Country", "Product", "Segment", "Customer", "Seller", "Units", "Price", "Revenue", "Cost", "Margin", "Margin share", "Discount share", "Rating", "Freight", "Weight", "Returns"];
const day = (v) => new Date((v - 25569) * 86400000).toISOString().slice(0, 10), two = (x) => Math.round(x * 100) / 100;
function csv(n) {
  const R = rand(7), cust = Math.max(50, Math.min(20000, Math.round(n / 10))), out = [HEAD.join(",")];
  for (let i = 0; i < n; i++) {
    const units = 1 + Math.floor(R() * 40), price = two(R() * 500), rev = two(units * price), cost = two(rev * (0.4 + R() * 0.5));
    out.push(["ORD-" + String(i + 1).padStart(7, "0"), day(45658 + Math.floor(i * 730 / n)), REGION[Math.floor(R() * 5)], WAY[Math.floor(R() * 8)], "Country " + String(1 + Math.floor(R() * 40)).padStart(2, "0"), "Product " + String(1 + Math.floor(R() * 500)).padStart(3, "0"), KIND[Math.floor(R() * 6)], name(Math.floor(R() * cust)), name(Math.floor(R() * 2000)) + " & Co",
      units, price, rev, cost, two(rev - cost), (rev ? two((rev - cost) / rev * 100) : 0) + "%", R() < 0.7 ? "" : Math.round(R() * 30) + "%", R() < 0.1 ? "" : 1 + Math.floor(R() * 5), two(R() * 90), Math.round(R() * 5000) / 10, R() < 0.9 ? 0 : 1 + Math.floor(R() * 3)].join(","));
  }
  return out.join("\n") + "\n";
}
module.exports = { HEAD, csv };
if (require.main === module) { const [file, n] = process.argv.slice(2); if (!file || !(+n > 0)) { console.error("node tools/perf/sales-file.js <file.csv> <rows>"); process.exit(2); } require("fs").writeFileSync(file, csv(+n)); console.log(JSON.stringify({ file, rows: +n })); }
