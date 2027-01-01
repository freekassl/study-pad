// 펜 입력 칸 (애플펜슬·마우스만 그려짐, 손가락 터치는 무시)
// PenPad.create(holder, { w, h, ink, onChange }) -> { canvas, isEmpty(), toDataURL(), load(dataURL), clear() }
// 수학 단계별 해설 세트(steps-sol.js)에서 풀이를 펜으로 쓸 때 쓴다.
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
    var mode = 'pen', cur = null, undo = [], inked = false;

    function btn(t) { var b = document.createElement('button'); b.type = 'button'; b.textContent = t; return b; }
    function setMode(m) { mode = m; bPen.classList.toggle('on', m === 'pen'); bEr.classList.toggle('on', m === 'eraser'); }
    setMode('pen');
    bPen.onclick = function () { setMode('pen'); };
    bEr.onclick = function () { setMode('eraser'); };
    bUndo.onclick = function () { if (!undo.length) return; ctx.putImageData(undo.pop(), 0, 0); changed(); };
    bClr.onclick = function () { if (!inked && !undo.length) return; snap(); ctx.clearRect(0, 0, W, H); changed(); };

    function snap() { try { undo.push(ctx.getImageData(0, 0, W, H)); if (undo.length > 20) undo.shift(); } catch (e) {} }
    function changed() { inked = !isEmpty(); if (o.onChange) o.onChange(); }
    function pt(e) { var r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height, p: e.pressure }; }
    function line(a, b) {
      ctx.globalCompositeOperation = mode === 'eraser' ? 'destination-out' : 'source-over';
      ctx.strokeStyle = '#111';
      ctx.lineWidth = mode === 'eraser' ? 34 : (b.p > 0 && b.p < 1 ? 2.4 + b.p * 3.2 : 3.6);
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    }
    // 손가락(터치)은 그리기에 안 씀. 펜과 마우스만.
    cv.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'touch') return;
      e.preventDefault(); snap();
      try { cv.setPointerCapture(e.pointerId); } catch (x) {}
      cur = { id: e.pointerId, last: pt(e) };
      line(cur.last, { x: cur.last.x + 0.01, y: cur.last.y, p: cur.last.p });
    });
    cv.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch' || !cur || e.pointerId !== cur.id) return;
      e.preventDefault();
      var evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
      if (!evs.length) evs = [e];
      evs.forEach(function (ev) { var p = pt(ev); line(cur.last, p); cur.last = p; });
    });
    function end(e) { if (e && e.pointerType === 'touch') return; if (!cur) return; cur = null; changed(); }
    cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
    cv.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') end(e); });
    // 펜을 대도 화면이 움직이거나 확대경이 뜨지 않게
    ['touchstart', 'touchmove'].forEach(function (t) { cv.addEventListener(t, function (e) { e.preventDefault(); }, { passive: false }); });

    function isEmpty() {
      try { var d = ctx.getImageData(0, 0, W, H).data; for (var i = 3; i < d.length; i += 16) if (d[i]) return false; return true; } catch (e) { return !inked; }
    }
    function load(url, cb) {
      if (!url) { if (cb) cb(); return; }
      var im = new Image();
      im.onload = function () { ctx.globalCompositeOperation = 'source-over'; ctx.drawImage(im, 0, 0, W, H); inked = true; if (cb) cb(); };
      im.src = url;
    }
    if (o.ink) load(o.ink);
    return { canvas: cv, isEmpty: isEmpty, toDataURL: function () { return cv.toDataURL('image/png'); }, load: load,
      clear: function () { ctx.clearRect(0, 0, W, H); undo = []; inked = false; } };
  }
  window.PenPad = { create: create };
})();
