// 국어 · 먹방 글 읽고 답하기 (100점 · 80점 통과)
// kor-k2.js(픽토그램 페이지)와 같은 화면: 왼쪽 지문 · 오른쪽 문제 · 펜 필기 · 자동 저장 · 제출.
// 지문(EBS)은 잠근 글로만 들어 있고, 기기마다 한 번 암호를 넣으면 계속 보인다. 쓰기 문제의 정답은 이 파일에 없다.
(function () {
  if (!document.getElementById('korapp')) return;
  var root = document.getElementById('korapp');
  var ENC = {"it":2000000,"s":"bSlUowiul7EczYnONpM56Q==","iv":"m3SThy4akMeAdUQd","d":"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"};
  var KEY_LS = 'kor-meokbang-key';
  var SUBMIT_API = 'https://script.google.com/macros/s/AKfycbyF7P3Kw9PEZ2T6ZIiDnwfsKZNc0z2Laru1H3K5RGd5ejFQWiLC7ZR1vFHxuiVNxIk4/exec';
  var SUBMIT_LESSON = '국어아똥이1226';
  var T = {
    lsk: 'kor-meokbang-v1', submitNo: '국어아똥이1226-p1', submitNote: '국어 먹방 글 읽고 답하기 제출',
    pngTitle: '국어 · 먹방 글 읽고 답하기',
    sourceLine: '출처: 한국교육방송공사(EBS) 문해력 진단평가 초등 5학년 [4~6] 융합 · 지문 원문 그대로'
  };
  var MCQ = [
    { id: 'q1', no: 1, stem: '‘먹방’은 무엇을 줄인 말일까요?', opts: ['먹는 방법', '먹는 방송', '먹는 방', '먹는 방향'] },
    { id: 'q2', no: 2, stem: '혼자 밥 먹을 때 먹방을 틀면 어떤 기분이 들까요?', opts: ['식당에 간 기분', '요리를 잘하게 된 기분', '누군가와 함께 먹는 기분', '운동을 한 기분'] },
    { id: 'q3', no: 3, stem: '최근에 먹방을 못 하게 한 나라는 어디일까요?', opts: ['중국', '일본', '미국', '호주'] },
    { id: 'q4', no: 4, stem: '먹방에 대한 전문가들의 생각은 어떨까요?', opts: ['모두 좋다고 한다', '서로 생각이 다르다', '모두 나쁘다고 한다', '아무도 관심이 없다'] }
  ];
  // pads: id · 앞말(pre) · 뒷말(post) · h(칸 높이)
  var WR = [
    { no: 5, pts: 10, stem: '먹방의 좋은 점을 하나만 쓰세요.', pads: [{ id: 'w5', h: 124 }] },
    { no: 6, pts: 10, stem: '먹방의 나쁜 점을 하나만 쓰세요.', pads: [{ id: 'w6', h: 124 }] },
    { no: 7, pts: 10, stem: '먹방을 보면 왜 많이 먹게 될 수 있을까요?', pads: [{ id: 'w7', h: 124, pre: '왜냐하면', post: '때문이다.' }] },
    { no: 8, pts: 10, stem: '글쓴이가 하고 싶은 말입니다. 빈칸을 채우세요.', pads: [{ id: 'w8a', h: 92, pre: '먹방의', post: '점은 살리고,' }, { id: 'w8b', h: 92, post: '점은 줄이자.' }] }
  ];
  var Q9 = {
    no: 9, pts: 20, stem: '밥 먹을 때 먹방을 봐도 될까요? 순서대로 하나씩 쓰세요.',
    s1: '(1) 내 생각에 ○표 하세요. [4점]', picks: ['봐도 된다', '안 보는 게 좋다'],
    s2: '(2) 왜 그렇게 생각하나요? 글에서 이유를 하나 찾아 쓰세요. [8점]', p2: { id: 'w92', h: 128, pre: '왜냐하면', post: '때문이다.' },
    s3: '(3) 내가 보거나 겪은 일을 하나 쓰세요. [8점]', p3: { id: 'w93', h: 150, pre: '예를 들어' }
  };
  var PADDEF = {};
  WR.forEach(function (w) { w.pads.forEach(function (p) { PADDEF[p.id] = p; }); });
  PADDEF[Q9.p2.id] = Q9.p2; PADDEF[Q9.p3.id] = Q9.p3;
  var PADIDS = Object.keys(PADDEF);
  var OPT = ['①', '②', '③', '④'], TOTALQ = 9, MCQ_PT = 10;
  var SECRET = null;   // 잠금을 푼 뒤 {passage, ans}
  var ST = null, draftSync = null;

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  // ===== 상태 =====
  function loadState() {
    var d = { v: 1, fs: 18, pick: {}, agree: '', strokes: {}, first: null }, s = null;
    PADIDS.forEach(function (id) { d.strokes[id] = []; });
    try { s = JSON.parse(localStorage.getItem(T.lsk) || 'null'); } catch (e) {}
    if (!s || typeof s !== 'object') return d;
    if (typeof s.fs === 'number' && s.fs >= 15 && s.fs <= 24) d.fs = Math.round(s.fs);
    function picks(o) { var r = {}; MCQ.forEach(function (q) { if (o && OPT.indexOf(o[q.id]) >= 0) r[q.id] = o[q.id]; }); return r; }
    d.pick = picks(s.pick);
    if (s.first && typeof s.first === 'object') d.first = picks(s.first);
    if (Q9.picks.indexOf(s.agree) >= 0) d.agree = s.agree;
    PADIDS.forEach(function (id) {
      if (s.strokes && Array.isArray(s.strokes[id])) d.strokes[id] = s.strokes[id].filter(function (st) { return st && st.kind === 'pen' && Array.isArray(st.pts) && st.pts.length; });
    });
    if (typeof s.sentTime === 'string' && /^\d{2}:\d{2}$/.test(s.sentTime)) d.sentTime = s.sentTime;
    return d;
  }
  var saveWarned = false;
  function save() {
    try { localStorage.setItem(T.lsk, JSON.stringify(ST)); } catch (e) {
      if (!saveWarned) { saveWarned = true; alert('이 기기에 저장 공간이 모자라 답을 저장하지 못했어요. 지금 제출하기를 눌러 주세요.'); }
    }
    if (draftSync) draftSync.changed();
    autoTouch();
  }
  function watchDraft() {
    if (!window.StudyDrafts) return;
    draftSync = StudyDrafts.observe({
      id: '2-korean-' + T.lsk,
      active: function () { return true; },
      canApply: function () { return !hasActivePen(); },
      read: function () { return ST; },
      apply: function (draft) { localStorage.setItem(T.lsk, JSON.stringify(draft)); ST = loadState(); renderRight(); autoTouch(); },
      progress: function () { return { done: answeredCount(), total: TOTALQ, submitted: !!subAt(T.submitNo) }; }
    });
  }
  function strokesOf(id) {
    return (ST.strokes[id] || []).filter(function (s) { return s && s.kind === 'pen' && s.pts && s.pts.length; });
  }

  // ===== 지문 잠금 풀기 (PBKDF2 → AES-GCM) =====
  function b64d(s) { return Uint8Array.from(atob(s), function (c) { return c.charCodeAt(0); }); }
  function b64e(a) { return btoa(String.fromCharCode.apply(null, new Uint8Array(a))); }
  function openWithKey(raw) {
    return crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['decrypt'])
      .then(function (k) { return crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64d(ENC.iv) }, k, b64d(ENC.d)); })
      .then(function (buf) { return JSON.parse(new TextDecoder().decode(buf)); });
  }
  function openWithCode(code) {
    var raw;
    return crypto.subtle.importKey('raw', new TextEncoder().encode(code), 'PBKDF2', false, ['deriveBits'])
      .then(function (k) { return crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: b64d(ENC.s), iterations: ENC.it }, k, 256); })
      .then(function (bits) { raw = bits; return openWithKey(bits); })
      .then(function (sec) { try { localStorage.setItem(KEY_LS, b64e(raw)); } catch (e) {} return sec; });
  }
  function opened(sec) { SECRET = sec; paintLeft(); if (ST.first) renderRight(); }
  function tryCode(code) {
    var msg = document.getElementById('lkMsg'), bt = document.getElementById('lkGo');
    code = String(code || '').replace(/\D/g, '');
    if (code.length !== 8) { if (msg) msg.textContent = '숫자 8자리를 넣어 주세요.'; return; }
    if (msg) msg.textContent = '여는 중…';
    if (bt) bt.disabled = true;
    openWithCode(code).then(opened).catch(function () {
      if (msg) msg.textContent = '암호가 맞지 않아요. 다시 넣어 주세요.';
      if (bt) bt.disabled = false;
    });
  }
  function bootLock() {
    var m = /[#&]k=(\d{8})(?:&|$)/.exec(location.hash);
    if (m) { try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} }
    var saved = null;
    try { saved = localStorage.getItem(KEY_LS); } catch (e) {}
    var p = saved ? Promise.resolve().then(function () { return openWithKey(b64d(saved)); }) : Promise.reject(new Error('none'));
    p.then(opened).catch(function () { if (m) tryCode(m[1]); });
  }

  // ===== 필기(펜 전용) 공통 =====
  var MODE = 'pen';                  // 'pen' | 'erase'
  var PEN_W = 2.8 / 260;             // 펜 굵기(칸 높이 1 기준)
  // ── 펜 굵기(가늘게/보통/굵게): 새 획에만 적용되고, 기존 획은 각자 저장된 sw로 그대로 그려짐 ──
  var SUBJ_PEN_W = 3.2 / 420;        // 논술형·서술형(.subjpen, 높이 420) 전용 기본 굵기(보통 ≈ 3.2~3.5px)
  var PEN_SIZES = { thin: 0.6, normal: 1, thick: 1.45 };
  var PEN_SIZE_KEY = 'penSize';
  var PEN_SIZE_LABEL = { thin: '가늘게', normal: '보통', thick: '굵게' };
  var penSize = (function () { try { var v = localStorage.getItem(PEN_SIZE_KEY); return PEN_SIZES[v] ? v : 'normal'; } catch (e) { return 'normal'; } })();
  function penSizeMul() { return PEN_SIZES[penSize] || 1; }
  function padBaseW(canvas) { return (canvas && canvas.closest && canvas.closest('.subjpen')) ? SUBJ_PEN_W : PEN_W; }
  function penSizeChipsHtml() {
    var h = '<span class="psize" role="group" aria-label="펜 굵기">';
    ['thin', 'normal', 'thick'].forEach(function (k) {
      var on = penSize === k;
      h += '<button type="button" class="psb' + (on ? ' on' : '') + '" data-psize="' + k + '" aria-pressed="' + (on ? 'true' : 'false') + '" title="펜 굵기 ' + PEN_SIZE_LABEL[k] + '"><i class="psdot"></i>' + PEN_SIZE_LABEL[k] + '</button>';
    });
    return h + '</span>';
  }
  function syncPenSizeUI() {
    document.querySelectorAll('.psize [data-psize]').forEach(function (b) {
      var on = b.getAttribute('data-psize') === penSize;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }
  document.addEventListener('click', function (e) {
    var b = (e.target && e.target.closest) ? e.target.closest('.psize [data-psize]') : null;
    if (!b) return;
    e.preventDefault();
    var v = b.getAttribute('data-psize');
    if (!PEN_SIZES[v]) return;
    penSize = v;
    try { localStorage.setItem(PEN_SIZE_KEY, v); } catch (x) {}
    syncPenSizeUI();
  });
  var RULE_STEP = 41;                // 옅은 줄 노트 선 간격(css px)
  var SUBJ_RULE_STEP = RULE_STEP * 0.7; // 논술형·서술형(.subjpen) 칸은 줄 간격 70% (52 → 36.4px)
  var ERASE_R = 14;                  // 지우개 반경(css px)
  var UNDO = {};                     // padId -> strokes 스냅샷 배열
  var PADS = {};                     // padId -> pad

  function clamp01(x, lo, hi) { return x < lo ? lo : (x > hi ? hi : x); }
  function segDist(px, py, ax, ay, bx, by) {
    var dx = bx - ax, dy = by - ay, len = dx * dx + dy * dy;
    var t = len ? Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / len)) : 0;
    var cx = ax + t * dx, cy = ay + t * dy;
    return Math.sqrt((px - cx) * (px - cx) + (py - cy) * (py - cy));
  }
  // 점을 '칸 높이 1' 기준 단위로 저장: v = y/h (0..1), u = x/h (0..가로/세로)
  function padPos(e, r) {
    var h = r.height || 1;
    var u = clamp01((e.clientX - r.left) / h, 0, (r.width || h) / h);
    var v = clamp01((e.clientY - r.top) / h, 0, 1);
    var p = (e.pointerType === 'pen' && e.pressure > 0) ? Math.min(1, e.pressure) : 0.5;
    return { u: Math.round(u * 10000) / 10000, v: Math.round(v * 10000) / 10000, p: Math.round(p * 100) / 100 };
  }
  function strokeK(s, W, H) { return Math.min(H, W / (s.ar || (W / H || 1))); }
  function paintInk(ctx, strokes, W, H) {
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    strokes.forEach(function (s) {
      var k = strokeK(s, W, H), col = s.color || '#111111';
      ctx.strokeStyle = col; ctx.fillStyle = col;
      var pts = s.pts, w0 = (s.w || PEN_W) * (s.sw || 1);
      if (pts.length === 1) {
        ctx.beginPath();
        ctx.arc(pts[0].u * k, pts[0].v * k, Math.max(1.1, w0 * k * (0.6 + (pts[0].p || 0.5)) / 2), 0, Math.PI * 2);
        ctx.fill();
      }
      for (var i = 1; i < pts.length; i++) {
        var a = pts[i - 1], b = pts[i];
        ctx.lineWidth = Math.max(1.1, w0 * k * (0.6 + (b.p || 0.5)));
        ctx.beginPath();
        ctx.moveTo(a.u * k, a.v * k);
        ctx.lineTo(b.u * k + 0.01, b.v * k);
        ctx.stroke();
      }
    });
  }

  // ===== 화면 뼈대 =====
  function skeleton() {
    root.innerHTML = '<div class="kx mview-pass">'
      + '<div class="bar">'
      +   '<a class="home" href="home.html?kid=2">← 공부 미션</a>'
      +   '<h1>📝 국어 · 먹방 글 읽고 답하기</h1>'
      +   '<span class="hbadge">100점 만점 · 80점이면 통과</span>'
      + '</div>'
      + '<div class="msw" id="msw" role="tablist" aria-label="보기 전환">'
      +   '<button type="button" class="mswb on" id="mswPass" data-view="passage" role="tab" aria-selected="true">📖 지문 보기</button>'
      +   '<button type="button" class="mswb" id="mswQuiz" data-view="quiz" role="tab" aria-selected="false">✏️ 문제 보기</button>'
      + '</div>'
      + '<div class="main">'
      +   '<div class="left">'
      +     '<div class="ltool"><span>글자 크기</span>'
      +       '<button type="button" class="fsbt" id="fsDown" aria-label="글자 작게">A−</button>'
      +       '<span class="fsval" id="fsVal">18px</span>'
      +       '<button type="button" class="fsbt" id="fsUp" aria-label="글자 크게">A+</button>'
      +       '<span class="srcmini">출처: EBS 문해력 진단평가 초등 5학년 · 지문 원문 그대로</span>'
      +     '</div>'
      +     '<div class="lscroll" id="lscroll"></div>'
      +   '</div>'
      +   '<div class="right" id="right"></div>'
      + '</div></div>';
    document.querySelectorAll('.mswb').forEach(function (bt) { bt.onclick = function () { setMobileView(bt.getAttribute('data-view')); }; });
    document.getElementById('fsDown').onclick = function () { setFontSize(ST.fs - 1); };
    document.getElementById('fsUp').onclick = function () { setFontSize(ST.fs + 1); };
    paintLeft();
    setFontSize(ST.fs);
  }
  function paintLeft() {
    var h = '<div class="phead"><span class="tag big">EBS 초등 문해력 · [4~6] 융합 · 먹방</span><div class="pttl">다음 글을 읽고 물음에 답하세요.</div></div><div class="pbox">';
    if (SECRET) h += '<div class="pass">' + SECRET.passage.map(function (p) { return '<p>' + p + '</p>'; }).join('') + '</div>';
    else h += '<form class="lock" id="lkForm"><b>🔒 지문 암호를 넣어 주세요</b><p>이 기기에서 처음 한 번만 넣으면 다음부터는 바로 보여요.</p>'
      + '<input id="lkIn" inputmode="numeric" autocomplete="off" maxlength="8" placeholder="숫자 8자리" aria-label="지문 암호 숫자 8자리">'
      + '<button type="submit" id="lkGo">지문 열기</button><div class="lkmsg" id="lkMsg" aria-live="polite"></div></form>';
    h += '</div><div class="lfoot">' + esc(T.sourceLine) + '</div>';
    document.getElementById('lscroll').innerHTML = h;
    var f = document.getElementById('lkForm');
    if (f) f.onsubmit = function (e) { e.preventDefault(); tryCode(document.getElementById('lkIn').value); };
  }
  function setFontSize(v) {
    ST.fs = Math.max(15, Math.min(24, Math.round(v)));
    var ls = document.getElementById('lscroll');
    if (ls) ls.style.setProperty('--pfs', ST.fs + 'px');
    var fv = document.getElementById('fsVal');
    if (fv) fv.textContent = ST.fs + 'px';
    save();
  }
  var MVIEW = 'passage';
  function setMobileView(v) {
    if (v !== 'passage' && v !== 'quiz') return;
    MVIEW = v;
    var kx = document.querySelector('.kx');
    if (kx) {
      kx.classList.toggle('mview-pass', v === 'passage');
      kx.classList.toggle('mview-quiz', v === 'quiz');
    }
    document.querySelectorAll('.mswb').forEach(function (bt) {
      var on = bt.getAttribute('data-view') === v;
      bt.classList.toggle('on', on);
      bt.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    // 숨겨져 있던 동안 크기가 잡히지 않았던 필기 캔버스를 다시 재고 기존 획을 다시 그린다
    if (v === 'quiz') {
      requestAnimationFrame(function () { requestAnimationFrame(padResizeAll); });
      setTimeout(padResizeAll, 80);
    }
  }

  // ===== 오른쪽(문제) =====
  function wrDone(w) { return w.pads.every(function (p) { return strokesOf(p.id).length; }); }
  function q9Done() { return !!(ST.agree && strokesOf('w92').length && strokesOf('w93').length); }
  function missing() {
    var m = [];
    MCQ.forEach(function (q) { if (!ST.pick[q.id]) m.push(q.no + '번'); });
    WR.forEach(function (w) { if (!wrDone(w)) m.push(w.no + '번'); });
    if (!q9Done()) m.push('9번');
    return m;
  }
  function answeredCount() { return TOTALQ - missing().length; }
  function mcqScore(p) { var n = 0; MCQ.forEach(function (q) { if (p[q.id] === SECRET.ans[q.id]) n += MCQ_PT; }); return n; }
  function pt(n) { return '<span class="qpts">[' + n + '점]</span>'; }
  function mcqHtml(q) {
    var pick = ST.pick[q.id] || '', show = !!(ST.first && SECRET), good = show && pick === SECRET.ans[q.id];
    var h = '<div class="card qcard" id="card_' + q.id + '"><div class="qhead"><span class="qno">' + q.no + '</span><span class="qs">' + q.stem + '</span>' + pt(MCQ_PT);
    if (show) h += '<span class="qm ' + (good ? 'o">✓ 맞았어요' : 'x">✗ 다시 보기') + '</span>';
    h += '</div><div class="opts">';
    q.opts.forEach(function (t, i) {
      var o = OPT[i], on = pick === o;
      h += '<button type="button" class="opt' + (on ? (show ? (good ? ' ans' : ' bad') : ' sel') : '') + '" data-q="' + q.id + '" data-o="' + o + '" aria-pressed="' + on + '"><span class="oc">' + o + '</span><span class="ot">' + t + '</span></button>';
    });
    h += '</div>';
    if (show && !good) h += '<div class="expl ex"><b>글에서 다시 찾아 골라 봐요.</b></div>';
    return h + '</div>';
  }
  function toolHtml() {
    return '<div class="pentools"><button type="button" data-act="pen">✏️ 펜</button><button type="button" data-act="erase">🧽 지우개</button>' + penSizeChipsHtml() + '</div>';
  }
  function cvHtml(p, label) { return '<div class="penwrap"><canvas id="cv_' + p.id + '" style="height:' + p.h + 'px" role="img" aria-label="' + label + ' 답안 칸"></canvas>'; }
  function ptool(ids) { return '<span class="ptool"><button type="button" data-act="undo" data-pad="' + ids + '" aria-label="되돌리기">↶</button><button type="button" data-act="clear" data-pad="' + ids + '">지우기</button></span>'; }
  function padHtml(p, label) {
    return (p.pre ? '<div class="say">' + p.pre + '</div>' : '') + cvHtml(p, label) + (p.post ? '<span class="post">' + p.post + '</span>' : '') + '</div>';
  }
  function badge(no) { return '<span class="qms"><span class="qm none" id="badge_' + no + '"></span></span>'; }
  function wrHtml(w) {
    var ids = w.pads.map(function (p) { return p.id; }).join(','), body;
    if (w.pads.length === 2) body = '<div class="inrow">' + w.pads.map(function (p) { return (p.pre ? '<span>' + p.pre + '</span>' : '') + cvHtml(p, w.no + '번') + '</div><span>' + p.post + '</span>'; }).join('') + '</div>';
    else body = padHtml(w.pads[0], w.no + '번');
    return '<div class="card scard shcard"><div class="qhead"><span class="qno sh">' + w.no + '</span><span class="qs">' + w.stem + '</span>' + pt(w.pts) + badge(w.no) + ptool(ids) + '</div>' + body + '</div>';
  }
  function step(t, p) { return '<div class="step"><span>' + t + '</span>' + (p ? ptool(p.id) : '') + '</div>'; }
  function q9Html() {
    return '<div class="card scard"><div class="qhead"><span class="qno sub">9</span><span class="qs">' + Q9.stem + '</span>' + pt(20) + badge(9) + '</div>'
      + step(Q9.s1) + '<div class="opts">'
      + Q9.picks.map(function (t) { var on = ST.agree === t; return '<button type="button" class="opt ag' + (on ? ' sel' : '') + '" data-agree="' + t + '" aria-pressed="' + on + '"><span class="ot">' + t + '</span><span class="oc">' + (on ? '○' : '&nbsp;') + '</span></button>'; }).join('')
      + '</div>' + step(Q9.s2, Q9.p2) + padHtml(Q9.p2, '9번 (2)') + step(Q9.s3, Q9.p3) + padHtml(Q9.p3, '9번 (3)') + '</div>';
  }
  function sect(n, t, s) { return '<div class="sect"><span class="sectn">' + n + '</span><b>' + t + '</b><small>' + s + '</small></div>'; }
  function renderRight() {
    finishPens();
    var rt = document.getElementById('right'), y = rt.scrollTop;
    rt.innerHTML = '<div class="rprog"><div class="rprogtop"><b>진행 · 자동 저장됨</b><span id="progTxt"></span></div><div class="pbar"><i id="pfill"></i></div>' + '<div class="rtoolrow">' + toolHtml() + autoStatHtml() + '</div></div>'
      + sect('1', '글에서 찾아 고르기 (40점)', '') + MCQ.map(mcqHtml).join('')
      + sect('2', '한 가지씩 쓰기 (40점)', '펜으로만 써져요') + WR.map(wrHtml).join('')
      + sect('3', '내 생각 쓰기 (20점)', '') + q9Html()
      + '<div class="card fcard"><div class="ftitle">📤 제출하기</div><div class="fmiss" id="fmiss"></div><div id="expArea"></div></div>';
    rt.querySelectorAll('.opt[data-q]').forEach(function (bt) {
      bt.onclick = function () { var q = bt.getAttribute('data-q'), o = bt.getAttribute('data-o'); ST.pick[q] = ST.pick[q] === o ? '' : o; save(); renderRight(); };
    });
    rt.querySelectorAll('[data-agree]').forEach(function (bt) {
      bt.onclick = function () { var v = bt.getAttribute('data-agree'); ST.agree = ST.agree === v ? '' : v; save(); renderRight(); };
    });
    PADS = {};
    PADIDS.forEach(initPad);
    rt.querySelectorAll('[data-act]').forEach(function (bt) {
      bt.onclick = function () {
        var act = bt.getAttribute('data-act');
        if (act === 'pen' || act === 'erase') { MODE = act; syncMode(); return; }
        var ids = bt.getAttribute('data-pad').split(',');
        if (act === 'clear' && (!ids.some(function (id) { return strokesOf(id).length; }) || !confirm('쓴 글씨를 전부 지울까요?'))) return;
        if (act === 'undo') { if (ids.indexOf(LASTPAD) >= 0 && (UNDO[LASTPAD] || []).length) ids = [LASTPAD]; else ids = ids.filter(function (id) { return (UNDO[id] || []).length; }).slice(-1); }
        ids.forEach(function (id) {
          var hh = UNDO[id] = UNDO[id] || [];
          if (act === 'undo') ST.strokes[id] = hh.pop().slice();
          else { hh.push(ST.strokes[id].slice()); if (hh.length > 60) hh.shift(); ST.strokes[id] = []; }
          PADS[id].redraw();
        });
        save(); updateProgress();
      };
    });
    syncMode();
    updateProgress();
    renderExpArea();
    rt.scrollTop = y;
  }
  function syncMode() {
    document.querySelectorAll('.pentools [data-act="pen"]').forEach(function (b) { b.classList.toggle('on', MODE === 'pen'); });
    document.querySelectorAll('.pentools [data-act="erase"]').forEach(function (b) { b.classList.toggle('on', MODE === 'erase'); });
  }
  var LASTPAD = '';
  function updatePadUI(id) { LASTPAD = id; }
  function updateProgress() {
    var miss = missing(), n = TOTALQ - miss.length;
    document.getElementById('progTxt').textContent = n + ' / ' + TOTALQ + ' 완료';
    document.getElementById('pfill').style.width = Math.round(n / TOTALQ * 100) + '%';
    document.getElementById('fmiss').textContent = miss.length ? '남은 문제: ' + miss.join(', ') : '9문제 모두 풀었어요! 🎉';
    [5, 6, 7, 8, 9].forEach(function (no) {
      var ok = miss.indexOf(no + '번') < 0, b = document.getElementById('badge_' + no);
      if (b) { b.className = 'qm ' + (ok ? 'o' : 'none'); b.textContent = ok ? '✓' : '안 씀'; }
    });
  }

  // ===== 필기 칸 =====
  function initPad(id) {
    var canvas = document.getElementById('cv_' + id);
    if (!canvas) return;
    if (!ST.strokes[id]) ST.strokes[id] = [];
    var pad = { id: id, canvas: canvas, cw: 0, ch: 0, dpr: 1, pid: null, erasing: false, eraseChanged: false };
    PADS[id] = pad;

    pad.redraw = function () {
      if (!canvas.width || !canvas.height) return;
      var ctx = canvas.getContext('2d');
      ctx.setTransform(pad.dpr, 0, 0, pad.dpr, 0, 0);
      ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, pad.cw, pad.ch);
      // 옅은 줄 노트 선 (논술형·서술형 .subjpen 칸은 70% 간격: 52 → 36.4px, 픽셀 경계에 맞춰 반올림)
      ctx.strokeStyle = '#e6ebf2'; ctx.lineWidth = 1;
      var isSubj = !!(canvas.closest && canvas.closest('.subjpen'));
      var step = isSubj ? SUBJ_RULE_STEP : RULE_STEP;
      for (var li = 1; ; li++) {
        var y = Math.round(step * li);
        if (y >= pad.ch - 8) break;
        ctx.beginPath(); ctx.moveTo(0, y + 0.5); ctx.lineTo(pad.cw, y + 0.5); ctx.stroke();
      }
      paintInk(ctx, strokesOf(id), pad.cw, pad.ch);
    };
    pad.resize = function () {
      var r = canvas.getBoundingClientRect();
      pad.cw = Math.max(1, Math.round(r.width)); pad.ch = Math.max(1, Math.round(r.height));
      pad.dpr = Math.min(window.devicePixelRatio || 1, 2);
      var pw = Math.round(pad.cw * pad.dpr), ph = Math.round(pad.ch * pad.dpr);
      if (canvas.width !== pw) canvas.width = pw;
      if (canvas.height !== ph) canvas.height = ph;
      pad.redraw();
    };
    pad.resize();

    function pos(e) { return padPos(e, canvas.getBoundingClientRect()); }
    function snap() { var hh = UNDO[id] = UNDO[id] || []; hh.push(ST.strokes[id].slice()); if (hh.length > 60) hh.shift(); }
    function eraseAt(p) {
      var r = canvas.getBoundingClientRect(), W = r.width || 1, H = r.height || 1;
      var keep = ST.strokes[id].filter(function (s) {
        var k = strokeK(s, W, H), px = p.u * k, py = p.v * k, pts = s.pts || [];
        for (var i = 0; i < pts.length; i++) {
          var a = pts[Math.max(0, i - 1)], b = pts[i];
          if (segDist(px, py, a.u * k, a.v * k, b.u * k, b.v * k) <= ERASE_R) return false;
        }
        return true;
      });
      if (keep.length !== ST.strokes[id].length) { ST.strokes[id] = keep; pad.eraseChanged = true; }
    }

    canvas.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'pen') return; // 펜만 글씨 — 손가락·마우스는 그리지도, 상태를 건드리지도 않는다
      e.preventDefault();
      if (pad.pid !== null) finishPen(); // 이전 획의 pointerup을 놓쳤어도 새 펜 입력을 막지 않는다(먹통 방지)
      pad.pid = e.pointerId;
      try { canvas.setPointerCapture(e.pointerId); } catch (x) {}
      var p = pos(e), r = canvas.getBoundingClientRect();
      if (MODE === 'erase') {
        pad.erasing = true; pad.eraseChanged = false;
        snap(); eraseAt(p); pad.redraw();
      } else {
        snap();
        ST.strokes[id].push({ kind: 'pen', color: '#111111', w: 3 / (r.height || 124), sw: penSizeMul(), ar: (r.width || 1) / (r.height || 1), pts: [p] });
        pad.redraw();
      }
    });

    canvas.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'pen' || e.pointerId !== pad.pid) return;
      e.preventDefault();
      var evs = e.getCoalescedEvents ? e.getCoalescedEvents() : null;
      if (!evs || !evs.length) evs = [e];
      if (pad.erasing) {
        evs.forEach(function (ev) { eraseAt(pos(ev)); });
        pad.redraw();
      } else if (ST.strokes[id].length) {
        var curS = ST.strokes[id][ST.strokes[id].length - 1];
        evs.forEach(function (ev) { curS.pts.push(pos(ev)); });
        pad.redraw();
      }
    });

    function finishPen() {
      if (pad.pid === null) return;
      if (pad.erasing) {
        if (!pad.eraseChanged) { var hh = UNDO[id]; if (hh && hh.length) hh.pop(); }
        else save();
      } else save();
      pad.pid = null; pad.erasing = false; pad.eraseChanged = false;
      updatePadUI(id); updateProgress();
    }
    pad.finishPen = finishPen;
    function end(e) {
      if (e.pointerType !== 'pen' || e.pointerId !== pad.pid) return;
      finishPen();
    }
    canvas.addEventListener('pointerup', end);
    canvas.addEventListener('pointercancel', end);
    canvas.addEventListener('lostpointercapture', end);
    canvas.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  }
  function hasActivePen() {
    return Object.keys(PADS).some(function (id) { return PADS[id] && PADS[id].pid !== null; });
  }
  function finishPens(pointerId) {
    Object.keys(PADS).forEach(function (kid) {
      var p = PADS[kid];
      if (!p || !p.finishPen) return;
      if (pointerId === undefined || p.pid === pointerId) p.finishPen();
    });
  }
  window.addEventListener('pointerup', function (e) { if (e.pointerType === 'pen') finishPens(e.pointerId); });
  window.addEventListener('pointercancel', function (e) { if (e.pointerType === 'pen') finishPens(e.pointerId); });
  window.addEventListener('blur', function () { finishPens(); });
  window.addEventListener('pagehide', function () { finishPens(); autoFlushHidden(); });
  document.addEventListener('visibilitychange', function () { if (document.hidden) { finishPens(); autoFlushHidden(); } });

  var RPT = null;
  function padResizeAll() {
    Object.keys(PADS).forEach(function (id) { var p = PADS[id]; if (p && p.canvas && p.canvas.isConnected) p.resize(); });
  }
  window.addEventListener('resize', function () { clearTimeout(RPT); RPT = setTimeout(padResizeAll, 150); });
  window.addEventListener('orientationchange', function () { setTimeout(padResizeAll, 250); });

  // ===== 답안 이미지 · 제출 =====
  var subBusy = false, subErr = '';
  function fmtNow() {
    var d = new Date();
    function p(n) { return ('0' + n).slice(-2); }
    return d.getFullYear() + '. ' + p(d.getMonth() + 1) + '. ' + p(d.getDate()) + '. ' + p(d.getHours()) + ':' + p(d.getMinutes());
  }
  function wrapLines(ctx, text, maxW, font) {
    ctx.font = font;
    var out = [], parts = String(text).split('\n');
    parts.forEach(function (para) {
      var l = '';
      for (var i = 0; i < para.length; i++) {
        var t = l + para[i];
        if (ctx.measureText(t).width > maxW && l) { out.push(l); l = para[i]; } else l = t;
      }
      out.push(l);
    });
    return out;
  }
  function mcqLine(p) {
    return MCQ.map(function (q) { var v = p[q.id] || '안 고름'; return q.no + '번 ' + v + (SECRET ? (v === SECRET.ans[q.id] ? ' ✓' : ' ✗') : ''); }).join('  ·  ') + (SECRET ? '   → ' + mcqScore(p) + ' / 40점' : '');
  }
  function buildCombinedPng() {
    var W = 1000, PX = 40, F = '-apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif';
    var scratch = document.createElement('canvas').getContext('2d'), items = [], y = 28;
    function addText(text, font, color, lh, after) {
      var lines = wrapLines(scratch, text, W - PX * 2, font);
      items.push({ t: 'text', lines: lines, font: font, color: color, lh: lh, y: y });
      y += lines.length * lh + (after || 0);
    }
    function addHead(text) { items.push({ t: 'head', text: text, y: y }); y += 42; }
    function addPad(p) {
      var strokes = strokesOf(p.id), box = { t: 'box', x: PX, y: y, w: W - PX * 2, h: 90, strokes: [], text: '' };
      if (p.pre) { addText(p.pre, '22px ' + F, '#33405a', 30, 2); box.y = y; }
      if (!strokes.length) box.text = '아직 쓰지 않음';
      else {
        var minU = 1e9, minV = 1e9, maxU = -1e9, maxV = -1e9;
        strokes.forEach(function (st) { st.pts.forEach(function (q) { minU = Math.min(minU, q.u); maxU = Math.max(maxU, q.u); minV = Math.min(minV, q.v); maxV = Math.max(maxV, q.v); }); });
        var bw = Math.max(maxU - minU, 0.06), bh = Math.max(maxV - minV, 0.06), aw = W - PX * 2 - 40, k = Math.min(aw / bw, 360 / bh, p.h * 1.6);
        box.k = k; box.minU = minU; box.minV = minV; box.strokes = strokes; box.dw = bw * k; box.aw = aw; box.h = Math.max(90, Math.round(bh * k + 60));
      }
      items.push(box); y += box.h + 8;
      if (p.post) addText(p.post, '22px ' + F, '#33405a', 30, 2);
      y += 10;
    }
    addText(T.pngTitle, 'bold 32px ' + F, '#1d2430', 44, 4);
    addText('100점 만점 · 80점이면 통과 · ' + fmtNow(), '21px ' + F, '#5a6577', 30, 10);
    addText('고르기: ' + mcqLine(ST.pick), 'bold 23px ' + F, '#2d5bb8', 34, 4);
    if (ST.first) addText('처음 제출 때 고른 답: ' + mcqLine(ST.first), '21px ' + F, '#5a6577', 30, 4);
    addText('쓰기 60점: 채점 대기', 'bold 23px ' + F, '#b0305a', 34, 16);
    WR.forEach(function (w) { addHead(w.no + '번  [' + w.pts + '점]'); addText(w.stem, '23px ' + F, '#33405a', 33, 8); w.pads.forEach(addPad); y += 10; });
    addHead('9번  [20점]'); addText(Q9.stem, '23px ' + F, '#33405a', 33, 8);
    addText(Q9.s1, '22px ' + F, '#33405a', 32, 2); addText('○ ' + (ST.agree || '아직 고르지 않음'), 'bold 24px ' + F, '#1d2430', 36, 10);
    addText(Q9.s2, '22px ' + F, '#33405a', 32, 6); addPad(Q9.p2);
    addText(Q9.s3, '22px ' + F, '#33405a', 32, 6); addPad(Q9.p3);
    addText(T.sourceLine + ' · study-pad', '18px ' + F, '#7a8499', 26, 0);
    y += 28;
    var c = document.createElement('canvas');
    c.width = W; c.height = Math.ceil(y);
    var ctx = c.getContext('2d');
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height);
    ctx.textBaseline = 'top';
    items.forEach(function (it) {
      if (it.t === 'text') {
        ctx.font = it.font; ctx.fillStyle = it.color;
        it.lines.forEach(function (ln, i) { ctx.fillText(ln, PX, it.y + i * it.lh); });
      } else if (it.t === 'head') {
        ctx.font = 'bold 27px ' + F; ctx.fillStyle = '#1d2430';
        ctx.fillText(it.text, PX, it.y);
      } else if (it.t === 'box') {
        ctx.fillStyle = '#fbfcfe'; ctx.fillRect(it.x, it.y, it.w, it.h);
        ctx.strokeStyle = '#cfd6e3'; ctx.lineWidth = 2; ctx.strokeRect(it.x + 1, it.y + 1, it.w - 2, it.h - 2);
        if (it.text) {
          ctx.font = '22px ' + F; ctx.fillStyle = '#9aa4b5'; ctx.textBaseline = 'middle';
          ctx.fillText(it.text, it.x + it.w / 2 - ctx.measureText(it.text).width / 2, it.y + it.h / 2);
          ctx.textBaseline = 'top';
        } else {
          var k = it.k, ox = it.x + 20 + Math.max(0, (it.aw - it.dw) / 2) - it.minU * k, oy = it.y + 30 - it.minV * k;
          ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = '#111111'; ctx.fillStyle = '#111111';
          it.strokes.forEach(function (s) {
            var pts = s.pts, w0 = (s.w || PEN_W) * (s.sw || 1);
            if (pts.length === 1) {
              ctx.beginPath();
              ctx.arc(ox + pts[0].u * k, oy + pts[0].v * k, Math.max(1.6, w0 * k * (0.6 + (pts[0].p || 0.5)) / 2), 0, Math.PI * 2);
              ctx.fill();
            }
            for (var i = 1; i < pts.length; i++) {
              var a = pts[i - 1], b = pts[i];
              ctx.lineWidth = Math.max(1.6, w0 * k * (0.6 + (b.p || 0.5)));
              ctx.beginPath();
              ctx.moveTo(ox + a.u * k, oy + a.v * k);
              ctx.lineTo(ox + b.u * k + 0.01, oy + b.v * k);
              ctx.stroke();
            }
          });
        }
      }
    });
    return c;
  }
  function hhmmNow() {
    var d = new Date();
    function p(n) { return ('0' + n).slice(-2); }
    return p(d.getHours()) + ':' + p(d.getMinutes());
  }
  function subAt(no) {
    if (ST.sentTime) return ST.sentTime;
    try {
      var v = JSON.parse(localStorage.getItem('sp-korsub-' + no) || 'null');
      if (v && typeof v.at === 'string') return v.at.slice(0, 5);
    } catch (e) {}
    return '';
  }
  function setSubAt(no) {
    var at = hhmmNow();
    try { localStorage.setItem('sp-korsub-' + no, JSON.stringify({ at: at, ts: new Date().toISOString() })); } catch (e) {}
    return at;
  }
  function canvasDataUrlForSubmit(c) {
    var png = '';
    try { png = c.toDataURL('image/png'); } catch (e) {}
    if (png && png.length <= 1400000) return png;
    var d = c.toDataURL('image/jpeg', 0.88);
    if (d.length <= 1800000) return d;
    d = c.toDataURL('image/jpeg', 0.74);
    if (d.length <= 1800000) return d;
    var c2 = document.createElement('canvas');
    c2.width = Math.max(1, Math.round(c.width * 0.75)); c2.height = Math.max(1, Math.round(c.height * 0.75));
    var x2 = c2.getContext('2d');
    x2.fillStyle = '#fff'; x2.fillRect(0, 0, c2.width, c2.height);
    x2.drawImage(c, 0, 0, c2.width, c2.height);
    return c2.toDataURL('image/jpeg', 0.8);
  }
  function renderExpArea() {
    var area = document.getElementById('expArea'), at = subAt(T.submitNo), h;
    if (!area) return;
    h = '<div class="expwrap"><div class="expbar"><button type="button" class="go subbtn" id="btnSubmit"' + (subBusy ? ' disabled' : '') + '>' + (subBusy ? '⏳ 보내는 중…' : at ? '📤 다시 제출하기' : '📤 제출하기') + '</button></div>';
    if (subBusy) h += '<div class="substat busy">⏳ 보내는 중…</div>';
    else if (subErr) h += '<div class="substat err">⚠️ 제출 실패: ' + esc(subErr) + ' · 잠시 뒤 다시 눌러 주세요.</div>';
    else if (at) h += '<div class="substat ok">✅ 제출 완료! (' + esc(at) + ')' + (ST.first && SECRET ? ' · 고르기 ' + mcqScore(ST.first) + ' / 40점 · 쓰기 60점은 채점을 기다려요' : ' · 채점을 기다려요') + '</div>';
    else h += '<div class="substat">아직 제출 전이에요. 다 풀면 눌러 주세요.</div>';
    area.innerHTML = h + '</div>';
    document.getElementById('btnSubmit').onclick = onSubmit;
  }
  function onSubmit() {
    if (subBusy) return;
    finishPens();
    var miss = missing(), dataUrl = '';
    if (miss.length === TOTALQ) { alert('아직 푼 문제가 없어요.'); return; }
    if (miss.length && !confirm('아직 안 푼 문제가 있어요: ' + miss.join(', ') + '\n\n그래도 제출할까요?')) return;
    subBusy = true; subErr = '';
    renderExpArea();
    var sentPick = JSON.parse(JSON.stringify(ST.pick));
    try { dataUrl = canvasDataUrlForSubmit(buildCombinedPng()); } catch (e) {}
    if (dataUrl.indexOf('data:image/') !== 0) { subBusy = false; subErr = '이미지를 만들지 못했어요'; renderExpArea(); return; }
    fetch(SUBMIT_API, {
      method: 'POST', credentials: 'omit', redirect: 'follow',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ lesson: SUBMIT_LESSON, note: T.submitNote, answers: [{ no: T.submitNo, data: dataUrl }] })
    })
      .then(function (r) { return r.json(); })
      .then(function (res) {
        if (!res || !res.ok) throw new Error(res && res.error ? res.error : '알 수 없는 오류');
        ST.sentTime = setSubAt(T.submitNo);
        if (!ST.first) ST.first = sentPick;
        save(); autoNoteSubmitted(T.submitNo);
        subBusy = false; renderRight();
      })
      .catch(function (err) { subBusy = false; subErr = String(err && err.message || '네트워크 오류').slice(0, 120); renderExpArea(); });
  }

  // ===== ☁️ 자동 임시 저장 (-진행임시) · kor-k2.js 와 같은 방식 =====
  var AUTO_DELAY = 6000, AUTO_RETRY = 12000, AUTO_STORE = 'sp-korauto-';
  var autoTimer = null, autoBusy = false, autoAgain = false, autoLast = {}, autoView = { state: 'idle', at: '' };
  function autoStatusText() {
    if (autoView.state === 'wait') return '☁️ 바뀐 내용 저장 준비 중… (6초 뒤 전송)';
    if (autoView.state === 'busy') return '☁️ 자동 저장 전송 중…';
    if (autoView.state === 'ok') return '☁️ 자동 저장됨 ' + (autoView.at || '');
    if (autoView.state === 'err') return '⚠️ 자동 저장 실패 · 잠시 뒤 재시도 예정';
    return '☁️ 바뀌면 6초 뒤 자동 저장돼요';
  }
  function autoStatHtml() {
    var cls = 'autostat' + (autoView.state === 'err' ? ' err' : (autoView.state === 'ok' ? ' ok' : ''));
    return '<div class="autoline"><span class="' + cls + '" id="autoStat">' + esc(autoStatusText()) + '</span></div>';
  }
  function autoRenderStat() {
    var el = document.getElementById('autoStat');
    if (!el) return;
    el.textContent = autoStatusText();
    el.className = 'autostat' + (autoView.state === 'err' ? ' err' : (autoView.state === 'ok' ? ' ok' : ''));
  }
  function autoSetView(state, at) { autoView = { state: state, at: at || '' }; autoRenderStat(); }
  function autoReadLast(no) {
    if (autoLast[no]) return autoLast[no];
    try { var v = JSON.parse(localStorage.getItem(AUTO_STORE + no) || 'null'); if (v && typeof v.sig === 'string') autoLast[no] = v; } catch (e) {}
    return autoLast[no] || null;
  }
  function autoWriteLast(no, sig, at) {
    autoLast[no] = { sig: sig, at: at };
    try { localStorage.setItem(AUTO_STORE + no, JSON.stringify(autoLast[no])); } catch (e) {}
  }
  function autoStable(v) {
    if (v === null || typeof v !== 'object') return JSON.stringify(v);
    if (Array.isArray(v)) return '[' + v.map(autoStable).join(',') + ']';
    return '{' + Object.keys(v).sort().map(function (k) { return JSON.stringify(k) + ':' + autoStable(v[k]); }).join(',') + '}';
  }
  function autoSigNow() {
    // 글자 크기(fs)·최종 제출 표시(sentTime·submitted)처럼 답안 내용이 아닌 값은 빼고 비교한다.
    var o = {};
    Object.keys(ST).forEach(function (k) { if (k !== 'fs' && k !== 'sentTime' && k !== 'submitted' && k !== 'first') o[k] = ST[k]; });
    var s = autoStable(o), h = 2166136261;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = (h + ((h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24))) >>> 0; }
    return h.toString(16) + ':' + s.length;
  }
  function autoHasContent() { return !!ST.agree || MCQ.some(function (q) { return ST.pick[q.id]; }) || PADIDS.some(function (id) { return strokesOf(id).length; }); }
  function autoTouch() {
    if (!T || !ST) return;
    if (!autoHasContent()) { if (autoTimer) { clearTimeout(autoTimer); autoTimer = null; } return; }
    var last = autoReadLast(T.submitNo), sig = autoSigNow();
    if (last && last.sig === sig) return; // 같은 내용(sameHash)은 다시 안 보냄
    if (autoTimer) clearTimeout(autoTimer);
    autoSetView('wait');
    autoTimer = setTimeout(function () { autoTimer = null; autoUpload(); }, AUTO_DELAY);
  }
  function autoScheduleRetry(no) {
    if (autoTimer) clearTimeout(autoTimer);
    autoTimer = setTimeout(function () { autoTimer = null; if (T && T.submitNo === no) autoUpload(); }, AUTO_RETRY);
  }
  function autoUpload() {
    if (!T || !ST || !autoHasContent()) return;
    var no = T.submitNo, lesson = SUBMIT_LESSON, note = T.submitNote + ' · 자동 임시 저장';
    var sig = autoSigNow(), last = autoReadLast(no);
    if (last && last.sig === sig) { autoSetView('ok', last.at || ''); return; }
    if (autoBusy) { autoAgain = true; return; }
    var dataUrl = '';
    try { dataUrl = canvasDataUrlForSubmit(buildCombinedPng()); } catch (e) { dataUrl = ''; }
    if (!dataUrl || dataUrl.indexOf('data:image/') !== 0) { autoSetView('err'); autoScheduleRetry(no); return; }
    autoBusy = true; autoAgain = false;
    autoSetView('busy');
    var at = hhmmNow();
    fetch(SUBMIT_API, {
      method: 'POST', credentials: 'omit', redirect: 'follow',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ lesson: lesson, note: note, answers: [{ no: no + '-진행임시', data: dataUrl }] })
    })
      .then(function (r) { return r.json(); })
      .then(function (res) {
        if (!res || !res.ok) throw new Error(res && res.error ? res.error : '알 수 없는 오류');
        autoBusy = false;
        autoWriteLast(no, sig, at);
        if (T && T.submitNo === no && autoSigNow() === sig) autoSetView('ok', at);
        if (autoAgain) { autoAgain = false; autoTouch(); }
      })
      .catch(function () {
        autoBusy = false;
        autoSetView('err');
        autoScheduleRetry(no);
      });
  }
  function autoFlushHidden() {
    if (autoTimer && !autoBusy) { clearTimeout(autoTimer); autoTimer = null; autoUpload(); }
  }
  function autoBootTab() {
    if (!T || !ST) return;
    var last = autoReadLast(T.submitNo);
    if (last && last.sig === autoSigNow()) autoSetView('ok', last.at || '');
    else if (autoHasContent()) autoSetView(autoTimer ? 'wait' : 'idle');
    else autoSetView('idle');
  }
  function autoNoteSubmitted(no) {
    if (autoTimer) { clearTimeout(autoTimer); autoTimer = null; }
    var at = hhmmNow();
    autoWriteLast(no, autoSigNow(), at);
    if (T && T.submitNo === no) autoSetView('ok', at);
  }

  // ===== 스타일 (kor-k2.js 와 동일 + 잠금 칸) =====
  var CSS = [
    '*{box-sizing:border-box}',
    'html,body{height:100%}',
    'body{margin:0;font-family:-apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;background:#eef1f6;color:#1d2430;-webkit-text-size-adjust:100%}',
    '#korapp{height:100%}',
    '.kx{display:flex;flex-direction:column;height:100vh;height:100dvh}',
    '.bar{display:flex;align-items:center;gap:8px;padding:calc(8px + env(safe-area-inset-top)) 12px 8px;background:#fff;border-bottom:1px solid #dde3ec;flex-wrap:wrap}',
    '.bar h1{font-size:19px;margin:0 4px 0 0;white-space:nowrap}',
    '.home{font-size:14px;color:#2d5bb8;text-decoration:none;font-weight:700;white-space:nowrap}',
    '.tag{font-size:13px;font-weight:800;padding:3px 9px;border-radius:12px;background:#eaf0fc;color:#2d5bb8;white-space:nowrap}',
    '.tag.big{font-size:13.5px;display:inline-block}',
    '.hbadge{margin-left:auto;background:#e8f7ed;color:#145c2e;font-size:12.5px;font-weight:900;padding:5px 10px;border-radius:10px;line-height:1.3;border:1.5px solid #9ad4ae}',
    '.main{flex:1;display:flex;min-height:0}',
    '.left{flex:0 0 48%;display:flex;flex-direction:column;min-width:0;border-right:2px solid #d6dce6;background:#f4f6fa}',
    '.ltool{display:flex;align-items:center;gap:6px;padding:6px 10px;background:#fff;border-bottom:1px solid #dde3ec;flex-wrap:wrap}',
    '.ltool span{font-size:13px;color:#5a6577}',
    '.ltool .fsbt{font:inherit;font-size:15px;font-weight:800;min-width:46px;padding:5px 10px;border-radius:12px;border:2px solid #d2d9e5;background:#fff;color:#1d2430}',
    '.ltool .fsval{font-size:14px;font-weight:800;color:#2d5bb8;min-width:46px;text-align:center}',
    '.ltool .srcmini{margin-left:auto;font-size:12px;color:#7a8499;line-height:1.3;max-width:50%;text-align:right}',
    '.lscroll{--pfs:18px;flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:14px 16px 70px;min-height:0}',
    '.phead{margin-bottom:10px}',
    '.pttl{font-size:19px;font-weight:800;margin-top:8px}',
    '.pbox{background:#fff;border:1.5px solid #cfd6e3;border-radius:16px;padding:12px 18px 16px;box-shadow:0 2px 8px rgba(20,30,60,.06)}',
    '.plabel{display:inline-block;font-size:var(--pfs);font-weight:900;color:#2d5bb8;background:#eaf0fc;border-radius:8px;padding:0 8px;margin:6px 0 6px;line-height:1.5}',
    '.plabel.na{color:#a35d00;background:#fff3d6}',
    '.pass p{font-size:var(--pfs);line-height:1.9;margin:0 0 .5em;text-indent:1em;word-break:keep-all;letter-spacing:.005em}',
    '.pass p:last-child{margin-bottom:0}',
    '.hl{text-decoration:underline;text-decoration-thickness:1.6px;text-underline-offset:4px;background:#fff6d8;border-radius:3px}',
    '.hl .sym{color:#2d5bb8;font-weight:900;margin-right:2px}',
    '.jaryo{margin-top:14px;background:#fff;border:1.5px solid #cfd6e3;border-radius:16px;padding:10px 12px 12px;box-shadow:0 2px 8px rgba(20,30,60,.06)}',
    '.jbar{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px}',
    '.jttl{font-size:14.5px;font-weight:800;color:#33405a}',
    '.jbar button{font:inherit;font-size:13px;font-weight:800;padding:4px 10px;border-radius:12px;border:2px solid #d2d9e5;background:#fff;color:#1d2430;white-space:nowrap}',
    '.jwin{border:1.5px solid #9aa4b5;border-radius:10px;overflow:hidden;background:#eceff4}',
    '.jchrome{display:flex;justify-content:space-between;gap:8px;background:#dfe4ec;padding:6px 10px;font-size:12.5px;color:#33405a;font-weight:700;flex-wrap:wrap}',
    '.jpost{background:#fff;margin:6px;border-radius:8px;padding:10px 12px}',
    '.jpttl{font-size:calc(var(--pfs) * .95);font-weight:900;border-bottom:1.5px dashed #b9c2d0;padding-bottom:6px;word-break:keep-all}',
    '.jpinfo{display:flex;justify-content:space-between;gap:8px;font-size:calc(var(--pfs) * .74);color:#5a6577;padding:5px 0;border-bottom:1.5px dashed #b9c2d0;flex-wrap:wrap}',
    '.jptxt{font-size:calc(var(--pfs) * .9);line-height:1.85;padding-top:7px;word-break:keep-all}',
    '.jcmts{background:#fff;margin:0 6px 6px;border-radius:8px;padding:8px 12px 10px}',
    '.jc{display:block;font-size:calc(var(--pfs) * .88);line-height:1.8;padding:4px 0;word-break:keep-all}',
    '.jc.re{padding-left:20px}',
    '.jc .ret{color:#7a8499;font-weight:800;margin-right:4px}',
    '.jcn{font-weight:900;margin-right:6px}',
    '.av{display:inline-flex;align-items:center;justify-content:center;width:1.55em;height:1.55em;border-radius:50%;font-size:.78em;font-weight:900;color:#fff;margin-right:5px;vertical-align:-0.25em}',
    '.av0{background:#3b6fd8}.av1{background:#2e9d53}.av2{background:#d9822b}.av3{background:#b0305a}',
    '.jm{font-weight:900;color:#2d5bb8;margin-right:1px}',
    '.jwin u{text-decoration:underline;text-decoration-thickness:1.4px;text-underline-offset:3px}',
    '.lfoot{margin:16px 2px 0;font-size:12.5px;color:#7a8499;line-height:1.5}',
    '.right{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:12px 14px 48px;min-width:0}',
    '.rprog{position:sticky;top:0;z-index:6;margin:-12px -14px 10px;padding:10px 14px 9px;background:#eef1f6;border-bottom:1px solid #dde3ec}',
    '.rprogtop{display:flex;justify-content:space-between;font-size:14.5px;font-weight:800;margin-bottom:5px}',
    '.rprogtop span{color:#2d5bb8}',
    '.pbar{height:10px;border-radius:6px;background:#dde3ec;overflow:hidden}',
    '.pbar i{display:block;height:100%;background:#3b6fd8;border-radius:6px;transition:width .2s}',
    '.autoline{margin-top:2px;text-align:right;line-height:1.2}',
    '.autostat{font-size:11.5px;font-weight:700;color:#5a6577}',
    '.autostat.ok{color:#1b6e2a}',
    '.autostat.err{color:#b42318}',
    '.sect{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap;margin:14px 2px 8px}',
    '.sect .sectn{font-size:12.5px;font-weight:900;color:#fff;background:#1d2430;padding:2px 8px;border-radius:10px;letter-spacing:.02em}',
    '.sect b{font-size:17px}',
    '.sect small{font-size:12.5px;color:#5a6577}',
    '.card{background:#fff;border-radius:16px;padding:14px 14px 16px;box-shadow:0 2px 8px rgba(20,30,60,.07);border:3px solid transparent;margin-bottom:12px}',
    '.qhead{display:flex;align-items:center;gap:7px;flex-wrap:wrap;margin-bottom:8px}',
    '.qno{display:inline-flex;align-items:center;justify-content:center;min-width:30px;height:30px;border-radius:50%;background:#1d2430;color:#fff;font-size:16px;font-weight:900;padding:0 6px}',
    '.qno.sub{background:#2d5bb8}',
    '.qno.sh{background:#0f766e}',
    '.qtag.sh{background:#e6f5f1;color:#0f6b5c}',
    '.shpt{color:#b0305a;font-weight:900}',
    '.qorig{font-size:12.5px;font-weight:700;color:#5a6577}',
    '.qtag{font-size:12.5px;font-weight:800;padding:3px 9px;border-radius:12px;background:#eaf0fc;color:#2d5bb8}',
    '.qtag.lit{background:#fdeef3;color:#b0305a}',
    '.qpts{font-size:12.5px;font-weight:900;padding:3px 8px;border-radius:12px;background:#fff3d6;color:#7a4b00;white-space:nowrap}',
    '.qm{margin-left:auto;font-size:12.5px;font-weight:800;padding:3px 9px;border-radius:12px;white-space:nowrap}',
    '.qms{margin-left:auto;display:inline-flex;gap:5px;align-items:center;flex-wrap:wrap}',
    '.qms .qm{margin-left:0}',
    '.qm.o{background:#e8f7ed;color:#1e6b3a}',
    '.qm.x{background:#fdecec;color:#9c1f1f}',
    '.qm.none{background:#f1f3f7;color:#6a7488}',
    '.qm.sc{background:#eef1f6;color:#5a6577}',
    '.qm.sc.on{background:#e8f0ff;color:#2d5bb8}',
    '.qstem{font-size:16.5px;font-weight:800;line-height:1.55;margin-bottom:10px;word-break:keep-all}',
    '.qstem.sp{font-size:15.5px;font-weight:700;line-height:1.65;color:#243044;background:#f6f8fc;border-radius:12px;padding:10px 12px;margin-bottom:10px}',
    '.opts{display:flex;flex-direction:column;gap:7px}',
    '.opt{display:flex;align-items:flex-start;gap:8px;width:100%;text-align:left;font:inherit;font-size:15.5px;line-height:1.55;padding:10px 11px;border-radius:12px;border:2px solid #d2d9e5;background:#fff;color:#1d2430;word-break:keep-all}',
    '.opt .oc{font-size:17px;font-weight:900;line-height:1.35;flex:0 0 auto}',
    '.opt .ot{flex:1;min-width:0}',
    '.opt.sel{border-color:#3b6fd8;background:#eaf0fc}',
    '.opt.ans{border-color:#2e9d53;background:#e8f7ed}',
    '.opt.bad{border-color:#d32f2f;background:#fdecec}',
    '.obadge{flex:0 0 auto;font-size:11.5px;font-weight:900;padding:2px 7px;border-radius:10px;margin-top:2px;white-space:nowrap}',
    '.okb{background:#2e9d53;color:#fff}',
    '.nob{background:#d32f2f;color:#fff}',
    '.expl{margin-top:10px;padding:10px 12px;border-radius:12px;font-size:14.5px;line-height:1.6;word-break:keep-all}',
    '.expl.eo{background:#e8f7ed;color:#1e5b35}',
    '.expl.ex{background:#fdecec;color:#8a1c1c}',
    '.expl b{display:block;margin-bottom:2px}',
    '.rubble{margin:8px 0 8px;background:#f6f8fc;border:1.5px solid #dbe3f0;border-radius:12px;padding:9px 11px}',
    '.rbh{font-size:13px;font-weight:900;color:#2d5bb8;margin-bottom:5px;display:flex;justify-content:space-between;gap:6px;flex-wrap:wrap}',
    '.rbh small{font-weight:800;color:#5a6577;font-size:12px}',
    '.rblist{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px}',
    '.rblist li{display:flex;flex-direction:column;gap:4px;font-size:14.5px;line-height:1.5;font-weight:700;color:#243044;word-break:keep-all}',
    '.rbrow1{display:flex;gap:7px;align-items:flex-start}',
    '.rbex{margin-left:29px;font-size:13.5px;line-height:1.55;font-weight:600;color:#2f4368;background:#eaf1ff;border-left:3px solid #8fb0ee;border-radius:0 9px 9px 0;padding:6px 9px;word-break:keep-all}',
    '.rbex b{color:#2d5bb8;font-weight:900;margin-right:4px}',
    '.rbi{flex:0 0 auto;display:inline-flex;align-items:center;justify-content:center;min-width:22px;height:22px;border-radius:50%;background:#eaf0fc;color:#2d5bb8;font-size:12px;font-weight:900}',
    '.rbt{flex:1;min-width:0}',
    '.rbw{flex:0 0 auto;font-size:12px;font-weight:900;background:#fff3d6;color:#7a4b00;border-radius:8px;padding:1px 6px;white-space:nowrap;margin-top:1px}',
    '.exview{margin:8px 0 6px;border:1.5px dashed #c7d2e4;border-radius:12px;background:#fbfcff}',
    '.exview summary{cursor:pointer;list-style:none;padding:9px 12px;font-size:14px;font-weight:800;color:#2d5bb8;user-select:none;-webkit-user-select:none}',
    '.exview summary::-webkit-details-marker{display:none}',
    '.exview summary::after{content:" ▾";color:#7a8499}',
    '.exview[open] summary::after{content:" ▴"}',
    '.exbody{padding:0 12px 10px;border-top:1px dashed #d8e0ee}',
    '.extopic{font-size:12.5px;font-weight:900;color:#5a6577;margin:7px 0 3px}',
    '.extext{font-size:14px;line-height:1.6;color:#243044;background:#fff;border:1.5px solid #e3e9f2;border-radius:10px;padding:8px 10px;word-break:keep-all}',
    '.penwrap{position:relative;border:2px solid #cfd6e3;border-radius:12px;background:#fff;overflow:hidden;margin-top:6px}',
    '.penwrap canvas{display:block;width:100%;height:280px;background:#fff;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}',
    '.penwrap.subjpen canvas{height:420px}',
    '.pentools{display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-top:6px}',
    '.pentools button{font:inherit;font-size:14px;font-weight:700;padding:7px 12px;border-radius:12px;border:2px solid #d2d9e5;background:#fff;color:#1d2430}',
    '.pentools button.on{border-color:#1d2430;background:#1d2430;color:#fff}',
    '.pstat{margin-left:auto;font-size:12.5px;font-weight:800;color:#2d5bb8;white-space:nowrap}',
    '.pentools .psize{display:inline-flex;align-items:center;gap:3px;padding:2px 3px;border:1.5px solid #d2d9e5;border-radius:999px;background:#f7f9fc;flex:0 0 auto;max-width:100%}',
    '.pentools .psize .psb{display:inline-flex;align-items:center;gap:4px;min-height:0;padding:5px 8px;border:0;border-radius:999px;background:transparent;font-size:12px;font-weight:800;line-height:1;color:#4a5568;white-space:nowrap}',
    '.pentools .psize .psb.on{background:#1d2430;color:#fff}',
    '.pentools .psize .psdot{display:inline-block;flex:0 0 auto;border-radius:50%;background:currentColor}',
    '.pentools .psize .psb[data-psize="thin"] .psdot{width:3px;height:3px}',
    '.pentools .psize .psb[data-psize="normal"] .psdot{width:5px;height:5px}',
    '.pentools .psize .psb[data-psize="thick"] .psdot{width:8px;height:8px}',
    '.penhint{font-size:12.5px;color:#7a8499;margin-top:5px;line-height:1.4}',
    '.selfchk{margin-top:9px;border-top:1.5px dashed #d8dfeb;padding-top:8px}',
    '.sc-h{display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:5px}',
    '.sc-h b{font-size:13.5px;color:#33405a}',
    '.sc-h span{font-size:12.5px;font-weight:900;color:#2d5bb8;background:#eaf0fc;border-radius:10px;padding:2px 8px}',
    '.sck{display:flex;align-items:flex-start;gap:8px;width:100%;text-align:left;font:inherit;font-size:13.5px;line-height:1.45;color:#33405a;background:#fff;border:2px solid #d2d9e5;border-radius:11px;padding:8px 10px;margin-top:5px;word-break:keep-all}',
    '.sck .box{flex:0 0 auto;font-size:17px;line-height:1.2;font-weight:900;color:#7a8499}',
    '.sck .sct{flex:1;min-width:0}',
    '.sck .sct b{font-weight:900;color:#1d2430}',
    '.sck .sct em{font-style:normal;font-weight:900;color:#7a4b00;font-size:12px;white-space:nowrap}',
    '.sck.on{border-color:#2e9d53;background:#e8f7ed}',
    '.sck.on .box{color:#1e8a45}',
    '.sck.on .sct b{color:#1e5b35}',
    '.fcard{border-color:#d2d9e5}',
    '.ftitle{font-size:18px;font-weight:900;margin-bottom:4px}',
    '.fdesc{font-size:13.5px;color:#5a6577;line-height:1.5;margin-bottom:6px}',
    '.fmiss{font-size:13.5px;font-weight:800;color:#a35d00;margin:2px 0}',
    'button.go{width:100%;border:0;border-radius:14px;background:#1d2430;color:#fff;font-size:18px;font-weight:800;padding:13px;margin-top:10px;font-family:inherit}',
    'button.go.gray{background:#e4e8ef;color:#1d2430}',
    '.result{margin-top:12px;padding:12px 13px;border-radius:14px;background:#f6f8fc;border:2px solid #dde3ec}',
    '.scorebar{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-bottom:4px}',
    '.sbox{min-width:0;background:#fff;border:2px solid #dde3ec;border-radius:12px;padding:8px 10px;display:flex;flex-direction:column;gap:2px}',
    '.sbox span{font-size:12px;font-weight:800;color:#5a6577}',
    '.sbox b{font-size:18px;font-weight:900;color:#2d5bb8;white-space:nowrap}',
    '.sbox.tot{border-color:#c7d2e4;background:#eef3fc}',
    '.sbox.tot b{color:#b0305a}',
    '.tnote{font-size:12px;color:#7a8499;line-height:1.45;margin-bottom:4px}',
    '.rbig{font-size:16px;font-weight:800;display:flex;justify-content:space-between;align-items:center;margin:8px 0 6px;gap:8px}',
    '.rbig b{font-size:24px;color:#b0305a}',
    '.rbig b.allok{color:#1e8a45}',
    '.rrow{display:flex;gap:8px;align-items:center;font-size:15px;font-weight:700;padding:6px 8px;border-radius:10px;margin-top:4px}',
    '.rrow.ok{background:#e8f7ed;color:#1e5b35}',
    '.rrow.no{background:#fdecec;color:#8a1c1c}',
    '.rrow .rn{min-width:44px}',
    '.rrow .rn small{font-size:11.5px;font-weight:900;color:#7a4b00;background:#fff3d6;border-radius:8px;padding:1px 4px;margin-left:2px}',
    '.rrow .rp{flex:1}',
    '.rrow .rc{font-weight:900;white-space:nowrap}',
    '.rexp{margin-top:5px;padding:8px 10px;border-radius:10px;font-size:13.5px;line-height:1.55;word-break:keep-all}',
    '.rexp b{display:block;font-size:13px;margin-bottom:2px}',
    '.rexp.ok{background:#eff9f2;color:#1e5b35}',
    '.rexp.no{background:#fdf0f0;color:#8a1c1c}',
    '.rexps{margin-top:6px}',
    '.rsubj{margin-top:8px;font-size:14px;color:#33405a;line-height:1.5}',
    '.rpending{margin-top:8px;padding:9px 11px;border-radius:10px;background:#fff;border:1.5px dashed #cfd8e6;font-size:13.5px;font-weight:700;color:#33405a;line-height:1.55;word-break:keep-all}',
    '.rbtable{margin-top:12px;padding:10px 11px 8px;border-radius:14px;background:#f1f4fa;border:2px solid #d3dcea}',
    '.rbttl{font-size:16px;font-weight:900;margin-bottom:3px}',
    '.rbttl small{font-size:12px;font-weight:800;color:#5a6577}',
    '.rbguide{font-size:12.5px;font-weight:800;color:#7a4b00;background:#fff3d6;border-radius:9px;padding:5px 8px;margin:5px 0 6px;line-height:1.45}',
    '.rblegend{font-size:12px;color:#5a6577;margin-bottom:6px;line-height:1.5}',
    '.rblegend b{color:#243044}',
    '.rbq{background:#fff;border:1.5px solid #dde3ec;border-radius:12px;padding:9px 10px;margin-top:8px}',
    '.rbqh{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:5px}',
    '.rbqh b{font-size:14px}',
    '.rbselfsum{font-size:12px;font-weight:800;color:#5a6577;background:#eef1f6;border-radius:9px;padding:2px 7px}',
    '.rbsum{margin-left:auto;font-size:13px;font-weight:900;color:#2d5bb8;background:#eaf0fc;border-radius:9px;padding:2px 7px;white-space:nowrap}',
    '.rbrow{border-top:1px dashed #e0e6f0;padding:7px 0 5px}',
    '.rbrow:first-of-type{border-top:0}',
    '.rbe{display:flex;align-items:flex-start;gap:6px;font-size:13.5px;font-weight:700;line-height:1.45;color:#243044;word-break:keep-all}',
    '.rbe .rbw{margin-top:2px}',
    '.rbself{flex:0 0 auto;font-size:11.5px;font-weight:900;border-radius:8px;padding:2px 6px;background:#eef1f6;color:#7a8499;white-space:nowrap}',
    '.rbself.on{background:#e8f7ed;color:#1e6b3a}',
    '.rbctl{display:flex;align-items:center;gap:5px;margin-top:5px;flex-wrap:wrap}',
    '.rbchips{display:inline-flex;gap:4px}',
    '.rbchips button{font:inherit;font-size:13px;font-weight:900;min-width:34px;padding:5px 8px;border-radius:9px;border:2px solid #d2d9e5;background:#fff;color:#5a6577;white-space:nowrap;line-height:1.2}',
    '.rbchips button.on[data-v="o"]{border-color:#1e8a45;background:#e8f7ed;color:#1e5b35}',
    '.rbchips button.on[data-v="t"]{border-color:#c27a00;background:#fff3d6;color:#7a4b00}',
    '.rbchips button.on[data-v="x"]{border-color:#d32f2f;background:#fdecec;color:#8a1c1c}',
    '.rstate{margin-left:auto;font-size:12px;font-weight:900;color:#7a8499;white-space:nowrap}',
    '.rstate.on{color:#1e5b35}',
    '.rbfb{margin-top:6px}',
    '.rbfb .fbn{font-size:11.5px;font-weight:800;color:#7a8499;display:block;margin-bottom:3px}',
    '.rbfb textarea{width:100%;min-height:44px;resize:vertical;font:inherit;font-size:13.5px;line-height:1.5;padding:7px 9px;border-radius:10px;border:2px solid #d2d9e5;background:#fbfcfe;color:#1d2430}',
    '.rbfb textarea:focus{outline:none;border-color:#3b6fd8;background:#fff}',
    '.bncard{border:2px dashed #e0c26a;background:#fffdf4}',
    '.qno.bn{background:#9a6700}',
    '.qtag.bn{background:#fff3d6;color:#7a4b00}',
    '.bnnote{display:inline-block;font-size:12.5px;font-weight:900;color:#7a4b00;background:#fff3d6;border:1.5px solid #f0d48a;border-radius:10px;padding:4px 9px;margin-bottom:8px}',
    '.partlab{display:inline-block;font-size:13.5px;font-weight:900;color:#b0305a;background:#fdeef3;border-radius:8px;padding:2px 8px;margin:9px 0 4px}',
    '.qstem.sp>.partlab:first-child{margin-top:0}',
    '.rblist li.rbgrp{font-size:12.5px;font-weight:900;color:#b0305a;padding:4px 0 0}',
    '.rbgrp{font-size:12.5px;font-weight:900;color:#b0305a;margin:7px 0 1px;padding-top:6px;border-top:1px dashed #e6d3da}',
    '.rbrow+.rbgrp{border-top:1px dashed #e6d3da}',
    '.bonuschips button.on{border-color:#9a6700;background:#fff3d6;color:#7a4b00}',
    '@media (min-width:820px){.scorebar{grid-template-columns:repeat(3,minmax(0,1fr))}}',
    '@media (max-width:819px){.sbox b{font-size:15.5px;white-space:normal;line-height:1.25}}',
    '.expwrap{margin-top:12px}',
    '.expbar{display:flex;align-items:stretch;gap:10px;flex-wrap:wrap}',
    '.expbar .go{margin-top:0}',
    '.expbar .go.subbtn{flex:1 1 260px;width:auto;padding:12px 16px;font-size:16px;border-radius:14px;background:#1e8a45;color:#fff;font-weight:900;border:2px solid #1e8a45;font-family:inherit}',
    '.expbar .go.subbtn:disabled{opacity:.65}',
    'a.go.dlbtn,button.go.dlbtn{display:block;text-decoration:none;text-align:center;flex:1 1 200px;width:auto;padding:12px 16px;font-size:15px;margin-top:0;border-radius:14px;background:#fff;color:#2d5bb8;font-weight:800;border:2px solid #2d5bb8;font-family:inherit;cursor:pointer}',
    '.substat{margin-top:8px;font-size:13.5px;font-weight:800;line-height:1.45;color:#5a6577;word-break:keep-all}',
    '.substat.busy{color:#8a5a00}',
    '.substat.ok{color:#145c2e}',
    '.substat.err{color:#9c1f1f}',
    '.expimg{display:block;width:100%;height:auto;border-radius:12px;border:2px solid #cfd6e3;background:#fff;margin-top:10px}',
    '.passbadge{margin:10px 0 2px;padding:11px 12px;border-radius:14px;border:2px solid #cfd6e3;background:#fff;display:flex;flex-direction:column;gap:4px}',
    '.passbadge .pbkick{font-size:12px;font-weight:800;color:#5a6577}',
    '.passbadge .pbmain{font-size:18px;font-weight:900;line-height:1.35;word-break:keep-all}',
    '.passbadge .pbnote{font-size:13px;font-weight:700;color:#33405a;line-height:1.5;word-break:keep-all}',
    '.passbadge.progress{background:#f6f8fc;border-color:#cfd8e6}',
    '.passbadge.progress .pbmain{color:#33405a}',
    '.passbadge.pass,.passbadge.retestpass{background:#e8f7ed;border-color:#2e9d53}',
    '.passbadge.pass .pbmain,.passbadge.retestpass .pbmain{color:#145c2e}',
    '.passbadge.retry{background:#fff3d6;border-color:#e0a800}',
    '.passbadge.retry .pbmain{color:#7a4b00}',
    '.pblinks{display:flex;flex-wrap:wrap;gap:6px;margin-top:5px;align-items:center}',
    '.pblinks:empty{display:none}',
    '.pblinks>span{font-size:11.5px;font-weight:900;color:#7a8499}',
    'a.rjl{font-size:12.5px;font-weight:800;color:#2d5bb8;background:#eaf0fc;border:1.5px solid #c7d6f5;border-radius:10px;padding:4px 9px;text-decoration:none;line-height:1.3}',
    '.retrywrap{margin-top:12px;padding:10px 11px 4px;border-radius:14px;background:#fff8e8;border:2px solid #ecd28a}',
    '.retryttl{font-size:16px;font-weight:900;color:#7a4b00;margin-bottom:2px}',
    '.retryttl small{display:block;font-size:12px;font-weight:800;color:#8a6a1f;margin-top:2px;line-height:1.4}',
    '.retrybox{background:#fff;border:1.5px solid #ecd28a;border-radius:12px;padding:9px 10px 10px;margin-top:8px}',
    '.retrybox.done{border-color:#9ad4ae;background:#fbfffc}',
    '.rbhead{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:5px}',
    '.rbtag{font-size:11.5px;font-weight:900;color:#fff;background:#b06a00;border-radius:9px;padding:2px 7px;white-space:nowrap}',
    '.retrybox.done .rbtag{background:#1e8a45}',
    '.rbhead b{font-size:14px}',
    '.rnow{margin-left:auto;font-size:12px;font-weight:900;border-radius:9px;padding:2px 7px;white-space:nowrap;background:#fff3d6;color:#7a4b00}',
    '.rnow.bad{background:#fdecec;color:#9c1f1f}',
    '.rnow.ok{background:#e8f7ed;color:#145c2e}',
    '.retrybox .rpart{display:flex;align-items:flex-start;gap:6px;font-size:13px;font-weight:700;line-height:1.45;color:#243044;word-break:keep-all}',
    '.rmodes{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-top:7px}',
    '.rmlab{font-size:12px;font-weight:900;color:#5a6577}',
    '.rmode{font:inherit;font-size:13px;font-weight:800;padding:6px 10px;border-radius:10px;border:2px solid #d2d9e5;background:#fff;color:#5a6577;line-height:1.2}',
    '.rmode.on{border-color:#b06a00;background:#fff3d6;color:#7a4b00}',
    '.rmsg{margin-top:7px;padding:8px 10px;border-radius:10px;font-size:13.5px;font-weight:700;line-height:1.55;word-break:keep-all}',
    '.rmsg.missmsg{background:#eef6ff;color:#1f4a86;border:1.5px solid #c7d9f5}',
    '.rmsg.fixmsg{background:#f0faf3;color:#1e5b35;border:1.5px solid #bfe3cc}',
    '.rmsg.okmsg{background:#e8f7ed;color:#145c2e;border:1.5px solid #9ad4ae}',
    '.rwlab{display:flex;align-items:baseline;justify-content:space-between;gap:6px;flex-wrap:wrap;margin-top:8px}',
    '.rwlab b{font-size:13.5px;color:#1d2430}',
    '.rwlab small{font-size:11.5px;color:#7a8499}',
    '.penwrap.rwpen{margin-top:4px}',
    '.penwrap.rwpen canvas{height:170px}',
    '.rtools button{font-size:13px;padding:6px 10px}',
    '.rhintbox{margin-top:7px}',
    '.rhintbox .fbn{font-size:12px;font-weight:800;color:#33405a;display:block;margin-bottom:3px}',
    'textarea.rhint{width:100%;min-height:106px;resize:vertical;font:inherit;font-size:14px;line-height:1.5;padding:8px 10px;border-radius:10px;border:2px solid #bfe3cc;background:#fbfffc;color:#1d2430}',
    'textarea.rhint:focus{outline:none;border-color:#2e9d53;background:#fff}',
    '.rbtns{display:flex;gap:8px;margin-top:9px}',
    'button.rdonebtn{flex:1;font:inherit;font-size:15px;font-weight:900;padding:11px 12px;border-radius:12px;border:0;background:#1e8a45;color:#fff;line-height:1.25}',
    '.rnote2{margin-top:6px;font-size:12px;color:#7a8499;line-height:1.45;word-break:keep-all}',
    '.rbtn{font:inherit;font-size:14px;font-weight:900;padding:9px 12px;border-radius:12px;border:2px solid #2d5bb8;background:#eaf0fc;color:#2d5bb8;line-height:1.25}',
    '.retryrow{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:8px}',
    '.retryrow .rnote{font-size:12px;color:#5a6577;line-height:1.4}',
    '.card,.retrybox,.rbq,.passbadge{scroll-margin-top:74px}',
    '.seedbox{margin:0 0 9px;background:#f2fbf5;border:1.5px solid #c7e6d0;border-radius:12px;padding:9px 10px}',
    '.seedh{display:flex;align-items:baseline;gap:6px;flex-wrap:wrap;margin-bottom:6px}',
    '.seedh b{font-size:13.5px;color:#1e6b3a}',
    '.seedh small{font-size:11.5px;color:#5a6577;font-weight:700}',
    '.seeds{display:flex;flex-direction:column;gap:6px}',
    '.seedrow{display:flex;align-items:center;gap:6px;flex-wrap:wrap}',
    '.seedbtn{display:flex;align-items:flex-start;gap:8px;flex:1 1 140px;min-width:0;width:auto;text-align:left;font:inherit;font-size:14.5px;line-height:1.5;padding:9px 11px;border-radius:11px;border:2px solid #cfe5d6;background:#fff;color:#1d2430;word-break:keep-all}',
    '.seedlnk{flex:0 0 auto;display:inline-flex;align-items:center;justify-content:center;padding:4px 8px;font-size:11.5px;font-weight:900;color:#1e6b3a;background:#fff;border:1.5px solid #9ad4ae;border-radius:999px;white-space:nowrap;text-decoration:none;line-height:1.2}',
    '.seedlnk:active,.seedlnk:focus-visible{background:#e8f7ed;outline:none}',
    '.seedbtn .seedn{flex:0 0 auto;display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:50%;background:#e3f4e8;color:#1e6b3a;font-size:12px;font-weight:900;margin-top:1px}',
    '.seedbtn .seedt{flex:1;min-width:0}',
    '.seedchk{flex:0 0 auto;font-size:11.5px;font-weight:900;color:#fff;background:#1e8a45;border-radius:9px;padding:2px 6px;white-space:nowrap;margin-top:2px}',
    '.seedbtn.on{border-color:#1e8a45;background:#e8f7ed}',
    '.seedbtn.on .seedn{background:#1e8a45;color:#fff}',
    '.fnote{margin-top:12px;font-size:12.5px;color:#7a8499;line-height:1.5;border-top:1px dashed #d2d9e5;padding-top:8px}',
    '@media (max-width:819px){',
    '  html,body{overflow-x:hidden}',
    '  .bar{padding:calc(6px + env(safe-area-inset-top)) 10px 6px;gap:6px}',
    '  .bar h1{font-size:16.5px;white-space:normal;margin:0;line-height:1.3}',
    '  .home{font-size:13px;padding:4px 2px;flex:0 0 auto}',
    '  .tag{font-size:11.5px;padding:2px 8px;white-space:normal;line-height:1.35}',
    '  .tag.big{font-size:12px}',
    '  .hbadge{margin-left:0;padding:3px 8px;font-size:11px;line-height:1.25}',
    '  .main{flex-direction:column;min-height:0}',
    '  .left{flex:1 1 auto;min-height:0;border-right:0;border-bottom:0}',
    '  .right{flex:1 1 auto;min-height:0;padding:10px 10px 48px}',
    '  .kx.mview-pass .right{display:none}',
    '  .kx.mview-quiz .left{display:none}',
    '  .msw{display:flex;gap:8px;padding:8px 10px;background:#fff;border-bottom:1px solid #dde3ec;flex:0 0 auto}',
    '  .mswb{flex:1 1 0;min-width:0;min-height:44px;display:inline-flex;align-items:center;justify-content:center;gap:6px;font:inherit;font-size:15.5px;font-weight:800;border-radius:12px;border:2px solid #d2d9e5;background:#f6f8fc;color:#33405a;padding:8px 10px;line-height:1.2}',
    '  .mswb.on{background:#2d5bb8;border-color:#2d5bb8;color:#fff;box-shadow:0 2px 6px rgba(45,91,184,.28)}',
    '  .ltool{padding:6px 10px}',
    '  .ltool .srcmini{display:none}',
    '  .ltool .fsbt{min-height:40px;min-width:50px}',
    '  .lscroll{padding:12px 10px 64px}',
    '  .pbox{padding:10px 12px 14px;border-radius:14px}',
    '  .pttl{font-size:17px}',
    '  .pass p{line-height:1.85}',
    '  .jaryo{padding:8px 8px 10px}',
    '  .jbar button{min-height:36px;padding:6px 12px}',
    '  .rprog{margin:-10px -10px 10px;padding:10px 12px 9px}',
    '  .card{padding:12px 12px 14px;border-radius:14px}',
    '  .opt{min-height:44px;padding:12px 12px;font-size:16px}',
    '  .sck{min-height:44px;padding:10px 12px;font-size:14px}',
    '  .rbchips button{min-width:42px;min-height:40px;padding:7px 10px;font-size:14.5px}',
    '  .pentools button{min-height:42px;padding:9px 14px;font-size:14.5px}',
    '  .penwrap canvas{height:240px}',
    '  .penwrap.subjpen canvas{height:360px}',
    '  .exview summary{padding:12px}',
    '  .rbfb textarea{font-size:15px;min-height:48px}',
    '  button.go{padding:14px;font-size:17px}',
    '  .sbox b{font-size:17px}',
'  .passbadge .pbmain{font-size:16px}',
'  .seedbtn{min-height:44px;padding:10px 11px;font-size:15px}',
'  .penwrap.rwpen canvas{height:150px}',
'  .rmode{min-height:40px}',
'  .rdonebtn{min-height:46px}',
'  .rbhead b{font-size:13.5px}',
'  .rnow{margin-left:0}',
    '}'
  ].join('\n');
  var EXTRA_CSS = [
    '.tabbar{display:flex;gap:8px;padding:8px 12px;background:#fff;border-bottom:1px solid #dde3ec;flex-wrap:wrap}',
    '.tabbtn{flex:1 1 240px;font:inherit;font-size:14.5px;font-weight:800;padding:10px 14px;border-radius:12px;border:2px solid #d2d9e5;background:#f6f8fc;color:#33405a;white-space:nowrap}',
    '.tabbtn.on{border-color:#2d5bb8;background:#2d5bb8;color:#fff}',
    '.bogi{margin:0 0 10px;border:2px solid #9aa4b5;border-radius:12px;background:#fbfcff;overflow:hidden}',
    '.bogih{background:#e8edf5;text-align:center;font-size:13px;font-weight:900;color:#33405a;padding:4px 8px;letter-spacing:.2em}',
    '.bogit{font-size:15px;line-height:1.7;padding:10px 12px;word-break:keep-all;color:#1d2430}',
    '.pass .jm{font-weight:900;color:#2d5bb8}',
    '@media (min-width:820px){.msw{display:none}}',
    '@media (max-width:819px){',
    '  .tabbar{padding:6px 10px;gap:6px}',
    '  .tabbtn{flex:1 1 0;min-width:0;font-size:12.5px;padding:8px 6px;white-space:normal;line-height:1.3;min-height:42px}',
    '}',
    // ===== iPad/데스크톱(>=820px) 한 화면 컴팩트 레이아웃 (approved compact-preview.css) =====
    '@media (min-width:820px){',
    '  .bar{padding:1px 12px 2px;gap:6px}',
    '  .bar h1{font-size:15px}',
    '  .home{font-size:12px}',
    '  .tag{font-size:11px;padding:1px 6px}',
    '  .tag.big{font-size:11.5px}',
    '  .hbadge{font-size:10.5px;padding:1px 6px;line-height:1.2;border-width:1px}',
    '  .tabbar{padding:2px 12px 1px;gap:6px}',
    '  .tabbtn{font-size:13px;padding:2px 9px;border-radius:8px;line-height:1.25;min-height:0;border-width:1.5px}',
    '  .right{padding:3px 12px 20px}',
    '  .rprog{margin:-3px -12px 3px;padding:2px 12px 0}',
    '  .rprogtop{font-size:10.5px;margin-bottom:1px;line-height:1.15}',
    '  .pbar{height:3px}',
    '  .sect{margin:3px 2px 3px;gap:5px}',
    '  .sect .sectn{font-size:10.5px;padding:1px 6px}',
    '  .sect b{font-size:13.5px}',
    '  .sect small{font-size:11px}',
    '  .card{padding:3px 11px 6px;border-radius:11px;margin-bottom:7px;border-width:2px}',
    '  .qhead{margin-bottom:1px;gap:5px}',
    '  .qno{min-width:20px;height:20px;font-size:12.5px;padding:0 5px}',
    '  .qtag,.qpts{font-size:10.5px;padding:1px 6px}',
    '  .qms{gap:4px}',
    '  .qm{font-size:10.5px;padding:1px 6px}',
    '  .qstem{font-size:16px;line-height:1.45;margin-bottom:4px}',
    '  .opts{gap:5px}',
    '  .opt{padding:7px 11px;font-size:15.5px;line-height:1.5;border-radius:10px}',
    '  .opt .oc{font-size:16px;line-height:1.4}',
    '  .qstem.sp{font-size:13.5px;line-height:1.42;padding:2px 9px;margin-bottom:2px;border-radius:9px}',
    '  .rubble{margin:1px 0;padding:2px 8px;border-radius:8px;border-width:1px}',
    '  .rbh{font-size:11px;margin-bottom:1px}',
    '  .rbh small{font-size:10px}',
    '  .rblist{gap:1px}',
    '  .rblist li{font-size:12.5px;line-height:1.24;gap:0}',
    '  .rbi{min-width:16px;height:16px;font-size:9.5px}',
    '  .rbt{min-width:0}',
    '  .rbw{font-size:10px;padding:0 4px;margin-top:1px}',
    '  .penwrap{margin-top:1px;border-radius:9px;border-width:1.5px}',
    '  .penwrap.subjpen canvas{height:420px}',
    '  .pentools{margin-top:2px;gap:3px;flex-wrap:nowrap}',
    '  .pentools button{font-size:11.5px;padding:1px 6px;border-radius:7px;border-width:1.5px;line-height:1.2;white-space:nowrap}',
    '  .pentools .psize{padding:1px 2px;gap:1px}',
    '  .pentools .psize .psb{font-size:10.5px;padding:1px 5px;gap:3px}',
    '  .pstat{font-size:10.5px}',
    '  .penhint{font-size:10.5px;margin-top:1px;line-height:1.22}',
    '  .selfchk{margin-top:14px;padding-top:4px}',
    '  .sc-h{margin-bottom:2px}',
    '  .sc-h b{font-size:11.5px}',
    '  .sc-h span{font-size:10.5px;padding:1px 6px}',
    '  .sck{font-size:12px;line-height:1.32;padding:4px 8px;margin-top:3px;border-radius:8px}',
    '  .sck .box{font-size:13px}',
    '}',
    '@media (min-width:820px) and (max-width:949px){.pentools{flex-wrap:wrap}}',
  ].join('\n');
  var MY_CSS = [
    '.pass u{text-decoration:underline;text-decoration-thickness:1.5px;text-underline-offset:4px}.kx .pass p{line-height:1.7;margin-bottom:.25em}',
    '.kx .phead{margin-bottom:4px}.kx .pttl{font-size:16px;margin-top:3px}.kx .lscroll{padding:8px 12px 20px}.kx .pbox{padding:8px 14px 10px}.kx .lfoot{margin-top:8px}',
    '.kx .right{padding:6px 10px 16px}.kx .rprog{margin:-6px -10px 4px;padding:5px 10px 4px}.kx .rprogtop{font-size:13.5px;margin-bottom:2px}.kx .pbar{height:5px}',
    '.rtoolrow{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:4px}.kx .rtoolrow .pentools{margin:0;flex-wrap:nowrap}.kx .rtoolrow .pentools button{font-size:13px;padding:6px 10px}.kx .rtoolrow .psize .psb{font-size:12px;padding:6px 8px}',
    '.kx .sect{margin:6px 2px 4px}.kx .sect b{font-size:15px}.kx .sect .sectn{font-size:11.5px;padding:1px 7px}',
    '.kx .card{padding:7px 10px 8px;margin-bottom:6px;border-width:1.5px;border-radius:12px}',
    '.kx .qhead{margin-bottom:5px;gap:6px;flex-wrap:nowrap}.kx .qno{min-width:25px;height:25px;font-size:14px;flex:0 0 auto}.qs{flex:1;min-width:0;font-size:16px;font-weight:800;line-height:1.35;word-break:keep-all}.kx .qpts,.kx .qm{font-size:11.5px;padding:2px 6px}.kx .qms{margin-left:0}',
    '.kx .opts{display:grid;grid-template-columns:1fr 1fr;gap:5px}.kx .opt{padding:8px 9px;font-size:15px;line-height:1.35;min-height:40px;align-items:center}.kx .opt .oc{font-size:16px;line-height:1}.opt.ag .oc{color:#d32f2f;font-size:20px}',
    '.kx .expl{margin-top:5px;padding:4px 9px;font-size:13.5px}.kx .expl b{margin:0}',
    '.kx .penwrap{margin-top:0;border-width:1.5px;border-radius:9px;flex:1;min-width:0}.post{position:absolute;right:8px;bottom:4px;font-size:14px;font-weight:800;color:#5a6577;pointer-events:none}',
    '.say{font-size:15px;font-weight:800;color:#243044;margin:0 2px 2px}.inrow{display:flex;align-items:center;gap:5px;font-size:15px;font-weight:800;white-space:nowrap}',
    '.ptool{display:inline-flex;gap:4px;flex:0 0 auto}.ptool button{font:inherit;font-size:12.5px;font-weight:800;min-width:34px;min-height:32px;padding:3px 8px;border:1.5px solid #d2d9e5;border-radius:9px;background:#fff;color:#33405a}',
    '.step{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:14.5px;font-weight:800;line-height:1.35;color:#2d5bb8;margin:7px 2px 3px;word-break:keep-all}',
    '.kx .fcard{padding:8px 10px}.kx .ftitle{display:none}.kx .expwrap{margin-top:4px}',
    '.lock{text-align:center;padding:20px 6px}.lock b{font-size:18px}.lock p{font-size:14.5px;color:#5a6577;line-height:1.5;margin:8px 0 14px}',
    '.lock input{font:inherit;font-size:22px;font-weight:800;letter-spacing:.12em;text-align:center;width:210px;max-width:100%;padding:10px;border:2px solid #cfd6e3;border-radius:12px;background:#fff;color:#1d2430}',
    '.lock button{display:block;margin:12px auto 0;font:inherit;font-size:16px;font-weight:800;padding:11px 26px;border:0;border-radius:12px;background:#2d5bb8;color:#fff}.lock button:disabled{opacity:.6}',
    '.lkmsg{min-height:22px;margin-top:10px;font-size:14px;font-weight:700;color:#9c1f1f}'
  ].join('\n');
  var st0 = document.createElement('style'); st0.textContent = CSS + '\n' + EXTRA_CSS + '\n' + MY_CSS; document.head.appendChild(st0);

  ST = loadState();
  skeleton();
  renderRight();
  watchDraft();
  autoBootTab();
  bootLock();
})();
