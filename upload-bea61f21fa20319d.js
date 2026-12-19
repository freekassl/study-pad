// 주말 국어 독해(kor.html) + 주말 미션 대시보드(home.html). 지문·정답·아이 이름 없음.
var KCSS = "*{box-sizing:border-box}\nbody{margin:0;font-family:-apple-system,\"Apple SD Gothic Neo\",\"Noto Sans KR\",sans-serif;background:#f3f5f9;color:#1d2430;-webkit-text-size-adjust:100%}\n.wrap{max-width:820px;margin:0 auto;padding:calc(18px + env(safe-area-inset-top)) 16px 90px}\nh1{font-size:26px;margin:4px 0 4px}\n.sub{color:#5a6577;font-size:16px;margin:0 0 14px;line-height:1.5}\n.card{background:#fff;border-radius:18px;padding:18px;margin-bottom:16px;box-shadow:0 2px 10px rgba(20,30,60,.07);border:3px solid transparent}\n.card.pass{border-color:#2e9d53;background:#f6fcf8}\n.rule{font-size:15px;line-height:1.6;color:#33405a}\n.rule b{color:#1d2430}\n.top{display:flex;align-items:center;gap:8px;flex-wrap:wrap}\n.tag{font-size:14px;font-weight:800;padding:4px 10px;border-radius:14px;background:#eaf0fc;color:#2d5bb8}\n.tag.lit{background:#fdeef3;color:#b0305a}\n.tag.re{background:#fff3d6;color:#a35d00}\n.tag.ok{background:#2e9d53;color:#fff}\n.ttl{font-size:21px;font-weight:800;margin:10px 0 4px}\n.src{font-size:13.5px;color:#5a6577;line-height:1.5;margin-bottom:10px}\na.open{display:block;text-align:center;background:#3b6fd8;color:#fff;text-decoration:none;font-size:18px;font-weight:800;padding:13px;border-radius:14px;margin:8px 0}\n.how{font-size:15px;color:#33405a;margin:8px 0 4px;line-height:1.5}\n.q{display:flex;align-items:center;gap:8px;padding:9px 0;border-top:1px solid #eef1f6;flex-wrap:wrap}\n.q .n{min-width:64px;font-size:17px;font-weight:800}\n.q .n small{display:block;font-size:12px;font-weight:600;color:#7a8499}\n.ch{display:flex;gap:6px}\n.ch button{width:44px;height:44px;border-radius:50%;border:2px solid #cfd6e3;background:#fff;font-size:20px;color:#1d2430;padding:0}\n.ch button.on{background:#1d2430;color:#fff;border-color:#1d2430}\n.mk{font-size:22px;font-weight:900;margin-left:4px}\n.mk.o{color:#2e9d53}.mk.x{color:#d32f2f}\n.gsrc{font-size:12.5px;color:#7a8499;width:100%;padding-left:72px;margin-top:-2px}\ntextarea{width:100%;min-height:110px;border:2px solid #cfd6e3;border-radius:12px;padding:10px;font-size:17px;font-family:inherit;line-height:1.5;margin-top:6px}\n.lab{font-size:16px;font-weight:800;margin-top:14px}\n.lab small{font-weight:500;color:#5a6577}\n.cnt{font-size:13px;color:#7a8499;text-align:right}\nbutton.go{width:100%;border:0;border-radius:14px;background:#1d2430;color:#fff;font-size:19px;font-weight:800;padding:14px;margin-top:12px}\nbutton.go:disabled{opacity:.5}\nbutton.gray{background:#e4e8ef;color:#1d2430}\n.res{margin-top:12px;padding:12px 14px;border-radius:12px;font-size:16px;line-height:1.55}\n.res.ok{background:#e8f7ed;color:#1e6b3a}\n.res.no{background:#fdecec;color:#9c1f1f}\n.done{background:#1d2430;color:#fff;border-radius:18px;padding:18px;font-size:20px;font-weight:800;text-align:center;margin-bottom:16px}\n.mine{font-size:14px;color:#33405a;background:#f6f7fa;border-radius:10px;padding:8px 10px;margin-top:6px;white-space:pre-wrap}\n.days{display:flex;gap:8px;margin:0 0 14px}\n.days a{flex:1;text-align:center;padding:10px;border-radius:12px;background:#fff;border:2px solid #d9dfea;color:#1d2430;text-decoration:none;font-weight:700}\n.days a.on{border-color:#3b6fd8;background:#eaf0fc;color:#2d5bb8}";
(function () {
  if (!document.getElementById('korapp')) return;
  var st0 = document.createElement('style'); st0.textContent = KCSS; document.head.appendChild(st0);
  // 지문·문제·정답은 이 파일에 없음. 시트(링크 있는 사람만 여는 서버)에서 불러옴.
  var API = 'https://script.google.com/macros/s/AKfycbyF7P3Kw9PEZ2T6ZIiDnwfsKZNc0z2Laru1H3K5RGd5ejFQWiLC7ZR1vFHxuiVNxIk4/exec';
  var SALT = 'sp-kor-v1';
  var LSKEY = 'kor-w1';           // 이 기기 진행 상황
  var MAXWRONG = 1;               // 1차·재시험 모두: 틀린 문제 1개까지 통과
  var MINSUM = 20;                // 요지 최소 글자 수
  var root = document.getElementById('korapp');
  var qs = new URLSearchParams(location.search);
  var DATA = null, ST = null;

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function h6(s) { var h = 0x811c9dc5; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return ('00000000' + h.toString(16)).slice(-8).slice(0, 6); }
  function load() { try { return JSON.parse(localStorage.getItem(LSKEY)) || {}; } catch (e) { return {}; } }
  function save() { try { localStorage.setItem(LSKEY, JSON.stringify(ST)); } catch (e) {} }
  function sets() {
    // 묶음 + 그 아래 '국어세트' 줄
    var out = [], g = null;
    (DATA.items || []).forEach(function (it) {
      if (it.kind === '묶음') { g = { key: String(it.no).replace(/^묶음-/, ''), title: it.text, note: it.size, blocks: [] }; out.push(g); return; }
      if (g && it.kind === '국어세트') { var d; try { d = JSON.parse(it.text); } catch (e) { return; } d.no = it.no; g.blocks.push(d); }
    });
    return out.filter(function (x) { return /^국어/.test(x.key) && x.blocks.length; });
  }

  function dayOf(g) { ST[g.key] = ST[g.key] || {}; return ST[g.key]; }
  // 블록 종류(비문학/문학)별로 지금 풀 세트: 통과 전이면 r(0=본 시험,1·2=재시험)
  function types(g) { var t = []; g.blocks.forEach(function (b) { if (t.indexOf(b.t) < 0) t.push(b.t); }); return t; }
  function blk(g, t, r) { return g.blocks.filter(function (b) { return b.t === t && b.r === r; })[0]; }
  function tState(g, t) { var d = dayOf(g); d[t] = d[t] || { r: 0, passed: false, tries: [] }; return d[t]; }
  function allPassed(g) { return types(g).every(function (t) { return tState(g, t).passed; }); }

  function markDash(g) {
    if (!g.dash) return;
    var v = { passed: types(g).filter(function (t) { return tState(g, t).passed; }).length, total: types(g).length, done: allPassed(g) };
    var d = dayOf(g); if (v.done && !d.doneAt) d.doneAt = new Date().toISOString(); v.doneAt = d.doneAt || null;
    try { localStorage.setItem(g.dash, JSON.stringify(v)); } catch (e) {}
  }

  function picked(b, key) { var s = tStateFor(b); return (s.pick || {})[key] || ''; }
  var cur = {}; // 화면에서 고른 답 { blockNo: { '16': '③', ... , sum: '' } }
  function tStateFor(b) { cur[b.no] = cur[b.no] || { pick: {}, sum: '' }; return cur[b.no]; }

  function qList(b) {
    var a = (b.q || []).map(function (q) { return { key: q.n, label: q.n + '번', h: q.h, sub: '' }; });
    if (b.g) a.push({ key: 'g' + b.g.n, label: '문법', h: b.g.h, sub: b.g.n + '번', gsrc: b.g.src + (b.g.pg ? ' · ' + b.g.pg : ''), gurl: b.g.url });
    return a;
  }

  function render() {
    var all = sets();
    var want = qs.get('set') || '';
    var g = all.filter(function (x) { return x.key === want; })[0];
    if (!g) g = all[all.length - 1];
    if (!g) { root.innerHTML = '<h1>📖 주말 국어 독해</h1><p class="sub">아직 열린 국어 미션이 없어.</p>'; return; }
    g.dash = g.note && /dash:([\w-]+)/.test(g.note) ? /dash:([\w-]+)/.exec(g.note)[1] : null;
    var h = '<h1>📖 ' + esc(g.title) + '</h1>';
    h += '<p class="sub">시험지를 열어 지문을 읽고 문제를 푼 다음, 고른 답을 여기에 눌러. 지문마다 <b>이 글이 결국 하는 말</b>을 2~3문장으로 써.</p>';
    h += '<div class="card"><div class="rule">✅ <b>통과:</b> 지문 하나에 딸린 문제(문법 1문제 포함)에서 <b>틀린 게 1개까지</b>면 통과.<br>🔁 <b>틀린 게 2개 이상이면 재시험:</b> 같은 문제를 다시 푸는 게 아니라, <b>같은 종류의 다른 기출 지문</b>을 새로 풀어. 재시험도 같은 기준이야.<br>✍️ 요지는 나중에 검사해. 대충 쓰면 통과가 취소될 수 있어.</div></div>';
    if (allPassed(g)) h += '<div class="done">🎉 오늘 국어 독해 통과! 게임 시간 +30분</div>';
    types(g).forEach(function (t) {
      var s = tState(g, t), b = blk(g, t, s.r) || blk(g, t, 0);
      var c = tStateFor(b), res = s.last && s.last.no === b.no ? s.last : null;
      var lockd = s.passed || !!(res && !res.passed);
      h += '<div class="card' + (s.passed ? ' pass' : '') + '" id="c-' + esc(b.no) + '">';
      h += '<div class="top"><span class="tag' + (t === '문학' ? ' lit' : '') + '">' + esc(t) + '</span>';
      if (s.r > 0) h += '<span class="tag re">재시험 ' + s.r + '</span>';
      if (s.passed) h += '<span class="tag ok">통과 ✓</span>';
      h += '</div>';
      h += '<div class="ttl">' + esc(b.title || '') + '</div>';
      h += '<div class="src">출처: ' + esc(b.src) + (b.sec ? ' ' + esc(b.sec) : '') + '</div>';
      h += '<a class="open" href="' + esc(b.url) + '" target="_blank" rel="noopener">📄 시험지 열기 · ' + esc(b.pg || '') + '</a>';
      h += '<div class="how">' + esc(b.how || '') + '</div>';
      qList(b).forEach(function (q) {
        var p = c.pick[q.key] || '', mark = res && res.mark ? res.mark[q.key] : '';
        h += '<div class="q"><span class="n">' + esc(q.label) + (q.sub ? '<small>' + esc(q.sub) + '</small>' : '') + '</span><span class="ch">';
        ['①', '②', '③', '④', '⑤'].forEach(function (o) {
          h += '<button data-b="' + esc(b.no) + '" data-q="' + esc(q.key) + '" data-o="' + o + '" class="' + (p === o ? 'on' : '') + '"' + (lockd ? ' disabled' : '') + '>' + o + '</button>';
        });
        h += '</span>' + (mark ? '<span class="mk ' + (mark === 'O' ? 'o">⭕' : 'x">✗') + '</span>' : '') + '</span>';
        if (q.gsrc) h += '<div class="gsrc">문법 문제 출처: ' + esc(q.gsrc) + (q.gurl && q.gurl !== b.url ? ' · <a href="' + esc(q.gurl) + '" target="_blank" rel="noopener">시험지 열기</a>' : '') + '</div>';
        h += '</div>';
      });
      h += '<div class="lab">✍️ 이 글이 결국 하는 말 <small>(2~3문장, 내 말로)</small></div>';
      if (s.passed) h += '<div class="mine">' + esc(s.sum || '') + '</div>';
      else h += '<textarea data-sum="' + esc(b.no) + '" placeholder="' + (t === '문학' ? '이 작품이 결국 말하려는 것 (인물의 마음, 주제)을 써 봐' : '글쓴이가 결국 말하려는 것을 써 봐') + '">' + esc(c.sum) + '</textarea><div class="cnt" id="n-' + esc(b.no) + '">' + c.sum.length + '자</div>';
      if (!lockd) h += '<button class="go" data-check="' + esc(b.no) + '" data-t="' + esc(t) + '">채점하기</button>';
      if (res) {
        if (res.passed) h += '<div class="res ok">통과! ' + res.n + '문제 중 ' + res.ok + '개 맞힘.</div>';
        else if (res.next) h += '<div class="res no">' + res.n + '문제 중 ' + (res.n - res.ok) + '개 틀렸어. ✗ 표시된 문제를 시험지에서 다시 확인해 봐. 그다음 <b>새 지문으로 재시험</b>을 봐야 해.</div><button class="go gray" data-next="' + esc(t) + '">재시험 지문으로 가기 ›</button>';
        else h += '<div class="res no">' + res.n + '문제 중 ' + (res.n - res.ok) + '개 틀렸어. 준비된 재시험 지문을 다 썼어. 부모님께 말해 줘.</div>';
      }
      h += '</div>';
    });
    if (all.length > 1) {
      h += '<div class="days">'; all.forEach(function (x) { h += '<a href="?set=' + encodeURIComponent(x.key) + '" class="' + (x.key === g.key ? 'on' : '') + '">' + esc(x.title.replace(/^.*?(\d+\/\d+).*$/, '$1')) + '</a>'; }); h += '</div>';
    }
    root.innerHTML = h;
    markDash(g); save();
    root.querySelectorAll('[data-o]').forEach(function (bt) {
      bt.onclick = function () { var c = cur[bt.getAttribute('data-b')]; var k = bt.getAttribute('data-q'); c.pick[k] = c.pick[k] === bt.getAttribute('data-o') ? '' : bt.getAttribute('data-o'); keepDraft(); render(); };
    });
    root.querySelectorAll('[data-sum]').forEach(function (ta) {
      ta.oninput = function () { cur[ta.getAttribute('data-sum')].sum = ta.value; var n = document.getElementById('n-' + ta.getAttribute('data-sum')); if (n) n.textContent = ta.value.length + '자'; keepDraft(); };
    });
    root.querySelectorAll('[data-check]').forEach(function (bt) { bt.onclick = function () { check(g, bt.getAttribute('data-t'), bt.getAttribute('data-check'), bt); }; });
    root.querySelectorAll('[data-next]').forEach(function (bt) { bt.onclick = function () { var s = tState(g, bt.getAttribute('data-next')); s.r++; s.last = null; save(); render(); window.scrollTo(0, 0); }; });
  }

  function keepDraft() { ST._draft = cur; save(); }

  function sumPng(b, text, line) {
    var W = 1000, pad = 36, c = document.createElement('canvas'), ctx = c.getContext('2d');
    ctx.font = '26px sans-serif';
    var lines = [], para = (b.src + ' ' + (b.sec || '') + '\n' + line + '\n\n[이 글이 결국 하는 말]\n' + text).split('\n');
    para.forEach(function (p) { var l = ''; for (var i = 0; i < p.length; i++) { var t = l + p[i]; if (ctx.measureText(t).width > W - pad * 2 && l) { lines.push(l); l = p[i]; } else l = t; } lines.push(l); });
    c.width = W; c.height = pad * 2 + lines.length * 38;
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, c.height); ctx.fillStyle = '#111'; ctx.font = '26px sans-serif'; ctx.textBaseline = 'top';
    lines.forEach(function (l, i) { ctx.fillText(l, pad, pad + i * 38); });
    return c.toDataURL('image/png');
  }

  function check(g, t, no, bt) {
    var b = g.blocks.filter(function (x) { return x.no === no; })[0], c = cur[no], s = tState(g, t);
    if (s.passed || (s.last && s.last.no === no && !s.last.passed)) return;
    var ql = qList(b), miss = ql.filter(function (q) { return !c.pick[q.key]; });
    if (miss.length) { alert('아직 답을 안 고른 문제가 있어: ' + miss.map(function (q) { return q.label + (q.sub ? '(' + q.sub + ')' : ''); }).join(', ')); return; }
    var sum = (c.sum || '').trim();
    if (sum.length < MINSUM) { alert('이 글이 결국 하는 말을 2~3문장으로 써 줘. (지금 ' + sum.length + '자)'); return; }
    var mark = {}, ok = 0;
    ql.forEach(function (q) { var good = h6(SALT + '|' + no + '|' + q.key + '|' + c.pick[q.key]) === q.h; mark[q.key] = good ? 'O' : 'X'; if (good) ok++; });
    var wrong = ql.length - ok, passed = wrong <= MAXWRONG;
    var hasNext = !!blk(g, t, s.r + 1);
    var line = ql.map(function (q) { return q.label + (q.sub ? '(' + q.sub + ')' : '') + ' ' + c.pick[q.key] + ' ' + (mark[q.key] === 'O' ? 'O' : 'X'); }).join(', ') + ' → ' + ok + '/' + ql.length + (passed ? ' 통과' : ' 불통과');
    bt.disabled = true; bt.textContent = '보내는 중…';
    var body = JSON.stringify({ lesson: g.key, note: '국어 독해 · ' + t + (s.r ? ' 재시험' + s.r : '') + ' · ' + line + ' · 요지: ' + sum, answers: [{ no: no, data: sumPng(b, sum, line) }] });
    fetch(API, { method: 'POST', credentials: 'omit', redirect: 'follow', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: body })
      .then(function (r) { return r.json(); })
      .then(function (res) { if (!res || !res.ok) throw new Error(res && res.error ? res.error : '알 수 없는 오류'); fin(true); })
      .catch(function (err) { fin(false, err); });
    function fin(sent, err) {
      s.tries.push({ no: no, at: new Date().toISOString(), ok: ok, n: ql.length, sent: sent });
      s.last = { no: no, mark: mark, ok: ok, n: ql.length, passed: passed, next: !passed && hasNext };
      if (passed) { s.passed = true; s.sum = sum; }
      save(); render();
      if (!sent) alert('채점은 됐는데 기록을 보내지 못했어. 인터넷 연결을 확인해 줘.\n(' + (err && err.message ? err.message : err) + ')');
      var el = document.getElementById('c-' + no); if (el && el.scrollIntoView) el.scrollIntoView({ block: 'start' });
    }
  }

  ST = load(); if (ST._draft) cur = ST._draft;
  fetch(API + '?api=lesson', { credentials: 'omit', redirect: 'follow' })
    .then(function (r) { return r.json(); })
    .then(function (res) { if (!res || !res.ok) throw new Error(res && res.error ? res.error : '불러오기 실패'); DATA = res.data; render(); })
    .catch(function (err) { root.innerHTML = '<h1>문제를 불러오지 못했어</h1><p class="sub">잠시 뒤 새로고침해 줘. (' + esc(err && err.message ? err.message : err) + ')</p>'; });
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
