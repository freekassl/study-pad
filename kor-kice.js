// 2019 평가원(한국교육과정평가원) 중3 국어 [24~26] 극지방 개발(가) vs 보존(나)
// 왼쪽: 지문 + <자료> (따로 스크롤) · 오른쪽: 객관식 3문항 + 애플펜슬 전용 주관식 3문항 + 채점/PNG 저장
// 새 유형 테스트 페이지: 기존 kor.html / kor-pen.js / 대시보드 / 구글 시트는 건드리지 않음.
(function () {
  if (!document.getElementById('korapp')) return;

  var LSK = 'kor-kice-polar-v1';
  var root = document.getElementById('korapp');
  var OPT = ['①', '②', '③', '④', '⑤'];

  // ===== 2019 KICE 중3 국어 [24~26] 원문 =====
  var PASSAGE = {
    ga: [
      '극지방은 적극적으로 개발되어야 한다. 남극이나 북극과 같은 극지방은 경제적으로 매우 높은 가치를 지니고 있기 때문이다. 먼저 극지방에는 수많은 에너지 자원과 수산 자원 등이 있다. 북극 지방에는 전 세계 석유 매장량(천연가스 포함)의 25% 정도가 매장되어 있으며, 남극에도 많은 양의 에너지 자원과 광물 자원이 있는 것으로 알려져 있다. 이뿐만이 아니다. 전 세계 어획이 북극해와 그 부속해 지역에서 상당 부분 이루어질 정도로 극지방에는 풍부한 수산 자원이 있다.',
      '북극을 지나는 뱃길을 개발함으로써 얻는 효과도 매우 크다. 북극 지역의 빙하가 점차 녹으면서 북극해를 지나는 새로운 뱃길이 열리고 있는데, 이 길을 이용하면 동아시아에서 유럽으로 가는 시간이 훨씬 줄어들게 된다. 즉 기존의 인도양 항로를 이용할 때보다 열흘 정도가 단축되는데, 이는 운송 시간뿐만 아니라 비용의 획기적 감소를 가져온다. 극지방을 개발하면 이 길을 통해 여러 가지 경제적 혜택을 얻을 수 있다.'
    ],
    na: [
      '인류가 번성하기 시작하면서, 우리는 얼마나 많은 파괴를 일삼아 왔을까? 우리가 극지방을 개발하지 않고 보존해야 하는 이유는 이런 질문에서 시작한다. 모든 개발은 결국 파괴와 훼손을 전제하기 때문에 극지방을 개발하는 과정은 필연적으로 환경 파괴로 이어질 수밖에 없다. 석유를 채굴하는 과정에서 땅속에 묻혀 있던 엄청난 양의 이산화탄소와 메탄가스가 공기 중으로 바로 배출되는 일이 일어날 수 있는데, 이는 온실 효과를 가속화시킬 것이다. <span class="hl"><b class="sym">㉠</b>또한 예기치 못한 사고로 환경이 오염될 수도 있다.</span>',
      '2018년 극지연구소에서는 북극해의 얼음이 30년 전에 비해 25%밖에 남지 않았다고 밝혔다. 극지방을 개발하게 되면 빙하는 더 줄어들 것이다. 그렇게 되면 그린피스 캠페인 속의 북극곰처럼 생존의 위협 속에 있는 극지방 생물들은 더욱 큰 어려움을 당하게 된다. 남극 생태계에서 중요한 비중을 차지하는 크릴새우의 수도 얼음의 감소와 같은 환경 변화로 인해 수십 년 전에 비해 큰 폭으로 줄었다. 이와 같은 극지방의 생태계 파괴는 극지방만의 문제로 끝나지 않을 것이다.'
    ]
  };

  // 26번 <자료>: 인터넷 게시판 글과 댓글 (원문 그대로, ⓐ~ⓔ 밑줄 포함)
  var JARYO_HTML = ''
    + '<div class="jwin">'
    +   '<div class="jchrome"><span>🗎 자유게시판</span><span>⌂ &gt; 게시판 &gt; 자유게시판</span></div>'
    +   '<div class="jpost">'
    +     '<div class="jpttl">제목: 극지방 개발에 적극적으로 나서자</div>'
    +     '<div class="jpinfo"><span>작성자 <span class="av av0">푸</span>푸른하늘</span><span>조회 39 | 작성일 2019. ○○. ○○.</span></div>'
    +     '<div class="jptxt">극지방은 기회의 땅이다. 오늘 읽은 글 (가)에 따르면 <span class="jm">ⓐ</span><u>북극에는 전 세계 석유 매장량의 절반 이상이 묻혀 있다고 한다.</u> 또, 내가 읽은 책에 따르면 <span class="jm">ⓑ</span><u>전 세계 철광석의 16%가 북극에 매장되어 있다.</u> 나는 우리나라도 극지방 개발에 적극적으로 나서야 한다고 생각한다.</div>'
    +   '</div>'
    +   '<div class="jcmts">'
    +     '<div class="jc"><span class="av av1">참</span><span class="jcn">참새</span>새롭게 알게 되었어요. <span class="jm">ⓒ</span><u>이 글을 제 블로그로 가져가도 될까요?</u></div>'
    +     '<div class="jc re"><span class="ret">↳</span><span class="av av2">천</span><span class="jcn">천둥</span><span class="jm">ⓓ</span><u>그 정도도 몰랐다니, 신문도 안 보시나 봐요.</u></div>'
    +     '<div class="jc"><span class="av av3">노</span><span class="jcn">노을</span><span class="jm">ⓔ</span><u>이제 극지방에 평화밖에 안 남았어요.</u></div>'
    +   '</div>'
    + '</div>';

  // ===== 객관식 3문항 (원문 24~26번, 정답: 24④ 25⑤ 26④) =====
  var MCQ = [
    {
      id: 'q1', no: 1, orig: '원문 24번', tag: '객관적 독해',
      stem: '(가)와 (나)를 비교한 내용으로 가장 적절한 것은?',
      opts: [
        '(가)는 감성적 측면에서, (나)는 이성적 측면에서 바라보고 있다.',
        '(가)는 자연적 측면에서, (나)는 기술적 측면에서 바라보고 있다.',
        '(가)는 개인적 차원에서, (나)는 사회적 차원에서 바라보고 있다.',
        '(가)는 경제적 관점에서, (나)는 환경적 관점에서 바라보고 있다.',
        '(가)는 절대적 관점에서, (나)는 상대적 관점에서 바라보고 있다.'
      ],
      ans: '④',
      why: '(가)는 석유·천연가스, 수산 자원, 뱃길이 열려 줄어드는 운송 시간과 비용 같은 ‘경제적 혜택’을 앞세워요. (나)는 석유 채굴 중 온실가스 배출, 빙하 감소, 생태계 파괴 같은 ‘환경 문제’를 앞세우죠. 그래서 (가)는 경제적 관점, (나)는 환경적 관점에서 바라보고 있어요.'
    },
    {
      id: 'q2', no: 2, orig: '원문 25번', tag: '논증',
      stem: '㉠을 뒷받침할 수 있는 근거로 가장 적절한 것은?',
      opts: [
        '현재 남극의 빙하는 1990년대 중반에 비해 4배나 빠른 속도로 녹고 있다.',
        '극지방 개발을 둘러싸고 여러 국가들 간의 영유권 분쟁이 벌어지고 있다.',
        '북극 지역에서 발견된 석유와 천연가스의 경제적 가치는 약 172조 달러에 이른다.',
        '북극은 철, 석탄, 니켈, 아연, 금과 같은 다양한 광물 자원을 대량으로 보유하고 있다.',
        '혹독한 기후를 견디지 못한 송유관에서 석유가 새어 나와 토양을 오염시키는 일이 자주 발생한다.'
      ],
      ans: '⑤',
      why: '㉠은 “예기치 못한 사고로 환경이 오염될 수도 있다”는 말이에요. ⑤는 송유관에서 석유가 새어 나와 토양을 오염시키는 ‘사고’라서 ㉠을 바로 뒷받침해요. ①~④는 빙하 속도, 영유권 분쟁, 경제적 가치, 광물 자원에 대한 내용이라 ㉠과 직접 이어지지 않아요.'
    },
    {
      id: 'q3', no: 3, orig: '원문 26번', tag: '쓰기 윤리',
      stem: '<자료>는 인터넷 게시판에 학생이 작성한 글과 댓글이다. ‘쓰기 윤리’의 관점에서 ⓐ~ⓔ를 평가한 내용으로 적절하지 않은 것은?',
      opts: [
        'ⓐ: 자신의 주장을 강조하기 위해서 사실을 과장하고 있다.',
        'ⓑ: 근거 자료의 정확한 출처를 밝히지 않고 있다.',
        'ⓒ: 글을 가져가는 것에 대해 작성자의 허락을 구하고 있다.',
        'ⓓ: 상대를 존중하며 잘못된 점을 지적하고 있다.',
        'ⓔ: 확인되지 않은 정보를, 근거를 제시하지 않고 사실인 것처럼 말하고 있다.'
      ],
      ans: '④',
      why: 'ⓓ “그 정도도 몰랐다니, 신문도 안 보시나 봐요.”는 상대를 깎아내리는 말투라서 ‘상대를 존중하며 잘못된 점을 지적하고 있다’는 평가는 맞지 않아요. 나머지는 모두 맞는 평가예요. ⓐ는 과장, ⓑ는 출처를 밝히지 않음, ⓒ는 작성자에게 허락 구하기, ⓔ는 확인되지 않은 정보를 사실처럼 말하기예요.'
    }
  ];

  // ===== 주관식 3문항 (애플펜슬 전용 필기) =====
  var SUBJ = [
    {
      id: 's4', no: 4, tag: '비판적 사고', sub: '모순 찾기',
      prompt: '(가)는 북극의 빙하가 녹아 북극해 뱃길이 열려 경제적 혜택을 얻을 수 있다고 했어요. (나)의 내용과 함께 읽었을 때, (가)의 주장에는 어떤 아이러니(모순)가 있을까요? 내 말로 2~3문장 써 보세요.'
    },
    {
      id: 's5', no: 5, tag: '토론 · 창의적 대안', sub: '',
      prompt: '내가 국제 회의 대표라면 ‘무조건 개발’도 ‘무조건 금지’도 아닌 제3의 규칙을 딱 하나 만든다면 무엇일까요? 그 규칙이 (가)와 (나) 쪽의 걱정을 각각 어떻게 줄여 주는지 함께 써 보세요.'
    },
    {
      id: 's6', no: 6, tag: '대화 · 공감', sub: '',
      prompt: '3번 댓글에서 천둥이가 쓴 ‘그 정도도 몰랐다니, 신문도 안 보시나 봐요.’를 본 참새가 기분 나빠하지 않으면서도 사실이 바로잡히도록, 상대 마음을 배려한 답글을 직접 써 보세요.'
    }
  ];

  // ===== 상태 =====
  function defaultState() {
    return { v: 1, fs: 18, pick: {}, strokes: { s4: [], s5: [], s6: [] }, submitted: false };
  }
  function loadState() {
    var s = null;
    try { s = JSON.parse(localStorage.getItem(LSK) || 'null'); } catch (e) {}
    var d = defaultState();
    if (!s || typeof s !== 'object') return d;
    if (typeof s.fs === 'number' && s.fs >= 15 && s.fs <= 24) d.fs = Math.round(s.fs);
    if (s.pick && typeof s.pick === 'object') {
      ['q1', 'q2', 'q3'].forEach(function (k) { if (OPT.indexOf(s.pick[k]) >= 0) d.pick[k] = s.pick[k]; });
    }
    if (s.strokes && typeof s.strokes === 'object') {
      ['s4', 's5', 's6'].forEach(function (id) {
        if (Array.isArray(s.strokes[id])) {
          d.strokes[id] = s.strokes[id].filter(function (st) {
            return st && st.kind === 'pen' && Array.isArray(st.pts) && st.pts.length;
          });
        }
      });
    }
    d.submitted = !!s.submitted;
    return d;
  }
  function save() { try { localStorage.setItem(LSK, JSON.stringify(ST)); } catch (e) {} }
  function strokesOf(id) {
    return (ST.strokes[id] || []).filter(function (s) { return s && s.kind === 'pen' && s.pts && s.pts.length; });
  }

  var ST = loadState();

  // ===== 필기(애플펜슬 전용) 공통 =====
  var MODE = 'pen';                  // 'pen' | 'erase'
  var PEN_W = 2.8 / 260;             // 펜 굵기(칸 높이 1 기준)
  var ERASE_R = 14;                  // 지우개 반경(css px)
  var penDown = 0, lastPenTime = 0;  // 손바닥 거르기용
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

  // ===== 화면 뼈대 =====
  function skeleton() {
    var h = '<div class="kx">'
      + '<div class="bar">'
      +   '<a class="home" href="home.html">← 주말 미션</a>'
      +   '<h1>📝 극지방 개발 vs 보존</h1>'
      +   '<span class="tag">2019 평가원 중3 국어 · [24~26] 대립형 비문학</span>'
      +   '<span class="testnote">※ 새 유형 테스트 페이지 (기존 국어·대시보드는 변경 없음)</span>'
      + '</div>'
      + '<div class="main">'
      +   '<div class="left">'
      +     '<div class="ltool"><span>글자 크기</span>'
      +       '<button type="button" class="fsbt" id="fsDown" aria-label="글자 작게">A−</button>'
      +       '<span class="fsval" id="fsVal">18px</span>'
      +       '<button type="button" class="fsbt" id="fsUp" aria-label="글자 크게">A+</button>'
      +       '<span class="srcmini">출처: 한국교육과정평가원(KICE) 2019년 국가수준 학업성취도 평가 중3 국어 24~26번</span>'
      +     '</div>'
      +     '<div class="lscroll" id="lscroll"></div>'
      +   '</div>'
      +   '<div class="right" id="right"></div>'
      + '</div></div>';
    root.innerHTML = h;
    document.getElementById('lscroll').innerHTML = leftHtml();

    document.getElementById('fsDown').onclick = function () { setFontSize(ST.fs - 1); };
    document.getElementById('fsUp').onclick = function () { setFontSize(ST.fs + 1); };
    var jt = document.getElementById('jtog');
    if (jt) jt.onclick = function () {
      var b = document.getElementById('jbody');
      var hid = b.style.display === 'none';
      b.style.display = hid ? '' : 'none';
      jt.textContent = hid ? '접기 ▴' : '펼치기 ▾';
      jt.setAttribute('aria-expanded', hid ? 'true' : 'false');
    };
    setFontSize(ST.fs);
  }

  function leftHtml() {
    var h = '<div class="phead">'
      + '<span class="tag big">2019 평가원 중3 국어 · [24~26] 대립형 비문학</span>'
      + '<div class="pttl">[24~26] 다음 글을 읽고 물음에 답하시오.</div>'
      + '</div>';
    h += '<div class="pbox">'
      + '<div class="plabel">(가)</div><div class="pass">' + PASSAGE.ga.map(function (p) { return '<p>' + p + '</p>'; }).join('') + '</div>'
      + '<div class="plabel na">(나)</div><div class="pass">' + PASSAGE.na.map(function (p) { return '<p>' + p + '</p>'; }).join('') + '</div>'
      + '</div>';
    h += '<div class="jaryo" id="jaryo">'
      + '<div class="jbar"><span class="jttl">〈자 료〉 · 3번 문제의 인터넷 게시판 글과 댓글</span><button type="button" id="jtog" aria-expanded="true">접기 ▴</button></div>'
      + '<div id="jbody">' + JARYO_HTML + '</div>'
      + '</div>';
    h += '<div class="lfoot">출처: 한국교육과정평가원(KICE) 2019년 국가수준 학업성취도 평가 중학교 3학년 국어 [24~26] · 지문과 문제 원문 그대로</div>';
    return h;
  }

  function setFontSize(v) {
    ST.fs = Math.max(15, Math.min(24, Math.round(v)));
    var ls = document.getElementById('lscroll');
    if (ls) ls.style.setProperty('--pfs', ST.fs + 'px');
    var fv = document.getElementById('fsVal');
    if (fv) fv.textContent = ST.fs + 'px';
    save();
  }

  // ===== 오른쪽(문제) 렌더 =====
  function answeredCount() {
    var n = 0;
    MCQ.forEach(function (q) { if (ST.pick[q.id]) n++; });
    SUBJ.forEach(function (s) { if (strokesOf(s.id).length) n++; });
    return n;
  }

  function mcqHtml(q) {
    var pick = ST.pick[q.id] || '';
    var sub = !!ST.submitted;
    var good = pick && pick === q.ans;
    var h = '<div class="card qcard" id="card_' + q.id + '">';
    h += '<div class="qhead"><span class="qno">' + q.no + '</span><span class="qorig">' + q.orig + '</span><span class="qtag">' + q.tag + '</span>';
    if (sub && pick) h += '<span class="qm ' + (good ? 'o">✓ 정답' : 'x">✗ 오답') + '</span>';
    h += '</div>';
    h += '<div class="qstem">' + q.stem + '</div>';
    h += '<div class="opts">';
    q.opts.forEach(function (t, i) {
      var o = OPT[i];
      var cls = 'opt';
      if (pick === o) cls += ' sel';
      if (sub && pick) {
        if (o === q.ans) cls += ' ans';
        else if (pick === o) cls += ' bad';
      }
      h += '<button type="button" class="' + cls + '" data-q="' + q.id + '" data-o="' + o + '">'
        + '<span class="oc">' + o + '</span><span class="ot">' + t + '</span>';
      if (sub && o === q.ans) h += '<span class="obadge okb">정답</span>';
      else if (sub && pick === o) h += '<span class="obadge nob">내 답</span>';
      h += '</button>';
    });
    h += '</div>';
    if (sub) {
      if (good) h += '<div class="expl eo"><b>⭕ 맞았어요!</b>' + q.why + '</div>';
      else if (pick) h += '<div class="expl ex"><b>✗ 다시 확인해 봐요 — 정답은 ' + q.ans + '</b>' + q.why + '</div>';
      else h += '<div class="expl ex"><b>✗ 안 고른 문제예요 — 정답은 ' + q.ans + '</b>' + q.why + '</div>';
    }
    h += '</div>';
    return h;
  }

  function subjHtml(s) {
    var n = strokesOf(s.id).length;
    var h = '<div class="card scard" id="card_' + s.id + '">';
    h += '<div class="qhead"><span class="qno sub">' + s.no + '</span><span class="qtag lit">' + s.tag + '</span>'
      + (s.sub ? '<span class="qtag">' + s.sub + '</span>' : '')
      + '<span class="qm ' + (n ? 'o' : 'none') + '" id="badge_' + s.id + '">' + (n ? '✍️ 작성 완료' : '아직 안 씀') + '</span></div>';
    h += '<div class="qstem sp">' + s.prompt + '</div>';
    h += '<div class="penwrap"><canvas id="cv_' + s.id + '" role="img" aria-label="' + s.no + '번 손글씨 답안 칸"></canvas></div>';
    h += '<div class="pentools" data-tools="' + s.id + '">'
      + '<button type="button" data-act="pen" data-pad="' + s.id + '">✏️ 펜</button>'
      + '<button type="button" data-act="erase" data-pad="' + s.id + '">🧽 지우개</button>'
      + '<button type="button" data-act="undo" data-pad="' + s.id + '">↶ 되돌리기</button>'
      + '<button type="button" data-act="clear" data-pad="' + s.id + '">전체 지우기</button>'
      + '<span class="pstat" id="stat_' + s.id + '"></span>'
      + '</div>';
    h += '<div class="penhint">애플펜슬(펜)으로만 써져요 · 손가락으로는 위아래 스크롤</div>';
    h += '</div>';
    return h;
  }

  function resultHtml() {
    var ok = 0, rows = '';
    MCQ.forEach(function (q) {
      var p = ST.pick[q.id] || '';
      var good = p === q.ans; if (good) ok++;
      rows += '<div class="rrow ' + (good ? 'ok' : 'no') + '"><span class="rn">' + q.no + '번</span>'
        + '<span class="rp">' + (p ? '내 답 ' + p : '안 고름') + '</span>'
        + '<span class="rc">' + (good ? '✓ 맞음' : '✗ 정답 ' + q.ans) + '</span></div>';
    });
    var sdone = SUBJ.filter(function (s) { return strokesOf(s.id).length > 0; }).length;
    return '<div class="result" id="result">'
      + '<div class="rbig"><span>객관식 즉시 채점 결과</span><b class="' + (ok === 3 ? 'allok' : '') + '">' + ok + ' / 3</b></div>'
      + rows
      + '<div class="rsubj">주관식: 3문항 중 <b>' + sdone + '문항</b> 작성 ✍️ '
      + (sdone < 3 ? '— 아직 안 쓴 칸이 있어요.' : '— 3칸 모두 썼어요. 아래 PNG로 모아 볼 수 있어요.') + '</div>'
      + '</div>';
  }

  function submitHtml() {
    var h = '<div class="card fcard" id="rescard">';
    h += '<div class="ftitle">📊 채점 · 결과 보기</div>';
    h += '<div class="fdesc">객관식 3문항은 바로 채점돼요. 주관식 3문항은 손글씨로 쓴 뒤, 선생님·부모님과 함께 이야기해 보세요.</div>';
    h += '<div class="fmiss" id="fmiss"></div>';
    h += '<button type="button" class="go" id="btnGrade">' + (ST.submitted ? '↻ 다시 채점 · 결과 새로 보기' : '채점 · 결과 보기') + '</button>';
    if (ST.submitted) h += resultHtml();
    h += '<button type="button" class="go gray" id="btnPng">🖼️ 내 답안 이미지(PNG) 합쳐서 저장 / 확인</button>';
    h += '<div id="expArea"></div>';
    h += '<div class="fnote">※ 새 유형 테스트 페이지 (기존 국어·대시보드는 변경 없음) · 이 페이지의 답안은 이 기기(브라우저)에만 저장되는 시험용이에요.</div>';
    h += '</div>';
    return h;
  }

  function renderRight() {
    var rt = document.getElementById('right');
    if (!rt) return;
    var y = rt.scrollTop;
    var done = answeredCount();
    var h = '';
    h += '<div class="rprog" id="rprog"><div class="rprogtop"><b>진행 · 자동 저장됨</b><span id="progTxt">' + done + ' / 6 완료</span></div>'
      + '<div class="pbar"><i id="pfill" style="width:' + Math.round(done / 6 * 100) + '%"></i></div></div>';

    h += '<div class="sect"><span class="sectn">Section A</span><b>객관식 3문항</b><small>원문 그대로 — 객관적 독해 · 논증 · 쓰기 윤리</small></div>';
    MCQ.forEach(function (q) { h += mcqHtml(q); });

    h += '<div class="sect"><span class="sectn">Section B</span><b>주관식 3문항</b><small>애플펜슬 전용 필기 칸 — 비판 · 창의 · 공감 대화</small></div>';
    SUBJ.forEach(function (s) { h += subjHtml(s); });

    h += submitHtml();
    rt.innerHTML = h;

    // 선택지 버튼
    rt.querySelectorAll('.opt').forEach(function (bt) {
      bt.onclick = function () {
        var qid = bt.getAttribute('data-q'), o = bt.getAttribute('data-o');
        ST.pick[qid] = (ST.pick[qid] === o) ? '' : o;
        save();
        renderRight();
      };
    });
    // 채점 버튼
    var bg = document.getElementById('btnGrade');
    if (bg) bg.onclick = onGrade;
    // PNG 버튼
    var bp = document.getElementById('btnPng');
    if (bp) bp.onclick = onPng;
    // 필기 칸·도구
    PADS = {};
    SUBJ.forEach(function (s) { initPad(s.id); });
    rt.querySelectorAll('.pentools [data-act]').forEach(function (bt) {
      bt.onclick = function () {
        var act = bt.getAttribute('data-act'), id = bt.getAttribute('data-pad');
        if (act === 'pen') { MODE = 'pen'; syncMode(); }
        else if (act === 'erase') { MODE = 'erase'; syncMode(); }
        else if (act === 'undo') {
          var st = UNDO[id]; if (!st || !st.length) return;
          ST.strokes[id] = st.pop().slice(); save();
          var pd = PADS[id]; if (pd) pd.redraw();
          updatePadUI(id); updateProgress();
        } else if (act === 'clear') {
          if (!strokesOf(id).length) return;
          if (!confirm('이 칸을 전부 지울까요?')) return;
          var hh = UNDO[id] = UNDO[id] || []; hh.push(ST.strokes[id].slice()); if (hh.length > 60) hh.shift();
          ST.strokes[id] = []; save();
          var pd2 = PADS[id]; if (pd2) pd2.redraw();
          updatePadUI(id); updateProgress();
        }
      };
    });
    syncMode();
    SUBJ.forEach(function (s) { updatePadUI(s.id); });
    updateProgress();
    rt.scrollTop = y;
  }

  function syncMode() {
    document.querySelectorAll('.pentools [data-act="pen"]').forEach(function (b) { b.classList.toggle('on', MODE === 'pen'); });
    document.querySelectorAll('.pentools [data-act="erase"]').forEach(function (b) { b.classList.toggle('on', MODE === 'erase'); });
  }

  function updatePadUI(id) {
    var n = strokesOf(id).length;
    var st = document.getElementById('stat_' + id);
    if (st) st.textContent = n ? ('✍️ ' + n + '획 썼어요') : '아직 안 씀';
    var b = document.getElementById('badge_' + id);
    if (b) { b.className = 'qm ' + (n ? 'o' : 'none'); b.textContent = n ? '✍️ 작성 완료' : '아직 안 씀'; }
  }

  function updateProgress() {
    var n = answeredCount();
    var t = document.getElementById('progTxt'); if (t) t.textContent = n + ' / 6 완료';
    var f = document.getElementById('pfill'); if (f) f.style.width = Math.round(n / 6 * 100) + '%';
    var m = document.getElementById('fmiss');
    if (m) {
      var miss = [];
      MCQ.forEach(function (q) { if (!ST.pick[q.id]) miss.push(q.no + '번'); });
      SUBJ.forEach(function (s) { if (!strokesOf(s.id).length) miss.push(s.no + '번'); });
      m.textContent = miss.length ? ('남은 문제: ' + miss.join(', ')) : '6문항 모두 풀었어요! 🎉';
    }
  }

  // ===== 필기 칸 초기화 =====
  function initPad(id) {
    var canvas = document.getElementById('cv_' + id);
    if (!canvas) return;
    if (!ST.strokes[id]) ST.strokes[id] = [];
    var pad = { id: id, canvas: canvas, cw: 0, ch: 0, dpr: 1, pid: null, erasing: false, eraseChanged: false, touchScroll: {} };
    PADS[id] = pad;

    pad.redraw = function () {
      if (!canvas.width || !canvas.height) return;
      var ctx = canvas.getContext('2d');
      ctx.setTransform(pad.dpr, 0, 0, pad.dpr, 0, 0);
      ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, pad.cw, pad.ch);
      // 옅은 줄 노트 선
      ctx.strokeStyle = '#e6ebf2'; ctx.lineWidth = 1;
      for (var y = 52; y < pad.ch - 8; y += 52) { ctx.beginPath(); ctx.moveTo(0, y + 0.5); ctx.lineTo(pad.cw, y + 0.5); ctx.stroke(); }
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
      if (e.pointerType !== 'pen') {
        // 펜으로 쓰는 중이거나 막 뗀 뒤 600ms 안에 닿은 손은 손바닥으로 보고 무시
        var palm = penDown > 0 || (Date.now() - lastPenTime) < 600;
        if (e.pointerType === 'touch' && !palm && pad.touchScroll[e.pointerId] === undefined) pad.touchScroll[e.pointerId] = e.clientY;
        e.preventDefault();
        return;
      }
      if (pad.pid !== null) { e.preventDefault(); return; }
      penDown++; lastPenTime = Date.now();
      pad.pid = e.pointerId;
      try { canvas.setPointerCapture(e.pointerId); } catch (x) {}
      var p = pos(e), r = canvas.getBoundingClientRect();
      if (MODE === 'erase') {
        pad.erasing = true; pad.eraseChanged = false;
        snap(); eraseAt(p); pad.redraw();
      } else {
        snap();
        ST.strokes[id].push({ kind: 'pen', color: '#111111', w: PEN_W, ar: (r.width || 1) / (r.height || 1), pts: [p] });
        pad.redraw();
      }
      e.preventDefault();
    });

    canvas.addEventListener('pointermove', function (e) {
      if (pad.touchScroll[e.pointerId] !== undefined) {
        if (penDown > 0 || (Date.now() - lastPenTime) < 600) { delete pad.touchScroll[e.pointerId]; return; }
        var rtEl = document.getElementById('right');
        if (rtEl) rtEl.scrollTop += pad.touchScroll[e.pointerId] - e.clientY;
        pad.touchScroll[e.pointerId] = e.clientY;
        e.preventDefault();
        return;
      }
      if (e.pointerType !== 'pen' || e.pointerId !== pad.pid) return;
      lastPenTime = Date.now();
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
      e.preventDefault();
    });

    function end(e) {
      if (pad.touchScroll[e.pointerId] !== undefined) { delete pad.touchScroll[e.pointerId]; return; }
      if (e.pointerId !== pad.pid) return;
      if (e.pointerType === 'pen') { penDown = Math.max(0, penDown - 1); lastPenTime = Date.now(); }
      if (pad.erasing) {
        if (!pad.eraseChanged) { var hh = UNDO[id]; if (hh && hh.length) hh.pop(); }
        else save();
      } else save();
      pad.pid = null; pad.erasing = false; pad.eraseChanged = false;
      updatePadUI(id); updateProgress();
    }
    canvas.addEventListener('pointerup', end);
    canvas.addEventListener('pointercancel', end);
    canvas.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  }

  var RPT = null;
  function padResizeAll() {
    Object.keys(PADS).forEach(function (id) { var p = PADS[id]; if (p && p.canvas && p.canvas.isConnected) p.resize(); });
  }
  window.addEventListener('resize', function () { clearTimeout(RPT); RPT = setTimeout(padResizeAll, 150); });
  window.addEventListener('orientationchange', function () { setTimeout(padResizeAll, 250); });

  // ===== 채점 =====
  function onGrade() {
    var miss = [];
    MCQ.forEach(function (q) { if (!ST.pick[q.id]) miss.push(q.no + '번'); });
    SUBJ.forEach(function (s) { if (!strokesOf(s.id).length) miss.push(s.no + '번'); });
    if (miss.length && !ST.submitted) {
      if (!confirm('아직 안 푼 문제가 있어요: ' + miss.join(', ') + '\n\n그래도 채점하고 결과를 볼까요?')) return;
    }
    ST.submitted = true; save();
    renderRight();
    var r = document.getElementById('result');
    if (r) { try { r.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) { r.scrollIntoView(); } }
  }

  // ===== 답안 PNG 합본 =====
  var lastPngUrl = null;
  function fmtNow() {
    var d = new Date();
    function p(n) { return ('0' + n).slice(-2); }
    return d.getFullYear() + '. ' + p(d.getMonth() + 1) + '. ' + p(d.getDate()) + '. ' + p(d.getHours()) + ':' + p(d.getMinutes());
  }
  function ymd() {
    var d = new Date();
    function p(n) { return ('0' + n).slice(-2); }
    return '' + d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate());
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
  function buildCombinedPng() {
    var W = 1000, PX = 40;
    var F = '-apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif';
    var scratch = document.createElement('canvas').getContext('2d');
    var items = [], y = 0;

    function addText(text, font, color, lh, after) {
      var lines = wrapLines(scratch, text, W - PX * 2, font);
      items.push({ t: 'text', lines: lines, font: font, color: color, lh: lh, y: y });
      y += lines.length * lh + (after || 0);
    }
    function addPad(s) {
      items.push({ t: 'head', text: s.no + '번 · ' + s.tag + (s.sub ? ' (' + s.sub + ')' : ''), y: y });
      y += 42;
      var lines = wrapLines(scratch, s.prompt, W - PX * 2, '23px ' + F);
      items.push({ t: 'text', lines: lines, font: '23px ' + F, color: '#33405a', lh: 33, y: y });
      y += lines.length * 33 + 12;
      var strokes = strokesOf(s.id);
      var box = { t: 'box', x: PX, y: y, w: W - PX * 2, h: 110, strokes: [], text: '' };
      if (!strokes.length) {
        box.text = '아직 쓰지 않음';
      } else {
        var minU = 1e9, minV = 1e9, maxU = -1e9, maxV = -1e9;
        strokes.forEach(function (st) {
          st.pts.forEach(function (p) {
            if (p.u < minU) minU = p.u; if (p.u > maxU) maxU = p.u;
            if (p.v < minV) minV = p.v; if (p.v > maxV) maxV = p.v;
          });
        });
        var bw = Math.max(maxU - minU, 0.06), bh = Math.max(maxV - minV, 0.06);
        var aw = W - PX * 2 - 40, mh = 360;
        var k = Math.min(aw / bw, mh / bh, 620);
        box.k = k; box.minU = minU; box.minV = minV; box.strokes = strokes;
        box.dw = bw * k; box.aw = aw;
        box.h = Math.max(120, Math.round(bh * k + 60));
      }
      items.push(box);
      y += box.h + 26;
    }

    addText('2019 평가원 중3 국어 [24~26] 극지방 개발 vs 보존', 'bold 32px ' + F, '#1d2430', 44, 6);
    addText('내 손글씨 답안 (주관식 4~6번) · ' + fmtNow(), '21px ' + F, '#5a6577', 30, 10);
    var objLine = '객관식: ';
    if (ST.submitted) {
      var ok = 0, parts = [];
      MCQ.forEach(function (q) {
        var p = ST.pick[q.id] || '', g = p === q.ans; if (g) ok++;
        parts.push(q.no + '번 ' + (p || '안 고름') + (g ? ' ✓' : ' ✗(정답 ' + q.ans + ')'));
      });
      objLine += ok + ' / 3   (' + parts.join(' · ') + ')';
    } else objLine += '아직 채점 전';
    addText(objLine, '23px ' + F, '#2d5bb8', 34, 18);

    SUBJ.forEach(addPad);
    addText('출처: 한국교육과정평가원 2019년 국가수준 학업성취도 평가 중3 국어 [24~26] · study-pad 테스트 페이지', '18px ' + F, '#7a8499', 26, 0);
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
        ctx.font = 'bold 28px ' + F; ctx.fillStyle = '#1d2430';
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
            var pts = s.pts, w0 = s.w || PEN_W;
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

  function onPng() {
    var area = document.getElementById('expArea');
    if (!area) return;
    var anyStroke = SUBJ.some(function (s) { return strokesOf(s.id).length > 0; });
    if (!anyStroke) { alert('아직 손글씨로 쓴 답안이 없어요. 주관식 4~6번 칸에 먼저 써 줘.'); return; }
    var c = buildCombinedPng();
    var fname = '국어_극지방_답안_' + ymd() + '.png';
    c.toBlob(function (blob) {
      if (!blob) { alert('이미지를 만들지 못했어요.'); return; }
      if (lastPngUrl) { try { URL.revokeObjectURL(lastPngUrl); } catch (e) {} }
      lastPngUrl = URL.createObjectURL(blob);
      area.innerHTML = '<div class="expwrap">'
        + '<div class="expbar"><a class="go dlbtn" id="dlPng" href="' + lastPngUrl + '" download="' + fname + '">⬇︎ PNG 저장 (' + fname + ')</a></div>'
        + '<img class="expimg" id="expImg" src="' + lastPngUrl + '" alt="주관식 손글씨 답안 합본">'
        + '<div class="penhint">아이패드에서는 이미지를 길게 눌러 ‘사진 앱에 저장’을 눌러도 돼요. 안 쓰고 비운 칸은 “아직 쓰지 않음”으로 들어가요.</div>'
        + '</div>';
      var wrap = document.getElementById('expArea');
      if (wrap && wrap.scrollIntoView) { try { wrap.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (e) {} }
    }, 'image/png');
  }

  // ===== 스타일 =====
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
    '.testnote{margin-left:auto;background:#fff3d6;color:#7a4b00;font-size:12.5px;font-weight:700;padding:5px 10px;border-radius:10px;line-height:1.3}',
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
    '.sect{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap;margin:14px 2px 8px}',
    '.sect .sectn{font-size:12.5px;font-weight:900;color:#fff;background:#1d2430;padding:2px 8px;border-radius:10px;letter-spacing:.02em}',
    '.sect b{font-size:17px}',
    '.sect small{font-size:12.5px;color:#5a6577}',
    '.card{background:#fff;border-radius:16px;padding:14px 14px 16px;box-shadow:0 2px 8px rgba(20,30,60,.07);border:3px solid transparent;margin-bottom:12px}',
    '.qhead{display:flex;align-items:center;gap:7px;flex-wrap:wrap;margin-bottom:8px}',
    '.qno{display:inline-flex;align-items:center;justify-content:center;min-width:30px;height:30px;border-radius:50%;background:#1d2430;color:#fff;font-size:16px;font-weight:900;padding:0 6px}',
    '.qno.sub{background:#2d5bb8}',
    '.qorig{font-size:12.5px;font-weight:700;color:#5a6577}',
    '.qtag{font-size:12.5px;font-weight:800;padding:3px 9px;border-radius:12px;background:#eaf0fc;color:#2d5bb8}',
    '.qtag.lit{background:#fdeef3;color:#b0305a}',
    '.qm{margin-left:auto;font-size:12.5px;font-weight:800;padding:3px 9px;border-radius:12px;white-space:nowrap}',
    '.qm.o{background:#e8f7ed;color:#1e6b3a}',
    '.qm.x{background:#fdecec;color:#9c1f1f}',
    '.qm.none{background:#f1f3f7;color:#6a7488}',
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
    '.penwrap{position:relative;border:2px solid #cfd6e3;border-radius:12px;background:#fff;overflow:hidden;margin-top:6px}',
    '.penwrap canvas{display:block;width:100%;height:280px;background:#fff;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}',
    '.pentools{display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-top:6px}',
    '.pentools button{font:inherit;font-size:14px;font-weight:700;padding:7px 12px;border-radius:12px;border:2px solid #d2d9e5;background:#fff;color:#1d2430}',
    '.pentools button.on{border-color:#1d2430;background:#1d2430;color:#fff}',
    '.pstat{margin-left:auto;font-size:12.5px;font-weight:800;color:#2d5bb8;white-space:nowrap}',
    '.penhint{font-size:12.5px;color:#7a8499;margin-top:5px;line-height:1.4}',
    '.fcard{border-color:#d2d9e5}',
    '.ftitle{font-size:18px;font-weight:900;margin-bottom:4px}',
    '.fdesc{font-size:13.5px;color:#5a6577;line-height:1.5;margin-bottom:6px}',
    '.fmiss{font-size:13.5px;font-weight:800;color:#a35d00;margin:2px 0}',
    'button.go{width:100%;border:0;border-radius:14px;background:#1d2430;color:#fff;font-size:18px;font-weight:800;padding:13px;margin-top:10px;font-family:inherit}',
    'button.go.gray{background:#e4e8ef;color:#1d2430}',
    '.result{margin-top:12px;padding:12px 13px;border-radius:14px;background:#f6f8fc;border:2px solid #dde3ec}',
    '.rbig{font-size:16px;font-weight:800;display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;gap:8px}',
    '.rbig b{font-size:24px;color:#b0305a}',
    '.rbig b.allok{color:#1e8a45}',
    '.rrow{display:flex;gap:8px;align-items:center;font-size:15px;font-weight:700;padding:6px 8px;border-radius:10px;margin-top:4px}',
    '.rrow.ok{background:#e8f7ed;color:#1e5b35}',
    '.rrow.no{background:#fdecec;color:#8a1c1c}',
    '.rrow .rn{min-width:44px}',
    '.rrow .rp{flex:1}',
    '.rrow .rc{font-weight:900}',
    '.rsubj{margin-top:8px;font-size:14px;color:#33405a;line-height:1.5}',
    '.expwrap{margin-top:12px}',
    '.expbar{display:flex;align-items:center;gap:10px;flex-wrap:wrap}',
    'a.go.dlbtn{display:block;text-decoration:none;text-align:center;width:100%;padding:12px 16px;font-size:16px;margin-top:0;border-radius:14px;background:#2d5bb8;color:#fff;font-weight:800}',
    '.expimg{display:block;width:100%;height:auto;border-radius:12px;border:2px solid #cfd6e3;background:#fff;margin-top:10px}',
    '.fnote{margin-top:12px;font-size:12.5px;color:#7a8499;line-height:1.5;border-top:1px dashed #d2d9e5;padding-top:8px}',
    '@media (max-width:819px){',
    '  .main{flex-direction:column}',
    '  .left{flex:0 0 46vh;border-right:0;border-bottom:2px solid #d6dce6}',
    '  .testnote{margin-left:0}',
    '  .ltool .srcmini{display:none}',
    '  .penwrap canvas{height:240px}',
    '}'
  ].join('\n');

  var st0 = document.createElement('style'); st0.textContent = CSS; document.head.appendChild(st0);
  skeleton();
  renderRight();
})();
