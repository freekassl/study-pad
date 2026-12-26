// 국어 · 먹방 글 읽고 풀기 (EBS 문해력 진단평가 초5 [4~6]) — 100점
// 왼쪽: 내 기기에서 고른 EBS PDF(페이지에 지문을 올리지 않음) · 오른쪽: 문제
// 고르기는 터치, 쓰기는 펜으로만(손가락 인식 안 함), 쓰는 대로 이 기기에 자동저장.
// 정답은 이 페이지에 없음: 제출한 답안 이미지를 보고 채점한다.
(function () {
  var root = document.getElementById('mbapp');
  if (!root) return;
  var LSK = 'kor-mb-v1';
  var SUBMIT_API = 'https://script.google.com/macros/s/AKfycbyF7P3Kw9PEZ2T6ZIiDnwfsKZNc0z2Laru1H3K5RGd5ejFQWiLC7ZR1vFHxuiVNxIk4/exec';
  var LESSON = '국어아똥이1226', NO = '국어아똥이1226-mb';
  var OPT = ['①', '②', '③'];

  // 문제 정의 (정답 없음)
  var QS = [
    { id: 'q1', no: 1, pts: 10, kind: 'mcq', stem: "'먹방'은 무엇을 줄인 말일까요?", opts: ['먹는 방법', '먹는 방송', '먹는 방'] },
    { id: 'q2', no: 2, pts: 10, kind: 'mcq', stem: '혼자 밥 먹을 때 먹방을 틀면 어떤 기분이 들까요?', opts: ['식당에 간 기분', '요리를 잘하게 된 기분', '누군가와 함께 먹는 기분'] },
    { id: 'q3', no: 3, pts: 10, kind: 'mcq', stem: '최근에 먹방을 못 하게 한 나라는 어디일까요?', opts: ['중국', '일본', '미국'] },
    { id: 'q4', no: 4, pts: 10, kind: 'mcq', stem: '먹방에 대한 전문가들의 생각은 어떨까요?', opts: ['모두 좋다고 한다', '서로 생각이 다르다', '모두 나쁘다고 한다'] },
    { id: 'q5', no: 5, pts: 10, kind: 'pen', stem: '먹방의 좋은 점을 하나만 쓰세요.', boxes: [{ id: 'q5', pre: '', post: '' }] },
    { id: 'q6', no: 6, pts: 10, kind: 'pen', stem: '먹방의 나쁜 점을 하나만 쓰세요.', boxes: [{ id: 'q6', pre: '', post: '' }] },
    { id: 'q7', no: 7, pts: 10, kind: 'pen', stem: '먹방을 보면 왜 많이 먹게 될 수 있을까요?', boxes: [{ id: 'q7', pre: '왜냐하면', post: '때문이다.' }] },
    { id: 'q8', no: 8, pts: 10, kind: 'pen', stem: '글쓴이가 하고 싶은 말입니다. 빈칸을 채우세요.', boxes: [{ id: 'q8a', pre: '먹방의', post: '점은 살리고,', small: true }, { id: 'q8b', pre: '', post: '점은 줄이자.', small: true }] },
    { id: 'q9', no: 9, pts: 20, kind: 'think', stem: '밥 먹을 때 먹방을 봐도 될까요? 순서대로 하나씩 쓰세요.',
      parts: [
        { label: '(1) ○표를 하세요.', pts: 4, choice: ['봐도 된다', '안 보는 게 좋다'] },
        { label: '(2) 글에서 이유를 하나 찾아 쓰세요.', pts: 8, boxes: [{ id: 'q9b', pre: '왜냐하면', post: '때문이다.' }] },
        { label: '(3) 내가 보거나 겪은 일을 하나 쓰세요.', pts: 8, boxes: [{ id: 'q9c', pre: '예를 들어', post: '' }] }
      ] }
  ];

  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function ymd() { var d = new Date(); function p(n) { return ('0' + n).slice(-2); } return d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()); }
  function hhmm() { var d = new Date(); function p(n) { return ('0' + n).slice(-2); } return p(d.getHours()) + ':' + p(d.getMinutes()); }

  var ST = load();
  function load() {
    var s = null;
    try { s = JSON.parse(localStorage.getItem(LSK) || 'null'); } catch (e) {}
    s = s && typeof s === 'object' ? s : {};
    s.pick = s.pick || {}; s.strokes = s.strokes || {}; s.page = s.page || 1; s.sent = s.sent || '';
    return s;
  }
  function save() { try { localStorage.setItem(LSK, JSON.stringify(ST)); } catch (e) {} }

  // ---------- PDF (이 기기에서 고른 파일만 · IndexedDB에 보관) ----------
  var IDB = 'kor-mb-pdf', pdfUrl = '';
  function idb(cb) {
    try {
      var rq = indexedDB.open(IDB, 1);
      rq.onupgradeneeded = function () { rq.result.createObjectStore('f'); };
      rq.onsuccess = function () { cb(rq.result); };
      rq.onerror = function () { cb(null); };
    } catch (e) { cb(null); }
  }
  function putPdf(file) { idb(function (db) { if (!db) return; try { db.transaction('f', 'readwrite').objectStore('f').put(file, 'pdf'); } catch (e) {} }); }
  function getPdf(cb) {
    idb(function (db) {
      if (!db) return cb(null);
      try { var r = db.transaction('f').objectStore('f').get('pdf'); r.onsuccess = function () { cb(r.result || null); }; r.onerror = function () { cb(null); }; } catch (e) { cb(null); }
    });
  }
  function setPdf(file) {
    if (pdfUrl) { try { URL.revokeObjectURL(pdfUrl); } catch (e) {} }
    pdfUrl = URL.createObjectURL(file);
    showPdf();
  }
  function showPdf() {
    var box = document.getElementById('pdfbox');
    if (!box) return;
    if (!pdfUrl) { box.innerHTML = '<div class="empty">위의 <b>EBS PDF 고르기</b>를 눌러 EBS 문해력 진단평가 초등 5학년 PDF를 골라 주세요.<br>고르면 이 기기에 기억해 두어요.</div>'; return; }
    box.innerHTML = '<iframe id="pdfframe" title="EBS 지문" src="' + pdfUrl + '#page=' + ST.page + '"></iframe>';
  }

  // ---------- 화면 ----------
  var MODE = 'pen', PADS = {}, UNDO = {};
  var CSS = [
    '*{box-sizing:border-box}html,body{margin:0;height:100%}',
    'body{font-family:-apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;background:#eef1f6;color:#1d2430;-webkit-text-size-adjust:100%}',
    '.top{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:8px 12px;background:#fff;border-bottom:1px solid #d9dfe8}',
    '.top a{color:#35507a;text-decoration:none;font-weight:700}.top .ttl{font-weight:800;flex:1;min-width:160px}',
    '.btn{border:1px solid #b9c4d6;background:#fff;border-radius:10px;padding:8px 12px;font-size:15px;font-weight:700;color:#233;cursor:pointer}',
    '.btn.on{background:#2f5fd0;color:#fff;border-color:#2f5fd0}.btn.go{background:#1f8a4c;color:#fff;border-color:#1f8a4c}.btn:disabled{opacity:.5}',
    '.main{display:grid;grid-template-columns:1fr 1fr;height:calc(100% - 52px)}',
    '.left{display:flex;flex-direction:column;border-right:1px solid #d9dfe8;min-height:0}',
    '.lbar{display:flex;flex-wrap:wrap;gap:6px;align-items:center;padding:8px;background:#f7f9fc;border-bottom:1px solid #e1e6ee;font-size:14px}',
    '.lbar input[type=number]{width:64px;padding:6px;font-size:15px;border:1px solid #b9c4d6;border-radius:8px}',
    '#pdfbox{flex:1;min-height:0;background:#d8dde6}#pdfbox iframe{width:100%;height:100%;border:0;background:#fff}',
    '.empty{padding:28px;line-height:1.7;color:#4a5668;text-align:center}',
    '.right{overflow:auto;padding:12px;-webkit-overflow-scrolling:touch}',
    '.q{background:#fff;border:1px solid #d9dfe8;border-radius:14px;padding:12px 14px;margin:0 0 10px}',
    '.qh{font-weight:800;line-height:1.5;font-size:17px}.qh small{color:#6a768a;font-weight:600;margin-left:6px}',
    '.opts{display:flex;flex-direction:column;gap:6px;margin-top:8px}',
    '.opt{text-align:left;border:2px solid #cfd7e4;background:#fff;border-radius:10px;padding:10px 12px;font-size:16px;cursor:pointer}',
    '.opt.sel{border-color:#2f5fd0;background:#e8efff;font-weight:700}',
    '.row{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-top:8px;font-size:16px;font-weight:600}',
    '.pw{flex:1;min-width:200px}.pw.small{flex:0 0 160px;min-width:140px}',
    '.pw canvas{display:block;width:100%;height:84px;background:#fff;border:2px solid #9fb0cc;border-radius:8px;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}',
    '.pw.small canvas{height:64px}',
    '.part{margin-top:10px;font-size:15px;font-weight:700}.part small{color:#6a768a;font-weight:600;margin-left:4px}',
    '.sub{margin:14px 0 40px;padding:12px;background:#fff;border:1px solid #d9dfe8;border-radius:14px}',
    '.stat{margin-top:8px;font-size:14px;color:#4a5668}.stat.ok{color:#1b7a3d;font-weight:700}.stat.err{color:#b3261e;font-weight:700}',
    '.hint{font-size:13px;color:#6a768a;margin:2px 0 10px}',
    '@media (max-width:760px){.main{grid-template-columns:1fr;grid-template-rows:42vh 1fr;height:auto}.left{border-right:0;border-bottom:1px solid #d9dfe8}}'
  ].join('');

  function boxHtml(b) {
    return '<span class="pw' + (b.small ? ' small' : '') + '"><canvas id="cv_' + b.id + '"></canvas></span>';
  }
  function rowHtml(b) {
    return '<div class="row">' + (b.pre ? '<span>' + esc(b.pre) + '</span>' : '') + boxHtml(b) + (b.post ? '<span>' + esc(b.post) + '</span>' : '') + '</div>';
  }
  function choiceHtml(q, part) {
    return '<div class="opts" style="flex-direction:row;flex-wrap:wrap">' + part.choice.map(function (c, i) {
      return '<button type="button" class="opt' + (ST.pick[q.id + 'a'] === i ? ' sel' : '') + '" data-pk="' + q.id + 'a" data-i="' + i + '">○ ' + esc(c) + '</button>';
    }).join('') + '</div>';
  }
  function qHtml(q) {
    var h = '<div class="q"><div class="qh">' + q.no + '. ' + esc(q.stem) + '<small>' + q.pts + '점</small></div>';
    if (q.kind === 'mcq') {
      h += '<div class="opts">' + q.opts.map(function (o, i) {
        return '<button type="button" class="opt' + (ST.pick[q.id] === i ? ' sel' : '') + '" data-pk="' + q.id + '" data-i="' + i + '">' + OPT[i] + ' ' + esc(o) + '</button>';
      }).join('') + '</div>';
    } else if (q.kind === 'pen') {
      if (q.id === 'q8') {
        h += '<div class="row">' + q.boxes.map(function (b) { return (b.pre ? '<span>' + esc(b.pre) + '</span>' : '') + boxHtml(b) + '<span>' + esc(b.post) + '</span>'; }).join('') + '</div>';
      } else h += q.boxes.map(rowHtml).join('');
    } else {
      q.parts.forEach(function (p) {
        h += '<div class="part">' + esc(p.label) + '<small>' + p.pts + '점</small></div>';
        h += p.choice ? choiceHtml(q, p) : p.boxes.map(rowHtml).join('');
      });
    }
    return h + '</div>';
  }
  function allBoxes() {
    var a = [];
    QS.forEach(function (q) {
      if (q.boxes) a = a.concat(q.boxes);
      if (q.parts) q.parts.forEach(function (p) { if (p.boxes) a = a.concat(p.boxes); });
    });
    return a;
  }
  function answered() {
    var n = 0;
    QS.forEach(function (q) {
      if (q.kind === 'mcq') { if (ST.pick[q.id] != null) n++; }
      else if (q.kind === 'pen') { if (q.boxes.every(function (b) { return strokesOf(b.id).length; })) n++; }
      else if (ST.pick.q9a != null && strokesOf('q9b').length && strokesOf('q9c').length) n++;
    });
    return n;
  }
  function strokesOf(id) { return (ST.strokes[id] || []).filter(function (s) { return s && s.pts && s.pts.length; }); }

  function render() {
    root.innerHTML = '<style>' + CSS + '</style>'
      + '<div class="top"><a href="home.html?kid=2">← 대시보드</a><span class="ttl">국어 · 먹방 글 읽고 풀기 <small style="font-weight:600;color:#6a768a">100점</small></span>'
      + '<button class="btn on" id="mPen">✏️ 펜</button><button class="btn" id="mEr">🧽 지우개</button><button class="btn" id="mUndo">↩︎ 되돌리기</button></div>'
      + '<div class="main"><div class="left"><div class="lbar"><label class="btn" style="display:inline-block">EBS PDF 고르기<input type="file" id="pdfin" accept="application/pdf" style="display:none"></label>'
      + '<span>글 [4~6] 쪽:</span><input type="number" id="pgin" min="1" value="' + ST.page + '"><button class="btn" id="pgGo">이동</button><button class="btn" id="pgNew">새 창</button></div>'
      + '<div id="pdfbox"></div></div>'
      + '<div class="right"><div class="hint">고르기는 손가락으로 눌러요. 쓰는 칸은 <b>펜으로만</b> 써요(손가락은 안 써져요). 쓰는 대로 자동저장돼요. 뜻이 통하면 맞춤법은 감점하지 않아요.</div>'
      + QS.map(qHtml).join('')
      + '<div class="sub"><div id="prog"></div><button class="btn go" id="btnSub" style="margin-top:8px">📤 제출하기</button><div class="stat" id="subStat"></div></div>'
      + '</div></div>';
    allBoxes().forEach(function (b) { initPad(b.id); });
    bind();
    showPdf(); updProg(); updSub();
  }
  function updProg() { var el = document.getElementById('prog'); if (el) el.textContent = '답한 문제 ' + answered() + ' / ' + QS.length; }
  function updSub(msg, cls) {
    var el = document.getElementById('subStat'); if (!el) return;
    el.className = 'stat' + (cls ? ' ' + cls : '');
    el.textContent = msg || (ST.sent ? '✅ 제출 완료 (' + ST.sent + ') · 다시 눌러 다시 제출할 수 있어요' : '아직 제출 전이에요. 다 쓰면 눌러 주세요.');
  }

  function bind() {
    document.querySelectorAll('[data-pk]').forEach(function (b) {
      b.onclick = function () {
        ST.pick[b.getAttribute('data-pk')] = +b.getAttribute('data-i');
        save();
        document.querySelectorAll('[data-pk="' + b.getAttribute('data-pk') + '"]').forEach(function (x) { x.classList.toggle('sel', x === b); });
        updProg();
      };
    });
    var pi = document.getElementById('pdfin');
    pi.onchange = function () { var f = pi.files && pi.files[0]; if (f) { putPdf(f); setPdf(f); } };
    document.getElementById('pgGo').onclick = function () { ST.page = Math.max(1, +document.getElementById('pgin').value || 1); save(); showPdf(); };
    document.getElementById('pgNew').onclick = function () { if (pdfUrl) window.open(pdfUrl + '#page=' + ST.page, '_blank'); };
    document.getElementById('mPen').onclick = function () { setMode('pen'); };
    document.getElementById('mEr').onclick = function () { setMode('erase'); };
    document.getElementById('mUndo').onclick = undo;
    document.getElementById('btnSub').onclick = submit;
  }
  function setMode(m) {
    MODE = m;
    document.getElementById('mPen').classList.toggle('on', m === 'pen');
    document.getElementById('mEr').classList.toggle('on', m === 'erase');
  }
  var LAST = null;
  function undo() {
    if (!LAST) return;
    ST.strokes[LAST.id] = LAST.prev; LAST = null; save();
    allBoxes().forEach(function (b) { if (PADS[b.id]) PADS[b.id].redraw(); });
    updProg();
  }

  // ---------- 펜 ----------
  var PEN_W = 0.045; // 칸 높이 대비 기본 굵기
  function drawInk(ctx, strokes, k, ox, oy) {
    ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = '#111'; ctx.fillStyle = '#111';
    strokes.forEach(function (s) {
      var pts = s.pts;
      if (pts.length === 1) { ctx.beginPath(); ctx.arc(ox + pts[0].x * k, oy + pts[0].y * k, Math.max(1.2, s.h * PEN_W * k * 0.6), 0, 7); ctx.fill(); }
      for (var i = 1; i < pts.length; i++) {
        ctx.lineWidth = Math.max(1.2, s.h * PEN_W * k * (0.6 + (pts[i].p || 0.5)));
        ctx.beginPath(); ctx.moveTo(ox + pts[i - 1].x * k, oy + pts[i - 1].y * k); ctx.lineTo(ox + pts[i].x * k + 0.01, oy + pts[i].y * k); ctx.stroke();
      }
    });
  }
  function initPad(id) {
    var cv = document.getElementById('cv_' + id);
    if (!cv) return;
    if (!ST.strokes[id]) ST.strokes[id] = [];
    var pad = { pid: null, erasing: false, changed: false, w: 0, h: 0, dpr: 1 };
    PADS[id] = pad;
    pad.redraw = function () {
      var ctx = cv.getContext('2d');
      ctx.setTransform(pad.dpr, 0, 0, pad.dpr, 0, 0);
      ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, pad.w, pad.h);
      drawInk(ctx, strokesOf(id), 1, 0, 0);
    };
    pad.resize = function () {
      var r = cv.getBoundingClientRect();
      pad.w = Math.max(1, Math.round(r.width)); pad.h = Math.max(1, Math.round(r.height));
      pad.dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.round(pad.w * pad.dpr); cv.height = Math.round(pad.h * pad.dpr);
      pad.redraw();
    };
    pad.resize();
    function pos(e) {
      var r = cv.getBoundingClientRect();
      return { x: Math.round((e.clientX - r.left) * 10) / 10, y: Math.round((e.clientY - r.top) * 10) / 10, p: e.pressure > 0 ? Math.round(e.pressure * 100) / 100 : 0.5 };
    }
    function eraseAt(p) {
      var keep = ST.strokes[id].filter(function (s) {
        for (var i = 0; i < s.pts.length; i++) { var dx = s.pts[i].x - p.x, dy = s.pts[i].y - p.y; if (dx * dx + dy * dy < 18 * 18) return false; }
        return true;
      });
      if (keep.length !== ST.strokes[id].length) { ST.strokes[id] = keep; pad.changed = true; }
    }
    cv.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'pen') return;
      e.preventDefault();
      pad.pid = e.pointerId;
      try { cv.setPointerCapture(e.pointerId); } catch (x) {}
      LAST = { id: id, prev: ST.strokes[id].slice() };
      var p = pos(e);
      if (MODE === 'erase') { pad.erasing = true; pad.changed = false; eraseAt(p); }
      else ST.strokes[id].push({ h: pad.h, pts: [p] });
      pad.redraw();
    });
    cv.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'pen' || e.pointerId !== pad.pid) return;
      e.preventDefault();
      var evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
      if (!evs.length) evs = [e];
      if (pad.erasing) evs.forEach(function (ev) { eraseAt(pos(ev)); });
      else { var s = ST.strokes[id][ST.strokes[id].length - 1]; if (s) evs.forEach(function (ev) { s.pts.push(pos(ev)); }); }
      pad.redraw();
    });
    function end(e) {
      if (e.pointerType !== 'pen' || e.pointerId !== pad.pid) return;
      pad.pid = null;
      if (pad.erasing && !pad.changed) LAST = null;
      pad.erasing = false; save(); updProg();
    }
    cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end); cv.addEventListener('lostpointercapture', end);
    cv.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  }
  window.addEventListener('resize', function () { allBoxes().forEach(function (b) { if (PADS[b.id]) PADS[b.id].resize(); }); });

  // ---------- 제출용 합본 이미지 ----------
  function wrap(ctx, text, maxW) {
    var out = [], line = '';
    String(text).split('').forEach(function (ch) {
      if (ctx.measureText(line + ch).width > maxW && line) { out.push(line); line = ch; } else line += ch;
    });
    if (line) out.push(line);
    return out;
  }
  function buildPng() {
    var W = 1000, PX = 40, F = '-apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif', y = 30, ops = [];
    var m = document.createElement('canvas').getContext('2d');
    function text(t, size, bold, color, after) {
      var font = (bold ? 'bold ' : '') + size + 'px ' + F; m.font = font;
      wrap(m, t, W - PX * 2).forEach(function (ln) { ops.push({ t: 't', s: ln, font: font, color: color, y: y + size }); y += Math.round(size * 1.45); });
      y += after || 0;
    }
    function box(b, label) {
      var strokes = strokesOf(b.id), H = 110, bw = W - PX * 2;
      if (label) text(label, 22, false, '#444', 2);
      ops.push({ t: 'b', y: y, h: H, strokes: strokes, bw: bw });
      y += H + 14;
    }
    text('국어 · 먹방 글 읽고 풀기 (100점)', 30, true, '#111', 10);
    QS.forEach(function (q) {
      text(q.no + '. ' + q.stem + ' (' + q.pts + '점)', 24, true, '#111', 4);
      if (q.kind === 'mcq') {
        var pk = ST.pick[q.id];
        text(pk == null ? '고른 답: 없음' : '고른 답: ' + OPT[pk] + ' ' + q.opts[pk], 24, false, '#1a3d99', 14);
      } else if (q.kind === 'pen') {
        q.boxes.forEach(function (b) { box(b, (b.pre || b.post) ? ((b.pre || '') + ' ____ ' + (b.post || '')) : ''); });
      } else {
        q.parts.forEach(function (p) {
          text(p.label + ' (' + p.pts + '점)', 22, true, '#333', 2);
          if (p.choice) { var v = ST.pick.q9a; text(v == null ? '고른 답: 없음' : '고른 답: ○ ' + p.choice[v], 24, false, '#1a3d99', 14); }
          else p.boxes.forEach(function (b) { box(b, b.pre + ' ____ ' + b.post); });
        });
      }
      y += 6;
    });
    var c = document.createElement('canvas'); c.width = W; c.height = y + 20;
    var ctx = c.getContext('2d');
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height);
    ops.forEach(function (o) {
      if (o.t === 't') { ctx.font = o.font; ctx.fillStyle = o.color; ctx.fillText(o.s, PX, o.y); }
      else {
        ctx.strokeStyle = '#9fb0cc'; ctx.lineWidth = 2; ctx.strokeRect(PX, o.y, o.bw, o.h);
        if (!o.strokes.length) { ctx.font = '20px ' + F; ctx.fillStyle = '#999'; ctx.fillText('아직 쓰지 않음', PX + 14, o.y + o.h / 2 + 7); return; }
        var k = o.h / (o.strokes[0].h || 1);
        ctx.save(); ctx.beginPath(); ctx.rect(PX, o.y, o.bw, o.h); ctx.clip();
        o.strokes.forEach(function (s) { drawInk(ctx, [s], o.h / s.h, PX, o.y); });
        ctx.restore();
      }
    });
    return c;
  }
  function dataUrl(c) {
    var d = ''; try { d = c.toDataURL('image/png'); } catch (e) {}
    if (d && d.length <= 1400000) return d;
    d = c.toDataURL('image/jpeg', 0.88);
    return d.length <= 1800000 ? d : c.toDataURL('image/jpeg', 0.74);
  }
  var busy = false;
  function submit() {
    if (busy) return;
    if (!answered()) { alert('아직 답이 없어요. 먼저 풀어 주세요.'); return; }
    busy = true; document.getElementById('btnSub').disabled = true; updSub('⏳ 전송 중…');
    var du = '';
    try { du = dataUrl(buildPng()); } catch (e) {}
    if (!du || du.indexOf('data:image/') !== 0) { busy = false; document.getElementById('btnSub').disabled = false; updSub('이미지를 만들지 못했어요', 'err'); return; }
    fetch(SUBMIT_API, {
      method: 'POST', credentials: 'omit', redirect: 'follow', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ lesson: LESSON, note: '국어 먹방(EBS 초5 [4~6]) 제출', answers: [{ no: NO, data: du }] })
    }).then(function (r) { return r.json(); }).then(function (res) {
      if (!res || !res.ok) throw new Error(res && res.error ? res.error : '알 수 없는 오류');
      ST.sent = hhmm(); save(); busy = false; document.getElementById('btnSub').disabled = false; updSub();
    }).catch(function (err) {
      busy = false; document.getElementById('btnSub').disabled = false;
      updSub('⚠️ 제출 실패: ' + String(err && err.message || err).slice(0, 100) + ' — 잠시 뒤 다시 눌러 주세요.', 'err');
    });
  }

  render();
  getPdf(function (f) { if (f) setPdf(f); });
})();
