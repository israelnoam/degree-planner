// Picks the next stack of courses for the 💡 discovery cards and prints everything Claude needs
// to write them (name, status, syllabus, prerequisites, what they unlock) as JSON.
//   node scripts/discover-next.mjs [count=8] > _tmp/discover-batch.json
// Courses that already have a card in discover/cards.json are skipped. A stack mixes electives,
// mandatory courses still ahead, and courses from other faculties, shuffled by date.
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const COUNT = +process.argv[2] || 8;
const START_YEAR = 2025; // the degree's first winter (the app's settings → שנת התחלה)

// The app's own data files, run in a sandbox to read their constants.
const ctx = {};
vm.createContext(ctx);
for (const f of ['data.js', 'catalog.js']) vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx);
const { ELECTIVES, LISTS, SEED_COURSES } = vm.runInContext('({ ELECTIVES, LISTS, SEED_COURSES })', ctx);

const cardsFile = path.join(ROOT, 'discover', 'cards.json');
const have = fs.existsSync(cardsFile) ? JSON.parse(fs.readFileSync(cardsFile, 'utf8')).cards || {} : {};

// Same semester math as cheesefork.js.
function currentSemester(d = new Date()) {
  const m = d.getMonth() + 1, y = d.getFullYear();
  const winterYear = m >= 10 ? y : y - 1;
  return m >= 10 || m <= 3 ? (winterYear - START_YEAR) * 2 + 1 : (y - 1 - START_YEAR) * 2 + 2;
}
const cfKey = n => `${START_YEAR + Math.floor((n - 1) / 2)}_${n % 2 ? 200 : 201}`;
const toCode8 = c => (c = String(c)).length === 6 ? `0${c.slice(0, 3)}0${c.slice(3)}` : c;
const short = c8 => /^0\d{3}0\d{3}$/.test(c8) ? c8.slice(1, 4) + c8.slice(5) : c8;
const keyLabel = k => { const [y, s] = k.split('_'); return `${s === '200' ? 'חורף' : s === '201' ? 'אביב' : 'קיץ'} ${y}`; };

const now = currentSemester();
const keys = [...new Set([cfKey(now), cfKey(now - 1), cfKey(now - 2)])];
const cf = {}; // key -> Map(code8 -> course)
for (const k of keys) {
  try {
    const res = await fetch(`https://sap.cheesefork.cf/courses_${k}.min.js`);
    if (!res.ok) continue;
    const text = await res.text();
    const list = JSON.parse(text.slice(text.indexOf('=') + 1).trim().replace(/;$/, ''));
    cf[k] = new Map(list.map(c => [c.general['מספר מקצוע'], c]));
  } catch (e) { console.error(`CheeseFork ${k}: ${e.message}`); }
}
const find = code => { for (const k of Object.keys(cf).sort().reverse()) { const c = cf[k].get(toCode8(code)); if (c) return { key: k, g: c.general }; } return null; };
const nameOf = c8 => find(c8)?.g['שם מקצוע'] || ELECTIVES.find(e => e[0] === short(c8))?.[1] || SEED_COURSES.find(s => s[1] === short(c8))?.[2] || '';
const prereqText = expr => String(expr || '').replace(/\d{8}/g, c8 => `${nameOf(c8) || '?'} (${short(c8)})`);
const unlocks = code => {
  const c8 = toCode8(code), out = new Map();
  for (const m of Object.values(cf)) for (const c of m.values()) if (String(c.general['מקצועות קדם'] || '').includes(c8)) out.set(short(c.general['מספר מקצוע']), c.general['שם מקצוע']);
  return [...out].slice(0, 10).map(([c, n]) => `${n} (${c})`);
};

// Seeded shuffle, so a day's stack is stable but stacks differ between days.
let seed = [...new Date().toISOString().slice(0, 10)].reduce((a, ch) => a * 31 + ch.charCodeAt(0), 7) >>> 0;
const rand = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32);
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

const FACULTIES = { 234: 1, 236: 1, 94: 1, 95: 0.7, 96: 0.8, 97: 0.6, 44: 1, 46: 0.9, 84: 1, 85: 0.8, 86: 1, 336: 0.9, 337: 0.7, 338: 0.9, 314: 0.7, 315: 0.6, 104: 0.5, 106: 0.5, 114: 0.6, 116: 0.6, 324: 0.6, 214: 0.4, 64: 0.5, 54: 0.5, 274: 0.4 };
const mine = new Set([...ELECTIVES.map(e => e[0]), ...SEED_COURSES.map(s => s[1])]);
const electives = shuffle(ELECTIVES.filter(e => !have[e[0]] && find(e[0])).map(e => ({ code: e[0], kind: 'elective', label: `בחירה · רשימה ${LISTS[e[3]].short}` })));
const mandatory = shuffle(SEED_COURSES.filter(s => s[5] === 'mandatory' && s[0] > now && !have[s[1]] && find(s[1])).map(s => ({ code: s[1], kind: 'mandatory', label: `חובה · סמסטר ${s[0]} בתוכנית` })));
const outside = [];
for (const m of Object.values(cf)) for (const c of m.values()) {
  const g = c.general, code = short(g['מספר מקצוע']), w = FACULTIES[+code.slice(0, 3)];
  if (!w || mine.has(code) || have[code] || outside.some(o => o.code === code)) continue;
  if (String(g['סילבוס'] || '').length < 120 || (parseFloat(g['נקודות']) || 0) < 2) continue;
  outside.push({ code, kind: 'outside', label: 'מחוץ לפקולטה', w: w * (0.5 + rand()) });
}
outside.sort((a, b) => b.w - a.w);

// About half electives, a quarter each mandatory-ahead and outside; whatever runs out is filled from the rest.
const want = { elective: Math.ceil(COUNT / 2), mandatory: Math.floor(COUNT / 4), outside: COUNT - Math.ceil(COUNT / 2) - Math.floor(COUNT / 4) };
const pools = { elective: electives, mandatory, outside };
const picked = [];
for (const k of Object.keys(want)) picked.push(...pools[k].splice(0, want[k]));
for (const k of Object.keys(pools)) while (picked.length < COUNT && pools[k].length) picked.push(pools[k].shift());

const out = picked.map(p => {
  const hit = find(p.code), g = hit.g;
  return {
    code: p.code, kind: p.kind, status: p.label,
    name: g['שם מקצוע'], credits: parseFloat(g['נקודות']) || 0,
    offered: Object.keys(cf).filter(k => cf[k].has(toCode8(p.code))).sort().map(keyLabel).join(', '),
    prerequisites: g['מקצועות קדם'] ? prereqText(g['מקצועות קדם']) : 'none',
    unlocks: unlocks(p.code),
    syllabus: g['סילבוס'] || '',
  };
});
console.log(JSON.stringify({ student: { faculty: 'Mechanical Engineering, Technion', semester: now }, remaining: { elective: electives.length, mandatory: mandatory.length, outside: outside.length }, courses: out }, null, 2));
