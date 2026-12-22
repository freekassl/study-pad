// 단계별 오답 풀기 (1단계 다시 풀기 → 2단계 쌍둥이 → 3단계 응용). 응용 문제가 없는 세트는 2단계까지만 (12/19)
// 정답은 이 파일에 없어. 채점은 서버(구글 시트)에서 하고, 힌트도 틀린 문제만 서버가 보내 줘.
(function () {
  var css = document.createElement('style');
  css.textContent = [
    '.money{background:#fff8e6;border:2px solid #f3c969;border-radius:16px;padding:14px 16px;margin-bottom:16px;}',
    '.money .big{font-size:18px;font-weight:700;}',
    '.redline{color:#d32f2f;font-weight:700;font-size:15px;margin-top:6px;}',
    '.tabs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:16px;}',
    '.tab{border:2px solid #d9dfea;background:#fff;border-radius:14px;padding:10px 6px;text-align:center;font-size:14px;line-height:1.35;}',
    '.tab b{display:block;font-size:15px;}',
    '.tab.on{border-color:#3b6fd8;background:#eaf0fc;}',
    '.tab.lock{opacity:.5;}',
    '.tab.pass{border-color:#2e7d32;}',
    '.badge{display:inline-block;font-size:14px;font-weight:700;padding:3px 10px;border-radius:20px;margin-left:6px;}',
    '.badge.ok{background:#e8f5e9;color:#2e7d32;}',
    '.badge.no{background:#fdecea;color:#c62828;}',
    '.sp-failnote{color:#d32f2f;font-weight:800;font-size:15.5px;line-height:1.5;margin:4px 0 2px;word-break:keep-all;overflow-wrap:break-word;}',
    '.hintbox{background:#fffbe6;border-left:5px solid #f0b400;border-radius:10px;padding:12px 14px;margin:10px 0 4px;font-size:16px;line-height:1.7;white-space:pre-line;}',
    /* 해설형(접기·펼치기) 힌트: H열에 JSON({"v":1,"kind":"walkthrough",...})이 있으면 이 모양으로 그린다 */
    /* 한눈에 보는 핵심(IMG_2290): 연한 노란 카드 하나에 '한눈에 보는 핵심' 알약 + ①②③ 2줄. 카드 폭에 비례해 글씨·여백이 커진다(390폰≈10px, 640태블릿≈16.8px) */
    '.hintbox.sp-hint{--hf:calc((min(100vw, 640px) - 36px) * 0.0278);background:linear-gradient(180deg,#fffaf0,#fff6e4);border:1px solid #f3e0ae;border-radius:14px;padding:1.1em 1.72em 1.0em;margin:10px -18px 0;font-size:var(--hf);line-height:1.62;white-space:normal;color:#1d2430;box-shadow:0 2px 8px rgba(160,120,20,.08);}',
    '@media (max-width:520px){.hintbox.sp-hint{padding-left:1.35em;padding-right:1.35em;}}',
    '.sp-h-head{display:inline-block;background:#fcefcc;color:#6b5210;font-size:max(9px,.62em);font-weight:800;letter-spacing:.02em;line-height:1.3;padding:.28em .62em .34em;border-radius:5px;margin:0 0 .62em 0;}',
    '.sp-h-keys{background:none;border:0;border-radius:0;padding:0;box-shadow:none;}',
    '.sp-h-k{background:none;border:0;border-radius:0;padding:0;margin-top:.32em;box-shadow:none;}',
    '.sp-h-k:first-child{margin-top:0;}',
    '.sp-h-krow{display:flex;gap:max(4px,calc(var(--hf) * .5));align-items:flex-start;cursor:pointer;-webkit-tap-highlight-color:transparent;}',
    '.sp-h-knum{flex:0 0 auto;width:max(16px,calc(var(--hf) * 1.16));height:max(16px,calc(var(--hf) * 1.16));border-radius:50%;background:#f5b731;color:#3a2a00;font-size:max(10px,calc(var(--hf) * .66));font-weight:800;line-height:1;display:flex;align-items:center;justify-content:center;margin-top:.1em;}',
    '.sp-h-ktext{flex:1 1 auto;min-width:0;font-size:inherit;line-height:1.62;word-break:keep-all;overflow-wrap:break-word;letter-spacing:-.02em;word-spacing:-.03em;}',
    '.sp-h-ktext .katex{font-size:1em;}',
    '.sp-h-ktext .katex-display{margin:0;}',
    '.sp-h-tog{display:inline-block;border:0;background:none;padding:0;margin:0 -.8em 0 .05em;color:#a07d26;font-size:.7em;font-weight:700;line-height:1.2;white-space:nowrap;vertical-align:baseline;cursor:pointer;-webkit-tap-highlight-color:transparent;}',
    '.sp-h-tog:active{color:#5a3d00;}',
    '.sp-h-wrap{display:block;}',
    '.sp-h-links{display:flex;justify-content:flex-start;align-items:center;gap:18px;flex-wrap:wrap;margin:5px 0 0;}',
    '.sp-h-link{display:inline-flex;align-items:center;border:0;background:none;padding:3px 1px;margin:0;color:#8a6d2a;font-size:11.5px;font-weight:700;line-height:1.3;letter-spacing:-.01em;cursor:pointer;-webkit-tap-highlight-color:transparent;}',
    '.sp-h-link:active{color:#5a3d00;}',
    '.sp-h-link-c{font-size:9.5px;color:#a07d26;margin-left:4px;}',
    '.sp-fold{display:grid;grid-template-rows:0fr;transition:grid-template-rows .26s ease;}',
    '.sp-fold.open{grid-template-rows:1fr;}',
    '.sp-fold>.sp-fold-in{overflow:hidden;min-height:0;}',
    '.sp-steps{padding-top:8px;}',
    '.sp-step{background:#f7f9ff;border:1px solid #d9e2f5;border-radius:12px;padding:10px 11px 11px;margin-top:8px;}',
    '.sp-step:first-child{margin-top:0;}',
    '.sp-step-h{display:flex;gap:8px;align-items:flex-start;margin-bottom:7px;}',
    '.sp-step-n{flex:0 0 auto;width:24px;height:24px;border-radius:7px;background:linear-gradient(145deg,#3a4cc0,#2b3a9c);color:#fff;font-size:14px;font-weight:800;display:flex;align-items:center;justify-content:center;margin-top:1px;}',
    '.sp-step-t{flex:1 1 auto;min-width:0;font-size:15.5px;font-weight:800;line-height:1.5;color:#16204a;word-break:keep-all;overflow-wrap:break-word;}',
    '.sp-lab{display:inline-block;font-size:12px;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:4px;letter-spacing:.01em;}',
    '.sp-why{background:#eef3ff;border-left:4px solid #4a62d8;border-radius:6px 10px 10px 6px;padding:8px 10px 9px;}',
    '.sp-why-lab{background:#dbe6ff;color:#2746b8;}',
    '.sp-why-t{font-size:15px;line-height:1.72;color:#222c52;word-break:keep-all;overflow-wrap:break-word;}',
    '.sp-eqb{margin-top:8px;background:#fffaf0;border:1.5px solid #f2d48e;border-radius:10px;padding:8px 10px 10px;}',
    '.sp-eq-lab{background:#ffe8b0;color:#8a5a00;}',
    '.sp-eqline{text-align:center;font-size:16.5px;line-height:1.5;overflow-x:auto;overflow-y:hidden;padding:2px 0;}',
    '.sp-eqline .katex-display{margin:0;}',
    '.sp-eqnote{text-align:center;font-size:13.5px;line-height:1.62;color:#6d5a2a;font-weight:600;margin-top:3px;word-break:keep-all;overflow-wrap:break-word;}',
    '.sp-cand{display:flex;gap:8px;align-items:flex-start;margin-top:8px;border-radius:10px;padding:8px 10px;}',
    '.sp-cand.bad{background:#fff1f1;border:1.5px solid #f3b3b3;}',
    '.sp-cand.good{background:#ecf9f1;border:1.5px solid #a8e0bf;}',
    '.sp-cand-m{flex:0 0 auto;width:22px;height:22px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:900;color:#fff;margin-top:1px;}',
    '.sp-cand.bad .sp-cand-m{background:#e04848;}',
    '.sp-cand.good .sp-cand-m{background:#1f9d55;}',
    '.sp-cand-t{flex:1 1 auto;min-width:0;}',
    '.sp-cand-line{display:flex;flex-wrap:wrap;align-items:center;gap:2px 8px;font-size:15.5px;line-height:1.5;color:#1a2142;}',
    '.sp-cand-line .katex{font-size:1.06em;}',
    '.sp-cand-tag{font-size:12px;font-weight:800;padding:2px 7px;border-radius:999px;background:rgba(0,0,0,.06);white-space:nowrap;}',
    '.sp-cand.bad .sp-cand-tag{color:#b42c2c;}',
    '.sp-cand.good .sp-cand-tag{color:#166b3e;}',
    '.sp-cand-d{margin-top:3px;font-size:14px;line-height:1.62;color:#333c5e;word-break:keep-all;overflow-wrap:break-word;}',
    '.sp-res{margin-top:8px;background:#eefaf2;border:1.5px solid #9fd9b4;border-radius:10px;padding:8px 10px 10px;}',
    '.sp-res-lab{background:#c9efd8;color:#17693c;}',
    '.sp-res-eq{color:#123c25;}',
    '.sp-res-note{color:#1d6a40;}',
    '.sp-sec-body{padding-top:5px;}',
    '.sp-fig-cap{font-size:13.5px;line-height:1.6;color:#4a5475;margin-bottom:6px;word-break:keep-all;}',
    '.sp-fig-ok{color:#2b3a9c;}',
    '.sp-fig-no{color:#d04545;}',
    '.sp-fig-svg svg{display:block;width:100%;height:auto;}',
    '.sp-ans{background:linear-gradient(135deg,#123f6d,#1d5c9e);color:#fff;border-radius:12px;padding:11px 14px 12px;}',
    '.sp-ans-lab{font-size:11.5px;font-weight:700;letter-spacing:.06em;color:#b9d8ff;margin-bottom:2px;}',
    '.sp-ans-main{font-size:19px;font-weight:800;line-height:1.5;}',
    '.sp-ans-main .katex{font-size:1.12em;}',
    '.sp-ans-ko{font-size:15px;font-weight:700;margin-right:6px;}',
    '.sp-ans-sub{margin-top:4px;font-size:13.5px;line-height:1.6;color:#d3e5ff;word-break:keep-all;}',
    '.sp-ans-sub .katex{color:#fff;}',
    '.score{font-size:16px;font-weight:600;margin:4px 0 10px;}',
    '.chips{display:flex;gap:6px;margin-top:8px;}',
    '.chips button{flex:1;font-size:18px;padding:8px 0;border:2px solid #d9dfea;background:#fff;border-radius:10px;}',
    '.solved{color:#2e7d32;font-weight:600;font-size:15px;margin-top:8px;}',
    '.sp-auto-status{display:block;font-size:13px;color:#5a6577;margin-top:6px;min-height:18px;}',
    '.sp-auto-status.ok{color:#2e7d32;font-weight:600;}',
    '.sp-auto-status.err{color:#b42318;}',
    '.sp-srv-photo{margin-top:12px;}',
    '.sp-srv-label{font-size:13px;color:#5a6577;margin-bottom:6px;font-weight:600;}',
    '.sp-srv-img{display:block;max-width:100%;border-radius:10px;border:1px solid #d9dfea;cursor:zoom-in;}',
    '.sp-srv-load{font-size:13px;color:#5a6577;margin-bottom:4px;}',
    '.frac{display:inline-flex;flex-direction:column;align-items:stretch;vertical-align:middle;text-align:center;line-height:1.05;font-size:.86em;margin:0 .1em;position:relative;top:-.09em;}',
    '.frac>.num{display:block;padding:0 .16em .05em;border-bottom:1.5px solid currentColor;white-space:nowrap;}',
    '.frac>.den{display:block;padding:.05em .16em 0;white-space:nowrap;}',
    '.fneg{display:inline-block;vertical-align:middle;position:relative;top:-.11em;margin-right:-.02em;}',
    '.sp-photo-ov{position:fixed;inset:0;background:rgba(20,30,60,.72);z-index:80;display:flex;align-items:center;justify-content:center;padding:16px;}',
    '.sp-photo-box{background:#fff;border-radius:16px;max-width:min(960px,100%);max-height:100%;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 10px 40px rgba(0,0,0,.3);}',
    '.sp-photo-top{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px 14px;border-bottom:1px solid #e4e8f0;}',
    '.sp-photo-cap{font-size:14px;color:#3a4456;font-weight:600;}',
    '.sp-pclose{border:0;background:#e4e8f0;border-radius:10px;padding:8px 12px;font-size:15px;font-weight:600;}',
    '.sp-photo-box img{display:block;max-width:100%;max-height:calc(100vh - 110px);object-fit:contain;background:#f3f5f9;}',
    '#party{position:fixed;inset:0;background:rgba(20,30,60,.55);display:flex;align-items:center;justify-content:center;z-index:50;}',
    '#party canvas{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;}',
    '#party .pop{position:relative;background:#fff;border-radius:22px;padding:28px 24px;max-width:360px;width:88%;text-align:center;box-shadow:0 10px 40px rgba(0,0,0,.25);animation:popin .5s cubic-bezier(.2,1.6,.4,1);}',
    '#party .t1{font-size:26px;font-weight:800;margin:6px 0;}',
    '#party .t2{font-size:40px;font-weight:900;color:#e08a00;margin:6px 0 10px;}',
    '#party .t3{font-size:16px;color:#3a4456;line-height:1.6;}',
    '@keyframes popin{from{transform:scale(.4);opacity:0}to{transform:scale(1);opacity:1}}'
  ].join('\n');
  document.head.appendChild(css);

  var MONEY = { 1: 1000, 2: 1000, 3: 3000 };
  // 풀이 없이 답만 내 통과가 취소된 문제: 카드에 빨간 글씨로 이유를 보여 준다(결과가 X일 때만)
  var FAIL_NOTES = { '오답1221-개135': '풀이가 없어서 불통과' };
  var NAMES = { 1: '1단계 다시 풀기', 2: '2단계 쌍둥이', 3: '3단계 응용' };
  var G = null, P = null, cur = 1, stSlots = [], MAX = 3;
  function stList() { var a = []; for (var i = 1; i <= MAX; i++) a.push(i); return a; }

  function won(n) { return Number(n || 0).toLocaleString('ko-KR') + '원'; }
  function stageOf(no) { no = String(no); return /쌍둥이/.test(no) ? 2 : (/응용/.test(no) ? 3 : 1); }

  window.isStageSet = function (g) {
    return g.items.some(function (it) { return /-쌍둥이$/.test(it.no); });
  };

  function getJSON(url) {
    return fetch(url, { credentials: 'omit', redirect: 'follow' }).then(function (r) { return r.json(); })
      .then(function (res) { if (!res || !res.ok) throw new Error(res && res.error ? res.error : '불러오기 실패'); return res.data; });
  }

  // ===== 도진이가 올린 풀이 사진 (API2 읽기 전용에서 문제 번호별 최신 1장) =====
  // 도진이 기기에서 사진을 고르면 '-진행임시' 줄로, 채점하면 최종 줄로 시트에 저장된다.
  // 어느 기기에서 열어도 문제 카드 안에 그 사진이 보이게, 20초마다 api=status 를 조용히 다시 본다.
  var API2 = 'https://script.google.com/macros/s/AKfycbz8HaUPKFXRrZ0OZKoX0hB1u_I_VtUnN4cDZztOqoRAzgO-KvjzowN3KOcXoLFbk7NS/exec';
  var PF = { setKey: '', idx: {}, cache: {}, loading: {}, fail: {}, busy: false, timer: null, queue: [], active: 0 };

  function pfTimeText(t) {
    var m = /^(\d{4})-(\d\d)-(\d\d) (\d\d):(\d\d)/.exec(String(t || ''));
    return m ? (+m[2]) + '/' + (+m[3]) + ' ' + m[4] + ':' + m[5] : String(t || '');
  }
  function pfCap(e) { return '올린 사진 · ' + pfTimeText(e.t) + (e.tmp ? ' 임시 저장' : ' 제출'); }

  // 문제(기본 번호)마다 사진(img 행 번호)이 있는 최신 줄 하나를 고른다.
  // '-진행임시' 줄도 같은 시각이거나 더 최신이면 함께 후보로 보고, 시각이 같으면 임시 줄을 먼저 본다.
  function pfPickRows(rows, setKey) {
    var g = {};
    (rows || []).forEach(function (r) {
      if (!r || !r.no || !r.t || !r.img) return;
      var no = String(r.no), tmp = /-진행임시$/.test(no), base = no.replace(/-진행임시$/, '');
      if (setKey && base.indexOf(setKey + '-') !== 0) return;
      (g[base] || (g[base] = [])).push({ t: String(r.t), tmp: tmp, img: Number(r.img) });
    });
    var out = {};
    Object.keys(g).forEach(function (base) {
      g[base].sort(function (a, b) {
        if (a.t !== b.t) return a.t < b.t ? 1 : -1;
        return (b.tmp ? 1 : 0) - (a.tmp ? 1 : 0);
      });
      out[base] = g[base][0];
    });
    return out;
  }

  function pfZoom(src, cap) {
    var ov = el('div', 'sp-photo-ov');
    var bx = el('div', 'sp-photo-box');
    var top = el('div', 'sp-photo-top');
    top.appendChild(el('div', 'sp-photo-cap', cap || '올린 풀이 사진'));
    var x = el('button', 'sp-pclose', '닫기 ✕');
    top.appendChild(x);
    var im = el('img'); im.src = src; im.alt = '올린 풀이 사진 크게 보기';
    bx.appendChild(top); bx.appendChild(im);
    ov.appendChild(bx);
    document.body.appendChild(ov);
    var close = function () { ov.remove(); };
    x.onclick = close;
    ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
  }

  function pfMake(no) {
    var box = el('div', 'sp-srv-photo');
    box.setAttribute('data-srv-no', no);
    box.style.display = 'none';
    var lab = el('div', 'sp-srv-label', '');
    var st = el('div', 'sp-srv-load', '사진 불러오는 중…');
    var im = el('img', 'sp-srv-img');
    im.alt = '올린 풀이 사진';
    im.style.display = 'none';
    im.onclick = function () { if (im.src) pfZoom(im.src, box.__cap || '올린 풀이 사진'); };
    box.appendChild(lab); box.appendChild(st); box.appendChild(im);
    box.__lab = lab; box.__st = st; box.__im = im;
    return box;
  }

  function pfPaintBox(box) {
    var base = box.getAttribute('data-srv-no'), e = PF.idx[base];
    if (!e) { box.style.display = 'none'; return; }
    box.style.display = 'block';
    var cap = pfCap(e);
    box.__cap = cap;
    if (box.__lab.textContent !== cap) box.__lab.textContent = cap;
    var key = e.img + '|' + e.t + '|' + (e.tmp ? 1 : 0);
    if (PF.cache[e.img]) {
      if (box.__imgKey !== key) { box.__im.src = PF.cache[e.img]; box.__imgKey = key; }
      box.__im.style.display = 'block';
      box.__st.style.display = 'none';
    } else {
      box.__im.style.display = 'none';
      box.__st.style.display = 'block';
      box.__st.textContent = PF.fail[e.img] ? '사진을 못 불러왔어. 잠시 뒤 다시 확인할게.' : '사진 불러오는 중…';
      pfFetch(e.img);
    }
  }
  function pfPaint() {
    var boxes = document.querySelectorAll('.sp-srv-photo[data-srv-no]');
    for (var i = 0; i < boxes.length; i++) pfPaintBox(boxes[i]);
    pfPump();
  }
  function pfFetch(r) {
    r = Number(r);
    if (!r || PF.cache[r] || PF.loading[r]) return;
    if (PF.fail[r] && Date.now() - PF.fail[r] < 60000) return;
    PF.loading[r] = 1;
    PF.queue.push(r);
  }
  function pfPump() {
    while (PF.active < 6 && PF.queue.length) {
      (function (r) {
        PF.active++;
        getJSON(API2 + '?api=img&r=' + encodeURIComponent(r)).then(function (d) {
          PF.cache[r] = 'data:' + d.mime + ';base64,' + d.b64;
          delete PF.fail[r];
        }, function () { PF.fail[r] = Date.now(); }).then(function () {
          delete PF.loading[r]; PF.active--;
          pfPaint();
        });
      })(PF.queue.shift());
    }
  }
  function pfLoad() {
    if (!PF.setKey || PF.busy) return;
    PF.busy = true;
    getJSON(API2 + '?api=status&t=' + Date.now()).then(function (d) {
      PF.idx = pfPickRows(d && d.rows, PF.setKey);
    }, function () {}).then(function () { PF.busy = false; pfPaint(); });
  }
  function pfStart(setKey) {
    PF.setKey = setKey || '';
    PF.idx = {}; PF.queue = [];
    if (PF.timer) { clearInterval(PF.timer); PF.timer = null; }
    if (!PF.visHooked && document.addEventListener) {
      PF.visHooked = true;
      document.addEventListener('visibilitychange', function () { if (!document.hidden && PF.setKey) pfLoad(); });
    }
    if (!PF.setKey) return;
    pfLoad();
    PF.timer = setInterval(function () { if (!document.hidden) pfLoad(); }, 20000);
  }

  window.SPPhotoFeed = {
    start: pfStart,
    attach: function (card, no) {
      if (!card || !no) return null;
      var box = pfMake(String(no));
      card.appendChild(box);
      pfPaintBox(box);
      pfPump();
      return box;
    },
    refresh: pfPaint
  };

  // ===== 평문 분수(a/b)를 위·아래 세로 분수로 바꿔 표시 =====
  // 날짜(12/21)·URL·진행률 표기(“1/18 맞음”)는 건드리지 않는다. KaTeX가 그린 수식(.katex)은 그대로 둔다.
  // −x/2 같은 빼기 기호는 분수 왼쪽(math axis)으로, 3x/4 같은 계수 문자는 분수 오른쪽으로 뺀다(→ −½x, ¾x).
  var VULGAR = { '½': ['1', '2'], '⅓': ['1', '3'], '⅔': ['2', '3'], '¼': ['1', '4'], '¾': ['3', '4'], '⅕': ['1', '5'], '⅖': ['2', '5'], '⅗': ['3', '5'], '⅘': ['4', '5'], '⅙': ['1', '6'], '⅚': ['5', '6'], '⅛': ['1', '8'], '⅜': ['3', '8'], '⅝': ['5', '8'], '⅞': ['7', '8'] };
  var FRAC_ANY = /(\([^()\n]{1,24}\)|[−\-]?[0-9]*√[0-9]+|[−\-]?[0-9]*[A-Za-z]|[−\-]?[0-9]+(?:\.[0-9]+)?)\/([0-9]+(?:\.[0-9]+)?)|([½⅓⅔¼¾⅕⅖⅗⅘⅙⅚⅛⅜⅝⅞])/g;
  var FRAC_SKIP_AFTER = /^\s*(?:월|일|요일|맞|통과|불통과|틀|개|명|점|쪽|%|년|제출|오답|노트|\d{1,2}:\d{2})/;

  function fracEl(num, den) {
    var s = document.createElement('span'); s.className = 'frac';
    var a = document.createElement('span'); a.className = 'num'; a.textContent = num;
    var b = document.createElement('span'); b.className = 'den'; b.textContent = den;
    s.appendChild(a); s.appendChild(b);
    return s;
  }

  function fracSign(sign) {
    var g = document.createElement('span'); g.className = 'fneg'; g.textContent = sign;
    return g;
  }

  // 분자를 [빼기 기호, 분자, 분수 오른쪽으로 뺄 계수 문자]로 나눈다.
  //  −x → − / 1 / x,  3x → 3 / x,  −3 → − / 3,  (x+1) → x+1,  √5 → √5
  function fracSplit(raw) {
    var s = String(raw), sign = '';
    if (/^[−\-]/.test(s)) { sign = '−'; s = s.slice(1); }
    if (/^\(.*\)$/.test(s)) return [sign, s.slice(1, -1), ''];
    var mv = s.match(/^([0-9]*)([A-Za-z])$/);
    if (mv) return [sign, (mv[1] || '1'), mv[2]];
    return [sign, s, ''];
  }

  function fracTextNode(node) {
    var txt = node.nodeValue;
    if (!txt) return;
    if (txt.indexOf('/') < 0 && !/[½⅓⅔¼¾⅕⅖⅗⅘⅙⅚⅛⅜⅝⅞]/.test(txt)) return;
    if (txt.indexOf('://') >= 0 || /\bwww\./.test(txt)) return;
    FRAC_ANY.lastIndex = 0;
    var m, last = 0, frag = null;
    while ((m = FRAC_ANY.exec(txt))) {
      var start = m.index, end = start + m[0].length, num, den, sign = '', suffix = '';
      if (m[3]) { num = VULGAR[m[3]][0]; den = VULGAR[m[3]][1]; }
      else {
        var prev = start > 0 ? txt.charAt(start - 1) : '', next = txt.charAt(end);
        if (prev && /[0-9A-Za-z_.:\/]/.test(prev)) { FRAC_ANY.lastIndex = start + 1; continue; }
        if (next && /[0-9A-Za-z_.:\/]/.test(next)) { FRAC_ANY.lastIndex = start + 1; continue; }
        if (FRAC_SKIP_AFTER.test(txt.slice(end))) continue;
        var parts = fracSplit(m[1]);
        sign = parts[0]; num = parts[1]; den = m[2]; suffix = parts[2];
      }
      if (!frag) frag = document.createDocumentFragment();
      if (start > last) {
        var before = txt.slice(last, start);
        if (!sign && /[−\-]$/.test(before)) { sign = '−'; before = before.slice(0, -1); }
        if (before) frag.appendChild(document.createTextNode(before));
      }
      if (sign) frag.appendChild(fracSign(sign));
      frag.appendChild(fracEl(num, den));
      if (suffix) frag.appendChild(document.createTextNode(suffix));
      last = end;
    }
    if (!frag) return;
    if (last < txt.length) frag.appendChild(document.createTextNode(txt.slice(last)));
    node.parentNode.replaceChild(frag, node);
  }

  function fracWalk(root) {
    if (!root || root.nodeType !== 1) return;
    if (/^(SCRIPT|STYLE|TEXTAREA|CODE|SVG|MATH)$/i.test(root.tagName)) return;
    var cn = typeof root.className === 'string' ? root.className : '';
    if (/(^|\s)(katex|frac)(\s|$)/.test(cn)) return;
    var kids = Array.prototype.slice.call(root.childNodes);
    for (var i = 0; i < kids.length; i++) {
      var k = kids[i];
      if (k.nodeType === 3) fracTextNode(k);
      else if (k.nodeType === 1) fracWalk(k);
    }
  }
  window.SPFrac = { apply: fracWalk };
  // ===== 해설형(접기·펼치기) 힌트 =====
  // 문제 탭 H열에 JSON 문자열({"v":1,"kind":"walkthrough","key":[...],"steps":[...],...})이 있으면
  // '한눈에 보는 핵심' 3줄을 한 카드에 촘촘히 보여 주고, 줄 끝의 작은 '▾ 펼쳐'(줄 전체를 눌러도 됨)로 그 핵심에 속한 상세 단계를 펼친다. 그림·정답은 별도 접기.
  // 예전 3단 글(막힌 곳/첫 걸음…)은 그대로 .hintbox 글씨로 보여 준다(뒤 호환).
  var spHintSeq = 0;
  function spHintParse(text) {
    if (!text) return null;
    var t = String(text).replace(/^\s+/, '');
    if (t.charAt(0) !== '{') return null;
    try {
      var j = JSON.parse(t);
      return (j && j.v === 1 && j.kind === 'walkthrough' && Array.isArray(j.key) && Array.isArray(j.steps)) ? j : null;
    } catch (e) { return null; }
  }
  function spHTML(node, html) {
    node.innerHTML = String(html == null ? '' : html).replace(/\n/g, '<br>');
    renderMath(node);
    if (window.SPFrac) window.SPFrac.apply(node);
    return node;
  }
  function spTex(node, tex, display) {
    node.textContent = '';
    if (window.katex && window.katex.render) {
      try { window.katex.render(String(tex), node, { displayMode: !!display, throwOnError: false }); return node; } catch (e) {}
    }
    node.textContent = (display ? '$$' : '$') + String(tex) + (display ? '$$' : '$');
    renderMath(node);
    return node;
  }
  function spStepsBuild(steps) {
    var box = el('div', 'sp-steps');
    steps.forEach(function (s) {
      var st = el('div', 'sp-step');
      var hd = el('div', 'sp-step-h');
      hd.appendChild(el('span', 'sp-step-n', String(s.n == null ? '' : s.n)));
      var tt = el('div', 'sp-step-t');
      spHTML(tt, s.title || '');
      hd.appendChild(tt);
      st.appendChild(hd);
      if (s.why) {
        var wh = el('div', 'sp-why');
        wh.appendChild(el('span', 'sp-lab sp-why-lab', s.whyLabel || '왜 이렇게 하냐면'));
        var wp = el('div', 'sp-why-t');
        spHTML(wp, s.why);
        wh.appendChild(wp);
        st.appendChild(wh);
      }
      if (s.eq && s.eq.length) {
        var eqb = el('div', 'sp-eqb');
        eqb.appendChild(el('span', 'sp-lab sp-eq-lab', s.eqLabel || '그래서 쓰는 식'));
        var eq = el('div', 'sp-eq');
        s.eq.forEach(function (line) {
          var ln = el('div', 'sp-eqline');
          spTex(ln, line, true);
          eq.appendChild(ln);
        });
        eqb.appendChild(eq);
        if (s.note) { var nn = el('div', 'sp-eqnote'); spHTML(nn, s.note); eqb.appendChild(nn); }
        st.appendChild(eqb);
      }
      (s.cands || []).forEach(function (c) {
        var cd = el('div', 'sp-cand ' + (c.ok ? 'good' : 'bad'));
        cd.appendChild(el('span', 'sp-cand-m', c.ok ? '✓' : '✗'));
        var ct = el('div', 'sp-cand-t');
        var cl = el('div', 'sp-cand-line');
        spTex(cl, c.line || '', false);
        if (c.tag) cl.appendChild(el('span', 'sp-cand-tag', c.tag));
        ct.appendChild(cl);
        if (c.desc) { var cdsc = el('div', 'sp-cand-d'); spHTML(cdsc, c.desc); ct.appendChild(cdsc); }
        cd.appendChild(ct);
        st.appendChild(cd);
      });
      if (s.result) {
        var rb = el('div', 'sp-res');
        rb.appendChild(el('span', 'sp-lab sp-res-lab', s.result.label || '결과'));
        if (s.result.eq) { var re = el('div', 'sp-eqline sp-res-eq'); spTex(re, s.result.eq, true); rb.appendChild(re); }
        if (s.result.note) { var rn = el('div', 'sp-eqnote sp-res-note'); spHTML(rn, s.result.note); rb.appendChild(rn); }
        st.appendChild(rb);
      }
      box.appendChild(st);
    });
    return box;
  }
  function spHintBuild(d) {
    var seq = ++spHintSeq;
    var wrap = el('div', 'sp-h-wrap');
    var root = el('div', 'hintbox sp-hint');
    root.appendChild(el('div', 'sp-h-head', '한눈에 보는 핵심'));
    var keysBox = el('div', 'sp-h-keys');
    d.key.forEach(function (k, i) {
      var g = i + 1;
      var item = el('div', 'sp-h-k');
      var row = el('div', 'sp-h-krow');
      row.appendChild(el('span', 'sp-h-knum', String(g)));
      var kt = el('div', 'sp-h-ktext');
      spHTML(kt, k == null ? '' : k); // key 안의 \n은 <br>로 — IMG_2290의 2줄 끊김 그대로
      row.appendChild(kt);
      item.appendChild(row);
      var steps = d.steps.filter(function (s) { return (+s.g || 1) === g; });
      if (steps.length) {
        var btn = el('button', 'sp-h-tog', '▾ 펼쳐');
        btn.type = 'button'; btn.setAttribute('aria-expanded', 'false');
        kt.appendChild(btn);
        var fold = el('div', 'sp-fold');
        var fin = el('div', 'sp-fold-in');
        fin.appendChild(spStepsBuild(steps));
        fold.appendChild(fin);
        item.appendChild(fold);
        row.onclick = function () {
          var open = btn.getAttribute('aria-expanded') === 'true';
          btn.setAttribute('aria-expanded', open ? 'false' : 'true');
          fold.classList.toggle('open', !open);
          item.classList.toggle('open', !open);
          btn.textContent = open ? '▾ 펼쳐' : '▲ 접기';
        };
      }
      keysBox.appendChild(item);
    });
    root.appendChild(keysBox);
    wrap.appendChild(root);
    // 그림으로 확인 · 정답 확인: 노란 카드를 100% '한눈에 보는 핵심'만으로 두려고 카드 밖, 바로 아래에 작은 링크 두 개로 나란히 둔다. 누르면 그 아래에 펼쳐진다.
    var links = el('div', 'sp-h-links');
    wrap.appendChild(links);
    var nSec = 0;
    function addLink(label, buildBody) {
      var btn = el('button', 'sp-h-link');
      btn.type = 'button'; btn.setAttribute('aria-expanded', 'false');
      btn.appendChild(el('span', 'sp-h-link-t', label));
      var car = el('span', 'sp-h-link-c', '▾');
      btn.appendChild(car);
      links.appendChild(btn);
      var fold = el('div', 'sp-fold');
      var fin = el('div', 'sp-fold-in sp-sec-body');
      fin.appendChild(buildBody());
      fold.appendChild(fin);
      wrap.appendChild(fold);
      btn.onclick = function () {
        var open = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', open ? 'false' : 'true');
        fold.classList.toggle('open', !open);
        car.textContent = open ? '▾' : '▲';
      };
      nSec++;
    }
    if (d.figure && (d.figure.svg || d.figure.cap)) {
      addLink('📐 그림으로 확인', function () {
        var b = el('div', 'sp-fig');
        if (d.figure.cap) { var cp = el('div', 'sp-fig-cap'); spHTML(cp, d.figure.cap); b.appendChild(cp); }
        if (d.figure.svg) {
          var sw = el('div', 'sp-fig-svg');
          sw.innerHTML = String(d.figure.svg).replace(/spax/g, 'spax' + seq);
          b.appendChild(sw);
        }
        return b;
      });
    }
    if (d.answer) {
      addLink('✓ 정답 확인', function () {
        var b = el('div', 'sp-ans');
        b.appendChild(el('div', 'sp-ans-lab', '정답'));
        var mn = el('div', 'sp-ans-main');
        spHTML(mn, d.answer.main || '');
        b.appendChild(mn);
        if (d.answer.sub) { var sb = el('div', 'sp-ans-sub'); spHTML(sb, d.answer.sub); b.appendChild(sb); }
        return b;
      });
    }
    if (!nSec) wrap.removeChild(links);
    return wrap;
  }
  window.SPHint = { parse: spHintParse, build: spHintBuild };

  window.showStages = function (g) {
    G = g;
    MAX = g.items.some(function (it) { return /-응용$/.test(it.no); }) ? 3 : 2;
    pfStart(g.key);
    $('title').textContent = g.title;
    $('subtitle').textContent = '단계를 통과할 때마다 용돈이 쌓여!';
    document.title = g.title.replace(/[【】]/g, ' ').trim();
    $('sendCard').classList.add('hidden');
    $('list').innerHTML = '<div class="card">진행 상황 불러오는 중…</div>';
    getJSON(API + '?api=progress&set=' + encodeURIComponent(g.key)).then(function (p) {
      P = p;
      cur = firstOpenUnpassed(p);
      draw();
    }).catch(function (err) {
      $('list').innerHTML = '';
      var c = el('div', 'card', '진행 상황을 불러오지 못했어. 잠시 뒤 새로고침해 줘. (' + (err && err.message ? err.message : err) + ')');
      $('list').appendChild(c);
    });
  };

  function firstOpenUnpassed(p) {
    for (var s = 1; s <= MAX; s++) { if (p.stages[s].open && !p.stages[s].passed) return s; }
    return MAX;
  }

  function moneyCard() {
    var c = el('div', 'money');
    c.appendChild(el('div', 'big', '💰 이 세트 용돈 ' + won(P.setTotal) + ' · 지금까지 모은 용돈 ' + won(P.allTotal)));
    c.appendChild(el('div', 'hint', stList().map(function (s) { return s + '단계 ' + won(MONEY[s]); }).join(' · ') + ' (90% 넘게 맞히면 통과)'));
    c.appendChild(el('div', 'redline', '※ 통과하면 용돈은 바로 확정! 단, 서술형 채점 감점 시 취소될 수 있음'));
    return c;
  }

  function tabs() {
    var t = el('div', 'tabs');
    t.style.gridTemplateColumns = 'repeat(' + MAX + ',1fr)';
    stList().forEach(function (s) {
      var st = P.stages[s];
      var b = el('button', 'tab' + (s === cur ? ' on' : '') + (st.open ? '' : ' lock') + (st.passed ? ' pass' : ''));
      var b1 = el('b', '', (st.passed ? '✅ ' : (st.open ? '' : '🔒 ')) + NAMES[s]);
      b.appendChild(b1);
      b.appendChild(document.createTextNode(st.passed ? '통과 +' + won(MONEY[s]) : won(MONEY[s])));
      b.onclick = function () {
        if (!st.open) { alert('앞 단계를 통과하면 열려.'); return; }
        cur = s; draw(); window.scrollTo(0, 0);
      };
      t.appendChild(b);
    });
    return t;
  }

  function draw() {
    stSlots = [];
    var box = $('list'); box.innerHTML = '';
    box.appendChild(moneyCard());
    box.appendChild(tabs());
    var st = P.stages[cur];
    var intro = el('div', 'card');
    intro.appendChild(el('div', 'score', NAMES[cur] + ' · 맞힌 문제 ' + st.right + ' / ' + st.total + ' (통과하려면 ' + st.need + '문제)'));
    intro.appendChild(el('div', 'story', st.passed
      ? '이 단계는 통과했어! 🎉 틀린 문제가 남아 있으면 힌트를 보고 다시 풀어 봐도 돼. (용돈은 한 번만)'
      : '공책에 풀이 과정과 최종 답을 쓰고, 풀이 사진을 올린 뒤 최종 답 칸에 답을 써.\n다 했으면 맨 아래 채점하기를 눌러. 바로 채점돼.\n못 한 문제는 비워 둔 채로 지금 쓴 문제만 내도 돼.\n틀린 문제는 답 대신 힌트가 나와. 그 문제만 다시 풀면 돼.'));
    box.appendChild(intro);

    G.items.forEach(function (it) {
      if (stageOf(it.no) !== cur) return;
      var c = el('div', 'card');
      if (it.kind === '읽기') {
        c.appendChild(el('span', 'tag read', '읽기'));
        c.appendChild(el('div', 'story', it.text));
        box.appendChild(c); return;
      }
      var label = String(it.no).replace(/^.*?-/, '');
      var res = st.status[it.no];
      var head = el('div');
      head.appendChild(el('span', 'tag', '문제 ' + label));
      if (res === 'O') head.appendChild(el('span', 'badge ok', '맞았어 ✓'));
      if (res === 'X') head.appendChild(el('span', 'badge no', '다시 풀기'));
      c.appendChild(head);
      if (res === 'X' && FAIL_NOTES[it.no]) c.appendChild(el('div', 'sp-failnote', FAIL_NOTES[it.no]));
      c.appendChild(questionNode(it, label));
      // 오답1221 1단계는 이미 틀린 문제만 모아 둔 단계라, 서버가 아직 안 보내는 힌트(미제출 포함)도 정적 사본(hints-s1-1221.js)으로 처음부터 보여 준다.
      // 서버 hints(틀린 X 문제)가 있으면 그게 우선이고, 이미 맞힌 문제(O)는 숨긴다. 2단계 쌍둥이는 기존대로 X일 때만.
      var htxt = (st.hints && st.hints[it.no]) || '';
      if (!htxt && cur === 1 && res !== 'O') {
        var fb = (window.STAGE1_HINTS || {})[G.key];
        if (fb) htxt = fb[it.no] || '';
      }
      if (res !== 'O' && htxt) {
        var hj = spHintParse(htxt);
        if (hj) {
          c.appendChild(spHintBuild(hj));
        } else {
          var hb = el('div', 'hintbox');
          hb.appendChild(el('b', '', '💡 힌트\n'));
          hb.appendChild(document.createTextNode(htxt));
          c.appendChild(hb);
          renderMath(hb);
          if (window.SPFrac) window.SPFrac.apply(hb);
        }
      }
      if (window.SPPhotoFeed) window.SPPhotoFeed.attach(c, it.no);
      if (res === 'O') { c.appendChild(el('div', 'solved', '이 문제는 끝! 👍')); box.appendChild(c); return; }

      var hasChoice = /\n\s*①/.test(it.text);
      var pbText = '📷 풀이 사진 올리기';
      var pb = el('button', 'btn gray', pbText);
      var file = el('input'); file.type = 'file'; file.accept = 'image/*'; file.className = 'hidden';
      var img = el('img', 'photo'); img.alt = '올린 풀이 사진';
      var lab = el('label', 'small', '최종 답 (꼭 써 줘)');
      var fin = el('input', 'final'); fin.autocomplete = 'off';
      fin.placeholder = hasChoice ? '보기 번호를 눌러 줘 (예: ③)' : '예: (3, −2) 또는 2/3 또는 y = 2x − 1';
      var autoSt = el('span', 'sp-auto-status', '');
      var slot = { it: it, img: null, fin: fin, math: true, choice: hasChoice, autoSt: autoSt };
      pb.onclick = function () { file.value = ''; file.click(); };
      file.onchange = function () {
        var f = file.files && file.files[0]; if (!f) return;
        var restoring = !!file.__draftRestoring; // 기기에 저장해 둔 사진을 되살리는 중이면 자동 저장하지 않음
        pb.disabled = true; pb.textContent = '사진 읽는 중…';
        loadPhoto(f).then(function (im) {
          slot.img = im; img.src = im.src; img.style.display = 'block'; pb.textContent = '📷 사진 바꾸기';
          if (!restoring) autoUploadSlot(slot, f);
        }).catch(function (err) { alert(err.message); pb.textContent = pbText; })
          .then(function () { pb.disabled = false; });
      };
      c.appendChild(pb); c.appendChild(autoSt); c.appendChild(file); c.appendChild(img); c.appendChild(lab); c.appendChild(fin);
      if (hasChoice) {
        var chips = el('div', 'chips');
        '①②③④⑤'.split('').forEach(function (ch) {
          var b = el('button', '', ch);
          b.onclick = function () { fin.value = ch; };
          chips.appendChild(b);
        });
        c.appendChild(chips);
      }
      box.appendChild(c);
      stSlots.push(slot);
    });

    if (stSlots.length) {
      var sc = el('div', 'card');
      var btn = el('button', 'btn', st.passed ? '다시 푼 문제 채점하기' : '채점하기');
      var msg = el('div', 'msg');
      sc.appendChild(btn); sc.appendChild(msg);
      sc.appendChild(el('p', 'hint', '지금 쓴 문제만 내도 돼. 풀이 사진은 오늘 밤 서술형 채점에 쓰여.'));
      btn.onclick = function () { check(btn, msg); };
      box.appendChild(sc);
    } else if (!st.passed) {
      box.appendChild(el('div', 'card', '이 단계에 풀 문제가 없어.'));
    } else if (cur < MAX) {
      var nx = el('div', 'card');
      var nb = el('button', 'btn', NAMES[cur + 1] + '로 가기 →');
      nb.onclick = function () { cur = cur + 1; draw(); window.scrollTo(0, 0); };
      nx.appendChild(nb); box.appendChild(nx);
    }
  }

  function slotDataSig(data) { return data.length + '|' + data.slice(0, 120) + '|' + data.slice(-120); }
  function setAutoStatus(slot, text, cls) {
    if (!slot || !slot.autoSt) return;
    slot.autoSt.textContent = text || '';
    slot.autoSt.className = 'sp-auto-status' + (cls ? ' ' + cls : '');
  }
  // 사진을 고르면 바로 배경으로 구글 드라이브(제출 시트)에 임시 저장한다. no 끝에 '-진행임시'를 붙여 최종 제출과 섞이지 않게 함.
  function autoUploadSlot(slot, f) {
    if (!G || !slot || !slot.it || !slot.it.no || !f) return;
    var data;
    try { data = slotData(slot); }
    catch (err) { setAutoStatus(slot, '임시 저장 실패 (제출 버튼으로 보내기)', 'err'); return; }
    var sig = slotDataSig(data);
    if (slot.autoBusy && slot.autoSig === sig) return;
    if (slot.autoOkSig === sig) return;
    var seq = (slot.autoSeq = (slot.autoSeq || 0) + 1);
    slot.autoSig = sig; slot.autoBusy = true;
    setAutoStatus(slot, '자동 저장 중…', '');
    var lessonKey = G.key;
    fetch(API, { method: 'POST', credentials: 'omit', redirect: 'follow',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ lesson: lessonKey, answers: [{ no: slot.it.no + '-진행임시', data: data }] }) })
      .then(function (r) { return r.json(); })
      .then(function (res) {
        if (!res || !res.ok) throw new Error(res && res.error ? res.error : '오류');
        if (seq !== slot.autoSeq) return;
        slot.autoBusy = false; slot.autoOkSig = sig;
        setAutoStatus(slot, '✓ 선생님께 임시 저장됨', 'ok');
      })
      .catch(function () {
        if (seq !== slot.autoSeq) return;
        slot.autoBusy = false;
        setAutoStatus(slot, '임시 저장 실패 (제출 버튼으로 보내기)', 'err');
      });
  }

  function normAns(s) {
    var v = String(s.fin.value || '').trim();
    if (s.choice && /^[1-5]$/.test(v)) v = '①②③④⑤'.charAt(+v - 1);
    return v;
  }

  function check(btn, msg) {
    var filled = stSlots.filter(function (s) { return s.img || s.fin.value.trim(); });
    if (!filled.length) { alert('아직 푼 문제가 없어. 풀이 사진이나 최종 답을 하나라도 올려 줘.'); return; }
    var photoOnly = filled.filter(function (s) { return s.img && !s.fin.value.trim(); });
    var ansOnly = filled.filter(function (s) { return !s.img && s.fin.value.trim(); });
    var blankN = stSlots.length - filled.length;
    var parts = [];
    if (photoOnly.length) parts.push('사진만 있고 최종 답을 안 쓴 문제 ' + photoOnly.length + '개');
    if (ansOnly.length) parts.push('풀이 사진이 없는 문제 ' + ansOnly.length + '개');
    if (blankN) parts.push('안 푼 문제 ' + blankN + '개');
    if (parts.length && !confirm('아직 다 안 쓴 문제가 있어 (' + parts.join(', ') + ').\n지금 채운 ' + filled.length + '문제만 낼까?')) return;
    var answers;
    try { answers = filled.map(function (s) { return { no: s.it.no, ans: normAns(s), data: slotData(s) }; }); }
    catch (err) { alert('보낼 것을 만들지 못했어. (' + (err && err.message ? err.message : err) + ')'); return; }
    var wasPassed = P.stages[cur].passed;
    btn.disabled = true; msg.textContent = '채점하는 중… (사진이 많으면 조금 걸려)';
    var body = { mode: 'check', set: G.key, stage: cur, answers: answers };
    if (/[?&]test=1/.test(location.search)) body.test = true;
    fetch(API, { method: 'POST', credentials: 'omit', redirect: 'follow',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body) })
      .then(function (r) { return r.json(); })
      .then(function (res) {
        if (!res || !res.ok) throw new Error(res && res.error ? res.error : '알 수 없는 오류');
        var d = res.data, s = cur;
        P = d;
        var got = d.checked.filter(function (no) { return d.stages[s].status[no] === 'O'; }).length;
        draw();
        window.scrollTo(0, 0);
        if (d.newlyPaid && !wasPassed) { party(s, d); }
        else {
          var st = d.stages[s];
          var line = '채점 끝! 이번에 ' + d.checked.length + '문제 중 ' + got + '문제 맞았어. 지금 ' + st.right + ' / ' + st.total + ' (통과하려면 ' + st.need + ')';
          if (!st.passed) line += '\n틀린 문제는 힌트를 보고 그 문제만 다시 풀어서 채점해 줘.';
          if (d.saveError) line += '\n(풀이 사진 저장은 실패했어: ' + d.saveError + ')';
          alert(line);
        }
      })
      .catch(function (err) {
        msg.textContent = '채점하지 못했어. 잠시 뒤 다시 눌러 줘. (' + (err && err.message ? err.message : err) + ')';
        btn.disabled = false;
      });
  }

  function lab(s) { return String(s.it.no).replace(/^.*?-/, ''); }

  function party(s, d) {
    var o = el('div'); o.id = 'party';
    var cv = document.createElement('canvas'); o.appendChild(cv);
    var pop = el('div', 'pop');
    pop.appendChild(el('div', '', '🎉🎊🏆'));
    pop.appendChild(el('div', 't1', s + '단계 통과!'));
    pop.appendChild(el('div', 't2', '+' + won(d.newlyPaid)));
    pop.appendChild(el('div', 't3', NAMES[s] + ' ' + d.stages[s].right + ' / ' + d.stages[s].total + ' 맞힘\n이 세트 용돈 ' + won(d.setTotal) + '\n지금까지 모은 용돈 ' + won(d.allTotal)));
    pop.lastChild.style.whiteSpace = 'pre-line';
    pop.appendChild(el('div', 'redline', '바로 확정! 단, 서술형 채점 감점 시 취소될 수 있음'));
    var b = el('button', 'btn', s < MAX ? NAMES[s + 1] + ' 하러 가기 →' : '모든 단계 끝! 정말 잘했어');
    b.style.marginTop = '16px';
    b.onclick = function () { o.remove(); if (s < MAX) { cur = s + 1; draw(); window.scrollTo(0, 0); } };
    pop.appendChild(b);
    o.appendChild(pop);
    document.body.appendChild(o);
    confetti(cv);
  }

  function confetti(cv) {
    var W = cv.width = window.innerWidth, H = cv.height = window.innerHeight, ctx = cv.getContext('2d');
    var colors = ['#f44336', '#ffb300', '#43a047', '#1e88e5', '#8e24aa', '#ff7043'];
    var ps = [];
    for (var i = 0; i < 180; i++) ps.push({ x: Math.random() * W, y: -20 - Math.random() * H, w: 6 + Math.random() * 6, h: 8 + Math.random() * 8,
      vy: 2 + Math.random() * 3, vx: -1.5 + Math.random() * 3, r: Math.random() * 6, vr: -0.2 + Math.random() * 0.4, c: colors[i % colors.length] });
    var t0 = Date.now();
    (function tick() {
      ctx.clearRect(0, 0, W, H);
      ps.forEach(function (p) {
        p.x += p.vx; p.y += p.vy; p.r += p.vr;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.restore();
      });
      if (Date.now() - t0 < 4500 && document.body.contains(cv)) requestAnimationFrame(tick); else ctx.clearRect(0, 0, W, H);
    })();
  }
})();
