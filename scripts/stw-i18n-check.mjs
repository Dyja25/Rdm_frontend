// Lists Dutch source texts passed to t("...") that have no English entry in
// src/Language/stw-en.json. Exit code 1 when something is missing.
// Run: node scripts/stw-i18n-check.mjs
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const english = JSON.parse(readFileSync('src/Language/stw-en.json', 'utf8'));
const pattern = /\b(?:t|tNow)\(\s*"((?:[^"\\]|\\.)*)"/g;
// Also both literals inside t(condition ? "a" : "b").
const ternary = /\b(?:t|tNow)\([^()"]*\?\s*"((?:[^"\\]|\\.)*)"\s*:\s*"((?:[^"\\]|\\.)*)"/g;
const missing = new Map();

const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) { if (name !== 'node_modules') walk(path); continue; }
    if (!/\.(jsx?|tsx?)$/.test(name) || /\.test\./.test(name)) continue;
    const text = readFileSync(path, 'utf8');
    if (!text.includes('useT')) continue;
    for (const match of text.matchAll(pattern)) {
      const key = JSON.parse(`"${match[1]}"`);
      if (!(key in english)) missing.set(key, path);
    }
    for (const match of text.matchAll(ternary)) {
      for (const raw of [match[1], match[2]]) {
        const key = JSON.parse(`"${raw}"`);
        if (!(key in english)) missing.set(key, path);
      }
    }
  }
};

walk('src');
for (const [key, path] of missing) console.log(`${JSON.stringify(key)}  (${path})`);
console.log(`${missing.size} missing`);
process.exit(missing.size ? 1 : 0);
