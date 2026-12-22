// Checks the built site. Usage: node scripts/check-links.mjs [--external]
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import config from '../astro.config.mjs';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const base = `${config.base.replace(/\/$/, '')}/`;
const origin = config.site;
const errors = [];
const external = new Set();

const files = readdirSync(dist, { recursive: true }).map((file) => file.replaceAll('\\', '/'));
const pages = files.filter((file) => file.endsWith('.html'));
const idsOf = (html) => [...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);

function check(address, page) {
  const from = new URL(base + page.replace(/index\.html$/, ''), origin);
  const url = new URL(address.replaceAll('&amp;', '&'), from);
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;
  if (url.origin !== new URL(origin).origin || !url.pathname.startsWith(base)) {
    external.add(url.href);
    return;
  }
  let target = path.join(dist, decodeURIComponent(url.pathname.slice(base.length)));
  if (url.pathname.endsWith('/')) target = path.join(target, 'index.html');
  if (!existsSync(target) || !statSync(target).isFile()) errors.push(`${page}: broken link ${address}`);
  else if (url.hash && !idsOf(readFileSync(target, 'utf8')).includes(url.hash.slice(1)))
    errors.push(`${page}: missing anchor ${address}`);
}

for (const page of pages) {
  const html = readFileSync(path.join(dist, page), 'utf8');
  const ids = idsOf(html);
  if (new Set(ids).size !== ids.length) errors.push(`${page}: repeated id`);
  for (const [, address] of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) check(address, page);
  for (const [, set] of html.matchAll(/\ssrcset="([^"]+)"/g))
    for (const item of set.split(',')) check(item.trim().split(' ')[0], page);
  for (const [, address] of html.matchAll(/url\(([^)'"]+)\)/g)) check(address, page);
  for (const [, address] of html.matchAll(/property="og:image" content="([^"]+)"/g)) check(address, page);
}

if (process.argv.includes('--external')) {
  await Promise.all(
    [...external].map(async (address) => {
      try {
        const response = await fetch(address, { signal: AbortSignal.timeout(20000) });
        // LinkedIn refuses automated visits, so its answer proves nothing.
        if (address.includes('linkedin.com')) console.log(`check by hand: ${address} (${response.status})`);
        else if (!response.ok) errors.push(`${address}: ${response.status}`);
        else console.log(`${response.status} ${address}`);
      } catch (error) {
        errors.push(`${address}: ${error.message}`);
      }
    }),
  );
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`OK: ${pages.length} pages, ${external.size} external links listed`);
}
