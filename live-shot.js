/* live-shot.js — 쓰는 중인 답안을 대시보드에서 볼 수 있게 자동으로 올린다 (2026-12-26)
 *
 * 새 과제 페이지에는 이 한 줄만 넣으면 된다 (kid: 1 = 메시, 2 = 아똥이):
 *   <script src="live-shot.js?v=1" data-kid="2" data-no="사회아똥이62" data-title="사회 6-2"></script>
 *   · data-no 를 빼면 파일 이름을 쓴다. 뒤에 날짜가 붙어 "<no>-20261226-진행임시" 로 올라간다.
 *   · 그대로 두면 지금 보이는 화면(글, 보기, 펜 글씨)을 그려서 올린다.
 *   · 답안 전체 그림을 만드는 함수가 이미 있으면 페이지에서 이렇게 알려 준다:
 *       LiveShot.use(function () { return { no: '제출번호-p1', title: '이름', img: 캔버스 또는 PNG 주소 }; });
 *     null 을 돌려주면 화면을 그린다. no 는 최종 제출 번호와 같게 쓰면 대시보드에서 한 칸으로 합쳐진다.
 * 펜(마우스)이나 글자 입력이 6초 멈추면, 계속 쓰고 있으면 25초마다 한 번 올린다. 같은 그림은 다시 안 올린다.
 * 손가락 터치로는 올라가지 않는다. 최종 제출·자동 저장에는 손대지 않는다.
 * kor-k2.js, kor-meokbang.js, his-ajin-6-1.js, stage.js 는 같은 일을 이미 하므로 넣지 않는다.
 */
(function () {
  'use strict';
  if (window.LiveShot) return;
  var API = 'https://script.google.com/macros/s/AKfycbyF7P3Kw9PEZ2T6ZIiDnwfsKZNc0z2Laru1H3K5RGd5ejFQWiLC7ZR1vFHxuiVNxIk4/exec';
  var IDLE = 6000, LONG = 25000, GAP = 12000, MAXLEN = 1300000;
  var me = document.currentScript, at = function (n) { return (me && me.getAttribute(n)) || ''; };
  var page = location.pathname.split('/').pop().replace(/\.html$/, '') || 'index';
  var cfg = { kid: at('data-kid') === '2' ? 2 : 1, no: at('data-no') || page, title: at('data-title') || document.title || page };
  var robot = false; try { robot = navigator.webdriver === true || /^(Etc\/)?(UTC|GMT)$/.test(Intl.DateTimeFormat().resolvedOptions().timeZone || ''); } catch (e) {} // 확인용 브라우저의 시험 필기는 올리지 않는다
  var LIVE = (!robot && location.hostname === 'freekassl.github.io' && !/test/.test(location.pathname)) || window.LIVE_SHOT_FORCE === true;
  var provider = null, timer = null, firstAt = 0, lastSent = 0, busy = false, again = false, down = false, fails = 0, sent = {};

  function cleanNo(s) { return String(s).replace(/[^0-9A-Za-z가-힣 _-]/g, ' ').trim().slice(0, 34); }
  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return h.toString(16) + ':' + s.length; }
  function ymd() { var d = new Date(); return d.getFullYear() + ('0' + (d.getMonth() + 1)).slice(-2) + ('0' + d.getDate()).slice(-2); }

  // ---------- 지금 보이는 화면을 흰 종이에 그리기 ----------
  function shootScreen() {
    var vw = window.innerWidth, vh = window.innerHeight, k = Math.min(1.4, 1100 / vw);
    var top = -Math.min(window.pageYOffset, vh * 0.4), bottom = Math.min(vh * 1.4, document.documentElement.getBoundingClientRect().bottom);
    if (bottom < vh) bottom = vh;
    var cv = document.createElement('canvas'); cv.width = Math.round(vw * k); cv.height = Math.round((bottom - top) * k);
    var c = cv.getContext('2d'); c.fillStyle = '#fff'; c.fillRect(0, 0, cv.width, cv.height);
    c.setTransform(k, 0, 0, k, 0, -top * k); c.textBaseline = 'middle';
    var clips = new Map();
    function clipOf(el) { // 스크롤 상자 밖에 있는 것은 그리지 않는다
      if (!el || el === document.body || el === document.documentElement) return [0, top, vw, bottom];
      if (clips.has(el)) return clips.get(el);
      var p = clipOf(el.parentElement), o = getComputedStyle(el);
      if (o.overflowX !== 'visible' || o.overflowY !== 'visible') { var r = el.getBoundingClientRect(); p = [Math.max(p[0], r.left), Math.max(p[1], r.top), Math.min(p[2], r.right), Math.min(p[3], r.bottom)]; }
      clips.set(el, p); return p;
    }
    function inside(r, q) { return r.width > 0 && r.height > 0 && r.right > q[0] && r.left < q[2] && r.bottom > q[1] && r.top < q[3]; }
    function clear(col) { return !col || col === 'transparent' || /,\s*0\)$/.test(col); }
    function word(node, a, b, st, q) {
      var g = document.createRange(); g.setStart(node, a); g.setEnd(node, b);
      var rs = g.getClientRects(); if (!rs.length) return;
      if (rs.length > 1 && b - a > 1) { for (var i = a; i < b; i++) word(node, i, i + 1, st, q); return; }
      if (inside(rs[0], q)) c.fillText(node.data.slice(a, b), rs[0].left, rs[0].top + rs[0].height / 2);
    }
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, { acceptNode: function (n) {
      if (n.nodeType === 1 && /^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE)$/.test(n.nodeName)) return NodeFilter.FILTER_REJECT;
      if (n.nodeType === 1) { var s = getComputedStyle(n); if (s.display === 'none' || s.opacity === '0') return NodeFilter.FILTER_REJECT; }
      return NodeFilter.FILTER_ACCEPT;
    } }), n;
    while ((n = w.nextNode())) {
      var el = n.nodeType === 1 ? n : n.parentElement, q = clipOf(n.nodeType === 1 ? n.parentElement : el), st = getComputedStyle(el);
      if (st.visibility === 'hidden') continue;
      if (n.nodeType === 3) {
        if (!n.data.trim()) continue;
        c.fillStyle = st.color; c.font = st.fontWeight + ' ' + st.fontSize + ' ' + st.fontFamily;
        var re = /\S+/g, m; while ((m = re.exec(n.data))) word(n, m.index, m.index + m[0].length, st, q);
        continue;
      }
      var r = n.getBoundingClientRect(); if (!inside(r, q)) continue;
      if (!clear(st.backgroundColor)) { c.fillStyle = st.backgroundColor; c.fillRect(r.left, Math.max(r.top, q[1]), r.width, Math.min(r.bottom, q[3]) - Math.max(r.top, q[1])); }
      var bw = parseFloat(st.borderTopWidth) || 0, bb = parseFloat(st.borderBottomWidth) || 0;
      if (bw && bb && st.borderTopStyle !== 'none') { c.strokeStyle = st.borderTopColor; c.lineWidth = bw; c.strokeRect(r.left + bw / 2, r.top + bw / 2, r.width - bw, r.height - bw); }
      try {
        if (n.nodeName === 'CANVAS' && n.width && n.height) { n.getContext('2d').getImageData(0, 0, 1, 1); c.drawImage(n, r.left, r.top, r.width, r.height); }
        else if (n.nodeName === 'IMG' && n.complete && n.naturalWidth && (/^(data|blob):/.test(n.src) || new URL(n.src, location.href).origin === location.origin)) c.drawImage(n, r.left, r.top, r.width, r.height);
        else if (/^(INPUT|TEXTAREA)$/.test(n.nodeName) && n.value && !/^(password|file|hidden|checkbox|radio)$/.test(n.type)) {
          c.fillStyle = st.color; c.font = st.fontWeight + ' ' + st.fontSize + ' ' + st.fontFamily; var lh = (parseFloat(st.fontSize) || 16) * 1.4;
          n.value.split('\n').forEach(function (t, i) { c.fillText(t, r.left + 8, n.nodeName === 'INPUT' ? r.top + r.height / 2 : r.top + 8 + lh * (i + 0.5), r.width - 16); });
        }
      } catch (e) {}
    }
    return cv;
  }

  // 서버는 PNG 만 받는다. 너무 크면 줄인다.
  function toPng(img) {
    return new Promise(function (ok, no) {
      if (typeof img === 'string') {
        if (img.length <= MAXLEN) { ok(img); return; }
        var im = new Image(); im.onload = function () { var c = document.createElement('canvas'); c.width = im.naturalWidth; c.height = im.naturalHeight; c.getContext('2d').drawImage(im, 0, 0); toPng(shrink(c)).then(ok, no); }; im.onerror = no; im.src = img; return;
      }
      var n = 0, cur = img, d = cur.toDataURL('image/png');
      while (d.length > MAXLEN && n++ < 5) { cur = shrink(cur); d = cur.toDataURL('image/png'); }
      if (/^data:image\/png/.test(d)) ok(d); else no(new Error('png'));
    });
  }
  function shrink(c) { var s = document.createElement('canvas'); s.width = Math.max(1, Math.round(c.width * 0.75)); s.height = Math.max(1, Math.round(c.height * 0.75)); var x = s.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, s.width, s.height); x.drawImage(c, 0, 0, s.width, s.height); return s; }

  function build() {
    var o = null; if (provider) { try { o = provider(); } catch (e) { o = null; } }
    if (!o || !o.img) o = { no: cleanNo(cfg.no).slice(0, 25) + '-' + ymd(), title: cfg.title, img: shootScreen() };
    return { no: cleanNo(o.no), title: String(o.title || cfg.title).replace(/[\[\]#]/g, ' ').slice(0, 40), img: o.img };
  }

  // ---------- 언제 올릴지 ----------
  function plan(ms) { if (timer) clearTimeout(timer); timer = setTimeout(run, ms); }
  function touched() {
    if (!LIVE) return;
    var now = Date.now(); if (!firstAt) firstAt = now;
    fails = 0;
    plan(Math.max(300, Math.min(IDLE, firstAt + LONG - now), lastSent + GAP - now));
  }
  function run() {
    timer = null;
    if (down) { plan(400); return; }          // 획을 긋는 중에는 기다린다
    if (busy) { again = true; return; }
    busy = true; firstAt = 0;
    var o, sig;
    Promise.resolve().then(function () { o = build(); return toPng(o.img); }).then(function (png) {
      sig = hash(png);
      if (sent[o.no] === sig) return null;
      return fetch(API, { method: 'POST', credentials: 'omit', redirect: 'follow', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ lesson: '실시간', note: '[' + o.title + '] 실시간 풀이 #K' + cfg.kid, answers: [{ no: o.no + '-진행임시', data: png }] }) })
        .then(function (r) { return r.json(); }).then(function (res) { if (!res || !res.ok) throw new Error('save'); sent[o.no] = sig; lastSent = Date.now(); });
    }).then(function () { busy = false; fails = 0; if (again) { again = false; touched(); } }, function () {
      busy = false; again = false; if (++fails <= 5 && !timer) plan(12000 * fails);
    });
  }

  function inkable(e) { return e.pointerType !== 'touch' && e.target && e.target.closest && e.target.closest('canvas'); }
  window.addEventListener('pointerdown', function (e) { if (inkable(e)) { down = true; } }, true);
  ['pointerup', 'pointercancel'].forEach(function (t) { window.addEventListener(t, function (e) { if (down && e.pointerType !== 'touch') { down = false; touched(); } }, true); });
  window.addEventListener('blur', function () { down = false; });
  ['input', 'change'].forEach(function (t) { document.addEventListener(t, function (e) { var n = e.target; if (n && /^(INPUT|TEXTAREA|SELECT)$/.test(n.nodeName) && n.type !== 'password' && n.type !== 'file') touched(); }, true); });
  document.addEventListener('visibilitychange', function () { if (document.hidden) { down = false; if (timer && !busy) { clearTimeout(timer); run(); } } });

  // 최종 제출이 나가면, 예약해 둔 임시 사진은 올리지 않는다.
  var ofetch = window.fetch;
  window.fetch = function (url, opt) {
    try {
      if (timer && opt && /post/i.test(opt.method || '') && /script\.google\.com/.test(String(url)) && typeof opt.body === 'string' && opt.body.indexOf('"answers"') >= 0 && opt.body.indexOf('-진행임시"') < 0) { clearTimeout(timer); timer = null; firstAt = 0; }
    } catch (e) {}
    return ofetch.apply(this, arguments);
  };

  window.LiveShot = { use: function (fn) { provider = fn; }, touch: touched, _screen: shootScreen, _build: build, _cfg: cfg };
})();
