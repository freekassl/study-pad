// 펜 입력 칸 (애플펜슬로만 그려짐)
// PenPad.create(holder, { w, h, ink, onChange }) -> { canvas, isEmpty(), toDataURL(), load(dataURL), clear() }
// 역사 페이지(history3-1*.html)는 이 파일 아래쪽에서 '생각 쓰기' 칸을 펜 칸으로 바꾼다.
(function () {
  var css = document.createElement('style');
  css.textContent = [
    '.pp-wrap{margin-top:4px}',
    '.pp-bar{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:6px}',
    '.pp-bar button{font:inherit;font-size:15px;font-weight:700;padding:7px 12px;border-radius:10px;border:2px solid #d9dfea;background:#fff;color:#1d2430}',
    '.pp-bar button.on{border-color:#3b6fd8;background:#eaf0fc;color:#2d5bb8}',
    '.pp-box{position:relative;border:2px solid #9aa6b8;border-radius:12px;overflow:hidden;background:#fff}',
    '.pp-box canvas{display:block;width:100%;height:auto;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;',
    'background-image:repeating-linear-gradient(to bottom,transparent 0,transparent calc(25% - 1px),#dfe5ef calc(25% - 1px),#dfe5ef 25%)}',
    '.pp-tip{font-size:13px;color:#5a6577;margin-top:4px}',
    '.pp-ink{display:block;width:100%;height:auto;border:1px solid #e4e8f0;border-radius:10px;background:#fff;margin-bottom:6px}'
  ].join('\n');
  document.head.appendChild(css);

  var activeCanvas = null;

  function create(holder, o) {
    o = o || {};
    var W = o.w || 1000, H = o.h || 440;
    var wrap = document.createElement('div'); wrap.className = 'pp-wrap';
    var bar = document.createElement('div'); bar.className = 'pp-bar';
    var bPen = btn('✏️ 펜'), bEr = btn('🧽 지우개'), bUndo = btn('↶ 되돌리기'), bClr = btn('전부 지우기');
    bar.appendChild(bPen); bar.appendChild(bEr); bar.appendChild(bUndo); bar.appendChild(bClr);
    var box = document.createElement('div'); box.className = 'pp-box';
    var cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    box.appendChild(cv);
    var tip = document.createElement('div'); tip.className = 'pp-tip'; tip.textContent = '애플펜슬로 써 줘. 손가락으로는 안 써져.';
    wrap.appendChild(bar); wrap.appendChild(box); wrap.appendChild(tip);
    holder.appendChild(wrap);
    var ctx = cv.getContext('2d');
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    var mode = 'pen', cur = null, undo = [], inked = false, edited = false;

    function btn(t) { var b = document.createElement('button'); b.type = 'button'; b.textContent = t; return b; }
    function setMode(m) { mode = m; bPen.classList.toggle('on', m === 'pen'); bEr.classList.toggle('on', m === 'eraser'); }
    setMode('pen');
    bPen.onclick = function () { setMode('pen'); };
    bEr.onclick = function () { setMode('eraser'); };
    bUndo.onclick = function () { if (!undo.length) return; ctx.putImageData(undo.pop(), 0, 0); changed(); };
    bClr.onclick = function () { if (!inked && !undo.length) return; snap(); ctx.clearRect(0, 0, W, H); changed(); };

    function snap() { try { undo.push(ctx.getImageData(0, 0, W, H)); if (undo.length > 20) undo.shift(); } catch (e) {} }
    function changed() { edited = true; inked = !isEmpty(); if (o.onChange) o.onChange(); }
    function pt(e) { var r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height, p: e.pressure }; }
    function line(a, b) {
      ctx.globalCompositeOperation = mode === 'eraser' ? 'destination-out' : 'source-over';
      ctx.strokeStyle = '#111';
      ctx.lineWidth = mode === 'eraser' ? 34 : (b.p > 0 && b.p < 1 ? 2.4 + b.p * 3.2 : 3.6);
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    }
    function finish() {
      if (!cur) return;
      var id = cur.id;
      cur = null;
      if (activeCanvas === cv) activeCanvas = null;
      try { if (cv.hasPointerCapture(id)) cv.releasePointerCapture(id); } catch (e) {}
      window.removeEventListener('blur', finish);
      window.removeEventListener('pagehide', finish);
      window.removeEventListener('pointerup', end);
      window.removeEventListener('pointercancel', end);
      document.removeEventListener('visibilitychange', onVisibility);
      changed();
    }
    function end(e) { if (cur && e.pointerType === 'pen' && e.pointerId === cur.id) finish(); }
    function onVisibility() { if (document.hidden) finish(); }
    cv.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'pen') return;
      e.preventDefault();
      if (cur) finish();
      edited = true;
      snap();
      try { cv.setPointerCapture(e.pointerId); } catch (x) {}
      cur = { id: e.pointerId, last: pt(e) };
      activeCanvas = cv;
      window.addEventListener('blur', finish);
      window.addEventListener('pagehide', finish);
      window.addEventListener('pointerup', end);
      window.addEventListener('pointercancel', end);
      document.addEventListener('visibilitychange', onVisibility);
      line(cur.last, { x: cur.last.x + 0.01, y: cur.last.y, p: cur.last.p });
    });
    cv.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'pen' || !cur || e.pointerId !== cur.id) return;
      e.preventDefault();
      var evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [];
      if (!evs.length) evs = [e];
      evs.forEach(function (ev) { var p = pt(ev); line(cur.last, p); cur.last = p; });
    });
    cv.addEventListener('pointerup', end);
    cv.addEventListener('pointercancel', end);
    cv.addEventListener('lostpointercapture', end);
    cv.addEventListener('contextmenu', function (e) { e.preventDefault(); });

    function isEmpty() {
      try { var d = ctx.getImageData(0, 0, W, H).data; for (var i = 3; i < d.length; i += 16) if (d[i]) return false; return true; } catch (e) { return !inked; }
    }
    function load(url, cb) {
      if (!url) { if (cb) cb(); return; }
      var im = new Image();
      im.onload = function () { if (edited) { if (cb) cb(); return; } ctx.globalCompositeOperation = 'source-over'; ctx.drawImage(im, 0, 0, W, H); inked = true; if (cb) cb(); };
      im.src = url;
    }
    if (o.ink) load(o.ink);
    return { canvas: cv, isEmpty: isEmpty, toDataURL: function () { return cv.toDataURL('image/png'); }, load: load,
      finish: finish,
      clear: function () { ctx.clearRect(0, 0, W, H); undo = []; inked = false; } };
  }
  window.PenPad = { create: create, active: function () { return !!(activeCanvas && activeCanvas.isConnected); } };
})();

// ===== 역사 차시 페이지: '생각 쓰기'를 펜으로 =====
// 답 저장: state.answers[no] = { text: '(손글씨)', ink: PNG 주소 }  → 기존 집계·보내기 코드가 그대로 셈
// 쓰는 중인 것: state.pen[no] (다 썼어 전에도 저장)
(function () {
  if (typeof renderItem !== 'function' || typeof answerPng !== 'function' || typeof ITEMS === 'undefined') return;
  var HAND = '(손글씨)';
  var oldRender = renderItem, oldPng = answerPng, oldSend = typeof send === 'function' ? send : null;
  var IMG = {};
  function imgOf(url, cb) {
    if (IMG[url] && IMG[url].complete) { if (cb) cb(); return IMG[url]; }
    var im = IMG[url] || (IMG[url] = new Image());
    if (cb) { var done = false, f = function () { if (!done) { done = true; cb(); } }; im.addEventListener('load', f); im.addEventListener('error', f); if (im.complete) f(); }
    if (!im.src) im.src = url;
    return im;
  }
  function exampleFb(it) {
    var fb = el('div', 'fb note');
    fb.appendChild(el('b', '', '예시 답'));
    fb.appendChild(document.createTextNode('\n' + it.example + '\n\n' + (it.note || '이런 뜻이면 맞아. 네 답은 오늘 밤 채점해 줄게.')));
    return fb;
  }
  function head(it, box) {
    box.innerHTML = '';
    box.appendChild(el('span', 'tag write', '생각 쓰기'));
    box.appendChild(el('div', 'q', it.label + '. ' + it.q));
  }
  function penView(it, box) {
    head(it, box);
    if (!state.pen) state.pen = {};
    var a = state.answers[it.no];
    var start = Object.prototype.hasOwnProperty.call(state.pen, it.no) ? state.pen[it.no] : (a && a.ink) || null;
    var pad = PenPad.create(box, { ink: start, onChange: function () {
      var ink = pad.isEmpty() ? null : pad.toDataURL();
      state.pen[it.no] = ink;
      if (ink) state.answers[it.no] = { text: HAND, ink: ink };
      else if (state.answers[it.no] && state.answers[it.no].ink) delete state.answers[it.no];
      save(); updateTop();
    } });
    box.appendChild(el('div', 'hint', '펜을 뗄 때마다 저장돼.'));
    if (a && a.text && !a.ink) box.appendChild(el('div', 'hint', '전에 글자로 쓴 답: ' + a.text));
    if (state.graded) box.appendChild(exampleFb(it));
  }
  renderItem = function (it, box) {
    if (it.type !== 'write') return oldRender(it, box);
    penView(it, box);
  };
  answerPng = function (it) {
    var a = state.answers[it.no];
    if (it.type !== 'write' || !a || !a.ink) return oldPng(it);
    var im = imgOf(a.ink);
    var W = 1000, pad = 36, maxW = W - pad * 2;
    var c = document.createElement('canvas'), ctx = c.getContext('2d');
    var top = [{ font: '24px sans-serif', color: '#666', h: 34, text: LESSON.title + ' · ' + it.no },
               { font: '26px sans-serif', color: '#333', h: 38, text: '문제: ' + it.q },
               { font: 'bold 28px sans-serif', color: '#111', h: 40, text: '답 (펜으로 씀):' }];
    var bot = { font: '22px sans-serif', color: '#6d3fc0', h: 32, text: '생각 쓰기 (바로 채점 없음)' };
    var laid = [], H = pad;
    top.forEach(function (b) { ctx.font = b.font; var ls = wrapLines(ctx, b.text, maxW); laid.push({ b: b, ls: ls }); H += ls.length * b.h + 14; });
    var ih = Math.round(maxW * 440 / 1000);
    H += ih + 14 + bot.h + pad;
    c.width = W; c.height = H;
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H); ctx.textBaseline = 'top';
    var y = pad;
    laid.forEach(function (o2) { ctx.font = o2.b.font; ctx.fillStyle = o2.b.color; o2.ls.forEach(function (t) { ctx.fillText(t, pad, y); y += o2.b.h; }); y += 14; });
    ctx.strokeStyle = '#c9d1de'; ctx.lineWidth = 2; ctx.strokeRect(pad - 1, y - 1, maxW + 2, ih + 2);
    if (im.complete && im.naturalWidth) ctx.drawImage(im, pad, y, maxW, ih);
    y += ih + 14;
    ctx.font = bot.font; ctx.fillStyle = bot.color; ctx.fillText(bot.text, pad, y);
    return c.toDataURL('image/png');
  };
  if (oldSend) {
    send = function () {
      var urls = ITEMS.map(function (s) { var a = state.answers[s.no]; return a && a.ink; }).filter(Boolean);
      var left = urls.length;
      if (!left) return oldSend();
      urls.forEach(function (u) { imgOf(u, function () { if (--left === 0) oldSend(); }); });
    };
    var sb = document.getElementById('sendBtn'); if (sb) sb.onclick = function () { send(); };
  }
  ITEMS.forEach(function (s) { var a = state.answers[s.no]; if (a && a.ink) imgOf(a.ink); });
  renderAll();
})();

// 교과서 빨리 보이게: 펼친 두 쪽마다 뷰어를 따로 두고, 이 차시에 나오는 쪽은 미리 차례로 불러 둔다.
// 장면 버튼을 누르면 다시 받지 않고 이미 받아 둔 뷰어를 바로 보여 준다. 같은 펼친 쪽이면 아무것도 다시 받지 않는다.
window.addEventListener('DOMContentLoaded', function () {
  var box = document.getElementById('frameBox'), first = document.getElementById('bookFrame');
  if (!box || !first || typeof bookUrl !== 'function' || typeof showBook !== 'function') return;
  function spreadOf(n) { return n % 2 ? n - 1 : n; }
  var frames = {}, m = /[?&]page=(\d+)/.exec(first.getAttribute('src') || ''), cur = m ? spreadOf(+m[1]) : 8;
  frames[cur] = first;
  function size(f) {
    var bw = box.clientWidth, bh = box.clientHeight;
    if (!bw || !bh) return;
    var vw = window.innerWidth, s = bw / vw;
    f.style.width = vw + 'px'; f.style.height = (bh / s) + 'px'; f.style.transform = 'scale(' + s + ')';
  }
  function showOnly(sp) {
    Object.keys(frames).forEach(function (k) {
      var on = +k === sp;
      frames[k].style.visibility = on ? 'visible' : 'hidden';
      frames[k].style.zIndex = on ? '1' : '0';
    });
  }
  function make(sp) {
    var f = document.createElement('iframe');
    f.title = first.title; f.setAttribute('allowfullscreen', '');
    f.style.visibility = 'hidden'; f.style.zIndex = '0';
    frames[sp] = f; box.appendChild(f); size(f);
    f.src = bookUrl(sp);
    return f;
  }
  fitBook = function () { Object.keys(frames).forEach(function (k) { size(frames[k]); }); };
  window.addEventListener('resize', fitBook);
  showBook = function (n, label) {
    var sp = spreadOf(n);
    if (!document.body.classList.contains('withbook')) toggleBook();
    if (!frames[sp]) make(sp);
    cur = sp; fitBook(); showOnly(sp);
    var nw = document.getElementById('bookNew'); if (nw) nw.href = bookUrl(sp);
    var now = document.getElementById('bookNow'); if (now) now.textContent = sp + '~' + (sp + 1) + '쪽';
    [].forEach.call(document.querySelectorAll('.bookbtn'), function (b) { b.classList.toggle('on', b.textContent.indexOf(' ' + label + ' ') > -1); });
  };
  showOnly(cur);
  // 미리 받기: 첫 뷰어가 다 뜬 뒤, 장면에 나오는 쪽을 하나씩 차례로
  var want = [];
  (typeof PARTS !== 'undefined' ? PARTS : []).forEach(function (p) {
    var n = p && p.book ? parseInt(p.book, 10) : NaN;
    if (!isNaN(n) && want.indexOf(spreadOf(n)) < 0) want.push(spreadOf(n));
  });
  var started = false;
  function next() {
    var sp = want.shift();
    while (sp !== undefined && frames[sp]) sp = want.shift();
    if (sp === undefined) return;
    var f = make(sp), done = false;
    function go() { if (done) return; done = true; setTimeout(next, 500); }
    f.addEventListener('load', go); setTimeout(go, 15000);
  }
  function start() { if (started) return; started = true; setTimeout(next, 800); }
  first.addEventListener('load', start); setTimeout(start, 10000);
});
