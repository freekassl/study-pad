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
      math: {
        set: '오답1217', label: '12/17 오답 클리닉', rule: null,
        hwKey: 'sp-math-hw-1217', hwTitle: '12/17 학원 숙제 (개념원리 ~64쪽, RPM ~31쪽)',
        tasks: {
          sat: [['k56', '개념원리 56~60쪽']],
          sun: [['k61', '개념원리 61~64쪽'], ['r144', 'RPM 144~158번 (25쪽~)'], ['r159', 'RPM 159~173번'], ['r174', 'RPM 174~188번 (~31쪽)']],
          mon: [['wk', '개념원리 틀린 문제 다시 풀기'], ['wr', 'RPM 틀린 문제 다시 풀기']]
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
    '.hwi{display:flex;align-items:center;gap:12px;text-align:left;width:100%;border:2px solid #d9dfea;background:#fff;border-radius:14px;padding:12px 14px;font-size:18px;font-weight:600;color:#1d2430}',
    '.hwi .bx{flex:none;width:28px;height:28px;border-radius:8px;border:2px solid #9aa6b8;display:flex;align-items:center;justify-content:center;font-size:18px;color:#fff}',
    '.hwi.on{border-color:#2e9d53;background:#f1fbf4;color:#2e7d32}',
    '.hwi.on .bx{background:#2e9d53;border-color:#2e9d53}',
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
    var hw = readLS(w.math.hwKey) || {};
    var tasks = (w.math.tasks && w.math.tasks[day]) || [];
    var hwDone = 0; tasks.forEach(function (t) { if (hw[t[0]]) hwDone++; });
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

    var counted = isMon ? [] : [{ id: 'eng', done: engDone }];
    if (mathCounted) counted.push({ id: 'math', done: mathDone });
    var earned = 0, max = 0, doneN = 0;
    counted.forEach(function (c) { max += REWARD[c.id]; if (c.done) { earned += REWARD[c.id]; doneN++; } });
    // 자유시간: 그날 영어 + 수학(체크리스트 다) + 국어·과학·역사 중 2개 = 4개
    var kssDone = 0; // 국어·과학·역사 미션은 아직 준비 중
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
      if (!kssDone) h += '<div class="s">국어·과학·역사 미션은 곧 열려</div>';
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
      h += '<div class="st">' + (hwAll ? '✓ ' + (isToday ? '오늘' : DAYKO[day]) + ' 수학 숙제 끝!' : (isToday ? '오늘' : DAYKO[day]) + ' 할 일 ' + hwDone + '/' + tasks.length) + '</div>';
      h += '<div class="hw">';
      tasks.forEach(function (t) {
        h += '<button class="hwi' + (hw[t[0]] ? ' on' : '') + '" data-hw="' + t[0] + '"><span class="bx">' + (hw[t[0]] ? '✓' : '') + '</span>' + esc(t[1]) + '</button>';
      });
      h += '</div>';
    }
    if (!mathCounted) h += '<div class="note">다 하면 체크해. 수학 게임 시간은 곧 열려.</div>';
    if (!isMon) h += '<a class="clinic" href="answer.html?set=' + encodeURIComponent(w.math.set) + '" data-go="1">' + esc(w.math.label) + ' · ' + esc(ms.text) + ' ›</a>';
    h += '</div>';

    if (!isMon) {
    // 준비 중 카드
    [['📖', '국어'], ['🔬', '과학'], ['🏛️', '역사']].forEach(function (x) {
      h += '<div class="m wait"><div class="top"><span class="ic">' + x[0] + '</span><span class="name">' + x[1] + '</span><span class="chip">+' + hm(30) + '</span></div>';
      h += '<div class="what">미션 준비 중</div><div class="st">곧 열려</div></div>';
    });
    }
    h += '</div>';

    root.innerHTML = h;
    root.querySelectorAll('[data-day]').forEach(function (b) { b.onclick = function () { picked = b.getAttribute('data-day'); render(); window.scrollTo(0, 0); }; });
    root.querySelectorAll('[data-hw]').forEach(function (b) {
      b.onclick = function () {
        var k = b.getAttribute('data-hw'), cur = readLS(w.math.hwKey) || {};
        if (cur[k]) delete cur[k]; else cur[k] = new Date().toISOString();
        try { localStorage.setItem(w.math.hwKey, JSON.stringify(cur)); } catch (e) {}
        render();
      };
    });
    root.querySelectorAll('[data-go]').forEach(function (a) { a.addEventListener('click', function () { try { sessionStorage.setItem(FLAG, '1'); } catch (e) {} }); });
  }

  function refresh() { mathP = null; mathErr = null; render(); }
  window.addEventListener('pageshow', function (e) { if (e.persisted) refresh(); });
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') refresh(); });
  render();
})();
