// Stamps a fresh version (?v=...) on every script and style link of the site,
// so phones (especially Telegram on iPhone) load the new files right after an update
// instead of old cached ones. Run before each push:  npm run bump
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const DOCS = join(dirname(fileURLToPath(import.meta.url)), '..', 'docs');
const v = Date.now().toString(36);
let changed = 0;

for (const f of readdirSync(DOCS)) {
  if (!/\.(html|js)$/.test(f)) continue;
  const path = join(DOCS, f);
  let src = readFileSync(path, 'utf8'), out = src;
  if (f.endsWith('.html')) {
    // <link href="styles.css">, <script src="app.js">  (local files only)
    out = src.replace(/(href|src)="([\w-]+\.(?:css|js))(?:\?v=\w+)?"/g, `$1="$2?v=${v}"`);
  } else if (f.endsWith('.js')) {
    // import ... from './catalog.js', import('./holiday.js'), 'holiday.css'
    out = src.replace(/(['"])(\.\/[\w-]+\.js|[\w-]+\.css)(?:\?v=\w+)?\1/g, `$1$2?v=${v}$1`);
  } else continue;
  if (out !== src) { writeFileSync(path, out); changed++; console.log('stamped', f); }
}
console.log(`version ${v}, ${changed} file(s) updated`);
