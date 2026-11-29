// Checks a file of new discovery cards and adds them to discover/cards.json.
//   node scripts/discover-add.mjs _tmp/discover-new.json
// The input is { "<course code>": { name, kind, card: { hook, summary, ... } }, ... }.
// A card with a missing or wrongly typed field is rejected (nothing is written), so the app
// never gets a half-written card.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const file = process.argv[2];
if (!file) { console.error('usage: node scripts/discover-add.mjs <new-cards.json>'); process.exit(1); }
const incoming = JSON.parse(fs.readFileSync(file, 'utf8'));

const STR = ['hook', 'summary', 'research', 'unlocks', 'workload', 'why'];
const ARR = ['topics', 'skills', 'projects', 'tags'];
const errors = [];
for (const [code, entry] of Object.entries(incoming)) {
  const c = entry?.card, at = `${code}:`;
  if (!/^\d{6,8}$/.test(code)) errors.push(`${at} bad course code`);
  if (!entry?.name) errors.push(`${at} missing name`);
  if (!['elective', 'mandatory', 'outside'].includes(entry?.kind)) errors.push(`${at} kind must be elective / mandatory / outside`);
  if (!c) { errors.push(`${at} missing card`); continue; }
  for (const k of STR) if (typeof c[k] !== 'string' || !c[k].trim()) errors.push(`${at} card.${k} must be a non-empty string`);
  for (const k of ARR) if (!Array.isArray(c[k]) || !c[k].length || c[k].some(x => typeof x !== 'string')) errors.push(`${at} card.${k} must be a non-empty list of strings`);
  if (!Array.isArray(c.industry) || !c.industry.length || c.industry.some(x => typeof x?.area !== 'string' || typeof x?.examples !== 'string')) errors.push(`${at} card.industry must be a list of { area, examples }`);
}
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }

const out = path.join(ROOT, 'discover', 'cards.json');
fs.mkdirSync(path.dirname(out), { recursive: true });
const db = fs.existsSync(out) ? JSON.parse(fs.readFileSync(out, 'utf8')) : { cards: {} };
const at = new Date().toISOString().slice(0, 10);
for (const [code, e] of Object.entries(incoming)) db.cards[code] = { name: e.name, kind: e.kind, at, card: e.card };
db.updated = new Date().toISOString();
fs.writeFileSync(out, JSON.stringify(db, null, 1) + '\n');
console.log(`added ${Object.keys(incoming).length} cards; ${Object.keys(db.cards).length} in total`);
