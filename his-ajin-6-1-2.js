// 아똥이 사회 6-1 · 1단원 (2) 민주화와 산업화로 달라진 생활 모습 — 2차시: 산업화로 달라진 생활 모습
// 아이스크림미디어 『사회 6-1』(한춘희, 2022 개정) · 2022 개정 교육과정 [6사07-02]
// 1차시(his-ajin-6-1.js)의 구조·색·폰트·펜 필기칸을 그대로 쓰고,
// 논술형은 '문장 조립기' ① 조각 3개 톡톡 고르기(버튼 위치를 섞고 ok 플래그로 채점) → ② 고른 조각이 한 문장으로 자동 조립(오답이면 주황 힌트) → ③ 내 말로 한 번만 옮겨 쓰기(펜 1칸)에 ⭐ 실력 업그레이드(문장 이어 쓰기) 질문을 같은 펜 칸 안에 통합했다.
// 라이브 연동(1차시와 같은 방식): 자동 업로드(-진행임시) · 📤 제출하기(드라이브·시트 '제출', 번호 사회아똥이61-p2) · retry-fb.js · spSync.js · StudyDrafts
// 자동저장: localStorage 'his-ajin-6-1-s3' (답안·필기 획·고른 조각·채점표·펜 굵기). spSync 허용 목록(/^his-ajin-6-1-s[0-9]+$/)에 드는 이름.
(function () {
  if (!document.getElementById('hisapp')) return;

  var LSK = 'his-ajin-6-1-s3';
  var LSK_OLD = 'his-ajin-6-1-2-draft'; // 미리보기 시안 때 이 기기에 남은 답(있으면 한 번만 이어 읽는다)
  var root = document.getElementById('hisapp');
  var OPT = ['①', '②', '③', '④'];
  var BONUS_PROMPT = '우리 동네에서 산업화로 좋아진 점이나 아직 고쳐야 할 점을 하나 써 보세요. (안 써도 괜찮아요)';
  // 제출(구글 드라이브 · 시트 '제출') — 1차시 his-ajin-6-1.js와 같은 Apps Script POST 주소
  var SUBMIT_API = 'https://script.google.com/macros/s/AKfycbyF7P3Kw9PEZ2T6ZIiDnwfsKZNc0z2Laru1H3K5RGd5ejFQWiLC7ZR1vFHxuiVNxIk4/exec';
  var SUBMIT_LESSON = '사회아똥이61';
  var SUBMIT_NO = '사회아똥이61-p2';
  // 읽기 전용(API2): 서버에 올라온 손글씨 사진 보기 · retry-fb.js 와 같은 주소
  var API2 = 'https://script.google.com/macros/s/AKfycbz8HaUPKFXRrZ0OZKoX0hB1u_I_VtUnN4cDZztOqoRAzgO-KvjzowN3KOcXoLFbk7NS/exec';

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function escAttr(s) { return esc(s).replace(/"/g, '&quot;'); }

  // ===== 어휘장 (핵심 용어를 초5가 바로 알아듣게: 쉬운 한 문장 + 겪어 본 예) =====
  var VOCAB = {
    '산업화': { w: '농사 중심이던 사회가 공장과 기술 중심으로 바뀌는 것.', ex: '공장이 늘고 도시가 커지며 생활이 편리해진 것.' },
    '농촌': { w: '농사로 사람들이 모여 사는 시골 마을.', ex: '논과 밭이 많은 할머니 댁 동네.' },
    '도시': { w: '사람·공장·회사·학교가 많은 곳.', ex: '버스와 높은 건물이 많은 서울 같은 곳.' },
    '농업': { w: '곡식·채소를 기르는 일.', ex: '논에서 쌀을 기르고 밭에서 배추를 기르는 일.' },
    '공장': { w: '물건을 많이 만들어 내는 곳.', ex: '자동차를 조립하는 큰 건물.' },
    '경제 개발 5개년 계획': { w: '경제를 키우려고 5년마다 목표를 세워 추진한 계획.', ex: '한 학기 계획을 세워 하나씩 해 나가듯, 나라도 5년 계획을 세웠어.' },
    '노동력': { w: '일할 수 있는 사람들의 손과 힘.', ex: '공장에서 일할 어른이 많은 것이 노동력이 많은 거야.' },
    '경공업': { w: '옷·신발·가발처럼 가볍고 값싼 물건을 만드는 산업.', ex: '내 운동화와 옷을 만드는 공장.' },
    '수출': { w: '우리나라 물건을 다른 나라에 팔아 보내는 것.', ex: '우리 회사가 만든 자동차를 미국에 파는 것.' },
    '경부고속도로': { w: '1970년에 서울과 부산을 이은 우리나라 첫 고속도로.', ex: '서울에서 부산까지 하루에 갈 수 있게 해 준 넓은 길.' },
    '고속도로': { w: '차가 빠르게 달릴 수 있게 만든 넓은 길.', ex: '경부고속도로, 서해안고속도로.' },
    '일일생활권': { w: '하루 안에 오갈 수 있는 생활 범위.', ex: '아침에 서울을 떠나 부산에서 일하고 저녁에 돌아오는 것.' },
    '중화학 공업': { w: '철강·조선·자동차처럼 무겁고 큰 기술이 필요한 산업.', ex: '큰 배를 만들려면 큰 쇠와 많은 기술이 필요해.' },
    '철강': { w: '쇠를 녹여 단단한 쇠붙이를 만드는 산업.', ex: '자동차·배·건물에 쓰는 쇠를 만드는 일.' },
    '조선업': { w: '배를 만드는 산업.', ex: '거제의 큰 조선소에서 배를 만들어요.' },
    '공업 단지': { w: '공장들이 한곳에 모여 있는 곳.', ex: '울산·창원·거제처럼 공장이 모인 큰 구역.' },
    '새마을 운동': { w: '1970년대에 농촌의 길·집·소득을 고치려고 한 운동.', ex: '마을 길을 같이 고치고 지붕을 새로 이는 일.' },
    '국민 소득': { w: '나라 사람들이 벌어들이는 돈의 정도.', ex: '집집마다 버는 돈이 늘어난 것.' },
    '소득': { w: '일해서 버는 돈.', ex: '한 달 동안 일해서 받는 돈.' },
    '컬러 TV': { w: '1980년에 시작된, 색깔이 나오는 텔레비전 방송.', ex: '흑백 화면이 알록달록한 화면으로 바뀐 것.' },
    '전자제품': { w: '전기를 써서 움직이는 텔레비전·냉장고·세탁기 같은 물건.', ex: '우리 집 냉장고, 세탁기, 텔레비전.' },
    '전화': { w: '멀리 있는 사람과 말을 주고받는 기계.', ex: '집집마다 전화기가 놓이면서 소식을 빨리 전했어.' },
    '자가용': { w: '자기 집에서 가진 자동차.', ex: '가족이 함께 타고 다니는 내 차.' },
    '이촌향도': { w: '농촌을 떠나 도시로 옮겨 가는 것.', ex: '시골에서 공장 일자리를 찾아 서울로 가는 것.' },
    '도시화': { w: '사람과 시설이 도시로 모여 도시가 커지는 것.', ex: '논밭이 아파트와 도로로 바뀌는 모습.' },
    '아파트': { w: '한 건물에 여러 집이 함께 있는 집.', ex: '우리 집처럼 층마다 여러 집이 있는 건물.' },
    '인구': { w: '어떤 곳에 사는 사람의 수.', ex: '우리 동네에 사는 사람이 몇 명인지 세는 것.' },
    '서비스업': { w: '물건이 아니라 도움·기술·재미를 파는 일.', ex: '식당, 미용실, 병원, 학원.' },
    '여가': { w: '일이나 공부가 끝나고 자유롭게 쉬며 즐기는 시간.', ex: '주말에 영화를 보거나 공원에 가는 것.' },
    '대중문화': { w: '많은 사람이 함께 즐기는 노래·영화·방송·운동 경기.', ex: '프로 야구, 인기 드라마, 가수들의 노래.' },
    '올림픽': { w: '세계 여러 나라가 모여 겨루는 큰 운동회.', ex: '1988년 서울 올림픽은 우리나라를 세계에 알렸어.' },
    '평화 시장': { w: '서울에 작은 옷 공장들이 모여 있던 시장.', ex: '작은 옷 공장이 빽빽하게 모여 있던 곳.' },
    '재단사': { w: '옷감을 재어 자르고 옷을 만드는 사람.', ex: '평화 시장에서 옷을 만들던 사람.' },
    '전태일': { w: '1970년 평화 시장에서 근로기준법을 지키라고 외친 노동자.', ex: '힘든 공장 일을 세상에 알린 사람.' },
    '근로기준법': { w: '일하는 사람을 보호하려고 정한 법.', ex: '너무 오래 일하게 하면 안 돼요, 같은 나라의 약속.' },
    '노동 환경': { w: '일하는 사람이 일하는 곳의 형편.', ex: '몇 시간 일하는지, 임금은 얼마인지, 공간은 안전한지.' },
    '매연': { w: '연료가 탈 때 나오는 검고 더러운 연기.', ex: '공장 굴뚝에서 나오는 검은 연기.' },
    '굴뚝': { w: '연기를 밖으로 내보내는 높은 관.', ex: '공장 지붕 위로 높이 솟은 파이프.' },
    '폐수': { w: '공장이나 집에서 쓰고 버리는 더러운 물.', ex: '공장에서 개울로 흘러든 더러운 물.' },
    '환경 오염': { w: '공기·물·땅이 더러워져 살기 나빠지는 것.', ex: '매연으로 하늘이 뿌옇고 개울에 물고기가 사라지는 것.' },
    '주택 문제': { w: '살 집이 모자라 생기는 문제.', ex: '사람이 많이 모인 도시에 집이 부족한 것.' },
    '교통 문제': { w: '차가 많아져 길이 막히는 문제.', ex: '출근 시간에 길이 꽉 막히는 것.' },
    '수도권': { w: '서울과 서울을 둘러싼 가까운 지역.', ex: '서울·인천·경기도를 묶어 말해요.' },
    '지역 격차': { w: '지역과 지역 사이에 발전 정도가 벌어지는 것.', ex: '서울은 병원이 많은데 시골은 적은 것.' },
    '빈부 격차': { w: '가진 사람과 못 가진 사람의 차이가 커지는 것.', ex: '부자와 가난한 사람의 삶이 크게 다른 것.' },
    '제조업': { w: '공장에서 물건을 만드는 산업.', ex: '자동차·옷·가발을 만드는 일.' }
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
      lab: '장면 1 · 1960년대', title: '“가난에서 벗어나자!” 경제 개발의 시작',
      paras: [
        '6·25 전쟁이 끝난 뒤 우리나라는 아주 가난했어요. 대부분의 사람이 {{농촌}}에 살며 {{농업}}으로 먹고살았고, {{공장}}에서 물건을 만드는 일은 적었어요.',
        '1962년부터 정부는 {{경제 개발 5개년 계획}}을 세워 5년마다 경제 목표를 정했어요. 값싸고 일손이 많은 {{노동력}}을 이용해 옷·신발·가발 같은 {{경공업}} 제품을 만들고, 다른 나라에 {{수출}}했어요.',
        '제품을 빨리 실어 나르려고 {{경부고속도로}}와 항만, 발전소를 지었어요. 1970년에 {{고속도로}}가 열리면서 서울에서 부산까지 하루에 오갈 수 있는 {{일일생활권}}이 되었어요.'
      ]
    },
    {
      lab: '장면 2 · 1970년대', title: '무거운 산업, 중화학 공업과 새마을 운동',
      paras: [
        '1970년대에는 쇠·배·자동차처럼 큰 기술과 돈이 필요한 {{중화학 공업}}을 키웠어요. 포항에는 {{철강}} 공장이, 거제와 울산에는 {{조선업}}·자동차 공장이 모인 {{공업 단지}}가 들어섰어요.',
        '농촌도 달라졌어요. 1970년부터 {{새마을 운동}}으로 마을 길과 지붕을 고치고 {{소득}}을 늘렸어요.',
        '1977년에는 {{수출}}이 100억 달러를 넘었어요. 이 모든 성장은 공장에서 땀 흘린 사람들의 힘이었지요.'
      ]
    },
    {
      lab: '장면 3 · 1980년대', title: '편리해진 집과 도시, 달라진 생활',
      paras: [
        '경제가 빨리 자라 {{국민 소득}}이 늘었어요. 1980년에는 {{컬러 TV}} 방송이 시작됐고, 냉장고·세탁기·{{전화}} 같은 {{전자제품}}이 집집마다 퍼졌어요. {{자가용}}도 늘었지요.',
        '일자리를 찾아 {{농촌}}을 떠나 {{도시}}로 옮겨 가는 사람이 많아졌어요. 이것이 {{이촌향도}}예요. 사람들이 모이면서 도시에는 {{아파트}}와 높은 건물이 빠르게 늘었는데, 이것을 {{도시화}}라고 해요.',
        '직업도 다양해졌어요. {{공장}}과 {{서비스업}} 일자리가 늘고 {{여가}}를 즐기는 사람도 많아졌어요. 1982년 프로 야구가 시작되고, 1988년 서울 {{올림픽}}이 열리며 {{대중문화}}가 커졌어요.'
      ]
    },
    {
      lab: '장면 4 · 산업화의 그림자', title: '빠른 성장 뒤에 남은 것들',
      paras: [
        '{{공장}}에서 일하는 사람들은 하루 12시간 넘게 일해도 임금이 적었어요. 1970년 {{평화 시장}}의 {{재단사}} {{전태일}}은 “{{근로기준법}}을 지켜라!” 하고 외치다 세상을 떠났어요. {{노동 환경}}이 아주 나빴던 거예요.',
        '공장 {{굴뚝}}의 {{매연}}과 버린 {{폐수}} 때문에 공기와 물이 더러워졌어요. {{환경 오염}}이 심해진 것이지요.',
        '도시에는 사람이 너무 많아져 살 집이 모자라는 {{주택 문제}}가 생겼고, 길이 막히는 {{교통 문제}}도 생겼어요.',
        '{{수도권}}에 사람과 돈이 몰리자 지방은 발전이 더뎌지는 {{지역 격차}}, 가진 사람과 못 가진 사람의 차이가 커지는 {{빈부 격차}}도 생겼어요.'
      ]
    }
  ];
  var STORY2 = [
    {
      lab: '오늘', title: '그래서 지금 우리는?',
      paras: [
        '① 집집마다 냉장고·세탁기·컴퓨터가 있고, 어디든 빠르게 오갈 수 있어요.<br>② 직업의 종류가 많고, 병원·학교·문화 시설도 가까이 있어요.<br>③ 1988년 서울 {{올림픽}}을 지나 K-팝처럼 우리 문화를 세계에 알리고 있어요.',
        '하지만 {{환경 오염}}, {{노동 환경}}, {{지역 격차}} 같은 그림자는 아직 남아 있어요. 편리해진 만큼 지켜야 할 것도 많아졌어요. 깨끗한 공기, 안전하게 일할 권리, 함께 나누는 성장을 어떻게 지킬지 생각해 봐요.'
      ]
    }
  ];

  var TIMELINE_HTML = ''
    + '<div class="tlbox"><div class="tlh">🕰️ 한눈에 보기 · 1960년대 → 1970년대 → 1980년대</div>'
    + '<div class="tlrow"><span class="tly">1960년대</span><div class="tlc"><b>경제 개발의 시작</b><span>경제 개발 5개년 계획 · 경공업(옷·신발·가발) 수출 · 경부고속도로(1970)</span></div></div>'
    + '<div class="tlrow"><span class="tly">1970년대</span><div class="tlc"><b>중화학 공업과 새마을 운동</b><span>철강·조선·자동차 공업 단지 · 새마을 운동 · 수출 100억 달러(1977)</span></div></div>'
    + '<div class="tlrow"><span class="tly">1980년대</span><div class="tlc"><b>편리해진 생활과 대중문화</b><span>컬러 TV(1980) · 아파트·자가용·전자제품 · 서울 올림픽(1988)</span></div></div>'
    + '</div>';

  // ===== 시대 눈 비교 (농촌 ↔ 도시, 산업화 이전 ↔ 이후) =====
  var CMP_HTML = ''
    + '<div class="cmpbox">'
    + '<div class="cmph">👀 시대 눈 비교 <small>같은 점·다른 점을 견주어 봐요</small></div>'
    + '<div class="cmph2">① 산업화 이전 ↔ 이후</div>'
    + '<table class="cmpt cmp-beforeafter"><colgroup><col style="width:42px"><col><col></colgroup>'
    + '<tr><th></th><th>산업화 이전</th><th>산업화 이후</th></tr>'
    + '<tr><td>사는 곳</td><td>농촌에 대부분 살았어요</td><td>일자리를 찾아 도시로 왔어요(이촌향도)</td></tr>'
    + '<tr><td>집</td><td>낮은 초가집·기와집</td><td>아파트·높은 건물</td></tr>'
    + '<tr><td>일</td><td>농사·어업이 중심</td><td>공장·회사·서비스업 등 다양</td></tr>'
    + '<tr><td>생활</td><td>전기·전화가 드물었어요</td><td>TV·냉장고·세탁기, 전화·자가용</td></tr>'
    + '<tr><td>이동</td><td>걸어서 며칠 걸렸어요</td><td>고속도로·지하철로 하루 안에</td></tr>'
    + '</table>'
    + '<div class="cmph2">② 농촌 ↔ 도시</div>'
    + '<table class="cmpt cmp-ruralurban"><colgroup><col style="width:42px"><col><col></colgroup>'
    + '<tr><th></th><th>농촌</th><th>도시</th></tr>'
    + '<tr><td>인구</td><td>일자리를 잃고 줄어들어요</td><td>사람이 몰려 늘어나요(도시화)</td></tr>'
    + '<tr><td>모습</td><td>논밭, 새마을 운동</td><td>공장·아파트·도로</td></tr>'
    + '<tr><td>고민</td><td>일손 부족, 소득이 적어요</td><td>집 부족, 길 막힘, 공기 나쁨</td></tr>'
    + '</table>'
    + '</div>';

  // ===== 객관식 (4지선다 · 1차시와 같은 7문항 35점) =====
  var FLOW = [
    {
      id: 'f1', no: 1, type: 'choice', pts: 5,
      stem: '1960년대 우리나라가 경제를 키운 방법으로 알맞은 것은 무엇일까요?',
      opts: ['경공업 제품을 만들어 수출했어요', '농사만 지어 외국에 팔았어요', '석유를 캐서 외국에 팔았어요', '자동차만 만들어 국내에 팔았어요'],
      ans: 0,
      why: '1960년대에는 값싸고 일손이 많은 {{노동력}}으로 신발·가발·옷 같은 {{경공업}} 제품을 만들어 {{수출}}했어요.'
    },
    {
      id: 'f2', no: 2, type: 'fill', pts: 5,
      stem: '1970년대에 철강·조선·자동차처럼 무거운 산업이 커졌어요. 이런 공업을 (　　) 공업이라고 해요.',
      bank: ['중화학', '경공업', '농업', '서비스업'],
      accept: ['중화학', '중화학공업'],
      why: '쇠·배·자동차처럼 무겁고 큰 기술이 필요한 산업은 {{중화학 공업}}이에요. 옷·신발·가발은 {{경공업}}이었지요.'
    },
    {
      id: 'f3', no: 3, type: 'order', pts: 5,
      stem: '산업이 발달한 순서대로 차례로 누르세요.',
      initOrder: ['c', 'a', 'b'],
      correct: ['a', 'b', 'c'],
      cards: {
        a: { t: '경공업으로 옷·신발을 수출한 때', short: '경공업 수출 (1960년대)' },
        b: { t: '철강·자동차 중화학 공업이 커진 때', short: '중화학 공업 (1970년대)' },
        c: { t: '컬러 TV·아파트가 퍼진 때', short: '편리한 생활 (1980년대)' }
      },
      why: '1960년대 {{경공업}} → 1970년대 {{중화학 공업}} → 1980년대 편리한 생활 순서예요.'
    },
    {
      id: 'f4', no: 4, type: 'choice', pts: 5,
      stem: '1960년대에 경부고속도로와 항만을 지은 가장 큰 까닭은 무엇일까요?',
      opts: ['제품을 빨리 실어 나르고 수출하려고', '사람들이 놀이공원에 가려고', '농촌의 집을 새로 짓고 싶어서', '외국 군대가 들어오는 길을 만들려고'],
      ans: 0,
      why: '도로·항만·발전소가 있어야 물건을 빨리 만들고 실어 나를 수 있어요. 경부고속도로 덕분에 {{일일생활권}}이 되었어요.'
    },
    {
      id: 'f5', no: 5, type: 'choice', pts: 5,
      stem: '산업화로 달라진 생활 모습으로 알맞은 것은 무엇일까요?',
      opts: ['냉장고·세탁기가 집집마다 퍼졌어요', '사람들이 농촌으로만 옮겨 갔어요', '직업의 종류가 오히려 줄었어요', '국민 소득이 점점 줄어들었어요'],
      ans: 0,
      why: '{{국민 소득}}이 늘면서 {{전자제품}}과 {{아파트}}·{{자가용}}이 퍼졌고, 직업도 다양해졌어요.'
    }
  ];
  var SIT = [
    {
      id: 's1', no: 6, type: 'choice', pts: 5,
      stem: '산업화가 진행되면서 농촌과 도시의 인구는 어떻게 달라졌을까요?',
      opts: ['농촌은 줄고, 도시는 늘었어요', '농촌은 늘고, 도시는 줄었어요', '농촌과 도시가 함께 늘었어요', '농촌과 도시가 함께 줄었어요'],
      ans: 0,
      why: '일자리를 찾아 농촌에서 도시로 옮겨 간 {{이촌향도}} 때문에 도시 {{인구}}는 늘고 농촌 인구는 줄었어요({{도시화}}).'
    },
    {
      id: 's2', no: 7, type: 'choice', pts: 5,
      stem: '산업화 이전과 이후를 비교한 것으로 알맞은 것은 무엇일까요?',
      opts: ['예전엔 농사 중심, 지금은 직업이 다양해요', '예전엔 전화가 흔했어요', '예전엔 아파트에 살았어요', '예전엔 도시에 사람이 더 많았어요'],
      ans: 0,
      why: '산업화 이전에는 농사로 먹고살았고, 이후에는 {{공장}}·{{서비스업}} 등 직업이 다양해졌어요. {{전화}}와 {{자가용}}도 흔해졌지요.'
    }
  ];

  // ===== 논술 2문제 · 문장 조립기 (① 조각 3개 톡톡 고르기 → ② 한 문장으로 자동 조립 → ③ 내 말로 한 번만 옮겨 쓰기) =====
  var ESSAYS = [
    {
      id: 'e1', no: 8, idx: 1, pts: 35, tag: '도시와 가정의 변화',
      prompt: '산업화로 도시와 가정의 생활은 어떻게 달라졌을까요?',
      parts: [
        { lab: '누가?', tag: '누가', cls: 'who', opts: [
          { t: '외국 여행객들', ok: false, hint: '잠깐! 외국 여행객이 공장 일자리를 찾아 도시로 갔을까?' },
          { t: '농촌에 살던 사람들', ok: true }
        ] },
        { lab: '왜?', tag: '왜', cls: 'why', opts: [
          { t: '공장 일자리를 찾으려고', ok: true },
          { t: '농사 땅이 너무 넓어서', ok: false, hint: '잠깐! 농사짓던 사람이 도시로 간 까닭이 맞을까?' }
        ] },
        { lab: '그래서?', tag: '그래서', cls: 'so', opts: [
          { t: '모두 시골로 돌아가 밭을 늘렸다', ok: false, hint: '잠깐! 사람들은 시골로 돌아갔을까, 도시에 모였을까?' },
          { t: '도시로 모여 아파트·가전제품 생활이 늘었다', ok: true }
        ] }
      ],
      jo: '이',
      write: {
        guide: '연결해서 써 보자 →',
        note: '위 완성 문장을 적고, 이어서 아래 실력 업그레이드 질문에도 답해 보세요!',
        pad: 'e1_ans', h: 250
      },
      up: {
        q: '1970년대 도시 생활과 지금 우리 생활을 비교해 보세요. ① 지금까지도 좋은 점 1가지와, ② 지금은 더 신경 써야 할 점 1가지를 이유와 함께 써 보세요.',
        frame: '→ 그래서 지금 우리 생활에서 여전히 좋은 점은 ○○이고, 더 신경 써야 할 점은 ○○이다. 왜냐하면 ______.',
        hint: "'좋아졌다'만 쓰지 말고, 왜 그렇게 생각하는지 이유까지 이어 써 보세요!"
      },
      rubric: [
        { w: 15, plain: '① 조각 3개 맞추기 (누가·왜·그래서)' },
        { w: 20, plain: '③ 내 말로 한 문장 쓰기 — 따라 써도 좋아요, 예시 하나 더 넣으면 만점' },
        { w: 0, bonus: true, plain: '⭐ 실력 업그레이드 — 좋은 점·신경 쓸 점을 이유(근거)와 함께 이어 썼는지 (가산)' }
      ]
    },
    {
      id: 'e2', no: 9, idx: 2, pts: 30, tag: '산업화의 그림자와 과제',
      prompt: '빠른 산업화가 남긴 그림자와 풀어야 할 과제는 무엇일까요?',
      parts: [
        { lab: '누가?', tag: '누가', cls: 'who', opts: [
          { t: '공장 노동자들과 시민들', ok: true },
          { t: '공장 기계들', ok: false, hint: '잠깐! 어려움을 겪은 건 기계일까, 그 공장에서 일한 사람들일까?' }
        ] },
        { lab: '무슨 문제?', tag: '무슨 문제', cls: 'why', opts: [
          { t: '일이 너무 쉬워서 심심했다', ok: false, hint: '잠깐! 공장에서 일하던 사람들이 겪은 어려움이 맞을까?' },
          { t: '긴 노동시간·적은 임금·환경오염이 생겼다', ok: true }
        ] },
        { lab: '그래서?', tag: '그래서', cls: 'so', opts: [
          { t: '공장을 전부 없애 버렸다', ok: false, hint: '잠깐! 사람들은 공장을 없앨 게 아니라 무엇을 바꾸려고 했을까?' },
          { t: '전태일처럼 근로조건 개선과 환경 보호를 외쳤다', ok: true }
        ] }
      ],
      jo: '이',
      write: {
        guide: '연결해서 써 보자 →',
        note: '위 완성 문장을 적고, 이어서 아래 실력 업그레이드 질문에도 답해 보세요!',
        pad: 'e2_ans', h: 250
      },
      up: {
        q: '공장이 많이 늘어난 것이 "잘된 일"일까요, "문제가 많은 일"일까요? 내 입장을 하나 골라 ① 이유 1가지와, ② 반대쪽 사람의 걱정을 줄일 방법 1가지를 써 보세요.',
        frame: '→ 그래서 나는 공장이 늘어난 것이 (잘된 일 / 문제가 많은 일)이라고 생각한다. 왜냐하면 ______이고, 반대쪽 걱정은 ______하면 줄일 수 있다.',
        hint: '내 입장을 하나 골라 이유 → 반대쪽 배려 방법까지 쭉 이어 써 보세요!'
      },
      rubric: [
        { w: 15, plain: '① 조각 3개 맞추기 (누가·무슨 문제·그래서)' },
        { w: 15, plain: '③ 내 말로 한 문장 쓰기 — 따라 써도 좋아요, 예시 하나 더 넣으면 만점' },
        { w: 0, bonus: true, plain: '⭐ 실력 업그레이드 — 내 입장의 이유와 반대쪽 걱정을 줄일 방법까지 썼는지 (가산)' }
      ]
    }
  ];
  var ALLQ = FLOW.concat(SIT);

  function qById(id) { for (var i = 0; i < ALLQ.length; i++) if (ALLQ[i].id === id) return ALLQ[i]; return null; }
  function essayById(id) { for (var i = 0; i < ESSAYS.length; i++) if (ESSAYS[i].id === id) return ESSAYS[i]; return null; }

  // ===== 필기 칸 id (제출 그림의 쓰기 칸 순서와 같게: 논술 8 → 9 → 보너스) =====
  var PADIDS = [];
  ESSAYS.forEach(function (s) { PADIDS.push(s.write.pad); });
  PADIDS.push('bonus');

  // ===== 상태 =====
  var PEN_KEYS = ['thin', 'normal', 'thick'];
  function defaultState() {
    var d = { v: 1, fs: 18, penSize: 'normal', q: {}, strokes: {}, parts: {}, rubric: {}, first: null, sent: null, submitted: false, sentTime: '' };
    PADIDS.forEach(function (id) { d.strokes[id] = []; });
    ALLQ.forEach(function (q) { d.q[q.id] = { ans: q.type === 'order' ? [] : '' }; });
    ESSAYS.forEach(function (s) { d.parts[s.id] = s.parts.map(function () { return null; }); d.rubric[s.id] = s.rubric.map(function () { return ''; }); });
    return d;
  }
  function cleanAns(q, v) {
    if (q.type === 'choice') return typeof v === 'number' && v >= 0 && v < q.opts.length ? v : '';
    if (q.type === 'fill') return typeof v === 'string' ? v.slice(0, 40) : '';
    return Array.isArray(v) ? v.filter(function (k, i, arr) { return q.cards[k] && arr.indexOf(k) === i; }).slice(0, q.correct.length) : [];
  }
  function cloneAns(a) { return Array.isArray(a) ? a.slice() : a; }
  function loadState() {
    var d = defaultState(), s = null;
    try { s = JSON.parse(localStorage.getItem(LSK) || 'null'); } catch (e) {}
    if (!s) { try { s = JSON.parse(localStorage.getItem(LSK_OLD) || 'null'); } catch (e2) {} } // 미리보기 시안 때 이 기기에 남은 답 이어 읽기
    if (!s || typeof s !== 'object') return d;
    if (typeof s.fs === 'number' && s.fs >= 15 && s.fs <= 24) d.fs = Math.round(s.fs);
    if (PEN_KEYS.indexOf(s.penSize) >= 0) d.penSize = s.penSize;
    ALLQ.forEach(function (q) {
      var src = s.q && s.q[q.id]; if (!src || typeof src !== 'object') return;
      d.q[q.id].ans = cleanAns(q, src.ans);
    });
    if (s.first && typeof s.first === 'object') { d.first = {}; ALLQ.forEach(function (q) { d.first[q.id] = cleanAns(q, s.first[q.id]); }); }
    if (s.sent && typeof s.sent === 'object') { d.sent = {}; ALLQ.forEach(function (q) { d.sent[q.id] = cleanAns(q, s.sent[q.id]); }); }
    PADIDS.forEach(function (id) {
      if (s.strokes && Array.isArray(s.strokes[id])) {
        d.strokes[id] = s.strokes[id].filter(function (st) { return st && st.kind === 'pen' && Array.isArray(st.pts) && st.pts.length; });
      }
    });
    ESSAYS.forEach(function (sq) {
      var id = sq.id;
      if (s.parts && Array.isArray(s.parts[id])) for (var j = 0; j < d.parts[id].length; j++) {
        var pv = s.parts[id][j];
        d.parts[id][j] = (typeof pv === 'number' && pv >= 0 && pv < sq.parts[j].opts.length) ? pv : null;
      }
      if (s.rubric && Array.isArray(s.rubric[id])) for (var k = 0; k < d.rubric[id].length; k++) { var v = s.rubric[id][k]; d.rubric[id][k] = (v === 'o' || v === 't' || v === 'x') ? v : ''; }
    });
    d.submitted = !!s.submitted;
    if (typeof s.sentTime === 'string' && /^\d{2}:\d{2}$/.test(s.sentTime)) d.sentTime = s.sentTime;
    return d;
  }
  var ST = loadState(), RES = null, KEEP = null, DRAFT = null;

  function save() {
    var had = null; try { had = localStorage.getItem(LSK); } catch (e) {}
    if (!had && !ST.first && !anyContent()) return; // 아무것도 안 쓴 기기는 빈 답을 저장하지 않는다 (다른 기기의 답을 덮지 않게)
    if (KEEP && had) KEEP.fill(ST, loadState()).forEach(function (id) { if (PADS[id]) PADS[id].redraw(); });
    try { localStorage.setItem(LSK, JSON.stringify(ST)); } catch (e) {}
    autoTouch();
    if (DRAFT) DRAFT.changed();
  }
  function qrec(id) { return ST.q[id]; }
  function strokesOf(id) { return ST.strokes[id] || []; }
  function rubricVal(sid, i) { return (ST.rubric[sid] && ST.rubric[sid][i]) || ''; }
  function sameAns(a, b) { return JSON.stringify(a) === JSON.stringify(b); }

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

  // ===== 점수 · 다시 풀기 (retry-fb.js — 1차시와 같은 방식) =====
  function isOk(q, a) {
    if (!hasAns(q, a)) return false;
    if (q.type === 'choice') return a === q.ans;
    if (q.type === 'order') return a.every(function (k, i) { return k === q.correct[i]; });
    var norm = function (x) { return String(x || '').replace(/\s+/g, '').replace(/[.\"'“”‘’]/g, ''); };
    return q.accept.some(function (x) { return norm(x) === norm(a); });
  }
  function mode() { return RES ? RES.state() : 'none'; }
  function retrying() { return mode() === 'retry'; }
  function passed() { return mode() === 'pass'; }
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
  function essayStarted(s) { return strokesOf(s.write.pad).length > 0 || partAny(s); }
  function essayDone(s) { return strokesOf(s.write.pad).length > 0 && partAllOk(s); }
  function essDoneCount() { var n = 0; ESSAYS.forEach(function (s) { if (essayDone(s)) n++; }); return n; }
  function anyContent() {
    if (PADIDS.some(function (id) { return strokesOf(id).length; })) return true;
    if (ALLQ.some(function (q) { return hasAns(q, qrec(q.id).ans); })) return true;
    return ESSAYS.some(function (s) { return partAny(s); });
  }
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

  // ===== 어휘 팝오버 =====
  var vpop = null, vpopFor = null;
  function ensurePop() {
    if (vpop) return vpop;
    vpop = document.createElement('div');
    vpop.className = 'vpop'; vpop.id = 'vpop';
    vpop.innerHTML = '<button type="button" class="vx" aria-label="닫기">×</button><div class="vterm"></div><div class="vmean"></div><div class="vex"></div>';
    document.body.appendChild(vpop);
    vpop.querySelector('.vx').addEventListener('click', function (e) { e.stopPropagation(); hideVocab(); });
    vpop.addEventListener('click', function (e) { e.stopPropagation(); });
    return vpop;
  }
  function hideVocab() {
    if (vpop) vpop.classList.remove('open');
    if (vpopFor) vpopFor.classList.remove('on');
    vpopFor = null;
  }
  function positionPop(btn) {
    var r = btn.getBoundingClientRect(), w = vpop.offsetWidth, h = vpop.offsetHeight;
    var x = Math.min(Math.max(8, r.left + r.width / 2 - w / 2), window.innerWidth - w - 8);
    var y = r.bottom + 8;
    if (y + h > window.innerHeight - 8) y = Math.max(8, r.top - h - 8);
    vpop.style.left = x + 'px'; vpop.style.top = y + 'px';
  }
  function showVocab(btn) {
    var key = btn.getAttribute('data-w'), d = VOCAB[key];
    if (!d) return;
    hideVocab(); ensurePop();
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
    h += CMP_HTML;
    h += '<div class="pbox pbox2">';
    STORY2.forEach(function (sc) { h += sceneHtml(sc); });
    h += '</div>';
    h += '<details class="vbook" id="vbook"><summary>📖 어휘장 · 어려운 말 모아 보기 <small>' + VCOUNT + '개</small></summary><div class="vlist">';
    VKEYS.forEach(function (k) {
      h += '<div class="vrow"><button type="button" class="vw vwl" data-w="' + escAttr(k) + '">' + esc(k) + '</button><span class="vdef">' + esc(VOCAB[k].w) + '</span></div>';
    });
    h += '</div></details>';
    h += '<div class="lfoot">출처: 아이스크림미디어 『사회 6-1』(한춘희, 2022 개정) 1단원 (2) 민주화와 산업화로 달라진 생활 모습 · 성취기준 [6사07-02] · 2차시 산업화로 달라진 생활 모습</div>';
    return h;
  }

  function setFontSize(v, quiet) {
    ST.fs = Math.max(15, Math.min(24, Math.round(v)));
    var ls = document.getElementById('lscroll');
    if (ls) ls.style.setProperty('--pfs', ST.fs + 'px');
    var fv = document.getElementById('fsVal');
    if (fv) fv.textContent = ST.fs + 'px';
    if (!quiet) save();
  }

  // ===== 모바일(좁은 화면) 보기 전환 =====
  function setMobileView(v) {
    if (v !== 'passage' && v !== 'quiz') return;
    hideVocab();
    var kx = document.getElementById('kx');
    if (kx) { kx.classList.toggle('mview-pass', v === 'passage'); kx.classList.toggle('mview-quiz', v === 'quiz'); }
    document.querySelectorAll('.mswb').forEach(function (bt) {
      var on = bt.getAttribute('data-view') === v;
      bt.classList.toggle('on', on);
      bt.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    if (v === 'quiz') { setTimeout(padResizeAll, 80); }
  }

  // ===== 문제 HTML =====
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
      h += '<div class="fillrow"><input class="ans" id="fill_' + q.id + '" type="text" value="' + escAttr(r.ans || '') + '" placeholder="여기에 써요" autocomplete="off" autocapitalize="off" spellcheck="false"' + (locked ? ' readonly' : '') + '></div>';
      h += '<div class="fillbank">보기: ' + q.bank.map(function (b) { return '<b>' + esc(b) + '</b>'; }).join(' · ') + '</div>';
    } else if (q.type === 'order') {
      var arr = r.ans || [];
      var pool = q.initOrder.filter(function (k) { return arr.indexOf(k) < 0; });
      h += '<div class="orderpool">';
      pool.forEach(function (k) { h += '<button type="button" class="ocard" data-ocard="' + q.id + '" data-k="' + k + '"' + (locked ? ' disabled' : '') + '>' + esc(q.cards[k].t) + '</button>'; });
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
  function penSizeChipsHtml() {
    var h = '<span class="psize" role="group" aria-label="펜 굵기">';
    PEN_KEYS.forEach(function (k) {
      var on = ST.penSize === k;
      h += '<button type="button" class="psb' + (on ? ' on' : '') + '" data-psize="' + k + '" aria-pressed="' + (on ? 'true' : 'false') + '" title="펜 굵기 ' + PEN_SIZE_LABEL[k] + '"><i class="psdot"></i>' + PEN_SIZE_LABEL[k] + '</button>';
    });
    return h + '</span>';
  }

  // ===== 문장 조립기 도우미 =====
  function partSel(sid, row) { var a = ST.parts[sid]; var v = a ? a[row] : null; return (typeof v === 'number') ? v : null; }
  function partAny(s) { return s.parts.some(function (r, i) { return partSel(s.id, i) !== null; }); }
  function partAllOk(s) {
    return s.parts.every(function (r, i) { var v = partSel(s.id, i); return v !== null && !!r.opts[v] && r.opts[v].ok; });
  }
  function partStat(s) {
    var picked = 0, bad = false;
    s.parts.forEach(function (r, i) { var v = partSel(s.id, i); if (v !== null) { picked++; if (!r.opts[v].ok) bad = true; } });
    return { picked: picked, bad: bad, total: s.parts.length, ok: picked === s.parts.length && !bad };
  }
  function hintInfo(s, ri) {
    var v = partSel(s.id, ri);
    if (v === null || s.parts[ri].opts[v].ok) return { show: false, text: '', cls: '' };
    return { show: true, text: s.parts[ri].opts[v].hint, cls: v === 0 ? ' tl' : ' tr' };
  }
  function asmSentenceHtml(s) {
    var st = partStat(s);
    if (!st.picked) return '<div class="asmline"><span class="ph">위에서 조각을 고르면 여기에 한 문장으로 합쳐져요.</span></div>';
    var seg = s.parts.map(function (r, i) {
      var v = partSel(s.id, i);
      var tag = '<span class="pt ' + r.cls + '">' + esc(r.tag) + '</span>';
      if (v === null) return tag + '<span class="ph">아직 안 골랐어요</span>';
      var o = r.opts[v];
      return tag + (o.ok ? '<span>' + esc(o.t) + '</span>' : '<span class="missw">' + esc(o.t) + '</span>');
    });
    var who = seg[0] + (partSel(s.id, 0) !== null ? '<span class="jo">' + esc(s.jo) + '</span> ' : ' ');
    var last = seg[s.parts.length - 1];
    if (partSel(s.id, s.parts.length - 1) !== null && st.ok) last += '<span class="jo">.</span>';
    return '<div class="asmline">' + who + seg[1] + ' <span class="arw">→</span> ' + last + '</div>';
  }
  function asmHintInfo(s) {
    var st = partStat(s);
    if (!st.picked) return { text: '조각을 고르면 여기에 합쳐져요', cls: '' };
    if (st.bad) return { text: '주황색 힌트를 보고 다시 골라 봐요', cls: ' bad' };
    if (!st.ok) return { text: '조각을 3개 다 고르면 문장이 완성돼요', cls: '' };
    return { text: '✅ 짠! 완성 문장이에요', cls: ' ok' };
  }
  function essayCard(s) {
    var st = partStat(s), ah = asmHintInfo(s);
    var h = '<div class="card scard" id="card_' + s.id + '">';
    h += '<div class="qhead"><span class="qno sub">' + s.no + '</span><span class="qtag">🧩 문장 조립기 · ' + esc(s.tag) + '</span><span class="qpts">[' + s.pts + '점]</span><span class="qm none" id="badge_' + s.id + '"></span></div>';
    h += '<div class="qstem">' + esc(s.prompt) + '</div>';
    h += '<div class="asmcard">';

    // ① 조각 3개 톡톡 고르기 (글씨 쓰기 없이 터치만)
    h += '<div class="astep s1"><span class="asn">1</span><b>조각 3개 톡톡 고르기</b><span class="ashint">글씨 쓰기 없이 손으로 톡톡!</span></div>';
    s.parts.forEach(function (r, ri) {
      var v = partSel(s.id, ri), hi = hintInfo(s, ri);
      h += '<div class="prow r' + ri + '"><div class="plab">' + esc(r.lab) + '</div><div class="popts">';
      r.opts.forEach(function (o, oi) {
        var on = v === oi;
        h += '<button type="button" class="pick' + (on ? (o.ok ? ' on' : ' miss') : '') + '" data-part="' + s.id + '" data-row="' + ri + '" data-i="' + oi + '" aria-pressed="' + (on ? 'true' : 'false') + '">' + esc(o.t) + '</button>';
      });
      h += '</div></div>';
      h += '<div class="phint' + hi.cls + '" id="phint_' + s.id + '_' + ri + '"' + (hi.show ? '' : ' hidden') + '>' + esc(hi.text) + '</div>';
    });

    // ② 고른 조각이 자동으로 한 문장으로 합쳐져 보이기
    h += '<div class="astep s2"><span class="asn">2</span><b>고른 조각이 한 문장으로 합쳐져요</b><span class="ashint' + ah.cls + '" id="asmhint_' + s.id + '">' + esc(ah.text) + '</span></div>';
    h += '<div class="asmbox' + (st.ok ? ' ok' : '') + '" id="asm_' + s.id + '">' + asmSentenceHtml(s) + '</div>';

    // ③ 내 말로 한 번만 옮겨 쓰기 (딱 1칸 · 펜 전용) + ⭐ 실력 업그레이드 질문(같은 펜 칸에 이어서 쓰기)
    h += '<div class="astep s3"><span class="asn">3</span><b>내 말로 한 번만 옮겨 쓰기</b><span class="ashint guide">' + esc(s.write.guide) + '</span></div>';
    h += '<div class="writenote"><span>' + esc(s.write.note) + '</span><span class="ptool"><button type="button" data-act="undo" data-pad="' + s.write.pad + '" aria-label="되돌리기">↶</button><button type="button" data-act="clear" data-pad="' + s.write.pad + '">지우기</button></span></div>';
    h += '<div class="upbox"><div class="uphead"><span class="upstar">⭐</span><b>실력 업그레이드</b><span class="updot">·</span><span class="upname">문장 이어 쓰기</span></div>'
      + '<div class="uq">' + esc(s.up.q) + '</div>'
      + '<div class="uframe">' + esc(s.up.frame) + '</div>'
      + '<div class="uphint">💡 ' + esc(s.up.hint) + '</div></div>';
    h += '<div class="penwrap bigpen"><canvas id="cv_' + s.write.pad + '" style="height:' + s.write.h + 'px" role="img" aria-label="' + s.no + '번 옮겨 쓰고 실력 업그레이드까지 이어 쓰기 칸"></canvas></div>';

    if (RES) h += resEssayHtml(s);
    h += '</div>';
    return h + '</div>';
  }
  // 다시 풀기(retry-fb.js) 채점 결과: 논술 칸별 피드백 + 지난번에 낸 손글씨
  function resEssayHtml(s) {
    if (!RES || RES.state() === 'none') return '';
    var f = RES.fb(), h = '';
    if (f && f.items) {
      s.rubric.forEach(function (r, i) {
        var it = f.items[s.no + '-' + (i + 1)]; if (!it) return;
        var got = typeof it.s === 'number', ok = got && (r.bonus ? it.s > 0 : it.s >= r.w);
        h += '<div class="fbk' + (ok ? ' ok' : '') + '"><b>' + esc(r.plain) + (got ? ' · ' + esc(it.s) + (r.bonus ? '점 가산' : ' / ' + r.w + '점') : '') + '</b>'
          + (it.good ? '<div><i>👍 잘한 점</i>' + esc(it.good) + '</div>' : '')
          + (it.why ? '<div><i>✂️ 깎인 까닭</i>' + esc(it.why) + '</div>' : '')
          + (it.ask ? '<div><i>' + (f.how ? '✏️ 더 받는 법' : '💭 생각해 보기') + '</i>' + esc(it.ask) + '</div>' : '') + '</div>';
      });
    }
    h += RES.inkHtml(PADIDS.indexOf(s.write.pad), passed());
    return h;
  }

  function bonusCard() {
    return '<div class="card bncard" id="card_bonus"><div class="qhead"><span class="qno bn">★</span><span class="qs">' + esc(BONUS_PROMPT) + '</span><span class="qpts">[+3점]</span></div>'
      + '<div class="penwrap bigpen"><canvas id="cv_bonus" style="height:170px" role="img" aria-label="선택 보너스 답안 칸"></canvas></div></div>';
  }

  function rubricTableHtml() {
    var h = '<div class="rbtable"><div class="rbttl">✍️ 논술형 채점표 <small>(부모님용 · 65점)</small></div>'
      + '<div class="rblegend"><b>○</b> 충분 · <b>△</b> 보완 · <b>×</b> 0점 · <b>⭐</b> 실력 업그레이드는 100점 밖 가산 보너스</div>';
    ESSAYS.forEach(function (s) {
      h += '<div class="rbq" id="rbq_' + s.id + '"><div class="rbqh"><b>논술 ' + s.idx + ' · ' + s.no + '번</b><span class="qpts">' + s.pts + '점</span><span class="rbsum" id="rbsum_' + s.id + '">' + rbSumText(s) + '</span></div>';
      s.rubric.forEach(function (r, i) {
        var v = rubricVal(s.id, i);
        h += '<div class="rbrow' + (r.bonus ? ' bonus' : '') + '" data-rq="' + s.id + '" data-ri="' + i + '"><div class="rbe"><span class="rbi">' + (r.bonus ? '⭐' : (i + 1)) + '</span><span class="rbt">' + esc(r.plain) + '</span><span class="rbw">' + (r.bonus ? '가산' : (r.w + '점')) + '</span></div>'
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
  function rbSumText(s) {
    var n = 0; s.rubric.forEach(function (r, i) { if (!r.bonus && rubricVal(s.id, i)) n++; });
    return n ? (essayScore(s.id) + ' / ' + s.pts + '점') : ('채점 대기 / ' + s.pts + '점');
  }
  function rubricStateText(s, i) {
    var v = rubricVal(s.id, i), r = s.rubric[i];
    if (r.bonus) {
      if (v === 'o') return '○ 충분 · 가산';
      if (v === 't') return '△ 보완 · 가산';
      if (v === 'x') return '× 미포함';
      return '채점 전';
    }
    if (v === 'o') return '○ 충분 · ' + r.w + '점';
    if (v === 't') return '△ 보완 · ' + Math.round(r.w / 2) + '점';
    if (v === 'x') return '× 미포함 · 0점';
    return '채점 전';
  }
  function scoreInfoHtml() {
    var h = '<div class="sect"><span class="sectn">📊</span><b>배점과 통과 기준</b></div>';
    h += '<div class="card" id="scoreInfo">';
    h += '<div class="scorebar">'
      + '<div class="sbox"><span>객관식 (7문제)</span><b>35점</b></div>'
      + '<div class="sbox"><span>논술형 (2문제)</span><b>65점</b></div>'
      + '<div class="sbox tot"><span>합계 (+보너스 3점)</span><b>100점</b></div>'
      + '</div>';
    h += '<div class="scorebk">1층 흐름 잡기 5문제×5 = <b>25점</b> · 2층 시대 눈 비교 2문제×5 = <b>10점</b> · 3층 논술 <b>65점</b>(8번 35 · 9번 30)</div>';
    h += '<div class="passbadge pass"><span class="pbkick">통과 기준</span><span class="pbmain">100점 만점 · 80점 이상이면 통과</span>'
      + '<span class="pbnote">객관식 35 + 논술 65 = 100점. 선택 보너스 3점은 합계에 더해지고, 논술 점수는 부모님이 채점표로 매겨요.</span></div>';
    h += '<details class="hint rbd" data-h="rb"><summary>✍️ 논술 채점표 펼쳐 보기 (부모님용)</summary>' + rubricTableHtml() + '</details>';
    h += '</div>';
    return h;
  }
  function resultSectionHtml() {
    var obj = objectiveScore(), ess = essayTotalScore(), tot = obj + ess;
    var pass = tot >= 80;
    if (!lastAns() || mode() !== 'none') return ''; // 채점 결과가 오면 맨 위에 보여 준다 (retry-fb)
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
      + '<span class="pbnote" id="pbNote">' + (pass ? '논술 채점까지 끝났어요.' : '논술 점수는 부모님이 아래 채점표로 매기면 더해져요.') + '</span>'
      + '</div></div>';
    return h;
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
    var n = document.getElementById('pbNote'); if (n) n.textContent = pass ? '논술 채점까지 끝났어요.' : '논술 점수는 부모님이 아래 채점표로 매기면 더해져요.';
  }
  function expCardHtml() {
    return '<div class="card" id="expCard"><div class="ftitle">📤 제출하기</div>'
      + '<div class="expwrap" id="expArea"></div>'
      + '<button type="button" class="go gray resetsm" id="btnReset">처음부터 다시 하기</button>'
      + '<div class="fnote">답은 이 기기에 자동 저장되고, 바뀌면 6초 뒤 선생님 드라이브에 임시 저장돼요. 다 풀면 📤 제출하기를 눌러 주세요.</div></div>';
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
  function updateProgress() {
    var nObj = objAnswered(), nEss = essDoneCount();
    var t = document.getElementById('progTxt'); if (t) t.textContent = '푼 문제 ' + nObj + '/7 · 논술 ' + nEss + '/2';
    ESSAYS.forEach(function (s) {
      var ok = essayDone(s), b = document.getElementById('badge_' + s.id);
      if (b) { b.className = 'qm ' + (ok ? 'o' : 'none'); b.textContent = ok ? '✓ 다 씀' : (essayStarted(s) ? '쓰는 중' : '아직 안 씀'); }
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
    var r = qrec(id); if (!r || isLocked(qById(id))) return;
    r.ans = (r.ans || []).filter(function (x) { return x !== k; });
    save(); renderRight();
  }
  function orderClear(id) {
    var r = qrec(id); if (!r || isLocked(qById(id))) return;
    r.ans = [];
    save(); renderRight();
  }
  function resetAll() {
    if (!confirm(ST.first ? '쓴 글과 필기를 모두 지울까요? 고른 답은 그대로 남아요.' : '처음부터 다시 할까요? 지금까지 쓴 답과 필기가 모두 지워져요.')) return;
    var old = ST; ST = defaultState();
    if (old.first) { ST.first = old.first; ST.sent = old.sent; ST.q = old.q; ST.submitted = old.submitted; ST.sentTime = old.sentTime; }
    UNDO = {}; if (KEEP) KEEP.touch();
    save();
    setFontSize(ST.fs, true);
    renderRight();
    hideVocab();
  }

  // ===== 답안 PNG 합본 · 제출 (1차시 his-ajin-6-1.js 와 같은 방식) =====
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
  function pngFname() { return '사회_산업화_답안_' + ymd() + '.png'; }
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
  function asmPlain(s) {
    var st = partStat(s);
    if (!st.picked) return '(아직 고른 조각 없음)';
    var t = s.parts.map(function (r, i) { var v = partSel(s.id, i); return v === null ? '(안 고름)' : r.opts[v].t; });
    var who = t[0] + (partSel(s.id, 0) !== null ? s.jo : '');
    var last = t[t.length - 1] + (st.ok ? '.' : (st.picked < s.parts.length ? ' (아직 다 안 고름)' : ' (오답 조각 있음)'));
    return who + ' ' + t[1] + ' → ' + last;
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

    addText('아똥이 사회 6-1 · 1단원 (2) 산업화로 달라진 생활 모습 2차시 — 내 답안', 'bold 32px ' + F, '#1d2430', 44, 6);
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
      var st = partStat(s);
      addHead(s.no + '번 · ' + s.tag + '  [' + s.pts + '점] · 문장 조립기');
      addText('Q. ' + s.prompt, 'bold 21px ' + F, '#33405a', 30, 4);
      addText('채점표: ' + s.rubric.map(function (r, i) { return (r.bonus ? '⭐ ' : (i + 1) + ') ') + r.plain + (r.bonus ? '' : ' ' + r.w + '점'); }).join(' · '), '19px ' + F, '#5a6577', 27, 8);
      addText('① 고른 조각', 'bold 21px ' + F, '#1d2430', 30, 4);
      s.parts.forEach(function (r, i) {
        var v = partSel(s.id, i), okv = v !== null && r.opts[v].ok;
        var line = r.lab + '  ' + (v === null ? '(안 고름)' : '“' + r.opts[v].t + '”');
        if (first) line += okv ? '  →  ✓ 정답' : '  →  ✗ 오답' + (mode() === 'pass' ? ' · 정답: ' + ((r.opts.filter(function (o) { return o.ok; })[0] || {}).t || '') : '');
        addText(line, '21px ' + F, !first ? '#33405a' : (okv ? '#1e6b3a' : '#8a1c1c'), 29, 3);
        if (v !== null && !okv && r.opts[v].hint) addText('   주황 힌트: ' + r.opts[v].hint, '18px ' + F, '#b45309', 26, 3);
      });
      addText('② 자동 조립 문장: ' + asmPlain(s), 'bold 21px ' + F, st.ok ? '#14532d' : '#33405a', 30, 6);
      addText('⭐ 실력 업그레이드 · ' + s.up.q, 'bold 20px ' + F, '#5b3aa8', 28, 3);
      addText('문장 틀: ' + s.up.frame, '19px ' + F, '#5b3aa8', 27, 3);
      addText('💡 ' + s.up.hint, '18px ' + F, '#5b3aa8', 26, 8);
      addText('③ 내 말로 한 번만 옮겨 쓰기 + ⭐ 실력 업그레이드 (한 칸에 이어 쓰기)', 'bold 21px ' + F, '#33405a', 30, 4);
      addStrokeBox(s.write.pad, 340, 170);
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
    return ALLQ.filter(function (q) { return !hasAns(q, nowAns(q)); }).concat(ESSAYS.filter(function (s) { return !essayDone(s); })).map(function (q) { return q.no + '번'; });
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
    var note = '아똥이 사회 6-1 1단원 (2) 산업화로 달라진 생활 모습 2차시 제출 · 객관식 ' + objectiveScore(sent) + '/35 · 논술 채점 대기' + (again ? ' · 다시 제출' : '');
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


  // ===== 펜 필기 (1차시와 같은 방식: pointerType === "pen"만 잉크) =====
  var MODE = 'pen';
  var PEN_W = 2.8 / 260;
  var PEN_SIZES = { thin: 0.6, normal: 1, thick: 1.45 };
  var PEN_SIZE_LABEL = { thin: '가늘게', normal: '보통', thick: '굵게' };
  function penSizeMul() { return PEN_SIZES[ST.penSize] || 1; }
  function syncPenSizeUI() {
    document.querySelectorAll('.psize [data-psize]').forEach(function (b) {
      var on = b.getAttribute('data-psize') === ST.penSize;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }
  function setPenSize(v) {
    if (!PEN_SIZES[v]) return;
    ST.penSize = v; save(); syncPenSizeUI();
  }
  var RULE_STEP = 36;
  var ERASE_R = 14;
  var UNDO = {};
  var PADS = {};
  function inPenPad(t) { if (t && t.nodeType !== 1) t = t.parentNode; return !!(t && t.closest && t.closest('.penwrap')); }
  document.addEventListener('touchstart', function (e) { if (inPenPad(e.target)) e.preventDefault(); }, { passive: false });
  document.addEventListener('touchmove', function (e) { if (inPenPad(e.target)) e.preventDefault(); }, { passive: false });
  document.addEventListener('selectstart', function (e) { if (inPenPad(e.target)) e.preventDefault(); });
  function hasActivePen() { return Object.keys(PADS).some(function (id) { return PADS[id] && PADS[id].pid !== null; }); }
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
      for (var li = 1; ; li++) {
        var y = Math.round(RULE_STEP * li);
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
      if (e.pointerType !== 'pen') return; // 펜만 글씨 — 손가락·마우스는 그리지 않아요
      e.preventDefault();
      if (pad.pid !== null) finishPen();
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
      updateProgress();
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
  function onTool(act, id) {
    if (act === 'pen') { MODE = 'pen'; syncMode(); }
    else if (act === 'erase') { MODE = 'erase'; syncMode(); }
    else if (act === 'undo') {
      var st = UNDO[id]; if (!st || !st.length) return;
      ST.strokes[id] = st.pop().slice(); save();
      var pd = PADS[id]; if (pd) pd.redraw();
      updateProgress();
    } else if (act === 'clear') {
      if (!strokesOf(id).length) return;
      if (!confirm('이 칸을 전부 지울까요?')) return;
      var hh = UNDO[id] = UNDO[id] || []; hh.push(ST.strokes[id].slice()); if (hh.length > 60) hh.shift();
      ST.strokes[id] = []; save();
      var pd2 = PADS[id]; if (pd2) pd2.redraw();
      updateProgress();
    }
  }

  // ===== 문장 조립기 동작 =====
  function refreshParts(sid) {
    var s = essayById(sid); if (!s) return;
    document.querySelectorAll('.pick[data-part="' + sid + '"]').forEach(function (b) {
      var ri = parseInt(b.getAttribute('data-row'), 10), oi = parseInt(b.getAttribute('data-i'), 10);
      var on = partSel(sid, ri) === oi;
      b.className = 'pick' + (on ? (s.parts[ri].opts[oi].ok ? ' on' : ' miss') : '');
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    s.parts.forEach(function (r, ri) {
      var hi = hintInfo(s, ri), pb = document.getElementById('phint_' + sid + '_' + ri);
      if (pb) { pb.className = 'phint' + hi.cls; pb.hidden = !hi.show; pb.textContent = hi.show ? hi.text : ''; }
    });
    var st = partStat(s), box = document.getElementById('asm_' + sid);
    if (box) { box.className = 'asmbox' + (st.ok ? ' ok' : ''); box.innerHTML = asmSentenceHtml(s); }
    var ah = asmHintInfo(s), ahe = document.getElementById('asmhint_' + sid);
    if (ahe) { ahe.className = 'ashint' + ah.cls; ahe.textContent = ah.text; }
  }
  function pickPart(sid, row, i) {
    var s = essayById(sid); if (!s) return;
    if (passed()) return; // 통과한 뒤에는 고른 조각을 바꾸지 않는다 (1차시처럼)
    var arr = ST.parts[sid] || (ST.parts[sid] = s.parts.map(function () { return null; }));
    arr[row] = (arr[row] === i) ? null : i;
    save(); refreshParts(sid); updateProgress();
  }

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
    for (var sid3 in ST.parts) { var pa = ST.parts[sid3] || []; for (var j3 = 0; j3 < pa.length; j3++) if (typeof pa[j3] === 'number') return true; }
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
    var note = '아똥이 사회 6-1 1단원 (2) 산업화로 달라진 생활 모습 2차시 · 자동 임시 저장 · 객관식 푼 문제 ' + objAnswered() + '/7';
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

  // ===== 스타일: 미리보기 시안 CSS 그대로 + 서버 손글씨 보기 카드 =====
  var CSS = "*{box-sizing:border-box}\nhtml,body{height:100%}\nbody{margin:0;font-family:-apple-system,\"Apple SD Gothic Neo\",\"Noto Sans KR\",sans-serif;background:#eef1f6;color:#1d2430;-webkit-text-size-adjust:100%}\n#hisapp{height:100%}\n.kx{display:flex;flex-direction:column;height:100vh;height:100dvh}\n.bar{display:flex;align-items:center;gap:8px;padding:calc(8px + env(safe-area-inset-top)) 12px 8px;background:#fff;border-bottom:1px solid #dde3ec;flex-wrap:wrap}\n.bar h1{font-size:19px;margin:0 4px 0 0;white-space:nowrap}\n.home{font-size:14px;color:#1f6b55;text-decoration:none;font-weight:700;white-space:nowrap}\n.tag{font-size:13px;font-weight:800;padding:3px 9px;border-radius:12px;background:#e3f4ec;color:#1f6b55;white-space:nowrap}\n.tag.big{font-size:13.5px;display:inline-block;white-space:normal;line-height:1.4}\n.hbadge{margin-left:auto;background:#e8f7ed;color:#145c2e;font-size:12.5px;font-weight:900;padding:5px 10px;border-radius:10px;line-height:1.3;border:1.5px solid #9ad4ae}\n.main{flex:1;display:flex;min-height:0}\n.left{flex:0 0 48%;display:flex;flex-direction:column;min-width:0;border-right:2px solid #d6dce6;background:#f4f6fa}\n.ltool{display:flex;align-items:center;gap:6px;padding:6px 10px;background:#fff;border-bottom:1px solid #dde3ec;flex-wrap:wrap}\n.ltool span{font-size:13px;color:#5a6577}\n.ltool .fsbt{font:inherit;font-size:15px;font-weight:800;min-width:46px;padding:5px 10px;border-radius:12px;border:2px solid #d2d9e5;background:#fff;color:#1d2430}\n.ltool .fsval{font-size:14px;font-weight:800;color:#1f6b55;min-width:46px;text-align:center}\n.ltool .srcmini{margin-left:auto;font-size:12px;color:#7a8499;line-height:1.3;max-width:55%;text-align:right}\n.lscroll{--pfs:18px;flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:14px 16px 70px;min-height:0}\n.phead{margin-bottom:10px}\n.pttl{font-size:20px;font-weight:900;margin-top:8px;color:#14503e}\n.pq{font-size:15px;color:#33405a;margin-top:4px;line-height:1.5;word-break:keep-all}\n.pq b{color:#b45309}\n.pguide{background:#fff;border:1.5px dashed #b9cfc4;border-radius:12px;padding:9px 11px;font-size:13.5px;line-height:1.55;color:#33405a;margin-bottom:10px;word-break:keep-all}\n.pguide b{color:#1f6b55}\n.vbook{margin:0 0 10px;background:#fff;border:1.5px solid #c9d6e8;border-radius:14px;padding:0 12px;box-shadow:0 2px 8px rgba(20,30,60,.05)}\n.vbook summary{cursor:pointer;list-style:none;padding:11px 2px;font-size:15px;font-weight:900;color:#1f4f9e;user-select:none;-webkit-user-select:none}\n.vbook summary::-webkit-details-marker{display:none}\n.vbook summary small{font-size:12px;font-weight:700;color:#5a6577;margin-left:6px}\n.vbook summary::after{content:\" ▾\";color:#7a8499}\n.vbook[open] summary::after{content:\" ▴\"}\n.vlist{padding:2px 0 8px;border-top:1px dashed #d8e0ee;max-height:280px;overflow-y:auto}\n.vrow{display:flex;gap:7px;align-items:baseline;padding:5px 0;border-bottom:1px dashed #e7ecf3}\n.vrow:last-child{border-bottom:0}\n.vdef{flex:1 1 140px;min-width:0;font-size:12.5px;line-height:1.45;color:#5a6577;word-break:keep-all}\n.vw{display:inline;font:inherit;color:#1d3f8f;background:#f1f6ff;border:0;border-bottom:2px dotted #5b7fd0;border-radius:4px;padding:0 2px;line-height:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent;vertical-align:baseline}\n.vw.vwl{flex:0 0 auto;font-size:13.5px;font-weight:900;white-space:nowrap;background:#eef4ff}\n.vw.on{background:#ffe9a8;border-bottom-color:#b45309;color:#5c3a00}\n.vpop{position:fixed;z-index:120;display:none;max-width:min(320px,calc(100vw - 16px));background:#1d2430;color:#fff;border-radius:14px;padding:12px 14px 13px;box-shadow:0 8px 24px rgba(0,0,0,.28);font-size:14px;line-height:1.5;word-break:keep-all}\n.vpop.open{display:block}\n.vpop .vx{position:absolute;top:6px;right:8px;width:26px;height:26px;border:0;border-radius:50%;background:rgba(255,255,255,.16);color:#fff;font-size:16px;font-weight:900;line-height:1;padding:0}\n.vpop .vterm{font-size:16px;font-weight:900;color:#ffd98a;padding-right:28px;margin-bottom:4px}\n.vpop .vmean{font-size:14px;font-weight:700;color:#fff}\n.vpop .vex{margin-top:8px;padding:7px 9px;border-radius:9px;background:rgba(255,255,255,.1);font-size:13px;color:#dbe5f5}\n.vpop .vex b{color:#ffd98a;margin-right:3px}\n.pbox{background:#fff;border:1.5px solid #cfd6e3;border-radius:16px;padding:4px 18px 16px;box-shadow:0 2px 8px rgba(20,30,60,.06)}\n.pbox2{margin-top:12px}\n.scene{padding:10px 0 4px;border-bottom:1px dashed #e3e8f0}\n.scene:last-child{border-bottom:0}\n.sclab{display:inline-block;font-size:13px;font-weight:900;color:#1f6b55;background:#e3f4ec;border-radius:8px;padding:2px 9px;margin-bottom:4px}\n.scttl{font-size:calc(var(--pfs) * 1.06);font-weight:900;color:#14503e;margin:2px 0 6px;line-height:1.4;word-break:keep-all}\n.scene p{font-size:var(--pfs);line-height:1.9;margin:0 0 .55em;word-break:keep-all;letter-spacing:.005em;color:#1d2430}\n.scene p:last-child{margin-bottom:0}\n.tlbox{margin-top:12px;background:#fffdf4;border:1.5px solid #ecd28a;border-radius:16px;padding:11px 13px;box-shadow:0 2px 8px rgba(20,30,60,.05)}\n.tlh{font-size:14.5px;font-weight:900;color:#7a4b00;margin-bottom:7px}\n.tlrow{display:flex;gap:9px;align-items:flex-start;padding:6px 0;border-top:1px dashed #ecd9a8}\n.tlrow:first-of-type{border-top:0}\n.tly{flex:0 0 auto;font-size:12.5px;font-weight:900;color:#fff;background:#b45309;border-radius:8px;padding:2px 7px;white-space:nowrap;margin-top:1px}\n.tlc{flex:1;min-width:0;line-height:1.45}\n.tlc b{display:block;font-size:14.5px;color:#5c3a00}\n.tlc span{font-size:13.5px;color:#4a5568;word-break:keep-all}\n.lfoot{margin:14px 2px 0;font-size:12.5px;color:#7a8499;line-height:1.5}\n.right{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:12px 14px 48px;min-width:0}\n.rprog{position:sticky;top:0;z-index:6;margin:-12px -14px 10px;padding:10px 14px 9px;background:#eef1f6;border-bottom:1px solid #dde3ec}\n.rprogtop{display:flex;justify-content:space-between;gap:6px;flex-wrap:wrap;font-size:14.5px;font-weight:800;margin-bottom:5px}\n.rprogtop span:last-child{color:#1f6b55}\n.pbar{height:10px;border-radius:6px;background:#dde3ec;overflow:hidden}\n.pbar i{display:block;height:100%;background:#2e9d6b;border-radius:6px;transition:width .2s}\n.autoline{margin-top:2px;text-align:right;line-height:1.2}\n.autostat{font-size:11.5px;font-weight:700;color:#5a6577}\n.autostat.ok{color:#1b6e2a}\n.autostat.err{color:#b42318}\n.sect{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap;margin:14px 2px 8px}\n.sect .sectn{font-size:12.5px;font-weight:900;color:#fff;background:#14503e;padding:2px 8px;border-radius:10px;letter-spacing:.02em}\n.sect b{font-size:17px}\n.sect small{font-size:12.5px;color:#5a6577}\n.card{background:#fff;border-radius:16px;padding:14px 14px 16px;box-shadow:0 2px 8px rgba(20,30,60,.07);border:3px solid transparent;margin-bottom:12px}\n.qhead{display:flex;align-items:center;gap:7px;flex-wrap:wrap;margin-bottom:8px}\n.qno{display:inline-flex;align-items:center;justify-content:center;min-width:30px;height:30px;border-radius:50%;background:#1d2430;color:#fff;font-size:16px;font-weight:900;padding:0 6px}\n.qno.sub{background:#1f6b55}\n.qno.bn{background:#9a6700}\n.qtag{font-size:12.5px;font-weight:800;padding:3px 9px;border-radius:12px;background:#e3f4ec;color:#1f6b55}\n.qtag.lit{background:#fdeef3;color:#b0305a}\n.qtag.bn{background:#fff3d6;color:#7a4b00}\n.qpts{font-size:12.5px;font-weight:900;padding:3px 8px;border-radius:12px;background:#fff3d6;color:#7a4b00;white-space:nowrap}\n.qms{margin-left:auto;display:inline-flex;gap:5px;align-items:center;flex-wrap:wrap}\n.qm{margin-left:auto;font-size:12.5px;font-weight:800;padding:3px 9px;border-radius:12px;white-space:nowrap}\n.qms .qm{margin-left:0}\n.qm.o{background:#e8f7ed;color:#1e6b3a}\n.qm.x{background:#fdecec;color:#9c1f1f}\n.qm.none{background:#f1f3f7;color:#6a7488}\n.qm.sc{background:#eef1f6;color:#5a6577}\n.qm.sc.on{background:#e8f0ff;color:#2d5bb8}\n.qstem{font-size:16.5px;font-weight:800;line-height:1.55;margin-bottom:10px;word-break:keep-all}\n.qstem.sp{font-size:15.5px;font-weight:700;line-height:1.65;color:#243044;background:#f6f8fc;border-radius:12px;padding:10px 12px;margin-bottom:10px}\n.opts{display:flex;flex-direction:column;gap:7px}\n.opt{display:flex;align-items:flex-start;gap:8px;width:100%;text-align:left;font:inherit;font-size:15.5px;line-height:1.55;padding:10px 11px;border-radius:12px;border:2px solid #d2d9e5;background:#fff;color:#1d2430;word-break:keep-all}\n.opt .oc{font-size:17px;font-weight:900;line-height:1.35;flex:0 0 auto}\n.opt .ot{flex:1;min-width:0}\n.opt.sel{border-color:#2d5bb8;background:#e9f0fd}\n.opt.ans{border-color:#2e9d53;background:#e8f7ed}\n.opt.bad{border-color:#d32f2f;background:#fdecec}\n.opt:disabled{opacity:1}\n.obadge{flex:0 0 auto;font-size:11.5px;font-weight:900;padding:2px 7px;border-radius:10px;margin-top:2px;white-space:nowrap}\n.okb{background:#2e9d53;color:#fff}\n.nob{background:#d32f2f;color:#fff}\n.fillrow{display:flex;gap:8px;align-items:stretch}\ninput.ans{flex:1;min-width:0;font:inherit;font-size:17px;font-weight:700;padding:10px 12px;border:2px solid #d2d9e5;border-radius:12px;background:#fff;color:#1d2430}\ninput.ans:focus{outline:none;border-color:#1f6b55}\n.fillbank{margin-top:7px;font-size:13.5px;font-weight:700;color:#5a6577}\n.fillbank b{color:#1f6b55;background:#e6f6ee;border-radius:7px;padding:1px 7px;margin:0 2px;font-weight:900}\n.chk{font:inherit;font-size:15px;font-weight:900;padding:10px 16px;border-radius:12px;border:2px solid #1f6b55;background:#1f6b55;color:#fff;white-space:nowrap}\n.chk:disabled{opacity:.4;background:#cbd5e1;border-color:#cbd5e1;cursor:default}\n.chkrow{display:flex;align-items:center;gap:9px;flex-wrap:wrap;margin-top:10px}\n.chkhint{font-size:12.5px;font-weight:700;color:#5a6577}\n.orderpool{display:flex;flex-direction:column;gap:6px}\n.orderans{margin-top:9px;border:1.5px dashed #b9cfc4;border-radius:12px;padding:8px 9px 9px;background:#f7fcf9}\n.oah{display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:5px;font-size:12.5px;font-weight:900;color:#1f6b55}\n.oab{font:inherit;font-size:12px;font-weight:800;padding:3px 9px;border-radius:9px;border:1.5px solid #d2d9e5;background:#fff;color:#5a6577}\n.oalist{display:flex;flex-direction:column;gap:6px}\n.oaempty{font-size:13px;color:#7a8499;padding:4px 2px;line-height:1.45}\n.ocard{display:flex;align-items:flex-start;gap:8px;width:100%;text-align:left;font:inherit;font-size:15px;line-height:1.5;padding:9px 11px;border-radius:11px;border:2px solid #cfd6e3;background:#fff;color:#1d2430;word-break:keep-all}\n.ocard.placed{border-color:#2d5bb8;background:#e9f0fd;font-weight:700}\n.ocard:disabled{opacity:1}\n.onum{flex:0 0 auto;display:inline-flex;align-items:center;justify-content:center;min-width:22px;height:22px;border-radius:50%;background:#1f6b55;color:#fff;font-size:12px;font-weight:900;margin-top:1px}\n.fb{margin-top:10px;padding:10px 12px;border-radius:12px;font-size:14.5px;line-height:1.6;word-break:keep-all}\n.fb b{display:block;margin-bottom:3px;font-size:15px}\n.fb.right{background:#e8f7ed;color:#1e5b35;border:1.5px solid #bfe3cc}\n.fb.wrong{background:#fdecec;color:#8a1c1c;border:1.5px solid #f3c4c4}\n.fb.note{background:#fff7e6;color:#7a4b00;border:1.5px solid #ecd28a}\n.retryrow{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:8px}\n.rbtn{font:inherit;font-size:14px;font-weight:900;padding:9px 12px;border-radius:12px;border:2px solid #1f6b55;background:#fff;color:#1f6b55;line-height:1.25}\n.rnote{font-size:12px;color:#5a6577;line-height:1.4}\n.rubble{margin:8px 0 8px;background:#f6f8fc;border:1.5px solid #dbe3f0;border-radius:12px;padding:9px 11px}\n.rbh{font-size:13px;font-weight:900;color:#1f6b55;margin-bottom:5px;display:flex;justify-content:space-between;gap:6px;flex-wrap:wrap}\n.rbh small{font-weight:800;color:#5a6577;font-size:12px}\n.rblist{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:4px}\n.rblist li{display:block;font-size:14px;line-height:1.5;font-weight:700;color:#243044;word-break:keep-all;padding:2px 0}\n.rbrow1{display:flex;gap:7px;align-items:flex-start}\n.rbi{flex:0 0 auto;display:inline-flex;align-items:center;justify-content:center;min-width:22px;height:22px;border-radius:50%;background:#e3f4ec;color:#1f6b55;font-size:12px;font-weight:900}\n.rbt{flex:1;min-width:0}\n.rbw{flex:0 0 auto;font-size:12px;font-weight:900;background:#fff3d6;color:#7a4b00;border-radius:8px;padding:1px 6px;white-space:nowrap;margin-top:1px}\n.rbex{display:block;margin:5px 0 2px 29px;border-radius:9px;background:#eaf3ff;border-left:3px solid #6f9ee6;font-size:13px;line-height:1.55;font-weight:600;color:#2c3a52;word-break:keep-all}\n.rbex summary{cursor:pointer;list-style:none;padding:6px 9px;font-weight:900;color:#1f4f9e;user-select:none;-webkit-user-select:none}\n.rbex summary::-webkit-details-marker{display:none}\n.rbex summary .exlbl{font-weight:700;color:#5a7bb5;font-size:12px}\n.rbex summary::after{content:\" ▾\";color:#7a8499}\n.rbex[open] summary::after{content:\" ▴\"}\n.rbex .rbexb{padding:6px 10px 8px;border-top:1px dashed #c9d8f2}\n.rbnote{margin-top:6px;font-size:12px;line-height:1.45;font-weight:700;color:#5a6577;word-break:keep-all}\n.penwrap{position:relative;border:2px solid #cfd6e3;border-radius:12px;background:#fff;overflow:hidden;margin-top:6px;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}\n.penwrap canvas{display:block;width:100%;height:280px;background:#fff;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}\n.penwrap.subjpen canvas{height:420px}\n.penwrap.bonuspen canvas{height:200px}\n.pentools{display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-top:6px}\n.pentools button{font:inherit;font-size:14px;font-weight:700;padding:7px 12px;border-radius:12px;border:2px solid #d2d9e5;background:#fff;color:#1d2430}\n.pentools button.on{border-color:#1d2430;background:#1d2430;color:#fff}\n.pstat{margin-left:auto;font-size:12.5px;font-weight:800;color:#1f6b55;white-space:nowrap}\n.pentools .psize{display:inline-flex;align-items:center;gap:3px;padding:2px 3px;border:1.5px solid #d2d9e5;border-radius:999px;background:#f7f9fc;flex:0 0 auto;max-width:100%}\n.pentools .psize .psb{display:inline-flex;align-items:center;gap:4px;min-height:0;padding:5px 8px;border:0;border-radius:999px;background:transparent;font-size:12px;font-weight:800;line-height:1;color:#4a5568;white-space:nowrap}\n.pentools .psize .psb.on{background:#1d2430;color:#fff}\n.pentools .psize .psdot{display:inline-block;flex:0 0 auto;border-radius:50%;background:currentColor}\n.pentools .psize .psb[data-psize=\"thin\"] .psdot{width:3px;height:3px}\n.pentools .psize .psb[data-psize=\"normal\"] .psdot{width:5px;height:5px}\n.pentools .psize .psb[data-psize=\"thick\"] .psdot{width:8px;height:8px}\n.penhint{font-size:12.5px;color:#7a8499;margin-top:5px;line-height:1.4}\n.selfchk{margin-top:9px;border-top:1.5px dashed #d8dfeb;padding-top:8px}\n.sc-h{display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:5px}\n.sc-h b{font-size:13.5px;color:#33405a}\n.sc-h span{font-size:12.5px;font-weight:900;color:#1f6b55;background:#e3f4ec;border-radius:10px;padding:2px 8px}\n.sck{display:flex;align-items:flex-start;gap:8px;width:100%;text-align:left;font:inherit;font-size:13.5px;line-height:1.45;color:#33405a;background:#fff;border:2px solid #d2d9e5;border-radius:11px;padding:8px 10px;margin-top:5px;word-break:keep-all}\n.sck .box{flex:0 0 auto;font-size:17px;line-height:1.2;font-weight:900;color:#7a8499}\n.sck .sct{flex:1;min-width:0}\n.sck .sct b{font-weight:900;color:#1d2430}\n.sck .sct em{font-style:normal;font-weight:900;color:#7a4b00;font-size:12px;white-space:nowrap}\n.sck.on{border-color:#2e9d53;background:#e8f7ed}\n.sck.on .box{color:#1e8a45}\n.sck.on .sct b{color:#1e5b35}\n.bncard{border:2px dashed #e0c26a;background:#fffdf4}\n.bnnote{display:inline-block;font-size:12.5px;font-weight:900;color:#7a4b00;background:#fff3d6;border:1.5px solid #f0d48a;border-radius:10px;padding:4px 9px;margin-bottom:8px}\n.scorebar{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-bottom:8px}\n.sbox{min-width:0;background:#fff;border:2px solid #dde3ec;border-radius:12px;padding:8px 10px;display:flex;flex-direction:column;gap:2px}\n.sbox span{font-size:12px;font-weight:800;color:#5a6577}\n.sbox b{font-size:18px;font-weight:900;color:#1f6b55;white-space:nowrap}\n.sbox.tot{border-color:#c7d2e4;background:#eef3fc}\n.sbox.tot b{color:#b0305a}\n.passbadge{margin:8px 0 4px;padding:11px 12px;border-radius:14px;border:2px solid #cfd6e3;background:#fff;display:flex;flex-direction:column;gap:4px}\n.passbadge .pbkick{font-size:12px;font-weight:800;color:#5a6577}\n.passbadge .pbmain{font-size:18px;font-weight:900;line-height:1.35;word-break:keep-all}\n.passbadge .pbnote{font-size:13px;font-weight:700;color:#33405a;line-height:1.5;word-break:keep-all}\n.passbadge.progress{background:#f6f8fc;border-color:#cfd8e6}\n.passbadge.progress .pbmain{color:#33405a}\n.passbadge.pass{background:#e8f7ed;border-color:#2e9d53}\n.passbadge.pass .pbmain{color:#145c2e}\n.rbtable{margin-top:12px;padding:10px 11px 8px;border-radius:14px;background:#f1f4fa;border:2px solid #d3dcea}\n.rbttl{font-size:16px;font-weight:900;margin-bottom:3px}\n.rbttl small{font-size:12px;font-weight:800;color:#5a6577}\n.rblegend{font-size:12px;color:#5a6577;margin-bottom:6px;line-height:1.5}\n.rblegend b{color:#243044}\n.rbq{background:#fff;border:1.5px solid #dde3ec;border-radius:12px;padding:9px 10px;margin-top:8px}\n.rbqh{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:5px}\n.rbqh b{font-size:14px}\n.rbsum{margin-left:auto;font-size:13px;font-weight:900;color:#1f6b55;background:#e3f4ec;border-radius:9px;padding:2px 7px;white-space:nowrap}\n.rbrow{border-top:1px dashed #e0e6f0;padding:7px 0 5px}\n.rbrow:first-of-type{border-top:0}\n.rbe{display:flex;align-items:flex-start;gap:6px;font-size:13.5px;font-weight:700;line-height:1.45;color:#243044;word-break:keep-all}\n.rbe .rbw{margin-top:2px}\n.rbctl{display:flex;align-items:center;gap:5px;margin-top:5px;flex-wrap:wrap}\n.rbchips{display:inline-flex;gap:4px}\n.rbchips button{font:inherit;font-size:13px;font-weight:900;min-width:34px;padding:5px 8px;border-radius:9px;border:2px solid #d2d9e5;background:#fff;color:#5a6577;white-space:nowrap;line-height:1.2}\n.rbchips button.on[data-v=\"o\"]{border-color:#1e8a45;background:#e8f7ed;color:#1e5b35}\n.rbchips button.on[data-v=\"t\"]{border-color:#c27a00;background:#fff3d6;color:#7a4b00}\n.rbchips button.on[data-v=\"x\"]{border-color:#d32f2f;background:#fdecec;color:#8a1c1c}\n.rstate{margin-left:auto;font-size:12px;font-weight:900;color:#7a8499;white-space:nowrap}\n.ftitle{font-size:18px;font-weight:900;margin-bottom:4px}\n.fdesc{font-size:13.5px;color:#5a6577;line-height:1.5;margin-bottom:6px;word-break:keep-all}\nbutton.go{width:100%;border:0;border-radius:14px;background:#1d2430;color:#fff;font-size:18px;font-weight:800;padding:13px;margin-top:10px;font-family:inherit}\nbutton.go.gray{background:#e4e8ef;color:#1d2430}\n.resetsm{margin-top:12px;font-size:15px;padding:10px;background:#f1f3f7;color:#5a6577;border:1.5px solid #d9dfea}\n.expwrap{margin-top:6px}\n.expbar{display:flex;align-items:stretch;gap:10px;flex-wrap:wrap}\n.expbar .go{margin-top:0}\n.expbar .go.subbtn{flex:1 1 240px;width:auto;padding:12px 16px;font-size:16px;border-radius:14px;background:#1e8a45;color:#fff;font-weight:900;border:2px solid #1e8a45;font-family:inherit}\n.expbar .go.subbtn:disabled{opacity:.65}\na.go.dlbtn,button.go.dlbtn{display:block;text-decoration:none;text-align:center;flex:1 1 200px;width:auto;padding:12px 16px;font-size:15px;margin-top:0;border-radius:14px;background:#fff;color:#1f6b55;font-weight:800;border:2px solid #1f6b55;font-family:inherit;cursor:pointer}\n.substat{margin-top:8px;font-size:13.5px;font-weight:800;line-height:1.45;color:#5a6577;word-break:keep-all}\n.substat.busy{color:#8a5a00}\n.substat.ok{color:#145c2e}\n.substat.err{color:#9c1f1f}\n.expimg{display:block;width:100%;height:auto;border-radius:12px;border:2px solid #cfd6e3;background:#fff;margin-top:10px}\n.fnote{margin-top:12px;font-size:12.5px;color:#7a8499;line-height:1.5;border-top:1px dashed #d2d9e5;padding-top:8px}\n.card,.rbq,.passbadge{scroll-margin-top:74px}\n.msw{display:none}\n@media (max-width:819px){\n  html,body{overflow-x:hidden}\n  .bar{padding:calc(6px + env(safe-area-inset-top)) 10px 6px;gap:6px}\n  .bar h1{font-size:16.5px;white-space:normal;margin:0;line-height:1.3}\n  .home{font-size:13px;padding:4px 2px;flex:0 0 auto}\n  .tag{font-size:11.5px;padding:2px 8px;white-space:normal;line-height:1.35}\n  .tag.big{font-size:12px}\n  .hbadge{margin-left:0;padding:3px 8px;font-size:11px;line-height:1.25}\n  .main{flex-direction:column;min-height:0}\n  .left{flex:1 1 auto;min-height:0;border-right:0;border-bottom:0}\n  .right{flex:1 1 auto;min-height:0;padding:10px 10px 48px}\n  .kx.mview-pass .right{display:none}\n  .kx.mview-quiz .left{display:none}\n  .msw{display:flex;gap:8px;padding:8px 10px;background:#fff;border-bottom:1px solid #dde3ec;flex:0 0 auto}\n  .mswb{flex:1 1 0;min-width:0;min-height:44px;display:inline-flex;align-items:center;justify-content:center;gap:6px;font:inherit;font-size:15.5px;font-weight:800;border-radius:12px;border:2px solid #d2d9e5;background:#f6f8fc;color:#33405a;padding:8px 10px;line-height:1.2}\n  .mswb.on{background:#1f6b55;border-color:#1f6b55;color:#fff;box-shadow:0 2px 6px rgba(31,107,85,.28)}\n  .ltool{padding:6px 10px}\n  .ltool .srcmini{display:none}\n  .ltool .fsbt{min-height:40px;min-width:50px}\n  .lscroll{padding:12px 10px 64px}\n  .pbox{padding:4px 12px 14px;border-radius:14px}\n  .pttl{font-size:18px}\n  .scene p{line-height:1.85}\n  .vbook summary{padding:13px 2px}\n  .rprog{margin:-10px -10px 10px;padding:10px 12px 9px}\n  .card{padding:12px 12px 14px;border-radius:14px}\n  .opt{min-height:44px;padding:12px 12px;font-size:16px}\n  .ocard{min-height:44px;padding:11px 12px;font-size:15.5px}\n  .sck{min-height:44px;padding:10px 12px;font-size:14px}\n  .rbchips button{min-width:42px;min-height:40px;padding:7px 10px;font-size:14.5px}\n  .pentools button{min-height:42px;padding:9px 14px;font-size:14.5px}\n  .penwrap.subjpen canvas{height:360px}\n  .penwrap.bonuspen canvas{height:180px}\n  .rbex{margin-left:0;font-size:13.5px;padding:0}\n  button.go{padding:14px;font-size:17px}\n  .sbox b{font-size:16.5px}\n  .passbadge .pbmain{font-size:16px}\n}\n@media (min-width:820px){\n  .bar{padding:4px 12px 4px;gap:6px}\n  .bar h1{font-size:16px}\n  .home{font-size:12.5px}\n  .tag{font-size:11.5px;padding:2px 7px}\n  .hbadge{font-size:11px;padding:2px 7px;line-height:1.2}\n  .ltool{padding:4px 10px}\n  .lscroll{padding:12px 14px 60px}\n  .right{padding:10px 12px 28px}\n  .rprog{margin:-10px -12px 8px;padding:7px 12px 7px}\n  .rprogtop{font-size:13px;margin-bottom:4px}\n  .pbar{height:7px}\n  .sect{margin:10px 2px 6px;gap:6px}\n  .sect .sectn{font-size:11.5px;padding:1px 7px}\n  .sect b{font-size:15.5px}\n  .sect small{font-size:11.5px}\n  .card{padding:12px 13px 14px;border-radius:14px;margin-bottom:10px}\n  .qhead{margin-bottom:6px;gap:6px}\n  .qno{min-width:26px;height:26px;font-size:14.5px}\n  .qtag,.qpts,.qm{font-size:11.5px;padding:2px 7px}\n  .qstem{font-size:15.5px;line-height:1.5;margin-bottom:8px}\n  .qstem.sp{font-size:14.5px;line-height:1.6;padding:9px 11px;margin-bottom:8px}\n  .opts{gap:6px}\n  .opt{padding:8px 10px;font-size:15px;line-height:1.5}\n  .opt .oc{font-size:16px}\n  .ocard{font-size:14.5px;padding:8px 10px}\n  .chk{font-size:14px;padding:8px 14px}\n  .fb{font-size:14px;padding:9px 11px}\n  .rubble{padding:8px 10px;margin:6px 0}\n  .rblist li{font-size:13.5px}\n  .rbex{font-size:12.5px}\n  .pentools{margin-top:5px;gap:5px}\n  .pentools button{font-size:12.5px;padding:5px 9px;border-radius:9px}\n  .pentools .psize .psb{font-size:11px;padding:4px 7px}\n  .penwrap.subjpen canvas{height:420px}\n  .penhint{font-size:11.5px}\n  .sck{font-size:13px;padding:6px 9px;margin-top:4px}\n  .scorebar{grid-template-columns:repeat(3,minmax(0,1fr))}\n  .sbox b{font-size:17px}\n}\n@media (min-width:820px) and (max-width:949px){.pentools{flex-wrap:wrap}}\n.kx .lscroll{padding:8px 12px 20px}.kx .pbox{padding:2px 14px 6px}.kx .pbox2{margin-top:6px}.kx .scene{padding:6px 0 3px}.kx .scene p{line-height:1.62;margin-bottom:.3em}.kx .scttl{display:inline;margin:0}.kx .sclab{margin:0 6px 2px 0}.kx .scttl + p{margin-top:3px}\n.kx .pguide{padding:4px 10px;margin-bottom:6px}.kx .tlbox{margin-top:6px;padding:6px 11px}.kx .tlh{margin-bottom:2px}.kx .tlrow{padding:3px 0}.kx .tlc b{display:inline;margin-right:6px}.kx .vbook{margin:6px 0 0}.kx .vbook summary{padding:7px 2px}.kx .lfoot{margin-top:6px;font-size:11.5px}\n.kx .right{padding:6px 10px 16px}.kx .rprog{margin:-6px -10px 4px;padding:5px 10px 4px}.kx .rprogtop{font-size:13.5px;margin-bottom:2px}.kx .pbar{height:5px}\n.rtoolrow{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:4px}.kx .rtoolrow .pentools{margin:0;flex-wrap:nowrap}.kx .rtoolrow .pentools button{font-size:13px;padding:6px 10px}.kx .rtoolrow .psize .psb{font-size:12px;padding:6px 8px}\n.kx .sect{margin:6px 2px 4px}.kx .sect b{font-size:15px}.kx .card{padding:7px 10px 8px;margin-bottom:6px;border-width:1.5px;border-radius:12px}\n.kx .qhead{margin-bottom:5px;gap:6px;flex-wrap:nowrap}.kx .qno{min-width:25px;height:25px;font-size:14px;flex:0 0 auto}.qs{flex:1;min-width:0;font-size:16px;font-weight:800;line-height:1.35;word-break:keep-all}.kx .qpts,.kx .qm{font-size:11.5px;padding:2px 6px;margin-left:0}\n.kx .chk{font-size:14px;padding:7px 14px;border-radius:10px}.kx .opts{gap:5px}.kx .opts.two{display:grid;grid-template-columns:1fr 1fr}.kx .opt{padding:8px 9px;font-size:15px;line-height:1.35;min-height:40px;align-items:center}.kx .opt .oc{font-size:16px;line-height:1}.kx .obadge{margin:0}\n.kx .fillrow input.ans{padding:7px 11px}.kx .fillbank{margin-top:4px}.kx .orderpool,.kx .oalist{gap:4px}.kx .ocard{padding:7px 10px;min-height:38px;line-height:1.35}.kx .orderans{margin-top:5px;padding:4px 8px 6px}.kx .oah{margin-bottom:3px}.kx .orderpool:empty{display:none}\n.kx .fb{margin-top:5px;padding:6px 10px;font-size:14px;line-height:1.45}.kx .fb b{margin-bottom:1px;font-size:14.5px}.kx .retryrow{margin-top:5px}.kx .rbtn{padding:7px 11px}\n.step{font-size:15px;font-weight:800;line-height:1.35;color:#1f6b55;margin:9px 2px 4px;word-break:keep-all}.hint{margin:4px 0 0;font-size:14px;line-height:1.45;color:#5c3a00}.hint summary{display:inline-block;cursor:pointer;list-style:none;font-weight:800;font-size:13px;background:#fff3d6;border-radius:9px;padding:5px 10px}.hint summary::-webkit-details-marker{display:none}.hint>div{background:#fffaf0;border-radius:9px;padding:5px 10px;margin-top:3px;word-break:keep-all}\n.say{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:15px;font-weight:800;color:#243044;margin:4px 2px 2px;word-break:keep-all}.ptool{display:inline-flex;gap:4px;flex:0 0 auto}.ptool button{font:inherit;font-size:12.5px;font-weight:800;min-width:34px;min-height:32px;padding:3px 8px;border:1.5px solid #d2d9e5;border-radius:9px;background:#fff;color:#33405a}\n.kx .penwrap{margin-top:0;border-width:1.5px;border-radius:9px}.post{position:absolute;right:8px;bottom:4px;font-size:14px;font-weight:800;color:#5a6577;pointer-events:none}\n.kx .sbox{padding:5px 9px}.kx .scorebar{margin-bottom:5px}.kx .passbadge{padding:6px 10px;gap:1px;margin:4px 0}.kx .passbadge .pbkick{display:none}.kx .rbtable{margin-top:5px;padding:7px 9px}.kx .fnote{margin-top:6px;padding-top:4px}.kx .ftitle{display:none}.kx .resetsm{margin-top:6px;padding:7px;font-size:13.5px}\n/* ===== 2차시 시안 추가: 시대 눈 비교 · 깊이 생각 카드 ===== */\n.cmpbox{margin-top:6px;background:#fff;border:1.5px solid #c9d6e8;border-radius:14px;padding:7px 11px 9px;box-shadow:0 2px 8px rgba(20,30,60,.05)}\n.cmph{font-size:14.5px;font-weight:900;color:#1f4f9e;line-height:1.3}\n.cmph small{font-size:11.5px;font-weight:700;color:#7a8499;margin-left:5px}\n.cmph2{display:inline-block;font-size:12px;font-weight:900;color:#14503e;background:#e3f4ec;border-radius:8px;padding:1px 7px;margin:7px 0 3px}\ntable.cmpt{width:100%;border-collapse:collapse;table-layout:fixed}\ntable.cmpt th,table.cmpt td{font-size:12px;line-height:1.42;padding:3px 5px;text-align:left;vertical-align:top;word-break:keep-all}\ntable.cmpt th{font-size:11.5px;font-weight:900;color:#fff;padding:2px 5px}\ntable.cmpt.cmp-beforeafter th:nth-child(2){background:#b45309}\ntable.cmpt.cmp-beforeafter th:nth-child(3){background:#2d5bb8}\ntable.cmpt.cmp-ruralurban th:nth-child(2){background:#1f6b55}\ntable.cmpt.cmp-ruralurban th:nth-child(3){background:#2d5bb8}\ntable.cmpt th:first-child{width:42px;background:transparent;color:#7a8499;padding-left:0}\ntable.cmpt td{border-bottom:1px dashed #e3e8f0}\ntable.cmpt tr:last-child td{border-bottom:0}\ntable.cmpt td:first-child{width:42px;font-size:11.5px;font-weight:900;color:#7a4b00;white-space:nowrap;padding-left:0}\ntable.cmpt tr:first-child td{padding-top:4px}\ntable.cmpt.cmp-beforeafter td:nth-child(2){background:#fff8ec}\ntable.cmpt.cmp-beforeafter td:nth-child(3){background:#f1f7ff}\ntable.cmpt.cmp-ruralurban td:nth-child(2){background:#f0faf4}\ntable.cmpt.cmp-ruralurban td:nth-child(3){background:#f1f7ff}\n\n/* 논술 문장 조립기 (① 조각 고르기 → ② 한 문장으로 → ③ 내 말로 한 번 쓰기) */\n.asmcard{background:linear-gradient(180deg,#f6faff,#fbfcff);border:1.5px solid #c9d6e8;border-radius:13px;padding:4px 10px 5px;margin-top:3px}\n.asmh{display:flex;align-items:center;gap:6px;font-size:14px;font-weight:900;color:#1d3f8f}\n.asmh small{font-size:11.5px;font-weight:800;color:#5a6577;margin-left:auto;white-space:nowrap}\n.astep{display:flex;align-items:center;gap:6px;margin:3px 0 2px;flex-wrap:wrap}\n.asn{display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:50%;background:#2d5bb8;color:#fff;font-size:12.5px;font-weight:900;flex:0 0 auto}\n.astep.s3 .asn{background:#1f6b55}\n.astep.s1{margin-top:0}\n.astep b{font-size:14px;font-weight:900;color:#1d2430;word-break:keep-all}\n.astep .ashint{margin-left:auto;font-size:11.5px;font-weight:800;color:#7a8499;white-space:nowrap}\n.astep .ashint.ok{color:#1e8a45}\n.astep .ashint.guide{font-size:13.5px;font-weight:900;color:#1f6b55}\n.astep .ashint.bad{color:#b45309}\n\n/* ① 조각 3개 톡톡 고르기 */\n.prow{display:flex;align-items:stretch;gap:6px;margin-top:5px}\n.plab{flex:0 0 64px;display:flex;align-items:center;justify-content:center;text-align:center;font-size:13px;font-weight:900;line-height:1.2;border-radius:10px;color:#fff;padding:4px 3px;word-break:keep-all}\n.prow.r0 .plab{background:#2d5bb8}\n.prow.r1 .plab{background:#b45309}\n.prow.r2 .plab{background:#1f6b55}\n.popts{flex:1;min-width:0;display:grid;grid-template-columns:1fr 1fr;gap:6px}\n.pick{display:flex;align-items:center;width:100%;min-height:42px;font:inherit;font-size:14.5px;font-weight:800;line-height:1.2;text-align:left;padding:4px 9px;border-radius:11px;border:2px solid #cfd8e6;background:#fff;color:#1d2430;word-break:keep-all;-webkit-tap-highlight-color:transparent}\n.pick.on{border-color:#2e9d53;background:#e8f7ed;color:#14532d}\n.pick.on::before{content:\"✓\";font-weight:900;margin-right:5px;font-size:14px;flex:0 0 auto}\n.pick.miss{border-color:#e08a1e;background:#fff4e2;color:#7a4200}\n.pick.miss::before{content:\"↺\";font-weight:900;margin-right:5px;font-size:14px;flex:0 0 auto}\n.phint{position:relative;margin:5px 0 1px 70px;background:#fff0d9;border:1.5px solid #f0b25a;color:#8a4b00;border-radius:12px;padding:4px 10px;font-size:12.5px;font-weight:800;line-height:1.35;word-break:keep-all}\n.phint[hidden]{display:none}\n.phint::before{content:\"\";position:absolute;top:-8px;width:0;height:0;border:8px solid transparent;border-top:0;border-bottom:8px solid #f0b25a}\n.phint.tr::before{right:22%}\n.phint.tl::before{left:22%}\n\n/* ② 자동 조립 문장 */\n.asmbox{border-radius:14px;border:2px solid #bcd6f5;background:#eaf3ff;padding:6px 11px;font-size:16px;font-weight:800;line-height:1.5;color:#1d2430;word-break:keep-all}\n.asmline .pt{display:inline-block;font-size:12px;font-weight:900;line-height:1.35;border-radius:7px;padding:1px 6px;margin-right:4px;color:#fff;vertical-align:1px;white-space:nowrap}\n.asmline .pt.who{background:#2d5bb8}\n.asmline .pt.why{background:#b45309}\n.asmline .pt.so{background:#1f6b55}\n.asmline .jo{font-weight:900;color:#1d2430}\n.asmline .arw{font-weight:900;color:#5a6577}\n.asmline .ph{font-size:14px;font-weight:700;color:#8a94a6}\n.asmline .missw{color:#b45309;text-decoration:underline wavy #e08a1e;text-underline-offset:4px}\n.asmbox.ok{border-color:#7cc99a;background:#e8f7ed}\n.asmbox.ok .arw{color:#1e8a45}\n\n/* ③ 내 말로 한 번만 옮겨 쓰기 */\n.writenote{display:flex;align-items:center;justify-content:space-between;gap:6px;font-size:12.5px;font-weight:700;color:#5a6577;margin:1px 2px 3px;line-height:1.3;word-break:keep-all}\n.writenote .ptool{margin-left:auto}\n.kx .penwrap.bigpen canvas{height:210px}\n.scard .qstem{font-size:15px;font-weight:800;line-height:1.4;color:#1d2430;margin-bottom:4px}\n.scard .qhead{margin-bottom:3px}\n\n/* 배점·채점 기준 */\n.sbox small{font-size:11px;font-weight:700;color:#7a8499}\n.scorebk{font-size:12px;font-weight:800;color:#33405a;background:#f6f8fc;border:1px solid #dde3ec;border-radius:9px;padding:5px 9px;margin:0 0 5px;line-height:1.45;word-break:keep-all}\n.scorebk b{color:#1f6b55}\n\n/* ⭐ 실력 업그레이드 · 문장 이어 쓰기 (③ 펜 칸 위 질문 상자 — 펜 칸은 하나) */\n.upbox{position:relative;margin-top:3px;background:#fbf8ff;border:1.5px solid #d6c4f4;border-radius:12px;padding:5px 9px 6px}\n.uphead{display:flex;align-items:center;gap:4px;font-size:13.5px;font-weight:900;color:#5b3aa8;line-height:1.3}\n.uphead .upstar{font-size:13px;line-height:1}\n.uphead b{font-size:13.5px;font-weight:900;color:#5b3aa8}\n.uphead .updot{color:#a48bd6;font-weight:900}\n.uphead .upname{color:#5b3aa8}\n.uq{font-size:14px;font-weight:800;line-height:1.38;color:#1d2430;margin-top:2px;word-break:keep-all}\n.uframe{margin-top:4px;background:#fff;border:1.5px dashed #c2a9f0;border-radius:10px;padding:3px 9px 4px;font-size:13.5px;font-weight:800;line-height:1.38;color:#2b2350;word-break:keep-all}\n.uphint{margin-top:3px;font-size:11.5px;font-weight:800;color:#5b3aa8;line-height:1.3;word-break:keep-all}\n/* 채점표: ⭐ 가산(보너스) 줄 */\n.rbtable .rbrow.bonus{background:#f8f3ff;border-radius:10px;padding:7px 6px 5px;border-top:1.5px dashed #d9c8f5}\n.rbtable .rbrow.bonus .rbi{background:#efe8ff;color:#5b3aa8;font-size:11px}\n.rbtable .rbrow.bonus .rbt{color:#3a2a66}\n.rbtable .rbrow.bonus .rbw{background:#efe8ff;color:#5b3aa8}";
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
  // ===== 오른쪽(문제) 렌더 =====
  function renderRight() {
    var rt = document.getElementById('right');
    if (!rt) return;
    svStartTab(SUBMIT_NO);
    var y = rt.scrollTop;
    var nObj = objAnswered(), nEss = essDoneCount();
    var h = '<div class="rprog"><div class="rprogtop"><span>진행 · 자동 저장됨</span><span id="progTxt">푼 문제 ' + nObj + '/7 · 논술 ' + nEss + '/2</span></div>'
      + '<div class="pbar"><i id="progFill" style="width:' + Math.round((nObj + nEss) / 9 * 100) + '%"></i></div>'
      + '<div class="rtoolrow">' + toolHtml() + autoStatHtml() + '</div></div>';
    h += svHtml();
    if (RES) h += RES.topHtml(!!lastAns());
    h += '<div class="sect"><span class="sectn">1층</span><b>흐름 잡기</b><small>한 문제 5점 · 1960 → 1970 → 1980</small></div>';
    FLOW.forEach(function (q) { h += objectiveCard(q); });
    h += '<div class="sect"><span class="sectn">2층</span><b>그 시대 눈으로 보기</b><small>한 문제 5점 · 농촌 ↔ 도시 비교</small></div>';
    SIT.forEach(function (q) { h += objectiveCard(q); });
    h += '<div class="sect"><span class="sectn">3층</span><b>지금이랑 잇기 · 문장으로 쓰는 논술</b><small>8번 35점 · 9번 30점 · 조각 → 한 문장 → 옮겨 쓰기 + ⭐ 실력 업그레이드</small></div>';
    ESSAYS.forEach(function (s) { h += essayCard(s); });
    h += bonusCard();
    h += resultSectionHtml();
    if (RES) h += RES.allHtml();
    h += scoreInfoHtml();
    if (!passed()) h += expCardHtml();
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
    rt.querySelectorAll('.pick[data-part]').forEach(function (b) {
      b.onclick = function () { pickPart(b.getAttribute('data-part'), parseInt(b.getAttribute('data-row'), 10), parseInt(b.getAttribute('data-i'), 10)); };
    });
    rt.querySelectorAll('[data-act]').forEach(function (b) {
      b.onclick = function () { onTool(b.getAttribute('data-act'), b.getAttribute('data-pad')); };
    });
    rt.querySelectorAll('.psize [data-psize]').forEach(function (b) {
      b.onclick = function (e) { e.preventDefault(); setPenSize(b.getAttribute('data-psize')); };
    });
    rt.querySelectorAll('.rbchips button[data-rq]').forEach(function (b) {
      b.onclick = function () {
        var sid = b.getAttribute('data-rq'), ri = parseInt(b.getAttribute('data-ri'), 10), v = b.getAttribute('data-v');
        var prev = rubricVal(sid, ri);
        ST.rubric[sid][ri] = (prev === v) ? '' : v;
        save(); refreshRubricUI(sid, ri); refreshScores();
      };
    });
    var rb = document.getElementById('btnReset');
    if (rb) rb.onclick = resetAll;

    PADS = {};
    PADIDS.forEach(initPad);
    if (RES) RES.paint();
    syncMode(); syncPenSizeUI();
    updateProgress();
    renderExpArea();
    svBind();
    rt.scrollTop = y;
  }

  var st0 = document.createElement('style'); st0.textContent = CSS + '\n' + SV_CSS; document.head.appendChild(st0);

  // ===== 뼈대와 시작 =====
  root.innerHTML = '<div class="kx mview-pass" id="kx">'
    + '<div class="bar"><a class="home" href="home.html?kid=2">← 공부 미션</a><h1>🏭 사회 6-1 · 산업화로 달라진 생활 모습 (2차시)</h1><span class="hbadge">100점 · 80점이면 통과</span></div>'
    + '<div class="msw" id="msw" role="tablist" aria-label="보기 전환">'
    + '<button type="button" class="mswb on" id="mswPass" data-view="passage" role="tab" aria-selected="true">📖 이야기 보기</button>'
    + '<button type="button" class="mswb" id="mswQuiz" data-view="quiz" role="tab" aria-selected="false">✏️ 문제 보기</button></div>'
    + '<div class="main"><div class="left"><div class="ltool"><span>글자 크기</span>'
    + '<button type="button" class="fsbt" id="fsDown" aria-label="글자 작게">A−</button><span class="fsval" id="fsVal">18px</span>'
    + '<button type="button" class="fsbt" id="fsUp" aria-label="글자 크게">A+</button>'
    + '<span class="srcmini">점선 밑줄 단어를 손가락으로 누르면 쉬운 뜻이 떠요</span></div>'
    + '<div class="lscroll" id="lscroll"></div></div><div class="right" id="right"></div></div></div>';

  document.getElementById('lscroll').innerHTML = leftHtml();
  document.querySelectorAll('.mswb').forEach(function (bt) { bt.onclick = function () { viewSet = true; setMobileView(bt.getAttribute('data-view')); }; });
  document.getElementById('fsDown').onclick = function () { setFontSize(ST.fs - 1); };
  document.getElementById('fsUp').onclick = function () { setFontSize(ST.fs + 1); };
  setFontSize(ST.fs, true);

  document.addEventListener('click', function (e) {
    var t = e.target;
    var vw = (t && t.closest) ? t.closest('.vw') : null;
    if (vw) { e.preventDefault(); showVocab(vw); return; }
    if (vpop && vpop.classList.contains('open') && !(t && t.closest && t.closest('.vpop'))) hideVocab();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') hideVocab(); });
  var lsEl = document.getElementById('lscroll');
  if (lsEl) lsEl.addEventListener('scroll', function () { hideVocab(); }, { passive: true });
  var rtEl = document.getElementById('right');
  if (rtEl) rtEl.addEventListener('scroll', function () { hideVocab(); }, { passive: true });

  // ===== 시작 (1차시와 같은 순서: retry-fb → 첫 렌더 → 채점 결과 → 자동 업로드 → StudyDrafts · spSync) =====
  var viewSet = false; // 좁은 화면: 채점 결과(통과·다시 풀기)가 있으면 문제 보기로 연다. 한 번 정했거나 직접 눌렀으면 그대로 둔다
  function toQuiz() {
    if (viewSet || !RES || ['pass', 'retry'].indexOf(RES.state()) < 0 || !document.getElementById('mswQuiz')) return;
    viewSet = true; setMobileView('quiz');
  }
  if (window.RetryFb) KEEP = RetryFb.guard(PADIDS);
  if (window.RetryFb) RES = RetryFb.start({
    no: SUBMIT_NO, boxes: PADIDS.length, pass: 80, change: function () { renderRight(); toQuiz(); },
    busy: function () { return hasActivePen() || !!(document.activeElement && document.activeElement.tagName === 'INPUT'); },
    sentIso: function () { try { return (JSON.parse(localStorage.getItem('sp-hissub-' + SUBMIT_NO) || 'null') || {}).ts || ''; } catch (e) { return ''; } }
  });
  renderRight();
  toQuiz();
  if (RES) RES.load();
  autoBoot();
  if (window.StudyDrafts) {
    try {
      DRAFT = StudyDrafts.observe({
        id: '2-social-his-ajin-6-1-2',
        canApply: function () { return !hasActivePen(); },
        read: function () { return ST; },
        apply: function (draft) {
          var mine = ST;
          try { localStorage.setItem(LSK, JSON.stringify(draft)); } catch (e) {}
          ST = loadState(); if (KEEP && KEEP.merge(ST, mine)) save();
          setFontSize(ST.fs, true);
          renderRight();
        },
        progress: function () { return { done: objAnswered() + essDoneCount(), total: 9, submitted: !!subAt(SUBMIT_NO) }; }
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
