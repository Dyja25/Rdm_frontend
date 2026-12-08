// Applies a pairs file {"source": ["Nederlands", "English"]}: rewrites t("source")/
// tNow("source") to the Dutch text in the given folders and stores the English
// version in src/Language/stw-en.json.
// Run: node scripts/stw-i18n-pairs.mjs pairs.json src/Containers/Employees [...]
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const [pairsFile, ...dirs] = process.argv.slice(2);
const pairs = JSON.parse(readFileSync(pairsFile, 'utf8'));
const target = 'src/Language/stw-en.json';
const english = JSON.parse(readFileSync(target, 'utf8'));
const esc = (s) => JSON.stringify(s).slice(1, -1);
let changedFiles = 0;

const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) { walk(path); continue; }
    if (!/\.jsx?$/.test(name)) continue;
    let text = readFileSync(path, 'utf8');
    const before = text;
    for (const [source, [nl]] of Object.entries(pairs)) {
      if (source === nl) continue;
      for (const fn of ['t', 'tNow']) text = text.split(`${fn}("${esc(source)}")`).join(`${fn}("${esc(nl)}")`);
    }
    if (text !== before) { writeFileSync(path, text); changedFiles++; }
  }
};
dirs.forEach(walk);
for (const [nl, en] of Object.values(pairs)) english[nl] = en;
const sorted = Object.fromEntries(Object.entries(english).sort(([a], [b]) => a.localeCompare(b, 'nl')));
writeFileSync(target, JSON.stringify(sorted, null, 2) + '\n');
console.log(`${changedFiles} files updated, ${Object.keys(sorted).length} entries`);
