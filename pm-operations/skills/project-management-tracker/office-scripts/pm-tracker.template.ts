// ============================================================
// PM Tracker: Office Script template (TypeScript)
// A scheduled cloud flow gathers mail, chat and meeting note items and passes
// them here. This script groups them into threads, dedups by source ID, scores
// risk, writes the 15 column tracker rows, parks anything it cannot parse on a
// "Needs review" sheet, and returns a summary the flow emails to the PM.
//
// SETUP (one time). Steps for the flow are in adapters/microsoft-365.md.
//   1. Create a workbook in your shared drive with these tabs:
//        - one tracker tab per initiative, each holding one table with the
//          15 headers in HEADERS below (row 1 of the table, any table name),
//          plus an optional "First committed" column (written once, never overwritten)
//        - _Config   : a table named tblConfig (columns listed in readConfig)
//        - _Settings : two columns, Key and Value (keys listed in readSettings)
//        - Needs review : created by the script on first use
//   2. Open Automate > New script, paste this file, save it as "pm-tracker".
//   3. In the flow, run the script with the items array from the gather steps.
//
// Every number, weight, band and word list below is a default (illustrative).
// Replace them with the team's own figures.
//
// Limits of this template (by design, to stay deterministic and offline):
//   - No AI call. Tone, ETA and category come from the word lists and date
//     patterns below. Replace them, or fill the optional fields upstream.
//   - Dedup tier 2 (semantic match) is replaced by a same task and counterpart
//     check that sends possible duplicates to Needs review.
//   - Status is never set to Done or Closed here. The PM decides.
//   - The master dashboard is not written by this script.
// ============================================================

type Cell = string | number | boolean;

// One message from a mail thread, a chat thread, or one meeting note file.
interface PmItem {
  sourceKind: string;  // "mail", "chat" or "notes"
  threadId: string;    // conversation ID, chat thread ID, or note file ID
  messageId: string;   // message ID, or the file ID for a note
  matchKey: string;    // counterpart domain, channel or chat name, or note folder keyword
  from: string;        // sender address or display name
  sentAt: string;      // ISO 8601 time sent, or last modified time for a note
  subject: string;     // subject, channel topic, or file name
  text: string;        // message text, or the note text if the flow can read it
  link: string;        // link to the item, kept for the Needs review sheet
}

interface RunSummary {
  runAt: string;
  subject: string;
  summaryHtml: string;
  newRows: number;
  updatedRows: number;
  staleBumped: number;
  needsReview: number;
  droppedByGate: number;
  skippedByCap: number;
  openHigh: number;
  openMedium: number;
  openLow: number;
  openTbd: number;
  openByType: { [type: string]: number };
}

// ── DEFAULTS (illustrative) ─────────────────────────────────

const HEADERS: string[] = [
  'Task', 'Category', 'Internal SPOC', 'ETA', 'Status', 'Latest Update', 'Commitments',
  'Risk Score', 'Risk', 'Counterpart', 'Source', 'Action Pending On', 'Last Updated',
  'Type', 'Contract or SLA date'
];
const FIRST_COMMITTED = 'First committed'; // optional column, found by header, written once from the ETA
const REVIEW_HEADERS: string[] = [
  'Run time', 'Source', 'Source ID', 'Match key', 'Subject', 'Reason', 'Link', 'Text start'
];
const SOURCE_PREFIX: { [kind: string]: string } = { mail: 'Outlook', chat: 'Teams', notes: 'Notes' };
const TYPES: string[] = ['Vendor', 'Internal team', 'Person'];

const CAP_PER_RUN = 20;          // threads and notes per run, across all sources
const STALE_DAYS = 14;           // open row with no update for this long gets the bump
const STALE_BUMP = 0.3;
const INTERNAL_SIGNAL = 0.2;     // Internal team or Person, added once
const SCORE_CAP = 3.0;
const W_TIME = 0.30, W_ETA = 0.25, W_TONE = 0.25, W_VELOCITY = 0.20;
const VELOCITY_WINDOW_DAYS = 7;   // no counterpart reply for longer than this scores 3

const SKIP_SUBJECT_PATTERNS: string[] = [
  'planned maintenance', 'scheduled maintenance', 'downtime', 'out of office', 'automatic reply',
  'auto-generated', 'undelivered mail', 'delivery status', 'delivery failure', 'read receipt'
];
// Mail relayed through these domains is not a genuine counterpart message.
const RELAY_DOMAINS: string[] = ['relay-domain.example'];

const NEGATIVE_WORDS: string[] = [
  'unable', 'cannot', "can't", 'not possible', 'blocked', 'delayed', 'unfortunately',
  'no capacity', 'pushed out', 'still waiting', 'not our'
];
const VAGUE_WORDS: string[] = [
  'will try', 'soon', 'later', 'looking into', 'this week', 'tbd', 'working on it', 'shortly', 'will check'
];
const POSITIVE_WORDS: string[] = [
  'confirmed', 'agreed', 'attached', 'will send by', 'will share by', 'will deliver by', 'on track', 'done'
];
const ASK_WORDS: string[] = [
  'please confirm', 'can you', 'could you', 'let us know', 'need you to', 'please share', 'please send', 'waiting for you'
];
const OWNER_CHANGE_WORDS: string[] = [
  'reassigned', 'handed over', 'new owner', 'now owned by', 'taking over'
];
const CATEGORY_WORDS: { [category: string]: string[] } = {
  Compliance: ['compliance', 'audit', 'policy', 'regulatory'],
  Certification: ['certificate', 'certification', 'accreditation'],
  Risk: ['risk', 'limit', 'exposure'],
  Testing: ['test', 'uat', 'qa', 'sandbox'],
  Tech: ['api', 'integration', 'endpoint', 'deploy', 'release', 'spec'],
  Feature: ['feature', 'design', 'prototype'],
  CX: ['customer', 'support', 'complaint'],
  Process: ['process', 'workflow', 'handover', 'onboarding']
};
const MONTHS: string[] = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
const MONTH_LABELS: string[] = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// ── TYPES USED INSIDE THE RUN ───────────────────────────────

interface Settings {
  ownDomain: string;
  ownSenders: string[];
  teamName: string;
  utcOffsetMinutes: number;
  lookbackHours: number;
}
interface ConfigRow {
  initiative: string;
  tab: string;
  counterpart: string;
  type: string;
  keys: string[];
  teamContext: string;
  deadline: Date | null;
  contractDate: Date | null;
}
interface Msg {
  item: PmItem;
  at: Date;
  ours: boolean;
}
interface Thread {
  kind: string;
  id: string;
  msgs: Msg[];
  cfg: ConfigRow | null;
  last: Date;
}
interface TabData {
  name: string;
  table: ExcelScript.Table;
  idx: { [header: string]: number };
  width: number;
  body: Cell[][];
  blank: boolean;
  fresh: Cell[][];
  touched: boolean[];
  stampedRows: boolean[];
}

// ── MAIN ────────────────────────────────────────────────────

function main(workbook: ExcelScript.Workbook, items: PmItem[]): RunSummary {
  const now = new Date();
  const settings = readSettings(workbook);
  const configRows = readConfig(workbook, settings);
  const reviewList: Cell[][] = [];
  const stamp = fmtStamp(now, settings.utcOffsetMinutes);
  const review = (it: PmItem, reason: string): void => {
    reviewList.push([stamp, it.sourceKind, it.threadId, it.matchKey, it.subject, reason, it.link,
      (it.text || '').substring(0, 200)]);
  };

  // 1. Group messages into threads.
  const cutoff = now.getTime() - settings.lookbackHours * 3600000;
  const threads = groupThreads(items || [], configRows, settings, review);

  // 2. Four free gates (rule 11). Counted, not written.
  let dropped = 0;
  const passed: Thread[] = [];
  for (const th of threads) {
    if (!th.cfg) continue; // already sent to Needs review
    if (th.last.getTime() < cutoff) { dropped++; continue; }                 // activity gate
    if (matchesAny(th.msgs[0].item.subject, SKIP_SUBJECT_PATTERNS)) { dropped++; continue; } // subject gate
    if (!substantive(th)) { dropped++; continue; }                           // counterpart gate
    passed.push(th);
  }
  passed.sort((a, b) => b.last.getTime() - a.last.getTime());
  const skippedByCap = Math.max(0, passed.length - CAP_PER_RUN);
  const work = passed.slice(0, CAP_PER_RUN);

  // 3. Load tracker tabs once, then dedup, score and stage writes in memory.
  const tabs: { [name: string]: TabData | null } = {};
  const getTab = (name: string): TabData | null => {
    if (!(name in tabs)) tabs[name] = loadTab(workbook, name);
    return tabs[name];
  };
  let newRows = 0, updatedRows = 0;

  for (const th of work) {
    const cfg = th.cfg as ConfigRow;
    const tab = getTab(cfg.tab);
    const first = th.msgs[0].item;
    if (!tab) { review(first, 'Tracker tab or table not found: ' + cfg.tab); continue; }
    if (th.kind !== 'notes' && !th.msgs.some(m => !m.ours)) {
      review(first, 'No counterpart message in the thread, cannot tell who owes the item'); continue;
    }
    if (th.kind === 'notes' && !(first.text || '').trim()) {
      review(first, 'Note text not available to the flow'); continue;
    }

    const sourceId = SOURCE_PREFIX[th.kind] + ':' + th.id;
    const row = findRow(tab, sourceId);
    // On an existing row, score with the ETA already in the row, never a new date found in the thread.
    const rowEta = row >= 0 ? cellToDate(tab.body[row][tab.idx['ETA']]) : null;
    const a = analyse(th, cfg, settings, now, rowEta);

    if (row >= 0) {
      // Tier 1 match: update only Latest Update, Risk Score, Risk, Action Pending On, Last Updated, and First committed once if blank.
      tab.body[row][tab.idx['Latest Update']] = a.latest;
      tab.body[row][tab.idx['Risk Score']] = a.score === null ? '' : a.score;
      tab.body[row][tab.idx['Risk']] = a.risk;
      tab.body[row][tab.idx['Action Pending On']] = a.actionPending;
      tab.body[row][tab.idx['Last Updated']] = stamp;
      const fc = tab.idx[FIRST_COMMITTED];
      if (fc >= 0 && rowEta && String(tab.body[row][fc]).trim() === '') tab.body[row][fc] = tab.body[row][tab.idx['ETA']]; // set once
      tab.touched[row] = true;
      tab.stampedRows[row] = true;
      updatedRows++;
      continue;
    }
    const dup = findDuplicate(tab, a.task, cfg.counterpart);
    if (dup >= 0) { review(first, 'Possible duplicate of tracker row ' + (dup + 1) + ' (same task and counterpart)'); continue; }

    const sourceCell = sourceId + ' (' + fmtDate(th.last, settings.utcOffsetMinutes) + ')';
    const newRow: Cell[] = new Array(tab.width).fill('');
    const put = (h: string, v: Cell): void => { if (tab.idx[h] >= 0) newRow[tab.idx[h]] = v; };
    put('Task', a.task); put('Category', a.category); put('Internal SPOC', a.spoc);
    put('ETA', a.eta ? fmtDate(a.eta, settings.utcOffsetMinutes) : '-');
    if (a.eta) put(FIRST_COMMITTED, fmtDate(a.eta, settings.utcOffsetMinutes));
    put('Status', a.status); put('Latest Update', a.latest); put('Commitments', a.commitments);
    put('Risk Score', a.score === null ? '' : a.score); put('Risk', a.risk);
    put('Counterpart', cfg.counterpart); put('Source', sourceCell);
    put('Action Pending On', a.actionPending); put('Last Updated', stamp); put('Type', cfg.type);
    if (cfg.type === 'Vendor' && cfg.contractDate) put('Contract or SLA date', fmtDate(cfg.contractDate, settings.utcOffsetMinutes));
    tab.fresh.push(newRow);
    newRows++;
  }

  // 4. Stale bump (no AI, no Last Updated change, applied once per quiet spell).
  let staleBumped = 0;
  for (const name of Object.keys(tabs)) {
    const tab = tabs[name];
    if (!tab || tab.blank) continue;
    for (let r = 0; r < tab.body.length; r++) {
      if (tab.stampedRows[r]) continue;
      const status = String(tab.body[r][tab.idx['Status']]);
      if (status === 'Done' || status === 'Closed' || !String(tab.body[r][tab.idx['Task']])) continue;
      const lu = parseStamp(tab.body[r][tab.idx['Last Updated']], settings.utcOffsetMinutes);
      const latest = String(tab.body[r][tab.idx['Latest Update']]);
      const score = tab.body[r][tab.idx['Risk Score']];
      if (!lu || daysBetween(now, lu) < STALE_DAYS || latest.indexOf('(stale') >= 0 || typeof score !== 'number') continue;
      const bumped = round2(Math.min(SCORE_CAP, score + STALE_BUMP));
      tab.body[r][tab.idx['Risk Score']] = bumped;
      tab.body[r][tab.idx['Risk']] = riskLabel(bumped);
      tab.body[r][tab.idx['Latest Update']] = latest + ' (stale: no update in ' + STALE_DAYS + ' days or more)';
      tab.touched[r] = true;
      staleBumped++;
    }
  }

  // 5. One batch of writes per tab.
  for (const name of Object.keys(tabs)) {
    const tab = tabs[name];
    if (tab) writeTab(tab);
  }
  const reviewCount = writeReview(workbook, reviewList);

  // 6. Summary for the PM email.
  return buildSummary(configRows, tabs, settings, now, {
    newRows, updatedRows, staleBumped, needsReview: reviewCount, droppedByGate: dropped, skippedByCap
  });
}

// ── SETTINGS AND CONFIG ─────────────────────────────────────

// _Settings keys: own_domain, own_senders (comma list of your addresses or names),
// internal_team_name, utc_offset_minutes (for example 0, or a value for your time zone),
// lookback_hours (match the flow recurrence plus an overlap).
function readSettings(workbook: ExcelScript.Workbook): Settings {
  const sheet = workbook.getWorksheet('_Settings');
  const map: { [key: string]: string } = {};
  if (sheet) {
    for (const r of sheet.getUsedRange().getValues()) map[String(r[0]).trim().toLowerCase()] = String(r[1]).trim();
  }
  return {
    ownDomain: (map['own_domain'] || '').toLowerCase(),
    ownSenders: (map['own_senders'] || '').toLowerCase().split(',').map(s => s.trim()).filter(s => s.length > 0),
    teamName: map['internal_team_name'] || 'Our team',
    utcOffsetMinutes: parseInt(map['utc_offset_minutes'] || '0') || 0,
    lookbackHours: parseInt(map['lookback_hours'] || '26') || 26
  };
}

// tblConfig columns: Initiative, Tracker Tab, Counterpart, Type, Match Keys (comma list:
// domain, channel name, chat name or note keyword), Team Context, Deadline, Contract or SLA date, Active.
// Team Context example: "Owner A: compliance; Owner B: tech and API".
function readConfig(workbook: ExcelScript.Workbook, settings: Settings): ConfigRow[] {
  const table = workbook.getTable('tblConfig');
  if (!table) throw new Error('Table tblConfig not found on the _Config tab.');
  const head = table.getHeaderRowRange().getValues()[0].map(String);
  const col = (h: string): number => head.indexOf(h);
  const out: ConfigRow[] = [];
  for (const r of table.getRangeBetweenHeaderAndTotal().getValues()) {
    const initiative = String(r[col('Initiative')]).trim();
    const active = String(r[col('Active')]).trim().toLowerCase();
    if (!initiative || active === 'n' || active === 'no') continue;
    const type = String(r[col('Type')]).trim();
    out.push({
      initiative,
      tab: String(r[col('Tracker Tab')]).trim() || initiative,
      counterpart: String(r[col('Counterpart')]).trim(),
      type: TYPES.indexOf(type) >= 0 ? type : 'Vendor',
      keys: String(r[col('Match Keys')]).toLowerCase().split(',').map(s => s.trim()).filter(s => s.length > 0),
      teamContext: String(r[col('Team Context')]).trim(),
      deadline: cellToDate(r[col('Deadline')]),
      contractDate: cellToDate(r[col('Contract or SLA date')])
    });
  }
  return out;
}

// ── THREADS AND GATES ───────────────────────────────────────

function groupThreads(items: PmItem[], cfgRows: ConfigRow[], s: Settings, review: (it: PmItem, reason: string) => void): Thread[] {
  const map: { [key: string]: Thread } = {};
  for (const it of items) {
    const at = new Date(it.sentAt);
    if (!it.threadId || isNaN(at.getTime())) { review(it, 'Missing thread ID or unreadable date'); continue; }
    const key = it.sourceKind + '|' + it.threadId;
    if (!map[key]) map[key] = { kind: it.sourceKind, id: it.threadId, msgs: [], cfg: null, last: at };
    map[key].msgs.push({ item: it, at, ours: false });
  }
  const out: Thread[] = [];
  for (const key of Object.keys(map)) {
    const th = map[key];
    th.msgs.sort((x, y) => x.at.getTime() - y.at.getTime());
    th.last = th.msgs[th.msgs.length - 1].at;
    th.cfg = findConfig(th, cfgRows);
    if (!th.cfg) { review(th.msgs[0].item, 'No counterpart in _Config matches this item'); continue; }
    for (const m of th.msgs) m.ours = isOurs(m.item, (th.cfg as ConfigRow).type, s);
    out.push(th);
  }
  return out;
}

function findConfig(th: Thread, rows: ConfigRow[]): ConfigRow | null {
  for (const m of th.msgs) {
    const mk = (m.item.matchKey || '').toLowerCase().trim();
    const from = (m.item.from || '').toLowerCase();
    const dom = from.indexOf('@') >= 0 ? from.substring(from.lastIndexOf('@') + 1).replace(/[^a-z0-9.\-]/g, '') : '';
    for (const r of rows) {
      for (const k of r.keys) {
        if (k === mk || (dom && k === dom) || (th.kind !== 'mail' && mk && mk.indexOf(k) >= 0)) return r;
      }
    }
  }
  return null;
}

function isOurs(it: PmItem, type: string, s: Settings): boolean {
  if (it.sourceKind === 'notes') return false;
  const from = (it.from || '').toLowerCase();
  if (s.ownSenders.some(o => from.indexOf(o) >= 0)) return true;
  return type === 'Vendor' && s.ownDomain.length > 0 && from.indexOf('@' + s.ownDomain) >= 0;
}

function isRelay(it: PmItem): boolean {
  const from = (it.from || '').toLowerCase();
  return RELAY_DOMAINS.some(d => from.indexOf('@' + d) >= 0);
}

function substantive(th: Thread): boolean {
  const cfg = th.cfg as ConfigRow;
  const text = th.msgs.map(m => m.item.text || '').join('\n');
  if (cfg.type === 'Vendor') {
    const genuine = th.msgs.filter(m => !m.ours && !isRelay(m.item));
    return genuine.length >= 2 || (genuine.length >= 1 && !th.msgs[0].ours && !isRelay(th.msgs[0].item));
  }
  if (th.kind === 'notes') return actionLines(text).length > 0 || (text.trim() === '');
  return findDate(text, th.last) !== null || containsAny(text, ASK_WORDS) || /\b(owner|assigned|owns|will take)\b/i.test(text);
}

// ── ANALYSIS AND SCORING ────────────────────────────────────

interface Analysis {
  task: string; category: string; spoc: string; eta: Date | null; status: string;
  latest: string; commitments: string; score: number | null; risk: string; actionPending: string;
}

function analyse(th: Thread, cfg: ConfigRow, s: Settings, now: Date, rowEta: Date | null = null): Analysis {
  const off = s.utcOffsetMinutes;
  const first = th.msgs[0].item;
  const cpMsgs = th.msgs.filter(m => !m.ours && !isRelay(m.item));
  const lastCp: Msg = cpMsgs.length > 0 ? cpMsgs[cpMsgs.length - 1] : th.msgs[th.msgs.length - 1];
  const ourMsgs = th.msgs.filter(m => m.ours);
  const lastOurs: Msg | null = ourMsgs.length > 0 ? ourMsgs[ourMsgs.length - 1] : null;
  const lastText = th.kind === 'notes' ? actionLines(lastCp.item.text || '').join(' ') : (lastCp.item.text || '');
  const allText = th.msgs.slice().reverse().map(m => m.item.text || '').join('\n');
  const lower = lastText.toLowerCase();

  // Fields
  const task = th.kind === 'notes'
    ? (actionLines(lastCp.item.text || '')[0] || first.subject).replace(/^(action|todo|to do)\s*[:\-]?\s*/i, '').substring(0, 120)
    : cleanSubject(first.subject);
  const eta = rowEta || findDate(lastText, lastCp.at) || findDate(allText, lastCp.at);
  const category = pickCategory((first.subject + ' ' + allText).toLowerCase());
  const spoc = pickSpoc(cfg.teamContext, (first.subject + ' ' + allText).toLowerCase());
  const status = pickStatus(lower);
  const commit = sentenceWith(lastText, /\b(by|before|on)\s+\d{1,2}\b|\bwill (send|share|deliver|provide)\b/i);
  const asksUs = th.kind !== 'notes' && !lastCp.ours && th.msgs[th.msgs.length - 1] === lastCp
    && (lastText.indexOf('?') >= 0 || containsAny(lower, ASK_WORDS));
  const actionPending = asksUs ? s.teamName : cfg.counterpart;

  // Factors
  const daysCp = (now.getTime() - lastCp.at.getTime()) / 86400000;
  let time = daysCp < 2 ? 1 : (daysCp <= 5 ? 2 : 3);

  // Our messages in a row after the counterpart's last message. Two or more are chasers.
  let nudges = 0;
  for (let i = th.msgs.length - 1; i >= 0 && th.msgs[i].ours; i--) nudges++;
  // Lower the time factor only when we answered a question or request in the counterpart's
  // last message (one reply, newer than theirs). A chaser or nudge never lowers it.
  const theyAsked = th.kind !== 'notes' && (lastText.indexOf('?') >= 0 || containsAny(lower, ASK_WORDS));
  const weAnswered = lastOurs !== null && lastOurs.at.getTime() > lastCp.at.getTime() && nudges === 1 && theyAsked;
  if (weAnswered) time = Math.max(1, time - 1);
  const ownerChanged = containsAny(allText.toLowerCase(), OWNER_CHANGE_WORDS);

  let score: number | null = null;
  if (eta) {
    const etaDays = Math.round((dayStart(eta, 0) - dayStart(now, off)) / 86400000);
    const etaF = etaDays > 14 ? 1 : (etaDays >= 3 ? 2 : 3);
    const tone = containsAny(lower, NEGATIVE_WORDS) ? 3
      : (containsAny(lower, VAGUE_WORDS) ? 2 : ((containsAny(lower, POSITIVE_WORDS) || findDate(lastText, lastCp.at)) ? 1 : 2));
    const velocity = velocityFactor(th.msgs, cpMsgs, nudges, th.kind, now);
    let raw = W_TIME * time + W_ETA * etaF + W_TONE * tone + W_VELOCITY * velocity;
    if (cfg.type !== 'Vendor' && (nudges >= 2 || ownerChanged)) raw += INTERNAL_SIGNAL;
    raw += deadlineModifier(cfg.deadline, now, off);
    score = round2(Math.min(SCORE_CAP, raw));
  }

  const when = fmtDate(lastCp.at, off);
  const quote = lastText.replace(/\s+/g, ' ').trim().substring(0, 100);
  const latest = (th.kind === 'notes' ? 'Note of ' : cfg.counterpart + ' last wrote on ') + when + ': ' + quote
    + (/[.!?]$/.test(quote) ? ' ' : '. ') + (asksUs ? 'Next: our reply.' : 'Next: wait for ' + cfg.counterpart + '.');

  return {
    task, category, spoc, eta, status, latest, commitments: commit, score,
    risk: score === null ? 'TBD' : riskLabel(score), actionPending
  };
}

function velocityFactor(all: Msg[], cp: Msg[], nudges: number, kind: string, now: Date): number {
  if (kind === 'notes') return 2;                                   // a note is one data point
  if (cp.length === 0 || nudges >= 2) return 3;                     // no counterpart reply, or one-sided
  if ((now.getTime() - cp[cp.length - 1].at.getTime()) / 86400000 > VELOCITY_WINDOW_DAYS) return 3;
  if (all.length < 2) return 2;                                     // single data point
  if (cp.length >= 3) {
    const g1 = cp[cp.length - 1].at.getTime() - cp[cp.length - 2].at.getTime();
    const g2 = cp[cp.length - 2].at.getTime() - cp[cp.length - 3].at.getTime();
    if (g2 > 0 && g1 > 1.5 * g2) return 2;                          // replies slowing
  }
  return cp.length >= 2 && all.some(m => m.ours) ? 1 : 2;
}

function deadlineModifier(deadline: Date | null, now: Date, off: number): number {
  if (!deadline) return 0;
  const days = Math.round((dayStart(deadline, 0) - dayStart(now, off)) / 86400000);
  if (days < 0) return 0.6;
  if (days <= 7) return 0.4;
  if (days <= 30) return 0.2;
  return 0;
}

function riskLabel(score: number): string {
  return score >= 2.33 ? 'HIGH' : (score >= 1.67 ? 'MEDIUM' : 'LOW');
}

function pickCategory(text: string): string {
  for (const c of Object.keys(CATEGORY_WORDS)) if (containsAny(text, CATEGORY_WORDS[c])) return c;
  return 'Ops';
}

// Team context: "Owner A: compliance; Owner B: tech and API". Match topic words, else Unknown.
function pickSpoc(context: string, text: string): string {
  const owners = context.split(';').map(p => p.trim()).filter(p => p.indexOf(':') > 0);
  for (const o of owners) {
    const name = o.substring(0, o.indexOf(':')).trim();
    const words = o.substring(o.indexOf(':') + 1).toLowerCase().split(/[^a-z0-9]+/).filter(w => w.length > 2 && w !== 'and');
    if (words.some(w => text.indexOf(w) >= 0)) return name;
  }
  return owners.length === 1 ? owners[0].substring(0, owners[0].indexOf(':')).trim() : 'Unknown';
}

// New rows only. Never Done or Closed: the PM decides those.
function pickStatus(lower: string): string {
  if (/\b(in review|please review|for review|please check)\b/.test(lower)) return 'In Review';
  if (/\b(in progress|working on|started|underway)\b/.test(lower)) return 'In Progress';
  if (/\b(agreed|will pick up|next sprint|queued)\b/.test(lower)) return 'To be Picked';
  return 'Open';
}

// ── TRACKER TABS ────────────────────────────────────────────

function loadTab(workbook: ExcelScript.Workbook, name: string): TabData | null {
  const sheet = workbook.getWorksheet(name);
  if (!sheet || sheet.getTables().length === 0) return null;
  const table = sheet.getTables()[0];
  const head = table.getHeaderRowRange().getValues()[0].map(String);
  const idx: { [h: string]: number } = {};
  for (const h of HEADERS) {
    idx[h] = head.indexOf(h);
    if (idx[h] < 0) return null; // a missing column goes to Needs review, the PM adds it
  }
  idx[FIRST_COMMITTED] = head.indexOf(FIRST_COMMITTED); // optional: -1 when absent
  const body = table.getRangeBetweenHeaderAndTotal().getValues();
  const blank = body.length === 1 && body[0].every(v => String(v) === '');
  const rows = blank ? [] : body;
  return { name, table, idx, width: head.length, body: rows, blank, fresh: [], touched: rows.map(() => false), stampedRows: rows.map(() => false) };
}

function findRow(tab: TabData, sourceId: string): number {
  const c = tab.idx['Source'];
  for (let r = 0; r < tab.body.length; r++) {
    const cell = String(tab.body[r][c]);
    const id = cell.indexOf(' (') >= 0 ? cell.substring(0, cell.lastIndexOf(' (')) : cell;
    if (id === sourceId) return r;
  }
  return -1;
}

function findDuplicate(tab: TabData, task: string, counterpart: string): number {
  const norm = task.toLowerCase().trim();
  for (let r = 0; r < tab.body.length; r++) {
    if (String(tab.body[r][tab.idx['Task']]).toLowerCase().trim() === norm
      && String(tab.body[r][tab.idx['Counterpart']]) === counterpart) return r;
  }
  return -1;
}

function writeTab(tab: TabData): void {
  const changed = ['Latest Update', 'Risk Score', 'Risk', 'Action Pending On', 'Last Updated'];
  if (tab.idx[FIRST_COMMITTED] >= 0) changed.push(FIRST_COMMITTED);
  if (tab.body.length > 0 && tab.touched.some(t => t)) {
    for (const h of changed) {
      const rng = tab.table.getColumnByName(h).getRangeBetweenHeaderAndTotal();
      rng.setValues(tab.body.map(r => [r[tab.idx[h]]]).slice(0, rng.getRowCount()));
    }
  }
  if (tab.fresh.length > 0) {
    let rest = tab.fresh;
    if (tab.blank) {
      tab.table.getRangeBetweenHeaderAndTotal().getRow(0).setValues([tab.fresh[0]]);
      rest = tab.fresh.slice(1);
    }
    if (rest.length > 0) tab.table.addRows(-1, rest);
  }
}

function writeReview(workbook: ExcelScript.Workbook, list: Cell[][]): number {
  if (list.length === 0) return 0;
  let sheet = workbook.getWorksheet('Needs review');
  if (!sheet) {
    sheet = workbook.addWorksheet('Needs review');
    sheet.getRangeByIndexes(0, 0, 1, REVIEW_HEADERS.length).setValues([REVIEW_HEADERS]);
  }
  const used = sheet.getUsedRange();
  const rows = used.getValues();
  const seen: { [k: string]: boolean } = {};
  for (let i = 1; i < rows.length; i++) seen[String(rows[i][2]) + '|' + String(rows[i][5])] = true;
  const fresh = list.filter(r => !seen[String(r[2]) + '|' + String(r[5])]);
  if (fresh.length > 0) sheet.getRangeByIndexes(rows.length, 0, fresh.length, REVIEW_HEADERS.length).setValues(fresh);
  return fresh.length;
}

// ── SUMMARY ─────────────────────────────────────────────────

interface Counts {
  newRows: number; updatedRows: number; staleBumped: number; needsReview: number; droppedByGate: number; skippedByCap: number;
}
interface OpenRow {
  initiative: string; counterpart: string; type: string; task: string; risk: string; score: number;
  eta: string; opened: string; latest: string;
}

function buildSummary(cfgRows: ConfigRow[], tabs: { [n: string]: TabData | null }, s: Settings, now: Date, c: Counts): RunSummary {
  const off = s.utcOffsetMinutes;
  const open: OpenRow[] = [];
  const initiatives: { [n: string]: { deadline: Date | null; open: number; high: number } } = {};
  for (const r of cfgRows) {
    if (!initiatives[r.initiative]) initiatives[r.initiative] = { deadline: r.deadline, open: 0, high: 0 };
    if (r.deadline && !initiatives[r.initiative].deadline) initiatives[r.initiative].deadline = r.deadline;
  }
  const seenTabs: { [n: string]: boolean } = {};
  for (const r of cfgRows) {
    if (seenTabs[r.tab]) continue;
    seenTabs[r.tab] = true;
    const tab = tabs[r.tab] || null;
    if (!tab) continue;
    for (const row of tab.body.concat(tab.fresh)) {
      const g = (h: string): Cell => row[tab.idx[h]];
      const status = String(g('Status'));
      if (!String(g('Task')) || status === 'Done' || status === 'Closed') continue;
      const src = String(g('Source'));
      const m = src.match(/\((\d{1,2} [A-Za-z]{3} \d{4})\)\s*$/);
      const opened = m ? parseDayText(m[1]) : null;
      const score = typeof g('Risk Score') === 'number' ? g('Risk Score') as number : 0;
      const risk = String(g('Risk')) || 'TBD';
      open.push({
        initiative: r.initiative, counterpart: String(g('Counterpart')), type: String(g('Type')) || 'Vendor',
        task: String(g('Task')), risk, score,
        eta: String(g('ETA')) || '-',
        opened: opened ? 'Open ' + Math.max(0, Math.floor(daysBetween(now, opened))) + ' days' : 'Open',
        latest: String(g('Latest Update'))
      });
      initiatives[r.initiative].open++;
      if (risk === 'HIGH') initiatives[r.initiative].high++;
    }
  }

  const count = (label: string): number => open.filter(o => o.risk === label).length;
  const byType: { [t: string]: number } = {};
  for (const t of TYPES) byType[t] = open.filter(o => o.type === t).length;
  const dateText = fmtDate(now, off);
  const isoDay = new Date(now.getTime() + off * 60000).toISOString().substring(0, 10);
  const subject = 'Progress Tracker ' + isoDay + ' | ' + open.length + ' open items';

  let html = '<h2>Progress Tracker: ' + esc(dateText) + '</h2><p>' + open.length + ' open items across '
    + Object.keys(initiatives).length + ' initiatives</p>';
  let alerts = '';
  for (const n of Object.keys(initiatives)) {
    const i = initiatives[n];
    if (!i.deadline || i.open === 0) continue;
    const days = Math.round((dayStart(i.deadline, 0) - dayStart(now, off)) / 86400000);
    if (days > 30) continue;
    alerts += '<li>' + esc(n) + ': deadline ' + (days < 0 ? 'passed ' + (-days) + ' days ago' : 'in ' + days + ' days')
      + ' (' + esc(fmtDate(i.deadline, 0)) + '), ' + i.open + ' open items, ' + i.high + ' HIGH</li>';
  }
  if (alerts) html += '<h3>DEADLINE ALERTS</h3><ul>' + alerts + '</ul>';
  const colour: { [r: string]: string } = { HIGH: '#cc0000', MEDIUM: '#ca8a04', LOW: '#274e13', TBD: '#888888' };
  for (const t of TYPES) {
    const rows = open.filter(o => o.type === t);
    if (rows.length === 0) continue;
    html += '<h3>' + t.toUpperCase() + ' (' + rows.length + ' items)</h3>';
    for (const risk of ['HIGH', 'MEDIUM', 'LOW', 'TBD']) {
      const group = rows.filter(o => o.risk === risk).sort((x, y) => y.score - x.score);
      if (group.length === 0) continue;
      html += '<p style="color:' + colour[risk] + ';font-weight:bold">' + risk + '</p><ul>';
      for (const o of group) {
        html += '<li>' + esc(o.initiative + ' / ' + o.counterpart + ': ' + o.task) + '<br>' + esc(o.opened + ' | ETA ' + o.eta
          + (o.risk === 'TBD' ? '' : ' | score ' + o.score.toFixed(2)) + ' | ' + o.latest) + '</li>';
      }
      html += '</ul>';
    }
  }
  html += '<p>Run: ' + c.newRows + ' new rows, ' + c.updatedRows + ' updated, ' + c.staleBumped + ' stale bumped, '
    + c.needsReview + ' sent to Needs review, ' + c.droppedByGate + ' dropped at the gates, ' + c.skippedByCap
    + ' skipped by the cap (picked up next run).</p>';

  return {
    runAt: now.toISOString(), subject, summaryHtml: html,
    newRows: c.newRows, updatedRows: c.updatedRows, staleBumped: c.staleBumped, needsReview: c.needsReview,
    droppedByGate: c.droppedByGate, skippedByCap: c.skippedByCap,
    openHigh: count('HIGH'), openMedium: count('MEDIUM'), openLow: count('LOW'), openTbd: count('TBD'),
    openByType: byType
  };
}

// ── DATE AND TEXT HELPERS ───────────────────────────────────

function round2(n: number): number { return Math.round((n + 1e-9) * 100) / 100; }
// Whole-word match: a listed word must start and end at a word boundary, so "test" does not match
// "latest" and "api" does not match "capital". A plain ending (s, es, ed, d, ing) is allowed.
function containsAny(text: string, words: string[]): boolean {
  const t = text.toLowerCase();
  return words.some(w => {
    const safe = w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp('(^|[^a-z0-9])' + safe + '(s|es|ed|d|ing)?($|[^a-z0-9])').test(t);
  });
}
function matchesAny(text: string, words: string[]): boolean { return containsAny(text || '', words); }
function esc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
function cleanSubject(s: string): string {
  return (s || '').replace(/^((re|fw|fwd):\s*)+/i, '').trim().substring(0, 120);
}
function daysBetween(a: Date, b: Date): number { return (a.getTime() - b.getTime()) / 86400000; }
function dayStart(d: Date, offsetMinutes: number): number {
  const t = new Date(d.getTime() + offsetMinutes * 60000);
  return Date.UTC(t.getUTCFullYear(), t.getUTCMonth(), t.getUTCDate());
}
function pad(n: number): string { return n < 10 ? '0' + n : String(n); }
function fmtDate(d: Date, offsetMinutes: number): string {
  const t = new Date(d.getTime() + offsetMinutes * 60000);
  return pad(t.getUTCDate()) + ' ' + MONTH_LABELS[t.getUTCMonth()] + ' ' + t.getUTCFullYear();
}
function fmtStamp(d: Date, offsetMinutes: number): string {
  const t = new Date(d.getTime() + offsetMinutes * 60000);
  return fmtDate(d, offsetMinutes) + ' ' + pad(t.getUTCHours()) + ':' + pad(t.getUTCMinutes());
}
function parseDayText(text: string): Date | null {
  const m = text.match(/^(\d{1,2}) ([A-Za-z]{3}) (\d{4})/);
  if (!m) return null;
  const mi = MONTHS.indexOf(m[2].toLowerCase());
  return mi < 0 ? null : new Date(Date.UTC(parseInt(m[3]), mi, parseInt(m[1])));
}
function parseStamp(v: Cell, offsetMinutes: number): Date | null {
  if (typeof v === 'number') return new Date(Math.round((v - 25569) * 86400000));
  const m = String(v).match(/^(\d{1,2}) ([A-Za-z]{3}) (\d{4})(?: (\d{1,2}):(\d{2}))?/);
  if (!m) return null;
  const mi = MONTHS.indexOf(m[2].toLowerCase());
  if (mi < 0) return null;
  return new Date(Date.UTC(parseInt(m[3]), mi, parseInt(m[1]), parseInt(m[4] || '0'), parseInt(m[5] || '0')) - offsetMinutes * 60000);
}
// A cell can hold an Excel serial number, an ISO date or a "DD MMM YYYY" text.
function cellToDate(v: Cell): Date | null {
  if (typeof v === 'number') return v > 20000 ? new Date(Math.round((v - 25569) * 86400000)) : null;
  const t = String(v).trim();
  if (!t || t === '-') return null;
  const iso = t.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (iso) return new Date(Date.UTC(parseInt(iso[1]), parseInt(iso[2]) - 1, parseInt(iso[3])));
  return parseDayText(t);
}
// First date found in free text: 2026-12-04, 4 Dec, 4th December 2026, Dec 4.
function findDate(text: string, ref: Date): Date | null {
  const t = text || '';
  let y = 0, mo = -1, d = 0;
  let m = t.match(/\b(20\d{2})-(\d{2})-(\d{2})\b/);
  if (m) { y = parseInt(m[1]); mo = parseInt(m[2]) - 1; d = parseInt(m[3]); }
  if (mo < 0) {
    m = t.match(/\b(\d{1,2})(?:st|nd|rd|th)?\s+(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?(?:,?\s+(20\d{2}))?\b/i);
    if (m) { d = parseInt(m[1]); mo = MONTHS.indexOf(m[2].toLowerCase()); y = m[3] ? parseInt(m[3]) : 0; }
  }
  if (mo < 0) {
    m = t.match(/\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?\s+(\d{1,2})(?:st|nd|rd|th)?(?:,?\s+(20\d{2}))?\b/i);
    if (m) { mo = MONTHS.indexOf(m[1].toLowerCase()); d = parseInt(m[2]); y = m[3] ? parseInt(m[3]) : 0; }
  }
  if (mo < 0 || d < 1 || d > 31) return null;
  if (y === 0) {
    y = ref.getUTCFullYear();
    if (Date.UTC(y, mo, d) < ref.getTime() - 30 * 86400000) y++;
  }
  return new Date(Date.UTC(y, mo, d));
}
function actionLines(text: string): string[] {
  return (text || '').split(/\r?\n/).map(l => l.trim())
    .filter(l => l.length > 0 && /(action|todo|to do|owner|will |by \d|due|deadline|follow up|\bask\b)/i.test(l))
    .slice(0, 5);
}
function sentenceWith(text: string, re: RegExp): string {
  for (const sent of (text || '').split(/[.!?]\s+|\n/)) if (re.test(sent)) return sent.trim().substring(0, 140);
  return '';
}
