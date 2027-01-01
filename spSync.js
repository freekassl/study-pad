/* spSync.js — study-pad 기기 간 상태 동기화 (2026-12-25 준비본, v1 · 2026-12-26 sp-paper-submit-v1 허용 · v3 첫 동기화 때 진도가 뒤로 가지 않게)
 *
 *  · 모든 페이지 맨 앞에서 <script src="spSync.js?v=9"></script> 로 불러온다.
 *  · 허용 목록(ALLOW)에 있는 localStorage 키만 가로채서
 *      - 바뀌면 0.9초 뒤 서버(같은 Apps Script 웹앱, ?api=getState / action:'saveState')로 올린다.
 *      - 20초마다(화면이 보일 때만), 그리고 화면으로 돌아올 때 서버에서 내려받는다.
 *      - 내려받아 바뀐 키가 있으면 document 에 'sp-sync' 이벤트(detail.keys)를 보낸다.
 *  · 필기가 들어 있는 키(INK)는 올릴 때 획을 '점 하나짜리 자리표시'로 줄이고(시트 50,000자 한도 보호),
 *    내려받을 때 내 기기의 진짜 필기를 합쳐 보존한다. 필기 원본은 기기에만, 사진은 Drive(-진행임시)에.
 *  · 내부 메타(localStorage):
 *      sp-sync-meta-v1    { keys: {키: {t:'ISO', d:'기기'}} }   — 키별 마지막 동기화 시각
 *      sp-sync-device-v1  기기 이름 (예: ipad-a1b2)           — 두 키 모두 동기화하지 않는다.
 *  · 테스트용: window.SP_SYNC_API 로 주소를 바꿀 수 있고, window.spSync 로 내부 함수 몇 개를 노출한다.
 */
/* ---------- 저장 공간이 차도 답이 남게 (2027-01-01, v9) ----------
 *  2027-01-01: 저장 공간이 찬 안드로이드에서 국어 답이 저장되지 않아, 새로 열자 모두 사라졌다.
 *  · localStorage 에 저장하지 못한 값은 IndexedDB(훨씬 큼)에 두고, 읽을 때는 두 곳 가운데 새것을 준다. 페이지 코드는 그대로 localStorage 를 쓰면 된다.
 *  · 예전 답 사본(sp-bak|…)은 IndexedDB 로 옮겨 자리를 비운다. 답이나 필기는 지우지 않는다.
 *  · 페이지를 열면 IndexedDB 를 읽은 뒤 'sp-sync' 이벤트로 알려 화면을 다시 채운다.
 *  · b = 넘칠 때 localStorage 에 남아 있던 값의 표시. 열었을 때 그대로면 IndexedDB 것이 새것, 달라졌으면 두 답을 합친다.
 */
(function () {
  'use strict';
  if (window.spStore) return;
  var S = Storage.prototype, get0 = S.getItem, set0 = S.setItem, del0 = S.removeItem, ls;
  try { ls = window.localStorage; } catch (e) { return; }
  var q = String((window.location && window.location.search) || ''), CHECK = /[?&]check=1(&|$)/.test(q);
  var FULLTEST = CHECK && /[?&]full=1(&|$)/.test(q); // 점검용: 저장 공간이 찬 것처럼 군다
  var DB = CHECK ? 'sp-store-check' : 'sp-store', BAK = /^sp-bak\|/, META = 'sp-sync-meta-v1';
  var OV = {}, base = {}, boot = {}, busy = {}, again = {}, db = null, mode = 'wait', used = false, warned = false, waiting = [];
  function own(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
  function hash(x) { if (x === null || x === undefined) return ''; var h = 5381; for (var i = 0; i < x.length; i++) h = ((h << 5) + h + x.charCodeAt(i)) | 0; return x.length + ':' + h; }
  function lsGet(k) { try { return get0.call(ls, k); } catch (e) { return null; } }
  function lsSet(k, v) { // 저장되면 null, 안 되면 오류
    try { if (FULLTEST && v.length > 30) throw new Error('full'); set0.call(ls, k, v); } catch (e) { return e || new Error('full'); }
    return lsGet(k) === v ? null : new Error('full');
  }
  function parse(s) { try { return JSON.parse(s); } catch (e) { return undefined; } }
  function empty(v) { return v === null || v === undefined || v === '' || (Array.isArray(v) && !v.length); }
  function union(a, b) { // a 가 먼저, 빈 자리만 b 로
    if (empty(a) && !empty(b)) return b;
    if (a && b && typeof a === 'object' && typeof b === 'object' && !Array.isArray(a) && !Array.isArray(b)) {
      var o = {}, k; for (k in a) if (own(a, k)) o[k] = own(b, k) ? union(a[k], b[k]) : a[k];
      for (k in b) if (own(b, k) && !own(a, k)) o[k] = b[k];
      return o;
    }
    return a;
  }
  function both(a, b) { var x = parse(a), y = parse(b); return x && y && typeof x === 'object' && typeof y === 'object' ? JSON.stringify(union(x, y)) : a; }

  function warn() {
    if (warned) return; warned = true;
    setTimeout(function () { try { window.alert('이 기기에 저장 공간이 모자라 답을 저장하지 못했어요. 이 화면을 닫지 말고 지금 제출하기를 눌러 주세요.'); } catch (e) {} }, 0);
  }
  var chan = null; try { chan = new BroadcastChannel(DB); } catch (e) {} // 같은 기기에서 함께 열린 다른 화면이 옛 값을 쥐고 있지 않게
  if (chan) chan.onmessage = function (e) { var m = e.data || {}; if (typeof m.k !== 'string' || mode !== 'on') return; if (typeof m.v === 'string') { OV[m.k] = m.v; base[m.k] = m.b; } else delete OV[m.k]; };
  function write(k) { // OV 의 지금 값을 IndexedDB 에 맞춘다 (없으면 지운다)
    if (mode !== 'on') return;
    if (chan) try { chan.postMessage(own(OV, k) ? { k: k, v: OV[k], b: base[k] || '' } : { k: k }); } catch (e) {}
    if (busy[k]) { again[k] = 1; return; }
    busy[k] = 1;
    var gone = !own(OV, k), val = OV[k], ok = false;
    function end() {
      if (!busy[k]) return;
      delete busy[k];
      if (!ok && !gone && !BAK.test(k)) warn();
      if (ok && !gone && BAK.test(k) && lsGet(k) !== null) { try { del0.call(ls, k); } catch (e) {} settle(); } // 옮겼으니 자리를 비우고, 넘친 답을 제자리에 다시 넣어 본다
      if (again[k]) { delete again[k]; write(k); }
    }
    try {
      var tx = db.transaction('v', 'readwrite'), st = tx.objectStore('v');
      if (gone) st.delete(k); else st.put({ v: val, b: base[k] || '', w: Date.now() }, k);
      tx.oncomplete = function () { ok = true; end(); };
      tx.onerror = tx.onabort = end;
    } catch (e) { end(); }
  }
  function over(k, v) { OV[k] = v; base[k] = hash(lsGet(k)); write(k); }
  function settle() { // 자리가 나면 localStorage 로 돌려놓는다
    Object.keys(OV).forEach(function (k) { if (!BAK.test(k) && !lsSet(k, OV[k])) { delete OV[k]; write(k); } });
  }

  S.getItem = function (k) { k = String(k); return this === ls && own(OV, k) ? OV[k] : get0.call(this, k); };
  S.setItem = function (k, v) {
    if (this !== ls) return set0.call(this, k, v);
    k = String(k); v = String(v);
    if (mode === 'wait' && !own(boot, k)) boot[k] = lsGet(k);
    if (BAK.test(k) && mode !== 'off') { over(k, v); return; }
    var err = lsSet(k, v);
    if (!err) { if (own(OV, k)) { delete OV[k]; write(k); } return; }
    if (mode === 'off') { if (/^(hw-|his-|kor-|studypad:|vocab-w|verbs-v|nevoca$|sp-draft)/.test(k)) warn(); throw err; }
    over(k, v);
  };
  S.removeItem = function (k) {
    if (this !== ls) return del0.call(this, k);
    k = String(k);
    if (mode === 'wait' && !own(boot, k)) boot[k] = lsGet(k);
    var had = own(OV, k); delete OV[k]; del0.call(ls, k);
    if (had || mode === 'wait') write(k);
  };
  ['pointerdown', 'keydown', 'touchstart'].forEach(function (n) { window.addEventListener(n, function () { used = true; }, { capture: true, passive: true }); });

  function rowsOf(done, fail) {
    try {
      var rows = {}, c = db.transaction('v', 'readonly').objectStore('v').openCursor();
      c.onerror = fail;
      c.onsuccess = function () { var x = c.result; if (x) { rows[x.key] = x.value; x.continue(); } else done(rows); };
    } catch (e) { fail(); }
  }
  // 가려졌다가 다시 보이면, 그 사이 다른 화면에서 쓴 것을 먼저 읽어 온다 (옛 값으로 덮지 않게)
  function hide() { if (mode === 'on' && !waiting) waiting = []; }
  function show() {
    if (mode !== 'on' || !waiting) return;
    rowsOf(function (rows) {
      var told = [], all = {}; Object.keys(rows).concat(Object.keys(OV)).forEach(function (k) { all[k] = 1; });
      Object.keys(all).forEach(function (k) {
        if (busy[k] || again[k]) return;
        var was = own(OV, k) ? OV[k] : lsGet(k), x = rows[k];
        if (x && typeof x.v === 'string') { OV[k] = x.v; base[k] = x.b; } else delete OV[k];
        if (!BAK.test(k) && k !== META && (own(OV, k) ? OV[k] : lsGet(k)) !== was) told.push(k);
      });
      go(); tell(told);
    }, go);
  }
  function tell(keys) { if (keys.length) try { document.dispatchEvent(new CustomEvent('sp-sync', { detail: { keys: keys } })); } catch (e) {} }
  function go() { var w = waiting; waiting = null; if (w) w.forEach(function (f) { try { f(); } catch (e) {} }); }
  function off() {
    if (mode !== 'wait') return;
    mode = 'off';
    if (Object.keys(OV).some(function (k) { return !BAK.test(k); })) warn();
    go();
  }
  function start(rows) {
    mode = 'on';
    var told = [];
    Object.keys(rows).forEach(function (k) {
      var r = rows[k]; if (!r || typeof r.v !== 'string') return;
      if (BAK.test(k)) { if (!own(OV, k)) OV[k] = r.v; else write(k); return; }
      var wrote = own(boot, k), cur = own(OV, k) ? OV[k] : lsGet(k), fin;
      if (hash(wrote ? boot[k] : cur) === (r.b || '')) fin = !wrote || !used || k === META ? r.v : cur === null ? null : both(cur, r.v);
      else fin = cur === null ? r.v : k === META ? cur : both(cur, r.v);
      if (fin === null) { delete OV[k]; write(k); return; } // 연 뒤에 지운 것
      if (lsSet(k, fin)) over(k, fin); else { delete OV[k]; write(k); }
      if (fin !== cur) told.push(k);
    });
    Object.keys(OV).forEach(function (k) { if (!own(rows, k)) { if (BAK.test(k) || lsSet(k, OV[k])) over(k, OV[k]); else delete OV[k]; } });
    var i, k, olds = []; try { for (i = 0; i < ls.length; i++) { k = ls.key(i); if (k && BAK.test(k)) olds.push(k); } } catch (e) {}
    olds.forEach(function (b) { var v = lsGet(b); if (v !== null) over(b, v); });
    go();
    tell(told);
  }
  window.spStore = {
    ready: function (f) { if (waiting) waiting.push(f); else f(); },
    keys: function () { return Object.keys(OV); },
    state: function () { return { mode: mode, over: Object.keys(OV), busy: Object.keys(busy) }; }
  };
  try {
    var rq = window.indexedDB.open(DB, 1);
    rq.onupgradeneeded = function () { rq.result.createObjectStore('v'); };
    rq.onerror = rq.onblocked = off;
    rq.onsuccess = function () {
      db = rq.result; db.onversionchange = function () { db.close(); };
      rowsOf(function (rows) { if (mode === 'wait') start(rows); }, off);
    };
  } catch (e) { off(); }
  setTimeout(off, 8000);
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') hide(); else show(); });
  window.addEventListener('pageshow', function (e) { if (e.persisted) { hide(); show(); } });
  // 당겨서 새로고침이 쓰는 도중에 눌리지 않게 (대시보드는 그대로)
  try { if (!/(^|\/)(home\.html|index\.html)?$/.test(window.location.pathname)) document.documentElement.style.overscrollBehaviorY = 'contain'; } catch (e) {}
})();

(function () {
  'use strict';
  if (window.__spSyncLoaded) return;
  window.__spSyncLoaded = true;
  // 확인용 로봇 브라우저(시간대 UTC, webdriver)는 동기화에 끼지 않는다 — 시험 답이 아이들 기기로 퍼지지 않게. 일부러 시험할 때만 SP_SYNC_FORCE.
  try {
    var robot = navigator.webdriver === true || /^(Etc\/)?(UTC|GMT)$/.test(Intl.DateTimeFormat().resolvedOptions().timeZone || '');
    if (robot && window.SP_SYNC_FORCE !== true && !window.SP_SYNC_API) return;
  } catch (e) {}

  var API = (typeof window.SP_SYNC_API === 'string' && window.SP_SYNC_API) ? window.SP_SYNC_API :
    'https://script.google.com/macros/s/AKfycbyF7P3Kw9PEZ2T6ZIiDnwfsKZNc0z2Laru1H3K5RGd5ejFQWiLC7ZR1vFHxuiVNxIk4/exec';
  var META_KEY = 'sp-sync-meta-v1';
  var DEVICE_KEY = 'sp-sync-device-v1';
  var BAK = 'sp-bak|';
  var MAX_CHARS = 45000;
  var PUSH_DELAY = 900;
  var POLL_MS = 20000;
  var FOCUS_POLL_MIN = 4000;

  // 동기화 허용 키 — 상태동기화.gs 의 SP_SYNC_KEY_RES 와 반드시 같아야 한다.
  var ALLOW = [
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
    /^hw-[A-Za-z0-9_-]{1,60}$/,   // 새 과제 페이지의 저장 키는 hw- 로 시작하게 만든다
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
  // 필기(strokes/ink)가 들어 있는 상태 키 — 올릴 때 점 하나로 줄이고, 받을 때 내 필기를 지킨다.
  var INK = [
    /^vocab-w1v2$/,
    /^vocab-w2v1$/,
    /^nevoca$/,
    /^verbs-v1$/,
    /^kor-kice-(polar|festival)-v[0-9]+$/,
    /^kor-(ajin|k2)-(gwonri|picto)-v[0-9]+$/,
    /^kor-w1$/,
    /^kor-meokbang-v[0-9]+$/,
    /^hw-[A-Za-z0-9_-]{1,60}$/,
    /^his-ajin-6-1-s[0-9]+$/,
    /^his-ajin-6-1-v2-test$/
  ];

  var ls = window.localStorage;
  var origSet = Storage.prototype.setItem;
  var origRemove = Storage.prototype.removeItem;
  var origGet = Storage.prototype.getItem;
  function rawGet(k) { try { return origGet.call(ls, k); } catch (e) { return null; } }
  // 저장했으면 true. 저장 공간이 차면 오류 없이 실패할 수 있어서 다시 읽어 확인한다 (2027-01-01: 꽉 찬 기기가 예전 상태·빈 값을 올린 일)
  function rawSet(k, v) { try { origSet.call(ls, k, v); } catch (e) {} return rawGet(k) === String(v); }
  // 이 기기에 있는 모든 키 (localStorage + 넘쳐서 IndexedDB 에 둔 것)
  function allKeys() {
    var o = {}; try { for (var i = 0; i < ls.length; i++) { var k = ls.key(i); if (k) o[k] = 1; } } catch (e) {}
    if (window.spStore) window.spStore.keys().forEach(function (k) { o[k] = 1; });
    return Object.keys(o);
  }
  function rawRemove(k) { try { origRemove.call(ls, k); } catch (e) {} }

  function allowed(k) { for (var i = 0; i < ALLOW.length; i++) if (ALLOW[i].test(k)) return true; return false; }
  // 답이 들어 있는 키: 필기 키 + 역사 답(studypad:, 그림으로 저장) + 쓰던 답(sp-draft|)
  function isAnswerKey(k) { return isInkKey(k) || /^studypad:/.test(k) || /^sp-draft\|/.test(k); }
  var STEP = /^(vocab-w1v2|vocab-w2v1|nevoca|verbs-v1)$/;
  function isInkKey(k) { for (var i = 0; i < INK.length; i++) if (INK[i].test(k)) return true; return false; }

  // ---- 기기 이름 ----
  function getDevice() {
    var d = rawGet(DEVICE_KEY);
    if (d) return d;
    var ua = (navigator && navigator.userAgent) || '';
    var kind = /iPad/.test(ua) ? 'ipad' : /iPhone/.test(ua) ? 'iphone' : /Android/.test(ua) ? 'android' : /Macintosh/.test(ua) ? 'mac' : 'pc';
    d = kind + '-' + Math.random().toString(36).slice(2, 6);
    rawSet(DEVICE_KEY, d);
    return d;
  }
  var device = getDevice();

  // ---- 메타 ----
  function loadMeta() {
    try {
      var m = JSON.parse(rawGet(META_KEY) || 'null');
      if (!m || typeof m !== 'object') m = {};
      if (!m.keys || typeof m.keys !== 'object') m.keys = {};
      return m;
    } catch (e) { return { keys: {} }; }
  }
  var meta = loadMeta();
  // v7 까지의 기록은 믿지 않는다: 저장에 실패한 값도 '이 기기에서 고쳤다'고 적혀 있을 수 있다. 처음 한 번은 서버 것을 먼저 받는다(답은 이 기기 것이 먼저, 빈 자리만 채움).
  var legacy = false;
  function checkMeta() { legacy = meta.ver !== 8 && Object.keys(meta.keys).length > 0; if (legacy) meta.keys = {}; meta.ver = 8; }
  checkMeta();
  var savingMeta = false;
  function saveMeta() {
    if (savingMeta) return;
    savingMeta = true;
    try { rawSet(META_KEY, JSON.stringify({ ver: 8, keys: meta.keys })); } catch (e) {}
    savingMeta = false;
  }

  // ---- 시계 보정 (서버 시각 기준) ----
  var clockOfs = 0;
  function syncClock(serverTimeIso) {
    var ms = Date.parse(serverTimeIso);
    if (ms) clockOfs = ms - Date.now();
  }
  function nowIso() { return new Date(Date.now() + clockOfs).toISOString(); }

  // ---- 잉크 줄이기 / 합치기 ----
  function isFlatInk(a) {
    if (!Array.isArray(a) || !a.length) return false;
    for (var i = 0; i < a.length; i++) {
      var s = a[i];
      if (!s || typeof s !== 'object' || Array.isArray(s)) return false;
      if (!Array.isArray(s.p) || typeof s.p[0] !== 'number') return false;
    }
    return true;
  }
  function isPtInk(a) {
    if (!Array.isArray(a) || !a.length) return false;
    for (var i = 0; i < a.length; i++) {
      var s = a[i];
      if (!s || typeof s !== 'object' || s.kind !== 'pen' || !Array.isArray(s.pts)) return false;
    }
    return true;
  }
  function stubInk(a) {
    if (isFlatInk(a)) {
      var f = a[0], p = f.p;
      var x = Number(p[0]) || 0, y = Number(p[1]) || 0;
      return [{ e: 0, p: [x, y] }];
    }
    if (isPtInk(a)) {
      var s = a[0], o = {};
      for (var k in s) if (Object.prototype.hasOwnProperty.call(s, k)) o[k] = s[k];
      o.pts = s.pts.length ? [s.pts[0]] : [null];
      return [o];
    }
    return null;
  }
  function stripInk(x) {
    if (Array.isArray(x)) {
      var st = stubInk(x);
      if (st) return st;
      var out = [];
      for (var i = 0; i < x.length; i++) out.push(stripInk(x[i]));
      return out;
    }
    if (x && typeof x === 'object') {
      var o = {};
      for (var k in x) if (Object.prototype.hasOwnProperty.call(x, k)) o[k] = stripInk(x[k]);
      return o;
    }
    return x;
  }
  // remote(서버=줄인 잉크) 를 기준으로 하되, remote 의 잉크 자리에 local 의 진짜 잉크가 있으면 local 것을 쓴다.
  // (remote 에 그 잉크 배열 자체가 없으면 = 상대가 지운 것 → 지운다)
  // keep=true: 이 기기에서 방금(10분 안) 쓴 필기는 remote 에 아직 없어도 지우지 않는다.
  function hasInk(x) {
    if (!x || typeof x !== 'object') return false;
    if (isFlatInk(x) || isPtInk(x)) return true;
    for (var k in x) if (Object.prototype.hasOwnProperty.call(x, k) && hasInk(x[k])) return true;
    return false;
  }
  // ---- 답 키 합치기 (12/26: 서버의 빈 상태가 둘째 먹방 필기를 지울 수 있던 것을 고침) ----
  // 원칙: 이 기기에 있는 필기·고른 답·쓴 글은 서버 값 때문에 없어지거나 바뀌지 않는다. 서버에서는 내 쪽이 빈 자리만 채운다.
  function emptyVal(v) { return v === null || v === undefined || v === '' || v === false || v === 0 || (typeof v === 'object' && score(v) === 0); }
  function fillFrom(mine, other) {
    if (hasInk(mine) && (isFlatInk(mine) || isPtInk(mine))) return mine;
    if (isFlatInk(other) || isPtInk(other)) return mine === undefined ? null : mine; // 다른 기기의 필기는 점 하나뿐이라 채우지 않는다
    if (emptyVal(mine) && !(mine && other && typeof mine === 'object' && typeof other === 'object' && !Array.isArray(mine))) {
      if (mine !== undefined && emptyVal(other)) return mine;
      return dropInk(other);
    }
    if (mine && other && typeof mine === 'object' && typeof other === 'object' && !Array.isArray(mine) && !Array.isArray(other)) {
      var o = {}, k;
      for (k in mine) if (Object.prototype.hasOwnProperty.call(mine, k)) o[k] = Object.prototype.hasOwnProperty.call(other, k) ? fillFrom(mine[k], other[k]) : mine[k];
      for (k in other) if (Object.prototype.hasOwnProperty.call(other, k) && !Object.prototype.hasOwnProperty.call(mine, k)) o[k] = dropInk(other[k]);
      return o;
    }
    return mine;
  }
  function dropInk(x) {
    if (isFlatInk(x) || isPtInk(x)) return [];
    if (Array.isArray(x)) return x.map(dropInk);
    if (x && typeof x === 'object') { var o = {}; for (var k in x) if (Object.prototype.hasOwnProperty.call(x, k)) o[k] = dropInk(x[k]); return o; }
    return x;
  }
  // 내 필기 자리가 next 에 그대로 있는가
  function inkKept(mine, next) {
    if (!mine || typeof mine !== 'object') return true;
    if (isFlatInk(mine) || isPtInk(mine)) return JSON.stringify(mine) === JSON.stringify(next);
    for (var k in mine) if (Object.prototype.hasOwnProperty.call(mine, k) && !inkKept(mine[k], next && next[k])) return false;
    return true;
  }
  // a 에는 있는데 b 에서는 빈 자리가 있는가 (서버에 올릴 것이 남았는지)
  function hasMore(a, b) {
    if (emptyVal(a)) return false;
    if (emptyVal(b)) return true;
    if (typeof a !== 'object' || typeof b !== 'object' || isFlatInk(a) || isPtInk(a)) return false;
    for (var k in a) if (Object.prototype.hasOwnProperty.call(a, k) && hasMore(a[k], b[k])) return true;
    return false;
  }
  function hash(x) { if (x === null || x === undefined) return ''; var h = 5381; for (var i = 0; i < x.length; i++) h = ((h << 5) + h + x.charCodeAt(i)) | 0; return x.length + ':' + h; }
  // 사라지기 직전의 답을 이 기기에 하나 남긴다. 주소에 ?restore=1 을 붙이면 되살릴 수 있다.
  function backup(key, raw) {
    if (raw === null || raw.length > 1500000) return;
    try { origSet.call(ls, BAK + key, raw); } catch (e) { rawRemove(BAK + key); }
  }
  function inkSize(x) {
    if (!x || typeof x !== 'object') return typeof x === 'string' && /^data:image/.test(x) ? 1 : 0;
    if (isFlatInk(x) || isPtInk(x)) return x.length;
    var n = 0; for (var k in x) if (Object.prototype.hasOwnProperty.call(x, k)) n += inkSize(x[k]);
    return n;
  }
  function backupIfShrunk(key, prev, next) {
    if (prev === null || !isAnswerKey(key) || (next !== null && next.length * 2 > prev.length)) return;
    if (inkSize(parseJson(prev)) > 0) backup(key, prev);
  }
  function mergeLocalInk(local, remote, keep) {
    if (Array.isArray(local) && hasInk(local) && !hasInk(remote)) return local; // 서버의 빈 칸이 내 필기를 지우지 못한다
    if (Array.isArray(remote)) {
      if (isFlatInk(remote)) return (Array.isArray(local) && local.length && isFlatInk(local)) ? local : remote;
      if (isPtInk(remote)) return (Array.isArray(local) && local.length && isPtInk(local)) ? local : remote;
      if (!Array.isArray(local)) return remote;
      var out = [];
      for (var i = 0; i < remote.length; i++) out.push(i < local.length ? mergeLocalInk(local[i], remote[i], keep) : remote[i]);
      return out;
    }
    if (remote && typeof remote === 'object') {
      var lo = (local && typeof local === 'object' && !Array.isArray(local)) ? local : {};
      var o = {};
      for (var k in remote) if (Object.prototype.hasOwnProperty.call(remote, k)) o[k] = mergeLocalInk(lo[k], remote[k], keep);
      if (keep) for (var j in lo) if (Object.prototype.hasOwnProperty.call(lo, j) && !(j in remote) && (isFlatInk(lo[j]) || isPtInk(lo[j]))) { o[j] = lo[j]; }
      return o;
    }
    return remote;
  }

  // ---- 첫 동기화 때 어느 쪽을 믿을지: 내용이 더 많은(진행이 많은) 쪽 ----
  function score(v) {
    if (v === null || v === undefined) return 0;
    var t = typeof v;
    if (t === 'boolean' || t === 'number' || t === 'string') return v ? 1 : 0;
    if (Array.isArray(v)) {
      var s = v.length ? 1 : 0;
      for (var i = 0; i < v.length; i++) s += score(v[i]);
      return s;
    }
    if (t === 'object') {
      var n = 0;
      for (var k in v) if (Object.prototype.hasOwnProperty.call(v, k)) n += score(v[k]);
      return n;
    }
    return 0;
  }
  function parseJson(raw) { if (raw === null || raw === undefined) return null; try { return JSON.parse(raw); } catch (e) { return raw; } }

  // ---- 상태 ----
  var dirty = {};
  var bootstrapped = false;
  var pushing = false;
  var polling = false;
  var started = false; // 넘친 값을 IndexedDB 에서 읽어 온 뒤에 맞추기 시작한다
  var pushTimer = null;
  var lastPollAt = 0;
  var suppress = 0;
  var failCount = 0;
  function nextBackoff() {
    failCount = Math.min(failCount + 1, 6);
    return Math.min(60000, 5000 * Math.pow(2, failCount - 1));
  }

  // 사람이 손댄 뒤의 저장만 올린다. (페이지를 열기만 해도 저장하는 코드가 다른 기기의 답을 덮지 않게)
  var usedAt = 0;
  ['pointerdown', 'pointermove', 'keydown', 'touchstart'].forEach(function (n) {
    window.addEventListener(n, function (e) { if (n !== 'pointermove' || e.buttons || e.pressure > 0) usedAt = Date.now(); }, { capture: true, passive: true });
  });

  // meta.keys[키] = { t: 마지막으로 바뀐 시각, d: 기기, s: 서버와 같았던 때의 서버 시각, e: 이 기기에서 고친 시각(ms) }
  function onLocalWrite(key, sure, del) {
    if (!usedAt && !sure) return;
    dirty[key] = 1;
    if (!meta.keys[key]) meta.keys[key] = {};
    if (meta.keys[key].x) { delete meta.keys[key].x; if (isAnswerKey(key)) meta.keys[key].u = 1; } // u: 못 받은 서버 답이 있으니 합친 뒤에 올린다
    if (del) meta.keys[key].del = 1; else delete meta.keys[key].del; // 지우기는 removeItem 을 부른 때만 올린다
    meta.keys[key].t = nowIso();
    meta.keys[key].d = device;
    meta.keys[key].e = Date.now();
    saveMeta();
    if (bootstrapped) schedulePush(PUSH_DELAY);
  }

  var pushTimer = null, pushTimerDue = 0;
  function schedulePush(delay) {
    var due = Date.now() + delay;
    if (pushTimer) {
      if (due >= pushTimerDue) return;
      clearTimeout(pushTimer);
    }
    pushTimerDue = due;
    pushTimer = setTimeout(function () { pushTimer = null; pushTimerDue = 0; flush(); }, delay);
  }

  function dispatch(keys) {
    if (!keys || !keys.length) return;
    try { document.dispatchEvent(new CustomEvent('sp-sync', { detail: { keys: keys.slice() } })); } catch (e) {}
  }

  // 답 키: 서버 상태 st 와 이 기기의 답을 맞춘다. 화면에 다시 그릴 것이 있으면 true
  function settleAnswer(key, st, first) {
    var t = String(st.t || ''), localRaw = rawGet(key), m = meta.keys[key] || {};
    var rv = parseJson(st.v), lv = parseJson(localRaw);
    if (rv === null || rv === undefined) { if (first && score(lv) > 0 && !m.x) { dirty[key] = 1; meta.keys[key] = { t: nowIso(), d: device, s: t, e: m.e, h: hash(localRaw) }; } return false; } // 서버에서 지워졌어도 내 답은 두고 다시 올린다
    if (typeof rv !== 'object' || !lv || typeof lv !== 'object') return false;
    var mineRaw = JSON.stringify(isInkKey(key) ? stripInk(lv) : lv);
    if (mineRaw === JSON.stringify(rv)) { meta.keys[key] = { t: t, d: String(st.d || ''), s: t, e: m.e, h: hash(localRaw) }; delete dirty[key]; return false; }
    if (m.x && m.x === hash(localRaw)) m = {}; // 지난번에 서버 것을 저장하지 못했고 그 뒤로 고친 적도 없다
    var touchedHere = (Date.parse(m.t) || 0) > (Date.parse(t) || 0) || (m.h && m.h !== hash(localRaw)) || !!dirty[key];
    if (touchedHere && m.s === t) { // 서버는 그대로, 이 기기만 고쳤다 → 내 것을 올린다
      dirty[key] = 1; if (!((Date.parse(m.t) || 0) > (Date.parse(t) || 0))) { m.t = nowIso(); m.d = device; } meta.keys[key] = m;
      return false;
    }
    var next;
    if (!touchedHere && m.h && m.s && STEP.test(key)) next = mergeLocalInk(lv, rv, true); // 단어·동사 진도: 이 기기에서 안 고친 것이 확실할 때만 앞선 진도를 받는다
    if (next && score(dropInk(rv)) * 2 < score(dropInk(lv))) next = null; // 서버 것이 훨씬 비어 있으면 시각이 새것이어도 받지 않는다
    if (!next || !inkKept(lv, next)) next = fillFrom(lv, rv);
    var nextRaw = JSON.stringify(next), changed = nextRaw !== JSON.stringify(lv);
    if (changed) {
      var stored = false;
      backupIfShrunk(key, localRaw, nextRaw); suppress++; try { stored = rawSet(key, nextRaw); } finally { suppress--; }
      if (!stored) { markUnstored(key, touchedHere, hasMore(rv, isInkKey(key) ? stripInk(lv) : lv)); return false; }
    }
    else nextRaw = localRaw;
    var push = touchedHere || (first && hasMore(isInkKey(key) ? stripInk(next) : next, rv));
    meta.keys[key] = { t: push ? nowIso() : t, d: push ? device : String(st.d || ''), s: t, e: m.e, h: hash(nextRaw) };
    if (push) { dirty[key] = 1; if (bootstrapped) schedulePush(PUSH_DELAY); } else delete dirty[key];
    return changed;
  }

  // 서버 것을 이 기기에 저장하지 못했다: '맞췄다'고도 '여기서 고쳤다'고도 적지 않는다. 실제로 고친 것이 저장될 때까지 이 키는 올리지 않는다.
  // x = 저장에 실패한 때 이 기기에 남아 있던 값의 표시
  function markUnstored(key, edited, serverHasMore) {
    var m = meta.keys[key] || {};
    if (edited) { m.u = serverHasMore ? 1 : 0; if (!m.t) { m.t = nowIso(); m.d = device; } meta.keys[key] = m; dirty[key] = 1; if (!serverHasMore && bootstrapped) schedulePush(PUSH_DELAY); return; } // 이 기기에서 고친 것은 지키되, 서버에만 있는 답을 덮지는 않는다
    meta.keys[key] = { x: hash(rawGet(key)) || '-', e: m.e };
    delete dirty[key];
  }

  function adoptRemote(key, st) {
    var t = String(st && st.t || '');
    var v = st ? st.v : null;
    var remoteRaw = (v === null || v === undefined) ? null : String(v);
    var localRaw = rawGet(key);
    var finalRaw = remoteRaw;
    if (isAnswerKey(key) && localRaw !== null) return settleAnswer(key, st, !bootstrapped);
    var changed = finalRaw !== localRaw;
    if (changed) {
      suppress++;
      try {
        if (finalRaw === null) rawRemove(key); else rawSet(key, finalRaw);
      } finally { suppress--; }
      if (rawGet(key) !== finalRaw) { markUnstored(key, false); return false; }
    }
    if (t) meta.keys[key] = { t: t, d: String(st.d || ''), s: t, e: (meta.keys[key] || {}).e, h: hash(finalRaw) };
    delete dirty[key];
    return changed;
  }

  function applyStates(states) {
    var applied = [];
    var keys = Object.keys(states || {});
    for (var i = 0; i < keys.length; i++) {
      var key = keys[i];
      if (!allowed(key)) continue;
      var st = states[key];
      if (!st || !st.t) continue;
      var cur = meta.keys[key];
      if (isAnswerKey(key) && rawGet(key) !== null) {
        if (cur && cur.s === st.t) continue;                 // 서버는 그대로다
        if (Date.now() - usedAt < 15000) continue;            // 쓰는 중에는 화면을 바꾸지 않는다
        if (settleAnswer(key, st, false)) applied.push(key);
        continue;
      }
      if (!cur) {
        if (adoptRemote(key, st)) applied.push(key);
        continue;
      }
      var curMs = Date.parse(cur.t) || 0, rt = Date.parse(st.t) || 0;
      if (rt < curMs) continue;
      if ((st.v === null || st.v === undefined) && score(parseJson(rawGet(key))) > 0) { meta.keys[key] = { t: String(st.t), d: String(st.d || ''), s: String(st.t), e: cur.e, h: hash(rawGet(key)) }; delete dirty[key]; continue; } // 서버의 빈 값은 이 기기의 내용을 지우지 않는다
      if (isInkKey(key) && Date.now() - usedAt < 15000) continue; // 쓰는 중에는 화면을 바꾸지 않는다
      var localRaw = rawGet(key);
      var remoteRaw = (st.v === null || st.v === undefined) ? null : String(st.v);
      if (rt === curMs && remoteRaw === localRaw) continue;
      if (adoptRemote(key, st)) applied.push(key);
    }
    saveMeta();
    dispatch(applied);
    return applied;
  }

  function bootstrap(states) {
    var seen = {};
    var applied = [];
    var keys = Object.keys(states || {});
    for (var i = 0; i < keys.length; i++) {
      var key = keys[i];
      if (!allowed(key)) continue;
      seen[key] = 1;
      var st = states[key];
      var localRaw = rawGet(key);
      var m = meta.keys[key];
      if (localRaw === null) { if (adoptRemote(key, st)) applied.push(key); continue; }
      if (isAnswerKey(key)) { if (settleAnswer(key, st, true)) applied.push(key); continue; }
      var lv = parseJson(localRaw), rv = parseJson(st.v);
      if (JSON.stringify(lv) === JSON.stringify(rv)) { meta.keys[key] = { t: st.t, d: String(st.d || ''), s: st.t, e: m && m.e, h: hash(localRaw) }; delete dirty[key]; continue; }
      if (rv === null && score(lv) > 0) { meta.keys[key] = { t: String(st.t || ''), d: String(st.d || ''), s: String(st.t || ''), e: m && m.e, h: hash(localRaw) }; delete dirty[key]; continue; } // 서버의 빈 값은 이 기기의 내용을 지우지 않는다
      var mine;
      if (legacy) mine = false;
      else if (m && m.x) mine = m.x !== hash(localRaw);      // 지난번에 서버 것을 저장하지 못했다: 그 뒤로 정말 고쳤을 때만 내 것
      else if (m && m.s && m.t === m.s) mine = false;       // 맞춰 둔 뒤 이 기기에서는 안 고쳤다
      else if (m && m.s && m.s === st.t) mine = true;  // 서버는 그대로고 이 기기만 고쳤다
      else mine = score(lv) > score(rv);               // 처음 맞추거나 둘 다 고쳤다: 내용이 많은 쪽
      if (mine) {
        dirty[key] = 1;
        meta.keys[key] = { t: nowIso(), d: device, s: m && m.s, e: m && m.e };
      } else {
        if (adoptRemote(key, st)) applied.push(key);
      }
    }
    // 서버에 없는 내 키 — 내용이 있는 것만 올린다
    try {
      var all = allKeys();
      for (var j = 0; j < all.length; j++) {
        var k = all[j];
        if (!k || seen[k] || !allowed(k)) continue;
        var r = rawGet(k);
        if (r === null) continue;
        if (score(parseJson(r)) > 0) {
          dirty[k] = 1;
          meta.keys[k] = { t: nowIso(), d: device };
        }
      }
    } catch (e) {}
    saveMeta();
    bootstrapped = true;
    dispatch(applied);
    if (Object.keys(dirty).length) schedulePush(10);
  }

  // 가로채기가 놓친 저장도 찾는다: 마지막으로 맞춘 값과 지금 값이 다르면 이 기기에서 고친 것이다
  function scan() {
    if (!bootstrapped) return;
    for (var key in meta.keys) if (Object.prototype.hasOwnProperty.call(meta.keys, key)) {
      var m = meta.keys[key];
      if (dirty[key] || !allowed(key)) continue;
      var nowRaw = rawGet(key);
      if (nowRaw === null) continue;                       // 없는 값은 지운 것으로 보지 않는다
      if (m.x) { if (m.x !== hash(nowRaw)) onLocalWrite(key, isAnswerKey(key)); continue; }
      if (m.h && hash(nowRaw) !== m.h) onLocalWrite(key, isAnswerKey(key));
    }
    allKeys().forEach(function (k) { if (allowed(k) && !meta.keys[k]) onLocalWrite(k); });
  }

  function flush() {
    if (pushing || !bootstrapped) return;
    var keys = Object.keys(dirty);
    if (!keys.length) return;
    var items = [], sentT = {}, sentH = {};
    for (var i = 0; i < keys.length; i++) {
      var key = keys[i];
      if (meta.keys[key] && meta.keys[key].u) continue;
      var raw = rawGet(key);
      sentH[key] = hash(raw);
      var val = null;
      if (raw === null && !(meta.keys[key] && meta.keys[key].del)) { delete dirty[key]; continue; } // 저장되지 않은 값을 빈 값으로 올리지 않는다
      if (raw !== null) {
        if (isInkKey(key)) {
          var v = parseJson(raw);
          if (v && typeof v === 'object') { try { raw = JSON.stringify(stripInk(v)); } catch (e) {} }
        }
        val = raw;
        if (val.length > MAX_CHARS) { delete dirty[key]; if (meta.keys[key]) meta.keys[key].h = sentH[key]; continue; }
      }
      var t = (meta.keys[key] && meta.keys[key].t) || nowIso();
      sentT[key] = t;
      items.push({ key: key, value: val, updatedAt: t });
    }
    if (!items.length) return;
    pushing = true;
    var body = JSON.stringify({ action: 'saveState', device: device, items: items });
    fetch(API, { method: 'POST', credentials: 'omit', redirect: 'follow', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: body })
      .then(function (r) { return r.json(); })
      .then(function (res) {
        pushing = false;
        if (!res || !res.ok) { schedulePush(nextBackoff()); return; }
        failCount = 0;
        var d = res.data || {};
        if (d.serverTime) syncClock(d.serverTime);
        function clearIfUnchanged(k) {
          if (!dirty[k]) return;
          if ((meta.keys[k] && meta.keys[k].t) === sentT[k]) delete dirty[k];
        }
        (d.saved || []).forEach(function (k) { if (meta.keys[k]) { meta.keys[k].s = sentT[k]; meta.keys[k].h = sentH[k]; } clearIfUnchanged(k); });
        saveMeta();
        (d.rejected || []).forEach(function (x) { if (x && x.key) clearIfUnchanged(x.key); });
        if (d.states) applyStates(d.states);
        if (Object.keys(dirty).length) schedulePush(1500);
      })
      .catch(function () { pushing = false; schedulePush(nextBackoff()); });
  }

  function poll() { if (window.spStore) window.spStore.ready(pollNow); else pollNow(); }
  function pollNow() {
    if (polling || !started) return;
    scan();
    polling = true;
    lastPollAt = Date.now();
    fetch(API + '?api=getState&t=' + Date.now(), { credentials: 'omit', redirect: 'follow' })
      .then(function (r) { return r.json(); })
      .then(function (res) {
        polling = false;
        if (!res || !res.ok) return;
        var d = res.data || {};
        if (d.serverTime) syncClock(d.serverTime);
        if (!bootstrapped) bootstrap(d.states || {});
        else applyStates(d.states || {});
      })
      .catch(function () { polling = false; });
  }
  function pollSoon() {
    if (document.visibilityState && document.visibilityState !== 'visible') return;
    if (Date.now() - lastPollAt < FOCUS_POLL_MIN) return;
    poll();
  }

  // ---- localStorage 가로채기 ----
  Storage.prototype.setItem = function (k, v) {
    var key = String(k), val = String(v);
    var prev = null;
    try { prev = origGet.call(this, key); } catch (e) {}
    if (!suppress && this === ls && allowed(key) && prev !== val) backupIfShrunk(key, prev, val);
    origSet.call(this, key, val);
    if (suppress || this !== ls) return;
    if (!allowed(key)) return;
    if (rawGet(key) !== val) return; // 저장되지 않았다
    if (prev === val) return;
    onLocalWrite(key);
  };
  Storage.prototype.removeItem = function (k) {
    var key = String(k);
    var prev = null;
    try { prev = origGet.call(this, key); } catch (e) {}
    if (!suppress && this === ls && allowed(key)) backupIfShrunk(key, prev, null);
    origRemove.call(this, key);
    if (suppress || this !== ls) return;
    if (!allowed(key)) return;
    if (prev === null) return;
    onLocalWrite(key, false, true);
  };

  // ---- 시작 ----
  function begin() {
    var was = meta; meta = loadMeta(); checkMeta();
    Object.keys(dirty).forEach(function (k) { if (was.keys[k]) meta.keys[k] = was.keys[k]; }); // 읽는 사이에 고친 것
  // ?restore=1 : 남겨 둔 답을 되살린다
  if (window.location && /[?&]restore=1(&|$)/.test(window.location.search || '')) {
    var baks = allKeys().filter(function (k) { return k.indexOf(BAK) === 0; }).map(function (k) { return k.slice(BAK.length); });
    baks = baks.filter(function (k) { return inkSize(parseJson(rawGet(BAK + k))) > inkSize(parseJson(rawGet(k))); });
    if (baks.length && window.confirm('이 기기에 남아 있는 예전 필기 ' + baks.length + '개를 되살릴까요?')) baks.forEach(function (k) {
      var now = rawGet(k); rawSet(k, rawGet(BAK + k)); if (now !== null) rawSet(BAK + k, now);
      meta.keys[k] = { t: nowIso(), d: device, s: (meta.keys[k] || {}).s }; saveMeta();
    });
  }
    started = true;
    poll();
  }
  window.addEventListener('pageshow', function (e) { if (e.persisted) pollSoon(); });
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') pollSoon(); });
  window.addEventListener('focus', pollSoon);
  window.addEventListener('pagehide', function () { scan(); });
  setInterval(function () { if (!document.visibilityState || document.visibilityState === 'visible') poll(); }, POLL_MS);

  window.spSync = {
    poll: poll, flush: flush, device: device, allowed: allowed, isInkKey: isInkKey,
    stripInk: stripInk, mergeLocalInk: mergeLocalInk, score: score,
    _state: function () { return { bootstrapped: bootstrapped, dirty: Object.keys(dirty), meta: meta, clockOfs: clockOfs }; }
  };

  if (window.spStore) window.spStore.ready(begin); else begin();
})();
