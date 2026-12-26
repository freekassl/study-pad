// 아똥이 사회 6-1 · 1단원 (2) 민주화와 산업화로 달라진 생활 모습 — 1차시: 민주화
// 아이스크림미디어 『사회 6-1』(한춘희, 2022 개정) · 2022 개정 교육과정 [6사07-02]
// 역사의식 3층: 1층 흐름 잡기(5문항) · 2층 그 시대 눈으로 보기(2문항) · 3층 지금이랑 잇기(논술형 2문항 + 선택 보너스)
// 어휘 주석(쉬운 말도 빠짐없이) 손가락 탭 팝오버 + 📖 어려운 말 모아 보기
// 펜 필기칸: study-pad 1e7b59b 패턴(touch-action:none · pointerType === 'pen' 전용 · pid 누락 방지 정리)
// 12/26 쉽게 고침(4지선다 · 단계별 논술 · 80점 통과). 예전 답은 's1' · 제출 번호 p1 에 그대로 있다.
// 12/26 재일님: 바로 채점하지 않는다. 답은 저장만 하고, 마지막 제출하기가 성공했을 때 처음 채점해 보여 준다. (ST.first = 처음 제출 때 고른 답)
// 자동저장: localStorage 'his-ajin-6-1-s2' (답안·필기 획·자가 체크·채점표·펜 굵기)
(function () {
  if (!document.getElementById('hisapp')) return;

  var LSK = 'his-ajin-6-1-s2';
  var root = document.getElementById('hisapp');
  var OPT = ['①', '②', '③', '④', '⑤'];
  // 제출(구글 드라이브 · 시트 '제출') — 기존 study-pad Apps Script POST 주소 그대로 (kor-ajin.js · kor-kice.js와 같은 방식)
  var SUBMIT_API = 'https://script.google.com/macros/s/AKfycbyF7P3Kw9PEZ2T6ZIiDnwfsKZNc0z2Laru1H3K5RGd5ejFQWiLC7ZR1vFHxuiVNxIk4/exec';
  // 예전 제출 번호로 이 기기에 남은 기록을 새 번호로 옮겨 읽는다 (예전 것은 그대로 둠)
  try {
    Object.keys(localStorage).forEach(function (k) {
      if (!/^sp-(korsub|korauto|hissub|hisauto)-/.test(k)) return;
      var n = k.replace(/-(국어|사회)아[가-힣](?=\d)/, '-$1아똥이');
      if (n !== k && localStorage.getItem(n) == null) localStorage.setItem(n, localStorage.getItem(k));
    });
  } catch (e) {}
  var SUBMIT_LESSON = '사회아똥이61';
  var SUBMIT_NO = '사회아똥이61-p1b';
  var BONUS_PROMPT = '우리 집이나 학교에서 다 함께 정한 일을 하나 써 보세요. (안 써도 괜찮아요)';

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function escAttr(s) { return esc(s).replace(/"/g, '&quot;'); }
  function stripTags(s) {
    return String(s == null ? '' : s)
      .replace(/\{\{([^}|]+)(?:\|[^}]+)?\}\}/g, '$1')
      .replace(/<[^>]+>/g, '');
  }

  // ===== 어휘 주석 (초5가 바로 알아듣게: 쉬운 한 문장 + 겪어 본 예) · 12/26 다시 씀 =====
  var VOCAB = {
    '민주주의': { w: '국민이 나라의 주인이 되어 나랏일을 함께 정하는 것.', ex: '반 규칙을 선생님 혼자가 아니라 반 친구들이 함께 정하는 것과 같아.' },
    '주인': { w: '어떤 것을 결정할 힘을 가진 사람.', ex: '내 필통에 무엇을 넣을지는 주인인 내가 정해.' },
    '정치': { w: '여러 사람이 함께 살려고 중요한 일을 정하는 것.', ex: '운동장을 어느 반이 언제 쓸지 정하는 일과 비슷해.' },
    '국민': { w: '우리나라 사람 모두.', ex: '나도, 옆집 할머니도, 우리 선생님도 국민이야.' },
    '독재': { w: '한 사람이나 몇 사람이 자기 마음대로 나라를 다스리는 것.', ex: '반장이 아무에게도 묻지 않고 혼자 다 정해 버리는 반을 떠올려 봐.' },
    '검열': { w: '신문, 책, 노래를 미리 살펴보고 마음에 안 들면 못 내게 막는 것.', ex: '학급 신문을 누가 먼저 보고 “이 글은 빼!” 하는 것과 같아.' },
    '권리': { w: '내가 당연히 할 수 있는 것.', ex: '아플 때 쉬는 것, 학교에서 배우는 것은 내 권리야.' },
    '자유': { w: '남에게 피해를 주지 않으면서 내 뜻대로 할 수 있는 것.', ex: '쉬는 시간에 책을 읽을지 놀지 내가 고르는 것.' },
    '권위주의': { w: '“내 말이 무조건 맞아. 따라와!” 하고 힘으로 누르는 것.', ex: '“왜요?” 하고 물었더니 “그냥 시키는 대로 해!” 하는 것과 같아.' },
    '민주화': { w: '힘 있는 사람 마음대로 하던 나라를 국민이 주인인 나라로 바꾸는 것.', ex: '반장 마음대로 하던 반을 모두가 함께 정하는 반으로 바꾸는 것과 같아.' },
    '4·19 혁명': { w: '1960년에 학생과 시민이 거짓 선거에 맞서 대통령을 물러나게 한 일.', ex: '반장 선거에서 표를 속인 걸 알고 반 친구들이 모두 나서서 바로잡은 것과 같아.' },
    '5·18 민주화 운동': { w: '1980년 5월에 광주 사람들이 “국민이 주인인 나라를 만들자!” 하고 나선 일.', ex: '무서운 상황에서도 친구들이 서로 도우며 옳은 말을 한 것과 닮았어.' },
    '6월 민주 항쟁': { w: '1987년 6월에 온 나라 사람들이 “대통령을 우리가 직접 뽑자!” 하고 외친 일.', ex: '전교생이 한목소리로 말해서 학교 규칙이 바뀐 것과 닮았어.' },
    '선거': { w: '우리를 대신해 일할 사람을 표를 내서 뽑는 것.', ex: '반장 선거에서 종이에 이름을 적어 내는 것.' },
    '부정 선거': { w: '표를 속이는 거짓 선거.', ex: '반장 선거에서 몰래 표를 바꿔 넣는 것과 같아.' },
    '분노': { w: '아주 크게 화가 나는 것.', ex: '누가 내 숙제를 몰래 찢었을 때 드는 마음.' },
    '시위': { w: '여러 사람이 모여 “이렇게 바꿔 주세요!” 하고 외치는 것.', ex: '손팻말을 들고 “놀이터를 고쳐 주세요!” 하는 사람들을 떠올려 봐.' },
    '희생': { w: '다른 사람을 위해 다치거나 목숨을 잃는 것.', ex: '불이 난 집에서 사람을 구하다 다친 소방관.' },
    '연대': { w: '같은 마음으로 힘을 모으는 것.', ex: '친구 한 명이 억울할 때 반 친구들이 함께 도와주는 것.' },
    '혁명': { w: '국민이 힘을 모아 나라를 크게 바꾸는 것.', ex: '반 전체가 나서서 나쁜 규칙을 싹 바꾼 것과 닮았는데, 훨씬 큰 일이야.' },
    '계엄': { w: '나라가 아주 위험할 때 군인이 나서서 사람들을 통제하는 것.', ex: '군인이 거리에 서서 “모이지 마세요. 집에 가세요.” 하는 모습을 떠올려 봐.' },
    '비상계엄': { w: '계엄 중에서도 가장 센 것. 국민이 마음대로 모이거나 말하지 못해.', ex: '친구 여럿이 모이기만 해도 막는 것과 같아.' },
    '진압': { w: '모인 사람들을 힘으로 눌러 멈추게 하는 것.', ex: '말로 하지 않고 억지로 끌어내는 것.' },
    '언론': { w: '신문이나 방송처럼 소식을 알려 주는 곳.', ex: '저녁에 보는 텔레비전 뉴스.' },
    '호헌 조치': { w: '정부가 “대통령 뽑는 방법을 안 바꾸겠다!” 하고 발표한 일.', ex: '모두가 규칙을 바꾸자는데 “안 바꿔!” 하고 끝내 버린 것과 같아.' },
    '직선제': { w: '국민이 직접 대통령을 뽑는 방법.', ex: '반 친구 모두가 표를 내서 반장을 뽑는 것.' },
    '간선제': { w: '국민 대신 몇몇 대표가 대통령을 뽑는 방법.', ex: '반 친구들은 빼고 모둠장들끼리만 반장을 뽑는 것.' },
    '개헌': { w: '나라의 가장 중요한 규칙인 헌법을 고치는 것.', ex: '반에서 제일 중요한 약속을 함께 다시 쓰는 것과 같아.' },
    '헌법': { w: '나라에서 가장 중요한 규칙.', ex: '교실 맨 앞에 붙여 둔 “우리 반 가장 중요한 약속”과 같아.' },
    '선언': { w: '여러 사람 앞에서 분명하게 말하는 것.', ex: '가족 앞에서 “오늘부터 일찍 잘게요!” 하고 말하는 것.' },
    '6·29 선언': { w: '1987년 6월 29일에 “국민의 뜻대로 바꾸겠다.” 하고 약속한 발표.', ex: '모두가 계속 말하자 “알았어, 바꿀게.” 하고 약속한 것과 닮았어.' },
    '인권': { w: '사람이라면 누구나 소중하게 대접받을 권리.', ex: '나이가 어려도 때리거나 놀리면 안 되는 까닭이야.' },
    '집회': { w: '같은 생각을 가진 사람들이 한곳에 모이는 것.', ex: '도서관을 지키자고 동네 사람들이 공원에 모이는 것.' },
    '대화': { w: '서로 말을 주고받는 것.', ex: '싸우지 않고 “너는 어떻게 생각해?” 하고 묻는 것.' },
    '다수결': { w: '더 많은 사람이 고른 쪽으로 정하는 것.', ex: '피구 15명, 축구 8명이면 피구를 하는 것.' },
    '소수 의견': { w: '적은 수의 사람이 가진 생각.', ex: '피구로 정했어도 축구를 고른 8명의 생각도 들어 주는 거야.' },
    '책임': { w: '내가 맡은 일을 끝까지 하는 것.', ex: '강아지 밥 주기를 맡았으면 매일 챙기는 것.' },
    '투표권': { w: '선거에서 표를 낼 수 있는 권리. 우리나라는 18세부터 있어.', ex: '18세가 된 언니나 형이 투표소에 가는 것.' },
    '참정권': { w: '나랏일을 정하는 데 함께할 수 있는 권리.', ex: '투표하는 것이 가장 대표적이야.' },
    '표현의 자유': { w: '내 생각을 말, 글, 그림으로 알릴 수 있는 자유.', ex: '“급식에 과일이 더 나오면 좋겠어요.” 하고 글을 써 붙이는 것.' },
    '주권': { w: '나라의 일을 결정하는 가장 큰 힘. 이 힘은 국민에게 있어.', ex: '반의 일을 결정하는 힘이 반 친구들에게 있는 것과 같아.' },
    '시민': { w: '나라와 동네의 일에 함께하는 사람들.', ex: '동네를 깨끗이 하자고 나선 이웃들.' },
    '항쟁': { w: '옳지 않은 힘에 맞서 끝까지 버티는 것.', ex: '겁이 나도 “그건 옳지 않아요!” 하고 계속 말하는 것.' },
    '정권': { w: '나라를 다스리는 힘, 또는 그 힘을 가진 사람들.', ex: '선거로 대통령이 바뀌면 정권도 바뀌어.' },
    '억압': { w: '하고 싶은 말이나 행동을 힘으로 못 하게 누르는 것.', ex: '말하려고 할 때마다 “조용히 해!” 하고 막는 것.' },
    '평화': { w: '싸움 없이 편안하게 지내는 것.', ex: '다툰 친구와 화해하고 다시 웃으며 노는 것.' },
    '상징': { w: '어떤 뜻을 대신 보여 주는 것.', ex: '하트 모양은 사랑을, 비둘기는 평화를 나타내.' },
    '지방 자치제': { w: '우리 동네 일을 동네 사람들이 뽑은 대표가 정하는 것.', ex: '우리 동네에 도서관을 지을지 동네에서 뽑은 사람들이 정해.' },
    '정당': { w: '나랏일에 대한 생각이 비슷한 사람들의 모임.', ex: '축구를 좋아하는 친구들이 축구부를 만드는 것과 닮았어.' },
    '대통령': { w: '국민이 뽑은 나라의 대표.', ex: '전교 회장이 학교를 대표하는 것과 닮았어.' }
  };
  var VKEYS = Object.keys(VOCAB);
  var VCOUNT = VKEYS.length;

  function vhtml(s) {
    return String(s == null ? '' : s).replace(/\{\{([^}|]+)(?:\|([^}]+))?\}\}/g, function (m, term, disp) {
      var key = String(term).trim();
      if (!VOCAB[key]) return m;
      return '<button type="button" class="vw" data-w="' + escAttr(key) + '" aria-label="' + escAttr(key + ' 쉬운 뜻 보기') + '">' + esc(disp || key) + '</button>';
    });
  }

  // ===== 이야기(왼쪽) · 장면마다 짧게 =====
  var STORY = [
    {
      lab: '장면 1', title: '국민이 처음부터 주인이었을까?',
      paras: [
        '우리는 {{민주주의}} 나라에 살아요. {{국민}}이 나라의 {{주인}}이고, 나랏일을 할 사람도 국민이 뽑아요.',
        '하지만 처음부터 그랬던 건 아니에요. 한 사람이나 한 무리가 마음대로 하는 {{독재}} 정부가 있었어요. 신문과 노래까지 {{검열}}했지요. 국민은 {{권리}}를 빼앗기고 {{자유}}롭게 말하지 못했어요.',
        '이런 {{권위주의}} 정부에 맞서 국민이 주인이 되려고 한 일이 {{민주화}}예요. 큰 사건 세 개를 만나 봐요.'
      ]
    },
    {
      lab: '장면 2 · 1960', title: '“우리 표를 속였다!” 4·19 혁명',
      paras: [
        '1960년 3월 15일, 대통령과 부통령을 뽑는 {{선거}}가 있었어요. 이승만 정부는 이기려고 {{부정 선거}}를 했어요.',
        '이 사실을 안 학생과 {{시민}}은 {{분노}}했어요. 마산에서 시작된 {{시위}}가 전국으로 퍼졌고, 4월 19일에는 수많은 사람이 거리로 나왔어요. 경찰이 총을 쏘아 많은 사람이 {{희생}}되었어요.',
        '그래도 사람들은 {{연대}}했고, 마침내 이승만 대통령이 물러났어요. 국민의 힘으로 나라를 바꾼 {{혁명}}, 바로 {{4·19 혁명}}이에요.'
      ]
    },
    {
      lab: '장면 3 · 1980', title: '서로를 지킨 광주, 5·18 민주화 운동',
      paras: [
        '대통령이 갑자기 세상을 떠난 뒤, 군인 일부가 나라의 힘을 차지하려 했어요. 1980년 5월, 전국에 {{계엄}}이 내려졌어요.',
        '5월 18일, 광주의 학생과 시민이 거리로 나와 “{{비상계엄}}을 풀어라!” 하고 외쳤어요. 군인들은 시위를 {{진압}}했어요. 광주로 오가는 길을 막고, {{언론}}도 막아 소식이 퍼지지 못하게 했지요.',
        '광주 시민들은 음식을 나누고 다친 사람을 돌보았어요. 많은 사람이 {{희생}}되었지만, {{5·18 민주화 운동}}은 뒤에 이어진 민주화의 큰 힘이 되었어요.'
      ]
    },
    {
      lab: '장면 4 · 1987', title: '“대통령은 우리가 뽑자!” 6월 민주 항쟁',
      paras: [
        '1987년, 대학생 박종철 씨가 경찰에 끌려가 조사를 받다가 목숨을 잃었어요. 국민은 크게 {{분노}}했어요. 그런데 정부는 대통령 뽑는 방법을 바꾸지 않겠다고 했어요. 이것이 {{호헌 조치}}예요.',
        '6월 10일부터 전국에서 사람들이 거리로 나왔어요. 학생도, 회사원도, 버스 기사도 “대통령 {{직선제}} {{개헌}}!”을 외쳤어요. 이 일이 {{6월 민주 항쟁}}이에요.',
        '정부는 6월 29일, {{6·29 선언}}으로 국민의 뜻을 받아들였어요. 대통령 직선제, 언론의 자유, {{인권}} 보호, {{지방 자치제}}를 약속했지요. 그해 {{헌법}}이 바뀌어 {{간선제}}가 끝나고, 12월에 국민이 직접 대통령을 뽑았어요.'
      ]
    }
  ];
  var STORY2 = [
    {
      lab: '오늘', title: '그래서 지금 우리는?',
      paras: [
        '① 18세가 되면 {{투표권}}으로 대통령을 직접 뽑아요.<br>② {{언론}}이 정부의 잘못을 말할 수 있어요.<br>③ {{집회}}와 시위를 할 수 있어요.<br>④ 동네 일은 {{지방 자치제}}로 정해요.<br>⑤ {{표현의 자유}}가 있어 내 생각을 말할 수 있어요.',
        '자유에는 {{책임}}도 따라요. 생각이 다르면 {{대화}}하고, {{다수결}}로 정할 때도 {{소수 의견}}을 들어요. 그리고 {{희생}}한 사람들을 잊지 말아요.'
      ]
    }
  ];

  var TIMELINE_HTML = ''
    + '<div class="tlbox"><div class="tlh">🕰️ 한눈에 보기 · 까닭 → 한 일 → 바뀐 것</div>'
    + '<div class="tlrow"><span class="tly">1960</span><div class="tlc"><b>4·19 혁명</b><span>부정 선거 → 학생·시민 시위 → 이승만 대통령이 물러남</span></div></div>'
    + '<div class="tlrow"><span class="tly">1980</span><div class="tlc"><b>5·18 민주화 운동</b><span>계엄 → 광주 시민 시위 → 뒤에 이어진 민주화의 힘</span></div></div>'
    + '<div class="tlrow"><span class="tly">1987</span><div class="tlc"><b>6월 민주 항쟁</b><span>호헌 조치 → 전국에서 시위 → 대통령 직선제</span></div></div>'
    + '</div>';

  // ===== 문제 (4지선다) =====
  var FLOW = [
    {
      id: 'f1', no: 1, type: 'choice', pts: 5,
      stem: '1960년, 학생과 시민이 거리로 나선 까닭은 무엇일까요?',
      opts: ['새 대통령을 축하하려고', '부정 선거에 화가 나서', '운동 경기를 응원하려고', '광주로 가는 길이 막혀서'],
      ans: 1,
      why: '이승만 정부가 3월 15일에 {{부정 선거}}를 했기 때문이에요. 이 일이 {{4·19 혁명}}으로 이어졌어요.'
    },
    {
      id: 'f2', no: 2, type: 'fill', pts: 5,
      stem: '6월 민주 항쟁 뒤, 국민이 대통령을 직접 뽑는 (　　)가 시작되었어요.',
      bank: ['직선제', '간선제', '계엄', '검열'],
      accept: ['직선제', '대통령직선제'],
      why: '국민이 <u>직</u>접 뽑으니까 {{직선제}}예요. 대표가 대신 뽑으면 {{간선제}}예요.'
    },
    {
      id: 'f3', no: 3, type: 'order', pts: 5,
      stem: '먼저 일어난 일부터 차례로 누르세요.',
      initOrder: ['b', 'c', 'a'],
      correct: ['a', 'b', 'c'],
      cards: {
        a: { t: '부정 선거에 맞선 4·19 혁명', short: '4·19 혁명 (1960)' },
        b: { t: '광주 시민들의 5·18 민주화 운동', short: '5·18 민주화 운동 (1980)' },
        c: { t: '직선제를 외친 6월 민주 항쟁', short: '6월 민주 항쟁 (1987)' }
      },
      why: '1960년 4·19 혁명 → 1980년 5·18 민주화 운동 → 1987년 6월 민주 항쟁 차례예요.'
    },
    {
      id: 'f4', no: 4, type: 'choice', pts: 5,
      stem: '4·19 혁명을 차례대로 바르게 이은 것은 무엇일까요?',
      opts: ['대통령이 물러남 → 부정 선거 → 시민이 거리로 나섬', '부정 선거 → 아무도 나서지 않음 → 그대로 끝남', '부정 선거 → 시민이 거리로 나섬 → 대통령이 물러남', '시민이 거리로 나섬 → 대통령이 물러남 → 부정 선거'],
      ans: 2,
      why: '{{부정 선거}}가 까닭이고, 시민이 거리로 나선 것이 한 일이고, 대통령이 물러난 것이 바뀐 것이에요.'
    },
    {
      id: 'f5', no: 5, type: 'choice', pts: 5,
      stem: '민주화로 달라진 우리 생활로 알맞은 것은 무엇일까요?',
      opts: ['정부가 노래를 미리 듣고 막는다', '대통령이 마음대로 다 정한다', '정부의 잘못을 말하면 안 된다', '18세가 되면 대통령을 직접 뽑는다'],
      ans: 3,
      why: '지금은 18세가 되면 {{투표권}}이 있어요. 나머지 셋은 민주주의와 맞지 않는 모습이에요.'
    }
  ];
  var SIT = [
    {
      id: 's1', no: 6, type: 'choice', pts: 5,
      stem: '4·19 혁명 때 거리로 나온 학생들은 어떤 마음이었을까요?',
      opts: ['“국민의 표를 속이다니, 그냥 둘 수 없어!”', '“학교 끝났으니 놀러 가자!”', '“나가면 용돈을 준대!”', '“친구랑 내기했어!”'],
      ans: 0,
      why: '학생들은 {{부정 선거}}로 국민의 뜻이 무시되는 것을 그냥 볼 수 없었어요. 다칠 수도 있었지만 거리로 나섰지요.'
    },
    {
      id: 's2', no: 7, type: 'choice', pts: 5,
      stem: '1987년 6월, 회사원과 버스 기사까지 거리로 나온 까닭은 무엇일까요?',
      opts: ['축제를 구경하려고', '새 집을 받으려고', '대통령을 직접 뽑고 싶어서', '정부가 나오라고 시켜서'],
      ans: 2,
      why: '정부가 대통령 뽑는 방법을 안 바꾸겠다고 하자({{호헌 조치}}), 많은 사람이 {{직선제}}를 외치며 나섰어요.'
    }
  ];
  // ===== 논술 2문제 · 한 단계에 하나씩 (고르기 → 첫머리 이어 쓰기 → 힌트 열어 보기) =====
  var ESSAYS = [
    {
      id: 'e1', no: 8, idx: 1, pts: 35, tag: '지금 내가 누리는 것',
      prompt: '지금 우리가 누리는 것 하나를 골라, 순서대로 하나씩 쓰세요.',
      rubric: [
        { w: 10, plain: '고른 것과 소중한 까닭', q: '(1) 가장 소중한 것을 하나 고르고, 까닭을 쓰세요.', pad: 'e1a', h: 104,
          picks: ['대통령을 직접 뽑기', '내 생각을 자유롭게 말하기', '모여서 바꿔 달라고 외치기', '뉴스가 정부의 잘못을 알리기'], pre: '나는 {p}를 골랐다. 왜냐하면', post: '때문이다.',
          hint: '이것이 없어진다고 생각해 보세요. 무엇이 불편하거나 억울할까요?' },
        { w: 15, plain: '사건 하나와 사람들이 한 일', q: '(2) 이것을 누리게 도와준 사건을 하나 고르고, 그때 사람들이 한 일을 쓰세요.', pad: 'e1b', h: 104,
          picks: ['4·19 혁명', '5·18 민주화 운동', '6월 민주 항쟁'], pre: '{p} 때 사람들은', post: '',
          hint: '왼쪽 이야기에서 고른 사건을 찾아보세요. 사람들이 어디로 나갔고, 무엇을 외쳤나요?' },
        { w: 10, plain: '내가 할 수 있는 일', q: '(3) 이것을 지키려고 내가 할 수 있는 일을 하나 쓰세요.', pad: 'e1c', h: 88,
          pre: '나는 앞으로', post: '하겠다.',
          hint: '학급 회의 시간, 친구와 생각이 다를 때, 반장 선거 날을 떠올려 보세요.' }
      ]
    },
    {
      id: 'e2', no: 9, idx: 2, pts: 30, tag: '기억하고 바꾸기',
      prompt: '민주화를 위해 다치거나 목숨을 잃은 분들이 있어요. 순서대로 하나씩 쓰세요.',
      rubric: [
        { w: 10, plain: '기억하는 방법', q: '(1) 이분들을 잊지 않으려면 무엇을 하면 좋을까요?', pad: 'e2a', h: 88,
          pre: '나는 이분들을 기억하려고', post: '하겠다.',
          hint: '4월 19일, 5월 18일, 6월 10일에 할 수 있는 일이나 책, 영상, 기념관을 떠올려 보세요.' },
        { w: 10, plain: '의견을 잘 듣지 않은 일', q: '(2) 학교나 동네에서 사람들의 의견을 잘 듣지 않는다고 느낀 일을 하나 쓰세요.', pad: 'e2b', h: 104,
          pre: '내가 아쉬웠던 일은', post: '일이다.',
          hint: '급식, 놀이터, 반 규칙, 체육 시간을 떠올려 보세요. 누구의 의견이 빠졌나요?' },
        { w: 10, plain: '바꾸는 방법', q: '(3) 그 일을 어떻게 바꾸면 좋을까요?', pad: 'e2c', h: 88,
          pre: '그래서', post: '하면 좋겠다.',
          hint: '누구에게 말할까요? 어떻게 말할까요? 학급 회의나 건의함도 좋아요.' }
      ]
    }
  ];
  var ALLQ = FLOW.concat(SIT);

  function qById(id) { for (var i = 0; i < ALLQ.length; i++) if (ALLQ[i].id === id) return ALLQ[i]; return null; }
  function essayById(id) { for (var i = 0; i < ESSAYS.length; i++) if (ESSAYS[i].id === id) return ESSAYS[i]; return null; }

  // ===== 상태 =====
  var PEN_KEYS = ['thin', 'normal', 'thick'];
  var STEPS = [];
  ESSAYS.forEach(function (s) { s.rubric.forEach(function (st) { st.sid = s.id; STEPS.push(st); }); });
  var PADIDS = STEPS.map(function (st) { return st.pad; }).concat(['bonus']);
  function defaultState() {
    var d = { v: 1, fs: 18, penSize: 'normal', q: {}, strokes: {}, picks: {}, rubric: {}, first: null, sent: null, submitted: false, sentTime: '' };
    PADIDS.forEach(function (id) { d.strokes[id] = []; });
    ALLQ.forEach(function (q) { d.q[q.id] = { ans: q.type === 'order' ? [] : '' }; });
    ESSAYS.forEach(function (s) { d.rubric[s.id] = s.rubric.map(function () { return ''; }); });
    return d;
  }
  function cleanAns(q, v) {
    if (q.type === 'choice') return typeof v === 'number' && v >= 0 && v < q.opts.length ? v : '';
    if (q.type === 'fill') return typeof v === 'string' ? v.slice(0, 40) : '';
    return Array.isArray(v) ? v.filter(function (k, i, arr) { return q.cards[k] && arr.indexOf(k) === i; }).slice(0, q.correct.length) : [];
  }
  function cloneAns(a) { return Array.isArray(a) ? a.slice() : a; }
  function loadState() {
    var d = defaultState();
    var s = null;
    try { s = JSON.parse(localStorage.getItem(LSK) || 'null'); } catch (e) {}
    if (!s || typeof s !== 'object') return d;
    if (typeof s.fs === 'number' && s.fs >= 15 && s.fs <= 24) d.fs = Math.round(s.fs);
    if (PEN_KEYS.indexOf(s.penSize) >= 0) d.penSize = s.penSize;
    ALLQ.forEach(function (q) {
      var src = s.q && s.q[q.id]; if (!src || typeof src !== 'object') return;
      var a = cleanAns(q, src.ans);
      if (!hasAns(q, a) && hasAns(q, cleanAns(q, src.firstAns))) a = cleanAns(q, src.firstAns); // 바로 채점하던 판에서 다시 풀던 중이면 처음 답을 살린다
      d.q[q.id].ans = a;
    });
    if (s.first && typeof s.first === 'object') { d.first = {}; ALLQ.forEach(function (q) { d.first[q.id] = cleanAns(q, s.first[q.id]); }); }
    else if (s.submitted) { d.first = {}; ALLQ.forEach(function (q) { var o = (s.q && s.q[q.id]) || {}; d.first[q.id] = cleanAns(q, o.firstOk === true || o.firstOk === false ? o.firstAns : o.ans); }); }
    if (s.sent && typeof s.sent === 'object') { d.sent = {}; ALLQ.forEach(function (q) { d.sent[q.id] = cleanAns(q, s.sent[q.id]); }); } // 다시 제출한 답
    STEPS.forEach(function (st) { var v = s.picks && s.picks[st.pad]; if (st.picks && st.picks.indexOf(v) >= 0) d.picks[st.pad] = v; });
    PADIDS.forEach(function (id) {
      if (s.strokes && Array.isArray(s.strokes[id])) {
        d.strokes[id] = s.strokes[id].filter(function (st) { return st && st.kind === 'pen' && Array.isArray(st.pts) && st.pts.length; });
      }
    });
    ESSAYS.forEach(function (sq) {
      var id = sq.id;
      if (s.rubric && Array.isArray(s.rubric[id])) for (var j = 0; j < d.rubric[id].length; j++) { var v = s.rubric[id][j]; d.rubric[id][j] = (v === 'o' || v === 't' || v === 'x') ? v : ''; }
    });
    d.submitted = !!s.submitted;
    if (typeof s.sentTime === 'string' && /^\d{2}:\d{2}$/.test(s.sentTime)) d.sentTime = s.sentTime;
    return d;
  }
  var ST = loadState(), RES = null, KEEP = null;
  function anyContent() { return PADIDS.some(function (id) { return strokesOf(id).length || ST.picks[id]; }) || ALLQ.some(function (q) { return hasAns(q, ST.q[q.id].ans) || (q.type === 'order' && ST.q[q.id].ans.length); }); }
  function save() {
    var had = null; try { had = localStorage.getItem(LSK); } catch (e) {}
    if (!had && !ST.first && !anyContent()) return; // 아무것도 안 쓴 기기는 빈 답을 저장하지 않는다 (다른 기기의 답을 덮지 않게)
    if (KEEP && had) KEEP.fill(ST, loadState()).forEach(function (id) { if (PADS[id]) PADS[id].redraw(); });
    try { localStorage.setItem(LSK, JSON.stringify(ST)); } catch (e) {}
    autoTouch();
  }
  function qrec(id) { return ST.q[id]; }
  function strokesOf(id) { return ST.strokes[id] || []; }
  function rubricVal(sid, i) { return (ST.rubric[sid] && ST.rubric[sid][i]) || ''; }
  function stepDone(st) { return strokesOf(st.pad).length > 0 && (!st.picks || !!ST.picks[st.pad]); }
  function kept(s, i) { return !!RES && (retrying() || !!ST.sent) && !strokesOf(s.rubric[i].pad).length && RES.had(s.no + '-' + (i + 1)); } // 비워 둔 칸 = 지난번 답 그대로
  function passed() { return mode() === 'pass'; }
  function essayWritten(id) { var s = essayById(id); return s.rubric.every(function (st, i) { return stepDone(st) || kept(s, i); }); }

  // ===== 점수 =====
  function isOk(q, a) {
    if (!hasAns(q, a)) return false;
    if (q.type === 'choice') return a === q.ans;
    if (q.type === 'order') return a.every(function (k, i) { return k === q.correct[i]; });
    var norm = function (x) { return String(x || '').replace(/\s+/g, '').replace(/[."'“”‘’]/g, ''); };
    return q.accept.some(function (x) { return norm(x) === norm(a); });
  }
  // ----- 다시 풀기 (retry-fb.js): 맞은 답은 잠그고 틀린 것만 다시 연다. 틀린 문제의 정답은 통과한 뒤에만 보여 준다 -----
  function mode() { return RES ? RES.state() : 'none'; }
  function retrying() { return mode() === 'retry'; }
  // 마지막에 낸 답. 이 기기에 없으면(다른 기기) 채점 때 적어 둔 것으로 채운다
  function lastAns() {
    if (ST.sent || ST.first) return ST.sent || ST.first;
    if (mode() === 'none' || !RES.known(1)) return null;
    var o = {};
    ALLQ.forEach(function (q) {
      var k = RES.known(q.no);
      o[q.id] = k.full || k.s >= q.pts ? (q.type === 'choice' ? q.ans : q.type === 'fill' ? q.accept[0] : q.correct.slice()) : cleanAns(q, q.type === 'choice' ? OPT.indexOf(k.pick) : q.type === 'fill' ? k.pick || '' : []);
    });
    return o;
  }
  function isLocked(q) { var l = lastAns(); return !!l && (!retrying() || isOk(q, l[q.id])); }
  function nowAns(q) { return isLocked(q) ? lastAns()[q.id] : qrec(q.id).ans; }
  function answersNow() { var o = {}; ALLQ.forEach(function (q) { o[q.id] = cloneAns(nowAns(q)); }); return o; }
  function objectiveScore(f) { var t = 0; f = f || lastAns(); if (f) ALLQ.forEach(function (q) { if (isOk(q, f[q.id])) t += q.pts; }); return t; }
  function essayElementScore(w, v) { if (v === 'o') return w; if (v === 't') return Math.round(w / 2); return 0; }
  function essayScore(sid) {
    var s = essayById(sid), t = 0;
    s.rubric.forEach(function (r, i) { t += essayElementScore(r.w, rubricVal(sid, i)); });
    return t;
  }
  function essayTotalScore() { var t = 0; ESSAYS.forEach(function (s) { t += essayScore(s.id); }); return t; }
  function objAnswered() { var n = 0; ALLQ.forEach(function (q) { if (hasAns(q, nowAns(q))) n++; }); return n; }
  function essWritten() { var n = 0; ESSAYS.forEach(function (s) { if (essayWritten(s.id)) n++; }); return n; }
  function rbSumText(s) {
    var n = 0; s.rubric.forEach(function (_, i) { if (rubricVal(s.id, i)) n++; });
    return n ? (essayScore(s.id) + ' / ' + s.pts + '점') : ('채점 대기 / ' + s.pts + '점');
  }
  function rubricStateText(s, i) {
    var v = rubricVal(s.id, i), r = s.rubric[i];
    if (v === 'o') return '○ 충분 · ' + r.w + '점';
    if (v === 't') return '△ 보완 · ' + Math.round(r.w / 2) + '점';
    if (v === 'x') return '× 미포함 · 0점';
    return '채점 전';
  }

  // ===== 어휘 팝오버 =====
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

  // ===== 왼쪽 이야기 HTML =====
  function sceneHtml(sc) {
    var h = '<div class="scene"><div class="sclab">' + esc(sc.lab) + '</div><div class="scttl">' + esc(sc.title) + '</div>';
    sc.paras.forEach(function (p) { h += '<p>' + vhtml(p) + '</p>'; });
    return h + '</div>';
  }
  function leftHtml() {
    var h = '<div class="pguide">점선이 있는 말을 <b>누르면</b> 쉬운 뜻이 나와요.</div>';
    h += '<div class="pbox">';
    STORY.forEach(function (sc) { h += sceneHtml(sc); });
    h += '</div>';
    h += TIMELINE_HTML;
    h += '<div class="pbox pbox2">';
    STORY2.forEach(function (sc) { h += sceneHtml(sc); });
    h += '</div>';
    h += '<details class="vbook" id="vbook"><summary>📖 어려운 말 모아 보기 <small>' + VCOUNT + '개</small></summary><div class="vlist">';
    VKEYS.forEach(function (k) {
      h += '<div class="vrow"><button type="button" class="vw vwl" data-w="' + escAttr(k) + '">' + esc(k) + '</button><span class="vdef">' + esc(VOCAB[k].w) + '</span></div>';
    });
    h += '</div></details>';
    h += '<div class="lfoot">출처: 아이스크림미디어 『사회 6-1』(한춘희, 2022 개정) 1단원 (2) 민주화와 산업화로 달라진 생활 모습 · 2022 개정 교육과정 성취기준 [6사07-02] · study-pad</div>';
    return h;
  }

  function setFontSize(v, quiet) {
    ST.fs = Math.max(15, Math.min(24, Math.round(v)));
    var ls = document.getElementById('lscroll');
    if (ls) ls.style.setProperty('--pfs', ST.fs + 'px');
    var fv = document.getElementById('fsVal');
    if (fv) fv.textContent = ST.fs + 'px';
    if (!quiet) save(); // 페이지를 열 때는 저장하지 않는다
  }

  // ===== 모바일 보기 전환 =====
  var MVIEW = 'passage';
  function setMobileView(v) {
    if (v !== 'passage' && v !== 'quiz') return;
    MVIEW = v;
    hideVocab();
    var kx = document.querySelector('.kx');
    if (kx) { kx.classList.toggle('mview-pass', v === 'passage'); kx.classList.toggle('mview-quiz', v === 'quiz'); }
    document.querySelectorAll('.mswb').forEach(function (bt) {
      var on = bt.getAttribute('data-view') === v;
      bt.classList.toggle('on', on);
      bt.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    if (v === 'quiz') {
      requestAnimationFrame(function () { requestAnimationFrame(padResizeAll); });
      setTimeout(padResizeAll, 80);
    }
  }

  // ===== 문제 HTML =====
  function ansStr(q) {
    if (q.type === 'choice') return OPT[q.ans] + ' ' + q.opts[q.ans];
    if (q.type === 'fill') return '“' + q.accept[0] + '”';
    if (q.type === 'order') return q.correct.map(function (k) { return q.cards[k].short; }).join(' → ');
    return '';
  }
  function hasAns(q, ans) {
    if (q.type === 'choice') return typeof ans === 'number';
    if (q.type === 'fill') return String(ans || '').trim().length > 0;
    if (q.type === 'order') return Array.isArray(ans) && ans.length === q.correct.length;
    return false;
  }
  function sameAns(a, b) { return JSON.stringify(a) === JSON.stringify(b); }
  function objBadge(q) {
    var a = lastAns()[q.id];
    if (isOk(q, a)) return '<span class="qm o">✓ 정답 +' + q.pts + '점</span>';
    if (retrying()) return !hasAns(q, nowAns(q)) || sameAns(nowAns(q), a) ? '<span class="qm x">✗ 다시 풀기</span>' : '<span class="qm none">다시 풀었어요</span>';
    return '<span class="qm x">' + (hasAns(q, a) ? '✗ 오답' : '안 풂') + ' +0점</span>';
  }
  function objFeedback(q) {
    var l = lastAns(); if (!l) return '';
    var ok = isOk(q, l[q.id]), it = RES && RES.item(q.no);
    if (!ok && retrying()) return '<div class="fbk"><i>💭 생각해 보기</i>' + esc(it && it.ask || '이야기에서 다시 찾아 풀어 봐요.') + '</div>';
    if (!ok && mode() !== 'pass') return '';
    return '<div class="fb ' + (ok ? 'right"><b>⭕ 맞았어요!' : 'wrong"><b>정답은 ' + esc(ansStr(q))) + '</b>' + vhtml(q.why) + '</div>';
  }
  function objectiveCard(q) {
    var last = lastAns(), locked = isLocked(q), r = { ans: nowAns(q) }, showAns = !!last && (isOk(q, last[q.id]) || mode() === 'pass');
    var h = '<div class="card qcard" id="card_' + q.id + '">';
    h += '<div class="qhead"><span class="qno">' + q.no + '</span><span class="qs">' + vhtml(q.stem) + '</span>'
      + (last ? objBadge(q) : '<span class="qpts">[' + q.pts + '점]</span>') + '</div>';
    if (q.type === 'choice') {
      h += '<div class="opts' + (q.opts.every(function (t) { return t.length <= 18; }) ? ' two' : '') + '">';
      q.opts.forEach(function (t, i) {
        var sel = r.ans === i;
        var cls = 'opt' + (sel ? ' sel' : '');
        if (showAns && i === q.ans) cls += ' ans';
        else if (sel && last && i === last[q.id]) cls += ' bad';
        h += '<button type="button" class="' + cls + '" data-opt="' + q.id + '" data-i="' + i + '"' + (locked ? ' disabled' : '') + '>'
          + '<span class="oc">' + OPT[i] + '</span><span class="ot">' + esc(t) + '</span>';
        if (showAns && i === q.ans) h += '<span class="obadge okb">정답</span>';
        else if (last && sel && i === last[q.id]) h += '<span class="obadge nob">내 답</span>';
        h += '</button>';
      });
      h += '</div>';
    } else if (q.type === 'fill') {
      h += '<div class="fillrow"><input class="ans" id="fill_' + q.id + '" type="text" value="' + escAttr(r.ans || '') + '" placeholder="여기에 써요" autocomplete="off" autocapitalize="off" spellcheck="false"' + (locked ? ' readonly' : '') + '>'
        + '</div>';
      h += '<div class="fillbank">보기: ' + q.bank.map(function (b) { return '<b>' + esc(b) + '</b>'; }).join(' · ') + '</div>';
    } else if (q.type === 'order') {
      var arr = r.ans || [];
      var pool = q.initOrder.filter(function (k) { return arr.indexOf(k) < 0; });
      h += '<div class="orderpool">';
      if (pool.length) pool.forEach(function (k) { h += '<button type="button" class="ocard" data-ocard="' + q.id + '" data-k="' + k + '"' + (locked ? ' disabled' : '') + '>' + esc(q.cards[k].t) + '</button>'; });

      h += '</div>';
      h += '<div class="orderans"><div class="oah"><span>내가 놓은 순서 ' + arr.length + '/' + q.correct.length + '</span>'
        + ((arr.length && !locked) ? '<button type="button" class="oab" data-oclr="' + q.id + '">비우기</button>' : '') + '</div><div class="oalist">';
      if (!arr.length) h += '<div class="oaempty">카드를 누르면 여기에 놓여요.</div>';
      arr.forEach(function (k, idx) {
        h += '<button type="button" class="ocard placed" data-oun="' + q.id + '" data-k="' + k + '"' + (locked ? ' disabled' : '') + '><span class="onum">' + (idx + 1) + '</span><span class="ot">' + esc(q.cards[k].t) + '</span></button>';
      });
      h += '</div></div>';
    }
    h += objFeedback(q);
    h += '</div>';
    return h;
  }

  function toolHtml() {
    return '<div class="pentools"><button type="button" data-act="pen">✏️ 펜</button><button type="button" data-act="erase">🧽 지우개</button>' + penSizeChipsHtml() + '</div>';
  }
  function padHtml(id, h, label, pre, post) {
    return '<div class="say"><span>' + (pre || '') + '</span><span class="ptool"><button type="button" data-act="undo" data-pad="' + id + '" aria-label="되돌리기">↶</button><button type="button" data-act="clear" data-pad="' + id + '">지우기</button></span></div>'
      + '<div class="penwrap"><canvas id="cv_' + id + '" style="height:' + h + 'px" role="img" aria-label="' + label + ' 답안 칸"></canvas>' + (post ? '<span class="post">' + post + '</span>' : '') + '</div>';
  }
  function preText(st) { return st.pre.replace('{p}', st.picks && ST.picks[st.pad] ? '‘' + ST.picks[st.pad] + '’' : '(　　)'); }
  function essayCard(s) {
    var h = '<div class="card scard" id="card_' + s.id + '"><div class="qhead"><span class="qno sub">' + s.no + '</span><span class="qs">' + vhtml(s.prompt) + '</span><span class="qpts">[' + s.pts + '점]</span>' + (passed() ? '' : '<span class="qm none" id="badge_' + s.id + '"></span>') + '</div>';
    s.rubric.forEach(function (st, i) {
      h += '<div class="step">' + esc(st.q) + ' [' + st.w + '점]</div>';
      if (passed()) { h += RES.inkHtml(PADIDS.indexOf(st.pad), true) + RES.padHtml(s.no + '-' + (i + 1), st.w); return; } // 통과한 뒤: 점수와 쓴 답만 보여 준다
      if (st.picks) h += '<div class="opts two">' + st.picks.map(function (t) { var on = ST.picks[st.pad] === t; return '<button type="button" class="opt' + (on ? ' sel' : '') + '" data-pick="' + st.pad + '" data-v="' + escAttr(t) + '" aria-pressed="' + on + '"><span class="ot">' + esc(t) + '</span></button>'; }).join('') + '</div>';
      if (RES) h += RES.padHtml(s.no + '-' + (i + 1), st.w) + RES.inkHtml(PADIDS.indexOf(st.pad));
      h += '<details class="hint" data-h="' + st.pad + '"' + (HINT_OPEN[st.pad] ? ' open' : '') + '><summary>💡 힌트 보기</summary><div>' + esc(st.hint) + '</div></details>';
      h += padHtml(st.pad, st.h, s.no + '번', esc(preText(st)), st.post);
    });
    return h + '</div>';
  }
  var HINT_OPEN = {};
  function bonusCard() {
    return '<div class="card bncard" id="card_bonus"><div class="qhead"><span class="qno bn">★</span><span class="qs">' + esc(BONUS_PROMPT) + '</span><span class="qpts">[+3점]</span></div>' + (passed() ? RES.inkHtml(PADIDS.indexOf('bonus'), true) : padHtml('bonus', 88, '선택 보너스', '', '')) + '</div>';
  }

  function rubricTableHtml() {
    var h = '<div class="rbtable"><div class="rbttl">✍️ 논술형 채점표 <small>(부모님용 · 65점)</small></div>'
      + '<div class="rblegend"><b>○</b> 만점 · <b>△</b> 절반 · <b>×</b> 0점</div>';
    ESSAYS.forEach(function (s) {
      h += '<div class="rbq" id="rbq_' + s.id + '"><div class="rbqh"><b>논술 ' + s.idx + ' · ' + s.no + '번</b><span class="qpts">' + s.pts + '점</span><span class="rbsum" id="rbsum_' + s.id + '">' + rbSumText(s) + '</span></div>';
      s.rubric.forEach(function (r, i) {
        var v = rubricVal(s.id, i);
        h += '<div class="rbrow" data-rq="' + s.id + '" data-ri="' + i + '"><div class="rbe"><span class="rbi">' + (i + 1) + '</span><span class="rbt">' + esc(r.plain) + '</span><span class="rbw">' + r.w + '점</span></div>'
          + '<div class="rbctl"><span class="rbchips">'
          + '<button type="button" data-rq="' + s.id + '" data-ri="' + i + '" data-v="o" class="' + (v === 'o' ? 'on' : '') + '">○ 충분</button>'
          + '<button type="button" data-rq="' + s.id + '" data-ri="' + i + '" data-v="t" class="' + (v === 't' ? 'on' : '') + '">△ 보완</button>'
          + '<button type="button" data-rq="' + s.id + '" data-ri="' + i + '" data-v="x" class="' + (v === 'x' ? 'on' : '') + '">× 미포함</button>'
          + '</span><span class="rstate" id="rbstate_' + s.id + '_' + i + '">' + rubricStateText(s, i) + '</span></div></div>';
      });
      h += '</div>';
    });
    return h + '</div>';
  }
  function resultSectionHtml() {
    var obj = objectiveScore(), ess = essayTotalScore(), tot = obj + ess;
    var pass = tot >= 80;
    if (!lastAns() || mode() !== 'none') return ''; // 채점 결과가 오면 맨 위에 보여 준다
    var h = '<div class="sect"><span class="sectn">점수</span><b>내 점수</b><small>80점이면 통과</small></div>';
    h += '<div class="card" id="result">';
    h += '<div class="scorebar">'
      + '<div class="sbox"><span>객관식 (처음 제출)</span><b id="scObj">' + obj + ' / 35점</b></div>'
      + '<div class="sbox"><span>논술형 (부모님 채점)</span><b id="scEss">' + ess + ' / 65점</b></div>'
      + '<div class="sbox tot"><span>합계 (보너스 빼고)</span><b id="scTot">' + tot + ' / 100점</b></div>'
      + '</div>';
    h += '<div class="passbadge ' + (pass ? 'pass' : 'progress') + '" id="passBadge">'
      + '<span class="pbkick" id="pbKick">' + (pass ? '🎉 통과!' : '아직 통과 전') + '</span>'
      + '<span class="pbmain" id="pbMain">' + (pass ? '80점 이상! 잘했어요!' : '80점까지 ' + (80 - tot) + '점 남았어요') + '</span>'
      + '<span class="pbnote" id="pbNote">' + (pass ? '논술 채점까지 끝났어요.' : '논술 점수는 부모님이 채점하면 더해져요.') + '</span>'
      + '</div>';
    h += '<details class="hint rbd"' + (HINT_OPEN.rb ? ' open' : '') + ' data-h="rb"><summary>✍️ 논술 채점표 (부모님용)</summary>' + rubricTableHtml() + '</details>';
    h += '</div>';
    return h;
  }
  function expCardHtml() {
    return '<div class="card" id="expCard"><div class="ftitle">📤 제출하기</div>'
      + '<div class="expwrap" id="expArea"></div>'
      + '<button type="button" class="go gray resetsm" id="btnReset">처음부터 다시 하기</button>'
      + '<div class="fnote">답은 이 기기에 자동 저장돼요.</div></div>';
  }

  function refreshRubricUI(sid, ri) {
    var v = rubricVal(sid, ri), s = essayById(sid);
    var row = document.querySelector('.rbrow[data-rq="' + sid + '"][data-ri="' + ri + '"]');
    if (row) row.querySelectorAll('.rbchips button').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-v') === v); });
    var st = document.getElementById('rbstate_' + sid + '_' + ri);
    if (st) st.textContent = rubricStateText(s, ri);
    var sum = document.getElementById('rbsum_' + sid);
    if (sum) sum.textContent = rbSumText(s);
  }
  function refreshScores() {
    var obj = objectiveScore(), ess = essayTotalScore(), tot = obj + ess, pass = tot >= 80;
    var a = document.getElementById('scObj'); if (a) a.textContent = obj + ' / 35점';
    var b = document.getElementById('scEss'); if (b) b.textContent = ess + ' / 65점';
    var c = document.getElementById('scTot'); if (c) c.textContent = tot + ' / 100점';
    var pb = document.getElementById('passBadge');
    if (pb) pb.className = 'passbadge ' + (pass ? 'pass' : 'progress');
    var k = document.getElementById('pbKick'); if (k) k.textContent = pass ? '🎉 통과!' : '아직 통과 전';
    var m = document.getElementById('pbMain'); if (m) m.textContent = pass ? '80점 이상! 잘했어요!' : ('80점까지 ' + (80 - tot) + '점 남았어요');
    var n = document.getElementById('pbNote'); if (n) n.textContent = pass ? '논술 채점까지 끝났어요.' : '논술 점수는 부모님이 채점하면 더해져요.';
  }
  function updateProgress() {
    var nObj = objAnswered(), nEss = essWritten();
    var t = document.getElementById('progTxt'); if (t) t.textContent = '푼 문제 ' + nObj + '/7 · 논술 ' + nEss + '/2';
    ESSAYS.forEach(function (s) {
      var ok = essayWritten(s.id), b = document.getElementById('badge_' + s.id);
      if (b) { b.className = 'qm ' + (ok ? 'o' : 'none'); b.textContent = ok ? '✓ 다 씀' : (s.rubric.some(function (st) { return strokesOf(st.pad).length || ST.picks[st.pad]; }) ? '쓰는 중' : '아직 안 씀'); }
    });
    var f = document.getElementById('progFill'); if (f) f.style.width = Math.round((nObj + nEss) / 9 * 100) + '%';
  }

  // ===== 객관식 동작 =====
  function selectOption(id, i) {
    var q = qById(id), r = qrec(id);
    if (!q || isLocked(q)) return;
    r.ans = i;
    save(); renderRight();
  }
  function orderTap(id, k) {
    var q = qById(id), r = qrec(id);
    if (!q || q.type !== 'order') return;
    if (isLocked(q)) return;
    if (!q.cards[k] || (r.ans || []).indexOf(k) >= 0) return;
    if ((r.ans || []).length >= q.correct.length) return;
    r.ans = (r.ans || []).concat([k]);
    save(); renderRight();
  }
  function orderUntap(id, k) {
    var r = qrec(id);
    if (!r || isLocked(qById(id))) return;
    r.ans = (r.ans || []).filter(function (x) { return x !== k; });
    save(); renderRight();
  }
  function orderClear(id) {
    var r = qrec(id);
    if (!r || isLocked(qById(id))) return;
    r.ans = [];
    save(); renderRight();
  }
  function resetAll() {
    if (!confirm(ST.first ? '쓴 글과 필기를 모두 지울까요? 고르기 결과는 그대로 남아요.' : '처음부터 다시 할까요? 지금까지 쓴 답과 필기가 모두 지워져요.')) return;
    var old = ST; ST = defaultState();
    if (old.first) { ST.first = old.first; ST.sent = old.sent; ST.q = old.q; ST.submitted = old.submitted; ST.sentTime = old.sentTime; }
    UNDO = {}; if (KEEP) KEEP.touch();
    save();
    setFontSize(ST.fs, true);
    renderRight();
    hideVocab();
  }

  // ===== 필기(애플펜슬 전용 · study-pad 1e7b59b 패턴) =====
  var MODE = 'pen';                  // 'pen' | 'erase'
  var PEN_W = 2.8 / 260;             // 펜 굵기(칸 높이 1 기준)
  var SUBJ_PEN_W = 3.2 / 420;        // 논술형(.subjpen, 높이 420) 전용 기본 굵기
  var PEN_SIZES = { thin: 0.6, normal: 1, thick: 1.45 };
  var PEN_SIZE_LABEL = { thin: '가늘게', normal: '보통', thick: '굵게' };
  function penSizeMul() { return PEN_SIZES[ST.penSize] || 1; }
  function padBaseW(canvas) { return (canvas && canvas.closest && canvas.closest('.subjpen')) ? SUBJ_PEN_W : PEN_W; }
  function penSizeChipsHtml() {
    var h = '<span class="psize" role="group" aria-label="펜 굵기">';
    PEN_KEYS.forEach(function (k) {
      var on = ST.penSize === k;
      h += '<button type="button" class="psb' + (on ? ' on' : '') + '" data-psize="' + k + '" aria-pressed="' + (on ? 'true' : 'false') + '" title="펜 굵기 ' + PEN_SIZE_LABEL[k] + '"><i class="psdot"></i>' + PEN_SIZE_LABEL[k] + '</button>';
    });
    return h + '</span>';
  }
  function syncPenSizeUI() {
    document.querySelectorAll('.psize [data-psize]').forEach(function (b) {
      var on = b.getAttribute('data-psize') === ST.penSize;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }
  function setPenSize(v) {
    if (!PEN_SIZES[v]) return;
    ST.penSize = v;
    save();
    syncPenSizeUI();
  }
  var RULE_STEP = 36;
  var SUBJ_RULE_STEP = RULE_STEP * 0.7;
  var ERASE_R = 14;
  var UNDO = {};
  var PADS = {};
  function inPenPad(t) { if (t && t.nodeType !== 1) t = t.parentNode; return !!(t && t.closest && t.closest('.penwrap')); }
  // 필기 칸은 펜(Apple Pencil / S-Pen) 전용 — 손가락 터치는 칸 안에서 페이지를 끌지 못하게 막는다(그리지도 않는다).
  document.addEventListener('touchstart', function (e) { if (inPenPad(e.target)) e.preventDefault(); }, { passive: false });
  document.addEventListener('touchmove', function (e) { if (inPenPad(e.target)) e.preventDefault(); }, { passive: false });
  document.addEventListener('selectstart', function (e) { if (inPenPad(e.target)) e.preventDefault(); });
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

  function clamp01(x, lo, hi) { return x < lo ? lo : (x > hi ? hi : x); }
  function segDist(px, py, ax, ay, bx, by) {
    var dx = bx - ax, dy = by - ay, len = dx * dx + dy * dy;
    var t = len ? Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / len)) : 0;
    var cx = ax + t * dx, cy = ay + t * dy;
    return Math.sqrt((px - cx) * (px - cx) + (py - cy) * (py - cy));
  }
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
  function initPad(id) {
    var canvas = document.getElementById('cv_' + id);
    if (!canvas) return;
    if (!ST.strokes[id]) ST.strokes[id] = [];
    if (canvas._penPad) { PADS[id] = canvas._penPad; return; }
    var pad = { id: id, canvas: canvas, cw: 0, ch: 0, dpr: 1, pid: null, erasing: false, eraseChanged: false };
    canvas._penPad = pad;
    PADS[id] = pad;

    pad.redraw = function () {
      if (!canvas.width || !canvas.height) return;
      var ctx = canvas.getContext('2d');
      ctx.setTransform(pad.dpr, 0, 0, pad.dpr, 0, 0);
      ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, pad.cw, pad.ch);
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
        ST.strokes[id].push({ kind: 'pen', color: '#111111', w: 3 / (r.height || 100), sw: penSizeMul(), ar: (r.width || 1) / (r.height || 1), pts: [p] });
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
  var RPT = null;
  function padResizeAll() {
    Object.keys(PADS).forEach(function (id) { var p = PADS[id]; if (p && p.canvas && p.canvas.isConnected) p.resize(); });
  }
  window.addEventListener('resize', function () { clearTimeout(RPT); RPT = setTimeout(padResizeAll, 150); hideVocab(); });
  window.addEventListener('orientationchange', function () { setTimeout(padResizeAll, 250); });

  function syncMode() {
    document.querySelectorAll('.pentools [data-act="pen"]').forEach(function (b) { b.classList.toggle('on', MODE === 'pen'); });
    document.querySelectorAll('.pentools [data-act="erase"]').forEach(function (b) { b.classList.toggle('on', MODE === 'erase'); });
  }
  function updatePadUI() {}
  function onTool(act, id) {
    if (act === 'pen') { MODE = 'pen'; syncMode(); }
    else if (act === 'erase') { MODE = 'erase'; syncMode(); }
    else if (act === 'undo') {
      var st = UNDO[id]; if (!st || !st.length) return;
      if (KEEP) KEEP.touch(id); ST.strokes[id] = st.pop().slice(); save();
      var pd = PADS[id]; if (pd) pd.redraw();
      updatePadUI(id); updateProgress();
    } else if (act === 'clear') {
      if (!strokesOf(id).length) return;
      if (!confirm('이 칸을 전부 지울까요?')) return;
      var hh = UNDO[id] = UNDO[id] || []; hh.push(ST.strokes[id].slice()); if (hh.length > 60) hh.shift();
      if (KEEP) KEEP.touch(id); ST.strokes[id] = []; save();
      var pd2 = PADS[id]; if (pd2) pd2.redraw();
      updatePadUI(id); updateProgress();
    }
  }

  // ===== 답안 PNG 합본 · 제출 =====
  var lastPngUrl = null, expImgShown = false, subBusy = false, subErr = '';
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
  function hhmmNow() {
    var d = new Date();
    function p(n) { return ('0' + n).slice(-2); }
    return p(d.getHours()) + ':' + p(d.getMinutes());
  }
  function pngFname() { return '사회_민주화_답안_' + ymd() + '.png'; }
  function subAt(no) {
    if (ST.sentTime) return ST.sentTime;
    try { var v = JSON.parse(localStorage.getItem('sp-hissub-' + no) || 'null'); if (v && typeof v.at === 'string') return v.at.slice(0, 5); } catch (e) {}
    return '';
  }
  function setSubAt(no) {
    var at = hhmmNow();
    try { localStorage.setItem('sp-hissub-' + no, JSON.stringify({ at: at, ts: new Date().toISOString() })); } catch (e) {}
    return at;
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
  // first 를 넘기면(제출할 때) 그 답으로 채점해 그린다. 제출 전에는 고른 답만 적고 맞고 틀림은 적지 않는다.
  function buildCombinedPng(first) {
    var last = lastAns(), re = !!last && (retrying() || !!ST.sent), first0 = ST.first || last;
    if (!first && !retrying()) first = last;
    var W = 1000, PX = 40;
    var F = '-apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif';
    var scratch = document.createElement('canvas').getContext('2d');
    var items = [], y = 0;
    function addText(text, font, color, lh, after) {
      var lines = wrapLines(scratch, text, W - PX * 2, font);
      items.push({ t: 'text', lines: lines, font: font, color: color, lh: lh, y: y });
      y += lines.length * lh + (after || 0);
    }
    function addHead(text) { items.push({ t: 'head', text: text, y: y }); y += 42; }
    function addStrokeBox(sid, maxH, maxK, empty) {
      var strokes = strokesOf(sid);
      var box = { t: 'box', x: PX, y: y, w: W - PX * 2, h: 110, strokes: [], text: '' };
      if (!strokes.length) { box.text = empty || '아직 쓰지 않음'; }
      else {
        var minU = 1e9, minV = 1e9, maxU = -1e9, maxV = -1e9;
        strokes.forEach(function (st) { st.pts.forEach(function (p) { if (p.u < minU) minU = p.u; if (p.u > maxU) maxU = p.u; if (p.v < minV) minV = p.v; if (p.v > maxV) maxV = p.v; }); });
        var bw = Math.max(maxU - minU, 0.06), bh = Math.max(maxV - minV, 0.06);
        var aw = W - PX * 2 - 40, mh = maxH || 360;
        var k = Math.min(aw / bw, mh / bh, maxK || 150);
        box.k = k; box.minU = minU; box.minV = minV; box.strokes = strokes; box.dw = bw * k; box.aw = aw;
        box.h = Math.max(120, Math.round(bh * k + 60));
      }
      items.push(box); y += box.h + 14;
    }

    addText('아똥이 사회 6-1 · 1단원 (2) 민주화 1차시 — 내 답안', 'bold 32px ' + F, '#1d2430', 44, 6);
    addText('아이스크림미디어 사회 6-1 (한춘희, 2022 개정) · [6사07-02] · ' + fmtNow() + ' · 기본 100점 + 보너스 3점', '21px ' + F, '#5a6577', 30, 10);
    var obj = objectiveScore(first);
    if (re) addText(first ? '■ 다시 제출' : '■ 다시 푸는 중', 'bold 25px ' + F, '#b0305a', 36, 4);
    addText(!first ? '아직 제출 전 · 푼 문제 ' + objAnswered() + '/7' : (re ? '객관식(다시 제출): ' + obj + ' / 35점   ·   처음 제출: ' + objectiveScore(first0) : '객관식(처음 제출): ' + obj) + ' / 35점   ·   논술형: ' + (essayTotalScore() ? essayTotalScore() + ' / 65점   ·   합계: ' + (obj + essayTotalScore()) + ' / 100점' : '채점 대기 / 65점'), 'bold 24px ' + F, '#2d5bb8', 36, 6);
    addText('80점 이상 통과 · 논술은 부모님이 채점 · 선택 보너스 +0~+3점', '20px ' + F, '#5a6577', 28, 14);
    addText('■ 1·2층 · 흐름 잡기 + 그 시대 눈으로 보기 (객관식 7문항 × 5점)', 'bold 24px ' + F, '#1d2430', 34, 8);
    ALLQ.forEach(function (q) {
      var a = first ? first[q.id] : nowAns(q), ok = isOk(q, a), given = says(a), f0 = re && !isOk(q, first0[q.id]) ? '   (처음: ' + says(first0[q.id]) + ' ✗)' : '';
      function says(a) { return !(hasAns(q, a) || (q.type === 'order' && a.length)) ? '안 풂' : q.type === 'choice' ? OPT[a] + ' ' + q.opts[a] : q.type === 'fill' ? '“' + a + '”' : a.map(function (k) { return q.cards[k].short; }).join(' → '); }
      addText(q.no + '번   ' + (f0 ? '다시 푼 답: ' : '내 답: ') + given + (!first ? '' : ok ? '  →  ✓ 정답 +' + q.pts + '점' : '  →  ✗ +0점' + (mode() === 'pass' ? ' · 정답: ' + ansStr(q) : '')) + f0, '21px ' + F, !first ? '#33405a' : ok ? '#1e6b3a' : '#8a1c1c', 30, 4);
    });
    y += 10;
    ESSAYS.forEach(function (s) {
      addHead(s.no + '번 · ' + s.tag + '  [' + s.pts + '점]');
      s.rubric.forEach(function (st, i) {
        var v = rubricVal(s.id, i);
        addText(st.q + ' [' + st.w + '점]' + (v ? '  → ' + essayElementScore(st.w, v) + '점' : ''), 'bold 21px ' + F, '#33405a', 30, 4);
        addText(preText(st), '21px ' + F, '#2d5bb8', 29, 4);
        addStrokeBox(st.pad, 300, st.h * 1.6, kept(s, i) ? '지난번 답 그대로' : '');
        if (st.post) { y -= 8; addText(st.post, '21px ' + F, '#2d5bb8', 29, 10); }
      });
    });
    addHead('★ 선택 보너스 (+3점 · 안 써도 감점 없음)');
    addText(BONUS_PROMPT, '21px ' + F, '#33405a', 30, 8);
    addStrokeBox('bonus', 260, 150);
    addText('출처: 아이스크림미디어 사회 6-1 (한춘희, 2022 개정) 1단원 (2) · 2022 개정 교육과정 [6사07-02] · study-pad', '18px ' + F, '#7a8499', 26, 0);
    y += 24;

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
  function missing() {
    return ALLQ.filter(function (q) { return !hasAns(q, nowAns(q)); }).concat(ESSAYS.filter(function (s) { return !essayWritten(s.id); })).map(function (q) { return q.no + '번'; });
  }
  function expAreaHtml() {
    var no = SUBMIT_NO, fname = pngFname(), at = subAt(no);
    var stat;
    if (subBusy) stat = '<div class="substat busy" id="subStat">⏳ 전송 중…</div>';
    else if (subErr) stat = '<div class="substat err" id="subStat">⚠️ 제출 실패: ' + esc(subErr) + ' — 잠시 뒤 다시 눌러 주세요. (PNG 저장은 돼요)</div>';
    else if (retrying()) stat = '<div class="substat" id="subStat">고친 뒤 다시 제출하기를 눌러 주세요.</div>';
    else if (at) stat = '<div class="substat ok" id="subStat">✅ ' + (ST.sent ? '다시 ' : '') + '제출 완료! (' + esc(at) + ')' + (ST.first && mode() !== 'pass' ? ' · 객관식 ' + objectiveScore() + ' / 35점' + (essayTotalScore() ? '' : ' · 논술 65점은 채점을 기다려요') : '') + '</div>';
    else stat = '<div class="substat" id="subStat">아직 제출 전이에요. 다 풀면 눌러 주세요.</div>';
    var pngCtl = lastPngUrl
      ? '<a class="go dlbtn" id="dlPng" href="' + lastPngUrl + '" download="' + fname + '">⬇︎ PNG 저장 (' + fname + ')</a>'
      : '<button type="button" class="go dlbtn" id="dlPng">⬇︎ PNG 저장 (' + fname + ')</button>';
    return '<div class="expbar">'
      + '<button type="button" class="go subbtn" id="btnSubmit"' + (subBusy ? ' disabled' : '') + '>' + (subBusy ? '⏳ 전송 중…' : retrying() || at ? '📤 다시 제출하기' : '📤 제출하기') + '</button>'
      + pngCtl + '</div>' + stat
      + (expImgShown && lastPngUrl ? '<img class="expimg" id="expImg" src="' + lastPngUrl + '" alt="논술·보너스 손글씨 답안 합본"><div class="penhint">아이패드에서는 이미지를 길게 눌러 ‘사진 앱에 저장’을 눌러도 돼요. 안 쓰고 비운 칸은 “아직 쓰지 않음”으로 들어가요.</div>' : '');
  }
  function renderExpArea() {
    var area = document.getElementById('expArea');
    if (!area) return;
    area.innerHTML = expAreaHtml();
    var bs = document.getElementById('btnSubmit');
    if (bs) bs.onclick = onSubmit;
    var dl = document.getElementById('dlPng');
    if (dl && !lastPngUrl) dl.onclick = onPng;
  }
  function onPng() {
    if (!document.getElementById('expArea')) return;
    finishPens();
    var c = buildCombinedPng();
    var fname = pngFname();
    c.toBlob(function (blob) {
      if (!blob) { alert('이미지를 만들지 못했어요.'); return; }
      if (lastPngUrl) { try { URL.revokeObjectURL(lastPngUrl); } catch (e) {} }
      lastPngUrl = URL.createObjectURL(blob);
      expImgShown = true;
      renderExpArea();
      var wrap = document.getElementById('expArea');
      if (wrap && wrap.scrollIntoView) { try { wrap.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (e) {} }
    }, 'image/png');
  }
  function onSubmit() {
    if (subBusy) return;
    finishPens();
    var miss = missing();
    if (miss.length && !confirm(miss.join(', ') + ' 문제를 안 풀었습니다. 그래도 제출할까요?')) return;
    var again = retrying(), before = lastAns(), sent = answersNow(), c = buildCombinedPng(sent);
    subBusy = true; subErr = '';
    renderExpArea();
    var dataUrl = '';
    try { dataUrl = canvasDataUrlForSubmit(c); } catch (e) { dataUrl = ''; }
    if (!dataUrl || dataUrl.indexOf('data:image/') !== 0) {
      subBusy = false; subErr = '이미지를 만들지 못했어요';
      renderExpArea(); return;
    }
    var note = '아똥이 사회 6-1 1단원 (2) 민주화 1차시 제출 · 객관식 ' + objectiveScore(sent) + '/35 · 논술 채점 대기 · 쉬운 판' + (again ? ' · 다시 제출' : '');
    fetch(SUBMIT_API, {
      method: 'POST', credentials: 'omit', redirect: 'follow',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ lesson: SUBMIT_LESSON, note: note, answers: [{ no: SUBMIT_NO, data: dataUrl }] })
    })
      .then(function (r) { return r.json(); })
      .then(function (res) {
        if (!res || !res.ok) throw new Error(res && res.error ? res.error : '알 수 없는 오류');
        ST.sentTime = setSubAt(SUBMIT_NO); ST.submitted = true; if (!ST.first) ST.first = before || sent; if (again) ST.sent = sent; save(); autoNoteSubmitted();
        subBusy = false; subErr = '';
        lastPngUrl = ''; expImgShown = false;
        finishPens(); renderRight();
        var wrap = document.getElementById('expArea');
        if (wrap && wrap.scrollIntoView) { try { wrap.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (e) {} }
      })
      .catch(function (err) {
        subBusy = false;
        subErr = String(err && err.message ? err.message : (err || '네트워크 오류')).slice(0, 120);
        renderExpArea();
      });
  }

  // ===== 📸 서버에 저장된 아똥이 손글씨 (API2 읽기 전용) =====
  // 이 기기의 localStorage 답안과 별개로, 시트에 올라가 있는 가장 최신 손글씨 사진을 읽어서 보여 준다.
  // 다른 기기(재일 님 아이패드)에서 열어도 20초마다 새 행을 조용히 확인하고, 행 번호(img)가 바뀐 때만 다시 받는다.
  // ※ 읽기(api=status·api=img)만 한다 — 자동 업로드(-진행임시)를 부르지 않는다.
  var API2 = 'https://script.google.com/macros/s/AKfycbz8HaUPKFXRrZ0OZKoX0hB1u_I_VtUnN4cDZztOqoRAzgO-KvjzowN3KOcXoLFbk7NS/exec';
  var SV = { slot: '', keys: [], idx: null, cache: {}, loading: {}, fail: {}, busy: false, timer: null, visHooked: false, min: false, status: 'idle' };
  // 예전 번호로 올라온 줄도 함께 읽는다
  function svAliases(no) { return [no]; }
  function svNo(no) { return no.replace(/^(국어|사회)아[가-힣](?=\d)/, '$1아똥이'); }
  function svTimeText(t) {
    var m = /^(\d{4})-(\d\d)-(\d\d) (\d\d):(\d\d)/.exec(String(t || ''));
    return m ? (+m[2]) + '/' + (+m[3]) + ' ' + m[4] + ':' + m[5] : String(t || '');
  }
  function svCap(e) { return '아똥이 손글씨 · ' + svTimeText(e.t) + (e.tmp ? ' · 임시 저장' : ' · 제출본'); }
  // 이 학습지(submitNo)로 올라온 줄 중 사진(img 행 번호)이 있는 가장 최신 한 줄을 고른다.
  function svPickRows(rows) {
    var best = null;
    (rows || []).forEach(function (r) {
      if (!r || !r.no || !r.t || !r.img) return;
      var no = String(r.no), tmp = /-진행임시$/.test(no), base = svNo(no.replace(/-진행임시$/, ''));
      if (SV.keys.indexOf(base) < 0) return;
      var e = { t: String(r.t), tmp: tmp, img: Number(r.img) };
      if (!best || e.t > best.t || (e.t === best.t && e.tmp && !best.tmp)) best = e;
    });
    return best;
  }
  function svGet(url) {
    return fetch(url, { credentials: 'omit', redirect: 'follow' }).then(function (r) { return r.json(); })
      .then(function (res) { if (!res || !res.ok) throw new Error(res && res.error ? res.error : '불러오기 실패'); return res.data; });
  }
  function svLoad() {
    if (!SV.keys.length || SV.busy) return;
    SV.busy = true;
    svGet(API2 + '?api=status&t=' + Date.now()).then(function (d) {
      SV.idx = svPickRows(d && d.rows);
      SV.status = SV.idx ? 'ok' : 'empty';
    }, function () {
      if (!SV.idx) SV.status = 'err';
    }).then(function () { SV.busy = false; svPaint(); });
  }
  function svFetch(r) {
    r = Number(r);
    if (!r || SV.cache[r] || SV.loading[r]) return;
    if (SV.fail[r] && Date.now() - SV.fail[r] < 60000) return;
    SV.loading[r] = 1;
    svGet(API2 + '?api=img&r=' + encodeURIComponent(r)).then(function (d) {
      SV.cache[r] = 'data:' + d.mime + ';base64,' + d.b64;
      delete SV.fail[r];
    }, function () { SV.fail[r] = Date.now(); }).then(function () {
      delete SV.loading[r];
      svPaint();
    });
  }
  function svStartTab(no) {
    if (!no || SV.slot === no) return;
    SV.slot = no; SV.keys = svAliases(no); SV.idx = null; SV.status = 'idle';
    if (!SV.visHooked && document.addEventListener) {
      SV.visHooked = true;
      document.addEventListener('visibilitychange', function () { if (!document.hidden && SV.slot) svLoad(); });
      window.addEventListener('resize', function () { if (SV.idx) svPaint(); });
    }
    if (!SV.timer) SV.timer = setInterval(function () { if (!document.hidden && SV.slot) svLoad(); }, 20000);
    svLoad();
  }
  function svHtml() {
    return '<div class="svcard" id="svCard">'
      + '<div class="svhead"><span class="svt">📸 서버에 저장된 아똥이 손글씨 보기</span>'
      + '<span class="svcap" id="svCap"></span>'
      + '<button type="button" class="svtog" id="svTog" aria-expanded="true">접기 ▴</button></div>'
      + '<div class="svbody" id="svBody">'
      + '<div class="svst" id="svSt">서버에 올라온 손글씨를 확인하는 중…</div>'
      + '<div class="svcrop" id="svCrop" role="button" tabindex="0" aria-label="아똥이가 서버에 올린 손글씨 답안 미리보기 — 크게 보기" style="display:none"><img id="svPrev" alt="아똥이 손글씨 답안 미리보기"></div>'
      + '<div class="svhint" id="svHint" style="display:none">🔍 누르면 전체 크게 보기</div>'
      + '</div></div>';
  }
  // 미리보기는 세로로 긴 합본 답안지를 카드 안에 250px 창으로 잘라 보여 주고(손글씨가 있는 서술형 부근부터),
  // 탭하면 라이트박스에서 원본 크기로 세로 스크롤하며 본다.
  function svPaint() {
    var box = document.getElementById('svCard'); if (!box) return;
    var cap = document.getElementById('svCap'), st = document.getElementById('svSt'), crop = document.getElementById('svCrop'), prev = document.getElementById('svPrev'), hint = document.getElementById('svHint');
    var body = document.getElementById('svBody'), tog = document.getElementById('svTog');
    if (tog) { tog.textContent = SV.min ? '펼치기 ▾' : '접기 ▴'; tog.setAttribute('aria-expanded', SV.min ? 'false' : 'true'); }
    if (body) body.style.display = SV.min ? 'none' : 'block';
    if (!SV.idx) {
      box.className = 'svcard svempty';
      if (cap) cap.textContent = '';
      if (crop) crop.style.display = 'none';
      if (hint) hint.style.display = 'none';
      if (st) {
        st.style.display = 'block';
        st.textContent = SV.status === 'err' ? '서버 확인에 실패했어 · 20초 뒤 다시 확인할게'
          : (SV.status === 'empty' ? '아직 서버에 올라온 손글씨 없음' : '서버에 올라온 손글씨를 확인하는 중…');
      }
      return;
    }
    box.className = 'svcard';
    var c = svCap(SV.idx);
    if (cap) cap.textContent = c;
    if (SV.cache[SV.idx.img]) {
      if (st) st.style.display = 'none';
      if (crop) crop.style.display = 'block';
      if (hint) hint.style.display = SV.min ? 'none' : 'block';
      var key = SV.idx.img + '|' + SV.idx.t + '|' + (SV.idx.tmp ? 1 : 0);
      if (prev && prev.__key !== key) { prev.src = SV.cache[SV.idx.img]; prev.__key = key; }
    } else {
      if (crop) crop.style.display = 'none';
      if (hint) hint.style.display = 'none';
      if (st) { st.style.display = 'block'; st.textContent = SV.fail[SV.idx.img] ? '사진을 못 불러왔어 · 잠시 뒤 다시 확인할게' : '서버 사진 불러오는 중…'; }
      svFetch(SV.idx.img);
    }
  }
  function svZoom() {
    var e = SV.idx; if (!e || !SV.cache[e.img]) return;
    var ov = document.createElement('div'); ov.className = 'svov';
    ov.innerHTML = '<div class="svbox"><div class="svtop"><span class="svcap2">' + esc(svCap(e)) + '</span>'
      + '<button type="button" class="svclose">닫기 ✕</button></div>'
      + '<div class="svscr"><img alt="아똥이가 서버에 올린 손글씨 답안 크게 보기" src="' + SV.cache[e.img] + '"></div></div>';
    document.body.appendChild(ov);
    function close() { ov.remove(); document.removeEventListener('keydown', onKey); }
    function onKey(ev) { if (ev.key === 'Escape') close(); }
    ov.querySelector('.svclose').onclick = close;
    ov.addEventListener('click', function (ev) { if (ev.target === ov) close(); });
    document.addEventListener('keydown', onKey);
  }
  function svBind() {
    var crop = document.getElementById('svCrop'), tog = document.getElementById('svTog');
    if (crop) {
      crop.onclick = svZoom;
      crop.onkeydown = function (ev) { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); svZoom(); } };
    }
    if (tog) tog.onclick = function () { SV.min = !SV.min; svPaint(); };
    svPaint();
  }

  // ===== 오른쪽(문제) 렌더 =====
  function renderRight() {
    var rt = document.getElementById('right');
    if (!rt) return;
    var y = rt.scrollTop;
    var nObj = objAnswered(), nEss = essWritten();
    var h = '<div class="rprog"><div class="rprogtop"><span>진행 · 자동 저장됨</span><span id="progTxt">푼 문제 ' + nObj + '/7 · 논술 ' + nEss + '/2</span></div><div class="pbar"><i id="progFill" style="width:' + Math.round((nObj + nEss) / 9 * 100) + '%"></i></div>' + '<div class="rtoolrow">' + toolHtml() + autoStatHtml() + '</div></div>';
    if (RES) h += RES.topHtml(!!lastAns());
    h += '<div class="sect"><span class="sectn">1층</span><b>흐름 잡기</b><small>한 문제 5점</small></div>';
    FLOW.forEach(function (q) { h += objectiveCard(q); });
    h += '<div class="sect"><span class="sectn">2층</span><b>그 시대 눈으로 보기</b><small>한 문제 5점</small></div>';
    SIT.forEach(function (q) { h += objectiveCard(q); });
    h += '<div class="sect"><span class="sectn">3층</span><b>지금이랑 잇기 · 내 생각 쓰기</b><small>펜으로만 써져요 · 한 단계에 하나씩</small></div>';
    ESSAYS.forEach(function (s) { h += essayCard(s); });
    h += bonusCard();
    h += resultSectionHtml();
    if (RES) h += RES.allHtml();
    if (passed()) h = h.replace(/^[\s\S]*?(?=<div class="fbtop)/, '<div class="rprog"><div class="rprogtop"><span>채점 결과</span></div></div>').replace('펜으로만 써져요 · 한 단계에 하나씩', '');
    else h += expCardHtml();
    rt.innerHTML = h;

    rt.querySelectorAll('.opt[data-opt]').forEach(function (b) {
      b.onclick = function () { selectOption(b.getAttribute('data-opt'), parseInt(b.getAttribute('data-i'), 10)); };
    });
    rt.querySelectorAll('[data-ocard]').forEach(function (b) {
      b.onclick = function () { orderTap(b.getAttribute('data-ocard'), b.getAttribute('data-k')); };
    });
    rt.querySelectorAll('[data-oun]').forEach(function (b) {
      b.onclick = function () { orderUntap(b.getAttribute('data-oun'), b.getAttribute('data-k')); };
    });
    rt.querySelectorAll('[data-oclr]').forEach(function (b) {
      b.onclick = function () { orderClear(b.getAttribute('data-oclr')); };
    });
    rt.querySelectorAll('.fillrow input').forEach(function (inp) {
      inp.addEventListener('input', function () {
        var id = inp.id.replace('fill_', ''), r = qrec(id);
        if (!r) return;
        r.ans = inp.value;
        save(); updateProgress();
      });
    });
    rt.querySelectorAll('[data-pick]').forEach(function (b) {
      b.onclick = function () { var p = b.getAttribute('data-pick'), v = b.getAttribute('data-v'); ST.picks[p] = ST.picks[p] === v ? '' : v; save(); renderRight(); };
    });
    rt.querySelectorAll('details[data-h]').forEach(function (d) { d.addEventListener('toggle', function () { HINT_OPEN[d.getAttribute('data-h')] = d.open; }); });
    rt.querySelectorAll('.rbchips button[data-rq]').forEach(function (b) {
      b.onclick = function () {
        var sid = b.getAttribute('data-rq'), ri = parseInt(b.getAttribute('data-ri'), 10), v = b.getAttribute('data-v');
        var prev = rubricVal(sid, ri);
        ST.rubric[sid][ri] = (prev === v) ? '' : v;
        save(); refreshRubricUI(sid, ri); refreshScores();
      };
    });
    rt.querySelectorAll('[data-act]').forEach(function (b) {
      b.onclick = function () { onTool(b.getAttribute('data-act'), b.getAttribute('data-pad')); };
    });
    rt.querySelectorAll('.psize [data-psize]').forEach(function (b) {
      b.onclick = function (e) { e.preventDefault(); setPenSize(b.getAttribute('data-psize')); };
    });
    var rb = document.getElementById('btnReset');
    if (rb) rb.onclick = resetAll;

    PADS = {};
    PADIDS.forEach(initPad);
    if (RES) RES.paint();
    syncMode(); syncPenSizeUI();
    refreshScores();
    updateProgress();
    renderExpArea();
    rt.scrollTop = y;
  }

  // ===== 뼈대 =====
  function skeleton() {
    var h = '<div class="kx mview-pass">'
      + '<div class="bar">'
      +   '<a class="home" href="home.html?kid=2">← 공부 미션</a>'
      +   '<h1>🕊️ 사회 6-1 · 민주화 (1차시)</h1>'
      +   '<span class="hbadge">100점 · 80점이면 통과</span>'
      + '</div>'
      + '<div class="msw" id="msw" role="tablist" aria-label="보기 전환">'
      +   '<button type="button" class="mswb on" id="mswPass" data-view="passage" role="tab" aria-selected="true">📖 이야기 보기</button>'
      +   '<button type="button" class="mswb" id="mswQuiz" data-view="quiz" role="tab" aria-selected="false">✏️ 문제 보기</button>'
      + '</div>'
      + '<div class="main">'
      +   '<div class="left">'
      +     '<div class="ltool"><span>글자 크기</span>'
      +       '<button type="button" class="fsbt" id="fsDown" aria-label="글자 작게">A−</button>'
      +       '<span class="fsval" id="fsVal">18px</span>'
      +       '<button type="button" class="fsbt" id="fsUp" aria-label="글자 크게">A+</button>'
      +       '<span class="srcmini">점선 밑줄 단어를 손가락으로 누르면 쉬운 뜻이 떠요</span>'
      +     '</div>'
      +     '<div class="lscroll" id="lscroll"></div>'
      +   '</div>'
      +   '<div class="right" id="right"></div>'
      + '</div></div>';
    root.innerHTML = h;
    document.getElementById('lscroll').innerHTML = leftHtml();
    document.querySelectorAll('.mswb').forEach(function (bt) { bt.onclick = function () { viewSet = true; setMobileView(bt.getAttribute('data-view')); }; });
    document.getElementById('fsDown').onclick = function () { setFontSize(ST.fs - 1); };
    document.getElementById('fsUp').onclick = function () { setFontSize(ST.fs + 1); };
    setFontSize(ST.fs, true);
  }

  // ===== 전역 이벤트 =====
  document.addEventListener('click', function (e) {
    var t = e.target;
    var vw = (t && t.closest) ? t.closest('.vw') : null;
    if (vw) { e.preventDefault(); showVocab(vw); return; }
    if (vpop && vpop.classList.contains('open') && !(t && t.closest && t.closest('.vpop'))) hideVocab();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') hideVocab(); });

  // ===== ☁️ 실시간 자동 업로드 (-진행임시) =====
  // 답 선택·자가체크·필기 획이 바뀌면 6초 뒤 합본 PNG를 선생님 드라이브·시트에 '-진행임시'로 자동 전송한다.
  // 대시보드(home-dash.js)가 20초마다 이 줄을 읽어 진행 사진 카드로 보여 준다. 📤 제출하기(최종 제출)는 그대로.
  var AUTO_DELAY = 6000;           // 입력이 멈춘 뒤 올리기까지 기다리는 시간(연속 입력 중 과다 업로드 방지)
  var AUTO_RETRY = 12000;          // 전송 실패 뒤 다시 시도하는 간격
  var AUTO_STORE = 'sp-hisauto-';  // 제출 번호마다 마지막으로 올린 상태 해시·시각
  var autoTimer = null, autoBusy = false, autoAgain = false;
  var autoLast = {}, autoView = { state: 'idle', at: '' };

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
    // 글자 크기(fs)·펜 굵기(penSize)·최종 제출 표시(sentTime·submitted)처럼 답안 내용이 아닌 값은 빼고 비교한다.
    var o = {};
    Object.keys(ST).forEach(function (k) { if (k !== 'fs' && k !== 'penSize' && k !== 'sentTime' && k !== 'submitted') o[k] = ST[k]; });
    var s = autoStable(o), h = 2166136261;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = (h + ((h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24))) >>> 0; }
    return h.toString(16) + ':' + s.length;
  }
  function autoHasContent() {
    for (var i = 0; i < ALLQ.length; i++) {
      var r = qrec(ALLQ[i].id);
      if (!r) continue;
      if ((Array.isArray(r.ans) ? r.ans.length > 0 : (r.ans !== '' && r.ans !== undefined && r.ans !== null))) return true;
    }
    for (var id in ST.strokes) if (strokesOf(id).length) return true;
    for (var pk in ST.picks) if (ST.picks[pk]) return true;
    for (var sid2 in ST.rubric) { var b = ST.rubric[sid2] || []; for (var k = 0; k < b.length; k++) if (b[k]) return true; }
    return false;
  }
  // save() 가 불릴 때마다 호출: 지난번에 올린 상태와 다를 때만 6초 디바운스 예약(연속 입력 중 과다 업로드 방지)
  function autoTouch() {
    if (!ST) return;
    if (!autoHasContent()) { if (autoTimer) { clearTimeout(autoTimer); autoTimer = null; } return; }
    var last = autoReadLast(SUBMIT_NO), sig = autoSigNow();
    if (last && last.sig === sig) return; // 같은 내용(sameHash)은 다시 안 보냄
    if (autoTimer) clearTimeout(autoTimer);
    autoSetView('wait');
    autoTimer = setTimeout(function () { autoTimer = null; autoUpload(); }, AUTO_DELAY);
  }
  function autoScheduleRetry() {
    if (autoTimer) clearTimeout(autoTimer);
    autoTimer = setTimeout(function () { autoTimer = null; autoUpload(); }, AUTO_RETRY);
  }
  function autoUpload() {
    if (!ST || !autoHasContent()) return;
    var sig = autoSigNow(), last = autoReadLast(SUBMIT_NO);
    if (last && last.sig === sig) { autoSetView('ok', last.at || ''); return; }
    if (autoBusy) { autoAgain = true; return; }
    var dataUrl = '';
    try { dataUrl = canvasDataUrlForSubmit(buildCombinedPng()); } catch (e) { dataUrl = ''; }
    if (!dataUrl || dataUrl.indexOf('data:image/') !== 0) { autoSetView('err'); autoScheduleRetry(); return; }
    autoBusy = true; autoAgain = false;
    autoSetView('busy');
    var at = hhmmNow();
    var note = '아똥이 사회 6-1 1단원 (2) 민주화 1차시 · 자동 임시 저장 · 객관식 푼 문제 ' + objAnswered() + '/7';
    fetch(SUBMIT_API, {
      method: 'POST', credentials: 'omit', redirect: 'follow',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ lesson: SUBMIT_LESSON, note: note, answers: [{ no: SUBMIT_NO + '-진행임시', data: dataUrl }] })
    })
      .then(function (r) { return r.json(); })
      .then(function (res) {
        if (!res || !res.ok) throw new Error(res && res.error ? res.error : '알 수 없는 오류');
        autoBusy = false;
        autoWriteLast(SUBMIT_NO, sig, at);
        if (autoSigNow() === sig) autoSetView('ok', at);
        if (autoAgain) { autoAgain = false; autoTouch(); }
      })
      .catch(function () {
        autoBusy = false;
        autoSetView('err');
        autoScheduleRetry();
      });
  }
  // 화면을 숨기거나 닫을 때: 디바운스를 기다리지 않고 바로 올린다.
  function autoFlushHidden() {
    if (autoTimer && !autoBusy) { clearTimeout(autoTimer); autoTimer = null; autoUpload(); }
  }
  function autoBoot() {
    if (!ST) return;
    var last = autoReadLast(SUBMIT_NO);
    if (last && last.sig === autoSigNow()) autoSetView('ok', last.at || '');
    else if (autoHasContent()) autoSetView(autoTimer ? 'wait' : 'idle');
    else autoSetView('idle');
  }
  // 최종 제출 성공: 같은 내용을 '-진행임시'로 또 올리지 않게 예약을 지우고 방금 올린 상태로 기록
  function autoNoteSubmitted() {
    if (autoTimer) { clearTimeout(autoTimer); autoTimer = null; }
    var at = hhmmNow();
    autoWriteLast(SUBMIT_NO, autoSigNow(), at);
    autoSetView('ok', at);
  }

  // ===== 스타일 =====
  var CSS = [
    '*{box-sizing:border-box}',
    'html,body{height:100%}',
    'body{margin:0;font-family:-apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;background:#eef1f6;color:#1d2430;-webkit-text-size-adjust:100%}',
    '#hisapp{height:100%}',
    '.kx{display:flex;flex-direction:column;height:100vh;height:100dvh}',
    '.bar{display:flex;align-items:center;gap:8px;padding:calc(8px + env(safe-area-inset-top)) 12px 8px;background:#fff;border-bottom:1px solid #dde3ec;flex-wrap:wrap}',
    '.bar h1{font-size:19px;margin:0 4px 0 0;white-space:nowrap}',
    '.home{font-size:14px;color:#1f6b55;text-decoration:none;font-weight:700;white-space:nowrap}',
    '.tag{font-size:13px;font-weight:800;padding:3px 9px;border-radius:12px;background:#e3f4ec;color:#1f6b55;white-space:nowrap}',
    '.tag.big{font-size:13.5px;display:inline-block;white-space:normal;line-height:1.4}',
    '.hbadge{margin-left:auto;background:#e8f7ed;color:#145c2e;font-size:12.5px;font-weight:900;padding:5px 10px;border-radius:10px;line-height:1.3;border:1.5px solid #9ad4ae}',
    '.main{flex:1;display:flex;min-height:0}',
    '.left{flex:0 0 48%;display:flex;flex-direction:column;min-width:0;border-right:2px solid #d6dce6;background:#f4f6fa}',
    '.ltool{display:flex;align-items:center;gap:6px;padding:6px 10px;background:#fff;border-bottom:1px solid #dde3ec;flex-wrap:wrap}',
    '.ltool span{font-size:13px;color:#5a6577}',
    '.ltool .fsbt{font:inherit;font-size:15px;font-weight:800;min-width:46px;padding:5px 10px;border-radius:12px;border:2px solid #d2d9e5;background:#fff;color:#1d2430}',
    '.ltool .fsval{font-size:14px;font-weight:800;color:#1f6b55;min-width:46px;text-align:center}',
    '.ltool .srcmini{margin-left:auto;font-size:12px;color:#7a8499;line-height:1.3;max-width:55%;text-align:right}',
    '.lscroll{--pfs:18px;flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:14px 16px 70px;min-height:0}',
    '.phead{margin-bottom:10px}',
    '.pttl{font-size:20px;font-weight:900;margin-top:8px;color:#14503e}',
    '.pq{font-size:15px;color:#33405a;margin-top:4px;line-height:1.5;word-break:keep-all}',
    '.pq b{color:#b45309}',
    '.pguide{background:#fff;border:1.5px dashed #b9cfc4;border-radius:12px;padding:9px 11px;font-size:13.5px;line-height:1.55;color:#33405a;margin-bottom:10px;word-break:keep-all}',
    '.pguide b{color:#1f6b55}',
    '.vbook{margin:0 0 10px;background:#fff;border:1.5px solid #c9d6e8;border-radius:14px;padding:0 12px;box-shadow:0 2px 8px rgba(20,30,60,.05)}',
    '.vbook summary{cursor:pointer;list-style:none;padding:11px 2px;font-size:15px;font-weight:900;color:#1f4f9e;user-select:none;-webkit-user-select:none}',
    '.vbook summary::-webkit-details-marker{display:none}',
    '.vbook summary small{font-size:12px;font-weight:700;color:#5a6577;margin-left:6px}',
    '.vbook summary::after{content:" ▾";color:#7a8499}',
    '.vbook[open] summary::after{content:" ▴"}',
    '.vlist{padding:2px 0 8px;border-top:1px dashed #d8e0ee;max-height:280px;overflow-y:auto}',
    '.vrow{display:flex;gap:7px;align-items:baseline;padding:5px 0;border-bottom:1px dashed #e7ecf3}',
    '.vrow:last-child{border-bottom:0}',
    '.vdef{flex:1 1 140px;min-width:0;font-size:12.5px;line-height:1.45;color:#5a6577;word-break:keep-all}',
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
    '.pbox{background:#fff;border:1.5px solid #cfd6e3;border-radius:16px;padding:4px 18px 16px;box-shadow:0 2px 8px rgba(20,30,60,.06)}',
    '.pbox2{margin-top:12px}',
    '.scene{padding:10px 0 4px;border-bottom:1px dashed #e3e8f0}',
    '.scene:last-child{border-bottom:0}',
    '.sclab{display:inline-block;font-size:13px;font-weight:900;color:#1f6b55;background:#e3f4ec;border-radius:8px;padding:2px 9px;margin-bottom:4px}',
    '.scttl{font-size:calc(var(--pfs) * 1.06);font-weight:900;color:#14503e;margin:2px 0 6px;line-height:1.4;word-break:keep-all}',
    '.scene p{font-size:var(--pfs);line-height:1.9;margin:0 0 .55em;word-break:keep-all;letter-spacing:.005em;color:#1d2430}',
    '.scene p:last-child{margin-bottom:0}',
    '.tlbox{margin-top:12px;background:#fffdf4;border:1.5px solid #ecd28a;border-radius:16px;padding:11px 13px;box-shadow:0 2px 8px rgba(20,30,60,.05)}',
    '.tlh{font-size:14.5px;font-weight:900;color:#7a4b00;margin-bottom:7px}',
    '.tlrow{display:flex;gap:9px;align-items:flex-start;padding:6px 0;border-top:1px dashed #ecd9a8}',
    '.tlrow:first-of-type{border-top:0}',
    '.tly{flex:0 0 auto;font-size:12.5px;font-weight:900;color:#fff;background:#b45309;border-radius:8px;padding:2px 7px;white-space:nowrap;margin-top:1px}',
    '.tlc{flex:1;min-width:0;line-height:1.45}',
    '.tlc b{display:block;font-size:14.5px;color:#5c3a00}',
    '.tlc span{font-size:13.5px;color:#4a5568;word-break:keep-all}',
    '.lfoot{margin:14px 2px 0;font-size:12.5px;color:#7a8499;line-height:1.5}',
    '.right{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:12px 14px 48px;min-width:0}',
    '.rprog{position:sticky;top:0;z-index:6;margin:-12px -14px 10px;padding:10px 14px 9px;background:#eef1f6;border-bottom:1px solid #dde3ec}',
    '.rprogtop{display:flex;justify-content:space-between;gap:6px;flex-wrap:wrap;font-size:14.5px;font-weight:800;margin-bottom:5px}',
    '.rprogtop span:last-child{color:#1f6b55}',
    '.pbar{height:10px;border-radius:6px;background:#dde3ec;overflow:hidden}',
    '.pbar i{display:block;height:100%;background:#2e9d6b;border-radius:6px;transition:width .2s}',
    '.autoline{margin-top:2px;text-align:right;line-height:1.2}',
    '.autostat{font-size:11.5px;font-weight:700;color:#5a6577}',
    '.autostat.ok{color:#1b6e2a}',
    '.autostat.err{color:#b42318}',
    '.sect{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap;margin:14px 2px 8px}',
    '.sect .sectn{font-size:12.5px;font-weight:900;color:#fff;background:#14503e;padding:2px 8px;border-radius:10px;letter-spacing:.02em}',
    '.sect b{font-size:17px}',
    '.sect small{font-size:12.5px;color:#5a6577}',
    '.card{background:#fff;border-radius:16px;padding:14px 14px 16px;box-shadow:0 2px 8px rgba(20,30,60,.07);border:3px solid transparent;margin-bottom:12px}',
    '.qhead{display:flex;align-items:center;gap:7px;flex-wrap:wrap;margin-bottom:8px}',
    '.qno{display:inline-flex;align-items:center;justify-content:center;min-width:30px;height:30px;border-radius:50%;background:#1d2430;color:#fff;font-size:16px;font-weight:900;padding:0 6px}',
    '.qno.sub{background:#1f6b55}',
    '.qno.bn{background:#9a6700}',
    '.qtag{font-size:12.5px;font-weight:800;padding:3px 9px;border-radius:12px;background:#e3f4ec;color:#1f6b55}',
    '.qtag.lit{background:#fdeef3;color:#b0305a}',
    '.qtag.bn{background:#fff3d6;color:#7a4b00}',
    '.qpts{font-size:12.5px;font-weight:900;padding:3px 8px;border-radius:12px;background:#fff3d6;color:#7a4b00;white-space:nowrap}',
    '.qms{margin-left:auto;display:inline-flex;gap:5px;align-items:center;flex-wrap:wrap}',
    '.qm{margin-left:auto;font-size:12.5px;font-weight:800;padding:3px 9px;border-radius:12px;white-space:nowrap}',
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
    '.opt.sel{border-color:#2d5bb8;background:#e9f0fd}',
    '.opt.ans{border-color:#2e9d53;background:#e8f7ed}',
    '.opt.bad{border-color:#d32f2f;background:#fdecec}',
    '.opt:disabled{opacity:1}',
    '.obadge{flex:0 0 auto;font-size:11.5px;font-weight:900;padding:2px 7px;border-radius:10px;margin-top:2px;white-space:nowrap}',
    '.okb{background:#2e9d53;color:#fff}',
    '.nob{background:#d32f2f;color:#fff}',
    '.fillrow{display:flex;gap:8px;align-items:stretch}',
    'input.ans{flex:1;min-width:0;font:inherit;font-size:17px;font-weight:700;padding:10px 12px;border:2px solid #d2d9e5;border-radius:12px;background:#fff;color:#1d2430}',
    'input.ans:focus{outline:none;border-color:#1f6b55}',
    '.fillbank{margin-top:7px;font-size:13.5px;font-weight:700;color:#5a6577}',
    '.fillbank b{color:#1f6b55;background:#e6f6ee;border-radius:7px;padding:1px 7px;margin:0 2px;font-weight:900}',
    '.chk{font:inherit;font-size:15px;font-weight:900;padding:10px 16px;border-radius:12px;border:2px solid #1f6b55;background:#1f6b55;color:#fff;white-space:nowrap}',
    '.chk:disabled{opacity:.4;background:#cbd5e1;border-color:#cbd5e1;cursor:default}',
    '.chkrow{display:flex;align-items:center;gap:9px;flex-wrap:wrap;margin-top:10px}',
    '.chkhint{font-size:12.5px;font-weight:700;color:#5a6577}',
    '.orderpool{display:flex;flex-direction:column;gap:6px}',
    '.orderans{margin-top:9px;border:1.5px dashed #b9cfc4;border-radius:12px;padding:8px 9px 9px;background:#f7fcf9}',
    '.oah{display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:5px;font-size:12.5px;font-weight:900;color:#1f6b55}',
    '.oab{font:inherit;font-size:12px;font-weight:800;padding:3px 9px;border-radius:9px;border:1.5px solid #d2d9e5;background:#fff;color:#5a6577}',
    '.oalist{display:flex;flex-direction:column;gap:6px}',
    '.oaempty{font-size:13px;color:#7a8499;padding:4px 2px;line-height:1.45}',
    '.ocard{display:flex;align-items:flex-start;gap:8px;width:100%;text-align:left;font:inherit;font-size:15px;line-height:1.5;padding:9px 11px;border-radius:11px;border:2px solid #cfd6e3;background:#fff;color:#1d2430;word-break:keep-all}',
    '.ocard.placed{border-color:#2d5bb8;background:#e9f0fd;font-weight:700}',
    '.ocard:disabled{opacity:1}',
    '.onum{flex:0 0 auto;display:inline-flex;align-items:center;justify-content:center;min-width:22px;height:22px;border-radius:50%;background:#1f6b55;color:#fff;font-size:12px;font-weight:900;margin-top:1px}',
    '.fb{margin-top:10px;padding:10px 12px;border-radius:12px;font-size:14.5px;line-height:1.6;word-break:keep-all}',
    '.fb b{display:block;margin-bottom:3px;font-size:15px}',
    '.fb.right{background:#e8f7ed;color:#1e5b35;border:1.5px solid #bfe3cc}',
    '.fb.wrong{background:#fdecec;color:#8a1c1c;border:1.5px solid #f3c4c4}',
    '.fb.note{background:#fff7e6;color:#7a4b00;border:1.5px solid #ecd28a}',
    '.retryrow{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:8px}',
    '.rbtn{font:inherit;font-size:14px;font-weight:900;padding:9px 12px;border-radius:12px;border:2px solid #1f6b55;background:#fff;color:#1f6b55;line-height:1.25}',
    '.rnote{font-size:12px;color:#5a6577;line-height:1.4}',
    '.rubble{margin:8px 0 8px;background:#f6f8fc;border:1.5px solid #dbe3f0;border-radius:12px;padding:9px 11px}',
    '.rbh{font-size:13px;font-weight:900;color:#1f6b55;margin-bottom:5px;display:flex;justify-content:space-between;gap:6px;flex-wrap:wrap}',
    '.rbh small{font-weight:800;color:#5a6577;font-size:12px}',
    '.rblist{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:4px}',
    '.rblist li{display:block;font-size:14px;line-height:1.5;font-weight:700;color:#243044;word-break:keep-all;padding:2px 0}',
    '.rbrow1{display:flex;gap:7px;align-items:flex-start}',
    '.rbi{flex:0 0 auto;display:inline-flex;align-items:center;justify-content:center;min-width:22px;height:22px;border-radius:50%;background:#e3f4ec;color:#1f6b55;font-size:12px;font-weight:900}',
    '.rbt{flex:1;min-width:0}',
    '.rbw{flex:0 0 auto;font-size:12px;font-weight:900;background:#fff3d6;color:#7a4b00;border-radius:8px;padding:1px 6px;white-space:nowrap;margin-top:1px}',
    '.rbex{display:block;margin:5px 0 2px 29px;border-radius:9px;background:#eaf3ff;border-left:3px solid #6f9ee6;font-size:13px;line-height:1.55;font-weight:600;color:#2c3a52;word-break:keep-all}',
    '.rbex summary{cursor:pointer;list-style:none;padding:6px 9px;font-weight:900;color:#1f4f9e;user-select:none;-webkit-user-select:none}',
    '.rbex summary::-webkit-details-marker{display:none}',
    '.rbex summary .exlbl{font-weight:700;color:#5a7bb5;font-size:12px}',
    '.rbex summary::after{content:" ▾";color:#7a8499}',
    '.rbex[open] summary::after{content:" ▴"}',
    '.rbex .rbexb{padding:6px 10px 8px;border-top:1px dashed #c9d8f2}',
    '.rbnote{margin-top:6px;font-size:12px;line-height:1.45;font-weight:700;color:#5a6577;word-break:keep-all}',
    '.penwrap{position:relative;border:2px solid #cfd6e3;border-radius:12px;background:#fff;overflow:hidden;margin-top:6px;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}',
    '.penwrap canvas{display:block;width:100%;height:280px;background:#fff;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}',
    '.penwrap.subjpen canvas{height:420px}',
    '.penwrap.bonuspen canvas{height:200px}',
    '.pentools{display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-top:6px}',
    '.pentools button{font:inherit;font-size:14px;font-weight:700;padding:7px 12px;border-radius:12px;border:2px solid #d2d9e5;background:#fff;color:#1d2430}',
    '.pentools button.on{border-color:#1d2430;background:#1d2430;color:#fff}',
    '.pstat{margin-left:auto;font-size:12.5px;font-weight:800;color:#1f6b55;white-space:nowrap}',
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
    '.sc-h span{font-size:12.5px;font-weight:900;color:#1f6b55;background:#e3f4ec;border-radius:10px;padding:2px 8px}',
    '.sck{display:flex;align-items:flex-start;gap:8px;width:100%;text-align:left;font:inherit;font-size:13.5px;line-height:1.45;color:#33405a;background:#fff;border:2px solid #d2d9e5;border-radius:11px;padding:8px 10px;margin-top:5px;word-break:keep-all}',
    '.sck .box{flex:0 0 auto;font-size:17px;line-height:1.2;font-weight:900;color:#7a8499}',
    '.sck .sct{flex:1;min-width:0}',
    '.sck .sct b{font-weight:900;color:#1d2430}',
    '.sck .sct em{font-style:normal;font-weight:900;color:#7a4b00;font-size:12px;white-space:nowrap}',
    '.sck.on{border-color:#2e9d53;background:#e8f7ed}',
    '.sck.on .box{color:#1e8a45}',
    '.sck.on .sct b{color:#1e5b35}',
    '.bncard{border:2px dashed #e0c26a;background:#fffdf4}',
    '.bnnote{display:inline-block;font-size:12.5px;font-weight:900;color:#7a4b00;background:#fff3d6;border:1.5px solid #f0d48a;border-radius:10px;padding:4px 9px;margin-bottom:8px}',
    '.scorebar{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-bottom:8px}',
    '.sbox{min-width:0;background:#fff;border:2px solid #dde3ec;border-radius:12px;padding:8px 10px;display:flex;flex-direction:column;gap:2px}',
    '.sbox span{font-size:12px;font-weight:800;color:#5a6577}',
    '.sbox b{font-size:18px;font-weight:900;color:#1f6b55;white-space:nowrap}',
    '.sbox.tot{border-color:#c7d2e4;background:#eef3fc}',
    '.sbox.tot b{color:#b0305a}',
    '.passbadge{margin:8px 0 4px;padding:11px 12px;border-radius:14px;border:2px solid #cfd6e3;background:#fff;display:flex;flex-direction:column;gap:4px}',
    '.passbadge .pbkick{font-size:12px;font-weight:800;color:#5a6577}',
    '.passbadge .pbmain{font-size:18px;font-weight:900;line-height:1.35;word-break:keep-all}',
    '.passbadge .pbnote{font-size:13px;font-weight:700;color:#33405a;line-height:1.5;word-break:keep-all}',
    '.passbadge.progress{background:#f6f8fc;border-color:#cfd8e6}',
    '.passbadge.progress .pbmain{color:#33405a}',
    '.passbadge.pass{background:#e8f7ed;border-color:#2e9d53}',
    '.passbadge.pass .pbmain{color:#145c2e}',
    '.rbtable{margin-top:12px;padding:10px 11px 8px;border-radius:14px;background:#f1f4fa;border:2px solid #d3dcea}',
    '.rbttl{font-size:16px;font-weight:900;margin-bottom:3px}',
    '.rbttl small{font-size:12px;font-weight:800;color:#5a6577}',
    '.rblegend{font-size:12px;color:#5a6577;margin-bottom:6px;line-height:1.5}',
    '.rblegend b{color:#243044}',
    '.rbq{background:#fff;border:1.5px solid #dde3ec;border-radius:12px;padding:9px 10px;margin-top:8px}',
    '.rbqh{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:5px}',
    '.rbqh b{font-size:14px}',
    '.rbsum{margin-left:auto;font-size:13px;font-weight:900;color:#1f6b55;background:#e3f4ec;border-radius:9px;padding:2px 7px;white-space:nowrap}',
    '.rbrow{border-top:1px dashed #e0e6f0;padding:7px 0 5px}',
    '.rbrow:first-of-type{border-top:0}',
    '.rbe{display:flex;align-items:flex-start;gap:6px;font-size:13.5px;font-weight:700;line-height:1.45;color:#243044;word-break:keep-all}',
    '.rbe .rbw{margin-top:2px}',
    '.rbctl{display:flex;align-items:center;gap:5px;margin-top:5px;flex-wrap:wrap}',
    '.rbchips{display:inline-flex;gap:4px}',
    '.rbchips button{font:inherit;font-size:13px;font-weight:900;min-width:34px;padding:5px 8px;border-radius:9px;border:2px solid #d2d9e5;background:#fff;color:#5a6577;white-space:nowrap;line-height:1.2}',
    '.rbchips button.on[data-v="o"]{border-color:#1e8a45;background:#e8f7ed;color:#1e5b35}',
    '.rbchips button.on[data-v="t"]{border-color:#c27a00;background:#fff3d6;color:#7a4b00}',
    '.rbchips button.on[data-v="x"]{border-color:#d32f2f;background:#fdecec;color:#8a1c1c}',
    '.rstate{margin-left:auto;font-size:12px;font-weight:900;color:#7a8499;white-space:nowrap}',
    '.ftitle{font-size:18px;font-weight:900;margin-bottom:4px}',
    '.fdesc{font-size:13.5px;color:#5a6577;line-height:1.5;margin-bottom:6px;word-break:keep-all}',
    'button.go{width:100%;border:0;border-radius:14px;background:#1d2430;color:#fff;font-size:18px;font-weight:800;padding:13px;margin-top:10px;font-family:inherit}',
    'button.go.gray{background:#e4e8ef;color:#1d2430}',
    '.resetsm{margin-top:12px;font-size:15px;padding:10px;background:#f1f3f7;color:#5a6577;border:1.5px solid #d9dfea}',
    '.expwrap{margin-top:6px}',
    '.expbar{display:flex;align-items:stretch;gap:10px;flex-wrap:wrap}',
    '.expbar .go{margin-top:0}',
    '.expbar .go.subbtn{flex:1 1 240px;width:auto;padding:12px 16px;font-size:16px;border-radius:14px;background:#1e8a45;color:#fff;font-weight:900;border:2px solid #1e8a45;font-family:inherit}',
    '.expbar .go.subbtn:disabled{opacity:.65}',
    'a.go.dlbtn,button.go.dlbtn{display:block;text-decoration:none;text-align:center;flex:1 1 200px;width:auto;padding:12px 16px;font-size:15px;margin-top:0;border-radius:14px;background:#fff;color:#1f6b55;font-weight:800;border:2px solid #1f6b55;font-family:inherit;cursor:pointer}',
    '.substat{margin-top:8px;font-size:13.5px;font-weight:800;line-height:1.45;color:#5a6577;word-break:keep-all}',
    '.substat.busy{color:#8a5a00}',
    '.substat.ok{color:#145c2e}',
    '.substat.err{color:#9c1f1f}',
    '.expimg{display:block;width:100%;height:auto;border-radius:12px;border:2px solid #cfd6e3;background:#fff;margin-top:10px}',
    '.fnote{margin-top:12px;font-size:12.5px;color:#7a8499;line-height:1.5;border-top:1px dashed #d2d9e5;padding-top:8px}',
    '.card,.rbq,.passbadge{scroll-margin-top:74px}',
    '.msw{display:none}',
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
    '  .mswb.on{background:#1f6b55;border-color:#1f6b55;color:#fff;box-shadow:0 2px 6px rgba(31,107,85,.28)}',
    '  .ltool{padding:6px 10px}',
    '  .ltool .srcmini{display:none}',
    '  .ltool .fsbt{min-height:40px;min-width:50px}',
    '  .lscroll{padding:12px 10px 64px}',
    '  .pbox{padding:4px 12px 14px;border-radius:14px}',
    '  .pttl{font-size:18px}',
    '  .scene p{line-height:1.85}',
    '  .vbook summary{padding:13px 2px}',
    '  .rprog{margin:-10px -10px 10px;padding:10px 12px 9px}',
    '  .card{padding:12px 12px 14px;border-radius:14px}',
    '  .opt{min-height:44px;padding:12px 12px;font-size:16px}',
    '  .ocard{min-height:44px;padding:11px 12px;font-size:15.5px}',
    '  .sck{min-height:44px;padding:10px 12px;font-size:14px}',
    '  .rbchips button{min-width:42px;min-height:40px;padding:7px 10px;font-size:14.5px}',
    '  .pentools button{min-height:42px;padding:9px 14px;font-size:14.5px}',
    '  .penwrap.subjpen canvas{height:360px}',
    '  .penwrap.bonuspen canvas{height:180px}',
    '  .rbex{margin-left:0;font-size:13.5px;padding:0}',
    '  button.go{padding:14px;font-size:17px}',
    '  .sbox b{font-size:16.5px}',
    '  .passbadge .pbmain{font-size:16px}',
    '}',
    '@media (min-width:820px){',
    '  .bar{padding:4px 12px 4px;gap:6px}',
    '  .bar h1{font-size:16px}',
    '  .home{font-size:12.5px}',
    '  .tag{font-size:11.5px;padding:2px 7px}',
    '  .hbadge{font-size:11px;padding:2px 7px;line-height:1.2}',
    '  .ltool{padding:4px 10px}',
    '  .lscroll{padding:12px 14px 60px}',
    '  .right{padding:10px 12px 28px}',
    '  .rprog{margin:-10px -12px 8px;padding:7px 12px 7px}',
    '  .rprogtop{font-size:13px;margin-bottom:4px}',
    '  .pbar{height:7px}',
    '  .sect{margin:10px 2px 6px;gap:6px}',
    '  .sect .sectn{font-size:11.5px;padding:1px 7px}',
    '  .sect b{font-size:15.5px}',
    '  .sect small{font-size:11.5px}',
    '  .card{padding:12px 13px 14px;border-radius:14px;margin-bottom:10px}',
    '  .qhead{margin-bottom:6px;gap:6px}',
    '  .qno{min-width:26px;height:26px;font-size:14.5px}',
    '  .qtag,.qpts,.qm{font-size:11.5px;padding:2px 7px}',
    '  .qstem{font-size:15.5px;line-height:1.5;margin-bottom:8px}',
    '  .qstem.sp{font-size:14.5px;line-height:1.6;padding:9px 11px;margin-bottom:8px}',
    '  .opts{gap:6px}',
    '  .opt{padding:8px 10px;font-size:15px;line-height:1.5}',
    '  .opt .oc{font-size:16px}',
    '  .ocard{font-size:14.5px;padding:8px 10px}',
    '  .chk{font-size:14px;padding:8px 14px}',
    '  .fb{font-size:14px;padding:9px 11px}',
    '  .rubble{padding:8px 10px;margin:6px 0}',
    '  .rblist li{font-size:13.5px}',
    '  .rbex{font-size:12.5px}',
    '  .pentools{margin-top:5px;gap:5px}',
    '  .pentools button{font-size:12.5px;padding:5px 9px;border-radius:9px}',
    '  .pentools .psize .psb{font-size:11px;padding:4px 7px}',
    '  .penwrap.subjpen canvas{height:420px}',
    '  .penhint{font-size:11.5px}',
    '  .sck{font-size:13px;padding:6px 9px;margin-top:4px}',
    '  .scorebar{grid-template-columns:repeat(3,minmax(0,1fr))}',
    '  .sbox b{font-size:17px}',
    '}',
    '@media (min-width:820px) and (max-width:949px){.pentools{flex-wrap:wrap}}'
  ].join('\n');
  // 📸 서버 손글씨 보기 카드 (접기/펼치기 · 접은 쪽지 미리보기 · 크게 보기)
  var SV_CSS = [
    '.svcard{background:#fff;border:1.5px solid #cfd6e3;border-radius:14px;padding:6px 10px 8px;margin:0 0 10px;box-shadow:0 2px 8px rgba(20,30,60,.06)}',
    '.svcard.svempty{border-style:dashed;background:#fbfcff;padding:4px 10px}',
    '.svhead{display:flex;align-items:center;gap:8px;flex-wrap:wrap}',
    '.svt{font-size:13.5px;font-weight:900;color:#1d2430}',
    '.svcap{font-size:12px;font-weight:800;color:#2d5bb8;margin-left:auto;white-space:nowrap}',
    '.svtog{font:inherit;font-size:12px;font-weight:800;padding:2px 8px;border-radius:9px;border:1.5px solid #d2d9e5;background:#fff;color:#33405a;white-space:nowrap}',
    '.svbody{margin-top:2px}',
    '.svst{font-size:12.5px;font-weight:700;color:#7a8499;padding:1px 0 2px}',
    '.svcrop{position:relative;height:250px;margin-top:5px;border:1.5px solid #dde3ec;border-radius:10px;overflow:hidden;background:#fff;cursor:zoom-in}',
    '.svcrop::after{content:"";position:absolute;left:0;right:0;bottom:0;height:34px;background:linear-gradient(rgba(255,255,255,0),rgba(255,255,255,.92));pointer-events:none}',
    '.svcrop img{position:absolute;left:0;top:0;width:100%;height:auto;display:block;transform:translateY(-28%);pointer-events:none}',
    '.svhint{font-size:11.5px;font-weight:700;color:#7a8499;margin-top:3px;text-align:right}',
    '.svov{position:fixed;inset:0;background:rgba(20,30,60,.78);z-index:90;display:flex;align-items:center;justify-content:center;padding:10px}',
    '.svbox{background:#fff;border-radius:14px;width:min(940px,100%);max-height:100%;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 10px 40px rgba(0,0,0,.35)}',
    '.svtop{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 12px;border-bottom:1px solid #e4e8f0;flex:0 0 auto}',
    '.svcap2{font-size:14px;font-weight:800;color:#33405a}',
    '.svclose{border:0;background:#e4e8f0;border-radius:10px;padding:8px 12px;font-size:14px;font-weight:800;font-family:inherit}',
    '.svscr{overflow-y:auto;-webkit-overflow-scrolling:touch;background:#f3f5f9;flex:1 1 auto;min-height:0}',
    '.svscr img{display:block;width:100%;height:auto}'
  ].join('\n');
  // 12/26: 빈칸을 줄여 덜 넘기게
  var EASY_CSS = [
    '.kx .lscroll{padding:8px 12px 20px}.kx .pbox{padding:2px 14px 6px}.kx .pbox2{margin-top:6px}.kx .scene{padding:6px 0 3px}.kx .scene p{line-height:1.62;margin-bottom:.3em}.kx .scttl{display:inline;margin:0}.kx .sclab{margin:0 6px 2px 0}.kx .scttl + p{margin-top:3px}',
    '.kx .pguide{padding:4px 10px;margin-bottom:6px}.kx .tlbox{margin-top:6px;padding:6px 11px}.kx .tlh{margin-bottom:2px}.kx .tlrow{padding:3px 0}.kx .tlc b{display:inline;margin-right:6px}.kx .vbook{margin:6px 0 0}.kx .vbook summary{padding:7px 2px}.kx .lfoot{margin-top:6px;font-size:11.5px}',
    '.kx .right{padding:6px 10px 16px}.kx .rprog{margin:-6px -10px 4px;padding:5px 10px 4px}.kx .rprogtop{font-size:13.5px;margin-bottom:2px}.kx .pbar{height:5px}',
    '.rtoolrow{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:4px}.kx .rtoolrow .pentools{margin:0;flex-wrap:nowrap}.kx .rtoolrow .pentools button{font-size:13px;padding:6px 10px}.kx .rtoolrow .psize .psb{font-size:12px;padding:6px 8px}',
    '.kx .sect{margin:6px 2px 4px}.kx .sect b{font-size:15px}.kx .card{padding:7px 10px 8px;margin-bottom:6px;border-width:1.5px;border-radius:12px}',
    '.kx .qhead{margin-bottom:5px;gap:6px;flex-wrap:nowrap}.kx .qno{min-width:25px;height:25px;font-size:14px;flex:0 0 auto}.qs{flex:1;min-width:0;font-size:16px;font-weight:800;line-height:1.35;word-break:keep-all}.kx .qpts,.kx .qm{font-size:11.5px;padding:2px 6px;margin-left:0}',
    '.kx .chk{font-size:14px;padding:7px 14px;border-radius:10px}.kx .opts{gap:5px}.kx .opts.two{display:grid;grid-template-columns:1fr 1fr}.kx .opt{padding:8px 9px;font-size:15px;line-height:1.35;min-height:40px;align-items:center}.kx .opt .oc{font-size:16px;line-height:1}.kx .obadge{margin:0}',
    '.kx .fillrow input.ans{padding:7px 11px}.kx .fillbank{margin-top:4px}.kx .orderpool,.kx .oalist{gap:4px}.kx .ocard{padding:7px 10px;min-height:38px;line-height:1.35}.kx .orderans{margin-top:5px;padding:4px 8px 6px}.kx .oah{margin-bottom:3px}.kx .orderpool:empty{display:none}',
    '.kx .fb{margin-top:5px;padding:6px 10px;font-size:14px;line-height:1.45}.kx .fb b{margin-bottom:1px;font-size:14.5px}.kx .retryrow{margin-top:5px}.kx .rbtn{padding:7px 11px}',
    '.step{font-size:15px;font-weight:800;line-height:1.35;color:#1f6b55;margin:9px 2px 4px;word-break:keep-all}.hint{margin:4px 0 0;font-size:14px;line-height:1.45;color:#5c3a00}.hint summary{display:inline-block;cursor:pointer;list-style:none;font-weight:800;font-size:13px;background:#fff3d6;border-radius:9px;padding:5px 10px}.hint summary::-webkit-details-marker{display:none}.hint>div{background:#fffaf0;border-radius:9px;padding:5px 10px;margin-top:3px;word-break:keep-all}',
    '.say{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:15px;font-weight:800;color:#243044;margin:4px 2px 2px;word-break:keep-all}.ptool{display:inline-flex;gap:4px;flex:0 0 auto}.ptool button{font:inherit;font-size:12.5px;font-weight:800;min-width:34px;min-height:32px;padding:3px 8px;border:1.5px solid #d2d9e5;border-radius:9px;background:#fff;color:#33405a}',
    '.kx .penwrap{margin-top:0;border-width:1.5px;border-radius:9px}.post{position:absolute;right:8px;bottom:4px;font-size:14px;font-weight:800;color:#5a6577;pointer-events:none}',
    '.kx .sbox{padding:5px 9px}.kx .scorebar{margin-bottom:5px}.kx .passbadge{padding:6px 10px;gap:1px;margin:4px 0}.kx .passbadge .pbkick{display:none}.kx .rbtable{margin-top:5px;padding:7px 9px}.kx .fnote{margin-top:6px;padding-top:4px}.kx .ftitle{display:none}.kx .resetsm{margin-top:6px;padding:7px;font-size:13.5px}'
  ].join('\n');
  var st0 = document.createElement('style'); st0.textContent = CSS + '\n' + SV_CSS + '\n' + EASY_CSS; document.head.appendChild(st0);

  // ===== 시작 =====
  skeleton();
  var lscrollEl = document.getElementById('lscroll');
  if (lscrollEl) lscrollEl.addEventListener('scroll', function () { hideVocab(); }, { passive: true });
  var rightEl = document.getElementById('right');
  if (rightEl) rightEl.addEventListener('scroll', function () { hideVocab(); }, { passive: true });
  var viewSet = false; // 좁은 화면: 채점 결과가 있으면 문제 보기로 연다. 한 번 정했거나 직접 눌렀으면 그대로 둔다
  function toQuiz() {
    if (viewSet || !RES || ['pass', 'retry'].indexOf(RES.state()) < 0 || !document.getElementById('mswQuiz')) return;
    viewSet = true; setMobileView('quiz');
  }
  if (window.RetryFb) KEEP = RetryFb.guard(PADIDS);
  if (window.RetryFb) RES = RetryFb.start({
    no: SUBMIT_NO, boxes: PADIDS.length, change: function () { renderRight(); toQuiz(); },
    busy: function () { return hasActivePen() || !!(document.activeElement && document.activeElement.tagName === 'INPUT'); },
    sentIso: function () { try { return (JSON.parse(localStorage.getItem('sp-hissub-' + SUBMIT_NO) || 'null') || {}).ts || ''; } catch (e) { return ''; } }
  });
  renderRight();
  toQuiz();
  if (RES) RES.load();
  autoBoot();
  if (window.StudyDrafts) {
    try {
      StudyDrafts.observe({
        id: 'his-ajin-6-1-' + LSK,
        canApply: function () { return !hasActivePen(); },
        read: function () { return ST; },
        apply: function (draft) {
          var mine = ST;
          try { localStorage.setItem(LSK, JSON.stringify(draft)); } catch (e) {}
          ST = loadState(); if (KEEP && KEEP.merge(ST, mine)) save();
          setFontSize(ST.fs, true);
          renderRight();
        },
        progress: function () { return { done: objAnswered() + essWritten(), total: 9, submitted: !!subAt(SUBMIT_NO) }; }
      });
    } catch (e) {}
  }
  document.addEventListener('sp-sync', function (ev) {
    var ks = (ev && ev.detail && ev.detail.keys) || [];
    if (ks.indexOf(LSK) < 0) return;
    var tries = 0;
    (function go() {
      try {
        if (hasActivePen() && tries++ < 10) { setTimeout(go, 1200); return; }
        var mine = ST; ST = loadState(); if (KEEP && KEEP.merge(ST, mine)) save(); setFontSize(ST.fs, true); renderRight();
      } catch (x) {}
    })();
  });
})();
