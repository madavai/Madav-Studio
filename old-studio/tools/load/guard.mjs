// The load test's guard (step SC-load, decision 4703): the copy's address is refused, in words and before anything is sent, when
// it is the live app's. The live app's names are read from this repository's own files, never typed here:
//   the company's settings `address` (portal.config.json, "company"), the report's `link` (report.json), and the main company's
//   names at the host as `python3 -m engine host` makes them (project, store, objects, files, sign-in; from "host" or from the
//   company's short name, engine/host.py `plan`): an address whose host is one of them, or any part of it (a preview address
//   <id>.<project>.pages.dev), is the live one.
import fs from "node:fs";
import path from "node:path";

const ROOT = path.join(path.dirname(new URL(import.meta.url).pathname), "..", "..");
// engine/host.py `slug`: lower case letters, digits and hyphens, at most 58
export const slug = (t) => String(t || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 58).replace(/^-+|-+$/g, "");

// the live app's addresses and names, from the files
export function live(root) {
  const rd = (f) => { try { return JSON.parse(fs.readFileSync(path.join(root || ROOT, f), "utf8")); } catch (e) { return null; } };
  const cfg = rd("portal.config.json") || {}, co = cfg.company && typeof cfg.company === "object" ? cfg.company : {}, rep = rd("report.json") || {};
  const hosts = new Set(), names = new Set();
  const addHost = (u) => { try { const h = new URL(String(u)).hostname.toLowerCase(); if (h) hosts.add(h); } catch (e) {} };
  if (typeof co.address === "string") addHost(co.address);
  if (typeof rep.link === "string") addHost(rep.link);
  const base = slug(co.short || co.name || co.productShort || co.product || cfg.title);
  const given = cfg.host && typeof cfg.host === "object" ? cfg.host : {};
  if (base) [base, base + "-store", base + "-store-objects", base + "-files"].forEach((n) => names.add(n));
  Object.values(given).forEach((n) => { if (typeof n === "string" && n) names.add(n.toLowerCase()); });
  hosts.forEach((h) => { const first = h.split(".")[0]; if (h.endsWith(".pages.dev") || h.endsWith(".workers.dev")) names.add(first); });
  return { hosts: [...hosts], names: [...names] };
}

// -> words saying why the address is refused, or "" when it may be called
export function liveRefused(address, root) {
  let u = null; try { u = new URL(String(address)); } catch (e) { return "The copy's address could not be read. Give it whole: https://<the copy's address>."; }
  if (u.protocol !== "https:") return "The copy's address must start with https://.";
  const h = u.hostname.toLowerCase(), L = live(root);
  if (L.hosts.some((x) => x === h || h.endsWith("." + x))) return "Refused: " + h + " is the live app's address. The load test runs on a copy only (docs/load-test.md).";
  const parts = h.split(".");
  if (parts.some((p) => L.names.includes(p))) return "Refused: " + h + " carries one of the live app's names at the host. The copy has names of its own (docs/load-test.md).";
  return "";
}
