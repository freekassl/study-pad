// 아진 국어 채점 결과 · 피드백 페이지 (kor-feedback.html?id=<제출ID>)
// 정적 데이터만 사용 — localStorage 저장/읽기 없음. 새 제출은 FEEDBACK_DATA에 항목을 추가하면 됨.
(function () {
  var FEEDBACK_DATA = {
    '국어아진1220-p1': {
      title: '아진 국어 · [지문 1] 기본권 충돌(노키즈존)',
      subtitle: '2026-12-20 22:25 제출본 채점 결과',
      score: 40,
      max: 100,
      passScore: 95,
      breakdown: '객관식 10/10 · 서술형 16/30 · 논술형 14/60 · 보너스 +0/3',
      status: '통과 기준 95점 · 작성 중 (7·8번 미작성)',
      statusTone: 'warn',
      backUrl: 'home.html?kid=2',
      retryUrl: 'kor-ajin.html?p=1&v=17',
      retryLabel: '✏️ 지문 1 다시 쓰러 가기',
      items: [
        {
          tag: '객관식', title: '객관식 1·2번', score: 10, max: 10, tone: 'good',
          rows: [
            { mark: '○', label: '1번 ②', pts: '+5점' },
            { mark: '○', label: '2번 ④', pts: '+5점' }
          ],
          praise: '둘 다 정확해요!'
        },
        {
          tag: '서술형', title: '서술 1 · 3번', score: 4, max: 12, tone: 'low',
          rows: [
            { mark: '△', label: '두 사람 권리', pts: '2/3', text: '자유권·평등권·참정권을 적었는데, **가게 주인의 자유 vs 어린이·부모의 자유·평등**으로 짝지어 쓰면 좋아요.' },
            { mark: '△', label: '갈등 이유', pts: '2/3', text: '아이·부모가 불편한 점은 잘 짚었는데 **두 권리가 서로 부딪혀서** 갈등이 난다는 말을 넣어 주세요.' },
            { mark: '×', label: '해결 태도', pts: '0/6', text: '*"서로 존중하고 이해하며 함께 방법을 찾는다"* 같은 **해결 태도** 한 문장을 덧붙여 주세요!' }
          ]
        },
        {
          tag: '서술형', title: '서술 2 · 4번', score: 10, max: 12, tone: 'good',
          rows: [
            { mark: '○', label: '글의 내용', pts: '4/4' },
            { mark: '○', label: '생길 문제', pts: '4/4', text: '아이 자유권 침해 + **가게 매출 감소**까지 현실적으로 아주 잘 썼어요!' },
            { mark: '△', label: '이유', pts: '2/4', text: '*"입장 불가여서"*를 한 단계 더 풀어 *"아이 자유권을 막으면 손님과 다툼이 늘고 손해도 커진다"*처럼 써 주세요.' }
          ]
        },
        {
          tag: '서술형', title: '서술 3 · 5번', score: 2, max: 6, tone: 'low',
          caseLine: '고른 사례: 도서관 열람실 조용히 하기 규칙',
          rows: [
            { mark: '×', label: '닮은 점', pts: '0/3', text: '**도서관 규칙**과 노키즈존이 **어떤 점이 닮았는지**(예: *조용히 이용하려는 사람 vs 자유롭게 쓰려는 사람의 권리 충돌*)가 빠졌어요.' },
            { mark: '△', label: '주장과 이유', pts: '2/3', text: '아이들에 대한 고정관념 지적은 정말 좋아요! 맨 앞에 **내 주장(찬성 / 반대 / 조율)** 한 마디만 붙여 주세요.' }
          ]
        },
        {
          tag: '논술형', title: '논술 1 · 6번', score: 14, max: 20, tone: 'good',
          rows: [
            { mark: '○', label: '따져 볼 부분', pts: '7/7' },
            { mark: '△', label: '근거·이유 연결', pts: '4/7' },
            { mark: '△', label: '분명한 주장과 이유', pts: '3/6' }
          ],
          praise: '1층·2층 분리 아이디어, 평등권, 엄마들 마음을 헤아리는 시선이 정말 훌륭해요!',
          tip: '마지막 *"공평하게 일주일은 이0"*에서 문장이 끊겨 있어요. **마무리 문장**만 끝까지 채워 주세요.'
        },
        {
          tag: '논술형', title: '논술 2 · 7번', score: 0, max: 20, tone: 'todo',
          pending: '아직 쓰지 않음', pendingNote: '다 쓰고 다시 제출하면 바로 채점해 줄게요!'
        },
        {
          tag: '논술형', title: '논술 3 · 8번', score: 0, max: 20, tone: 'todo',
          pending: '아직 쓰지 않음', pendingNote: '다 쓰고 다시 제출하면 바로 채점해 줄게요!'
        },
        {
          tag: '보너스', title: '★ 보너스 · 학교나 집에서 본 장면', score: 0, max: 3, plus: true, tone: 'todo',
          pending: '아직 쓰지 않음', pendingNote: '선택, 안 써도 감점 없음'
        }
      ]
    }
  };

  var CSS = [
    '*{box-sizing:border-box}',
    'html,body{margin:0}',
    'body{font-family:-apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;background:#f4f6fb;color:#1d2430;-webkit-text-size-adjust:100%;word-break:keep-all;overflow-wrap:anywhere}',
    '.wrap{max-width:1000px;margin:0 auto;padding:calc(12px + env(safe-area-inset-top)) 16px 40px}',
    '.topbar{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:12px}',
    '.topbar a{display:inline-flex;align-items:center;justify-content:center;text-decoration:none;border-radius:14px;font-weight:800;line-height:1.2;padding:11px 16px;font-size:16px;white-space:nowrap}',
    'a.back{background:#fff;border:2px solid #d9dfea;color:#3a4456}',
    'a.retry{background:#3b6fd8;color:#fff;border:2px solid #3b6fd8;box-shadow:0 3px 10px rgba(59,111,216,.28);margin-left:auto}',
    '.hero{display:flex;align-items:center;justify-content:space-between;gap:18px;flex-wrap:wrap;background:#fff;border:2px solid #efe1c6;border-radius:22px;padding:18px 22px;box-shadow:0 2px 12px rgba(20,30,60,.07)}',
    '.hero-main{min-width:0;flex:1 1 420px}',
    '.htitle{font-size:25px;font-weight:900;letter-spacing:-.4px;line-height:1.3}',
    '.hsub{font-size:15.5px;font-weight:600;color:#5a6577;margin-top:4px}',
    '.score-row{display:flex;align-items:baseline;gap:8px;margin-top:6px}',
    '.score-num{font-size:58px;font-weight:900;line-height:1;letter-spacing:-1.5px;color:#b45309}',
    '.score-max{font-size:24px;font-weight:800;color:#7a5c2e}',
    '.break{font-size:16px;font-weight:700;color:#3a4456;margin-top:6px}',
    '.hero-side{flex:0 1 320px;min-width:250px}',
    '.pill{display:inline-block;font-size:14.5px;font-weight:800;padding:7px 13px;border-radius:999px;background:#fff3d6;color:#8a5a00;line-height:1.35}',
    '.pill.pass{background:#e3f6ea;color:#1f7a45}',
    '.bar{position:relative;height:12px;border-radius:8px;background:#e4e8f0;margin-top:14px}',
    '.bar i{display:block;height:100%;border-radius:8px;background:linear-gradient(90deg,#f59e0b,#3b6fd8)}',
    '.bar .goal{position:absolute;top:-5px;bottom:-5px;width:3px;background:#1d2430;border-radius:2px;transform:translateX(-1px)}',
    '.barlbl{display:flex;justify-content:space-between;font-size:13px;font-weight:600;color:#5a6577;margin-top:7px}',
    '.sec-title{display:flex;align-items:center;gap:8px;font-size:20px;font-weight:900;margin:18px 4px 10px}',
    '.sec-title small{font-size:14px;font-weight:600;color:#5a6577}',
    '.cards{display:grid;grid-template-columns:1fr 1fr;gap:14px;align-items:start}',
    '.card{background:#fff;border:2px solid #e7ecf5;border-radius:18px;padding:13px 16px 14px;box-shadow:0 2px 10px rgba(20,30,60,.06)}',
    '.card.good{border-color:#cfe9d8}',
    '.card.mid{border-color:#f3e0b5}',
    '.card.low{border-color:#f6d3cd}',
    '.card.todo{border-color:#e2e6ee;background:#fafbfd;box-shadow:none}',
    '.chead{display:flex;align-items:center;gap:8px;flex-wrap:wrap}',
    '.ctag{font-size:12.5px;font-weight:800;padding:3px 8px;border-radius:8px;background:#eef2fb;color:#2d5bb8;white-space:nowrap}',
    '.card.todo .ctag{background:#e9edf4;color:#5a6577}',
    '.ctitle{font-size:18px;font-weight:900;flex:1;min-width:0;line-height:1.3}',
    '.cscore{font-size:16px;font-weight:900;color:#1d2430;white-space:nowrap;margin-left:auto}',
    '.card.todo .cscore{color:#7b8494}',
    '.case-line{font-size:14.5px;font-weight:700;color:#2d5bb8;background:#f1f6ff;border-radius:10px;padding:7px 10px;margin-top:8px;line-height:1.4}',
    '.rows{margin-top:6px}',
    '.row{display:flex;align-items:flex-start;gap:10px;padding:8px 0;border-top:1px dashed #e8edf5}',
    '.row:first-child{border-top:0}',
    '.mark{flex:none;width:30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:18px;font-weight:900;line-height:1;margin-top:1px}',
    '.mark.ok{background:#e6f6ec;color:#1f8a4c;border:2px solid #9bd4ae}',
    '.mark.mid{background:#fff4d9;color:#a86400;border:2px solid #f0c869}',
    '.mark.bad{background:#fdecea;color:#c0392b;border:2px solid #f1a39b}',
    '.rbody{flex:1;min-width:0}',
    '.rtop{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}',
    '.rlabel{font-size:16px;font-weight:800;color:#1d2430}',
    '.rpts{font-size:14px;font-weight:800;padding:2px 8px;border-radius:8px;background:#eef2f8;color:#3a4456;white-space:nowrap}',
    '.rpts.ok{background:#e6f6ec;color:#1f7a45}',
    '.rpts.mid{background:#fff4d9;color:#8a5a00}',
    '.rpts.bad{background:#fdecea;color:#b42318}',
    '.rtext{font-size:15.5px;line-height:1.52;color:#3a4456;margin-top:3px}',
    '.rtext b{color:#1d2430;font-weight:800}',
    '.rtext em{font-style:normal;color:#2d5bb8;font-weight:700}',
    '.praise{margin-top:8px;background:#f1fbf4;border:1.5px solid #cfe9d8;color:#1f6b3e;font-size:15px;font-weight:700;border-radius:12px;padding:8px 11px;line-height:1.45}',
    '.tip{margin-top:8px;background:#fff8e8;border:1.5px solid #f3e0b5;color:#8a5a00;font-size:15px;font-weight:700;border-radius:12px;padding:8px 11px;line-height:1.45}',
    '.tip em{font-style:normal;color:#b45309;font-weight:800}',
    '.pending{display:flex;align-items:center;gap:9px;flex-wrap:wrap;margin-top:8px;font-size:15px;color:#5a6577;font-weight:600;line-height:1.4}',
    '.pbadge{display:inline-block;background:#e9edf4;color:#5a6577;font-weight:800;border-radius:999px;padding:4px 11px;font-size:14px}',
    '.footnav{display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;margin-top:22px}',
    '.footnav a{display:inline-flex;align-items:center;justify-content:center;text-decoration:none;border-radius:14px;font-weight:800;padding:13px 18px;font-size:16.5px}',
    '.footnav a.retry{padding:14px 22px}',
    '.missing{background:#fff;border:2px solid #f6d3cd;border-radius:18px;padding:20px;text-align:center;font-size:17px;font-weight:700;color:#b42318}',
    '.missing a{color:#2d5bb8}',
    '@media(max-width:720px){',
    '  .cards{grid-template-columns:1fr}',
    '  .htitle{font-size:21px}',
    '  .score-num{font-size:50px}',
    '  .hero{padding:16px 16px;border-radius:20px}',
    '  .topbar a{flex:1 1 auto;padding:11px 12px;font-size:15px}',
    '  .wrap{padding-left:12px;padding-right:12px}',
    '}'
  ].join('\n');

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  // **굵게** / *강조* 만 지원하는 아주 작은 서식
  function rich(s) {
    return esc(s)
      .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
      .replace(/\*([^*]+)\*/g, '<em>$1</em>');
  }
  function markCls(m) { return m === '○' ? 'ok' : (m === '△' ? 'mid' : 'bad'); }
  function qid() {
    var m = /[?&]id=([^&#]+)/.exec(location.search);
    if (!m) return '';
    try { return decodeURIComponent(m[1]); } catch (e) { return m[1]; }
  }
  function barHtml(d) {
    var pct = Math.max(0, Math.min(100, d.score / d.max * 100));
    var goal = Math.max(0, Math.min(100, d.passScore / d.max * 100));
    return '<div class="bar"><i style="width:' + pct.toFixed(1) + '%"></i><span class="goal" style="left:' + goal.toFixed(1) + '%"></span></div>' +
      '<div class="barlbl"><span>내 점수 ' + esc(d.score) + '점</span><span>통과 기준 ' + esc(d.passScore) + '점</span></div>';
  }
  function rowsHtml(item) {
    if (!item.rows || !item.rows.length) return '';
    var h = '<div class="rows">';
    item.rows.forEach(function (r) {
      var mc = markCls(r.mark);
      h += '<div class="row">';
      h += '<span class="mark ' + mc + '" aria-hidden="true">' + esc(r.mark) + '</span>';
      h += '<div class="rbody"><div class="rtop"><span class="rlabel">' + esc(r.label) + '</span>';
      if (r.pts) h += '<span class="rpts ' + mc + '">' + esc(r.pts) + '</span>';
      h += '</div>';
      if (r.text) h += '<div class="rtext">' + rich(r.text) + '</div>';
      h += '</div></div>';
    });
    return h + '</div>';
  }
  function cardHtml(item, idx) {
    var h = '<article class="card ' + esc(item.tone || '') + '" data-item="' + (idx + 1) + '">';
    h += '<div class="chead">';
    if (item.tag) h += '<span class="ctag">' + esc(item.tag) + '</span>';
    h += '<span class="ctitle">' + esc(item.title) + '</span>';
    var sc = (item.plus ? '+' : '') + item.score + ' / ' + item.max + '점';
    h += '<span class="cscore">' + esc(sc) + '</span>';
    h += '</div>';
    if (item.caseLine) h += '<div class="case-line">' + esc(item.caseLine) + '</div>';
    h += rowsHtml(item);
    if (item.praise) h += '<div class="praise">' + rich(item.praise) + '</div>';
    if (item.tip) h += '<div class="tip">' + rich(item.tip) + '</div>';
    if (item.pending) {
      h += '<div class="pending"><span class="pbadge">' + esc(item.pending) + '</span><span>' + rich(item.pendingNote || '') + '</span></div>';
    }
    return h + '</article>';
  }
  function render() {
    var root = document.getElementById('fbapp');
    var id = qid();
    var d = FEEDBACK_DATA[id];
    var style = document.createElement('style');
    style.textContent = CSS;
    document.head.appendChild(style);
    if (!d) {
      root.innerHTML = '<div class="wrap"><div class="missing">채점 결과를 찾지 못했어요. <a href="home.html?kid=2">← 대시보드로 돌아가기</a></div></div>';
      return;
    }
    try { document.title = d.title + ' · 채점 결과'; } catch (e) {}
    var passCls = d.score >= d.passScore ? ' pass' : '';
    var h = '<div class="wrap">';
    h += '<div class="topbar"><a class="back" href="' + esc(d.backUrl) + '">← 대시보드로 돌아가기</a>' +
      '<a class="retry" href="' + esc(d.retryUrl) + '">' + esc(d.retryLabel) + '</a></div>';
    h += '<section class="hero"><div class="hero-main">';
    h += '<div class="htitle">' + esc(d.title) + '</div>';
    h += '<div class="hsub">' + esc(d.subtitle) + '</div>';
    h += '<div class="score-row"><span class="score-num">' + esc(d.score) + '</span><span class="score-max">/ ' + esc(d.max) + '점</span></div>';
    h += '<div class="break">' + esc(d.breakdown) + '</div>';
    h += '</div><div class="hero-side">';
    h += '<span class="pill' + passCls + '">' + esc(d.status) + '</span>';
    h += barHtml(d);
    h += '</div></section>';
    h += '<div class="sec-title">📝 문항별 피드백 <small>' + d.items.length + '개 항목</small></div>';
    h += '<div class="cards">';
    d.items.forEach(function (it, i) { h += cardHtml(it, i); });
    h += '</div>';
    h += '<div class="footnav"><a class="back" href="' + esc(d.backUrl) + '">← 대시보드로 돌아가기</a>' +
      '<a class="retry" href="' + esc(d.retryUrl) + '">' + esc(d.retryLabel) + '</a></div>';
    h += '</div>';
    root.innerHTML = h;
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render);
  else render();
})();
