// 주말 국어 독해 (나란히 보기) — 왼쪽: EBSi 공식 시험지 원본, 오른쪽: 답 고르기 + 요지
// 지문·문제·정답 글은 이 파일에 없음. 시험지는 EBSi 원본을 그대로 띄움.
var KCSS2 = [
'*{box-sizing:border-box}',
'html,body{height:100%}',
'body{margin:0;font-family:-apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;background:#eef1f6;color:#1d2430;-webkit-text-size-adjust:100%}',
'#korapp{height:100%}',
'.kx{display:flex;flex-direction:column;height:100vh;height:100dvh}',
'.bar{display:flex;align-items:center;gap:10px;padding:calc(8px + env(safe-area-inset-top)) 12px 8px;background:#fff;border-bottom:1px solid #dde3ec;flex-wrap:wrap}',
'.bar h1{font-size:19px;margin:0 6px 0 0;white-space:nowrap}',
'.tabs{display:flex;gap:6px}',
'.tabs button{font:inherit;font-size:16px;font-weight:800;padding:7px 14px;border-radius:20px;border:2px solid #d2d9e5;background:#fff;color:#1d2430}',
'.tabs button.on{border-color:#3b6fd8;background:#eaf0fc;color:#2d5bb8}',
'.tabs button .ok{color:#2e9d53}',
'.ruleb{margin-left:auto;font-size:13.5px;color:#4a556a;line-height:1.35;max-width:430px}',
'.ruleb b{color:#1d2430}',
'.main{flex:1;display:flex;min-height:0}',
'.left{flex:0 0 60%;display:flex;flex-direction:column;min-width:0;border-right:1px solid #d6dce6;background:#525659}',
'.ltool{display:flex;gap:6px;align-items:center;padding:6px 8px;background:#3c4043;flex-wrap:wrap}',
'.ltool span{color:#dfe3e8;font-size:13px;margin-right:2px}',
'.ltool button,.ltool a{font:inherit;font-size:14px;font-weight:700;padding:5px 11px;border-radius:14px;border:0;background:#5f6368;color:#fff;text-decoration:none}',
'.ltool button.on{background:#8ab4f8;color:#1d2430}',
'.ltool a{margin-left:auto;background:transparent;border:1px solid #9aa0a6}',
'.left iframe{flex:1;width:100%;border:0;background:#fff}',
'.pv{flex:1;overflow-x:auto;overflow-y:scroll;-webkit-overflow-scrolling:touch;background:#525659;padding:8px;min-height:0}',
'.pv canvas{display:block;margin:0 auto;background:#fff;box-shadow:0 1px 5px rgba(0,0,0,.45)}',
'.pv iframe{width:100%;height:100%;border:0;background:#fff}',
'.pmsg{color:#eef0f3;padding:28px 12px;font-size:15px;text-align:center;line-height:1.5}',
'.ltool .zm{padding:5px 10px;min-width:34px}',
'.ltool .zl{color:#dfe3e8;font-size:13px;min-width:40px;text-align:center}',
'.right{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:12px 14px 40px;min-width:0}',
'.card{background:#fff;border-radius:16px;padding:14px 14px 16px;box-shadow:0 2px 8px rgba(20,30,60,.07);border:3px solid transparent}',
'.card.pass{border-color:#2e9d53;background:#f6fcf8}',
'.top{display:flex;align-items:center;gap:6px;flex-wrap:wrap}',
'.tag{font-size:13px;font-weight:800;padding:3px 9px;border-radius:12px;background:#eaf0fc;color:#2d5bb8}',
'.tag.lit{background:#fdeef3;color:#b0305a}.tag.re{background:#fff3d6;color:#a35d00}.tag.ok{background:#2e9d53;color:#fff}',
'.ttl{font-size:19px;font-weight:800;margin:8px 0 2px}',
'.src{font-size:12.5px;color:#5a6577;line-height:1.45;margin-bottom:6px}',
'.how{font-size:14.5px;color:#33405a;margin:6px 0 6px;line-height:1.45}',
'.keys{font-size:12.5px;color:#6a7488;margin:2px 0 4px}',
'.q{display:flex;align-items:center;gap:8px;padding:7px 8px;margin:0 -8px;border-radius:10px;flex-wrap:wrap}',
'.q.act{background:#fff7d9}',
'.q .n{min-width:56px;font-size:16px;font-weight:800}',
'.q .n small{display:block;font-size:11.5px;font-weight:600;color:#7a8499}',
'.ch{display:flex;gap:6px}',
'.ch button{width:42px;height:42px;border-radius:50%;border:2px solid #cfd6e3;background:#fff;font-size:19px;color:#1d2430;padding:0}',
'.ch button.on{background:#1d2430;color:#fff;border-color:#1d2430}',
'.ch button:disabled{opacity:.55}',
'.mk{font-size:21px;font-weight:900;margin-left:2px}.mk.o{color:#2e9d53}.mk.x{color:#d32f2f}',
'.gsrc{font-size:12px;color:#7a8499;width:100%;padding-left:64px;margin-top:-3px}',
'.lab{font-size:15.5px;font-weight:800;margin-top:12px}.lab small{font-weight:500;color:#5a6577}',
'button.go{width:100%;border:0;border-radius:14px;background:#1d2430;color:#fff;font-size:18px;font-weight:800;padding:13px;margin-top:10px;font-family:inherit}',
'button.go:disabled{opacity:.5}button.gray{background:#e4e8ef;color:#1d2430}',
'.res{margin-top:10px;padding:10px 12px;border-radius:12px;font-size:15.5px;line-height:1.5}',
'.res.ok{background:#e8f7ed;color:#1e6b3a}.res.no{background:#fdecec;color:#9c1f1f}',
'.done{background:#1d2430;color:#fff;border-radius:14px;padding:12px;font-size:17px;font-weight:800;text-align:center;margin-bottom:10px}',
'.mine{font-size:14px;color:#33405a;background:#f6f7fa;border-radius:10px;padding:8px 10px;margin-top:6px;white-space:pre-wrap}',
'.testnote{background:#fff3d6;color:#7a4b00;font-size:13px;padding:6px 10px;border-radius:10px;margin-bottom:8px}',
'.home{font-size:14px;color:#2d5bb8;text-decoration:none;font-weight:700;white-space:nowrap}',
'.penwrap{position:relative;border:2px solid #cfd6e3;border-radius:12px;background:#fff;overflow:hidden;margin-top:6px}',
'.penwrap canvas{display:block;width:100%;height:260px;background:#fff;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}',
'.penwrap.lock{background:#f6f7fa}',
'.pentools{display:flex;gap:6px;flex-wrap:wrap;margin-top:6px}',
'.pentools button{font:inherit;font-size:14px;font-weight:700;padding:7px 12px;border-radius:12px;border:2px solid #d2d9e5;background:#fff;color:#1d2430}',
'.pentools button.on{border-color:#1d2430;background:#1d2430;color:#fff}',
'.penhint{font-size:12.5px;color:#7a8499;margin-top:5px;line-height:1.4}',
'.mine img.sumimg{display:block;width:100%;height:auto;border-radius:8px;background:#fff}',
'@media (max-width:820px),(orientation:portrait){.main{flex-direction:column}.left{flex:0 0 58vh;border-right:0;border-bottom:1px solid #d6dce6}.ruleb{margin-left:0;max-width:none}}'
].join('\n');

(function () {
  if (!document.getElementById('korapp')) return;
  var OPT = window.KOR_OPTS || {};
  var st0 = document.createElement('style'); st0.textContent = KCSS2; document.head.appendChild(st0);
  var API = 'https://script.google.com/macros/s/AKfycbyF7P3Kw9PEZ2T6ZIiDnwfsKZNc0z2Laru1H3K5RGd5ejFQWiLC7ZR1vFHxuiVNxIk4/exec';
  var SALT = 'sp-kor-v1';
  var LSKEY = OPT.ls || 'kor-w1';
  var TEST = !!OPT.test;          // 시험용: 기록 안 보내고 대시보드도 안 건드림
  var MAXWRONG = 1;
  var root = document.getElementById('korapp');
  var qs = new URLSearchParams(location.search);
  var DATA = null, ST = null, G = null, VIEW = null, ACT = 0, PAGE = 0, LEFTNO = '';
  var cur = {};
  // 필기(애플펜슬 전용) 상태
  var mode = 'pen';               // 'pen' | 'erase'(획 지우개)
  var UNDO = {};                  // b.no -> 저장해 둔 strokes 스냅샷들
  var CURPAD = null;              // 지금 화면에 떠 있는 필기 칸
  var ERASE_R = 14;               // 지우개 반경(css px)
  var PEN_W = 2.8 / 260;          // 펜 굵기(칸 높이 1 기준)

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function h6(s) { var h = 0x811c9dc5; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return ('00000000' + h.toString(16)).slice(-8).slice(0, 6); }
  function load() { try { return JSON.parse(localStorage.getItem(LSKEY)) || {}; } catch (e) { return {}; } }
  var draftSync;
  function save() {
    try { localStorage.setItem(LSKEY, JSON.stringify(ST)); } catch (e) {}
    if (draftSync) draftSync.changed();
  }
  function sets() {
    var out = [], g = null;
    (DATA.items || []).forEach(function (it) {
      if (it.kind === '묶음') { g = { key: String(it.no).replace(/^묶음-/, ''), title: it.text, note: it.size, blocks: [] }; out.push(g); return; }
      if (g && it.kind === '국어세트') { var d; try { d = JSON.parse(it.text); } catch (e) { return; } d.no = it.no; g.blocks.push(d); }
    });
    return out.filter(function (x) { return /^국어/.test(x.key) && x.blocks.length; });
  }
  function dayOf(g) { ST[g.key] = ST[g.key] || {}; return ST[g.key]; }
  function types(g) { var t = []; g.blocks.forEach(function (b) { if (t.indexOf(b.t) < 0) t.push(b.t); }); return t; }
  function blk(g, t, r) { return g.blocks.filter(function (b) { return b.t === t && b.r === r; })[0]; }
  function tState(g, t) { var d = dayOf(g); d[t] = d[t] || { r: 0, passed: false, tries: [] }; return d[t]; }
  function allPassed(g) { return types(g).every(function (t) { return tState(g, t).passed; }); }
  function markDash(g) {
    if (TEST || !g.dash) return;
    var v = { passed: types(g).filter(function (t) { return tState(g, t).passed; }).length, total: types(g).length, done: allPassed(g) };
    var d = dayOf(g); if (v.done && !d.doneAt) d.doneAt = new Date().toISOString(); v.doneAt = d.doneAt || null;
    try { localStorage.setItem(g.dash, JSON.stringify(v)); } catch (e) {}
  }
  function cb(b) { cur[b.no] = cur[b.no] || { pick: {}, sum: '', strokes: [] }; if (!cur[b.no].strokes) cur[b.no].strokes = []; return cur[b.no]; }
  function qList(b) {
    var a = (b.q || []).map(function (q) { return { key: q.n, label: q.n + '번', h: q.h, sub: '' }; });
    if (b.g) a.push({ key: 'g' + b.g.n, label: '문법', h: b.g.h, sub: b.g.n + '번', gsrc: b.g.src + (b.g.pg ? ' · ' + b.g.pg : '') });
    return a;
  }
  function pages(b) {
    // "5~6쪽" → [5,6], 문법 "3쪽" → 3
    var m = /(\d+)\s*~\s*(\d+)/.exec(b.pg || ''), p = [];
    if (m) { for (var i = +m[1]; i <= +m[2]; i++) p.push(i); } else if (/(\d+)/.test(b.pg || '')) p.push(+/(\d+)/.exec(b.pg)[1]);
    var gp = b.g && /(\d+)/.test(b.g.pg || '') ? +/(\d+)/.exec(b.g.pg)[1] : 0;
    return { read: p, gram: gp, gurl: (b.g && b.g.url) || b.url };
  }
  function curBlock(t) { var s = tState(G, t); return blk(G, t, s.r) || blk(G, t, 0); }
  function isLocked(t, b) { var s = tState(G, t); var res = s.last && s.last.no === b.no ? s.last : null; return s.passed || !!(res && !res.passed); }

  function shell() {
    var h = '<div class="kx"><div class="bar"><a class="home" href="home.html">← 주말 미션</a><h1>📖 ' + esc(G.title) + '</h1><div class="tabs" id="tabs"></div>';
    h += '<div class="ruleb">✅ <b>지문마다 틀린 것 1개까지 통과</b> (문법 포함) · 🔁 2개 이상이면 <b>같은 종류의 다른 기출 지문</b>으로 재시험 · ✍️ 요지는 나중에 검사, 대충 쓰면 통과 취소될 수 있어</div></div>';
    h += '<div class="main"><div class="left"><div class="ltool" id="ltool"></div><div class="pv" id="pdfv"></div></div><div class="right" id="right"></div></div></div>';
    root.innerHTML = h;
  }

  function renderTabs() {
    var h = '';
    types(G).forEach(function (t) { var s = tState(G, t); h += '<button data-tab="' + esc(t) + '" class="' + (t === VIEW ? 'on' : '') + '">' + esc(t) + (s.passed ? ' <span class="ok">✓</span>' : '') + '</button>'; });
    var tb = document.getElementById('tabs'); tb.innerHTML = h;
    tb.querySelectorAll('[data-tab]').forEach(function (b) { b.onclick = function () { VIEW = b.getAttribute('data-tab'); ACT = 0; draw(); }; });
  }

  function renderLeft(b) {
    var p = pages(b);
    if (LEFTNO !== b.no) { LEFTNO = b.no; PAGE = p.read[0] || 1; setPdf(b.url, PAGE); }
    var h = '<span>시험지</span>';
    p.read.forEach(function (n) { h += '<button data-pg="' + n + '" data-u="r" class="' + (PAGE === n && !p.gsel ? 'on' : '') + '">' + n + '쪽</button>'; });
    if (p.gram) h += '<button data-pg="' + p.gram + '" data-u="g">문법 ' + p.gram + '쪽</button>';
    h += '<button class="zm" data-z="-1" aria-label="작게">−</button><span class="zl" id="zl">' + Math.round(ZOOM * 100) + '%</span><button class="zm" data-z="1" aria-label="크게">+</button>';
    h += '<a href="' + esc(b.url) + '#page=' + (p.read[0] || 1) + '" target="_blank" rel="noopener">새 창으로 열기 ↗</a>';
    var lt = document.getElementById('ltool'); lt.innerHTML = h;
    lt.querySelectorAll('[data-z]').forEach(function (x) {
      x.onclick = function () { var i = ZS.indexOf(ZOOM) + (+x.getAttribute('data-z')); if (i < 0 || i >= ZS.length) return; ZOOM = ZS[i]; document.getElementById('zl').textContent = Math.round(ZOOM * 100) + '%'; setPdf(CURU, CURN, true); };
    });
    lt.querySelectorAll('[data-pg]').forEach(function (x) {
      x.onclick = function () { PAGE = +x.getAttribute('data-pg'); setPdf(x.getAttribute('data-u') === 'g' ? p.gurl : b.url, PAGE); lt.querySelectorAll('[data-pg]').forEach(function (y) { y.classList.toggle('on', y === x); }); };
    });
  }
  // 시험지: PDF.js 로 해당 쪽을 그림 (아이패드 사파리는 iframe 안 PDF 의 #page 를 무시해서 1쪽만 보임)
  var PJS = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';
  var DOCS = {}, RTOK = null, ZS = [1, 1.25, 1.5, 1.75, 2], ZOOM = 1, CURU = '', CURN = 1, LIBP = null;
  function loadLib() {
    if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
    if (!LIBP) LIBP = new Promise(function (res, rej) {
      var sc = document.createElement('script'); sc.src = PJS + 'pdf.min.js';
      sc.onload = function () { if (!window.pdfjsLib) return rej(new Error('nolib')); window.pdfjsLib.GlobalWorkerOptions.workerSrc = PJS + 'pdf.worker.min.js'; res(window.pdfjsLib); };
      sc.onerror = function () { LIBP = null; rej(new Error('script')); };
      document.head.appendChild(sc);
    });
    return LIBP;
  }
  function getDoc(url) {
    if (!DOCS[url]) DOCS[url] = loadLib().then(function (L) {
      return L.getDocument({ url: url, cMapUrl: PJS + 'cmaps/', cMapPacked: true, standardFontDataUrl: PJS + 'standard_fonts/', disableRange: true, disableStream: true, disableAutoFetch: true }).promise;
    }).catch(function (e) { delete DOCS[url]; throw e; });
    return DOCS[url];
  }
  function setPdf(url, n, keep) {
    var v = document.getElementById('pdfv'); if (!v) return;
    var same = keep && CURU === url && CURN === n;
    var ry = same && v.scrollHeight > v.clientHeight ? v.scrollTop / (v.scrollHeight - v.clientHeight) : 0;
    var rx = same && v.scrollWidth > v.clientWidth ? v.scrollLeft / (v.scrollWidth - v.clientWidth) : 0.5;
    CURU = url; CURN = n;
    var tok = {}; RTOK = tok;
    if (!v.querySelector('canvas') || !same) v.innerHTML = '<div class="pmsg">시험지 ' + n + '쪽 불러오는 중...</div>';
    getDoc(url).then(function (doc) { return doc.getPage(n); }).then(function (pg) {
      if (RTOK !== tok) return;
      var w = Math.max(200, v.clientWidth - 16), v1 = pg.getViewport({ scale: 1 }), css = w / v1.width * ZOOM;
      var dpr = Math.min(window.devicePixelRatio || 1, 2), vp = pg.getViewport({ scale: css * dpr });
      if (vp.width * vp.height > 12e6) { dpr = dpr * Math.sqrt(12e6 / (vp.width * vp.height)); vp = pg.getViewport({ scale: css * dpr }); }
      var c = document.createElement('canvas');
      c.width = Math.floor(vp.width); c.height = Math.floor(vp.height);
      c.style.width = Math.floor(v1.width * css) + 'px'; c.style.height = Math.floor(v1.height * css) + 'px';
      return pg.render({ canvasContext: c.getContext('2d'), viewport: vp }).promise.then(function () {
        if (RTOK !== tok) return;
        v.innerHTML = ''; v.appendChild(c);
        v.scrollTop = ry * Math.max(0, v.scrollHeight - v.clientHeight);
        v.scrollLeft = rx * Math.max(0, v.scrollWidth - v.clientWidth);
      });
    }).catch(function () {
      if (RTOK !== tok) return;
      v.innerHTML = '<div class="pmsg">여기서 시험지를 못 그렸어. 위의 <b>새 창으로 열기</b>를 눌러서 ' + n + '쪽을 봐 줘.</div>';
    });
  }
  var RZT = null;
  window.addEventListener('resize', function () { clearTimeout(RZT); RZT = setTimeout(function () { if (CURU) setPdf(CURU, CURN, true); }, 250); });

  function renderRight(b) {
    finishCurrentPen();
    var t = VIEW, s = tState(G, t), res = s.last && s.last.no === b.no ? s.last : null, lockd = isLocked(t, b), c = cb(b), ql = qList(b);
    if (ACT >= ql.length) ACT = ql.length - 1;
    var h = '';
    if (TEST) h += '<div class="testnote">시험용 페이지야. 채점은 되지만 기록은 보내지 않아.</div>';
    if (allPassed(G)) h += '<div class="done">🎉 오늘 국어 독해 통과! 게임 시간 +30분</div>';
    h += '<div class="card' + (s.passed ? ' pass' : '') + '"><div class="top"><span class="tag' + (t === '문학' ? ' lit' : '') + '">' + esc(t) + '</span>';
    if (s.r > 0) h += '<span class="tag re">재시험 ' + s.r + '</span>';
    if (s.passed) h += '<span class="tag ok">통과 ✓</span>';
    h += '</div><div class="ttl">' + esc(b.title || '') + '</div>';
    h += '<div class="src">출처: ' + esc(b.src) + (b.sec ? ' ' + esc(b.sec) : '') + '</div>';
    h += '<div class="how">' + esc(b.how || '') + '</div>';
    if (!lockd) h += '<div class="keys">⌨️ 키보드 1~5로 골라도 돼 · ↑↓ 로 문제 이동</div>';
    ql.forEach(function (q, i) {
      var p = c.pick[q.key] || '', mark = res && res.mark ? res.mark[q.key] : '';
      // 통과한 뒤에는 틀린 문제의 정답도 보여 준다 (답은 암호값과 맞는 보기를 찾는다)
      var rt5 = s.passed && mark === 'X' ? ['①', '②', '③', '④', '⑤'].filter(function (o) { return h6(SALT + '|' + b.no + '|' + q.key + '|' + o) === q.h; })[0] : '';
      h += '<div class="q' + (!lockd && i === ACT ? ' act' : '') + '" data-qi="' + i + '"><span class="n">' + esc(q.label) + (q.sub ? '<small>' + esc(q.sub) + '</small>' : '') + '</span><span class="ch">';
      ['①', '②', '③', '④', '⑤'].forEach(function (o) { h += '<button data-q="' + esc(q.key) + '" data-i="' + i + '" data-o="' + o + '" class="' + (p === o ? 'on' : '') + '"' + (lockd ? ' disabled' : '') + '>' + o + '</button>'; });
      h += '</span>' + (mark ? '<span class="mk ' + (mark === 'O' ? 'o">⭕' : 'x">✗') + '</span>' : '');
      if (rt5) h += '<div class="gsrc">정답은 ' + rt5 + '. 시험지에서 다시 확인해 봐.</div>';
      if (q.gsrc) h += '<div class="gsrc">문법 문제: ' + esc(q.gsrc) + '</div>';
      h += '</div>';
    });
    h += '<div class="lab">✍️ 이 글이 결국 하는 말 <small>(2~3문장, 내 말로)</small></div>';
    if (s.passed) h += '<div class="mine">' + (s.sumImg ? '<img class="sumimg" src="' + s.sumImg + '" alt="내가 쓴 요지">' : esc(s.sum || '')) + '</div>';
    else {
      h += '<div class="penwrap' + (lockd ? ' lock' : '') + '"><canvas id="pencv" role="img" aria-label="애플펜슬로 요지 쓰는 칸"></canvas></div>';
      if (!lockd) h += '<div class="pentools"><button id="ptPen" class="on">✏️ 펜</button><button id="ptErase">🧽 지우개</button><button id="ptUndo">↶ 되돌리기</button><button id="ptClear">전체 지우기</button></div><div class="penhint">애플펜슬(펜)으로만 써져요 · 손가락으로는 위아래 스크롤</div>';
    }
    if (!lockd) h += '<button class="go" id="chk">채점하기</button>';
    if (res) {
      if (res.passed) h += '<div class="res ok">통과! ' + res.n + '문제 중 ' + res.ok + '개 맞힘.</div>';
      else if (res.next) h += '<div class="res no">' + res.n + '문제 중 ' + (res.n - res.ok) + '개 틀렸어. ✗ 표시된 문제를 시험지에서 다시 확인해 봐. 그다음 <b>새 지문으로 재시험</b>을 봐야 해.</div><button class="go gray" id="nxt">재시험 지문으로 가기 ›</button>';
      else h += '<div class="res no">' + res.n + '문제 중 ' + (res.n - res.ok) + '개 틀렸어. 준비된 재시험 지문을 다 썼어. 부모님께 말해 줘.</div>';
    }
    h += '</div>';
    var rt = document.getElementById('right'); rt.innerHTML = h;
    rt.querySelectorAll('[data-o]').forEach(function (bt) { bt.onclick = function () { pick(b, +bt.getAttribute('data-i'), bt.getAttribute('data-o'), true); }; });
    rt.querySelectorAll('[data-qi]').forEach(function (r) { r.addEventListener('click', function (e) { if (e.target.tagName !== 'BUTTON' && !lockd) { ACT = +r.getAttribute('data-qi'); renderRight(b); } }); });
    var ck = document.getElementById('chk'); if (ck) ck.onclick = function () { check(b, ck); };
    var nx = document.getElementById('nxt'); if (nx) nx.onclick = function () { s.r++; s.last = null; ACT = 0; save(); draw(); };
    initPad(b, rt);
  }

  function pick(b, i, o, toggle) {
    if (isLocked(VIEW, b)) return;
    var c = cb(b), ql = qList(b), k = ql[i].key;
    c.pick[k] = toggle && c.pick[k] === o ? '' : o;
    if (c.pick[k]) { var nx = -1; for (var j = i + 1; j < ql.length; j++) if (!c.pick[ql[j].key]) { nx = j; break; } ACT = nx >= 0 ? nx : Math.min(i + 1, ql.length - 1); } else ACT = i;
    keep(); renderRight(b);
  }

  // ===== 손글씨 요지 칸(애플펜슬 전용) =====
  // 펜(pointerType === 'pen')으로 들어온 입력만 글씨로 받는다. 손가락·마우스는 그리지 않는다.
  function segDist(px, py, ax, ay, bx, by) {
    var dx = bx - ax, dy = by - ay, len = dx * dx + dy * dy;
    var t = len ? Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / len)) : 0;
    var cx = ax + t * dx, cy = ay + t * dy;
    return Math.sqrt((px - cx) * (px - cx) + (py - cy) * (py - cy));
  }
  function clamp01(x, lo, hi) { return x < lo ? lo : (x > hi ? hi : x); }
  // 점을 '칸 높이 1' 기준 단위로 저장한다: v = y/h (0..1), u = x/h (0..가로/세로)
  function padPos(e, r) {
    var h = r.height || 1;
    return { u: clamp01((e.clientX - r.left) / h, 0, (r.width || h) / h),
             v: clamp01((e.clientY - r.top) / h, 0, 1),
             p: (e.pointerType === 'pen' && e.pressure > 0) ? Math.min(1, e.pressure) : 0.5 };
  }
  function strokeK(s, W, H) { return Math.min(H, W / (s.ar || (W / H || 1))); }
  function strokesOf(c) { return (c.strokes || []).filter(function (s) { return s.kind === 'pen' && s.pts && s.pts.length; }); }
  function paintInk(ctx, strokes, W, H) {
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    strokes.forEach(function (s) {
      var k = strokeK(s, W, H), col = s.color || '#111111';
      ctx.strokeStyle = col; ctx.fillStyle = col;
      var pts = s.pts, w0 = s.w || PEN_W;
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
  function initPad(b, rt) {
    if (CURPAD && CURPAD.finish) CURPAD.finish();
    CURPAD = null;
    var canvas = rt.querySelector('#pencv');
    if (!canvas) return;
    var c = cb(b), lockd = isLocked(VIEW, b);
    var pad = { canvas: canvas, b: b };
    CURPAD = pad;
    var dpr = 1, cw = 0, ch = 0;

    function redraw() {
      if (!canvas.width || !canvas.height) return;
      var ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, cw, ch);
      // 옅은 줄 노트 선
      ctx.strokeStyle = '#e6ebf2'; ctx.lineWidth = 1;
      for (var y = 52; y < ch - 8; y += 52) { ctx.beginPath(); ctx.moveTo(0, y + 0.5); ctx.lineTo(cw, y + 0.5); ctx.stroke(); }
      paintInk(ctx, strokesOf(c), cw, ch);
    }
    function resize() {
      var r = canvas.getBoundingClientRect();
      cw = Math.max(1, Math.round(r.width)); ch = Math.max(1, Math.round(r.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      var pw = Math.round(cw * dpr), ph = Math.round(ch * dpr);
      if (canvas.width !== pw) canvas.width = pw;
      if (canvas.height !== ph) canvas.height = ph;
      redraw();
    }
    pad.resize = resize;
    resize();
    if (lockd) return; // 통과했거나 불통과로 잠긴 칸: 보기만

    var pid = null, erasing = false, eraseChanged = false;

    function pos(e) { return padPos(e, canvas.getBoundingClientRect()); }
    function snap() { var h = UNDO[b.no] = UNDO[b.no] || []; h.push(c.strokes.slice()); if (h.length > 60) h.shift(); }
    function eraseAt(p) {
      var r = canvas.getBoundingClientRect(), W = r.width || 1, H = r.height || 1;
      var keep = c.strokes.filter(function (s) {
        var k = strokeK(s, W, H), px = p.u * k, py = p.v * k, pts = s.pts || [];
        for (var i = 0; i < pts.length; i++) {
          var a = pts[Math.max(0, i - 1)], b = pts[i];
          if (segDist(px, py, a.u * k, a.v * k, b.u * k, b.v * k) <= ERASE_R) return false;
        }
        return true;
      });
      if (keep.length !== c.strokes.length) { c.strokes = keep; eraseChanged = true; }
    }

    canvas.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'pen') return;
      if (pid !== null) finish();
      pid = e.pointerId;
      try { canvas.setPointerCapture(e.pointerId); } catch (x) {}
      var p = pos(e), r = canvas.getBoundingClientRect();
      if (mode === 'erase') {
        erasing = true; eraseChanged = false;
        snap(); eraseAt(p); redraw();
      } else {
        snap();
        c.strokes.push({ kind: 'pen', color: '#111111', w: PEN_W, ar: (r.width || 1) / (r.height || 1), pts: [p] });
        redraw();
      }
      e.preventDefault();
    });
    canvas.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'pen' || e.pointerId !== pid) return;
      var evs = e.getCoalescedEvents ? e.getCoalescedEvents() : null;
      if (!evs || !evs.length) evs = [e];
      if (erasing) {
        evs.forEach(function (ev) { eraseAt(pos(ev)); });
        redraw();
      } else if (c.strokes.length) {
        var curS = c.strokes[c.strokes.length - 1];
        evs.forEach(function (ev) { curS.pts.push(pos(ev)); });
        redraw();
      }
      e.preventDefault();
    });
    function finish() {
      if (pid === null) return;
      if (erasing) {
        if (!eraseChanged) { var h = UNDO[b.no]; if (h && h.length) h.pop(); }
        else keep();
      } else keep();
      pid = null; erasing = false; eraseChanged = false;
    }
    pad.finish = finish;
    pad.isActive = function () { return pid !== null; };
    function end(e) { if (e.pointerType === 'pen' && e.pointerId === pid) finish(); }
    canvas.addEventListener('pointerup', end);
    canvas.addEventListener('lostpointercapture', end);
    pad.end = end;
    canvas.addEventListener('pointercancel', end);
    canvas.addEventListener('contextmenu', function (e) { e.preventDefault(); });

    var tPen = rt.querySelector('#ptPen'), tEr = rt.querySelector('#ptErase'), tUndo = rt.querySelector('#ptUndo'), tClr = rt.querySelector('#ptClear');
    function syncMode() { if (tPen) tPen.classList.toggle('on', mode === 'pen'); if (tEr) tEr.classList.toggle('on', mode === 'erase'); }
    syncMode();
    if (tPen) tPen.onclick = function () { mode = 'pen'; syncMode(); };
    if (tEr) tEr.onclick = function () { mode = 'erase'; syncMode(); };
    if (tUndo) tUndo.onclick = function () {
      var h = UNDO[b.no]; if (!h || !h.length) return;
      c.strokes = h.pop().slice(); keep(); redraw();
    };
    if (tClr) tClr.onclick = function () {
      if (!c.strokes.length) return;
      if (!confirm('이 칸을 전부 지울까?')) return;
      snap(); c.strokes = []; keep(); redraw();
    };
  }
  function finishCurrentPen() { if (CURPAD && CURPAD.finish) CURPAD.finish(); }
  function endCurrentPen(event) { if (CURPAD && CURPAD.end) CURPAD.end(event); }
  window.addEventListener('pointerup', endCurrentPen);
  window.addEventListener('pointercancel', endCurrentPen);
  window.addEventListener('blur', finishCurrentPen);
  window.addEventListener('pagehide', finishCurrentPen);
  document.addEventListener('visibilitychange', function () { if (document.hidden) finishCurrentPen(); });
  var RPT = null;
  function padResize() { if (CURPAD && CURPAD.canvas && CURPAD.canvas.isConnected) CURPAD.resize(); }
  window.addEventListener('resize', function () { clearTimeout(RPT); RPT = setTimeout(padResize, 150); });
  window.addEventListener('orientationchange', function () { setTimeout(padResize, 250); });

  document.addEventListener('keydown', function (e) {
    if (!G || !VIEW) return;
    var tg = e.target && e.target.tagName; if (tg === 'TEXTAREA' || tg === 'INPUT') return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var b = curBlock(VIEW), ql = qList(b);
    if (/^[1-5]$/.test(e.key)) { e.preventDefault(); pick(b, ACT, '①②③④⑤'.charAt(+e.key - 1), false); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); ACT = Math.min(ACT + 1, ql.length - 1); renderRight(b); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); ACT = Math.max(ACT - 1, 0); renderRight(b); }
  });

  function keep() { ST._draft = cur; save(); }

  // 손글씨 요지를 시험지 위에 얹을 깨끗한 흰 PNG로 만든다 (가로 1000px, 위에 머리글 + 아래에 획)
  function sumCanvasPng(b, strokes, line) {
    var W = 1000, pad = 36, c = document.createElement('canvas'), ctx = c.getContext('2d');
    ctx.font = '26px sans-serif';
    var lines = [], para = (b.src + ' ' + (b.sec || '') + '\n' + line + '\n\n[이 글이 결국 하는 말]').split('\n');
    para.forEach(function (p) { var l = ''; for (var i = 0; i < p.length; i++) { var t = l + p[i]; if (ctx.measureText(t).width > W - pad * 2 && l) { lines.push(l); l = p[i]; } else l = t; } lines.push(l); });
    var minU = 1e9, minV = 1e9, maxU = -1e9, maxV = -1e9;
    strokes.forEach(function (s) { s.pts.forEach(function (p) { if (p.u < minU) minU = p.u; if (p.u > maxU) maxU = p.u; if (p.v < minV) minV = p.v; if (p.v > maxV) maxV = p.v; }); });
    var bw = Math.max(maxU - minU, 0.05), bh = Math.max(maxV - minV, 0.05);
    var k = Math.min((W - pad * 2) / bw, 1000, 520 / bh);
    var drawW = bw * k, drawH = bh * k;
    var boxH = Math.round(Math.max(140, drawH) + 48);
    var headH = pad * 2 + lines.length * 38;
    c.width = W; c.height = headH + boxH + pad;
    ctx = c.getContext('2d');
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, c.height);
    ctx.fillStyle = '#111'; ctx.font = '26px sans-serif'; ctx.textBaseline = 'top';
    lines.forEach(function (l, i) { ctx.fillText(l, pad, pad + i * 38); });
    ctx.strokeStyle = '#dde3ec'; ctx.lineWidth = 2; ctx.strokeRect(pad - 8, headH, W - pad * 2 + 16, boxH);
    var ox = pad + (W - pad * 2 - drawW) / 2 - minU * k;
    var oy = headH + 24 + Math.max(0, (boxH - 48 - drawH) / 2) - minV * k;
    ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = '#111111'; ctx.fillStyle = '#111111';
    strokes.forEach(function (s) {
      var pts = s.pts, w0 = s.w || PEN_W;
      if (pts.length === 1) {
        ctx.beginPath();
        ctx.arc(ox + pts[0].u * k, oy + pts[0].v * k, Math.max(1.5, w0 * k * (0.6 + (pts[0].p || 0.5)) / 2), 0, Math.PI * 2);
        ctx.fill();
      }
      for (var i = 1; i < pts.length; i++) {
        var a = pts[i - 1], bb = pts[i];
        ctx.lineWidth = Math.max(1.5, w0 * k * (0.6 + (bb.p || 0.5)));
        ctx.beginPath();
        ctx.moveTo(ox + a.u * k, oy + a.v * k);
        ctx.lineTo(ox + bb.u * k + 0.01, oy + bb.v * k);
        ctx.stroke();
      }
    });
    return c.toDataURL('image/png');
  }

  function check(b, bt) {
    var t = VIEW, no = b.no, c = cb(b), s = tState(G, t);
    if (isLocked(t, b)) return;
    var ql = qList(b), miss = ql.filter(function (q) { return !c.pick[q.key]; });
    if (miss.length) { alert('아직 답을 안 고른 문제가 있어: ' + miss.map(function (q) { return q.label + (q.sub ? '(' + q.sub + ')' : ''); }).join(', ')); return; }
    var strokes = strokesOf(c);
    if (!strokes.length) { alert('이 글이 결국 하는 말을 애플펜슬(펜)로 써 줘.'); return; }
    var mark = {}, ok = 0;
    ql.forEach(function (q) { var good = h6(SALT + '|' + no + '|' + q.key + '|' + c.pick[q.key]) === q.h; mark[q.key] = good ? 'O' : 'X'; if (good) ok++; });
    var passed = ql.length - ok <= MAXWRONG, hasNext = !!blk(G, t, s.r + 1);
    var line = ql.map(function (q) { return q.label + (q.sub ? '(' + q.sub + ')' : '') + ' ' + c.pick[q.key] + ' ' + mark[q.key]; }).join(', ') + ' → ' + ok + '/' + ql.length + (passed ? ' 통과' : ' 불통과');
    var png = '';
    function getPng() { if (!png) png = sumCanvasPng(b, strokes, line); return png; }
    function fin(sent, err) {
      s.tries.push({ no: no, at: new Date().toISOString(), ok: ok, n: ql.length, sent: sent });
      s.last = { no: no, mark: mark, ok: ok, n: ql.length, passed: passed, next: !passed && hasNext };
      if (passed) { s.passed = true; s.sumImg = getPng(); }
      save(); draw();
      if (sent === false) alert('채점은 됐는데 기록을 보내지 못했어. 인터넷 연결을 확인해 줘.\n(' + (err && err.message ? err.message : err) + ')');
    }
    if (TEST) { fin(null); return; }
    bt.disabled = true; bt.textContent = '보내는 중…';
    var body = JSON.stringify({ lesson: G.key, note: '국어 독해 · ' + t + (s.r ? ' 재시험' + s.r : '') + ' · ' + line + ' · 요지: (손글씨 첨부)', answers: [{ no: no, data: getPng() }] });
    fetch(API, { method: 'POST', credentials: 'omit', redirect: 'follow', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: body })
      .then(function (r) { return r.json(); })
      .then(function (r) { if (!r || !r.ok) throw new Error(r && r.error ? r.error : '알 수 없는 오류'); fin(true); })
      .catch(function (err) { fin(false, err); });
  }

  function draw() {
    mode = 'pen';
    if (!VIEW) VIEW = types(G).filter(function (t) { return !tState(G, t).passed; })[0] || types(G)[0];
    var b = curBlock(VIEW);
    renderTabs(); renderLeft(b); renderRight(b); markDash(G); save();
  }

  ST = load(); if (ST._draft) cur = ST._draft;
  if (!TEST && window.StudyDrafts) draftSync = StudyDrafts.observe({
    id: '1-korean-' + LSKEY,
    canApply: function () { return !(CURPAD && CURPAD.isActive()); },
    read: function () { return ST; },
    apply: function (draft) {
      localStorage.setItem(LSKEY, JSON.stringify(draft));
      ST = load(); cur = ST._draft || {};
      if (G && VIEW) renderRight(curBlock(VIEW));
    },
    progress: function () {
      var done = 0, total = 0;
      if (G) G.blocks.forEach(function (b) {
        var q = qList(b), answer = cur[b.no];
        total += q.length + 1;
        if (answer) {
          done += Object.keys(answer.pick || {}).filter(function (k) { return answer.pick[k]; }).length;
          if (answer.strokes && answer.strokes.length) done++;
        }
      });
      return { done: Math.min(done, total), total: total };
    }
  });
  root.innerHTML = '<div style="padding:24px;font-size:18px">불러오는 중...</div>';
  fetch(API + '?api=lesson', { credentials: 'omit', redirect: 'follow' })
    .then(function (r) { return r.json(); })
    .then(function (res) {
      if (!res || !res.ok) throw new Error(res && res.error ? res.error : '불러오기 실패');
      DATA = res.data; var all = sets(), want = qs.get('set') || '';
      G = all.filter(function (x) { return x.key === want; })[0] || all[all.length - 1];
      if (!G) { root.innerHTML = '<div style="padding:24px"><h1>📖 주말 국어 독해</h1><p>아직 열린 국어 미션이 없어.</p></div>'; return; }
      G.dash = G.note && /dash:([\w-]+)/.test(G.note) ? /dash:([\w-]+)/.exec(G.note)[1] : null;
      document.title = G.title;
      shell(); draw();
    })
    .catch(function (err) { root.innerHTML = '<div style="padding:24px"><h1>문제를 불러오지 못했어</h1><p>잠시 뒤 새로고침해 줘. (' + esc(err && err.message ? err.message : err) + ')</p></div>'; });
})();

// 주말 미션 대시보드 (home.html) + 다른 페이지의 "주말 미션으로" 버튼
// 아이 이름, 정답은 이 파일에 없음.
(function () {
  var API = 'https://script.google.com/macros/s/AKfycbyF7P3Kw9PEZ2T6ZIiDnwfsKZNc0z2Laru1H3K5RGd5ejFQWiLC7ZR1vFHxuiVNxIk4/exec';
  var FLAG = 'sp-from-dash';

  // ===== 설정 (주말마다 여기만 바꾸면 됨) =====
  // math.rule: null = 그날 수학 과제 기준이 아직 없음 (게임 시간에 안 셈, 보너스도 잠김)
  var WEEKENDS = [
    {
      sat: '2026-12-19', sun: '2026-12-20', mon: '2026-12-21',
      vocab: { sat: 'vocab-w1-sat', sun: 'vocab-w1-sun' },
      vocabUrl: { sat: 'vocab.html?day=sat', sun: 'vocab.html?day=sun' },
      // 국어 독해: kor.html 이 이 기기 localStorage[key] = {passed,total,done} 를 남김
      kor: { sun: { set: '국어1220', key: 'kor-w1-sun', what: '고1 3월 학평 기출 · 비문학 1지문 + 문학 1작품 (문법 1문제씩)' } },
      math: {
        set: '오답1217', label: '12/17 오답 클리닉', rule: null,
        // 숙제 인증: 사진을 시트 '제출'에 보내고, Claude가 '단계 기록'에 O/X, 불통과 이유는 '문제' 탭 H열에 씀
        hwSet: '숙제1217', hwKey: 'sp-math-hw-1217-sent', hwTitle: '12/17 학원 숙제 (개념원리 ~64쪽, RPM ~31쪽)',
        tasks: {
          sat: [['숙제1217-토', '개념원리 56~60쪽']],
          sun: [['숙제1217-일1', '1타임: 개념원리 61~64쪽 + RPM 144~165번'], ['숙제1217-일2', '2타임: RPM 166~188번']],
          mon: [['숙제1217-월', '개념원리·RPM 틀린 문제 다시 풀기']]
        }
      }
    }
  ];
  var REWARD = { eng: 60, math: 60, kor: 30, sci: 30, his: 30 }; // +30분 보너스는 '4개 끝내면 밤 12시까지 자유시간'으로 바뀜 (12/19)
  // ===========================================

  function isStandalone() {
    try { return window.navigator.standalone === true || window.matchMedia('(display-mode: standalone)').matches; } catch (e) { return false; }
  }

  // 대시보드가 아닌 페이지(vocab.html, answer.html)에서는 돌아가기 버튼만 붙임
  if (!document.getElementById('dash')) {
    var fromDash = false;
    try { fromDash = sessionStorage.getItem(FLAG) === '1'; } catch (e) {}
    if (!fromDash && !isStandalone()) return;
    var addHome = function () {
      var a = document.createElement('a');
      a.href = 'home.html';
      a.textContent = '🏠 주말 미션';
      a.setAttribute('style', 'position:fixed;right:14px;bottom:calc(14px + env(safe-area-inset-bottom));z-index:40;background:#1d2430;color:#fff;text-decoration:none;font:600 16px -apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;padding:11px 16px;border-radius:24px;box-shadow:0 4px 14px rgba(0,0,0,.25)');
      document.body.appendChild(a);
      document.body.style.paddingBottom = '70px';
    };
    if (document.body) addHome(); else document.addEventListener('DOMContentLoaded', addHome);
    return;
  }

  var css = document.createElement('style');
  css.textContent = [
    '*{box-sizing:border-box}',
    'body{margin:0;font-family:-apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;background:#f3f5f9;color:#1d2430;-webkit-text-size-adjust:100%}',
    '.wrap{max-width:860px;margin:0 auto;padding:calc(18px + env(safe-area-inset-top)) 18px 60px}',
    'h1{font-size:28px;margin:4px 0 2px}',
    '.date{color:#5a6577;font-size:17px;margin:0 0 16px}',
    '.days{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:16px}',
    '.day{border:2px solid #d9dfea;background:#fff;border-radius:16px;padding:12px;font-size:19px;font-weight:700;text-align:center;color:#1d2430}',
    '.day.on{border-color:#3b6fd8;background:#eaf0fc;color:#2d5bb8}',
    '.day small{display:block;font-size:14px;font-weight:500;color:#5a6577;margin-top:2px}',
    '.earn{background:#1d2430;color:#fff;border-radius:22px;padding:20px 22px;margin-bottom:18px}',
    '.earn .l{font-size:17px;opacity:.85}',
    '.earn .big{font-size:44px;font-weight:900;margin:4px 0 8px;letter-spacing:-.5px}',
    '.earn .bar{height:12px;border-radius:8px;background:rgba(255,255,255,.18);overflow:hidden}',
    '.earn .bar i{display:block;height:100%;background:#4cd27a;border-radius:8px;width:0}',
    '.earn .s{font-size:15px;opacity:.8;margin-top:8px}',
    '.grid{display:grid;grid-template-columns:1fr;gap:14px}',
    '@media(min-width:640px){.grid{grid-template-columns:1fr 1fr}}',
    'a.m,div.m{display:block;background:#fff;border-radius:20px;padding:18px 18px 16px;box-shadow:0 2px 10px rgba(20,30,60,.07);color:inherit;text-decoration:none;border:3px solid transparent;position:relative;min-height:150px}',
    '.m.done{border-color:#2e9d53;background:#f1fbf4}',
    '.m.wait{opacity:.55;box-shadow:none;background:#eceff4}',
    '.m .top{display:flex;align-items:center;gap:10px}',
    '.m .ic{font-size:34px;line-height:1}',
    '.m .name{font-size:23px;font-weight:800}',
    '.m .chip{margin-left:auto;font-size:16px;font-weight:800;padding:5px 12px;border-radius:20px;background:#fff3d6;color:#a35d00;white-space:nowrap}',
    '.m.done .chip{background:#2e9d53;color:#fff}',
    '.m.wait .chip{background:#dde2ea;color:#5a6577}',
    '.m .what{font-size:17px;line-height:1.5;margin:10px 0 8px;color:#3a4456}',
    '.m .st{font-size:17px;font-weight:700;color:#2d5bb8}',
    '.m.done .st{color:#2e7d32}',
    '.m.wait .st{color:#5a6577;font-weight:600}',
    '.m .note{font-size:14px;color:#8a5a00;margin-top:6px}',
    '.m .go{position:absolute;right:16px;bottom:14px;font-size:16px;font-weight:700;color:#3b6fd8}',
    '.m.done .go{color:#2e7d32}',
    '.dots{display:flex;gap:6px;margin-top:8px}',
    '.dots i{flex:1;height:10px;border-radius:6px;background:#e4e8f0}',
    '.dots i.on{background:#2e9d53}',
    '.hw{display:flex;flex-direction:column;gap:8px;margin:10px 0 4px}',
    '.hwi{border:2px solid #d9dfea;background:#fff;border-radius:14px;padding:12px 14px;font-size:18px;font-weight:600;color:#1d2430}',
    '.hwi .hl{display:flex;align-items:center;gap:12px}',
    '.hwi .bx{flex:none;width:28px;height:28px;border-radius:8px;border:2px solid #9aa6b8;display:flex;align-items:center;justify-content:center;font-size:18px;color:#fff;font-weight:900}',
    '.hwi .hs{font-size:15px;font-weight:700;margin:8px 0 0 40px;color:#5a6577}',
    '.hwi .why{font-size:15px;font-weight:600;margin:4px 0 0 40px;color:#b42318;line-height:1.5}',
    '.hwi .hb{display:block;margin:10px 0 0 40px;width:calc(100% - 40px);padding:11px 12px;font-size:16px;font-weight:700;border:0;border-radius:12px;background:#3b6fd8;color:#fff}',
    '.hwi .hb.gray{background:#e4e8f0;color:#1d2430}',
    '.hwi .hb:disabled{opacity:.5}',
    '.hwi.pass{border-color:#2e9d53;background:#f1fbf4;color:#2e7d32}',
    '.hwi.pass .bx{background:#2e9d53;border-color:#2e9d53}',
    '.hwi.pass .hs{color:#2e7d32}',
    '.hwi.wait{border-color:#f3c969;background:#fffbea}',
    '.hwi.wait .hs{color:#8a5a00}',
    '.hwi.fail{border-color:#f04438;background:#fff5f4}',
    '.hwi.fail .bx{background:#f04438;border-color:#f04438}',
    '.hwi.fail .hs{color:#b42318}',
    'a.clinic{display:block;margin-top:12px;font-size:15px;font-weight:600;color:#2d5bb8;text-decoration:none}',
    '.free{background:#eef2ff;border:3px solid #6b7fe0;border-radius:20px;padding:16px 18px;margin-bottom:18px}',
    '.free.ok{background:#f1fbf4;border-color:#2e9d53}',
    '.free .ft{font-size:20px;font-weight:800}',
    '.free .fn{font-size:30px;font-weight:900;color:#3b4fb8;margin:4px 0 8px}',
    '.free.ok .fn{color:#2e7d32}',
    '.fchips{display:flex;flex-wrap:wrap;gap:8px}',
    '.fchips span{font-size:16px;font-weight:700;padding:6px 12px;border-radius:20px;background:#fff;border:2px solid #d9dfea;color:#5a6577}',
    '.fchips span.on{background:#2e9d53;border-color:#2e9d53;color:#fff}',
    '.free .s{font-size:14px;color:#5a6577;margin-top:8px}',
    '.bonus{margin-top:14px;background:#fff8e6;border:2px dashed #f3c969;border-radius:20px;padding:16px 18px;font-size:18px;line-height:1.5}',
    '.bonus b{font-size:20px}',
    '.bonus.ok{background:#f1fbf4;border:3px solid #2e9d53}',
    '.bonus .s{font-size:15px;color:#5a6577}'
  ].join('\n');
  document.head.appendChild(css);

  var root = document.getElementById('dash');
  var mathP = null, mathErr = null, mathLoading = false;
  var hwP = null, hwErr = null, hwLoading = false, sending = null;
  var DAYKO = { sat: '토요일', sun: '일요일', mon: '월요일' };
  var picked = null;

  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function ymd(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function md(s) { var p = s.split('-'); return Number(p[1]) + '월 ' + Number(p[2]) + '일'; }
  function hm(min) {
    if (!min) return '0분';
    var h = Math.floor(min / 60), m = min % 60;
    return (h ? h + '시간' : '') + (h && m ? ' ' : '') + (m ? m + '분' : '');
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function readLS(k) { try { return JSON.parse(localStorage.getItem(k)) || null; } catch (e) { return null; } }

  function pickWeekend(today) {
    for (var i = 0; i < WEEKENDS.length; i++) { if (today <= (WEEKENDS[i].mon || WEEKENDS[i].sun)) return { w: WEEKENDS[i], when: today >= WEEKENDS[i].sat ? 'now' : 'next' }; }
    return { w: WEEKENDS[WEEKENDS.length - 1], when: 'past' };
  }

  function loadMath(w) {
    if (mathLoading || mathP) return;
    mathLoading = true;
    fetch(API + '?api=progress&set=' + encodeURIComponent(w.math.set), { credentials: 'omit', redirect: 'follow' })
      .then(function (r) { return r.json(); })
      .then(function (res) { if (!res || !res.ok) throw new Error('불러오기 실패'); mathP = res.data; })
      .catch(function (e) { mathErr = e && e.message ? e.message : String(e); })
      .then(function () { mathLoading = false; render(); });
  }

  function loadHw(w) {
    if (hwLoading || hwP || !w.math.hwSet) return;
    hwLoading = true;
    fetch(API + '?api=progress&set=' + encodeURIComponent(w.math.hwSet), { credentials: 'omit', redirect: 'follow' })
      .then(function (r) { return r.json(); })
      .then(function (res) { if (!res || !res.ok) throw new Error('불러오기 실패'); hwP = res.data; })
      .catch(function (e) { hwErr = e && e.message ? e.message : String(e); })
      .then(function () { hwLoading = false; render(); });
  }

  // 한 항목의 상태: pass / fail / wait / todo
  function hwItem(w, no) {
    var st = hwP && hwP.stages && hwP.stages[1] ? hwP.stages[1] : null;
    var res = st && st.status ? st.status[no] : '';
    var hint = st && st.hints ? (st.hints[no] || '') : '';
    var sent = (readLS(w.math.hwKey) || {})[no];
    if (res === 'O') return { s: 'pass' };
    if (res === 'X') {
      if (sent && sent.prevStatus === 'X' && sent.prevHint === hint) return { s: 'wait', sent: sent };
      return { s: 'fail', why: hint };
    }
    if (sent) return { s: 'wait', sent: sent };
    return { s: 'todo' };
  }

  function photoData(file) {
    return new Promise(function (resolve, reject) {
      var url = URL.createObjectURL(file), im = new Image();
      im.onload = function () {
        var side = 1600, d = '';
        for (var i = 0; i < 7; i++) {
          var k = Math.min(1, side / Math.max(im.naturalWidth, im.naturalHeight));
          var c = document.createElement('canvas');
          c.width = Math.round(im.naturalWidth * k); c.height = Math.round(im.naturalHeight * k);
          var ctx = c.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height);
          ctx.drawImage(im, 0, 0, c.width, c.height);
          d = c.toDataURL('image/png');
          if (d.length < 3800000) break;
          side = Math.round(side * 0.8);
        }
        URL.revokeObjectURL(url);
        if (d.length >= 3800000) reject(new Error('사진이 너무 커')); else resolve(d);
      };
      im.onerror = function () { URL.revokeObjectURL(url); reject(new Error('사진을 읽지 못했어')); };
      im.src = url;
    });
  }

  function sendPhotos(w, no, files) {
    if (!files.length) return;
    if (files.length > 12) { alert('한 번에 12장까지 보낼 수 있어.'); return; }
    var it = hwItem(w, no), st = hwP && hwP.stages && hwP.stages[1] ? hwP.stages[1] : {};
    var prevStatus = (st.status || {})[no] || '', prevHint = (st.hints || {})[no] || '';
    var i = 0;
    sending = { no: no, i: 0, n: files.length }; render();
    var next = function () {
      if (i >= files.length) {
        var all = readLS(w.math.hwKey) || {};
        all[no] = { sentAt: new Date().toISOString(), n: files.length, prevStatus: prevStatus, prevHint: prevHint };
        try { localStorage.setItem(w.math.hwKey, JSON.stringify(all)); } catch (e) {}
        sending = null; render();
        alert('사진 ' + files.length + '장 보냈어! 확인되면 통과로 바뀌어.');
        return;
      }
      sending.i = i + 1; render();
      photoData(files[i]).then(function (d) {
        return fetch(API, { method: 'POST', credentials: 'omit', redirect: 'follow',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({ lesson: w.math.hwSet, note: '주말 수학 숙제 인증 ' + (i + 1) + '/' + files.length, answers: [{ no: no, data: d }] }) });
      }).then(function (r) { return r.json(); }).then(function (res) {
        if (!res || !res.ok) throw new Error(res && res.error ? res.error : '알 수 없는 오류');
        i++; next();
      }).catch(function (err) {
        sending = null; render();
        alert('보내지 못했어 (' + (i) + '/' + files.length + '장 보냄). 잠시 뒤 다시 올려 줘.\n' + (err && err.message ? err.message : err));
      });
    };
    next();
  }

  function mathState() {
    if (!mathP) return { text: mathErr ? '진행 상황을 못 불러왔어' : '진행 상황 불러오는 중…', allDone: false };
    var S = mathP.stages, names = { 1: '1단계 다시 풀기', 2: '2단계 쌍둥이', 3: '3단계 응용' };
    var passed = 0; for (var s = 1; s <= 3; s++) if (S[s] && S[s].passed) passed++;
    if (passed === 3) return { text: '3단계 모두 통과 🎉', allDone: true, passed: 3 };
    var cur = 1; for (s = 1; s <= 3; s++) { if (S[s] && S[s].open && !S[s].passed) { cur = s; break; } }
    var st = S[cur];
    return { text: '지금 ' + names[cur] + ' · ' + st.right + '/' + st.total + ' 맞힘 (통과 ' + st.need + '문제)', allDone: false, passed: passed };
  }

  function render() {
    var now = new Date(), today = ymd(now), dow = now.getDay();
    var pw = pickWeekend(today), w = pw.w;
    var todayKey = today === w.sat ? 'sat' : (today === w.sun ? 'sun' : (w.mon && today === w.mon ? 'mon' : null));
    var day = picked || todayKey || 'sat';
    var dateStr = w[day];
    var DAYS = w.mon ? ['sat', 'sun', 'mon'] : ['sat', 'sun'];
    var isMon = day === 'mon';
    var tasks = (w.math.tasks && w.math.tasks[day]) || [];
    loadHw(w);
    var items = tasks.map(function (t) { return { no: t[0], label: t[1], st: hwItem(w, t[0]) }; });
    var hwDone = 0; items.forEach(function (x) { if (x.st.s === 'pass') hwDone++; });
    var hwAll = tasks.length > 0 && hwDone === tasks.length;
    var isToday = todayKey === day;
    loadMath(w);

    // 영어
    var v = (w.vocab[day] && readLS(w.vocab[day])) || { passed: 0, total: 3, done: false };
    var vt = 3;
    if (v.total !== 3 && !v.done) v = { passed: 0, total: 3, done: false };
    var engDone = !!v.done;
    // 수학
    var ms = mathState();
    var mathCounted = w.math.rule !== null;
    var mathDone = false; // 기준(rule)이 정해지면 여기서 판정

    // 국어
    var kc = (w.kor && w.kor[day]) || null;
    var kv = kc ? (readLS(kc.key) || { passed: 0, total: 2, done: false }) : null;
    var korDone = !!(kv && kv.done);
    var counted = isMon ? [] : [{ id: 'eng', done: engDone }];
    if (kc && !isMon) counted.push({ id: 'kor', done: korDone });
    if (mathCounted) counted.push({ id: 'math', done: mathDone });
    var earned = 0, max = 0, doneN = 0;
    counted.forEach(function (c) { max += REWARD[c.id]; if (c.done) { earned += REWARD[c.id]; doneN++; } });
    // 자유시간: 그날 영어 + 수학(체크리스트 다) + 국어·과학·역사 중 2개 = 4개
    var kssDone = korDone ? 1 : 0; // 과학·역사 미션은 아직 준비 중
    var freeN = (engDone ? 1 : 0) + (hwAll ? 1 : 0) + Math.min(2, kssDone);
    var freeOk = !isMon && freeN >= 4;

    var h = '';
    h += '<h1>🎮 주말 미션</h1>';
    var lead = pw.when === 'past' ? '지난 주말 미션이야. 다음 주말 미션은 준비 중!' : (pw.when === 'next' ? '이번 주말 미션 미리 보기' : '학원 숙제 끝나고 하나씩 깨 보자');
    if (isMon) lead = '수학 숙제 마무리하는 날';
    h += '<p class="date">' + md(dateStr) + ' ' + DAYKO[day] + ' · ' + lead + '</p>';
    h += '<div class="days" style="grid-template-columns:repeat(' + DAYS.length + ',1fr)">';
    DAYS.forEach(function (d) {
      var vv = w.vocab[d] && readLS(w.vocab[d]);
      var tag = (todayKey === d ? '오늘' : md(w[d])) + (vv && vv.done ? ' · 영어 ✓' : '');
      h += '<button class="day' + (d === day ? ' on' : '') + '" data-day="' + d + '">' + DAYKO[d] + '<small>' + tag + '</small></button>';
    });
    h += '</div>';

    if (!isMon) {
    h += '<div class="earn"><div class="l">' + (isToday ? '오늘' : DAYKO[day] + '에') + ' 번 게임 시간</div>';
    h += '<div class="big">' + hm(earned) + '</div>';
    h += '<div class="bar"><i style="width:' + (max ? Math.round(earned / max * 100) : 0) + '%"></i></div>';
    h += '<div class="s">미션 ' + doneN + '/' + counted.length + ' 완료 · 지금 벌 수 있는 시간 ' + hm(max) + '</div></div>';
    }

    if (!isMon) {
      h += '<div class="free' + (freeOk ? ' ok' : '') + '">';
      h += '<div class="ft">' + (freeOk ? '🌙 4개 다 끝! 오늘 밤 12시까지 자유시간!' : '🌙 4개 끝내면 밤 12시까지 자유시간!') + '</div>';
      h += '<div class="fn">' + freeN + ' / 4</div>';
      h += '<div class="fchips"><span class="' + (engDone ? 'on' : '') + '">' + (engDone ? '✓ ' : '') + '영어</span>';
      h += '<span class="' + (hwAll ? 'on' : '') + '">' + (hwAll ? '✓ ' : '') + '수학</span>';
      h += '<span class="' + (kssDone >= 2 ? 'on' : '') + '">국어·과학·역사 중 2개 (' + Math.min(2, kssDone) + '/2)</span></div>';
      h += '<div class="s">' + (kc ? '국어는 열렸어. 과학·역사 미션은 곧 열려' : '국어는 일요일부터, 과학·역사 미션은 곧 열려') + '</div>';
      h += '</div>';
    }
    h += '<div class="grid">';
    // 영어 카드
    if (!isMon) {
    var dots = ''; for (var i = 0; i < vt; i++) dots += '<i class="' + (i < (v.passed || 0) ? 'on' : '') + '"></i>';
    h += '<a class="m' + (engDone ? ' done' : '') + '" href="' + w.vocabUrl[day] + '" data-go="1">';
    h += '<div class="top"><span class="ic">🔤</span><span class="name">영어 단어</span><span class="chip">' + (engDone ? '✓ +' : '+') + hm(REWARD.eng) + '</span></div>';
    h += '<div class="what">단어 150개 · 50개씩 3세트<br>세트마다 1차 48개 이상, 아니면 재시험 25문제 모두 맞히면 통과</div>';
    h += '<div class="st">' + (engDone ? '✓ 완료!' : ((v.passed || 0) ? (v.passed + '/' + vt + ' 세트 통과') : '시작 전')) + '</div>';
    h += '<div class="dots">' + dots + '</div>';
    h += '<span class="go">' + (engDone ? '복습하기 ›' : '하러 가기 ›') + '</span></a>';
    }

    // 수학 카드: 그날 숙제 체크리스트 (이 기기에 저장) + 오답 클리닉 진행
    h += '<div class="m' + (hwAll ? ' done' : '') + '">';
    h += '<div class="top"><span class="ic">📐</span><span class="name">수학</span><span class="chip">' + (mathCounted ? '+' + hm(REWARD.math) : '+' + hm(REWARD.math) + ' (곧)') + '</span></div>';
    h += '<div class="what">' + esc(w.math.hwTitle) + '</div>';
    if (tasks.length) {
      h += '<div class="st">' + (hwAll ? '✓ ' + (isToday ? '오늘' : DAYKO[day]) + ' 수학 숙제 통과!' : (isToday ? '오늘' : DAYKO[day]) + ' 숙제 통과 ' + hwDone + '/' + tasks.length) + '</div>';
      h += '<div class="hw">';
      items.forEach(function (x) {
        var s2 = x.st.s, busy = sending && sending.no === x.no;
        h += '<div class="hwi ' + s2 + '"><div class="hl"><span class="bx">' + (s2 === 'pass' ? '✓' : (s2 === 'fail' ? '!' : '')) + '</span><span>' + esc(x.label) + '</span></div>';
        if (s2 === 'pass') h += '<div class="hs">통과 ✓</div>';
        else if (busy) h += '<div class="hs">보내는 중… ' + sending.i + '/' + sending.n + '장</div>';
        else if (s2 === 'wait') h += '<div class="hs">확인 중 · 사진 ' + (x.st.sent.n || '') + '장 보냄</div><button class="hb gray" data-up="' + esc(x.no) + '">📷 사진 다시 올리기</button>';
        else if (s2 === 'fail') h += '<div class="hs">불통과</div><div class="why">' + esc(x.st.why || '') + '</div><button class="hb" data-up="' + esc(x.no) + '">📷 다시 올리기</button>';
        else h += '<button class="hb" data-up="' + esc(x.no) + '"' + (hwP || hwErr ? '' : ' disabled') + '>📷 인증 사진 올리기</button>';
        h += '</div>';
      });
      h += '</div>';
      h += '<div class="note">' + (isMon ? '틀린 문제를 다시 푼 풀이를 모두 찍어 올려.' : '푼 쪽을 모두 찍어 올려. 문제를 다 풀고 채점 표시(동그라미·별표)가 보여야 통과야. 틀린 문제나 별표는 있어도 괜찮아.') + (mathCounted ? '' : ' 수학 게임 시간은 곧 열려.') + '</div>';
      if (hwErr) h += '<div class="note">확인 결과를 못 불러왔어. 새로고침해 줘.</div>';
    }
    if (!isMon) h += '<a class="clinic" href="answer.html?set=' + encodeURIComponent(w.math.set) + '" data-go="1">' + esc(w.math.label) + ' · ' + esc(ms.text) + ' ›</a>';
    h += '</div>';

    if (!isMon) {
    // 준비 중 카드
    // 국어 카드
    if (kc) {
      var kd = ''; for (var j = 0; j < (kv.total || 2); j++) kd += '<i class="' + (j < (kv.passed || 0) ? 'on' : '') + '"></i>';
      h += '<a class="m' + (korDone ? ' done' : '') + '" href="kor.html?set=' + encodeURIComponent(kc.set) + '" data-go="1">';
      h += '<div class="top"><span class="ic">📖</span><span class="name">국어 독해</span><span class="chip">' + (korDone ? '✓ +' : '+') + hm(REWARD.kor) + '</span></div>';
      h += '<div class="what">' + esc(kc.what) + '<br>지문마다 틀린 문제 1개까지 통과, 아니면 새 지문으로 재시험</div>';
      h += '<div class="st">' + (korDone ? '✓ 완료!' : ((kv.passed || 0) ? (kv.passed + '/' + (kv.total || 2) + ' 지문 통과') : '시작 전')) + '</div>';
      h += '<div class="dots">' + kd + '</div>';
      h += '<span class="go">' + (korDone ? '다시 보기 ›' : '하러 가기 ›') + '</span></a>';
    } else {
      h += '<div class="m wait"><div class="top"><span class="ic">📖</span><span class="name">국어 독해</span><span class="chip">+' + hm(30) + '</span></div>';
      h += '<div class="what">기출 지문 읽고 문제 풀기 + 요지 쓰기</div><div class="st">' + (day === 'sat' ? '일요일부터 열려' : '곧 열려') + '</div></div>';
    }
    [['🔬', '과학'], ['🏛️', '역사']].forEach(function (x) {
      h += '<div class="m wait"><div class="top"><span class="ic">' + x[0] + '</span><span class="name">' + x[1] + '</span><span class="chip">+' + hm(30) + '</span></div>';
      h += '<div class="what">미션 준비 중</div><div class="st">곧 열려</div></div>';
    });
    }
    h += '</div>';

    root.innerHTML = h;
    root.querySelectorAll('[data-day]').forEach(function (b) { b.onclick = function () { picked = b.getAttribute('data-day'); render(); window.scrollTo(0, 0); }; });
    root.querySelectorAll('[data-up]').forEach(function (b) {
      b.onclick = function () {
        if (sending) return;
        var no = b.getAttribute('data-up');
        var f = document.createElement('input'); f.type = 'file'; f.accept = 'image/*'; f.multiple = true;
        f.style.display = 'none'; document.body.appendChild(f);
        f.onchange = function () { var fs = Array.prototype.slice.call(f.files || []); f.remove(); sendPhotos(w, no, fs); };
        f.click();
      };
    });
    root.querySelectorAll('[data-go]').forEach(function (a) { a.addEventListener('click', function () { try { sessionStorage.setItem(FLAG, '1'); } catch (e) {} }); });
  }

  function refresh() { if (sending) return; mathP = null; mathErr = null; hwP = null; hwErr = null; render(); }
  window.addEventListener('pageshow', function (e) { if (e.persisted) refresh(); });
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') refresh(); });
  render();
})();
