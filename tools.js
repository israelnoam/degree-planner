// 🧰 Tools tab: Technion sites (pin / hide / search / your own links), links for each
// course you're taking, the Pangea (פנגייה) summaries, and "my apps" (the formula sheet).

const TOOL_LINKS = [
  // [id, group, title, description, url, emoji, brand colour, own logo file (optional)]
  ['moodle', 'study', 'Moodle', 'אתרי הקורסים: חומרים, הגשות והודעות', 'https://moodle26.technion.ac.il', '📚', '#f98012', 'icons/logos/moodle.png'],
  ['panopto', 'study', 'Panopto', 'הקלטות הרצאות ותרגולים', 'https://panoptotech.cloud.panopto.eu', '🎬', '#36b37e'],
  ['cheesefork', 'study', 'CheeseFork', 'בניית מערכת שעות, מועדי בחינות וחוות דעת', 'https://cheesefork.cf', '🧀', '#f2c94c'],
  ['pangea', 'study', 'פנגייה', 'סיכומים ודפי נוסחאות של סטודנטים, לפי קורס', 'https://idofangbentov.uk', '💧', '#3b82f6'],
  ['zoom', 'study', 'Zoom טכניון', 'שיעורים ושעות קבלה בזום', 'https://technion.zoom.us', '🎥', '#2d8cff'],
  ['library', 'study', 'הספרייה המרכזית', 'מאגרים, ספרים ובחינות קודמות', 'https://library.technion.ac.il/he/', '🏛️', '#7c5cff'],
  ['bookme', 'study', 'BookMe', 'הזמנת חדרי לימוד בקמפוס', 'https://bookme.technion.ac.il/booked/Web/calendar.php', '🚪', '#14b8a6'],

  ['grades', 'admin', 'ציונים', 'ציונים, סריקות מבחנים וערעורים', 'https://grades.technion.ac.il', '💯', '#ef4444'],
  ['sap', 'admin', 'SAP · שירותים לסטודנט', 'אישורים, תדפיס ציונים וכרטיס נבחן', 'https://portalex.technion.ac.il/irj/portal/external', '🧾', '#0a6ed1'],
  ['catalog', 'admin', 'קטלוג הקורסים', 'סילבוס, דרישות קדם ונקודות של כל קורס', 'https://students.technion.ac.il', '🔎', '#64748b'],
  ['ugportal', 'admin', 'לימודי הסמכה', 'רישום לקורסים, נהלים, בקשות וטפסים', 'https://ugportal.technion.ac.il', '📝', '#0f766e'],
  ['faculty', 'admin', 'הפקולטה להנדסת מכונות', 'אתר הפקולטה: מזכירות, תוכניות לימודים והודעות', 'https://meeng.technion.ac.il', '⚙️', '#1e3a8a'],

  ['mail', 'campus', 'דואר טכניון', 'תיבת הדואר של הקמפוס (Outlook)', 'https://outlook.office.com/mail', '✉️', '#0078d4'],
  ['software', 'campus', 'תוכנות לסטודנטים', 'MATLAB, SolidWorks, Office ועוד, בחינם', 'https://cis.technion.ac.il/software/', '💿', '#475569'],
  ['map', 'campus', 'מפת הקמפוס', 'מציאת בניינים וחדרים', 'https://experience.arcgis.com/experience/27fc08af23f646b396852c7b5b287e69/', '🗺️', '#16a34a'],
  ['phonebook', 'campus', 'ספר טלפונים', 'אנשי סגל ויחידות', 'https://my.technion.ac.il/phonebook', '☎️', '#78716c'],
  ['sport', 'campus', 'מרכז הספורט', 'מנוי, חוגים ושעות פתיחה', 'https://www.sport-tc.com/', '🏋️', '#ea580c'],
  ['asat', 'campus', 'אגודת הסטודנטים', 'זכויות סטודנטים, מלגות ואירועים', 'https://www.asat.org.il/', '🤝', '#db2777'],

  ['desmos', 'calc', 'Desmos', 'מחשבון גרפי: שרטוט פונקציות, סליידרים ונקודות', 'https://www.desmos.com/calculator', '📈', '#2f7d32'],
  ['desmos3d', 'calc', 'Desmos 3D', 'שרטוט משטחים, עקומות ווקטורים במרחב', 'https://www.desmos.com/3d', '🧊', '#2f7d32'],
  ['video-compressor', 'calc', 'מכווץ וידאו', 'הקטנת קבצי וידאו בדפדפן, בלי העלאה לשרת', 'https://openreplay.com/tools/video-compressor/', '🗜️', '#6d28d9'],

  ['studies', 'learn', 'Studies', 'שיעורים ותרגול בקורסי הנדסה ומתמטיקה', 'https://studies.co.il/', '🎓', '#0ea5e9'],
  ['gool', 'learn', 'GOOL · הנדסת מכונות', 'קורסים מוקלטים לקורסי הנדסת מכונות בטכניון', 'https://www.gool.co.il/%D7%94%D7%98%D7%9B%D7%A0%D7%99%D7%95%D7%9F/%D7%94%D7%A0%D7%93%D7%A1%D7%AA-%D7%9E%D7%9B%D7%95%D7%A0%D7%95%D7%AA', '🎯', '#e11d48'],
  ['heshbonia', 'learn', 'חשבוניה', 'שיעורים ופתרונות בחדו״א ובמתמטיקה', 'https://heshbonia.com/28151-2/', '➗', '#f59e0b'],

  ['atidim-career', 'career', 'קריירה · עתידים', 'הפלטפורמה של רכזת הקריירה: מדריך, דגשים לקו״ח וראיונות', 'https://careeratidim2.netlify.app', '🚀', '#0284c7'],
  ['gitready', 'career', 'GitReady', 'סידור הפרויקטים שלך ב-GitHub לתיק עבודות', 'https://gitready-alpha.vercel.app/', '🐙', '#24292f'],
];
const FORMULA_HUB_URL = 'https://claude.ai/artifact/XdbXJPTNcuydiuWS365pbc';
// The sheet PDFs are found in Drive on their own (SheetDrive, below). These file ids are what
// the button opens until Drive was searched on this device.
const SKILL_SHEETS = {
  '034035': '1a8UCpG_gMMUOtEEUNjAFHeoXRWV3kXxH',
  '034053': '1V3iZysr6VvLNiBsmBZ4Dm9usuWxe9Hjd',
  '104228': '1p0J0icrh5q0BaKBkCgy1J9IxgZn4r0bd',
  '114075': '1YGap1nNGCGsfPaW_rKgn7AtOW14IxZu4',
};
// Each course's topic videos (made by the Claude skill "study-media"): the Drive folder
// "סרטונים נושאיים" inside the course's folder. Found on their own too (VideoDrive, below).
const SKILL_VIDEOS = {
  '034035': '1vF6X_KpbMko2V6HIMPo4IggUnW3hfISb',
  '034053': '1RYPGx5PXP6pI1fJ9WV4_e5iquPDT-4oe',
  '104228': '1acmNMdDDterPEw9-jPX8PNfdIH3xpp_U',
  '114075': '1SRF-SDjgelyvmeJFQUDLLP-vEzqCMKrp',
};
const TOOL_GROUPS = { pinned: '📌 מוצמדים', study: '📖 לימודים', learn: '🎓 שיעורים ועזרה בלימודים', calc: '🧮 מחשבונים וכלי עזר', admin: '🧾 מנהלה וציונים', campus: '🏫 קמפוס ושירותים', career: '💼 קריירה', mine: '⭐ הקישורים שלי' };

let toolsQuery = '';
let toolsShowHidden = false;

const toolsPrefs = () => ({ pinned: settings().toolsPinned || [], hidden: settings().toolsHidden || [] });
const customLinks = () => Store.list('link').sort((a, b) => (a.u || 0) - (b.u || 0));
function allToolLinks() {
  const base = TOOL_LINKS.map(([id, group, title, desc, url, emoji, color, logo]) => ({ id, group, title, desc, url, emoji, color, logo }));
  return base.concat(customLinks().map(l => ({ id: 'my:' + l.id, rid: l.id, group: 'mine', title: l.title, desc: l.desc || '', url: l.url, emoji: l.emoji || '🔗', color: '#64748b' })));
}

function toolLogo(l) {
  // The site's own icon is the most recognisable; the emoji tile shows if it can't load.
  let host = '';
  try { host = new URL(l.url).hostname; } catch {}
  const src = l.logo || (host ? `https://www.google.com/s2/favicons?domain=${host}&sz=64` : '');
  return `<span class="tl-logo" style="--brand:${esc(l.color)}"><span class="tl-emoji">${esc(l.emoji)}</span>${src ? `<img src="${esc(src)}" alt="">` : ''}</span>`;
}
// Google answers unknown sites with a 16px globe: keep the emoji then. (No inline handlers: CSP.)
function bindToolLogos(root) {
  $$('.tl-logo img', root).forEach(img => {
    const done = () => { if (img.naturalWidth > 16) img.parentNode.classList.add('has-img'); else img.remove(); };
    if (img.complete) done(); else { img.onload = done; img.onerror = () => img.remove(); }
  });
}

function toolCard(l, prefs) {
  const pinned = prefs.pinned.includes(l.id), hidden = prefs.hidden.includes(l.id);
  return `<div class="tl-card ${hidden ? 'is-hidden' : ''}" style="--brand:${esc(l.color)}">
    <a class="tl-main" href="${esc(l.url)}" target="_blank" rel="noopener">
      ${toolLogo(l)}
      <span class="tl-text"><b>${esc(l.title)}</b><small>${esc(l.desc)}</small></span>
    </a>
    <div class="tl-acts">
      <button type="button" class="${pinned ? 'on' : ''}" data-tpin="${esc(l.id)}" title="${pinned ? 'בטל הצמדה' : 'הצמד למעלה'}">📌</button>
      <button type="button" data-thide="${esc(l.id)}" title="${hidden ? 'הצג שוב' : 'הסתר'}">${hidden ? '👁️' : '🙈'}</button>
      ${l.rid ? `<button type="button" data-tedit="${esc(l.rid)}" title="ערוך">✏️</button>` : ''}
    </div>
  </div>`;
}

function toolsMatch(...parts) {
  const q = toolsQuery.trim().toLowerCase();
  return !q || parts.some(p => String(p || '').toLowerCase().includes(q));
}

// 🤖 Formula sheets are built and updated by the Claude skill "formulas-sheet-creator". A web page
// can't run a skill itself, so this opens a new Claude chat with the request already written.
function sheetSkillDialog(code = '') {
  const list = courses(), active = list.filter(c => c.status === 'active');
  code ||= active[0]?.code || '';
  const opt = c => `<option value="${esc(c.code)}" ${c.code === code ? 'selected' : ''}>${esc(c.name)} (${esc(c.code)})</option>`;
  openModal(`<h2><img class="h-logo" src="icons/logos/claude.png" alt=""> נוסחאון עם Claude</h2>
    <p class="muted">נפתחת שיחה חדשה ב-Claude עם הבקשה כתובה, שמפעילה את הסקיל של הנוסחאון. נשאר רק לשלוח.</p>
    <label class="field"><span class="field-label">קורס</span><select name="course">
      ${active.length ? `<optgroup label="בלימוד">${active.map(opt).join('')}</optgroup>` : ''}
      <optgroup label="כל הקורסים">${list.filter(c => c.status !== 'active').map(opt).join('')}</optgroup></select></label>
    <label class="field"><span class="field-label">מה לעשות?</span><select name="mode"><option value="update">לעדכן את הנוסחאון הקיים</option><option value="new">לבנות נוסחאון חדש</option></select></label>
    <label class="field"><span class="field-label">דגשים (לא חובה)</span><textarea name="notes" rows="3"></textarea></label>
    <div class="actions"><button class="btn" value="cancel" formnovalidate>ביטול</button><button class="btn primary" value="go">פתח ב-Claude</button></div>`, (action, fd) => {
    const c = courseByCode(fd.get('course'));
    const notes = String(fd.get('notes') || '').trim();
    const text = `השתמש בסקיל formulas-sheet-creator ו${fd.get('mode') === 'new' ? 'בנה נוסחאון חדש' : 'עדכן את הנוסחאון'} לקורס ${c.name} (${c.code}). `
      + `קח את חומרי הקורס והנוסחאון הקיים מהדרייב, ושמור את ה-PDF בתיקיית "נוסחאון" של הקורס, על הקובץ הקיים.${notes ? ` דגשים: ${notes}` : ''}`;
    navigator.clipboard?.writeText(text).catch(() => {});
    window.open('https://claude.ai/new?q=' + encodeURIComponent(text), '_blank', 'noopener');
  }, form => { // a course that already has a sheet is updated; one without gets a new one
    const course = $('[name=course]', form), mode = $('[name=mode]', form);
    const pick = () => { mode.value = SheetDrive.id(course.value) ? 'update' : 'new'; };
    course.onchange = pick; pick();
  });
}

// 💬 Muse (Milo) on WhatsApp. The number stays in the synced settings, never in this public code.
function museOpen(change = false) {
  let link = settings().museLink;
  if (!link || change) {
    const v = (prompt('מספר הווטסאפ של מיוז (עם קידומת, למשל 972501234567), או קישור מלא לשיחה:', link || '') || '').trim();
    if (!v) return;
    link = /^https:\/\//.test(v) ? v : 'https://wa.me/' + v.replace(/\D/g, '').replace(/^0/, '972');
    Store.put('meta', 'settings', { museLink: link });
    render();
    return toast('הקישור נשמר. לחיצה נוספת תפתח את השיחה');
  }
  // WhatsApp doesn't allow showing a chat inside another page, so this opens the WhatsApp app
  // itself, straight on the chat, without the wa.me page in between.
  const phone = /^https:\/\/(?:wa\.me\/|(?:api|web)\.whatsapp\.com\/send\/?\?(?:.*&)?phone=)\+?(\d{8,15})(?!\d)/.exec(link)?.[1];
  if (!phone) return window.open(link, '_blank', 'noopener');
  let left = false;
  const gone = () => { left = true; };
  addEventListener('blur', gone, { once: true });
  document.addEventListener('visibilitychange', gone, { once: true });
  location.href = `whatsapp://send?phone=${phone}`;
  setTimeout(() => {
    removeEventListener('blur', gone);
    document.removeEventListener('visibilitychange', gone);
    if (left || $('dialog[open]')) return;
    openModal(`<h2><img class="h-logo" src="icons/logos/muse.svg" alt=""> שיחה עם מיוז</h2>
      <p>WhatsApp לא נפתח? ייתכן שהוא לא מותקן במכשיר הזה.</p>
      <div class="actions"><button class="btn" value="cancel">סגור</button><a class="btn primary" href="https://web.whatsapp.com/send?phone=${phone}" target="_blank" rel="noopener">פתח ב-WhatsApp Web</a></div>`, () => {});
  }, 3000);
}

// 💼 Jobs found by the daily search agent on the PC. It writes JOBS_FILE to Drive; the app only reads it.
const JOBS_FILE = 'degree-planner-jobs.json';
const LS_JOBS = 'pp_jobs_v1', LS_JOBS_SEEN = 'pp_jobs_seen_v1';
const Jobs = {
  triedAt: 0,
  list() { try { return JSON.parse(lsGet(LS_JOBS, '[]')) || []; } catch { return []; } },
  seen() { try { return new Set(JSON.parse(lsGet(LS_JOBS_SEEN, '[]'))); } catch { return new Set(); } },
  fresh() { const s = this.seen(); return this.list().filter(j => !s.has(j.link)); },
  markSeen() { lsSet(LS_JOBS_SEEN, JSON.stringify(this.list().map(j => j.link))); },
  async refresh() {
    if (Date.now() - this.triedAt < 10 * 60_000 || !NB.canRead() || !Sync.token() || !navigator.onLine) return;
    this.triedAt = Date.now();
    try {
      const [file] = await NB.listAll(`name = '${JOBS_FILE}' and trashed = false`, 'id,modifiedTime');
      if (!file) return;
      const data = await (await Sync.api(`${DRIVE_FILES}/${file.id}?alt=media`)).json();
      const jobs = (data.jobs || []).filter(j => /^https:\/\//.test(j.link || ''));
      if (JSON.stringify(jobs) === JSON.stringify(this.list())) return;
      const before = new Set(this.list().map(j => j.link));
      lsSet(LS_JOBS, JSON.stringify(jobs));
      const added = jobs.filter(j => !before.has(j.link) && !this.seen().has(j.link)).length;
      if (added && window.Notification && Notification.permission === 'granted')
        new Notification('💼 משרות סטודנט חדשות', { body: `${added} משרות חדשות בכלים`, icon: 'icons/icon-192.png', tag: 'jobs' });
      render();
    } catch {}
  },
};
// One block per job. desc, reqs and logo (a small data: image) are written by the agent's export
// script; without a logo the company's first letter is shown.
function jobCard(j, isNew) {
  const logo = /^data:image\/(png|webp|jpeg);base64,/.test(j.logo || '') ? j.logo : '';
  const reqs = Array.isArray(j.reqs) ? j.reqs : [];
  const posted = /^\d{4}-\d\d-\d\d$/.test(j.posted || '') ? j.posted.split('-').reverse().join('.') : j.posted;
  return `<article class="job">
    <div class="job-head">
      <span class="tl-logo tl-full ${logo ? 'has-img' : ''}" style="--brand:#7c3aed"><span class="tl-emoji">${esc([...(j.company || '?')][0])}</span>${logo ? `<img src="${esc(logo)}" alt="">` : ''}</span>
      <div class="job-name"><b><bdi>${esc(j.title)}</bdi></b><small class="muted"><bdi>${esc(j.company)}</bdi></small></div>
      ${isNew ? '<span class="tl-badge">חדש</span>' : ''}
    </div>
    <small class="muted">${[j.location && `📍 <bdi>${esc(j.location)}</bdi>`, posted && `🗓️ ${esc(posted)}`].filter(Boolean).join(' · ')}</small>
    ${j.desc ? `<p>${esc(j.desc)}</p>` : ''}
    ${reqs.length ? `<div><small class="muted">תנאים</small><ul>${reqs.map(r => `<li>${esc(r)}</li>`).join('')}</ul></div>` : ''}
    <a class="btn small primary" href="${esc(j.link)}" target="_blank" rel="noopener">למשרה ↗</a>
  </article>`;
}
function jobsDialog() {
  const seen = Jobs.seen(), jobs = Jobs.list().slice().reverse();
  openWide(`<h2>💼 משרות סטודנט</h2>
    ${jobs.length ? `<div class="jobs">${jobs.map(j => jobCard(j, !seen.has(j.link))).join('')}</div>`
      : '<p class="muted">עוד לא הגיעו משרות. החיפוש רץ במחשב בימים א׳–ה׳ בבוקר, ונדרש חיבור ל-Google עם גישה לדרייב.</p>'}${closeBtn}`);
  Jobs.markSeen();
}

function renderTools(root) {
  const prefs = toolsPrefs();
  const links = allToolLinks().filter(l => toolsMatch(l.title, l.desc, l.url));
  const visible = l => toolsShowHidden || !prefs.hidden.includes(l.id);
  const hiddenCount = prefs.hidden.length;
  const section = (key, list) => list.length ? `<h3 class="tl-group">${TOOL_GROUPS[key]}</h3><div class="tl-grid">${list.map(l => toolCard(l, prefs)).join('')}</div>` : '';
  const pinned = prefs.pinned.map(id => links.find(l => l.id === id)).filter(Boolean).filter(visible);
  const byGroup = g => links.filter(l => l.group === g && !prefs.pinned.includes(l.id) && visible(l));

  fsDropSeededSummary();
  const active = courses().filter(c => c.status === 'active' && toolsMatch(c.name, c.code));
  root.innerHTML = `
    <section class="panel tools-panel">
      <div class="toolbar">
        <div><h2>🧰 כלים</h2><p class="muted">כל אתרי הטכניון במקום אחד, קישורים לכל קורס, והאפליקציות שלך.</p></div>
        <div class="row wrap">
          <input id="toolsSearch" type="search" placeholder="🔍 חיפוש אתר או קורס…" value="${esc(toolsQuery)}" style="width:220px">
          <button class="btn tip" id="toolsAdd" type="button" aria-label="קישור משלי">＋</button>
          ${hiddenCount ? `<button class="btn ${toolsShowHidden ? 'on' : ''}" id="toolsHidden" type="button">${toolsShowHidden ? 'הסתר מוסתרים' : `הצג מוסתרים (${hiddenCount})`}</button>` : ''}
        </div>
      </div>

      <h3 class="tl-group">🧪 האפליקציות שלי</h3>
      <div class="tl-grid">
        <button type="button" class="tl-card tl-app" data-go="formula" style="--brand:#d97757">
          <span class="tl-main"><span class="tl-logo tl-full" style="--brand:#d97757"><span class="tl-emoji">📐</span><img src="icons/logos/claude.png" alt=""></span>
          <span class="tl-text"><b>נוסחאונים</b><small>בנייה ועדכון עם Claude, פתיחת ה-PDF של כל קורס ועריכה באפליקציה.</small></span></span>
        </button>
        <a class="tl-card tl-app" href="${esc(FORMULA_HUB_URL)}" target="_blank" rel="noopener" title="האתר שקלוד בנה. נפתח כשמחוברים לחשבון Claude שלך" style="--brand:#1d4ed8">
          <span class="tl-main"><span class="tl-logo" style="--brand:#1d4ed8"><span class="tl-emoji">🌐</span></span>
          <span class="tl-text"><b>ריכוזי נוסחאות</b><small>אתר אחד עם ריכוז הנוסחאות של כל הקורסים.</small></span></span>
        </a>
        <button type="button" class="tl-card tl-app" data-go="acal" style="--brand:#a855f7">
          <span class="tl-main"><span class="tl-logo" style="--brand:#a855f7"><span class="tl-emoji">🗓️</span></span>
          <span class="tl-text"><b>לוח שנה אקדמי</b><small>סמסטרים, חופשות ותקופות בחינות, עם לוח המבחנים שלך.</small></span></span>
        </button>
        <button type="button" class="tl-card tl-app" data-go="cv" style="--brand:#0f766e">
          <span class="tl-main"><span class="tl-logo" style="--brand:#0f766e"><span class="tl-emoji">📄</span></span>
          <span class="tl-text"><b>מחולל קורות חיים</b><small>פרופיל אחד וגרסה מותאמת לכל משרה, עם AI. ייבוא קו״ח קיים והשכלה מהתואר.</small></span></span>
        </button>
        <button type="button" class="tl-card tl-app" data-muse title="קליק ימני: שינוי המספר" style="--brand:#0064e0">
          <span class="tl-main"><span class="tl-logo" style="--brand:#0064e0"><span class="tl-emoji">💬</span><img src="icons/logos/muse.svg" alt=""></span>
          <span class="tl-text"><b>שיחה עם מיוז</b><small>פותח את השיחה באפליקציית WhatsApp.</small></span></span>
        </button>
        <button type="button" class="tl-card tl-app" data-jobs style="--brand:#7c3aed">
          <span class="tl-main"><span class="tl-logo has-emoji" style="--brand:#7c3aed"><span class="tl-emoji">💼</span></span>
          <span class="tl-text"><b>משרות סטודנט</b><small>מה שמצא הבוט היומי.</small></span></span>
          ${Jobs.fresh().length ? `<span class="tl-badge">${Jobs.fresh().length} חדשות</span>` : ''}
        </button>
      </div>

      ${pinned.length ? section('pinned', pinned) : ''}

      <h3 class="tl-group">📖 הקורסים שלי הסמסטר</h3>
      ${active.length ? `<div class="tl-courses">${active.map(courseToolsRow).join('')}</div>`
        : `<p class="muted">${toolsQuery ? 'אין קורס בלימוד שמתאים לחיפוש.' : 'סמן קורסים כ"בלימוד" במפת הקורסים, והקישורים שלהם (Moodle, Panopto, CheeseFork, פנגייה) יופיעו כאן.'}</p>`}

      ${['study', 'learn', 'calc', 'admin', 'campus', 'career', 'mine'].map(g => section(g, byGroup(g))).join('')}
      ${!links.length ? '<p class="muted">לא נמצאו אתרים שמתאימים לחיפוש.</p>' : ''}
    </section>`;

  bindToolLogos(root);
  const search = $('#toolsSearch', root);
  search.oninput = () => { toolsQuery = search.value; const pos = search.selectionStart; render(); const s = $('#toolsSearch'); s.focus(); s.setSelectionRange(pos, pos); };
  $('#toolsAdd', root).onclick = () => editCustomLink();
  $('[data-muse]', root).onclick = () => museOpen();
  $('[data-muse]', root).oncontextmenu = e => { e.preventDefault(); museOpen(true); };
  $('[data-jobs]', root).onclick = () => { jobsDialog(); $('[data-jobs] .tl-badge')?.remove(); };
  Jobs.refresh();
  if ($('#toolsHidden', root)) $('#toolsHidden', root).onclick = () => { toolsShowHidden = !toolsShowHidden; render(); };
  $$('[data-tpin]', root).forEach(b => b.onclick = () => toggleToolPref('toolsPinned', b.dataset.tpin));
  $$('[data-thide]', root).forEach(b => b.onclick = () => toggleToolPref('toolsHidden', b.dataset.thide));
  $$('[data-tedit]', root).forEach(b => b.onclick = () => editCustomLink(b.dataset.tedit));
  $$('[data-pzip]', root).forEach(b => b.onclick = () => pangeaZip(b.dataset.pzip, b));
  bindPanopto(root);
  $$('[data-syllabus]', root).forEach(b => { b.onclick = () => syllabusOpen(b.dataset.syllabus); b.oncontextmenu = e => { e.preventDefault(); syllabusDialog(b.dataset.syllabus); }; });
  // One study-materials menu open at a time (kept open through background redraws);
  // picking an item or clicking elsewhere closes it.
  $$('.tl-menu', root).forEach(d => d.ontoggle = () => {
    if (d.open) { toolsMenuOpen = d.dataset.menu; $$('.tl-menu[open]', root).forEach(o => { if (o !== d) o.open = false; }); }
    else if (toolsMenuOpen === d.dataset.menu) toolsMenuOpen = '';
  });
  $$('.tl-menu-list', root).forEach(l => l.addEventListener('click', e => { if (e.target.closest('a,button')) setTimeout(() => { l.parentNode.open = false; }, 0); }));
  if (!renderTools.outside) {
    renderTools.outside = true;
    document.addEventListener('click', e => { if (!e.target.closest('.tl-menu')) $$('.tl-menu[open]').forEach(d => { d.open = false; }); });
  }
  bindNbSection(root); // the course rows' "📓 מחברות" buttons, and keeping the notebook list fresh
  bindCdrive(root);
  $$('[data-summary]', root).forEach(b => b.onclick = () => courseSummaryDialog(b.dataset.summary));
  $$('[data-sheetpdf]', root).forEach(b => {
    b.onclick = () => sheetPdfOpen(SheetDrive.id(b.dataset.sheetpdf), 'נוסחאון · ' + (courseByCode(b.dataset.sheetpdf)?.name || ''));
    SheetPdf.prefetch(SheetDrive.id(b.dataset.sheetpdf)); // so it opens at once, offline too
  });
  const activeCodes = courses().filter(c => c.status === 'active').map(c => c.code);
  const redraw = () => { if (currentView === 'tools') render(); };
  SheetDrive.refreshIfStale(activeCodes, redraw);
  VideoDrive.refreshIfStale(activeCodes, redraw);
  $$('[data-opensheet]', root).forEach(b => b.onclick = () => { fsOpenId = b.dataset.opensheet; go('formula'); });
  $$('[data-newsheet]', root).forEach(b => b.onclick = () => sheetSkillDialog(b.dataset.newsheet));

  // Fill in the Pangea links once the site's index arrives.
  // (Redraw only if the index really arrived, and not from inside the promise: no redraw loop.)
  if (active.length && !Pangea.index) Pangea.load().then(() => { if (Pangea.index && currentView === 'tools') setTimeout(render, 0); }).catch(() => {});
}

function toggleToolPref(key, id) {
  const list = settings()[key] || [];
  Store.put('meta', 'settings', { [key]: list.includes(id) ? list.filter(x => x !== id) : [...list, id] });
  render();
}

function editCustomLink(rid) {
  const l = rid ? Store.get('link', rid) : null;
  openModal(`
    <h2>${l ? '✏️ עריכת קישור' : '＋ קישור משלי'}</h2>
    <label class="field"><span class="field-label">שם</span><input name="title" required value="${esc(l?.title || '')}" placeholder="למשל: קבוצת הלימוד בדרייב"></label>
    <label class="field"><span class="field-label">כתובת</span><input name="url" type="url" required dir="ltr" value="${esc(l?.url || '')}" placeholder="https://"></label>
    <label class="field"><span class="field-label">תיאור קצר (לא חובה)</span><input name="desc" value="${esc(l?.desc || '')}"></label>
    <label class="field"><span class="field-label">אימוג׳י (אם אין לוגו)</span><input name="emoji" value="${esc(l?.emoji || '🔗')}" style="width:80px"></label>
    <div class="actions">
      ${l ? '<button class="btn danger" value="delete" formnovalidate>מחק</button>' : ''}
      <button class="btn" value="cancel" formnovalidate>ביטול</button>
      <button class="btn primary" value="save">שמור</button>
    </div>`, (action, fd) => {
    const id = rid || uid();
    if (action === 'delete') { Store.remove?.('link', id); render(); return; }
    let url = String(fd.get('url') || '').trim();
    if (url && !/^https?:\/\//i.test(url)) url = 'https://' + url;
    Store.put('link', id, { title: String(fd.get('title')).trim(), url, desc: String(fd.get('desc') || '').trim(), emoji: String(fd.get('emoji') || '🔗').trim() });
    render();
  });
}

let toolsMenuOpen = ''; // the course whose 📚 menu is open

// One row per course you're taking: the course's own pages on each site, and its study
// materials (Drive, notebooks, Pangea) folded into one menu.
function courseToolsRow(c) {
  const c8 = toCode8(c.code);
  const pg = Pangea.course(c.code);
  const sheet = Store.list('sheet').find(s => s.course === c.code && !fsIsSeededSummary(s));
  const nbCount = NB.countFor(c.code);
  const nbSug = nbSuggestedFor(c.code).length;
  const a = (label, url, extra = '') => `<a class="btn small" href="${esc(url)}" target="_blank" rel="noopener" ${extra}>${label}</a>`;
  // Panopto: the first time, ask for the course's folder; from then on open it directly
  // (right-click changes it).
  const panopto = c.panopto
    ? a('🎬 Panopto', panoptoUrl(c), `data-pchange="${esc(c.code)}" title="ההקלטות של הקורס. קליק ימני: שינוי התיקייה"`)
    : `<button type="button" class="btn small" data-pfolder="${esc(c.code)}" title="בפעם הראשונה: הדבק את הקישור לתיקיית הקורס ב-Panopto">🎬 Panopto</button>`;
  const materials = [
    COURSE_SUMMARIES[c.code] ? `<button type="button" class="btn small" data-summary="${esc(c.code)}">📐 ריכוז נוסחאות</button>` : '',
    cdriveButtons(c),
    nbCount ? `<button type="button" class="btn small" data-nbopen="${esc(c.code)}">📓 מחברות (${nbCount})</button>` : '',
    `<button type="button" class="btn small ${nbSug ? 'primary' : ''}" data-nblink="${esc(c.code)}" title="בחירת תיקיות ה-Notability של הקורס">🔗 שיוך מחברות${nbSug ? ` (${nbSug} מוצעות)` : ''}</button>`,
    pg ? a('💧 פנגייה', pg.root, `title="${pg.pages.length} דפי סיכום"`) : '',
    pg ? `<button type="button" class="btn small" data-pzip="${esc(c.code)}" title="מוריד את כל ${pg.pages.length} הדפים של הקורס, כל דף כ-PDF, בקובץ ZIP אחד">⬇️ ZIP פנגייה (${pg.pages.length})</button>` : '',
    !pg && !Pangea.index ? '<span class="muted small">💧 בודק בפנגייה…</span>' : '',
  ].filter(Boolean);
  return `<div class="tl-course">
    <div class="tl-cname"><b>${esc(c.name)}</b> <small class="muted" dir="ltr">${esc(c.code)}</small></div>
    <div class="link-row">
      ${a('<img class="btn-logo" src="icons/logos/moodle.png" alt=""> Moodle', `https://moodle26.technion.ac.il/course/search.php?search=${c8}`)}
      ${panopto}
      ${a('🧀 CheeseFork', `https://cheesefork.cf/course/${c.code}`)}
      <button type="button" class="btn small" data-syllabus="${esc(c.code)}" title="פותח את קובץ הסילבוס של הקורס (שהעלית, או מתיקיית הדרייב). קליק ימני: העלאה / החלפה">📖 סילבוס</button>
      <details class="tl-menu" data-menu="${esc(c.code)}" ${toolsMenuOpen === c.code ? 'open' : ''}>
        <summary class="btn small">📚 חומרי לימוד${nbSug ? ' <span class="nb-sug" title="יש תיקיות Notability מוצעות לשיוך">חדש</span>' : ''} ▾</summary>
        <div class="tl-menu-list">${materials.join('')}</div>
      </details>
      ${SheetDrive.id(c.code) ? `<button type="button" class="btn small" data-sheetpdf="${esc(c.code)}" title="קובץ ה-PDF של הנוסחאון. נשמר במכשיר ונפתח כאן באפליקציה">📐 הנוסחאון</button>`
        : sheet ? `<button type="button" class="btn small" data-opensheet="${esc(sheet.id)}">📐 הנוסחאון</button>`
        : `<button type="button" class="btn small" data-newsheet="${esc(c.code)}">📐 נוסחאון חדש</button>`}
      ${VideoDrive.id(c.code) ? a('🎞️ סרטונים', `https://drive.google.com/drive/folders/${VideoDrive.id(c.code)}`, 'title="הסרטונים הנושאיים של הקורס, בתיקייה בדרייב"') : ''}
    </div>
  </div>`;
}

// ---------- the course's formula sheet (PDF) ----------
// Downloaded from Drive and kept on this device; downloaded again only when the file changed.
const SheetPdf = {
  db() {
    this._db ||= new Promise((ok, no) => {
      const r = indexedDB.open('pp_sheetpdf', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('f');
      r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error);
    });
    return this._db;
  },
  async tx(mode, fn) {
    const db = await this.db();
    return new Promise((ok, no) => { const q = fn(db.transaction('f', mode).objectStore('f')); q.onsuccess = () => ok(q.result); q.onerror = () => no(q.error); });
  },
  saved(id) { return this.tx('readonly', s => s.get(id)).catch(() => null); },
  canRead() { return Sync.connected && (Sync.hasScope('driveRead') || Sync.hasScope('driveWrite')); },
  // The newest copy: Drive's when it can be asked, else the one saved here.
  async get(id) {
    const old = await this.saved(id);
    if (!Sync.token() || !this.canRead() || !navigator.onLine) return old;
    try {
      const { modifiedTime } = await (await Sync.api(`${DRIVE_FILES}/${id}?fields=modifiedTime`)).json();
      if (old?.mod === modifiedTime) return old;
      const blob = await (await Sync.api(`${DRIVE_FILES}/${id}?alt=media`)).blob();
      const rec = { mod: modifiedTime, blob: new Blob([blob], { type: 'application/pdf' }) };
      await this.tx('readwrite', s => s.put(rec, id)).catch(() => {});
      return rec;
    } catch (e) {
      if (old) return old;
      throw e;
    }
  },
  triedAt: {},
  prefetch(id) {
    if (!Sync.token() || !this.canRead() || Date.now() - (this.triedAt[id] || 0) < 10 * 60_000) return;
    this.triedAt[id] = Date.now();
    this.get(id).catch(() => {});
  },
};

// The folders called `name` that sit inside a course's Drive folder (the one with the course
// number in its name): { code: [folderId] }.
async function courseSubfolders(name, codes) {
  const folders = await NB.listAll(`name = '${name}' and mimeType = '${NB_FOLDER}' and trashed = false`, 'id,parents');
  const found = {};
  for (const parent of new Set(folders.flatMap(f => f.parents || []))) {
    const course = await (await Sync.api(`${DRIVE_FILES}/${parent}?fields=name`)).json();
    const code = codes.find(c => new RegExp(`(?<!\\d)(${c}|${toCode8(c)})(?!\\d)`).test(course.name));
    if (code) (found[code] ||= []).push(...folders.filter(f => f.parents?.includes(parent)).map(f => f.id));
  }
  return found;
}

// Which PDF is each course's sheet: looked up in Drive, in the folder "נוסחאון" inside the
// course's folder (the one with the course number in its name), so a new sheet shows up
// without changing the app. A file named "נוסחאון…" wins over "ריכוז נוסחאות…", which wins
// over any other PDF; among equals, the newest.
const LS_SHEETS = 'pp_sheets_v1';
const SheetDrive = {
  cache: null, // { code: fileId }
  loading: null,
  triedAt: 0,
  load() { if (!this.cache) { try { this.cache = JSON.parse(lsGet(LS_SHEETS, '{}')) || {}; } catch { this.cache = {}; } } return this.cache; },
  id(code) { return this.load()[code] || SKILL_SHEETS[code]; },
  pick(files) {
    const rank = f => f.name.startsWith('נוסחאון') ? 0 : f.name.startsWith('ריכוז נוסחאות') ? 1 : 2;
    return files.sort((a, b) => rank(a) - rank(b) || b.modifiedTime.localeCompare(a.modifiedTime))[0]?.id;
  },
  async scan(codes) {
    const found = {};
    for (const [code, ids] of Object.entries(await courseSubfolders('נוסחאון', codes))) {
      const inside = ids.map(id => `'${id}' in parents`).join(' or ');
      found[code] = await NB.listAll(`(${inside}) and mimeType = 'application/pdf' and trashed = false`, 'id,name,modifiedTime');
    }
    return Object.fromEntries(Object.entries(found).map(([code, files]) => [code, this.pick(files)]).filter(([, id]) => id));
  },
  // At most once in 10 minutes; onChange only when some course's sheet became another file.
  refreshIfStale(codes, onChange) {
    if (!codes.length || this.loading || Date.now() - this.triedAt < NB_STALE_MS) return;
    if (!(SheetPdf.canRead() || NB.canRead()) || !Sync.token() || !navigator.onLine) return;
    this.triedAt = Date.now();
    this.loading = this.scan(codes).then(found => {
      const before = codes.map(c => this.id(c)).join();
      this.cache = found;
      lsSet(LS_SHEETS, JSON.stringify(found));
      if (codes.map(c => this.id(c)).join() !== before) setTimeout(onChange, 0);
    }).catch(() => {}).finally(() => { this.loading = null; });
  },
};

// Where each course's videos folder is, so a course's first video shows its button on its own.
const LS_VIDEOS = 'pp_videos_v1';
const VideoDrive = {
  cache: null, // { code: folderId }
  loading: null,
  triedAt: 0,
  load() { if (!this.cache) { try { this.cache = JSON.parse(lsGet(LS_VIDEOS, '{}')) || {}; } catch { this.cache = {}; } } return this.cache; },
  id(code) { return this.load()[code] || SKILL_VIDEOS[code]; },
  refreshIfStale(codes, onChange) {
    if (!codes.length || this.loading || Date.now() - this.triedAt < NB_STALE_MS) return;
    if (!(SheetPdf.canRead() || NB.canRead()) || !Sync.token() || !navigator.onLine) return;
    this.triedAt = Date.now();
    this.loading = courseSubfolders('סרטונים נושאיים', codes).then(found => {
      const before = codes.map(c => this.id(c)).join();
      this.cache = Object.fromEntries(Object.entries(found).map(([code, ids]) => [code, ids[0]]));
      lsSet(LS_VIDEOS, JSON.stringify(this.cache));
      if (codes.map(c => this.id(c)).join() !== before) setTimeout(onChange, 0);
    }).catch(() => {}).finally(() => { this.loading = null; });
  },
};

// A full-screen reader inside the app: the pages are drawn here (pdf.js), so nothing else opens.
function sheetViewer(title) {
  $('#sheetView')?.remove();
  const dlg = document.createElement('dialog');
  dlg.id = 'sheetView';
  dlg.className = 'sheet-view';
  dlg.innerHTML = `
    <div class="sv-bar">
      <b translate="no">${esc(title)}</b>
      <button type="button" class="btn small" data-zoom="-1" aria-label="הקטנה">−</button>
      <button type="button" class="btn small" data-zoom="1" aria-label="הגדלה">+</button>
      <button type="button" class="btn small" data-close>✕ סגור</button>
    </div>
    <div class="sv-scroll" dir="ltr"><div class="sv-pages"><p class="muted">טוען…</p></div></div>`;
  document.body.appendChild(dlg);
  dlg.addEventListener('close', () => dlg.remove());
  dlg.querySelector('[data-close]').onclick = () => dlg.close();
  dlg.showModal();
  return dlg;
}

async function sheetDraw(dlg, blob) {
  const pdfjs = await loadPdfJs();
  const doc = await pdfjs.getDocument({ data: await blob.arrayBuffer(), isEvalSupported: false }).promise;
  const scroll = dlg.querySelector('.sv-scroll'), pages = dlg.querySelector('.sv-pages');
  let zoom = 1, run = 0;
  const draw = async () => {
    const mine = ++run;
    const width = Math.min(scroll.clientWidth - 16, 1000) * zoom;
    const sharp = Math.min(window.devicePixelRatio || 1, 2);
    const canvases = [];
    for (let n = 1; n <= doc.numPages; n++) {
      const page = await doc.getPage(n);
      const viewport = page.getViewport({ scale: width * sharp / page.getViewport({ scale: 1 }).width });
      const canvas = document.createElement('canvas');
      canvas.width = viewport.width;
      canvas.height = viewport.height;
      canvas.style.width = width + 'px';
      await page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise;
      if (mine !== run || !dlg.isConnected) return; // zoomed again, or closed
      canvases.push(canvas);
    }
    pages.replaceChildren(...canvases);
    scroll.scrollLeft = scroll.scrollWidth; // Hebrew starts at the right
  };
  dlg.querySelectorAll('[data-zoom]').forEach(b => b.onclick = () => {
    zoom = Math.min(3, Math.max(1, zoom + 0.5 * b.dataset.zoom));
    draw();
  });
  await draw();
}

async function sheetPdfOpen(id, title) {
  const dlg = sheetViewer(title);
  let rec = null, error = '';
  try { rec = await SheetPdf.get(id); } catch (e) { error = e.message; }
  if (!dlg.isConnected) return; // closed while loading
  if (rec) {
    try { await sheetDraw(dlg, rec.blob); }
    catch (e) { dlg.close(); toast('לא הצלחתי להציג את הנוסחאון. ' + e.message); }
    return;
  }
  dlg.close();
  // Nothing saved yet, so Drive is needed: connect, or allow reading, once.
  if (!Sync.connected) connectGoogle();
  else if (!Sync.token()) toast('החיבור ל-Google פג. התחבר מחדש ונסה שוב.');
  else if (!SheetPdf.canRead()) {
    if (confirm('כדי להוריד את הנוסחאון, Google צריך לאשר לאפליקציה לקרוא קבצים מהדרייב (קריאה בלבד, חד-פעמי). אחרי האישור לחץ שוב על "הנוסחאון". להמשיך?')) Sync.authorize(false, ['driveRead']);
  } else toast('לא הצלחתי להוריד את הנוסחאון. ' + (error || 'בדוק את החיבור ונסה שוב.'));
}

// ---------- the course's own syllabus file ----------
// Opened from, in this order: a file you uploaded here (kept on this device, in the browser's
// own storage), then a file in the course's Drive folder whose name has "סילבוס" / "syllabus".
// When there's neither, the button asks for an upload.
const SylDB = {
  db() {
    this._db ||= new Promise((ok, no) => {
      const r = indexedDB.open('pp_syllabus', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('f');
      r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error);
    });
    return this._db;
  },
  async tx(mode, fn) {
    const db = await this.db();
    return new Promise((ok, no) => { const q = fn(db.transaction('f', mode).objectStore('f')); q.onsuccess = () => ok(q.result); q.onerror = () => no(q.error); });
  },
  get(code) { return this.tx('readonly', s => s.get(code)); },
  put(code, rec) { return this.tx('readwrite', s => s.put(rec, code)); },
  del(code) { return this.tx('readwrite', s => s.delete(code)); },
};
const SYL_RE = /סילבוס|syllabus/i;
function syllabusDriveFile(code) {
  return (CDrive.entry(code)?.files || []).filter(f => SYL_RE.test(f.name) || SYL_RE.test(f.cat || ''))
    .sort((a, b) => b.mod.localeCompare(a.mod))[0] || null;
}
async function syllabusOpen(code) {
  const drv = syllabusDriveFile(code);
  // The window must open inside the click, before any waiting, or the browser blocks it.
  const win = window.open('about:blank', '_blank');
  try {
    const up = await SylDB.get(code);
    if (up) { if (win) win.location = URL.createObjectURL(up.blob); return; }
  } catch {}
  if (drv?.link) { if (win) win.location = drv.link; return; }
  win?.close();
  syllabusDialog(code);
}

// The upload / manage window (also what a right-click on the button opens).
async function syllabusDialog(code) {
  const c = courseByCode(code);
  if (!c) return;
  const up = await SylDB.get(code).catch(() => null);
  const drv = syllabusDriveFile(code);
  const catalog = `https://students.technion.ac.il/local/technionsearch/course/${toCode8(code)}`;
  openModal(`
    <h2>📖 סילבוס · ${esc(c.name)} <small class="muted" dir="ltr">${esc(code)}</small></h2>
    <p class="muted">${up ? `הקובץ שהעלית: <b>${esc(up.name)}</b>. הוא נפתח בלחיצה על הכפתור.`
      : drv ? `נמצא בתיקיית הדרייב של הקורס: <b>${esc(drv.name)}</b>. הוא נפתח בלחיצה על הכפתור.`
      : 'לא מצאתי קובץ סילבוס לקורס. העלה אותו כאן' + (c.drive ? ', או שים בתיקיית הדרייב של הקורס קובץ ששמו מכיל "סילבוס".' : ', או קשר לקורס תיקיית Drive עם קובץ ששמו מכיל "סילבוס".')}</p>
    <label class="field"><span class="field-label">${up ? 'החלף' : 'העלה'} קובץ סילבוס (PDF, תמונה או מסמך)</span>
      <input type="file" name="file" accept=".pdf,.doc,.docx,.png,.jpg,.jpeg,.webp,application/pdf,image/*"></label>
    <p class="muted small">הקובץ נשמר רק במכשיר הזה.</p>
    <p class="bad small" id="sylErr"></p>
    <details><summary>הסילבוס הרשמי (טקסט, מ-CheeseFork)</summary><div id="sylBody"><p class="muted">טוען…</p></div></details>
    <div class="actions">
      ${up ? '<button class="btn danger" value="remove" formnovalidate>מחק את הקובץ שהעלית</button>' : ''}
      ${!c.drive ? '<button class="btn" value="drive" formnovalidate>📁 קשר תיקיית Drive</button>' : ''}
      <a class="btn" href="${esc(catalog)}" target="_blank" rel="noopener">🏛️ קטלוג ↗</a>
      <button class="btn" value="cancel" formnovalidate>סגור</button>
      <button class="btn primary" value="save">שמור</button>
    </div>`, (action, fd) => {
    if (action === 'drive') { setTimeout(() => cdriveLinkDialog(code), 30); return; }
    if (action === 'remove') { SylDB.del(code).then(() => toast('הקובץ נמחק')); return; }
    if (action !== 'save') return;
    const file = fd.get('file');
    if (!file?.size) { $('#sylErr').textContent = 'בחר קובץ להעלאה.'; return false; }
    if (file.size > 30e6) { $('#sylErr').textContent = 'הקובץ גדול מדי (עד 30MB).'; return false; }
    SylDB.put(code, { name: file.name, blob: file, at: Date.now() }).then(() => toast('הסילבוס נשמר. לחיצה על 📖 תפתח אותו'), e => toast('לא הצלחתי לשמור: ' + e.message));
  }, async () => {
    try { await CF.loadRecent(); } catch {}
    const box = $('#sylBody');
    if (!box) return;
    const g = CF.find(code)?.course.general;
    box.innerHTML = g?.['סילבוס']
      ? `${g['אחראים'] ? `<p class="muted">אחראי: ${esc(g['אחראים'])}</p>` : ''}<p class="cf-syl" translate="no">${esc(g['סילבוס'])}</p>`
      : '<p class="muted">הקורס לא נפתח בסמסטרים האחרונים, ולכן אין טקסט רשמי. הוא מופיע בקטלוג הטכניון.</p>';
  });
}

// ---------- Panopto: optional folder per course, and search ----------
// With a folder, the button opens the course's recordings and the search runs inside them
// (Panopto searches what was said, via captions, and the slides). Without one, it searches by name.
const PANOPTO_LIST = 'https://panoptotech.cloud.panopto.eu/Panopto/Pages/Sessions/List.aspx';
function panoptoFolderId(url) {
  const m = decodeURIComponent(String(url || '')).match(/folderID="?([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})/i);
  return m ? m[1] : '';
}
function panoptoUrl(c, query = '') {
  const id = c.panopto ? panoptoFolderId(c.panopto) : '';
  const q = query || (id ? '' : c.name || toCode8(c.code));
  const parts = [id && `folderID=%22${id}%22`, q && `query=%22${encodeURIComponent(q)}%22`].filter(Boolean);
  return `${PANOPTO_LIST}#${parts.join('&')}`;
}
function bindPanopto(root) {
  $$('[data-pfolder]', root).forEach(b => b.onclick = () => panoptoFolderDialog(b.dataset.pfolder));
  $$('[data-pchange]', root).forEach(b => b.oncontextmenu = e => { e.preventDefault(); panoptoFolderDialog(b.dataset.pchange); });
}
function panoptoFolderDialog(code) {
  const c = courseByCode(code);
  if (!c) return;
  openModal(`
    <h2>🎬 תיקיית Panopto · ${esc(c.name)}</h2>
    <p class="muted">פעם אחת לכל קורס: מעכשיו כפתור Panopto פותח ישר את ההקלטות של הקורס. (לשינוי אחר כך: קליק ימני על הכפתור.)</p>
    <ol class="muted small"><li>פתח את הקורס ב-Panopto (או את קישור ההקלטות במודל).</li><li>העתק את הכתובת מהדפדפן (יש בה <span dir="ltr">folderID</span>).</li><li>הדבק כאן.</li></ol>
    <label class="field"><span class="field-label">קישור לתיקייה</span><input name="url" dir="ltr" value="${esc(c.panopto || '')}" placeholder="${PANOPTO_LIST}#folderID=…"></label>
    <p class="bad small" id="pfErr"></p>
    <div class="actions">
      ${c.panopto ? '<button class="btn danger" value="remove" formnovalidate>הסר תיקייה</button>' : ''}
      <a class="btn" href="${esc(panoptoUrl({ ...c, panopto: '' }))}" target="_blank" rel="noopener">מצא ב-Panopto ↗</a>
      <button class="btn" value="cancel" formnovalidate>ביטול</button>
      <button class="btn primary" value="save">שמור</button>
    </div>`, (action, fd) => {
    if (action === 'remove') { Store.put('course', code, { panopto: '' }); render(); return; }
    if (action !== 'save') return;
    const url = String(fd.get('url') || '').trim();
    if (url && !panoptoFolderId(url)) { $('#pfErr').textContent = 'לא מצאתי בקישור מזהה תיקייה (folderID). העתק את הכתובת כשתיקיית הקורס פתוחה ב-Panopto.'; return false; }
    Store.put('course', code, { panopto: url });
    if (url) window.open(panoptoUrl({ ...c, panopto: url }), '_blank', 'noopener');
    render();
  });
}

// ---------- Pangea (פנגייה): student summaries, one folder per course ----------
// The site is static (Quartz on GitHub Pages) and allows cross-site reads, so its sitemap
// tells us which pages belong to which course. Each course has a root page whose name holds
// the course number, e.g. Technion/SLD1/SLD1_000-034028-מכניקת-מוצקים-1.
const PANGEA_SITE = 'https://idofangbentov.uk';
const LS_PANGEA = 'pp_pangea_v1';
const Pangea = {
  index: null, // { code6: { folder, root, title, pages: [{slug, url, title}] } }
  loading: null,

  async load() {
    if (this.index) return this.index;
    try {
      const cached = JSON.parse(lsGet(LS_PANGEA, 'null'));
      if (cached && Date.now() - cached.at < 3 * 86400e3) return (this.index = cached.index);
    } catch {}
    this.loading ||= (async () => {
      const xml = await (await fetch(`${PANGEA_SITE}/sitemap.xml`)).text();
      const slugs = [...xml.matchAll(/<loc>[^<]*?\/((?:Technion)\/[^<]+)<\/loc>/g)].map(m => decodeURIComponent(m[1]));
      const folders = {};
      for (const s of slugs) { const f = s.split('/').slice(0, 2).join('/'); (folders[f] ||= []).push(s); }
      const index = {};
      for (const [folder, list] of Object.entries(folders)) {
        list.sort();
        const root = list.find(s => /_000-/.test(s)) || list[0];
        const num = (root.match(/\d{6,8}/) || [])[0];
        if (!num) continue;
        const pageOf = s => ({ slug: s, url: `${PANGEA_SITE}/${s.split('/').map(encodeURIComponent).join('/')}`, title: s.split('/').pop().replace(/^[A-Z]+\d_\d{3}-/, '').replace(/-/g, ' ') });
        index[oldCourseCode(num.length === 8 ? num : toCode8(num))] = { folder, root: pageOf(root).url, title: pageOf(root).title, pages: list.map(pageOf) };
      }
      lsSet(LS_PANGEA, JSON.stringify({ at: Date.now(), index }));
      return (this.index = index);
    })();
    return this.loading;
  },
  course(code) { return this.index?.[oldCourseCode(toCode8(code))] || null; },

  // The text of one page (for the formula-sheet generator).
  async pageText(url) {
    const html = await (await fetch(url)).text();
    const doc = new DOMParser().parseFromString(html, 'text/html');
    return (doc.querySelector('article')?.innerText || doc.querySelector('article')?.textContent || '').trim();
  },
};

const JSZIP_URL = 'https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js';
const JSPDF_URL = 'https://cdn.jsdelivr.net/npm/jspdf@2.5.2/dist/jspdf.umd.min.js';
const HTML2CANVAS_URL = 'https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js';

// Every page of a course → one PDF each → one ZIP. Pages are drawn in a hidden frame with
// the site's own styles, so the PDFs look like the site.
async function pangeaZip(code, btn) {
  const pg = Pangea.course(code);
  if (!pg) return;
  const zipName = `פנגייה - ${courseLabel(code) || code}.zip`;
  // Ask where to save now, while the click still counts; the ZIP takes a while to build.
  let target;
  try { target = await pickSaveTarget(zipName, 'application/zip'); } catch { return; }
  const label = btn.textContent;
  btn.disabled = true;
  const frame = document.createElement('iframe');
  frame.style.cssText = 'position:fixed;left:-10000px;top:0;width:820px;height:1200px;border:0';
  document.body.appendChild(frame);
  try {
    await Promise.all([loadScript(JSZIP_URL), loadScript(JSPDF_URL), loadScript(HTML2CANVAS_URL)]);
    const zip = new JSZip();
    for (let i = 0; i < pg.pages.length; i++) {
      const p = pg.pages[i];
      btn.textContent = `⏳ ${i + 1}/${pg.pages.length}`;
      const html = await (await fetch(p.url)).text();
      const src = new DOMParser().parseFromString(html, 'text/html');
      // The app's CSP (base-uri 'self') also applies inside the frame, so <base> is ignored:
      // make the page's links, styles and images absolute instead.
      for (const [sel, attr] of [['link[href]', 'href'], ['img[src]', 'src'], ['a[href]', 'href'], ['source[src]', 'src']]) {
        src.querySelectorAll(sel).forEach(n => { try { n.setAttribute(attr, new URL(n.getAttribute(attr), p.url).href); } catch {} });
      }
      src.querySelectorAll('img').forEach(n => { ['loading', 'srcset', 'width', 'height'].forEach(a => n.removeAttribute(a)); });
      // Embedded videos can't be drawn into a PDF: leave their link instead.
      src.querySelectorAll('article iframe').forEach(f => {
        const url = (f.getAttribute('src') || '').replace('youtube.com/embed/', 'youtube.com/watch?v=');
        const a = src.createElement('p');
        a.innerHTML = `▶️ סרטון: <a href="${esc(url)}">${esc(url)}</a>`;
        f.replaceWith(a);
      });
      const article = src.querySelector('article');
      const head = [...src.querySelectorAll('link[rel="stylesheet"], style')].map(n => n.outerHTML).join('');
      const title = src.querySelector('h1.article-title')?.outerHTML || `<h1>${esc(p.title)}</h1>`;
      frame.srcdoc = `<!doctype html><html lang="he" dir="rtl" saved-theme="light"><head>${head}
        <style>body{background:#fff;margin:0;padding:28px 34px;width:752px}article{max-width:none}*{content-visibility:visible!important}article img{max-width:100%!important;mix-blend-mode:normal!important}</style></head>
        <body><div class="center">${title}${article ? article.outerHTML : ''}</div></body></html>`;
      await new Promise(r => { frame.onload = r; });
      const fdoc = frame.contentDocument;
      await Promise.race([
        Promise.all([...fdoc.images].map(img => img.complete ? null : new Promise(r => { img.onload = img.onerror = r; }))),
        new Promise(r => setTimeout(r, 15000)),
      ]);
      await fdoc.fonts?.ready;
      await new Promise(r => setTimeout(r, 300));
      // Canvases stop at ~32k px, so very long pages are drawn at a lower resolution.
      const scale = Math.min(2, 32000 / Math.max(1, fdoc.body.scrollHeight));
      const canvas = await html2canvas(fdoc.body, { scale, useCORS: true, imageTimeout: 0, backgroundColor: '#fff', windowWidth: 820 });
      zip.file(`${String(i).padStart(2, '0')} ${p.title.replace(/[\\/:*?"<>|]/g, '')}.pdf`, canvasToPdf(canvas));
    }
    btn.textContent = '⏳ אורז…';
    const blob = await zip.generateAsync({ type: 'blob' });
    await writeSaveTarget(target, blob, zipName);
    toast(`נשמרו ${pg.pages.length} דפים${target ? '' : ' (בתיקיית ההורדות)'}`);
  } catch (e) {
    console.error(e);
    toast('ההורדה נכשלה: ' + (e.message || e));
  } finally {
    frame.remove();
    btn.disabled = false;
    btn.textContent = label;
  }
}

// A tall canvas → A4 pages.
function canvasToPdf(canvas) {
  const { jsPDF } = window.jspdf;
  const pdf = new jsPDF({ unit: 'pt', format: 'a4' });
  const pw = pdf.internal.pageSize.getWidth(), ph = pdf.internal.pageSize.getHeight();
  const sliceH = Math.floor(canvas.width * ph / pw);
  for (let y = 0, n = 0; y < canvas.height; y += sliceH, n++) {
    const part = document.createElement('canvas');
    part.width = canvas.width;
    part.height = Math.min(sliceH, canvas.height - y);
    part.getContext('2d').drawImage(canvas, 0, -y);
    if (n) pdf.addPage();
    pdf.addImage(part.toDataURL('image/jpeg', 0.9), 'JPEG', 0, 0, pw, part.height * pw / part.width);
  }
  return pdf.output('arraybuffer');
}

// ---------- short tours for the apps (same engine as the main tour, in tour.js) ----------
const fsShowList = () => { if (fsOpenId) { fsOpenId = null; render(); } };
const fsShowEditor = () => { if (!fsSheet() && fsSheets()[0]) { fsOpenId = fsSheets()[0].id; render(); } };
const FS_TOUR = [
  { view: 'formula', run: fsShowList, title: '📐 נוסחאונים', text: 'כל הנוסחאונים במקום אחד: בנייה ועדכון עם Claude, ונוסחאונים שעורכים כאן באפליקציה. דקה אחת של הסבר.' },
  { view: 'formula', run: fsShowList, sel: '#fsSkill', title: '✳️ עם Claude', text: 'בוחרים קורס, ונפתחת שיחה ב-Claude עם הבקשה כתובה. ה-PDF נשמר בדרייב ונפתח מכאן.' },
  { view: 'formula', run: fsShowList, sel: '#fsNew', title: '＋ נוסחאון באפליקציה', text: 'שואל כמה עמודים מותר, מה אופי הקורס (איורים? פיתוחים? סד״פ?), על מה לשים דגש ומה לדלג. מצרפים חומרים לפי סדר העדיפות: מבחנים קודמים, חומרי הקורס, סיכומים, שקפים, תרגולים ושיעורי בית, וגם נוסחאון קיים להשראה. אפשר לצרף גם את סיכומי פנגייה של הקורס.' },
  { view: 'formula', run: fsShowList, sel: '#fsNew', title: '✨ שתי דרכים ליצור', text: '"צור עם AI" בונה את הנוסחאון כאן (צריך מפתח API, כמו בקו״ח). "טיוטה + בריף ל-Claude" מעתיק בריף מוכן: שולחים אותו ל-Claude עם החומרים, ואז "ייבוא JSON".' },
  { view: 'formula', run: fsShowEditor, sel: '#fsSheet', title: '📄 העמודים', text: 'כך הנוסחאון ייראה מודפס. לחיצה על כל חלק (נוסחה, טבלה, איור, תיבת דגש) פותחת עריכה עם תצוגה מקדימה, ושם אפשר גם לבקש מ-AI לשנות רק אותו.' },
  { view: 'formula', run: fsShowEditor, sel: '#fsPages', parent: true, title: '📏 גודל ועמודים', text: 'כמה עמודים מותר ובכמה עמודות. "התאמה אוטומטית" בוחרת את הגופן הגדול ביותר שעדיין נכנס; אם חורגים, העמוד העודף מסומן באדום.' },
  { view: 'formula', run: fsShowEditor, sel: '.fs-outline', title: '📑 פרקים', text: 'סדר הפרקים, הסתרה (בלי למחוק), שינוי שם, והוספת בלוק חדש לפרק: נוסחה, סד״פ, דוגמת בזק, קיר הבושה, טבלה, טבלת סימנים או איור.' },
  { view: 'formula', run: fsShowEditor, sel: '.fs-side .fs-box:first-child', title: '🧭 אופי הקורס', text: 'קובע מה הנוסחאון ידגיש: בקורס כמו מוצקים איורים הם חלק מהעניין, במד״ר הם מיותרים.' },
  { view: 'formula', run: fsShowEditor, sel: '.fs-side .fs-box:last-child', title: '✅ כיסוי החומר', text: 'כל נושא בסילבוס: מכוסה, חלקי או חסר. ככה רואים מיד אם פרק שלם נשכח.' },
  { view: 'formula', run: fsShowEditor, sel: '#fsAi', title: '✨ עזרה מ-AI', text: 'בקשה חופשית על כל הנוסחאון או על פרק: "קצר שייכנס ל-2 עמודים", "הוסף סד״פ לכל סוג שאלה", "בדוק שהנוסחאות נכונות". תמיד אפשר לבטל.' },
  { view: 'formula', run: fsShowEditor, sel: '#fsPrint', title: '🖨️ PDF', text: 'פותח הדפסה בגודל A4 ובצבע מלא. בחר "שמור כ-PDF" כדי לשמור או לשתף עם חברים.' },
  { view: 'formula', run: fsShowEditor, sel: '#fsMore', title: '⋯ עוד', text: 'גיבוי כ-JSON, החלפת התוכן מ-JSON, העתקת הבריף, כותרת תחתונה ומחיקה.' },
  { title: '🎉 זהו!', text: 'את המדריך אפשר לפתוח שוב בכפתור "🎓 מדריך" בראש המסך.' },
];
const CV_TOUR = [
  { view: 'cv', run: () => { cvTab = 'profile'; render(); }, title: '📄 מחולל קורות החיים', text: 'פרופיל אחד עם כל מה שעשית, וממנו גרסה מותאמת לכל משרה. הכול מסתנכרן ל-Google Drive.' },
  { view: 'cv', sel: '#cvImport', title: '📥 ייבוא קו״ח קיים', text: 'טוען קובץ PDF או Word, מזהה את החלקים (השכלה, ניסיון, פרויקטים…) ומראה לך מה נמצא לפני שהוא נשמר.' },
  { view: 'cv', sel: '#cvFromDegree', title: '🎓 השכלה מהתואר', text: 'ממלא את ההשכלה מהאפליקציה: יתרת הסמסטרים, הממוצע, הציונים בקורסים הכבדים והכלים שלמדת.' },
  { view: 'cv', run: () => { cvTab = 'profile'; render(); }, sel: '#cvBody', title: '👤 הפרופיל שלי', text: 'כל החלקים של קורות החיים, עם דגש קצר בכל חלק לפי ההנחיות של עתידים. "✍️ בנה תקציר" כותב טיוטה לתקציר.' },
  { view: 'cv', run: () => { cvTab = 'profile'; render(); }, sel: '#cvChecks', title: '🩺 בדיקת קו״ח', text: 'בודקת את קורות החיים מול הדגשים: פרטי קשר, תקציר, השכלה, אימפקט בעבודה, אורך של עמוד אחד, ואין אייקונים או עברית בגרסה באנגלית.' },
  { view: 'cv', run: () => { cvTab = 'target'; render(); }, sel: '#cvBody', title: '🎯 התאמה למשרה', text: 'מדביקים מודעת דרושים, והגרסה מסתדרת לפי מילות המפתח שבה, או עם AI שכותב אותה מחדש. מודעה באנגלית עוברת אוטומטית לקו״ח באנגלית. ב"הגשה ותהליך" רושמים איש קשר בחברה ואת שלבי הראיונות.' },
  { view: 'cv', run: () => { cvTab = 'tips'; render(); }, sel: '#cvBody', title: '💡 דגשים וראיונות', text: 'הדגשים של רכזת הקריירה בעתידים: מבנה קו״ח, הגשה דרך עובד בחברה, איך לענות על "למה עזבת" ומה ללבוש.' },
  { view: 'cv', run: () => { cvTab = 'ai'; render(); }, sel: '#cvBody', title: '🤖 הגדרות AI', text: 'מפתח API של Anthropic (נשמר רק במכשיר הזה). אותו מפתח משמש גם את יועץ התואר ואת מחולל הנוסחאונים.' },
  { run: () => { cvTab = 'profile'; render(); }, title: '🎉 זהו!', text: 'את המדריך אפשר לפתוח שוב בכפתור "🎓 מדריך" בראש המסך.' },
];
const appTour = (steps, key) => startTour(0, steps, key);
// First visit to an app on this device: its tour starts by itself.
function maybeAppTour(steps, key) {
  if (lsGet(key) || (typeof tour !== 'undefined' && tour) || document.querySelector('dialog[open]')) return;
  setTimeout(() => { if (!lsGet(key) && !tour) startTour(0, steps, key); }, 600);
}

try { localStorage.removeItem('pp_print_v1'); } catch {} // left by the removed campus-printing tool (could hold an ID number)
