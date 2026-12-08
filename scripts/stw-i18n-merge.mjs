// Merges English translations into src/Language/stw-en.json, sorted by key.
// Run: node scripts/stw-i18n-merge.mjs path/to/additions.json [...more.json]
import { readFileSync, writeFileSync } from 'node:fs';

const target = 'src/Language/stw-en.json';
const merged = JSON.parse(readFileSync(target, 'utf8'));
for (const file of process.argv.slice(2)) Object.assign(merged, JSON.parse(readFileSync(file, 'utf8')));
const sorted = Object.fromEntries(Object.entries(merged).sort(([a], [b]) => a.localeCompare(b, 'nl')));
writeFileSync(target, JSON.stringify(sorted, null, 2) + '\n');
console.log(`${Object.keys(sorted).length} entries`);
