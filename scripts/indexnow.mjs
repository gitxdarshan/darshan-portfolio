#!/usr/bin/env node
/**
 * Bing / IndexNow URL submission script for https://darshan.indevs.in/
 * Usage:
 *   node scripts/indexnow.mjs --dry-run   # Print payload without submitting
 *   node scripts/indexnow.mjs             # Submit all sitemap.xml URLs to IndexNow
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const HOST = 'darshan.indevs.in';
const INDEXNOW_KEY = '231666adc1e8b5b1b28c88636d390fcc';
const KEY_LOCATION = `https://${HOST}/${INDEXNOW_KEY}.txt`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';

const dryRun = process.argv.includes('--dry-run');

// Verify key file exists locally
const keyFile = path.join(ROOT, `${INDEXNOW_KEY}.txt`);
if (!fs.existsSync(keyFile) || fs.readFileSync(keyFile, 'utf8').trim() !== INDEXNOW_KEY) {
  console.error(`ERROR: Key verification file missing or mismatched: ${keyFile}`);
  process.exit(1);
}

// Parse URLs from sitemap.xml
const sitemapPath = path.join(ROOT, 'sitemap.xml');
const sitemapXml = fs.readFileSync(sitemapPath, 'utf8');
const urlList = Array.from(sitemapXml.matchAll(/<loc>\s*(https:\/\/[^<\s]+)\s*<\/loc>/g)).map((m) => m[1]);

if (urlList.length === 0) {
  console.error('ERROR: No <loc> URLs found in sitemap.xml');
  process.exit(1);
}

const payload = {
  host: HOST,
  key: INDEXNOW_KEY,
  keyLocation: KEY_LOCATION,
  urlList,
};

console.log(`Prepared IndexNow payload for ${urlList.length} URL(s):`);
console.log(JSON.stringify(payload, null, 2));

if (dryRun) {
  console.log('\n[DRY RUN] Skipping network POST to IndexNow.');
  process.exit(0);
}

const res = await fetch(ENDPOINT, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
});

console.log(`\nIndexNow response: HTTP ${res.status} ${res.statusText}`);
if (!res.ok && res.status !== 202) {
  const body = await res.text().catch(() => '');
  if (body) console.error(body);
  process.exit(1);
}
console.log('Successfully submitted URLs to IndexNow (Bing, Yandex, Naver, Seznam).');
