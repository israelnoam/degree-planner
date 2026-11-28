// 💡 Course discovery: a card about one course you could take — what you learn in it and what it
// opens (jobs in Israeli industry, research and grad school, projects and startups, later courses).
// It pops up a few times a day when the app opens (at least DISC_GAP_H hours apart, at most
// DISC_PER_DAY a day), and the 💡 header button opens it any time.
//
// Pool: electives you haven't taken (more often from lists where you're still short), mandatory
// courses still ahead, and courses from other faculties (CheeseFork). You rate each card; your
// ratings steer later picks (similar words in the name and syllabus go up or down), and
// "not for me" never shows that course again.
//
// Cards are written by Claude from the CheeseFork syllabus (the API key in הגדרות AI), once per
// course, and kept as synced 'courseCard' records, so a course is paid for once. Without a key
// (or while Claude writes) the card shows the built-in facts.

const DISC_GAP_H = 3;        // hours between automatic pop-ups
const DISC_PER_DAY = 5;
const LS_DISC = 'pp_disc';   // { day, shown, last, next, recent: [codes], off } (this device)

// Faculties worth suggesting from outside Mechanical Engineering, with a weight.
const DISC_FACULTIES = {
  234: 1, 236: 1, 94: 1, 95: 0.7, 96: 0.8, 97: 0.6, 44: 1, 46: 0.9, 84: 1, 85: 0.8, 86: 1,
  336: 0.9, 337: 0.7, 338: 0.9, 314: 0.7, 315: 0.6, 104: 0.5, 106: 0.5, 114: 0.6, 116: 0.6,
  324: 0.6, 214: 0.4, 64: 0.5, 54: 0.5, 274: 0.4,
};
const ME_FACULTIES = [34, 35, 36];

let discBusy = false;
const discState = () => { try { return JSON.parse(lsGet(LS_DISC, '{}')) || {}; } catch { return {}; } };
const discSave = s => lsSet(LS_DISC, JSON.stringify(s));
const discRatings = () => Store.list('discRate');
const discRating = code => Store.get('discRate', code)?.rating || '';

// ---------- what we know about a course ----------
const discFaculty = code => +String(code).slice(0, 3);
function discInfo(code) {
  const mine = courseByCode(code);
  const el = ELECTIVE_BY_CODE[code];
  const cf = CF.find(code)?.course?.general || null;
  const name = mine?.name || el?.name || cf?.['שם מקצוע'] || code;
  const credits = +(mine?.credits || el?.credits || parseFloat(cf?.['נקודות']) || 0);
  let kind = 'outside', label = 'מחוץ לפקולטה';
  if (el) { kind = 'elective'; label = `בחירה · רשימה ${LISTS[el.list].short}`; }
  else if (mine && courseCat(mine) === 'mandatory') { kind = 'mandatory'; label = `חובה${mine.sem ? ` · ${semesterYearLabel(mine.sem)}` : ''}`; }
  else if (ME_FACULTIES.includes(discFaculty(code))) { kind = 'faculty'; label = 'בפקולטה'; }
  return { code, name, credits, kind, label, list: el?.list || '', cf, syllabus: cf?.['סילבוס'] || '', prereqs: cf?.['מקצועות קדם'] || '' };
}

// Courses that list this one as a prerequisite (from the CheeseFork semesters loaded).
function discUnlocks(code) {
  const c8 = toCode8(code), out = new Map();
  for (const map of Object.values(CF.data)) {
    for (const c of map.values()) {
      const g = c.general;
      if (String(g['מקצועות קדם'] || '').includes(c8)) out.set(g['מספר מקצוע'], g['שם מקצוע']);
    }
  }
  return [...out].map(([c, n]) => ({ code: oldCourseCode(c), name: n })).slice(0, 10);
}

// Elective lists where you're still short of the minimum number of courses.
function discShortLists() {
  const p = degreeProgress(), short = {};
  for (const [l, min] of Object.entries(DEGREE_RULES.minCourses)) {
    const b = p.get(l), have = b.courses.done.length + b.courses.now.length + b.courses.plan.length;
    if (have < min) short[l] = min - have;
  }
  return short;
}

// ---------- taste: word overlap with the courses you rated ----------
const DISC_STOP = new Set('של את על עם או גם כל זה זו הם הן לא כמו בין לפי אשר יותר מבוא נושאים הקורס קורס שיטות יסודות עקרונות כולל ניתוח'.split(' '));
function discWords(text) {
  return new Set(norm(String(text || '')).replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/)
    .map(w => w.replace(/^[והבלמשכ](?=\p{L}{4})/u, '')).filter(w => w.length >= 4 && !DISC_STOP.has(w)));
}
function discTaste() {
  const liked = [], disliked = [];
  for (const r of discRatings()) {
    const i = discInfo(r.id), words = discWords(`${i.name} ${i.name} ${i.syllabus} ${(Store.get('courseCard', r.id)?.card?.tags || []).join(' ')}`);
    (r.rating === 'no' ? disliked : liked).push(words);
  }
  return { liked, disliked };
}
function discAffinity(words, taste) {
  const sim = (a, b) => { if (!a.size || !b.size) return 0; let n = 0; for (const w of a) if (b.has(w)) n++; return n / Math.sqrt(a.size * b.size); };
  const best = list => list.reduce((m, w) => Math.max(m, sim(words, w)), 0);
  return best(taste.liked) - best(taste.disliked);
}

// ---------- picking the next course ----------
function discCandidates() {
  const st = discState();
  const recent = new Set(st.recent || []);
  const taken = new Set(courses().filter(c => c.status !== 'none').map(c => c.code));
  const skip = code => taken.has(code) || recent.has(code) || discRating(code) || isWished(code);
  const short = discShortLists();
  const out = [];
  // Electives not in your plan.
  for (const [code, , , list] of ELECTIVES) {
    if (skip(code) || courseByCode(code)) continue;
    out.push({ code, w: (short[list] ? 2.2 : 1) * (list === 'E' ? 0.7 : 1), pool: 'elective' });
  }
  // Mandatory courses still ahead.
  for (const c of courses()) {
    if (c.status !== 'none' || courseCat(c) !== 'mandatory' || skip(c.code)) continue;
    out.push({ code: c.code, w: 0.9, pool: 'mandatory' });
  }
  // Other faculties, from the CheeseFork semesters loaded (only courses with a syllabus).
  const outside = [];
  for (const map of Object.values(CF.data)) {
    for (const c of map.values()) {
      const g = c.general, code = oldCourseCode(g['מספר מקצוע']), fw = DISC_FACULTIES[discFaculty(code)];
      if (!fw || !g['סילבוס'] || String(g['סילבוס']).length < 120 || (parseFloat(g['נקודות']) || 0) < 2) continue;
      if (skip(code) || courseByCode(code) || ELECTIVE_BY_CODE[code] || outside.some(o => o.code === code)) continue;
      outside.push({ code, w: fw, pool: 'outside' });
    }
  }
  // Keep the outside pool from drowning the rest: together it weighs about as much as the electives.
  const elecW = out.filter(o => o.pool === 'elective').reduce((a, o) => a + o.w, 0) || 20;
  const outW = outside.reduce((a, o) => a + o.w, 0) || 1;
  outside.forEach(o => { o.w *= Math.min(1, (elecW * 0.8) / outW); });
  return [...out, ...outside];
}

function discPick(exclude = '') {
  const list = discCandidates().filter(c => c.code !== exclude);
  if (!list.length) return null;
  const taste = discTaste();
  if (taste.liked.length || taste.disliked.length) {
    for (const c of list) {
      const i = discInfo(c.code);
      c.w *= Math.exp(4 * discAffinity(discWords(`${i.name} ${i.name} ${i.syllabus}`), taste));
    }
  }
  let r = Math.random() * list.reduce((a, c) => a + c.w, 0);
  for (const c of list) { r -= c.w; if (r <= 0) return c.code; }
  return list[list.length - 1].code;
}

// ---------- the AI card ----------
const DISC_SCHEMA = {
  type: 'object', additionalProperties: false,
  required: ['hook', 'summary', 'topics', 'skills', 'industry', 'research', 'projects', 'unlocks', 'workload', 'why', 'tags'],
  properties: {
    hook: { type: 'string' },
    summary: { type: 'string' },
    topics: { type: 'array', items: { type: 'string' } },
    skills: { type: 'array', items: { type: 'string' } },
    industry: { type: 'array', items: { type: 'object', additionalProperties: false, required: ['area', 'examples'], properties: { area: { type: 'string' }, examples: { type: 'string' } } } },
    research: { type: 'string' },
    projects: { type: 'array', items: { type: 'string' } },
    unlocks: { type: 'string' },
    workload: { type: 'string' },
    why: { type: 'string' },
    tags: { type: 'array', items: { type: 'string' } },
  },
};
const DISC_SYSTEM = `You write short, vivid, accurate course-discovery cards, in Hebrew, for a Mechanical Engineering undergraduate at the Technion (Israel).
The goal: help the student discover courses they could take, understand what is really learned in each, and see which doors it opens.
Rules:
- Base "what you learn" on the official syllabus given. Do not invent topics that are not there.
- Opportunities: be concrete for Israel (sectors and well-known companies such as defense, medtech, semiconductors, energy, automotive/mobility, robotics startups), but name a company only when it really works in that field. Never invent Technion lab or professor names; describe research directions instead.
- "unlocks": which later courses, specializations or minors this leads into, using the course list given when relevant.
- "why": one or two sentences on why this course could matter for THIS student now (their degree status is given). Honest, not salesy; say so if it is a stretch.
- "workload": an honest estimate of difficulty and weekly load, marked as an estimate (for example "הערכה: ..."). You have no grade data.
- hook: one punchy sentence (max ~15 words). summary: 2-3 sentences. topics: 3-6 short items. skills: 3-5 short items. industry: 2-4 entries. projects: 2-3 ideas (final project, competition, startup, side project). tags: 3-6 short Hebrew topic words for matching (e.g. "רובוטיקה", "בקרה", "אנרגיה").
- Natural Hebrew, short sentences. Course and company names may stay in English.`;

function discPrompt(code) {
  const i = discInfo(code);
  const short = discShortLists();
  const unlocks = discUnlocks(code);
  const offered = CF.offeredIn(code).sort().map(cfKeyLabel).join(', ');
  const done = courses().filter(isComplete).map(c => c.name).slice(0, 60).join(', ');
  return `Course: ${i.name} (${code}), ${fmt(i.credits)} credits. Status for this student: ${i.label}.
${i.kind === 'outside' ? 'This course is from another faculty; mention whether it could count as a general/faculty elective (list ה׳) or toward a minor / "מרחיבים אופקים" track, without promising.' : ''}
Offered in: ${offered || 'unknown'}
Prerequisites: ${i.prereqs ? prereqText(i.prereqs) : 'none listed'}
Later courses that require it: ${unlocks.map(u => `${u.name} (${u.code})`).join(', ') || 'none found'}
Syllabus (official): ${i.syllabus || '(no syllabus available; rely on the course name and say the details are general)'}

Student: Mechanical Engineering, semester ${currentSemesterNumber()} of the degree.
Courses already completed: ${done || 'none yet'}
Elective lists still short (list: courses missing): ${Object.entries(short).map(([l, n]) => `${LISTS[l].short} ${n}`).join(', ') || 'none'}`;
}

async function discCard(code) {
  const saved = Store.get('courseCard', code);
  if (saved?.card) return saved.card;
  const card = await callClaudeJson(DISC_SYSTEM, discPrompt(code), DISC_SCHEMA);
  Store.put('courseCard', code, { code, card, at: Date.now() });
  return card;
}

// ---------- the dialog ----------
function discDialog() {
  let d = $('#discDlg');
  if (!d) {
    d = document.createElement('dialog');
    d.id = 'discDlg';
    d.className = 'disc-dlg';
    d.addEventListener('click', e => { if (e.target === d) d.close(); });
    document.body.append(d);
  }
  return d;
}

const discList = (items, cls = '') => items?.length ? `<ul class="disc-list ${cls}">${items.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : '';

function discHtml(code, card, state) {
  const i = discInfo(code);
  const unlocks = discUnlocks(code);
  const offered = CF.offeredIn(code).sort().map(cfKeyLabel).join(', ');
  const rated = discRating(code);
  const kindCls = { elective: 'elec', mandatory: 'mand', outside: 'out', faculty: 'elec' }[i.kind];
  const builtIn = `
    ${i.syllabus ? `<p class="disc-syl">${esc(i.syllabus.length > 420 ? i.syllabus.slice(0, 420) + '…' : i.syllabus)}</p>` : '<p class="muted">אין סילבוס ב-CheeseFork לקורס הזה.</p>'}
    ${unlocks.length ? `<p class="small"><b>🔓 פותח את:</b> ${unlocks.map(u => esc(u.name)).join(' · ')}</p>` : ''}`;
  const status = state === 'loading' ? '<p class="disc-status">✨ Claude כותב כרטיס מלא לקורס…</p>'
    : state === 'nokey' ? '<p class="disc-status muted small">💡 עם מפתח API בהגדרות AI, Claude יכתוב כאן כרטיס מלא: מה לומדים, אילו דלתות זה פותח בתעשייה ובמחקר, ורעיונות לפרויקטים.</p>'
    : state && state.error ? `<p class="disc-status small">⚠️ ${aiErrorHtml(state.error)}</p>` : '';
  const body = card ? `
    <p class="disc-hook">${esc(card.hook)}</p>
    <p>${esc(card.summary)}</p>
    <div class="disc-chips">${(card.topics || []).map(t => `<span class="chip">${esc(t)}</span>`).join('')}</div>
    ${card.why ? `<p class="disc-why">🎯 ${esc(card.why)}</p>` : ''}
    ${card.industry?.[0] ? `<p class="small"><b>💼 ${esc(card.industry[0].area)}:</b> ${esc(card.industry[0].examples)}</p>` : ''}
    <details class="disc-more"><summary>קרא עוד: הזדמנויות, פרויקטים ועומס</summary>
      <h4>🛠️ מה תדע לעשות</h4>${discList(card.skills)}
      <h4>💼 תעשייה בישראל</h4><ul class="disc-list">${(card.industry || []).map(x => `<li><b>${esc(x.area)}:</b> ${esc(x.examples)}</li>`).join('')}</ul>
      <h4>🔬 מחקר ותואר מתקדם</h4><p>${esc(card.research)}</p>
      <h4>🚀 פרויקטים ויזמות</h4>${discList(card.projects)}
      <h4>🔓 מה זה פותח בתואר</h4><p>${esc(card.unlocks)}</p>
      <h4>⏱️ עומס</h4><p>${esc(card.workload)}</p>
      <h4>📖 הסילבוס הרשמי</h4>${builtIn}
      ${i.prereqs ? `<div class="pq-line small"><b>דרישות קדם:</b> ${prereqHtml(i.prereqs)}</div>` : ''}
      ${offered ? `<p class="muted small">נפתח ב: ${esc(offered)}</p>` : ''}
    </details>` : `${builtIn}
    ${i.prereqs ? `<div class="pq-line small"><b>דרישות קדם:</b> ${prereqHtml(i.prereqs)}</div>` : ''}
    ${offered ? `<p class="muted small">נפתח ב: ${esc(offered)}</p>` : ''}`;
  const canWish = i.kind !== 'mandatory' && !courseByCode(code);
  return `
    <div class="disc-top"><span class="disc-kicker">💡 קורס שכדאי להכיר</span><button type="button" class="btn small" data-dclose aria-label="סגור">✕</button></div>
    <h2 class="disc-title">${esc(i.name)}</h2>
    <div class="disc-meta"><span class="disc-tag ${kindCls}">${esc(i.label)}</span><span class="muted small" dir="ltr">${esc(code)}</span>${i.credits ? `<span class="muted small">${fmt(i.credits)} נק״ז</span>` : ''}
      <a class="small" href="https://cheesefork.cf/course/${esc(code)}" target="_blank" rel="noopener">CheeseFork ↗</a></div>
    ${status}${body}
    <div class="disc-ask">
      <b>מעניין אותך?</b>
      <div class="row wrap">
        <button type="button" class="btn ${rated === 'no' ? 'on' : ''}" data-drate="no" title="לא יופיע שוב, וקורסים דומים יופיעו פחות">👎 לא בשבילי</button>
        <button type="button" class="btn ${rated === 'yes' ? 'on' : ''}" data-drate="yes" title="קורסים דומים יופיעו יותר">🙂 מעניין</button>
        ${canWish ? `<button type="button" class="btn primary ${rated === 'wish' ? 'on' : ''}" data-drate="wish">⭐ מעניין, לרשימת המשאלות</button>` : ''}
      </div>
    </div>
    <div class="disc-foot">
      <button type="button" class="btn small" data-dnext>⏭️ קורס אחר</button>
      <button type="button" class="btn small" data-dmine>הדירוגים שלי (${discRatings().length})</button>
      <label class="check small muted"><input type="checkbox" data-dauto ${discState().off ? '' : 'checked'}> להציג אוטומטית בפתיחה (עד ${DISC_PER_DAY} ביום)</label>
    </div>`;
}

async function discShow(code = '') {
  if (discBusy) return;
  code = code || discState().next || '';
  if (!code || discRating(code) || isWished(code)) {
    await CF.loadRecent().catch(() => {});
    code = discPick();
  }
  if (!code) return toast('לא מצאתי עוד קורסים להציע 🙂');
  const st = discState();
  st.recent = [code, ...(st.recent || []).filter(c => c !== code)].slice(0, 40);
  st.next = '';
  discSave(st);
  const d = discDialog();
  const draw = (card, state) => { d.innerHTML = discHtml(code, card, state); discBind(d, code); };
  const saved = Store.get('courseCard', code)?.card;
  draw(saved, saved ? '' : claudeKey() ? 'loading' : 'nokey');
  if (!d.open) d.showModal();
  if (!saved && claudeKey()) {
    discBusy = true;
    try { const card = await discCard(code); if (d.open) draw(card, ''); }
    catch (e) { console.warn('[discover]', e); if (d.open) draw(null, { error: e }); }
    finally { discBusy = false; }
  }
  discPrefetch(code);
}

// Write the next card in the background, so the next pop-up opens with it ready.
async function discPrefetch(current) {
  if (!claudeKey() || discState().next) return;
  const next = discPick(current);
  if (!next) return;
  const st = discState(); st.next = next; discSave(st);
  if (Store.get('courseCard', next)) return;
  try { await discCard(next); } catch (e) { console.warn('[discover] prefetch', e); }
}

function discBind(d, code) {
  $('[data-dclose]', d).onclick = () => d.close();
  $('[data-dnext]', d).onclick = () => discShow(discPick(code) || '');
  $('[data-dmine]', d).onclick = () => discMine(d);
  $('[data-dauto]', d).onchange = e => { const st = discState(); st.off = !e.target.checked; discSave(st); toast(st.off ? 'לא יופיע אוטומטית. כפתור 💡 למעלה עדיין פותח אותו.' : 'יופיע כמה פעמים ביום בפתיחה'); };
  $$('[data-drate]', d).forEach(b => b.onclick = () => {
    const rating = b.dataset.drate;
    Store.put('discRate', code, { rating, at: Date.now() });
    if (rating === 'wish' && !isWished(code)) addWish(code, courseInfo(code) || { code, name: discInfo(code).name, credits: discInfo(code).credits, list: '' });
    else if (rating !== 'wish') toast(rating === 'no' ? 'לא יופיע שוב. קורסים דומים יופיעו פחות.' : 'נרשם. קורסים דומים יופיעו יותר.');
    discShow(discPick(code) || '');
  });
}

function discMine(d) {
  const list = discRatings().sort((a, b) => (b.at || 0) - (a.at || 0));
  const lab = { yes: '🙂 מעניין', wish: '⭐ במשאלות', no: '👎 לא בשבילי' };
  d.innerHTML = `
    <div class="disc-top"><span class="disc-kicker">💡 הדירוגים שלי</span><button type="button" class="btn small" data-dclose aria-label="סגור">✕</button></div>
    <p class="muted small">הדירוגים קובעים אילו קורסים יוצעו. מחיקה מחזירה את הקורס למאגר.</p>
    ${list.length ? `<div class="disc-rates">${list.map(r => `<div class="disc-rate"><span class="grow">${esc(discInfo(r.id).name)} <small class="muted">${esc(r.id)}</small></span>
      <small>${lab[r.rating] || ''}</small><button type="button" class="btn small" data-dshow="${esc(r.id)}">הצג</button><button type="button" class="btn small" data-dunrate="${esc(r.id)}" aria-label="מחק דירוג">✕</button></div>`).join('')}</div>`
      : '<p class="muted">עוד לא דירגת קורסים.</p>'}
    <div class="disc-foot"><button type="button" class="btn primary small" data-dback>← לקורס הבא</button>${list.length ? '<button type="button" class="btn small" data-dreset>אפס הכול</button>' : ''}</div>`;
  $('[data-dclose]', d).onclick = () => d.close();
  $('[data-dback]', d).onclick = () => discShow();
  $('[data-dreset]', d)?.addEventListener('click', () => { if (confirm('למחוק את כל הדירוגים?')) { list.forEach(r => Store.remove('discRate', r.id)); discMine(d); } });
  $$('[data-dunrate]', d).forEach(b => b.onclick = () => { Store.remove('discRate', b.dataset.dunrate); discMine(d); });
  $$('[data-dshow]', d).forEach(b => b.onclick = () => discShow(b.dataset.dshow));
}

// ---------- automatic pop-up ----------
function discMaybeAuto() {
  const st = discState();
  if (st.off || document.hidden) return;
  if ($$('dialog[open]').length || $('#bootError') || $('.tour')) return;
  if (typeof welcomeParam !== 'undefined' && welcomeParam) return;
  if (!courses().length) return;
  const today = ymd(new Date());
  const shown = st.day === today ? st.shown || 0 : 0;
  if (shown >= DISC_PER_DAY || Date.now() - (st.last || 0) < DISC_GAP_H * 3600e3) return;
  st.day = today; st.shown = shown + 1; st.last = Date.now();
  discSave(st);
  discShow();
}

function initDiscover() {
  const bell = $('#xBell');
  if (bell && !$('#xDisc')) {
    const b = document.createElement('button');
    b.id = 'xDisc'; b.type = 'button'; b.className = 'hbtn'; b.title = 'גלה קורס'; b.textContent = '💡';
    b.onclick = () => discShow();
    bell.before(b);
  }
  // A few seconds after start (after the first screen and CheeseFork), and when the window
  // comes back after a while.
  setTimeout(() => CF.loadRecent().catch(() => {}).then(discMaybeAuto), 4000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) setTimeout(discMaybeAuto, 1500); });
}
window.addEventListener('DOMContentLoaded', () => { try { initDiscover(); } catch (e) { console.error('[discover]', e); } });
