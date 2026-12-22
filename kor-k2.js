// 아똥이(초5) 국어 · 오늘 2지문 — [지문 1] 기본권 충돌(노키즈존) / [지문 2] 픽토그램(성 고정 관념)
// 지문마다 100점: 객관식 2문항(10점) + 서술형 3문항(30점: 12+12+사례 고르기 6) + 논술형 3문항(60점: 20+20+20) + 선택 보너스(+3점)
//   채점표(요소별 부분점수 · 자가 체크 · ○/△/× 채점 · 선택 보너스 0/+1/+2/+3 · 피드백) + PNG 합본 저장
// 왼쪽: 지문(원문 그대로) · 오른쪽: 문제 · 위쪽 탭으로 지문 1 ↔ 지문 2 전환
// 기존 kor.html / kor-pen.js / 대시보드 / 구글 시트는 건드리지 않음.
(function () {
  if (!document.getElementById('korapp')) return;

  var TABKEY = 'kor-k2-tab-v1';
  var root = document.getElementById('korapp');
  var OPT = ['①', '②', '③', '④', '⑤'];
  var TOTALQ = 7;
  var BONUS_PROMPT = '오늘 학교나 집에서 이 글과 비슷한 장면이 있었다면 간단히 써 보세요! (안 써도 괜찮아요 · 잘 쓰면 +3점 보너스!)';
  // 제출(구글 드라이브 · 시트 '제출') — 기존 study-pad Apps Script POST 주소 그대로
  var SUBMIT_API = 'https://script.google.com/macros/s/AKfycbyF7P3Kw9PEZ2T6ZIiDnwfsKZNc0z2Laru1H3K5RGd5ejFQWiLC7ZR1vFHxuiVNxIk4/exec';
  var SUBMIT_LESSON = '국어아똥이1220';

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  // ===== EBS 문해력 진단평가 초등 5학년 원문 (PDF 그대로) =====
  var TABS = [
    {
      id: 't1',
      tabLabel: '[지문 1] 기본권 충돌(노키즈존)',
      barTag: '[지문 1] 기본권 충돌(노키즈존) · 100점',
      bigTag: 'EBS 초등 문해력 · [10~12] 사회 · 기본권 충돌',
      headTitle: '[10~12] 다음 글을 읽고 물음에 답하시오.',
      lsk: 'kor-k2-gwonri-v1',
      submitNo: '국어아똥이1220-p1',
      submitNote: '아똥이 국어 지문1(기본권 충돌) 제출',
      fileTag: '기본권충돌',
      pngTitle: '아똥이 국어 · [지문 1] 기본권 충돌(노키즈존)',
      sourceLine: '출처: 한국교육방송공사(EBS) 문해력 진단평가 초등 5학년 [10~12] 사회 · 지문 원문 그대로',
      passage: [
        '인간이 인간답게 살기 위해서 가장 필요한 것이 무엇일까? 여러 가지 필요한 것이 많지만 인간으로서 누릴 수 있는 권리를 법으로 지켜 주는 것이 무엇보다 중요하다. ‘기본권’은 헌법으로 지켜 주는 국민의 기본적인 권리이다. 기본권에는 모든 국민은 똑같이 법 앞에서 차별받지 않을 ‘평등권’과 직업이나 사는 곳을 자신이 원하는 대로 <span class="jm">ⓐ</span> 선택할 수 있는 ‘자유권’이 있다. 또 나라의 중요한 일을 정하거나 대표를 뽑는 데 참여할 수 있는 ‘참정권’도 있다.',
        '그런데 만약 사람들 사이에 권리가 <span class="jm">ⓑ</span> 충돌하는 경우에는 어떻게 해야 할까? 예를 들어, 어린이가 들어오지 못하게 막는 가게가 최근 늘면서 사람들 사이에 갈등이 벌어지는 상황을 생각해 볼 수 있다. 이런 경우 어린이의 가게 출입을 <span class="jm">ⓒ</span> 제한하는 것이 어린이와 부모의 자유를 해친다는 주장과, 그것은 가게 주인의 자유라는 주장이 맞서고 있다. 그러면 어린이 출입 제한은 어린이의 자유를 해치는 것일까? 아니면 가게 주인의 자유로운 영업 방법일까?',
        '이 문제에 대하여 경기 연구원은 2016년 경기도민 1,000명에게 설문 조사를 하였다. 그 결과 어린이의 출입을 막는 것이 ( ㉠ )고 생각하는 대답이 더 많았다. 하지만 국가 인권 위원회는 다른 의견을 나타내었다. 제주도의 한 식당이 9세 어린이와 그 부모가 가게에 들어오는 것을 막은 일이 있었다. 그러자 그 부모는 국가 인권 위원회에 가게 주인이 어린이를 차별한다는 주장을 하였다. 이에 국가 인권 위원회는 헌법의 평등권에 비추어 볼 때 어린이 출입 제한 구역이 어린이의 자유를 침해한다고 보고, 해당 식당에 이를 <span class="jm">ⓓ</span> 개선할 것을 요구하였다.',
        '모든 국민은 기본권을 가진다. 그런데 때로는 사람들 사이에 기본권이 충돌할 수 있으며, 그럴 때 누구의 권리가 우선할 것인지에 대해서는 서로 생각이 다를 수 있다. 따라서 그런 일이 일어날 때는 양쪽 모두의 권리를 존중할 수 있는 해결 방법을 찾고 서로 <span class="jm">ⓔ</span> 양보하는 태도가 필요하다.'
      ],
      mcq: [
        {
          id: 'q1', no: 1, tag: '글의 내용', pts: 5,
          stem: '이 글을 읽고 ‘노키즈존(어린이 출입 금지 가게)’ 갈등을 바르게 이해한 것은 무엇인가요?',
          opts: [
            '가게 주인이 가게를 운영할 자유는 기본권이지만, 어린이가 가게에 들어가고 싶어 하는 건 그냥 개인적인 바람일 뿐이다.',
            '가게 주인이 어린이 출입을 막을 자유도, 어린이와 부모가 차별받지 않고 가게에 갈 자유와 평등권도 모두 기본권이라서 서로 부딪힌다.',
            '국가 인권 위원회는 가게 주인이 자유롭게 장사할 권리를 더 중요하게 보아, 어린이 출입을 막는 것이 옳다고 판단했다.',
            '모든 국민이 법 앞에서 똑같이 차별받지 않으려면, 가게는 나이 말고 다른 어떤 이유로도 손님이 들어오는 것을 막을 수 없다.',
            '기본권이 부딪히는 문제는 법에 적힌 ‘참정권’과 ‘평등권’이 부딪힐 때만 생기므로, 어린이와 부모가 가게를 고르는 일과는 상관없다.'
          ],
          ans: '②',
          why: '이 글은 어린이 출입을 막는 문제를 “어린이와 부모가 가게를 자유롭게 이용할 권리”와 “가게 주인이 자유롭게 장사할 권리”가 서로 부딪히는 일이라고 설명해요. 어느 쪽도 그냥 개인적인 바람이 아니라 헌법이 지켜 주는 기본권이라서 부딪히는 것이므로 ②가 맞아요. ③은 국가 인권 위원회가 오히려 어린이의 자유를 해친다고 보고 고칠 것을 요구했으니 반대예요. ④는 ‘평등권’을 너무 넓게 해석한 말이고, ⑤에 나오는 참정권은 이 갈등과 상관이 없어요.'
        },
        {
          id: 'q2', no: 2, tag: '보기 보고 판단하기', pts: 5,
          stem: '이 글의 내용을 바탕으로 <보기>의 층간 소음 갈등을 잘 판단한 것은 무엇인가요?',
          bogi: '윗집(어린아이 둘)은 집 안에서 자유롭게 지내고 싶고, 아랫집은 조용히 쉬고 싶다. 아랫집이 "아이 있는 집은 저녁 6시가 지나면 집 안에서 돌아다니지 말자"고 하자, 윗집은 "내 집이니 조심할 필요가 없다"고 맞선다.',
          opts: [
            '아랫집의 제안은 조용히 쉴 권리를 지키려는 것이니까, 윗집의 자유를 모두 막더라도 이 글에서 말하는 해결 태도에 맞다.',
            '윗집의 주장은 자유권을 바르게 쓰는 것이니까, 아랫집은 그대로 받아들이는 것이 평등권을 지키는 길이다.',
            '두 집 모두 자기 권리만 옳다고 우겨서 갈등이 커지고 있으니까, 한쪽이 완전히 양보하는 방법이 가장 공평하다.',
            '아랫집은 윗집의 자유를 너무 많이 막고 윗집은 아랫집의 권리를 생각하지 않고 있으니, 매트를 깔거나 시간을 맞추는 것처럼 서로 조금씩 양보해 맞추는 방법이 필요하다.',
            '집 안에서 생기는 갈등은 헌법이 지켜 주는 기본권과 상관이 없으니까, 두 집이 서로 양보할 이유가 없다.'
          ],
          ans: '④',
          why: '아랫집은 ‘저녁 6시가 지나면 돌아다니지 말자’고 해서 윗집의 자유를 너무 많이 막고 있고, 윗집은 ‘조심할 필요가 없다’고 해서 아랫집의 권리를 생각하지 않아요. 이 글은 “양쪽 모두의 권리를 존중하는 방법을 찾고 서로 양보하자”고 하니까, 매트를 깔거나 시간을 맞추는 것처럼 서로 조금씩 양보해 맞추는 ④가 가장 맞아요. ①은 한쪽 자유를 모두 막는 것, ③은 한쪽이 완전히 포기하는 것, ⑤는 기본권과 상관없다는 말이라서 모두 이 글의 태도와 달라요.'
        }
      ],
      short: [
        {
          id: 'b1', no: 3, idx: 1, pts: 12,
          prompt: '노키즈존에서 부딪히는 두 사람의 권리(3점)와 갈등이 생기는 이유(3점)를 넣어, 이 글이 말하는 해결 태도(6점)를 한 문장으로 쓰시오.',
          rubric: [
            { w: 3, html: '노키즈존에서 부딪히는 두 사람의 권리' },
            { w: 3, html: '갈등이 생기는 이유' },
            { w: 6, html: '이 글이 말하는 해결 태도' }
          ]
        },
        {
          id: 'b2', no: 4, idx: 2, pts: 12,
          prompt: '만약 어른이 “가게 주인 마음대로 해도 된다”며 어린이 출입을 무조건 막기만 하면 어떤 문제가 생길까요? 글의 내용(4점)을 바탕으로 생길 수 있는 문제(4점)와 이유(4점)를 쓰시오.',
          rubric: [
            { w: 4, html: '글의 내용' },
            { w: 4, html: '생길 수 있는 문제' },
            { w: 4, html: '이유' }
          ]
        },
        {
          id: 's8', no: 5, idx: 3, tag: '서술 3', sub: '', pts: 6,
          seeds: [
            '도서관 열람실 조용히 하기 규칙',
            '놀이터 큰 형·동생 이용 구역 나누기',
            '대중교통(지하철) 배려석 양보'
          ],
          seedLinks: [
            'https://www.epnews.net/news/articleView.html?idxno=30535',
            'https://www.khan.co.kr/article/202210110600011',
            'https://www.fnnews.com/news/202610310647509413'
          ],
          prompt: '위 3가지 사례 중 이 글과 가장 닮은 하나를 고르고, ① 어떤 점이 닮았는지(3점)와 ② 그 사례에 대한 나의 주장과 이유 1가지(3점)를 써 보세요.',
          rubric: [
            { w: 3, html: '닮은 점 연결 (3점) — 고른 사례가 이 글의 내용(기본권이 부딪히는 점·서로 양보)과 어떤 점이 닮았는지 썼나요?', plain: '닮은 점 연결' },
            { w: 3, html: '주장과 이유 1가지 (3점) — 그 사례에 대한 나의 주장과 그 이유를 분명하게 썼나요?', plain: '주장과 이유 1가지' }
          ],
          guide: '예를 들어 “지하철 배려석은 임산부·어르신이 앉고 싶은 마음과 다른 승객이 앉고 싶은 마음이 부딪히는 점이 노키즈존과 닮았어요. 서로 배려하고 양보해야 한다고 생각해요.”처럼 고른 사례와 이 글의 닮은 점을 연결하고, 그 사례에 대한 나의 주장과 이유를 분명하게 쓰면 좋아요.'
        }
      ],
      subj: [
        {
          id: 's3', no: 6, tag: '논술 1', sub: '', pts: 20,
          prompt: '가게 주인은 “내 가게니까 누가 들어올지 내가 정할 수 있다”고 하고, 어린이와 부모는 “가게에 들어갈 자유와 차별받지 않을 권리가 있다”고 해요. 이 글에서 따져 볼 부분을 골라, 어느 쪽 생각이 더 옳다고 보는지(또는 어떻게 풀어야 한다고 보는지) 내 생각과 근거를 써 보세요.',
          rubric: [
            { w: 7, html: '따져 볼 부분 짚기 — 노키즈존에서 부딪히는 두 생각(가게 주인의 자유 vs 어린이·부모의 자유와 평등권) 중 따져 볼 부분을 골랐나요?', plain: '따져 볼 부분 짚기 — 노키즈존에서 부딪히는 두 생각 중 따져 볼 부분을 골랐나요?' },
            { w: 7, html: '근거·이유 연결 — 이 글의 내용(기본권, 평등권·자유권, 국가 인권 위원회의 판단 등)을 근거로 이유를 이어 썼나요?', plain: '근거·이유 연결 — 글의 내용을 근거로 이유를 이어 썼나요?' },
            { w: 6, html: '분명한 주장과 이유 — 어느 쪽을 지지하는지, 또는 어떤 해결 태도가 좋은지 내 주장과 이유를 분명하게 정리했나요?', plain: '분명한 주장과 이유 — 내 주장과 이유를 분명하게 정리했나요?' }
          ],
          guide: '“가게 주인의 자유도 중요하지만 ‘어린이니까 무조건 안 돼’는 차별이 될 수 있다”거나, “가게 주인이 조용히 장사할 권리도 소중하니 시간대를 나누자”처럼 내 입장을 분명히 정하고, 이 글에 나온 기본권·평등권·자유권이나 국가 인권 위원회의 판단을 근거로 이유를 이어 쓰면 좋아요.'
        },
        {
          id: 's4', no: 7, tag: '논술 2', sub: '', pts: 20,
          prompt: '노키즈존 갈등을 풀 수 있는 새로운 방법을 하나 제안해 보세요. 가게 주인도 어린이 가족도 서로 만족할 수 있는 아이디어와, 그게 왜 좋은지 써 보세요.',
          rubric: [
            { w: 6, html: '지문 속 문제와 맞닿은 대안 — 노키즈존 갈등(가게 주인의 자유와 어린이 가족의 자유 충돌)을 해결하려는 방법인가요?', plain: '지문 속 문제와 맞닿은 대안' },
            { w: 8, html: '새롭고 구체적인 아이디어 — 이 글에 없는 새롭고 구체적인 방법이나 장치를 넣었나요?', plain: '새롭고 구체적인 아이디어' },
            { w: 6, html: '기대되는 효과·장점 — 그 방법이 왜 좋은지, 누가 어떻게 편해지는지 썼나요?', plain: '기대되는 효과·장점' }
          ],
          guide: '예를 들어 “오후 3~5시는 아이 손님도 환영하는 ‘가족 시간’으로 정하고, 조용히 먹으면 아이스크림을 주는 방법”, “가게 앞에 아이가 뛰지 않도록 작은 놀이 공간을 두고 주인과 부모가 함께 지키는 규칙”처럼 새로운 방법을 제안하고, 주인은 장사가 잘되고 아이 가족은 차별받지 않아서 둘 다 좋아진다는 점을 쓰면 좋아요.'
        },
        {
          id: 's5', no: 8, tag: '논술 3', sub: '', pts: 20,
          prompt: '<div class="partlab">반대 입장 생각해 보기 · 10점</div>'
            + '<div>내 생각과 반대되는 사람의 입장에서 생각해 보세요. ① 그 사람이 가장 억울하거나 걱정되는 점 한 가지는 무엇일까요? ② 그 마음을 달래면서 내 생각을 받아들이게 하려면 어떤 말부터 꺼내면 좋을까요?</div>'
            + '<div class="partlab">내 주장 보완하기 · 10점</div>'
            + '<div>이제 스스로 반대 입장이 되어 보세요. ① 앞에서 쓴 내 주장이나 대안의 문제점은 무엇일까요? ② 그 문제점을 보완할 방법을 써 보세요.</div>',
          rubric: [
            { w: 5, g: '반대 입장 생각해 보기 · 10점', html: '억울·걱정 — 반대하는 사람 입장에서 가장 억울하거나 걱정되는 점 1가지를 알맞게 짚었나요?', plain: '반대 입장 ① 억울·걱정' },
            { w: 5, g: '반대 입장 생각해 보기 · 10점', html: '달래는 첫마디 — 상대를 나무라지 않고 마음을 달래며 내 생각을 꺼내는 첫말을 썼나요?', plain: '반대 입장 ② 달래는 첫마디' },
            { w: 5, g: '내 주장 보완하기 · 10점', html: '내 주장의 문제점 — 스스로 반대 입장이 되어 앞에서 쓴 내 주장·대안의 문제점을 찾았나요?', plain: '주장 보완 ① 내 주장의 문제점' },
            { w: 5, g: '내 주장 보완하기 · 10점', html: '보완 방법 — 그 문제점을 줄이거나 고칠 현실적인 방법을 썼나요?', plain: '주장 보완 ② 보완 방법' }
          ],
          guide: '(예: 내가 ‘노키즈존을 없애자’고 했다면) 반대 입장인 가게 주인은 “아이들이 뛰어다녀 다치면 책임은 누가 지나요?” 하고 걱정할 수 있어요. 그 마음을 “조용히 장사하고 싶은 마음 충분히 이해해요”처럼 먼저 달래고, 스스로 반대 입장이 되어 “아이들이 다치면 주인이 곤란할 수 있구나” 하는 문제점을 찾아 “작은 놀이 공간을 두거나 부모가 함께 지켜요” 같은 보완 방법을 쓰면 좋아요.'
        }
      ]
    },
    {
      id: 't2',
      tabLabel: '[지문 2] 픽토그램(성 고정 관념)',
      barTag: '[지문 2] 픽토그램(성 고정 관념) · 100점',
      bigTag: 'EBS 초등 문해력 · [1~3] 예술 · 픽토그램',
      headTitle: '[1~3] 다음 글을 읽고 물음에 답하시오.',
      lsk: 'kor-k2-picto-v1',
      submitNo: '국어아똥이1220-p2',
      submitNote: '아똥이 국어 지문2(픽토그램) 제출',
      fileTag: '픽토그램',
      pngTitle: '아똥이 국어 · [지문 2] 픽토그램(성 고정 관념)',
      sourceLine: '출처: 한국교육방송공사(EBS) 문해력 진단평가 초등 5학년 [1~3] 예술 · 지문 원문 그대로',
      passage: [
        '픽토그램이란 어떤 물건이나 시설, 행동 등을 누가 보아도 쉽게 알 수 있도록 표현한 그림 문자이다. 픽토그램은 물건이나 시설, 행동의 핵심적인 요소를 ㉠ <span class="hl"><b class="sym">뽑아</b></span> 전형적이고 단순한 모양으로 표현한다. 또 약속된 모양을 사용해 많은 사람이 픽토그램의 내용을 쉽게 알아볼 수 있게 만든다.',
        '픽토그램은 중요한 정보를 쉽고 빠르게 전달할 수 있기 때문에 말이나 글자로 소통하기 어려운 장애인, 어린이, 외국인 등에게 유용하다. 또한 말이나 글자를 잘 이해할 수 있는 사람에게도 중요한 내용을 쉽게 전달하는 데 쓰인다. 예를 들어 교통 표지판에 사용되는 픽토그램은 운전자가 운전에 집중하면서도 꼭 필요한 정보를 빠르고 정확하게 파악할 수 있도록 한다. 그래서 공항이나 유명 관광지, 공공 장소 등에서는 중요한 장소를 표시하거나 행동 방식 등을 나타내기 위해 픽토그램을 사용한다.',
        '그러나 어떤 사람들은 픽토그램이 획일적으로 사용되는 것을 비판하기도 한다. 예를 들어 남자 화장실 픽토그램은 바지를 입은 파란색 사람으로, 여자 화장실 픽토그램은 치마를 입은 빨간색 사람으로 표시한다. 이는 화장실 픽토그램에서 사용하는 남성과 여성의 전형적인 옷차림과 색깔이다. 이러한 화장실 픽토그램은 성에 대한 사람들의 고정 관념이나 편견을 더 강하게 만든다. 그래서 성 고정 관념을 없앤 새로운 화장실 픽토그램을 제안하는 경우도 있다. 기존과 다른 모양과 색깔을 활용해 남녀 화장실을 표시하는 것이다. 그러나 화장실마다 제각각의 픽토그램을 사용한다면 사용자는 매우 불편할 것이다. 한눈에 남녀 화장실을 구별하기가 어려울 수 있기 때문이다.',
        '이처럼 픽토그램은 전형적인 모양을 사용해 편리함을 주는 동시에, 사람들의 고정 관념을 강하게 하기도 한다. 마치 <span class="hl"><b class="sym">㉡</b> 동전의 양면과 같은 특성을 가진 것이다.</span> 따라서 누구나 쉽게 정보를 이해할 수 있게 하면서도 사람들의 고정 관념이나 편견을 강하게 만들지 않는 픽토그램을 개발하기 위한 노력이 필요하다.'
      ],
      mcq: [
        {
          id: 'q1', no: 1, tag: '㉡이 뜻하는 것', pts: 5,
          stem: '㉡이 뜻하는 바로 가장 알맞은 것은 무엇인가요?',
          opts: [
            '픽토그램은 누구나 아는 모양을 쓰기 때문에, 나라마다 다른 문화도 하나로 똑같아진다.',
            '픽토그램은 모양이 단순해서 누구나 이해하기 쉽지만, 내용을 정확하게 알려 주지는 못한다.',
            '픽토그램은 만들기 쉬워서 돈이 적게 들지만, 쓰는 사람이 직접 그려야 해서 시간이 오래 걸린다.',
            '픽토그램은 늘 보던 똑같은 모양으로 정보를 빨리 알려 주는 편리함이 있지만, 바로 그 똑같은 모양 때문에 고정 관념이나 편견이 더 세지기도 한다.',
            '픽토그램은 성 고정 관념을 없앤 새로운 모양으로 바뀔수록 사람들이 한눈에 알아보기 더 쉬워진다.'
          ],
          ans: '④',
          why: '이 글은 픽토그램이 늘 보던 모양을 써서 편리함을 주는 동시에, 사람들의 고정 관념을 더 세게 만들기도 한다고 했어요. 마치 ㉡ 동전의 양면과 같은 특성이라고 했으니, 하나의 픽토그램에 좋은 점(편리함)과 나쁜 점(고정 관념이 세지는 것)이 동시에 들어 있다는 뜻이라서 ④가 맞아요. ⑤는 이 글과 반대예요. 이 글에서는 화장실마다 픽토그램을 제각각 쓰면 한눈에 구별하기 어려워서 쓰는 사람이 불편하다고 했어요.'
        },
        {
          id: 'q2', no: 2, tag: '보기 보고 판단하기', pts: 5,
          stem: '이 글의 생각에 따라 <보기>의 새로운 픽토그램을 어떻게 평가해야 할까요?',
          bogi: '한 학교가 복도에 ‘도서관’ 픽토그램을 새로 만들었다. 예전에는 안경을 쓴 남자아이 그림을 썼는데, “도서관은 남자아이만 가는 곳이 아니잖아”라는 말이 나오자 책을 펴 든 두 사람 그림으로 바꾸고, 남자·여자 상관없이 초록색과 주황색을 함께 칠했다. 이 그림은 여러 학교가 다 같이 정한 모양이라 누구나 한눈에 도서관이라는 것을 알아봤고, “이제 특정 성별만 떠올리지 않게 됐다”는 말도 나왔다.',
          opts: [
            '누구나 한눈에 알아볼 수 있으니, 성별 그림은 바꾸지 말고 예전 그림을 그대로 썼어야 한다.',
            '학교마다 다른 모양과 색깔을 썼으니, 쓰는 사람이 아주 편해져서 좋은 점만 있다.',
            '성 고정 관념을 없애는 데는 도움이 되지만, 다 같이 정한 모양이 아니라서 아무도 알아보지 못하게 됐다.',
            '남자아이 그림을 없애서 고정 관념이 세지지 않게 하면서도, 다 같이 정한 단순한 모양을 써서 누구나 한눈에 알아볼 수 있게 했으니 좋다.',
            '픽토그램은 늘 보던 똑같은 모양을 쓸수록 정보를 정확하게 알려 주니까, 남자·여자 구분을 더 확실하게 드러내는 그림으로 바꾸는 게 좋다.'
          ],
          ans: '④',
          why: '이 글에서 픽토그램을 볼 때 기준은 두 가지예요. 첫째, 누구나 한눈에 알아볼 수 있도록 다 같이 정한 단순한 모양을 쓸 것. 둘째, 고정 관념이나 편견을 더 세게 만들지 말 것. <보기>의 새 픽토그램은 남자아이 그림을 없애서 특정 성별만 떠올리지 않게 했고, 여러 학교가 다 같이 정한 모양이라 누구나 한눈에 알아봤어요. 두 가지를 모두 지킨 ④가 맞아요. ③은 “누구나 한눈에 알아봤다”는 <보기>의 내용과 달라요.'
        }
      ],
      short: [
        {
          id: 'b1', no: 3, idx: 1, pts: 12,
          prompt: '이 글에 나온 픽토그램의 장점(3점)과 단점(3점)을 넣어, 글쓴이가 최종적으로 하고 싶은 말(6점)을 한 문장으로 쓰시오.',
          rubric: [
            { w: 3, html: '이 글에 나온 픽토그램의 장점' },
            { w: 3, html: '픽토그램의 단점' },
            { w: 6, html: '글쓴이가 최종적으로 하고 싶은 말' }
          ]
        },
        {
          id: 'b2', no: 4, idx: 2, pts: 12,
          prompt: '만약 동네마다 화장실 픽토그램 모양이 전부 다르면 어떤 일이 생길까요? 글의 내용(4점)을 바탕으로 생길 수 있는 문제(4점)와 이유(4점)를 한두 문장으로 쓰시오.',
          rubric: [
            { w: 4, html: '글의 내용' },
            { w: 4, html: '생길 수 있는 문제' },
            { w: 4, html: '이유' }
          ]
        },
        {
          id: 's8', no: 5, idx: 3, tag: '서술 3', sub: '', pts: 6,
          seeds: [
            '지하철 임산부석 분홍 표시',
            '건물 비상구 초록 사람 그림',
            '장애인 주차 구역 그림'
          ],
          seedLinks: [
            'https://www.yna.co.kr/view/MYH20210402020600797',
            'https://www.khan.co.kr/article/202401160600025',
            'https://www.kukinews.com/article/view/kuk201409250128'
          ],
          prompt: '위 3가지 사례 중 이 글과 가장 닮은 하나를 고르고, ① 어떤 점이 닮았는지(3점)와 ② 그 사례에 대한 나의 주장과 이유 1가지(3점)를 써 보세요.',
          rubric: [
            { w: 3, html: '닮은 점 연결 (3점) — 고른 사례가 이 글의 내용(픽토그램의 편리함·성 고정 관념)과 어떤 점이 닮았는지 썼나요?', plain: '닮은 점 연결' },
            { w: 3, html: '주장과 이유 1가지 (3점) — 그 사례에 대한 나의 주장과 그 이유를 분명하게 썼나요?', plain: '주장과 이유 1가지' }
          ],
          guide: '예를 들어 “건물 비상구의 초록 사람 그림은 누가 보아도 쉽게 알 수 있는 픽토그램이에요. 그런데 ‘사람’ 그림이 늘 똑같은 모습이면 고정 관념이 생길 수 있으니, 여러 모습의 사람 그림을 함께 쓰면 좋다고 생각해요.”처럼 고른 사례와 이 글의 닮은 점을 연결하고 그 사례에 대한 나의 주장과 이유를 쓰면 좋아요.'
        }
      ],
      subj: [
        {
          id: 's3', no: 6, tag: '논술 1', sub: '', pts: 20,
          prompt: '이 글에서는 화장실 픽토그램(바지 입은 파란색 사람·치마 입은 빨간색 사람)이 성 고정 관념을 세게 만든다고 해요. 그런데 어떤 사람들은 “익숙해서 한눈에 알아보기 편하다”며 그대로 쓰자고도 해요. 이 부분을 어떻게 생각하는지, 이 글의 내용을 근거로 내 생각을 써 보세요.',
          rubric: [
            { w: 7, html: '따져 볼 부분 짚기 — 화장실 픽토그램을 그대로 쓸지 바꿀지(편리함 vs 성 고정 관념)처럼 따져 볼 부분을 골랐나요?', plain: '따져 볼 부분 짚기 — 픽토그램을 그대로 쓸지 바꿀지 따져 볼 부분을 골랐나요?' },
            { w: 7, html: '근거·이유 연결 — 이 글의 내용(편리함, 성 고정 관념·편견, 동전의 양면 등)을 근거로 이유를 이어 썼나요?', plain: '근거·이유 연결 — 글의 내용을 근거로 이유를 이어 썼나요?' },
            { w: 6, html: '분명한 주장과 이유 — 어떤 픽토그램을 쓰는 게 좋은지 내 주장과 이유를 분명하게 정리했나요?', plain: '분명한 주장과 이유 — 내 주장과 이유를 분명하게 정리했나요?' }
          ],
          guide: '이 글은 화장실 픽토그램이 “전형적인 모양을 사용해 편리함을 주는 동시에, 사람들의 고정 관념을 강하게 하기도 한다”고 했어요. 편하다는 이유만으로 ‘바지=남자, 치마=여자’ 그림을 그대로 쓰면 그 틀에 맞지 않는 사람이 이상해 보이거나 속상할 수 있어요. 반대로 모양을 너무 제각각 바꾸면 한눈에 알아보기 어려우니, “다 같이 정한 단순한 모양이면서 특정 성별을 떠올리지 않게 바꾸자”처럼 내 생각을 분명히 정하고 근거를 이어 쓰면 좋아요.'
        },
        {
          id: 's4', no: 7, tag: '논술 2', sub: '', pts: 20,
          prompt: '성 고정 관념이 생기지 않으면서도 누구나 한눈에 알아볼 수 있는 새로운 화장실 픽토그램(또는 표지) 아이디어를 제안해 보세요. 어떤 모양·색깔·방법인지와, 왜 좋은지 써 보세요.',
          rubric: [
            { w: 6, html: '지문 속 문제와 맞닿은 대안 — 성 고정 관념도 없애고 한눈에 알아보기도 쉬운 방법인가요?', plain: '지문 속 문제와 맞닿은 대안' },
            { w: 8, html: '새롭고 구체적인 아이디어 — 이 글에 없는 새롭고 구체적인 모양·색깔·방법을 넣었나요?', plain: '새롭고 구체적인 아이디어' },
            { w: 6, html: '기대되는 효과·장점 — 그 아이디어가 왜 좋은지, 누가 어떻게 편해지는지 썼나요?', plain: '기대되는 효과·장점' }
          ],
          guide: '예를 들어 “치마·바지 대신 변기 그림 두 개를 모양만 다르게 그리기”, “성별과 상관없는 초록색 하나로 정하고 점자 표시를 함께 넣기”, “남자·여자 구분 없이 두 사람이 함께 서 있는 그림”처럼 단순한 그림 하나로 만들어 보세요. 그리고 “다 같이 정한 모양이라 한눈에 알아보기 쉽고, 특정 성별을 떠올리게 하는 옷차림이나 색깔을 쓰지 않아 고정 관념이 세지지 않는다”는 두 가지 이유를 함께 쓰면 좋아요.'
        },
        {
          id: 's5', no: 8, tag: '논술 3', sub: '', pts: 20,
          prompt: '<div class="partlab">반대 입장 생각해 보기 · 10점</div>'
            + '<div>“바지 입은 파랑=남자, 치마 입은 빨강=여자가 익숙하고 편한데 왜 바꿔?”라고 새 화장실 픽토그램을 싫어하는 사람의 입장에서 생각해 보세요. ① 그 사람이 가장 억울하거나 걱정되는 점 한 가지는 무엇일까요? ② 그 마음을 달래면서 내 생각을 받아들이게 하려면 어떤 말부터 꺼내면 좋을까요?</div>'
            + '<div class="partlab">내 주장 보완하기 · 10점</div>'
            + '<div>이제 스스로 반대 입장이 되어 보세요. ① 앞에서 쓴 내 주장이나 새 픽토그램 대안의 문제점은 무엇일까요? ② 그 문제점을 보완할 방법을 써 보세요.</div>',
          rubric: [
            { w: 5, g: '반대 입장 생각해 보기 · 10점', html: '억울·걱정 — 새 픽토그램을 싫어하는 사람 입장에서 가장 억울하거나 걱정되는 점 1가지를 알맞게 짚었나요?', plain: '반대 입장 ① 억울·걱정' },
            { w: 5, g: '반대 입장 생각해 보기 · 10점', html: '달래는 첫마디 — 상대를 나무라지 않고 마음을 달래며 내 생각을 꺼내는 첫말을 썼나요?', plain: '반대 입장 ② 달래는 첫마디' },
            { w: 5, g: '내 주장 보완하기 · 10점', html: '내 주장의 문제점 — 스스로 반대 입장이 되어 앞에서 쓴 내 주장·대안의 문제점을 찾았나요?', plain: '주장 보완 ① 내 주장의 문제점' },
            { w: 5, g: '내 주장 보완하기 · 10점', html: '보완 방법 — 그 문제점을 줄이거나 고칠 현실적인 방법을 썼나요?', plain: '주장 보완 ② 보완 방법' }
          ],
          guide: '“오랫동안 익숙해서 편하게 느끼는 마음은 충분히 이해해요”처럼 먼저 그 마음을 헤아려 주세요. 그리고 “바지=남자, 치마=여자처럼 색깔과 옷차림이 성별을 정해 버린다고 느끼는 사람도 있어”라고 이 글의 내용을 부드럽게 들려주고, 스스로 반대 입장이 되어 “새 그림이 낯설어서 한눈에 못 알아볼 수 있지 않을까?” 하는 문제점을 찾아 “여러 학교가 함께 정한 단순한 모양으로 만들어요” 같은 보완 방법을 쓰면 좋아요.'
        }
      ]
    }
  ];

  // ===== 상태 (지문(탭)마다 따로 저장) =====
  var TAB_IDX = 0;
  var T = null, MCQ = [], SHORT = [], SUBJ = [];
  var ST = null;

  function defaultState() {
    var d = {
      v: 1, fs: 18, pick: {}, strokes: {}, submitted: false,
      selfchk: {}, rubric: {}, feedback: {}, bonus: '',
      retestUsed: false, retest: { mcq: {}, sub: {}, rewrite: {} }, seedIdx: -1
    };
    d.strokes.bonus = [];
    d.feedback.bonus = '';
    SHORT.forEach(function (s) {
      d.strokes[s.id] = [];
      d.rubric[s.id] = s.rubric.map(function () { return ''; });
      // 사례 씨앗 카드(서술 3) — 자가 체크·피드백도 저장 (Section C에서 이동, 기존 저장 데이터 그대로 호환)
      if (s.seeds && s.seeds.length) {
        d.selfchk[s.id] = s.rubric.map(function () { return false; });
        d.feedback[s.id] = '';
      }
    });
    SUBJ.forEach(function (s) {
      d.strokes[s.id] = [];
      d.selfchk[s.id] = s.rubric.map(function () { return false; });
      d.rubric[s.id] = s.rubric.map(function () { return ''; });
      d.feedback[s.id] = '';
    });
    return d;
  }
  function readDraftStorage(key) {
    var value = localStorage.getItem(key);
    if (value !== null) return value;
    var suffix = key.slice('kor-k2'.length);
    var matches = [];
    for (var i = 0; i < localStorage.length; i++) {
      var candidate = localStorage.key(i);
      if (/^kor-[a-z]{4}-(?:gwonri|picto|tab)-v1$/.test(candidate) &&
          candidate.slice('kor-abcd'.length) === suffix) matches.push(candidate);
    }
    if (matches.length !== 1) return null;
    return localStorage.getItem(matches[0]);
  }
  function loadState(lsk) {
    var d = defaultState();
    var raw = null;
    try { raw = readDraftStorage(lsk); } catch (e) {}
    var s = null;
    try { s = JSON.parse(raw || 'null'); } catch (e) {}
    if (!s || typeof s !== 'object') return d;
    if (typeof s.fs === 'number' && s.fs >= 15 && s.fs <= 24) d.fs = Math.round(s.fs);
    if (s.pick && typeof s.pick === 'object') {
      ['q1', 'q2'].forEach(function (k) { if (OPT.indexOf(s.pick[k]) >= 0) d.pick[k] = s.pick[k]; });
    }
    if (s.strokes && typeof s.strokes === 'object') {
      ['b1', 'b2', 's3', 's4', 's5', 's8', 'bonus'].forEach(function (id) {
        if (Array.isArray(s.strokes[id])) {
          d.strokes[id] = s.strokes[id].filter(function (st) {
            return st && st.kind === 'pen' && Array.isArray(st.pts) && st.pts.length;
          });
        }
      });
    }
    d.submitted = !!s.submitted;
    if (typeof s.sentTime === 'string' && /^\d{2}:\d{2}$/.test(s.sentTime)) d.sentTime = s.sentTime;
    SUBJ.forEach(function (sq) {
      var id = sq.id;
      if (s.selfchk && Array.isArray(s.selfchk[id])) {
        for (var i = 0; i < d.selfchk[id].length; i++) d.selfchk[id][i] = !!s.selfchk[id][i];
      }
      if (s.rubric && Array.isArray(s.rubric[id])) {
        for (var j = 0; j < d.rubric[id].length; j++) {
          var v = s.rubric[id][j];
          d.rubric[id][j] = (v === 'o' || v === 't' || v === 'x') ? v : '';
        }
      }
      if (s.feedback && typeof s.feedback[id] === 'string') d.feedback[id] = s.feedback[id].slice(0, 500);
    });
    SHORT.forEach(function (sq) {
      var id = sq.id;
      if (sq.seeds && s.selfchk && Array.isArray(s.selfchk[id])) {
        for (var i = 0; i < d.selfchk[id].length; i++) d.selfchk[id][i] = !!s.selfchk[id][i];
      }
      if (s.rubric && Array.isArray(s.rubric[id])) {
        for (var j = 0; j < d.rubric[id].length; j++) {
          var v = s.rubric[id][j];
          d.rubric[id][j] = (v === 'o' || v === 't' || v === 'x') ? v : '';
        }
      }
      if (sq.seeds && s.feedback && typeof s.feedback[id] === 'string') d.feedback[id] = s.feedback[id].slice(0, 500);
    });
    if (s.bonus === '0' || s.bonus === '1' || s.bonus === '2' || s.bonus === '3') d.bonus = s.bonus;
    if (s.feedback && typeof s.feedback.bonus === 'string') d.feedback.bonus = s.feedback.bonus.slice(0, 500);
    // 사례 씨앗 선택 (없으면 -1 그대로 → 기존 저장 데이터 100% 호환)
    var si0 = parseInt(s.seedIdx, 10);
    if (si0 >= 0 && si0 <= 2) d.seedIdx = si0;
    // 재시험·보완 상태 (없으면 빈 값 그대로 → 기존 저장 데이터 100% 호환)
    d.retestUsed = !!s.retestUsed;
    if (s.retest && typeof s.retest === 'object') {
      if (s.retest.mcq && typeof s.retest.mcq === 'object') {
        Object.keys(s.retest.mcq).forEach(function (k) {
          if (/^q\d+$/.test(k) && (s.retest.mcq[k] === 'active' || s.retest.mcq[k] === 'done')) d.retest.mcq[k] = s.retest.mcq[k];
        });
      }
      if (s.retest.sub && typeof s.retest.sub === 'object') {
        Object.keys(s.retest.sub).forEach(function (sid) {
          var arr = s.retest.sub[sid];
          if (!Array.isArray(arr)) return;
          d.retest.sub[sid] = arr.map(function (x) {
            if (!x || typeof x !== 'object') return null;
            return {
              mode: (x.mode === 'missing' || x.mode === 'fix') ? x.mode : '',
              done: !!x.done,
              hint: typeof x.hint === 'string' ? x.hint.slice(0, 400) : ''
            };
          });
        });
      }
      if (s.retest.rewrite && typeof s.retest.rewrite === 'object') {
        Object.keys(s.retest.rewrite).forEach(function (k) {
          if (Array.isArray(s.retest.rewrite[k])) {
            d.retest.rewrite[k] = s.retest.rewrite[k].filter(function (st) {
              return st && st.kind === 'pen' && Array.isArray(st.pts) && st.pts.length;
            });
          }
        });
      }
    }
    return d;
  }
  var draftTabs = {};
  function loadTab(i) {
    TAB_IDX = i;
    T = TABS[i];
    MCQ = T.mcq;
    SHORT = T.short;
    SUBJ = T.subj;
    TOTALQ = MCQ.length + SHORT.length + SUBJ.length;
    ST = loadState(T.lsk);
  }
  function save() {
    try { localStorage.setItem(T.lsk, JSON.stringify(ST)); } catch (e) {}
    if (draftTabs[T.lsk]) draftTabs[T.lsk].changed();
    autoTouch();
  }
  function watchTab() {
    var key = T.lsk;
    if (!window.StudyDrafts || draftTabs[key]) return;
    draftTabs[key] = StudyDrafts.observe({
      id: '2-korean-' + key,
      legacyId: key === TABS[0].lsk
        ? /^2-korean-kor-[a-z]{4}-gwonri-v1$/
        : /^2-korean-kor-[a-z]{4}-picto-v1$/,
      active: function () { return T.lsk === key; },
      canApply: function () { return !hasActivePen(); },
      read: function () { return ST; },
      apply: function (draft) {
        localStorage.setItem(key, JSON.stringify(draft));
        if (T.lsk === key) { ST = loadState(key); renderRight(); autoTouch(); }
      },
      progress: function () { return { done: answeredCount(), total: TOTALQ, submitted: !!subAt(T.submitNo) }; }
    });
  }
  function strokesOf(id) {
    return (ST.strokes[id] || []).filter(function (s) { return s && s.kind === 'pen' && s.pts && s.pts.length; });
  }

  // ===== 시험형 채점 · 점수 계산 (기본 100점 + 선택 보너스 최대 +3점) =====
  var BONUS_MAX = 3;
  function selfVal(sid, i) { return !!(ST.selfchk[sid] && ST.selfchk[sid][i]); }
  function subjSelfCount(sid) {
    var a = ST.selfchk[sid] || [];
    var n = 0; for (var i = 0; i < a.length; i++) if (a[i]) n++;
    return n;
  }
  function rubricVal(sid, i) { return (ST.rubric[sid] && ST.rubric[sid][i]) || ''; }
  function rubricItemScore(w, v) {
    if (v === 'o') return w;
    if (v === 't') return Math.round(w / 2);
    return 0;
  }
  function subjScore(s) {
    var t = 0;
    s.rubric.forEach(function (r, i) { t += rubricItemScore(r.w, rubricVal(s.id, i)); });
    return t;
  }
  function subjScoredCount(s) {
    var n = 0;
    s.rubric.forEach(function (r, i) { if (rubricVal(s.id, i)) n++; });
    return n;
  }
  function anySubjScored() {
    return SUBJ.some(function (s) { return subjScoredCount(s) > 0; });
  }
  function subjTotal() {
    var t = 0; SUBJ.forEach(function (s) { t += subjScore(s); }); return t;
  }
  function anyShortScored() {
    return SHORT.some(function (s) { return subjScoredCount(s) > 0; });
  }
  function shortTotal() {
    var t = 0; SHORT.forEach(function (s) { t += subjScore(s); }); return t;
  }
  function mcqScore() {
    var t = 0;
    MCQ.forEach(function (q) { if (ST.pick[q.id] === q.ans) t += q.pts; });
    return t;
  }
  function mcqMax() { var t = 0; MCQ.forEach(function (q) { t += q.pts; }); return t; }
  function shortMax() { var t = 0; SHORT.forEach(function (s) { t += s.pts; }); return t; }
  function subjMax() { var t = 0; SUBJ.forEach(function (s) { t += s.pts; }); return t; }
  function bonusScore() {
    var v = parseInt(ST.bonus, 10);
    return (v >= 0 && v <= BONUS_MAX) ? v : 0;
  }
  function baseScore() { return mcqScore() + shortTotal() + subjTotal(); }
  function finalScore() { return Math.min(100, baseScore() + bonusScore()); }
  function bonusLabel(v) {
    if (v === 3) return '+3점 · 아주 잘 썼어요';
    if (v === 2) return '+2점 · 잘 썼어요';
    if (v === 1) return '+1점 · 떠올렸어요';
    return '0점 · 감점 없음';
  }
  function gradeLabel(w, v) {
    if (v === 'o') return '○ 충분 · ' + w + '/' + w + '점';
    if (v === 't') return '△ 보완 · ' + Math.round(w / 2) + '/' + w + '점';
    if (v === 'x') return '× 미포함 · 0/' + w + '점';
    return '대기';
  }
  function stripTags(s) {
    return String(s == null ? '' : s).replace(/<br\s*\/?>/gi, ' ').replace(/<\/div>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  }

  // ===== 95점 통과 기준 + 재시험·감점 보완 루프 =====
  var PASS_LINE = 95;
  var RTXT = {
    modeMissing: '누락(아예 안 씀)',
    modeFix: '틀림/보완 필요',
    missMsg: '아예 빠진 내용이에요! 기존 답에 이 부분만 덧붙여 쓰면 점수를 받을 수 있어요.',
    missLabel: '추가·수정한 답 쓰기',
    fixMsg: '조금만 더 고치면 돼! 아래 친절한 힌트를 보고, 왜 아쉬웠는지와 고쳐 쓴 답을 펜으로 써 보자.',
    hintLabel: '✍️ 친절 힌트 (아빠·선생님이 적어 주세요 · 자동 저장)',
    hintPh: '예: 어디가 아쉬운지, 어떤 방향으로 고치면 좋을지 친절하게 적어 주세요',
    fixC1: '① 내가 틀린(아쉬운) 이유 쓰기',
    fixC2: '② 고쳐 쓴 맞는 답',
    doneBtn: '보완 완료(점수 반영)',
    doneTag: '✅ 보완 완료 · 점수 반영됨',
    keepNote: '원래 쓴 답은 지워지지 않아! 보완 완료를 누르면 이 요소가 ○ 만점으로 바뀌어 점수에 바로 들어가.',
    doneNote: '보완한 답은 PNG 합본에도 함께 들어가.',
    areaNote: '감점된 부분을 다시 써서 95점을 넘기면 최종 통과야!',
    retryHelp: '👉 재시험·보완으로 95점을 넘겨도 최종 통과야! 천천히 다시 해 보자.',
    passNote: '한 번에 기준 95점을 넘겼어! 정말 잘했어! 🎉',
    retestPassNote: '다시 풀고 보완까지 해서 통과했어! 정말 잘했어! 🎉',
    progressNote: '모든 문항을 채점하면 통과인지 보완이 필요한지 알려 줄게. (통과 기준 95점)',
    mcRetryHelp: '틀린 문제는 <b>이 문제 다시 풀기</b>로 정답을 가리고 한 번 더 고를 수 있어. 맞히면 점수가 바로 올라가!',
    mcActiveHelp: '위 문제 카드에서 정답을 다시 골라 봐. (정답은 아직 가려 두었어!)',
    mcActiveWrong: '🔄 아직 정답이 아니야 — 정답은 아직 숨겨 두었어. 다시 골라 보자!',
    mcActiveFirst: '🔄 다시 풀기 — 정답을 가렸어! 다시 골라 보자!',
    mcDoneMsg: '🎉 다시 풀어 맞혔어! (+{pts}점 · 재시험)',
    mcDoneNote: '다시 풀기로 맞혔어! 이제 이 문항 점수가 합계에 들어갔어.',
    hintDefault: function (nm) { return '‘' + nm + '’ 부분이 조금 아쉬워요. 내가 쓴 답에서 이 부분을 어떻게 더 다듬으면 좋을지 다시 한번 생각하며 써 보자!'; }
  };

  function gradedMcqCount() {
    var n = 0; MCQ.forEach(function (q) { if (ST.pick[q.id] || ST.submitted) n++; }); return n;
  }
  function gradedShortCount() { var n = 0; SHORT.forEach(function (s) { n += subjScoredCount(s); }); return n; }
  function shortRubricMax() { var n = 0; SHORT.forEach(function (s) { n += s.rubric.length; }); return n; }
  function gradedSubjCount() { var n = 0; SUBJ.forEach(function (s) { n += subjScoredCount(s); }); return n; }
  function subjRubricMax() { var n = 0; SUBJ.forEach(function (s) { n += s.rubric.length; }); return n; }
  function gradedAllCount() { return gradedMcqCount() + gradedShortCount() + gradedSubjCount(); }
  function rubricAllCount() { return MCQ.length + shortRubricMax() + subjRubricMax(); }
  function allRequiredGraded() {
    return gradedMcqCount() === MCQ.length && gradedShortCount() === shortRubricMax() && gradedSubjCount() === subjRubricMax();
  }
  function passStatus() {
    if (!allRequiredGraded()) return { kind: 'progress', label: '채점 진행 중 · 통과 기준 ' + PASS_LINE + '점', remain: 0 };
    var tot = finalScore();
    if (tot >= PASS_LINE) {
      if (ST.retestUsed) return { kind: 'retestpass', label: '🎉 재시험 통과! (기준 ' + PASS_LINE + '점 달성)', remain: 0 };
      return { kind: 'pass', label: '🎉 통과! (기준 ' + PASS_LINE + '점 달성)', remain: 0 };
    }
    return { kind: 'retry', label: '🔁 보완 필요 · ' + PASS_LINE + '점까지 ' + (PASS_LINE - tot) + '점 남음', remain: PASS_LINE - tot };
  }
  function passKickText() {
    if (passStatus().kind === 'progress') return '통과 기준 ' + PASS_LINE + '점 · 채점 ' + gradedAllCount() + '/' + rubricAllCount() + '항목';
    return '통과 기준 ' + PASS_LINE + '점 · 현재 합계 ' + finalScore() + ' / 100점';
  }
  function passNoteHtml(st) {
    if (st.kind === 'retry') return RTXT.retryHelp;
    if (st.kind === 'retestpass') return RTXT.retestPassNote;
    if (st.kind === 'pass') return RTXT.passNote;
    return RTXT.progressNote;
  }
  function findItem(sid) {
    var f = null;
    SHORT.forEach(function (s) { if (s.id === sid) f = s; });
    SUBJ.forEach(function (s) { if (s.id === sid) f = s; });
    return f;
  }
  function retestEntry(sid, ri) {
    var arr = ST.retest.sub[sid];
    return (arr && arr[ri]) ? arr[ri] : null;
  }
  function ensureRetestEntry(sid, ri, defMode) {
    if (!Array.isArray(ST.retest.sub[sid])) ST.retest.sub[sid] = [];
    var e = ST.retest.sub[sid][ri];
    if (!e || typeof e !== 'object') e = ST.retest.sub[sid][ri] = { mode: '', done: false, hint: '' };
    if (!e.mode) e.mode = defMode || '';
    return e;
  }
  function defaultRetestMode(v) { return v === 'x' ? 'missing' : (v === 't' ? 'fix' : ''); }
  function retestModeOf(sid, ri) {
    var e = retestEntry(sid, ri), v = rubricVal(sid, ri);
    if (e && e.mode) return e.mode;
    return defaultRetestMode(v) || 'missing';
  }
  function rubricShortName(r) {
    var t = String(r.plain || stripTags(r.html)).split(' — ')[0].trim();
    if (t.length > 36) t = t.slice(0, 35) + '…';
    return t;
  }
  function defaultHintFor(sid, ri) {
    var s = findItem(sid); if (!s || !s.rubric[ri]) return '';
    return RTXT.hintDefault(rubricShortName(s.rubric[ri]));
  }
  function effectiveHint(sid, ri) {
    var e = retestEntry(sid, ri);
    if (e && e.hint) return e.hint;
    return defaultHintFor(sid, ri);
  }
  function rewriteStrokes(key) {
    return (ST.retest.rewrite[key] || []).filter(function (s) { return s && s.kind === 'pen' && s.pts && s.pts.length; });
  }
  function retryJumpLinksHtml() {
    var links = [];
    if (ST.submitted) {
      MCQ.forEach(function (q) {
        var p = ST.pick[q.id] || '', rs = ST.retest.mcq[q.id] || '';
        if (rs === 'done' || (p && p === q.ans)) return;
        links.push('<a class="rjl" href="#card_' + q.id + '" data-jump="card_' + q.id + '">🔄 ' + q.no + '번 객관식 다시 풀기</a>');
      });
    }
    SHORT.concat(SUBJ).forEach(function (s) {
      var isShort = SHORT.indexOf(s) >= 0;
      s.rubric.forEach(function (r, i) {
        var v = rubricVal(s.id, i), e = retestEntry(s.id, i);
        if (e && e.done) return;
        if (v === 't' || v === 'x') {
          var lbl = isShort ? ('서술형 ' + s.idx + ' · ' + s.no + '번') : (s.no + '번');
          links.push('<a class="rjl" href="#retry_' + s.id + '_' + i + '" data-jump="retry_' + s.id + '_' + i + '">🔁 ' + lbl + ' 요소 ' + (i + 1) + ' 보완하기</a>');
        }
      });
    });
    if (!links.length) return '';
    return '<span>바로 가기</span>' + links.join('');
  }
  function passBadgeHtml() {
    var st = passStatus();
    return '<div class="passbadge ' + st.kind + '" id="passBadge">'
      + '<div class="pbkick" id="pbKick">' + esc(passKickText()) + '</div>'
      + '<div class="pbmain" id="pbMain">' + esc(st.label) + '</div>'
      + '<div class="pbnote" id="pbNote">' + passNoteHtml(st) + '</div>'
      + '<div class="pblinks" id="pbLinks">' + retryJumpLinksHtml() + '</div>'
      + '</div>';
  }
  function refreshPassUI() {
    var box = document.getElementById('passBadge');
    if (!box) return;
    var st = passStatus();
    box.className = 'passbadge ' + st.kind;
    var k = document.getElementById('pbKick'); if (k) k.textContent = passKickText();
    var m = document.getElementById('pbMain'); if (m) m.textContent = st.label;
    var n = document.getElementById('pbNote'); if (n) n.innerHTML = passNoteHtml(st);
    var l = document.getElementById('pbLinks'); if (l) l.innerHTML = retryJumpLinksHtml();
  }
  function rewritePadHtml(key, label) {
    var l = String(label).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
    return '<div class="rwlab"><b>' + label + '</b><small>✏️ 펜으로만 써져요 · 손가락으로는 스크롤</small></div>'
      + '<div class="penwrap rwpen"><canvas id="cv_rw_' + key + '" role="img" aria-label="' + l + '"></canvas></div>'
      + '<div class="pentools rtools">'
      +   '<button type="button" data-rwact="pen" data-rwkey="' + key + '">✏️ 펜</button>'
      +   '<button type="button" data-rwact="erase" data-rwkey="' + key + '">🧽 지우개</button>'
      +   '<button type="button" data-rwact="undo" data-rwkey="' + key + '">↶ 되돌리기</button>'
      +   '<button type="button" data-rwact="clear" data-rwkey="' + key + '">전체 지우기</button>'
      +   penSizeChipsHtml()
      +   '<span class="pstat" id="stat_rw_' + key + '"></span>'
      + '</div>';
  }
  function retryBoxHtml(s, r, i, isShort, v, completed) {
    var sid = s.id, key = sid + '_' + i;
    var e = retestEntry(sid, i);
    var mode = completed ? ((e && e.mode) || defaultRetestMode(v) || 'missing') : retestModeOf(sid, i);
    var itemLbl = isShort ? ('서술형 ' + s.idx + ' · ' + s.no + '번') : (s.no + '번 · ' + s.tag);
    var nowTxt = completed ? ('✅ 보완 완료 · ○ ' + r.w + '/' + r.w + '점') : gradeLabel(r.w, v);
    var h = '<div class="retrybox' + (completed ? ' done' : '') + '" id="retry_' + key + '">';
    h += '<div class="rbhead"><span class="rbtag">🔁 감점 보완 · 다시 쓰기</span><b>' + itemLbl + ' · 요소 ' + (i + 1) + '</b>'
      + '<span class="rnow' + (completed ? ' ok' : (v === 'x' ? ' bad' : ' warn')) + '">' + nowTxt + '</span></div>';
    h += '<div class="rpart"><span class="rbi">' + (i + 1) + '</span><span class="rbt">' + r.html + '</span><span class="rbw">' + r.w + '점</span></div>';
    if (completed) {
      h += '<div class="rmsg okmsg">' + RTXT.doneTag + ' — 이 요소가 ○ ' + r.w + '/' + r.w + '점 만점으로 바뀌어 점수에 들어갔어요. ' + RTXT.doneNote + '</div>';
    } else if (mode === 'missing') {
      h += '<div class="rmsg missmsg">💛 ' + RTXT.missMsg + '</div>';
    } else {
      h += '<div class="rmsg fixmsg">🌱 ' + RTXT.fixMsg + '</div>';
    }
    h += '<div class="rmodes"><span class="rmlab">감점 이유</span>'
      + '<button type="button" class="rmode' + (mode === 'missing' ? ' on' : '') + '" data-rmode="missing" data-rsid="' + sid + '" data-ri="' + i + '">' + RTXT.modeMissing + '</button>'
      + '<button type="button" class="rmode' + (mode === 'fix' ? ' on' : '') + '" data-rmode="fix" data-rsid="' + sid + '" data-ri="' + i + '">' + RTXT.modeFix + '</button>'
      + '</div>';
    if (mode === 'missing') {
      h += rewritePadHtml(key + '_m1', RTXT.missLabel);
    } else {
      h += '<div class="rhintbox"><label class="fbn" for="rhint_' + key + '">' + RTXT.hintLabel + '</label>'
        + '<textarea id="rhint_' + key + '" class="rhint" data-rhint="1" data-rsid="' + sid + '" data-ri="' + i + '" placeholder="' + RTXT.hintPh + '">' + esc(effectiveHint(sid, i)) + '</textarea></div>';
      h += rewritePadHtml(key + '_f1', RTXT.fixC1);
      h += rewritePadHtml(key + '_f2', RTXT.fixC2);
    }
    if (!completed) h += '<div class="rbtns"><button type="button" class="rdonebtn" data-rdone="' + key + '">✅ ' + RTXT.doneBtn + '</button></div>';
    if (!completed) h += '<div class="rnote2">' + RTXT.keepNote + '</div>';
    h += '</div>';
    return h;
  }
  function retryAreaHtml() {
    var rows = '';
    SHORT.concat(SUBJ).forEach(function (s) {
      var isShort = SHORT.indexOf(s) >= 0;
      s.rubric.forEach(function (r, i) {
        var v = rubricVal(s.id, i), e = retestEntry(s.id, i);
        var completed = !!(e && e.done);
        var deducted = (v === 't' || v === 'x');
        if (!deducted && !completed) return;
        rows += retryBoxHtml(s, r, i, isShort, v, completed);
      });
    });
    if (ST.submitted) {
      MCQ.forEach(function (q) {
        var p = ST.pick[q.id] || '', rs = ST.retest.mcq[q.id] || '';
        var good = p && p === q.ans;
        if (rs === 'done') {
          rows += '<div class="retrybox done" id="retry_' + q.id + '">'
            + '<div class="rbhead"><span class="rbtag">🔄 객관식 재시험</span><b>' + q.no + '번</b><span class="rnow ok">✅ 다시 풀어 맞혔어요 · +' + q.pts + '점 (' + q.ans + ')</span></div>'
            + '<div class="rmsg okmsg">' + RTXT.mcDoneNote + '</div>'
            + '</div>';
        } else if (!good) {
          if (rs === 'active') {
            rows += '<div class="retrybox" id="retry_' + q.id + '">'
              + '<div class="rbhead"><span class="rbtag">🔄 객관식 재시험</span><b>' + q.no + '번</b><span class="rnow warn">🔄 다시 푸는 중</span></div>'
              + '<div class="rmsg fixmsg">' + RTXT.mcActiveHelp + '</div>'
              + '<div class="rbtns"><button type="button" class="rbtn" data-jump="card_' + q.id + '">⬆ ' + q.no + '번 문제로 가기</button></div>'
              + '</div>';
          } else {
            rows += '<div class="retrybox" id="retry_' + q.id + '">'
              + '<div class="rbhead"><span class="rbtag">🔄 객관식 재시험</span><b>' + q.no + '번</b><span class="rnow bad">' + (p ? ('✗ 내 답 ' + p + ' · +0점') : '안 고름 · +0점') + '</span></div>'
              + '<div class="rmsg">' + RTXT.mcRetryHelp + '</div>'
              + '<div class="rbtns"><button type="button" class="rbtn" data-mretry="' + q.id + '">🔄 이 문제 다시 풀기</button></div>'
              + '</div>';
          }
        }
      });
    }
    if (!rows) return '';
    return '<div class="retrywrap" id="retryWrap">'
      + '<div class="retryttl">🔁 감점 보완 · 다시 쓰기 <small>' + RTXT.areaNote + '</small></div>'
      + rows + '</div>';
  }
  function updateRetryPadUI(key) {
    var n = rewriteStrokes(key).length;
    var st = document.getElementById('stat_rw_' + key);
    if (st) st.textContent = n ? ('✍️ ' + n + '획 썼어요') : '아직 안 씀';
  }
  function initRewritePad(key, canvas) {
    if (!canvas) return;
    if (!Array.isArray(ST.retest.rewrite[key])) ST.retest.rewrite[key] = [];
    var id = 'rw_' + key;
    var pad = { id: id, canvas: canvas, cw: 0, ch: 0, dpr: 1, pid: null, erasing: false, eraseChanged: false };
    PADS[id] = pad;
    pad.redraw = function () {
      if (!canvas.width || !canvas.height) return;
      var ctx = canvas.getContext('2d');
      ctx.setTransform(pad.dpr, 0, 0, pad.dpr, 0, 0);
      ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, pad.cw, pad.ch);
      ctx.strokeStyle = '#e6ebf2'; ctx.lineWidth = 1;
      for (var yy = 44; yy < pad.ch - 8; yy += 44) { ctx.beginPath(); ctx.moveTo(0, yy + 0.5); ctx.lineTo(pad.cw, yy + 0.5); ctx.stroke(); }
      paintInk(ctx, rewriteStrokes(key), pad.cw, pad.ch);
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
    function arr() { if (!Array.isArray(ST.retest.rewrite[key])) ST.retest.rewrite[key] = []; return ST.retest.rewrite[key]; }
    function pos(e) { return padPos(e, canvas.getBoundingClientRect()); }
    function snap() { var hh = UNDO[id] = UNDO[id] || []; hh.push(arr().slice()); if (hh.length > 60) hh.shift(); }
    function eraseAt(p) {
      var r = canvas.getBoundingClientRect(), W = r.width || 1, H = r.height || 1;
      var keep = arr().filter(function (s) {
        var k = strokeK(s, W, H), px = p.u * k, py = p.v * k, pts = s.pts || [];
        for (var i = 0; i < pts.length; i++) {
          var a = pts[Math.max(0, i - 1)], b = pts[i];
          if (segDist(px, py, a.u * k, a.v * k, b.u * k, b.v * k) <= ERASE_R) return false;
        }
        return true;
      });
      if (keep.length !== arr().length) { ST.retest.rewrite[key] = keep; pad.eraseChanged = true; }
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
        arr().push({ kind: 'pen', color: '#111111', w: PEN_W, sw: penSizeMul(), ar: (r.width || 1) / (r.height || 1), pts: [p] });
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
      } else if (arr().length) {
        var curS = arr()[arr().length - 1];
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
      updateRetryPadUI(key);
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
    updateRetryPadUI(key);
  }
  function bindRetryArea() {
    var area = document.getElementById('retryArea');
    if (!area) return;
    area.querySelectorAll('[data-rmode]').forEach(function (bt) {
      bt.onclick = function () {
        var sid = bt.getAttribute('data-rsid'), ri = parseInt(bt.getAttribute('data-ri'), 10);
        var mode = bt.getAttribute('data-rmode');
        var e = ensureRetestEntry(sid, ri, mode);
        e.mode = mode;
        if (mode === 'fix' && !e.hint) e.hint = defaultHintFor(sid, ri);
        save();
        refreshRetryArea();
      };
    });
    area.querySelectorAll('[data-rdone]').forEach(function (bt) {
      bt.onclick = function () {
        var key = bt.getAttribute('data-rdone');
        var p = key.lastIndexOf('_');
        var sid = key.slice(0, p), ri = parseInt(key.slice(p + 1), 10);
        var s = findItem(sid); if (!s) return;
        var e = ensureRetestEntry(sid, ri, defaultRetestMode(rubricVal(sid, ri)) || 'missing');
        if (e.mode === 'fix' && !e.hint) e.hint = defaultHintFor(sid, ri);
        if (!ST.rubric[sid]) ST.rubric[sid] = [];
        ST.rubric[sid][ri] = 'o';
        e.done = true;
        ST.retestUsed = true;
        save();
        refreshRubricUI(sid, ri);
        refreshScores();
        refreshRetryArea();
        var box = document.getElementById('retry_' + key);
        if (box) { try { box.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (x) { box.scrollIntoView(); } }
      };
    });
    area.querySelectorAll('textarea[data-rhint]').forEach(function (ta) {
      ta.addEventListener('input', function () {
        var sid = ta.getAttribute('data-rsid'), ri = parseInt(ta.getAttribute('data-ri'), 10);
        var e = ensureRetestEntry(sid, ri, 'fix');
        e.hint = ta.value.slice(0, 400);
        save();
      });
    });
    area.querySelectorAll('.pentools [data-rwact]').forEach(function (bt) {
      bt.onclick = function () {
        var act = bt.getAttribute('data-rwact'), key = bt.getAttribute('data-rwkey');
        var pid = 'rw_' + key;
        if (act === 'pen') { MODE = 'pen'; syncMode(); }
        else if (act === 'erase') { MODE = 'erase'; syncMode(); }
        else if (act === 'undo') {
          var st = UNDO[pid]; if (!st || !st.length) return;
          ST.retest.rewrite[key] = st.pop().slice(); save();
          var pd = PADS[pid]; if (pd) pd.redraw();
          updateRetryPadUI(key);
        } else if (act === 'clear') {
          if (!rewriteStrokes(key).length) return;
          if (!confirm('이 칸을 전부 지울까요?')) return;
          var hh = UNDO[pid] = UNDO[pid] || []; hh.push((ST.retest.rewrite[key] || []).slice()); if (hh.length > 60) hh.shift();
          ST.retest.rewrite[key] = []; save();
          var pd2 = PADS[pid]; if (pd2) pd2.redraw();
          updateRetryPadUI(key);
        }
      };
    });
    area.querySelectorAll('canvas[id^="cv_rw_"]').forEach(function (cv) {
      initRewritePad(cv.id.slice(6), cv);
    });
    syncMode();
  }
  function refreshRetryArea() {
    finishPens();
    var area = document.getElementById('retryArea');
    if (!area) return;
    area.innerHTML = retryAreaHtml();
    bindRetryArea();
    refreshPassUI();
  }
  function jumpTo(id) {
    var el = document.getElementById(id);
    if (!el) return;
    try { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) { el.scrollIntoView(); }
  }
  function bindRightDelegation() {
    var rt = document.getElementById('right');
    if (!rt) return;
    rt.addEventListener('click', function (e) {
      var t = e.target;
      while (t && t !== rt && !(t.getAttribute && t.getAttribute('data-jump'))) t = t.parentNode;
      if (!t || t === rt) return;
      e.preventDefault();
      jumpTo(t.getAttribute('data-jump'));
    });
  }
  function retryRecordLines() {
    var out = [];
    MCQ.forEach(function (q) {
      var rsm = ST.retest.mcq[q.id] || '';
      if (rsm === 'done') out.push(q.no + '번 객관식 다시 풀기 성공 (+' + q.pts + '점)');
      else if (rsm === 'active') out.push(q.no + '번 객관식 다시 푸는 중');
    });
    SHORT.concat(SUBJ).forEach(function (s) {
      var isShort = SHORT.indexOf(s) >= 0;
      s.rubric.forEach(function (r, i) {
        var v = rubricVal(s.id, i), e = retestEntry(s.id, i);
        var done = !!(e && e.done);
        if (!done && v !== 't' && v !== 'x') return;
        var md = (e && e.mode) ? e.mode : (defaultRetestMode(v) || 'missing');
        var lbl = (isShort ? ('서술형 ' + s.idx + '(' + s.no + '번)') : (s.no + '번')) + ' 요소 ' + (i + 1);
        out.push(lbl + ' [' + (md === 'missing' ? '누락' : '틀림/보완 필요') + '] ' + (done ? '보완 완료' : '보완 진행 중'));
      });
    });
    return out;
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
  var RULE_STEP = 52;                // 옅은 줄 노트 선 간격(css px)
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

  // ===== 화면 뼈대 =====
  function skeleton() {
    var h = '<div class="kx mview-pass">'
      + '<div class="bar">'
      +   '<a class="home" href="home.html">← 주말 미션</a>'
      +   '<h1>📝 아똥이 국어 · 오늘 2지문</h1>'
      +   '<span class="tag" id="barTag">' + esc(T.barTag) + '</span>'
      +   '<span class="hbadge">95점 통과 · 100점+3</span>'
      + '</div>'
      + '<div class="tabbar" id="tabbar" role="tablist" aria-label="오늘의 지문 고르기">'
      +   '<button type="button" class="tabbtn" role="tab" data-tab="0" id="tabbtn_0">' + esc(TABS[0].tabLabel) + '</button>'
      +   '<button type="button" class="tabbtn" role="tab" data-tab="1" id="tabbtn_1">' + esc(TABS[1].tabLabel) + '</button>'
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
    root.innerHTML = h;
    document.getElementById('lscroll').innerHTML = leftHtml();

    document.querySelectorAll('.mswb').forEach(function (bt) {
      bt.onclick = function () { setMobileView(bt.getAttribute('data-view')); };
    });
    document.getElementById('fsDown').onclick = function () { setFontSize(ST.fs - 1); };
    document.getElementById('fsUp').onclick = function () { setFontSize(ST.fs + 1); };
    document.querySelectorAll('.tabbtn').forEach(function (bt) {
      bt.onclick = function () { switchTab(parseInt(bt.getAttribute('data-tab'), 10)); };
    });
    setFontSize(ST.fs);
  }

  function leftHtml() {
    var h = '<div class="phead">'
      + '<span class="tag big">' + esc(T.bigTag) + '</span>'
      + '<div class="pttl">' + esc(T.headTitle) + '</div>'
      + '</div>';
    h += '<div class="pbox">'
      + '<div class="pass">' + T.passage.map(function (p) { return '<p>' + p + '</p>'; }).join('') + '</div>'
      + '</div>';
    h += '<div class="lfoot">' + esc(T.sourceLine) + '</div>';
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

  function syncTabUI() {
    document.querySelectorAll('.tabbtn').forEach(function (bt) {
      var on = parseInt(bt.getAttribute('data-tab'), 10) === TAB_IDX;
      bt.classList.toggle('on', on);
      bt.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    var tg = document.getElementById('barTag');
    if (tg) tg.textContent = T.barTag;
  }

  function switchTab(i) {
    finishPens();
    if (i === TAB_IDX || !TABS[i]) return;
    var fs = ST.fs;
    if (lastPngUrl) { try { URL.revokeObjectURL(lastPngUrl); } catch (e) {} }
    lastPngUrl = null; expImgShown = false; subBusy = false; subErr = ''; subErrKey = '';
    if (draftTabs[T.lsk]) draftTabs[T.lsk].flush();
    autoFlushSwitch();
    loadTab(i);
    ST.fs = fs;
    watchTab();
    autoBootTab();
    try { localStorage.setItem(TABKEY, String(i)); } catch (e) {}
    document.getElementById('lscroll').innerHTML = leftHtml();
    setFontSize(ST.fs);
    renderRight();
    syncTabUI();
    var ls = document.getElementById('lscroll'); if (ls) ls.scrollTop = 0;
    var rt = document.getElementById('right'); if (rt) rt.scrollTop = 0;
  }

  // ===== 휴대폰: 지문 ↔ 문제 단일 화면 전환 (넓은 화면에서는 CSS로 숨겨 2단 그대로) =====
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

  // ===== 오른쪽(문제) 렌더 =====
  function answeredCount() {
    var n = 0;
    MCQ.forEach(function (q) { if (ST.pick[q.id] || ST.retest.mcq[q.id]) n++; });
    SHORT.forEach(function (s) { if (strokesOf(s.id).length) n++; });
    SUBJ.forEach(function (s) { if (strokesOf(s.id).length) n++; });
    return n;
  }

  function mcqHtml(q) {
    var pick = ST.pick[q.id] || '';
    var sub = !!ST.submitted;
    var rsm = ST.retest.mcq[q.id] || '';
    var retrying = sub && rsm === 'active';
    var retestDone = sub && rsm === 'done';
    var good = pick && pick === q.ans;
    var h = '<div class="card qcard" id="card_' + q.id + '">';
    h += '<div class="qhead"><span class="qno">' + q.no + '</span><span class="qtag">' + q.tag + '</span><span class="qpts">[' + q.pts + '점]</span>';
    if (sub && retestDone) h += '<span class="qm o">🎉 재시험 정답 +' + q.pts + '점</span>';
    else if (retrying) h += '<span class="qm none">🔄 다시 푸는 중</span>';
    else if (sub && pick) h += '<span class="qm ' + (good ? 'o">✓ 정답 +' + q.pts + '점' : 'x">✗ 오답 +0점') + '</span>';
    else if (sub) h += '<span class="qm none">안 고름 +0점</span>';
    h += '</div>';
    h += '<div class="qstem">' + q.stem + '</div>';
    if (q.bogi) h += '<div class="bogi"><div class="bogih">&lt;보 기&gt;</div><div class="bogit">' + esc(q.bogi) + '</div></div>';
    h += '<div class="opts">';
    q.opts.forEach(function (t, i) {
      var o = OPT[i];
      var cls = 'opt';
      if (pick === o) cls += ' sel';
      if (sub && !retrying) {
        if (o === q.ans) cls += ' ans';
        else if (pick === o) cls += ' bad';
      }
      h += '<button type="button" class="' + cls + '" data-q="' + q.id + '" data-o="' + o + '">'
        + '<span class="oc">' + o + '</span><span class="ot">' + t + '</span>';
      if (sub && !retrying && o === q.ans) h += '<span class="obadge okb">정답</span>';
      else if (sub && pick === o) h += '<span class="obadge nob">내 답</span>';
      h += '</button>';
    });
    h += '</div>';
    if (sub) {
      if (retrying) {
        if (pick) h += '<div class="expl ex"><b>' + RTXT.mcActiveWrong + '</b>위 선택지에서 다시 골라 보세요. 정답은 맞혔을 때 알려 줄게요.</div>';
        else h += '<div class="expl eo"><b>' + RTXT.mcActiveFirst + '</b>' + RTXT.mcActiveHelp + '</div>';
      } else if (retestDone) {
        h += '<div class="expl eo"><b>' + RTXT.mcDoneMsg.replace('{pts}', q.pts) + '</b>' + q.why + '</div>';
      } else if (good) {
        h += '<div class="expl eo"><b>⭕ 맞았어요! (+' + q.pts + '점)</b>' + q.why + '</div>';
      } else if (pick) {
        h += '<div class="expl ex"><b>✗ 다시 확인해 봐요 — 정답은 ' + q.ans + ' (+0점)</b>' + q.why + '</div>';
        h += '<div class="retryrow"><button type="button" class="rbtn" data-mretry="' + q.id + '">🔄 이 문제 다시 풀기</button><span class="rnote">정답을 가리고 한 번 더 고를 수 있어요</span></div>';
      } else {
        h += '<div class="expl ex"><b>✗ 안 고른 문제예요 — 정답은 ' + q.ans + ' (+0점)</b>' + q.why + '</div>';
        h += '<div class="retryrow"><button type="button" class="rbtn" data-mretry="' + q.id + '">🔄 이 문제 다시 풀기</button><span class="rnote">정답을 가리고 한 번 더 고를 수 있어요</span></div>';
      }
    }
    h += '</div>';
    return h;
  }

  function subjHtml(s) {
    var n = strokesOf(s.id).length;
    var scN = subjSelfCount(s.id), scM = s.rubric.length;
    var h = '<div class="card scard" id="card_' + s.id + '">';
    h += '<div class="qhead"><span class="qno sub">' + s.no + '</span><span class="qtag lit">' + s.tag + '</span>'
      + (s.sub ? '<span class="qtag">' + s.sub + '</span>' : '')
      + '<span class="qpts">[' + s.pts + '점]</span>'
      + '<span class="qms">'
      +   '<span class="qm sc' + (scN ? ' on' : '') + '" id="scbadge_' + s.id + '">자가 체크 ' + scN + '/' + scM + '</span>'
      +   '<span class="qm ' + (n ? 'o' : 'none') + '" id="badge_' + s.id + '">' + (n ? '✍️ 작성 완료' : '아직 안 씀') + '</span>'
      + '</span></div>';
    if (s.seeds && s.seeds.length) {
      h += '<div class="seedbox" role="radiogroup" aria-label="사례 씨앗 고르기">'
        + '<div class="seedh"><b>🌱 사례 씨앗</b><small>이 글과 가장 닮은 사례 하나를 눌러 고르세요 · 자동 저장</small></div><div class="seeds">';
      s.seeds.forEach(function (t, i) {
        var on = ST.seedIdx === i;
        var lk = (s.seedLinks && s.seedLinks[i]) || '';
        h += '<div class="seedrow" role="presentation">'
          + '<button type="button" class="seedbtn' + (on ? ' on' : '') + '" data-seed="' + i + '" role="radio" aria-checked="' + (on ? 'true' : 'false') + '">'
          + '<span class="seedn">' + (i + 1) + '</span><span class="seedt">' + esc(t) + '</span>'
          + (on ? '<span class="seedchk">✓ 고름</span>' : '') + '</button>'
          + (lk ? '<a class="seedlnk" href="' + esc(lk) + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(t) + ' 관련 기사 새 창에서 열기">📰 기사 ↗</a>' : '')
          + '</div>';
      });
      h += '</div></div>';
    }
    h += '<div class="qstem sp">' + s.prompt + '</div>';
    // 채점 요소 (요소마다 점수)
    h += '<div class="rubble"><div class="rbh"><span>📌 채점 요소</span><small>' + s.pts + '점 · 요소마다 점수가 따로 있어요</small></div><ol class="rblist">';
    var lastG = '';
    s.rubric.forEach(function (r, i) {
      if (r.g && r.g !== lastG) { h += '<li class="rbgrp">' + r.g + '</li>'; lastG = r.g; }
      h += '<li><div class="rbrow1"><span class="rbi">' + (i + 1) + '</span><span class="rbt">' + r.html + '</span><span class="rbw">' + r.w + '점</span></div>'
        + (r.ex ? '<div class="rbex"><b>예)</b>' + esc(r.ex) + '</div>' : '') + '</li>';
    });
    h += '</ol></div>';
    // 펜 전용 필기 칸 (논술형·서술형: 높이 1.5배·줄 간격 70% — .subjpen)
    h += '<div class="penwrap subjpen"><canvas id="cv_' + s.id + '" role="img" aria-label="' + s.no + '번 논술형 답안 칸"></canvas></div>';
    h += '<div class="pentools" data-tools="' + s.id + '">'
      + '<button type="button" data-act="pen" data-pad="' + s.id + '">✏️ 펜</button>'
      + '<button type="button" data-act="erase" data-pad="' + s.id + '">🧽 지우개</button>'
      + '<button type="button" data-act="undo" data-pad="' + s.id + '">↶ 되돌리기</button>'
      + '<button type="button" data-act="clear" data-pad="' + s.id + '">전체 지우기</button>'
      + penSizeChipsHtml()
      + '<span class="pstat" id="stat_' + s.id + '"></span>'
      + '</div>';
    h += '<div class="penhint">펜으로만 써져요 · 손가락으로는 위아래 스크롤</div>';
    // 제출 전 자가 체크
    h += '<div class="selfchk" data-sc="' + s.id + '">'
      + '<div class="sc-h"><b>제출 전 자가 체크</b><span id="scnt_' + s.id + '">자가 체크 ' + scN + '/' + scM + '</span></div>';
    s.rubric.forEach(function (r, i) {
      var on = selfVal(s.id, i);
      h += '<button type="button" class="sck' + (on ? ' on' : '') + '" data-sc="' + s.id + '" data-si="' + i + '" role="checkbox" aria-checked="' + (on ? 'true' : 'false') + '">'
        + '<span class="box">' + (on ? '☑' : '☐') + '</span>'
        + '<span class="sct"><b>요소 ' + (i + 1) + ' · ' + r.w + '점</b> ' + r.html + '</span>'
        + '</button>';
    });
    h += '</div>';
    h += '</div>';
    return h;
  }

  function shortPromptHtml(p) {
    return String(p).replace(/\((\d)점\)/g, '<span class="shpt">($1점)</span>');
  }

  function shortHtml(s) {
    var n = strokesOf(s.id).length;
    var seedCard = !!(s.seeds && s.seeds.length);
    var h = '<div class="card scard shcard" id="card_' + s.id + '">';
    if (seedCard) {
      // 사례 씨앗 카드(서술 3) — Section C에서 이동: 씨앗 고르기·📰 기사 링크·채점 요소·자가 체크까지 그대로 유지
      var scN = subjSelfCount(s.id), scM = s.rubric.length;
      h += '<div class="qhead"><span class="qno sh">' + s.no + '</span><span class="qtag lit">' + s.tag + '</span>'
        + '<span class="qpts">[' + s.pts + '점]</span>'
        + '<span class="qms">'
        +   '<span class="qm sc' + (scN ? ' on' : '') + '" id="scbadge_' + s.id + '">자가 체크 ' + scN + '/' + scM + '</span>'
        +   '<span class="qm ' + (n ? 'o' : 'none') + '" id="badge_' + s.id + '">' + (n ? '✍️ 작성 완료' : '아직 안 씀') + '</span>'
        + '</span></div>';
      h += '<div class="seedbox" role="radiogroup" aria-label="사례 씨앗 고르기">'
        + '<div class="seedh"><b>🌱 사례 씨앗</b><small>이 글과 가장 닮은 사례 하나를 눌러 고르세요 · 자동 저장</small></div><div class="seeds">';
      s.seeds.forEach(function (t, i) {
        var on = ST.seedIdx === i;
        var lk = (s.seedLinks && s.seedLinks[i]) || '';
        h += '<div class="seedrow" role="presentation">'
          + '<button type="button" class="seedbtn' + (on ? ' on' : '') + '" data-seed="' + i + '" role="radio" aria-checked="' + (on ? 'true' : 'false') + '">'
          + '<span class="seedn">' + (i + 1) + '</span><span class="seedt">' + esc(t) + '</span>'
          + (on ? '<span class="seedchk">✓ 고름</span>' : '') + '</button>'
          + (lk ? '<a class="seedlnk" href="' + esc(lk) + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(t) + ' 관련 기사 새 창에서 열기">📰 기사 ↗</a>' : '')
          + '</div>';
      });
      h += '</div></div>';
      h += '<div class="qstem sp">' + shortPromptHtml(s.prompt) + '</div>';
      h += '<div class="rubble"><div class="rbh"><span>📌 채점 요소</span><small>' + s.pts + '점 · 요소마다 점수가 따로 있어요</small></div><ol class="rblist">';
      s.rubric.forEach(function (r, i) {
        h += '<li><div class="rbrow1"><span class="rbi">' + (i + 1) + '</span><span class="rbt">' + r.html + '</span><span class="rbw">' + r.w + '점</span></div></li>';
      });
      h += '</ol></div>';
      h += '<div class="penwrap subjpen"><canvas id="cv_' + s.id + '" role="img" aria-label="' + s.no + '번 서술형 답안 칸"></canvas></div>';
      h += '<div class="pentools" data-tools="' + s.id + '">'
        + '<button type="button" data-act="pen" data-pad="' + s.id + '">✏️ 펜</button>'
        + '<button type="button" data-act="erase" data-pad="' + s.id + '">🧽 지우개</button>'
        + '<button type="button" data-act="undo" data-pad="' + s.id + '">↶ 되돌리기</button>'
        + '<button type="button" data-act="clear" data-pad="' + s.id + '">전체 지우기</button>'
        + penSizeChipsHtml()
        + '<span class="pstat" id="stat_' + s.id + '"></span>'
        + '</div>';
      h += '<div class="penhint">펜으로만 써져요 · 손가락으로는 위아래 스크롤</div>';
      h += '<div class="selfchk" data-sc="' + s.id + '">'
        + '<div class="sc-h"><b>제출 전 자가 체크</b><span id="scnt_' + s.id + '">자가 체크 ' + scN + '/' + scM + '</span></div>';
      s.rubric.forEach(function (r, i) {
        var on = selfVal(s.id, i);
        h += '<button type="button" class="sck' + (on ? ' on' : '') + '" data-sc="' + s.id + '" data-si="' + i + '" role="checkbox" aria-checked="' + (on ? 'true' : 'false') + '">'
          + '<span class="box">' + (on ? '☑' : '☐') + '</span>'
          + '<span class="sct"><b>요소 ' + (i + 1) + ' · ' + r.w + '점</b> ' + r.html + '</span>'
          + '</button>';
      });
      h += '</div>';
      h += '</div>';
      return h;
    }
    h += '<div class="qhead"><span class="qno sh">' + s.no + '</span><span class="qtag sh">서술형 ' + s.idx + '</span>'
      + '<span class="qpts">[' + s.pts + '점]</span>'
      + '<span class="qms">'
      +   '<span class="qm ' + (n ? 'o' : 'none') + '" id="badge_' + s.id + '">' + (n ? '✍️ 작성 완료' : '아직 안 씀') + '</span>'
      + '</span></div>';
    h += '<div class="qstem sp">' + shortPromptHtml(s.prompt) + '</div>';
    // 펜 전용 필기 칸 (루브릭·쓰는 법 상자 없이 문제와 답안 칸만 · 논술형과 같은 .subjpen: 높이 1.5배·줄 간격 70%)
    h += '<div class="penwrap subjpen"><canvas id="cv_' + s.id + '" role="img" aria-label="' + s.no + '번 서술형 답안 칸"></canvas></div>';
    h += '<div class="pentools" data-tools="' + s.id + '">'
      + '<button type="button" data-act="pen" data-pad="' + s.id + '">✏️ 펜</button>'
      + '<button type="button" data-act="erase" data-pad="' + s.id + '">🧽 지우개</button>'
      + '<button type="button" data-act="undo" data-pad="' + s.id + '">↶ 되돌리기</button>'
      + '<button type="button" data-act="clear" data-pad="' + s.id + '">전체 지우기</button>'
      + penSizeChipsHtml()
      + '<span class="pstat" id="stat_' + s.id + '"></span>'
      + '</div>';
    h += '<div class="penhint">펜으로만 써져요 · 손가락으로는 위아래 스크롤</div>';
    h += '</div>';
    return h;
  }

  function shortGradeHtml() {
    var h = '<div class="rbtable shtable" id="shtable">';
    h += '<div class="rbttl">✍️ 서술형 채점표 <small>(서술형 ' + shortMax() + '점 · ' + SHORT.map(function (s) { return s.pts; }).join(' + ') + '점)</small></div>';
    h += '<div class="rblegend">문제 안의 점수 부분마다 <b>○ 충분</b>(만점) / <b>△ 보완</b>(절반·반올림) / <b>× 미포함</b>(0점) · 같은 칩을 다시 누르면 <b>대기</b>로 돌아가요.</div>';
    SHORT.forEach(function (s) {
      var gN = subjScoredCount(s), gS = subjScore(s);
      var seedCard = !!(s.seeds && s.seeds.length);
      var ttl = seedCard ? String(s.tag).split(' · ').slice(1).join(' · ') : '';
      var scM = s.rubric.length, scN = subjSelfCount(s.id);
      h += '<div class="rbq" id="rbq_' + s.id + '">';
      h += '<div class="rbqh"><b>서술형 ' + s.idx + ' · ' + s.no + '번' + (ttl ? ' · ' + ttl : '') + '</b><span class="qpts">' + s.pts + '점</span>'
        + (seedCard ? '<span class="rbselfsum" id="rbselfsum_' + s.id + '">자가 체크 ' + scN + '/' + scM + '</span>' : '')
        + '<span class="rbsum" id="rbsum_' + s.id + '">' + (gN ? (gS + ' / ' + s.pts + '점') : ('채점 대기 / ' + s.pts + '점')) + '</span></div>';
      s.rubric.forEach(function (r, i) {
        var v = rubricVal(s.id, i), sc = selfVal(s.id, i);
        h += '<div class="rbrow" data-rq="' + s.id + '" data-ri="' + i + '">'
          + '<div class="rbe"><span class="rbi">' + (i + 1) + '</span><span class="rbt">' + r.html + '</span><span class="rbw">' + r.w + '점</span>'
          + (seedCard ? '<span class="rbself' + (sc ? ' on' : '') + '" id="rbself_' + s.id + '_' + i + '">자가 ' + (sc ? '✓' : '—') + '</span>' : '')
          + '</div>'
          + '<div class="rbctl"><span class="rbchips">'
          + '<button type="button" data-rq="' + s.id + '" data-ri="' + i + '" data-v="o" title="○ 충분 (만점)" aria-label="○ 충분"' + (v === 'o' ? ' class="on"' : '') + '>○</button>'
          + '<button type="button" data-rq="' + s.id + '" data-ri="' + i + '" data-v="t" title="△ 보완 (절반·반올림)" aria-label="△ 보완"' + (v === 't' ? ' class="on"' : '') + '>△</button>'
          + '<button type="button" data-rq="' + s.id + '" data-ri="' + i + '" data-v="x" title="× 미포함 (0점)" aria-label="× 미포함"' + (v === 'x' ? ' class="on"' : '') + '>×</button>'
          + '</span><span class="rstate' + (v ? ' on' : '') + '" id="rbstate_' + s.id + '_' + i + '">' + gradeLabel(r.w, v) + '</span></div>'
          + '</div>';
      });
      if (seedCard && ST.submitted) h += '<div class="rexp rbexp"><b>해설 · 이렇게 쓰면 좋아요</b>' + s.guide + '</div>';
      if (seedCard) h += '<div class="rbfb"><label class="fbn" for="fb_' + s.id + '">✍️ 피드백 코멘트 (입력하면 자동 저장)</label>'
        + '<textarea id="fb_' + s.id + '" data-fb="' + s.id + '" placeholder="아빠·선생님 한 줄 피드백을 적어 주세요 (자동 저장)">' + esc(ST.feedback[s.id] || '') + '</textarea></div>';
      h += '</div>';
    });
    h += '</div>';
    return h;
  }

  function rubricTableHtml() {
    var h = '<div class="rbtable" id="rbtable">';
    h += '<div class="rbttl">🧮 논술형 채점표 <small>(논술형 ' + subjMax() + '점 · 요소마다 부분점수)</small></div>';
    h += '<div class="rbguide">💡 요소 1개 빠지면 부분감점 · 자가 체크 vs 실제 채점 비교</div>';
    h += '<div class="rblegend">채점 기준: <b>○ 충분</b>(만점) / <b>△ 보완</b>(절반·반올림) / <b>× 미포함</b>(0점) · 같은 칩을 다시 누르면 <b>대기</b>로 돌아가요.</div>';
    SUBJ.forEach(function (s) {
      var scM = s.rubric.length, scN = subjSelfCount(s.id);
      var gN = subjScoredCount(s), gS = subjScore(s);
      h += '<div class="rbq" id="rbq_' + s.id + '">';
      h += '<div class="rbqh"><b>' + s.no + '번 · ' + s.tag + (s.sub ? ' (' + s.sub + ')' : '') + '</b><span class="qpts">' + s.pts + '점</span>'
        + '<span class="rbselfsum" id="rbselfsum_' + s.id + '">자가 체크 ' + scN + '/' + scM + '</span>'
        + '<span class="rbsum" id="rbsum_' + s.id + '">' + (gN ? (gS + ' / ' + s.pts + '점') : ('채점 대기 / ' + s.pts + '점')) + '</span></div>';
      var lastG = '';
      s.rubric.forEach(function (r, i) {
        if (r.g && r.g !== lastG) { h += '<div class="rbgrp">' + r.g + '</div>'; lastG = r.g; }
        var v = rubricVal(s.id, i), sc = selfVal(s.id, i);
        h += '<div class="rbrow" data-rq="' + s.id + '" data-ri="' + i + '">'
          + '<div class="rbe"><span class="rbi">' + (i + 1) + '</span><span class="rbt">' + r.html + '</span><span class="rbw">' + r.w + '점</span>'
          + '<span class="rbself' + (sc ? ' on' : '') + '" id="rbself_' + s.id + '_' + i + '">자가 ' + (sc ? '✓' : '—') + '</span></div>'
          + '<div class="rbctl"><span class="rbchips">'
          + '<button type="button" data-rq="' + s.id + '" data-ri="' + i + '" data-v="o" title="○ 충분 (만점)" aria-label="○ 충분"' + (v === 'o' ? ' class="on"' : '') + '>○</button>'
          + '<button type="button" data-rq="' + s.id + '" data-ri="' + i + '" data-v="t" title="△ 보완 (절반·반올림)" aria-label="△ 보완"' + (v === 't' ? ' class="on"' : '') + '>△</button>'
          + '<button type="button" data-rq="' + s.id + '" data-ri="' + i + '" data-v="x" title="× 미포함 (0점)" aria-label="× 미포함"' + (v === 'x' ? ' class="on"' : '') + '>×</button>'
          + '</span><span class="rstate' + (v ? ' on' : '') + '" id="rbstate_' + s.id + '_' + i + '">' + gradeLabel(r.w, v) + '</span></div>'
          + '</div>';
      });
      if (ST.submitted) h += '<div class="rexp rbexp"><b>해설 · 이렇게 쓰면 좋아요</b>' + s.guide + '</div>';
      h += '<div class="rbfb"><label class="fbn" for="fb_' + s.id + '">✍️ 피드백 코멘트 (입력하면 자동 저장)</label>'
        + '<textarea id="fb_' + s.id + '" data-fb="' + s.id + '" placeholder="아빠·선생님 한 줄 피드백을 적어 주세요 (자동 저장)">' + esc(ST.feedback[s.id] || '') + '</textarea></div>';
      h += '</div>';
    });
    h += '<div class="rbq" id="rbq_bonus">'
      + '<div class="rbqh"><b>★ 보너스 · 학교나 집에서 본 장면</b><span class="qpts">최대 +3점</span><span class="rbsum" id="rbsum_bonus">+' + bonusScore() + ' / 3점</span></div>'
      + '<div class="rblegend">안 써도 감점 없어요. 잘 썼다고 생각되면 <b>0 / +1 / +2 / +3</b> 중 하나를 고르세요. (같은 칩을 다시 누르면 대기로 돌아가요)</div>'
      + '<div class="rbctl"><span class="rbchips bonuschips">'
      + [0, 1, 2, 3].map(function (n) {
          return '<button type="button" data-bonus="' + n + '"' + ((ST.bonus !== '' && bonusScore() === n) ? ' class="on"' : '') + '>' + (n === 0 ? '0' : '+' + n) + '</button>';
        }).join('')
      + '</span><span class="rstate' + (ST.bonus !== '' ? ' on' : '') + '" id="bonusState">' + (ST.bonus !== '' ? bonusLabel(bonusScore()) : '대기') + '</span></div>'
      + (ST.submitted ? '<div class="rexp rbexp"><b>보너스 기준</b>+3 학교·동네·뉴스의 비슷한 사례가 구체적이고 닮은 점 + 내 생각까지 다 들어감 · +2 사례와 닮은 점은 맞으나 내 생각이 짧음 · +1 사례만 가볍게 적음 · 0 비워 둠(감점 없음) 또는 지문과 무관</div>' : '')
      + '<div class="rbfb"><label class="fbn" for="fb_bonus">✍️ 피드백 코멘트 (입력하면 자동 저장)</label>'
      + '<textarea id="fb_bonus" data-fb="bonus" placeholder="아빠·선생님 한 줄 피드백을 적어 주세요 (자동 저장)">' + esc(ST.feedback.bonus || '') + '</textarea></div>'
      + '</div>';
    h += '</div>';
    return h;
  }

  function bonusHtml() {
    var n = strokesOf('bonus').length;
    var h = '<div class="card scard bncard" id="card_bonus">';
    h += '<div class="qhead"><span class="qno bn">★</span><span class="qtag bn">보너스 · 학교나 집에서 본 장면</span><span class="qpts">최대 +3점</span>'
      + '<span class="qms"><span class="qm ' + (n ? 'o' : 'none') + '" id="badge_bonus">' + (n ? '✍️ 작성 완료' : '아직 안 씀 · 비워도 OK') + '</span></span></div>';
    h += '<div class="bnnote">선택 · 안 써도 감점 없음 (잘 쓰면 최대 +3점)</div>';
    h += '<div class="qstem sp">' + BONUS_PROMPT + '</div>';
    h += '<div class="penwrap"><canvas id="cv_bonus" role="img" aria-label="선택 보너스 답안 칸"></canvas></div>';
    h += '<div class="pentools" data-tools="bonus">'
      + '<button type="button" data-act="pen" data-pad="bonus">✏️ 펜</button>'
      + '<button type="button" data-act="erase" data-pad="bonus">🧽 지우개</button>'
      + '<button type="button" data-act="undo" data-pad="bonus">↶ 되돌리기</button>'
      + '<button type="button" data-act="clear" data-pad="bonus">전체 지우기</button>'
      + penSizeChipsHtml()
      + '<span class="pstat" id="stat_bonus"></span>'
      + '</div>';
    h += '<div class="penhint">펜으로만 써져요 · 손가락으로는 위아래 스크롤</div>';
    h += '</div>';
    return h;
  }

  function refreshBonusUI() {
    document.querySelectorAll('.bonuschips button').forEach(function (b) {
      b.classList.toggle('on', ST.bonus !== '' && b.getAttribute('data-bonus') === String(bonusScore()));
    });
    var stEl = document.getElementById('bonusState');
    if (stEl) {
      stEl.className = 'rstate' + (ST.bonus !== '' ? ' on' : '');
      stEl.textContent = ST.bonus !== '' ? bonusLabel(bonusScore()) : '대기';
    }
    var rb = document.getElementById('rbsum_bonus');
    if (rb) rb.textContent = '+' + bonusScore() + ' / 3점';
  }

  function resultHtml() {
    var subAny = anySubjScored(), shAny = anyShortScored(), scoredAny = (subAny || shAny);
    var sdone = SUBJ.filter(function (s) { return strokesOf(s.id).length > 0; }).length;
    var shdone = SHORT.filter(function (s) { return strokesOf(s.id).length > 0; }).length;
    var bdone = strokesOf('bonus').length > 0;
    var h = '<div class="result" id="result">';
    h += '<div class="scorebar">'
      + '<div class="sbox"><span>객관식</span><b id="scObj">' + mcqScore() + ' / ' + mcqMax() + '점</b></div>'
      + '<div class="sbox"><span>서술형</span><b id="scShort">' + (shAny ? shortTotal() + ' / ' + shortMax() + '점' : '채점 대기 / ' + shortMax() + '점') + '</b></div>'
      + '<div class="sbox"><span>논술형</span><b id="scSub">' + (subAny ? subjTotal() + ' / ' + subjMax() + '점' : '채점 대기 / ' + subjMax() + '점') + '</b></div>'
      + '<div class="sbox"><span>기본</span><b id="scBase">' + (scoredAny ? baseScore() + ' / 100점' : '채점 대기 / 100점') + '</b></div>'
      + '<div class="sbox"><span>보너스</span><b id="scBonus">+' + bonusScore() + ' / 3점</b></div>'
      + '<div class="sbox tot"><span>합계 (기본 + 보너스)</span><b id="scTot">' + (scoredAny ? finalScore() + ' / 100점' : '채점 대기 / 100점') + '</b></div>'
      + '</div>';
    h += '<div class="tnote">※ 객관식 ' + mcqMax() + '점 + 서술형 ' + shortMax() + '점 + 논술형 ' + subjMax() + '점 = 기본 100점 · 선택 보너스 최대 +3점을 더한 <b>합계</b>(최대 100점) · ○ 만점 / △ 절반(반올림) / × 0점 · <b>통과 기준 95점</b>(재시험·보완 가능)</div>';
    h += passBadgeHtml();
    h += '<div id="retryArea">' + retryAreaHtml() + '</div>';
    if (ST.submitted) {
      var rows = '', expls = '';
      MCQ.forEach(function (q) {
        var p = ST.pick[q.id] || '';
        var good = p === q.ans;
        rows += '<div class="rrow ' + (good ? 'ok' : 'no') + '"><span class="rn">' + q.no + '번<small>' + q.pts + '점</small></span>'
          + '<span class="rp">' + (p ? '내 답 ' + p : '안 고름') + '</span>'
          + '<span class="rc">' + (good ? '✓ 맞음 (+' + q.pts + '점)' : '✗ 정답 ' + q.ans + ' (+0점)') + '</span></div>';
        expls += '<div class="rexp ' + (good ? 'ok' : 'no') + '"><b>' + q.no + '번 해설 · 정답 ' + q.ans
          + (good ? '' : (p ? ' (내 답 ' + p + ')' : ' (안 고름)')) + '</b>' + q.why + '</div>';
      });
      h += '<div class="rbig"><span>객관식 즉시 채점 결과</span><b class="' + (mcqScore() === mcqMax() ? 'allok' : '') + '">' + mcqScore() + ' / ' + mcqMax() + '점</b></div>';
      h += rows;
      h += '<div class="rexps">' + expls + '</div>';
      h += '<div class="rsubj">서술형: ' + SHORT.length + '문항 중 <b>' + shdone + '문항</b> 작성 ✍️ · 논술형: ' + SUBJ.length + '문항 중 <b>' + sdone + '문항</b> 작성 ✍️ · 선택 보너스: <b>' + (bdone ? '작성 ✍️' : '비움') + '</b> — 아래 채점표에서 ○ / △ / ×로 채점해 보세요.</div>';
    } else {
      h += '<div class="rpending">‘채점 · 결과 보기’를 누르면 객관식 정답과 문항별 해설이 열리고 결과가 저장돼요. 서술형·논술형은 아래 채점표에서 ○ / △ / ×로 바로 채점할 수 있어요. (현재 서술형 ' + SHORT.length + '문항 중 <b>' + shdone + '문항</b>, 논술형 ' + SUBJ.length + '문항 중 <b>' + sdone + '문항</b> 작성 ✍️ · 선택 보너스 <b>' + (bdone ? '작성 ✍️' : '비움') + '</b>)</div>';
    }
    h += shortGradeHtml();
    h += rubricTableHtml();
    h += '</div>';
    return h;
  }

  function submitHtml() {
    var h = '<div class="card fcard" id="rescard">';
    h += '<div class="ftitle">📊 채점 · 피드백 결과 카드</div>';
    h += '<div class="fdesc">객관식 ' + MCQ.length + '문항(' + mcqMax() + '점)은 고르는 즉시, 서술형 ' + SHORT.length + '문항(' + shortMax() + '점)과 논술형 ' + SUBJ.length + '문항(' + subjMax() + '점)은 아래 채점표에서 ○ / △ / ×로 채점하면 바로 계산돼요. 선택 보너스(+3점)는 쓴 경우에만 0 / +1 / +2 / +3 중에서 골라 주세요.</div>';
    h += '<div class="fmiss" id="fmiss"></div>';
    h += '<button type="button" class="go" id="btnGrade">' + (ST.submitted ? '↻ 다시 채점 · 결과 새로 보기' : '채점 · 결과 보기') + '</button>';
    h += resultHtml();
    h += '<button type="button" class="go gray" id="btnPng">🖼️ 내 답안 이미지(PNG) 합쳐서 저장 / 확인</button>';
    h += '<div id="expArea"></div>';
    h += '<div class="fnote">답안은 이 기기에 자동저장돼요. 기기 간 저장을 연결하면 다른 기기에서도 이어 쓸 수 있어요.</div>';
    h += '</div>';
    return h;
  }

  // ===== 📸 서버에 저장된 아진 손글씨 (API2 읽기 전용) =====
  // 이 기기의 localStorage 답안과 별개로, 시트에 올라가 있는 가장 최신 손글씨 사진을 읽어서 보여 준다.
  // 다른 기기(재일 님 아이패드)에서 열어도 20초마다 새 행을 조용히 확인하고, 행 번호(img)가 바뀐 때만 다시 받는다.
  // ※ 읽기(api=status·api=img)만 한다 — 자동 업로드(-진행임시)를 부르지 않는다.
  var API2 = 'https://script.google.com/macros/s/AKfycbz8HaUPKFXRrZ0OZKoX0hB1u_I_VtUnN4cDZztOqoRAzgO-KvjzowN3KOcXoLFbk7NS/exec';
  var SV = { slot: '', keys: [], idx: null, cache: {}, dim: {}, probe: {}, loading: {}, fail: {}, busy: false, timer: null, visHooked: false, min: false, status: 'idle', gridFor: '' };
  function svAliases(no) {
    var a = [no];
    if (/^국어아똥이/.test(no)) a.push(no.replace(/^국어아똥이/, '국어아진'));
    else if (/^국어아진/.test(no)) a.push(no.replace(/^국어아진/, '국어아똥이'));
    return a;
  }
  function svTimeText(t) {
    var m = /^(\d{4})-(\d\d)-(\d\d) (\d\d):(\d\d)/.exec(String(t || ''));
    return m ? (+m[2]) + '/' + (+m[3]) + ' ' + m[4] + ':' + m[5] : String(t || '');
  }
  function svCap(e) { return '아진 손글씨 · ' + svTimeText(e.t) + (e.tmp ? ' · 임시 저장' : ' · 제출본'); }
  // 이 지문(submitNo와 옛 별명)으로 올라온 줄 중 사진(img 행 번호)이 있는 가장 최신 한 줄을 고른다.
  function svPickRows(rows) {
    var best = null;
    (rows || []).forEach(function (r) {
      if (!r || !r.no || !r.t || !r.img) return;
      var no = String(r.no), tmp = /-진행임시$/.test(no), base = no.replace(/-진행임시$/, '');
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
    SV.slot = no; SV.keys = svAliases(no); SV.idx = null; SV.status = 'idle'; SV.gridFor = '';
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
      + '<div class="svhead"><span class="svt">📸 서버에 저장된 아진 손글씨 보기</span>'
      + '<span class="svcap" id="svCap"></span>'
      + '<button type="button" class="svtog" id="svTog" aria-expanded="true">접기 ▴</button></div>'
      + '<div class="svbody" id="svBody">'
      + '<div class="svst" id="svSt">서버에 올라온 손글씨를 확인하는 중…</div>'
      + '<div class="svgrid" id="svGrid" role="group" aria-label="아진이가 서버에 올린 손글씨 답안 미리보기"></div>'
      + '<div class="svhint" id="svHint" style="display:none">🔍 누르면 크게 보기</div>'
      + '</div></div>';
  }
  // 세로로 긴 합본 답안지를 3~4칸으로 나눠 나란히 놓아(접은 쪽지처럼) 전체를 한눈에 보여 준다.
  function svDrawGrid() {
    var g = document.getElementById('svGrid'); if (!g) return;
    var e = SV.idx; if (!e) return;
    var src = SV.cache[e.img]; if (!src) return;
    var dim = SV.dim[e.img];
    if (!dim) {
      if (!SV.probe[e.img]) {
        SV.probe[e.img] = 1;
        var pr = new Image();
        pr.onload = function () { SV.dim[e.img] = { w: pr.naturalWidth || 1000, h: pr.naturalHeight || 3000 }; svPaint(); };
        pr.onerror = function () { SV.dim[e.img] = { w: 1000, h: 3000 }; svPaint(); };
        pr.src = src;
      }
      return;
    }
    var gw = g.clientWidth;
    if (!gw) return; // 접혀 있으면 펼칠 때 다시 그린다
    var ratio = dim.h / dim.w;
    var n = Math.max(1, Math.min(5, Math.ceil(ratio / 1.35)));
    var gf = e.img + '|' + n + '|' + gw;
    if (SV.gridFor === gf && g.children.length) return;
    SV.gridFor = gf;
    var tileW = (gw - (n - 1) * 4) / n, tileH = Math.round(tileW * ratio / n);
    var h = '';
    for (var i = 0; i < n; i++) {
      h += '<button type="button" class="svtile" aria-label="아진 손글씨 사진 크게 보기">'
        + '<img src="' + src + '" alt="아진 손글씨 답안 미리보기" style="width:' + (n * 100) + '%;left:' + (-i * 100) + '%">'
        + '</button>';
    }
    g.innerHTML = h;
    g.style.height = tileH + 'px';
  }
  function svPaint() {
    var box = document.getElementById('svCard'); if (!box) return;
    var cap = document.getElementById('svCap'), st = document.getElementById('svSt'), g = document.getElementById('svGrid'), hint = document.getElementById('svHint');
    var body = document.getElementById('svBody'), tog = document.getElementById('svTog');
    if (tog) { tog.textContent = SV.min ? '펼치기 ▾' : '접기 ▴'; tog.setAttribute('aria-expanded', SV.min ? 'false' : 'true'); }
    if (body) body.style.display = SV.min ? 'none' : 'block';
    if (!SV.idx) {
      box.className = 'svcard svempty';
      if (cap) cap.textContent = '';
      if (g) { g.innerHTML = ''; g.style.height = '0px'; }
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
      if (g) g.style.display = 'flex';
      if (hint) hint.style.display = SV.min ? 'none' : 'block';
      svDrawGrid();
    } else {
      if (g) { g.innerHTML = ''; g.style.height = '0px'; }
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
      + '<div class="svscr"><img alt="아진이가 서버에 올린 손글씨 답안 크게 보기" src="' + SV.cache[e.img] + '"></div></div>';
    document.body.appendChild(ov);
    function close() { ov.remove(); document.removeEventListener('keydown', onKey); }
    function onKey(ev) { if (ev.key === 'Escape') close(); }
    ov.querySelector('.svclose').onclick = close;
    ov.addEventListener('click', function (ev) { if (ev.target === ov) close(); });
    document.addEventListener('keydown', onKey);
  }
  function svBind() {
    var g = document.getElementById('svGrid'), tog = document.getElementById('svTog');
    if (g) g.onclick = function (ev) { if (ev.target && ev.target.closest && ev.target.closest('.svtile')) svZoom(); };
    if (tog) tog.onclick = function () { SV.min = !SV.min; svPaint(); };
    svPaint();
  }

  function renderRight() {
    finishPens();
    svStartTab(T.submitNo);
    var rt = document.getElementById('right');
    if (!rt) return;
    var y = rt.scrollTop;
    var done = answeredCount();
    var h = '';
    h += '<div class="rprog" id="rprog"><div class="rprogtop"><b>진행 · 자동 저장됨 · 기본 100점 + 보너스 3점</b><span id="progTxt">' + done + ' / ' + TOTALQ + ' 완료</span></div>'
      + '<div class="pbar"><i id="pfill" style="width:' + Math.round(done / TOTALQ * 100) + '%"></i></div>' + autoStatHtml() + '</div>';
    h += svHtml();

    h += '<div class="sect"><span class="sectn">Section A</span><b>객관식 ' + MCQ.length + '문항 (' + mcqMax() + '점)</b><small>수능형 5지선다 — 각 5점</small></div>';
    MCQ.forEach(function (q) { h += mcqHtml(q); });

    h += '<div class="sect"><span class="sectn">Section B</span><b>서술형 ' + SHORT.length + '문항 (' + shortMax() + '점)</b><small>' + SHORT.map(function (s) { return s.pts; }).join(' + ') + '점 · 문제 안의 점수 부분을 넣어 펜으로 답 쓰기</small></div>';
    SHORT.forEach(function (s) { h += shortHtml(s); });

    h += '<div class="sect"><span class="sectn">Section C</span><b>논술형 ' + SUBJ.length + '문항 (' + subjMax() + '점)</b><small>' + SUBJ.map(function (s) { return s.pts; }).join(' + ') + '점</small></div>';
    SUBJ.forEach(function (s) { h += subjHtml(s); });

    h += '<div class="sect"><span class="sectn">선택 보너스</span><b>학교나 집에서 본 장면 (+3점 · 선택)</b><small>안 써도 감점 없음 · 잘 쓰면 최대 +3점 보너스</small></div>';
    h += bonusHtml();

    h += submitHtml();
    rt.innerHTML = h;

    // 선택지 버튼 (객관식 재시험 중이면 정답을 가린 채 다시 고르기)
    rt.querySelectorAll('.opt').forEach(function (bt) {
      bt.onclick = function () {
        var qid = bt.getAttribute('data-q'), o = bt.getAttribute('data-o');
        var q = null; MCQ.forEach(function (x) { if (x.id === qid) q = x; });
        var rsm = ST.retest.mcq[qid] || '';
        if (ST.submitted && rsm && rsm !== 'done') {
          ST.pick[qid] = o;
          if (q && o === q.ans) { ST.retest.mcq[qid] = 'done'; ST.retestUsed = true; }
          else { ST.retest.mcq[qid] = 'active'; }
          save();
          renderRight();
          return;
        }
        ST.pick[qid] = (ST.pick[qid] === o) ? '' : o;
        save();
        renderRight();
      };
    });
    // 객관식 다시 풀기 버튼 (카드 안 + 재시험 체크리스트 양쪽)
    rt.querySelectorAll('[data-mretry]').forEach(function (bt) {
      bt.onclick = function () {
        var qid = bt.getAttribute('data-mretry');
        ST.pick[qid] = '';
        ST.retest.mcq[qid] = 'active';
        save();
        renderRight();
        var c = document.getElementById('card_' + qid);
        if (c) { try { c.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) { c.scrollIntoView(); } }
      };
    });
    // 사례 씨앗 고르기 (선택은 자동 저장)
    rt.querySelectorAll('.seedbtn').forEach(function (bt) {
      bt.onclick = function () {
        var i = parseInt(bt.getAttribute('data-seed'), 10);
        ST.seedIdx = (ST.seedIdx === i) ? -1 : i;
        save();
        renderRight();
      };
    });
    // 관련 기사 링크는 씨앗 선택을 건드리지 않음
    rt.querySelectorAll('.seedlnk').forEach(function (a) {
      a.addEventListener('click', function (ev) { ev.stopPropagation(); });
    });
    // 채점 버튼
    var bg = document.getElementById('btnGrade');
    if (bg) bg.onclick = onGrade;
    // PNG 버튼 · 제출 영역
    var bp = document.getElementById('btnPng');
    if (bp) bp.onclick = onPng;
    renderExpArea();
    // 필기 칸·도구
    PADS = {};
    SHORT.forEach(function (s) { initPad(s.id); });
    SUBJ.forEach(function (s) { initPad(s.id); });
    initPad('bonus');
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
    // 자가 체크 체크박스
    rt.querySelectorAll('.sck').forEach(function (bt) {
      bt.onclick = function () {
        var sid = bt.getAttribute('data-sc'), si = parseInt(bt.getAttribute('data-si'), 10);
        if (!ST.selfchk[sid]) ST.selfchk[sid] = [];
        ST.selfchk[sid][si] = !ST.selfchk[sid][si];
        save();
        refreshSelfUI(sid);
      };
    });
    // 채점 ○ / △ / × 칩 (△·×면 감점 보완 상자 자동 표시)
    rt.querySelectorAll('.rbchips button[data-rq]').forEach(function (bt) {
      bt.onclick = function () {
        var sid = bt.getAttribute('data-rq'), ri = parseInt(bt.getAttribute('data-ri'), 10), v = bt.getAttribute('data-v');
        if (!ST.rubric[sid]) ST.rubric[sid] = [];
        var prev = ST.rubric[sid][ri] || '';
        var nv = (prev === v) ? '' : v;
        ST.rubric[sid][ri] = nv;
        if (nv === 't' || nv === 'x') {
          var e = ensureRetestEntry(sid, ri, defaultRetestMode(nv));
          if (prev !== nv) { e.mode = defaultRetestMode(nv); e.done = false; }
          if (!e.mode) e.mode = defaultRetestMode(nv);
          if (e.mode === 'fix' && !e.hint) e.hint = defaultHintFor(sid, ri);
        } else {
          var e2 = retestEntry(sid, ri);
          if (e2 && e2.done) e2.done = false;
        }
        save();
        refreshRubricUI(sid, ri);
        refreshScores();
        refreshRetryArea();
      };
    });
    // 선택 보너스 0 / +1 / +2 / +3 칩
    rt.querySelectorAll('.bonuschips button').forEach(function (bt) {
      bt.onclick = function () {
        var n = bt.getAttribute('data-bonus');
        ST.bonus = (ST.bonus === n) ? '' : n;
        save();
        refreshBonusUI();
        refreshScores();
      };
    });
    // 피드백 코멘트 자동 저장
    rt.querySelectorAll('.rbfb textarea').forEach(function (ta) {
      ta.addEventListener('input', function () {
        var sid = ta.getAttribute('data-fb');
        ST.feedback[sid] = ta.value;
        save();
      });
    });
    syncMode();
    SHORT.forEach(function (s) { updatePadUI(s.id); if (s.seeds && s.seeds.length) refreshSelfUI(s.id); });
    SUBJ.forEach(function (s) { updatePadUI(s.id); refreshSelfUI(s.id); });
    updatePadUI('bonus');
    refreshBonusUI();
    refreshScores();
    updateProgress();
    bindRetryArea();
    svBind();
    rt.scrollTop = y;
  }

  function syncMode() {
    document.querySelectorAll('.pentools [data-act="pen"], .pentools [data-rwact="pen"]').forEach(function (b) { b.classList.toggle('on', MODE === 'pen'); });
    document.querySelectorAll('.pentools [data-act="erase"], .pentools [data-rwact="erase"]').forEach(function (b) { b.classList.toggle('on', MODE === 'erase'); });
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

  function refreshSelfUI(sid) {
    var arr = ST.selfchk[sid] || [];
    var n = subjSelfCount(sid), m = arr.length;
    document.querySelectorAll('.sck[data-sc="' + sid + '"]').forEach(function (bt) {
      var i = parseInt(bt.getAttribute('data-si'), 10);
      var on = !!arr[i];
      bt.classList.toggle('on', on);
      bt.setAttribute('aria-checked', on ? 'true' : 'false');
      var bx = bt.querySelector('.box'); if (bx) bx.textContent = on ? '☑' : '☐';
    });
    var b = document.getElementById('scbadge_' + sid);
    if (b) { b.textContent = '자가 체크 ' + n + '/' + m; b.classList.toggle('on', n > 0); }
    var c = document.getElementById('scnt_' + sid);
    if (c) c.textContent = '자가 체크 ' + n + '/' + m;
    var cs = document.getElementById('rbselfsum_' + sid);
    if (cs) cs.textContent = '자가 체크 ' + n + '/' + m;
    for (var i = 0; i < m; i++) {
      var el = document.getElementById('rbself_' + sid + '_' + i);
      if (el) {
        el.textContent = '자가 ' + (arr[i] ? '✓' : '—');
        el.className = 'rbself' + (arr[i] ? ' on' : '');
      }
    }
  }

  function refreshRubricUI(sid, ri) {
    var s = null;
    SUBJ.forEach(function (x) { if (x.id === sid) s = x; });
    SHORT.forEach(function (x) { if (x.id === sid) s = x; });
    if (!s) return;
    var r = s.rubric[ri], v = rubricVal(sid, ri);
    var row = document.querySelector('.rbrow[data-rq="' + sid + '"][data-ri="' + ri + '"]');
    if (row) {
      row.querySelectorAll('.rbchips button').forEach(function (b) {
        b.classList.toggle('on', b.getAttribute('data-v') === v);
      });
    }
    var stEl = document.getElementById('rbstate_' + sid + '_' + ri);
    if (stEl) {
      stEl.className = 'rstate' + (v ? ' on' : '');
      stEl.textContent = gradeLabel(r.w, v);
    }
  }

  function refreshScores() {
    var subAny = anySubjScored(), shAny = anyShortScored(), scoredAny = (subAny || shAny);
    var o = document.getElementById('scObj'); if (o) o.textContent = mcqScore() + ' / ' + mcqMax() + '점';
    var sh = document.getElementById('scShort');
    if (sh) sh.textContent = shAny ? (shortTotal() + ' / ' + shortMax() + '점') : '채점 대기 / ' + shortMax() + '점';
    var sb = document.getElementById('scSub');
    if (sb) sb.textContent = subAny ? (subjTotal() + ' / ' + subjMax() + '점') : '채점 대기 / ' + subjMax() + '점';
    var bs = document.getElementById('scBase');
    if (bs) bs.textContent = scoredAny ? (baseScore() + ' / 100점') : '채점 대기 / 100점';
    var bn = document.getElementById('scBonus');
    if (bn) bn.textContent = '+' + bonusScore() + ' / 3점';
    var tt = document.getElementById('scTot');
    if (tt) tt.textContent = scoredAny ? (finalScore() + ' / 100점') : '채점 대기 / 100점';
    SHORT.forEach(function (s) {
      var n = subjScoredCount(s), got = subjScore(s);
      var el = document.getElementById('rbsum_' + s.id);
      if (el) el.textContent = n ? (got + ' / ' + s.pts + '점') : ('채점 대기 / ' + s.pts + '점');
    });
    SUBJ.forEach(function (s) {
      var n = subjScoredCount(s), got = subjScore(s);
      var rbs = document.getElementById('rbsum_' + s.id);
      if (rbs) rbs.textContent = n ? (got + ' / ' + s.pts + '점') : ('채점 대기 / ' + s.pts + '점');
    });
    var rb = document.getElementById('rbsum_bonus');
    if (rb) rb.textContent = '+' + bonusScore() + ' / 3점';
    refreshPassUI();
  }

  function updateProgress() {
    var n = answeredCount();
    var t = document.getElementById('progTxt'); if (t) t.textContent = n + ' / ' + TOTALQ + ' 완료';
    var f = document.getElementById('pfill'); if (f) f.style.width = Math.round(n / TOTALQ * 100) + '%';
    var m = document.getElementById('fmiss');
    if (m) {
      var miss = [];
      MCQ.forEach(function (q) { if (!ST.pick[q.id]) miss.push(q.no + '번'); });
      SHORT.forEach(function (s) { if (!strokesOf(s.id).length) miss.push(s.no + '번'); });
      SUBJ.forEach(function (s) { if (!strokesOf(s.id).length) miss.push(s.no + '번'); });
      m.textContent = miss.length ? ('남은 문제: ' + miss.join(', ')) : (TOTALQ + '문항 모두 풀었어요! 🎉');
    }
  }

  // ===== 필기 칸 초기화 =====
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

  // ===== 채점 =====
  function onGrade() {
    var miss = [];
    MCQ.forEach(function (q) { if (!ST.pick[q.id]) miss.push(q.no + '번'); });
    SHORT.forEach(function (s) { if (!strokesOf(s.id).length) miss.push(s.no + '번'); });
    SUBJ.forEach(function (s) { if (!strokesOf(s.id).length) miss.push(s.no + '번'); });
    if (miss.length && !ST.submitted) {
      if (!confirm('아직 안 푼 문제가 있어요: ' + miss.join(', ') + '\n\n그래도 채점하고 결과를 볼까요?')) return;
    }
    ST.submitted = true; save();
    renderRight();
    var r = document.getElementById('result');
    if (r) { try { r.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) { r.scrollIntoView(); } }
  }

  // ===== 답안 PNG 합본 · 제출 =====
  var lastPngUrl = null;
  var expImgShown = false;           // 미리보기 이미지 표시 여부
  var subBusy = false;               // 제출 POST 진행 중
  var subErr = '';                   // 마지막 제출 오류 메시지
  var subErrKey = '';                // 오류가 난 제출 번호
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
    function addStrokeBox(sid) {
      var strokes = strokesOf(sid);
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
      y += box.h + 14;
      var fb = (ST.feedback[sid] || '').trim();
      if (fb) {
        var fl = wrapLines(scratch, '피드백: ' + fb, W - PX * 2, '20px ' + F);
        items.push({ t: 'text', lines: fl, font: '20px ' + F, color: '#1e5b35', lh: 28, y: y });
        y += fl.length * 28 + 4;
      }
      y += 22;
    }
    function addRetryStrokeBox(key, label) {
      var strokes = rewriteStrokes(key);
      addText(label, '19px ' + F, '#5a6577', 26, 2);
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
        var aw = W - PX * 2 - 40, mh = 280;
        var k = Math.min(aw / bw, mh / bh, 560);
        box.k = k; box.minU = minU; box.minV = minV; box.strokes = strokes;
        box.dw = bw * k; box.aw = aw;
        box.h = Math.max(110, Math.round(bh * k + 50));
      }
      items.push(box);
      y += box.h + 10;
    }
    function addPad(s, isShort) {
      var gN = subjScoredCount(s), gS = subjScore(s);
      var scLbl = gN ? (gS + ' / ' + s.pts + '점') : ('채점 대기 / ' + s.pts + '점');
      var headTxt = isShort ? ('서술형 ' + s.idx + ' · ' + s.no + '번  [' + scLbl + ']')
        : (s.no + '번 · ' + s.tag + (s.sub ? ' (' + s.sub + ')' : '') + '  [' + scLbl + ']');
      var seedCard = isShort && !!(s.seeds && s.seeds.length);
      items.push({ t: 'head', text: headTxt, y: y });
      y += 42;
      if (s.seeds && s.seeds.length) {
        addText('🌱 사례 씨앗 (하나 고르기)', 'bold 20px ' + F, '#1e6b3a', 28, 2);
        s.seeds.forEach(function (st, si) {
          var sel = (ST.seedIdx === si);
          addText((si + 1) + '. ' + st + (sel ? '   ◀ 선택' : ''), (sel ? 'bold ' : '') + '19px ' + F, sel ? '#1e6b3a' : '#5a6577', 26, 0);
        });
        addText((ST.seedIdx >= 0 && ST.seedIdx < s.seeds.length) ? ('🌱 고른 사례: ' + (ST.seedIdx + 1) + '. ' + s.seeds[ST.seedIdx]) : '🌱 고른 사례: 고르지 않음', 'bold 20px ' + F, '#1e6b3a', 28, 8);
      }
      var lines = wrapLines(scratch, isShort ? s.prompt : stripTags(s.prompt), W - PX * 2, '23px ' + F);
      items.push({ t: 'text', lines: lines, font: '23px ' + F, color: '#33405a', lh: 33, y: y });
      y += lines.length * 33 + 10;
      var lastG = '';
      s.rubric.forEach(function (r, i) {
        if (r.g && r.g !== lastG) {
          var gl0 = wrapLines(scratch, '[' + r.g + ']', W - PX * 2, 'bold 20px ' + F);
          items.push({ t: 'text', lines: gl0, font: 'bold 20px ' + F, color: '#b0305a', lh: 27, y: y });
          y += gl0.length * 27 + 1;
          lastG = r.g;
        }
        var v = rubricVal(s.id, i), sc = selfVal(s.id, i);
        var gl = v === 'o' ? ('○ 충분 (' + r.w + '/' + r.w + '점)')
          : v === 't' ? ('△ 보완 (' + Math.round(r.w / 2) + '/' + r.w + '점)')
          : v === 'x' ? ('× 미포함 (0/' + r.w + '점)') : '채점 대기';
        var lineTxt = (isShort && !seedCard)
          ? ('요소 ' + (i + 1) + ' [' + r.w + '점] ' + r.html + '  —  채점 ' + gl)
          : ('채점 요소 ' + (i + 1) + ' [' + r.w + '점] ' + (r.plain || stripTags(r.html)) + '  —  자가 ' + (sc ? '✓' : '—') + ' · 채점 ' + gl);
        var rl = wrapLines(scratch, lineTxt, W - PX * 2, '20px ' + F);
        var col = v === 'o' ? '#1e6b3a' : v === 't' ? '#8a5a00' : v === 'x' ? '#9c1f1f' : '#5a6577';
        items.push({ t: 'text', lines: rl, font: '20px ' + F, color: col, lh: 27, y: y });
        y += rl.length * 27 + 2;
      });
      y += 8;
      addStrokeBox(s.id);
      s.rubric.forEach(function (r, i) {
        var v = rubricVal(s.id, i), e = retestEntry(s.id, i);
        var done = !!(e && e.done);
        if (!done && v !== 't' && v !== 'x') return;
        var md = (e && e.mode) ? e.mode : (defaultRetestMode(v) || 'missing');
        var stTxt = done ? ('보완 완료 (○ ' + r.w + '/' + r.w + '점 반영)') : '보완 진행 중 (점수 반영 전)';
        addText('🔁 감점 보완 · 요소 ' + (i + 1) + ' [' + (md === 'missing' ? '누락(아예 안 씀)' : '틀림/보완 필요') + '] — ' + stTxt, 'bold 20px ' + F, '#7a4b00', 28, 2);
        if (md === 'fix') {
          var ht = (e && e.hint) ? e.hint : defaultHintFor(s.id, i);
          var hl = wrapLines(scratch, '친절 힌트: ' + (ht || '(없음)'), W - PX * 2, '20px ' + F);
          items.push({ t: 'text', lines: hl, font: '20px ' + F, color: '#1e5b35', lh: 28, y: y });
          y += hl.length * 28 + 4;
          addRetryStrokeBox(s.id + '_' + i + '_f1', '① 내가 틀린(아쉬운) 이유');
          addRetryStrokeBox(s.id + '_' + i + '_f2', '② 고쳐 쓴 맞는 답');
        } else {
          addRetryStrokeBox(s.id + '_' + i + '_m1', '추가·수정한 답');
        }
        y += 8;
      });
    }
    function addBonusPad() {
      var scLbl = '+' + bonusScore() + ' / 3점';
      items.push({ t: 'head', text: '★ 보너스 · 학교나 집에서 본 장면  [' + scLbl + ' · 선택]', y: y });
      y += 42;
      var lines = wrapLines(scratch, BONUS_PROMPT, W - PX * 2, '23px ' + F);
      items.push({ t: 'text', lines: lines, font: '23px ' + F, color: '#33405a', lh: 33, y: y });
      y += lines.length * 33 + 10;
      var gl = ST.bonus !== '' ? bonusLabel(bonusScore()) : '채점 안 함 (안 써도 감점 없음)';
      var glines = wrapLines(scratch, '보너스 채점: ' + gl, W - PX * 2, '20px ' + F);
      var gcol = ST.bonus !== '' ? '#8a5a00' : '#5a6577';
      items.push({ t: 'text', lines: glines, font: '20px ' + F, color: gcol, lh: 27, y: y });
      y += glines.length * 27 + 2 + 8;
      addStrokeBox('bonus');
    }

    addText(T.pngTitle, 'bold 32px ' + F, '#1d2430', 44, 6);
    addText('내 손글씨 답안 (서술형 3~5번 · 논술형 6~8번 · 선택 보너스) · 기본 100점 + 보너스 3점 · ' + fmtNow(), '21px ' + F, '#5a6577', 30, 10);
    var subAny = anySubjScored(), shAny = anyShortScored(), scoredAny = (subAny || shAny);
    addText('객관식 점수: ' + mcqScore() + ' / ' + mcqMax() + '점   ·   서술형 점수: ' + (shAny ? (shortTotal() + ' / ' + shortMax() + '점') : '채점 대기 / ' + shortMax() + '점'), 'bold 24px ' + F, '#2d5bb8', 36, 0);
    addText('논술형 점수: ' + (subAny ? (subjTotal() + ' / ' + subjMax() + '점') : '채점 대기 / ' + subjMax() + '점')
      + '   ·   기본: ' + (scoredAny ? (baseScore() + ' / 100점') : '채점 대기 / 100점')
      + '   ·   보너스: +' + bonusScore() + ' / 3점', 'bold 24px ' + F, '#2d5bb8', 36, 0);
    addText('합계 (기본 + 보너스): ' + (scoredAny ? (finalScore() + ' / 100점') : '채점 대기 / 100점'), 'bold 24px ' + F, '#b0305a', 36, 6);
    var pst = passStatus();
    var pcol = (pst.kind === 'pass' || pst.kind === 'retestpass') ? '#1e6b3a' : (pst.kind === 'retry' ? '#9a5b00' : '#5a6577');
    addText('판정: ' + pst.label + (pst.kind === 'retry' ? ' — 재시험·보완으로 95점을 넘겨도 최종 통과!' : ''), 'bold 26px ' + F, pcol, 36, 6);
    var objParts = [];
    MCQ.forEach(function (q) {
      var p = ST.pick[q.id] || '', g = p === q.ans;
      var rsm = ST.retest.mcq[q.id] || '';
      objParts.push(q.no + '번 ' + (p || '안 고름') + (g ? (' ✓ 정답 +' + q.pts + '점') : (' ✗ 정답 ' + q.ans + ' +0점')) + (rsm === 'done' ? ' (재시험)' : (rsm === 'active' ? ' (재시험 중)' : '')));
    });
    addText('객관식 ' + MCQ.length + '문항: ' + objParts.join('  ·  '), '21px ' + F, '#33405a', 32, 6);
    var rr = retryRecordLines();
    if (rr.length) addText('재시험·보완 기록: ' + rr.join(' · '), '20px ' + F, '#7a4b00', 28, 6);
    addText('채점 기준: ○ 충분 = 만점 · △ 보완 = 절반(반올림) · × 미포함 = 0점 · 요소 1개 빠지면 부분감점 · 선택 보너스는 0 / +1 / +2 / +3점(안 써도 감점 없음)', '19px ' + F, '#5a6577', 28, 16);

    SHORT.forEach(function (s) { addPad(s, true); });
    SUBJ.forEach(function (s) { addPad(s, false); });
    addBonusPad();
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
  function pngFname() { return '국어_아똥이_' + T.fileTag + '_답안_' + ymd() + '.png'; }
  // 제출 완료 시각은 지문(제출 번호)마다 기기에 저장 → 새로고침해도 ✅ 표시 유지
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
  // 합본 캔버스 → 제출용 데이터 URL (작으면 PNG, 크면 JPEG 0.88 → 품질·크기를 낮춰 ~1.8MB 아래로)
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
    var anyStroke = SHORT.concat(SUBJ).some(function (s) { return strokesOf(s.id).length > 0; }) || strokesOf('bonus').length > 0;
    if (!anyStroke) { alert('아직 손글씨로 쓴 답안이 없어요. 서술형 3~5번·논술형 6~8번·선택 보너스 칸에 먼저 써 줘.'); return null; }
    return buildCombinedPng();
  }
  function expAreaHtml() {
    var no = T.submitNo, fname = pngFname(), at = subAt(no);
    var stat;
    if (subBusy) stat = '<div class="substat busy" id="subStat">⏳ 전송 중…</div>';
    else if (subErr && subErrKey === no) stat = '<div class="substat err" id="subStat">⚠️ 제출 실패: ' + esc(subErr) + ' — 잠시 뒤 다시 눌러 주세요.</div>';
    else if (at) stat = '<div class="substat ok" id="subStat">✅ 제출 완료! (' + esc(at) + ')</div>';
    else stat = '<div class="substat" id="subStat">아직 제출 전 · 버튼을 누르면 손글씨 답안을 이미지로 만들어 선생님께 보내요.</div>';
    var pngCtl = lastPngUrl
      ? '<a class="go dlbtn" id="dlPng" href="' + lastPngUrl + '" download="' + fname + '">⬇︎ PNG 저장 (' + fname + ')</a>'
      : '<button type="button" class="go dlbtn" id="dlPng">⬇︎ PNG 저장 (' + fname + ')</button>';
    return '<div class="expwrap">'
      + '<div class="expbar">'
      +   '<button type="button" class="go subbtn" id="btnSubmit"' + (subBusy ? ' disabled' : '') + '>' + (subBusy ? '⏳ 전송 중…' : '📤 제출하기 (선생님께 전송)') + '</button>'
      +   pngCtl
      + '</div>'
      + stat
      + (expImgShown && lastPngUrl
          ? '<img class="expimg" id="expImg" src="' + lastPngUrl + '" alt="서술형·논술형 손글씨 답안 합본">'
            + '<div class="penhint">아이패드에서는 이미지를 길게 눌러 ‘사진 앱에 저장’을 눌러도 돼요. 안 쓰고 비운 칸은 “아직 쓰지 않음”으로 들어가요.</div>'
          : '')
      + '</div>';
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
    var area = document.getElementById('expArea');
    if (!area) return;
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
    var no = T.submitNo;
    subBusy = true; subErr = ''; subErrKey = '';
    renderExpArea();
    var dataUrl = '';
    try { dataUrl = canvasDataUrlForSubmit(c); } catch (e) { dataUrl = ''; }
    if (!dataUrl || dataUrl.indexOf('data:image/') !== 0) {
      subBusy = false; subErr = '이미지를 만들지 못했어요'; subErrKey = no;
      renderExpArea(); return;
    }
    fetch(SUBMIT_API, {
      method: 'POST', credentials: 'omit', redirect: 'follow',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ lesson: SUBMIT_LESSON, note: T.submitNote, answers: [{ no: no, data: dataUrl }] })
    })
      .then(function (r) { return r.json(); })
      .then(function (res) {
        if (!res || !res.ok) throw new Error(res && res.error ? res.error : '알 수 없는 오류');
        var sentTime = setSubAt(no);
        if (T.submitNo === no) { ST.sentTime = sentTime; save(); autoNoteSubmitted(no); }
        subBusy = false; subErr = ''; subErrKey = '';
        renderExpArea();
        var wrap = document.getElementById('expArea');
        if (wrap && wrap.scrollIntoView) { try { wrap.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (e) {} }
      })
      .catch(function (err) {
        subBusy = false;
        subErr = String(err && err.message ? err.message : (err || '네트워크 오류')).slice(0, 120);
        subErrKey = no;
        renderExpArea();
      });
  }

  // ===== ☁️ 실시간 자동 업로드 (-진행임시) =====
  // 답 선택·자가체크·필기 획이 바뀌면 6초 뒤 합본 PNG를 선생님 드라이브·시트에 '-진행임시'로 자동 전송한다.
  // 대시보드(home-dash.js)가 20초마다 이 줄을 읽어 진행 사진 카드로 보여 준다. 📤 제출하기(최종 제출)는 그대로.
  var AUTO_DELAY = 6000;           // 입력이 멈춘 뒤 올리기까지 기다리는 시간(연속 입력 중 과다 업로드 방지)
  var AUTO_RETRY = 12000;          // 전송 실패 뒤 다시 시도하는 간격
  var AUTO_STORE = 'sp-korauto-';  // 제출 번호(지문)마다 마지막으로 올린 상태 해시·시각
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
    // 글자 크기(fs)·최종 제출 표시(sentTime·submitted)처럼 답안 내용이 아닌 값은 빼고 비교한다.
    var o = {};
    Object.keys(ST).forEach(function (k) { if (k !== 'fs' && k !== 'sentTime' && k !== 'submitted') o[k] = ST[k]; });
    var s = autoStable(o), h = 2166136261;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = (h + ((h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24))) >>> 0; }
    return h.toString(16) + ':' + s.length;
  }
  function autoHasContent() {
    for (var k in ST.pick) if (ST.pick[k]) return true;
    for (var id in ST.strokes) if (strokesOf(id).length) return true;
    for (var sid in ST.selfchk) { var a = ST.selfchk[sid] || []; for (var i = 0; i < a.length; i++) if (a[i]) return true; }
    for (var sid2 in ST.rubric) { var b = ST.rubric[sid2] || []; for (var j = 0; j < b.length; j++) if (b[j]) return true; }
    for (var sid3 in ST.feedback) if (ST.feedback[sid3]) return true;
    if (ST.retestUsed) return true;
    for (var k2 in ST.retest.mcq) if (ST.retest.mcq[k2]) return true;
    return false;
  }
  // save() 가 불릴 때마다 호출: 지난번에 올린 상태와 다를 때만 6초 디바운스 예약(연속 입력 중 과다 업로드 방지)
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
  // 지문(탭) 전환 직전: 아직 못 올린 변경이 있으면 기다리지 않고 지금 올린다(다른 지문 상태가 섞이지 않게).
  function autoFlushSwitch() {
    if (autoTimer) { clearTimeout(autoTimer); autoTimer = null; autoUpload(); }
  }
  // 화면을 숨기거나 닫을 때: 디바운스를 기다리지 않고 바로 올린다.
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
  // 최종 제출 성공: 같은 내용을 '-진행임시'로 또 올리지 않게 예약을 지우고 방금 올린 상태로 기록
  function autoNoteSubmitted(no) {
    if (autoTimer) { clearTimeout(autoTimer); autoTimer = null; }
    var at = hhmmNow();
    autoWriteLast(no, autoSigNow(), at);
    if (T && T.submitNo === no) autoSetView('ok', at);
  }

  // ===== 스타일 (kor-kice.js v2와 동일 + 탭·보기 상자) =====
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
    '.svgrid{display:flex;gap:4px;margin-top:5px;width:100%}',
    '.svtile{position:relative;flex:1 1 0;min-width:0;height:100%;overflow:hidden;border:1px solid #dde3ec;border-radius:8px;background:#fff;padding:0;margin:0;cursor:zoom-in;font:inherit}',
    '.svtile img{position:absolute;top:0;display:block;max-width:none;height:auto;pointer-events:none}',
    '.svhint{font-size:11.5px;font-weight:700;color:#7a8499;margin-top:3px;text-align:right}',
    '.svov{position:fixed;inset:0;background:rgba(20,30,60,.78);z-index:90;display:flex;align-items:center;justify-content:center;padding:10px}',
    '.svbox{background:#fff;border-radius:14px;width:min(940px,100%);max-height:100%;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 10px 40px rgba(0,0,0,.35)}',
    '.svtop{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 12px;border-bottom:1px solid #e4e8f0;flex:0 0 auto}',
    '.svcap2{font-size:14px;font-weight:800;color:#33405a}',
    '.svclose{border:0;background:#e4e8f0;border-radius:10px;padding:8px 12px;font-size:14px;font-weight:800;font-family:inherit}',
    '.svscr{overflow-y:auto;-webkit-overflow-scrolling:touch;background:#f3f5f9;flex:1 1 auto;min-height:0}',
    '.svscr img{display:block;width:100%;height:auto}'
  ].join('\n');
  var st0 = document.createElement('style'); st0.textContent = CSS + '\n' + EXTRA_CSS + '\n' + SV_CSS; document.head.appendChild(st0);

  // URL의 ?p=1 / ?p=2 (또는 ?tab=0 / ?tab=1)을 우선 적용하고, 없으면 마지막으로 보던 지문(탭) 복원
  function tabFromQuery() {
    var q;
    try { q = new URLSearchParams(location.search); } catch (e) { return null; }
    var p = q.get('p');
    if (p === '1') return 0;
    if (p === '2') return 1;
    var tb = q.get('tab');
    if (tb === '0') return 0;
    if (tb === '1') return 1;
    return null;
  }
  var queryTab = tabFromQuery();
  var initIdx = queryTab == null ? 0 : queryTab;
  if (queryTab == null) {
    try {
      var savedTab = parseInt(readDraftStorage(TABKEY), 10);
      if (savedTab === 0 || savedTab === 1) initIdx = savedTab;
    } catch (e) {}
  }
  loadTab(initIdx);
  if (queryTab != null) { try { localStorage.setItem(TABKEY, String(initIdx)); } catch (e) {} }
  skeleton();
  bindRightDelegation();
  syncTabUI();
  renderRight();
  watchTab();
  autoBootTab();
})();
