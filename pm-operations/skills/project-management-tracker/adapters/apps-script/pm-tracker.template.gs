// ============================================================
// PM Tracker, Google Apps Script v6 (TEMPLATE)
// Scheduled sync: Gmail + Google Chat (optional) + meeting notes in Drive
//                 -> rule based extraction -> tracker sheets -> daily summary email
//
// No AI call is made. Extraction uses simple rules. Anything the rules cannot
// parse goes to the "Needs review" tab, for the interactive skill to finish.
//
// SETUP (one time, in order). Full steps are in adapters/google-workspace.md
//   1. script.google.com > New project > paste this file.
//   2. Fill in the placeholders in the VALUES block below. Never commit real ids.
//   3. Run setupConfigTab()      creates the _Config and _Counterparts tabs in the master sheet.
//   4. Edit both tabs (or the COUNTERPARTS_SEED block before step 3).
//   5. Run checkSetup()          validates config, folders, chat access. Fix anything it reports.
//   6. Run setupProperties()     sets the first last_sync per initiative.
//   7. Run formatAllSheets()     writes the 15 headers, dropdowns and colours.
//   8. Run runDryRun()           reads everything, writes nothing, logs what it would do.
//   9. Run setupTriggers()       creates the daily time-driven triggers.
//
// COLUMN SCHEMA (15 columns, then weekly columns from 16):
//   1 Task  2 Category  3 Internal SPOC  4 ETA  5 Status  6 Latest Update  7 Commitments
//   8 Risk Score  9 Risk  10 Counterpart  11 Source  12 Action Pending On  13 Last Updated
//   14 Type (Vendor / Internal team / Person)  15 Contract or SLA date (Vendor only, optional)
//   16+ Update DD-Mon (one per week, headed with the Monday date)
//   Optional: a column headed "First committed", found by its header (insert it at 16,
//   left of the Update columns). Written once from the ETA, never overwritten.
//
// STATUS LIST: Open, To be Picked, Solutionizing, In Progress, In Review, Done, Closed
// ============================================================

// -- VALUES TO FILL IN (placeholders only in the template) ---

const SUMMARY_EMAIL      = '<your email address>';
const USER_DOMAIN        = 'yourcompany.example';
const MASTER_SHEET_ID    = 'YOUR_MASTER_SHEET_ID';
const INTERNAL_TEAM_NAME = 'Your Team';                  // used in the Action Pending On dropdown and the summary
const PM_CHAT_NAMES      = ['<your chat display name>']; // your own messages in chat, so replies from you are not counted as the counterpart

// Feature flag. Chat needs the Chat advanced service switched on in the project
// AND a Workspace admin who allows the Chat API. Leave false to skip chat cleanly.
const FEATURE_CHAT = false;

// true makes every run a dry run (nothing is written or sent). The triggers use the value below.
const DRY_RUN_DEFAULT = false;

const MORNING_HOUR = 10;  // sync + summary email
const EVENING_HOUR = 17;  // sync only

// -- COUNTERPART CONFIG BLOCK --------------------------------
// Seed rows for the _Counterparts tab. setupConfigTab() copies them into the tab once.
// After that, edit the tab: it is the source of truth. Lists in a cell are comma separated.
//
// [initiative, counterpart, type, owner, email domains or addresses, chat space ids,
//  notes folder id, contract or SLA date (Vendor only, YYYY-MM-DD), focus keywords, active]
//
// type:   Vendor | Internal team | Person
// owner:  first name of the person on your side who owns this counterpart
// chat:   optional, for example spaces/SPACE_ID_1 (or just SPACE_ID_1)
// notes:  optional Drive folder id holding the meeting notes as Google Docs
const COUNTERPARTS_SEED = [
  ['MyInitiative1', 'Vendor One',  'Vendor',        'Owner A', 'vendor1.example',                    '',                '<notes folder id>', '2026-12-31', '',      'Y'],
  ['MyInitiative1', 'Risk team',   'Internal team', 'Owner B', '<team alias address>',               'spaces/SPACE_ID_1', '<notes folder id>', '',           'limit', 'Y'],
  ['MyInitiative2', 'Owner C',     'Person',        'Owner A', '<person address>',                   '',                '',                  '',           '',      'Y']
];

// -- TUNING (all defaults are illustrative: replace with your own figures) --

const CFG = {
  CAP_BOOTSTRAP: 30,          // threads and notes per initiative on the first run
  CAP_INCREMENTAL: 20,        // threads and notes per initiative on later runs, all sources together
  MAX_MSGS: 10,               // never read past 10 messages of one thread
  W_TIME: 0.30, W_ETA: 0.25, W_TONE: 0.25, W_VEL: 0.20,
  INTERNAL_SIGNAL: 0.2,       // Internal team and Person only
  STALE_DAYS: 14, STALE_BUMP: 0.3,
  SCORE_CAP: 3.0,
  BAND_MEDIUM: 1.67, BAND_HIGH: 2.33,
  VELOCITY_WINDOW_DAYS: 7,
  DEADLINE_ALERT_DAYS: 30,
  MAX_NOTES_PER_COUNTERPART: 25,
  MAX_SUGGESTIONS: 10
};

// -- SCHEMA CONSTANTS ----------------------------------------

const COL = {
  TASK: 1, CATEGORY: 2, SPOC: 3, ETA: 4, STATUS: 5, LATEST: 6, COMMIT: 7, SCORE: 8, RISK: 9,
  COUNTERPART: 10, SOURCE: 11, ACTION: 12, UPDATED: 13, TYPE: 14, CONTRACT: 15
};
const BASE_COLS = 15;
const WEEKLY_START_COL = 16;
const FIRST_COMMITTED_HEADER = 'First committed'; // optional column, found by header, written once
const HEADERS = [
  'Task', 'Category', 'Internal SPOC', 'ETA', 'Status', 'Latest Update', 'Commitments',
  'Risk Score', 'Risk', 'Counterpart', 'Source', 'Action Pending On', 'Last Updated',
  'Type', 'Contract or SLA date'
];
const STATUSES = ['Open', 'To be Picked', 'Solutionizing', 'In Progress', 'In Review', 'Done', 'Closed'];
const TYPES = ['Vendor', 'Internal team', 'Person'];
const REVIEW_TAB = 'Needs review';
const REVIEW_HEADERS = ['Detected', 'Initiative', 'Counterpart', 'Type', 'Source ID', 'Reason', 'Excerpt', 'Resolved'];

// -- FILTER CONSTANTS ----------------------------------------

// Gate 1: threads with any of these in the subject are dropped before extraction
const SKIP_SUBJECT_PATTERNS = [
  'planned maintenance', 'downtime', 'maintenance activity', 'scheduled maintenance',
  'out of office', 'automatic reply', 'auto-generated', 'undelivered mail', 'delivery status',
  'delivery failure', 'mail delivery', 'mailer-daemon', 'ndr:', 'read receipt', 'bounce notification'
];

// Gate 2 (email only): messages relayed through these domains are not genuine counterpart messages.
// Replace the placeholder with your mail security relay domains, or leave the list empty.
const RELAY_DOMAINS = ['relay-domain.example'];

// Senders ignored when looking for new counterparts
const NOISE_SENDER_RX = /^(no-?reply|do-?not-?reply|newsletter|notifications?|support|mailer-daemon|alerts?)\b/i;

// -- RUN STATE -----------------------------------------------

let _dryRun = DRY_RUN_DEFAULT;
let _initiatives = null;
let _myAddresses = null;
let _chatState = { checked: false, ok: false };

// -- LOGGING -------------------------------------------------

function log(level, scope, msg) {
  Logger.log((_dryRun ? '[DRY] ' : '') + '[' + level + '] ' + scope + ': ' + msg);
}

// -- DATE HELPERS --------------------------------------------

function fmt(d, pattern) { return Utilities.formatDate(d, Session.getScriptTimeZone(), pattern); }
function startOfDay(d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
function dayDiff(a, b) { return Math.round((startOfDay(a).getTime() - startOfDay(b).getTime()) / 86400000); }
function daysSince(d, now) { return (now.getTime() - d.getTime()) / 86400000; }
function round2(n) { return Math.round(n * 100) / 100; }

const MONTH_NAMES = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
const MONTH_RX = '(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)';

function monthIndex(s) { return MONTH_NAMES.indexOf(String(s).slice(0, 3).toLowerCase()); }

// Reads a sheet cell that holds a date, either a Date object or text such as "05 Jan 2027" or "05 Jan 2027 10:30"
function parseSheetDate(v) {
  if (v instanceof Date) return isNaN(v.getTime()) ? null : v;
  const s = String(v || '').trim();
  let m = s.match(/^(\d{1,2})\s+([A-Za-z]{3})[a-z]*\.?\s+(\d{4})(?:\s+(\d{1,2}):(\d{2}))?/);
  if (m && monthIndex(m[2]) >= 0) return new Date(+m[3], monthIndex(m[2]), +m[1], +(m[4] || 0), +(m[5] || 0));
  m = s.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (m) return new Date(+m[1], +m[2] - 1, +m[3]);
  return null;
}

function makeDate(yearStr, month, day, ref) {
  if (month < 0 || day < 1 || day > 31) return null;
  let y = yearStr ? +yearStr : ref.getFullYear();
  let d = new Date(y, month, day);
  if (!yearStr && d.getTime() < ref.getTime() - 60 * 86400000) d = new Date(y + 1, month, day);
  return d.getMonth() === month ? d : null;
}

// All dates in a text, in reading order. A date is "cued" when it follows by, before, until, due, ETA and similar.
function findDates(text, ref) {
  const t = String(text || '');
  const out = [];
  let m;
  const r1 = new RegExp('\\b(\\d{1,2})(?:st|nd|rd|th)?\\s+(?:of\\s+)?' + MONTH_RX + '\\b\\.?(?:,?\\s+(\\d{4}))?', 'gi');
  while ((m = r1.exec(t))) out.push({ idx: m.index, date: makeDate(m[3], monthIndex(m[2]), +m[1], ref) });
  const r2 = new RegExp('\\b' + MONTH_RX + '\\b\\.?\\s+(\\d{1,2})(?:st|nd|rd|th)?\\b(?:,?\\s+(\\d{4}))?', 'gi');
  while ((m = r2.exec(t))) out.push({ idx: m.index, date: makeDate(m[3], monthIndex(m[1]), +m[2], ref) });
  const r3 = /\b(\d{4})-(\d{2})-(\d{2})\b/g;
  while ((m = r3.exec(t))) out.push({ idx: m.index, date: makeDate(m[1], +m[2] - 1, +m[3], ref) });
  const r4 = /\b(today|tomorrow)\b/gi;
  while ((m = r4.exec(t))) {
    const base = startOfDay(ref);
    out.push({ idx: m.index, date: new Date(base.getFullYear(), base.getMonth(), base.getDate() + (m[1].toLowerCase() === 'tomorrow' ? 1 : 0)) });
  }
  return out
    .filter(o => o.date)
    .sort((a, b) => a.idx - b.idx)
    .map(o => ({
      date: o.date,
      idx: o.idx,
      cued: /\b(by|before|until|due|deadline|eta|on|latest|target|ready)\s+(?:the\s+)?$/i.test(t.slice(Math.max(0, o.idx - 20), o.idx))
    }));
}

function pickEta(text, ref) {
  const all = findDates(text, ref);
  if (!all.length) return null;
  const cued = all.filter(d => d.cued);
  return (cued.length ? cued[0] : all[0]).date;
}

// Date-like cues the rules cannot turn into a date: sent to Needs review when no other date exists
const VAGUE_DATE_RX = /\b(next (?:week|month|quarter)|end of (?:the )?(?:week|month|quarter|year)|eow|eom|eoq|q[1-4]|\d{1,2}\/\d{1,2}(?:\/\d{2,4})?)\b/i;

// -- TEXT RULES (no AI) --------------------------------------

const ASK_US_RX   = /\b(please|could you|can you|would you|kindly|let us know|need(?:s)? (?:you|your|from you)|waiting (?:for|on) (?:you|your)|your (?:input|approval|confirmation|feedback)|can we get)\b/i;
const ASK_ANY_RX  = /\b(please|could you|can you|would you|kindly|need(?:s|ed)?|waiting (?:for|on)|request(?:ed)?|action required|follow up|to confirm|to share|to send|to provide)\b/i;
const OWNER_RX    = /\b(owner|assigned to|assignee|will own|responsible|reassign(?:ed)?|handing over|handed over|taking over|new owner)\b/i;
const COMMIT_RX   = /\b(will|shall|going to|plan to|planning to|committed|promise[sd]?|expect to|to share|to send|to deliver|can share|can send)\b/i;
const NEGATIVE_RX = /\b(unable|cannot|can't|not possible|blocked|delay(?:ed)?|postpone[sd]?|pushed (?:back|out)|unfortunately|escalat\w+|still waiting|no update|slipp\w+|missed)\b/i;
const VAGUE_RX    = /\b(will try|soon|tbd|tbc|in due course|looking into|checking|should be|hopefully|shortly|asap|when we can|working on it)\b/i;
const OWNER_CHANGE_RX = /\b(reassign(?:ed)?|handing over|handed over|taking over|new owner|now owned by|moved to)\b/i;

// Status rules, checked in priority order. A hit on the first rule wins, unless a conflict is flagged.
const STATUS_RULES = [
  { status: 'Closed',        raw: true, rx: /\b(won't fix|will not fix|no longer needed|not needed anymore|cancel+ed|duplicate of|superseded|deferred indefinitely|descoped|dropped)\b/i },
  { status: 'Done',          rx: /\b(signed off|sign-off complete|accepted|approved and live|went live|is live|has been completed|completed and accepted|all done|resolved)\b/i },
  { status: 'In Review',     rx: /\b(for your review|please review|ready for review|under review|in review|delivered|has been shared|uploaded|completed|finished)\b/i },
  { status: 'In Progress',   rx: /\b(in progress|working on|started|under way|underway|ongoing|implementing|building)\b/i },
  { status: 'Solutionizing', rx: /\b(options|proposal|evaluating|investigating|exploring|designing|approach|scoping)\b/i },
  { status: 'To be Picked',  rx: /\b(agreed|will pick up|will assign|queued|backlog|next sprint|planned for|scheduled for|will start)\b/i }
];
const NEGATION_RX = /\b(?:not|never|yet to|hasn't|haven't|isn't|wasn't|n't)\s+(?:yet\s+)?(?:been\s+)?\w+/gi;

// Returns { status, conflict } from one text. status is null when no rule fires.
function detectStatus(text) {
  const raw = String(text || '');
  const stripped = raw.replace(NEGATION_RX, ' ');
  const hits = STATUS_RULES.filter(r => r.rx.test(r.raw ? raw : stripped)).map(r => r.status);
  if (!hits.length) return { status: null, conflict: false };
  const has = s => hits.indexOf(s) >= 0;
  const conflict = (has('Closed') && (has('Done') || has('In Review') || has('In Progress'))) ||
                   (has('Done') && has('In Progress'));
  return { status: hits[0], conflict };
}

const CATEGORY_RULES = [
  ['Certification', /\b(certif\w*|pci|iso ?\d*)\b/i],
  ['Compliance',    /\b(compliance|audit|regulat\w*|kyc|aml|policy|legal|contract)\b/i],
  ['Risk',          /\b(risk|limit|fraud|exposure)\b/i],
  ['Testing',       /\b(uat|sandbox|test\w*|qa)\b/i],
  ['Tech',          /\b(api|integration|webhook|endpoint|deploy\w*|bug|sdk|schema|data extract)\b/i],
  ['Ops',           /\b(settlement|reconcil\w*|operations|onboarding|payout|invoice)\b/i],
  ['CX',            /\b(customer|support|complaint|ticket)\b/i],
  ['Feature',       /\b(feature|release|launch|build)\b/i]
];
function detectCategory(text) {
  for (let i = 0; i < CATEGORY_RULES.length; i++) if (CATEGORY_RULES[i][1].test(text)) return CATEGORY_RULES[i][0];
  return 'Process';
}

function collapse(s) { return String(s || '').replace(/\s+/g, ' ').trim(); }
function truncate(s, n) { s = collapse(s); return s.length > n ? s.slice(0, n - 3).trim() + '...' : s; }
function sentencesOf(t) { return collapse(t).split(/(?<=[.!?])\s+/).map(s => s.trim()).filter(Boolean); }
function stripGreeting(t) { return String(t || '').replace(/^\s*(?:hi|hello|hey|dear|good (?:morning|afternoon|evening))\b[^\n]*?[,\n]\s*/i, ''); }

// Removes quoted history from an email body
function cleanBody(raw) {
  let t = String(raw || '').replace(/\r/g, '');
  const c1 = t.search(/^\s*On .{5,140} wrote:\s*$/m);
  if (c1 > 0) t = t.slice(0, c1);
  const c2 = t.search(/^\s*(?:_{3,}|-{2,}\s*Original Message)/m);
  if (c2 > 0) t = t.slice(0, c2);
  t = t.split('\n').filter(l => !/^\s*>/.test(l)).join('\n');
  return t.slice(0, 3000);
}

function firstSentence(text, max) {
  const list = sentencesOf(stripGreeting(text));
  const pick = list.find(s => s.length >= 15) || list[0] || '';
  return truncate(pick.replace(/[.!?]+$/, ''), max);
}

function cleanSubject(s) {
  let t = String(s || '');
  let prev;
  do { prev = t; t = t.replace(/^\s*(?:re|fwd?|fw)\s*:\s*/i, ''); } while (t !== prev);
  return truncate(t, 120);
}

function cleanActionLine(line) {
  return truncate(String(line || '')
    .replace(/^\s*(?:[-*\u2022]+|\d+[.)])\s*/, '')
    .replace(/^\s*(?:action(?: item)?s?|todo|ai)\s*[:\-]\s*/i, ''), 120);
}

function tokens(s) {
  const stop = { the: 1, and: 1, for: 1, with: 1, from: 1, that: 1, this: 1, will: 1, are: 1, please: 1 };
  return collapse(String(s || '').toLowerCase().replace(/[^a-z0-9 ]/g, ' ')).split(' ').filter(w => w.length > 2 && !stop[w]);
}
function jaccard(a, b) {
  const A = new Set(tokens(a)), B = new Set(tokens(b));
  if (!A.size || !B.size) return 0;
  let inter = 0;
  A.forEach(x => { if (B.has(x)) inter++; });
  return inter / (A.size + B.size - inter);
}
function hashText(s) {
  let h = 5381;
  const t = collapse(String(s || '').toLowerCase());
  for (let i = 0; i < t.length; i++) h = ((h << 5) + h + t.charCodeAt(i)) | 0;
  return Math.abs(h).toString(36);
}

// -- EMAIL HELPERS -------------------------------------------

function extractEmail(fromHeader) {
  const s = String(fromHeader || '');
  const m = s.match(/<([^>]+)>/);
  return (m ? m[1] : s).toLowerCase().trim();
}
function extractName(fromHeader) {
  const s = String(fromHeader || '');
  const n = s.replace(/<[^>]*>/, '').replace(/"/g, '').trim();
  return n || extractEmail(s);
}
function domainOf(email) { const p = String(email || '').split('@'); return p.length > 1 ? p[1].toLowerCase() : ''; }
function domainMatches(domain, d) { return domain === d || domain.endsWith('.' + d); }
function isRelay(domain) { return RELAY_DOMAINS.some(r => r && domainMatches(domain, r.toLowerCase())); }

function myAddresses() {
  if (!_myAddresses) {
    _myAddresses = [Session.getEffectiveUser().getEmail().toLowerCase()];
    try { GmailApp.getAliases().forEach(a => _myAddresses.push(a.toLowerCase())); } catch (e) { /* aliases optional */ }
  }
  return _myAddresses;
}
function isMineEmail(email) { return myAddresses().indexOf(email) >= 0; }

function cpMatchesEmail(cp, email) {
  const domain = domainOf(email);
  if (!domain || isRelay(domain)) return false;
  if (cp.addresses.indexOf(email) >= 0) return true;
  return cp.domains.some(d => domainMatches(domain, d));
}

// -- CONFIG LOADING ------------------------------------------

function getInitiatives() {
  if (!_initiatives) _initiatives = loadInitiatives();
  return _initiatives;
}

function listOf(v) { return String(v || '').split(/[,;\n]/).map(s => s.trim()).filter(Boolean); }

function normType(v) {
  const s = String(v || '').trim().toLowerCase();
  if (s === 'vendor') return 'Vendor';
  if (s === 'internal team' || s === 'internal' || s === 'team') return 'Internal team';
  if (s === 'person' || s === 'individual') return 'Person';
  return null;
}

function normSpace(id) { id = String(id || '').trim(); return id ? (id.indexOf('spaces/') === 0 ? id : 'spaces/' + id) : ''; }

function isoOrBlank(v) {
  const d = parseSheetDate(v);
  return d ? fmt(d, 'yyyy-MM-dd') : '';
}

function readTab(master, name) {
  const sheet = master.getSheetByName(name);
  if (!sheet) return null;
  const data = sheet.getDataRange().getValues();
  if (data.length < 1) return { headers: [], rows: [] };
  return { headers: data[0].map(String), rows: data.slice(1) };
}
function cellOf(tab, row, label) {
  const i = tab.headers.indexOf(label);
  return i >= 0 ? row[i] : '';
}

// Reads _Config (initiatives) and _Counterparts (one row per counterpart) from the master sheet
function loadInitiatives() {
  const master = SpreadsheetApp.openById(MASTER_SHEET_ID);
  const cfgTab = readTab(master, '_Config');
  if (!cfgTab) throw new Error('_Config tab not found in the master sheet. Run setupConfigTab() first.');
  const cpTab = readTab(master, '_Counterparts');

  const initiatives = {};
  cfgTab.rows.forEach(row => {
    const name = String(cellOf(cfgTab, row, 'Initiative') || '').trim();
    if (!name) return;
    const active = String(cellOf(cfgTab, row, 'Active') || '').trim().toLowerCase();
    if (active === 'n' || active === 'no' || active === 'false') { log('INFO', name, 'inactive, skipped'); return; }
    initiatives[name] = {
      name: name,
      sheetId: String(cellOf(cfgTab, row, 'Sheet ID') || '').trim(),
      sheetTab: String(cellOf(cfgTab, row, 'Sheet Tab') || 'Open Items').trim(),
      focusContacts: listOf(cellOf(cfgTab, row, 'Focus Contacts')).map(s => s.toLowerCase()),
      teamContext: String(cellOf(cfgTab, row, 'Team Context') || '').trim(),
      initiativeDeadline: isoOrBlank(cellOf(cfgTab, row, 'Deadline')) || null,
      lookbackDays: parseInt(cellOf(cfgTab, row, 'Lookback Days'), 10) || 30,
      description: String(cellOf(cfgTab, row, 'Description') || '').trim(),
      legacyDomains: listOf(cellOf(cfgTab, row, 'Vendor Domains')),
      legacyNames: listOf(cellOf(cfgTab, row, 'Vendor Names')),
      counterparts: []
    };
  });

  if (cpTab) {
    cpTab.rows.forEach((row, i) => {
      const initName = String(cellOf(cpTab, row, 'Initiative') || '').trim();
      const cpName = String(cellOf(cpTab, row, 'Counterpart') || '').trim();
      if (!initName || !cpName || !initiatives[initName]) return;
      const active = String(cellOf(cpTab, row, 'Active') || '').trim().toLowerCase();
      if (active === 'n' || active === 'no' || active === 'false') return;
      const type = normType(cellOf(cpTab, row, 'Type'));
      if (!type) { log('WARN', '_Counterparts row ' + (i + 2), 'type must be Vendor, Internal team or Person. Row skipped.'); return; }
      const keys = listOf(cellOf(cpTab, row, 'Email Domains or Addresses')).map(s => s.toLowerCase().replace(/^from:/, ''));
      const cp = {
        initiative: initName,
        name: cpName,
        type: type,
        owner: String(cellOf(cpTab, row, 'Owner') || '').trim(),
        domains: keys.filter(k => k.indexOf('@') < 0 && k.charAt(0) !== '<'),
        addresses: keys.filter(k => k.indexOf('@') > 0 && k.charAt(0) !== '<'),
        spaceIds: listOf(cellOf(cpTab, row, 'Chat Space IDs')).filter(s => s.charAt(0) !== '<').map(normSpace),
        folderId: String(cellOf(cpTab, row, 'Notes Folder ID') || '').trim(),
        contractDate: type === 'Vendor' ? isoOrBlank(cellOf(cpTab, row, 'Contract or SLA Date')) : '',
        keywords: listOf(cellOf(cpTab, row, 'Focus Keywords')).map(s => s.toLowerCase())
      };
      if (cp.folderId.charAt(0) === '<') cp.folderId = '';
      if (!cp.domains.length && !cp.addresses.length && !cp.spaceIds.length && !cp.folderId) {
        log('WARN', initName + ' / ' + cpName, 'no email, chat space or notes folder listed. Row skipped.');
        return;
      }
      initiatives[initName].counterparts.push(cp);
    });
  }

  // Back compatibility: an old _Config with Vendor Domains and no _Counterparts rows becomes Vendor counterparts
  Object.keys(initiatives).forEach(name => {
    const cfg = initiatives[name];
    if (!cfg.counterparts.length && cfg.legacyDomains.length) {
      cfg.legacyDomains.forEach((d, i) => cfg.counterparts.push({
        initiative: name, name: cfg.legacyNames[i] || d, type: 'Vendor', owner: '',
        domains: [d.toLowerCase()], addresses: [], spaceIds: [], folderId: '', contractDate: '', keywords: []
      }));
      log('INFO', name, 'built Vendor counterparts from the legacy Vendor Domains column');
    }
    if (!cfg.counterparts.length) log('WARN', name, 'no counterparts configured. Nothing will be scanned.');
    // A folder shared by several counterparts of one initiative: only action lines naming the counterpart are used
    const folderUse = {};
    cfg.counterparts.forEach(cp => { if (cp.folderId) folderUse[cp.folderId] = (folderUse[cp.folderId] || 0) + 1; });
    cfg.counterparts.forEach(cp => { cp.folderShared = !!cp.folderId && folderUse[cp.folderId] > 1; });
  });

  if (!Object.keys(initiatives).length) throw new Error('No active rows in the _Config tab.');
  log('INFO', 'config', 'loaded ' + Object.keys(initiatives).length + ' initiatives');
  return initiatives;
}

// Creates the _Config and _Counterparts tabs once
function setupConfigTab() {
  const master = SpreadsheetApp.openById(MASTER_SHEET_ID);
  const style = r => r.setBackground('#1a3a5c').setFontColor('#ffffff').setFontWeight('bold');

  if (!master.getSheetByName('_Config')) {
    const sh = master.insertSheet('_Config');
    const headers = ['Initiative', 'Sheet ID', 'Sheet Tab', 'Focus Contacts', 'Team Context', 'Deadline', 'Lookback Days', 'Description', 'Active'];
    style(sh.getRange(1, 1, 1, headers.length).setValues([headers]));
    const rows = [
      ['MyInitiative1', 'YOUR_GOOGLE_SHEET_ID_1', 'Open Items', '<contact address>', 'Owner A: compliance and risk; Owner B: tech and integrations', '', 30, 'One sentence on what this initiative tracks', 'Y'],
      ['MyInitiative2', 'YOUR_GOOGLE_SHEET_ID_2', 'Open Items', '', 'Owner A: owner and escalations', '2026-06-30', 30, 'What initiative 2 tracks', 'Y']
    ];
    sh.getRange(2, 1, rows.length, headers.length).setValues(rows).setWrap(true);
    [160, 260, 90, 220, 420, 90, 90, 320, 55].forEach((w, i) => sh.setColumnWidth(i + 1, w));
    sh.setFrozenRows(1);
    log('INFO', 'setup', '_Config tab created');
  } else {
    log('INFO', 'setup', '_Config tab already exists');
  }

  if (!master.getSheetByName('_Counterparts')) {
    const sh = master.insertSheet('_Counterparts');
    const headers = ['Initiative', 'Counterpart', 'Type', 'Owner', 'Email Domains or Addresses', 'Chat Space IDs',
                     'Notes Folder ID', 'Contract or SLA Date', 'Focus Keywords', 'Active'];
    style(sh.getRange(1, 1, 1, headers.length).setValues([headers]));
    sh.getRange(2, 1, COUNTERPARTS_SEED.length, headers.length).setValues(COUNTERPARTS_SEED).setWrap(true);
    sh.getRange(2, 3, 500, 1).setDataValidation(
      SpreadsheetApp.newDataValidation().requireValueInList(TYPES, true).setAllowInvalid(false).build());
    [160, 160, 110, 100, 300, 220, 260, 130, 200, 55].forEach((w, i) => sh.setColumnWidth(i + 1, w));
    sh.setFrozenRows(1);
    log('INFO', 'setup', '_Counterparts tab created from COUNTERPARTS_SEED');
  } else {
    log('INFO', 'setup', '_Counterparts tab already exists');
  }
  ensureReviewSheet(master);
  log('INFO', 'setup', 'Replace the example rows with your own, then run checkSetup().');
}

// Validates config and optional sources. Reads only. Run after editing the tabs.
function checkSetup() {
  const inits = getInitiatives();
  Object.keys(inits).forEach(name => {
    const cfg = inits[name];
    try {
      const sh = SpreadsheetApp.openById(cfg.sheetId).getSheetByName(cfg.sheetTab);
      log(sh ? 'INFO' : 'WARN', name, sh ? 'tracker tab found' : 'tab "' + cfg.sheetTab + '" not found');
    } catch (e) { log('WARN', name, 'cannot open tracker sheet: ' + e.message); }
    cfg.counterparts.forEach(cp => {
      const scope = name + ' / ' + cp.name + ' (' + cp.type + ')';
      if (cp.folderId) {
        try { DriveApp.getFolderById(cp.folderId); log('INFO', scope, 'notes folder readable'); }
        catch (e) { log('WARN', scope, 'notes folder not readable: ' + e.message); }
      }
      if (cp.spaceIds.length) {
        if (!chatAvailable()) log('WARN', scope, 'chat spaces listed but chat is off (see FEATURE_CHAT and the Chat service)');
        else cp.spaceIds.forEach(sp => {
          try { Chat.Spaces.Messages.list(sp, { pageSize: 1 }); log('INFO', scope, sp + ' readable'); }
          catch (e) { log('WARN', scope, sp + ' not readable: ' + e.message); }
        });
      }
    });
  });
  log('INFO', 'check', 'done');
}

// -- ONE TIME SETUP AND MAINTENANCE --------------------------

function setupProperties() {
  const props = PropertiesService.getScriptProperties();
  Object.keys(getInitiatives()).forEach(name => {
    const cfg = getInitiatives()[name];
    if (!props.getProperty('last_sync_' + name)) {
      props.setProperty('last_sync_' + name, new Date(Date.now() - cfg.lookbackDays * 86400000).toISOString());
      log('INFO', name, 'last_sync set to ' + cfg.lookbackDays + ' days ago');
    } else {
      log('INFO', name, 'last_sync already set, skipped');
    }
  });
}

function clearSyncProperties() {
  const props = PropertiesService.getScriptProperties();
  Object.keys(props.getProperties()).forEach(key => {
    if (/^(last_sync_|first_sync_complete_|stale_|suggested_)/.test(key)) props.deleteProperty(key);
  });
  log('INFO', 'maintenance', 'cleared sync state. Run setupProperties() then runDryRun().');
}

// Edit initiativeName to match a new _Config row, then run
function addNewInitiativeSetup() {
  const initiativeName = 'NewInitiativeName';
  const cfg = getInitiatives()[initiativeName];
  if (!cfg) { log('ERROR', initiativeName, 'not found in _Config. Add the row first, then re-run.'); return; }
  try {
    const sh = SpreadsheetApp.openById(cfg.sheetId).getSheetByName(cfg.sheetTab);
    if (!sh) { log('WARN', initiativeName, 'tab "' + cfg.sheetTab + '" not found. Rename the default tab, then re-run.'); return; }
  } catch (e) { log('ERROR', initiativeName, 'cannot open sheet: ' + e.message); return; }
  const props = PropertiesService.getScriptProperties();
  props.setProperty('last_sync_' + initiativeName, new Date(Date.now() - cfg.lookbackDays * 86400000).toISOString());
  props.deleteProperty('first_sync_complete_' + initiativeName);
  log('INFO', initiativeName, 'ready. Run formatAllSheets() then runDryRun().');
}

// -- TRIGGERS AND ENTRY POINTS -------------------------------

// Replaces this script's own triggers. Other triggers in the project are left alone.
function setupTriggers() {
  const ours = ['runMorningSyncAndEmail', 'runIncrementalSync'];
  ScriptApp.getProjectTriggers().forEach(t => { if (ours.indexOf(t.getHandlerFunction()) >= 0) ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('runMorningSyncAndEmail').timeBased().atHour(MORNING_HOUR).everyDays(1).create();
  ScriptApp.newTrigger('runIncrementalSync').timeBased().atHour(EVENING_HOUR).everyDays(1).create();
  log('INFO', 'triggers', 'set: ' + MORNING_HOUR + ':00 sync and summary email, ' + EVENING_HOUR + ':00 sync only (script time zone ' + Session.getScriptTimeZone() + ')');
}

function runMorningSyncAndEmail() {
  const run = syncAll(null, true);
  sendDailySummary(run);
}

function runIncrementalSync() {
  syncAll(null, false);
}

// Reads every source and logs what it would write. Writes nothing, sends nothing.
// Pass an initiative name to limit the run, for example runDryRun('MyInitiative1').
function runDryRun(initiativeName) {
  const before = _dryRun;
  _dryRun = true;
  try {
    const run = syncAll(initiativeName || null, true);
    sendDailySummary(run);
  } finally {
    _dryRun = before;
  }
}

// -- ORCHESTRATOR --------------------------------------------

function syncAll(initiativeFilter, isMorning) {
  const all = getInitiatives();
  const entries = initiativeFilter && all[initiativeFilter] ? [[initiativeFilter, all[initiativeFilter]]] : Object.entries(all);
  const runStart = new Date();
  const ctx = { claimed: new Set(), reviewRows: [], isMorning: !!isMorning };
  const results = {};

  entries.forEach(([name, cfg]) => {
    try {
      results[name] = syncInitiative(name, cfg, ctx, runStart);
    } catch (e) {
      log('ERROR', name, e.message + ' | ' + (e.stack || ''));
      results[name] = { error: e.message, newCount: 0, updatedCount: 0, scanned: 0, reviewCount: 0,
                        riskCounts: { high: 0, medium: 0, low: 0 }, openRows: [] };
    }
  });

  flushReviewRows(ctx);
  updateAllMasterSheetEntries(Object.fromEntries(entries), results, fmt(runStart, 'dd MMM yyyy HH:mm'));

  Object.keys(results).forEach(n => {
    const r = results[n];
    log('INFO', n, 'scanned ' + r.scanned + ', new ' + r.newCount + ', updated ' + r.updatedCount +
        ', needs review ' + r.reviewCount + (r.skipped ? ', skipped by cap ' + r.skipped : '') + (r.error ? ', ERROR ' + r.error : ''));
  });
  return { results: results, ctx: ctx, initiatives: Object.fromEntries(entries), runStart: runStart };
}

// -- CHAT AVAILABILITY ---------------------------------------

function chatAvailable() {
  if (_chatState.checked) return _chatState.ok;
  _chatState.checked = true;
  if (!FEATURE_CHAT) { log('INFO', 'chat', 'feature flag is off, chat skipped'); return false; }
  if (typeof Chat === 'undefined') { log('WARN', 'chat', 'Chat advanced service is not enabled in this project. Chat skipped.'); return false; }
  _chatState.ok = true;
  return true;
}
function disableChat(reason) {
  if (_chatState.ok) log('WARN', 'chat', 'disabled for this run: ' + reason + ' (a Workspace admin may need to allow the Chat API). Chat stays in paste or interactive mode.');
  _chatState.ok = false;
}

// -- PER INITIATIVE SYNC -------------------------------------

function syncInitiative(name, cfg, ctx, now) {
  const props = PropertiesService.getScriptProperties();
  const lastSyncStr = props.getProperty('last_sync_' + name);
  const lastSync = lastSyncStr ? new Date(lastSyncStr) : new Date(now.getTime() - cfg.lookbackDays * 86400000);
  const bootstrap = !props.getProperty('first_sync_complete_' + name);
  const cap = bootstrap ? CFG.CAP_BOOTSTRAP : CFG.CAP_INCREMENTAL;
  const scope = name;
  log('INFO', scope, (bootstrap ? 'bootstrap' : 'incremental') + ' run, last_sync ' + lastSync.toISOString());

  const sheet = SpreadsheetApp.openById(cfg.sheetId).getSheetByName(cfg.sheetTab);
  if (!sheet) throw new Error('tab "' + cfg.sheetTab + '" not found. Rename the default tab and run formatAllSheets().');
  const state = loadSheetState(sheet);
  if (String(state.data[0][0]).trim() !== 'Task') throw new Error('row 1 has no headers. Run formatAllSheets().');

  // 1. Collect, already gated
  let items = [];
  cfg.counterparts.forEach(cp => {
    const before = items.length;
    items = items.concat(collectEmail(cp, cfg, lastSync, bootstrap));
    const emailN = items.length - before;
    if (cp.spaceIds.length && chatAvailable()) items = items.concat(collectChat(cp, cfg, lastSync, now));
    const chatN = items.length - before - emailN;
    items = items.concat(collectNotes(cp, cfg, lastSync));
    const notesN = items.length - before - emailN - chatN;
    log('INFO', scope + ' / ' + cp.name, cp.type + ': ' + emailN + ' email, ' + chatN + ' chat, ' + notesN + ' notes items after gates');
  });

  // 2. Dedup by source id across all sources and initiatives in this run, then focus first, newest first, then cap
  const seen = new Set();
  items = items.filter(it => {
    if (seen.has(it.key) || ctx.claimed.has(it.key)) return false;
    seen.add(it.key);
    return true;
  });
  items.sort((a, b) => (b.isFocus ? 1 : 0) - (a.isFocus ? 1 : 0) || b.lastActivity - a.lastActivity);
  const skipped = Math.max(0, items.length - cap);
  if (skipped) log('WARN', scope, 'cap of ' + cap + ' reached, ' + skipped + ' items skipped and picked up next run');
  items = items.slice(0, cap);
  items.forEach(it => ctx.claimed.add(it.key));

  // 3. Extract, score, route
  const week = weeklyColumn(state, now);
  const changed = new Set();      // existing row indexes to rewrite
  const newRows = [];
  const touchedKeys = new Set();
  let updatedCount = 0, reviewCount = 0;
  const claimedRows = new Set();
  const reviewKnown = loadReviewKeys();

  items.forEach(item => {
    const cp = item.cp;
    const ex = extract(item, cp, cfg);
    let rowIdx = state.byKey[item.key];
    let how = 'source id';
    if (rowIdx === undefined) {
      rowIdx = findSemanticMatch(state, cp, ex.task, claimedRows);
      how = 'similar task';
    }

    if (rowIdx !== undefined && rowIdx !== null) {
      // Existing row: update only Latest Update, Risk Score, Risk, Action Pending On, Last Updated, weekly cell (and a blank Type)
      const row = state.data[rowIdx];
      claimedRows.add(rowIdx);
      const status = String(row[COL.STATUS - 1] || '');
      if (status === 'Done' || status === 'Closed') { log('INFO', scope, 'row ' + (rowIdx + 1) + ' is ' + status + ', not updated'); return; }
      const etaDate = parseSheetDate(row[COL.ETA - 1]) || ex.eta;
      const sc = scoreItem(item, ex, cp, cfg, now, lastSync, etaDate);
      const before = [row[COL.LATEST - 1], row[COL.SCORE - 1], row[COL.RISK - 1], row[COL.ACTION - 1]].join('|');
      row[COL.LATEST - 1] = ex.latest;
      row[COL.SCORE - 1] = sc.score === null ? '' : sc.score;
      row[COL.RISK - 1] = sc.label;
      row[COL.ACTION - 1] = ex.actionOn;
      const after = [row[COL.LATEST - 1], row[COL.SCORE - 1], row[COL.RISK - 1], row[COL.ACTION - 1]].join('|');
      let fixed = false;
      if (!String(row[COL.TYPE - 1] || '').trim()) { row[COL.TYPE - 1] = cp.type; fixed = true; }
      if (cp.type === 'Vendor' && cp.contractDate && !String(row[COL.CONTRACT - 1] || '').trim()) {
        row[COL.CONTRACT - 1] = fmt(parseSheetDate(cp.contractDate), 'dd MMM yyyy'); fixed = true;
      }
      if (before === after && !fixed) { log('INFO', scope, 'row ' + (rowIdx + 1) + ' unchanged (' + how + ' match), no write'); return; }
      row[COL.UPDATED - 1] = fmt(now, 'dd MMM yyyy HH:mm');
      setWeekly(state, rowIdx, week, ex.latest);
      setFirstCommitted(state, rowIdx, row[COL.ETA - 1]);
      changed.add(rowIdx);
      touchedKeys.add(item.key);
      updatedCount++;
      log('INFO', scope, 'UPDATE row ' + (rowIdx + 1) + ' (' + how + ' match) ' + item.key + ' score ' + (sc.score === null ? 'TBD' : sc.score.toFixed(2)) + ' ' + sc.label);
      return;
    }

    // New item: send to Needs review when the rules cannot parse it cleanly
    if (ex.reasons.length) {
      if (!reviewKnown.has(item.key)) {
        reviewCount++;
        ctx.reviewRows.push([fmt(now, 'dd MMM yyyy HH:mm'), name, cp.name, cp.type, item.key, ex.reasons.join('; '), truncate(item.excerpt, 300), '']);
        reviewKnown.add(item.key);
      }
      log('INFO', scope, 'REVIEW ' + item.key + ': ' + ex.reasons.join('; '));
      return;
    }

    const sc = scoreItem(item, ex, cp, cfg, now, lastSync, ex.eta);
    const row = new Array(BASE_COLS).fill('');
    row[COL.TASK - 1] = ex.task;
    row[COL.CATEGORY - 1] = ex.category;
    row[COL.SPOC - 1] = ex.spoc;
    row[COL.ETA - 1] = ex.eta ? fmt(ex.eta, 'dd MMM yyyy') : '-';
    row[COL.STATUS - 1] = ex.status;
    row[COL.LATEST - 1] = ex.latest;
    row[COL.COMMIT - 1] = ex.commitments;
    row[COL.SCORE - 1] = sc.score === null ? '' : sc.score;
    row[COL.RISK - 1] = sc.label;
    row[COL.COUNTERPART - 1] = cp.name;
    row[COL.SOURCE - 1] = item.key + ' (' + fmt(item.lastActivity, 'dd MMM yyyy') + ')';
    row[COL.ACTION - 1] = ex.actionOn;
    row[COL.UPDATED - 1] = fmt(now, 'dd MMM yyyy HH:mm');
    row[COL.TYPE - 1] = cp.type;
    row[COL.CONTRACT - 1] = cp.type === 'Vendor' && cp.contractDate ? fmt(parseSheetDate(cp.contractDate), 'dd MMM yyyy') : '';
    if (ex.eta) setFirstCommitted(state, state.lastDataRow + newRows.length, row[COL.ETA - 1]);
    newRows.push({ row: row, weekly: ex.latest });
    log('INFO', scope, 'NEW ' + item.key + ' [' + cp.type + '] ' + ex.task + ' | ' + ex.status + ' | ETA ' + row[COL.ETA - 1] +
        ' | ' + (sc.score === null ? 'TBD' : sc.score.toFixed(2) + ' ' + sc.label));
  });

  // 4. Stale bump (no AI call)
  const staleSet = new Set(JSON.parse(props.getProperty('stale_' + name) || '[]'));
  touchedKeys.forEach(k => staleSet.delete(k));
  applyStale(state, changed, staleSet, now);

  // 5. Write once per initiative
  writeInitiative(sheet, state, week, changed, newRows);
  if (!_dryRun) {
    props.setProperty('stale_' + name, JSON.stringify(Array.from(staleSet)));
    props.setProperty('last_sync_' + name, now.toISOString());
    props.setProperty('first_sync_complete_' + name, 'Y');
  }

  // 6. Counts from the final state
  const finalRows = state.data.slice(1).concat(newRows.map(n => n.row));
  const open = buildOpenRows(finalRows, name, cfg);
  const counts = { high: 0, medium: 0, low: 0 };
  open.forEach(o => { if (o.risk === 'HIGH') counts.high++; else if (o.risk === 'MEDIUM') counts.medium++; else if (o.risk === 'LOW') counts.low++; });
  return { newCount: newRows.length, updatedCount: updatedCount, scanned: items.length, skipped: skipped,
           reviewCount: reviewCount, riskCounts: counts, openRows: open };
}

// -- COLLECTORS ----------------------------------------------

function keywordOk(cp, text) {
  if (!cp.keywords.length) return true;
  const t = String(text || '').toLowerCase();
  return cp.keywords.some(k => t.indexOf(k) >= 0);
}

function isFocusText(cfg, emails) {
  return cfg.focusContacts.length > 0 && emails.some(e => cfg.focusContacts.indexOf(e) >= 0);
}

function bodyOf(m) {
  if (m.body === null || m.body === undefined) m.body = cleanBody(m.raw.getPlainBody());
  return m.body;
}

// Email: Gmail search per counterpart, then the four gates
function collectEmail(cp, cfg, lastSync, bootstrap) {
  const keys = cp.domains.concat(cp.addresses);
  if (!keys.length) return [];
  const after = Utilities.formatDate(new Date(lastSync.getTime() - 86400000), 'GMT', 'yyyy/MM/dd');
  const query = '(' + keys.map(k => 'from:' + k).join(' OR ') + ') after:' + after + ' -in:chats';
  let threads = [];
  try { threads = GmailApp.search(query, 0, 50); }
  catch (e) { log('WARN', cp.initiative + ' / ' + cp.name, 'Gmail search failed: ' + e.message); return []; }

  const out = [];
  threads.forEach(thread => {
    const all = thread.getMessages();
    const msgs = all.slice(-CFG.MAX_MSGS).map(m => {
      const from = m.getFrom();
      const email = extractEmail(from);
      return { date: m.getDate(), name: extractName(from), email: email, mine: isMineEmail(email), cp: cpMatchesEmail(cp, email), raw: m, body: null };
    });
    if (!msgs.length) return;
    const subject = thread.getFirstMessageSubject() || '';
    const lowerSubject = subject.toLowerCase();
    // Gate 1: subject patterns
    if (SKIP_SUBJECT_PATTERNS.some(p => lowerSubject.indexOf(p) >= 0)) return;
    // Gate 2: relay domains are already excluded from cp messages by cpMatchesEmail
    const cpMsgs = msgs.filter(m => m.cp);
    if (!cpMsgs.length) return;
    // Gate 3: substantive counterpart
    if (cp.type === 'Vendor') {
      if (!(msgs[0].cp || cpMsgs.length >= 2)) return;
    } else {
      const text = subject + ' ' + bodyOf(cpMsgs[cpMsgs.length - 1]);
      if (!(findDates(text, cpMsgs[cpMsgs.length - 1].date).length || ASK_ANY_RX.test(text) || OWNER_RX.test(text))) return;
    }
    // Gate 4: activity since last_sync
    const last = msgs[msgs.length - 1].date;
    if (!(last > lastSync)) return;
    if (!keywordOk(cp, subject + ' ' + bodyOf(msgs[msgs.length - 1]))) return;

    out.push({
      key: 'Gmail:' + thread.getId(), source: 'Gmail', cp: cp, subject: subject, msgs: msgs,
      lastActivity: last, isNote: false,
      isFocus: isFocusText(cfg, msgs.map(m => m.email)),
      excerpt: subject + ' | ' + bodyOf(msgs[msgs.length - 1])
    });
  });
  return out;
}

// Chat: Google Chat API through the advanced service. Skips cleanly on any error.
function collectChat(cp, cfg, lastSync, now) {
  const out = [];
  const since = new Date(now.getTime() - cfg.lookbackDays * 86400000);
  cp.spaceIds.forEach(space => {
    if (!_chatState.ok) return;
    const raw = [];
    try {
      let token = null, pages = 0;
      do {
        const args = { pageSize: 100, filter: 'createTime > "' + since.toISOString() + '"', orderBy: 'createTime asc' };
        if (token) args.pageToken = token;
        const resp = Chat.Spaces.Messages.list(space, args);
        (resp.messages || []).forEach(m => raw.push(m));
        token = resp.nextPageToken || null;
        pages++;
      } while (token && pages < 3);
    } catch (e) {
      disableChat(space + ': ' + e.message);
      return;
    }
    const threads = {};
    raw.forEach(m => {
      const tname = (m.thread && m.thread.name) || m.name;
      (threads[tname] = threads[tname] || []).push(m);
    });
    Object.keys(threads).forEach(tname => {
      const msgs = threads[tname].slice(-CFG.MAX_MSGS).map(m => {
        const dn = (m.sender && m.sender.displayName) || '';
        const mine = PM_CHAT_NAMES.some(n => n && dn.toLowerCase() === n.toLowerCase());
        const isBot = m.sender && m.sender.type === 'BOT';
        const personMatch = cp.type !== 'Person' || dn.toLowerCase().indexOf(cp.name.toLowerCase()) >= 0;
        return { date: new Date(m.createTime), name: dn || 'Unknown', email: '', mine: mine, cp: !mine && !isBot && personMatch,
                 body: collapse(m.text || m.argumentText || '') };
      });
      if (!msgs.length || !msgs.some(m => m.cp)) return;
      const text = msgs.map(m => m.body).join(' ');
      // Gate 3: names an owner, a date or an ask
      if (!(findDates(text, msgs[msgs.length - 1].date).length || ASK_ANY_RX.test(text) || OWNER_RX.test(text))) return;
      // Gate 4: activity since last_sync
      const last = msgs[msgs.length - 1].date;
      if (!(last > lastSync)) return;
      if (!keywordOk(cp, text)) return;
      const first = msgs.find(m => ASK_ANY_RX.test(m.body) || findDates(m.body, m.date).length) || msgs[0];
      out.push({
        key: 'Chat:' + tname.split('/').pop(), source: 'Chat', cp: cp, subject: firstSentence(first.body, 100), msgs: msgs,
        lastActivity: last, isNote: false, isFocus: false, excerpt: text
      });
    });
  });
  return out;
}

// Action lines in a note: an action marker, an owner pattern, or a date together with an ask or a commitment
function isActionLine(line) {
  const t = collapse(line);
  if (t.length < 8) return false;
  if (/^\s*(?:[-*\u2022]+|\d+[.)])?\s*(?:action(?: item)?s?|todo|ai)\b\s*[:\-]/i.test(t)) return true;
  if (/^\W*[A-Z][a-z]+(?: [A-Z][a-z]+)?\s+(?:to|will|shall)\s+\w+/.test(t)) return true;
  return findDates(t, new Date()).length > 0 && (COMMIT_RX.test(t) || ASK_ANY_RX.test(t));
}

// Meeting notes: Google Docs in the counterpart's Drive folder, modified since last_sync. One item per action line.
function collectNotes(cp, cfg, lastSync) {
  if (!cp.folderId) return [];
  let folder;
  try { folder = DriveApp.getFolderById(cp.folderId); }
  catch (e) { log('WARN', cp.initiative + ' / ' + cp.name, 'notes folder not readable: ' + e.message); return []; }
  const out = [];
  let files;
  try { files = folder.getFilesByType(MimeType.GOOGLE_DOCS); }
  catch (e) { log('WARN', cp.initiative + ' / ' + cp.name, 'cannot list notes: ' + e.message); return []; }
  let read = 0;
  while (files.hasNext() && read < CFG.MAX_NOTES_PER_COUNTERPART) {
    const file = files.next();
    if (!(file.getLastUpdated() > lastSync)) continue;
    read++;
    let text = '';
    try { text = DocumentApp.openById(file.getId()).getBody().getText(); }
    catch (e) { log('WARN', cp.initiative + ' / ' + cp.name, 'cannot read note ' + file.getId() + ': ' + e.message); continue; }
    const noteDate = file.getDateCreated();
    text.split(/\r?\n/).forEach(line => {
      if (!isActionLine(line)) return;
      if (cp.folderShared && line.toLowerCase().indexOf(cp.name.toLowerCase()) < 0) return;
      if (!keywordOk(cp, line)) return;
      const task = cleanActionLine(line);
      const noteRef = noteDate;
      out.push({
        key: 'Notes:' + file.getId() + ':' + hashText(task.replace(/\b\d{1,2}\s+\w+\s+\d{4}\b/g, '')),
        source: 'Notes', cp: cp, subject: task, isNote: true, lastActivity: file.getLastUpdated(), isFocus: false,
        msgs: [{ date: noteRef, name: cp.name, email: '', mine: false, cp: true, body: collapse(line) }],
        excerpt: file.getName() + ' | ' + collapse(line)
      });
    });
  }
  return out;
}

// -- EXTRACTION (rules only) ---------------------------------

// Parses "Name: area; Name: area" into [{ name, words }]
function parseTeamContext(s) {
  return String(s || '').split(/;|\n/).map(part => {
    const bits = part.split(/\s*(?::|->|=>|\u2192)\s*/);
    if (bits.length < 2) return null;
    return { name: bits[0].trim(), words: tokens(bits.slice(1).join(' ')).filter(w => w.length > 3) };
  }).filter(Boolean);
}

function detectSpoc(cfg, cp, text) {
  const t = String(text || '').toLowerCase();
  const entries = parseTeamContext(cfg.teamContext);
  for (let i = 0; i < entries.length; i++) {
    if (entries[i].words.some(w => t.indexOf(w) >= 0)) return entries[i].name;
  }
  return cp.owner || 'Unknown';
}

// Returns task, category, spoc, eta, status, latest, commitments, actionOn and the list of reasons it needs review
function extract(item, cp, cfg) {
  const msgs = item.msgs;
  const ex = { reasons: [] };
  let eta = null, st = null, commit = '';
  let read = 0;

  // Newest to oldest. Stop when ETA and status are both found, or after MAX_MSGS messages.
  for (let i = msgs.length - 1; i >= 0 && read < CFG.MAX_MSGS; i--) {
    const m = msgs[i];
    read++;
    const body = item.isNote ? m.body : bodyOf(m);
    if (!eta) eta = pickEta(body, m.date);
    if (m.cp) {
      if (!st) { const d = detectStatus(body); if (d.status) st = d; }
      if (!commit) commit = findCommitment(body, m.date);
    }
    if (eta && st) break;
  }

  const cpMsgs = msgs.filter(m => m.cp);
  const latestCp = cpMsgs.length ? cpMsgs[cpMsgs.length - 1] : msgs[msgs.length - 1];
  const latestBody = item.isNote ? latestCp.body : bodyOf(latestCp);
  const allText = item.subject + ' ' + latestBody;

  // Task
  let task = item.isNote ? item.subject : (item.source === 'Gmail' ? cleanSubject(item.subject) : item.subject);
  task = truncate(task, 120);

  // Fields
  ex.task = task;
  ex.category = detectCategory(allText);
  ex.spoc = detectSpoc(cfg, cp, allText);
  ex.eta = eta;
  ex.status = st && st.status ? st.status : (commit ? 'To be Picked' : 'Open');
  ex.commitments = commit;
  ex.askUs = !item.isNote && ASK_US_RX.test(latestBody);
  ex.actionOn = ex.askUs ? INTERNAL_TEAM_NAME : cp.name;
  ex.latestCp = latestCp;

  const sent = firstSentence(latestBody, 140);
  ex.latest = (sent || 'No text') + ' (' + fmt(latestCp.date, 'dd MMM') + '). ' +
              ex.actionOn + ' to act next; ' + (eta ? 'ETA ' + fmt(eta, 'dd MMM yyyy') : 'no ETA given') + '.';

  // Needs review reasons: anything the rules cannot parse cleanly
  if (!task) ex.reasons.push('No task text');
  if (st && st.conflict) ex.reasons.push('Conflicting status signals');
  if (!eta && VAGUE_DATE_RX.test(latestBody)) ex.reasons.push('Date wording the rules cannot read');
  if (!eta && !(st && st.status) && !commit && !ex.askUs && !OWNER_RX.test(allText)) ex.reasons.push('No ETA, status signal, commitment, ask or owner found');
  ex.msgs = msgs;
  return ex;
}

// First sentence that holds a commitment word and a date
function findCommitment(text, ref) {
  const list = sentencesOf(stripGreeting(text));
  for (let i = 0; i < list.length; i++) {
    if (COMMIT_RX.test(list[i]) && findDates(list[i], ref).length) return truncate(list[i].replace(/[.!?]+$/, ''), 140);
  }
  return '';
}

// -- RISK SCORING --------------------------------------------

function riskLabel(score) {
  if (score === null) return 'TBD';
  if (score >= CFG.BAND_HIGH) return 'HIGH';
  if (score >= CFG.BAND_MEDIUM) return 'MEDIUM';
  return 'LOW';
}

function deadlineModifier(cfg, now) {
  if (!cfg.initiativeDeadline) return 0;
  const dl = parseSheetDate(cfg.initiativeDeadline);
  if (!dl) return 0;
  const days = dayDiff(dl, now);
  if (days < 0) return 0.6;
  if (days <= 7) return 0.4;
  if (days <= 30) return 0.2;
  return 0;
}

function velocityFactor(msgs, now) {
  const cpD = msgs.filter(m => m.cp).map(m => m.date.getTime());
  const mineN = msgs.filter(m => m.mine).length;
  if (!cpD.length) return 3;
  if (daysSince(new Date(cpD[cpD.length - 1]), now) > CFG.VELOCITY_WINDOW_DAYS) return 3;   // no recent counterpart reply
  if (trailingMine(msgs) >= 2) return 3;                                                      // one sided
  if (msgs.length < 2) return 2;                                                              // single data point
  if (cpD.length >= 3) {
    const gLast = cpD[cpD.length - 1] - cpD[cpD.length - 2];
    const gPrev = cpD[cpD.length - 2] - cpD[cpD.length - 3];
    if (gPrev > 0 && gLast > 1.5 * gPrev) return 2;                                           // replies slowing
  }
  return cpD.length >= 2 && mineN >= 1 ? 1 : 2;
}

function trailingMine(msgs) {
  let n = 0;
  for (let i = msgs.length - 1; i >= 0 && msgs[i].mine; i--) n++;
  return n;
}

function ownerChanged(item, lastSync) {
  const cpMsgs = item.msgs.filter(m => m.cp);
  if (!cpMsgs.length) return false;
  const latest = cpMsgs[cpMsgs.length - 1];
  if (!item.isNote && OWNER_CHANGE_RX.test(bodyOf(latest))) return true;
  const earlier = cpMsgs.filter(m => m.date <= lastSync).map(m => m.name);
  const later = cpMsgs.filter(m => m.date > lastSync).map(m => m.name);
  return earlier.length > 0 && later.length > 0 && earlier.indexOf(later[later.length - 1]) < 0;
}

// Returns { score, label }. score is null (label TBD) when the ETA is unknown.
function scoreItem(item, ex, cp, cfg, now, lastSync, etaDate) {
  if (!etaDate) return { score: null, label: 'TBD' };
  const msgs = item.msgs;
  const cpMsgs = msgs.filter(m => m.cp);
  const mineMsgs = msgs.filter(m => m.mine);
  const lastCpDate = cpMsgs.length ? cpMsgs[cpMsgs.length - 1].date : msgs[0].date;   // a note date counts as the last contact

  // Time since last counterpart reply: under 2 days = 1, up to and including 5 = 2, over 5 = 3
  const dCp = daysSince(lastCpDate, now);
  let time = dCp < 2 ? 1 : (dCp <= 5 ? 2 : 3);
  // Lower the time factor only when we answered a question or request in the counterpart's last
  // message (one reply of ours, newer than theirs). A chaser or nudge never lowers it.
  if (!item.isNote && mineMsgs.length && cpMsgs.length) {
    const lastCpMsg = cpMsgs[cpMsgs.length - 1];
    const lastMine = mineMsgs[mineMsgs.length - 1];
    if (trailingMine(msgs) === 1 && lastMine.date > lastCpMsg.date && ASK_US_RX.test(bodyOf(lastCpMsg))) {
      time = Math.max(1, time - 1);
    }
  }

  // ETA proximity: more than 14 days = 1, 3 to 14 = 2, under 3 or passed = 3
  const etaDays = dayDiff(etaDate, now);
  const etaF = etaDays > 14 ? 1 : (etaDays >= 3 ? 2 : 3);

  // Tone of the last counterpart message
  const last = cpMsgs.length ? cpMsgs[cpMsgs.length - 1] : msgs[msgs.length - 1];
  const lastBody = item.isNote ? last.body : bodyOf(last);
  let tone = 2;
  if (NEGATIVE_RX.test(lastBody)) tone = 3;
  else if (ex.commitments) tone = 1;
  else if (VAGUE_RX.test(lastBody)) tone = 2;

  const vel = item.isNote ? 2 : velocityFactor(msgs, now);   // a note is one data point; its age is in the time factor

  let score = CFG.W_TIME * time + CFG.W_ETA * etaF + CFG.W_TONE * tone + CFG.W_VEL * vel;

  // Internal-team signal: Internal team and Person only, added once
  if (cp.type !== 'Vendor') {
    if (trailingMine(msgs) >= 2 || ownerChanged(item, lastSync)) score += CFG.INTERNAL_SIGNAL;
  }
  score += deadlineModifier(cfg, now);
  score = Math.min(CFG.SCORE_CAP, round2(score));
  return { score: score, label: riskLabel(score) };
}

// Stale rows: not Done or Closed and Last Updated 14 days ago or more get +0.3, once per stale period, capped at 3.00
function applyStale(state, changed, staleSet, now) {
  for (let r = 1; r < state.data.length; r++) {
    const row = state.data[r];
    if (!String(row[COL.TASK - 1] || '').trim()) continue;
    const status = String(row[COL.STATUS - 1] || '');
    if (status === 'Done' || status === 'Closed') continue;
    const m = String(row[COL.SOURCE - 1] || '').match(/^([A-Za-z]+):(\S+)/);
    const key = m ? m[1] + ':' + m[2] : 'r' + r;
    if (changed.has(r)) { staleSet.delete(key); continue; }
    const lu = parseSheetDate(row[COL.UPDATED - 1]);
    if (!lu || daysSince(lu, now) < CFG.STALE_DAYS) { staleSet.delete(key); continue; }
    if (staleSet.has(key)) continue;
    if (row[COL.SCORE - 1] === '' || isNaN(Number(row[COL.SCORE - 1]))) continue;
    const bumped = Math.min(CFG.SCORE_CAP, round2(Number(row[COL.SCORE - 1]) + CFG.STALE_BUMP));
    row[COL.SCORE - 1] = bumped;
    row[COL.RISK - 1] = riskLabel(bumped);
    staleSet.add(key);
    changed.add(r);
    log('INFO', 'stale', 'row ' + (r + 1) + ' bumped to ' + bumped.toFixed(2));
  }
}

// -- SHEET STATE AND WRITES ----------------------------------

function loadSheetState(sheet) {
  const lastRow = Math.max(sheet.getLastRow(), 1);
  const lastCol = Math.max(sheet.getLastColumn(), BASE_COLS);
  const data = sheet.getRange(1, 1, lastRow, lastCol).getValues();
  data.forEach(r => { while (r.length < lastCol) r.push(''); });
  const byKey = {};
  let lastData = 1;
  for (let r = 1; r < data.length; r++) {
    if (String(data[r][0]).trim()) lastData = r + 1;
    const m = String(data[r][COL.SOURCE - 1] || '').match(/^([A-Za-z]+):(\S+)/);
    if (m) byKey[m[1] + ':' + m[2]] = r;
  }
  const firstCommittedCol = data[0].map(String).indexOf(FIRST_COMMITTED_HEADER) + 1; // 0 when the column is absent
  return { data: data, byKey: byKey, lastDataRow: lastData, weeklyEdits: {}, firstCommittedCol: firstCommittedCol, firstCommittedEdits: {} };
}

// Finds this week's "Update DD-Mon" column (headed with the Monday date), or plans one to the right of the last Update column
function weeklyColumn(state, now) {
  const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - ((now.getDay() + 6) % 7));
  const header = 'Update ' + fmt(monday, 'dd-MMM');
  const headers = state.data[0].map(String);
  let col = headers.indexOf(header) + 1;
  let isNew = false;
  if (col === 0) {
    let lastUpdate = WEEKLY_START_COL - 1;
    headers.forEach((h, i) => { if (i + 1 >= WEEKLY_START_COL && /^Update /.test(h)) lastUpdate = i + 1; });
    col = lastUpdate + 1;
    while (col <= headers.length && String(headers[col - 1]).trim()) col++; // never take a column that already has a header
    isNew = true;
  }
  return { col: col, header: header, isNew: isNew };
}

function setWeekly(state, rowIdx, week, text) {
  state.weeklyEdits[rowIdx] = text;
}

// First committed: set once from the row's ETA, only when the column exists, the cell is blank and the ETA is a date
function setFirstCommitted(state, rowIdx, etaValue) {
  const c = state.firstCommittedCol;
  if (!c || !parseSheetDate(etaValue)) return;
  if (rowIdx < state.data.length && String(state.data[rowIdx][c - 1] || '').trim()) return;
  state.firstCommittedEdits[rowIdx] = etaValue;
}

// Writes contiguous row blocks. Never appends: new rows go to an explicit range after the last occupied row.
function writeBlocks(sheet, state, rowIdxs) {
  const idx = Array.from(rowIdxs).sort((a, b) => a - b);
  let i = 0;
  while (i < idx.length) {
    let j = i;
    while (j + 1 < idx.length && idx[j + 1] === idx[j] + 1) j++;
    const first = idx[i], n = j - i + 1;
    sheet.getRange(first + 1, 1, n, BASE_COLS).setValues(state.data.slice(first, first + n).map(r => r.slice(0, BASE_COLS)));
    i = j + 1;
  }
}

function writeInitiative(sheet, state, week, changed, newRows) {
  if (!changed.size && !newRows.length) { log('INFO', sheet.getParent().getName(), 'nothing to write'); return; }
  if (_dryRun) { log('INFO', 'write', 'dry run: would write ' + changed.size + ' changed rows and ' + newRows.length + ' new rows'); return; }

  if (week.isNew) {
    sheet.getRange(1, week.col).setValue(week.header)
      .setBackground('#1a3a5c').setFontColor('#ffffff').setFontWeight('bold').setHorizontalAlignment('center');
    sheet.setColumnWidth(week.col, 260);
  }
  if (changed.size) writeBlocks(sheet, state, changed);

  if (newRows.length) {
    const start = state.lastDataRow + 1;
    sheet.getRange(start, 1, newRows.length, BASE_COLS).setValues(newRows.map(n => n.row));
  }

  // Weekly column: one write covering the touched rows
  const weeklyRows = Object.keys(state.weeklyEdits).map(Number);
  const cells = [];
  weeklyRows.forEach(r => cells.push({ sheetRow: r + 1, text: state.weeklyEdits[r] }));
  newRows.forEach((n, k) => cells.push({ sheetRow: state.lastDataRow + 1 + k, text: n.weekly }));
  if (cells.length) {
    cells.sort((a, b) => a.sheetRow - b.sheetRow);
    const first = cells[0].sheetRow, lastR = cells[cells.length - 1].sheetRow;
    const range = sheet.getRange(first, week.col, lastR - first + 1, 1);
    const existing = range.getValues();
    cells.forEach(c => { existing[c.sheetRow - first][0] = c.text; });
    range.setValues(existing);
  }

  // First committed: one write, filling blank cells only
  const fcRows = Object.keys(state.firstCommittedEdits).map(Number).sort((a, b) => a - b);
  if (state.firstCommittedCol && fcRows.length) {
    const first = fcRows[0], lastR = fcRows[fcRows.length - 1];
    const range = sheet.getRange(first + 1, state.firstCommittedCol, lastR - first + 1, 1);
    const existing = range.getValues();
    fcRows.forEach(r => { if (!String(existing[r - first][0] || '').trim()) existing[r - first][0] = state.firstCommittedEdits[r]; });
    range.setValues(existing);
  }
}

function buildOpenRows(rows, name, cfg) {
  const out = [];
  const typeByName = {};
  cfg.counterparts.forEach(c => { typeByName[c.name] = c.type; });
  rows.forEach(row => {
    const task = String(row[COL.TASK - 1] || '').trim();
    const status = String(row[COL.STATUS - 1] || '');
    if (!task || status === 'Done' || status === 'Closed') return;
    const src = String(row[COL.SOURCE - 1] || '').match(/\((\d{1,2} \w{3} \d{4})\)\s*$/);
    const srcDate = src ? parseSheetDate(src[1]) : null;
    const cpName = String(row[COL.COUNTERPART - 1] || '');
    out.push({
      initiative: name,
      counterpart: cpName,
      type: String(row[COL.TYPE - 1] || '').trim() || typeByName[cpName] || 'Vendor',
      task: task,
      risk: String(row[COL.RISK - 1] || 'TBD') || 'TBD',
      score: row[COL.SCORE - 1] === '' ? null : Number(row[COL.SCORE - 1]),
      eta: parseSheetDate(row[COL.ETA - 1]),
      ageDays: srcDate ? Math.max(0, Math.round(daysSince(srcDate, new Date()))) : null,
      note: String(row[COL.LATEST - 1] || '')
    });
  });
  return out;
}

// Tier 2 dedup without AI: same counterpart, open row, task wording overlaps (Jaccard 0.6 or more)
function findSemanticMatch(state, cp, task, claimedRows) {
  let best = null, bestScore = 0.6;
  for (let r = 1; r < state.data.length; r++) {
    if (claimedRows.has(r)) continue;
    const row = state.data[r];
    if (String(row[COL.COUNTERPART - 1]) !== cp.name) continue;
    const status = String(row[COL.STATUS - 1] || '');
    if (status === 'Done' || status === 'Closed') continue;
    const j = jaccard(task, row[COL.TASK - 1]);
    if (j >= bestScore) { best = r; bestScore = j; }
  }
  return best === null ? undefined : best;
}

// -- NEEDS REVIEW TAB ----------------------------------------

function ensureReviewSheet(master) {
  let sh = master.getSheetByName(REVIEW_TAB);
  if (!sh) {
    sh = master.insertSheet(REVIEW_TAB);
    sh.getRange(1, 1, 1, REVIEW_HEADERS.length).setValues([REVIEW_HEADERS])
      .setBackground('#1a3a5c').setFontColor('#ffffff').setFontWeight('bold');
    [130, 140, 140, 100, 300, 320, 420, 80].forEach((w, i) => sh.setColumnWidth(i + 1, w));
    sh.setFrozenRows(1);
  }
  return sh;
}

let _reviewKeys = null;
function loadReviewKeys() {
  if (_reviewKeys) return _reviewKeys;
  _reviewKeys = new Set();
  try {
    const sh = SpreadsheetApp.openById(MASTER_SHEET_ID).getSheetByName(REVIEW_TAB);
    if (sh && sh.getLastRow() > 1) sh.getRange(2, 5, sh.getLastRow() - 1, 1).getValues().forEach(r => _reviewKeys.add(String(r[0])));
  } catch (e) { log('WARN', 'review', 'cannot read the Needs review tab: ' + e.message); }
  return _reviewKeys;
}

function flushReviewRows(ctx) {
  if (!ctx.reviewRows.length) return;
  if (_dryRun) { log('INFO', 'review', 'dry run: would add ' + ctx.reviewRows.length + ' rows to the Needs review tab'); return; }
  const sh = ensureReviewSheet(SpreadsheetApp.openById(MASTER_SHEET_ID));
  const start = Math.max(sh.getLastRow(), 1) + 1;
  sh.getRange(start, 1, ctx.reviewRows.length, REVIEW_HEADERS.length).setValues(ctx.reviewRows);
  log('INFO', 'review', 'added ' + ctx.reviewRows.length + ' rows to the Needs review tab');
}

// -- MASTER DASHBOARD ----------------------------------------

// One pass: one open, one read, rows matched by Sheet ID (never by display name)
function updateAllMasterSheetEntries(initiatives, results, timestamp) {
  if (_dryRun) { log('INFO', 'master', 'dry run: master dashboard not updated'); return; }
  try {
    const master = SpreadsheetApp.openById(MASTER_SHEET_ID);
    const sheet = master.getSheetByName('Initiatives') || master.getSheets()[0];
    const data = sheet.getDataRange().getValues();
    const headers = data[0].map(String);
    const sheetIdCol = headers.indexOf('Sheet ID') + 1;
    if (sheetIdCol === 0) { log('WARN', 'master', '"Sheet ID" column not found, master update skipped'); return; }

    const ensureCol = label => {
      let col = headers.indexOf(label) + 1;
      if (col === 0) {
        col = headers.length + 1;
        sheet.getRange(1, col).setValue(label).setBackground('#1a3a5c').setFontColor('#ffffff').setFontWeight('bold');
        sheet.setColumnWidth(col, 120);
        headers.push(label);
      }
      return col;
    };
    const syncCol = ensureCol('Last Sync (Script)');
    const newCol = ensureCol('New (Last Run)');
    const updCol = ensureCol('Updated (Last Run)');
    const highCol = headers.indexOf('Open HIGH') + 1;
    const medCol = headers.indexOf('Open MEDIUM') + 1;
    const lowCol = headers.indexOf('Open LOW') + 1;
    const cpCol = (headers.indexOf('Counterparts') + 1) || (headers.indexOf('Vendors') + 1);

    const bySheetId = {};
    Object.keys(initiatives).forEach(n => { bySheetId[initiatives[n].sheetId] = { name: n, cfg: initiatives[n], res: results[n] }; });
    const found = new Set();

    for (let i = 1; i < data.length; i++) {
      const hit = bySheetId[String(data[i][sheetIdCol - 1])];
      if (!hit || !hit.res || hit.res.error) continue;
      found.add(String(data[i][sheetIdCol - 1]));
      const row = data[i].slice();
      const width = Math.max(headers.length, row.length);
      while (row.length < width) row.push('');
      const rc = hit.res.riskCounts;
      row[syncCol - 1] = timestamp;
      row[newCol - 1] = hit.res.newCount;
      row[updCol - 1] = hit.res.updatedCount;
      if (highCol) row[highCol - 1] = rc.high;
      if (medCol) row[medCol - 1] = rc.medium;
      if (lowCol) row[lowCol - 1] = rc.low;
      sheet.getRange(i + 1, 1, 1, width).setValues([row]);
    }

    Object.keys(bySheetId).forEach(sid => {
      const hit = bySheetId[sid];
      if (found.has(sid) || !hit.res || hit.res.error) return;
      const row = new Array(Math.max(headers.length, 12)).fill('');
      const set = (label, v) => { const c = headers.indexOf(label); if (c >= 0) row[c] = v; };
      set('Initiative', hit.name);
      set('Tracker Link', 'https://docs.google.com/spreadsheets/d/' + sid);
      if (cpCol) row[cpCol - 1] = hit.cfg.counterparts.map(c => c.name).join(', ');
      set('Open HIGH', hit.res.riskCounts.high);
      set('Open MEDIUM', hit.res.riskCounts.medium);
      set('Open LOW', hit.res.riskCounts.low);
      set('Sheet ID', sid);
      set('Last Sync (Script)', timestamp);
      set('New (Last Run)', hit.res.newCount);
      set('Updated (Last Run)', hit.res.updatedCount);
      sheet.getRange(sheet.getLastRow() + 1, 1, 1, row.length).setValues([row]);
      log('INFO', 'master', 'created a row for ' + hit.name);
    });
  } catch (e) {
    log('ERROR', 'master', 'update failed: ' + e.message);
  }
}

// -- NEW COUNTERPART DETECTION -------------------------------

// Reads sender and subject metadata only. Meeting note names are left to the interactive skill.
function detectNewCounterparts(initiatives, lookbackDays) {
  const trackedDomains = [], trackedAddresses = [], trackedSpaces = [];
  Object.keys(initiatives).forEach(n => initiatives[n].counterparts.forEach(cp => {
    cp.domains.forEach(d => trackedDomains.push(d));
    cp.addresses.forEach(a => trackedAddresses.push(a));
    cp.spaceIds.forEach(s => trackedSpaces.push(s));
  }));
  const found = {};
  try {
    const after = Utilities.formatDate(new Date(Date.now() - lookbackDays * 86400000), 'GMT', 'yyyy/MM/dd');
    GmailApp.search('after:' + after + ' -in:chats', 0, 100).forEach(thread => {
      const msgs = thread.getMessages();
      const first = msgs[0];
      const email = extractEmail(first.getFrom());
      const domain = domainOf(email);
      const local = email.split('@')[0] || '';
      if (!domain || isMineEmail(email) || isRelay(domain) || NOISE_SENDER_RX.test(local)) return;
      if (trackedAddresses.indexOf(email) >= 0 || trackedDomains.some(d => domainMatches(domain, d))) return;
      const internal = domainMatches(domain, USER_DOMAIN.toLowerCase());
      const key = internal ? email : domain;
      const rec = found[key] = found[key] || { name: internal ? extractName(first.getFrom()) : domain, type: internal ? 'Person' : 'Vendor', count: 0, lastSubject: '', lastDate: null };
      rec.count++;
      const d = thread.getLastMessageDate();
      if (!rec.lastDate || d > rec.lastDate) { rec.lastDate = d; rec.lastSubject = thread.getFirstMessageSubject(); }
    });
  } catch (e) { log('WARN', 'new counterparts', 'email scan failed: ' + e.message); }

  let list = Object.keys(found).map(k => found[k]).filter(r => r.type === 'Vendor' || r.count >= 2);

  if (chatAvailable()) {
    try {
      const resp = Chat.Spaces.list({ pageSize: 50 });
      (resp.spaces || []).forEach(sp => {
        if (trackedSpaces.indexOf(sp.name) >= 0) return;
        if (sp.spaceType === 'DIRECT_MESSAGE' || sp.spaceType === 'GROUP_CHAT' || !sp.displayName) return;
        list.push({ name: sp.displayName + ' (' + sp.name + ')', type: 'Internal team', count: 0, lastSubject: 'chat space not tracked', lastDate: null });
      });
    } catch (e) { disableChat('space list: ' + e.message); }
  }
  list.sort((a, b) => b.count - a.count);
  return list.slice(0, CFG.MAX_SUGGESTIONS);
}

// -- DAILY SUMMARY EMAIL -------------------------------------

const TYPE_ORDER = ['Vendor', 'Internal team', 'Person'];
const RISK_ORDER = ['HIGH', 'MEDIUM', 'LOW', 'TBD'];
const RISK_COLOUR = { HIGH: '#cc0000', MEDIUM: '#ca8a04', LOW: '#274e13', TBD: '#888888' };

function escapeHtml(s) {
  return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function sendDailySummary(run) {
  const now = new Date();
  const initiatives = run.initiatives;
  const openAll = [];
  Object.keys(run.results).forEach(n => run.results[n].openRows.forEach(o => openAll.push(o)));

  // Deadline alerts
  const alerts = [];
  Object.keys(initiatives).forEach(n => {
    const cfg = initiatives[n];
    if (!cfg.initiativeDeadline) return;
    const dl = parseSheetDate(cfg.initiativeDeadline);
    if (!dl) return;
    const days = dayDiff(dl, now);
    if (days > CFG.DEADLINE_ALERT_DAYS) return;
    const rows = run.results[n].openRows;
    const high = rows.filter(o => o.risk === 'HIGH').length;
    const when = days < 0 ? 'deadline passed ' + (-days) + ' days ago (' + fmt(dl, 'dd MMM') + ')' : 'deadline in ' + days + ' days (' + fmt(dl, 'dd MMM') + ')';
    alerts.push(n + ': ' + when + ', ' + rows.length + ' open items, ' + high + ' HIGH');
  });

  // New counterparts (morning run only, announced once each)
  let suggestions = [];
  if (run.ctx.isMorning) {
    const maxDays = Math.max.apply(null, Object.keys(initiatives).map(n => initiatives[n].lookbackDays));
    const props = PropertiesService.getScriptProperties();
    const seen = new Set(JSON.parse(props.getProperty('suggested_counterparts') || '[]'));
    const detected = detectNewCounterparts(initiatives, maxDays);
    suggestions = detected.filter(s => !seen.has(s.name));
    if (!_dryRun) {
      detected.forEach(s => seen.add(s.name));
      props.setProperty('suggested_counterparts', JSON.stringify(Array.from(seen).slice(-100)));
    }
  }

  const reviewTotal = Object.keys(run.results).reduce((a, n) => a + run.results[n].reviewCount, 0);
  const errors = Object.keys(run.results).filter(n => run.results[n].error).map(n => n + ': ' + run.results[n].error);

  const subject = 'Progress Tracker ' + fmt(now, 'yyyy-MM-dd') + ' | ' + openAll.length + ' open items';
  const html = buildSummaryHtml(now, openAll, Object.keys(initiatives).length, alerts, suggestions, reviewTotal, errors);
  const text = buildSummaryText(now, openAll, Object.keys(initiatives).length, alerts, suggestions, reviewTotal, errors);

  if (_dryRun) { log('INFO', 'email', 'dry run: would send "' + subject + '" to the summary address\n' + text); return; }
  MailApp.sendEmail({ to: SUMMARY_EMAIL, subject: subject, body: text, htmlBody: html });
  log('INFO', 'email', 'summary sent: ' + subject);
}

function groupByTypeAndRisk(openAll) {
  const g = {};
  TYPE_ORDER.forEach(t => { g[t] = {}; RISK_ORDER.forEach(r => { g[t][r] = []; }); });
  openAll.forEach(o => {
    const t = g[o.type] ? o.type : 'Vendor';
    const r = g[t][o.risk] ? o.risk : 'TBD';
    g[t][r].push(o);
  });
  Object.keys(g).forEach(t => RISK_ORDER.forEach(r => g[t][r].sort((a, b) => (b.score || 0) - (a.score || 0))));
  return g;
}

function itemDetail(o) {
  const bits = [];
  if (o.ageDays !== null) bits.push('Open ' + o.ageDays + ' days');
  bits.push(o.eta ? (dayDiff(o.eta, new Date()) < 0 ? 'ETA passed ' + fmt(o.eta, 'dd MMM') : 'ETA ' + fmt(o.eta, 'dd MMM')) : 'no ETA');
  if (o.note) bits.push(truncate(o.note, 110));
  return bits.join(' | ');
}

function buildSummaryText(now, openAll, initCount, alerts, suggestions, reviewTotal, errors) {
  const g = groupByTypeAndRisk(openAll);
  const L = [];
  L.push('Progress Tracker: ' + fmt(now, 'dd MMMM yyyy'));
  L.push(openAll.length + ' open items across ' + initCount + ' initiatives', '');
  if (alerts.length) { L.push('DEADLINE ALERTS'); alerts.forEach(a => L.push(a)); L.push(''); }
  TYPE_ORDER.forEach(t => {
    const n = RISK_ORDER.reduce((a, r) => a + g[t][r].length, 0);
    if (!n) return;
    L.push(t.toUpperCase() + ' (' + n + ' items)');
    RISK_ORDER.forEach(r => {
      if (!g[t][r].length) return;
      L.push(r);
      g[t][r].forEach(o => { L.push('- ' + o.initiative + ' / ' + o.counterpart + ': ' + o.task); L.push('  ' + itemDetail(o)); });
    });
    L.push('');
  });
  if (suggestions.length) {
    L.push('NEW COUNTERPARTS DETECTED');
    suggestions.forEach(s => L.push('- ' + s.name + ' (' + s.type + '): ' + (s.count ? s.count + ' threads, last: "' + s.lastSubject + '"' : s.lastSubject)));
    L.push('Add them in the _Counterparts tab, or ask the interactive skill to set them up.', '');
  }
  if (reviewTotal) L.push('NEEDS REVIEW: ' + reviewTotal + ' new items could not be parsed by the rules. See the "' + REVIEW_TAB + '" tab.', '');
  if (errors.length) { L.push('ERRORS'); errors.forEach(e => L.push('- ' + e)); }
  return L.join('\n');
}

function buildSummaryHtml(now, openAll, initCount, alerts, suggestions, reviewTotal, errors) {
  const g = groupByTypeAndRisk(openAll);
  let h = '<div style="font-family:Arial,sans-serif;font-size:14px;color:#222;max-width:760px">';
  h += '<h2 style="margin:0 0 4px">Progress Tracker: ' + escapeHtml(fmt(now, 'dd MMMM yyyy')) + '</h2>';
  h += '<p style="margin:0 0 14px">' + openAll.length + ' open items across ' + initCount + ' initiatives</p>';
  if (alerts.length) {
    h += '<h3 style="margin:14px 0 4px">DEADLINE ALERTS</h3>';
    alerts.forEach(a => { h += '<p style="margin:2px 0">' + escapeHtml(a) + '</p>'; });
  }
  TYPE_ORDER.forEach(t => {
    const n = RISK_ORDER.reduce((a, r) => a + g[t][r].length, 0);
    if (!n) return;
    h += '<h3 style="margin:16px 0 4px;border-bottom:1px solid #ddd">' + escapeHtml(t.toUpperCase()) + ' (' + n + ' items)</h3>';
    RISK_ORDER.forEach(r => {
      if (!g[t][r].length) return;
      h += '<p style="margin:8px 0 2px;font-weight:bold;color:' + RISK_COLOUR[r] + '">' + r + '</p><ul style="margin:0;padding-left:18px">';
      g[t][r].forEach(o => {
        h += '<li style="margin-bottom:4px">' + escapeHtml(o.initiative + ' / ' + o.counterpart + ': ' + o.task) +
             '<br><span style="color:#555;font-size:12px">' + escapeHtml(itemDetail(o)) + '</span></li>';
      });
      h += '</ul>';
    });
  });
  if (suggestions.length) {
    h += '<h3 style="margin:16px 0 4px">NEW COUNTERPARTS DETECTED</h3><ul style="margin:0;padding-left:18px">';
    suggestions.forEach(s => {
      h += '<li>' + escapeHtml(s.name + ' (' + s.type + '): ' + (s.count ? s.count + ' threads, last: "' + s.lastSubject + '"' : s.lastSubject)) + '</li>';
    });
    h += '</ul><p style="color:#555;font-size:12px">Add them in the _Counterparts tab, or ask the interactive skill to set them up.</p>';
  }
  if (reviewTotal) h += '<p style="margin-top:14px"><b>NEEDS REVIEW:</b> ' + reviewTotal + ' new items could not be parsed by the rules. See the "' + escapeHtml(REVIEW_TAB) + '" tab.</p>';
  if (errors.length) {
    h += '<h3 style="margin:14px 0 4px;color:#cc0000">ERRORS</h3><ul>';
    errors.forEach(e => { h += '<li>' + escapeHtml(e) + '</li>'; });
    h += '</ul>';
  }
  return h + '</div>';
}

// -- FORMATTING (on demand, never inside a sync) -------------

function formatAllSheets() {
  const inits = getInitiatives();
  Object.keys(inits).forEach(name => {
    const cfg = inits[name];
    const sheet = SpreadsheetApp.openById(cfg.sheetId).getSheetByName(cfg.sheetTab);
    if (!sheet) { log('WARN', name, 'tab "' + cfg.sheetTab + '" not found'); return; }
    formatSheet(sheet, cfg);
    log('INFO', name, 'formatted');
  });
}

function formatSheet(sheet, cfg) {
  const lastRow = Math.max(sheet.getLastRow(), 2);
  sheet.getRange(1, 1, 1, BASE_COLS).setValues([HEADERS]);
  sheet.getRange(1, 1, 1, BASE_COLS)
    .setBackground('#1a3a5c').setFontColor('#ffffff').setFontWeight('bold').setFontSize(11)
    .setVerticalAlignment('middle').setHorizontalAlignment('center').setWrap(true);
  sheet.setRowHeight(1, 42);
  sheet.setFrozenRows(1);
  sheet.setFrozenColumns(1);
  [280, 120, 110, 100, 110, 300, 200, 65, 80, 130, 160, 120, 140, 110, 130].forEach((w, i) => sheet.setColumnWidth(i + 1, w));

  sheet.getRange(2, 1, lastRow - 1, BASE_COLS).setFontSize(10).setVerticalAlignment('top').setWrap(true);
  sheet.getRange(2, COL.SCORE, lastRow - 1, 1).setNumberFormat('0.00').setHorizontalAlignment('right');
  sheet.getRange(2, COL.CONTRACT, lastRow - 1, 1).setNumberFormat('dd MMM yyyy').setHorizontalAlignment('right');
  sheet.getRange(1, 1, lastRow, BASE_COLS).setBorder(true, true, true, true, true, true, '#d0d0d0', SpreadsheetApp.BorderStyle.SOLID);
  setupDropdownsAndFormatting(sheet, cfg, lastRow);
}

function setupDropdownsAndFormatting(sheet, cfg, lastRow) {
  lastRow = Math.max(lastRow || sheet.getLastRow(), 2);
  const n = lastRow - 1;
  const riskRange = sheet.getRange(2, COL.RISK, n, 1);
  const statusRange = sheet.getRange(2, COL.STATUS, n, 1);
  const actionRange = sheet.getRange(2, COL.ACTION, n, 1);
  const typeRange = sheet.getRange(2, COL.TYPE, n, 1);

  riskRange.setDataValidation(SpreadsheetApp.newDataValidation()
    .requireValueInList(['HIGH', 'MEDIUM', 'LOW', 'TBD'], true).setAllowInvalid(false).build());
  statusRange.setDataValidation(SpreadsheetApp.newDataValidation()
    .requireValueInList(STATUSES, true).setAllowInvalid(true).build());
  typeRange.setDataValidation(SpreadsheetApp.newDataValidation()
    .requireValueInList(TYPES, true).setAllowInvalid(true).build());
  actionRange.setDataValidation(SpreadsheetApp.newDataValidation()
    .requireValueInList([INTERNAL_TEAM_NAME].concat(cfg.counterparts.map(c => c.name)).concat(['Unknown']), true)
    .setAllowInvalid(true).build());

  const rule = (text, colour, bold, range) => {
    const b = SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo(text).setFontColor(colour).setRanges([range]);
    return (bold ? b.setBold(true) : b).build();
  };
  sheet.setConditionalFormatRules([
    rule('HIGH', '#cc0000', true, riskRange),
    rule('MEDIUM', '#ca8a04', true, riskRange),
    rule('LOW', '#274e13', true, riskRange),
    rule('TBD', '#888888', false, riskRange),
    rule('Open', '#b45309', true, statusRange),
    rule('To be Picked', '#555555', false, statusRange),
    rule('Solutionizing', '#555555', false, statusRange),
    rule('In Progress', '#ca8a04', false, statusRange),
    rule('In Review', '#6d28d9', true, statusRange),
    rule('Done', '#274e13', true, statusRange),
    rule('Closed', '#274e13', true, statusRange),
    rule(INTERNAL_TEAM_NAME, '#b45309', true, actionRange)
  ]);
}
