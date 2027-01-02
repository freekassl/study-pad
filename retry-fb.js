// 채점 결과를 시트에서 읽어 '다시 풀기'를 보여 준다 (국어 먹방, 사회 6-1 이 함께 쓴다).
// 12/26 재일님: "다시풀러가기를 눌렀을때 왜 점수가 깎였는지 피드백이 있었으면 / 객관식은 맞은건 맞은상태로 두고 틀린것만 다시 풀게"
// 시트 '문제' 탭 (아래 줄이 최신):
//   [도진 문제, <제출 번호>, 사진확인,   "X 2026-12-26 15:34", 이유]      ← O 는 통과
//   [도진 문제, <제출 번호>, 채점피드백, JSON, ""]
//   JSON = {"at":"2026-12-26 15:34"(사진확인 줄과 같은 시각), "score":73, "todo":"한 줄", "items":{
//     "2":{"s":0,"pick":"④","ask":"힌트"},  "5":{"s":8,"good":""},  "8-2":{"s":7,"good":"","why":"","ask":""} }}
//   제출 탭의 그림(제출 번호, '-복원')에서 칸마다 쓴 글씨를 잘라 보여 준다. 어느 기기에서 열어도 보이고, 통과한 뒤에도 보인다.
//   JSON 에 "how":1 을 넣으면 ask 앞의 이름이 "N점 더 받는 법"으로 나온다 (무엇을 어떻게 쓰면 되는지 적었을 때).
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
  function cutInk(im, capTop) {
    var W = im.naturalWidth, H = im.naturalHeight, k = W / 1000, c = document.createElement('canvas'); c.width = W; c.height = H;
    var x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0);
    var d = x.getImageData(Math.round(41 * k), 0, 1, H).data, out = [], s = -1;
    for (var y = 0; y <= H; y++) {
      var on = y < H && Math.abs(d[y * 4] - 207) < 22 && Math.abs(d[y * 4 + 1] - 214) < 22 && Math.abs(d[y * 4 + 2] - 227) < 22;
      if (on && s < 0) s = y;
      if (!on && s >= 0) { if (y - s >= 70 * k) out.push([s, y]); s = -1; }
    }
    return out.map(function (b) {
      var h = b[1] - b[0], q = x.getImageData(Math.round(50 * k), b[0] + 6, Math.round(900 * k), h - 12).data, n = 0;
      for (var i = 0; i < q.length; i += 8) if (q[i] < 90 && q[i + 1] < 90 && q[i + 2] < 90) n++;
      if (n < 20) return null; // 빈 칸
      var top = Math.max(0, b[0] - Math.round(capTop * k)), o = document.createElement('canvas'); o.width = Math.round(940 * k); o.height = b[1] + 4 - top;
      o.getContext('2d').drawImage(c, Math.round(30 * k), top, o.width, o.height, 0, 0, o.width, o.height);
      return { url: o.toDataURL('image/png'), sig: h + ':' + n, cv: o, w: o.width, h: o.height };
    });
  }
  // 그림에서 쓴 글씨 칸만 이어 붙인 그림 (점수 같은 글은 뺀다)
  function inkOnly(url) {
    return new Promise(function (ok, no) {
      var im = new Image(); im.onerror = no;
      im.onload = function () {
        try {
          var L = cutInk(im, 0).filter(Boolean), n = L.length, H = 10, cv = document.createElement('canvas'), x;
          if (!n) throw new Error('x');
          L.forEach(function (b) { H += b.h + 10; }); cv.width = L[0].w; cv.height = H;
          x = cv.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, cv.width, H);
          var y = 10; L.forEach(function (b) { x.drawImage(b.cv, 0, y); y += b.h + 10; });
          ok(cv.toDataURL('image/jpeg', 0.85));
        } catch (e) { no(e); }
      };
      im.src = url;
    });
  }
  function kst(iso) { var t = Date.parse(iso || ''); return t ? new Date(t + 9 * 3600000).toISOString().slice(0, 16).replace('T', ' ') : ''; }
  // 더 쓸 수 있는 것 (없으면 예전과 같음): pass 통과 점수(80), capTop 글씨를 자를 때 칸 위로 더 보여 줄 높이(36), live() 지금 이 번호의 화면인가, seed 시트에 줄이 없을 때 쓸 예전 결과 {s,t,fb}
  // o: { no, sentIso(): 이 기기에서 마지막으로 낸 시각(ISO), busy(): 펜 쓰는 중, change(): 다시 그리기, boxes: 제출 그림의 쓰기 칸 수 }
  function start(o) {
    var KEY = 'sp-result-' + o.no, C = null, R = { ready: false, err: false };
    try { C = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) {}
    if (!C || typeof C !== 'object') C = {};
    function seed(n) { if (!n.s && o.seed) { n.s = o.seed.s; n.t = o.seed.t; n.fb = o.seed.fb; n.old = 1; } return n; }
    seed(C);
    R.seeded = function () { return !!C.old; };
    R.sent = function () { return !!C.up; }; // 시트에 낸 줄이 있는가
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
    // 다시 낼 때 비워 두면 지난번 점수가 그대로인 칸
    R.had = function (k) { var it = C.s && C.fb && C.fb.items && C.fb.items[k]; return !!(it && it.s > 0); };
    R.padHtml = function (k, max) {
      var it = R.item(k); if (!it || typeof it.s !== 'number') return '';
      if (it.s >= max) return '<div class="fbk ok"><b>✓ ' + it.s + ' / ' + max + '점</b>' + (it.good ? ' ' + esc(it.good) : '') + '</div>';
      return '<div class="fbk"><b>' + (R.state() === 'pass' ? '' : '지난번 ') + it.s + ' / ' + max + '점</b>'
        + (it.good ? '<div><i>👍 잘한 점</i>' + esc(it.good) + '</div>' : '') + (it.why ? '<div><i>✂️ 깎인 까닭</i>' + esc(it.why) + '</div>' : '')
        + (it.ask ? '<div><i>' + (C.fb && C.fb.how ? '✏️ ' + (max - it.s) + '점 더 받는 법' : '💭 생각해 보기') + '</i>' + esc(it.ask).replace(/\( {2,}\)/g, '(' + '&nbsp;'.repeat(6) + ')') + '</div>' : '') + '</div>';
    };
    R.topHtml = function (submitted) {
      var s = R.state(), f = R.fb();
      if (s === 'retry') return '<div class="fbtop"><b>🔁 다시 풀기' + (f && f.score != null ? ' · 지난번 ' + esc(f.score) + '점 (' + (o.pass || 80) + '점이면 통과)' : '') + '</b><div>' + esc(f && f.todo ? f.todo : C.why || '틀린 문제와 점수가 깎인 칸을 고쳐서 다시 제출해 주세요.') + '</div>'
        + '<div>비워 둔 칸은 지난번 답과 점수가 그대로예요. 고칠 칸만 새로 쓰면 돼요.</div></div>';
      if (s === 'wait') return '<div class="fbtop w"><b>✅ 다시 낸 답을 채점하고 있어요.</b></div>';
      if (s === 'pass') return '<div class="fbtop p"><b>🎉 통과했어요!' + (f && f.score != null ? ' ' + esc(f.score) + '점' : '') + '</b>' + (f && f.todo ? '<div>' + esc(f.todo) + '</div>' : '') + '</div>';
      if (submitted && !R.ready) return '<div class="fbtop w">' + (R.err ? '채점 결과를 불러오지 못했어요. 새로고침해 주세요.' : '채점 결과를 확인하는 중이에요.') + '</div>';
      return '';
    };
    // ----- 낸 그림에서 쓴 글씨 보여 주기 -----
    var PIC = {};
    function subs() { return C.subs || []; }
    function capOf(i) { var s = subs()[i], m = /(\d\d)-(\d\d) (\d\d:\d\d)/.exec(s.t) || []; return (s.fix ? '다시 쓴 답' : i === 0 ? '처음 낸 답' : '다시 낸 답') + ' · ' + (+m[1]) + '/' + (+m[2]) + ' ' + (m[3] || ''); }
    // 제출 그림(폭 1000)에서 테두리 선(#cfd6e3)이 길게 이어지는 곳이 쓰기 칸이다
    function cut(im) { return cutInk(im, o.capTop == null ? 36 : o.capTop); }
    function getPics() {
      if (R.state() === 'none') return;
      subs().forEach(function (s) {
        var p = PIC[s.img]; if (p && (!p.err || Date.now() - p.err < 20000)) return;
        p = PIC[s.img] = {};
        fetch(API2.replace('api=status', 'api=img') + '&r=' + s.img + '&t=' + Date.now(), { credentials: 'omit', redirect: 'follow' }).then(function (r) { return r.json(); }).then(function (r) {
          if (!r || !r.ok) throw new Error('x');
          var im = new Image();
          im.onload = function () { try { p.box = cut(im); } catch (e) { p.box = []; } if (p.box.length !== o.boxes) p.box = []; R.paint(); };
          im.onerror = function () { p.err = Date.now(); R.paint(); };
          p.url = im.src = 'data:' + r.data.mime + ';base64,' + r.data.b64;
        }).catch(function () { p.err = Date.now(); R.paint(); });
      });
    }
    // 칸 자리: 쓰기 칸 순서(0부터)마다 하나. 통과한 화면에서는 펼쳐서, 다시 풀 때는 접어서
    R.inkHtml = function (i, open) {
      if (R.state() === 'none' || !subs().length) return '';
      return open ? '<div class="fbink" data-ink="' + i + '"></div>' : '<details class="hint" data-h="ink' + i + '"' + (R.open['ink' + i] ? ' open' : '') + '><summary>📄 지난번에 쓴 답 보기</summary><div class="fbink" data-ink="' + i + '"></div></details>';
    };
    R.open = {};
    R.allHtml = function () { return R.state() === 'none' || !subs().length ? '' : '<div class="card"><details class="hint" data-h="inkall"' + (R.open.inkall ? ' open' : '') + '><summary>📷 낸 답 사진 전체 보기</summary><div class="fbink" data-inkall="1"></div></details></div>'; };
    function img(u, cap) { return '<div class="cap">' + cap + '</div><img src="' + u + '" alt="' + cap + '">'; }
    R.paint = function () {
      if (o.live && !o.live()) return;
      var L = subs(), wait = L.some(function (s) { var p = PIC[s.img]; return !p || (!p.err && !p.box); }), bad = L.some(function (s) { return (PIC[s.img] || {}).err; });
      document.querySelectorAll('[data-ink]').forEach(function (el) {
        var i = +el.getAttribute('data-ink'), got = [], h = '';
        L.forEach(function (s, n) { var p = PIC[s.img], b = p && p.box && p.box[i]; if (b && !(got.length && got[got.length - 1].b.sig === b.sig)) got.push({ b: b, n: n }); });
        if (got.length) {
          var z = got.pop(); h = img(z.b.url, capOf(z.n));
          if (got.length) h += '<details class="old"><summary>전에 쓴 답도 보기</summary>' + got.reverse().map(function (g) { return img(g.b.url, capOf(g.n)); }).join('') + '</details>';
        } else h = '<div class="cap">' + (wait ? '쓴 답을 불러오는 중이에요…' : bad ? '쓴 답을 불러오지 못했어요. 새로고침해 주세요.' : '쓴 글씨가 없어요.') + '</div>';
        if (el.__h !== h) { el.innerHTML = h; el.__h = h; }
      });
      document.querySelectorAll('[data-inkall]').forEach(function (el) {
        var h = L.map(function (s, n) { var p = PIC[s.img]; return p && p.url ? img(p.url, capOf(n)) : ''; }).join(''); if (el.__h !== h) { el.innerHTML = h; el.__h = h; }
      });
      document.querySelectorAll('details[data-h^="ink"]').forEach(function (d) { if (!d.__t) { d.__t = 1; d.addEventListener('toggle', function () { R.open[d.getAttribute('data-h')] = d.open; }); } });
      getPics();
    };
    var shown = null;
    function draw() {
      var sig = JSON.stringify(C) + R.state() + R.ready + R.err; if (sig === shown) return;
      if (o.busy()) { setTimeout(draw, 1200); return; }
      shown = sig; o.change(); R.paint();
    }
    function load() {
      return Promise.all([get(API), get(API2).catch(function () { return null; })]).then(function (d) {
        var n = {};
        (d[0].items || []).forEach(function (x) {
          if (x.no !== o.no) return;
          if (x.kind === '사진확인') { var m = /^\s*(O|X)\s*(\d{4}-\d\d-\d\d \d\d:\d\d)?/.exec(String(x.text == null ? '' : x.text)); if (m) { n.s = m[1]; n.t = m[2] || ''; n.why = String(x.size || ''); } }
          else if (x.kind === '채점피드백') { try { var f = JSON.parse(x.text); if (f && typeof f === 'object') n.fb = f; } catch (e) {} }
        });
        n.up = C.up || ''; n.subs = C.subs || [];
        if (d[1]) {
          n.subs = [];
          (d[1].rows || []).forEach(function (r) {
            var t = String(r.t || ''); if (r.no === o.no && t.slice(0, 16) > n.up) n.up = t.slice(0, 16);
            if ((r.no === o.no || r.no === o.no + '-복원') && r.img) n.subs.push({ t: t, img: +r.img, fix: r.no !== o.no ? 1 : 0 }); // 복원: 낸 그림에 빠진 글씨를 되살린 줄. 새 제출로 치지 않는다
          });
          n.subs.sort(function (a, b) { return a.t < b.t ? -1 : 1; });
        }
        C = seed(n); R.ready = true; R.err = false;
        try { localStorage.setItem(KEY, JSON.stringify(C)); } catch (e) {}
      }).catch(function () { R.err = true; }).then(draw);
    }
    R.load = load;
    document.addEventListener('visibilitychange', function () { if (!document.hidden) load(); });
    var css = document.createElement('style');
    css.textContent = '.fbk{margin:4px 0;padding:6px 10px;border-radius:8px;background:#eef4ff;border:1px solid #c3d5f7;font-size:14.5px;line-height:1.5;word-break:keep-all}.fbk b{color:#2d5bb8}.fbk i{font-style:normal;font-weight:800;margin-right:6px;color:#33405a}.fbk.ok{background:#e8f7ed;border-color:#bfe3cc}.fbk.ok b{color:#1e6b3a}'
      + '.fbtop{margin:4px 0 6px;padding:8px 11px;border-radius:10px;background:#fffaf0;border:1.5px solid #f0c36a;font-size:14.5px;line-height:1.5;word-break:keep-all}.fbtop b{font-size:15.5px}.fbtop.w{background:#f6f8fc;border-color:#d2d9e5}.fbtop.p{background:#e8f7ed;border-color:#9ad4ae}'
      + '.fbink img{display:block;width:100%;border-radius:8px}.fbink .cap{font-size:12.5px;font-weight:800;color:#5a6577;margin:4px 0 2px}.fbink .old summary{font-size:13px;font-weight:700;color:#2d5bb8;padding:5px 0;cursor:pointer}';
    document.head.appendChild(css);
    return R;
  }
  // 답 지키기: 이 화면에서 손대지 않은 칸은, 다른 기기에서 온 빈 답이나 오래된 화면이 지우지 못한다
  function guard(ids) {
    var T = {};
    function full(v) { return v !== null && v !== undefined && v !== '' && !(Array.isArray(v) && !v.length); }
    return {
      touch: function (id) { if (id) T[id] = 1; else ids.forEach(function (x) { T[x] = 1; }); },
      // 새로 읽은 상태 next 에 지금 화면의 상태 mine 을 합친다. mine 에서 살린 것이 있으면 true
      merge: function (next, mine) {
        var kept = false;
        ids.forEach(function (id) {
          var a = next.strokes[id] || [], b = mine.strokes[id] || [];
          if (T[id] ? !b.length || a.length < b.length : !a.length) { if (a.length !== b.length) kept = true; next.strokes[id] = b; }
        });
        ['pick', 'sel', 'picks'].forEach(function (m) { if (mine[m] && next[m]) Object.keys(mine[m]).forEach(function (k) { if (full(mine[m][k]) && !full(next[m][k])) { next[m][k] = mine[m][k]; kept = true; } }); });
        if (mine.q && next.q) Object.keys(mine.q).forEach(function (k) { if (next.q[k] && full(mine.q[k].ans) && !full(next.q[k].ans)) { next.q[k].ans = mine.q[k].ans; kept = true; } });
        ['first', 'sent'].forEach(function (m) { if (mine[m] && !next[m]) { next[m] = mine[m]; kept = true; } });
        return kept;
      },
      // 저장하기 전: 손대지 않은 칸은 저장된 글씨가 더 많으면 그 글씨를 가져온다. 바뀐 칸 번호를 돌려준다
      fill: function (mine, saved) {
        return ids.filter(function (id) { if (T[id] || (saved.strokes[id] || []).length <= (mine.strokes[id] || []).length) return false; mine.strokes[id] = saved.strokes[id]; return true; });
      }
    };
  }
  window.RetryFb = { start: start, guard: guard, inkOnly: inkOnly };
})();
