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
  ['calendar', 'admin', 'לוח שנה אקדמי', 'תחילת סמסטר, חופשות ותקופות בחינות', 'https://calendars.technion.ac.il', '🗓️', '#a855f7'],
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

// My own web apps: the live site, and its source folder on the PC. A web page can't open a
// local folder (browsers block file:// links), so the folder opens in VS Code or by its copied path.
const MY_APPS = [
  { id: 'learning-helper', title: 'Learning Helper · מכניקת מוצקים 2מ', url: 'https://solids2-visual-lessons.vercel.app/',
    folder: 'C:\\Users\\israe\\Projects\\visual-learning-helper', vscode: 'vscode://file/C:/Users/israe/Projects/visual-learning-helper',
    logo: 'icons/logos/learning-helper.svg', color: '#2456c9' },
];

function myAppCard(a) {
  return `<div class="tl-card tl-app" style="--brand:${a.color}">
          <a class="tl-main" href="${esc(a.url)}" target="_blank" rel="noopener">
            <span class="tl-logo has-img" style="--brand:${a.color}"><img src="${esc(a.logo)}" alt=""></span>
            <span class="tl-text"><b>${esc(a.title)}</b><small>נפתחת בלשונית חדשה. התיקייה במחשב: <span dir="ltr" translate="no">${esc(a.folder)}</span></small></span>
          </a>
          <div class="tl-app-acts">
            <a class="btn small" href="${esc(a.vscode)}" title="פותח את תיקיית הפרויקט ב-VS Code (במחשב הזה)">💻 VS Code</a>
            <button class="btn small" type="button" data-copypath="${esc(a.id)}" title="מעתיק את נתיב התיקייה, להדבקה בסייר הקבצים">📁 העתק נתיב</button>
          </div>
        </div>`;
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
  const list = courses().filter(c => c.status === 'active' || c.code === code);
  if (!list.length) return toast('סמן קודם קורס כ"בלימוד"');
  openModal(`<h2>📐 נוסחאון עם Claude</h2>
    <p class="muted">נפתחת שיחה חדשה ב-Claude עם הבקשה כתובה, שמפעילה את הסקיל של הנוסחאון. נשאר רק לשלוח.</p>
    <label class="field"><span class="field-label">קורס</span><select name="course">${list.map(c => `<option value="${esc(c.code)}" ${c.code === code ? 'selected' : ''}>${esc(c.name)} (${esc(c.code)})</option>`).join('')}</select></label>
    <label class="field"><span class="field-label">מה לעשות?</span><select name="mode"><option value="update">לעדכן את הנוסחאון הקיים</option><option value="new">לבנות נוסחאון חדש</option></select></label>
    <label class="field"><span class="field-label">דגשים (לא חובה)</span><textarea name="notes" rows="3"></textarea></label>
    <div class="actions"><button class="btn" value="cancel" formnovalidate>ביטול</button><button class="btn primary" value="go">פתח ב-Claude</button></div>`, (action, fd) => {
    const c = courseByCode(fd.get('course'));
    const notes = String(fd.get('notes') || '').trim();
    const text = `השתמש בסקיל formulas-sheet-creator ו${fd.get('mode') === 'new' ? 'בנה נוסחאון חדש' : 'עדכן את הנוסחאון'} לקורס ${c.name} (${c.code}). `
      + `קח את חומרי הקורס והנוסחאון הקיים מהדרייב, ושמור את ה-PDF בתיקיית "נוסחאון" של הקורס, על הקובץ הקיים.${notes ? ` דגשים: ${notes}` : ''}`;
    navigator.clipboard?.writeText(text).catch(() => {});
    window.open('https://claude.ai/new?q=' + encodeURIComponent(text), '_blank', 'noopener');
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
  window.open(link, '_blank', 'noopener');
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
function jobsDialog() {
  const seen = Jobs.seen(), jobs = Jobs.list().slice().reverse();
  openModal(`<h2>💼 משרות סטודנט</h2>
    ${jobs.length ? `<ul>${jobs.map(j => `<li>${seen.has(j.link) ? '' : '🆕 '}<a href="${esc(j.link)}" target="_blank" rel="noopener"><b>${esc(j.title)}</b></a><br><small class="muted">${esc([j.company, j.location, j.posted].filter(Boolean).join(' · '))}</small></li>`).join('')}</ul>`
      : '<p class="muted">עוד לא הגיעו משרות. החיפוש רץ במחשב בימים א׳–ה׳ בבוקר, ונדרש חיבור ל-Google עם גישה לדרייב.</p>'}<div class="actions"><button class="btn" value="cancel">סגור</button></div>`, () => {});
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
        <button type="button" class="tl-card tl-app" data-go="formula" style="--brand:#1d4ed8">
          <span class="tl-main"><span class="tl-logo has-emoji" style="--brand:#1d4ed8"><span class="tl-emoji">📐</span></span>
          <span class="tl-text"><b>מחולל נוסחאונים</b><small>נוסחאון מותאם לקורס, ב-LaTeX ובסגנון שלך. עריכה עם AI וייצוא ל-PDF.</small></span></span>
          <span class="tl-badge">${Store.list('sheet').length || 'חדש'}</span>
        </button>
        <button type="button" class="tl-card tl-app" data-go="cv" style="--brand:#0f766e">
          <span class="tl-main"><span class="tl-logo" style="--brand:#0f766e"><span class="tl-emoji">📄</span></span>
          <span class="tl-text"><b>מחולל קורות חיים</b><small>פרופיל אחד וגרסה מותאמת לכל משרה, עם AI. ייבוא קו״ח קיים והשכלה מהתואר.</small></span></span>
        </button>
        <button type="button" class="tl-card tl-app" data-printmail style="--brand:#0369a1">
          <span class="tl-main"><span class="tl-logo" style="--brand:#0369a1"><span class="tl-emoji">🖨️</span></span>
          <span class="tl-text"><b>הדפסה בקמפוס במייל</b><small>בוחרים גודל, צבע וצדדים, והאפליקציה מכינה את המייל לכתובת הנכונה של מדפסות הטכניון.</small></span></span>
        </button>
        <button type="button" class="tl-card tl-app" data-skillsheet style="--brand:#d97706">
          <span class="tl-main"><span class="tl-logo has-emoji" style="--brand:#d97706"><span class="tl-emoji">🤖</span></span>
          <span class="tl-text"><b>נוסחאון עם Claude</b><small>בנייה או עדכון של נוסחאון דרך הסקיל.</small></span></span>
        </button>
        <button type="button" class="tl-card tl-app" data-muse style="--brand:#16a34a">
          <span class="tl-main"><span class="tl-logo has-emoji" style="--brand:#16a34a"><span class="tl-emoji">💬</span></span>
          <span class="tl-text"><b>שיחה עם מיוז</b><small>פותח את השיחה בווטסאפ.</small></span></span>
        </button>
        <button type="button" class="tl-card tl-app" data-jobs style="--brand:#7c3aed">
          <span class="tl-main"><span class="tl-logo has-emoji" style="--brand:#7c3aed"><span class="tl-emoji">💼</span></span>
          <span class="tl-text"><b>משרות סטודנט</b><small>מה שמצא הבוט היומי.</small></span></span>
          ${Jobs.fresh().length ? `<span class="tl-badge">${Jobs.fresh().length} חדשות</span>` : ''}
        </button>
        ${MY_APPS.map(myAppCard).join('')}
      </div>

      ${pinned.length ? section('pinned', pinned) : ''}

      <div class="tl-grouphead"><h3 class="tl-group">📖 הקורסים שלי הסמסטר</h3>
        <a class="btn small tl-hub" href="${esc(FORMULA_HUB_URL)}" target="_blank" rel="noopener" title="האתר שקלוד בנה: ריכוז הנוסחאות של כל הקורסים. נפתח כשמחוברים לחשבון Claude שלך">🌐 ריכוזי נוסחאות · כל הקורסים ↗</a></div>
      ${active.length ? `<div class="tl-courses">${active.map(courseToolsRow).join('')}</div>`
        : `<p class="muted">${toolsQuery ? 'אין קורס בלימוד שמתאים לחיפוש.' : 'סמן קורסים כ"בלימוד" במפת הקורסים, והקישורים שלהם (Moodle, Panopto, CheeseFork, פנגייה) יופיעו כאן.'}</p>`}

      ${['study', 'learn', 'calc', 'admin', 'campus', 'career', 'mine'].map(g => section(g, byGroup(g))).join('')}
      ${!links.length ? '<p class="muted">לא נמצאו אתרים שמתאימים לחיפוש.</p>' : ''}
    </section>`;

  bindToolLogos(root);
  const search = $('#toolsSearch', root);
  search.oninput = () => { toolsQuery = search.value; const pos = search.selectionStart; render(); const s = $('#toolsSearch'); s.focus(); s.setSelectionRange(pos, pos); };
  $('#toolsAdd', root).onclick = () => editCustomLink();
  $('[data-skillsheet]', root).onclick = () => sheetSkillDialog();
  $('[data-muse]', root).onclick = () => museOpen();
  $('[data-muse]', root).oncontextmenu = e => { e.preventDefault(); museOpen(true); };
  $('[data-jobs]', root).onclick = () => { jobsDialog(); $('[data-jobs] .tl-badge')?.remove(); };
  Jobs.refresh();
  $('[data-printmail]', root).onclick = () => printMailDialog();
  $$('[data-copypath]', root).forEach(b => b.onclick = () => {
    const { folder } = MY_APPS.find(a => a.id === b.dataset.copypath);
    navigator.clipboard.writeText(folder)
      .then(() => toast('הנתיב הועתק. הדבק בשורת הכתובת של סייר הקבצים (Win+E)'))
      .catch(() => prompt('נתיב התיקייה:', folder));
  });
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
  $$('[data-newsheet]', root).forEach(b => b.onclick = () => { go('formula'); fsNewSheet(b.dataset.newsheet); });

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
  { view: 'formula', run: fsShowList, title: '📐 מחולל הנוסחאונים', text: 'נוסחאון לכל קורס, בסגנון שלך: עונים על כמה שאלות, מצרפים חומרים, ומקבלים נוסחאון שמתאים בדיוק למספר העמודים שמותר במבחן. דקה אחת של הסבר.' },
  { view: 'formula', run: fsShowList, sel: '#fsNew', title: '＋ נוסחאון חדש', text: 'שואל כמה עמודים מותר, מה אופי הקורס (איורים? פיתוחים? סד״פ?), על מה לשים דגש ומה לדלג. מצרפים חומרים לפי סדר העדיפות: מבחנים קודמים, חומרי הקורס, סיכומים, שקפים, תרגולים ושיעורי בית, וגם נוסחאון קיים להשראה. אפשר לצרף גם את סיכומי פנגייה של הקורס.' },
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

// ---------- 🖨️ Technion campus printing by email ----------
// Each print type has its own address at campus.technion.ac.il (the table on the ASAT
// "מכונות צילום ומדפסות" page). The mail's subject is your ID number; you then release the job
// at any campus printer. A web page can't attach a file to a mail, so the app prepares the
// recipient and subject and you attach the file (on a phone you can also share it from here).
const PRINT_ASAT_URL = 'https://www.asat.org.il/academic/contents/print/%D7%9E%D7%9B%D7%95%D7%A0%D7%95%D7%AA_%D7%A6%D7%99%D7%9C%D7%95%D7%9D_%D7%95%D7%9E%D7%93%D7%A4%D7%A1%D7%95%D7%AA';
const LS_PRINT = 'pp_print_v1'; // device-only: last choices (and the ID number only if you ask to keep it)
// Only these combinations exist: A4 black-white (1/2/4 slides per page, single or double),
// A4 colour (single only), A3 black-white (single or double), A3 colour (single only).
function printAddress({ size, color, sides, up }) {
  const side = sides === 'double' ? 'd' : 's';
  const user = color
    ? (size === 'A3' ? 'print.A3color' : 'print.color')
    : size === 'A3' ? `print.A3bw${side}` : up > 1 ? `print.${up}pbw${side}` : `print.bw${side}`;
  return `${user}@campus.technion.ac.il`;
}

function printMailDialog() {
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(LS_PRINT) || '{}'); } catch {}
  const o = { size: saved.size || 'A4', color: !!saved.color, sides: saved.sides || 'double', up: saved.up || 1, id: saved.id || '', keepId: !!saved.id };
  let file = null;
  const norm = () => { // make the choice a combination that exists
    if (o.size === 'A3') o.up = 1;
    if (o.color) { o.sides = 'single'; o.up = 1; }
  };
  const save = () => { try { localStorage.setItem(LS_PRINT, JSON.stringify({ size: o.size, color: o.color, sides: o.sides, up: o.up, id: o.keepId ? o.id : '' })); } catch {} };
  const seg = (name, opts, cur) => `<div class="seg">${opts.map(([v, l, dis]) => `<button type="button" data-pm="${name}" data-v="${v}" class="${String(cur) === String(v) ? 'on' : ''}" ${dis ? 'disabled' : ''}>${l}</button>`).join('')}</div>`;
  const draw = form => {
    norm(); save();
    const noMulti = o.size === 'A3' || o.color;
    $('#pmBody', form).innerHTML = `
      <div class="field"><span class="field-label">גודל נייר</span>${seg('size', [['A4', 'A4'], ['A3', 'A3']], o.size)}</div>
      <div class="field"><span class="field-label">צבע</span>${seg('color', [['0', '⚫ שחור-לבן'], ['1', '🎨 צבעוני']], o.color ? 1 : 0)}</div>
      <div class="field"><span class="field-label">צדדים</span>${seg('sides', [['single', 'חד-צדדי'], ['double', 'דו-צדדי', o.color]], o.sides)}
        ${o.color ? '<small class="muted">הדפסה צבעונית קיימת רק חד-צדדית.</small>' : ''}</div>
      <div class="field"><span class="field-label">שקופיות בדף</span>${seg('up', [[1, '1'], [2, '2', noMulti], [4, '4', noMulti]], o.up)}
        ${noMulti ? '<small class="muted">2 ו-4 שקופיות בדף: רק ב-A4 שחור-לבן.</small>' : ''}</div>
      <label class="field"><span class="field-label">תעודת זהות (נכנסת לנושא המייל, ובעמדה מזינים אותה כדי לשחרר)</span>
        <input id="pmId" inputmode="numeric" autocomplete="off" dir="ltr" maxlength="9" placeholder="123456789" value="${esc(o.id)}"></label>
      <label class="check"><input type="checkbox" id="pmKeep" ${o.keepId ? 'checked' : ''}> זכור במכשיר הזה (לא מסתנכרן ל-Google)</label>
      <div class="field"><span class="field-label">הקובץ להדפסה (אופציונלי, לשיתוף מהטלפון)</span>
        <input type="file" id="pmFile" accept=".pdf,.doc,.docx,.ppt,.pptx,.jpg,.jpeg,.png">${file ? `<small class="muted">נבחר: <span dir="ltr">${esc(file.name)}</span></small>` : ''}</div>
      <div class="card" style="margin:10px 0">
        <div class="muted small">הכתובת לפי הבחירה שלך</div>
        <b dir="ltr" translate="no" style="user-select:all">${esc(printAddress(o))}</b>
        <div class="muted small" style="margin-top:6px">נושא המייל: <b dir="ltr" translate="no" id="pmSubj">${esc(o.id.trim() || '— הזן תעודת זהות —')}</b></div>
      </div>
      <div class="row wrap">
        <button type="button" class="btn primary" id="pmMailto">📧 פתח מייל</button>
        <button type="button" class="btn" id="pmGmail">Gmail</button>
        <button type="button" class="btn" id="pmOutlook">Outlook (טכניון)</button>
        ${navigator.share && file ? '<button type="button" class="btn" id="pmShare">📤 שתף את הקובץ…</button>' : ''}
        <button type="button" class="btn" id="pmCopy">📋 העתק כתובת</button>
      </div>
      <p class="muted small">אי אפשר לצרף קובץ למייל מתוך אפליקציית רשת, אז המייל נפתח עם הכתובת והנושא, ואתה מצרף את הקובץ בעצמך ושולח.
        אחרי השליחה: בעמדת הדפסה בקמפוס בוחרים "שחרור להדפסה", מזינים את תעודת הזהות ובוחרים את הקובץ. תשלום בעמדה, באשראי או בכרטיס הסטודנט.
        <a href="${PRINT_ASAT_URL}" target="_blank" rel="noopener">ההנחיות באתר אס״ט ↗</a></p>`;
    $$('[data-pm]', form).forEach(b => b.onclick = () => {
      const k = b.dataset.pm, v = b.dataset.v;
      if (k === 'size') o.size = v; else if (k === 'color') o.color = v === '1'; else if (k === 'sides') o.sides = v; else if (k === 'up') o.up = +v;
      draw(form);
    });
    const idEl = $('#pmId', form);
    idEl.oninput = () => { o.id = idEl.value.replace(/\D/g, ''); save(); $('#pmSubj', form).textContent = o.id || '— הזן תעודת זהות —'; };
    $('#pmKeep', form).onchange = e => { o.keepId = e.target.checked; save(); };
    $('#pmFile', form).onchange = e => { file = e.target.files[0] || null; draw(form); };
    // Computed when clicked, so they always match the latest choices.
    const mail = () => {
      if (!/^\d{5,9}$/.test(o.id)) { toast('הזן תעודת זהות (ספרות בלבד) לנושא המייל'); idEl.focus(); return null; }
      const text = `הדפסה: ${o.size}, ${o.color ? 'צבעוני' : 'שחור-לבן'}, ${o.sides === 'double' ? 'דו-צדדי' : 'חד-צדדי'}${o.up > 1 ? `, ${o.up} שקופיות בדף` : ''}.`;
      return { to: printAddress(o), su: o.id, body: text };
    };
    const q = (m, sk) => `to=${encodeURIComponent(m.to)}&${sk}=${encodeURIComponent(m.su)}&body=${encodeURIComponent(m.body)}`;
    $('#pmMailto', form).onclick = () => { const m = mail(); if (m) location.href = `mailto:${m.to}?subject=${encodeURIComponent(m.su)}&body=${encodeURIComponent(m.body)}`; };
    $('#pmGmail', form).onclick = () => { const m = mail(); if (m) window.open(`https://mail.google.com/mail/?view=cm&fs=1&${q(m, 'su')}`, '_blank', 'noopener'); };
    $('#pmOutlook', form).onclick = () => { const m = mail(); if (m) window.open(`https://outlook.office.com/mail/deeplink/compose?${q(m, 'subject')}`, '_blank', 'noopener'); };
    $('#pmShare', form)?.addEventListener('click', async () => {
      const m = mail(); if (!m) return;
      try {
        if (navigator.canShare?.({ files: [file] })) await navigator.share({ files: [file], title: m.su, text: `שלח אל ${m.to} עם הנושא ${m.su}` });
        else toast('המכשיר לא מאפשר לשתף את הקובץ הזה. צרף אותו ידנית.');
      } catch (e) { if (e?.name !== 'AbortError') toast('השיתוף נכשל. צרף את הקובץ ידנית.'); }
    });
    $('#pmCopy', form).onclick = () => { const a = printAddress(o); navigator.clipboard.writeText(a).then(() => toast('הכתובת הועתקה'), () => prompt('הכתובת:', a)); };
  };
  openModal(`<h2>🖨️ הדפסה בקמפוס במייל</h2>
    <div id="pmBody"></div>
    <div class="actions"><span class="spacer"></span><button class="btn" value="cancel" formnovalidate>סגור</button></div>`, () => {}, draw);
}
