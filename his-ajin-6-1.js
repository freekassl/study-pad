// 아똥이 사회 6-1 · 1단원 (2) 민주화와 산업화로 달라진 생활 모습 — 1차시: 민주화
// 아이스크림미디어 『사회 6-1』(한춘희, 2022 개정) · 2022 개정 교육과정 [6사07-02]
// 역사의식 3층: 1층 흐름 잡기(5문항) · 2층 그 시대 눈으로 보기(2문항) · 3층 지금이랑 잇기(논술형 2문항 + 선택 보너스)
// 어휘 주석(쉬운 말도 빠짐없이) 손가락 탭 팝오버 + 📖 어려운 말 모아 보기
// 펜 필기칸: study-pad 1e7b59b 패턴(touch-action:none · pointerType === 'pen' 전용 · pid 누락 방지 정리)
// 자동저장: localStorage 'his-ajin-6-1-s1' (답안·필기 획·자가 체크·채점표·펜 굵기)
(function () {
  if (!document.getElementById('hisapp')) return;

  var LSK = 'his-ajin-6-1-s1';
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
  var SUBMIT_NO = '사회아똥이61-p1';
  var BONUS_PROMPT = '오늘 내가 사는 집·학교·동네에서 민주화의 흔적을 하나 찾아 짧게 써 보세요. (안 써도 감점 없어요 · 잘 쓰면 +3점!)';

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function escAttr(s) { return esc(s).replace(/"/g, '&quot;'); }
  function stripTags(s) {
    return String(s == null ? '' : s)
      .replace(/\{\{([^}|]+)(?:\|[^}]+)?\}\}/g, '$1')
      .replace(/<[^>]+>/g, '');
  }

  // ===== 어휘 주석(초6 눈높이 · 쉽다 싶은 말까지) =====
  var VOCAB = {
    '민주주의': { w: '국민이 나라의 주인이 되는 정치 방식. 국민이 뽑은 사람들이 나라 일을 정하고, 국민이 그 일을 지켜본다.', ex: '우리 반 일을 반장과 친구들이 함께 정하는 것도 민주주의의 작은 연습이야.' },
    '주인': { w: '여기서는 나라의 가장 큰 힘을 가진 사람이라는 뜻. 민주주의에서는 국민이 나라의 주인이야.', ex: '내 방 주인이 나이듯, 나라의 주인은 국민이야.' },
    '정치': { w: '나라의 중요한 일을 정하고 다스리는 일.', ex: '우리 반 규칙을 정하거나 회장을 뽑는 것도 작은 정치야.' },
    '국민': { w: '나라를 이루는 사람들 모두.', ex: '우리 가족도 국민이고, 옆집 할머니도 국민이야.' },
    '독재': { w: '한 사람이나 한 무리가 국민의 의견을 묻지 않고 마음대로 나라를 다스리는 것.', ex: '반장이 친구들 의견은 묻지 않고 자기 마음대로만 정하면 반 독재처럼 보여.' },
    '검열': { w: '신문·책·노래·방송에 문제가 있나 미리 살펴보고 막는 것.', ex: '엄마가 내 일기를 미리 읽어 보고 지우는 건 검열이야.' },
    '권리': { w: '어떤 일을 할 수 있거나 다른 사람에게 요구할 수 있는 힘.', ex: '내가 산 공책을 내 마음대로 쓸 수 있는 건 내 권리야.' },
    '자유': { w: '다른 사람을 해치지 않는 선에서, 하고 싶은 대로 할 수 있는 것.', ex: '휴일에 친구와 뭘 할지 내가 고를 수 있는 게 자유야.' },
    '권위주의': { w: '윗사람 말은 무조건 맞다며 국민을 누르고 통제하는 정치 방식.', ex: '선생님 말은 무조건 옳다고만 하고 이유를 묻지 못하는 반은 권위주의적이야.' },
    '민주화': { w: '국민이 주인이 되는 사회로 나아가는 일.', ex: '반에서 친구들 의견을 모아 나쁜 규칙을 고치는 것도 작은 민주화야.' },
    '4·19 혁명': { w: '1960년 3·15 부정 선거에 분노한 학생과 시민이 일어나, 이승만 대통령이 물러나게 한 사건.', ex: '힘센 친구가 몰래 표를 가로채려 할 때 모두 함께 반대해 나쁜 규칙을 바꾼 것처럼, 국민이 힘을 모아 정권을 물러나게 한 일이야.' },
    '5·18 민주화 운동': { w: '1980년 5월 광주에서 시민들이 계엄 철폐와 민주화를 외치며 일어난 민주화 운동.', ex: '어려운 상황에서도 옆사람을 돕고 함께 버틴 것처럼, 광주 시민들은 서로를 도우며 민주주의를 지키려 했어.' },
    '6월 민주 항쟁': { w: '1987년 6월 전국의 학생과 시민이 대통령 직선제 개헌을 요구하며 일어난 항쟁.', ex: '학생도 어른도 함께 한 목소리를 냈더니 학교 규칙이 바뀐 것처럼, 온 국민이 함께 외쳐 제도를 바꾼 일이야.' },
    '선거': { w: '여러 사람 가운데 대표를 한 표씩 뽑는 일.', ex: '반장 선거에서는 한 표 한 표가 아주 소중해.' },
    '부정 선거': { w: '속임수와 거짓으로 치러 국민의 뜻을 왜곡한 선거.', ex: '운동회에서 친구 표를 몰래 바꿔치기하면 부정 선거야.' },
    '분노': { w: '참을 수 없을 만큼 화가 나는 마음.', ex: '친구가 내 소중한 물건을 말없이 버렸을 때 분노가 솟았어.' },
    '시위': { w: '여러 사람이 모여 “이렇게 바꿔 주세요” 하고 자기 뜻을 밖으로 보여 주는 일.', ex: '놀이터를 고쳐 달라고 사람들이 손팻말을 들고 서 있는 것도 시위야.' },
    '희생': { w: '다른 사람이나 더 큰 일을 위해 자기 것을 내어놓거나 잃는 것.', ex: '동생을 지키려다 팔을 다친 형의 희생 덕분에 동생이 무사했어.' },
    '연대': { w: '같은 마음으로 뭉쳐 서로 돕는 것.', ex: '급식이 이상할 때 친구들이 함께 목소리를 낸 것도 작은 연대야.' },
    '혁명': { w: '국민이 힘을 모아 나라의 정치를 완전히 바꾸는 큰 일.', ex: '나쁜 규칙을 바꾸려고 반 전체가 힘을 모은 것처럼, 아주 큰 변화를 만드는 일이야.' },
    '계엄': { w: '전쟁이나 큰 사고가 났을 때, 군대가 나서서 질서를 지키고 국민의 생활을 제한하는 비상 상태.', ex: '태풍으로 다리가 무너지면 길을 막고 통제하듯, 나라가 큰 위기일 때 계엄을 해.' },
    '비상계엄': { w: '계엄보다 더 급한 비상 상황에서 군대가 도시를 관리하고 국민의 자유를 크게 제한하는 것.', ex: '군대가 거리를 지키고 시민이 나오지 못하게 막는 게 비상계엄이야.' },
    '진압': { w: '시위나 반대를 힘으로 눌러 멈추게 하는 것.', ex: '떼쓰는 동생을 억지로 끌어가는 건 진압이지, 설득은 아니야.' },
    '언론': { w: '신문·방송·인터넷처럼 소식을 널리 알리는 기관.', ex: '우리 동네 소식을 알려 주는 동네 신문도 언론이야.' },
    '호헌 조치': { w: '헌법을 고치지 않겠다고 막아, 국민이 원한 대통령 직선제 개헌을 하지 못하게 한 일.', ex: '친구들이 “규칙 바꾸자”고 했는데 반장이 “규칙은 안 바꿔”라고 막은 것과 닮았어.' },
    '직선제': { w: '국민이 직접 한 표를 던져 대통령을 뽑는 제도.', ex: '반장을 반 친구들이 직접 뽑는 건 직선제야.' },
    '간선제': { w: '국민이 뽑은 대표들이 대신 대통령을 뽑는 제도.', ex: '우리 반 대표가 다른 반 대표와 함께 학교 회장을 뽑는 건 간선제야.' },
    '개헌': { w: '헌법을 고치는 것.', ex: '가족 회의에서 “집안 규칙을 바꾸자”고 고치는 것도 개헌과 비슷해.' },
    '헌법': { w: '나라의 가장 중요한 규칙.', ex: '우리 가족이 꼭 지키기로 한 약속을 모아 “우리 집 헌법”이라고 불렀어.' },
    '선언': { w: '어떤 뜻을 세상에 분명하게 알리는 것.', ex: '“이제 매일 아침 운동을 하겠다”고 가족 앞에서 선언했어.' },
    '6·29 선언': { w: '1987년 6월 29일, 정부가 대통령 직선제·언론의 자유·지방 자치제 등을 약속한 선언.', ex: '친구들이 계속 “규칙 바꿔!”라고 외치자 반장이 “알았어, 바꿀게” 하고 약속한 것과 닮았어.' },
    '인권': { w: '사람이라면 누구나 태어날 때부터 가지는 소중한 권리.', ex: '아무리 어린아이도 함부로 때리면 안 되는 건 인권 때문이야.' },
    '집회': { w: '여러 사람이 한곳에 모여 같은 뜻을 보여 주는 일.', ex: '동네 도서관을 지키자고 사람들이 공원에 모이는 것도 집회야.' },
    '대화': { w: '서로 말을 주고받으며 의견을 맞춰 가는 것.', ex: '누가 먼저 TV를 볼지 싸우지 않고 대화로 정했어.' },
    '다수결': { w: '여러 사람의 의견 중에서 더 많은 사람이 고른 쪽으로 정하는 방법.', ex: '점심 메뉴를 정할 때 “피자 12명, 김밥 5명”이면 다수결로 피자를 고르는 거야.' },
    '소수 의견': { w: '전체보다 적은 사람들이 가진 생각.', ex: '치킨을 고른 사람이 둘뿐이어도 그 둘의 생각도 소수 의견으로 소중히 들어야 해.' },
    '책임': { w: '내가 한 일을 돌아보고 끝까지 해내야 하는 것.', ex: '강아지 밥을 내가 주기로 했다면 매일 챙기는 게 내 책임이야.' },
    '투표권': { w: '18세가 되면 선거에서 한 표를 던질 수 있는 권리.', ex: '형은 18세가 되던 해에 투표권이 생겨 처음으로 투표했대.' },
    '참정권': { w: '국민이 정치에 참여할 수 있는 권리.', ex: '투표, 서명 운동, 정당 가입은 모두 참정권을 쓰는 방법이야.' },
    '표현의 자유': { w: '내 생각이나 마음을 말·글·그림·노래로 자유롭게 알릴 수 있는 권리.', ex: '반의 잘못을 지적하는 만화를 그려 게시판에 붙인 것도 표현의 자유야.' },
    '주권': { w: '나라의 가장 큰 힘은 국민에게 있다는 것.', ex: '우리 반의 가장 큰 결정권은 반 친구들에게 있다는 것, 그게 주권이야.' },
    '시민': { w: '나라를 이루는 사람 하나하나.', ex: '어른이 되면 누구나 우리 동네의 시민이야.' },
    '항쟁': { w: '부당한 힘에 맞서 끝까지 싸우며 저항하는 일.', ex: '운동장을 빼앗기지 않으려고 친구들이 계속 서명하고 항의한 것도 작은 항쟁이야.' },
    '정권': { w: '나라를 다스리는 권력, 또는 그 권력을 가진 정부.', ex: '반장이 바뀌면 반 분위기도 바뀌듯, 정권이 바뀌면 나라 분위기도 바뀌어.' },
    '억압': { w: '자유와 권리를 힘으로 짓누르는 것.', ex: '동생이 하고 싶은 말을 계속 “하지 마!” 하고 막는 건 억압이야.' },
    '평화': { w: '다투거나 싸우지 않고 사이좋게 지내는 것.', ex: '사소한 일로 다툰 뒤 “같이 놀자”고 먼저 말해서 평화를 되찾았어.' },
    '상징': { w: '어떤 뜻을 대신 보여 주는 짝.', ex: '하얀 비둘기는 평화를 상징해.' },
    '지방 자치제': { w: '동네 일을 그 지역 주민이 직접 뽑은 사람들이 스스로 정하는 제도.', ex: '우리 동네 놀이터를 새로 만드는 일을 주민이 직접 정하는 게 지방 자치제야.' },
    '정당': { w: '생각이 비슷한 사람들이 모여 만든 정치 단체.', ex: '축구를 좋아하는 친구들이 모인 동아리처럼, 정치 생각이 비슷한 사람들이 모이면 정당이야.' },
    '대통령': { w: '국민이 뽑아 나라를 대표해 일하게 하는 사람.', ex: '학생회장이 학교를 대표하듯, 대통령은 나라를 대표해.' }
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

  // ===== 이야기(왼쪽) =====
  var STORY = [
    {
      lab: '장면 1', title: '민주주의는 원래 있던 걸까?',
      paras: [
        '오늘 우리는 {{민주주의}} 사회에 살아요. 민주주의는 국민이 나라의 {{주인}}이 되는 {{정치}} 방식이에요. 나라의 중요한 일은 {{국민}}이 뽑은 사람들이 정하고, 국민은 그 결과를 지켜보며 잘못되면 바꿀 수 있지요.',
        '그런데 민주주의는 처음부터 있던 게 아니에요. 얼마 전까지만 해도 나라의 힘을 한 사람이나 한 무리가 가진 {{독재}} 정부가 많았어요. 이런 정부는 국민의 말을 듣기보다 자기 뜻대로 나라를 움직였지요. {{검열}}을 해서 신문·방송·노래 가사에 나쁜 말이 있나 미리 살피고 막기도 했어요.',
        '국민은 {{권리}}를 빼앗기고, 마음에 들지 않아도 {{자유}}롭게 말하거나 모이지 못했어요. 이런 {{권위주의}} 정부에 맞서 사람들은 “우리도 사람답게 말하고, 우리가 뽑은 사람이 우리를 대신해 일하게 하자!” 하고 생각했어요. 이것이 {{민주화}}의 시작이에요.',
        '민주화는 하루아침에 이뤄지지 않았어요. {{4·19 혁명}}, {{5·18 민주화 운동}}, {{6월 민주 항쟁}} — 세 번의 큰 물결을 차례로 만나 보아요.'
      ]
    },
    {
      lab: '장면 2 · 1960', title: '학생과 시민이 일어나다 — 4·19 혁명',
      paras: [
        '1960년 3월 15일, 정부는 대통령과 부통령을 뽑는 {{선거}}를 열었어요. 그런데 이승만 정부는 온갖 {{부정 선거}} 방법을 동원해 이기려 했어요. 국민의 한 표를 제대로 세지 않았고, 선거를 반대하는 사람을 괴롭히기도 했지요.',
        '선거가 거짓으로 치러졌다는 사실이 알려지자 학생과 시민들은 {{분노}}했어요. 마산에서 시작된 {{시위}}는 전국으로 번졌고, 4월 19일에는 대학생과 시민이 거리로 쏟아져 나왔어요. 이날은 경찰이 쏜 총에 많은 사람이 다치고 {{희생}}되기도 했지요.',
        '결국 이승만 대통령은 물러났어요. 국민의 손에 든 것은 총이 아니라 {{연대}}와 외침이었어요. 많은 사람이 함께 일어서자 나라가 바뀐 거예요. 이 사건을 {{4·19 혁명}}이라고 불러요.',
        '{{혁명}}은 국민이 힘을 모아 나라의 정치를 완전히 바꾸는 큰 일이라는 뜻이에요. {{4·19 혁명}}은 우리나라 {{민주주의}}가 발전하는 밑거름이 되었지요.'
      ]
    },
    {
      lab: '장면 3 · 1980', title: '광주의 5월 — 5·18 민주화 운동',
      paras: [
        '그 뒤에도 민주주의는 순탄하지 않았어요. 대통령이 갑자기 세상을 떠나자, 군대 일부가 힘을 빼앗아 새 정부를 세우려 했어요. 1980년 5월, 새 정부는 전국에 {{계엄}}을 내리고 시민이 거리로 나오는 것을 막았어요.',
        '5월 18일, 전라남도 광주에서 학생과 시민이 거리로 나섰어요. “{{비상계엄}}을 풀어라!”, “전두환은 물러나라!” 그들은 계엄을 풀고 민주적인 정부를 세우라고 외쳤지요.',
        '군인들은 시위를 {{진압}}했어요. 광주와 다른 지역을 오가는 길을 막고, 이 소식이 퍼지지 않게 {{언론}}도 통제했어요. 하지만 광주 시민들은 서로를 도왔어요. 음식을 나누고, 다친 사람을 돌보고, 끝까지 곁을 지켰지요. 그 과정에서 많은 사람이 {{희생}}되었어요.',
        '{{5·18 민주화 운동}}은 그 자리에서 정부를 바꾸지는 못했어요. 그래도 “민주주의는 국민이 지킨다”는 뜻을 온 나라에 보여 주었고, 뒤에 이어진 민주화의 큰 힘이 되었지요.'
      ]
    },
    {
      lab: '장면 4 · 1987', title: '6월의 외침 — 6월 민주 항쟁',
      paras: [
        '1987년, 대학생 박종철 씨가 경찰에 끌려가 조사를 받다가 목숨을 잃었어요. 국민은 크게 {{분노}}했지요. 그런데 정부는 “대통령을 국민이 직접 뽑지 못하게 하는 제도를 그대로 지키겠다”고 발표했어요. 이게 바로 {{호헌 조치}}예요.',
        '“도저히 안 되겠다!” 6월 10일부터 전국 곳곳에서 학생과 시민이 거리로 나왔어요. “대통령 {{직선제}} {{개헌}}!”을 외치며, 회사원도, 버스 기사도, 아이 손을 잡은 부모도 함께했지요. 이 물결이 {{6월 민주 항쟁}}이에요.',
        '시위가 점점 거세지자, 정부는 6월 29일 국민의 요구를 받아들이겠다고 {{선언}}했어요. 대통령 직선제, {{언론}}의 자유 보장, {{인권}} 보호, 그리고 동네 일을 주민이 직접 정하는 {{지방 자치제}}를 하겠다고 약속했지요.',
        '그해 가을 {{헌법}}이 바뀌었어요. 헌법을 고치는 일을 {{개헌}}이라고 해요. 그해 12월, 국민은 {{직선제}}로 대통령을 다시 직접 뽑게 됐어요. {{간선제}}는 국민이 뽑은 대표들이 대신 뽑는 제도인데, 이때부터 국민이 직접 한 표를 행사하게 된 거예요.'
      ]
    }
  ];
  var STORY2 = [
    {
      lab: '오늘', title: '그래서 지금은? — 민주화가 바꾼 생활',
      paras: [
        '민주화로 우리 생활은 이렇게 달라졌어요. ① 18세가 되면 국민이 대통령을 직접 뽑는 {{투표권}}을 가져요. ② {{언론}}이 정부를 비판할 수 있어요. ③ 마음에 들지 않으면 {{집회}}를 열고 {{시위}}를 할 수 있어요. ④ 동네 일은 {{지방 자치제}}로 주민이 직접 정해요. ⑤ {{표현의 자유}} — 생각을 말이나 글로 자유롭게 알릴 수 있어요.',
        '물론 자유에는 {{책임}}이 따라요. 남을 해치거나 거짓말로 속이는 말은 자유가 아니지요. 의견이 다를 때는 싸우지 않고 {{대화}}로 풀고, {{다수결}}로 정하되 {{소수 의견}}도 귀 기울여요. 이것이 민주 {{시민}}의 태도예요.',
        '초등학생인 우리도 아직 투표는 못 해도 민주 사회의 주인이에요. 학교 회장 {{선거}}, 반 규칙 정하기, 내 의견 말하기…. 작은 일부터 민주 시민의 습관을 길러 보아요.',
        '그리고 잊지 마세요. 지금의 자유는 누군가의 {{희생}}과 노력으로 만든 선물이에요. {{4·19 혁명}}, {{5·18 민주화 운동}}, {{6월 민주 항쟁}}의 사람들을 기억하고, 그분들이 바란 세상을 오늘 우리가 만들어 가야 해요.'
      ]
    }
  ];

  var TIMELINE_HTML = ''
    + '<div class="tlbox">'
    + '<div class="tlh">🕰️ 한눈에 보는 흐름 · 까닭 → 선택 → 바뀐 것</div>'
    + '<div class="tlrow"><span class="tly">1960</span><div class="tlc"><b>4·19 혁명</b><span>3·15 부정 선거 → 학생·시민 시위 → 이승만 대통령 퇴진</span></div></div>'
    + '<div class="tlrow"><span class="tly">1980</span><div class="tlc"><b>5·18 민주화 운동</b><span>계엄 확대 → 광주 시민 시위 · 진압 → 민주주의의 뜻을 널리 알림</span></div></div>'
    + '<div class="tlrow"><span class="tly">1987</span><div class="tlc"><b>6월 민주 항쟁</b><span>직선제 개헌 거부(호헌 조치) → 전국에서 시위 → 6·29 선언</span></div></div>'
    + '<div class="tlrow"><span class="tly">1987</span><div class="tlc"><b>대통령 직선제 개헌</b><span>국민이 대통령을 직접 한 표로 뽑는다 · 지방 자치제 · 언론의 자유 · 인권 보호</span></div></div>'
    + '<div class="tlrow"><span class="tly">오늘</span><div class="tlc"><b>우리의 생활</b><span>투표권 · 표현의 자유 · 집회와 시위 · 정부를 비판하고 지켜보는 국민</span></div></div>'
    + '</div>';

  // ===== 문제 =====
  var FLOW = [
    {
      id: 'f1', no: 1, tag: '까닭 찾기', type: 'choice', pts: 10,
      stem: '1960년, 학생과 {{시민}}들이 “더는 못 참겠다!” 하고 거리로 나선 가장 큰 까닭은 무엇일까요?',
      opts: [
        '정부가 대통령을 직접 뽑지 못하게 막았기 때문에',
        '3·15 부정 선거로 국민의 한 표가 거짓으로 바뀌었기 때문에',
        '나라 살림이 너무 어려워서',
        '광주에서 군인들이 시민들을 막았기 때문에',
        '헌법이 대통령 직선제로 바뀌었기 때문에'
      ],
      ans: 1,
      why: '1960년 3월 15일, 이승만 정부는 부정한 방법을 써서 대통령과 부통령을 뽑는 {{선거}}를 이겼어요. 이 소식에 {{분노}}한 학생과 시민이 4·19 혁명으로 일어났고, 결국 이승만 대통령은 물러났지요. ④는 1980년 5·18, ⑤는 1987년 6월 민주 항쟁 뒤의 일이에요.'
    },
    {
      id: 'f2', no: 2, tag: '빈칸 · 바뀐 것', type: 'fill', pts: 10,
      stem: '1987년 {{6월 민주 항쟁}} 뒤, 국민이 대통령을 직접 한 표로 뽑는 (　　) 제도가 시작되었어요. 빈칸에 알맞은 말을 쓰세요.',
      bank: ['직선제', '간선제', '계엄'],
      accept: ['직선제', '대통령직선제'],
      why: '국민이 직접 한 표를 던져 대통령을 뽑는 제도를 {{직선제}}라고 해요. 대표가 대신 뽑으면 {{간선제}}예요. 1987년 {{6·29 선언}}과 {{개헌}}으로 직선제가 시작되어, 그해 12월부터 국민이 직접 대통령을 뽑았어요.'
    },
    {
      id: 'f3', no: 3, tag: '순서 · 흐름', type: 'order', pts: 10,
      stem: '{{민주화}}의 큰 물결을 일어난 순서대로 눌러서 놓아 보세요.',
      initOrder: ['b', 'd', 'a', 'c'],
      correct: ['a', 'b', 'c', 'd'],
      cards: {
        a: { t: '3·15 부정 선거에 분노한 학생과 시민이 거리로 나섰다.', short: '4·19 혁명 (1960)' },
        b: { t: '광주 시민들이 계엄 철폐와 민주화를 외치며 거리로 나섰다.', short: '5·18 민주화 운동 (1980)' },
        c: { t: '전국에서 학생과 시민이 “대통령 직선제 개헌”을 외치며 항쟁했다.', short: '6월 민주 항쟁 (1987)' },
        d: { t: '그 결과, 국민이 대통령을 직접 뽑는 직선제로 헌법이 바뀌었다.', short: '대통령 직선제 개헌 (1987)' }
      },
      why: '1960년 <b>4·19 혁명</b> → 1980년 <b>5·18 민주화 운동</b> → 1987년 <b>6월 민주 항쟁</b> → 1987년 <b>대통령 직선제 개헌</b> 순서예요. “까닭 → 사람들의 선택 → 바뀐 제도”로 이어지지요.'
    },
    {
      id: 'f4', no: 4, tag: '인과 연결', type: 'choice', pts: 10,
      stem: '‘까닭 → 사람들의 선택 → 바뀐 것’을 바르게 이은 것은 무엇일까요?',
      opts: [
        '3·15 부정 선거 → 학생·시민이 거리로 나섰다 → 이승만 대통령이 물러났다',
        '이승만 대통령 퇴진 → 3·15 부정 선거 → 학생·시민이 거리로 나섰다',
        '학생·시민이 거리로 나섰다 → 이승만 대통령 퇴진 → 3·15 부정 선거',
        '계엄 확대 → 대통령 직선제 개헌 → 5·18 민주화 운동',
        '6월 민주 항쟁 → 4·19 혁명 → 대통령 직선제 개헌'
      ],
      ans: 0,
      why: '{{4·19 혁명}}은 3·15 {{부정 선거}}(까닭)에 분노한 학생과 시민이 거리로 나서서(선택), 이승만 대통령이 물러나는(바뀐 것) 결과로 이어졌어요. 이렇게 “왜 → 무엇을 했나 → 무엇이 바뀌었나”를 이어서 기억해요.'
    },
    {
      id: 'f5', no: 5, tag: '바뀐 생활', type: 'choice', pts: 10,
      stem: '{{민주화}}로 달라진 생활 모습으로 알맞지 않은 것은 무엇일까요?',
      opts: [
        '18세가 되면 내 손으로 대통령을 뽑을 수 있다.',
        '신문과 방송이 정부의 잘못을 비판할 수 있다.',
        '마음에 들지 않으면 평화롭게 시위나 집회를 할 수 있다.',
        '정부가 마음대로 기사와 노래 가사를 미리 검열해 막을 수 있다.',
        '동네 일을 주민이 뽑은 사람들이 스스로 정한다.'
      ],
      ans: 3,
      why: '민주화 전에는 정부가 신문·방송·노래 가사를 미리 살펴 막는 {{검열}}을 했어요. 민주화로 {{표현의 자유}}가 넓어지면서 검열은 줄었지요. 나머지는 모두 민주화 뒤에 우리가 누리게 된 모습이에요.'
    }
  ];
  var SIT = [
    {
      id: 's1', no: 6, tag: '그 시대 눈으로 · 1960', type: 'choice', pts: 10,
      stem: '1960년 4월, 고등학생과 대학생들이 책가방을 메고 거리로 나왔어요({{4·19 혁명}}). 오늘날 눈으로는 “위험한데 왜 나갔을까?” 싶지만, 그때 학생들의 처지로 가장 가까운 까닭은 무엇일까요?',
      opts: [
        '학교 끝나고 놀 곳이 없어서',
        '부정 선거로 국민의 한 표가 왜곡되는 것을 보고, 이대로 두면 나라가 국민의 뜻대로 움직이지 않을 것 같아서',
        '어른들이 시켜서 용돈을 받을 수 있어서',
        '대학 입학 시험이 취소되어서',
        '친구와 내기를 걸어서'
      ],
      ans: 1,
      why: '당시 학생들은 어른들이 {{부정 선거}}로 나라를 마음대로 움직이는 모습을 보았어요. “지금 말하지 않으면 영영 국민의 뜻을 말할 수 없다”고 느껴, 혼나거나 다칠 수도 있는 위험을 감수하고 거리로 나갔지요.'
    },
    {
      id: 's2', no: 7, tag: '그 시대 눈으로 · 1987', type: 'choice', pts: 10,
      stem: '1987년 6월, 회사원도 버스 기사도 아이 손을 잡은 부모도 거리로 나왔어요({{6월 민주 항쟁}}). “위험할 수도 있는데 왜 나갔을까요?” 그때 시민들의 처지로 가장 가까운 까닭은 무엇일까요?',
      opts: [
        '이미 민주화가 다 이루어져서 축하하려고',
        '정부가 대통령을 직접 뽑는 개헌을 거부하자, 내 한 표와 아이의 미래를 지금 지켜야 한다고 생각해서',
        '새 아파트를 받으려고',
        '정부가 거리로 나오라고 지시해서',
        '외국 손님을 환영하는 축제를 열려고'
      ],
      ans: 1,
      why: '1987년 정부는 대통령 {{직선제}} {{개헌}}을 하지 않겠다고 발표했어요. 시위를 하면 경찰에 끌려갈 수도 있었지만, “이대로 두면 내가 뽑는 대통령도, 내가 말할 자유도 사라진다”고 생각해서 많은 사람이 함께 나갔어요.'
    }
  ];
  var ESSAYS = [
    {
      id: 'e1', no: 8, idx: 1, tag: '논술 1 · 지금이랑 잇기', pts: 15,
      prompt: '오늘 내가 당연하게 누리는 권리나 자유 중 하나를 골라 보세요. (예: 18세가 되면 직접 대통령을 뽑는 투표, 마음에 들지 않는 정책을 인터넷에 비판하는 일, 친구들과 모여 시위하거나 서명하는 일, 학교에서 내 의견을 말하고 반 규칙을 정하는 일 등) ① 그 권리를 누릴 수 있게 해 준 {{민주화}}의 노력({{4·19 혁명}} · {{5·18 민주화 운동}} · {{6월 민주 항쟁}} 등)과 연결 지어 쓰고, ② 그 권리를 앞으로 지키려면 우리가 해야 할 일을 한 가지 제안하세요.',
      rubric: [
        { w: 5, plain: '오늘 누리는 권리 고르기', html: '오늘 누리는 권리·자유 고르기 — 내가 고른 권리·자유를 분명히 쓰고, 민주화 전에는 왜 그것을 누리기 어려웠는지 밝혔는가?', ex: '예) 나는 “내 방 벽에 뭘 붙일지 내가 정하는 것”을 골랐어. 예전에는 엄마가 다 정해 줘서 내가 고른 적이 없었거든.' },
        { w: 5, plain: '민주화와 연결짓기', html: '민주화와 연결짓기 — 4·19 혁명·5·18 민주화 운동·6월 민주 항쟁 등 사람들의 노력이 지금의 그 권리와 어떻게 이어지는지 구체적으로 연결했는가?', ex: '예) 작년에 할머니가 옛날엔 여자아이는 뭐든 오빠가 정했단다고 하신 걸 들었을 때, 지금 내가 축구팀을 고를 수 있는 건 엄마 세대의 노력 덕분이구나 싶었어.' },
        { w: 5, plain: '지킬 방법 제안', html: '지킬 방법 제안 — 그 권리를 지키기 위해 내가 또는 시민이 할 수 있는 구체적인 일을 한 가지 제안하고, 왜 좋은지 썼는가?', ex: '예) 우리 집은 “저녁 8시만 지나면 다 같이 TV를 끄자”는 규칙을 만들자고 제안했어. 작은 규칙 하나가 습관을 바꿔 줄 것 같아.' }
      ],
      guide: '예: “18세가 되면 대통령을 직접 뽑는 투표권을 골랐어. 예전에는 정부가 국민을 누르고 부정 선거로 한 표를 왜곡했지만, 4·19 혁명과 6월 민주 항쟁으로 국민이 직접 대통령을 뽑는 직선제가 생겼어. 이 권리를 지키려면 나는 뉴스를 보고 후보의 생각을 꼼꼼히 살펴 한 표를 꼭 행사하고, 친구에게도 투표의 중요성을 알려 줄 거야.”처럼 ‘고른 권리 → 민주화의 노력과 연결 → 지킬 방법’이 차례로 들어가면 좋아요.'
    },
    {
      id: 'e2', no: 9, idx: 2, tag: '논술 2 · 지금이랑 잇기', pts: 15,
      prompt: '{{민주화}} 운동으로 많은 사람이 다치거나 목숨을 잃기도 했어요. 그 사람들이 바랐던 ‘국민이 주인이 되는 사회’는 지금 어디까지 왔을까요? ① 그 노력과 {{희생}}을 오늘 우리가 기억하려면 무엇을 해야 할지, ② 지금 우리 사회에서 아직 ‘국민의 뜻’이 충분히 반영되지 않는다고 생각하는 점 한 가지와 그렇게 생각하는 까닭, ③ 그것을 바꾸기 위해 내가(또는 {{시민}}이) 할 수 있는 일을 쓰세요.',
      rubric: [
        { w: 5, plain: '기억하고 존중하기', html: '기억하고 존중하기 — 민주화를 위해 노력하다 희생한 사람들을 오늘 우리가 기억하는 구체적인 방법(기념일·추모·기록·감사 등)을 제안했는가?', ex: '예) 할아버지가 돌아가시기 전에 옛 가게 이야기를 해 주셨어. 나는 그 이야기를 공책에 받아 적어 가족에게 보여 드렸어.' },
        { w: 5, plain: '아쉬운 점과 까닭', html: '아쉬운 점과 까닭 — 지금 우리 사회에서 국민의 뜻이 충분히 반영되지 않는다고 생각하는 점 한 가지를 고르고, 왜 그렇게 생각하는지 까닭을 썼는가?', ex: '예) 작년에 우리 반 급식 대표가 친구들 의견을 묻지 않고 메뉴를 정했어. 내가 아쉽다고 느낀 까닭은 뽑힌 대표가 아닌 친구들의 의견은 빠질 수 있기 때문이야.' },
        { w: 5, plain: '바꾸는 실천', html: '바꾸는 실천 — 그 문제를 바꾸기 위해 내가 또는 시민이 할 수 있는 구체적인 일과 그 이유를 썼는가?', ex: '예) 우리 동네 놀이터에는 높은 미끄럼틀만 있어서 동생들이 자주 다쳐. 나라면 동네 회의에 나가 “낮은 미끄럼틀도 만들어 주세요”라고 말할 거야.' }
      ],
      guide: '예: “5·18과 6월 항쟁의 희생을 잊지 않도록 그날을 기념일로 쉬고, 관련 기록을 학교에서 배우는 것이 좋겠다. 아직은 지역마다 학교 시설이나 복지가 크게 달라서, 작은 시골 학교 친구들이 원하는 시설을 더 못 받는 점이 아쉽다. 나는 이런 문제를 알리고, 학교나 동네 회의에 내 의견을 내고, 온라인 서명에도 참여해 목소리를 보태겠다.”처럼 세 가지가 모두 들어가면 좋아요.'
    }
  ];
  var ALLQ = FLOW.concat(SIT);

  function qById(id) { for (var i = 0; i < ALLQ.length; i++) if (ALLQ[i].id === id) return ALLQ[i]; return null; }
  function essayById(id) { for (var i = 0; i < ESSAYS.length; i++) if (ESSAYS[i].id === id) return ESSAYS[i]; return null; }

  // ===== 상태 =====
  var PEN_KEYS = ['thin', 'normal', 'thick'];
  function defaultState() {
    var d = { v: 1, fs: 18, penSize: 'normal', q: {}, strokes: { e1: [], e2: [], bonus: [] }, selfchk: {}, rubric: {}, submitted: false, sentTime: '' };
    ALLQ.forEach(function (q) { d.q[q.id] = { ans: q.type === 'order' ? [] : '', firstOk: null, firstAns: null, lastOk: null, lastAns: null, tries: 0, retry: false }; });
    ESSAYS.forEach(function (s) { d.selfchk[s.id] = s.rubric.map(function () { return false; }); d.rubric[s.id] = s.rubric.map(function () { return ''; }); });
    return d;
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
      var rec = d.q[q.id];
      if (q.type === 'choice') { if (typeof src.ans === 'number' && src.ans >= 0 && src.ans < q.opts.length) rec.ans = src.ans; }
      else if (q.type === 'fill') { if (typeof src.ans === 'string') rec.ans = src.ans.slice(0, 40); }
      else if (q.type === 'order') {
        if (Array.isArray(src.ans)) rec.ans = src.ans.filter(function (k, i, arr) { return q.cards[k] && arr.indexOf(k) === i; }).slice(0, 4);
      }
      rec.firstOk = (src.firstOk === true || src.firstOk === false) ? src.firstOk : null;
      rec.firstAns = (rec.firstOk === null) ? null : (q.type === 'order' ? (Array.isArray(src.firstAns) ? src.firstAns.slice() : null) : src.firstAns);
      rec.lastOk = (src.lastOk === true || src.lastOk === false) ? src.lastOk : null;
      rec.lastAns = (rec.lastOk === null) ? null : (q.type === 'order' ? (Array.isArray(src.lastAns) ? src.lastAns.slice() : null) : src.lastAns);
      rec.tries = (typeof src.tries === 'number' && src.tries >= 0) ? src.tries : 0;
      rec.retry = !!src.retry;
    });
    ['e1', 'e2', 'bonus'].forEach(function (id) {
      if (s.strokes && Array.isArray(s.strokes[id])) {
        d.strokes[id] = s.strokes[id].filter(function (st) { return st && st.kind === 'pen' && Array.isArray(st.pts) && st.pts.length; });
      }
    });
    ESSAYS.forEach(function (sq) {
      var id = sq.id;
      if (s.selfchk && Array.isArray(s.selfchk[id])) for (var i = 0; i < d.selfchk[id].length; i++) d.selfchk[id][i] = !!s.selfchk[id][i];
      if (s.rubric && Array.isArray(s.rubric[id])) for (var j = 0; j < d.rubric[id].length; j++) { var v = s.rubric[id][j]; d.rubric[id][j] = (v === 'o' || v === 't' || v === 'x') ? v : ''; }
    });
    d.submitted = !!s.submitted;
    if (typeof s.sentTime === 'string' && /^\d{2}:\d{2}$/.test(s.sentTime)) d.sentTime = s.sentTime;
    return d;
  }
  var ST = loadState();
  function save() { try { localStorage.setItem(LSK, JSON.stringify(ST)); } catch (e) {} autoTouch(); }
  function qrec(id) { return ST.q[id]; }
  function strokesOf(id) { return ST.strokes[id] || []; }
  function rubricVal(sid, i) { return (ST.rubric[sid] && ST.rubric[sid][i]) || ''; }
  function selfVal(sid, i) { return !!(ST.selfchk[sid] && ST.selfchk[sid][i]); }
  function selfCount(sid) { var n = 0; (ST.selfchk[sid] || []).forEach(function (x) { if (x) n++; }); return n; }
  function essayWritten(id) { return strokesOf(id).length > 0; }

  // ===== 점수 =====
  function objectiveScore() { var t = 0; ALLQ.forEach(function (q) { if (qrec(q.id).firstOk === true) t += q.pts; }); return t; }
  function essayElementScore(w, v) { if (v === 'o') return w; if (v === 't') return Math.round(w / 2); return 0; }
  function essayScore(sid) {
    var s = essayById(sid), t = 0;
    s.rubric.forEach(function (r, i) { t += essayElementScore(r.w, rubricVal(sid, i)); });
    return t;
  }
  function essayTotalScore() { var t = 0; ESSAYS.forEach(function (s) { t += essayScore(s.id); }); return t; }
  function objAnswered() { var n = 0; ALLQ.forEach(function (q) { if (qrec(q.id).firstOk !== null) n++; }); return n; }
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
    var h = '<div class="phead">'
      + '<span class="tag big">아이스크림미디어 사회 6-1 · 1단원 (2) 민주화와 산업화로 달라진 생활 모습</span>'
      + '<div class="pttl">1차시 · 민주화</div>'
      + '<div class="pq">오늘의 질문 · <b>“내 한 표와 말할 자유는 원래부터 있었을까?”</b></div>'
      + '</div>'
      + '<div class="pguide">점선이 그어진 말을 <b>손가락으로 누르면</b> 쉬운 뜻과 예문이 바로 떠요. 이야기를 읽고 오른쪽(세로 화면에서는 위의 <b>✏️ 문제 보기</b>)에서 문제를 풀어요. 문제 7개 + 논술 2개 · <b>100점 + 보너스 3점</b> · 95점 통과!</div>';
    h += '<details class="vbook" id="vbook"><summary>📖 어려운 말 모아 보기 <small>' + VCOUNT + '개 단어 · 누르면 쉬운 뜻이 떠요</small></summary><div class="vlist">';
    VKEYS.forEach(function (k) {
      h += '<div class="vrow"><button type="button" class="vw vwl" data-w="' + escAttr(k) + '">' + esc(k) + '</button><span class="vdef">' + esc(VOCAB[k].w) + '</span></div>';
    });
    h += '</div></details>';
    h += '<div class="pbox">';
    STORY.forEach(function (sc) { h += sceneHtml(sc); });
    h += '</div>';
    h += TIMELINE_HTML;
    h += '<div class="pbox pbox2">';
    STORY2.forEach(function (sc) { h += sceneHtml(sc); });
    h += '</div>';
    h += '<div class="lfoot">출처: 아이스크림미디어 『사회 6-1』(한춘희, 2022 개정) 1단원 (2) 민주화와 산업화로 달라진 생활 모습 · 2022 개정 교육과정 성취기준 [6사07-02] · study-pad</div>';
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
  function checkBtnDisabled(q) {
    var r = qrec(q.id);
    if (r.firstOk !== null && !r.retry) return true;
    return !hasAns(q, r.ans);
  }
  function objBadge(q) {
    var r = qrec(q.id);
    if (r.firstOk === null) return '<span class="qm none">아직 안 풂</span>';
    if (r.firstOk === true) return '<span class="qm o">✓ 정답 +' + q.pts + '점</span>';
    if (r.retry) return '<span class="qm none">🔄 다시 푸는 중</span>';
    if (r.lastOk === true) return '<span class="qm o">🎉 다시 풀기 성공 · 처음 +0점</span>';
    return '<span class="qm x">✗ 오답 +0점</span>';
  }
  function objFeedback(q) {
    var r = qrec(q.id);
    if (r.firstOk === null) return '';
    if (r.firstOk === true) return '<div class="fb right"><b>⭕ 맞았어요! +' + q.pts + '점</b>' + vhtml(q.why) + '</div>';
    if (r.retry) {
      if (r.lastOk === null) return '<div class="fb note"><b>🔄 다시 풀어 보는 중</b>보기에서 답을 다시 골라 ✅ 확인을 눌러 보세요. 점수는 처음 푼 것만 들어가요.</div>';
      if (r.lastOk === false) return '<div class="fb wrong"><b>❌ 아직 아쉬워요! 정답은 ' + esc(ansStr(q)) + '</b>' + vhtml(q.why) + '</div>';
      return '';
    }
    if (r.lastOk === true) return '<div class="fb right"><b>🎉 다시 풀기 성공! 이제 이해했어요.</b>점수는 처음 푼 것만 들어가서 +0점이에요.' + vhtml(q.why) + '</div>';
    return '<div class="fb wrong"><b>❌ 아쉬워요! 정답은 ' + esc(ansStr(q)) + ' (+0점)</b>' + vhtml(q.why)
      + '<div class="retryrow"><button type="button" class="rbtn" data-retry="' + q.id + '">🔄 다시 풀어 보기</button><span class="rnote">점수는 처음 푼 것만 들어가요</span></div></div>';
  }
  function objectiveCard(q) {
    var r = qrec(q.id);
    var locked = (r.firstOk !== null && !r.retry);
    var h = '<div class="card qcard" id="card_' + q.id + '">';
    h += '<div class="qhead"><span class="qno">' + q.no + '</span><span class="qtag">' + esc(q.tag) + '</span><span class="qpts">[' + q.pts + '점]</span>' + objBadge(q) + '</div>';
    h += '<div class="qstem">' + vhtml(q.stem) + '</div>';
    if (q.type === 'choice') {
      h += '<div class="opts">';
      q.opts.forEach(function (t, i) {
        var sel = r.ans === i;
        var cls = 'opt' + (sel ? ' sel' : '');
        var showMark = (r.firstOk !== null && !r.retry);
        if (showMark) {
          if (i === q.ans) cls += ' ans';
          else if (i === r.firstAns) cls += ' bad';
        }
        h += '<button type="button" class="' + cls + '" data-opt="' + q.id + '" data-i="' + i + '"' + (locked ? ' disabled' : '') + '>'
          + '<span class="oc">' + OPT[i] + '</span><span class="ot">' + esc(t) + '</span>';
        if (showMark && i === q.ans) h += '<span class="obadge okb">정답</span>';
        else if (showMark && i === r.firstAns) h += '<span class="obadge nob">내 답</span>';
        h += '</button>';
      });
      h += '</div>';
    } else if (q.type === 'fill') {
      h += '<div class="fillrow"><input class="ans" id="fill_' + q.id + '" type="text" value="' + escAttr(r.ans || '') + '" placeholder="여기에 써요" autocomplete="off" autocapitalize="off" spellcheck="false"' + (locked ? ' readonly' : '') + '>'
        + '<button type="button" class="chk" data-check="' + q.id + '"' + (checkBtnDisabled(q) ? ' disabled' : '') + '>' + (r.retry ? '✅ 다시 확인' : '✅ 확인') + '</button></div>';
      h += '<div class="fillbank">보기: ' + q.bank.map(function (b) { return '<b>' + esc(b) + '</b>'; }).join(' · ') + '</div>';
    } else if (q.type === 'order') {
      var arr = r.ans || [];
      var pool = q.initOrder.filter(function (k) { return arr.indexOf(k) < 0; });
      h += '<div class="orderpool">';
      if (pool.length) pool.forEach(function (k) { h += '<button type="button" class="ocard" data-ocard="' + q.id + '" data-k="' + k + '"' + (locked ? ' disabled' : '') + '>' + esc(q.cards[k].t) + '</button>'; });
      else h += '<div class="oaempty">카드를 모두 아래에 놓았어요. 순서가 맞는지 ✅ 확인을 눌러 보세요.</div>';
      h += '</div>';
      h += '<div class="orderans"><div class="oah"><span>내가 놓은 순서 ' + arr.length + '/4</span>'
        + ((arr.length && !locked) ? '<button type="button" class="oab" data-oclr="' + q.id + '">비우기</button>' : '') + '</div><div class="oalist">';
      if (!arr.length) h += '<div class="oaempty">위의 카드를 일어난 순서대로 하나씩 눌러 보세요.</div>';
      arr.forEach(function (k, idx) {
        h += '<button type="button" class="ocard placed" data-oun="' + q.id + '" data-k="' + k + '"' + (locked ? ' disabled' : '') + '><span class="onum">' + (idx + 1) + '</span><span class="ot">' + esc(q.cards[k].t) + '</span></button>';
      });
      h += '</div></div>';
    }
    if (q.type !== 'fill') {
      var hint = '';
      if (!hasAns(q, r.ans) && !locked) hint = (q.type === 'choice' ? '보기를 하나 고르세요.' : '카드 4장을 차례로 눌러 놓으세요.');
      h += '<div class="chkrow"><button type="button" class="chk" data-check="' + q.id + '"' + (checkBtnDisabled(q) ? ' disabled' : '') + '>' + (r.retry ? '✅ 다시 확인' : '✅ 확인') + '</button>'
        + (hint ? '<span class="chkhint">' + hint + '</span>' : '') + '</div>';
    }
    h += objFeedback(q);
    h += '</div>';
    return h;
  }

  function selfChkHtml(s) {
    var n = selfCount(s.id);
    var h = '<div class="selfchk" data-sc="' + s.id + '"><div class="sc-h"><b>제출 전 자가 체크</b><span id="scnt_' + s.id + '">' + n + '/' + s.rubric.length + '</span></div>';
    s.rubric.forEach(function (r, i) {
      var on = selfVal(s.id, i);
      h += '<button type="button" class="sck' + (on ? ' on' : '') + '" data-sc="' + s.id + '" data-si="' + i + '" role="checkbox" aria-checked="' + (on ? 'true' : 'false') + '">'
        + '<span class="box">' + (on ? '☑' : '☐') + '</span><span class="sct"><b>요소 ' + (i + 1) + ' 챙겼어요</b> · ' + esc(r.plain) + ' <em>' + r.w + '점</em></span></button>';
    });
    return h + '</div>';
  }
  function essayCard(s) {
    var n = strokesOf(s.id).length, scN = selfCount(s.id);
    var h = '<div class="card scard" id="card_' + s.id + '">';
    h += '<div class="qhead"><span class="qno sub">' + s.no + '</span><span class="qtag lit">' + esc(s.tag) + '</span><span class="qpts">[' + s.pts + '점]</span>'
      + '<span class="qms"><span class="qm sc' + (scN ? ' on' : '') + '" id="scbadge_' + s.id + '">자가 체크 ' + scN + '/' + s.rubric.length + '</span>'
      + '<span class="qm ' + (n ? 'o' : 'none') + '" id="badge_' + s.id + '">' + (n ? '✍️ 작성 완료' : '아직 안 씀') + '</span></span></div>';
    h += '<div class="qstem sp">' + vhtml(s.prompt) + '</div>';
    h += '<div class="rubble"><div class="rbh"><span>📌 필수 요소</span><small>' + s.pts + '점 · 요소마다 ' + s.rubric[0].w + '점씩 따로 있어요</small></div><ol class="rblist">';
    s.rubric.forEach(function (r, i) {
      h += '<li><div class="rbrow1"><span class="rbi">' + (i + 1) + '</span><span class="rbt">' + r.html + '</span><span class="rbw">' + r.w + '점</span></div>'
        + '<details class="rbex"><summary>예) 이렇게 쓰면 돼요 <span class="exlbl">· 문제와 상관없는 일상 예시</span></summary><div class="rbexb">' + esc(r.ex) + '</div></details></li>';
    });
    h += '</ol><div class="rbnote">채점 기준: ○ 충분(만점) · △ 보완(절반, 반올림) · × 미포함(0점)</div></div>';
    h += '<div class="penwrap subjpen"><canvas id="cv_' + s.id + '" role="img" aria-label="' + s.no + '번 논술형 답안 칸"></canvas></div>';
    h += '<div class="pentools" data-tools="' + s.id + '">'
      + '<button type="button" data-act="pen" data-pad="' + s.id + '">✏️ 펜</button>'
      + '<button type="button" data-act="erase" data-pad="' + s.id + '">🧽 지우개</button>'
      + '<button type="button" data-act="undo" data-pad="' + s.id + '">↶ 되돌리기</button>'
      + '<button type="button" data-act="clear" data-pad="' + s.id + '">전체 지우기</button>'
      + penSizeChipsHtml()
      + '<span class="pstat" id="stat_' + s.id + '"></span></div>';
    h += '<div class="penhint">애플펜슬(펜)로만 써져요 · 손가락으로는 칸 바깥을 잡고 위아래로 스크롤해요</div>';
    h += selfChkHtml(s);
    h += '</div>';
    return h;
  }
  function bonusCard() {
    var n = strokesOf('bonus').length;
    var h = '<div class="card bncard" id="card_bonus">';
    h += '<div class="qhead"><span class="qno bn">★</span><span class="qtag bn">선택 보너스</span><span class="qpts">[+3점]</span>'
      + '<span class="qms"><span class="qm ' + (n ? 'o' : 'none') + '" id="badge_bonus">' + (n ? '✍️ 작성 완료' : '아직 안 씀 · 비워도 OK') + '</span></span></div>';
    h += '<div class="qstem sp">' + esc(BONUS_PROMPT) + '</div>';
    h += '<div class="bnnote">안 써도 감점 없어요 · 잘 쓰면 +3점 (선생님이 채점)</div>';
    h += '<div class="penwrap bonuspen"><canvas id="cv_bonus" role="img" aria-label="선택 보너스 답안 칸"></canvas></div>';
    h += '<div class="pentools" data-tools="bonus">'
      + '<button type="button" data-act="pen" data-pad="bonus">✏️ 펜</button>'
      + '<button type="button" data-act="erase" data-pad="bonus">🧽 지우개</button>'
      + '<button type="button" data-act="undo" data-pad="bonus">↶ 되돌리기</button>'
      + '<button type="button" data-act="clear" data-pad="bonus">전체 지우기</button>'
      + penSizeChipsHtml()
      + '<span class="pstat" id="stat_bonus"></span></div>';
    h += '<div class="penhint">애플펜슬(펜)로만 써져요 · 손가락으로는 칸 바깥을 잡고 위아래로 스크롤해요</div>';
    h += '</div>';
    return h;
  }

  function rubricTableHtml() {
    var h = '<div class="rbtable"><div class="rbttl">✍️ 논술형 채점표 <small>(논술형 30점 · 요소마다 5점)</small></div>'
      + '<div class="rblegend">요소마다 <b>○ 충분</b>(만점) / <b>△ 보완</b>(절반·반올림) / <b>× 미포함</b>(0점). 같은 칩을 다시 누르면 대기로 돌아가요. 제출한 답안을 보고 선생님이 확인해 줘요.</div>';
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
    var pass = tot >= 95;
    var h = '<div class="sect"><span class="sectn">점수</span><b>내 점수와 채점표</b><small>100점 + 보너스 3 · 95점 이상 통과</small></div>';
    h += '<div class="card" id="result">';
    h += '<div class="scorebar">'
      + '<div class="sbox"><span>객관식 (처음 푼 것)</span><b id="scObj">' + obj + ' / 70점</b></div>'
      + '<div class="sbox"><span>논술형 (자가 채점)</span><b id="scEss">' + ess + ' / 30점</b></div>'
      + '<div class="sbox tot"><span>합계 (보너스 빼고)</span><b id="scTot">' + tot + ' / 100점</b></div>'
      + '</div>';
    h += '<div class="passbadge ' + (pass ? 'pass' : 'progress') + '" id="passBadge">'
      + '<span class="pbkick" id="pbKick">' + (pass ? '🎉 통과!' : '아직 통과 전') + '</span>'
      + '<span class="pbmain" id="pbMain">' + (pass ? '95점 이상! 잘했어요!' : '95점까지 ' + (95 - tot) + '점 남았어요') + '</span>'
      + '<span class="pbnote" id="pbNote">' + (pass ? '틀린 것은 다시 풀고, 논술도 필수 요소 3개를 챙겨 선생님께 제출하면 끝!' : '틀린 문제의 해설을 읽고, 논술도 필수 요소 3개를 모두 채워 보세요.') + '</span>'
      + '</div>';
    h += rubricTableHtml();
    h += '</div>';
    return h;
  }
  function expCardHtml() {
    return '<div class="card" id="expCard"><div class="ftitle">📤 제출하기</div>'
      + '<div class="fdesc">논술 답안(펜 글씨)과 객관식 결과·자가 체크·채점표를 한 장의 이미지로 묶어 선생님께 보내요. 이미지만 저장하고 싶으면 <b>PNG 저장</b>을 눌러도 돼요.</div>'
      + '<div class="expwrap" id="expArea"></div>'
      + '<button type="button" class="go gray resetsm" id="btnReset">처음부터 다시 하기</button>'
      + '<div class="fnote">답안은 이 기기에 자동 저장돼요. <b>제출하기</b>를 누르면 선생님이 확인해 채점해요. 95점 이상이면 통과!</div></div>';
  }

  function refreshSelfUI(sid) {
    var arr = ST.selfchk[sid] || [], n = selfCount(sid), m = arr.length;
    document.querySelectorAll('.sck[data-sc="' + sid + '"]').forEach(function (bt) {
      var i = parseInt(bt.getAttribute('data-si'), 10), on = !!arr[i];
      bt.classList.toggle('on', on);
      bt.setAttribute('aria-checked', on ? 'true' : 'false');
      var bx = bt.querySelector('.box'); if (bx) bx.textContent = on ? '☑' : '☐';
    });
    var b = document.getElementById('scbadge_' + sid);
    if (b) { b.textContent = '자가 체크 ' + n + '/' + m; b.classList.toggle('on', n > 0); }
    var c = document.getElementById('scnt_' + sid);
    if (c) c.textContent = n + '/' + m;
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
    var obj = objectiveScore(), ess = essayTotalScore(), tot = obj + ess, pass = tot >= 95;
    var a = document.getElementById('scObj'); if (a) a.textContent = obj + ' / 70점';
    var b = document.getElementById('scEss'); if (b) b.textContent = ess + ' / 30점';
    var c = document.getElementById('scTot'); if (c) c.textContent = tot + ' / 100점';
    var pb = document.getElementById('passBadge');
    if (pb) pb.className = 'passbadge ' + (pass ? 'pass' : 'progress');
    var k = document.getElementById('pbKick'); if (k) k.textContent = pass ? '🎉 통과!' : '아직 통과 전';
    var m = document.getElementById('pbMain'); if (m) m.textContent = pass ? '95점 이상! 잘했어요!' : ('95점까지 ' + (95 - tot) + '점 남았어요');
    var n = document.getElementById('pbNote'); if (n) n.textContent = pass ? '틀린 것은 다시 풀고, 논술도 필수 요소 3개를 챙겨 선생님께 제출하면 끝!' : '틀린 문제의 해설을 읽고, 논술도 필수 요소 3개를 모두 채워 보세요.';
  }
  function updateProgress() {
    var nObj = objAnswered(), nEss = essWritten();
    var t = document.getElementById('progTxt'); if (t) t.textContent = '푼 문제 ' + nObj + '/7 · 논술 ' + nEss + '/2';
    var f = document.getElementById('progFill'); if (f) f.style.width = Math.round((nObj + nEss) / 9 * 100) + '%';
  }

  // ===== 객관식 동작 =====
  function selectOption(id, i) {
    var q = qById(id), r = qrec(id);
    if (!q || r.firstOk !== null && !r.retry) return;
    r.ans = i;
    if (r.retry) r.lastOk = null;
    save(); renderRight();
  }
  function gradeQuestion(id) {
    var q = qById(id), r = qrec(id);
    if (!q || !hasAns(q, r.ans)) return;
    if (r.firstOk !== null && !r.retry) return;
    var ok = false;
    if (q.type === 'choice') ok = r.ans === q.ans;
    else if (q.type === 'fill') {
      var norm = function (x) { return String(x || '').replace(/\s+/g, '').replace(/[."'“”‘’]/g, ''); };
      ok = q.accept.some(function (a) { return norm(a) === norm(r.ans); });
    } else if (q.type === 'order') ok = r.ans.length === q.correct.length && r.ans.every(function (k, i) { return k === q.correct[i]; });
    if (r.firstOk === null) {
      r.firstOk = ok; r.firstAns = cloneAns(r.ans); r.lastOk = ok; r.lastAns = cloneAns(r.ans); r.tries = 1; r.retry = false;
    } else if (r.retry) {
      r.tries = (r.tries || 0) + 1; r.lastOk = ok; r.lastAns = cloneAns(r.ans);
      if (ok) r.retry = false;
    }
    save(); renderRight();
  }
  function retryQuestion(id) {
    var q = qById(id), r = qrec(id);
    if (!q || r.firstOk === null) return;
    r.retry = true; r.lastOk = null; r.lastAns = null;
    r.ans = (q.type === 'order') ? [] : (q.type === 'choice' ? '' : r.ans);
    save(); renderRight();
  }
  function orderTap(id, k) {
    var q = qById(id), r = qrec(id);
    if (!q || q.type !== 'order') return;
    if (r.firstOk !== null && !r.retry) return;
    if (!q.cards[k] || (r.ans || []).indexOf(k) >= 0) return;
    if ((r.ans || []).length >= 4) return;
    r.ans = (r.ans || []).concat([k]);
    if (r.retry) r.lastOk = null;
    save(); renderRight();
  }
  function orderUntap(id, k) {
    var r = qrec(id);
    if (!r || r.firstOk !== null && !r.retry) return;
    r.ans = (r.ans || []).filter(function (x) { return x !== k; });
    if (r.retry) r.lastOk = null;
    save(); renderRight();
  }
  function orderClear(id) {
    var r = qrec(id);
    if (!r || (r.firstOk !== null && !r.retry)) return;
    r.ans = [];
    if (r.retry) r.lastOk = null;
    save(); renderRight();
  }
  function resetAll() {
    if (!confirm('처음부터 다시 할까요? 지금까지 쓴 답과 필기가 모두 지워져요.')) return;
    ST = defaultState();
    UNDO = {};
    save();
    setFontSize(ST.fs);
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
  var RULE_STEP = 52;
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
        ST.strokes[id].push({ kind: 'pen', color: '#111111', w: padBaseW(canvas), sw: penSizeMul(), ar: (r.width || 1) / (r.height || 1), pts: [p] });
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
  function updatePadUI(id) {
    var n = strokesOf(id).length;
    var st = document.getElementById('stat_' + id);
    if (st) st.textContent = n ? ('✍️ ' + n + '획 썼어요') : '아직 안 씀';
    var b = document.getElementById('badge_' + id);
    if (b) {
      b.className = 'qm ' + (n ? 'o' : 'none');
      b.textContent = n ? '✍️ 작성 완료' : (id === 'bonus' ? '아직 안 씀 · 비워도 OK' : '아직 안 씀');
    }
  }
  function onTool(act, id) {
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
    function addHead(text) { items.push({ t: 'head', text: text, y: y }); y += 42; }
    function addStrokeBox(sid, maxH) {
      var strokes = strokesOf(sid);
      var box = { t: 'box', x: PX, y: y, w: W - PX * 2, h: 110, strokes: [], text: '' };
      if (!strokes.length) { box.text = '아직 쓰지 않음'; }
      else {
        var minU = 1e9, minV = 1e9, maxU = -1e9, maxV = -1e9;
        strokes.forEach(function (st) { st.pts.forEach(function (p) { if (p.u < minU) minU = p.u; if (p.u > maxU) maxU = p.u; if (p.v < minV) minV = p.v; if (p.v > maxV) maxV = p.v; }); });
        var bw = Math.max(maxU - minU, 0.06), bh = Math.max(maxV - minV, 0.06);
        var aw = W - PX * 2 - 40, mh = maxH || 360;
        var k = Math.min(aw / bw, mh / bh, 620);
        box.k = k; box.minU = minU; box.minV = minV; box.strokes = strokes; box.dw = bw * k; box.aw = aw;
        box.h = Math.max(120, Math.round(bh * k + 60));
      }
      items.push(box); y += box.h + 14;
    }

    addText('아똥이 사회 6-1 · 1단원 (2) 민주화 1차시 — 내 답안', 'bold 32px ' + F, '#1d2430', 44, 6);
    addText('아이스크림미디어 사회 6-1 (한춘희, 2022 개정) · [6사07-02] · ' + fmtNow() + ' · 기본 100점 + 보너스 3점', '21px ' + F, '#5a6577', 30, 10);
    addText('객관식(처음 푼 것): ' + objectiveScore() + ' / 70점   ·   논술형(자가 채점): ' + essayTotalScore() + ' / 30점   ·   합계: ' + (objectiveScore() + essayTotalScore()) + ' / 100점', 'bold 24px ' + F, '#2d5bb8', 36, 6);
    addText('95점 이상 통과 · 선택 보너스는 선생님이 +0~+3점 채점 · 자가 체크: 논술1 ' + selfCount('e1') + '/3, 논술2 ' + selfCount('e2') + '/3', '20px ' + F, '#5a6577', 28, 14);
    addText('■ 1·2층 · 흐름 잡기 + 그 시대 눈으로 보기 (객관식 7문항 × 10점)', 'bold 24px ' + F, '#1d2430', 34, 8);
    ALLQ.forEach(function (q) {
      var r = qrec(q.id), given = '';
      if (r.firstAns === null || r.firstAns === '' || (Array.isArray(r.firstAns) && !r.firstAns.length)) given = '안 풂';
      else if (q.type === 'choice') given = OPT[r.firstAns] + ' ' + q.opts[r.firstAns];
      else if (q.type === 'fill') given = '“' + r.firstAns + '”';
      else if (q.type === 'order') given = r.firstAns.map(function (k) { return q.cards[k].short; }).join(' → ');
      var ok = r.firstOk === true;
      var line = q.no + '번 [' + q.tag + ']  내 답: ' + given + '  →  ' + (r.firstOk === null ? '채점 전' : (ok ? '✓ 정답 +10점' : '✗ 오답 +0점 · 정답: ' + ansStr(q)));
      addText(line, '21px ' + F, ok ? '#1e6b3a' : (r.firstOk === null ? '#5a6577' : '#8a1c1c'), 30, 4);
    });
    y += 10;
    ESSAYS.forEach(function (s) {
      addHead(s.no + '번 · ' + s.tag + '  [논술 ' + s.idx + ' · ' + s.pts + '점]');
      var pl = wrapLines(scratch, stripTags(s.prompt), W - PX * 2, '22px ' + F);
      items.push({ t: 'text', lines: pl, font: '22px ' + F, color: '#33405a', lh: 31, y: y });
      y += pl.length * 31 + 8;
      s.rubric.forEach(function (r, i) {
        var v = rubricVal(s.id, i), sc = selfVal(s.id, i);
        var vtxt = v === 'o' ? '○ 충분 ' + r.w + '/' + r.w + '점' : v === 't' ? '△ 보완 ' + Math.round(r.w / 2) + '/' + r.w + '점' : v === 'x' ? '× 미포함 0/' + r.w + '점' : '채점 전';
        var ln = '요소 ' + (i + 1) + ' [' + r.w + '점] ' + (r.plain || stripTags(r.html)) + ' — 자가 ' + (sc ? '✓' : '—') + ' · ' + vtxt;
        var ll = wrapLines(scratch, ln, W - PX * 2, '20px ' + F);
        items.push({ t: 'text', lines: ll, font: '20px ' + F, color: '#33405a', lh: 27, y: y });
        y += ll.length * 27 + 2;
      });
      y += 6;
      addText('내 손글씨 답안:', 'bold 19px ' + F, '#5a6577', 26, 2);
      addStrokeBox(s.id, 460);
    });
    addHead('★ 선택 보너스 (+3점 · 안 써도 감점 없음)');
    addText(BONUS_PROMPT, '21px ' + F, '#33405a', 30, 8);
    addStrokeBox('bonus', 260);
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
  function expCanvasOrAlert() {
    var anyStroke = ESSAYS.some(function (s) { return strokesOf(s.id).length > 0; }) || strokesOf('bonus').length > 0;
    if (!anyStroke) { alert('아직 손글씨로 쓴 논술 답안이 없어요. 논술 8·9번 칸(또는 보너스 칸)에 펜으로 먼저 써 줘.'); return null; }
    return buildCombinedPng();
  }
  function expAreaHtml() {
    var no = SUBMIT_NO, fname = pngFname(), at = subAt(no);
    var stat;
    if (subBusy) stat = '<div class="substat busy" id="subStat">⏳ 전송 중…</div>';
    else if (subErr) stat = '<div class="substat err" id="subStat">⚠️ 제출 실패: ' + esc(subErr) + ' — 잠시 뒤 다시 눌러 주세요. (PNG 저장은 돼요)</div>';
    else if (at) stat = '<div class="substat ok" id="subStat">✅ 제출 완료! (' + esc(at) + ')</div>';
    else stat = '<div class="substat" id="subStat">아직 제출 전 · 버튼을 누르면 손글씨 답안을 이미지로 만들어 선생님께 보내요.</div>';
    var pngCtl = lastPngUrl
      ? '<a class="go dlbtn" id="dlPng" href="' + lastPngUrl + '" download="' + fname + '">⬇︎ PNG 저장 (' + fname + ')</a>'
      : '<button type="button" class="go dlbtn" id="dlPng">⬇︎ PNG 저장 (' + fname + ')</button>';
    return '<div class="expbar">'
      + '<button type="button" class="go subbtn" id="btnSubmit"' + (subBusy ? ' disabled' : '') + '>' + (subBusy ? '⏳ 전송 중…' : '📤 제출하기 (선생님께 전송)') + '</button>'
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
    var c = expCanvasOrAlert();
    if (!c) return;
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
    var c = expCanvasOrAlert();
    if (!c) return;
    subBusy = true; subErr = '';
    renderExpArea();
    var dataUrl = '';
    try { dataUrl = canvasDataUrlForSubmit(c); } catch (e) { dataUrl = ''; }
    if (!dataUrl || dataUrl.indexOf('data:image/') !== 0) {
      subBusy = false; subErr = '이미지를 만들지 못했어요';
      renderExpArea(); return;
    }
    var note = '아똥이 사회 6-1 1단원 (2) 민주화 1차시 제출 · 객관식 ' + objectiveScore() + '/70 · 논술 자가 ' + essayTotalScore() + '/30 · 자가 체크 논술1 ' + selfCount('e1') + '/3, 논술2 ' + selfCount('e2') + '/3';
    fetch(SUBMIT_API, {
      method: 'POST', credentials: 'omit', redirect: 'follow',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ lesson: SUBMIT_LESSON, note: note, answers: [{ no: SUBMIT_NO, data: dataUrl }] })
    })
      .then(function (r) { return r.json(); })
      .then(function (res) {
        if (!res || !res.ok) throw new Error(res && res.error ? res.error : '알 수 없는 오류');
        ST.sentTime = setSubAt(SUBMIT_NO); ST.submitted = true; save(); autoNoteSubmitted();
        subBusy = false; subErr = '';
        renderExpArea();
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
    svStartTab(SUBMIT_NO);
    var rt = document.getElementById('right');
    if (!rt) return;
    var y = rt.scrollTop;
    var nObj = objAnswered(), nEss = essWritten();
    var h = '<div class="rprog"><div class="rprogtop"><span>🕊️ 흐름 5 · 상황 2 · 논술 2</span><span id="progTxt">푼 문제 ' + nObj + '/7 · 논술 ' + nEss + '/2</span></div><div class="pbar"><i id="progFill" style="width:' + Math.round((nObj + nEss) / 9 * 100) + '%"></i></div>' + autoStatHtml() + '</div>';
    h += svHtml();
    h += '<div class="sect"><span class="sectn">1층</span><b>흐름 잡기</b><small>왜 → 어떤 선택 → 무엇이 바뀌었나 · 5문항 × 10점</small></div>';
    FLOW.forEach(function (q) { h += objectiveCard(q); });
    h += '<div class="sect"><span class="sectn">2층</span><b>그 시대 눈으로 보기</b><small>오늘 눈이 아니라 그때 처지로 생각해요 · 2문항 × 10점</small></div>';
    SIT.forEach(function (q) { h += objectiveCard(q); });
    h += '<div class="sect"><span class="sectn">3층</span><b>지금이랑 잇기 · 논술형</b><small>펜으로 길게 쓰고, 필수 요소 3개를 챙겨요 · 2문항 × 15점</small></div>';
    ESSAYS.forEach(function (s) { h += essayCard(s); });
    h += bonusCard();
    h += resultSectionHtml();
    h += expCardHtml();
    rt.innerHTML = h;

    rt.querySelectorAll('.opt[data-opt]').forEach(function (b) {
      b.onclick = function () { selectOption(b.getAttribute('data-opt'), parseInt(b.getAttribute('data-i'), 10)); };
    });
    rt.querySelectorAll('[data-check]').forEach(function (b) {
      b.onclick = function () { gradeQuestion(b.getAttribute('data-check')); };
    });
    rt.querySelectorAll('[data-retry]').forEach(function (b) {
      b.onclick = function () { retryQuestion(b.getAttribute('data-retry')); };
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
        if (r.retry) r.lastOk = null;
        save();
        var cb = rt.querySelector('[data-check="' + id + '"]');
        if (cb) cb.disabled = checkBtnDisabled(qById(id));
      });
      inp.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') { e.preventDefault(); var id = inp.id.replace('fill_', ''); if (qById(id) && !checkBtnDisabled(qById(id))) gradeQuestion(id); }
      });
    });
    rt.querySelectorAll('.sck').forEach(function (b) {
      b.onclick = function () {
        var sid = b.getAttribute('data-sc'), si = parseInt(b.getAttribute('data-si'), 10);
        if (!ST.selfchk[sid]) ST.selfchk[sid] = [];
        ST.selfchk[sid][si] = !ST.selfchk[sid][si];
        save(); refreshSelfUI(sid); updateProgress();
      };
    });
    rt.querySelectorAll('.rbchips button[data-rq]').forEach(function (b) {
      b.onclick = function () {
        var sid = b.getAttribute('data-rq'), ri = parseInt(b.getAttribute('data-ri'), 10), v = b.getAttribute('data-v');
        var prev = rubricVal(sid, ri);
        ST.rubric[sid][ri] = (prev === v) ? '' : v;
        save(); refreshRubricUI(sid, ri); refreshScores();
      };
    });
    rt.querySelectorAll('.pentools [data-act]').forEach(function (b) {
      b.onclick = function () { onTool(b.getAttribute('data-act'), b.getAttribute('data-pad')); };
    });
    rt.querySelectorAll('.psize [data-psize]').forEach(function (b) {
      b.onclick = function (e) { e.preventDefault(); setPenSize(b.getAttribute('data-psize')); };
    });
    var rb = document.getElementById('btnReset');
    if (rb) rb.onclick = resetAll;

    PADS = {};
    ESSAYS.forEach(function (s) { initPad(s.id); });
    initPad('bonus');
    syncMode(); syncPenSizeUI();
    ESSAYS.forEach(function (s) { updatePadUI(s.id); refreshSelfUI(s.id); });
    updatePadUI('bonus');
    refreshScores();
    updateProgress();
    renderExpArea();
    svBind();
    rt.scrollTop = y;
  }

  // ===== 뼈대 =====
  function skeleton() {
    var h = '<div class="kx mview-pass">'
      + '<div class="bar">'
      +   '<a class="home" href="home.html">← 공부 미션</a>'
      +   '<h1>🕊️ 사회 6-1 · 민주화 (1차시)</h1>'
      +   '<span class="tag">아이스크림미디어 사회 6-1 · 1단원 (2) 민주화와 산업화로 달라진 생활 모습</span>'
      +   '<span class="hbadge">100점 + 보너스 3 · 95점 통과</span>'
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
    document.querySelectorAll('.mswb').forEach(function (bt) { bt.onclick = function () { setMobileView(bt.getAttribute('data-view')); }; });
    document.getElementById('fsDown').onclick = function () { setFontSize(ST.fs - 1); };
    document.getElementById('fsUp').onclick = function () { setFontSize(ST.fs + 1); };
    setFontSize(ST.fs);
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
      if (r.firstOk !== null || r.tries || (Array.isArray(r.ans) ? r.ans.length > 0 : (r.ans !== '' && r.ans !== undefined && r.ans !== null))) return true;
    }
    for (var id in ST.strokes) if (strokesOf(id).length) return true;
    for (var sid in ST.selfchk) { var a = ST.selfchk[sid] || []; for (var j = 0; j < a.length; j++) if (a[j]) return true; }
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
    var note = '아똥이 사회 6-1 1단원 (2) 민주화 1차시 · 자동 임시 저장 · 객관식 ' + objectiveScore() + '/70 · 논술 자가 ' + essayTotalScore() + '/30';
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
    '.opt.sel{border-color:#1f6b55;background:#e6f6ee}',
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
    '.ocard.placed{border-color:#1f6b55;background:#e6f6ee;font-weight:700}',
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
  var st0 = document.createElement('style'); st0.textContent = CSS + '\n' + SV_CSS; document.head.appendChild(st0);

  // ===== 시작 =====
  skeleton();
  var lscrollEl = document.getElementById('lscroll');
  if (lscrollEl) lscrollEl.addEventListener('scroll', function () { hideVocab(); }, { passive: true });
  var rightEl = document.getElementById('right');
  if (rightEl) rightEl.addEventListener('scroll', function () { hideVocab(); }, { passive: true });
  renderRight();
  autoBoot();
  if (window.StudyDrafts) {
    try {
      StudyDrafts.observe({
        id: 'his-ajin-6-1-' + LSK,
        canApply: function () { return !hasActivePen(); },
        read: function () { return ST; },
        apply: function (draft) {
          try { localStorage.setItem(LSK, JSON.stringify(draft)); } catch (e) {}
          ST = loadState();
          setFontSize(ST.fs);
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
        ST = loadState(); setFontSize(ST.fs); renderRight();
      } catch (x) {}
    })();
  });
})();
