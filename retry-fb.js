// 채점 결과를 시트에서 읽어 '다시 풀기'를 보여 준다 (국어 먹방, 사회 6-1 이 함께 쓴다).
// 12/26 재일님: "다시풀러가기를 눌렀을때 왜 점수가 깎였는지 피드백이 있었으면 / 객관식은 맞은건 맞은상태로 두고 틀린것만 다시 풀게"
// 시트 '문제' 탭 (아래 줄이 최신):
//   [도진 문제, <제출 번호>, 사진확인,   "X 2026-12-26 15:34", 이유]      ← O 는 통과
//   [도진 문제, <제출 번호>, 채점피드백, JSON, ""]
//   JSON = {"at":"2026-12-26 15:34"(사진확인 줄과 같은 시각), "score":73, "todo":"한 줄", "items":{
//     "2":{"s":0,"pick":"④","ask":"힌트"},  "5":{"s":8,"good":""},  "8-2":{"s":7,"good":"","why":"","ask":""} }}
//   번호는 문제 번호, 칸이 여럿이면 "8-2" 처럼 쓴다. 고르기 문제는 틀린 것만 적으면 된다.
(function () {
  if (window.RetryFb) return;
  var API = 'https://script.google.com/macros/s/AKfycbyF7P3Kw9PEZ2T6ZIiDnwfsKZNc0z2Laru1H3K5RGd5ejFQWiLC7ZR1vFHxuiVNxIk4/exec?api=lesson';
  var API2 = 'https://script.google.com/macros/s/AKfycbz8HaUPKFXRrZ0OZKoX0hB1u_I_VtUnN4cDZztOqoRAzgO-KvjzowN3KOcXoLFbk7NS/exec?api=status';
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function get(u) {
    return fetch(u + '&t=' + Date.now(), { credentials: 'omit', redirect: 'follow' }).then(function (r) { return r.json(); })
      .then(function (r) { if (!r || !r.ok) throw new Error('x'); return r.data || {}; });
  }
  function kst(iso) { var t = Date.parse(iso || ''); return t ? new Date(t + 9 * 3600000).toISOString().slice(0, 16).replace('T', ' ') : ''; }
  // o: { no, sentIso(): 이 기기에서 마지막으로 낸 시각(ISO), busy(): 펜 쓰는 중, change(): 다시 그리기 }
  function start(o) {
    var KEY = 'sp-result-' + o.no, C = null, R = { ready: false, err: false };
    try { C = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) {}
    if (!C || typeof C !== 'object') C = {};
    // none = 채점 전, retry = 불통과라 다시 풀 차례, wait = 다시 낸 뒤 채점 기다림, pass = 통과
    R.state = function () {
      if (!C.s) return 'none';
      if (C.s === 'O') return 'pass';
      var a = kst(o.sentIso()), last = a > (C.up || '') ? a : (C.up || '');
      return C.t && last > C.t ? 'wait' : 'retry';
    };
    R.fb = function () { var s = R.state(); return (s === 'retry' || s === 'pass') && C.fb && String(C.fb.at || '').slice(0, 16) === C.t ? C.fb : null; };
    R.item = function (k) { var f = R.fb(); return (f && f.items && f.items[k]) || null; };
    // 이 기기에 처음 답이 없을 때 쓸, 채점 때 적어 둔 고르기 결과 (state 와 상관없이)
    R.known = function (k) { return C.fb && C.fb.items ? C.fb.items[k] || { full: true } : null; };
    R.padHtml = function (k, max) {
      var it = R.item(k); if (!it || typeof it.s !== 'number') return '';
      if (it.s >= max) return '<div class="fbk ok"><b>✓ ' + it.s + ' / ' + max + '점</b>' + (it.good ? ' ' + esc(it.good) : '') + '</div>';
      return '<div class="fbk"><b>지난번 ' + it.s + ' / ' + max + '점</b>'
        + (it.good ? '<div><i>👍 잘한 점</i>' + esc(it.good) + '</div>' : '') + (it.why ? '<div><i>✂️ 깎인 까닭</i>' + esc(it.why) + '</div>' : '')
        + (it.ask ? '<div><i>💭 생각해 보기</i>' + esc(it.ask) + '</div>' : '') + '</div>';
    };
    R.topHtml = function (submitted, noInk) {
      var s = R.state(), f = R.fb();
      if (s === 'retry') return '<div class="fbtop"><b>🔁 다시 풀기' + (f && f.score != null ? ' · 지난번 ' + esc(f.score) + '점 (80점이면 통과)' : '') + '</b><div>' + esc(f && f.todo ? f.todo : C.why || '틀린 문제와 점수가 깎인 칸을 고쳐서 다시 제출해 주세요.') + '</div>'
        + (noInk ? '<div class="warn">이 기기에는 지난번에 쓴 글씨가 없어요. 글씨를 쓴 기기에서 열면 이어서 고칠 수 있어요.</div>' : '') + '</div>';
      if (s === 'wait') return '<div class="fbtop w"><b>✅ 다시 낸 답을 채점하고 있어요.</b></div>';
      if (s === 'pass') return '<div class="fbtop p"><b>🎉 통과했어요!' + (f && f.score != null ? ' ' + esc(f.score) + '점' : '') + '</b></div>';
      if (submitted && !R.ready) return '<div class="fbtop w">' + (R.err ? '채점 결과를 불러오지 못했어요. 새로고침해 주세요.' : '채점 결과를 확인하는 중이에요.') + '</div>';
      return '';
    };
    var shown = null;
    function draw() {
      var sig = JSON.stringify(C) + R.state() + R.ready + R.err; if (sig === shown) return;
      if (o.busy()) { setTimeout(draw, 1200); return; }
      shown = sig; o.change();
    }
    function load() {
      return Promise.all([get(API), get(API2).catch(function () { return null; })]).then(function (d) {
        var n = {};
        (d[0].items || []).forEach(function (x) {
          if (x.no !== o.no) return;
          if (x.kind === '사진확인') { var m = /^\s*(O|X)\s*(\d{4}-\d\d-\d\d \d\d:\d\d)?/.exec(String(x.text == null ? '' : x.text)); if (m) { n.s = m[1]; n.t = m[2] || ''; n.why = String(x.size || ''); } }
          else if (x.kind === '채점피드백') { try { var f = JSON.parse(x.text); if (f && typeof f === 'object') n.fb = f; } catch (e) {} }
        });
        n.up = C.up || '';
        if (d[1]) (d[1].rows || []).forEach(function (r) { var t = String(r.t || '').slice(0, 16); if (r.no === o.no && t > n.up) n.up = t; });
        C = n; R.ready = true; R.err = false;
        try { localStorage.setItem(KEY, JSON.stringify(C)); } catch (e) {}
      }).catch(function () { R.err = true; }).then(draw);
    }
    R.load = load;
    document.addEventListener('visibilitychange', function () { if (!document.hidden) load(); });
    var css = document.createElement('style');
    css.textContent = '.fbk{margin:4px 0;padding:6px 10px;border-radius:8px;background:#eef4ff;border:1px solid #c3d5f7;font-size:14.5px;line-height:1.5;word-break:keep-all}.fbk b{color:#2d5bb8}.fbk i{font-style:normal;font-weight:800;margin-right:6px;color:#33405a}.fbk.ok{background:#e8f7ed;border-color:#bfe3cc}.fbk.ok b{color:#1e6b3a}'
      + '.fbtop{margin:4px 0 6px;padding:8px 11px;border-radius:10px;background:#fffaf0;border:1.5px solid #f0c36a;font-size:14.5px;line-height:1.5;word-break:keep-all}.fbtop b{font-size:15.5px}.fbtop .warn{color:#b42318;font-weight:800}.fbtop.w{background:#f6f8fc;border-color:#d2d9e5}.fbtop.p{background:#e8f7ed;border-color:#9ad4ae}';
    document.head.appendChild(css);
    return R;
  }
  window.RetryFb = { start: start };
})();
