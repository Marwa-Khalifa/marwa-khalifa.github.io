/* PQ System — Program Quality + Content development operating system.
   All data stays in this browser (localStorage). Nothing is sent anywhere. */
(function () {
'use strict';
const FW = window.PQ_FRAMEWORK, LIB = window.PQ_LIBRARY;
const KEY = 'pq.system.v2';
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const todayISO = () => { const d = new Date(); return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); };
const addDays = (iso, n) => { if (!iso) return ''; const d = new Date(iso + 'T00:00:00'); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
const daysBetween = (a, b) => Math.round((new Date(b + 'T00:00:00') - new Date(a + 'T00:00:00')) / 864e5);
const pct = (v, d = 0) => (v === null || v === undefined || isNaN(v)) ? '—' : (v * 100).toFixed(d) + '%';
const num = v => (v === '' || v === null || v === undefined || isNaN(+v)) ? null : +v;
const L = k => FW.lists[k] || [];
const WS = FW.workstreams, PH = FW.phases;
const AR_DAYS = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
const AR_MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
const arDate = iso => { if (!iso) return ''; const d = new Date(iso + 'T00:00:00'); return `${AR_DAYS[d.getDay()]} ${d.getDate()} ${AR_MONTHS[d.getMonth()]}`; };

/* ---------------- state ---------------- */
function blank() {
  return {
    _type: 'pq-backup', _version: 2,
    round: { code: 'R1', name: '', program: '', start: '', end: '', next: '', setupStart: todayISO(), cycleReviewsDone: '', cyclesEnded: '', notes: '' },
    sessions: [], observations: [], checks: [], issues: [], recs: [], reviews: [], interventions: [], feedback: [], weekly: [],
    participants: [], prepost: [], followups: [],
    tools: FW.toolsDefault.map(t => Object.assign({}, t)),
    decisions: {}, taskState: {}, krState: {}, foundation: {},
    focus: { top: ['', '', ''], waiting: ['', '', ''] },
    meta: { created: new Date().toISOString(), updated: '', lastBackup: '' },
  };
}
function normalize(s) {
  const b = blank();
  for (const k of Object.keys(b)) if (s[k] === undefined) s[k] = b[k];
  for (const k of Object.keys(b.round)) if (s.round[k] === undefined) s.round[k] = b.round[k];
  for (const k of Object.keys(b.meta)) if (s.meta[k] === undefined) s.meta[k] = b.meta[k];
  // make sure framework tools exist
  for (const t of FW.toolsDefault) if (!s.tools.find(x => x.id === t.id)) s.tools.push(Object.assign({}, t));
  return s;
}
function load() {
  try { const raw = localStorage.getItem(KEY); if (raw) return normalize(JSON.parse(raw)); } catch (e) { console.warn(e); }
  return blank();
}
let S = load();
let storageOk = true;
function save(msg) {
  S.meta.updated = new Date().toISOString();
  try { localStorage.setItem(KEY, JSON.stringify(S)); storageOk = true; } catch (e) { storageOk = false; toast('⚠ مقدرتش أحفظ في المتصفح — اعملي Backup دلوقتي'); return; }
  if (msg) toast(msg);
  renderNav();
}
let toastT;
function toast(m) { const t = $('#toast'); t.textContent = m; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => t.hidden = true, 2600); }

/* ---------------- tasks: due, status, phase ---------------- */
function taskSt(id) { return S.taskState[id] || {}; }
function taskStatus(t) { return taskSt(t.id).status || t.defaultStatus || 'Not started'; }
function taskDue(t) {
  const st = taskSt(t.id); if (st.due) return st.due;
  const r = S.round;
  if (t.phase === '0') return r.setupStart ? addDays(r.setupStart, 13) : '';
  if (t.phase === 'A') return r.next ? addDays(r.next, -28) : '';
  if (t.phase === 'B') return r.next ? addDays(r.next, -14) : '';
  if (t.phase === 'E') return r.end ? addDays(r.end, 14) : '';
  return '';
}
function isRecurring(t) { return ['C', 'D', 'X'].includes(t.phase) || !!t.ongoing; }
function taskTags(t) { return (t.pri ? ' <span class="pill pri" title="من أولوياتك رقم 1">⭐ أولوية 1</span>' : '') + (t.ongoing ? ' <span class="pill">♻ دايمًا</span>' : '') + (t.src === 'list' ? ' <span class="pill new">جديدة</span>' : ''); }
function taskOverdue(t) { const s = taskStatus(t); if (s === 'Done' || s === 'N/A') return false; const d = taskDue(t); return !!d && d < todayISO(); }
function currentPhase() {
  const r = S.round, t = todayISO();
  const setupOpen = FW.tasks.filter(x => x.phase === '0').some(x => !['Done', 'N/A'].includes(taskStatus(x)));
  if (r.start && t >= r.start && (!r.end || t <= r.end)) return { id: 'C', label: 'الراوند شغال (ج + د)', setupOpen };
  if (r.end && t > r.end && t <= addDays(r.end, 14)) return { id: 'E', label: 'آخر الراوند (هـ)', setupOpen };
  if (r.next && t >= addDays(r.next, -14) && t < r.next) return { id: 'B', label: 'قبل الراوند الجاي بأسبوعين (ب)', setupOpen };
  if (r.next && t >= addDays(r.next, -28) && t < r.next) return { id: 'A', label: 'قبل الراوند الجاي بـ 4 أسابيع (أ)', setupOpen };
  if (r.next && t < addDays(r.next, -28)) return { id: 'A', label: 'تجهيز للراوند الجاي (أ)', setupOpen };
  return { id: setupOpen ? '0' : 'A', label: setupOpen ? 'تأسيس النظام' : 'تجهيز (أ) — حددي تاريخ الراوند الجاي', setupOpen };
}

/* ---------------- record helpers ---------------- */
function nextId(prefix, arr, round = true) {
  const code = round ? (S.round.code || 'R1') + '-' : '';
  const re = new RegExp('^' + prefix + '-' + (round ? '[A-Za-z0-9]+-' : '') + '(\\d+)$');
  let mx = 0; for (const r of arr) { const m = String(r.id || '').match(re); if (m) mx = Math.max(mx, +m[1]); }
  return `${prefix}-${code}${String(mx + 1).padStart(prefix === 'INT' ? 2 : 3, '0')}`;
}
function nextIdFor(prefix, arr, code) {
  const re = new RegExp('^' + prefix + '-' + code.replace(/[^A-Za-z0-9]/g, '') + '-(\\d+)$');
  let mx = 0; for (const r of arr) { const m = String(r.id || '').match(re); if (m) mx = Math.max(mx, +m[1]); }
  return `${prefix}-${code.replace(/[^A-Za-z0-9]/g, '')}-${String(mx + 1).padStart(3, '0')}`;
}
const ORDINALS = ['الأولى', 'التانية', 'التالتة', 'الرابعة', 'الخامسة', 'السادسة', 'السابعة', 'التامنة', 'التاسعة', 'العاشرة'];
function uniq(a) { return [...new Set(a.filter(x => x !== undefined && x !== null && String(x).trim() !== '').map(String))]; }
function roundOpts() { return uniq([S.round.code, ...Array.from({ length: 12 }, (_, i) => 'R' + (i + 1)), ...S.observations.map(o => o.round)]).sort((a, b) => (parseInt(a.slice(1)) || 0) - (parseInt(b.slice(1)) || 0)).map(v => [v, '']); }
function sessionOpts() { return [...ORDINALS.map(o => ['الجلسة ' + o, '']), ...S.sessions.map(x => [x.id, x.topic || '']), ...uniq(S.observations.map(o => o.sesId)).filter(v => !v.startsWith('الجلسة ') && !S.sessions.some(x => x.id === v)).map(v => [v, ''])]; }
function obsScore(o) { const sc = (o.scores || []).map(num); if (sc.length < 8 || sc.some(v => v === null)) return null; return sc.reduce((a, b) => a + b, 0) / 8 / 5; }
function sessionObserved(s) { return S.observations.some(o => o.sesId === s.id); }
function issueActionDefined(i) { return !!(i.action && i.owner && i.deadline); }
function issueDue(i) { return !!i.deadline && i.deadline <= todayISO(); }
function issueOnTime(i) { return i.status === 'Closed' && i.closedDate && i.closureEvidence && i.closedDate <= i.deadline; }
function issueOverdue(i) { return !!i.deadline && !['Closed', 'Cancelled'].includes(i.status) && i.deadline < todayISO(); }
function reviewMeasurable(r) { const c = r.crit || {}; return c.C1 === 'Meets' && c.C2 === 'Meets' && c.C7 === 'Meets'; }
function intStats(it) {
  const rows = S.prepost.filter(p => p.intId === it.id);
  const m = rows.filter(p => num(p.pre) !== null && num(p.post) !== null);
  const avg = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : null;
  const pre = avg(m.map(p => +p.pre / 100)), post = avg(m.map(p => +p.post / 100));
  const fu = S.followups.filter(f => f.intId === it.id), ap = fu.filter(f => f.applied === 'Yes');
  const preDone = it.preDone === 'Yes' || rows.some(p => num(p.pre) !== null);
  const postDone = it.postDone === 'Yes' || rows.some(p => num(p.post) !== null);
  return { n: m.length, rows: rows.length, pre, post, gain: (pre !== null && post !== null) ? post - pre : null, fuN: fu.length, applied: ap.length, appPct: fu.length ? ap.length / fu.length : null, preDone, postDone };
}

/* ---------------- KR calculations ---------------- */
function ratio(a, b) { return b ? { v: a / b, n: b } : { v: null, n: 0 }; }
function calcKR(id) {
  const tr = S.observations.filter(o => o.type === 'Training' && obsScore(o) !== null);
  const me = S.observations.filter(o => o.type === 'Mentoring' && obsScore(o) !== null);
  const avg = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : null;
  const del = t => S.sessions.filter(s => s.type === t && s.status === 'Delivered');
  const val = S.issues.filter(i => i.validated === 'Yes');
  const major = S.reviews.filter(r => r.major === 'Yes');
  const appr = S.recs.filter(r => r.decision === 'Approved');
  switch (id) {
    case '1.1': return { v: avg(tr.map(obsScore)), n: tr.length };
    case '1.2': { const d = del('Training'); return ratio(d.filter(sessionObserved).length, d.length); }
    case '1.3': return ratio(S.issues.filter(issueActionDefined).length, S.issues.length);
    case '1.4': { const y = S.checks.filter(c => c.result === 'Yes').length, n = S.checks.filter(c => c.result === 'No').length; return ratio(y, y + n); }
    case '2.1': { const a = S.interventions.filter(i => i.applicable === 'Yes'); return ratio(a.filter(i => { const s = intStats(i); return s.preDone && s.postDone; }).length, a.length); }
    case '2.2': { let w = 0, s = 0; for (const i of S.interventions) { const st = intStats(i); if (st.gain !== null && st.n) { w += st.n; s += st.gain * st.n; } } return { v: w ? s / w : null, n: w, pp: true }; }
    case '2.3': return ratio(S.reviews.filter(reviewMeasurable).length, S.reviews.length);
    case '2.4': return ratio(S.followups.filter(f => f.applied === 'Yes').length, S.followups.length);
    case '3.1': return { v: avg(me.map(obsScore)), n: me.length };
    case '3.2': { const d = del('Mentoring'); return ratio(d.filter(sessionObserved).length, d.length); }
    case '3.3': { const f = S.feedback.filter(x => x.touchpoint === 'Mentoring'); const r = f.reduce((a, x) => a + (num(x.responses) || 0), 0), s = f.reduce((a, x) => a + (num(x.satisfied) || 0), 0); return ratio(s, r); }
    case '3.4': { const m = S.issues.filter(i => i.source === 'Mentoring' && i.recurring === 'Yes'); return ratio(m.filter(i => i.rootCause && issueActionDefined(i)).length, m.length); }
    case '4.1': { const a = S.feedback.reduce((x, f) => x + (num(f.attended) || 0), 0), r = S.feedback.reduce((x, f) => x + (num(f.responses) || 0), 0); return ratio(r, a); }
    case '4.2': { const d = num(S.round.cycleReviewsDone), e = num(S.round.cyclesEnded); return e ? { v: (d || 0) / e, n: e } : { v: null, n: 0 }; }
    case '4.3': return ratio(val.filter(issueActionDefined).length, val.length);
    case '4.4': { const due = S.issues.filter(issueDue); return ratio(due.filter(issueOnTime).length, due.length); }
    case '4.5': return ratio(appr.filter(r => r.implemented === 'Yes').length, appr.length);
    case '5.1': return ratio(major.filter(r => r.status && r.status !== 'Pending review').length, major.length);
    case '5.2': return ratio(major.filter(r => r.comments === 'Yes').length, major.length);
    case '5.3': return ratio(S.recs.filter(r => r.evidenceLink).length, S.recs.length);
    case '5.4': { const c = appr.filter(r => r.type === 'Content'); return ratio(c.filter(r => r.implemented === 'Yes').length, c.length); }
  }
  return { v: null, n: 0 };
}
function krTarget(k) { const m = String(k.target).match(/(\d+)\s*%/); return m ? +m[1] / 100 : null; }
function krDisplay(id) {
  const r = calcKR(id); const k = FW.krs.find(x => x.id === id); const t = krTarget(k);
  if (r.v === null) return { text: 'Not measured', cls: 'nm', r, t, state: 'nm' };
  const text = r.pp ? (r.v >= 0 ? '+' : '') + (r.v * 100).toFixed(1) + ' نقطة' : pct(r.v, 1);
  let state = 'info';
  if (t !== null && !r.pp) state = r.v >= t ? 'good' : (r.v >= t - 0.15 ? 'warn' : 'bad');
  return { text, r, t, state, prelim: r.n < 5 };
}

/* ---------------- module definitions ---------------- */
const F = (k, l, t = 'text', extra = {}) => Object.assign({ k, l, t }, extra);
const MODS = {
  sessions: { title: 'الجلسات', icon: '🗓', prefix: 'SES', ws: [3, 4], intro: 'كل جلسة مخططة ومنفذة (تدريب / mentoring / event). ده مصدر الـ denominator لـ KR 1.2 و3.2. علّمي «مختارة للـ observation» للي هتتشاف.',
    fields: [F('id', 'SES ID', 'id'), F('type', 'النوع', 'select', { o: 'ActivityType', req: 1 }), F('date', 'التاريخ', 'date'), F('topic', 'الموضوع / Module', 'text', { req: 1 }), F('lead', 'Trainer / Mentor'), F('program', 'البرنامج'), F('location', 'المكان / المحافظة'), F('intId', 'INT ID', 'ref', { ref: 'interventions' }), F('status', 'الحالة', 'select', { o: 'SessionStatus' }), F('selected', 'مختارة للـ observation؟', 'select', { o: 'YesNo' }), F('attended', 'عدد الحضور', 'number'), F('notes', 'ملاحظات', 'textarea')],
    cols: [['id', 'ID'], ['date', 'التاريخ'], ['type', 'النوع'], ['topic', 'الموضوع'], ['lead', 'Trainer/Mentor'], ['status', 'الحالة'], ['selected', 'مختارة'], [r => sessionObserved(r) ? '<span class="pill good">اتشافت</span>' : (r.selected === 'Yes' ? '<span class="pill warn">لسه</span>' : '—'), 'Observed']] },
  observations: { title: 'الـ Observations', icon: '👁', prefix: 'OBS', ws: [4], intro: 'نتيجة كل observation (تدريب أو mentoring) على 8 معايير من 1 لـ 5. الدرجة بتطلع لما الـ 8 يتقيموا. الـ feedback للـ trainer لازم خلال 48 ساعة.',
    fields: [F('round', 'الراوند', 'combo', { opts: roundOpts, req: 1, hint: 'اختاري رقم الراوند — الـ OBS ID بيتظبط لوحده' }), F('id', 'OBS ID', 'id', { hint: 'بيتعمل أوتوماتيك من الراوند' }), F('type', 'النوع', 'select', { o: 'ActivityType', req: 1 }), F('sesId', 'الجلسة', 'combo', { opts: sessionOpts, req: 1, hint: 'اختاري رقم الجلسة أو جلسة متسجلة، أو اكتبي اسم السيشن' }), F('date', 'التاريخ', 'date'), F('topic', 'الموضوع'), F('lead', 'Trainer / Mentor'), F('observer', 'الـ Observer'), F('mode', 'طريقة التنفيذ', 'combo', { o: 'ObsMode', hint: 'لو «أخرى» اكتبي الطريقة' }), F('scores', 'المعايير', 'criteria'), F('strengths', 'نقط القوة', 'textarea'), F('improvements', 'تحسينات أولوية (2–3 بالكتير)', 'textarea'), F('debrief', 'ملخص الـ Debrief مع الـ trainer / الـ mentor (اختياري)', 'textarea', { full: 1, hint: 'اتكلمتوا في إيه، واتفقتوا على إيه — ده سجل الـ feedback (N07)' }), F('fbStatus', 'حالة الـ feedback', 'select', { o: 'FeedbackStatus' }), F('fbDate', 'تاريخ الـ feedback', 'date'), F('urgent', 'محتاجة تصعيد؟', 'select', { o: 'YesNo' }), F('escalateTo', 'التصعيد لـ', 'combo', { o: 'EscalateTo', hint: 'اختاري أو اكتبي اسم تاني' }), F('evidence', 'لينك الدليل', 'link'), F('issueIds', 'Issue IDs المرتبطة')],
    cols: [['id', 'ID'], ['date', 'التاريخ'], ['type', 'النوع'], ['topic', 'الموضوع'], ['lead', 'Trainer/Mentor'], [r => { const s = obsScore(r); return s === null ? '<span class="muted">ناقص</span>' : `<span class="pill ${s >= .9 ? 'good' : s >= .75 ? 'warn' : 'bad'}">${pct(s, 1)}</span>`; }, 'الدرجة'], [r => r.fbStatus === 'Shared' || r.fbStatus === 'Agreed actions' ? '<span class="pill good">اتقال</span>' : '<span class="pill warn">' + esc(r.fbStatus || 'Not yet') + '</span>', 'Feedback']] },
  checks: { title: 'الـ Compliance', icon: '☑', prefix: 'CHK', ws: [4, 6], intro: 'KR 1.4 — الـ Minimum Standards قبل/أثناء/بعد كل جلسة. Compliance = Yes ÷ (Yes + No). أي No اعمليلها مشكلة.',
    fields: [F('id', 'CHK ID', 'id'), F('sesId', 'SES ID', 'ref', { ref: 'sessions' }), F('date', 'التاريخ', 'date'), F('stage', 'المرحلة', 'select', { o: 'CheckStage' }), F('item', 'البند', 'select', { o: 'MinStandardItem' }), F('result', 'النتيجة', 'select', { o: 'YesNoNA', req: 1 }), F('note', 'ملاحظة / دليل', 'textarea'), F('issueId', 'Issue ID')],
    cols: [['id', 'ID'], ['date', 'التاريخ'], ['sesId', 'الجلسة'], ['stage', 'المرحلة'], ['item', 'البند'], [r => `<span class="pill ${r.result === 'Yes' ? 'good' : r.result === 'No' ? 'bad' : ''}">${esc(r.result)}</span>`, 'النتيجة']] },
  issues: { title: 'المشاكل والـ Actions', icon: '⚑', prefix: 'ISS', ws: [6], intro: 'Log واحد لكل المشاكل من كل المصادر (KR 1.3، 1.4، 3.3، 3.4، 4.3، 4.4). Action + Owner + Deadline، والقفل بدليل بس.',
    fields: [F('id', 'ISS ID', 'id'), F('date', 'تاريخ التسجيل', 'date'), F('source', 'المصدر', 'select', { o: 'IssueSource', req: 1 }), F('related', 'السجل المرتبط (OBS/CHK/FB…)'), F('desc', 'وصف المشكلة', 'textarea', { req: 1, full: 1 }), F('category', 'التصنيف', 'select', { o: 'IssueCategory' }), F('validated', 'Validated؟', 'select', { o: 'Validated', hint: 'Yes لو فيه دليل أو اتكررت من مصدرين' }), F('recurring', 'متكررة؟', 'select', { o: 'YesNo' }), F('rootCause', 'Root cause', 'select', { o: 'RootCause', hint: 'اسألي «ليه؟» 5 مرات' }), F('action', 'الـ Corrective action', 'textarea', { full: 1 }), F('owner', 'Owner'), F('deadline', 'Deadline', 'date'), F('status', 'الحالة', 'select', { o: 'IssueStatus' }), F('closedDate', 'تاريخ القفل', 'date'), F('closureEvidence', 'لينك دليل القفل', 'link', { hint: 'من غيره مايتحسبش on time' }), F('escalated', 'اتصعدت (تاريخ)', 'date'), F('notes', 'ملاحظات', 'textarea')],
    rowClass: r => issueOverdue(r) ? 'overdue' : (r.status === 'Closed' ? 'done' : ''),
    cols: [['id', 'ID'], ['date', 'التاريخ'], ['source', 'المصدر'], [r => esc((r.desc || '').slice(0, 90)) + ((r.desc || '').length > 90 ? '…' : ''), 'المشكلة'], ['validated', 'Validated'], [r => issueActionDefined(r) ? '<span class="pill good">✓</span>' : '<span class="pill bad">ناقصة</span>', 'Action'], ['owner', 'Owner'], ['deadline', 'Deadline'], [r => `<span class="pill ${r.status === 'Closed' ? 'good' : issueOverdue(r) ? 'bad' : 'warn'}">${esc(r.status || 'Open')}${issueOverdue(r) ? ' · متأخرة' : ''}</span>`, 'الحالة']] },
  recs: { title: 'التوصيات', icon: '💡', prefix: 'REC', ws: [7, 8], intro: 'كل توصية (Operational أو Content) بدليل وأولوية، والقرار للـ PDL. KR 4.5، 5.3، 5.4.',
    fields: [F('id', 'REC ID', 'id'), F('date', 'التاريخ', 'date'), F('type', 'النوع', 'select', { o: 'RecType', req: 1 }), F('text', 'التوصية', 'textarea', { req: 1, full: 1 }), F('evidence', 'مصادر الدليل', 'textarea', { hint: 'OBS، gain، feedback، mentors…' }), F('evidenceLink', 'لينك الدليل', 'link', { req: 1, hint: 'إجباري — شرط KR 5.3' }), F('linked', 'السجلات المرتبطة (ISS/OBS/INT)'), F('impact', 'الأثر المتوقع', 'select', { o: 'Impact' }), F('submittedTo', 'اتبعتت لـ'), F('submitted', 'تاريخ الإرسال', 'date'), F('decision', 'القرار', 'select', { o: 'RecDecision' }), F('decisionDate', 'تاريخ القرار', 'date'), F('rationale', 'سبب القرار', 'textarea'), F('implOwner', 'مسؤول التنفيذ'), F('due', 'موعد التنفيذ', 'date'), F('implemented', 'اتنفذت؟', 'select', { o: 'YesPartialNo' }), F('version', 'اتنفذت فين (version)'), F('verified', 'اتأكدنا في الراوند الجاي؟', 'select', { o: 'YesPartialNo' }), F('result', 'النتيجة قبل/بعد', 'textarea')],
    cols: [['id', 'ID'], ['type', 'النوع'], [r => esc((r.text || '').slice(0, 90)), 'التوصية'], ['impact', 'الأثر'], [r => r.evidenceLink ? '<span class="pill good">✓</span>' : '<span class="pill bad">ناقص</span>', 'دليل'], ['decision', 'القرار'], ['implemented', 'اتنفذت'], ['verified', 'Verified']] },
  reviews: { title: 'مراجعات المحتوى', icon: '📑', prefix: 'CR', ws: [2, 8], intro: 'مراجعة كل session plan أو تحديث محتوى على 9 معايير (C1–C9). C1 وC2 وC7 لازم Meets عشان المحتوى يبقى قابل للقياس (KR 2.3). كمان الـ version log لتطويرك.',
    fields: [F('id', 'CR ID', 'id'), F('date', 'التاريخ', 'date'), F('module', 'الـ Module / المكون', 'text', { req: 1 }), F('version', 'الـ Version اللي اتراجعت'), F('major', 'تحديث كبير (major)؟', 'select', { o: 'YesNo' }), F('owner', 'صاحب المحتوى'), F('reviewer', 'المراجع', 'text', { hint: 'لو المحتوى من تطويرك، حد تاني يراجع' }), F('link', 'لينك المحتوى / شيت المراجعة', 'link'), F('crit', 'المعايير C1–C9', 'cr'), F('comments', 'الـ comments اتوثقت؟', 'select', { o: 'YesNo' }), F('recIds', 'REC IDs'), F('pdl', 'قرار الـ PDL'), F('finalVersion', 'الـ Final version'), F('status', 'الحالة', 'select', { o: 'CRStatus' }), F('changeNote', 'Change note (اتغير إيه وليه)', 'textarea', { full: 1 })],
    cols: [['id', 'ID'], ['date', 'التاريخ'], ['module', 'الـ Module'], ['version', 'Version'], [r => `${Object.values(r.crit || {}).filter(x => x === 'Meets').length}/9`, 'Meets'], [r => reviewMeasurable(r) ? '<span class="pill good">قابل للقياس</span>' : '<span class="pill warn">لأ</span>', '2.3'], ['status', 'الحالة']] },
  interventions: { title: 'الـ Interventions والتعلم', icon: '🎯', prefix: 'INT', ws: [2, 5], intro: 'كل تدريب/module: الـ objective، والـ pre/post، والـ gain، والتطبيق. الأرقام بتتحسب لوحدها من تاب Pre/Post والمتابعة.',
    fields: [F('id', 'INT ID', 'id'), F('topic', 'الموضوع / Module', 'text', { req: 1 }), F('start', 'تاريخ البداية', 'date'), F('lead', 'الـ Trainer'), F('applicable', 'ينطبق عليه pre/post؟', 'select', { o: 'YesNo', hint: 'تعريف applicable — قرار D6' }), F('objective', 'Learning objective (يتقاس)', 'textarea', { full: 1, hint: 'المشارك هيقدر «يعمل» إيه؟ فعل + مخرج' }), F('output', 'المخرج / الـ competency', 'textarea'), F('indicator', 'Application indicator', 'textarea', { hint: 'إيه اللي هيتغير في البيزنس خلال 6 أسابيع؟' }), F('preDone', 'الـ Pre اتعمل؟', 'select', { o: 'YesNo' }), F('postDone', 'الـ Post اتعمل؟', 'select', { o: 'YesNo' }), F('formLink', 'لينك الـ Pre/Post Form', 'link'), F('notes', 'ملاحظات', 'textarea')],
    cols: [['id', 'ID'], ['topic', 'الموضوع'], ['start', 'البداية'], ['applicable', 'Applicable'], [r => { const s = intStats(r); return `${s.preDone ? '✓' : '✗'} / ${s.postDone ? '✓' : '✗'}`; }, 'Pre / Post'], [r => intStats(r).n || '—', 'Matched n'], [r => { const s = intStats(r); return s.gain === null ? '—' : `${pct(s.pre)} → ${pct(s.post)} <b>(${s.gain >= 0 ? '+' : ''}${(s.gain * 100).toFixed(0)})</b>`; }, 'Gain'], [r => { const s = intStats(r); return s.fuN ? pct(s.appPct) + ` (n=${s.fuN})` : '—'; }, 'تطبيق'], [r => r.start ? addDays(r.start, 35) : '—', 'Follow-up']] },
  participants: { title: 'المشاركين', icon: '👥', prefix: 'P', ws: [5], parent: 'interventions', intro: 'بيانات شخصية — بتفضل على جهازك بس. PID ثابت لكل مشارك.',
    fields: [F('id', 'PID', 'id'), F('name', 'الاسم', 'text', { req: 1 }), F('business', 'اسم المشروع'), F('sector', 'القطاع'), F('ptype', 'النوع', 'select', { list: ['Micro', 'Small', 'Startup / idea', 'Other'] }), F('governorate', 'المحافظة'), F('phone', 'التليفون'), F('mentor', 'الـ Mentor'), F('consent', 'Consent؟', 'select', { o: 'YesNo' }), F('notes', 'ملاحظات', 'textarea')],
    cols: [['id', 'PID'], ['name', 'الاسم'], ['business', 'المشروع'], ['sector', 'القطاع'], ['governorate', 'المحافظة'], ['mentor', 'Mentor'], ['consent', 'Consent']] },
  prepost: { title: 'Pre/Post', icon: '📈', prefix: 'PP', ws: [5], parent: 'interventions', intro: 'صف لكل مشارك في كل intervention. الدرجة كنسبة من 100.',
    fields: [F('id', 'ID', 'id'), F('intId', 'INT ID', 'ref', { ref: 'interventions', req: 1 }), F('pid', 'PID', 'ref', { ref: 'participants', req: 1 }), F('pre', 'Pre (%)', 'number'), F('post', 'Post (%)', 'number'), F('notes', 'ملاحظات')],
    cols: [['intId', 'INT'], ['pid', 'PID'], [r => esc((S.participants.find(p => p.id === r.pid) || {}).name || ''), 'الاسم'], ['pre', 'Pre %'], ['post', 'Post %'], [r => (num(r.pre) !== null && num(r.post) !== null) ? ((r.post - r.pre >= 0 ? '+' : '') + (r.post - r.pre)) : '<span class="muted">مش matched</span>', 'Gain']] },
  followups: { title: 'متابعة التطبيق', icon: '🔁', prefix: 'FU', ws: [5], parent: 'interventions', intro: 'بعد 4–6 أسابيع: المشارك طبق ولا لأ، وإيه الدليل (KR 2.4).',
    fields: [F('id', 'ID', 'id'), F('intId', 'INT ID', 'ref', { ref: 'interventions', req: 1 }), F('pid', 'PID', 'ref', { ref: 'participants' }), F('date', 'التاريخ', 'date'), F('method', 'الطريقة', 'select', { list: ['Follow-up form', 'Phone call', 'Mentor observation', 'Assignment / artefact', 'Business data'] }), F('applied', 'طبّق؟', 'select', { o: 'YesPartialNo', req: 1 }), F('what', 'إيه اللي اتغير (الدليل)', 'textarea', { full: 1 }), F('link', 'لينك الدليل', 'link'), F('barrier', 'لو ماطبقش: ليه؟')],
    cols: [['date', 'التاريخ'], ['intId', 'INT'], ['pid', 'PID'], ['method', 'الطريقة'], ['applied', 'طبّق'], [r => esc((r.what || '').slice(0, 70)), 'الدليل']] },
  feedback: { title: 'الـ Feedback', icon: '💬', prefix: 'FB', ws: [5], intro: 'إجماليات كل نقطة feedback. KR 3.3 (Mentoring) و4.1 (كل النقط). الردود نفسها في Google Forms.',
    fields: [F('id', 'FB ID', 'id'), F('touchpoint', 'الـ Touchpoint', 'select', { o: 'Touchpoint', req: 1 }), F('date', 'التاريخ', 'date'), F('ref', 'SES / INT ID'), F('attended', 'الحضور (n)', 'number'), F('responses', 'الردود (n)', 'number'), F('satisfied', 'راضيين 4–5 (n)', 'number'), F('avg', 'متوسط /5', 'number'), F('themes', 'أهم التعليقات', 'textarea', { full: 1 }), F('links', 'Issue / REC IDs'), F('formLink', 'لينك الـ Form', 'link')],
    cols: [['id', 'ID'], ['date', 'التاريخ'], ['touchpoint', 'Touchpoint'], ['ref', 'Ref'], [r => num(r.attended) ? pct((num(r.responses) || 0) / r.attended) : '—', 'Response rate'], [r => num(r.responses) ? pct((num(r.satisfied) || 0) / r.responses) : '—', '% راضيين'], ['avg', 'متوسط']] },
  weekly: { title: 'المراجعة الأسبوعية', icon: '🗒', prefix: 'WK', ws: [0, 6, 7], intro: 'كل خميس 45 دقيقة. الأرقام بتطلع لوحدها، وزرار «ولّدي الـ Weekly Update» بيكتبلك الرسالة.',
    fields: [F('id', 'ID', 'id'), F('week', 'بداية الأسبوع', 'date', { req: 1 }), F('done', 'اتعمل الأسبوع ده (أهم 3)', 'textarea', { full: 1 }), F('next', 'أهم 3 للأسبوع الجاي', 'textarea', { full: 1 }), F('blockers', 'Blockers / مستنية مين', 'textarea'), F('decisions', 'قرارات محتاجاها', 'textarea'), F('sent', 'الـ Update اتبعت (تاريخ)', 'date')],
    cols: [['week', 'الأسبوع'], [r => esc((r.done || '').slice(0, 100)), 'اتعمل'], [r => esc((r.next || '').slice(0, 80)), 'الجاي'], ['sent', 'اتبعت']] },
  tools: { title: 'الأدوات', icon: '🧰', prefix: 'T', ws: [0, 1], intro: 'كل أداة — الموجودة عندك والجديدة — بحالتها الحقيقية: Designed ← Tested ← Approved ← In use. وجود الأداة مش معناه إن الـ KR اتحقق.',
    fields: [F('id', 'Tool ID', 'id'), F('name', 'الأداة', 'text', { req: 1 }), F('type', 'النوع'), F('purpose', 'الغرض', 'textarea'), F('krs', 'الـ KRs'), F('link', 'اللينك', 'link'), F('status', 'المرحلة', 'select', { o: 'ToolStatus' }), F('decision', 'القرار (Reuse/Adapt/New)'), F('next', 'الخطوة الجاية', 'textarea')],
    cols: [['id', 'ID'], [r => r.link ? `<a href="${esc(r.link)}" target="_blank" rel="noopener">${esc(r.name)}</a>` : esc(r.name), 'الأداة'], ['type', 'النوع'], ['krs', 'KRs'], [r => `<span class="pill ${['Approved', 'In use'].includes(r.status) ? 'good' : r.status === 'Tested' ? 'info' : 'warn'}">${esc(r.status)}</span>`, 'المرحلة'], ['decision', 'القرار'], ['next', 'الجاي']] },
};
const LEARN_TABS = [['interventions', 'الـ Interventions'], ['prepost', 'Pre/Post'], ['participants', 'المشاركين'], ['followups', 'متابعة التطبيق']];

/* ---------------- navigation ---------------- */
const NAV = [
  ['', [['home', '⌂', 'النهارده'], ['foundation', '🧱', 'خطة التأسيس'], ['tasks', '✓', 'المهام'], ['flow', '⇄', 'الفلو'], ['krs', '◎', 'الـ KRs']]],
  ['السجلات', [['m/sessions', MODS.sessions.icon, 'الجلسات'], ['m/observations', MODS.observations.icon, 'الـ Observations'], ['m/checks', MODS.checks.icon, 'الـ Compliance'], ['m/issues', MODS.issues.icon, 'المشاكل والـ Actions'], ['m/recs', MODS.recs.icon, 'التوصيات'], ['m/reviews', MODS.reviews.icon, 'مراجعات المحتوى'], ['m/interventions', MODS.interventions.icon, 'التعلم (Pre/Post)'], ['m/feedback', MODS.feedback.icon, 'الـ Feedback']]],
  ['الإدارة', [['decisions', '⚖', 'القرارات'], ['m/tools', MODS.tools.icon, 'الأدوات'], ['m/weekly', MODS.weekly.icon, 'المراجعة الأسبوعية'], ['library', '📚', 'المكتبة'], ['brand', '◆', 'الهوية البصرية'], ['settings', '⚙', 'الإعدادات والـ Backup']]],
];
function badgeFor(route) {
  if (route === 'tasks') { const n = FW.tasks.filter(taskOverdue).length; return n ? `<span class="badge bad">${n}</span>` : ''; }
  if (route === 'm/issues') { const n = S.issues.filter(issueOverdue).length; const o = S.issues.filter(i => !['Closed', 'Cancelled'].includes(i.status)).length; return n ? `<span class="badge bad">${n}</span>` : (o ? `<span class="badge">${o}</span>` : ''); }
  if (route === 'decisions') { const n = FW.decisions.filter(d => (S.decisions[d.id] || {}).status !== 'Approved' && (S.decisions[d.id] || {}).status !== 'Modified').length; return n ? `<span class="badge">${n}</span>` : ''; }
  if (route === 'm/observations') { const n = S.observations.filter(o => !['Shared', 'Agreed actions'].includes(o.fbStatus)).length; return n ? `<span class="badge">${n}</span>` : ''; }
  return '';
}
function renderNav() {
  const cur = (location.hash.slice(2) || 'home').split('?')[0];
  $('#nav').innerHTML = NAV.map(([h, items]) => (h ? `<div class="nav-h">${h}</div>` : '') + items.map(([r, ic, l]) => {
    const on = cur === r || (r === 'm/interventions' && ['m/prepost', 'm/participants', 'm/followups'].includes(cur)) || cur.startsWith(r + '/');
    return `<a class="nav-a ${on ? 'on' : ''}" href="#/${r}"><span class="ic">${ic}</span><span class="lbl">${l}</span>${badgeFor(r)}</a>`;
  }).join('')).join('');
  const u = S.meta.updated ? new Date(S.meta.updated).toLocaleString('ar-EG') : '—';
  $('#sideFoot').innerHTML = `البيانات على الجهاز ده بس<br>آخر حفظ: ${esc(u)}<br>آخر Backup: ${S.meta.lastBackup ? esc(new Date(S.meta.lastBackup).toLocaleDateString('ar-EG')) : '<b style="color:#FFB000">لسه</b>'}`;
}
function setCrumbs(t) { $('#crumbs').textContent = t; document.title = t + ' — PQ System · Marwa Khalifa'; }

/* ---------------- help ---------------- */
function helpBox(key) {
  const h = (window.PQ_HELP || {})[key]; if (!h) return '';
  let closed = false; try { closed = localStorage.getItem('pq.help.' + key) === '0'; } catch (_) {}
  const li = a => a && a.length ? a.map(x => `<li>${esc(x)}</li>`).join('') : '';
  return `<details class="help" data-help="${key}" ${closed ? '' : 'open'}><summary>💡 إزاي وإمتى — شرح مبسط</summary><div class="help-b">
  <div class="help-g"><div><b>ده إيه؟</b><p>${esc(h.what)}</p><b>إمتى؟</b><p>${esc(h.when)}</p>${h.from || h.to ? `<b>الفلو</b><p>${h.from ? 'بيجي من: ' + esc(h.from) : ''}${h.from && h.to ? '<br>' : ''}${h.to ? 'بيروح لـ: ' + esc(h.to) : ''}</p>` : ''}</div>
  <div><b>إزاي؟ (خطوة بخطوة)</b><ol>${li(h.steps)}</ol>${h.tips && h.tips.length ? `<b>نصايح للبداية</b><ul>${li(h.tips)}</ul>` : ''}</div></div></div></details>`;
}

/* ---------------- views ---------------- */
function viewHome() {
  setCrumbs('النهارده');
  const ph = currentPhase(); const r = S.round;
  const setup = FW.tasks.filter(t => t.phase === '0'); const setupDone = setup.filter(t => taskStatus(t) === 'Done').length;
  const overdueTasks = FW.tasks.filter(taskOverdue);
  const openIss = S.issues.filter(i => !['Closed', 'Cancelled'].includes(i.status));
  const pendingVal = S.issues.filter(i => i.validated === 'Pending' || !i.validated);
  const fbPending = S.observations.filter(o => !['Shared', 'Agreed actions'].includes(o.fbStatus));
  const decPending = FW.decisions.filter(d => !['Approved', 'Modified'].includes((S.decisions[d.id] || {}).status));
  const recPending = S.recs.filter(x => x.decision === 'Pending' || x.decision === 'Not submitted' || !x.decision);
  const next = nextSteps();
  const noData = !S.observations.length && !S.issues.length && !S.sessions.length;
  const backupAge = S.meta.lastBackup ? daysBetween(S.meta.lastBackup.slice(0, 10), todayISO()) : null;
  return `
  <div class="hero">
    <div><h1>أهلًا يا مروة 👋</h1><p class="sub">${arDate(todayISO())} · ${esc(r.name || 'الراوند مش متسجل')}${r.program ? ' · ' + esc(r.program) : ''}</p></div>
    <div class="row"><span class="pill">المرحلة دلوقتي: ${esc(ph.label)}</span>${ph.setupOpen ? `<span class="pill">التأسيس: ${setupDone}/${setup.length}</span>` : ''}</div>
  </div>
  ${helpBox('home')}
  ${noData ? `<div class="box warn"><b>السيستم لسه فاضي على المتصفح ده.</b> لو معاكي ملف البيانات الخاصة (Round 8) اللي اتبعتلك في الشات، استورديه من <a href="#/settings">الإعدادات والـ Backup</a>. لو لأ، ابدئي من <a href="#/foundation">خطة التأسيس</a>.</div>` : ''}
  ${backupAge === null && !noData ? `<div class="box warn">ماعملتيش Backup لسه. البيانات على المتصفح ده بس — اضغطي <b>⇩ Backup</b> فوق واحفظي الملف في الدرايف.</div>` : (backupAge !== null && backupAge > 7 ? `<div class="box warn">آخر Backup من ${backupAge} يوم. اعملي واحد جديد.</div>` : '')}
  <div class="grid g4" style="margin-bottom:14px">
    ${statCard('مهام متأخرة', overdueTasks.length, overdueTasks.length ? 'bad' : 'good', '#/tasks?f=overdue')}
    ${statCard('مشاكل مفتوحة', openIss.length, openIss.length ? 'warn' : 'good', '#/m/issues')}
    ${statCard('Feedback لسه ماتقالش', fbPending.length, fbPending.length ? 'warn' : 'good', '#/m/observations')}
    ${statCard('قرارات مستنية المدير', decPending.length, decPending.length ? 'warn' : 'good', '#/decisions')}
  </div>
  <div class="grid g2">
    <div class="card"><div class="row between"><h3>خطواتك الجاية</h3><a href="#/tasks" class="small">كل المهام ←</a></div>
      ${next.length ? `<table class="tbl">${next.map(t => `<tr class="click ${taskOverdue(t) ? 'overdue' : ''}" data-task="${t.id}"><td class="id">${t.id}</td><td>${esc(t.title)}<div class="small muted">${esc(WS[t.ws].name)} · ${phaseName(t.phase)}${taskDue(t) ? ' · ' + esc(taskDue(t)) : ''}</div></td></tr>`).join('')}</table>` : '<div class="empty">مفيش مهام مفتوحة 🎉</div>'}
    </div>
    <div class="card"><h3>تركيز النهارده</h3>
      <div class="small muted" style="margin-bottom:6px">أهم 3 حاجات (بتتحفظ تلقائي)</div>
      ${S.focus.top.map((v, i) => `<input type="text" class="focus" data-k="top" data-i="${i}" value="${esc(v)}" placeholder="${i + 1}." style="width:100%;margin-bottom:6px">`).join('')}
      <div class="small muted" style="margin:10px 0 6px">مستنية على مين؟</div>
      ${S.focus.waiting.map((v, i) => `<input type="text" class="focus" data-k="waiting" data-i="${i}" value="${esc(v)}" placeholder="مثلًا: الـ schedule من الـ Delivery" style="width:100%;margin-bottom:6px">`).join('')}
    </div>
  </div>
  <h2>إضافة سريعة</h2>
  <div class="row">
    <button class="btn" data-new="observations">+ Observation</button><button class="btn ghost" data-new="issues">+ مشكلة</button><button class="btn ghost" data-new="sessions">+ جلسة</button><button class="btn ghost" data-bulk="checks">+ Compliance check</button><button class="btn ghost" data-new="feedback">+ Feedback</button><button class="btn ghost" data-new="recs">+ توصية</button><button class="btn ghost" data-new="reviews">+ مراجعة محتوى</button>
  </div>
  <h2>صحة السيستم</h2>
  <div class="grid g4">
    ${statCard('Issues مستنية Validation', pendingVal.length, pendingVal.length ? 'warn' : '', '#/m/issues')}
    ${statCard('Actions متأخرة', S.issues.filter(issueOverdue).length, S.issues.filter(issueOverdue).length ? 'bad' : '', '#/m/issues')}
    ${statCard('توصيات مستنية قرار', recPending.length, '', '#/m/recs')}
    ${statCard('أيام على الراوند الجاي', r.next ? daysBetween(todayISO(), r.next) : '—', '', '#/settings')}
  </div>
  <h2>أرقام سريعة (مبدئية)</h2>
  <div class="grid g4">${['1.1', '1.2', '1.3', '4.4'].map(krMini).join('')}</div>`;
}
function statCard(l, v, cls, href) { return `<a class="card stat click ${cls}" href="${href}" style="text-decoration:none;color:inherit"><div class="v">${esc(v)}</div><div class="l">${esc(l)}</div></a>`; }
function krMini(id) { const k = FW.krs.find(x => x.id === id), d = krDisplay(id); return `<a class="card click kr" href="#/kr/${id}" style="text-decoration:none;color:inherit"><div class="row between"><span class="kid">KR ${id}</span><span class="small muted">${esc(k.target)}</span></div><div class="val ${d.cls || ''}">${esc(d.text)}</div><div class="small muted">${esc(k.kr)}${d.r.n ? ` · n=${d.r.n}${d.prelim ? ' (مبدئي)' : ''}` : ''}</div></a>`; }
function phaseName(p) { const x = PH.find(y => y.id === p); return x ? (p === '0' ? 'تأسيس' : `مرحلة ${x.name}`) : p; }
function nextSteps() {
  const order = { '0': 0, A: 1, B: 2, C: 3, D: 4, E: 5, X: 6 };
  const ph = currentPhase();
  const open = FW.tasks.filter(t => !['Done', 'N/A'].includes(taskStatus(t)));
  const prio = t => (taskOverdue(t) ? -10 : 0) + (t.phase === '0' ? 0 : 5) + (t.phase === ph.id ? -2 : 0) + (taskStatus(t) === 'In progress' ? -3 : 0) + (taskStatus(t) === 'Blocked' ? 2 : 0) + (isRecurring(t) ? 6 : 0) + order[t.phase] * .1;
  return open.sort((a, b) => prio(a) - prio(b)).slice(0, 7);
}

/* ---------- foundation ---------- */
function viewFoundation() {
  setCrumbs('خطة التأسيس');
  const start = S.round.setupStart || todayISO();
  let d = start, days = [];
  for (const f of FW.foundation) { while ([5, 6].includes(new Date(d + 'T00:00:00').getDay())) d = addDays(d, 1); days.push([f, d]); d = addDays(d, 1); }
  const total = FW.foundation.reduce((a, f) => a + f.steps.length, 0);
  const done = Object.values(S.foundation).filter(Boolean).length;
  return `<h1>خطة التأسيس — 10 أيام شغل</h1>
  <p class="sub">هدفها: سيستم شغال ببيانات حقيقية، قرارات معتمدة، وإيقاع ثابت. كل يوم 2–4 خطوات بس. التواريخ بتتحسب من تاريخ البداية (من غير الجمعة والسبت).</p>${helpBox('foundation')}
  <div class="card" style="margin-bottom:14px"><div class="row between"><div class="row"><label class="small">تاريخ بداية التأسيس</label><input type="date" id="setupStart" value="${esc(start)}"></div><div class="small muted">${done} من ${total} خطوة</div></div><div class="bar" style="margin-top:10px"><i style="width:${Math.round(done / total * 100)}%"></i></div></div>
  <div class="grid">${days.map(([f, dt]) => {
    const stepsDone = f.steps.filter((s, i) => S.foundation[`${f.day}.${i}`]).length;
    return `<div class="card day"><div class="dn">يوم<b>${f.day}</b><span class="small">${stepsDone}/${f.steps.length}</span></div><div>
      <div class="row between"><h3 style="margin:0">${esc(f.title)}</h3><span class="small muted">${arDate(dt)}${dt === todayISO() ? ' · <b style="color:var(--accent)">النهارده</b>' : ''}</span></div>
      <div class="small muted" style="margin-bottom:6px">الهدف: ${esc(f.goal)}</div>
      ${f.steps.map((s, i) => { const k = `${f.day}.${i}`; return `<div class="step ${S.foundation[k] ? 'done' : ''}"><input type="checkbox" data-fstep="${k}" ${S.foundation[k] ? 'checked' : ''}><div style="flex:1"><span class="t">${esc(s[1])}</span> <span class="small muted">(${esc(s[0])})</span></div>${s[2] ? `<a class="chip" data-task="${s[2]}">${s[2]}</a>` : ''}</div>`; }).join('')}
    </div></div>`; }).join('')}</div>
  <div class="box good" style="margin-top:14px">بعد اليوم العاشر: إنتي في الإيقاع الثابت. افتحي «النهارده» كل يوم الصبح، و«المراجعة الأسبوعية» كل خميس.</div>`;
}

/* ---------- tasks ---------- */
let TF = { q: '', ws: '', ph: '', st: '', kr: '', f: '' };
function viewTasks(params) {
  setCrumbs('المهام');
  if (params.ws !== undefined) TF.ws = params.ws; if (params.ph !== undefined) TF.ph = params.ph; if (params.kr !== undefined) TF.kr = params.kr; if (params.f !== undefined) TF.f = params.f;
  const list = FW.tasks.filter(t => (!TF.q || (t.id + t.title + t.why + t.how + t.tool).toLowerCase().includes(TF.q.toLowerCase()))
    && (TF.ws === '' || String(t.ws) === String(TF.ws)) && (!TF.ph || t.phase === TF.ph) && (!TF.st || taskStatus(t) === TF.st)
    && (!TF.kr || t.kr === TF.kr) && (TF.f !== 'overdue' || taskOverdue(t)) && (TF.f !== 'open' || !['Done', 'N/A'].includes(taskStatus(t))) && (TF.f !== 'pri' || t.pri) && (TF.f !== 'ongoing' || t.ongoing) && (TF.f !== 'new' || t.src === 'list'));
  const done = FW.tasks.filter(t => taskStatus(t) === 'Done').length;
  return `<h1>المهام</h1><p class="sub">${FW.tasks.length} مهمة: ${FW.tasks.filter(t => t.group === 'Setup').length} تأسيس + ${FW.tasks.filter(t => t.group === 'Official').length} رسمية من الـ OKRs + ${FW.tasks.filter(t => t.group === 'ID role').length} تطوير محتوى + ${FW.tasks.filter(t => t.group === 'Marwa list').length} من قايمتك. ⭐ = أولوية 1 (${FW.tasks.filter(t => t.pri).length}). اضغطي على أي مهمة تشوفي ليه وإزاي والأداة، وتغيري حالتها. (${done} Done)</p>${helpBox('tasks')}
  <div class="filters">
    <input type="search" id="tq" placeholder="دوري…" value="${esc(TF.q)}">
    <select id="tws"><option value="">كل المسارات</option>${WS.map(w => `<option value="${w.id}" ${String(TF.ws) === String(w.id) ? 'selected' : ''}>${w.id} ${esc(w.name)}</option>`).join('')}</select>
    <select id="tph"><option value="">كل المراحل</option>${PH.map(p => `<option value="${p.id}" ${TF.ph === p.id ? 'selected' : ''}>${p.id === '0' ? 'تأسيس' : p.name} — ${esc(p.when)}</option>`).join('')}</select>
    <select id="tst"><option value="">كل الحالات</option>${L('TaskStatus').map(s => `<option ${TF.st === s ? 'selected' : ''}>${s}</option>`).join('')}</select>
    <select id="tkr"><option value="">كل الـ KRs</option>${FW.krs.map(k => `<option value="${k.id}" ${TF.kr === k.id ? 'selected' : ''}>KR ${k.id}</option>`).join('')}</select>
    <select id="tf"><option value="">الكل</option><option value="open" ${TF.f === 'open' ? 'selected' : ''}>المفتوحة بس</option><option value="overdue" ${TF.f === 'overdue' ? 'selected' : ''}>المتأخرة بس</option><option value="pri" ${TF.f === 'pri' ? 'selected' : ''}>⭐ أولوية 1</option><option value="ongoing" ${TF.f === 'ongoing' ? 'selected' : ''}>♻ الدايمة</option><option value="new" ${TF.f === 'new' ? 'selected' : ''}>الجديدة من قايمتك</option></select>
    <button class="btn plain sm" id="tclear">مسح الفلاتر</button>
  </div>
  <div class="tbl-wrap"><table class="tbl"><thead><tr><th>ID</th><th>المهمة</th><th>KR</th><th>المسار</th><th>المرحلة</th><th>الموعد</th><th>الحالة</th></tr></thead><tbody>
  ${list.map(t => { const s = taskStatus(t); return `<tr class="click ${taskOverdue(t) ? 'overdue' : ''} ${s === 'Done' ? 'done' : ''}" data-task="${t.id}"><td class="id">${t.id}</td><td>${esc(t.title)}${taskTags(t)}</td><td class="nowrap">${esc(t.kr)}</td><td class="nowrap"><span style="color:${WS[t.ws].color}">●</span> ${esc(WS[t.ws].short)}</td><td class="nowrap">${phaseName(t.phase)}</td><td class="nowrap">${esc(taskDue(t) || (isRecurring(t) ? 'متكرر' : '—'))}</td><td><span class="pill ${s === 'Done' ? 'good' : s === 'Blocked' ? 'bad' : s === 'In progress' ? 'info' : ''}">${esc(s)}</span></td></tr>`; }).join('') || '<tr><td colspan="7" class="empty">مفيش مهام بالفلتر ده</td></tr>'}
  </tbody></table></div>`;
}
function openTask(id) {
  const t = FW.tasks.find(x => x.id === id); if (!t) return; const st = taskSt(id);
  const k = FW.krs.find(x => x.id === t.kr);
  openDrawer(`<div class="row between"><span class="pill info">${t.id} · ${esc(t.group === 'Official' ? 'مهمة رسمية' : t.group === 'Setup' ? 'تأسيس' : t.group === 'Marwa list' ? 'من قايمتك' : 'تطوير محتوى')}</span>${taskTags(t)}<button class="icon-btn" data-close>✕</button></div>
  <h2 style="margin-top:12px">${esc(t.title)}</h2>
  <dl class="kv"><dt>المسار</dt><dd><span style="color:${WS[t.ws].color}">●</span> ${esc(WS[t.ws].id + ' ' + WS[t.ws].name)}</dd><dt>المرحلة</dt><dd>${phaseName(t.phase)} — ${esc(PH.find(p => p.id === t.phase).when)}</dd>
  ${k ? `<dt>الـ KR</dt><dd><a href="#/kr/${k.id}" data-close>KR ${k.id} — ${esc(k.kr)}</a> <span class="muted">(${esc(k.target)})</span></dd>` : ''}
  <dt>الموعد</dt><dd>${esc(taskDue(t) || (isRecurring(t) ? 'متكرر' : 'هيتحسب لما تكتبي تواريخ الراوند'))}</dd></dl>
  <h3>ليه بتتعمل؟</h3><p>${esc(t.why)}</p>
  <h3>إزاي؟</h3><p>${esc(t.how)}</p>
  <h3>الأداة</h3><p>${esc(t.tool)}</p>
  <div class="chips" style="margin-bottom:8px">${t.modules.map(m => `<a class="chip" href="${modHref(m)}" data-close>افتحي ${esc(modTitle(m))} ←</a>`).join('')}</div>
  <h3>المخرج / الدليل</h3><p>${esc(t.output)}</p>
  <hr style="border:none;border-top:1px solid var(--line);margin:16px 0">
  <div class="form">
    <div class="f"><label>الحالة</label><select id="tsStatus">${L('TaskStatus').map(s => `<option ${taskStatus(t) === s ? 'selected' : ''}>${s}</option>`).join('')}</select></div>
    <div class="f"><label>تاريخ الخلاص</label><input type="date" id="tsDone" value="${esc(st.done || '')}"></div>
    <div class="f"><label>موعد مخصوص (بدل الأوتوماتيك)</label><input type="date" id="tsDue" value="${esc(st.due || '')}"></div>
    <div class="f"><label>لينك الدليل</label><input type="url" id="tsEv" value="${esc(st.evidence || '')}" placeholder="https://drive.google.com/…"></div>
    <div class="f full"><label>ملاحظات</label><textarea id="tsNotes">${esc(st.notes || '')}</textarea></div>
  </div>
  <div class="row" style="margin-top:14px"><button class="btn" id="tsSave">احفظي</button><button class="btn ghost" id="tsDoneBtn">✓ خلصت</button></div>`);
  $('#tsSave').onclick = () => saveTask(id, false);
  $('#tsDoneBtn').onclick = () => saveTask(id, true);
}
function saveTask(id, markDone) {
  const st = S.taskState[id] = S.taskState[id] || {};
  st.status = markDone ? 'Done' : $('#tsStatus').value; st.done = $('#tsDone').value || (st.status === 'Done' ? todayISO() : '');
  st.due = $('#tsDue').value; st.evidence = $('#tsEv').value.trim(); st.notes = $('#tsNotes').value;
  if (markDone && !st.evidence) toast('اتسجلت Done — ماتنسيش تحطي لينك الدليل');
  save(markDone ? '✓ المهمة خلصت' : 'اتحفظ'); closeDrawer(); route();
}
function modHref(m) { return ({ krs: '#/krs', decisions: '#/decisions', settings: '#/settings', library: '#/library', learning: '#/m/prepost', tasks: '#/tasks' })[m] || '#/m/' + m; }
function modTitle(m) { return ({ krs: 'الـ KRs', decisions: 'القرارات', settings: 'الإعدادات', library: 'المكتبة', learning: 'Pre/Post', tasks: 'المهام' })[m] || (MODS[m] || {}).title || m; }

/* ---------- flow ---------- */
function viewFlow() {
  setCrumbs('الفلو');
  const ph = currentPhase(); const cols = ['A', 'B', 'C', 'D', 'E'];
  const cnt = (w, p) => FW.tasks.filter(t => t.ws === w && t.phase === p);
  const closed = S.issues.filter(i => i.status === 'Closed').length;
  const appr = S.recs.filter(r => r.decision === 'Approved'), impl = appr.filter(r => r.implemented === 'Yes'), ver = S.recs.filter(r => r.verified === 'Yes');
  const node = (href, n, l, sub = '') => `<a class="node" href="${href}" style="text-decoration:none;color:inherit"><b>${n}</b>${l}${sub ? `<div class="small muted">${sub}</div>` : ''}</a>`;
  return `<h1>الفلو</h1><p class="sub">الشغل كله = 9 مسارات على 5 مراحل في الراوند. كل مربع = عدد المهام في المسار ده والمرحلة دي — اضغطي عليه تشوفيها.</p>${helpBox('flow')}
  <div class="card" style="overflow-x:auto"><div class="matrix">
    <div></div>${cols.map(c => { const p = PH.find(x => x.id === c); return `<div class="mh ${ph.id === c || (ph.id === 'C' && c === 'D') ? 'now' : ''}">${p.name}<div class="small" style="font-weight:400">${esc(p.when)}</div></div>`; }).join('')}
    ${WS.filter(w => w.id > 0).map(w => `<div class="ws"><i style="background:${w.color}"></i>${w.id} ${esc(w.name)}</div>` + cols.map(c => { const n = cnt(w.id, c).length; return `<a class="cell ${n ? 'has' : ''}" href="#/tasks?ws=${w.id}&ph=${c}" style="${n ? `background:${w.color}` : ''};text-decoration:none">${n || ''}</a>`; }).join('')).join('')}
  </div><div class="small muted" style="margin-top:8px">مسار 0 (تأسيس) بيتعمل مرة واحدة: <a href="#/foundation">خطة التأسيس</a>. المرحلة الملونة = المرحلة اللي إنتي فيها دلوقتي.</div></div>
  <h2>السلسلة: من الجلسة للتحسين المثبت</h2>
  <p class="sub">كل سجل بيشاور على اللي قبله بالـ ID. ده اللي بيخلي أي رقم يرجع لدليله.</p>
  <div class="chain">
    ${node('#/m/sessions', S.sessions.length, 'جلسات', `${S.sessions.filter(s => s.status === 'Delivered').length} اتنفذت`)}<span class="arrow">←</span>
    ${node('#/m/observations', S.observations.length, 'Observations', `${S.observations.filter(o => ['Shared', 'Agreed actions'].includes(o.fbStatus)).length} feedback اتقال`)}<span class="arrow">←</span>
    ${node('#/m/issues', S.issues.length, 'مشاكل', `${S.issues.filter(issueActionDefined).length} ليها action`)}<span class="arrow">←</span>
    ${node('#/m/issues', closed, 'اتقفلت بدليل', `${S.issues.filter(issueOverdue).length} متأخرة`)}<span class="arrow">←</span>
    ${node('#/m/recs', S.recs.length, 'توصيات', `${appr.length} اتوافق`)}<span class="arrow">←</span>
    ${node('#/m/recs', impl.length, 'اتنفذت', 'version جديدة')}<span class="arrow">←</span>
    ${node('#/m/recs', ver.length, 'اتأكد أثرها', 'الراوند الجاي')}
  </div>
  <h2>المسارات بالتفصيل</h2>
  <div class="grid g3">${WS.map(w => { const ts = FW.tasks.filter(t => t.ws === w.id), d = ts.filter(t => taskStatus(t) === 'Done').length, rec = ts.filter(isRecurring).length; const base = ts.length - rec;
    return `<a class="card click" href="#/tasks?ws=${w.id}&ph=" style="text-decoration:none;color:inherit"><div class="row between"><b><span style="color:${w.color}">●</span> ${w.id} ${esc(w.name)}</b><span class="small muted">${ts.length} مهمة</span></div><div class="small muted" style="margin:4px 0 8px">${esc(w.goal)}</div><div class="bar"><i style="width:${base ? Math.round(d / base * 100) : 0}%;background:${w.color}"></i></div><div class="small muted" style="margin-top:4px">${d} Done${rec ? ` · ${rec} متكررة` : ''}</div></a>`; }).join('')}</div>`;
}

/* ---------- KRs ---------- */
function viewKRs() {
  setCrumbs('الـ KRs');
  const objs = [...new Set(FW.krs.map(k => k.obj))];
  return `<h1>الـ KRs</h1><p class="sub">كل الأرقام بتتحسب من سجلاتك. «Not measured» = مفيش بيانات لسه. أي رقم n فيه أقل من 5 = مؤشر مبدئي مش نتيجة. الـ formulas [Proposal] لحد ما مديرك يعتمدها (القرارات).</p>${helpBox('krs')}
  <div class="box"><b>تنبيه:</b> الـ Score (1.1، 3.1، 3.3) = جودة ورضا · الـ Gain (2.2) = تعلم · الـ Application (2.4) = تغيير في البيزنس. ماتقريش رقم بمعنى التاني.</div>
  ${objs.map(o => `<h2>Objective ${o} — ${esc(FW.objectives[o].replace(/^Objective \d+ — /, ''))}</h2><div class="grid g4">${FW.krs.filter(k => k.obj === o).map(k => { const d = krDisplay(k.id); const st = (S.krState[k.id] || {}).status || 'Definition pending';
    const w = d.r.v === null ? 0 : Math.min(100, Math.max(0, d.r.pp ? d.r.v * 250 : (d.t ? d.r.v / d.t * 100 : d.r.v * 100)));
    return `<a class="card click kr" href="#/kr/${k.id}" style="text-decoration:none;color:inherit"><div class="row between"><span class="kid">KR ${k.id}</span><span class="pill ${['In use', 'Result evidenced'].includes(st) ? 'good' : ''}" style="font-size:11px">${esc(st)}</span></div>
    <div class="small">${esc(k.kr)}</div><div class="val ${d.cls || ''}">${esc(d.text)}</div>
    <div class="bar ${d.state}"><i style="width:${w}%"></i></div><div class="small muted">الـ target: ${esc(k.target)}${d.r.n ? ` · n=${d.r.n}${d.prelim ? ' · مبدئي' : ''}` : ''}</div></a>`; }).join('')}</div>`).join('')}`;
}
function viewKR(id) {
  const k = FW.krs.find(x => x.id === id); if (!k) return '<div class="empty">مش موجود</div>';
  setCrumbs('KR ' + id); const d = krDisplay(id); const ks = S.krState[id] || {};
  const tasks = FW.tasks.filter(t => t.kr === id);
  const sec = (t, v) => v ? `<h3>${t}</h3><p>${esc(v)}</p>` : '';
  return `<a href="#/krs" class="small">← كل الـ KRs</a><h1>KR ${k.id} — ${esc(k.kr)}</h1><p class="sub">${esc(k.objective)}</p>
  <div class="grid g3">
    <div class="card stat ${d.state === 'nm' ? '' : d.state}"><div class="l">القيمة الحالية</div><div class="v">${esc(d.text)}</div><div class="small muted">${d.r.n ? `n = ${d.r.n}${d.prelim ? ' — مؤشر مبدئي' : ''}` : 'مفيش بيانات'}</div></div>
    <div class="card stat"><div class="l">الـ Target الرسمي</div><div class="v" style="font-size:20px">${esc(k.target)}</div></div>
    <div class="card"><label class="small muted">حالة الـ KR</label><select id="krStatus" style="width:100%;margin:4px 0 8px">${L('KRStatus').map(s => `<option ${(ks.status || 'Definition pending') === s ? 'selected' : ''}>${s}</option>`).join('')}</select><textarea id="krNotes" placeholder="ملاحظات / الخطوة الجاية">${esc(ks.notes || '')}</textarea><button class="btn sm" id="krSave" style="margin-top:6px">احفظي</button></div>
  </div>
  <div class="grid g2" style="margin-top:14px">
    <div class="card">${sec('يعني إيه', k.plain)}${sec('طريقة الحساب [Proposal]', k.formula)}${sec('التقرير', k.freq)}${sec('الدليل المطلوب', k.evidence)}${sec('الأدوات', k.tools)}</div>
    <div class="card">${sec('مسؤوليتك', k.resp)}${sec('مين معاكي / مين بيقرر', k.collab)}${sec('قبل الراوند', k.pre)}${sec('أثناء الراوند', k.during)}${sec('بعد الراوند', k.post)}${sec('ناقص إيه / يعتمد على إيه', k.deps)}${sec('محتاج اعتماد', k.approval)}</div>
  </div>
  <h2>المهام الرسمية للـ KR ده</h2>
  <div class="box small">${esc(k.actions)}</div>
  <div class="tbl-wrap"><table class="tbl"><tbody>${tasks.map(t => `<tr class="click" data-task="${t.id}"><td class="id">${t.id}</td><td>${esc(t.title)}</td><td class="nowrap">${esc(WS[t.ws].short)}</td><td class="nowrap">${phaseName(t.phase)}</td><td><span class="pill">${esc(taskStatus(t))}</span></td></tr>`).join('')}</tbody></table></div>`;
}

/* ---------- generic module ---------- */
let MF = {};
function viewModule(key, params) {
  const m = MODS[key]; if (!m) return '<div class="empty">مش موجود</div>';
  setCrumbs(m.parent ? MODS[m.parent].title + ' ← ' + m.title : m.title);
  const arr = S[key]; const q = (MF[key] || '').toLowerCase();
  let list = arr.filter(r => !q || JSON.stringify(r).toLowerCase().includes(q));
  if (params.status) list = list.filter(r => r.status === params.status);
  list = list.slice().sort((a, b) => String(b.date || b.week || b.start || b.id).localeCompare(String(a.date || a.week || a.start || a.id)));
  const isLearn = ['interventions', 'prepost', 'participants', 'followups'].includes(key);
  const tasks = FW.tasks.filter(t => t.modules.includes(key) || (isLearn && t.modules.includes('learning')));
  return `${isLearn ? `<div class="tabs">${LEARN_TABS.map(([k, l]) => `<a href="#/m/${k}" class="${k === key ? 'on' : ''}">${l}</a>`).join('')}</div>` : ''}
  <div class="row between"><div><h1>${m.icon} ${esc(m.title)}</h1></div><div class="row">
    ${key === 'checks' ? '<button class="btn" data-bulk="checks">+ Check لجلسة (كل البنود)</button>' : ''}
    ${key === 'prepost' ? '<button class="btn" data-bulk="prepost">+ إدخال سريع لـ intervention</button>' : ''}
    ${key === 'weekly' ? '<button class="btn" id="genWeekly">✎ ولّدي الـ Weekly Update</button><button class="btn ghost" id="genStatus">✎ ولّدي Status update</button>' : ''}
    <button class="btn ${['checks', 'prepost', 'weekly'].includes(key) ? 'ghost' : ''}" data-new="${key}">+ إضافة</button>
    <button class="btn plain sm" data-csv="${key}">CSV ⇩</button></div></div>
  <p class="sub">${esc(m.intro)}</p>${helpBox(key)}
  ${tasks.length ? `<div class="chips" style="margin:-8px 0 12px"><span class="small muted">المهام المرتبطة:</span>${tasks.slice(0, 14).map(t => `<a class="chip" data-task="${t.id}" title="${esc(t.title)}">${t.id}</a>`).join('')}${tasks.length > 14 ? `<a class="chip" href="#/tasks">+${tasks.length - 14}</a>` : ''}</div>` : ''}
  ${key === 'checks' ? complianceSummary() : ''}
  <div class="filters"><input type="search" class="mq" data-k="${key}" placeholder="دوري في ${esc(m.title)}…" value="${esc(MF[key] || '')}" style="min-width:260px"><span class="small muted" style="align-self:center">${list.length} سجل</span></div>
  ${list.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr>${m.cols.map(c => `<th>${esc(c[1])}</th>`).join('')}</tr></thead><tbody>
    ${list.map(r => `<tr class="click ${m.rowClass ? m.rowClass(r) : ''}" data-rec="${key}|${esc(r.id)}">${m.cols.map(c => typeof c[0] === 'function' ? `<td>${c[0](r)}</td>` : `<td class="${c[0] === 'id' || c[0] === 'pid' || c[0] === 'intId' || c[0] === 'sesId' ? 'id' : ''}">${esc(r[c[0]] ?? '')}</td>`).join('')}</tr>`).join('')}
  </tbody></table></div>` : `<div class="card empty">مفيش سجلات لسه. اضغطي «+ إضافة».</div>`}`;
}
function complianceSummary() {
  const y = S.checks.filter(c => c.result === 'Yes').length, n = S.checks.filter(c => c.result === 'No').length;
  const byItem = {}; for (const c of S.checks.filter(c => c.result === 'No')) byItem[c.item] = (byItem[c.item] || 0) + 1;
  const rec = Object.entries(byItem).filter(([, v]) => v >= 2);
  return `<div class="grid g3" style="margin-bottom:12px"><div class="card stat"><div class="v">${y + n ? pct(y / (y + n), 1) : '—'}</div><div class="l">Compliance (KR 1.4) — n=${y + n}</div></div><div class="card stat bad"><div class="v">${n}</div><div class="l">بنود No</div></div><div class="card"><b class="small">بنود متكررة (No مرتين+)</b><div class="small">${rec.length ? rec.map(([k, v]) => `${esc(k)} (${v})`).join('<br>') : '<span class="muted">مفيش</span>'}</div></div></div>`;
}

/* ---------- forms ---------- */
function fieldInput(f, rec, key) {
  const v = rec[f.k] ?? '';
  const opts = (f.o ? L(f.o) : f.list || []).slice();
  if (f.t === 'id') return `<input type="text" name="id" value="${esc(v)}" dir="ltr">`;
  if (f.t === 'combo') {
    let list = f.opts ? f.opts() : (opts || []).map(o => [o, '']);
    if (key && S[key]) list = list.concat(uniq(S[key].map(r => r[f.k])).filter(v => !list.some(([a]) => a === v)).map(v => [v, '']));
    return `<input type="text" name="${f.k}" value="${esc(v)}" list="dl-c-${f.k}" placeholder="اختاري أو اكتبي…" autocomplete="off"><datalist id="dl-c-${f.k}">${list.map(([a, b]) => `<option value="${esc(a)}">${esc(b)}</option>`).join('')}</datalist>`;
  }
  if (f.t === 'select' && v !== '' && !opts.map(String).includes(String(v))) opts.unshift(v);
  if (f.t === 'select') return `<select name="${f.k}"><option value=""></option>${opts.map(o => `<option ${String(v) === String(o) ? 'selected' : ''}>${esc(o)}</option>`).join('')}</select>`;
  if (f.t === 'textarea') return `<textarea name="${f.k}">${esc(v)}</textarea>`;
  if (f.t === 'date') return `<input type="date" name="${f.k}" value="${esc(v)}">`;
  if (f.t === 'number') return `<input type="number" name="${f.k}" value="${esc(v)}" step="any">`;
  if (f.t === 'link') return `<input type="url" name="${f.k}" value="${esc(v)}" placeholder="https://…" dir="ltr">`;
  if (f.t === 'ref') return `<input type="text" name="${f.k}" value="${esc(v)}" list="dl-${f.ref}" dir="ltr"><datalist id="dl-${f.ref}">${(S[f.ref] || []).map(r => `<option value="${esc(r.id)}">${esc(r.topic || r.name || r.module || '')}</option>`).join('')}</datalist>`;
  return `<input type="text" name="${f.k}" value="${esc(v)}">`;
}
function criteriaBlock(rec) {
  const type = rec.type === 'Mentoring' ? 'Mentoring' : 'Training'; const cr = FW.criteria[type]; const sc = rec.scores || []; const nt = rec.critNotes || [];
  return `<div class="f full"><label>المعايير (${type}) — 1 ضعيف · 3 مقبول بفجوات · 5 قوي <span class="hint">(اضغطي على اسم المعيار تشوفي الـ rubric)</span></label>
  <div class="grid g2" id="critBox">${cr.map((c, i) => `<div class="crit" data-i="${i}"><div class="n" data-toggle>${esc(c.code)} ${esc(c.name)}</div><div class="scale">${[1, 2, 3, 4, 5].map(n => `<button type="button" data-score="${i}|${n}" class="${+sc[i] === n ? 'on' : ''}">${n}</button>`).join('')}</div>
  <div class="rub">${c.def ? `<b>التعريف:</b> ${esc(c.def)}<br>` : ''}<b>1:</b> ${esc(c.s1)}<br><b>3:</b> ${esc(c.s3)}<br><b>5:</b> ${esc(c.s5)}</div>
  <textarea class="cnote" data-note="${i}" rows="2" placeholder="الدليل أو سبب التقييم (اختياري)" ${sc[i] || nt[i] ? '' : 'hidden'}>${esc(nt[i] || '')}</textarea></div>`).join('')}</div>
  <div id="scoreLive" class="box" style="margin-top:8px"></div></div>`;
}
function crBlock(rec) {
  const c = rec.crit || {};
  return `<div class="f full"><label>المعايير C1–C9 (من الـ Content Review sheet بتاعك)</label><div class="grid">${FW.contentCriteria.map(x => `<div class="crit open"><div class="n">${x.code} ${esc(x.name)}</div><select data-cr="${x.code}">${['', ...L('CRResult')].map(o => `<option ${c[x.code] === o ? 'selected' : ''}>${o}</option>`).join('')}</select><div class="rub">${esc(x.q)}${['C1', 'C2', 'C7'].includes(x.code) ? ' <b>— لازم Meets لـ KR 2.3</b>' : ''}</div></div>`).join('')}</div></div>`;
}
function openForm(key, id, prefill) {
  const m = MODS[key]; const existing = id ? S[key].find(r => r.id === id) : null;
  const rec = existing ? JSON.parse(JSON.stringify(existing)) : Object.assign({ id: nextId(m.prefix, S[key], !['tools', 'participants', 'weekly'].includes(key) || key === 'participants') }, defaults(key), prefill || {});
  if (!existing && key === 'weekly') rec.id = 'WK-' + (rec.week || todayISO());
  const body = m.fields.map(f => {
    if (f.t === 'criteria') return criteriaBlock(rec);
    if (f.t === 'cr') return crBlock(rec);
    return `<div class="f ${f.t === 'textarea' || f.full ? 'full' : ''}"><label class="${f.req ? 'req' : ''}">${esc(f.l)}</label>${fieldInput(f, rec, key)}${f.hint ? `<span class="hint">${esc(f.hint)}</span>` : ''}</div>`;
  }).join('');
  const actions = existing ? relatedActions(key, existing) : '';
  openModal(`${existing ? 'تعديل' : 'إضافة'} — ${m.title}`, `<form class="form" id="recForm">${body}</form>${actions}`,
    `<button class="btn" id="fSave">احفظي</button><button class="btn plain" data-close>إلغاء</button>${existing ? '<span class="spacer"></span><button class="btn danger sm" id="fDel">امسحي</button>' : ''}`);
  const form = $('#recForm');
  if (key === 'observations') {
    const upd = () => { const s = obsScore({ scores: rec.scores || [] }); const n = (rec.scores || []).filter(x => num(x) !== null).length; $('#scoreLive').innerHTML = s === null ? `اتقيم ${n} من 8 — الدرجة بتطلع لما الـ 8 يتقيموا.` : `<b>درجة الجلسة: ${pct(s, 1)}</b> (متوسط ${(s * 5).toFixed(2)} من 5) — ${s >= .9 ? 'Meets 90%' : 'أقل من 90%'}`; };
    rec.scores = rec.scores || [];
    const syncNotes = () => { rec.critNotes = rec.critNotes || []; for (const t of $$('[data-note]', form)) rec.critNotes[+t.dataset.note] = t.value.trim(); };
    form.addEventListener('click', e => { const b = e.target.closest('[data-score]'); if (b) { const [i, n] = b.dataset.score.split('|'); rec.scores[+i] = +n; $$('[data-score^="' + i + '|"]', form).forEach(x => x.classList.toggle('on', x === b)); const nb = form.querySelector(`[data-note="${i}"]`); if (nb) nb.hidden = false; upd(); } const t = e.target.closest('[data-toggle]'); if (t) t.parentElement.classList.toggle('open'); });
    form.addEventListener('input', e => { if (e.target.matches('[data-note]')) syncNotes(); });
    const idEl = form.querySelector('[name=id]'); let idAuto = !existing;
    idEl.addEventListener('input', () => { idAuto = false; });
    form.querySelector('[name=round]').addEventListener('change', e => { if (idAuto && e.target.value.trim()) idEl.value = nextIdFor('OBS', S.observations, e.target.value.trim()); });
    form.querySelector('[name=type]').addEventListener('change', e => { syncNotes(); rec.type = e.target.value; const tmp = document.createElement('div'); tmp.innerHTML = criteriaBlock(rec); form.querySelector('#critBox').closest('.f').replaceWith(tmp.firstElementChild); upd(); });
    form.querySelector('[name=sesId]').addEventListener('change', e => { const s = S.sessions.find(x => x.id === e.target.value); if (s) { for (const [a, b] of [['topic', 'topic'], ['lead', 'lead'], ['date', 'date']]) { const el = form.querySelector(`[name=${a}]`); if (el && !el.value) el.value = s[b] || ''; } const ty = form.querySelector('[name=type]'); if (ty && !ty.value && s.type) { ty.value = s.type; ty.dispatchEvent(new Event('change')); } } });
    upd();
  }
  $('#fSave').onclick = () => {
    const data = Object.assign({}, rec);
    for (const el of $$('[name]', form)) data[el.name] = el.value.trim();
    if (key === 'reviews') { data.crit = {}; for (const el of $$('[data-cr]', form)) if (el.value) data.crit[el.dataset.cr] = el.value; }
    if (key === 'observations') { data.critNotes = $$('[data-note]', form).map(t => t.value.trim()); if (!data.critNotes.some(Boolean)) delete data.critNotes; }
    for (const f of m.fields) if (f.req && f.t !== 'criteria' && !data[f.k]) { toast('ناقص: ' + f.l); return; }
    if (!data.id) { toast('ناقص الـ ID'); return; }
    if (S[key].some(r => r.id === data.id && r !== existing)) { toast('الـ ID ده موجود قبل كده'); return; }
    if (key === 'issues' && data.status === 'Closed' && !data.closureEvidence) { if (!confirm('هتقفلي المشكلة من غير دليل؟ مش هتتحسب on time في KR 4.4.')) return; }
    if (key === 'issues' && data.status === 'Closed' && !data.closedDate) data.closedDate = todayISO();
    if (existing) Object.assign(existing, data); else S[key].push(data);
    save('اتحفظ ✓'); closeModal(); route();
    if (!existing && key === 'checks' && data.result === 'No') suggestIssueFromCheck(data);
  };
  if (existing) $('#fDel').onclick = () => { if (confirm('أكيد تمسحي ' + existing.id + '؟')) { S[key] = S[key].filter(r => r !== existing); save('اتمسح'); closeModal(); route(); } };
  $$('[data-act]', $('#modal')).forEach(b => b.onclick = () => { const [k, pre] = [b.dataset.act, JSON.parse(b.dataset.pre)]; closeModal(); openForm(k, null, pre); });
}
function defaults(key) {
  const t = todayISO(), r = S.round;
  return ({
    sessions: { round: r.code, program: r.program, status: 'Planned', type: 'Training' },
    observations: { date: t, round: r.code, program: r.program, observer: 'Marwa', mode: 'Offline (حضوري)', fbStatus: 'Not yet', urgent: 'No', type: 'Training', scores: [] },
    checks: { date: t, result: '' }, issues: { date: t, status: 'Open', validated: 'Pending', recurring: 'No' },
    recs: { date: t, type: 'Operational', decision: 'Not submitted', submittedTo: 'PDL' }, reviews: { date: t, reviewer: 'Marwa', status: 'Pending review', crit: {} },
    interventions: { applicable: 'Yes' }, feedback: { date: t }, weekly: { week: t }, followups: { date: t }, prepost: {}, participants: { consent: 'Yes' }, tools: { status: 'Designed' },
  })[key] || {};
}
function relatedActions(key, r) {
  const btn = (k, l, pre) => `<button type="button" class="btn ghost sm" data-act="${k}" data-pre='${esc(JSON.stringify(pre))}'>${l}</button>`;
  const out = [];
  if (key === 'observations') { out.push(btn('issues', '⚑ سجلي مشكلة من الـ observation دي', { source: r.type === 'Mentoring' ? 'Mentoring' : 'Training observation', related: r.id })); }
  if (key === 'issues') out.push(btn('recs', '💡 اعملي توصية من المشكلة دي', { linked: r.id, evidence: 'المشكلة ' + r.id + ': ' + (r.desc || '').slice(0, 120) }));
  if (key === 'checks' && r.result === 'No') out.push(btn('issues', '⚑ سجلي مشكلة من البند ده', { source: 'Compliance check', related: r.id, desc: r.item, category: 'Logistics' }));
  if (key === 'feedback') out.push(btn('issues', '⚑ مشكلة من الـ feedback', { source: 'Participant feedback', related: r.id }), btn('recs', '💡 توصية', { linked: r.id }));
  if (key === 'reviews') out.push(btn('recs', '💡 توصية محتوى', { type: 'Content', linked: r.id }));
  if (key === 'interventions') out.push(btn('prepost', '+ Pre/Post لمشارك', { intId: r.id }), btn('followups', '+ متابعة تطبيق', { intId: r.id }));
  if (key === 'sessions') out.push(btn('observations', '👁 Observation للجلسة دي', { sesId: r.id, topic: r.topic, lead: r.lead, date: r.date, type: r.type === 'Mentoring' ? 'Mentoring' : 'Training' }), btn('feedback', '💬 Feedback', { ref: r.id, attended: r.attended }));
  // linked records mentioning this ID
  const links = [];
  const idRe = new RegExp('(^|[^A-Za-z0-9-])' + String(r.id).replace(/-/g, '\\-') + '([^0-9]|$)');
  for (const k of Object.keys(MODS)) for (const x of S[k]) { if (x === r || !x.id) continue; const { id: _i, ...rest } = x; if (idRe.test(JSON.stringify(rest))) links.push([k, x.id]); }
  for (const k of ['sesId', 'related', 'linked', 'intId', 'issueIds', 'recIds']) { const v = r[k]; if (!v) continue; for (const id of String(v).split(/[;,،\s]+/).filter(Boolean)) for (const mk of Object.keys(MODS)) if (S[mk].some(x => x.id === id)) links.push([mk, id]); }
  const uniq = [...new Map(links.map(l => [l.join('|'), l])).values()].filter(([k, i]) => !(k === key && i === r.id));
  return `<div style="margin-top:16px;padding-top:12px;border-top:1px solid var(--line)">${out.length ? `<div class="row">${out.join('')}</div>` : ''}${uniq.length ? `<div class="small muted" style="margin-top:10px">سجلات مرتبطة: ${uniq.map(([k, i]) => `<a class="chip" data-rec="${k}|${esc(i)}">${esc(i)}</a>`).join(' ')}</div>` : ''}</div>`;
}
function suggestIssueFromCheck(c) { setTimeout(() => { if (confirm(`البند «${c.item}» = No. تسجلي مشكلة دلوقتي؟`)) openForm('issues', null, { source: 'Compliance check', related: c.id, desc: c.item }); }, 200); }

/* bulk compliance */
function openBulkChecks() {
  const ses = S.sessions.slice().sort((a, b) => String(b.date).localeCompare(String(a.date)));
  openModal('Compliance check لجلسة — كل البنود', `<div class="form"><div class="f"><label class="req">الجلسة (SES ID)</label><select id="bkSes"><option value=""></option>${ses.map(s => `<option value="${esc(s.id)}">${esc(s.id)} — ${esc(s.topic || '')} ${esc(s.date || '')}</option>`).join('')}</select></div>
  <div class="f"><label>التاريخ</label><input type="date" id="bkDate" value="${todayISO()}"></div><div class="f"><label>المرحلة</label><select id="bkStage"><option value="">كل المراحل</option>${L('CheckStage').map(s => `<option>${s}</option>`).join('')}</select></div></div>
  <div id="bkItems" style="margin-top:14px"></div>`, `<button class="btn" id="bkSave">احفظي</button><button class="btn plain" data-close>إلغاء</button>`);
  const draw = () => { const st = $('#bkStage').value; $('#bkItems').innerHTML = FW.minStandards.filter(i => !st || i.stage === st).map(i => `<div class="step"><div style="flex:1"><b>${esc(i.code)}</b> ${esc(i.item)} <span class="small muted">— ${esc(i.who)}</span></div><div class="seg" data-item="${esc(i.code + ' ' + i.item)}" data-stage="${i.stage}"><button type="button" data-v="Yes">Yes</button><button type="button" data-v="No" class="nob">No</button><button type="button" data-v="N/A">N/A</button></div></div>`).join(''); };
  draw(); $('#bkStage').onchange = draw;
  $('#bkItems').addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (!b) return; const seg = b.parentElement; $$('button', seg).forEach(x => x.classList.remove('on', 'no', 'na')); b.classList.add('on'); if (b.dataset.v === 'No') b.classList.add('no'); if (b.dataset.v === 'N/A') b.classList.add('na'); seg.dataset.val = b.dataset.v; });
  $('#bkSave').onclick = () => {
    const ses = $('#bkSes').value; if (!ses) { toast('اختاري الجلسة'); return; }
    let added = 0, nos = [];
    for (const seg of $$('.seg[data-val]', $('#bkItems'))) { const r = { id: nextId('CHK', S.checks), sesId: ses, date: $('#bkDate').value, stage: seg.dataset.stage, item: seg.dataset.item, result: seg.dataset.val }; S.checks.push(r); added++; if (r.result === 'No') nos.push(r); }
    if (!added) { toast('مفيش بنود متعلمة'); return; }
    save(`اتسجل ${added} بند`); closeModal(); route();
    if (nos.length && confirm(`فيه ${nos.length} بند No. تسجليهم كمشاكل (مشكلة لكل بند)؟`)) { for (const c of nos) { const iss = { id: nextId('ISS', S.issues), date: todayISO(), source: 'Compliance check', related: c.id, desc: c.item, category: 'Logistics', validated: 'Yes', recurring: S.checks.filter(x => x.item === c.item && x.result === 'No').length > 1 ? 'Yes' : 'No', status: 'Open' }; S.issues.push(iss); c.issueId = iss.id; } save(`اتسجل ${nos.length} مشكلة — كمّلي الـ action والـ owner`); route(); }
  };
}
/* bulk pre/post */
function openBulkPrePost() {
  if (!S.interventions.length) { toast('ضيفي intervention الأول'); location.hash = '#/m/interventions'; return; }
  openModal('إدخال سريع Pre/Post', `<div class="form"><div class="f"><label class="req">الـ Intervention</label><select id="bpInt">${S.interventions.map(i => `<option value="${esc(i.id)}">${esc(i.id)} — ${esc(i.topic)}</option>`).join('')}</select></div></div>
  <p class="small muted">الدرجة كنسبة من 100. المشاركين من تاب «المشاركين». لو المشارك مش موجود ضيفيه هناك الأول.</p><div id="bpRows"></div>`, `<button class="btn" id="bpSave">احفظي</button><button class="btn plain" data-close>إلغاء</button>`);
  const draw = () => { const iid = $('#bpInt').value; $('#bpRows').innerHTML = S.participants.length ? `<table class="tbl"><thead><tr><th>PID</th><th>الاسم</th><th>Pre %</th><th>Post %</th></tr></thead><tbody>${S.participants.map(p => { const r = S.prepost.find(x => x.intId === iid && x.pid === p.id) || {}; return `<tr><td class="id">${esc(p.id)}</td><td>${esc(p.name)}</td><td><input type="number" data-pid="${esc(p.id)}" data-f="pre" value="${esc(r.pre ?? '')}" style="width:80px"></td><td><input type="number" data-pid="${esc(p.id)}" data-f="post" value="${esc(r.post ?? '')}" style="width:80px"></td></tr>`; }).join('')}</tbody></table>` : '<div class="empty">مفيش مشاركين. <a href="#/m/participants" data-close>ضيفيهم</a></div>'; };
  draw(); $('#bpInt').onchange = draw;
  $('#bpSave').onclick = () => { const iid = $('#bpInt').value; let n = 0;
    for (const el of $$('[data-pid]', $('#bpRows'))) { if (el.value === '') continue; let r = S.prepost.find(x => x.intId === iid && x.pid === el.dataset.pid); if (!r) { r = { id: nextId('PP', S.prepost), intId: iid, pid: el.dataset.pid }; S.prepost.push(r); } r[el.dataset.f] = el.value; n++; }
    save(`اتحفظ ${n} درجة`); closeModal(); route(); };
}

/* ---------- decisions ---------- */
function viewDecisions() {
  setCrumbs('القرارات');
  return `<h1>⚖ القرارات</h1><p class="sub">التعريفات اللي محتاجاها من مديرك (الـ PDL) عشان أي رقم يبقى رسمي. سجلي القرار وتاريخه بعد كل اجتماع. لو القرار لسه، كمّلي على المقترح واكتبي إنه مقترح.</p>${helpBox('decisions')}
  <div class="row" style="margin-bottom:12px"><button class="btn ghost" data-msg="decisions">✎ رسالة طلب الاجتماع</button></div>
  <div class="grid">${FW.decisions.map(d => { const s = S.decisions[d.id] || {}; const st = s.status || 'Pending';
    return `<div class="card"><div class="row between"><b>${d.id} — ${esc(d.q)}</b><span class="pill ${['Approved', 'Modified'].includes(st) ? 'good' : st === 'Rejected' ? 'bad' : 'warn'}">${esc(st)}</span></div>
    <div class="small muted" style="margin:4px 0 8px">KRs: ${esc(d.krs)} · المقترح: ${esc(d.proposal)}</div>
    <div class="form"><div class="f"><label>الحالة</label><select data-dec="${d.id}" data-f="status">${L('DecisionStatus').map(o => `<option ${st === o ? 'selected' : ''}>${o}</option>`).join('')}</select></div><div class="f"><label>التاريخ</label><input type="date" data-dec="${d.id}" data-f="date" value="${esc(s.date || '')}"></div>
    <div class="f full"><label>القرار النهائي</label><textarea data-dec="${d.id}" data-f="final" placeholder="اكتبي القرار زي ما اتقال">${esc(s.final || '')}</textarea></div></div></div>`; }).join('')}</div>`;
}

/* ---------- library ---------- */
const APP_HELP = `<h2>السيستم ده بيشتغل إزاي</h2>
<ul><li><b>النهارده:</b> افتحيه كل يوم الصبح. فيه خطواتك الجاية بالأولوية، والمتأخر، وتركيز اليوم.</li>
<li><b>خطة التأسيس:</b> أول 10 أيام. علّمي كل خطوة لما تخلص.</li>
<li><b>المهام:</b> كل الـ 100 مهمة. كل مهمة فيها ليه وإزاي والأداة والمخرج، وزرار يفتحلك الأداة نفسها. غيري الحالة من جوه المهمة.</li>
<li><b>الفلو:</b> الصورة الكبيرة: 9 مسارات × 5 مراحل، والسلسلة من الجلسة لحد التحسين المثبت.</li>
<li><b>الـ KRs:</b> الـ 21 KR بتتحسب لوحدها من السجلات. n أقل من 5 = مبدئي.</li>
<li><b>السجلات:</b> الجلسات ← الـ Observations ← المشاكل ← التوصيات. من جوه أي سجل فيه زراير تعملي السجل اللي بعده متربط بالـ ID.</li>
<li><b>المراجعة الأسبوعية:</b> كل خميس. زرار «ولّدي الـ Weekly Update» بيكتبلك الرسالة من بياناتك.</li></ul>
<h2>البيانات فين؟</h2>
<p>كل البيانات اللي بتدخليها بتتحفظ في المتصفح ده على الجهاز ده بس. مفيش حاجة بتتبعت لأي سيرفر، ومحدش يقدر يشوفها حتى لو معاه لينك الموقع.</p>
<ul><li>اعملي <b>⇩ Backup</b> كل أسبوع (في المراجعة الأسبوعية) واحفظي الملف في الدرايف.</li>
<li>عشان تفتحي بياناتك على جهاز تاني: Backup من الجهاز الأول ← استيراد في التاني.</li>
<li>لو مسحتي بيانات المتصفح (Clear browsing data)، البيانات هتتمسح — الـ Backup هو الحماية.</li>
<li>ماترفعيش ملف الـ Backup على GitHub.</li></ul>
<h2>Google Forms والسيستم</h2>
<p>الـ Forms (الـ Observation، الـ Feedback، الـ Pre/Post) فاضلة زي ما هي. بعد كل جلسة: افتحي الردود ودخلي النتيجة هنا (Observation واحدة، أو إجماليات الـ feedback، أو الدرجات بالإدخال السريع). الـ Observation Form تقدري تستغني عنها وتدخلي هنا مباشرة.</p>`;
function viewLibrary(params) {
  setCrumbs('المكتبة');
  const items = [['help', 'إزاي تستخدمي السيستم', APP_HELP], ['msgs', 'رسائل جاهزة', null], ...LIB.guide.map((g, i) => ['g' + i, g.title, g.html]), ...LIB.templates.map((t, i) => ['t' + i, t.title, t.html])];
  const cur = params.s || 'help'; const it = items.find(x => x[0] === cur) || items[0];
  const content = it[0] === 'msgs' ? FW.messages.map(m => `<h2>${esc(m.title)}</h2><pre class="msg">${esc(m.text)}</pre><button class="btn ghost sm" data-copy="${esc(m.text)}">انسخي</button>`).join('') : it[2];
  return `<h1>📚 المكتبة</h1><p class="sub">الدليل، والمعايير، والـ templates، والرسائل — كلها هنا.</p>${helpBox('library')}
  <div class="lib"><div class="lib-nav card">${items.map((x, i) => `${i === 2 ? '<div class="nav-h" style="color:var(--ink3)">الدليل</div>' : ''}${i === 2 + LIB.guide.length ? '<div class="nav-h" style="color:var(--ink3)">المعايير والـ Templates</div>' : ''}<a href="#/library?s=${x[0]}" class="${x[0] === it[0] ? 'on' : ''}">${esc(x[1])}</a>`).join('')}</div>
  <div class="prose"><h1>${esc(it[1])}</h1>${content}</div></div>`;
}


/* ---------- brand identity ---------- */
const BRAND = {
  core: [['Athar Red', '#A8383A', 'اللون الرئيسي — العناوين، الأزرار، رؤوس الجداول'], ['Deep Red', '#7E2629', 'الأرقام المهمة والـ hover'], ['White', '#FFFFFF', 'الخلفية الأساسية للورق والبطاقات'], ['Athar Yellow', '#FDE725', 'تمييز بسيط بس (نقطة أثر)']],
  accent: [['Rose Tint', '#F9F1F1', 'خلفية الصفوف والصناديق والعنصر المختار'], ['Rose Line', '#E6CFD0', 'الحدود والفواصل والخانات']],
  neutral: [['خلفية السيستم', '#FBF8F8'], ['البطاقات', '#FFFFFF'], ['النص الأساسي', '#1F1F1F'], ['النص الثانوي', '#4A4A4A'], ['الملاحظات', '#7A7A7A']],
  semantic: [['نجاح', '#0E8A5F'], ['تحذير', '#B45309'], ['خطأ', '#D92D20']],
  scale: [['Main Dashboard Title', 32, 700, 'brand'], ['Page Heading', 26, 700, 'brand'], ['Section Heading', 20, 600, 'brand'], ['Card Heading', 16, 600, 'brand'], ['Body Text', 14, 400, 'ui'], ['Table Text', 13.5, 400, 'ui'], ['Labels', 12, 500, 'ui'], ['KPI Numbers', 30, 700, 'ui']],
};
function viewBrand() {
  setCrumbs('الهوية البصرية');
  const sw = ([n, h, d]) => `<div class="sw"><div class="c" style="background:${h};${['#FFFFFF', '#FBF8F8', '#F9F1F1'].includes(h) ? 'border-bottom:1px solid var(--line)' : ''}"></div><div class="m"><b>${esc(n)}</b><span class="hex">${h}</span>${d ? `<div class="muted">${esc(d)}</div>` : ''}</div></div>`;
  const css = `:root {\n  --athar-red: #A8383A;\n  --athar-red-dark: #7E2629;\n  --athar-tint: #F9F1F1;\n  --athar-line: #E6CFD0;\n  --athar-yellow: #FDE725;\n\n  --bg-main: #FBF8F8;\n  --bg-card: #FFFFFF;\n  --text-primary: #1F1F1F;\n  --text-secondary: #7A7A7A;\n\n  --radius-pill: 30px;   /* الخانات والأزرار والعناوين */\n  --radius-card: 16px;\n\n  --font-brand: "Manrope", sans-serif;\n  --font-ui: "Inter", sans-serif;\n  /* Arabic: "Noto Sans Arabic" */\n}`;
  return `<h1>◆ الهوية البصرية</h1><p class="sub">هوية أثر (زي ورقة «خطتك لحد الجلسة الجاية») · أحمر وأبيض · Light Mode — المرجع الثابت لأي ملف أو تقرير أو شاشة جديدة.</p>${helpBox('brand')}
  <div class="grid g2">
    <div class="logo-stage" style="background:#fff"><div style="display:flex;align-items:center;justify-content:space-between;gap:24px;width:100%;direction:rtl"><img src="athar-logo.png" alt="athar" style="width:38%"><div style="text-align:center;color:var(--athar-red);font-weight:800;font-size:20px;white-space:nowrap">العنوان هنا</div><img src="brand-logo.png" alt="Marwa Khalifa" style="width:36%"></div></div>
    <div class="grid" style="grid-template-columns:1fr 1fr">
      <div class="logo-stage" style="background:#fff"><img src="athar-logo.png" alt="athar" style="width:150px"></div>
      <div class="logo-stage" style="background:var(--athar-red)"><div style="background:#fff;border-radius:12px;padding:10px 12px"><img src="brand-mark.png" alt="MK" style="width:110px;display:block"></div></div>
      <div class="card" style="grid-column:1/-1"><h3>استخدام اللوجو</h3><ul style="margin:0;padding-inline-start:18px;color:var(--ink2)"><li>الهيدر: لوجو أثر على اليمين، والعنوان في النص، واللوجو بتاعك على الشمال، وتحتهم خط أحمر رفيع.</li><li>على خلفية حمرا أو صورة: حطي اللوجو على بطاقة بيضا.</li><li>ماتغيريش ألوان اللوجوهات، وماتمطيهاش، وسيبي مساحة فاضية حواليها.</li></ul></div>
    </div>
  </div>
  <h2>الألوان الأساسية</h2><div class="grid g4">${BRAND.core.map(sw).join('')}</div>
  <h2>الألوان المساعدة (Accent)</h2><div class="grid g4">${BRAND.accent.map(sw).join('')}</div>
  <h2>الألوان المحايدة للواجهة</h2><div class="grid" style="grid-template-columns:repeat(5,minmax(0,1fr))">${BRAND.neutral.map(sw).join('')}</div>
  <h2>ألوان الحالات (مستقلة عن الهوية)</h2><div class="grid g4">${BRAND.semantic.map(sw).join('')}</div>
  <h2>توزيع الألوان</h2>
  <div class="card"><div class="dist"><i style="width:65%;background:#FFFFFF;border-right:1px solid var(--line)"></i><i style="width:15%;background:#F9F1F1"></i><i style="width:15%;background:#A8383A"></i><i style="width:4%;background:#7E2629"></i><i style="width:1%;background:#FDE725"></i></div>
  <div class="row small muted" style="margin-top:8px;gap:18px"><span>65% أبيض</span><span>15% وردي فاتح</span><span>15% أحمر أثر</span><span>5% أحمر غامق وأصفر</span></div>
  <table class="tbl" style="margin-top:12px"><tbody>
  <tr><td>الأزرار الرئيسية</td><td><span class="btn sm">Athar Red</span> → Deep Red عند المرور · أطراف مدورة</td></tr>
  <tr><td>مؤشرات الإنجاز</td><td><div class="bar" style="width:220px"><i style="width:72%"></i></div> أحمر · <span class="dot-brand"></span> أصفر للتمييز بس</td></tr>
  <tr><td>العناصر المميزة</td><td><span class="pill" style="background:#fff;border:1.2px solid var(--athar-red);color:var(--athar-red)">KR 1.1</span> إطار أحمر مدوّر (زي «المهام» في الورقة)</td></tr>
  <tr><td>الجداول والتقارير</td><td>رأس الجدول أحمر وخط أبيض + حدود وردي فاتح</td></tr>
  <tr><td>نجاح / تحذير / خطأ</td><td><span class="pill good">Done</span> <span class="pill warn">Pending</span> <span class="pill bad">Overdue</span></td></tr>
  </tbody></table></div>
  <h2>الخطوط</h2>
  <div class="grid g3">
    <div class="card"><div class="small muted">Brand Font</div><div style="font-family:var(--font-brand);font-weight:800;font-size:40px;line-height:1.1;color:var(--brand-navy)">Aa</div><b style="font-family:var(--font-brand)">Manrope</b><div class="small muted">الاسم والعناوين · 600 / 700 / 800</div></div>
    <div class="card"><div class="small muted">UI Font</div><div style="font-family:'Inter';font-weight:700;font-size:40px;line-height:1.1;color:var(--athar-red)">Aa</div><b style="font-family:'Inter'">Inter</b><div class="small muted">الواجهة والبيانات والأرقام · 400 / 500 / 600 / 700</div></div>
    <div class="card"><div class="small muted">Arabic</div><div style="font-family:'Noto Sans Arabic';font-weight:700;font-size:40px;line-height:1.1;color:var(--brand-purple)">عـ</div><b>Noto Sans Arabic</b><div class="small muted">كل النص العربي في السيستم</div></div>
  </div>
  <div class="card" style="margin-top:14px">${BRAND.scale.map(([n, px, w, f]) => `<div class="type-row"><div class="small muted ltr">${n} · ${px}px / ${w}</div><div style="font-family:var(--font-${f});font-size:${px}px;font-weight:${w};line-height:1.3;${n === 'KPI Numbers' ? 'font-variant-numeric:tabular-nums;color:var(--brand-navy)' : ''}">${n === 'KPI Numbers' ? '86.4%' : n === 'Body Text' || n === 'Table Text' ? 'جودة البرنامج — Program Quality' : n === 'Labels' ? 'COMPLETION RATE · نسبة الإنجاز' : n === 'Main Dashboard Title' ? 'Quality Dashboard' : n}</div></div>`).join('')}</div>
  <h2>للمطور (CSS Tokens)</h2><pre class="msg ltr" style="display:block;direction:ltr;text-align:left;font-family:ui-monospace,Menlo,monospace;font-size:12.5px">${esc(css)}</pre>
  <div class="row"><button class="btn sm" data-copy-brand>نسخ الـ Tokens</button><a class="btn ghost sm" href="brand-logo.png" download>تحميل لوجو MK</a><a class="btn ghost sm" href="athar-logo.png" download>تحميل لوجو أثر</a><a class="btn ghost sm" href="brand-icon-512.png" download>تحميل الأيقونة</a></div>`;
}

/* ---------- settings ---------- */
function viewSettings() {
  setCrumbs('الإعدادات والـ Backup'); const r = S.round;
  const fld = (k, l, t = 'text', h = '') => `<div class="f"><label>${l}</label><input type="${t}" data-round="${k}" value="${esc(r[k] || '')}">${h ? `<span class="hint">${h}</span>` : ''}</div>`;
  const size = (JSON.stringify(S).length / 1024).toFixed(1);
  return `<h1>⚙ الإعدادات والـ Backup</h1>${helpBox('settings')}
  <div class="card"><h3>بيانات الراوند</h3><div class="form">
    ${fld('code', 'كود الراوند (للـ IDs)', 'text', 'مثلًا R8 أو R9 — بيتحط في كل ID جديد')}${fld('name', 'اسم الراوند')}${fld('program', 'البرنامج')}
    ${fld('start', 'بداية الراوند الحالي', 'date')}${fld('end', 'نهاية الراوند الحالي', 'date', 'مواعيد مرحلة هـ بتتحسب منه')}${fld('next', 'بداية الراوند الجاي', 'date', 'مواعيد مرحلة أ وب بتتحسب منه')}
    ${fld('setupStart', 'بداية التأسيس', 'date')}${fld('cyclesEnded', 'عدد الـ major cycles اللي خلصت', 'number', 'لـ KR 4.2')}${fld('cycleReviewsDone', 'عدد الـ Cycle Reviews اللي اتعملت', 'number')}
    <div class="f full"><label>ملاحظات (أعداد الـ trainers والـ mentors والمشاركين…)</label><textarea data-round="notes">${esc(r.notes || '')}</textarea></div>
  </div><button class="btn" id="roundSave" style="margin-top:12px">احفظي</button></div>
  <div class="card" style="margin-top:14px"><h3>الـ Backup</h3>
    <p>البيانات على المتصفح ده بس (${size} KB). اعملي Backup كل أسبوع واحفظيه في الدرايف. <b>ماترفعيش ملف الـ Backup على GitHub</b> — فيه بيانات خاصة.</p>
    <div class="row"><button class="btn" id="exportBtn">⇩ تصدير Backup (JSON)</button><label class="btn ghost" style="cursor:pointer">⇧ استيراد Backup<input type="file" id="importFile" accept=".json,application/json" hidden></label><button class="btn plain" id="csvAll">CSV لكل السجلات</button></div>
    <div class="small muted" style="margin-top:8px">الاستيراد بيستبدل كل البيانات الحالية على المتصفح ده بالملف.</div></div>
  <div class="card" style="margin-top:14px"><h3>الشكل</h3><div class="row"><button class="btn plain sm" data-theme="">فاتح (المعتمد)</button><button class="btn plain sm" data-theme="dark">غامق</button></div></div>
  <div class="card" style="margin-top:14px"><h3>منطقة خطر</h3><p class="small">مسح كل البيانات من المتصفح ده (الإطار والمهام بيفضلوا).</p><button class="btn danger" id="resetBtn">امسحي كل البيانات</button></div>
  <p class="small muted" style="margin-top:14px">PQ System — framework v${esc(FW.version)} (${esc(FW.builtOn)}). المصدر الرسمي: Program Quality — Detailed OKRs.</p>`;
}
function exportBackup() {
  S.meta.lastBackup = new Date().toISOString(); save();
  const blob = new Blob([JSON.stringify(S, null, 1)], { type: 'application/json' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `PQ_backup_${todayISO()}.json`; document.body.appendChild(a); a.click(); a.remove();
  toast('اتصدر — احفظي الملف في الدرايف');
}
function importBackup(file) {
  const rd = new FileReader();
  rd.onload = () => { try { const d = JSON.parse(rd.result); if (d._type !== 'pq-backup') throw new Error('مش ملف Backup بتاع السيستم');
    if (!confirm('الاستيراد هيستبدل البيانات الحالية على المتصفح ده. تكملي؟')) return;
    S = normalize(Object.assign(blank(), d)); S.meta.lastBackup = S.meta.lastBackup || new Date().toISOString(); save('اتستورد ✓'); location.hash = '#/home'; route(); } catch (e) { alert('الملف ده مش صالح: ' + e.message); } };
  rd.readAsText(file);
}
function toCSV(key) {
  const m = MODS[key]; const flds = m.fields.filter(f => !['criteria', 'cr'].includes(f.t)).map(f => f.k);
  const extra = key === 'observations' ? ['C1', 'C2', 'C3', 'C4', 'C5', 'C6', 'C7', 'C8', 'score', 'الأدلة'] : key === 'reviews' ? FW.contentCriteria.map(c => c.code) : [];
  const rows = S[key].map(r => flds.map(k => r[k] ?? '').concat(key === 'observations' ? [...Array.from({ length: 8 }, (_, i) => (r.scores || [])[i] ?? ''), obsScore(r) ?? '', (r.critNotes || []).map((n, i) => n ? `C${i + 1}: ${n}` : '').filter(Boolean).join(' | ')] : key === 'reviews' ? FW.contentCriteria.map(c => (r.crit || {})[c.code] || '') : []));
  const csv = [flds.concat(extra), ...rows].map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + csv], { type: 'text/csv' })); a.download = `PQ_${key}_${todayISO()}.csv`; document.body.appendChild(a); a.click(); a.remove();
}

/* ---------- generators ---------- */
function weekText() {
  const from = addDays(todayISO(), -7), inW = d => d && d >= from;
  const obs = S.observations.filter(o => inW(o.date)), iss = S.issues.filter(i => inW(i.date)), closed = S.issues.filter(i => inW(i.closedDate));
  const fb = S.observations.filter(o => inW(o.fbDate)), done = FW.tasks.filter(t => inW(taskSt(t.id).done));
  const over = S.issues.filter(issueOverdue), dec = FW.decisions.filter(d => !['Approved', 'Modified'].includes((S.decisions[d.id] || {}).status));
  const k = id => { const d = krDisplay(id); return d.r.v === null ? null : `KR ${id}: ${d.text} (n=${d.r.n}${d.prelim ? ' — مبدئي' : ''})`; };
  const nums = ['1.1', '1.2', '1.3', '4.4', '2.2'].map(k).filter(Boolean);
  return `Weekly Update — ${arDate(todayISO())}\n\nاتعمل الأسبوع ده:\n- ${obs.length} observation، ${fb.length} feedback للـ trainers\n- ${iss.length} مشكلة اتسجلت، ${closed.length} اتقفلت بدليل\n- ${done.length} مهمة خلصت${done.length ? ': ' + done.slice(0, 5).map(t => t.id).join('، ') : ''}\n\nأرقام مبدئية:\n${nums.length ? nums.map(x => '- ' + x).join('\n') : '- لسه مفيش بيانات كفاية'}\n\nمتأخر / Blocked:\n${over.length ? over.slice(0, 5).map(i => `- ${i.id}: ${(i.desc || '').slice(0, 60)} (${i.owner || 'من غير owner'})`).join('\n') : '- مفيش actions متأخرة'}\n${S.focus.waiting.filter(Boolean).map(w => '- مستنية: ' + w).join('\n')}\n\nمحتاجة منك:\n${dec.length ? `- ${dec.length} قرار لسه مفتوح (أهمهم: ${dec.slice(0, 3).map(d => d.id).join('، ')})` : '- مفيش'}\n\nالأسبوع الجاي:\n${S.focus.top.filter(Boolean).map(x => '- ' + x).join('\n') || nextSteps().slice(0, 3).map(t => '- ' + t.title).join('\n')}`;
}
function statusText() {
  const tools = S.tools; const by = st => tools.filter(t => st.includes(t.status)).map(t => t.name);
  const nm = FW.krs.filter(k => calcKR(k.id).v === null).map(k => k.id);
  const dec = FW.decisions.filter(d => !['Approved', 'Modified'].includes((S.decisions[d.id] || {}).status));
  return `Status update — ${arDate(todayISO())}\n\nPrepared (جاهز كمسودة):\n${by(['Designed', 'Not started', 'Check']).map(x => '- ' + x).join('\n') || '- —'}\n\nTested / Operational:\n${by(['Tested', 'Approved', 'In use']).map(x => '- ' + x).join('\n') || '- —'}\n- السجلات: ${S.observations.length} observation، ${S.issues.length} مشكلة، ${S.recs.length} توصية، ${S.reviews.length} مراجعة محتوى\n\nPending:\n- ${dec.length} قرار تعريف مستني اعتماد\n${S.focus.waiting.filter(Boolean).map(w => '- ' + w).join('\n')}\n\nNot yet measurable:\n- KRs: ${nm.join('، ') || 'مفيش'}`;
}

/* ---------- shells: modal/drawer ---------- */
function openModal(title, body, foot) {
  $('#modal').innerHTML = `<div class="modal-box" role="dialog" aria-modal="true"><div class="modal-h"><h2>${esc(title)}</h2><button class="icon-btn" data-close>✕</button></div><div class="modal-b">${body}</div><div class="modal-f">${foot}</div></div>`;
  $('#modal').hidden = false; $('#overlay').hidden = false;
}
function closeModal() { $('#modal').hidden = true; $('#modal').innerHTML = ''; if ($('#drawer').hidden) $('#overlay').hidden = true; }
function openDrawer(html) { $('#drawer').innerHTML = html; $('#drawer').hidden = false; $('#overlay').hidden = false; }
function closeDrawer() { $('#drawer').hidden = true; if ($('#modal').hidden) $('#overlay').hidden = true; }
function openText(title, text) { openModal(title, `<pre class="msg" id="genText" contenteditable="true">${esc(text)}</pre><p class="small muted">تقدري تعدلي الكلام هنا قبل ما تنسخيه.</p>`, `<button class="btn" id="copyGen">انسخي</button><button class="btn plain" data-close>اقفلي</button>`); $('#copyGen').onclick = () => copy($('#genText').innerText); }
function copy(t) { (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => toast('اتنسخ ✓')).catch(() => { const ta = document.createElement('textarea'); ta.value = t; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); toast('اتنسخ ✓'); }); }

/* ---------------- router ---------------- */
function parseHash() { const h = location.hash.slice(2) || 'home'; const [p, q] = h.split('?'); const params = {}; if (q) for (const kv of q.split('&')) { const [a, b] = kv.split('='); params[a] = decodeURIComponent(b || ''); } return { path: p, params }; }
function route() {
  const { path, params } = parseHash(); const v = $('#view'); let html;
  if (path === 'home') html = viewHome();
  else if (path === 'foundation') html = viewFoundation();
  else if (path === 'tasks') html = viewTasks(params);
  else if (path === 'flow') html = viewFlow();
  else if (path === 'krs') html = viewKRs();
  else if (path.startsWith('kr/')) html = viewKR(path.slice(3));
  else if (path.startsWith('m/')) html = viewModule(path.slice(2), params);
  else if (path === 'decisions') html = viewDecisions();
  else if (path === 'library') html = viewLibrary(params);
  else if (path === 'settings') html = viewSettings();
  else if (path === 'brand') html = viewBrand();
  else html = viewHome();
  v.innerHTML = html; renderNav(); $('#side').classList.remove('open');
  if (params.task) openTask(params.task);
}
window.addEventListener('hashchange', () => { closeModal(); closeDrawer(); route(); window.scrollTo(0, 0); });

/* ---------------- events (delegated) ---------------- */
document.addEventListener('click', e => {
  const t = e.target;
  const close = t.closest('[data-close]'); if (close) { closeModal(); closeDrawer(); if (close.tagName !== 'A') e.preventDefault(); }
  if (t.id === 'overlay') { closeModal(); closeDrawer(); }
  const task = t.closest('[data-task]'); if (task) { e.preventDefault(); openTask(task.dataset.task); return; }
  const rec = t.closest('[data-rec]'); if (rec) { e.preventDefault(); const [k, id] = rec.dataset.rec.split('|'); closeModal(); openForm(k, id); return; }
  const nw = t.closest('[data-new]'); if (nw) { openForm(nw.dataset.new); return; }
  const bulk = t.closest('[data-bulk]'); if (bulk) { bulk.dataset.bulk === 'checks' ? openBulkChecks() : openBulkPrePost(); return; }
  const csv = t.closest('[data-csv]'); if (csv) { toCSV(csv.dataset.csv); return; }
  const msg = t.closest('[data-msg]'); if (msg) { const m = FW.messages.find(x => x.id === msg.dataset.msg); openText(m.title, m.text); return; }
  const cp = t.closest('[data-copy]'); if (cp) { copy(cp.dataset.copy); return; }
  if (t.closest('[data-copy-brand]')) { const pre = document.querySelector('pre.msg.ltr'); if (pre && navigator.clipboard) navigator.clipboard.writeText(pre.textContent).then(() => toast('اتنسخ')).catch(() => {}); return; }
  const th = t.closest('[data-theme]'); if (th) { const v = th.dataset.theme; try { v ? localStorage.setItem('pq.theme', v) : localStorage.removeItem('pq.theme'); } catch (_) {} applyTheme(); return; }
  if (t.id === 'genWeekly') openText('Weekly Update', weekText());
  if (t.id === 'genStatus') openText('Status update', statusText());
  if (t.id === 'exportBtn' || t.closest('#backupBtn')) exportBackup();
  if (t.id === 'csvAll') Object.keys(MODS).forEach((k, i) => setTimeout(() => toCSV(k), i * 250));
  if (t.id === 'resetBtn' && confirm('هتمسحي كل البيانات من المتصفح ده. عملتي Backup؟') && confirm('متأكدة؟ مفيش رجوع.')) { S = blank(); save('اتمسح'); route(); }
  if (t.id === 'roundSave') { for (const el of $$('[data-round]')) S.round[el.dataset.round] = el.value.trim(); save('اتحفظ ✓'); route(); }
  if (t.id === 'krSave') { const id = parseHash().path.slice(3); S.krState[id] = { status: $('#krStatus').value, notes: $('#krNotes').value }; save('اتحفظ ✓'); }
  if (t.id === 'tclear') { TF = { q: '', ws: '', ph: '', st: '', kr: '', f: '' }; location.hash = '#/tasks'; route(); }
  if (t.closest('#menuBtn')) $('#side').classList.toggle('open');
  if (t.closest('#quickAddBtn')) openModal('إضافة سريعة', `<div class="grid g2">${['observations', 'issues', 'sessions', 'feedback', 'recs', 'reviews', 'interventions', 'weekly'].map(k => `<button class="btn ghost" data-qa="${k}">${MODS[k].icon} ${esc(MODS[k].title)}</button>`).join('')}<button class="btn ghost" data-qa="_checks">☑ Compliance لجلسة</button></div>`, '<button class="btn plain" data-close>إلغاء</button>');
  const qa = t.closest('[data-qa]'); if (qa) { closeModal(); qa.dataset.qa === '_checks' ? openBulkChecks() : openForm(qa.dataset.qa); }
});
document.addEventListener('input', e => {
  const t = e.target;
  if (t.classList.contains('focus')) { S.focus[t.dataset.k][+t.dataset.i] = t.value; clearTimeout(t._t); t._t = setTimeout(() => save(), 500); }
  if (t.id === 'tq') { TF.q = t.value; clearTimeout(t._t); t._t = setTimeout(() => { const pos = t.selectionStart; route(); const n = $('#tq'); n.focus(); n.setSelectionRange(pos, pos); }, 250); }
  if (t.classList.contains('mq')) { MF[t.dataset.k] = t.value; clearTimeout(t._t); t._t = setTimeout(() => { route(); const n = $('.mq'); n.focus(); n.setSelectionRange(n.value.length, n.value.length); }, 300); }
});
document.addEventListener('change', e => {
  const t = e.target;
  if (['tws', 'tph', 'tst', 'tkr', 'tf'].includes(t.id)) { TF[{ tws: 'ws', tph: 'ph', tst: 'st', tkr: 'kr', tf: 'f' }[t.id]] = t.value; history.replaceState(null, '', '#/tasks'); route(); }
  if (t.dataset.fstep) { S.foundation[t.dataset.fstep] = t.checked; save(t.checked ? '✓' : ''); route(); }
  if (t.id === 'setupStart') { S.round.setupStart = t.value; save('اتحفظ'); route(); }
  if (t.dataset.dec) { const d = S.decisions[t.dataset.dec] = S.decisions[t.dataset.dec] || {}; d[t.dataset.f] = t.value; if (t.dataset.f === 'status' && !d.date && t.value !== 'Pending') d.date = todayISO(); save('اتحفظ'); }
  if (t.id === 'importFile' && t.files[0]) importBackup(t.files[0]);
});
document.addEventListener('toggle', e => { const d = e.target; if (d.dataset && d.dataset.help) { try { localStorage.setItem('pq.help.' + d.dataset.help, d.open ? '1' : '0'); } catch (_) {} } }, true);
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeModal(); closeDrawer(); } });
function applyTheme() { let v = ''; try { v = localStorage.getItem('pq.theme') || ''; } catch (_) {} if (v) document.documentElement.setAttribute('data-theme', v); else document.documentElement.removeAttribute('data-theme'); }

applyTheme();
route();
})();
