// 국어 · 여왕이 된 이유 (EBS 초등 문해력 [7~9] 인문) (100점 · 80점 통과) · kor-tanso.js 를 틀로 만듦
// kor-tanso.js 와 같은 화면: 왼쪽 지문 · 오른쪽 문제 · 펜 필기 · 자동 저장 · 제출.
// 지문(EBS [7~9] 인문)과 5지선다 정답은 이 파일에 그대로 들어 있어 들어가자마자 지문이 보인다. 쓰기 문제의 정답은 이 파일에 없다.
(function () {
  if (!document.getElementById('korapp')) return;
  var root = document.getElementById('korapp');
  var SECRET = {
    passage: [
      "인류의 기나긴 역사에서 여왕이 나라를 [다스린] 경우는 극히 드물다. 우리나라만 해도 삼국 시대 신라에만 [유일하게] 여왕이 있었다. 바로 선덕 여왕, 진덕 여왕, 진성 여왕이다.",
      "그렇다면 신라에서는 어떻게 여성이 왕이 될 수 있었을까? 그 해답은 [골품제]에서 찾을 수 있다. 신라에는 [혈통]에 따라 [신분]을 정하는 골품제가 있었다. 골품제에서는 왕위를 물려줄 때 [성골]*이나 아니냐가 가장 중요하였다. 선덕 여왕이 왕이 될 수 있었던 이유도 이 때문이다. 그녀의 아버지였던 진평왕은 아들은 없고 딸만 셋이 있었다. 선덕 여왕은 [장녀]였기에 왕위를 [물려받은] 것이다. 진덕 여왕도 마찬가지이다. 선덕 여왕이 자녀가 없이 사망하였기 때문에 남아 있던 유일한 성골인 진덕 여왕이 그 뒤를 이은 것이다.",
      "반면, 조선 시대에는 남성에게만 왕위가 [계승되었다]. 비록 같은 혈통의 여성이 있다고 하더라도 여성보다는 차라리 먼 [친척]의 남성을 왕으로 선택하였던 것이다. 과거 유럽에서도 남성만 왕위를 이을 수 있다는 [살리카법]이 있었다. (<b class=\"sym\"> ㉠ </b>) 영국의 경우는 신라와 [유사하게] 성별보다는 혈통을 더 중요하게 생각하였다. 영국의 메리 1세와 엘리자베스 1세 여왕은 [직계] 혈통이었기에 왕위에 오른 경우이다. 이렇듯 영국이 [독특한] [전통]을 가진 이유는 다른 유럽 국가들과 거리가 멀었기 때문이다. [섬나라]였기에 ⓐ <u>다른 [문화]</u>를 가질 수 있었던 것이다."
    ],
    foot: "* 성골: 신라 때 신분 가운데 으뜸인 신분. 부모가 모두 왕족인 사람이 이 신분에 듦.",
    ans: { q1: '③', q2: '④', q3: '②', q4: '①' },
    why: {
      q1: '글에는 과거 유럽에 살리카법이 있었다는 것만 나오고, 왜 그 법을 따랐는지는 나오지 않아요. 나머지 질문은 모두 글에서 답을 찾을 수 있어요.',
      q2: '앞 문장은 과거 유럽에서 남성만 왕위를 이을 수 있었다는 내용이고, 뒤 문장은 영국은 성별보다 혈통을 더 중요하게 생각했다는 내용이에요. 앞과 뒤가 반대이므로 ‘그러나’가 알맞아요.',
      q3: 'ⓐ 다른 문화는 영국의 독특한 전통을 말해요. 영국은 신라와 유사하게 성별보다는 혈통을 더 중요하게 생각했어요. (셋째 문단)',
      q4: '신라는 성골, 영국은 직계 혈통을 중요하게 생각했어요. 조선은 같은 혈통의 여성이 있어도 남성에게만 왕위를 계승했어요. (둘째·셋째 문단)'
    }
  };
  // 지문의 어려운 말: 누르면 쉬운 뜻이 나온다 (지문 글자는 그대로)
  var VOCAB = {
    '다스린': { w: '나라를 돌보고 이끌어 간', ex: '옛날에는 왕이 나라를 다스렸어요.' },
    '유일하게': { w: '딱 하나만 있게', ex: '그 책은 도서관에 유일하게 한 권만 있어요.' },
    '골품제': { w: '신라에서 혈통에 따라 사람의 신분을 정하던 제도', ex: '골품제에서는 부모의 신분에 따라 자식의 신분이 정해졌어요.' },
    '혈통': { w: '조상 때부터 이어 내려오는 같은 핏줄', ex: '왕족과 같은 혈통이어야 왕이 될 수 있었어요.' },
    '신분': { w: '사회 안에서 높고 낮게 나뉜 자리', ex: '옛날에는 신분에 따라 할 수 있는 일이 달랐어요.' },
    '성골': { w: '신라 때 가장 높은 신분. 부모가 모두 왕족인 사람이에요.', ex: '신라에서는 성골만이 왕이 될 수 있었어요.' },
    '장녀': { w: '딸 가운데 첫째', ex: '우리 엄마는 외할머니 댁의 장녀이세요.' },
    '물려받은': { w: '앞사람이 하던 것을 이어받은', ex: '형이 쓰던 자전거를 물려받았어요.' },
    '계승되었다': { w: '앞사람의 일이나 자리를 이어받게 되었다', ex: '아버지의 가업이 아들에게 계승되었다.' },
    '친척': { w: '핏줄로 이어진 가까운 사람. 삼촌, 고모, 사촌 등', ex: '명절에는 친척들이 다 모여요.' },
    '살리카법': { w: '과거 유럽에서 남성만 왕위를 이을 수 있다고 정한 법', ex: '살리카법이 있던 유럽에서는 여왕이 거의 나오지 않았어요.' },
    '유사하게': { w: '서로 비슷하게', ex: '두 자매는 말투도 유사하게 닮았어요.' },
    '직계': { w: '할아버지 → 아버지 → 나처럼 곧바로 이어지는 핏줄', ex: '할아버지, 아버지, 나는 직계 가족이에요.' },
    '독특한': { w: '다른 것과 달라서 특별한', ex: '그 마을에는 독특한 풍습이 있었어요.' },
    '전통': { w: '오래전부터 이어 내려오는 생활 방식이나 풍습', ex: '설날에 떡국을 먹는 것은 우리의 전통이에요.' },
    '섬나라': { w: '바다로 둘러싸인, 섬으로 이루어진 나라', ex: '영국과 일본은 섬나라예요.' },
    '문화': { w: '사람들이 오랫동안 함께 만들어 온 생활 모습', ex: '나라마다 인사하는 문화가 달라요.' }
  };
  function vhtml(t) { return t.replace(/\[([^\]]+)\]/g, function (m, k) { return '<button type="button" class="vw" data-w="' + k + '" aria-label="' + k + ' 쉬운 뜻 보기">' + k + '</button>'; }); }
  var SUBMIT_API = 'https://script.google.com/macros/s/AKfycbyF7P3Kw9PEZ2T6ZIiDnwfsKZNc0z2Laru1H3K5RGd5ejFQWiLC7ZR1vFHxuiVNxIk4/exec';
  var SUBMIT_LESSON = '국어아똥이0102';
  var T = {
    lsk: 'hw-kor-queen-v1', submitNo: '국어아똥이0102-p1', submitNote: '국어 여왕이 된 이유 제출',
    pngTitle: '국어 · 여왕이 된 이유',
    sourceLine: '출처: 한국교육방송공사(EBS) 문해력 진단평가 초등 5학년 [7~9] 인문 · 지문 원문 그대로'
  };
  // 1/2 재일님: EBS 초등 문해력 [7~9] 인문. 원문 7·8·9번은 5지선다 그대로, 4번은 신라·영국과 조선을 비교해 확인하는 문제.
  var MCQ = [
    { id: 'q1', no: 1, stem: '이 글에서 답을 찾을 수 있는 질문이 <u>아닌</u> 것은 무엇인가요?', opts: ['역사적으로 여왕이 있던 나라가 있는가?', '조선 시대에도 왕위에 오른 여성이 있었는가?', '과거 유럽에서 살리카법을 따른 이유는 무엇인가?', '선덕 여왕이 왕위를 물려받을 수 있었던 까닭은 무엇인가?', '신라에서 왕위를 물려줄 때 가장 중요하게 여긴 것은 무엇인가?'] },
    { id: 'q2', no: 2, stem: '㉠에 들어갈 이어 주는 말로 가장 알맞은 것은 무엇인가요?', opts: ['그리고', '그래서', '그러면', '그러나', '왜냐하면'] },
    { id: 'q3', no: 3, stem: 'ⓐ에 대한 설명으로 알맞은 것은 무엇인가요?', opts: ['직계 혈통이라도 남성은 왕위에 오를 수 없었다.', '왕위 계승에서 성별보다 혈통을 더 중요하게 생각했다.', '다른 유럽 국가들보다 살리카법이 엄격하게 적용되었다.', '왕위를 물려줄 때 여성보다 남성이 우선적으로 선택되었다.', '골품제가 있었기 때문에 여성이 왕위를 물려받을 수 있었다.'] },
    { id: 'q4', no: 4, stem: '이 글의 내용을 비교한 것으로 알맞은 것은 무엇인가요?', opts: ['신라와 영국은 혈통을 중시했고, 조선은 남성만 왕이 될 수 있었다.', '신라와 영국은 남성만 왕이 될 수 있었고, 조선은 혈통을 중시했다.', '신라와 조선은 여성이 왕이 될 수 있었고, 영국은 남성만 왕이 될 수 있었다.', '신라와 조선은 혈통보다 성별을 중시했고, 영국은 혈통을 중시했다.', '신라와 영국은 혈통을 중시했고, 조선은 혈통을 전혀 따지지 않았다.'] }
  ];
  // 쓰기: 어려운 것(고르기)은 먼저 고르고(고른 것만으로는 점수 없음), 생각은 직접 쓴다. 고른 것이 다음 문장으로 이어진다.
  // hint 는 눌러야 열리고, 답 대신 떠올릴 질문만 준다.
  var WR = [
    { no: 5, pts: 8, stem: '‘골품제’와 ‘성골’이 무엇인지, 이 글에서 찾아 내 말로 설명하세요.', pads: [
      { id: 'a5', h: 88, pts: 4, q: '(1) 골품제가 무엇인지 쓰세요.', pre: '골품제는',
        hint: '신라에서 사람의 신분을 무엇에 따라 정했는지, 글에서 찾아보세요. ‘~에 따라 신분을 정하는 제도’라고 쓰면 돼요.' },
      { id: 'b5', h: 88, pts: 4, q: '(2) 성골이 무엇인지 쓰세요.', pre: '성골은',
        hint: '글 아래 별표(*) 설명을 보세요. 신분 가운데 어느 정도로 높은지, 부모는 어떤 사람이어야 하는지 적혀 있어요.' }] },
    { no: 6, pts: 8, stem: '신라·영국과 조선은 왕위를 물려줄 때 무엇을 가장 중요하게 생각했는지 비교해 쓰세요.', pads: [
      { id: 'a6', h: 88, pts: 4, q: '(1) 신라와 영국이 왕위를 물려줄 때 가장 중요하게 생각한 것을 쓰세요.', pre: '신라와 영국은',
        hint: '신라에서는 왕위를 물려줄 때 무엇이냐가 가장 중요했나요? 영국은 메리 1세와 엘리자베스 1세가 어떤 점 때문에 왕이 되었나요?' },
      { id: 'b6', h: 88, pts: 4, q: '(2) 조선이 왕위를 물려줄 때 가장 중요하게 생각한 것을 쓰세요.', pre: '조선은',
        hint: '조선 시대에는 어떤 사람에게만 왕위가 계승되었나요? 같은 혈통의 여성이 있어도 왕으로 골랐을까요?' }] },
    { no: 7, pts: 8, stem: '‘살리카법’이 무엇인지 설명하고, 영국이 유럽의 다른 나라와 다른 문화를 가질 수 있었던 까닭을 쓰세요.', pads: [
      { id: 'a7', h: 88, pts: 4, q: '(1) 살리카법이 무엇인지 쓰세요.', pre: '살리카법은',
        hint: '과거 유럽에서 누구만 왕위를 이을 수 있다고 정한 법이었나요?' },
      { id: 'b7', h: 88, pts: 4, q: '(2) 영국이 다른 유럽 나라와 다른 문화를 가질 수 있었던 까닭을 쓰세요.', pre: '영국이 다른 문화를 가질 수 있었던 까닭은',
        hint: '영국은 다른 유럽 나라들과 무엇이 달랐나요? 바다로 둘러싸여 있었나요, 아니면 땅으로 이어져 있었나요?' }] },
    { no: 8, pts: 56, sub: true, stem: '옛날의 왕위 계승을 오늘날의 눈으로 바라보고, 내 생각을 단계별로 쓰세요.', note: '한 단계씩 천천히 해요. (1) 본문에서 찾아 고르기 → (2) 오늘날 기준으로 내 생각 → (3) 다른 의견에 답하기 → (4) 리더를 뽑는 기준 정리.', pads: [
      { id: 'a8', h: 104, pts: 10, q: '(1) 옛날 왕위 계승에서는 성별과 혈통 중 무엇을 더 중요하게 생각했는지 고르고, 본문에서 사례를 하나 들어 쓰세요.', picks: ['성별', '혈통'], pre: '{p}을 더 중요하게 생각하였다. 예를 들어', ph: '(　　)을 더 중요하게 생각하였다. 예를 들어',
        hint: '조선과 과거 유럽은 어떤 사람만 왕이 될 수 있었나요? 신라와 영국은 무엇이면 왕이 될 수 있었나요? 내가 고른 쪽에 맞는 나라를 하나 골라 보세요.' },
      { id: 'b8', h: 124, pts: 14, q: '(2) 오늘날 기준으로, “아들이 없거나 여성이라는 이유만으로 리더가 될 수 없다”는 규칙을 어떻게 생각하는지 이유와 함께 쓰세요.', picks: ['오늘날에는 바뀌어야 한다', '오늘날에도 이런 규칙이 필요하다'], pre: '{p}. 왜냐하면', ph: '(　　). 왜냐하면',
        hint: '오늘날 우리 주변에서 리더를 하는 사람을 떠올려 보세요. 여성이라는 이유만으로 리더가 될 수 없다면 무엇이 문제일까요? 이유를 ‘~기 때문이다’로 이어 써 보세요.' },
      { id: 'c8', h: 124, pts: 14, q: '(3) “그래도 옛날에는 그 시대의 사정이 있었다.”라고 말하는 사람에게 내 생각을 이어 쓰세요. 인정할 점과 다른 생각을 함께 써 보세요.', pre: '그 시대의 사정이 있었다는 점은',
        hint: '옛날에는 왜 그랬을까요? 이웃 나라와 힘을 겨루던 때였으니 그 사정은 인정할 수 있어요. 그래도 오늘날에는 무엇이 달라졌을까요?' },
      { id: 'd8', h: 165, pts: 18, q: '(4) 오늘날 우리 학교나 사회에서 리더(반장, 회장, 대통령 등)를 뽑을 때 가장 중요한 기준은 무엇이라고 생각하는지 두세 문장으로 쓰세요.', pre: '오늘날 리더를 뽑을 때 가장 중요한 기준은',
        hint: '리더에게 어떤 점이 가장 필요할까요? 공부를 잘하는 것, 친구를 잘 챙기는 것, 약속을 잘 지키는 것, 일을 끝까지 해내는 것……. 내가 가장 중요하게 보는 것을 하나 고르고, 왜 그런지도 써 보세요.' }] }
  ];
  var PADDEF = {}, HINT_OPEN = {};
  WR.forEach(function (w) { w.pads.forEach(function (p) { PADDEF[p.id] = p; }); });
  var PADIDS = Object.keys(PADDEF);
  function picksOf(p) { return typeof p.picks === 'function' ? p.picks() : p.picks; }
  function selOf(p) { var v = ST.sel[p.id]; return p.picks && picksOf(p).indexOf(v) >= 0 ? v : ''; }
  function preOf(p) {
    if (p.pre.indexOf('{a}') >= 0) return ST.sel.a8 ? p.pre.replace('{a}', ST.sel.a8) : p.ph;
    return !p.picks ? p.pre : selOf(p) ? p.pre.replace('{p}', selOf(p)) : p.ph;
  }
  function padDone(p) { return strokesOf(p.id).length > 0 && (!p.picks || !!selOf(p)); }
  var OPT = ['①', '②', '③', '④', '⑤'], TOTALQ = 8, MCQ_PT = 5;
  var ST = null, draftSync = null, RES = null, KEEP = null;

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  // ===== 상태 =====
  function loadState() {
    var d = { v: 1, fs: 18, pick: {}, sel: {}, strokes: {}, first: null, sent: null }, s = null;
    PADIDS.forEach(function (id) { d.strokes[id] = []; });
    try { s = JSON.parse(localStorage.getItem(T.lsk) || 'null'); } catch (e) {}
    if (!s || typeof s !== 'object') return d;
    if (typeof s.fs === 'number' && s.fs >= 15 && s.fs <= 24) d.fs = Math.round(s.fs);
    function picks(o) { var r = {}; MCQ.forEach(function (q) { if (o && OPT.indexOf(o[q.id]) >= 0) r[q.id] = o[q.id]; }); return r; }
    d.pick = picks(s.pick);
    if (s.first && typeof s.first === 'object') d.first = picks(s.first);
    if (s.sent && typeof s.sent === 'object') d.sent = picks(s.sent); // 가장 마지막에 낸 고르기 답
    PADIDS.forEach(function (id) { if (PADDEF[id].picks && s.sel && typeof s.sel[id] === 'string') d.sel[id] = s.sel[id]; });
    PADIDS.forEach(function (id) {
      if (s.strokes && Array.isArray(s.strokes[id])) d.strokes[id] = s.strokes[id].filter(function (st) { return st && st.kind === 'pen' && Array.isArray(st.pts) && st.pts.length; });
    });
    if (typeof s.sentTime === 'string' && /^\d{2}:\d{2}$/.test(s.sentTime)) d.sentTime = s.sentTime;
    return d;
  }
  var saveWarned = false;
  function save() {
    var had = null; try { had = localStorage.getItem(T.lsk); } catch (e) {}
    if (!had && !ST.first && !autoHasContent()) return; // 아무것도 안 쓴 기기는 빈 답을 저장하지 않는다 (다른 기기의 답을 덮지 않게)
    if (KEEP && had) KEEP.fill(ST, loadState()).forEach(function (id) { if (PADS[id]) PADS[id].redraw(); });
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
      apply: function (draft) { var mine = ST; localStorage.setItem(T.lsk, JSON.stringify(draft)); ST = loadState(); if (KEEP && KEEP.merge(ST, mine)) save(); renderRight(); autoTouch(); },
      progress: function () { return { done: answeredCount(), total: TOTALQ, submitted: !!subAt(T.submitNo) }; }
    });
  }
  function strokesOf(id) {
    return (ST.strokes[id] || []).filter(function (s) { return s && s.kind === 'pen' && s.pts && s.pts.length; });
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

  // ===== 어려운 말 풀이 (his-ajin-6-1.js 와 같음) =====
  var vpop = null, vpopFor = null;
  function ensurePop() {
    if (vpop) return vpop;
    vpop = document.createElement('div');
    vpop.className = 'vpop'; vpop.id = 'vpop'; vpop.setAttribute('role', 'dialog'); vpop.setAttribute('aria-label', '쉬운 뜻');
    vpop.innerHTML = '<button type="button" class="vx" aria-label="닫기">×</button><div class="vterm"></div><div class="vmean"></div><div class="vex"></div>';
    document.body.appendChild(vpop);
    vpop.querySelector('.vx').addEventListener('click', function (e) { e.stopPropagation(); hideVocab(); });
    vpop.addEventListener('click', function (e) { e.stopPropagation(); });
    return vpop;
  }
  function hideVocab() {
    if (vpop) vpop.classList.remove('open');
    if (vpopFor) vpopFor.classList.remove('on');
    document.querySelectorAll('.vw.on').forEach(function (b) { b.classList.remove('on'); });
    vpopFor = null;
  }
  function positionPop(btn) {
    if (!vpop) return;
    var r = btn.getBoundingClientRect(), pr = vpop.getBoundingClientRect();
    var vw = window.innerWidth, vh = window.innerHeight;
    var left = r.left + r.width / 2 - pr.width / 2;
    left = Math.max(8, Math.min(vw - pr.width - 8, left));
    var top = r.bottom + 10;
    if (top + pr.height > vh - 8) {
      top = r.top - pr.height - 10;
      if (top < 8) top = Math.max(8, Math.min(vh - pr.height - 8, r.bottom + 10));
    }
    vpop.style.left = Math.round(left) + 'px';
    vpop.style.top = Math.round(top) + 'px';
  }
  function showVocab(btn) {
    var key = btn.getAttribute('data-w'), d = VOCAB[key];
    if (!d) return;
    if (vpopFor === btn && vpop && vpop.classList.contains('open')) { hideVocab(); return; }
    hideVocab();
    ensurePop();
    vpop.querySelector('.vterm').textContent = key;
    vpop.querySelector('.vmean').textContent = d.w;
    vpop.querySelector('.vex').innerHTML = '<b>예)</b>' + esc(d.ex);
    vpop.classList.add('open');
    btn.classList.add('on');
    vpopFor = btn;
    positionPop(btn);
  }

  document.addEventListener('click', function (e) {
    var t = e.target;
    var vw = (t && t.closest) ? t.closest('.vw') : null;
    if (vw) { e.preventDefault(); showVocab(vw); return; }
    if (vpop && vpop.classList.contains('open') && !(t && t.closest && t.closest('.vpop'))) hideVocab();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') hideVocab(); });

  // ===== 화면 뼈대 =====
  function skeleton() {
    root.innerHTML = '<div class="kx mview-pass">'
      + '<div class="bar">'
      +   '<a class="home" href="home.html?kid=2">← 공부 미션</a>'
      +   '<h1>📝 국어 · 여왕이 된 이유</h1>'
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
    document.querySelectorAll('.mswb').forEach(function (bt) { bt.onclick = function () { viewSet = true; setMobileView(bt.getAttribute('data-view')); }; });
    document.getElementById('fsDown').onclick = function () { setFontSize(ST.fs - 1); };
    document.getElementById('fsUp').onclick = function () { setFontSize(ST.fs + 1); };
    paintLeft();
    setFontSize(ST.fs, true);
  }
  function paintLeft() {
    var h = '<div class="phead"><span class="tag big">EBS 초등 문해력 · [7~9] 인문</span><div class="pttl">다음 글을 읽고 물음에 답하세요.</div><div class="pguide">점선이 있는 말을 누르면 쉬운 뜻이 나와요.</div></div><div class="pbox">';
    h += '<div class="pass">' + SECRET.passage.map(function (p) { return '<p>' + vhtml(p) + '</p>'; }).join('') + '</div>';
    h += '<div class="pfoot">' + esc(SECRET.foot) + '</div>';
    h += '</div><div class="lfoot">' + esc(T.sourceLine) + '</div>';
    document.getElementById('lscroll').innerHTML = h;
  }
  function setFontSize(v, quiet) {
    ST.fs = Math.max(15, Math.min(24, Math.round(v)));
    var ls = document.getElementById('lscroll');
    if (ls) ls.style.setProperty('--pfs', ST.fs + 'px');
    var fv = document.getElementById('fsVal');
    if (fv) fv.textContent = ST.fs + 'px';
    if (!quiet) save(); // 페이지를 열 때는 저장하지 않는다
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
  function fbKey(w, i) { return w.pads.length > 1 ? w.no + '-' + (i + 1) : String(w.no); }
  function kept(w, i) { return !!RES && (retrying() || !!ST.sent) && !strokesOf(w.pads[i].id).length && RES.had(fbKey(w, i)); } // 비워 둔 칸 = 지난번 답 그대로
  function passed() { return !!RES && RES.state() === 'pass'; }
  function wrDone(w) { return w.pads.every(function (p, i) { return padDone(p) || kept(w, i); }); }
  // ----- 다시 풀기 -----
  // 마지막에 낸 고르기 답. 이 기기에 없으면(다른 기기) 채점 때 적어 둔 것으로 채운다.
  function lastPicks() {
    if (ST.sent || ST.first) return ST.sent || ST.first;
    if (!RES || RES.state() === 'none' || !RES.known(1)) return null;
    var o = {}; MCQ.forEach(function (q) { var k = RES.known(q.no); o[q.id] = k.full || k.s >= MCQ_PT ? SECRET.ans[q.id] : k.pick || ''; }); return o;
  }
  // 지금 답: 이미 맞은 문제는 낸 답 그대로, 다시 풀 차례가 아니면 낸 답 그대로
  function nowPicks() {
    var l = lastPicks(), re = RES && RES.state() === 'retry', o = {};
    MCQ.forEach(function (q) { var v = l && (l[q.id] === SECRET.ans[q.id] || !re) ? l[q.id] : ST.pick[q.id]; if (v) o[q.id] = v; });
    return o;
  }
  function retrying() { return !!RES && RES.state() === 'retry'; }
  function missing() {
    var m = [], now = nowPicks();
    MCQ.forEach(function (q) { if (!now[q.id]) m.push(q.no + '번'); });
    WR.forEach(function (w) { if (!wrDone(w)) m.push(w.no + '번'); });
    return m;
  }
  function answeredCount() { return TOTALQ - missing().length; }
  function mcqScore(p) { var n = 0; MCQ.forEach(function (q) { if (p[q.id] === SECRET.ans[q.id]) n += MCQ_PT; }); return n; }
  function pt(n) { return '<span class="qpts">[' + n + '점]</span>'; }
  function mcqHtml(q) {
    var last = lastPicks(), mode = RES ? RES.state() : 'none', re = mode === 'retry';
    var pick = nowPicks()[q.id] || '', good = !!last && last[q.id] === SECRET.ans[q.id], same = !!last && (!pick || pick === last[q.id]), lock = !!last && (good || !re);
    var h = '<div class="card qcard" id="card_' + q.id + '"><div class="qhead"><span class="qno">' + q.no + '</span><span class="qs">' + q.stem + '</span>' + pt(MCQ_PT);
    if (last) h += '<span class="qm ' + (good ? 'o">✓ 맞았어요' : !re ? 'x">✗ 틀렸어요' : same ? 'x">✗ 다시 풀기' : 'none">다시 골랐어요') + '</span>';
    h += '</div>' + (q.box ? '<div class="qbox"><b>보기</b>' + q.box + '</div>' : '') + '<div class="opts' + (q.opts.some(function (t) { return t.length > 19; }) ? ' one' : (q.opts.length === 5 ? ' five' : '')) + '">';
    q.opts.forEach(function (t, i) {
      var o = OPT[i], on = pick === o;
      h += '<button type="button" class="opt' + (mode === 'pass' && o === SECRET.ans[q.id] ? ' ans' : on ? (good ? ' ans' : last && same ? ' bad' : ' sel') : '') + '"' + (lock ? ' disabled' : '') + ' data-q="' + q.id + '" data-o="' + o + '" aria-pressed="' + on + '"><span class="oc">' + o + '</span><span class="ot">' + t + '</span></button>';
    });
    h += '</div>';
    if (last && !good && re) { var it = RES.item(q.no); h += '<div class="fbk"><i>💭 생각해 보기</i>' + esc(it && it.ask || '글에서 다시 찾아 골라 봐요.') + '</div>'; }
    if (last && !good && mode === 'pass') h += '<div class="fbk"><b>정답은 ' + SECRET.ans[q.id] + '</b> ' + SECRET.why[q.id] + '</div>';
    return h + '</div>';
  }
  function toolHtml() {
    return '<div class="pentools"><button type="button" data-act="pen">✏️ 펜</button><button type="button" data-act="erase">🧽 지우개</button>' + penSizeChipsHtml() + '</div>';
  }
  function cvHtml(p, label) { return '<div class="penwrap"><canvas id="cv_' + p.id + '" style="height:' + p.h + 'px" role="img" aria-label="' + label + ' 답안 칸"></canvas>'; }
  function ptool(ids) { return '<span class="ptool"><button type="button" data-act="undo" data-pad="' + ids + '" aria-label="되돌리기">↶</button><button type="button" data-act="clear" data-pad="' + ids + '">지우기</button></span>'; }
  function hintHtml(id, t) { return '<details class="hint" data-h="' + id + '"' + (HINT_OPEN[id] ? ' open' : '') + '><summary>💡 힌트</summary><div>' + t + '</div></details>'; }
  function badge(no) { return '<span class="qms"><span class="qm none" id="badge_' + no + '"></span></span>'; }
  // 통과한 뒤: 점수, 쓴 답, 잘한 점, 보충할 점만 보여 준다 (고치지 않음)
  function wrDoneHtml(w) {
    return '<div class="card scard' + (w.sub ? '' : ' shcard') + '"><div class="qhead"><span class="qno ' + (w.sub ? 'sub' : 'sh') + '">' + w.no + '</span><span class="qs">' + w.stem + '</span>' + pt(w.pts) + '</div>'
      + w.pads.map(function (p, i) { return (p.q ? '<div class="step"><span>' + p.q + ' [' + p.pts + '점]</span></div>' : '') + RES.inkHtml(PADIDS.indexOf(p.id), true) + RES.padHtml(fbKey(w, i), p.pts || w.pts); }).join('') + '</div>';
  }
  function wrHtml(w) {
    if (passed()) return wrDoneHtml(w);
    return '<div class="card scard' + (w.sub ? '' : ' shcard') + '"><div class="qhead"><span class="qno ' + (w.sub ? 'sub' : 'sh') + '">' + w.no + '</span><span class="qs">' + w.stem + '</span>' + pt(w.pts) + badge(w.no) + '</div>'
      + (w.note ? '<div class="wnote">' + w.note + '</div>' : '') + ''
      + w.pads.map(function (p, i) {
        var pk = p.picks ? picksOf(p) : null;
        return (p.q ? '<div class="step"><span>' + p.q + ' [' + p.pts + '점]</span></div>' : '')
          + (pk ? (pk.length ? '<div class="opts pk' + (pk.length > 2 ? ' p3' : '') + '">' + pk.map(function (t) { var on = selOf(p) === t; return '<button type="button" class="opt' + (on ? ' sel' : '') + '" data-sel="' + p.id + '" data-v="' + t + '" aria-pressed="' + on + '"><span class="ot">' + t + '</span></button>'; }).join('') + '</div>' : '<div class="wnote">먼저 위에서 하나 고르세요.</div>') : '')
          + (RES ? RES.padHtml(fbKey(w, i), p.pts || w.pts) + RES.inkHtml(PADIDS.indexOf(p.id)) : '') + hintHtml(p.id, p.hint) + '<div class="say"><span>' + preOf(p) + '</span>' + ptool(p.id) + '</div>' + cvHtml(p, w.no + '번') + '</div>';
      }).join('') + '</div>';
  }
  function sect(n, t, s) { return '<div class="sect"><span class="sectn">' + n + '</span><b>' + t + '</b><small>' + s + '</small></div>'; }
  function renderRight() {
    finishPens();
    var rt = document.getElementById('right'), y = rt.scrollTop, ok = passed();
    rt.innerHTML = ok ? '<div class="rprog"><div class="rprogtop"><b>채점 결과</b></div></div>' : '<div class="rprog"><div class="rprogtop"><b>진행 · 자동 저장됨</b><span id="progTxt"></span></div><div class="pbar"><i id="pfill"></i></div>' + '<div class="rtoolrow">' + toolHtml() + autoStatHtml() + '</div></div>';
    rt.innerHTML += (RES ? RES.topHtml(!!lastPicks()) : '')
      + sect('1', '글을 이해하고 고르기 (20점)', '') + MCQ.map(mcqHtml).join('')
      + sect('2', '글을 근거로 쓰기 (24점)', ok ? '' : '펜으로만 써져요') + WR.slice(0, 3).map(wrHtml).join('')
      + sect('3', '단계별 논술 (56점)', ok ? '' : '한 단계씩 고르고, 내 생각을 이어 써요') + wrHtml(WR[3])
      + (RES ? RES.allHtml() : '')
      + (ok ? '' : '<div class="card fcard"><div class="ftitle">📤 제출하기</div><div class="fmiss" id="fmiss"></div><div id="expArea"></div></div>');
    rt.querySelectorAll('.opt[data-q]').forEach(function (bt) {
      bt.onclick = function () { var q = bt.getAttribute('data-q'), o = bt.getAttribute('data-o'); ST.pick[q] = ST.pick[q] === o ? '' : o; save(); renderRight(); };
    });
    rt.querySelectorAll('[data-sel]').forEach(function (bt) {
      bt.onclick = function () { var id = bt.getAttribute('data-sel'), v = bt.getAttribute('data-v'); ST.sel[id] = ST.sel[id] === v ? '' : v; save(); renderRight(); };
    });
    rt.querySelectorAll('details[data-h]').forEach(function (d) { d.addEventListener('toggle', function () { HINT_OPEN[d.getAttribute('data-h')] = d.open; }); });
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
          var hh = UNDO[id] = UNDO[id] || []; if (KEEP) KEEP.touch(id);
          if (act === 'undo') ST.strokes[id] = hh.pop().slice();
          else { hh.push(ST.strokes[id].slice()); if (hh.length > 60) hh.shift(); ST.strokes[id] = []; }
          PADS[id].redraw();
        });
        save(); updateProgress();
      };
    });
    if (RES) RES.paint();
    if (!ok) { syncMode(); updateProgress(); renderExpArea(); }
    rt.scrollTop = y;
  }
  function syncMode() {
    document.querySelectorAll('.pentools [data-act="pen"]').forEach(function (b) { b.classList.toggle('on', MODE === 'pen'); });
    document.querySelectorAll('.pentools [data-act="erase"]').forEach(function (b) { b.classList.toggle('on', MODE === 'erase'); });
  }
  var LASTPAD = '';
  function updatePadUI(id) { LASTPAD = id; }
  function updateProgress() {
    if (!document.getElementById('progTxt')) return;
    var miss = missing(), n = TOTALQ - miss.length;
    document.getElementById('progTxt').textContent = n + ' / ' + TOTALQ + ' 완료';
    document.getElementById('pfill').style.width = Math.round(n / TOTALQ * 100) + '%';
    document.getElementById('fmiss').textContent = miss.length ? '남은 문제: ' + miss.join(', ') : '8문제 모두 풀었어요! 🎉';
    [5, 6, 7, 8].forEach(function (no) {
      var ok = miss.indexOf(no + '번') < 0, b = document.getElementById('badge_' + no);
      if (b) { b.className = 'qm ' + (ok ? 'o' : 'none'); b.textContent = ok ? '✓' : (PADIDS.some(function (id) { return id.slice(1) === String(no) && (strokesOf(id).length || ST.sel[id]); }) ? '쓰는 중' : '안 씀'); }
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
    function snap() { if (KEEP) KEEP.touch(id); var hh = UNDO[id] = UNDO[id] || []; hh.push(ST.strokes[id].slice()); if (hh.length > 60) hh.shift(); }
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
  function mcqLine(p, graded) {
    var l = lastPicks();
    return MCQ.map(function (q) { var v = p[q.id] || '안 고름'; return q.no + '번 ' + v + (!graded && !(l && v === (l[q.id] || '안 고름')) ? '' : v === SECRET.ans[q.id] ? ' ✓' : ' ✗'); }).join('  ·  ') + (graded ? '   → ' + mcqScore(p) + ' / 20점' : '');
  }
  // 제출 전 자동 저장 그림에는 맞고 틀림을 적지 않는다 (graded 는 제출할 때만)
  function buildCombinedPng(graded) {
    var last = lastPicks(), re = !!last && (retrying() || !!ST.sent); // graded: 제출할 때만 참. 새로 고른 답은 제출 전에는 맞고 틀림을 적지 않는다
    var W = 1000, PX = 40, F = '-apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif';
    var scratch = document.createElement('canvas').getContext('2d'), items = [], y = 28;
    function addText(text, font, color, lh, after) {
      var lines = wrapLines(scratch, text, W - PX * 2, font);
      items.push({ t: 'text', lines: lines, font: font, color: color, lh: lh, y: y });
      y += lines.length * lh + (after || 0);
    }
    function addHead(text) { items.push({ t: 'head', text: text, y: y }); y += 42; }
    function addPad(p, i, pads) {
      var strokes = strokesOf(p.id), box = { t: 'box', x: PX, y: y, w: W - PX * 2, h: 90, strokes: [], text: '' };
      if (p.q) addText(p.q + ' [' + p.pts + '점]', '22px ' + F, '#33405a', 30, 4); addText(preOf(p), 'bold 22px ' + F, '#1d2430', 30, 6); box.y = y;
      if (!strokes.length) box.text = kept({ no: WNO, pads: pads }, i) ? '지난번 답 그대로' : '아직 쓰지 않음';
      else {
        var minU = 1e9, minV = 1e9, maxU = -1e9, maxV = -1e9;
        strokes.forEach(function (st) { st.pts.forEach(function (q) { minU = Math.min(minU, q.u); maxU = Math.max(maxU, q.u); minV = Math.min(minV, q.v); maxV = Math.max(maxV, q.v); }); });
        var bw = Math.max(maxU - minU, 0.06), bh = Math.max(maxV - minV, 0.06), aw = W - PX * 2 - 40, k = Math.min(aw / bw, 360 / bh, p.h * 1.6);
        box.k = k; box.minU = minU; box.minV = minV; box.strokes = strokes; box.dw = bw * k; box.aw = aw; box.h = Math.max(90, Math.round(bh * k + 60));
      }
      items.push(box); y += box.h + 8;
      y += 10;
    }
    addText(T.pngTitle, 'bold 32px ' + F, '#1d2430', 44, 4);
    addText('100점 만점 · 80점이면 통과 · ' + fmtNow(), '21px ' + F, '#5a6577', 30, 10);
    if (re) addText(graded || !retrying() ? '■ 다시 제출' : '■ 다시 푸는 중', 'bold 25px ' + F, '#b0305a', 36, 4);
    addText((re ? '다시 고른 답: ' : '고르기: ') + mcqLine(nowPicks(), graded || (!!last && !retrying())), 'bold 23px ' + F, '#2d5bb8', 34, 4);
    if (re) addText('처음 고른 답: ' + mcqLine(ST.first || last, true), '21px ' + F, '#5a6577', 30, 4);
    addText('쓰기 80점: 채점 대기', 'bold 23px ' + F, '#b0305a', 34, 16);
    var WNO; WR.forEach(function (w) { WNO = w.no; addHead(w.no + '번  [' + w.pts + '점]'); addText(w.stem, '23px ' + F, '#33405a', 33, 8); w.pads.forEach(addPad); y += 10; });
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
    h = '<div class="expwrap"><div class="expbar"><button type="button" class="go subbtn" id="btnSubmit"' + (subBusy ? ' disabled' : '') + '>' + (subBusy ? '⏳ 보내는 중…' : at || retrying() ? '📤 다시 제출하기' : '📤 제출하기') + '</button></div>';
    if (subBusy) h += '<div class="substat busy">⏳ 보내는 중…</div>';
    else if (subErr) h += '<div class="substat err">⚠️ 제출 실패: ' + esc(subErr) + ' · 잠시 뒤 다시 눌러 주세요.</div>';
    else if (retrying()) h += '<div class="substat">고친 뒤 다시 제출하기를 눌러 주세요.</div>';
    else if (at) h += '<div class="substat ok">✅ ' + (ST.sent ? '다시 ' : '') + '제출 완료! (' + esc(at) + ')' + (RES && RES.state() === 'pass' ? '' : ST.first ? ' · 고르기 ' + mcqScore(lastPicks()) + ' / 20점 · 쓰기 80점은 채점을 기다려요' : ' · 채점을 기다려요') + '</div>';
    else h += '<div class="substat">아직 제출 전이에요. 다 풀면 눌러 주세요.</div>';
    area.innerHTML = h + '</div>';
    document.getElementById('btnSubmit').onclick = onSubmit;
  }
  function onSubmit() {
    if (subBusy) return;
    finishPens();
    var miss = missing(), dataUrl = '';
    if (miss.length && !confirm(miss.join(', ') + ' 문제를 안 풀었습니다. 그래도 제출할까요?')) return;
    subBusy = true; subErr = '';
    renderExpArea();
    var again = retrying(), before = lastPicks(), sentPick = nowPicks();
    try { dataUrl = canvasDataUrlForSubmit(buildCombinedPng(true)); } catch (e) {}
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
        if (!ST.first) ST.first = before || sentPick;
        if (again) ST.sent = sentPick;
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
  function autoHasContent() { return PADIDS.some(function (id) { return ST.sel[id]; }) || MCQ.some(function (q) { return ST.pick[q.id]; }) || PADIDS.some(function (id) { return strokesOf(id).length; }); }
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

  // ===== 스타일 (kor-k2.js 와 동일) =====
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
    '.vw{display:inline;font:inherit;color:#1d3f8f;background:#f1f6ff;border:0;border-bottom:2px dotted #5b7fd0;border-radius:4px;padding:0 2px;line-height:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent;vertical-align:baseline}',
    '.vw.vwl{flex:0 0 auto;font-size:13.5px;font-weight:900;white-space:nowrap;background:#eef4ff}',
    '.vw.on{background:#ffe9a8;border-bottom-color:#b45309;color:#5c3a00}',
    '.vpop{position:fixed;z-index:120;display:none;max-width:min(320px,calc(100vw - 16px));background:#1d2430;color:#fff;border-radius:14px;padding:12px 14px 13px;box-shadow:0 8px 24px rgba(0,0,0,.28);font-size:14px;line-height:1.5;word-break:keep-all}',
    '.vpop.open{display:block}',
    '.vpop .vx{position:absolute;top:6px;right:8px;width:26px;height:26px;border:0;border-radius:50%;background:rgba(255,255,255,.16);color:#fff;font-size:16px;font-weight:900;line-height:1;padding:0}',
    '.vpop .vterm{font-size:16px;font-weight:900;color:#ffd98a;padding-right:28px;margin-bottom:4px}',
    '.vpop .vmean{font-size:14px;font-weight:700;color:#fff}',
    '.vpop .vex{margin-top:8px;padding:7px 9px;border-radius:9px;background:rgba(255,255,255,.1);font-size:13px;color:#dbe5f5}',
    '.vpop .vex b{color:#ffd98a;margin-right:3px}',
    '.pguide{font-size:13px;color:#5a6577;margin-top:2px}.pass .vw{text-indent:0}',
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
    '.kx .opts.one{grid-template-columns:1fr}.qbox{border:1.5px solid #cfd6e3;border-radius:9px;background:#fbfcfe;padding:6px 10px;margin:0 0 6px;font-size:15px;line-height:1.45}.qbox b{margin-right:8px;color:#2d5bb8}',
    '.hint{margin:2px 0 4px}.hint summary{display:inline-block;cursor:pointer;font-size:13.5px;font-weight:800;color:#7a5200;background:#fff3d6;border-radius:8px;padding:4px 10px;list-style:none}.hint summary::-webkit-details-marker{display:none}.hint div{margin-top:4px;background:#fffaf0;border:1px solid #f0dcae;border-radius:8px;padding:6px 10px;font-size:14.5px;line-height:1.5}.kx .opts.p3{grid-template-columns:1fr 1fr 1fr}.kx .pk .opt{justify-content:center;text-align:center;font-weight:700}.kx .say{display:flex;align-items:center;justify-content:space-between;gap:8px}@media(max-width:640px){.kx .opts.p3{grid-template-columns:1fr}}.wnote{font-size:13.5px;color:#5a6577;margin:0 2px 2px}',
    '.step{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:14.5px;font-weight:800;line-height:1.35;color:#2d5bb8;margin:7px 2px 3px;word-break:keep-all}',
    '.kx .fcard{padding:8px 10px}.kx .ftitle{display:none}.kx .expwrap{margin-top:4px}',
    '.kx .opts.five{grid-template-columns:repeat(3,minmax(0,1fr))}',
    '.pass .sym{color:#2d5bb8;font-weight:900}',
    '.pfoot{margin-top:10px;padding-top:8px;border-top:1px dashed #cfd6e3;font-size:calc(var(--pfs) * .82);line-height:1.55;color:#33405a;word-break:keep-all}'
  ].join('\n');
  var st0 = document.createElement('style'); st0.textContent = CSS + '\n' + EXTRA_CSS + '\n' + MY_CSS; document.head.appendChild(st0);

  ST = loadState();
  var viewSet = false; // 좁은 화면: 채점 결과가 있으면 문제 보기로 연다. 한 번 정했거나 직접 눌렀으면 그대로 둔다
  function toQuiz() {
    if (viewSet || !RES || ['pass', 'retry'].indexOf(RES.state()) < 0 || !document.getElementById('mswQuiz')) return;
    viewSet = true; setMobileView('quiz');
  }
  if (window.RetryFb) KEEP = RetryFb.guard(PADIDS);
  if (window.RetryFb) RES = RetryFb.start({
    no: T.submitNo, boxes: PADIDS.length, busy: hasActivePen, change: function () { renderRight(); toQuiz(); },
    sentIso: function () { try { return (JSON.parse(localStorage.getItem('sp-korsub-' + T.submitNo) || 'null') || {}).ts || ''; } catch (e) { return ''; } }
  });
  skeleton();
  renderRight();
  watchDraft();
  autoBootTab();
  toQuiz();
  if (RES) RES.load();
  document.addEventListener('sp-sync', function (ev) { // 다른 기기에서 쓴 답이 내려오면 다시 그린다
    if (((ev && ev.detail && ev.detail.keys) || []).indexOf(T.lsk) < 0) return;
    var n = 0; (function go() { if (hasActivePen() && n++ < 10) { setTimeout(go, 1200); return; } var mine = ST; ST = loadState(); if (KEEP && KEEP.merge(ST, mine)) save(); renderRight(); })();
  });
})();
