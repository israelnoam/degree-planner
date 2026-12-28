// 🗓️ Academic calendar (Tools tab): the Technion year month by month, with your exam dates on it,
// and the exam list with the study days between exams.
// Dates: the official calendar of the Technion Senate secretariat. A new year: add its rows here.

const ACAL_SOURCE = 'https://senatesecretariat.net.technion.ac.il/en/academic-calendar-2016-2017/';
// [from, to ('' = one day), kind, title]
// kind: term = semester start/end, exam = exam period, off = Technion closed, free = no classes, note = anything else
const ACAL = [
  ['2026-10-26', '', 'note', 'טקס פתיחת שנת הלימודים, סוף סמסטר קיץ'],
  ['2026-10-27', '', 'off', 'יום הבחירות לכנסת'],
  ['2026-10-28', '', 'term', 'תחילת סמסטר חורף'],
  ['2026-11-09', '', 'note', 'חג הסיגד'],
  ['2026-12-04', '2026-12-08', 'note', 'חנוכה, יש לימודים'],
  ['2026-12-09', '2026-12-11', 'free', 'חנוכה, אין לימודים'],
  ['2026-12-20', '', 'note', 'צום י׳ בטבת, אין בחינות'],
  ['2026-12-23', '', 'note', 'יריד תעסוקה טכנולוגי'],
  ['2026-12-24', '', 'note', 'ערב חג המולד, אין בחינות אחרי 16:30'],
  ['2026-12-25', '', 'free', 'חג המולד, אין לימודים'],
  ['2026-12-31', '', 'note', 'ערב השנה האזרחית החדשה, אין בחינות אחרי 16:30'],
  ['2027-01-01', '', 'note', 'השנה האזרחית החדשה, אין בחינות'],
  ['2027-01-28', '', 'term', 'סוף סמסטר חורף'],
  ['2027-01-29', '2027-01-31', 'free', 'אין לימודים'],
  ['2027-02-01', '2027-02-25', 'exam', 'בחינות חורף, מועד א׳'],
  ['2027-02-26', '2027-03-02', 'free', 'חופשת סמסטר'],
  ['2027-03-03', '2027-03-21', 'exam', 'בחינות חורף, מועד ב׳'],
  ['2027-03-08', '', 'note', 'ערב עיד אל-פיטר, אין בחינות אחרי 16:30'],
  ['2027-03-09', '', 'free', 'עיד אל-פיטר, אין לימודים ובחינות'],
  ['2027-03-22', '', 'note', 'תענית אסתר, אין בחינות'],
  ['2027-03-23', '', 'off', 'פורים'],
  ['2027-03-24', '', 'term', 'תחילת סמסטר אביב'],
  ['2027-03-26', '', 'exam', 'יום נוסף לבחינות חורף, מועד ב׳'],
  ['2027-04-07', '', 'note', 'מרוץ הטכניון'],
  ['2027-04-21', '2027-04-29', 'off', 'פסח'],
  ['2027-05-02', '', 'note', 'חג הפסחא, אין בחינות'],
  ['2027-05-04', '', 'note', 'יום השואה, הפסקה בלימודים 9:45–11:30, אין בחינות'],
  ['2027-05-10', '', 'note', 'ערב יום הזיכרון, הלימודים עד 18:30'],
  ['2027-05-11', '', 'off', 'יום הזיכרון'],
  ['2027-05-12', '', 'off', 'יום העצמאות'],
  ['2027-05-16', '2027-05-17', 'note', 'עיד אל-אדחא, אין בחינות'],
  ['2027-05-19', '', 'note', 'הלימודים עד 18:30, אין בחינות אחרי 14:30'],
  ['2027-05-20', '', 'free', 'יום הסטודנט, אין לימודים'],
  ['2027-05-21', '', 'free', 'אין לימודים'],
  ['2027-05-25', '', 'note', 'ל״ג בעומר'],
  ['2027-05-31', '', 'note', 'לומדים לפי מערכת של יום רביעי'],
  ['2027-06-02', '', 'free', 'יום יזמות, קריירה וחברה, אין לימודים'],
  ['2027-06-04', '', 'note', 'יום ירושלים'],
  ['2027-06-06', '', 'note', 'לומדים לפי מערכת של יום חמישי'],
  ['2027-06-10', '2027-06-12', 'off', 'שבועות'],
  ['2027-07-08', '', 'term', 'סוף סמסטר אביב'],
  ['2027-07-09', '2027-07-11', 'free', 'אין לימודים'],
  ['2027-07-12', '2027-08-04', 'exam', 'בחינות אביב, מועד א׳'],
  ['2027-07-22', '', 'note', 'צום י״ז בתמוז, אין בחינות'],
  ['2027-08-05', '2027-08-09', 'free', 'חופשת סמסטר'],
  ['2027-08-10', '2027-08-27', 'exam', 'בחינות אביב, מועד ב׳'],
  ['2027-08-11', '', 'note', 'ערב ט׳ באב, אין בחינות אחרי 16:30'],
  ['2027-08-12', '', 'free', 'צום ט׳ באב, אין לימודים ובחינות'],
  ['2027-08-29', '', 'term', 'תחילת סמסטר קיץ'],
  ['2027-10-01', '2027-10-03', 'off', 'ראש השנה'],
  ['2027-10-04', '', 'note', 'צום גדליה, אין בחינות'],
  ['2027-10-10', '2027-10-11', 'off', 'יום כיפור'],
  ['2027-10-12', '', 'note', 'אין בחינות'],
  ['2027-10-15', '2027-10-23', 'off', 'סוכות ושמחת תורה'],
  ['2027-10-24', '', 'note', 'אסרו חג, אין בחינות'],
  ['2027-10-25', '', 'term', 'סוף סמסטר קיץ'],
  ['2027-10-26', '', 'term', 'תחילת שנת הלימודים הבאה'],
].map(([from, to, kind, title]) => ({ from, to: to || from, kind, title }));
const ACAL_KINDS = { term: 'תחילה וסוף של סמסטר', exam: 'תקופת בחינות', off: 'הטכניון סגור', free: 'אין לימודים', mine: 'המבחנים שלך' };
const ACAL_FIRST = '2026-10', ACAL_LAST = '2027-10';

let acalMonth = '';      // 'YYYY-MM' on screen
let acalExams = null;    // your exam dates, once CheeseFork answered
let acalLoading = null;

const acalDate = key => new Date(key + 'T00:00');
const acalDay = key => fmtDate(acalDate(key));
const acalRange = e => e.from === e.to ? acalDay(e.from) : `${acalDay(e.from)}–${acalDay(e.to)}`;

// Exam dates of this semester's courses (CheeseFork), plus the exam tasks added by hand.
const examCourses = () => {
  const cur = currentSemesterNumber();
  return courses().filter(c => c.status === 'active' || (c.sem === cur && !isComplete(c)));
};
async function loadExamDates() {
  const found = [];
  for (const c of examCourses()) {
    const crs = await cfCourse(c.code);
    for (const [k, label] of [['מועד א', 'א׳'], ['מועד ב', 'ב׳']]) {
      const d = parseCfDate(crs?.general?.[k]);
      if (d) found.push({ code: c.code, name: c.name, moed: label, date: d });
    }
  }
  return found;
}
function withExamTasks(found) {
  const all = [...found];
  for (const t of Store.list('task').filter(t => t.type === 'exam' && t.due && !t.done)) {
    const d = acalDate(t.due.slice(0, 10));
    if (!all.some(f => f.code === t.course && +f.date === +d)) all.push({ code: t.course, name: t.course ? courseLabel(t.course) : t.title, moed: '', date: d, manual: true });
  }
  return all;
}

// The exam list: the number between two exams is the days you have to study.
function examListHtml(found) {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const section = (title, list) => {
    list.sort((a, b) => a.date - b.date);
    if (!list.length) return `<div><h3>${title}</h3><p class="muted">אין מועדים.</p></div>`;
    return `<div><h3>${title}</h3><div class="exam-list">${list.map((e, i) => {
      const gap = i ? daysBetween(list[i - 1].date, e.date) : null;
      const left = daysBetween(today, e.date);
      return `${gap !== null ? `<div class="gap ${gap <= 2 ? 'tight' : gap <= 4 ? 'mid' : 'ok'}"><span>${gap === 0 ? 'באותו יום!' : `${gap} ימים`}</span></div>` : ''}
        <div class="exam-row ${left < 0 ? 'past' : ''}"><b>${fmtDate(e.date)}</b><span>${DAY_NAMES[e.date.getDay()]}</span>
          <span class="grow">${esc(e.name)}${e.moed ? ` <small class="muted">מועד ${e.moed}</small>` : ''}</span>
          <small class="muted">${left < 0 ? 'עבר' : left === 0 ? 'היום' : `בעוד ${left} ימים`}</small></div>`;
    }).join('')}</div></div>`;
  };
  if (!found.length) return '<p class="empty">עוד לא פורסמו מועדים לקורסים שלך. אם הקורסים לא מסומנים "בלימוד" – סמן אותם בתוכנית.</p>';
  return `<div class="acal-exams">${section('מועד א׳', found.filter(f => f.moed === 'א׳' || f.manual))}${section('מועד ב׳', found.filter(f => f.moed === 'ב׳'))}</div>`;
}

// One month: a day takes the colour of its strongest event; the text appears on the first day of a range.
function acalGrid(month, exams) {
  const [y, m] = month.split('-').map(Number);
  const first = new Date(y, m - 1, 1), days = new Date(y, m, 0).getDate();
  const todayKey = ymd(new Date());
  const rank = ['off', 'free', 'term', 'exam'];
  let cells = '<i class="acal-pad"></i>'.repeat(first.getDay());
  for (let d = 1; d <= days; d++) {
    const key = `${month}-${String(d).padStart(2, '0')}`;
    const evs = ACAL.filter(e => e.from <= key && key <= e.to);
    const kind = rank.find(k => evs.some(e => e.kind === k)) || '';
    const mine = exams.filter(e => ymd(e.date) === key);
    const labels = evs.filter(e => e.from === key || d === 1);
    const tip = [...mine.map(e => `${e.name}${e.moed ? ` מועד ${e.moed}` : ''}`), ...evs.map(e => e.title)].join(' · ');
    cells += `<div class="acal-day ${kind}${key === todayKey ? ' today' : ''}" title="${esc(tip)}"><b>${d}</b>
      ${mine.map(e => `<span class="acal-ev mine">${esc(e.name)}</span>`).join('')}
      ${labels.map(e => `<span class="acal-ev">${esc(e.title)}</span>`).join('')}</div>`;
  }
  return `<div class="acal-grid">${DAY_NAMES.map(n => `<div class="acal-dow">${n}</div>`).join('')}${cells}</div>`;
}

function acalMonthList(month, exams) {
  const rows = [
    ...ACAL.filter(e => e.from.slice(0, 7) <= month && month <= e.to.slice(0, 7)).map(e => ({ at: e.from, when: acalRange(e), kind: e.kind, title: e.title })),
    ...exams.filter(e => ymd(e.date).slice(0, 7) === month).map(e => ({ at: ymd(e.date), when: fmtDate(e.date), kind: 'mine', title: `${e.name}${e.moed ? ` – מועד ${e.moed}` : ''}` })),
  ].sort((a, b) => a.at.localeCompare(b.at));
  return rows.length ? rows.map(r => `<div class="acal-row ${r.kind}"><b>${r.when}</b><span>${esc(r.title)}</span></div>`).join('') : '<p class="muted">אין אירועים החודש.</p>';
}

function renderAcal(root) {
  const todayKey = ymd(new Date());
  if (!acalMonth) acalMonth = todayKey.slice(0, 7);
  acalMonth = acalMonth < ACAL_FIRST ? ACAL_FIRST : acalMonth > ACAL_LAST ? ACAL_LAST : acalMonth;
  const exams = withExamTasks(acalExams || []);
  const left = key => daysBetween(acalDate(todayKey), acalDate(key));
  const next = ACAL.filter(e => (e.kind === 'term' || e.kind === 'exam') && e.from >= todayKey).slice(0, 3);
  const shift = n => { const [y, m] = acalMonth.split('-').map(Number); return ymd(new Date(y, m - 1 + n, 1)).slice(0, 7); };
  root.innerHTML = `
    <section class="panel">
      <div class="toolbar">
        <h2>🗓️ לוח שנה אקדמי</h2>
        <div class="row wrap">
          <a class="btn" href="${ACAL_SOURCE}" target="_blank" rel="noopener">ללוח הרשמי ↗</a>
          <button class="btn" type="button" data-go="tools">← לכלים</button>
        </div>
      </div>
      ${next.length ? `<div class="acal-next">${next.map(e => `<div class="${e.kind}"><span>${esc(e.title)}</span><b>${acalRange(e)}</b><small class="muted">${left(e.from) === 0 ? 'היום' : `בעוד ${left(e.from)} ימים`}</small></div>`).join('')}</div>`
    : '<p class="muted">הלוח של השנה הבאה עוד לא נוסף לאפליקציה.</p>'}
      <div class="acal-nav">
        <button class="btn small" type="button" data-acal="${shift(-1)}" ${acalMonth === ACAL_FIRST ? 'disabled' : ''} aria-label="חודש קודם">→</button>
        <h3>${acalDate(acalMonth + '-01').toLocaleDateString(LOCALE, { month: 'long', year: 'numeric' })}</h3>
        <button class="btn small" type="button" data-acal="${shift(1)}" ${acalMonth === ACAL_LAST ? 'disabled' : ''} aria-label="חודש הבא">←</button>
        <button class="btn small" type="button" data-acal="${todayKey.slice(0, 7)}">החודש</button>
      </div>
      ${acalGrid(acalMonth, exams)}
      <div class="acal-legend">${Object.entries(ACAL_KINDS).map(([k, l]) => `<span class="${k}">${l}</span>`).join('')}</div>
      <div class="acal-list">${acalMonthList(acalMonth, exams)}</div>
      <div id="acalExams">
        <h2>🎯 לוח מבחנים ומרווחים</h2>
        <p class="muted">קורסי הסמסטר שלך (${examCourses().length}). המספרים בין מבחנים הם ימי למידה: אדום = עד יומיים, כתום = 3–4, ירוק = 5+. מועדים מ-CheeseFork וממשימות מסוג מבחן.</p>
        ${acalExams ? examListHtml(exams) : '<p class="muted">טוען מ-CheeseFork…</p>'}
      </div>
    </section>`;
  $$('[data-acal]', root).forEach(b => b.onclick = () => { acalMonth = b.dataset.acal; render(); });
  // Loaded again when the list of courses changes.
  const key = examCourses().map(c => c.code).join();
  if (acalLoading !== key) {
    acalLoading = key;
    loadExamDates().catch(() => []).then(found => {
      if (acalLoading !== key) return;
      acalExams = found;
      if (currentView === 'acal') render();
    });
  }
}
