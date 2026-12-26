/* spSync.js — study-pad 기기 간 상태 동기화 (2026-12-25 준비본, v1 · 2026-12-26 sp-paper-submit-v1 허용 · v3 첫 동기화 때 진도가 뒤로 가지 않게)
 *
 *  · 모든 페이지 맨 앞에서 <script src="spSync.js?v=1"></script> 로 불러온다.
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
  function rawSet(k, v) { try { origSet.call(ls, k, v); } catch (e) {} }
  function rawRemove(k) { try { origRemove.call(ls, k); } catch (e) {} }

  function allowed(k) { for (var i = 0; i < ALLOW.length; i++) if (ALLOW[i].test(k)) return true; return false; }
  // 답이 들어 있는 키: 필기 키 + 역사 답(studypad:, 그림으로 저장) + 쓰던 답(sp-draft|)
  function isAnswerKey(k) { return isInkKey(k) || /^studypad:/.test(k) || /^sp-draft\|/.test(k); }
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
  var savingMeta = false;
  function saveMeta() {
    if (savingMeta) return;
    savingMeta = true;
    try { rawSet(META_KEY, JSON.stringify({ keys: meta.keys })); } catch (e) {}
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
  var keptInk = false;
  function hasInk(x) {
    if (!x || typeof x !== 'object') return false;
    if (isFlatInk(x) || isPtInk(x)) return true;
    for (var k in x) if (Object.prototype.hasOwnProperty.call(x, k) && hasInk(x[k])) return true;
    return false;
  }
  // 받아들여도 이 기기의 답이 하나도 없어지지 않는가: 내 쪽의 값(필기·고른 답·쓴 글)이 모두 next 에 그대로 있어야 한다
  function lossless(mine, next) {
    if (mine === null || mine === undefined || mine === '' || mine === false || mine === 0) return true;
    if (typeof mine !== 'object') return mine === next;
    if (!next || typeof next !== 'object') return score(mine) === 0;
    for (var k in mine) if (Object.prototype.hasOwnProperty.call(mine, k) && k !== 'fs' && !lossless(mine[k], next[k])) return false;
    return true;
  }
  function mergeLocalInk(local, remote, keep) {
    if (hasInk(local) && Array.isArray(local) && !hasInk(remote)) { keptInk = true; return local; } // 서버의 빈 칸이 내 필기를 지우지 못한다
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
      if (keep) for (var j in lo) if (Object.prototype.hasOwnProperty.call(lo, j) && !(j in remote) && (isFlatInk(lo[j]) || isPtInk(lo[j]))) { o[j] = lo[j]; keptInk = true; }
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
  function onLocalWrite(key) {
    if (!usedAt) return;
    dirty[key] = 1;
    if (!meta.keys[key]) meta.keys[key] = {};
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

  function adoptRemote(key, st) {
    var t = String(st && st.t || '');
    var v = st ? st.v : null;
    var remoteRaw = (v === null || v === undefined) ? null : String(v);
    var localRaw = rawGet(key);
    var finalRaw = remoteRaw;
    if (remoteRaw !== null && isInkKey(key)) {
      var lv = parseJson(localRaw), rv = parseJson(remoteRaw);
      if (lv !== null && rv && typeof rv === 'object') {
        keptInk = false;
        finalRaw = JSON.stringify(mergeLocalInk(lv, rv, true));
      }
    }
    // 답이 든 키는 내 것이 하나라도 없어지거나 바뀌면 받지 않는다 (12/26 둘째 먹방 필기가 사라진 뒤 넣은 안전장치)
    if (isAnswerKey(key) && localRaw !== null && finalRaw !== localRaw) {
      var mineV = parseJson(localRaw), nextV = parseJson(finalRaw);
      if (finalRaw === null ? score(mineV) > 0 : !lossless(mineV, nextV)) {
        keptInk = false;
        meta.keys[key] = { t: (meta.keys[key] || {}).t || t, d: device, s: t, e: (meta.keys[key] || {}).e, k: 1 };
        return false;
      }
    }
    var changed = finalRaw !== localRaw;
    if (changed) {
      suppress++;
      try {
        if (finalRaw === null) rawRemove(key); else rawSet(key, finalRaw);
      } finally { suppress--; }
    }
    if (t) meta.keys[key] = { t: t, d: String(st.d || ''), s: t, e: (meta.keys[key] || {}).e };
    delete dirty[key];
    if (keptInk) { // 서버에 없던 내 필기를 지켰으면 다시 올려서 서버도 알게 한다
      keptInk = false;
      dirty[key] = 1; meta.keys[key].t = nowIso(); meta.keys[key].d = device;
      if (bootstrapped) schedulePush(PUSH_DELAY);
    }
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
      if (!cur) {
        if (adoptRemote(key, st)) applied.push(key);
        continue;
      }
      var curMs = Date.parse(cur.t) || 0, rt = Date.parse(st.t) || 0;
      if (rt < curMs) continue;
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
      var lv = parseJson(localRaw), rv = parseJson(st.v);
      if (isInkKey(key) && lv && typeof lv === 'object') lv = stripInk(lv); // 필기 숫자가 많다고 진도가 많은 것으로 세지 않게
      if (JSON.stringify(lv) === JSON.stringify(rv)) { meta.keys[key] = { t: st.t, d: String(st.d || ''), s: st.t, e: m && m.e }; delete dirty[key]; continue; }
      var mine;
      if (m && m.s && m.t === m.s) mine = false;       // 맞춰 둔 뒤 이 기기에서는 안 고쳤다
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
      for (var j = 0; j < ls.length; j++) {
        var k = ls.key(j);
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

  function flush() {
    if (pushing || !bootstrapped) return;
    var keys = Object.keys(dirty);
    if (!keys.length) return;
    var items = [], sentT = {};
    for (var i = 0; i < keys.length; i++) {
      var key = keys[i];
      var raw = rawGet(key);
      var val = null;
      if (raw !== null) {
        if (isInkKey(key)) {
          var v = parseJson(raw);
          if (v && typeof v === 'object') { try { raw = JSON.stringify(stripInk(v)); } catch (e) {} }
        }
        val = raw;
        if (val.length > MAX_CHARS) { delete dirty[key]; continue; }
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
        (d.saved || []).forEach(function (k) { if (meta.keys[k]) meta.keys[k].s = sentT[k]; clearIfUnchanged(k); });
        saveMeta();
        (d.rejected || []).forEach(function (x) { if (x && x.key) clearIfUnchanged(x.key); });
        if (d.states) applyStates(d.states);
        if (Object.keys(dirty).length) schedulePush(1500);
      })
      .catch(function () { pushing = false; schedulePush(nextBackoff()); });
  }

  function poll() {
    if (polling) return;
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
    origSet.call(this, key, val);
    if (suppress || this !== ls) return;
    if (!allowed(key)) return;
    if (prev === val) return;
    onLocalWrite(key);
  };
  Storage.prototype.removeItem = function (k) {
    var key = String(k);
    var prev = null;
    try { prev = origGet.call(this, key); } catch (e) {}
    origRemove.call(this, key);
    if (suppress || this !== ls) return;
    if (!allowed(key)) return;
    if (prev === null) return;
    onLocalWrite(key);
  };

  // ---- 시작 ----
  window.addEventListener('pageshow', function (e) { if (e.persisted) pollSoon(); });
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') pollSoon(); });
  window.addEventListener('focus', pollSoon);
  setInterval(function () { if (!document.visibilityState || document.visibilityState === 'visible') poll(); }, POLL_MS);

  window.spSync = {
    poll: poll, flush: flush, device: device, allowed: allowed, isInkKey: isInkKey,
    stripInk: stripInk, mergeLocalInk: mergeLocalInk, score: score,
    _state: function () { return { bootstrapped: bootstrapped, dirty: Object.keys(dirty), meta: meta, clockOfs: clockOfs }; }
  };

  poll();
})();
