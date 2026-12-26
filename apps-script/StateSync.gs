/* ============================================================================
 * study-pad 상태 동기화 (기기 간 localStorage 상태)  — 2026-12-25 준비본
 * ----------------------------------------------------------------------------
 * · 문제·제출 스프레드시트에 새 탭 '상태동기화' 를 만든다.
 *     A열 키 | B열 값(localStorage 문자열 그대로) | C열 갱신시각(ISO, UTC) | D열 기기
 * · GET   …/exec?api=getState              → 이 탭의 허용된 모든 행
 *           ...?api=getState&keys=a,b,c     → 지정 키만
 *           ...?api=getState&prefix=sp-     → 접두어로 거르기
 *           ...?api=getState&since=<ISO>    → 그 시각보다 새 행만
 * · POST  본문 JSON (Content-Type: text/plain) — 기존 제출 POST 와 같이 씀
 *     { action:'saveState', device:'ipad-xxxx',
 *       items:[ { key:'vocab-w2-sat', value:'{...}', updatedAt:'2026-12-25T...Z' }, ... ] }
 *     · value 는 localStorage 에 저장된 문자열 그대로(객체 JSON 포함). null 이면 삭제.
 *     · 한 요청에 최대 40개.
 * · 규칙: 키별 '갱신시각이 더 새로운 쪽이 이긴다'(last-write-wins).
 *     · 단, 학습 진행 요약 키(vocab-w1-*, vocab-w2-*, nevoca-####)는 진행량이 줄지 않게,
 *       역사 완료 표시(his-w1-sun)는 한 번 켜진 표시가 꺼지지 않게 합친다.
 *     · 값 하나가 45,000자를 넘으면(시트 셀 50,000자 한도) 저장하지 않고 too-big 로 돌려준다.
 *       필기(strokes/ink)는 클라이언트(spSync.js)가 점 하나짜리 자리표시로 줄여 보내고
 *       실제 필기는 기기에만 남긴다. 손글씨 사진은 기존 Drive(-진행임시) 그대로.
 *
 * 연결 방법 (Code.gs / 기존 배포·함수는 건드리지 않음):
 *   1) 이 파일을 Apps Script 프로젝트(공부관리 자동저장)에 새 파일로 추가.
 *   2) Code.gs 의 doGet(e) 맨 앞에 아래 한 줄을 넣는다.
 *        if (e && e.parameter && e.parameter.api === 'getState') return spSyncGet_(e);
 *   3) Code.gs 의 doPost(e) 맨 앞에 아래 두 줄을 넣는다.
 *        var spSyncPostRes = spSyncPost_(e); if (spSyncPostRes) return spSyncPostRes;
 *   4) 저장 → 배포 관리 → 수정 → 새 버전 → 배포.
 * ========================================================================== */

var SP_SYNC_TAB = '상태동기화';
var SP_SYNC_HEADER = ['키', '값(JSON)', '갱신시각', '기기'];
var SP_SYNC_MAX = 45000;   // 한 셀에 넣는 최대 글자 수 (시트 한도 50,000)
var SP_SYNC_MAX_ITEMS = 40;

// 동기화를 허용하는 키 (spSync.js 의 ALLOW 와 반드시 같아야 한다)
var SP_SYNC_KEY_RES = [
  /^sp-pass-moves-v1$/,
  /^sp-paper-submit-v1$/,   // 📸 종이 풀이 통합 제출 최근 목록 (2026-12-26)
  /^sp-photo-sent$/,
  /^sp-math-hw-[A-Za-z0-9_-]{1,40}-sent$/,
  /^home-open$/,
  /^penSize$/,
  /^padTools$/,
  /^vocab-hide$/,
  /^vocab-hidepos$/,
  /^verbs-hide$/,
  /^vocab-w1-(sat|sun)$/,
  /^vocab-w2-(fri|sat|sun)$/,
  /^nevoca(-[0-9]{4})?$/,
  /^verbs-v1$/,
  /^vocab-w1v2$/,
  /^vocab-w2v1$/,
  /^kor-kice-(polar|festival)-v[0-9]+$/,
  /^kor-(ajin|k2)-(gwonri|picto)-v[0-9]+$/,
  /^kor-(ajin|k2)-tab-v1$/,
  /^kor-w1$/,
  /^kor-meokbang-v[0-9]+$/,
  /^hw-[A-Za-z0-9_-]{1,60}$/,   // 새 과제 페이지의 저장 키
  /^his-ajin-6-1-s[0-9]+$/,
  /^his-ajin-6-1-v2-test$/,
  /^his-w1-sun$/,
  /^studypad:[^:]{1,30}:v[0-9]+$/,
  /^sp-korsub-[^\/\\|]{1,40}$/,
  /^sp-hissub-[^\/\\|]{1,40}$/,
  /^sp-korauto-[^\/\\|]{1,40}$/,
  /^sp-hisauto-[^\/\\|]{1,40}$/,
  /^sp-draft\|[^|]{1,40}\|[^|]{1,40}$/,
  /^sp-tab\|[^|]{1,40}$/,
  /^sp-try\|[^|]{1,40}\|[^|]{1,40}$/
];

var SP_SYNC_PROGRESS_RE = /^(vocab-w[12]-(fri|sat|sun)|nevoca-[0-9]{4})$/;
var SP_SYNC_HIS_DASH_RE = /^his-w1-sun$/;

function spSyncOut_(obj) {
  if (typeof json_ === 'function') return json_(obj);
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function spSyncNowIso_() { return new Date().toISOString(); }

function spSyncAllowed_(key) {
  if (typeof key !== 'string' || !key || key.length > 120) return false;
  for (var i = 0; i < SP_SYNC_KEY_RES.length; i++) if (SP_SYNC_KEY_RES[i].test(key)) return true;
  return false;
}

function spSyncBook_() {
  if (typeof SHEET_ID !== 'undefined' && SHEET_ID) return SpreadsheetApp.openById(SHEET_ID);
  return SpreadsheetApp.getActiveSpreadsheet();
}

// 탭이 없으면 만들고 머리글·C열 서식(텍스트)을 맞춘다.
function spSyncSheet_(ss, create) {
  var sh = ss.getSheetByName(SP_SYNC_TAB);
  if (!sh) {
    if (!create) return null;
    sh = ss.insertSheet(SP_SYNC_TAB);
  }
  if (sh.getLastRow() < 1 || String(sh.getRange(1, 1).getValue() || '') !== SP_SYNC_HEADER[0]) {
    sh.getRange(1, 1, 1, 4).setValues([SP_SYNC_HEADER]);
    if (sh.setFrozenRows) sh.setFrozenRows(1);
  }
  // ISO 문자열이 날짜로 바뀌지 않게 C열을 텍스트 서식으로 둔다.
  if (sh.getRange) {
    try { sh.getRange('C:C').setNumberFormat('@'); } catch (e) {}
  }
  return sh;
}

function spSyncTimeText_(x) {
  if (x instanceof Date) {
    try { return x.toISOString(); } catch (e) {}
    return Utilities.formatDate(x, 'GMT', "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'");
  }
  return String(x == null ? '' : x).trim();
}

function spSyncReadRows_(sh) {
  var out = [];
  if (!sh) return out;
  var last = sh.getLastRow();
  if (last < 2) return out;
  var v = sh.getRange(2, 1, last - 1, 4).getValues();
  for (var i = 0; i < v.length; i++) {
    var key = String(v[i][0] == null ? '' : v[i][0]).trim();
    if (!key) continue;
    out.push({ row: i + 2, key: key, raw: String(v[i][1] == null ? '' : v[i][1]), t: spSyncTimeText_(v[i][2]), d: String(v[i][3] == null ? '' : v[i][3]) });
  }
  return out;
}

function spSyncStateOf_(r) {
  return { v: (r.raw === '' ? null : r.raw), t: r.t, d: r.d };
}

/* ---------- GET ?api=getState ---------- */
function spSyncGet_(e) {
  try {
    var p = (e && e.parameter) || {};
    var want = String(p.keys || '').split(',').map(function (s) { return s.trim(); }).filter(function (s) { return s; });
    var prefix = String(p.prefix || '');
    var since = p.since ? Date.parse(String(p.since)) : 0;
    var sh = spSyncSheet_(spSyncBook_(), false);
    var rows = spSyncReadRows_(sh);
    var states = {}, n = 0;
    for (var i = 0; i < rows.length; i++) {
      var r = rows[i];
      if (!spSyncAllowed_(r.key)) continue;
      if (want.length && want.indexOf(r.key) < 0) continue;
      if (prefix && r.key.indexOf(prefix) !== 0) continue;
      if (since && !(Date.parse(r.t) > since)) continue;
      states[r.key] = spSyncStateOf_(r);
      n++;
    }
    return spSyncOut_({ ok: true, data: { states: states, count: n, serverTime: spSyncNowIso_() } });
  } catch (err) {
    return spSyncOut_({ ok: false, error: String((err && err.message) || err) });
  }
}

/* ---------- POST {action:'saveState'} — 해당하지 않으면 null (Code.gs 의 기존 doPost 가 계속) ---------- */
function spSyncPost_(e) {
  try {
    var body = e && e.postData && e.postData.contents;
    if (!body) return null;
    var req;
    try { req = JSON.parse(body); } catch (err) { return null; }
    if (!req || req.action !== 'saveState') return null;
    return spSyncSave_(req);
  } catch (err) {
    return spSyncOut_({ ok: false, error: 'server' });
  }
}

function spSyncParseObj_(raw) {
  if (typeof raw !== 'string' || !raw) return null;
  try { var v = JSON.parse(raw); return (v && typeof v === 'object' && !Array.isArray(v)) ? v : null; } catch (e) { return null; }
}

// 학습 진행 요약은 줄어들지 않게 단조 병합 (값은 localStorage 문자열)
function spSyncMergeRaw_(key, oldRaw, newRaw) {
  if (newRaw === null || newRaw === '') return newRaw;
  var o = spSyncParseObj_(oldRaw), n = spSyncParseObj_(newRaw);
  if (!o || !n) return newRaw;
  if (SP_SYNC_PROGRESS_RE.test(key)) {
    var op = Number(o.passed) || 0, np = Number(n.passed) || 0;
    n.passed = Math.max(op, np);
    n.done = !!(o.done || n.done);
    if (!n.done) n.doneAt = null;
    else n.doneAt = n.doneAt || o.doneAt || null;
    if (n.total === undefined || n.total === null) n.total = o.total;
    return JSON.stringify(n);
  }
  if (SP_SYNC_HIS_DASH_RE.test(key)) {
    n.pass = !!(o.pass || n.pass);
    n.sent = !!(o.sent || n.sent);
    n.done = !!(o.done || n.done || (n.pass && n.sent));
    n.sentAt = n.sentAt || o.sentAt || null;
    var oo = Number(o.pct) || 0, nn = Number(n.pct) || 0;
    if (o.pct !== undefined || n.pct !== undefined) n.pct = Math.max(oo, nn);
    return JSON.stringify(n);
  }
  return newRaw;
}

function spSyncSave_(req) {
  var items = [];
  if (Array.isArray(req.items)) items = req.items.slice(0, SP_SYNC_MAX_ITEMS);
  else if (req.key != null) items = [{ key: req.key, value: req.value, updatedAt: req.updatedAt }];
  var device = String(req.device || '').slice(0, 60);

  var lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) return spSyncOut_({ ok: false, error: 'busy' });
  try {
    var ss = spSyncBook_();
    var sh = spSyncSheet_(ss, true);
    var rows = spSyncReadRows_(sh);
    var map = {};
    for (var i = 0; i < rows.length; i++) map[rows[i].key] = rows[i];

    var saved = [], rejected = [], states = {};
    for (var j = 0; j < items.length; j++) {
      var it = items[j] || {};
      var key = String(it.key == null ? '' : it.key);
      if (!spSyncAllowed_(key)) { rejected.push({ key: key, reason: 'not-allowed' }); continue; }
      var t = String(it.updatedAt == null ? '' : it.updatedAt);
      var tms = Date.parse(t);
      if (!tms) { rejected.push({ key: key, reason: 'invalid' }); continue; }
      var isDel = (it.value === null || it.value === undefined);
      var raw = isDel ? '' : (typeof it.value === 'string' ? it.value : JSON.stringify(it.value));
      if (raw.length > SP_SYNC_MAX) { rejected.push({ key: key, reason: 'too-big', size: raw.length }); continue; }

      var old = map[key];
      var oldMs = old ? (Date.parse(old.t) || 0) : 0;
      if (old && tms <= oldMs) {
        rejected.push({ key: key, reason: 'stale' });
        states[key] = spSyncStateOf_(old);
        continue;
      }
      var sentRaw = raw;
      if (old && !isDel) raw = spSyncMergeRaw_(key, old.raw, raw);

      var row = old ? old.row : (sh.getLastRow() + 1);
      sh.getRange(row, 1, 1, 4).setValues([[key, raw, t, device]]);
      map[key] = { row: row, key: key, raw: raw, t: t, d: device };
      saved.push(key);
      // 서버가 값을 합쳐 바꿨을 때만 돌려준다(그대로 저장했으면 보내지 않음).
      if (raw !== sentRaw) states[key] = spSyncStateOf_(map[key]);
    }

    return spSyncOut_({ ok: true, data: { saved: saved, rejected: rejected, states: states, serverTime: spSyncNowIso_() } });
  } catch (err) {
    return spSyncOut_({ ok: false, error: String((err && err.message) || err) });
  } finally {
    try { lock.releaseLock(); } catch (e) {}
  }
}

/* ---------- 제출 줄 넣기 — '-진행임시'(쓰는 중 자동 저장)는 같은 번호의 줄을 새 그림으로 바꾼다 ----------
 * Code.gs 의 submitAnswers 가 잠금 안에서 부른다. 최종 제출 줄은 늘 새 줄로 덧붙인다.
 * 바뀐 옛 임시 그림만 휴지통으로 보낸다(파일 이름에 '진행임시'가 있을 때만, 30일 동안 되살릴 수 있음). */
function liveAppend_(log, out) {
  var fresh = out.filter(function (row) { return !liveReplace_(log, row); });
  if (fresh.length) log.getRange(log.getLastRow() + 1, 1, fresh.length, 5).setValues(fresh);
}
function liveReplace_(log, row) {
  var no = String(row[2] || '');
  if (!/-진행임시$/.test(no)) return false;
  var last = log.getLastRow(), from = Math.max(2, last - 299);
  if (last < 2) return false;
  var v = log.getRange(from, 3, last - from + 1, 2).getValues();
  for (var i = v.length - 1; i >= 0; i--) {
    if (String(v[i][0]).trim() !== no) continue;
    log.getRange(from + i, 1, 1, 5).setValues([row]);
    try {
      var m = /\/d\/([\w-]+)/.exec(String(v[i][1])), f = m && DriveApp.getFileById(m[1]);
      if (f && /진행임시/.test(f.getName())) f.setTrashed(true);
    } catch (err) {}
    return true;
  }
  return false;
}
