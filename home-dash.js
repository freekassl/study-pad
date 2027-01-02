// 공부 미션 대시보드 (home.html, home.html?kid=2) + 다른 페이지의 "주말 미션으로" 버튼
// 아이 이름, 정답은 이 파일에 없음.
(function () {
  var API = 'https://script.google.com/macros/s/AKfycbyF7P3Kw9PEZ2T6ZIiDnwfsKZNc0z2Laru1H3K5RGd5ejFQWiLC7ZR1vFHxuiVNxIk4/exec';
  var FLAG = 'sp-from-dash';

  // ===== 설정 (주말마다 여기만 바꾸면 됨) =====
  // math.rule: 'hw' = 그날 수학 숙제 항목이 모두 통과되면 게임 1시간 (12/19 부모님: "수학은 주어진거 완료하면 1시간")
  var WEEKENDS = [
    {
      sat: '2026-12-19', sun: '2026-12-20', mon: '2026-12-21',
      vocab: { sat: 'vocab-w1-sat', sun: 'vocab-w1-sun' },
      vocabUrl: { sat: 'vocab.html?day=sat&v=2', sun: 'vocab.html?day=sun&v=2' },
      // 국어: 새 시험형 페이지 2지문 (100점 시험형, 이 기기 localStorage에 답안 저장, PNG 내보내기 · 시트 기록 없음)
      //   12/20: 오늘 2지문 — 지문 1 극지방 개발 vs 보존(kor-kice.html) + 지문 2 지역 축제 내실화(kor-kice-2.html)
      kor: { sun: { set: '국어KICE', url: 'kor-kice.html?v=20', key: 'kor-kice-polar-v2', what: '2019 평가원 중3 · 오늘 2지문 (100점 + 보너스 3)', status: '95점 통과 · 객관식 + 서술형 30 + 논술형', links: [
        { t: '지문 1 · 극지방 개발 vs 보존', s: '객관식 15 · 서술형 30 · 논술형 55', url: 'kor-kice.html?v=20' },
        { t: '지문 2 · 지역 축제 내실화', s: '객관식 10 · 서술형 30 · 논술형 60', url: 'kor-kice-2.html?v=19' }
      ] } },
      // 역사: history3-1.html 이 이 기기 localStorage[key] = {pass,sent,done} 를 남기고, 결과를 보내면 시트 제출에 '<set>-결과-통과' 줄이 생김
      his: { sun: { set: '중3역사1', url: 'history3-1.html', key: 'his-w1-sun', what: '중3 역사② 1차시 · 고조선의 성립 (교과서 8~12쪽)' } },
      math: {
        set: '오답1217', label: '12/17 오답 클리닉', rule: 'hw',
        // 숙제 인증: 사진을 시트 '제출'에 보내고, Claude가 '단계 기록'에 O/X, 불통과 이유는 '문제' 탭 H열에 씀
        hwSet: '숙제1217', hwKey: 'sp-math-hw-1217-sent', hwTitle: '12/17 학원 숙제 (개념원리 ~64쪽, RPM ~31쪽)',
        tasks: {
          sat: [['숙제1217-토', '개념원리 56~60쪽']],
          sun: [['숙제1217-일1', '1타임: 개념원리 61~64쪽 + RPM 144~165번'], ['숙제1217-일2', '2타임: RPM 166~188번']],
          mon: [['숙제1217-월', '개념원리·RPM 틀린 문제 다시 풀기']]
        },
        // 월요일 과제: 일요일 숙제에서 틀리거나 못 푼 문제의 오답 노트 (answer.html?set=...)
        monSet: '오답1221', monLabel: '12/21 오답 노트'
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
    '.grid{display:grid;grid-template-columns:1fr;gap:14px;align-items:start}',
    '@media(min-width:640px){.grid{grid-template-columns:1fr 1fr}}',
    'a.m,div.m{display:block;background:#fff;border-radius:20px;padding:18px 18px 16px;box-shadow:0 2px 10px rgba(20,30,60,.07);color:inherit;text-decoration:none;border:3px solid transparent;position:relative;min-height:150px}',
    '.m.done{border-color:#dfe8e2;background:#f8faf9;box-shadow:none}',
    '.m.wait{opacity:.55;box-shadow:none;background:#eceff4}',
    '.m .top{display:flex;align-items:center;gap:10px}',
    '.m .ic{font-size:34px;line-height:1}',
    '.m .name{font-size:23px;font-weight:800}',
    '.m .chip{margin-left:auto;font-size:16px;font-weight:800;padding:5px 12px;border-radius:20px;background:#fff3d6;color:#a35d00;white-space:nowrap}',
    '.m.done .chip{background:#e3efe7;color:#3f7a52}',
    '.m.wait .chip{background:#dde2ea;color:#5a6577}',
    '.m .what{font-size:17px;line-height:1.5;margin:10px 0 8px;color:#3a4456}',
    '.m .st{font-size:17px;font-weight:700;color:#2d5bb8}',
    '.m.done .st{color:#5b8a69}',
    '.m.wait .st{color:#5a6577;font-weight:600}',
    '.m .note{font-size:14px;color:#8a5a00;margin-top:6px}',
    '.m .go{position:absolute;right:16px;bottom:14px;font-size:16px;font-weight:700;color:#3b6fd8}',
    '.m.done .go{color:#5b8a69}',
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
    '.hwi .selfpic{display:block;margin:6px 0 0 40px;padding:6px 0;border:0;background:none;color:#5a6577;font-size:14px;text-decoration:underline}',
    '.hwi .hs small{font-weight:400}',
    '.hwi details.gr summary{list-style:none;cursor:pointer;text-align:center}',
    '.hwi details.gr summary::-webkit-details-marker{display:none}',
    '.hwi .gtxt{white-space:pre-line;color:#1d2430;margin:8px 0 0 40px}',
    '.hwi.pass{border-color:#dfe8e2;background:#f8faf9;color:#4f7a5c}',
    '.hwi.pass .bx{background:#8fb89c;border-color:#8fb89c}',
    '.hwi.pass .hs{color:#5b8a69}',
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
    '.bonus .s{font-size:15px;color:#5a6577}',
    '.days.d7{grid-template-columns:repeat(7,1fr);gap:6px}',
    '.d7 .day{padding:10px 2px;font-size:19px;border-radius:14px}',
    '.d7 .day small{font-size:12px}',
    '.d7 .day.we{color:#b4532a}',
    '.d7 .day.on{color:#2d5bb8}',
    '.wk{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:0 0 8px;font-size:15px;color:#5a6577;font-weight:700}',
    '.wkb{border:0;background:#e4e8f0;border-radius:12px;padding:8px 12px;font-size:15px;font-weight:700;color:#1d2430}',
    '.wkb.t{padding:4px 10px;font-size:13px;background:#3b6fd8;color:#fff}',
    '.earn .ph{font-size:30px}',
    '.m .st.bad{color:#b42318}',
    '.m .st.okk{color:#2e7d32}',
    '.m .st.waitk{color:#8a5a00}',
    '.m a.btn-go{display:block;margin-top:14px;padding:13px 14px;border-radius:14px;background:#3b6fd8;color:#fff;text-align:center;font-size:17px;font-weight:800;text-decoration:none}',
    '.m.done a.btn-go{background:#2e9d53}',
    '.m .kl{display:flex;flex-direction:column;gap:8px;margin-top:14px}',
    '.m a.klb{display:flex;align-items:center;gap:10px;padding:11px 14px;border-radius:14px;background:#f5f8ff;border:2px solid #c9d7f5;color:#1d2430;text-decoration:none}',
    '.m a.klb .kx{display:block;min-width:0}',
    '.m a.klb .kt{display:block;font-size:17px;font-weight:800;color:#2d5bb8;line-height:1.3}',
    '.m a.klb .ks{display:block;font-size:14px;font-weight:600;color:#5a6577;margin-top:2px}',
    '.m a.klb .ka{margin-left:auto;font-size:22px;font-weight:800;color:#3b6fd8;flex:none;line-height:1}',
    '.m a.fbb{display:block;margin:-2px 0 0;padding:8px 12px;border-radius:12px;background:#fff;border:1.5px solid #dfe4ee;color:#3a4456;text-decoration:none;font-size:14.5px;font-weight:700;text-align:center}',
    '.m a.fbb:active{background:#f3f5f9}',
    '.m.trial .name{font-size:20px}',
    '.m details.kor-rec{margin-top:12px;border-top:1px solid #e4e8f0;padding-top:10px}',
    '.m details.kor-rec>summary{cursor:pointer;font-size:16px;font-weight:800;color:#2d5bb8;padding:2px 0}',
    '.kres{margin-top:10px;padding:12px 12px 10px;border-radius:14px;background:#f7f8fb;border:2px solid #dfe4ee}',
    '.kres.fail{background:#fff5f4;border-color:#f6b8b2}',
    '.kres.pass{background:#f1fbf4;border-color:#a8dbb5}',
    '.kres.wait{background:#fffbea;border-color:#f3c969}',
    '.kres .kh{display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:16.5px;font-weight:800}',
    '.kres .kt{font-size:14px;color:#5a6577;margin-top:3px}',
    '.kres .kc{font-size:15.5px;line-height:1.55;margin-top:8px;color:#1d2430;white-space:pre-wrap}'
  ].join('\n');
  document.head.appendChild(css);

  var root = document.getElementById('dash');
  var mathP = null, mathErr = null, mathLoading = false;
  var hwP = null, hwErr = null, hwLoading = false, sending = null;
  var korP = null, korErr = null, korLoading = false, korFor = '';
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

  var grOpen = {};
  // 오답 노트 세트 진행 상황은 set 별로 한 번만 받아 둔다 (월요일 카드와 패스해 온 카드가 함께 쓴다)
  var monCache = {}, monTried = {};
  function monLoad(set) {
    if (!set || monCache[set] || monTried[set]) return;
    monTried[set] = 1;
    fetch(API + '?api=progress&set=' + encodeURIComponent(set), { credentials: 'omit', redirect: 'follow' })
      .then(function (r) { return r.json(); })
      .then(function (res) { if (!res || !res.ok) throw new Error('불러오기 실패'); monCache[set] = res.data; })
      .catch(function () {})
      .then(function () { render(); });
  }
  function loadMon(w) { if (w.math.monSet) monLoad(w.math.monSet); }
  // 오답 노트: 1단계(다시 풀기)·2단계(쌍둥이) 통과 여부 → 카드 항목
  function monItemsFor(set, label, one) { // one = 1단계(다시 풀기)만 있는 세트
    monLoad(set);
    var url = 'answer.html?set=' + encodeURIComponent(set);
    var names = { 1: '1단계 · 오답 다시 풀기', 2: '2단계 · 쌍둥이 문제' };
    var d = monCache[set] || null;
    return (one ? [1] : [1, 2]).map(function (n) {
      var st = d && d.stages && d.stages[n] ? d.stages[n] : null;
      var pass = !!(st && st.passed);
      return { x: { no: set + '-' + n, label: label + ' · ' + names[n], lk: { url: url, text: '✏️ 오답 노트 하러 가기 ›' } }, st: { s: pass ? 'pass' : 'todo' }, up: '', ready: true };
    });
  }
  function monItems(w) { return monItemsFor(w.math.monSet, w.math.monLabel); }

  // 국어 독해 채점 현황 (시트 단계 기록 + 문제 H열 코멘트)
  function loadKor(kc) {
    if (!kc || !kc.set || korLoading || korFor === kc.set) return;
    korLoading = true; korFor = kc.set; korP = null; korErr = null;
    fetch(API + '?api=progress&set=' + encodeURIComponent(kc.set), { credentials: 'omit', redirect: 'follow' })
      .then(function (r) { return r.json(); })
      .then(function (res) { if (!res || !res.ok) throw new Error(res && res.error ? res.error : '불러오기 실패'); korP = res.data; })
      .catch(function (e) { korErr = e && e.message ? e.message : String(e); })
      .then(function () { korLoading = false; render(); });
  }

  // 한 항목의 상태: pass / fail / wait / todo
  function hwItem(w, no) {
    var st = hwP && hwP.stages && hwP.stages[1] ? hwP.stages[1] : null;
    var res = st && st.status ? st.status[no] : '';
    var hint = st && st.hints ? (st.hints[no] || '') : '';
    var sent = (readLS(w.math.hwKey) || {})[no];
    if (res === 'O') return { s: 'pass', note: hint || ((photoRes(no) || {}).why || '') };
    if (res === 'X') {
      if (sent && sent.prevStatus === 'X' && sent.prevHint === hint) return { s: 'wait', sent: sent };
      return { s: 'fail', why: hint };
    }
    if (sent) return { s: 'wait', sent: sent };
    var up = hwUp(no);
    if (up.n) return { s: 'wait', sent: { n: up.n } };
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

  function postPhotos(lessonKey, no, note, files, onDone) {
    if (!files.length) return;
    if (files.length > 12) { alert('한 번에 12장까지 보낼 수 있어.'); return; }
    var i = 0;
    sending = { no: no, i: 0, n: files.length }; render();
    var next = function () {
      if (i >= files.length) {
        onDone();
        sending = null; render();
        alert('사진 ' + files.length + '장 보냈어! 확인되면 통과로 바뀌어.');
        return;
      }
      sending.i = i + 1; render();
      photoData(files[i]).then(function (d) {
        return fetch(API, { method: 'POST', credentials: 'omit', redirect: 'follow',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({ lesson: lessonKey, note: note + ' ' + (i + 1) + '/' + files.length, answers: [{ no: no, data: d }] }) });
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

  function sendPhotos(w, no, files) {
    var st = hwP && hwP.stages && hwP.stages[1] ? hwP.stages[1] : {};
    var prevStatus = (st.status || {})[no] || '', prevHint = (st.hints || {})[no] || '';
    postPhotos(w.math.hwSet, no, '주말 수학 숙제 인증', files, function () {
      var all = readLS(w.math.hwKey) || {};
      all[no] = { sentAt: new Date().toISOString(), n: files.length, prevStatus: prevStatus, prevHint: prevHint };
      try { localStorage.setItem(w.math.hwKey, JSON.stringify(all)); } catch (e) {}
    });
  }

  function sendGen(no, lessonKey, files) {
    var res = photoRes(no), sig = res ? res.s + '|' + res.t + '|' + res.why : '';
    postPhotos(lessonKey, no, '사진 인증', files, function () {
      var all = readLS(GEN_LS) || {};
      all[no] = { sentAt: new Date().toISOString(), n: files.length, prev: sig };
      try { localStorage.setItem(GEN_LS, JSON.stringify(all)); } catch (e) {}
    });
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

  // ===== 시트 기록 (어느 기기에서 열어도 보이게) =====
  // API2 = 읽기 전용 배포 (제출 목록 + 답안 사진). 드라이브 공유는 안 바꿈.
  var API2 = 'https://script.google.com/macros/s/AKfycbz8HaUPKFXRrZ0OZKoX0hB1u_I_VtUnN4cDZztOqoRAzgO-KvjzowN3KOcXoLFbk7NS/exec';
  var stAsk = ''; // 시트 줄을 부른 시각 (이 뒤에 누른 본인 체크는 기기 기록이 우선)
  var stRows = null, stErr = null, stLoading = false;
  var allRows = null; // '-진행임시' 포함 전체 제출 줄 (실시간 풀이 사진 카드용)
  var photoSig = '', photoAt = '';
  var photoCache = {}, photoLoading = {}, photoFail = {}, photoLast = {}; // 행 번호(img) → data URL / 불러오는 중 / 실패, photoLast: 문제 → 마지막으로 보인 그림
  var lesson = null, lesErr = null, lesLoading = false;
  var recP = null, recLoading = false;
  var openD = {};
  try { openD = JSON.parse(localStorage.getItem('home-open') || '{}') || {}; } catch (e) { openD = {}; }
  if (openD.rec === undefined) openD.rec = true;

  function getJ(q, base) {
    return fetch((base || API) + '?' + q + '&t=' + Date.now(), { credentials: 'omit', redirect: 'follow' })
      .then(function (r) { return r.json(); })
      .then(function (res) { if (!res || !res.ok) throw new Error(res && res.error ? res.error : '불러오기 실패'); return res.data; });
  }
  function clockNow() { var d = new Date(); return pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds()); }
  function loadStatus(force, quiet) {
    if (stLoading || (stRows && !force)) return; stLoading = true; var ask = kst();
    getJ('api=status', API2).then(function (d) {
      allRows = d.rows || []; stAsk = ask;
      // 사진 자동 임시 저장('-진행임시') 줄은 최종 제출이 아니므로 대시보드의 제출·사진 수에 넣지 않는다.
      stRows = allRows.filter(function (r) { return !/-진행임시$/.test(String(r && r.no || '')); });
      stErr = null; photoAt = clockNow();
    }, function (e) { stErr = String(e && e.message || e); })
      .then(function () {
        stLoading = false;
        var sig = photoSigOf();
        var sync = document.getElementById('photoSync');
        if (sync) sync.textContent = '20초마다 자동 확인 · ' + photoAt + ' 확인';
        // 자동 새로고침(quiet): 사진 카드가 그대로면 전체를 다시 그리지 않는다 (깜빡임 방지)
        if (quiet && sig === photoSig) return;
        photoSig = sig;
        render();
      });
  }
  function loadLesson(force) {
    if (lesLoading || (lesson && !force)) return; lesLoading = true;
    getJ('api=lesson').then(function (d) { lesson = d.items || []; lesErr = null; }, function (e) { lesErr = String(e && e.message || e); })
      .then(function () { lesLoading = false; render(); });
  }
  // 기록 칸의 수학 오답 세트 (세트마다 진행 상황)
  function loadRec(force) {
    if (recLoading || (recP && !force) || !lesson) return; recLoading = true;
    var bs = [];
    lesson.forEach(function (x) { if (x.kind === '묶음') { var set = x.no.replace(/^묶음-/, ''); if (/^(오답|다시|수학)/.test(set) && lesson.some(function (y) { return y.kind === '문제' && y.no.indexOf(set + '-') === 0; })) bs.push({ set: set, title: x.text }); } });
    Promise.all(bs.map(function (b) { return getJ('api=progress&set=' + encodeURIComponent(b.set)).then(function (p) { b.p = p; }, function (e) { b.err = e; }); }))
      .then(function () { recP = bs; recLoading = false; render(); });
  }

  function wkOf(w) { var m = /w(\d+)/.exec(w.vocab.sat || w.vocab.sun || ''); return m ? m[1] : '1'; }
  function tShort(t) { var m = /^\d{4}-(\d\d)-(\d\d) (\d\d):(\d\d)/.exec(t); return m ? (+m[1]) + '/' + (+m[2]) + ' ' + m[3] + ':' + m[4] : t; }
  function tg(cls, t) { return '<span class="tg ' + cls + '">' + esc(t) + '</span>'; }
  function won(n) { return Number(n || 0).toLocaleString('ko-KR') + '원'; }
  function wrongOf(txt) { txt = String(txt == null ? '' : txt).trim(); if (/GMT|표준시|Standard Time/.test(txt)) return null; return (/^(없음|0개|모두 맞음|다 맞음)/.test(txt) || !txt) ? [] : (txt.match(/\d+/g) || []); }
  function picBtn(ims, label, cap) { if (!ims || !ims.length) return ''; return '<button class="pic" data-r="' + ims.join(',') + '" data-cap="' + esc(cap || '') + '">' + esc(label) + ' (' + ims.length + '장)</button>'; }

  // 영어: 시트의 제출(답안) + 채점 기록으로 하루치 정리
  function vocabSheet(w, d) {
    if (!lesson || !stRows) return null;
    var T = w.total || 3, wk = wkOf(w), pre = '단어W' + wk + '-' + d + '-s', G = {}, A = {}, sets = {};
    lesson.forEach(function (x) { if (x.kind !== '단어채점' || x.no.indexOf(pre) !== 0) return; var m = /-s(\d+)-r(\d+)$/.exec(x.no); if (!m) return; var wr = wrongOf(x.text); G[x.no] = { bad: wr === null, wrong: wr || [], text: String(x.text || ''), memo: x.size || '' }; });
    stRows.forEach(function (r) { if (r.no.indexOf(pre) !== 0) return; var m = /^(.*-s(\d+)-r(\d+))-p\d+$/.exec(r.no); if (!m) return; var a = A[m[1]] || (A[m[1]] = { t: r.t }); if (r.wrong) a.words = r.wrong; if (r.img) (a.imgs || (a.imgs = [])).push(r.img); });
    Object.keys(G).concat(Object.keys(A)).forEach(function (k) { var m = /-s(\d+)-r(\d+)$/.exec(k); var s = sets[m[1]] || (sets[m[1]] = {}); s[m[2]] = k; });
    var out = { passed: 0, done: false, pending: 0, s4: false, sets: [], anyWrong: false, any: false };
    [1, 2, 3, 4].forEach(function (sn) {
      var s = sets[sn] || {}, rs = Object.keys(s).map(Number).sort(function (a, b) { return b - a; }), passed = false, rounds = [], last = '';
      rs.forEach(function (r) {
        var k = s[r], g = G[k], a = A[k] || {}, ok = null;
        if (g && !g.bad) { ok = (sn !== 4 && r === 1) ? g.wrong.length <= 2 : g.wrong.length === 0; if (ok) passed = true; if (sn < 4 && g.wrong.length) out.anyWrong = true; }
        if (!g) out.pending++;
        if (a.t && a.t > last) last = a.t;
        rounds.push({ r: r, g: g, a: a, ok: ok });
        out.any = true;
      });
      if (sn < 4 && passed) out.passed++;
      if (sn === 4) out.s4 = passed;
      if (rs.length) out.sets.push({ sn: sn, passed: passed, rounds: rounds, last: last });
    });
    if (d === 'sun' && out.passed === T && !out.s4 && !out.anyWrong) out.s4 = true; // 틀린 단어가 하나도 없으면 4단계는 자동 통과
    out.done = out.passed === T && (d !== 'sun' || out.s4);
    out.sets.sort(function (a, b) { if (a.last && b.last) return a.last > b.last ? -1 : a.last < b.last ? 1 : b.sn - a.sn; if (a.last || b.last) return a.last ? -1 : 1; return b.sn - a.sn; });
    return out;
  }
  function engMerged(w, d) {
    var T = w.total || 3;
    var v = (w.vocab[d] && readLS(w.vocab[d])) || { passed: 0, total: T, done: false };
    if (v.total !== T && !v.done) v = { passed: 0, total: T, done: false };
    v = { passed: v.passed || 0, total: T, done: !!v.done };
    var s = vocabSheet(w, d);
    if (s) { if (s.passed > v.passed) v.passed = s.passed; if (s.done) v.done = true; v.sheet = s; }
    return v;
  }
  function vocabRoundsHtml(s, size) {
    if (!s || !s.sets.length) return '<div class="rmuted">아직 낸 시험이 없어.</div>';
    var h = '';
    s.sets.forEach(function (x) {
      var name = x.sn === 4 ? '4단계 (틀린 단어 모음)' : x.sn + '세트';
      h += '<div class="rset"><div class="rname">' + tg(x.passed ? 'pass' : 'fail', x.passed ? '통과' : '진행 중') + ' ' + esc(name) + '</div>';
      x.rounds.forEach(function (o) {
        var g = o.g, a = o.a, lab = x.sn === 4 ? (o.r === 1 ? '1차' : '다시 ' + (o.r - 1) + '회') : (o.r === 1 ? '1차 (' + (size || 50) + '문제)' : '재시험 ' + (o.r - 1) + '회 (25문제)');
        var t = !g ? tg('wait', '채점 대기') : (g.bad ? tg('none', '기록 확인') : tg(o.ok ? 'pass' : 'fail', o.ok ? '통과' : '불통과'));
        var wmap = {}; (a.words || []).forEach(function (wd) { wmap[wd.n] = wd; });
        var chips = (g && !g.bad && g.wrong.length) ? '<div class="rchips">' + g.wrong.map(function (n) { var wd = wmap[+n], wm = wd ? null : new RegExp('(?:^|[^0-9])' + (+n) + '번\\s*([a-z][a-z\' -]*)', 'i').exec(g.text); if (wm) wd = { en: wm[1].trim() }; return '<span class="rchip">' + esc(n) + '번' + (wd && wd.en ? ' ' + esc(wd.en) + (wd.ko ? ' (' + esc(wd.ko) + ')' : '') : '') + '</span>'; }).join('') + '</div>' : '';
        h += '<div class="rrow">' + t + '<div>' + esc(lab) + (a.t ? ' · ' + esc(tShort(a.t)) + ' 제출' : '') + (g && !g.bad ? ' · 틀림 ' + g.wrong.length + '개' : '') + chips + (g && g.memo ? '<div class="rmuted">' + esc(g.memo) + '</div>' : '') + picBtn(a.imgs, '답안 보기', g && !g.bad && g.wrong.length ? '틀린 번호: ' + g.wrong.map(function (n) { return n + '번'; }).join(', ') : '') + '</div></div>';
      });
      h += '</div>';
    });
    return h;
  }

  // 국어: 시트의 제출 기록 (지문별 통과)
  // 역사 결과: 시트 '제출'의 '<set>-결과-통과/불통과' 줄 (마지막 줄 기준)
  function hisSheetRes(hc) {
    if (!hc || !hc.set || !stRows) return null;
    for (var i = stRows.length - 1; i >= 0; i--) {
      if (stRows[i].no === hc.set + '-결과-통과') return 'O';
      if (stRows[i].no === hc.set + '-결과-불통과') return 'X';
    }
    return null;
  }
  function hisSheet(hc) { return hisSheetRes(hc) === 'O'; }
  function korSheet(kc) {
    if (!kc || !stRows) return null;
    var types = [], pass = {};
    (lesson || []).forEach(function (x) { if (x.kind === '국어세트' && x.no.indexOf(kc.set + '-') === 0) { try { var b = JSON.parse(x.text); if (b && b.t && types.indexOf(b.t) < 0) types.push(b.t); } catch (e) {} } });
    stRows.forEach(function (r) { if (r.no.indexOf(kc.set + '-') !== 0 || !r.kor || !r.kor.pass) return; var m = /^[^-]+-([^-]+)-/.exec(r.no); if (m) pass[m[1]] = 1; });
    var n = Object.keys(pass).length;
    return { passed: n, total: types.length || null, done: types.length > 0 && types.every(function (t) { return pass[t]; }) };
  }
  // 국어 카드: 시트 채점 기록(progress) + 제출 현황(제출 탭) 합치기
  function korItems(kc) {
    if (!kc) return [];
    var st = korP && korP.stages && korP.stages[1] ? korP.stages[1] : null;
    var status = (st && st.status) || {}, hints = (st && st.hints) || {};
    var recs = {};
    (stRows || []).forEach(function (r) {
      if (String(r.no).indexOf(kc.set + '-') !== 0) return;
      if (r.kor) recs[r.no] = { t: r.t, kor: r.kor, len: r.len };
      else if (!recs[r.no]) recs[r.no] = { t: r.t };
    });
    var items = [], seen = {};
    Object.keys(status).forEach(function (no) {
      seen[no] = 1;
      var res = String(status[no] || '').toUpperCase();
      items.push({ no: no, res: res === 'O' ? 'O' : 'X', hint: hints[no] || '', rec: recs[no] || null });
    });
    // progress에 아직 안 올라온 최근 제출(채점 전)
    Object.keys(recs).forEach(function (no) {
      if (seen[no] || !recs[no].kor) return;
      items.push({ no: no, res: '', hint: '', rec: recs[no] });
    });
    items.sort(function (a, b) { var ta = (a.rec && a.rec.t) || '', tb = (b.rec && b.rec.t) || ''; return ta > tb ? -1 : ta < tb ? 1 : 0; });
    return items;
  }
  function korLabel(no, set) {
    var s = String(no).replace(set + '-', ''), m = /^(.+)-(\d+)$/.exec(s);
    if (!m) return { type: s, lab: s };
    var r = +m[2];
    return { type: m[1], lab: m[1] + ' (' + (r === 0 ? '1차' : '재시험 ' + r + '회') + ')' };
  }
  function korTitleOf(no) {
    var t = '';
    (lesson || []).forEach(function (x) { if (x.kind === '국어세트' && x.no === no) { try { var b = JSON.parse(x.text); if (b && b.title) t = b.title; } catch (e) {} } });
    return t;
  }
  function korItemHtml(kc, it) {
    var lb = korLabel(it.no, kc.set), tt = korTitleOf(it.no);
    var cls = it.res === 'O' ? 'pass' : it.res === 'X' ? 'fail' : 'wait';
    var badge = it.res === 'O' ? tg('pass', '통과 O') : it.res === 'X' ? tg('fail', '불통과 X') : (korErr ? tg('none', '확인 필요') : tg('wait', '채점 전'));
    var h = '<div class="kres ' + cls + '"><div class="kh">' + badge + '<span>' + esc(lb.lab) + '</span></div>';
    if (tt) h += '<div class="kt">' + esc(tt) + '</div>';
    var meta = [];
    if (it.rec && it.rec.kor) { meta.push('객관식 ' + it.rec.kor.ok + '/' + it.rec.kor.n + ' 맞음'); if (typeof it.rec.len === 'number') meta.push('요지 ' + it.rec.len + '자' + (it.rec.len < 20 ? ' (20자 안 됨)' : '')); }
    if (it.rec && it.rec.t) meta.push(tShort(it.rec.t) + ' 제출');
    if (meta.length) h += '<div class="kt">' + esc(meta.join(' · ')) + '</div>';
    if (it.hint) h += '<div class="kc">' + esc(it.hint) + '</div>';
    else if (it.res === 'X') h += '<div class="kc">채점 코멘트가 아직 없어.</div>';
    else if (!it.res && korErr) h += '<div class="kc">채점 상황을 못 불러왔어. 새로고침해 줘.</div>';
    else if (!it.res) h += '<div class="kc">아직 채점 전이야. 조금 뒤에 새로고침하면 코멘트가 보여.</div>';
    return h + '</div>';
  }

  function isSelfRow(no) { return /-(본인체크|체크취소)$/.test(String(no || '')); }
  // 수학 숙제: 시트에 올라온 사진 (항목별)
  function hwUp(no) {
    var o = { n: 0, t: '', imgs: [] };
    (stRows || []).forEach(function (x) { if (isSelfRow(x.no)) return; if (x.no === no || x.no.indexOf(no + '-') === 0) { o.n++; if (x.t > o.t) o.t = x.t; if (x.img) o.imgs.push(x.img); } });
    return o;
  }

  // ===== 📸 실시간 풀이 사진 (모든 과목) =====
  // API2(읽기 전용)가 api=status 에서 img 를 내준 줄은 과제 이름을 가리지 않고 모두 보여 준다. 새 과제도 여기는 고칠 것이 없다.
  // 새 과제는 live-shot.js 가 '-진행임시' 줄에 누구 것인지(kid)와 이름(title)을 붙여 올린다. 통과·장수 판정용 stRows 는 그대로 '-진행임시'를 뺀 값.
  function notPhotoNo(no) { return isSelfRow(no) || /-채점(수정)?$/.test(no) || /-복원$/.test(no) || /^중3역사\d+(-\d{8})?-결과-/.test(no); }
  function kidByNo(no) { return /^(숙제K2-|단어K2-|종이-아똥이|국어아|사회아|역사아|수학아|영어아|과학아)/.test(no) ? 2 : 1; }
  function photoName(no) {
    var m, SJ = { math: '수학', eng: '영어', his: '역사', kor: '국어', read: '독서', sci: '과학' };
    if (m = /^오답(\d+[가-힣]*)-(.+)$/.exec(no)) return { sub: '오답' + m[1], name: m[2] };
    if (m = /^다시(\d+)-(.+)$/.exec(no)) return { sub: '다시' + m[1], name: m[2] };
    if (m = /^수학(\d+)-(.+)$/.exec(no)) return { sub: '수학' + m[1], name: m[2] };
    if (m = /^국어아[가-힣]{1,2}1220-p(\d+)$/.exec(no)) return { sub: '국어', name: (+m[1] === 1 ? '지문 1 · 기본권 충돌' : '지문 2 · 픽토그램') };
    if (/^국어아똥이1226-p[12]$/.test(no)) return { sub: '국어', name: '먹방 글 읽고 답하기' };
    if (/^국어아똥이1227-p1$/.test(no)) return { sub: '국어', name: '지구 온난화와 탄소 중립' };
    if (/^국어아똥이0102-p1$/.test(no)) return { sub: '국어', name: '여왕이 된 이유' };
    if (/^국어아[가-힣]{1,2}/.test(no)) return { sub: '국어', name: no.replace(/^국어아[가-힣]{1,2}\d*-?/, '') || no };
    if (/^사회아[가-힣]{1,2}(?=\d)/.test(no)) return { sub: '사회', name: '6-1 · 민주화 (1차시)' };
    if (m = /^숙제K\d+-\d{4}(\d\d)(\d\d)-([a-z]+)-\d+$/.exec(no)) return { sub: '숙제', name: (+m[1]) + '/' + (+m[2]) + ' ' + (SJ[m[3]] || m[3]) };
    if (m = /^숙제(\d+)-(.+)$/.exec(no)) return { sub: '숙제' + m[1], name: m[2] };
    var DN = { fri: '금', sat: '토', sun: '일', tue: '화' };
    if (m = /^단어W\d+-(fri|sat|sun|tue)-s(\d+)-r(\d+)-p(\d+)$/.exec(no)) return { sub: /^단어W3/.test(no) ? '동사 단어' : '영어 단어', name: (/^단어W2-sun/.test(no) ? '수' : DN[m[1]]) + ' ' + (m[2] === '4' ? '4단계' : m[2] + '세트') + (+m[3] > 1 ? ' 재시험 ' + (m[3] - 1) : '') + ' ' + m[4] + '쪽' };
    if (m = /^단어K2-\d+-d(\d+)-r(\d+)-p\d+$/.exec(no)) return { sub: '능률VOCA', name: 'DAY ' + m[1] + (+m[2] > 1 ? ' 재시험 ' + (m[2] - 1) : '') };
    if (m = /^숙제K\d+-\d{4}(\d\d)(\d\d)-eng-v(\d+)-r\d+-p(\d+)$/.exec(no)) return { sub: '영어 동사', name: (m[3] === '9' ? '통합시험' : m[3] + '묶음') + ' ' + m[4] + '쪽' };
    if (m = /^국어메시1220-p(\d+)$/.exec(no)) return { sub: '국어', name: +m[1] === 1 ? '지문 1 · 극지방' : '지문 2 · 지역 축제' };
    if (m = /^중3역사(\d+)(?:-\d{4}(\d\d)(\d\d))?/.exec(no)) return { sub: '역사', name: m[1] + '차시' + (m[2] ? ' · ' + (+m[2]) + '/' + (+m[3]) : '') };
    if (m = /^종이-(?:아똥이)?([^-]+)-\d{8}-\d{6}-p(\d+)$/.exec(no)) return { sub: '종이 풀이', name: m[1] + ' ' + m[2] + '쪽' };
    if (photoTitle[no]) return { sub: '', name: photoTitle[no] };
    return { sub: '', name: no.replace(/-\d{8}$/, '') };
  }
  // 문제(기본 번호, '-진행임시' 뗀 값)마다 그림이 있는 최신 줄 하나를 고르고, 최신순으로 돌려준다.
  var photoTitle = {};
  function photoList() {
    var g = {}, keys = [], kid = {};
    (allRows || []).forEach(function (r) {
      if (!r || !r.no || !r.t) return;
      var no = String(r.no), tmp = /-진행임시$/.test(no), base = no.replace(/-진행임시$/, '');
      if (notPhotoNo(base)) return;
      if (r.kid) kid[base] = +r.kid;
      if (r.title) photoTitle[base] = String(r.title);
      var h = /^중3역사\d+(-\d{8})?/.exec(base); if (h) base = h[0]; // 역사는 문제마다 줄이 생겨서 차시 하나로 묶는다
      if (!g[base]) { g[base] = []; keys.push(base); }
      g[base].push({ t: String(r.t), tmp: tmp, img: r.img || 0 });
    });
    var list = keys.filter(function (b) { return (kid[b] || kidByNo(b)) === KID; }).map(function (base) {
      var rows = g[base].sort(function (a, b) { return a.t > b.t ? -1 : a.t < b.t ? 1 : 0; });
      var pick = null;
      for (var i = 0; i < rows.length; i++) { if (rows[i].img) { pick = rows[i]; break; } }
      if (!pick) pick = rows[0];
      return { base: base, pick: pick, img: pick.img || 0 };
    });
    list.sort(function (a, b) { return a.pick.t > b.pick.t ? -1 : a.pick.t < b.pick.t ? 1 : 0; });
    // 그림을 아직 못 받는 줄(img 없음)은 최근 24시간 것만 남긴다(오래된 못 읽는 줄까지 쫄쫄 채우지 않게).
    var d = new Date(Date.now() - 24 * 3600 * 1000);
    var cut = d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds());
    return list.filter(function (e) { return e.img || e.pick.t >= cut; });
  }
  function photoSigOf() {
    var list = photoList().slice(0, 8);
    return list.map(function (e) { return e.base + '|' + e.pick.t + '|' + (e.pick.tmp ? 1 : 0) + '|' + e.img; }).join(';') + '#' + (stRows || []).filter(function (r) { return isSelfRow(r.no); }).map(function (r) { return r.no + r.t; }).pop();
  }
  function photoCap(e) {
    var nm = photoName(e.base);
    return (nm.sub ? nm.sub + ' ' : '') + nm.name + ' · ' + tShort(e.pick.t) + (e.pick.tmp ? ' 쓰는 중' : ' 제출');
  }
  function photoThumbHtml(e) {
    if (e.img && photoCache[e.img]) return '<img src="' + photoCache[e.img] + '" alt="' + esc(photoName(e.base).name) + ' 풀이 사진">';
    if (e.img && !photoFail[e.img] && photoLast[e.base]) return '<img src="' + photoLast[e.base] + '" alt="' + esc(photoName(e.base).name) + ' 풀이 사진">';
    if (e.img && photoFail[e.img]) return '<span class="pnone">⚠️<br>사진을 못 불러왔어</span>';
    if (e.img) return '<span class="pnone">사진 불러오는 중…</span>';
    return '<span class="pnone">🔒<br>아직 못 불러옴</span>';
  }
  function photoCardHtml() {
    if (!allRows) return '';
    var list = photoList().slice(0, 8);
    var h = '<div class="recs pcard" id="photocard"><div class="rh">📸 실시간 풀이 사진 <small class="rsync" id="photoSync">20초마다 자동 확인' + (photoAt ? ' · ' + esc(photoAt) + ' 확인' : '') + '</small></div>';
    if (!list.length) return h + '<div class="rmuted">아직 올라온 풀이 사진이 없어. 펜으로 풀면 30초쯤 뒤 여기 자동으로 떠.</div></div>';
    h += '<div class="pgrid">';
    list.forEach(function (e) {
      var nm = photoName(e.base), can = !!e.img;
      h += '<' + (can ? 'button' : 'div') + ' class="pitem' + (can ? '' : ' off') + '"' + (can ? ' type="button" data-pimg="' + e.img + '" data-pbase="' + esc(e.base) + '" data-pcap="' + esc(photoCap(e)) + '"' : '') + '>';
      h += '<span class="pthumb" data-pthumb="' + (e.img || '') + '">' + photoThumbHtml(e) + '</span>';
      h += '<span class="pmeta"><b>' + esc(nm.name) + '</b>' + (nm.sub ? '<span class="psub">' + esc(nm.sub) + '</span>' : '');
      h += '<span class="prow"><span class="pbadge ' + (e.pick.tmp ? 'tmp' : 'fin') + '">' + (e.pick.tmp ? '쓰는 중' : '제출됨') + '</span><span class="ptime">' + esc(tShort(e.pick.t)) + '</span></span></span>';
      h += '</' + (can ? 'button' : 'div') + '>';
    });
    return h + '</div><div class="rmuted">쓰는 동안 30초쯤 늦게 자동으로 바뀌어. 사진을 누르면 크게 볼 수 있어.</div></div>';
  }
  // 화면에 있는 썸네일 중 아직 안 받은 그림을 받아서 그 자리만 바꾼다(전체 다시 그리기 없이).
  function startPhotoLoads() {
    var list = photoList().slice(0, 8), keep = {};
    list.forEach(function (e) {
      if (!e.img) return;
      keep[e.img] = 1;
      if (photoCache[e.img] || photoLoading[e.img] || photoFail[e.img]) return;
      photoLoading[e.img] = 1;
      getJ('api=img&r=' + encodeURIComponent(e.img), API2).then(function (d) {
        photoCache[e.img] = photoLast[e.base] = 'data:' + d.mime + ';base64,' + d.b64;
        var ov = document.querySelector('.pov'); // 크게 보는 중이면 그 그림도 새 것으로
        if (ov && ov.__base === e.base) { var big = ov.querySelector('.plist img'), cp = ov.querySelector('.pcap'); if (big) big.src = photoCache[e.img]; if (cp) cp.textContent = photoCap(e); }
      }, function () { photoFail[e.img] = 1; }).then(function () {
        photoLoading[e.img] = 0;
        var el = root.querySelector('.pitem[data-pimg="' + e.img + '"] .pthumb');
        if (el) el.innerHTML = photoThumbHtml(e);
      });
    });
    Object.keys(photoCache).forEach(function (k) { if (!keep[k]) delete photoCache[k]; });
  }

  // ===== 기록 칸 (부모님 현황에 있던 것) =====
  function what(no) {
    var m, DK = { fri: '금요일', sat: '토요일', sun: '일요일', tue: '화요일' };
    if (m = /^단어W\d+-(fri|sat|sun|tue)-s(\d+)-r(\d+)-p\d+$/.exec(no)) return '영어 단어 ' + (/^단어W3/.test(no) ? '(동사) ' : '') + (/^단어W2-sun/.test(no) ? '수요일' : DK[m[1]]) + ' ' + (m[2] === '4' ? '4단계' : m[2] + '세트') + ' ' + (+m[3] === 1 ? '1차' : '재시험 ' + (m[3] - 1) + '회');
    if (m = /^(오답\d+[가-힣]*|다시\d+)-.*-(쌍둥이|응용)$/.exec(no)) return '수학 ' + m[1] + ' ' + (m[2] === '쌍둥이' ? '2단계' : '3단계');
    if (m = /^(오답\d+[가-힣]*|다시\d+)-/.exec(no)) return '수학 ' + m[1] + ' 1단계';
    if (isSelfRow(no) && (m = /^숙제K\d-\d{4}(\d\d)(\d\d)-([a-z]+)/.exec(no))) return (+m[1]) + '/' + (+m[2]) + ' ' + ({ math: '수학', eng: '영어', his: '역사', read: '독서', kor: '국어', sci: '과학' }[m[3]] || m[3]) + (/본인체크$/.test(no) ? ' 본인 체크' : ' 체크 취소');
    if (m = /^숙제K\d-(\d{4})(\d\d)(\d\d)-([a-z]+)/.exec(no)) return (+m[2]) + '/' + (+m[3]) + ' ' + ({ math: '수학', eng: '영어', his: '역사', read: '독서' }[m[4]] || m[4]) + ' 사진';
    if (/^숙제\d+/.test(no)) return '수학 숙제 사진';
    if (/^수학/.test(no)) return '수학 문제';
    if (m = /^국어\d+-([^-]+)/.exec(no)) return '국어 ' + m[1];
    if (/^국어/.test(no)) return '국어';
    if (m = /^중3역사(\d+)(?:-\d{8})?-결과-(통과|불통과)$/.exec(no)) return '역사 ' + m[1] + '차시 결과 (1차 ' + m[2] + ')';
    if (m = /^중3역사(\d+)-/.exec(no)) return '역사 ' + m[1] + '차시';
    if (m = /^종이-(?:아똥이)?([^-]+)-\d{8}-\d{6}-p\d+$/.exec(no)) return '종이 풀이 · ' + m[1] + ' 사진';
    return '기타 (역사 등)';
  }
  function recentHtml(rows) {
    if (!rows.length) return '<div class="rmuted">제출 기록이 없어.</div>';
    var g = [], last = null;
    rows.forEach(function (r) { var wd = what(r.no); if (!last || tShort(last.t) !== tShort(r.t)) { last = { t: r.t, w: {}, order: [] }; g.push(last); } if (!last.w[wd]) { last.w[wd] = 0; last.order.push(wd); } last.w[wd]++; });
    var h = '';
    g.slice(-8).reverse().forEach(function (x) { h += '<div class="rrow">' + tg('none', tShort(x.t)) + '<div>' + x.order.map(function (wd) { return esc(wd) + (x.w[wd] > 1 && !/^영어 단어/.test(wd) ? ' ' + x.w[wd] + (/사진$/.test(wd) ? '장' : '개') : ''); }).join(', ') + '</div></div>'; });
    return h + '<div class="rmuted">최근 8번만 보여 줘. 시각은 한국 시간.</div>';
  }
  function waitingHtml(rows) {
    var graded = {}; (lesson || []).forEach(function (x) { if (x.kind === '단어채점') graded[x.no] = 1; });
    var seen = {}, keys = [], h = '';
    rows.forEach(function (r) { var m = /^(단어W\d+-(fri|sat|sun|tue)-s(\d+)-r(\d+))-p\d+$/.exec(r.no); if (!m || graded[m[1]] || seen[m[1]]) return; seen[m[1]] = r.t; keys.push(m[1]); });
    keys.reverse().forEach(function (k) { h += '<div class="rrow">' + tg('wait', '채점 전') + '<div>' + esc(what(k + '-p1')) + ' · ' + esc(tShort(seen[k])) + ' 제출</div></div>'; });
    return h;
  }
  function shortNo(no, set) { return String(no).replace(set + '-', '').replace(/-/g, ' '); }
  function mathSetHtml(b, p) {
    var S = p.stages, h = '<div class="rset"><div class="rname">' + esc(b.title) + '</div>';
    for (var s = 1; s <= 3; s++) {
      var st = S[s]; if (!st || !st.total) continue;
      var st2 = st.status || {}, xs = [], graded = 0; Object.keys(st2).forEach(function (k) { graded++; if (st2[k] === 'X') xs.push(k); });
      var t, c;
      if (st.passed) { c = 'pass'; t = '통과'; } else if (!st.open) { c = 'lock'; t = '잠김'; } else if (graded === 0) { c = 'none'; t = '아직'; } else { c = 'wait'; t = '진행 중'; }
      var line = esc(st.name) + ' · ' + st.right + '/' + st.total + ' 맞음 (통과 ' + st.need + '문제)';
      if (st.passed && st.paid) line += ' · ' + won(st.amount) + ' 받음';
      var left = st.total - graded; if (st.open && !st.passed && left > 0) line += ' · 채점 전 또는 안 낸 문제 ' + left + '개';
      h += '<div class="rrow">' + tg(c, t) + '<div>' + line;
      if (xs.length) h += '<div class="rchips">틀린 문제: ' + xs.map(function (x) { return '<span class="rchip">' + esc(shortNo(x, b.set)) + '</span>'; }).join('') + '</div>';
      h += '</div></div>';
    }
    return h + '</div>';
  }
  function korHtml(rows) {
    var k = rows.filter(function (r) { return /^국어\d+-/.test(r.no); }); // EBSi 국어 세트(국어1220-비문학1-0)만
    if (!k.length) return '<div class="rmuted">아직 낸 국어 세트가 없어.</div>';
    var h = '';
    k.slice().reverse().forEach(function (r) {
      var m = /^국어\d+-([^-]+)-(\d+)/.exec(r.no), lab = m ? m[1] + ' ' + (+m[2] === 0 ? '1차' : '재시험 ' + m[2] + '회') : r.no;
      var res = r.kor ? tg(r.kor.pass ? 'pass' : 'fail', r.kor.pass ? '통과' : '불통과') : tg('none', '기록 없음');
      h += '<div class="rrow">' + res + '<div>' + esc(lab) + (r.kor ? ' · ' + r.kor.ok + '/' + r.kor.n + ' 맞음' : '') + ' · 요지 ' + (r.len || 0) + '자' + (r.len < 20 ? ' (20자 안 됨)' : '') + '<div class="rmuted">' + esc(tShort(r.t)) + ' 제출</div></div></div>';
    });
    return h + '<div class="rmuted">통과 기준: 지문마다 틀린 것 1개 이하. 요지 내용은 따로 봐야 해.</div>';
  }
  function recordsHtml() {
    var h = '<details class="recs" data-open="rec"' + (openD.rec ? ' open' : '') + '><summary>📋 기록 전체 보기 <small>최근 제출 · 채점 대기 · 수학 오답 · 용돈 · 국어</small></summary>';
    if (!stRows && !stErr) return h + '<div class="rmuted">불러오는 중…</div></details>';
    if (stErr && !stRows) return h + '<div class="rmuted">기록을 못 불러왔어. 새로고침해 줘.</div></details>';
    var rows1 = stRows.filter(function (r) { return (+r.kid || kidByNo(String(r.no))) !== 2; }); // 둘째 줄은 뺀다
    var lt = rows1.length ? rows1[rows1.length - 1].t : '', wt = waitingHtml(rows1);
    h += '<div class="rcard"><div class="rh">최근 제출</div>' + (lt ? '<div class="rmuted">마지막 제출: ' + esc(tShort(lt)) + '</div>' : '') + (wt ? '<div class="rset"><div class="rname">채점 기다리는 것</div>' + wt + '</div>' : '') + '<div class="rset">' + recentHtml(rows1) + '</div></div>';
    if (lesson && openD.rec) loadRec();
    var total = null, note = '';
    (recP || []).forEach(function (b) { if (b.p) { total = b.p.allTotal; note = b.p.cancelNote || note; } });
    h += '<div class="rcard"><div class="rh">수학 오답 용돈</div><div class="rmoney">' + (total == null ? (recP ? '-' : '…') : won(total)) + '</div>' + (note ? '<div class="rred">' + esc(note) + '</div>' : '') + '</div>';
    h += '<div class="rcard"><div class="rh">수학 오답 세트</div>';
    if (!recP) h += '<div class="rmuted">불러오는 중…</div>';
    else {
      var now = '', old = '';
      recP.slice().reverse().forEach(function (b, i) {
        var part = b.err || !b.p ? '<div class="rset"><div class="rname">' + esc(b.title) + '</div><div class="rmuted">못 불러왔어</div></div>' : mathSetHtml(b, b.p);
        var done = b.p && [1, 2, 3].every(function (s) { var st = b.p.stages[s]; return !st || !st.total || st.passed; });
        if (i < 3 && !done) now += part; else old += part;
      });
      h += (now || '<div class="rmuted">진행 중인 세트가 없어.</div>') + (old ? '<details class="rold"><summary>지난 세트 보기</summary>' + old + '</details>' : '');
    }
    h += '</div>';
    h += '<div class="rcard"><div class="rh">국어 독해</div>' + korHtml(rows1) + '</div>';
    h += '<div class="rmuted">영어 단어 시험 기록은 영어 카드, 수학 숙제 사진은 수학 카드에 있어. 단어 공부 체크(펜 체크)는 아이 기기에만 있어서 여기 안 나와.</div>';
    return h + '</details>';
  }

  // 사진 보기: 화면 위에 띄움 (다시 그려도 안 닫히게 #dash 밖에 둠)
  function showPics(rowsStr, cap, base) {
    var ov = document.createElement('div'); ov.className = 'pov'; ov.__base = base || '';
    ov.innerHTML = '<div class="pbox"><div class="ptop"><button class="pclose">닫기 ✕</button></div>' + (cap ? '<div class="pcap">' + esc(cap) + '</div>' : '') + '<div class="plist"><div class="rmuted">사진 불러오는 중…</div></div></div>';
    document.body.appendChild(ov);
    var close = function () { ov.remove(); };
    ov.querySelector('.pclose').onclick = close;
    ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
    var list = ov.querySelector('.plist'), rs = rowsStr.split(','), i = 0, first = true;
    var next = function () {
      if (i >= rs.length || !ov.parentNode) return;
      var r = rs[i++];
      getJ('api=img&r=' + encodeURIComponent(r), API2).then(function (d) {
        if (first) { list.innerHTML = ''; first = false; }
        var im = document.createElement('img'); im.src = 'data:' + d.mime + ';base64,' + d.b64; im.alt = '답안 사진'; list.appendChild(im);
      }, function () {
        if (first) { list.innerHTML = ''; first = false; }
        var x = document.createElement('div'); x.className = 'rmuted'; x.textContent = '사진 한 장을 못 불러왔어'; list.appendChild(x);
      }).then(next);
    };
    next();
  }

  var css2 = document.createElement('style');
  css2.textContent = [
    '.pic{display:inline-block;margin-top:8px;background:#fff;border:2px solid #3b6fd8;color:#2d5bb8;border-radius:12px;padding:7px 12px;font-size:15px;font-weight:700}',
    'details.rec{margin-top:12px;border-top:1px solid #e4e8f0;padding-top:8px}',
    'details.rec>summary,details.recs>summary,details.rold>summary{cursor:pointer;font-size:16px;font-weight:700;color:#2d5bb8}',
    'details.recs{margin-top:18px;background:#fff;border-radius:20px;padding:16px 18px;box-shadow:0 2px 10px rgba(20,30,60,.07)}',
    'details.recs>summary{font-size:20px;color:#1d2430}',
    'details.recs>summary small{display:block;font-size:14px;font-weight:500;color:#5a6577;margin-top:2px}',
    '.rcard{border-top:1px solid #e4e8f0;margin-top:14px;padding-top:12px}',
    '.rh{font-size:18px;font-weight:800;margin-bottom:6px}',
    '.rset{margin-top:10px}',
    '.rname{font-weight:700;font-size:16px;margin-bottom:4px}',
    '.rrow{display:flex;align-items:flex-start;gap:8px;margin:7px 0;font-size:15px;line-height:1.45}',
    '.tg{flex:none;font-size:12px;font-weight:700;border-radius:6px;padding:2px 7px;margin-top:2px}',
    '.tg.pass{background:#e3f4e6;color:#1b6e2a}.tg.fail{background:#fde4e4;color:#b42318}.tg.wait{background:#fff4d6;color:#8a5a00}.tg.none{background:#eceff3;color:#555}.tg.lock{background:#eceff3;color:#888}',
    '.rchips{margin-top:3px}',
    '.rchip{display:inline-block;background:#fde4e4;color:#b42318;border-radius:6px;padding:1px 6px;margin:2px 4px 0 0;font-size:13px}',
    '.rmuted{color:#5a6577;font-size:13px;margin-top:2px}',
    '.rmoney{font-size:28px;font-weight:900}',
    '.rred{color:#c62828;font-size:13px}',
    '.hwi .pic{margin:8px 0 0 40px}',
    '.pov{position:fixed;inset:0;background:rgba(10,15,25,.6);z-index:100;overflow:auto;-webkit-overflow-scrolling:touch;padding:calc(12px + env(safe-area-inset-top)) 10px 30px}',
    '.pbox{max-width:900px;margin:0 auto;background:#fff;border-radius:16px;padding:12px}',
    '.ptop{display:flex;justify-content:flex-end;position:sticky;top:0}',
    '.pclose{background:#1d2430;color:#fff;border:0;border-radius:12px;padding:9px 14px;font-size:16px;font-weight:700}',
    '.pcap{color:#b42318;font-size:15px;font-weight:700;margin:6px 2px}',
    '.plist img{display:block;width:100%;height:auto;margin-top:10px;border:1px solid #ddd;border-radius:8px}',
    '.rsync{font-size:12px;font-weight:500;color:#5a6577;margin-left:6px}',
    '.pcard{margin-top:18px;background:#fff;border-radius:20px;padding:16px 18px;box-shadow:0 2px 10px rgba(20,30,60,.07)}',
    '.pgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:10px;margin-top:8px}',
    '.pitem{display:flex;flex-direction:column;text-align:left;background:#f7f8fb;border:2px solid #dfe4ee;border-radius:14px;padding:8px;font:inherit;color:inherit;cursor:pointer}',
    '.pitem:active{background:#eef2f8}',
    '.pitem.off{cursor:default;opacity:.9}',
    '.pthumb{display:flex;align-items:center;justify-content:center;width:100%;aspect-ratio:4/3;background:#eceff4;border-radius:10px;overflow:hidden}',
    '.pthumb img{display:block;width:100%;height:100%;object-fit:cover}',
    '.pnone{font-size:12px;color:#5a6577;text-align:center;line-height:1.35;padding:6px}',
    '.pmeta{display:block;margin-top:6px;min-width:0}',
    '.pmeta b{display:block;font-size:16px;font-weight:800;line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.psub{display:block;font-size:12px;color:#5a6577;font-weight:600}',
    '.prow{display:flex;align-items:center;gap:6px;margin-top:4px;flex-wrap:wrap}',
    '.pbadge{font-size:11px;font-weight:800;border-radius:6px;padding:2px 6px}',
    '.pbadge.tmp{background:#fff4d6;color:#8a5a00}',
    '.pbadge.fin{background:#e3f4e6;color:#1b6e2a}',
    '.ptime{font-size:12px;color:#5a6577}',
    '.passrow{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:6px;margin-top:12px}',
    '.passbtn{border:1.5px dashed #aab8cf;background:#fff;color:#4a5a70;border-radius:12px;padding:7px 11px;font-size:14px;font-weight:700;cursor:pointer;line-height:1.3}',
    '.passbtn:active{background:#eef2f8}',
    '.m.passnote{background:#f7f8fb;border:2px dashed #c9d3e2;box-shadow:none;min-height:0}',
    '.m.passnote .chip{background:#e4e8f0;color:#5a6577}',
    '.m.passnote .st{color:#5a6577;font-weight:700}',
    '.undobtn{margin-top:8px;border:1.5px solid #3b6fd8;background:#fff;color:#2d5bb8;border-radius:12px;padding:8px 12px;font-size:14.5px;font-weight:800;cursor:pointer}',
    '.passbadgerow{margin-top:8px}',
    '.passbadge{display:inline-block;font-size:13px;font-weight:800;color:#2d5bb8;background:#eaf0fc;border:1.5px solid #c9d7f5;border-radius:10px;padding:3px 9px}',
    '.passin{margin-top:12px;padding-top:10px;border-top:2px dashed #c9d7f5}',
    '.m.passin{border:2px dashed #c9d7f5;box-shadow:none}',
    '.passin .what{font-size:15px;margin:6px 0 4px}',
    '.makeupbox{margin-top:12px;padding-top:10px;border-top:2px dashed #c9d7f5}'
  ].join('\n');
  document.head.appendChild(css2);

  // ===== 통합 대시보드 (12/19 부모님: 월~일 탭, 첫째·둘째) =====
  // 주소: home.html = 첫째, home.html?kid=2 = 둘째. 페이지에 이름은 안 씀.
  // 평일·둘째 할 일은 PLAN[아이][날짜][과목] = ['할 일', ...] 로 넣음. 항목마다 인증 사진.
  // 확인 결과: '문제' 탭 끝에 [학습자 구분, 항목 번호, 사진확인, 'O 2026-12-21 20:30' 또는 'X 2026-12-21 20:30', 이유] 행 추가.
  // 항목 번호 = 숙제K<아이>-<YYYYMMDD>-<과목>-<순번> (예: 숙제K2-20261221-math-1)
  var PLAN = {
    1: {
      // 2026-12-22 화 학원 숙제(12/24 목 마감)를 수 8 : 목 2로 나눠 수·목 수학 카드에 넣음
      // 12/22 학원 안내: 개념원리 181번까지! + RPM 189–200번 & 209–234번 (RPM 38문제, 12/23 밤 재일님: 수요일은 개념원리 181번까지만 통과 처리하고 RPM은 모두 목요일로)
      '2026-12-23': { math: ['개념원리 181번까지'] },
      '2026-12-24': { math: ['RPM 189–200번 & 209–234번 (38문제)', '빠진 것 마무리'] },
      // 12/24 학원 안내(IMG_2370): 12/29 화 제출 과제 — 공통수학2 개념원리 p.91까지, 공통수학2 RPM p.41까지 → 재일님: 토·일에 나눠서
      '2026-12-26': { math: ['공통수학2 개념원리 p.91까지'] },
      '2026-12-27': { math: ['공통수학2 RPM p.41까지'] }
    },
    2: {    // 예: '2026-12-22': { math: ['...'], eng: ['...'], his: ['...'] } (그 과목만 바뀌고, 요일 기본 과목은 그대로)
      // 12/20 부모님: "수학숙제는 쏀수학6-1 (화요일까지 숙제는 58-75쪽까지야)" (목 숙제 → 화까지, 일·월 나눠서)
      // 12/20 저녁 부모님: 일(12/20) 67~71쪽 / 월(12/21) 58~66쪽, 72~75쪽으로 나눠서
      '2026-12-20': { math: ['쎈수학 6-1 67~71쪽'] },
      '2026-12-21': { math: ['쎈수학 6-1 58~66쪽, 72~75쪽'] }
    }
  };
  var MONEY = { k1Day: 5000, k1Weekend: 5000, k2: 1500, k2Phone: 30 };
  // 첫째 평일 기본 틀 (12/19 부모님): 영어학원 월·수, 수학학원 화·목·토. 수요일 영어 숙제 → 월요일까지, 목요일 수학 숙제 → 화요일까지, 화요일 수학 숙제 → 목요일까지.
  // 월요일 영어 숙제 → 수요일까지, 토요일 수학 학원은 숙제 없음 (12/19 부모님). 그날 PLAN[1]에 과목 내용이 있으면 그것을 씀.
  var K1_WEEK = {
    1: { math: '목요일 학원 숙제 (화요일까지)', eng: '수요일 학원 숙제 (오늘 월요일까지)' },
    2: { math: '목요일 학원 숙제 (오늘 화요일까지)', eng: '월요일 학원 숙제 (수요일까지)' },
    3: { math: '화요일 학원 숙제 (목요일까지)', eng: '월요일 학원 숙제 (오늘 수요일까지)' },
    4: { math: '화요일 학원 숙제 (오늘 목요일까지)', eng: '수요일 학원 숙제 (월요일까지)' },
    5: { math: '목요일 학원 숙제 (화요일까지)', eng: '수요일 학원 숙제 (월요일까지)' }
  };
  // 첫째 요일별 흐름 (12/19 부모님 "메시 평일 흐름" + 답 "토일 공통 ... 수학숙제를 토일에 나눠서 하는거 월욜에 오답"): 0=일 … 6=토.
  // [과목, [할 일, ...]]. 그날 PLAN[1]에 과목 내용이 있으면 그것을 씀.
  // 평일 보상: 그날 카드 모두 완료하면 5,000원 (부모님 "평일은 과목별로 말고 모두 완료시로 가자"). 주말: 지금 주말 규칙.
  var K1_FLOW_FROM = '2026-12-21';
  var K1_HW = '수학 숙제 (목요일 학원 숙제, 화요일 제출)';
  var K1_FLOW = {
    1: [['math', ['수학 오답 (토·일에 푼 숙제)']], ['his', ['역사 다 했어요']]],
    2: [['eng', [K1_WEEK[2].eng]]],
    3: [['math', [K1_WEEK[3].math]], ['sci', ['과학 다 했어요']]],
    4: [['eng', [K1_WEEK[4].eng]]],
    5: [['math', ['수학 오답 다 했어요']], ['kor', ['국어 다 했어요']]],
    6: [['math', [K1_HW + ' · 토요일 몫']], ['eng', ['영어 단어 암기 (그날 한 것)']], ['kor', ['국어 다 했어요']], ['his', ['역사 다 했어요']]],
    0: [['math', [K1_HW + ' · 일요일 몫']], ['eng', ['영어 단어 암기 (그날 한 것)', '영어 숙제 (수요일 학원 숙제, 월요일까지)']], ['kor', ['국어 다 했어요']], ['sci', ['과학 다 했어요']], ['his', ['역사 다 했어요']]]
  };
  // 날짜별 수학 오답 노트: 그날 수학 카드를 answer.html 오답 노트 세트로 바꾼다 (월요일 monSet 카드와 같은 모양, 1·2단계 모두 통과 = 완료, one: 1 이면 1단계만 통과해도 완료)
  // 12/25 부모님 요청으로 바꿈 (원래 '수학 오답 다 했어요' 사진 인증)
  // 12/27 재일님: RPM 0237·0247 초보자용 풀이 페이지를 'RPM 오답풀이'로 연결 (통과 항목 수에는 넣지 않고 링크 카드로만)
  // 오답1228 카드에 붙는 링크 — 12/28(월) 과거 카드와 1/2(토)에 더한 오답1228 카드가 같은 링크를 쓴다.
  var RPM_LINKS_1228 = [{ t: 'RPM 오답풀이', s: '0237번 · 원과 직선 — 초보자용 6단계 풀이 + 그림', url: 'rpm-0237.html' },
    { t: 'RPM 오답풀이', s: '0247번 · 두 교점을 지나는 가장 작은 원 — 초보자용 6단계 풀이 + 그림', url: 'rpm-0247.html' }];
  var K1_MATH_SET = {
    '2026-12-25': { set: '오답1229', label: '12/29 제출숙제 오답 노트' },
    // 1/2 재일님: 안 푼 12/28 오답1228을 1/2(토) 오늘 과제로도 더했다(아래 K1_MATH_ADD['2027-01-02'], 같은 RPM 링크 포함). 12/28 은 지난 기록이라 이 줄은 그대로 둔다.
    '2026-12-28': { set: '오답1228', label: '12/29 제출숙제 오답 노트 ② 원과 직선', one: 1, links: RPM_LINKS_1228 }
  };
  // 그날 수학 카드의 원래 할 일은 그대로 두고 오답 노트 세트를 더한다 (통과 항목 수에 들어감). 여러 세트 가능, 평일·주말 모두.
  // 1/1 재일님: "둘다 일단 오늘과제로 넣어줘"
  var K1_MATH_ADD = {
    '2027-01-01': [{ set: '오답0102', label: '1/5 제출숙제 오답 노트 ① 평면좌표', one: 1 },
      { set: '오답0103', label: '1/5 제출숙제 오답 노트 ② 두 원의 교점과 평행이동', one: 1 }],
    // 1/1 재일님: "그거랑 아까 0103 시험지 틀린거랑 한꺼번에 합해서 내일 수학과제로 올려줘" → 1/2(토) 수학 카드에 0102 7 + 0103 5 = 12문제 합본
    // 1/2 재일님: "그때 예전에 17문제 따로 해설까지 만들어줬던거 안풀었데 ... 암튼 그것도 오늘과제로 올려줘" → 12/28 오답1228(최종 15문제: 개념원리 11 + RPM p.41 4)도 1/2(토) 수학 카드에 함께
    '2027-01-02': [{ set: '오답0102합', label: '1/2 수학 오답 합본 (0102 7 + 0103 5 · 12문제)', one: 1 },
      { set: '오답1228', label: '12/28 오답 노트 · 원과 직선 (15문제 · RPM p.41 포함)', one: 1, links: RPM_LINKS_1228 }]
  };
  function mathAdd(date, k, its) {
    if (k !== 'math' || !K1_MATH_ADD[date]) return its;
    return K1_MATH_ADD[date].reduce(function (a, m) { return a.concat(monItemsFor(m.set, m.label, m.one)); }, its);
  }
  // K1_MATH_ADD 로 더한 세트에 붙인 링크(예: 1/2 오답1228 의 RPM 오답풀이). 통과 항목 수에는 넣지 않고 그날 수학 카드 아래에 링크로만 보여 준다.
  function mathAddLinks(date) {
    var out = [];
    (K1_MATH_ADD[date] || []).forEach(function (m) { if (m.links && m.links.length) out = out.concat(m.links); });
    return out;
  }
  // 오답 노트 세트가 없는 날의 수학 카드에 거는 링크 (통과 항목 수에는 넣지 않음). 카드를 다른 날로 패스해도 원래 날짜로 찾아 같이 보인다.
  // 12/30 재일님: 개념원리 224·225 힌트를 "공부 페이지에도 올려줘"
  var K1_MATH_LINKS = {
    '2026-12-30': [{ t: '수학 힌트', s: '개념원리 224·225·238번 · 틀린 줄, 멈춘 곳 찾기 + 두 가지 방법', url: 'hint-224-225.html' }]
  };
  // 날짜에만 더하는 과목 카드 (그날 PLAN[1] 내용과 함께 씀). 예: 12/22 화 학원 숙제를 수 8 : 목 2로 나눠 12/24 목에도 수학 카드
  var K1_FLOW_EXTRA = {
    '2026-12-28': [['eng', []]], // 동사 외우기만 (아래 VERB_HW)
    '2026-12-30': [['eng', []]], // 고1 단어 150개 (아래 VW2)
    '2027-01-01': [['eng', []]], // 동사 5·6·7묶음 (아래 VERB_HW)
    '2026-12-25': [['eng', ['영어 단어 암기 (고1 수준)']]],
    '2026-12-24': [['math', [K1_WEEK[4].math]]],
    // 12/23 영어 학원 숙제 공지 (날짜는 공지에 없어 수요일 카드에 넣음)
    '2026-12-23': [['eng', [
      '1. 보카트레인 중등핵심1400 TEST Unit 19~21 단어 학습해 오기',
      '2. DAILY TEST 오답노트 (과제노트 문법칸) · 번호 붙여 꼼꼼하게 · 답만 쓴 것은 인정 안 됨, 왜 답인지 이유를 꼭 쓸 것 · 해석이나 통문구 문제의 오답은 해석을 다시 쓸 것',
      '3. 보카트레인 단어 1차 TEST에서 틀린 단어 5번씩 쓰고 품사·뜻·예문 한 개씩 정리 (과제노트 Memo칸) · 품사와 예문을 안 만들면 인정 X',
      '4. 기출영 pp.70~76 문제풀이 및 오른쪽 해석하기 · 채점 후 틀린 것 수정하고 모르는 것 체크해 오기 · 틀린 것을 안 고치면 인정 X · 어법상 틀린 부분은 모두 고치기',
      '5. Reading Expert (1) Unit 7-2 지문 해석 (과제노트 해석칸)',
      '6. Reading Expert (1) Unit 7-2 지문 및 문제에서 모르는 단어 20개 이상 찾아 세 번씩 쓰고 암기 (과제노트 해석칸) → 수요일에 단어 TEST ★'
    ]]]
  };
  // 날짜에만 빼는 과목 카드 (12/26 재일님: "내일꺼 과학, 국어는 없애주고"). 미션 수·게임 시간·자유시간도 남은 과목만 센다.
  var K1_FLOW_SKIP = { '2026-12-27': ['kor', 'sci'] };
  // 날짜에만 바꾸는 할 일. 12/26 재일님: "영어 남은숙제는 없어 그건 없애줘", "내일은 동사만 외우는걸로" → 12/27 영어는 VERB_HW 만
  // 12/29 학원 숙제 항목은 12/26에 12/30으로 패스해 두셔서 VERB_HW 12/30 줄에 같은 번호로 옮김
  var K1_FLOW_LABELS = { '2026-12-27': { eng: [] }, '2026-12-29': { eng: [] } };
  function k1Flow(date) {
    var sk = K1_FLOW_SKIP[date] || [];
    var lb = K1_FLOW_LABELS[date] || {};
    return (K1_FLOW[dParse(date).getDay()] || []).filter(function (f) { return sk.indexOf(f[0]) < 0; }).map(function (f) { return lb[f[0]] ? [f[0], lb[f[0]]] : f; });
  }
  // 날짜 → 단어 카드. fri/sat/sun = 고1 수준 단어 W2 (vocab-w2.html, 시트 코드 단어W2-…), v3sun/v3tue = 동사 단어 W3 (vocab-verbs.html, 시트 코드 단어W3-sun/tue-sN-rM).
  // 12/27 재일님: "88개 순서 다 뒤죽박죽섞어서 기존 단어암기 하듯 똑같이 만들어줘 그래서 오늘 과제에 넣어주고 오늘거랑 내일거는 하루씩 미뤄줘", "화요일 수요일도 영어단어암기 한개씩으로 과제 만들어줘"
  // W2 의 sun 세트는 원래 12/27 → 12/28 → 지금 12/30 (수). 시트 코드·저장 키는 sun 그대로
  var VW2 = { '2026-12-25': 'fri', '2026-12-26': 'sat', '2026-12-27': 'v3sun', '2026-12-29': 'v3tue', '2026-12-30': 'sun' };
  var VW2_OBJ = { vocab: { fri: 'vocab-w2-fri', sat: 'vocab-w2-sat', sun: 'vocab-w2-sun' }, vocabUrl: { fri: 'vocab-w2.html?day=fri', sat: 'vocab-w2.html?day=sat', sun: 'vocab-w2.html?day=sun' } };
  var VW3_OBJ = { total: 2, vocab: { sun: 'hw-vocab-w3-sun', tue: 'hw-vocab-w3-tue' }, vocabUrl: { sun: 'vocab-verbs.html?day=sun', tue: 'vocab-verbs.html?day=tue' } };
  var VW_G1 = '고1 수준 단어 150개 · 50개씩 3세트<br>세트마다 1차 48개 이상, 아니면 재시험 25문제 모두 맞히면 통과';
  var VW_OF = {
    fri: { w: VW2_OBJ, day: 'fri', name: '영어 단어', what: VW_G1 }, sat: { w: VW2_OBJ, day: 'sat', name: '영어 단어', what: VW_G1 }, sun: { w: VW2_OBJ, day: 'sun', name: '영어 단어', what: VW_G1 },
    v3sun: { w: VW3_OBJ, day: 'sun', size: 44, name: '동사 단어 88개', what: '동사 뜻과 뒤에 오는 형식 · 44개씩 2세트<br>세트마다 1차 42개 이상, 아니면 재시험 25문제 모두 맞히면 통과' },
    v3tue: { w: VW3_OBJ, day: 'tue', size: 45, name: '동사 단어 90개', what: '동사 뜻과 뒤에 오는 형식 · 45개씩 2세트<br>세트마다 1차 43개 이상, 아니면 재시험 25문제 모두 맞히면 통과' }
  };
  // 단어 카드도 패스할 수 있다 (12/26 재일님: "당연히 내용물도 같이 보내는거야"). 기록·시험 페이지는 요일(fri/sat/sun)로 찾으므로 어느 날에 놓여도 원래 날의 카드 그대로다.
  // orig = 단어의 원래 날짜, opt.on = 지금 놓인 날짜, opt.badge = 패스 표시
  function vocabCid(orig) { return 'k1:vocab:' + orig; }
  function vocabLbl(orig) { return mdS(orig) + ' ' + DOW[dParse(orig).getDay()]; }
  function vocabCardHtml(orig, chipTxt, opt) {
    opt = opt || {};
    var code = VW2[orig], cf = VW_OF[code], day = cf.day;
    var w = cf.w, v = engMerged(w, day), vt = w.total || 3, engDone = !!v.done, vsh = v.sheet, s4note = '';
    if (day === 'sun' && v.passed >= vt && !engDone) s4note = ' · 4단계 남음';
    var dots = ''; for (var i = 0; i < vt; i++) dots += '<i class="' + (i < (v.passed || 0) ? 'on' : '') + '"></i>';
    var h = '<div class="m' + (engDone ? ' done' : '') + (opt.badge ? ' passin' : '') + '">';
    h += '<div class="top"><span class="ic">🔤</span><span class="name">' + cf.name + ' (' + vocabLbl(orig) + ')</span><span class="chip">' + (engDone ? '✓ ' : '') + chipTxt + '</span></div>' + (opt.badge || '');
    h += '<div class="what">' + cf.what + '</div>';
    h += '<div class="st">' + (engDone ? '✓ 완료!' + (day === 'sun' ? ' (4단계까지 통과)' : '') : ((v.passed || 0) ? (v.passed + '/' + vt + ' 세트 통과' + s4note) : (vsh && vsh.any ? '진행 중' : '시작 전'))) + (vsh && vsh.pending ? ' · 채점 기다리는 시험 ' + vsh.pending + '개' : '') + '</div>';
    h += '<div class="dots">' + dots + '</div>';
    h += '<details class="rec" data-open="eng2-' + code + '"' + (openD['eng2-' + code] ? ' open' : '') + '><summary>시험 기록 · 답안 보기</summary>' + (vsh ? vocabRoundsHtml(vsh, cf.size) : '<div class="rmuted">' + (stErr || lesErr ? '기록을 못 불러왔어. 새로고침해 줘.' : '불러오는 중…') + '</div>') + '</details>';
    h += '<a class="go" href="' + w.vocabUrl[day] + '" data-go="1">' + (engDone ? '복습하기 ›' : '하러 가기 ›') + '</a>';
    if (!engDone) { var on = opt.on || orig; registerPass(vocabCid(orig), on, 'eng', cf.name + ' (' + vocabLbl(orig) + ')', { kind: 'k1vocab', orig: orig, subj: 'eng' }); h += passRowHtml(vocabCid(orig), 'eng', on); }
    return { html: h + '</div>', done: engDone };
  }
  // 그날의 단어 카드: 패스했으면 되돌리기 칩만. 다른 날에서 넘어온 단어 카드는 바로 뒤에 따로 놓는다.
  function vocabDay(date, chipTxt, pst, insBy, usedIns, outShown, today) {
    var cid = vocabCid(date), o = pst.out[cid], r;
    if (o) { outShown[cid] = 1; r = { html: passOutHtml(o), done: false, out: true }; } else r = vocabCardHtml(date, chipTxt);
    (insBy.vocab || []).forEach(function (pin) { r.html += passInCardHtml(pin, date, today); }); usedIns.vocab = 1;
    return r;
  }
  // 단어 카드가 있는 날의 영어 전체: 단어 카드 + 남은 영어 할 일(숙제·동사) 카드. 둘을 합쳐 영어 하나로 센다.
  // 하나를 패스하면 그날 남은 영어 카드만 끝내면 된다. 남은 카드가 없으면(on=false) 다른 과목 패스와 같이 그날 영어는 세지 않는다.
  function engVocabDay(date, labels, chip, pst, insBy, usedIns, outShown, today) {
    var v = vocabDay(date, chip, pst, insBy, usedIns, outShown, today), h = v.html, cid = subjCid(date, 'eng'), o = pst.out[cid];
    var lbs = (labels || []).filter(function (lb) { return lb.indexOf('영어 단어 암기') < 0; }), its = k1Its(date, 'eng', lbs), has = !o && its.length > 0, ok = allPass(its);
    if (o) { outShown[cid] = 1; h += passOutHtml(o); }
    else if (has) {
      var nm = its.some(function (x) { return !x.x.lk; }) ? '영어 숙제' : '영어 동사', ex = '';
      if (!ok) { registerPass(cid, date, 'eng', nm, { kind: 'k1subj', orig: date, subj: 'eng', labels: lbs, items: passSnapItems(its) }); ex = passRowHtml(cid, 'eng', date); }
      h += subjCardHtml(['eng', '🔤', nm], its, v.out ? chip : '단어와 함께 ' + chip, engNote(its), ex);
    }
    return { html: h, on: !v.out || has, done: (v.out || v.done) && (!has || ok) && (!v.out || has) };
  }
  function engNote(its) { return its.length && its.every(function (x) { return x.x.lk; }) ? '외우고 시험을 내면, 채점한 뒤 통과로 바뀌어.' : '한 것을 모두 찍어 올려. 확인되면 통과로 바뀌어.'; }
  var K1_SUBJ = { math: ['math', '📐', '수학'], eng: ['eng', '🔤', '영어'], kor: ['kor', '📖', '국어'], sci: ['sci', '🔬', '과학'], his: ['his', '🏛️', '역사'] };
  // 동사 178개 (12/26 부모님: 일·월에 나누어 외우고 화요일 통합시험). verbs.html 에서 제출하면 no 뒤에 -p쪽 이 붙어 온다.
  // 채점: 문제 탭에 사진확인 줄 (번호 = no, O/X). 번호를 바꾸면 verbs.html 의 HW 도 같이 바꿀 것.
  // 12/27 재일님 부탁으로 하루씩 뒤로 옮김. 이미 쓴 답과 제출이 번호로 이어지므로 번호의 날짜는 처음 날짜(네 번째 칸) 그대로 둔다.
  var VERB_HW = {
    '2026-12-28': [['v4', '동사 4묶음 외우고 시험 보기 (39개)', 4, '20261227'], ['v8', '동사 8묶음 외우고 시험 보기 (49개)', 8, '20261227']],
    // 1/1 재일님: "동사 통합시험은 1.2 (토) / 5,6,7묶음 동사는 오늘로" → 12/29·12/30 칸에서 고정으로 옮김 (예전 패스 기록은 PASS_OLD 로 무시). 학원 숙제 항목은 통합시험과 한 카드라 같이 감
    '2027-01-01': [['v5', '동사 5묶음 외우고 시험 보기 (34개)', 5, '20261228'], ['v6', '동사 6묶음 외우고 시험 보기 (23개)', 6, '20261228'], ['v7', '동사 7묶음 외우고 시험 보기 (33개)', 7, '20261228']],
    '2027-01-02': [['1', '월요일 학원 숙제 (수요일까지)', 0, '20261229'], ['v9', '동사 통합시험 (4~8묶음 178개)', 9, '20261229']]
  };
  function verbIts(date) {
    return (VERB_HW[date] || []).map(function (v) {
      var les = '숙제K1-' + v[3], no = les + '-eng-' + v[0], x = { no: no, label: v[1] };
      if (v[2]) x.lk = { url: 'verbs.html?set=' + v[2] + (v[2] === 9 ? '&test=1' : ''), text: v[2] === 9 ? '✏️ 통합시험 보러 가기 ›' : '✏️ 외우러 가기 ›' };
      return { x: x, st: genItem(no), up: 'data-upg="' + esc(no) + '" data-lesson="' + les + '"', ready: !!(lesson && stRows) };
    });
  }
  // 12/26에 패스해 둔 옛 영어 카드(12/28 → 12/29, 12/29 → 12/30)는 이제 처음부터 그 날짜에 있으므로 무시하고, 옮긴 날짜의 카드는 새 번호를 쓴다
  var PASS_OLD = { 'k1:subj:2026-12-27:eng': 1, 'k1:subj:2026-12-28:eng': 1, 'k1:subj:2026-12-29:eng': 1, 'k1:subj:2026-12-29:eng:b': 1, 'k1:subj:2026-12-30:eng': 1, 'k1:vocab:2026-12-28': 1 };
  function subjCid(date, k) { var c = 'k1:subj:' + date + ':' + k; return PASS_OLD[c] ? c + ':b' : c; }
  function k1Its(date, k, labels) {
    var its = genEntries(1, date, k);
    if (!its.length) its = labels.map(function (lb, i) { var no = '숙제K1-' + compact(date) + '-' + k + '-' + (i + 1); return { x: { no: no, label: lb }, st: genItem(no), up: 'data-upg="' + esc(no) + '" data-lesson="숙제K1-' + compact(date) + '"', ready: !!(lesson && stRows) }; });
    return k === 'eng' ? its.concat(verbIts(date)) : its;
  }
  // 둘째 요일별 기본 체크리스트 (12/19 부모님): 0=일 … 6=토. 그날 PLAN[2]에 내용이 있으면 그 내용을 씀.
  // 12/20 부모님: "국어는 역사 한자리 빼고 화토로 가자 역사는 월수목일"
  var K2_WEEK = { 1: ['math', 'his'], 2: ['eng', 'kor'], 3: ['math', 'his'], 4: ['eng', 'his'], 5: [], 6: ['kor', 'read'], 0: ['eng', 'math', 'his'] };
  // 둘째 용돈 (12/20 부모님: "모두 공통으로 2과목 각각 1500원"). 국어 = 초고필 (쪽수만 주고 사진 인증; 화·토)
  // 둘째 과목별 기본 할 일 (12/20 부모님: 영어 '해커스 쓰자'(쪽수 아직), 능률VOCA(문제는 사진 받은 뒤), 수학 쎈수학 6-1)
  var K2_LABELS = { math: ['쎈수학 6-1'], eng: ['해커스 쓰자', '능률VOCA'], kor: ['초고필'], his: ['역사 공부 다 했어요'], read: ['독서 다 했어요'] };
  // 능률VOCA 단어 시험 페이지 (12/20): 월요일까지 숙제 주(key = 그 주 월요일 MMDD). 이 주의 영어 카드 '능률VOCA' 줄에 링크.
  var NEVOCA_WEEKS = ['1221'];
  function nevocaWeek(date) { var d = dParse(date), back = (d.getDay() + 6) % 7; var m = addDays(date, back === 0 ? 0 : 7 - back); return m.slice(5, 7) + m.slice(8, 10); }
  var K2_SUBJ = { math: ['math', '📐', '수학 숙제'], eng: ['eng', '🔤', '영어 숙제'], his: ['his', '🏛️', '역사 공부'], read: ['read', '📚', '독서'], kor: ['kor', '📖', '국어 숙제'] };
  // 둘째 날짜별 체험 카드 (12/20 부모님: "아똥이는 평소에는 국어 하기로 한날에 넣어주면되고 오늘만든건 오늘거에 넣어줘 시험삼아 시켜보게")
  // 과목 용돈 계산에는 넣지 않고, 그 날짜에만 카드로 보여 줌.
  // 12/22 새벽 부모님: "어제 아똥이 국어 다 못한거 있거든 ... 다음 국어가 설정된 날로 보내줘" → 12/20 두 지문을 다음 국어 날(12/22 화)로 옮김 (from: '2026-12-20')
  // 12/26 재일님: "국어과제는 오늘 먹방 만든그거니까 용돈이랑 폰사용 그것도 먹방과제 쪽에 붙혀줘" → 그날 국어 숙제 = 먹방 페이지(초고필 없음)
  // 통과: 문제 탭에 [수업 이름, no, 사진확인, "O YYYY-MM-DD HH:MM", 점수] 줄이 생기면 통과로 바뀐다.
  var K2_PAGE_HW = {
    '2026-12-26': { kor: [{ no: '국어아똥이1226-p2', label: '먹방 글 읽고 답하기 (8문제 · 80점 통과)', lk: { url: 'kor-meokbang.html?v=2', text: '✏️ 풀러 가기 ›' } }] },
    // 12/26 재일님이 먹방처럼 다른 지문으로 하나 더 부탁하심 (12/27 카드였는데 안 해서 1/1 재일님: "둘다 오늘과제로 새로 올려줘" → 1/1 고정 카드)
    '2027-01-01': { kor: [{ no: '국어아똥이1227-p1', label: '지구 온난화와 탄소 중립 (8문제 · 80점 통과)', lk: { url: 'kor-tanso.html?v=1', text: '✏️ 풀러 가기 ›' } }] },
    // 1/2 재일님: EBS 초등 문해력 [7~9] 인문 ‘여왕이 된 이유’ — 토요일 국어 숙제(초고필 대신)로 새 페이지
    '2027-01-02': { kor: [{ no: '국어아똥이0102-p1', label: '국어 · 여왕이 된 이유 (EBS 인문) · 8\u00a0문제 · 80점 통과', lk: { url: 'kor-queen.html?v=1', text: '✏️ 풀러 가기 ›' } }] }
  };
  var K2_TRIAL = {
    '2026-12-22': [{
      id: 'kor-ajin-1220', from: '2026-12-20',
      ic: '📖', name: '국어 독해 · 논술형', chip: '오늘', url: 'kor-k2.html?v=22',
      what: 'EBS 초5 · 기본권 충돌 / 픽토그램 (100점 + 보너스 3)',
      status: '95점 통과 · 객관식 10 + 서술형 30 + 논술형 60',
      links: [
        { t: '지문 1 · 기본권 충돌(노키즈존)', s: '객관식 10 · 서술형 30 · 논술형 60', url: 'kor-k2.html?p=1&v=22', fb: { label: '📋 채점 결과 · 피드백 (40/100)', url: 'kor-feedback.html?id=국어아똥이1220-p1&v=3' } },
        { t: '지문 2 · 픽토그램(성 고정 관념)', s: '객관식 10 · 서술형 30 · 논술형 60', url: 'kor-k2.html?p=2&v=22', fb: { label: '📋 채점 결과 · 피드백 (29/100)', url: 'kor-feedback.html?id=국어아똥이1220-p2&v=2' } }
      ]
    }],
    // 12/26 재일님: "전반적으로 난이도를 낮춰볼까?" → 쉬운 판으로 바꾸고 오늘(12/26 토) 칸에 놓음 (재일님: "일요일말고 오늘과제로 넘겨줘", 전에는 12/22 칸)
    // 1/1 재일님: "둘다 오늘과제로 새로 올려줘" → 1/1 고정 카드 (12/26에서 옮김). 예전 카드의 패스 기록은 K2_OLD_MOVES 로 무시한다.
    '2027-01-01': [{
      id: 'his-ajin-6-1', no: '사회아똥이61-p1b', subj: 'his', passKo: '사회',
      ic: '🕊️', name: '사회 6-1 · 민주화 (1차시)', chip: '오늘', url: 'his-ajin-6-1.html?v=8',
      what: '아이스크림미디어 사회 6-1 · 민주화 이야기 읽고 풀기 (쉬운 판)',
      status: '80점 통과 · 고르기 5 · 채우기 1 · 순서 1 · 논술 2',
      links: [
        { t: '1차시 · 민주화', s: '파란 말을 누르면 쉬운 설명 · 논술은 한 칸씩 · 막히면 힌트', url: 'his-ajin-6-1.html?v=8' },
        // 1/2: 1차시를 통과하면(ts === 'pass') trialCardHtml 이 links[1..] 를 결과 단추 아래에 함께 보여 준다
        { t: '2차시 · 산업화로 달라진 생활 모습', s: '조각 고르기 → 한 문장 조립 → 내 말로 쓰기 + ⭐ 실력 업그레이드', url: 'his-ajin-6-1-2.html?v=1', no: '사회아똥이61-p2' }
      ]
    }]
  };
  // 12/22 새벽 부모님: "메시도 마찬가지" → 12/20(일) 미완료 국어 2지문을 다음 국어 날(12/25 금)의 국어 카드 안에 함께 표시
  var K1_KOR_MAKEUP = {
    '2026-12-25': {
      from: '2026-12-20',
      what: '2019 평가원 중3 · 극지방 개발 vs 보존 / 지역 축제 내실화 (100점 + 보너스 3)',
      status: '95점 통과 · 객관식 + 서술형 30 + 논술형',
      links: [
        { t: '지문 1 · 극지방 개발 vs 보존', s: '객관식 15 · 서술형 30 · 논술형 55', url: 'kor-kice.html?v=20' },
        { t: '지문 2 · 지역 축제 내실화', s: '객관식 10 · 서술형 30 · 논술형 60', url: 'kor-kice-2.html?v=19' }
      ]
    }
  };
  var SUBJ_KO = { math: '수학', eng: '영어', his: '역사', kor: '국어', sci: '과학', read: '독서' };
  var GEN_LS = 'sp-photo-sent', SELF_LS = 'sp-self-check';
  var KID = /[?&]kid=2(&|$)/.test(location.search) ? 2 : 1;
  var DOW = ['일', '월', '화', '수', '목', '금', '토'];
  var DOWL = ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'];
  var pickedDate = null, curW = null;
  var learner = KID === 2 ? '아똥이' : '메시';
  try { document.title = learner + ' 공부 미션'; } catch (e) {}

  function dParse(s) { var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function addDays(s, n) { var d = dParse(s); d.setDate(d.getDate() + n); return ymd(d); }
  function mondayOf(s) { var d = dParse(s), k = (d.getDay() + 6) % 7; d.setDate(d.getDate() - k); return ymd(d); }
  function mdS(s) { var p = s.split('-'); return (+p[1]) + '/' + (+p[2]); }
  function compact(s) { return s.replace(/-/g, ''); }
  function wOf(date) {
    for (var i = 0; i < WEEKENDS.length; i++) {
      var w = WEEKENDS[i];
      if (w.sat === date) return { w: w, key: 'sat' };
      if (w.sun === date) return { w: w, key: 'sun' };
      if (w.mon === date) return { w: w, key: 'mon' };
    }
    return null;
  }
  // ===== 미완료 카드 패스 (12/22 새벽 부모님: "다음날의 의미는 내일이 아니라 다음 같은 과목인거지" · "내일로 패스도 만들어줘야겠다") =====
  // localStorage 'sp-pass-moves-v1' 에 { kid, fromDate, toDate, cardId, title, subj, cardSnapshot } 기록 (기기별 동작).
  // fromDate 에는 '↪ MM/DD(요일)로 패스함 · 되돌리기' 칩만 남기고, toDate 에는 같은 과목의 기존 카드와 합쳐(없으면 새 카드로) 보여 준다.
  var PASS_LS = 'sp-pass-moves-v1';
  // 1/1 고정 카드로 새로 올린 두 과제의 예전 패스 기록: 어느 기기에 남아 있든 무시한다 (사라지거나 두 번 보이지 않게)
  var K2_OLD_MOVES = { 'k2:subj:2026-12-27:kor': 1, 'k2:trial:2026-12-22:his-ajin-6-1': 1, 'k2:trial:2026-12-26:his-ajin-6-1': 1, 'k2:trial:2026-12-27:his-ajin-6-1': 1 };
  var PASS_REG = {};
  function passLoad() {
    var a; try { a = JSON.parse(localStorage.getItem(PASS_LS)); } catch (e) { a = null; }
    return passNorm(Array.isArray(a) ? a : []);
  }
  // 예전(v26 이전) 평일 역사 카드 패스 스냅샷(kind k1subj·subj his)은 실제 교재 카드(k1his)로 되살리고,
  // 앞 역사 체인이 어떤 날짜로 끝나는데 그 날짜에서 다른 역사 체인이 이어지면 앞 체인 하나로 합친다.
  function redoCid(t) { return 'k2:trial:' + t.from + ':' + t.id; }
  function redoMoved(t) { return !!t.redo && passLoad().some(function (m) { return m.kid === 2 && m.cardId === redoCid(t); }); }
  function passNorm(list) {
    var i, m, s;
    list = list.filter(function (x) { return x && typeof x === 'object' && typeof x.fromDate === 'string' && typeof x.toDate === 'string' && !(x.kid === 2 && K2_OLD_MOVES[x.cardId]) && x.cardId !== 'k1:vocab:2026-12-27'; }); // 잠깐 12/27 칸에 있던 카드의 패스는 버림 (겹침 방지)
    Object.keys(K2_TRIAL).forEach(function (d) {
      K2_TRIAL[d].forEach(function (t) {
        if (!t.redo) return;
        var mv = list.filter(function (x) { return x.kid === 2 && x.cardId === redoCid(t); }); if (!mv.length) return;
        var last = mv.map(function (x) { return x.toDate; }).sort().pop();
        if (last < d) { list = list.filter(function (x) { return mv.indexOf(x) < 0; }); return; }
        var t2 = Object.assign({}, t); delete t2.from; delete t2.redo;
        list = list.map(function (x) { return mv.indexOf(x) < 0 ? x : Object.assign({}, x, { cardSnapshot: Object.assign({}, x.cardSnapshot, { kind: 'k2trial', orig: t.from, trial: t2 }) }); });
      });
    });
    for (i = 0; i < list.length; i++) {
      m = list[i];
      if (m.kid !== 1 || m.subj !== 'his') continue;
      s = m.cardSnapshot;
      var hc = k1HisCfg((s && s.orig) || m.fromDate);
      if (!s || s.kind !== 'k1his' || !s.url || !s.what || (((s.orig || m.fromDate) >= HIS_DAY_FROM) && hc && s.set !== hc.set)) {
        if (hc) list[i] = Object.assign({}, m, { cardSnapshot: hisSnapOf(hc, (s && s.orig) || m.fromDate) });
      }
    }
    for (var round = 0; round < 20; round++) {
      var his = list.filter(function (x) { return x.kid === 1 && x.subj === 'his'; });
      var by = {}, ids = [];
      his.forEach(function (x) { if (!by[x.cardId]) { by[x.cardId] = []; ids.push(x.cardId); } by[x.cardId].push(x); });
      var merged = false;
      for (var a = 0; a < ids.length && !merged; a++) {
        var arr = by[ids[a]], froms = {}, tos = {};
        arr.forEach(function (x) { froms[x.fromDate] = 1; tos[x.toDate] = 1; });
        var ends = Object.keys(tos).filter(function (t) { return !froms[t]; });
        if (ends.length !== 1) continue;
        var end = ends[0];
        for (var b = 0; b < ids.length; b++) {
          if (b === a) continue;
          if (!by[ids[b]].some(function (x) { return x.fromDate === end; })) continue;
          if (/^k1:subj:/.test(ids[b]) && ids[b].slice(8, 18) >= HIS_DAY_FROM) continue; // 날짜마다 차시가 달라서 합치지 않는다
          var first = arr.slice().sort(function (x, y) { return x.fromDate < y.fromDate ? -1 : 1; })[0];
          var snap = first.cardSnapshot;
          list = list.map(function (x) {
            if (x.kid === 1 && x.cardId === ids[b]) return Object.assign({}, x, { cardId: ids[a], cardSnapshot: snap });
            return x;
          });
          merged = true; break;
        }
      }
      if (!merged) break;
    }
    var seen = {}, out = [];
    for (i = list.length - 1; i >= 0; i--) {
      m = list[i]; var k = m.kid + '|' + m.cardId + '|' + m.fromDate;
      if (seen[k]) continue; seen[k] = 1; out.unshift(m);
    }
    return out;
  }
  function passSave(a) { try { localStorage.setItem(PASS_LS, JSON.stringify(a)); } catch (e) {} }
  function passChains(kid) {
    var ms = passLoad().filter(function (m) { return m && m.kid === kid && !PASS_OLD[m.cardId]; }), by = {}, ids = [];
    ms.forEach(function (m) { if (!by[m.cardId]) { by[m.cardId] = []; ids.push(m.cardId); } by[m.cardId].push(m); });
    return ids.map(function (cid) {
      var arr = by[cid].slice().sort(function (a, b) { return a.fromDate < b.fromDate ? -1 : a.fromDate > b.fromDate ? 1 : 0; });
      var map = {}; arr.forEach(function (r) { map[r.fromDate] = r; });
      var cur = arr[0].fromDate, last = null, guard = 0;
      while (map[cur] && guard++ < 30) { last = map[cur]; cur = last.toDate; }
      return { cardId: cid, orig: arr[0].fromDate, final: cur, last: last, first: arr[0], byFrom: map };
    });
  }
  function passState(kid, date) {
    var out = {}, ins = [];
    passChains(kid).forEach(function (ch) {
      var r = ch.byFrom[date];
      if (r) out[ch.cardId] = { cardId: ch.cardId, fromDate: date, final: ch.final, title: r.title, subj: r.subj };
      if (ch.final === date && ch.orig !== date) ins.push({ cardId: ch.cardId, orig: ch.orig, from: ch.last.fromDate, subj: ch.first.subj, snapshot: ch.first.cardSnapshot });
    });
    return { out: out, ins: ins };
  }
  function passAdd(reg, toDate) {
    var ms = passLoad().filter(function (m) { return !(m.kid === reg.kid && m.cardId === reg.cardId && m.fromDate === reg.fromDate); });
    ms.push({ kid: reg.kid, fromDate: reg.fromDate, toDate: toDate, cardId: reg.cardId, title: reg.title || '', subj: reg.subj, cardSnapshot: reg.snapshot || null });
    passSave(ms);
  }
  function passUndo(kid, cid, fromDate) {
    var ms = passLoad(), cur = fromDate, rm = {}, guard = 0;
    while (guard++ < 30) {
      var r = null;
      for (var i = 0; i < ms.length; i++) { if (ms[i].kid === kid && ms[i].cardId === cid && ms[i].fromDate === cur) { r = ms[i]; break; } }
      if (!r) break;
      rm[cur] = 1; cur = r.toDate;
    }
    passSave(ms.filter(function (m) { return !(m.kid === kid && m.cardId === cid && rm[m.fromDate]); }));
  }
  function registerPass(cid, fromDate, subj, title, snapshot) {
    PASS_REG[cid] = { kid: KID, cardId: cid, fromDate: fromDate, subj: subj, title: title || '', snapshot: snapshot };
  }
  // 패스 스냅샷: 카드에 있던 항목(제목·번호·링크 버튼·단어 시험 링크)을 그대로 담아 둔다.
  function passSnapItems(its) {
    return (its || []).map(function (o) {
      var it = { no: o.x.no, label: o.x.label };
      if (o.x.lk) it.lk = { url: o.x.lk.url, text: o.x.lk.text };
      if (o.x.vq) it.vq = { url: o.x.vq.url, p: o.x.vq.p, n: o.x.vq.n };
      return it;
    });
  }
  // 스냅샷 항목을 지금 상태(사진 확인·오답 노트 진행)로 되살린다. 스냅샷에 items 가 없으면 null.
  function passItemsOf(s, kid) {
    if (!s || !s.items || !s.items.length) return null;
    var set = s.monSet || '';
    if (set) monLoad(set);
    var d = set ? (monCache[set] || null) : null;
    var lesKey = '숙제K' + kid + '-' + compact(s.orig || '');
    var its = s.items.map(function (it) {
      var x = { no: it.no, label: it.label };
      if (it.lk) x.lk = { url: it.lk.url, text: it.lk.text };
      if (it.vq) x.vq = { url: it.vq.url, p: it.vq.p, n: it.vq.n };
      var st;
      if (set) {
        var m = /-(\d+)$/.exec(String(x.no || '')), n = m ? +m[1] : 0;
        var stg = d && d.stages && d.stages[n] ? d.stages[n] : null;
        st = { s: stg && stg.passed ? 'pass' : 'todo' };
      } else {
        var am = x.lk ? /^(오답.+)-(\d+)$/.exec(String(x.no || '')) : null; // K1_MATH_ADD 로 더한 세트 (오답0102합 처럼 글자가 붙은 묶음도)
        if (am) { monLoad(am[1]); var ad = monCache[am[1]], as = ad && ad.stages && ad.stages[+am[2]]; st = { s: as && as.passed ? 'pass' : 'todo' }; }
        else st = genItem(x.no);
      }
      return { x: x, st: st, up: x.lk ? '' : 'data-upg="' + esc(x.no) + '" data-lesson="' + esc(lesKey) + '"', ready: x.lk ? true : !!(lesson && stRows) };
    });
    if (kid === 2 && s.subj === 'eng') k2EngVq(its, s.orig);
    return its;
  }
  // 예전 스냅샷(items 없음)은 원래 날짜 카드의 항목을 다시 계산한다 — 월요일 수학 오답 노트 링크도 여기서 살아난다.
  function k1SnapIts(s) {
    var k1 = s.subj, sb1 = K1_SUBJ[k1];
    var labels = s.labels || [(sb1 ? sb1[2] : '') + ' 다 했어요'];
    var f = wOf(s.orig), w = f && f.key === 'mon' ? f.w : null, ms = k1 === 'math' ? K1_MATH_SET[s.orig] : null;
    if (ms) return monItemsFor(ms.set, ms.label, ms.one);
    if (w && k1 === 'math' && w.math.monSet) return monItems(w);
    return mathAdd(s.orig, k1, k1Its(s.orig, k1, labels));
  }
  // 12/20 미완료 국어처럼 그 날짜 카드에 원래 붙어 있던 지문 링크 블록(스냅샷에 mk 가 없던 예전 기록도 되살림)
  function k1MkOf(s) {
    if (s.mk) return s.mk;
    if (s.subj === 'kor' && K1_KOR_MAKEUP[s.orig]) {
      var m = K1_KOR_MAKEUP[s.orig];
      return { what: m.what, status: m.status, links: m.links };
    }
    return null;
  }
  function dayHasSubj(kid, date, subj) {
    var dw = dParse(date).getDay(), p = (PLAN[kid] || {})[date] || {};
    if (p[subj] && p[subj].length) return true;
    if (kid === 2) {
      if ((K2_WEEK[dw] || []).indexOf(subj) >= 0) return true;
      if (subj === 'kor' && (K2_TRIAL[date] || []).length) return true;
      return false;
    }
    var fl = date >= K1_FLOW_FROM ? k1Flow(date).concat(K1_FLOW_EXTRA[date] || []) : [];
    for (var i = 0; i < fl.length; i++) if (fl[i][0] === subj) return true;
    if (subj === 'kor' && K1_KOR_MAKEUP[date]) return true;
    return false;
  }
  function nextSubjDate(kid, fromDate, subj) {
    for (var i = 1; i <= 14; i++) { var d = addDays(fromDate, i); if (dayHasSubj(kid, d, subj)) return d; }
    return addDays(fromDate, 1);
  }
  function subjRo(ko) { var c = ko.charCodeAt(ko.length - 1); return (c - 0xAC00) % 28 ? '으로' : '로'; }
  function passRowHtml(cid, subj, fromDate, koName) {
    var nxt = nextSubjDate(KID, fromDate, subj), tom = addDays(fromDate, 1), ko = koName || SUBJ_KO[subj] || subj, ro = subjRo(ko);
    var h = '<div class="passrow">';
    if (nxt === tom) h += '<button type="button" class="passbtn" data-pass="' + esc(cid) + '" data-pass-to="' + tom + '">↪ 내일·다음 ' + esc(ko + ro) + ' 패스</button>';
    else {
      h += '<button type="button" class="passbtn" data-pass="' + esc(cid) + '" data-pass-to="' + tom + '">↪ 내일로 패스</button>';
      h += '<button type="button" class="passbtn" data-pass="' + esc(cid) + '" data-pass-to="' + nxt + '">↪ 다음 ' + esc(ko + ro) + ' 패스 (' + mdS(nxt) + ' ' + DOW[dParse(nxt).getDay()] + ')</button>';
    }
    return h + '</div>';
  }
  function passFromBadge(fromDate, tail) { return '<div class="passbadgerow"><span class="passbadge">↪ ' + mdS(fromDate) + (tail == null ? '에서 패스됨' : tail) + '</span></div>'; }
  function passOutHtml(o) {
    var d = dParse(o.final);
    return '<div class="m passnote"><div class="top"><span class="ic">↪</span><span class="name">' + esc(o.title || '') + '</span><span class="chip">패스함</span></div>'
      + '<div class="st">↪ ' + mdS(o.final) + '(' + DOW[d.getDay()] + ')로 패스함</div>'
      + '<button type="button" class="undobtn" data-undo="' + esc(o.cardId) + '" data-undo-from="' + esc(o.fromDate) + '">↩ 되돌리기</button></div>';
  }
  function passInsBySubj(pst) {
    var by = {};
    pst.ins.forEach(function (pin) { var k = (pin.snapshot || {}).kind === 'k1vocab' ? 'vocab' : (pin.subj || ''); (by[k] = by[k] || []).push(pin); });
    return by;
  }
  function passInsExtraHtml(pins, date, today) {
    var h = ''; (pins || []).forEach(function (pin) { h += passInBoxHtml(pin, date, today); }); return h;
  }
  function passInsRestHtml(insBy, used, date, today) {
    var h = '';
    Object.keys(insBy).forEach(function (k) { if (used[k]) return; insBy[k].forEach(function (pin) { h += passInCardHtml(pin, date, today); }); });
    return h;
  }
  // 역사(주말 미션 전용 카드)는 교재 페이지 링크 하나라, 패스해도 같은 카드 모양(교재 링크·상태)으로 옮긴다.
  // 메시 평일·주말 흐름의 역사 날(월·토·일)도 같은 교재 페이지를 실제 카드 내용으로 보여 준다.
  // 평일·주말 흐름(12/21부터)의 역사 날마다 기록을 따로 둔다: 12/20에 끝낸 1차시 완료 표시가 뒤 날짜 카드에 이어져 보이지 않게 (12/26 재일님: "하지도 않았는데 누가했지")
  //   카드는 history3-1.html?d=YYYYMMDD 를 열고, 그 날짜의 저장 키(hw-his1-YYYYMMDD)와 결과 번호(중3역사1-YYYYMMDD-결과-통과)만 본다.
  var HIS_DAY_FROM = '2026-12-21';
  // ▼ 날짜 → 차시 표. 새 차시는 여기에 한 줄만 더한다. 표에 없는 날은 역사 카드가 없고 미션 수에도 안 들어간다 (12/26 재일님: "완료해도 그날만 해당되게").
  //   페이지는 ?d=YYYYMMDD 를 읽어 저장 키 studypad:중3역사N-YYYYMMDD:v3 · hw-hisN-YYYYMMDD, 번호 중3역사N-YYYYMMDD-… 를 쓴다 (history3-1.html 참고).
  var HIS_PLAN = {
    '2026-12-26': { set: '중3역사1', url: 'history3-1.html', what: '중3 역사② 1차시 · 고조선의 성립 (교과서 8~12쪽)' },
    '2026-12-27': { set: '중3역사2', url: 'history3-2.html', what: '중3 역사② 2차시 · 여러 나라의 성장 (교과서 13~15쪽)' }
  };
  function hisDated(date) {
    var hc = HIS_PLAN[date]; if (!hc) return null;
    var d = date.replace(/-/g, '');
    return { set: hc.set + '-' + d, url: hc.url + (hc.url.indexOf('?') < 0 ? '?' : '&') + 'd=' + d, key: 'hw-his' + hc.set.replace(/^\D*\d*\D+/, '') + '-' + d, what: hc.what };
  }
  // 12/21부터의 역사 날: 그날 차시 카드만 (패스로 넘어온 카드는 passInsRestHtml 이 원래 날짜 기록으로 따로 보여 준다)
  function k1HisDay(date, pst, outShown, chip) {
    var hc = k1HisCfg(date), cid = 'k1:subj:' + date + ':his';
    if (pst.out[cid]) { outShown[cid] = 1; return { html: passOutHtml(pst.out[cid]), on: false, done: false }; }
    if (!hc) return { html: '', on: false, done: false };
    var done = hisStatus(hc).done, ph = '';
    if (!done) { registerPass(cid, date, 'his', '역사', hisSnapOf(hc, date)); ph = passRowHtml(cid, 'his', date); }
    return { html: hisCardHtml(hc, { chip: chip, passHtml: ph }), on: true, done: done };
  }
  function k1HisCfg(date) {
    if (date && date >= HIS_DAY_FROM) return hisDated(date);
    var f = date ? wOf(date) : null;
    if (f && f.w.his) { var h0 = f.w.his[f.key] || f.w.his.sun || f.w.his.sat || f.w.his.mon; if (h0) return h0; }
    for (var i = WEEKENDS.length - 1; i >= 0; i--) {
      var hs = WEEKENDS[i].his; if (!hs) continue;
      return hs.sun || hs.sat || hs.mon || null;
    }
    return null;
  }
  function hisStatus(hc) {
    var hv = (hc && hc.key && readLS(hc.key)) || {}, res = hisSheetRes(hc);
    if (hv.done || res === 'O') return { done: true, text: '✓ 완료!' };
    if (hv.pass) return { done: false, text: '1차 통과 · 결과 보내기 남음' };
    if (res === 'X' || hv.sent) return { done: false, text: '보냄 · 1차 통과 못 함' };
    return { done: false, text: '시작 전' };
  }
  function hisSnapOf(hc, orig) {
    return { kind: 'k1his', orig: orig, subj: 'his', set: hc.set, url: hc.url, key: hc.key, what: hc.what };
  }
  // 완료한 역사 카드는 고칠 수 없는 '채점 결과 보기' 화면을 연다 (다른 기기에서도 시트에 낸 그림으로 보임)
  function hisGoUrl(u, done) { return done ? u + (u.indexOf('?') < 0 ? '?' : '&') + 'view=result' : u; }
  function hisSnapDone(s) { return hisStatus(s).done; }
  function hisSnapBodyHtml(s) {
    var st = hisStatus(s), done = st.done;
    return '<div class="what">' + esc(s.what) + '<br>빈칸·고르기 처음 푼 것 85% 이상 + 결과 보내기 = 완료 (생각 쓰기는 따로 채점)</div>'
      + '<div class="st">' + esc(st.text) + '</div>'
      + '<a class="btn-go" href="' + esc(hisGoUrl(s.url, done)) + '" data-go="1">' + (done ? '📋 채점 결과 보기 ›' : '하러 가기 ›') + '</a>';
  }
  // 역사 교재 카드 하나(교재 링크·설명·상태). 패스가 들어오면 뱃지로만 합치고, 패스 버튼은 한 줄만 둔다.
  function hisCardHtml(hc, opt) {
    opt = opt || {};
    var st = hisStatus(hc), done = st.done;
    var h = '<div class="m' + (done ? ' done' : '') + (opt.badge ? ' passin' : '') + '"><div class="top"><span class="ic">🏛️</span><span class="name">역사</span><span class="chip">' + (done ? '✓ ' : '') + esc(opt.chip || '할 일') + '</span></div>';
    if (opt.badge) h += opt.badge;
    h += '<div class="what">' + esc(hc.what) + '<br>빈칸·고르기 처음 푼 것 85% 이상 + 결과 보내기 = 완료 (생각 쓰기는 따로 채점)</div>';
    h += '<div class="st">' + esc(st.text) + '</div>';
    h += '<a class="btn-go" href="' + esc(hisGoUrl(hc.url, done)) + '" data-go="1">' + (done ? '📋 채점 결과 보기 ›' : '하러 가기 ›') + '</a>';
    if (opt.passHtml) h += opt.passHtml;
    return h + '</div>';
  }
  // 메시 흐름(평일·주말)의 역사 날 카드: 들어온 역사 패스는 이 카드 하나에 뱃지로 합치고, 패스 버튼도 한 줄만.
  // 패스하면 들어온 체인(예: 12/20→12/21)을 이어 가고, 없으면 이 날짜 카드부터 새 체인을 시작한다.
  function k1HisFlowHtml(hc, date, pst, insBy, usedIns, outShown, chip) {
    var outs = [], ins = insBy.his || [];
    Object.keys(pst.out).forEach(function (cid) {
      if (pst.out[cid].subj !== 'his') return;
      outShown[cid] = 1; outs.push(pst.out[cid]);
    });
    usedIns.his = 1;
    if (outs.length) {
      var oh = ''; outs.forEach(function (o) { oh += passOutHtml(o); }); return oh;
    }
    var pin = ins.length ? ins[ins.length - 1] : null, badge = '';
    ins.forEach(function (p) { badge += passFromBadge(p.from); });
    var st = hisStatus(hc), passHtml = '';
    if (!st.done) {
      var passCid = pin ? pin.cardId : ('k1:subj:' + date + ':his');
      registerPass(passCid, date, 'his', '역사', hisSnapOf(hc, pin ? (pin.orig || date) : date));
      passHtml = passRowHtml(passCid, 'his', date);
    }
    return hisCardHtml(hc, { chip: chip, badge: badge, passHtml: passHtml });
  }
  // 주말 수학 숙제(숙제1217 등) 스냅샷 항목: 상태는 시트(hwP)를 그대로 보고, 사진 인증도 원래 세트로 보낸다.
  function wkMathIts(s) {
    var wm = { math: { hwSet: s.hwSet, hwKey: s.hwKey } };
    if (s.hwSet && !hwP && !hwErr) loadHw(wm);
    return (s.items || []).map(function (it) {
      return { x: { no: it.no, label: it.label }, st: hwItem(wm, it.no), up: 'data-up="' + esc(it.no) + '" data-hwset="' + esc(s.hwSet || '') + '" data-hwkey="' + esc(s.hwKey || '') + '"', ready: !!(hwP || hwErr) };
    });
  }
  // 그날 같은 과목 카드가 이미 있으면 그 카드 안에 합쳐 보여 줄 조각 (패스된 항목에는 '↪ MM/DD에서 패스됨' 뱃지)
  function passInBoxHtml(pin, date, today) {
    var s = pin.snapshot || {}, h = '<div class="passin">' + passFromBadge(pin.from);
    if (s.kind === 'k1his') {
      h += '<div class="what"><b>역사</b> · ' + esc(mdS(s.orig)) + ' 과제</div>' + hisSnapBodyHtml(s);
      if (!hisSnapDone(s)) { registerPass(pin.cardId, date, 'his', '역사', hisSnapOf(s, s.orig || pin.orig || date)); h += passRowHtml(pin.cardId, 'his', date); }
      return h + '</div>';
    }
    if (s.kind === 'k1wkmath') {
      var itsW = wkMathIts(s);
      h += '<div class="what"><b>수학</b> · ' + esc(mdS(s.orig)) + ' 과제 · ' + esc(s.hwTitle || '') + '</div><div class="hw">';
      itsW.forEach(function (o) { h += itemHtml(o.x, o.st, o.up, o.ready); });
      h += '</div>';
      if (s.set) h += '<a class="clinic" href="answer.html?set=' + encodeURIComponent(s.set) + '" data-go="1">' + esc(s.label || s.set) + ' ›</a>';
      if (!allPass(itsW)) { registerPass(pin.cardId, date, 'math', '수학', s); h += passRowHtml(pin.cardId, 'math', date); }
      return h + '</div>';
    }
    if (s.kind === 'k2trial' && s.trial) {
      var t = s.trial;
      var tsubjI = t.subj || 'kor';
      h += '<div class="what"><b>' + esc(t.name) + '</b>' + (t.what ? ' · ' + esc(t.what) : '') + '</div>';
      h += '<div class="st">' + esc(t.status || '') + '</div>';
      if (t.links && t.links.length) h += linkListHtml(t.links);
      registerPass(pin.cardId, date, tsubjI, t.name || '국어', s);
      h += passRowHtml(pin.cardId, tsubjI, date, t.passKo || null);
      return h + '</div>';
    }
    if (s.kind === 'k2subj') {
      var k = s.subj, sb = K2_SUBJ[k]; if (!sb) return '';
      var its = passItemsOf(s, 2) || k2SubjIts(s.orig, k); if (k === 'eng') k2EngVq(its, s.orig);
      h += '<div class="what"><b>' + esc(sb[2]) + '</b> · ' + esc(mdS(s.orig)) + ' 과제</div><div class="hw">';
      its.forEach(function (o) { h += itemHtml(o.x, o.st, o.up, o.ready); });
      h += '</div>';
      if (!allPass(its)) { registerPass(pin.cardId, date, k, sb[2], s); h += passRowHtml(pin.cardId, k, date); }
      return h + '</div>';
    }
    if (s.kind === 'k1subj') {
      var k1 = s.subj, sb1 = K1_SUBJ[k1]; if (!sb1) return '';
      if (k1 === 'his' && KID === 1) { // 예전 평일 역사 패스(사진 인증 카드)도 실제 교재 카드로 되살린다
        var hcz0 = k1HisCfg(s.orig);
        if (hcz0) {
          var st0 = hisStatus(hcz0);
          h += '<div class="what"><b>역사</b> · ' + esc(mdS(s.orig)) + ' 과제</div><div class="what">' + esc(hcz0.what) + '<br>빈칸·고르기 처음 푼 것 85% 이상 + 결과 보내기 = 완료 (생각 쓰기는 따로 채점)</div><div class="st">' + esc(st0.text) + '</div>';
          h += '<a class="btn-go" href="' + esc(hisGoUrl(hcz0.url, st0.done)) + '" data-go="1">' + (st0.done ? '📋 채점 결과 보기 ›' : '하러 가기 ›') + '</a>';
          if (!st0.done) { registerPass(pin.cardId, date, 'his', '역사', hisSnapOf(hcz0, s.orig || date)); h += passRowHtml(pin.cardId, 'his', date); }
          return h + '</div>';
        }
      }
      var its1 = passItemsOf(s, 1) || k1SnapIts(s);
      var mkS = k1MkOf(s);
      h += '<div class="what"><b>' + esc(sb1[2]) + '</b> · ' + esc(mdS(s.orig)) + ' 과제</div><div class="hw">';
      its1.forEach(function (o) { h += itemHtml(o.x, o.st, o.up, o.ready); });
      h += '</div>';
      if (mkS) h += '<div class="what">' + esc(mkS.what) + '</div><div class="st">' + esc(mkS.status || '') + '</div>' + linkListHtml(mkS.links || []);
      if (k1 === 'math' && K1_MATH_LINKS[s.orig]) h += linkListHtml(K1_MATH_LINKS[s.orig]);
      if (!allPass(its1)) { registerPass(pin.cardId, date, k1, sb1[2], s); h += passRowHtml(pin.cardId, k1, date); }
      return h + '</div>';
    }
    return '';
  }
  // 그날 같은 과목 카드가 없으면 패스된 과제만으로 새 카드를 만든다
  function passInCardHtml(pin, date, today) {
    var s = pin.snapshot || {}, badge = passFromBadge(pin.from), dow = dParse(date).getDay(), wk = dow === 0 || dow === 6;
    if (s.kind === 'k1vocab') return VW2[s.orig] ? vocabCardHtml(s.orig, wk ? '+' + hm(REWARD.eng) : '할 일', { on: date, badge: badge }).html : '';
    if (s.kind === 'k1his') {
      var hcz = { what: s.what, url: s.url, key: s.key, set: s.set };
      var stH = hisStatus(hcz), passH = '';
      if (!stH.done) { registerPass(pin.cardId, date, 'his', '역사', hisSnapOf(hcz, s.orig || pin.orig || date)); passH = passRowHtml(pin.cardId, 'his', date); }
      return hisCardHtml(hcz, { chip: wk ? '+' + hm(REWARD.his) : '할 일', badge: badge, passHtml: passH });
    }
    if (s.kind === 'k1wkmath') {
      var itsW2 = wkMathIts(s), wp = 0; itsW2.forEach(function (o) { if (o.st.s === 'pass') wp++; });
      var wd2 = allPass(itsW2);
      var hw2 = '<div class="m passin' + (wd2 ? ' done' : '') + '"><div class="top"><span class="ic">📐</span><span class="name">수학</span><span class="chip">' + (wd2 ? '✓ +' : '+') + hm(REWARD.math) + '</span></div>' + badge;
      hw2 += '<div class="what">' + esc(s.hwTitle || '') + '</div><div class="st">' + (wd2 ? '✓ 완료!' : '통과 ' + wp + '/' + itsW2.length) + '</div><div class="hw">';
      itsW2.forEach(function (o) { hw2 += itemHtml(o.x, o.st, o.up, o.ready); });
      hw2 += '</div>';
      if (s.set) hw2 += '<a class="clinic" href="answer.html?set=' + encodeURIComponent(s.set) + '" data-go="1">' + esc(s.label || s.set) + ' ›</a>';
      if (!wd2) { registerPass(pin.cardId, date, 'math', '수학', s); hw2 += passRowHtml(pin.cardId, 'math', date); }
      return hw2 + '</div>';
    }
    if (s.kind === 'k2trial' && s.trial) {
      var t = s.trial, tsubjC = t.subj || 'kor';
      var h = '<div class="m trial passin">';
      h += '<div class="top"><span class="ic">' + t.ic + '</span><span class="name">' + esc(t.name) + '</span><span class="chip">' + esc(t.chip === '오늘' ? mdS(date) : t.chip) + '</span></div>';
      h += badge + '<div class="what">' + esc(t.what) + '</div><div class="st">' + esc(t.status) + '</div>';
      if (t.links && t.links.length) h += linkListHtml(t.links); else h += '<a class="btn-go" href="' + esc(t.url) + '" data-go="1">하러 가기 ›</a>';
      registerPass(pin.cardId, date, tsubjC, t.name || '국어', s);
      h += passRowHtml(pin.cardId, tsubjC, date, t.passKo || null);
      return h + '</div>';
    }
    if (s.kind === 'k2subj') {
      var k = s.subj, sb = K2_SUBJ[k]; if (!sb) return '';
      var its = passItemsOf(s, 2) || k2SubjIts(s.orig, k); if (k === 'eng') k2EngVq(its, s.orig);
      var extra = '';
      if (!allPass(its)) { registerPass(pin.cardId, date, k, sb[2], s); extra = passRowHtml(pin.cardId, k, date); }
      return subjCardHtml(sb, its, '+' + won(MONEY.k2) + (wk ? ' · 📱' + hm(MONEY.k2Phone) : ''), '한 것을 찍어 올려. 확인되면 통과로 바뀌어.', extra, badge);
    }
    if (s.kind === 'k1subj') {
      var k1 = s.subj, sb1 = K1_SUBJ[k1]; if (!sb1) return '';
      if (k1 === 'his' && KID === 1) { // 예전 평일 역사 패스(사진 인증 카드)도 실제 교재 카드로 되살린다
        var hczC = k1HisCfg(s.orig);
        if (hczC) {
          var stC = hisStatus(hczC), passC = '';
          if (!stC.done) { registerPass(pin.cardId, date, 'his', '역사', hisSnapOf(hczC, s.orig || date)); passC = passRowHtml(pin.cardId, 'his', date); }
          return hisCardHtml(hczC, { chip: wk ? '+' + hm(REWARD.his) : '할 일', badge: badge, passHtml: passC });
        }
      }
      var its1 = passItemsOf(s, 1) || k1SnapIts(s);
      var extra1 = '', mkC = k1MkOf(s);
      if (mkC) extra1 += '<div class="makeupbox"><div class="what">' + esc(mkC.what) + '</div><div class="st">' + esc(mkC.status || '') + '</div>' + linkListHtml(mkC.links || []) + '</div>';
      if (k1 === 'math' && K1_MATH_LINKS[s.orig]) extra1 += linkListHtml(K1_MATH_LINKS[s.orig]);
      if (!allPass(its1)) { registerPass(pin.cardId, date, k1, sb1[2], s); extra1 += passRowHtml(pin.cardId, k1, date); }
      var chip1 = wk ? '+' + hm(REWARD[k1]) : '할 일';
      var linkOnly = its1.length > 0 && its1.every(function (o) { return o.x.lk || o.x.vq; });
      var note1 = linkOnly ? '링크를 눌러 들어가서 통과하면 돼.' : (wk ? '한 것을 모두 찍어 올려. 확인되면 통과로 바뀌어.' : '그날 한 만큼 모두 찍어 올려. 확인되면 통과로 바뀌어.');
      return subjCardHtml(sb1, its1, chip1, note1, extra1, badge);
    }
    return '';
  }
  function planItems(kid, date, subj) {
    var p = (PLAN[kid] || {})[date] || {}, a = p[subj] || [];
    return a.map(function (label, i) { return { no: '숙제K' + kid + '-' + compact(date) + '-' + subj + '-' + (i + 1), label: label }; });
  }
  function photoRes(no) {
    var r = null;
    (lesson || []).forEach(function (x) {
      if (x.kind !== '사진확인' || x.no !== no) return;
      var m = /^\s*(O|X)\s*(\d{4}-\d\d-\d\d \d\d:\d\d)?/.exec(String(x.text == null ? '' : x.text));
      if (m) r = { s: m[1], t: m[2] || '', why: x.size || '' };
    });
    return r;
  }
  // ===== 본인 체크 (12/26 재일님: "다음주 월요일부터 기본적으로 깔려있는 과제들 체크를 본인이 체크할수있게 바꿔줘" 둘 다) =====
  // 12/28 이후 날짜의 기본 과제(번호 숙제K<아이>-YYYYMMDD-<과목>-<숫자>)만. 동사(-v4 …)·시험·오답 노트·교재 페이지는 번호 모양이 달라 해당 없음.
  // 누르면 시트 제출 탭에 '<번호>-본인체크' 또는 '<번호>-체크취소' 줄이 하나 쌓이고, 마지막 줄이 지금 상태다.
  function selfNo(no) { var m = /^숙제K\d-(\d{8})-[a-z]+-\d+$/.exec(String(no || '')); return !!(m && m[1] >= '20261228'); }
  function isSelfItem(x) { return !!(x && !x.lk && !x.vq && selfNo(x.no)); }
  function kst() { return new Date(Date.now() + 9 * 3600000).toISOString().slice(0, 19).replace('T', ' '); }
  function selfSave(all) { try { localStorage.setItem(SELF_LS, JSON.stringify(all)); } catch (e) {} }
  // {on, t, sent}: 시트 줄이 있으면 마지막 줄, 이 기기에서 더 늦게 눌렀으면 그것
  function selfState(no) {
    if (!selfNo(no)) return null;
    var me = (readLS(SELF_LS) || {})[no] || null, sv = null;
    (stRows || []).forEach(function (r) {
      if (r.no === no + '-본인체크') sv = { on: true, t: String(r.t), sent: true };
      else if (r.no === no + '-체크취소') sv = { on: false, t: String(r.t), sent: true };
    });
    if (me && (!sv || !me.sent || me.t > stAsk)) return me;
    return sv;
  }
  function selfPng(txt) {
    var c = document.createElement('canvas'); c.width = 420; c.height = 90;
    var g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, 420, 90); g.fillStyle = '#1d2430'; g.font = 'bold 22px sans-serif'; g.fillText(txt, 14, 52);
    return c.toDataURL('image/png');
  }
  var selfBusy = false;
  function selfPump() { // 아직 못 보낸 체크를 하나씩 보낸다 (못 보내면 이 기기에 두었다가 새로고침 때 다시)
    if (selfBusy) return;
    var all = readLS(SELF_LS) || {}, no = Object.keys(all).filter(function (k) { return !all[k].sent; })[0];
    if (!no) return;
    var it = all[no], w = it.on ? '본인체크' : '체크취소', w2 = it.on ? '본인 체크' : '체크 취소';
    selfBusy = true;
    Promise.resolve().then(function () {
      return fetch(API, { method: 'POST', credentials: 'omit', redirect: 'follow', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ lesson: no.split('-').slice(0, 2).join('-'), note: w2, answers: [{ no: no + '-' + w, data: selfPng(w2 + ' ' + it.t) }] }) });
    }).then(function (r) { return r.json(); }).then(function (res) {
      if (!res || !res.ok) throw new Error('x');
      var a2 = readLS(SELF_LS) || {};
      if (a2[no] && a2[no].t === it.t && a2[no].on === it.on) { a2[no].sent = true; a2[no].t = kst(); selfSave(a2); }
      selfBusy = false; if (!sending) render(); selfPump();
    }).catch(function () { selfBusy = false; });
  }
  function selfTap(no, on) {
    if (!on && !window.confirm('체크를 취소할까?')) return;
    var all = readLS(SELF_LS) || {};
    all[no] = { on: on, t: kst(), sent: false }; selfSave(all);
    render(); selfPump();
  }
  function genItem(no) {
    var sc = selfState(no), r0 = sc && photoRes(no);
    // 부모님이 나중에 불통과(X)를 적으면 그것이 우선
    if (sc && sc.on && !(r0 && r0.s === 'X' && r0.t && r0.t > sc.t.slice(0, 16))) return { s: 'pass', self: true, unsent: !sc.sent };
    var res = photoRes(no), up = hwUp(no), sent = (readLS(GEN_LS) || {})[no];
    var sig = res ? res.s + '|' + res.t + '|' + res.why : '';
    if (res && res.s === 'O') return { s: 'pass' };
    if (res && res.s === 'X') {
      if ((res.t && up.t && String(up.t).slice(0, 16) > res.t) || (sent && sent.prev === sig)) return { s: 'wait', sent: sent || { n: up.n } };
      return { s: 'fail', why: res.why };
    }
    if (sent) return { s: 'wait', sent: sent };
    if (up.n) return { s: 'wait', sent: { n: up.n } };
    return { s: 'todo' };
  }
  function itemHtml(x, st, upAttr, ready) {
    var s2 = st.s, busy = sending && sending.no === x.no;
    var h = '<div class="hwi ' + s2 + '"><div class="hl"><span class="bx">' + (s2 === 'pass' ? '✓' : (s2 === 'fail' ? '!' : '')) + '</span><span>' + esc(x.label) + '</span></div>';
    var self = isSelfItem(x);
    if (s2 === 'pass' && st.self) h += '<div class="hs">다 했어요 ✓' + (st.unsent ? ' <small>(아직 이 기기에만 저장됨)</small>' : '') + '</div><button class="hb gray" data-self-off="' + esc(x.no) + '">체크 취소</button>';
    else if (self && s2 !== 'pass' && !busy) h += (s2 === 'fail' ? '<div class="hs">불통과</div><div class="why">' + esc(st.why || '') + '</div>' : '') + '<button class="hb" data-self-on="' + esc(x.no) + '"' + (ready || stErr || lesErr ? '' : ' disabled') + '>✓ 다 했어요</button><button class="selfpic" ' + upAttr + '>📷 사진도 올리기 (안 해도 돼)' + (s2 === 'wait' ? ' · 보냄' : '') + '</button>';
    else if (s2 === 'pass') h += '<div class="hs">통과 ✓</div>' + (st.note ? '<details class="gr"' + (grOpen[x.no] ? ' open' : '') + ' data-gr="' + esc(x.no) + '"><summary class="hb gray">📋 채점 결과 보기</summary><div class="why gtxt">' + esc(st.note) + '</div></details>' : '') + (x.lk && /^kor-(meokbang|tanso|queen)\.html/.test(x.lk.url) ? '<a class="hb gray" style="text-align:center;text-decoration:none" href="' + esc(x.lk.url) + '" data-go="1">📋 채점 결과 보기 ›</a>' : '');
    else if (busy) h += '<div class="hs">보내는 중… ' + sending.i + '/' + sending.n + '장</div>';
    else if (x.lk && /^(verbs|kor-meokbang|kor-tanso|kor-queen)\.html/.test(x.lk.url) && s2 !== 'todo') h += '<div class="hs">' + (s2 === 'wait' ? '제출함 · 채점 기다리는 중' : '불통과') + '</div>' + (s2 === 'fail' ? '<div class="why">' + esc(st.why || '') + '</div>' : '') + '<a class="hb' + (s2 === 'wait' ? ' gray' : '') + '" style="text-align:center;text-decoration:none" href="' + esc(x.lk.url) + '" data-go="1">' + (/^kor/.test(x.lk.url) ? (s2 === 'wait' ? '낸 페이지 열기 ›' : '✏️ 다시 풀러 가기 ›') : (s2 === 'wait' ? '동사 페이지 열기 ›' : '✏️ 다시 시험 보러 가기 ›')) + '</a>';
    else if (s2 === 'wait') h += '<div class="hs">확인 중 · 사진 ' + ((st.sent && st.sent.n) || '') + '장 보냄</div><button class="hb gray" ' + upAttr + '>📷 사진 다시 올리기</button>';
    else if (s2 === 'fail') h += '<div class="hs">불통과</div><div class="why">' + esc(st.why || '') + '</div><button class="hb" ' + upAttr + '>📷 다시 올리기</button>';
    else if (x.lk && s2 !== 'pass') h += '<a class="hb" style="text-align:center;text-decoration:none" href="' + esc(x.lk.url) + '" data-go="1">' + esc(x.lk.text) + '</a>';
    else if (x.vq && s2 === 'todo') h += '<div class="hs">단어 시험 DAY ' + x.vq.p + '/' + x.vq.n + ' 통과</div><a class="hb" style="text-align:center;text-decoration:none" href="' + esc(x.vq.url) + '">✏️ 단어 시험 하러 가기 ›</a>';
    else h += '<button class="hb" ' + upAttr + (ready ? '' : ' disabled') + '>📷 인증 사진 올리기</button>';
    h += picBtn(hwUp(x.no).imgs, '사진 보기', '');
    return h + '</div>';
  }
  function genEntries(kid, date, subj) {
    return planItems(kid, date, subj).map(function (x) {
      return { x: x, st: genItem(x.no), up: 'data-upg="' + esc(x.no) + '" data-lesson="숙제K' + kid + '-' + compact(date) + '"', ready: !!(lesson && stRows) };
    });
  }
  function subjCardHtml(sb, its, chip, note, extra, badge) {
    var n = its.length, p = 0; its.forEach(function (o) { if (o.st.s === 'pass') p++; });
    var done = n > 0 && p === n;
    var h = '<div class="m' + (done ? ' done' : (n ? '' : ' wait')) + (badge ? ' passin' : '') + '"><div class="top"><span class="ic">' + sb[1] + '</span><span class="name">' + esc(sb[2]) + '</span><span class="chip">' + (done ? '✓ ' : '') + esc(chip) + '</span></div>';
    if (badge) h += badge;
    if (!n) return h + '<div class="what">할 일 준비 중</div><div class="st">할 일이 정해지면 여기서 인증 사진을 올려</div>' + (extra || '') + '</div>';
    h += '<div class="st">' + (done ? '✓ 완료!' : (its.some(function (o) { return isSelfItem(o.x); }) ? '완료 ' : '통과 ') + p + '/' + n) + '</div><div class="hw">';
    its.forEach(function (o) { h += itemHtml(o.x, o.st, o.up, o.ready); });
    var sn = its.filter(function (o) { return isSelfItem(o.x); }).length;
    if (sn) note = '다 한 것은 직접 체크해. 바로 완료로 바뀌어.' + (sn < n ? ' 시험은 채점한 뒤 통과로 바뀌어.' : '');
    h += '</div>' + (note ? '<div class="note">' + esc(note) + '</div>' : '') + (extra || '');
    return h + '</div>';
  }
  function linkListHtml(links) {
    var h = '<div class="kl">';
    links.forEach(function (l) {
      h += '<a class="klb" href="' + esc(l.url) + '" data-go="1"><span class="kx"><span class="kt">' + esc(l.t) + '</span><span class="ks">' + esc(l.s) + '</span></span><span class="ka">›</span></a>';
      if (l.fb) h += '<a class="fbb" href="' + esc(l.fb.url) + '" data-go="1">' + esc(l.fb.label) + '</a>';
    });
    return h + '</div>';
  }
  function allPass(its) { return its.length > 0 && its.every(function (o) { return o.st.s === 'pass'; }); }
  function moneyBox(label, earned, max, dn, cn, extra) {
    if (!cn) return '<div class="earn"><div class="l">' + label + '</div><div class="big">0원</div><div class="s">이날 할 일은 아직 정해지지 않았어</div></div>';
    return '<div class="earn"><div class="l">' + label + '</div><div class="big">' + won(earned) + (extra || '') + '</div><div class="bar"><i style="width:' + Math.round(earned / max * 100) + '%"></i></div><div class="s">완료 ' + dn + '/' + cn + ' · 이날 벌 수 있는 용돈 ' + won(max) + '</div></div>';
  }
  function dayLabel(date, today) { return date === today ? '오늘' : DOWL[dParse(date).getDay()] + '에'; }

  // 첫째 평일: K1_FLOW 과목 카드. 그날 카드 모두 완료하면 용돈 5,000원
  function k1Weekday(date, today) {
    var f = wOf(date), w = f && f.key === 'mon' ? f.w : null;
    if (w) { loadHw(w); loadMon(w); }
    var flow = k1Flow(date).concat(K1_FLOW_EXTRA[date] || []), cards = '', dn = 0, cn = 0;
    var pst = passState(1, date), insBy = passInsBySubj(pst), usedIns = {}, outShown = {};
    flow.forEach(function (fl) {
      var k = fl[0], sb = K1_SUBJ[k], its = [], cid = subjCid(date, k);
      if (k === 'his' && date >= HIS_DAY_FROM) {
        var hF = k1HisDay(date, pst, outShown, '할 일'); cards += hF.html;
        if (hF.on) { cn++; if (hF.done) dn++; }
        return;
      }
      if (k === 'his' && k1HisCfg(date)) {
        var hcF = k1HisCfg(date), hadOut = Object.keys(pst.out).some(function (c) { return pst.out[c].subj === 'his'; });
        cards += k1HisFlowHtml(hcF, date, pst, insBy, usedIns, outShown, '할 일');
        if (!hadOut) { cn++; if (hisStatus(hcF).done) dn++; }
        return;
      }
      if (k === 'eng' && VW2[date]) { var vcW = engVocabDay(date, fl[1], '할 일', pst, insBy, usedIns, outShown, today); cards += vcW.html; if (vcW.on) { cn++; if (vcW.done) dn++; } return; }
      if (pst.out[cid]) { outShown[cid] = 1; cards += passOutHtml(pst.out[cid]); return; }
      var ms = k === 'math' ? K1_MATH_SET[date] : null;
      if (ms) its = monItemsFor(ms.set, ms.label, ms.one);
      else if (w && k === 'math' && w.math.monSet) its = monItems(w);
      else if (w && k === 'math') ((w.math.tasks && w.math.tasks.mon) || []).forEach(function (t) {
        its.push({ x: { no: t[0], label: t[1] }, st: hwItem(w, t[0]), up: 'data-up="' + esc(t[0]) + '"', ready: !!(hwP || hwErr) });
      });
      if (!its.length) its = k1Its(date, k, fl[1]);
      its = mathAdd(date, k, its);
      var done = allPass(its), extra = '', badge = '', extraIns = '';
      var mk = (k === 'kor' && K1_KOR_MAKEUP[date]) ? K1_KOR_MAKEUP[date] : null;
      if (mk) {
        badge = passFromBadge(mk.from, ' 미완료분');
        extra += '<div class="makeupbox"><div class="what">' + esc(mk.what) + '</div><div class="st">' + esc(mk.status) + '</div>' + linkListHtml(mk.links) + '</div>';
      }
      if (k === 'math' && ms && ms.links && ms.links.length) extra += linkListHtml(ms.links);
      if (k === 'math' && K1_MATH_LINKS[date]) extra += linkListHtml(K1_MATH_LINKS[date]);
      if (k === 'math' && !ms) { var mal = mathAddLinks(date); if (mal.length) extra += linkListHtml(mal); }
      if (!done) { registerPass(cid, date, k, sb[2], { kind: 'k1subj', orig: date, subj: k, labels: fl[1], items: passSnapItems(its), monSet: ms ? ms.set : ((w && k === 'math' && w.math.monSet) ? w.math.monSet : null), mk: mk ? { what: mk.what, status: mk.status, links: mk.links } : null }); extra += passRowHtml(cid, k, date); }
      // 이 카드의 패스 버튼(내용 바로 아래)과, 패스해 들어온 상자는 따로 구역을 나눠 놓는다
      if (insBy[k]) { extraIns += passInsExtraHtml(insBy[k], date, today); usedIns[k] = 1; }
      cards += subjCardHtml(sb, its, '할 일', its.every(function (o) { return o.x.lk; }) && k === 'eng' ? engNote(its) : '그날 한 만큼 모두 찍어 올려. 확인되면 통과로 바뀌어.', extra + extraIns, badge);
      cn++; if (done) dn++;
    });
    Object.keys(pst.out).forEach(function (cid) { if (!outShown[cid]) cards += passOutHtml(pst.out[cid]); });
    cards += passInsRestHtml(insBy, usedIns, date, today);
    var all = cn > 0 && dn === cn, earned = all ? MONEY.k1Day : 0;
    var h = '<div class="earn"><div class="l">' + dayLabel(date, today) + ' 번 용돈</div><div class="big">' + won(earned) + '</div><div class="bar"><i style="width:' + (cn ? Math.round(dn / cn * 100) : 0) + '%"></i></div><div class="s">완료 ' + dn + '/' + cn + ' · ' + (all ? '모두 끝! 용돈 ' + won(MONEY.k1Day) : '모두 끝내면 용돈 ' + won(MONEY.k1Day)) + '</div></div>';
    return h + '<div class="grid">' + cards + '</div>';
  }
  // 첫째 주말 (12/21 이후, 미션 설정이 없는 주말): K1_FLOW 과목 카드 + 지금 주말 규칙
  // (영어·수학 + 국어·과학·역사 중 2개 = 4개 끝내면 밤 12시까지 자유시간 + 용돈 5,000원, 과목마다 게임 시간)
  function k1WeekendFlow(date, today) {
    var flow = k1Flow(date), cards = '', got = 0, maxT = 0, dn = 0, ok = {}, on = {}; // on = 그날 남아 있는 과목 (다른 날로 넘긴 과목·카드가 없는 과목은 빠짐)
    var pst = passState(1, date), insBy = passInsBySubj(pst), usedIns = {}, outShown = {};
    flow.forEach(function (fl) {
      var k = fl[0], sb = K1_SUBJ[k], cid = subjCid(date, k);
      if (k === 'his' && date >= HIS_DAY_FROM) {
        var hW = k1HisDay(date, pst, outShown, '+' + hm(REWARD.his)); cards += hW.html;
        if (hW.on) { on.his = 1; maxT += REWARD.his; ok.his = hW.done; if (hW.done) { got += REWARD.his; dn++; } }
        return;
      }
      if (k === 'his' && k1HisCfg(date)) {
        var hcW = k1HisCfg(date), hadOutW = Object.keys(pst.out).some(function (c) { return pst.out[c].subj === 'his'; });
        cards += k1HisFlowHtml(hcW, date, pst, insBy, usedIns, outShown, '+' + hm(REWARD.his));
        ok.his = !hadOutW && hisStatus(hcW).done;
        if (!hadOutW) { on.his = 1; maxT += REWARD.his; if (ok.his) { got += REWARD.his; dn++; } }
        return;
      }
      if (k === 'eng' && VW2[date]) {
        var vcF = engVocabDay(date, fl[1], '+' + hm(REWARD.eng), pst, insBy, usedIns, outShown, today);
        cards += vcF.html; ok.eng = vcF.on && vcF.done;
        if (vcF.on) { on.eng = 1; maxT += REWARD.eng; if (ok.eng) { got += REWARD.eng; dn++; } }
        return;
      }
      var its = mathAdd(date, k, k1Its(date, k, fl[1])), pass = allPass(its);
      if (pst.out[cid]) { ok[k] = false; outShown[cid] = 1; cards += passOutHtml(pst.out[cid]); return; }
      ok[k] = pass;
      var extra = '', extraIns = '';
      if (!pass) { registerPass(cid, date, k, sb[2], { kind: 'k1subj', orig: date, subj: k, labels: fl[1], items: passSnapItems(its) }); extra += passRowHtml(cid, k, date); }
      if (k === 'math') { var malF = mathAddLinks(date); if (malF.length) extra += linkListHtml(malF); }
      if (insBy[k]) { extraIns += passInsExtraHtml(insBy[k], date, today); usedIns[k] = 1; }
      cards += subjCardHtml(sb, its, '+' + hm(REWARD[k]), engNote(its), extra + extraIns);
      on[k] = 1; maxT += REWARD[k]; if (pass) { got += REWARD[k]; dn++; }
    });
    Object.keys(pst.out).forEach(function (cid) { if (!outShown[cid]) cards += passOutHtml(pst.out[cid]); });
    cards += passInsRestHtml(insBy, usedIns, date, today);
    // 자유시간은 그날 남아 있는 과목만 센다: 영어 + 수학 + 국어·과학·역사 중 2개까지. 넘긴 과목은 빠진다 (모두 넘기면 자유시간 없음)
    // 국어·과학·역사 카드가 그날 하나뿐이면 있는 것만 다 끝내도 된다 (12/26 재일님: "3개만 끝내도 주는걸로 물론 과제가 추가되거나 변경될순있지")
    var kNames = flow.map(function (fl) { return fl[0]; }).filter(function (k) { return /^(kor|sci|his)$/.test(k) && on[k]; }), tot = Object.keys(on).length;
    var kNeed = Math.min(2, kNames.length);
    var kss = (ok.kor ? 1 : 0) + (ok.sci ? 1 : 0) + (ok.his ? 1 : 0);
    var freeN = (ok.eng ? 1 : 0) + (ok.math ? 1 : 0) + Math.min(kNeed, kss), need = (on.eng ? 1 : 0) + (on.math ? 1 : 0) + kNeed, freeOk = need > 0 && freeN >= need;
    var h = '<div class="earn"><div class="l">' + (date === today ? '오늘' : DOWL[dParse(date).getDay()] + '에') + ' 번 게임 시간</div><div class="big">' + hm(got) + '</div><div class="bar"><i style="width:' + (maxT ? Math.round(got / maxT * 100) : 0) + '%"></i></div><div class="s">미션 ' + dn + '/' + tot + ' 완료 · 벌 수 있는 시간 ' + hm(maxT) + '</div></div>';
    if (!need) h += '<div class="free"><div class="ft">🌙 이날 과제를 모두 다른 날로 넘겼어</div></div>';
    else {
      h += '<div class="free' + (freeOk ? ' ok' : '') + '"><div class="ft">' + (freeOk ? '🌙 ' + need + '개 다 끝! 밤 12시까지 자유시간 + 용돈 ' + won(MONEY.k1Weekend) + '!' : '🌙 ' + need + '개 끝내면 밤 12시까지 자유시간 + 용돈 ' + won(MONEY.k1Weekend) + '!') + '</div>';
      h += '<div class="fn">' + freeN + ' / ' + need + '</div><div class="fchips">';
      if (on.eng) h += '<span class="' + (ok.eng ? 'on' : '') + '">' + (ok.eng ? '✓ ' : '') + '영어</span>';
      if (on.math) h += '<span class="' + (ok.math ? 'on' : '') + '">' + (ok.math ? '✓ ' : '') + '수학</span>';
      if (kNeed) h += '<span class="' + (kss >= kNeed ? 'on' : '') + '">' + (kNames.length <= 2 ? kNames.map(function (k) { return K1_SUBJ[k][2]; }).join('·') + ' (' : '국어·과학·역사 중 2개 (') + Math.min(kNeed, kss) + '/' + kNeed + ')</span>';
      h += '</div></div>';
    }
    return h + '<div class="grid">' + cards + '</div>';
  }
  // 첫째 주말인데 미션이 아직 없을 때
  function k1WeekendEmpty(date) {
    var h = '<div class="earn"><div class="l">게임 시간</div><div class="big">0분</div><div class="s">이 주말 미션은 준비 중이야</div></div>';
    h += '<div class="free"><div class="ft">🌙 4개 끝내면 밤 12시까지 자유시간 + 용돈 ' + won(MONEY.k1Weekend) + '!</div><div class="s">영어, 수학, 국어·과학·역사 중 2개</div></div><div class="grid">';
    [['🔤', '영어', 60], ['📐', '수학', 60], ['📖', '국어', 30], ['🔬', '과학', 30], ['🏛️', '역사', 30]].forEach(function (x) {
      h += '<div class="m wait"><div class="top"><span class="ic">' + x[0] + '</span><span class="name">' + x[1] + '</span><span class="chip">+' + hm(x[2]) + '</span></div><div class="what">미션 준비 중</div><div class="st">곧 열려</div></div>';
    });
    return h + '</div>';
  }
  // 둘째: 수학 숙제·영어 숙제·역사 공부 (평일 과목당 1천원, 주말 1천원 + 폰 30분)
  function k2SubjIts(date, k) {
    var pg = (K2_PAGE_HW[date] || {})[k];
    if (pg) return pg.map(function (x) { return { x: { no: x.no, label: x.label, lk: { url: x.lk.url, text: x.lk.text } }, st: genItem(x.no), up: '', ready: true }; });
    var sb = K2_SUBJ[k], its = genEntries(2, date, k);
    if (!its.length) its = (K2_LABELS[k] || [sb[2] + ' 다 했어요']).map(function (lb, i) { var no = '숙제K2-' + compact(date) + '-' + k + '-' + (i + 1); return { x: { no: no, label: lb }, st: genItem(no), up: 'data-upg="' + esc(no) + '" data-lesson="숙제K2-' + compact(date) + '"', ready: !!(lesson && stRows) }; });
    return its;
  }
  function k2EngVq(its, date) {
    var w = nevocaWeek(date); if (NEVOCA_WEEKS.indexOf(w) < 0) return;
    its.forEach(function (o) {
      if (o.x.label !== '능률VOCA') return;
      var v = readLS('nevoca-' + w) || {};
      o.x.vq = { url: 'nevoca.html?w=' + w, p: v.passed || 0, n: v.total || 2 };
      if (v.done) o.st = { s: 'pass' };
    });
  }
  function trialCardHtml(t, date, today, badge, passHtml) {
    var chipTxt = t.chip === '오늘' ? (date === today ? '오늘' : mdS(date) + ' ' + DOW[dParse(date).getDay()]) : t.chip;
    var h = '<div class="m trial">';
    h += '<div class="top"><span class="ic">' + t.ic + '</span><span class="name">' + esc(t.name) + '</span><span class="chip">' + esc(chipTxt) + '</span></div>';
    if (badge) h += badge;
    h += '<div class="what">' + esc(t.what) + '</div><div class="st">' + esc(t.status) + '</div>';
    // 제출 번호(no)가 있으면 채점 결과를 보여 준다. 통과·불통과는 시트 사진확인 줄, 다시 내면 채점 기다림
    var ts = t.no ? genItem(t.no).s : 'todo', tu = t.links && t.links.length ? t.links[0].url : t.url;
    if (ts !== 'todo') h += '<div class="hwi ' + ts + '"><div class="hs">' + (ts === 'pass' ? '통과 ✓' : ts === 'wait' ? '제출함 · 채점 기다리는 중' : '불통과') + '</div>' + (ts === 'fail' ? '<div class="why">' + esc(genItem(t.no).why || '') + '</div><a class="hb" style="text-align:center;text-decoration:none" href="' + esc(tu) + '" data-go="1">✏️ 다시 풀러 가기 ›</a>' : ts === 'pass' ? '<a class="hb gray" style="text-align:center;text-decoration:none" href="' + esc(tu) + '" data-go="1">📋 채점 결과 보기 ›</a>' : '') + '</div>';
    if (ts === 'fail' || ts === 'pass') {
      // 위의 단추가 이 카드의 결과를 대신한다. 다른 차시 링크(links[1..])가 있으면 그 아래에 함께 보여 준다 (1/2: 사회 2차시)
      var more = (t.links || []).slice(1);
      if (more.length) h += linkListHtml(more.map(function (l) {
        if (!l.no) return l;
        var s2 = genItem(l.no).s, tag = s2 === 'pass' ? '✓ 통과' : s2 === 'fail' ? '불통과 · 다시 풀기' : s2 === 'wait' ? '제출함 · 채점 기다리는 중' : '';
        return tag ? { t: l.t + ' · ' + tag, s: l.s, url: l.url } : l;
      }));
    }
    else if (t.links && t.links.length) h += linkListHtml(t.links);
    else h += '<a class="btn-go" href="' + esc(t.url) + '" data-go="1">하러 가기 ›</a>';
    h += (passHtml || '') + '</div>';
    return h;
  }
  function k2Day(date, today) {
    var dow = dParse(date).getDay(), wk = dow === 0 || dow === 6;
    var p = (PLAN[2] || {})[date];
    var keys = (K2_WEEK[dow] || []).slice();
    if (p) Object.keys(p).forEach(function (k) { if (K2_SUBJ[k] && p[k] && p[k].length && keys.indexOf(k) < 0) keys.push(k); });
    Object.keys(K2_PAGE_HW[date] || {}).forEach(function (k) { if (keys.indexOf(k) < 0) keys.push(k); });
    var trials = K2_TRIAL[date] || [];
    var pst = passState(2, date), insBy = passInsBySubj(pst), usedIns = {}, outShown = {};
    if (!keys.length && !trials.length && !pst.ins.length) return '<div class="earn"><div class="l">' + dayLabel(date, today) + ' 번 용돈</div><div class="big">🎈</div><div class="s">이날은 쉬는 날이야</div></div>';
    var cards = '', earned = 0, max = 0, dn = 0, cn = 0, ph = 0;
    keys.forEach(function (k) {
      var sb = K2_SUBJ[k], cid = 'k2:subj:' + date + ':' + k;
      if (pst.out[cid]) { outShown[cid] = 1; cards += passOutHtml(pst.out[cid]); return; }
      var its = k2SubjIts(date, k);
      if (k === 'eng') {
        k2EngVq(its, date);
        // 한 주에 한 번 끝내는 능률VOCA: 앞 날짜에 끝냈으면 뒤 날짜 카드에는 다시 띄우지 않는다 (완료는 그날만)
        var nvV = readLS('nevoca-' + nevocaWeek(date)) || {}, nvD = nvV.done && nvV.doneAt ? ymd(new Date(nvV.doneAt)) : '';
        if (nvD && nvD < date) its = its.filter(function (o) { return !o.x.vq; });
        if (!its.length) return;
      }
      var done = allPass(its), extra = '', extraIns = '';
      if (!done) { registerPass(cid, date, k, sb[2], { kind: 'k2subj', orig: date, subj: k, items: passSnapItems(its) }); extra += passRowHtml(cid, k, date); }
      if (insBy[k]) { extraIns += passInsExtraHtml(insBy[k], date, today); usedIns[k] = 1; }
      cards += subjCardHtml(sb, its, '+' + won(MONEY.k2) + (wk ? ' · 📱' + hm(MONEY.k2Phone) : ''), (K2_PAGE_HW[date] || {})[k] ? done ? '' : '다 풀고 제출하기를 눌러. 채점해서 80점이 넘으면 통과로 바뀌어.' : '한 것을 찍어 올려. 확인되면 통과로 바뀌어.', extra + extraIns);
      cn++; max += MONEY.k2;
      if (done) { dn++; earned += MONEY.k2; if (wk) ph += MONEY.k2Phone; }
    });
    trials.forEach(function (t, ti) {
      if (redoMoved(t)) return;
      var cid = 'k2:trial:' + date + ':' + (t.id || ti);
      if (pst.out[cid]) { outShown[cid] = 1; cards += passOutHtml(pst.out[cid]); return; }
      var tsubj = t.subj || 'kor';
      var canPass = !t.nopass && t.links && t.links.length;
      if (canPass) registerPass(cid, date, tsubj, t.name || '국어', { kind: 'k2trial', orig: date, trial: t });
      var pbtn = canPass ? passRowHtml(cid, tsubj, date, t.passKo || null) : '';
      cards += trialCardHtml(t, date, today, (t.from ? passFromBadge(t.from, ' 미완료분') : ''), pbtn);
    });
    // 다른 날로 옮긴 체험 카드 안내 (예: 12/20 → 12/22)
    Object.keys(K2_TRIAL).forEach(function (d) {
      (K2_TRIAL[d] || []).forEach(function (t) {
        if (t.from !== date || redoMoved(t)) return;
        cards += '<div class="m passnote"><div class="top"><span class="ic">↪</span><span class="name">' + esc(t.name) + '</span><span class="chip">이동함</span></div>'
          + '<div class="st">' + mdS(d) + ' ' + DOWL[dParse(d).getDay()] + '로 옮겼어</div>'
          + '<button type="button" class="undobtn" data-date="' + d + '">' + mdS(d) + '로 보기 ›</button></div>';
      });
    });
    Object.keys(pst.out).forEach(function (cid) { if (!outShown[cid]) cards += passOutHtml(pst.out[cid]); });
    cards += passInsRestHtml(insBy, usedIns, date, today);
    var h = moneyBox(dayLabel(date, today) + ' 번 용돈' + (wk ? ' · 폰 사용 시간' : ''), earned, max, dn, cn, wk ? '<span class="ph"> · 📱 ' + hm(ph) + '</span>' : '');
    return h + '<div class="grid">' + cards + '</div>';
  }
  function k2RecHtml() {
    var h = '<details class="recs" data-open="rec2"' + (openD.rec2 ? ' open' : '') + '><summary>📋 기록 보기 <small>올린 사진 · 확인 결과</small></summary>';
    if (!stRows) return h + '<div class="rmuted">' + (stErr ? '기록을 못 불러왔어. 새로고침해 줘.' : '불러오는 중…') + '</div></details>';
    var G = {}, keys = [];
    stRows.forEach(function (r) {
      var m = /^(숙제K2-(\d{4})(\d\d)(\d\d)-(\w+)-(\d+))/.exec(r.no); if (!m) return;
      var g = G[m[1]]; if (!g) { g = G[m[1]] = { no: m[1], d: m[2] + '-' + m[3] + '-' + m[4], subj: m[5], k: +m[6], t: '', n: 0 }; keys.push(m[1]); }
      if (!isSelfRow(r.no)) g.n++; if (r.t > g.t) g.t = r.t;
    });
    if (!keys.length) return h + '<div class="rmuted">아직 올린 사진이 없어.</div></details>';
    keys.sort(function (a, b) { return G[a].t > G[b].t ? -1 : G[a].t < G[b].t ? 1 : 0; });
    keys.slice(0, 20).forEach(function (k) {
      var g = G[k], st = genItem(k), lab = (((PLAN[2] || {})[g.d] || {})[g.subj] || [])[g.k - 1];
      if (!g.n && !st.self) return; // 체크했다가 취소만 남은 것
      var t = st.self ? tg('pass', '본인 체크') : st.s === 'pass' ? tg('pass', '통과') : st.s === 'fail' ? tg('fail', '불통과') : tg('wait', '확인 중');
      h += '<div class="rrow">' + t + '<div>' + esc(mdS(g.d)) + ' ' + esc(SUBJ_KO[g.subj] || g.subj) + (lab ? ' · ' + esc(lab) : '') + (g.n ? ' · 사진 ' + g.n + '장' : '') + ' · ' + esc(tShort(g.t)) + (g.n ? ' 제출' : '') + (st.s === 'fail' && st.why ? '<div class="rmuted">' + esc(st.why) + '</div>' : '') + picBtn(hwUp(k).imgs, '사진 보기', '') + '</div></div>';
    });
    return h + '<div class="rmuted">최근 20개만 보여 줘. 시각은 한국 시간.</div></details>';
  }
  function headHtml(date, today, title, lead) {
    var ws = mondayOf(date), dow = dParse(date).getDay();
    var h = '<h1>' + title + '</h1><p class="date">' + md(date) + ' ' + DOWL[dow] + ' · ' + esc(lead) + '</p>';
    h += '<div class="wk"><button class="wkb" data-wk="-7">‹ 지난주</button><span>' + mdS(ws) + ' ~ ' + mdS(addDays(ws, 6)) + (date !== today ? ' · <button class="wkb t" data-date="' + today + '">오늘로</button>' : '') + '</span><button class="wkb" data-wk="7">다음주 ›</button></div>';
    h += '<div class="days d7">';
    for (var i = 0; i < 7; i++) {
      var d = addDays(ws, i), dw = (i + 1) % 7;
      h += '<button class="day' + (d === date ? ' on' : '') + (dw === 0 || dw === 6 ? ' we' : '') + '" data-date="' + d + '">' + DOW[dw] + '<small>' + (d === today ? '오늘' : mdS(d)) + '</small></button>';
    }
    return h + '</div>';
  }

  // 첫째 주말 미션 (전과 같음 + 4개 다 하면 용돈 5천원)
  function k1Weekend(w, day, date, today) {
    var DK = DOWL[dParse(date).getDay()];
    var pst = passState(1, date), insBy = passInsBySubj(pst), usedIns = {}, outShown = {};
    var tasks = (w.math.tasks && w.math.tasks[day]) || [];
    var mathCid = 'k1:subj:' + date + ':math';
    var mathOut = !!(tasks.length && pst.out[mathCid]);
    if (mathOut) outShown[mathCid] = 1;
    loadHw(w); loadMath(w);
    var items = tasks.map(function (t) { return { no: t[0], label: t[1], st: hwItem(w, t[0]) }; });
    var hwDone = 0; items.forEach(function (x) { if (x.st.s === 'pass') hwDone++; });
    var hwAll = tasks.length > 0 && hwDone === tasks.length && !mathOut;
    var isToday = date === today;
    var v = engMerged(w, day), vt = 3, engDone = !!v.done;
    var ms = mathState();
    var mathCounted = w.math.rule !== null && tasks.length > 0 && !mathOut;
    var mathDone = mathCounted && hwAll; // 그날 숙제 항목 모두 통과 = 수학 완료
    var kc = (w.kor && w.kor[day]) || null;
    var kice = !!(kc && (String(kc.url || '').indexOf('kor-kice') === 0 || (kc.links && kc.links.length))); // 새 시험형: 시트 채점 기록 없음
    if (kc && !kice) loadKor(kc);
    var ks = kice ? null : korSheet(kc);
    var kItems = (kc && !kice) ? korItems(kc) : [];
    var kv = kc ? (kice ? { passed: 0, total: 0, done: false } : (readLS(kc.key) || { passed: 0, total: 2, done: false })) : null;
    var kPassMap = {};
    kItems.forEach(function (it) { if (it.res === 'O' && kc) kPassMap[korLabel(it.no, kc.set).type] = 1; });
    var kPassN = Object.keys(kPassMap).length;
    var korDone = false;
    if (kc && !kice) {
      if (kItems.length) { // 시트에 기록이 있으면 시트 기준
        korDone = !!(ks && (ks.done || (ks.total && kPassN >= ks.total)));
        kv = { passed: Math.max((ks && ks.passed) || 0, kPassN), total: (ks && ks.total) || (kv && kv.total) || 2, done: korDone };
      } else {
        korDone = !!(kv && kv.done); // 시트 기록이 아직 없으면 이 기기 기록으로
      }
    }
    var counted = [{ id: 'eng', done: engDone }];
    if (kc) counted.push({ id: 'kor', done: korDone });
    if (mathCounted) counted.push({ id: 'math', done: mathDone });
    var earned = 0, max = 0, doneN = 0;
    counted.forEach(function (c) { max += REWARD[c.id]; if (c.done) { earned += REWARD[c.id]; doneN++; } });
    var hc = (w.his && w.his[day]) || null, hv = hc ? (readLS(hc.key) || {}) : null;
    var hisCid = hc ? ('k1:subj:' + date + ':his') : null;
    var hisOut = !!(hc && pst.out[hisCid]);
    if (hisOut) outShown[hisCid] = 1;
    var hisDone = !!(hc && (hv.done || hisSheet(hc))) && !hisOut;
    if (hc && !hisOut) counted.push({ id: 'his', done: hisDone });
    if (hc && !hisOut) { max += REWARD.his; if (hisDone) { earned += REWARD.his; doneN++; } }
    var kssDone = (korDone ? 1 : 0) + (hisDone ? 1 : 0); // 과학 미션은 아직 준비 중
    var freeN = (engDone ? 1 : 0) + (hwAll ? 1 : 0) + Math.min(2, kssDone);
    var freeOk = freeN >= 4;

    var h = '';
    h += '<div class="earn"><div class="l">' + (isToday ? '오늘' : DK + '에') + ' 번 게임 시간</div>';
    h += '<div class="big">' + hm(earned) + '</div>';
    h += '<div class="bar"><i style="width:' + (max ? Math.round(earned / max * 100) : 0) + '%"></i></div>';
    h += '<div class="s">미션 ' + doneN + '/' + counted.length + ' 완료 · 지금 벌 수 있는 시간 ' + hm(max) + '</div></div>';

    h += '<div class="free' + (freeOk ? ' ok' : '') + '">';
    h += '<div class="ft">' + (freeOk ? '🌙 4개 다 끝! 밤 12시까지 자유시간 + 용돈 ' + won(MONEY.k1Weekend) + '!' : '🌙 4개 끝내면 밤 12시까지 자유시간 + 용돈 ' + won(MONEY.k1Weekend) + '!') + '</div>';
    h += '<div class="fn">' + freeN + ' / 4</div>';
    h += '<div class="fchips"><span class="' + (engDone ? 'on' : '') + '">' + (engDone ? '✓ ' : '') + '영어</span>';
    h += '<span class="' + (hwAll ? 'on' : '') + '">' + (hwAll ? '✓ ' : '') + '수학</span>';
    h += '<span class="' + (kssDone >= 2 ? 'on' : '') + '">국어·과학·역사 중 2개 (' + Math.min(2, kssDone) + '/2)</span></div>';
    h += '<div class="s">' + (kc || hc ? [kc ? '국어' : '', hc ? '역사' : ''].filter(Boolean).join('·') + ' 열렸어. 과학 미션은 곧 열려' : '국어·역사는 일요일부터, 과학 미션은 곧 열려') + '</div>';
    h += '</div>';
    h += '<div class="grid">';
    // 영어 카드
    var dots = ''; for (var i = 0; i < vt; i++) dots += '<i class="' + (i < (v.passed || 0) ? 'on' : '') + '"></i>';
    var vsh = v.sheet, s4note = '';
    if (day === 'sun' && v.passed >= vt && !engDone) s4note = ' · 4단계 남음';
    h += '<div class="m' + (engDone ? ' done' : '') + '">';
    h += '<div class="top"><span class="ic">🔤</span><span class="name">영어 단어</span><span class="chip">' + (engDone ? '✓ +' : '+') + hm(REWARD.eng) + '</span></div>';
    h += '<div class="what">단어 150개 · 50개씩 3세트<br>세트마다 1차 48개 이상, 아니면 재시험 25문제 모두 맞히면 통과</div>';
    h += '<div class="st">' + (engDone ? '✓ 완료!' + (day === 'sun' ? ' (4단계까지 통과)' : '') : ((v.passed || 0) ? (v.passed + '/' + vt + ' 세트 통과' + s4note) : (vsh && vsh.any ? '진행 중' : '시작 전'))) + (vsh && vsh.pending ? ' · 채점 기다리는 시험 ' + vsh.pending + '개' : '') + '</div>';
    h += '<div class="dots">' + dots + '</div>';
    h += '<details class="rec" data-open="eng-' + day + '"' + (openD['eng-' + day] ? ' open' : '') + '><summary>시험 기록 · 답안 보기</summary>' + (vsh ? vocabRoundsHtml(vsh) : '<div class="rmuted">' + (stErr || lesErr ? '기록을 못 불러왔어. 새로고침해 줘.' : '불러오는 중…') + '</div>') + '</details>';
    h += '<a class="go" href="' + w.vocabUrl[day] + '" data-go="1">' + (engDone ? '복습하기 ›' : '하러 가기 ›') + '</a></div>';

    // 수학 카드
    if (mathOut) {
      h += passOutHtml(pst.out[mathCid]);
    } else {
      var mathExtra = '', mathIns = '';
      if (!hwAll && tasks.length) {
        registerPass(mathCid, date, 'math', '수학', { kind: 'k1wkmath', orig: date, subj: 'math', hwSet: w.math.hwSet, hwKey: w.math.hwKey, set: w.math.set, label: w.math.label, hwTitle: w.math.hwTitle, items: tasks.map(function (t) { return { no: t[0], label: t[1] }; }) });
        mathExtra += passRowHtml(mathCid, 'math', date);
      }
      if (insBy.math) { mathIns += passInsExtraHtml(insBy.math, date, today); usedIns.math = 1; }
      mathExtra += mathIns;
      h += '<div class="m' + (hwAll ? ' done' : '') + '">';
      h += '<div class="top"><span class="ic">📐</span><span class="name">수학</span><span class="chip">' + (mathDone ? '✓ +' : '+') + hm(REWARD.math) + '</span></div>';
      h += '<div class="what">' + esc(w.math.hwTitle) + '</div>';
      if (tasks.length) {
        h += '<div class="st">' + (hwAll ? '✓ ' + (isToday ? '오늘' : DK) + ' 수학 숙제 통과!' : (isToday ? '오늘' : DK) + ' 숙제 통과 ' + hwDone + '/' + tasks.length) + '</div>';
        h += '<div class="hw">';
        items.forEach(function (x) { h += itemHtml(x, x.st, 'data-up="' + esc(x.no) + '"', !!(hwP || hwErr)); });
        h += '</div>';
        h += '<div class="note">푼 쪽을 모두 찍어 올려. 문제를 다 풀고 채점 표시(동그라미·별표)가 보여야 통과야. 틀린 문제나 별표는 있어도 괜찮아. 그날 숙제가 모두 통과되면 게임 1시간.</div>';
        if (hwErr) h += '<div class="note">확인 결과를 못 불러왔어. 새로고침해 줘.</div>';
      }
      h += '<a class="clinic" href="answer.html?set=' + encodeURIComponent(w.math.set) + '" data-go="1">' + esc(w.math.label) + ' · ' + esc(ms.text) + ' ›</a>';
      if (w.math.monSet) h += '<a class="clinic" href="answer.html?set=' + encodeURIComponent(w.math.monSet) + '" data-go="1">✏️ ' + esc(w.math.monLabel) + ' · 월요일 과제 · 다시 풀기 + 쌍둥이 ›</a>';
      h += mathExtra + '</div>';
    }

    // 국어 카드 (새 시험형 kor-kice.html): 시트 채점 기록 없음 — 기기에 저장·PNG 내보내기
    if (kc && kice) {
      h += '<div class="m">';
      h += '<div class="top"><span class="ic">📖</span><span class="name">국어 독해</span><span class="chip">+' + hm(REWARD.kor) + '</span></div>';
      h += '<div class="what">' + esc(kc.what) + '</div>';
      h += '<div class="st">' + esc(kc.status || '새 시험형') + '</div>';
      if (kc.links && kc.links.length) {
        h += linkListHtml(kc.links);
      } else {
        h += '<a class="btn-go" href="' + esc(kc.url) + '" data-go="1">하러 가기 ›</a>';
      }
      Object.keys(K1_KOR_MAKEUP).forEach(function (d) {
        if (K1_KOR_MAKEUP[d].from !== date) return;
        h += '<div class="makeupbox"><div class="passbadgerow"><span class="passbadge">↪ ' + mdS(d) + '(' + DOW[dParse(d).getDay()] + ') 국어 날로 옮겼어</span></div>'
          + '<button type="button" class="undobtn" data-date="' + d + '">' + mdS(d) + '로 보기 ›</button></div>';
      });
      h += '</div>';
    } else if (kc) {
      var kd = ''; for (var j = 0; j < (kv.total || 2); j++) kd += '<i class="' + (j < (kv.passed || 0) ? 'on' : '') + '"></i>';
      var latest = kItems[0] || null, stTxt = '', stCls = '';
      if (latest) {
        var lb0 = korLabel(latest.no, kc.set);
        var okN = latest.rec && latest.rec.kor ? ' · 객관식 ' + latest.rec.kor.ok + '/' + latest.rec.kor.n : '';
        if (latest.res === 'O') { stTxt = '최근 채점: ' + lb0.lab + ' · 통과 O' + okN + (korDone ? ' · ✓ 완료!' : ''); stCls = ' okk'; }
        else if (latest.res === 'X') { stTxt = '최근 채점: ' + lb0.lab + ' · 불통과 X' + okN + ' · 다시 풀기 필요'; stCls = ' bad'; }
        else if (korErr) { stTxt = '채점 상황을 못 불러왔어. 새로고침해 줘.'; stCls = ' bad'; }
        else if (korLoading || !korP) { stTxt = '최근 제출: ' + lb0.lab + okN + ' · 채점 결과 불러오는 중…'; stCls = ' waitk'; }
        else { stTxt = '최근 제출: ' + lb0.lab + okN + ' · 채점 전'; stCls = ' waitk'; }
      } else if (korErr || (stErr && !stRows) || (lesErr && !lesson)) {
        stTxt = '채점 기록을 못 불러왔어. 새로고침해 줘.';
      } else if (korLoading || !korP || !stRows) {
        stTxt = '채점 기록 불러오는 중…';
      } else {
        stTxt = korDone ? '✓ 완료!' : ((kv.passed || 0) ? (kv.passed + '/' + (kv.total || 2) + ' 지문 통과') : '시작 전');
      }
      h += '<div class="m' + (korDone ? ' done' : '') + '">';
      h += '<div class="top"><span class="ic">📖</span><span class="name">국어 독해</span><span class="chip">' + (korDone ? '✓ +' : '+') + hm(REWARD.kor) + '</span></div>';
      h += '<div class="what">' + esc(kc.what) + '<br>지문마다 틀린 문제 1개까지 통과, 아니면 새 지문으로 재시험</div>';
      h += '<div class="st' + stCls + '">' + esc(stTxt) + '</div>';
      h += '<div class="dots">' + kd + '</div>';
      if (kItems.length) {
        h += '<details class="rec kor-rec" data-open="kor-' + day + '"' + (openD['kor-' + day] ? ' open' : '') + '><summary>채점 결과·코멘트 보기 (' + kItems.length + '건)</summary>';
        kItems.forEach(function (it) { h += korItemHtml(kc, it); });
        h += '</details>';
      }
      h += '<a class="btn-go" href="kor.html?set=' + encodeURIComponent(kc.set) + '" data-go="1">' + (korDone ? '📋 채점 결과 보기 ›' : (latest && latest.res === 'X' ? '재시험 하러 가기 ›' : '하러 가기 ›')) + '</a>';
      h += '</div>';
    } else {
      h += '<div class="m wait"><div class="top"><span class="ic">📖</span><span class="name">국어 독해</span><span class="chip">+' + hm(30) + '</span></div>';
      h += '<div class="what">기출 지문 읽고 문제 풀기 + 요지 쓰기</div><div class="st">' + (day === 'sat' ? '일요일부터 열려' : '곧 열려') + '</div></div>';
    }
    if (hc) {
      if (hisOut) {
        h += passOutHtml(pst.out[hisCid]);
      } else {
        var hisExtra = '', hisBadge = '';
        if (!hisDone) { registerPass(hisCid, date, 'his', '역사', hisSnapOf(hc, date)); hisExtra += passRowHtml(hisCid, 'his', date); }
        if (insBy.his) { insBy.his.forEach(function (p) { hisBadge += passFromBadge(p.from); }); hisExtra += passInsExtraHtml(insBy.his, date, today); usedIns.his = 1; }
        h += hisCardHtml(hc, { chip: '+' + hm(REWARD.his), badge: hisBadge, passHtml: hisExtra });
      }
    }
    [['🔬', '과학'], ['🏛️', '역사']].filter(function (x) { return !(hc && x[1] === '역사'); }).forEach(function (x) {
      h += '<div class="m wait"><div class="top"><span class="ic">' + x[0] + '</span><span class="name">' + x[1] + '</span><span class="chip">+' + hm(30) + '</span></div>';
      h += '<div class="what">미션 준비 중</div><div class="st">곧 열려</div></div>';
    });
    Object.keys(pst.out).forEach(function (cid) { if (!outShown[cid]) h += passOutHtml(pst.out[cid]); });
    h += passInsRestHtml(insBy, usedIns, date, today);
    h += '</div>';
    return h;
  }

  // ===== 📸 종이 풀이 통합 제출 (언제든 · 여러 장 · 기존 doPost submitAnswers 그대로) =====
  // 기존 Apps Script doPost 는 { lesson, note, answers:[{no, data}] } 를 그대로 받아
  // 제출 시트에 [시각, 차시(설정 B2), no, Drive 링크, note] 행을 남긴다 → Apps Script 재배포 불필요.
  // · data 는 'data:image/png;base64,' 로 시작하고 4,000,000자 미만이어야 한다(photoData 가 3,800,000자 미만으로 줄임).
  // · 한 쪽씩 차례로 POST 해서 ‘1/3쪽 올리는 중…’ 진행 표시와 부분 실패 재시도를 쉽게 한다.
  // · no = 종이-{과목}-{YYYYMMDD}-{HHMMSS}-p{n} / note = ‘종이 풀이 · 메시|아똥이 · 과목 · 메모 · n/총쪽’
  var PAPER_KEY = 'sp-paper-submit-v1';           // 최근 목록 (localStorage + spSync 허용 목록)
  var PAPER_SUBJS = ['수학', '영어', '국어', '역사', '사회', '기타'];
  var PAPER_MAX = 12;                              // 한 번에 12장까지 (기존 사진 인증과 같은 한도)
  var PAPER_KEEP = 30;                             // 최근 목록 보관 개수
  var paper = { open: false, subj: '수학', memo: '', items: [], busy: false, done: null, msg: '', msgKind: '', prog: '', seq: '', ts: '', id: 0, pump: false };
  var paperEl = null;
  var cssPaper = document.createElement('style');
  cssPaper.textContent = [
    /* 대시보드 상단 카드 */
    '.ppcard{margin:0 0 16px;background:linear-gradient(135deg,#fff8e8 0%,#eef4ff 100%);border:3px solid #f0b429;border-radius:20px;padding:16px 18px;box-shadow:0 2px 10px rgba(20,30,60,.07)}',
    '.ppc-top{display:flex;align-items:center;gap:12px}',
    '.ppc-ic{font-size:34px;line-height:1;flex:none}',
    '.ppc-tt{min-width:0}',
    '.ppc-t{font-size:22px;font-weight:800;color:#1d2430;line-height:1.25}',
    '.ppc-s{font-size:14.5px;color:#5a6577;line-height:1.45;margin-top:3px}',
    '.ppc-btn{display:block;width:100%;margin-top:12px;padding:15px 16px;border:0;border-radius:16px;background:#f08c00;color:#fff;font:800 20px -apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;cursor:pointer;box-shadow:0 3px 0 #c97300}',
    '.ppc-btn:active{transform:translateY(1px);box-shadow:0 1px 0 #c97300}',
    '.ppc-rec{margin-top:12px;border-top:1px dashed #e3c98a;padding-top:10px}',
    '.ppc-rh{font-size:13.5px;font-weight:800;color:#8a5a00;margin-bottom:4px}',
    '.ppc-row{display:flex;align-items:center;gap:8px;font-size:14.5px;line-height:1.5;margin:3px 0;min-width:0}',
    '.ppc-sub{flex:none;font-weight:800;background:#fff;border:1.5px solid #f0b429;color:#8a5a00;border-radius:8px;padding:1px 8px;font-size:13px}',
    '.ppc-meta{flex:1;min-width:0;color:#3a4456;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
    '.ppc-time{flex:none;font-size:12.5px;color:#5a6577}',
    '.ppc-none{font-size:14px;color:#5a6577}',
    /* 모달 */
    'body.ppnoscroll{overflow:hidden}',
    '.ppov{display:none;position:fixed;inset:0;background:rgba(10,15,25,.62);z-index:130;overflow:auto;-webkit-overflow-scrolling:touch;padding:calc(12px + env(safe-area-inset-top)) 10px calc(24px + env(safe-area-inset-bottom))}',
    '.ppbox{max-width:680px;margin:0 auto;background:#fff;border-radius:20px;overflow:hidden;box-shadow:0 10px 40px rgba(0,0,0,.3)}',
    '.pphead{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:14px 18px;background:#1d2430;color:#fff}',
    '.ppt{font-size:20px;font-weight:800}',
    '.ppx{flex:none;border:0;border-radius:12px;background:#fff;color:#1d2430;font:700 15px -apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;padding:9px 13px;cursor:pointer}',
    '.ppbody{padding:4px 18px 16px}',
    '.pplab{font-size:15px;font-weight:800;color:#1d2430;margin:14px 0 6px}',
    '.pplab small{font-weight:600;color:#5a6577;font-size:13px}',
    '.ppchips{display:flex;flex-wrap:wrap;gap:8px}',
    '.ppchip{border:2px solid #d5dbe6;background:#fff;color:#3a4456;border-radius:999px;padding:9px 16px;font:700 17px -apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;cursor:pointer;min-height:44px}',
    '.ppchip.on{border-color:#f08c00;background:#fff3d6;color:#8a5a00}',
    '.ppchip:disabled{opacity:.6}',
    '.ppinp{display:block;width:100%;box-sizing:border-box;border:2px solid #d5dbe6;border-radius:12px;padding:12px 13px;font:16px -apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;color:#1d2430}',
    '.ppinp:focus{outline:none;border-color:#3b6fd8}',
    '.ppadd{display:flex;gap:10px;flex-wrap:wrap}',
    '.ppab{flex:1 1 44%;border:2px solid #3b6fd8;background:#eef3fd;color:#1f4fa8;border-radius:14px;padding:13px 10px;font:800 17px -apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;cursor:pointer;min-height:50px}',
    '.ppab:active{background:#dfe9fb}',
    '.ppgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:10px;margin-top:12px}',
    '.ppgrid:empty{display:none}',
    '.ppit{position:relative;background:#f4f6fa;border:2px solid #dfe4ee;border-radius:12px;overflow:hidden;aspect-ratio:3/4}',
    '.ppit img{display:block;width:100%;height:100%;object-fit:cover}',
    '.ppit-t{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;width:100%;height:100%;font-size:13px;color:#5a6577;text-align:center;padding:6px;box-sizing:border-box}',
    '.ppit-t.err{color:#b42318}',
    '.ppit-n{position:absolute;left:6px;bottom:6px;background:rgba(29,36,48,.78);color:#fff;font-size:12px;font-weight:700;border-radius:7px;padding:2px 7px}',
    '.ppit.ok .ppit-n{background:rgba(27,110,42,.88)}',
    '.ppit-x{position:absolute;right:6px;top:6px;width:32px;height:32px;border-radius:50%;border:0;background:rgba(29,36,48,.82);color:#fff;font-size:20px;line-height:1;font-weight:700;cursor:pointer}',
    '.ppit-x:disabled{opacity:.4}',
    '.ppsp{width:22px;height:22px;border:3px solid #cfd6e3;border-top-color:#3b6fd8;border-radius:50%;animation:ppspin .8s linear infinite;display:inline-block}',
    '@keyframes ppspin{to{transform:rotate(360deg)}}',
    '.ppmsg{font-size:15px;font-weight:700;line-height:1.45;margin-top:12px;white-space:pre-wrap}',
    '.ppmsg.err{color:#b42318}',
    '.ppmsg.warn{color:#8a5a00}',
    '.ppmsg.ok{color:#1b6e2a}',
    '.ppdone{font-size:19px;font-weight:800;color:#1b6e2a;background:#eaf7ee;border:2px solid #9fd3ae;border-radius:14px;padding:12px 14px}',
    '.ppdone small{display:block;font-size:13.5px;font-weight:600;color:#3f7a52;margin-top:4px}',
    '.ppgo{display:block;width:100%;margin-top:12px;border:0;border-radius:16px;background:#2e9d53;color:#fff;padding:16px;font:800 20px -apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;cursor:pointer}',
    '.ppgo:disabled{opacity:.65}',
    '.ppfoot{font-size:12.5px;color:#5a6577;line-height:1.45;margin-top:8px}',
    '@media(max-width:480px){.ppab{font-size:15.5px;padding:12px 4px;white-space:nowrap;letter-spacing:-.3px}.ppbody{padding:4px 14px 14px}.pphead{padding:12px 14px}.ppt{font-size:18px}}'
  ].join('\n');
  document.head.appendChild(cssPaper);

  function paperRead() {
    var a = readLS(PAPER_KEY);
    return (a && a.length) ? a : [];
  }
  function paperWrite(arr) {
    try { localStorage.setItem(PAPER_KEY, JSON.stringify(arr)); } catch (e) {}
  }
  function paperRecent() {
    return paperRead().filter(function (e) { return e && e.kid === KID; }).sort(function (a, b) { return String(b.ts) > String(a.ts) ? 1 : String(b.ts) < String(a.ts) ? -1 : 0; });
  }
  function paperTime(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    return mdS(ymd(d)) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  }
  function paperEntrySave(entry) {
    var arr = paperRead().filter(function (e) { return e && e.id !== entry.id; });
    arr.push(entry);
    arr.sort(function (a, b) { return String(a.ts) > String(b.ts) ? -1 : String(a.ts) < String(b.ts) ? 1 : 0; });
    paperWrite(arr.slice(0, PAPER_KEEP));
  }
  function paperCardHtml() {
    var h = '<div class="ppcard" id="paperCard">';
    h += '<div class="ppc-top"><span class="ppc-ic">📸</span><div class="ppc-tt"><div class="ppc-t">종이 풀이 통합 제출</div><div class="ppc-s">종이에 푼 수학·영어·국어·역사·사회 문제를 사진으로 찍어 한 번에 올려요 · 언제든 제출 가능</div></div></div>';
    h += '<button type="button" class="ppc-btn" data-paper-open="1">📸 종이 풀이 제출하기</button>';
    var list = paperRecent().slice(0, 3);
    h += '<div class="ppc-rec">';
    if (list.length) {
      h += '<div class="ppc-rh">최근 종이 제출</div>';
      list.forEach(function (e) {
        var meta = [e.n + '쪽' + (e.partial ? ' (일부 올림)' : '')];
        if (e.memo) meta.push(e.memo);
        h += '<div class="ppc-row"><span class="ppc-sub">' + esc(e.subj) + '</span><span class="ppc-meta">' + esc(meta.join(' · ')) + '</span><span class="ppc-time">' + esc(paperTime(e.ts)) + '</span></div>';
      });
    } else {
      h += '<div class="ppc-none">아직 올린 종이 풀이가 없어. 사진을 찍어 올려 봐!</div>';
    }
    return h + '</div></div>';
  }
  function paperBuildModal() {
    if (paperEl) return;
    paperEl = document.createElement('div');
    paperEl.className = 'ppov';
    paperEl.id = 'paperModal';
    paperEl.innerHTML =
      '<div class="ppbox" role="dialog" aria-modal="true" aria-label="종이 풀이 통합 제출">' +
        '<div class="pphead"><div class="ppt">📸 종이 풀이 통합 제출</div><button type="button" class="ppx" data-paper-close="1" aria-label="닫기">닫기 ✕</button></div>' +
        '<div class="ppbody">' +
          '<div class="pplab">과목</div><div class="ppchips" id="ppChips"></div>' +
          '<div class="pplab">메모 <small>(선택)</small></div>' +
          '<input type="text" class="ppinp" id="ppMemo" maxlength="80" autocomplete="off" placeholder="예) 개념원리 p.91 · RPM p.41 · 단어 재시험">' +
          '<div class="pplab">사진 <small>(여러 장 OK · 최대 12장)</small></div>' +
          '<div class="ppadd">' +
            '<button type="button" class="ppab" data-paper-cam="1">📷 사진 찍기</button>' +
            '<button type="button" class="ppab" data-paper-alb="1">🖼️ 앨범에서 고르기</button>' +
            '<input type="file" id="ppCam" accept="image/*" capture="environment" style="display:none">' +
            '<input type="file" id="ppAlb" accept="image/*" multiple style="display:none">' +
          '</div>' +
          '<div class="ppgrid" id="ppPrev"></div>' +
          '<div class="ppmsg" id="ppMsg"></div>' +
          '<button type="button" class="ppgo" id="ppGo" data-paper-go="1">제출하기</button>' +
          '<div class="ppfoot">사진은 올릴 때 자동으로 줄여서(긴 변 1600px 이내 PNG) 시트 ‘제출’ 탭과 드라이브에 저장돼.</div>' +
        '</div>' +
      '</div>';
    document.body.appendChild(paperEl);
    var q = function (s) { return paperEl.querySelector(s); };
    q('#ppMemo').addEventListener('input', function (e) { paper.memo = e.target.value; });
    q('#ppChips').addEventListener('click', function (e) {
      var b = e.target && e.target.closest ? e.target.closest('[data-paper-subj]') : null;
      if (!b || paper.busy) return;
      paper.subj = b.getAttribute('data-paper-subj');
      paper.done = null; paper.msg = ''; paper.msgKind = '';
      paperRenderModal();
    });
    q('#ppPrev').addEventListener('click', function (e) {
      var b = e.target && e.target.closest ? e.target.closest('[data-paper-del]') : null;
      if (!b || paper.busy) return;
      var id = +b.getAttribute('data-paper-del');
      paper.items = paper.items.filter(function (it) { return it.id !== id; });
      paperResetSeq();
      paper.done = null; paper.msg = ''; paper.msgKind = '';
      paperRenderModal();
    });
    paperEl.addEventListener('click', function (e) { if (e.target === paperEl) paperClose(); });
    q('[data-paper-close]').addEventListener('click', paperClose);
    q('[data-paper-cam]').addEventListener('click', function () { if (!paper.busy) q('#ppCam').click(); });
    q('[data-paper-alb]').addEventListener('click', function () { if (!paper.busy) q('#ppAlb').click(); });
    q('#ppCam').addEventListener('change', function (e) { var fs = Array.prototype.slice.call(e.target.files || []); e.target.value = ''; paperAddFiles(fs); });
    q('#ppAlb').addEventListener('change', function (e) { var fs = Array.prototype.slice.call(e.target.files || []); e.target.value = ''; paperAddFiles(fs); });
    q('#ppGo').addEventListener('click', function () { paperSubmit(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && paper.open) paperClose(); });
  }
  function paperResetSeq() {
    paper.seq = ''; paper.ts = '';
    paper.items.forEach(function (it) { it.sent = false; it.no = ''; });
  }
  function paperOpen() {
    paperBuildModal();
    paper.open = true;
    paperEl.style.display = 'block';
    try { document.body.classList.add('ppnoscroll'); } catch (e) {}
    paperRenderModal();
  }
  function paperClose() {
    paper.open = false;
    if (paperEl) paperEl.style.display = 'none';
    try { document.body.classList.remove('ppnoscroll'); } catch (e) {}
  }
  function paperRenderModal() {
    if (!paperEl) return;
    var q = function (s) { return paperEl.querySelector(s); };
    q('#ppChips').innerHTML = PAPER_SUBJS.map(function (s) {
      var on = s === paper.subj;
      return '<button type="button" class="ppchip' + (on ? ' on' : '') + '" data-paper-subj="' + esc(s) + '"' + (paper.busy ? ' disabled' : '') + ' aria-pressed="' + (on ? 'true' : 'false') + '">' + (on ? '✓ ' : '') + esc(s) + '</button>';
    }).join('');
    var mi = q('#ppMemo');
    if (document.activeElement !== mi && mi.value !== paper.memo) mi.value = paper.memo;
    mi.disabled = !!paper.busy;
    var pv = '';
    paper.items.forEach(function (it, i) {
      pv += '<div class="ppit ' + it.state + '">';
      if (it.state === 'ok' && it.data) pv += '<img src="' + it.data + '" alt="' + (i + 1) + '번째 사진">';
      else if (it.state === 'err') pv += '<span class="ppit-t err">⚠️<br>' + esc(it.err || '사진을 읽지 못했어') + '</span>';
      else pv += '<span class="ppit-t"><span class="ppsp"></span>사진 준비 중…</span>';
      pv += '<span class="ppit-n">' + (it.sent ? '✅ 올림' : (i + 1) + '쪽') + '</span>';
      pv += '<button type="button" class="ppit-x" data-paper-del="' + it.id + '" aria-label="' + (i + 1) + '번째 사진 빼기"' + (paper.busy ? ' disabled' : '') + '>×</button>';
      pv += '</div>';
    });
    q('#ppPrev').innerHTML = pv;
    var msg = q('#ppMsg');
    if (paper.done) {
      msg.className = 'ppmsg ok';
      msg.innerHTML = '<div class="ppdone">✅ 제출 완료! ' + esc(paper.done.subj) + ' ' + paper.done.n + '쪽' + (paper.done.memo ? ' · ' + esc(paper.done.memo) : '') + '<small>시트 ‘제출’ 탭과 드라이브에 올라갔어. ' + esc(paperTime(paper.done.ts)) + '</small></div>';
    } else {
      msg.className = 'ppmsg' + (paper.msgKind ? ' ' + paper.msgKind : '');
      msg.textContent = paper.msg || '';
    }
    var go = q('#ppGo');
    go.disabled = !!paper.busy;
    go.textContent = paper.busy ? (paper.prog || '올리는 중…') : (paper.done ? '확인' : ((paper.msgKind === 'err' && paper.seq) ? '↻ 다시 시도' : '제출하기'));
  }
  function paperAddFiles(fs) {
    if (paper.busy) return;
    fs = (fs || []).filter(function (f) { return f && (/^image\//.test(f.type || '') || /\.(jpe?g|png|heic|heif|webp|gif|bmp)$/i.test(f.name || '')); });
    if (!fs.length) { paper.msg = '사진 파일만 고를 수 있어.'; paper.msgKind = 'err'; paperRenderModal(); return; }
    var room = PAPER_MAX - paper.items.length;
    if (room <= 0) { paper.msg = '한 번에 ' + PAPER_MAX + '장까지 올릴 수 있어. 사진을 빼고 다시 골라 줘.'; paper.msgKind = 'err'; paperRenderModal(); return; }
    var skipped = fs.length > room;
    fs.slice(0, room).forEach(function (f) { paper.items.push({ id: ++paper.id, file: f, data: '', state: 'wait', err: '', no: '', sent: false }); });
    paperResetSeq();
    paper.done = null;
    paper.msg = skipped ? ('한 번에 ' + PAPER_MAX + '장까지만 넣을 수 있어. ' + room + '장만 넣었어!') : '';
    paper.msgKind = skipped ? 'warn' : '';
    paperRenderModal();
    paperPump();
  }
  function paperPump() {
    if (paper.pump) return;
    var it = null;
    for (var i = 0; i < paper.items.length; i++) { if (paper.items[i].state === 'wait') { it = paper.items[i]; break; } }
    if (!it) { paperRenderModal(); return; }
    paper.pump = true; it.state = 'comp'; paperRenderModal();
    photoData(it.file).then(function (d) {
      it.data = d; it.state = 'ok'; it.file = null;
    }, function (e) {
      it.state = 'err'; it.err = (e && e.message) ? e.message : '사진을 읽지 못했어';
    }).then(function () {
      paper.pump = false;
      paperRenderModal();
      if (paper.items.some(function (x) { return x.state === 'wait'; })) paperPump();
    });
  }
  function paperSubmit() {
    if (paper.busy) return;
    if (paper.done) { paperClose(); return; }
    if (paper.items.some(function (it) { return it.state === 'wait' || it.state === 'comp'; })) {
      paper.msg = '사진을 준비하고 있어. 조금만 기다려 줘…'; paper.msgKind = 'warn'; paperRenderModal(); return;
    }
    var ready = paper.items.filter(function (it) { return it.state === 'ok' && it.data; });
    if (!ready.length) {
      paper.msg = paper.items.length ? '사진을 읽지 못했어. 다른 사진으로 다시 골라 줘.' : '사진을 먼저 추가해 줘. (📷 사진 찍기 또는 🖼️ 앨범에서 고르기)';
      paper.msgKind = 'err'; paperRenderModal(); return;
    }
    var now = new Date();
    if (!paper.seq) {
      var ymd8 = '' + now.getFullYear() + pad(now.getMonth() + 1) + pad(now.getDate());
      var hms = pad(now.getHours()) + pad(now.getMinutes()) + pad(now.getSeconds());
      paper.seq = ymd8 + '-' + hms;
      paper.ts = now.toISOString();
      ready.forEach(function (it, i) { it.no = '종이-' + (KID === 2 ? '아똥이' : '') + paper.subj + '-' + paper.seq + '-p' + (i + 1); });
    }
    var total = ready.length;
    var memo = String(paper.memo || '').trim().slice(0, 80);
    var kidName = KID === 2 ? '아똥이' : '메시';
    var subj = paper.subj, seq = paper.seq, ts = paper.ts;
    paper.busy = true; paper.msg = ''; paper.msgKind = ''; paper.done = null;
    var i = 0;
    var next = function () {
      while (i < total && ready[i].sent) i++;
      if (i >= total) { paperFinish(true, total, memo, ''); return; }
      var it = ready[i];
      paper.prog = (i + 1) + '/' + total + '쪽 올리는 중…';
      paperRenderModal();
      var note = '종이 풀이 · ' + kidName + ' · ' + subj + (memo ? ' · ' + memo : '') + ' · ' + (i + 1) + '/' + total + '쪽';
      fetch(API, { method: 'POST', credentials: 'omit', redirect: 'follow',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ lesson: '종이풀이', note: note, answers: [{ no: it.no, data: it.data }] }) })
        .then(function (r) { return r.json(); })
        .then(function (res) {
          if (!res || !res.ok) throw new Error((res && res.error) ? res.error : '알 수 없는 오류');
          if (res.n !== 1) throw new Error('저장하지 못했어');
          it.sent = true; i++;
          next();
        })
        .catch(function (err) { paperFinish(false, i, memo, (err && err.message) ? err.message : String(err)); });
    };
    next();
  }
  function paperFinish(ok, sentN, memo, errText) {
    var sentList = paper.items.filter(function (it) { return it.sent; });
    var total = paper.items.filter(function (it) { return it.state === 'ok' && it.data; }).length;
    if (ok) {
      var subj = paper.subj;
      paperEntrySave({ id: paper.seq, ts: paper.ts || new Date().toISOString(), kid: KID, subj: subj, memo: memo, n: total, nos: sentList.map(function (it) { return it.no; }) });
      paper.busy = false; paper.prog = '';
      paper.done = { n: total, subj: subj, memo: memo, ts: paper.ts || new Date().toISOString() };
      paper.items = []; paper.memo = ''; paper.seq = ''; paper.ts = '';
      paper.msg = ''; paper.msgKind = '';
      paperRenderModal(); render();
      return;
    }
    paper.busy = false; paper.prog = '';
    if (sentN > 0) {
      paperEntrySave({ id: paper.seq, ts: paper.ts || new Date().toISOString(), kid: KID, subj: paper.subj, memo: memo, n: sentN, partial: true, nos: sentList.map(function (it) { return it.no; }) });
      paper.msg = sentN + '/' + total + '쪽까지 올라갔어. ' + (errText || '잠시 문제가 있었어') + ' — 「↻ 다시 시도」를 누르면 남은 쪽만 올려.';
    } else {
      paper.msg = '보내지 못했어. ' + (errText || '') + ' — 잠시 뒤 「↻ 다시 시도」를 눌러 줘.';
    }
    paper.msgKind = 'err';
    paperRenderModal(); render();
  }

  function pickFiles(cb) {
    var f = document.createElement('input'); f.type = 'file'; f.accept = 'image/*'; f.multiple = true;
    f.style.display = 'none'; document.body.appendChild(f);
    f.onchange = function () { var fs = Array.prototype.slice.call(f.files || []); f.remove(); cb(fs); };
    f.click();
  }

  function render() {
    var today = ymd(new Date()), date = pickedDate || today, dow = dParse(date).getDay(), wkend = dow === 0 || dow === 6;
    loadStatus(); loadLesson();
    var f = wOf(date); curW = f ? f.w : null;
    PASS_REG = {};
    var title = KID === 2 ? '🌱 ' + learner + ' 공부 미션' : (wkend ? '🎮 ' + learner + ' 주말 미션' : '📚 ' + learner + ' 평일 미션');
    var lead = date < today ? '지난 기록' : (date > today ? '미리 보기' : (wkend && KID === 1 ? '학원 숙제 끝나고 하나씩 깨 보자' : '오늘 할 일 하나씩 끝내 보자'));
    var h = headHtml(date, today, title, lead);
    h += paperCardHtml();   // 📸 종이 풀이 통합 제출 — 날짜·과제 잠금과 무관하게 언제든
    if (KID === 2) h += k2Day(date, today) + photoCardHtml() + k2RecHtml();
    else {
      if (wkend) h += (f && f.key !== 'mon') ? k1Weekend(f.w, f.key, date, today) : (date >= K1_FLOW_FROM ? k1WeekendFlow(date, today) : k1WeekendEmpty(date));
      else h += k1Weekday(date, today);
      h += photoCardHtml() + recordsHtml();
    }

    root.innerHTML = h;
    root.querySelectorAll('[data-date]').forEach(function (b) { b.onclick = function () { pickedDate = b.getAttribute('data-date'); render(); window.scrollTo(0, 0); }; });
    root.querySelectorAll('[data-wk]').forEach(function (b) { b.onclick = function () { pickedDate = addDays(date, +b.getAttribute('data-wk')); render(); }; });
    root.querySelectorAll('[data-up]').forEach(function (b) {
      b.onclick = function () {
        if (sending) return;
        var no = b.getAttribute('data-up'), hwset = b.getAttribute('data-hwset');
        var w = curW || (hwset ? { math: { hwSet: hwset, hwKey: b.getAttribute('data-hwkey') || '' } } : null);
        if (!w) return;
        pickFiles(function (fs) { sendPhotos(w, no, fs); });
      };
    });
    root.querySelectorAll('[data-self-on]').forEach(function (b) { b.onclick = function () { selfTap(b.getAttribute('data-self-on'), true); }; });
    root.querySelectorAll('[data-self-off]').forEach(function (b) { b.onclick = function () { selfTap(b.getAttribute('data-self-off'), false); }; });
    root.querySelectorAll('[data-upg]').forEach(function (b) {
      b.onclick = function () { if (sending) return; var no = b.getAttribute('data-upg'), ls = b.getAttribute('data-lesson'); pickFiles(function (fs) { sendGen(no, ls, fs); }); };
    });
    root.querySelectorAll('details[data-gr]').forEach(function (dt) { dt.addEventListener('toggle', function () { grOpen[dt.getAttribute('data-gr')] = dt.open; }); });
    root.querySelectorAll('details[data-open]').forEach(function (dt) { dt.addEventListener('toggle', function () { openD[dt.getAttribute('data-open')] = dt.open; try { localStorage.setItem('home-open', JSON.stringify(openD)); } catch (e) {} if (dt.open && dt.getAttribute('data-open') === 'rec') loadRec(); }); });
    root.querySelectorAll('button.pic').forEach(function (b) { b.onclick = function (e) { e.preventDefault(); showPics(b.getAttribute('data-r'), b.getAttribute('data-cap')); }; });
    root.querySelectorAll('[data-pimg]').forEach(function (b) { b.onclick = function (e) { e.preventDefault(); showPics(b.getAttribute('data-pimg'), b.getAttribute('data-pcap'), b.getAttribute('data-pbase')); }; });
    root.querySelectorAll('[data-go]').forEach(function (a) { a.addEventListener('click', function () { try { sessionStorage.setItem(FLAG, '1'); } catch (e) {} }); });
    root.querySelectorAll('[data-paper-open]').forEach(function (b) { b.onclick = function () { paperOpen(); }; });
    root.querySelectorAll('[data-pass]').forEach(function (b) {
      b.onclick = function (e) {
        e.preventDefault(); e.stopPropagation();
        var reg = PASS_REG[b.getAttribute('data-pass')], to = b.getAttribute('data-pass-to');
        if (!reg || !to) return;
        passAdd(reg, to); render();
      };
    });
    root.querySelectorAll('[data-undo]').forEach(function (b) {
      b.onclick = function (e) {
        e.preventDefault(); e.stopPropagation();
        passUndo(KID, b.getAttribute('data-undo'), b.getAttribute('data-undo-from')); render();
      };
    });
    startPhotoLoads();
    packGrids();
  }

  // 두 칸 배치에서 짧은 카드 아래 빈 공간이 생기지 않게, 아래 카드를 더 짧은 쪽 칸으로 올려 채움
  function packGrids() {
    if (window.innerWidth < 640) return;
    root.querySelectorAll('.grid').forEach(function (g) {
      var cards = [].slice.call(g.children);
      if (cards.length < 3) return;
      var a = document.createElement('div'), b = document.createElement('div');
      a.style.cssText = b.style.cssText = 'flex:1;min-width:0;display:flex;flex-direction:column;gap:14px';
      g.style.display = 'flex'; g.style.gap = '14px'; g.style.alignItems = 'flex-start';
      g.appendChild(a); g.appendChild(b);
      cards.forEach(function (c) { (a.offsetHeight <= b.offsetHeight ? a : b).appendChild(c); });
    });
  }

  function refresh() { if (sending) return; mathP = null; mathErr = null; hwP = null; hwErr = null; korP = null; korErr = null; korFor = ''; loadStatus(true); loadLesson(true); if (recP) loadRec(true); render(); selfPump(); }
  window.addEventListener('pageshow', function (e) { if (e.persisted) refresh(); });
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') refresh(); });
  // 실시간 동기화처럼: 화면이 보이고, 사진을 보내는 중이거나 사진 크게 보기 창이 열려 있지 않을 때만 20초마다 조용히 확인
  function autoPhotoTick() {
    if (document.visibilityState !== 'visible' || sending) return;
    var ov = document.querySelector('.pov'); if (ov && !ov.__base) return; // 실시간 사진을 크게 보는 중이면 계속 확인한다
    loadStatus(true, true);
  }
  document.addEventListener('sp-sync', function () { try { render(); } catch (x) {} });
  setInterval(autoPhotoTick, 20000);
  render(); selfPump();
})();
