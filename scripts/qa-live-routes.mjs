import fs from "fs";
import assert from "node:assert/strict";

const base = process.env.BASE_URL || "http://127.0.0.1:3099";
const searchIndex = JSON.parse(fs.readFileSync("src/data/searchIndex.json", "utf8"));

console.log(`Running live HTTP QA against ${base} for ${searchIndex.length} routes...`);

// 1. Check /sitemap.xml
const smRes = await fetch(`${base}/sitemap.xml`);
assert.equal(smRes.status, 200, "sitemap.xml should return 200");
const smXml = await smRes.text();
const locMatches = smXml.match(/<loc>/g) || [];
assert.equal(locMatches.length, searchIndex.length, `Expected ${searchIndex.length} URLs in sitemap.xml, got ${locMatches.length}`);
console.log(`sitemap.xml OK (${locMatches.length} URLs)`);

// 2. Check /robots.txt
const rbRes = await fetch(`${base}/robots.txt`);
assert.equal(rbRes.status, 200, "robots.txt should return 200");
const rbText = await rbRes.text();
assert.ok(rbText.includes("https://finzola.com/sitemap.xml"), "robots.txt must reference sitemap.xml");
console.log("robots.txt OK");

// 3. Check 404 route
const nfRes = await fetch(`${base}/this-route-does-not-exist-qa`);
assert.equal(nfRes.status, 404, "Unknown route should return 404");
console.log("404 handling OK");

// 4. Check brand image asset
const imgRes = await fetch(`${base}/Finzola%20Favicon.png`);
assert.equal(imgRes.status, 200, "Finzola Favicon.png must serve 200");
console.log("Brand image asset OK");

// 5. Check all 300 HTML routes in concurrent batches
const titles = new Set();
const descs = new Set();
const failures = [];

const batchSize = 25;
for (let i = 0; i < searchIndex.length; i += batchSize) {
  const batch = searchIndex.slice(i, i + batchSize);
  await Promise.all(
    batch.map(async (item) => {
      const url = `${base}${item.slug}`;
      const res = await fetch(url);
      if (res.status !== 200) {
        failures.push(`${item.slug}: HTTP ${res.status}`);
        return;
      }
      const html = await res.text();
      const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
      const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1];
      const hasCanon = html.includes(`rel="canonical"`);
      const hasH1 = /<h1[\s>]/.test(html);
      if (!title) failures.push(`${item.slug}: missing <title>`);
      if (!desc) failures.push(`${item.slug}: missing meta description`);
      if (!hasCanon) failures.push(`${item.slug}: missing canonical link`);
      if (!hasH1) failures.push(`${item.slug}: missing <h1>`);
      if (title) {
        if (titles.has(title)) failures.push(`${item.slug}: duplicate <title> "${title}"`);
        titles.add(title);
      }
      if (desc) {
        if (descs.has(desc)) failures.push(`${item.slug}: duplicate meta description`);
        descs.add(desc);
      }
    })
  );
}

console.log(`Checked ${searchIndex.length} routes: ${titles.size} unique titles, ${descs.size} unique descriptions`);
if (failures.length > 0) {
  console.error("FAILURES:\n" + failures.join("\n"));
  process.exit(1);
}
console.log("ALL 300 ROUTES RETURNED 200 OK WITH UNIQUE METADATA, CANONICALS, AND H1!");

