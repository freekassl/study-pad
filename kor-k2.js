// 아똥이(초5) 국어 · 오늘 2지문 — [지문 1] 기본권 충돌(노키즈존) / [지문 2] 픽토그램(성 고정 관념)
// 지문마다 100점: 객관식 2문항(10점) + 서술형 3문항(30점: 12+12+사례 고르기 6) + 논술형 3문항(60점: 20+20+20) + 선택 보너스(+3점)
//   쓰기 점수는 시트(문제 탭의 사진확인 + 채점피드백 줄)에서만 온다. 이 화면에서는 아무도 점수를 매기지 않는다 · PNG 합본 저장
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
            { w: 3, html: '닮은 점 연결' },
            { w: 3, html: '주장과 이유 1가지' }
          ]
        }
      ],
      subj: [
        {
          id: 's3', no: 6, tag: '논술 1', sub: '', pts: 20,
          prompt: '가게 주인은 “내 가게니까 누가 들어올지 내가 정할 수 있다”고 하고, 어린이와 부모는 “가게에 들어갈 자유와 차별받지 않을 권리가 있다”고 해요. 이 글에서 따져 볼 부분을 골라, 어느 쪽 생각이 더 옳다고 보는지(또는 어떻게 풀어야 한다고 보는지) 내 생각과 근거를 써 보세요.',
          rubric: [
            { w: 7, html: '따져 볼 부분 짚기 — 노키즈존에서 부딪히는 두 생각 중 따져 볼 부분을 골랐나요?' },
            { w: 7, html: '근거·이유 연결 — 글의 내용을 근거로 이유를 이어 썼나요?' },
            { w: 6, html: '분명한 주장과 이유 — 내 주장과 이유를 분명하게 정리했나요?' }
          ]
        },
        {
          id: 's4', no: 7, tag: '논술 2', sub: '', pts: 20,
          prompt: '노키즈존 갈등을 풀 수 있는 새로운 방법을 하나 제안해 보세요. 가게 주인도 어린이 가족도 서로 만족할 수 있는 아이디어와, 그게 왜 좋은지 써 보세요.',
          rubric: [
            { w: 6, html: '지문 속 문제와 맞닿은 대안' },
            { w: 8, html: '새롭고 구체적인 아이디어' },
            { w: 6, html: '기대되는 효과·장점' }
          ]
        },
        {
          id: 's5', no: 8, tag: '논술 3', sub: '', pts: 20,
          prompt: '<div class="partlab">반대 입장 생각해 보기 · 10점</div>'
            + '<div>내 생각과 반대되는 사람의 입장에서 생각해 보세요. ① 그 사람이 가장 억울하거나 걱정되는 점 한 가지는 무엇일까요? ② 그 마음을 달래면서 내 생각을 받아들이게 하려면 어떤 말부터 꺼내면 좋을까요?</div>'
            + '<div class="partlab">내 주장 보완하기 · 10점</div>'
            + '<div>이제 스스로 반대 입장이 되어 보세요. ① 앞에서 쓴 내 주장이나 대안의 문제점은 무엇일까요? ② 그 문제점을 보완할 방법을 써 보세요.</div>',
          rubric: [
            { w: 5, g: '반대 입장 생각해 보기 · 10점', html: '반대 입장 ① 억울·걱정' },
            { w: 5, g: '반대 입장 생각해 보기 · 10점', html: '반대 입장 ② 달래는 첫마디' },
            { w: 5, g: '내 주장 보완하기 · 10점', html: '주장 보완 ① 내 주장의 문제점' },
            { w: 5, g: '내 주장 보완하기 · 10점', html: '주장 보완 ② 보완 방법' }
          ]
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
            { w: 3, html: '닮은 점 연결' },
            { w: 3, html: '주장과 이유 1가지' }
          ]
        }
      ],
      subj: [
        {
          id: 's3', no: 6, tag: '논술 1', sub: '', pts: 20,
          prompt: '이 글에서는 화장실 픽토그램(바지 입은 파란색 사람·치마 입은 빨간색 사람)이 성 고정 관념을 세게 만든다고 해요. 그런데 어떤 사람들은 “익숙해서 한눈에 알아보기 편하다”며 그대로 쓰자고도 해요. 이 부분을 어떻게 생각하는지, 이 글의 내용을 근거로 내 생각을 써 보세요.',
          rubric: [
            { w: 7, html: '따져 볼 부분 짚기 — 픽토그램을 그대로 쓸지 바꿀지 따져 볼 부분을 골랐나요?' },
            { w: 7, html: '근거·이유 연결 — 글의 내용을 근거로 이유를 이어 썼나요?' },
            { w: 6, html: '분명한 주장과 이유 — 내 주장과 이유를 분명하게 정리했나요?' }
          ]
        },
        {
          id: 's4', no: 7, tag: '논술 2', sub: '', pts: 20,
          prompt: '성 고정 관념이 생기지 않으면서도 누구나 한눈에 알아볼 수 있는 새로운 화장실 픽토그램(또는 표지) 아이디어를 제안해 보세요. 어떤 모양·색깔·방법인지와, 왜 좋은지 써 보세요.',
          rubric: [
            { w: 6, html: '지문 속 문제와 맞닿은 대안' },
            { w: 8, html: '새롭고 구체적인 아이디어' },
            { w: 6, html: '기대되는 효과·장점' }
          ]
        },
        {
          id: 's5', no: 8, tag: '논술 3', sub: '', pts: 20,
          prompt: '<div class="partlab">반대 입장 생각해 보기 · 10점</div>'
            + '<div>“바지 입은 파랑=남자, 치마 입은 빨강=여자가 익숙하고 편한데 왜 바꿔?”라고 새 화장실 픽토그램을 싫어하는 사람의 입장에서 생각해 보세요. ① 그 사람이 가장 억울하거나 걱정되는 점 한 가지는 무엇일까요? ② 그 마음을 달래면서 내 생각을 받아들이게 하려면 어떤 말부터 꺼내면 좋을까요?</div>'
            + '<div class="partlab">내 주장 보완하기 · 10점</div>'
            + '<div>이제 스스로 반대 입장이 되어 보세요. ① 앞에서 쓴 내 주장이나 새 픽토그램 대안의 문제점은 무엇일까요? ② 그 문제점을 보완할 방법을 써 보세요.</div>',
          rubric: [
            { w: 5, g: '반대 입장 생각해 보기 · 10점', html: '반대 입장 ① 억울·걱정' },
            { w: 5, g: '반대 입장 생각해 보기 · 10점', html: '반대 입장 ② 달래는 첫마디' },
            { w: 5, g: '내 주장 보완하기 · 10점', html: '주장 보완 ① 내 주장의 문제점' },
            { w: 5, g: '내 주장 보완하기 · 10점', html: '주장 보완 ② 보완 방법' }
          ]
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
      v: 1, fs: 18, pick: {}, strokes: {},
      feedback: {}, retest: { rewrite: {} }, seedIdx: -1
    };
    d.strokes.bonus = [];
    d.feedback.bonus = '';
    SHORT.forEach(function (s) {
      d.strokes[s.id] = [];
      // 사례 씨앗 카드(서술 3) — 자가 체크·피드백도 저장 (Section C에서 이동, 기존 저장 데이터 그대로 호환)
      if (s.seeds && s.seeds.length) {
        d.feedback[s.id] = '';
      }
    });
    SUBJ.forEach(function (s) {
      d.strokes[s.id] = [];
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
    ['first', 'sent'].forEach(function (m) { // 낸 고르기 답
      if (!s[m] || typeof s[m] !== 'object') return;
      d[m] = {}; MCQ.forEach(function (q) { if (OPT.indexOf(s[m][q.id]) >= 0) d[m][q.id] = s[m][q.id]; });
    });
    if (typeof s.sentTime === 'string' && /^\d{2}:\d{2}$/.test(s.sentTime)) d.sentTime = s.sentTime;
    SHORT.concat(SUBJ).forEach(function (sq) {
      if (s.feedback && typeof s.feedback[sq.id] === 'string') d.feedback[sq.id] = s.feedback[sq.id].slice(0, 500);
    });
    if (s.feedback && typeof s.feedback.bonus === 'string') d.feedback.bonus = s.feedback.bonus.slice(0, 500);
    // 사례 씨앗 선택 (없으면 -1 그대로 → 기존 저장 데이터 100% 호환)
    var si0 = parseInt(s.seedIdx, 10);
    if (si0 >= 0 && si0 <= 2) d.seedIdx = si0;
    // 예전에 보완해서 쓴 글씨
    if (s.retest && typeof s.retest === 'object') {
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
    RES = resFor(T.submitNo);
  }
  // 쓴 것이 하나라도 있는가 (글자 크기 같은 설정은 빼고 본다)
  function hasWork(o, top) {
    if (!o || typeof o !== 'object') return !!o;
    return Object.keys(o).some(function (k) { return !(top && /^(v|fs|seedIdx)$/.test(k)) && hasWork(o[k]); });
  }
  function save() {
    var had = null; try { had = localStorage.getItem(T.lsk); } catch (e) {}
    if (!had && !hasWork(ST, true)) return; // 아무것도 안 쓴 기기는 빈 답을 저장하지 않는다 (다른 기기의 답을 덮지 않게)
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
  function mcqMax() { var t = 0; MCQ.forEach(function (q) { t += q.pts; }); return t; }
  function shortMax() { var t = 0; SHORT.forEach(function (s) { t += s.pts; }); return t; }
  function subjMax() { var t = 0; SUBJ.forEach(function (s) { t += s.pts; }); return t; }
  function stripTags(s) {
    return String(s == null ? '' : s).replace(/<br\s*\/?>/gi, ' ').replace(/<\/div>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  }

  // ===== 95점 통과 기준 + 재시험·감점 보완 루프 =====
  // 쓰기 점수, 통과와 불통과, 깎인 까닭은 시트에서만 온다 (retry-fb.js, 문제 탭의 사진확인 + 채점피드백 줄).
  // 채점피드백 번호: 쓰기는 "문제-요소" (4-1, 4-2 …), 객관식은 틀린 문제 번호, 보너스는 "bonus".
  var PASS_LINE = 95;
  var PADIDS = ['b1', 'b2'].concat(['s8', 's3', 's4', 's5'], ['bonus']); // 제출 그림에 나오는 쓰기 칸 순서
  var RES = null, RESALL = {}, RESULTS = {}; // RESULTS: 시트에 줄이 없는 예전 채점 결과
  function resFor(no) {
    if (!window.RetryFb) return null;
    return RESALL[no] || (RESALL[no] = RetryFb.start({
      no: no, boxes: PADIDS.length, pass: PASS_LINE, capTop: 0, seed: RESULTS[no], busy: hasActivePen,
      live: function () { return T.submitNo === no; },
      change: function () { if (T.submitNo === no) renderRight(); },
      sentIso: function () { try { return (JSON.parse(localStorage.getItem('sp-korsub-' + no) || 'null') || {}).ts || ''; } catch (e) { return ''; } }
    }));
  }
  function mode() { return RES ? RES.state() : 'none'; }
  function isSent() { return !!subAt(T.submitNo) || (!!RES && (mode() !== 'none' || RES.sent())); }
  function waiting() { return isSent() && (mode() === 'none' || mode() === 'wait'); }
  function copyPick(p) { var o = {}; MCQ.forEach(function (q) { if (p[q.id]) o[q.id] = p[q.id]; }); return o; }
  // 마지막에 낸 고르기 답. 이 기기에 없으면 채점 때 적어 둔 것, 그것도 없으면 저장된 답
  function lastPicks() {
    if (ST.sent || ST.first) return ST.sent || ST.first;
    if (!isSent()) return null;
    var o = copyPick(ST.pick);
    if (mode() !== 'none') MCQ.forEach(function (q) { var k = RES.known(q.no); if (k && !(o[q.id] && mode() === 'wait')) o[q.id] = k.full || k.s >= q.pts ? q.ans : k.pick || ''; });
    return o;
  }
  // 지금 답: 맞은 문제는 낸 답 그대로, 다시 풀 차례가 아니면 모두 낸 답 그대로
  function nowPicks() {
    var l = lastPicks(), re = mode() === 'retry', o = {};
    MCQ.forEach(function (q) { var v = l && (l[q.id] === q.ans || !re) ? l[q.id] : ST.pick[q.id]; if (v) o[q.id] = v; });
    return o;
  }
  function mcqScore(p) { var t = 0; MCQ.forEach(function (q) { if (p[q.id] === q.ans) t += q.pts; }); return t; }
  // 쓰기 문제 하나의 채점 결과. 아직 채점 전이면 null
  function gradeOf(s) {
    if (!RES || !RES.fb()) return null;
    var got = 0, ok = true;
    s.rubric.forEach(function (r, i) { var it = RES.item(s.no + '-' + (i + 1)); if (it && typeof it.s === 'number') got += it.s; else ok = false; });
    return ok ? got : null;
  }
  function isFull(s) { return gradeOf(s) === s.pts; }
  // 비워 둔 칸 = 지난번 답 그대로
  function kept(id) {
    if (!RES || !isSent() || strokesOf(id).length) return false;
    var s = SHORT.concat(SUBJ).filter(function (x) { return x.id === id; })[0];
    return !!s && s.rubric.some(function (r, i) { return RES.had(s.no + '-' + (i + 1)); });
  }
  function missing() {
    var m = [], now = nowPicks();
    MCQ.forEach(function (q) { if (!now[q.id]) m.push(q.no + '번'); });
    SHORT.concat(SUBJ).forEach(function (s) { if (!strokesOf(s.id).length && !kept(s.id)) m.push(s.no + '번'); });
    return m;
  }
  function badgeOf(id) {
    var n = strokesOf(id).length, s = SHORT.concat(SUBJ).filter(function (x) { return x.id === id; })[0], g = s ? gradeOf(s) : null;
    if (g !== null) return g === s.pts ? ['o', '✓ ' + g + ' / ' + s.pts + '점'] : ['x', g + ' / ' + s.pts + '점'];
    if (waiting() && (n || id !== 'bonus')) return ['wait', '⏳ 채점 기다리는 중'];
    return n ? ['o', '✍️ 작성 완료'] : ['none', id === 'bonus' ? '아직 안 씀 · 비워도 OK' : '아직 안 씀'];
  }
  function badgeHtml(id) { var b = badgeOf(id); return '<span class="qms"><span class="qm ' + b[0] + '" id="badge_' + id + '">' + b[1] + '</span></span>'; }
  function waitHtml() {
    if (RES && RES.seeded() && mode() !== 'none') return '<div class="waitbox"><a href="kor-feedback.html?id=' + encodeURIComponent(T.submitNo) + '">📋 지난번 채점 결과 보기 ›</a></div>';
    if (!isSent() || mode() !== 'none' || (RES && !RES.ready)) return '';
    return '<div class="waitbox" id="waitBox">⏳ 쓰기 문제는 채점 기다리는 중이에요. 점수와 통과는 채점한 뒤에 나와요.</div>';
  }
  // 글씨 묶음 → 그림 주소 (예전에 보완해서 쓴 글씨를 보여 줄 때)
  function inkPng(strokes) {
    var a = 1e9, b = 1e9, c = -1e9, d = -1e9;
    strokes.forEach(function (s) { s.pts.forEach(function (p) { a = Math.min(a, p.u); c = Math.max(c, p.u); b = Math.min(b, p.v); d = Math.max(d, p.v); }); });
    var k = Math.min(860 / Math.max(c - a, 0.06), 280 / Math.max(d - b, 0.06), 560), cv = document.createElement('canvas');
    cv.width = 900; cv.height = Math.round((d - b) * k + 40);
    var x = cv.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, cv.width, cv.height);
    paintInk(x, strokes.map(function (s) { return { kind: 'pen', color: s.color, w: s.w, sw: s.sw, ar: 900 / cv.height, pts: s.pts.map(function (p) { return { u: (p.u - a) * k / cv.height + 20 / cv.height, v: (p.v - b) * k / cv.height + 20 / cv.height, p: p.p }; }) }; }), cv.width, cv.height);
    return cv.toDataURL('image/png');
  }
  function oldKeys(sid) { return Object.keys(ST.retest.rewrite).filter(function (k) { return k.indexOf(sid + '_') === 0 && rewriteStrokes(k).length; }).sort(); }
  function oldInkHtml(sid) {
    var ks = oldKeys(sid);
    return ks.length ? '<details class="oldink"><summary>📄 전에 보완해서 쓴 글씨 보기</summary>' + ks.map(function (k) { return '<img alt="전에 보완해서 쓴 글씨" src="' + inkPng(rewriteStrokes(k)) + '">'; }).join('') + '</details>' : '';
  }

  function rewriteStrokes(key) {
    return (ST.retest.rewrite[key] || []).filter(function (s) { return s && s.kind === 'pen' && s.pts && s.pts.length; });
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
    setFontSize(ST.fs, true);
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

  function setFontSize(v, quiet) {
    ST.fs = Math.max(15, Math.min(24, Math.round(v)));
    var ls = document.getElementById('lscroll');
    if (ls) ls.style.setProperty('--pfs', ST.fs + 'px');
    var fv = document.getElementById('fsVal');
    if (fv) fv.textContent = ST.fs + 'px';
    if (!quiet) save(); // 페이지를 열 때는 저장하지 않는다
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
    if (i === TAB_IDX || !TABS[i] || subBusy) return; // 보내는 중에는 지문을 바꾸지 않는다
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
    setFontSize(ST.fs, true);
    renderRight();
    syncTabUI();
    if (RES) RES.load();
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
  function answeredCount() { return TOTALQ - missing().length; }

  function mcqHtml(q) {
    var last = lastPicks(), m = mode(), re = m === 'retry', pick = nowPicks()[q.id] || '';
    var good = !!last && last[q.id] === q.ans, same = !!last && (!pick || pick === last[q.id]), lock = !!last && (good || !re);
    var h = '<div class="card qcard" id="card_' + q.id + '">';
    h += '<div class="qhead"><span class="qno">' + q.no + '</span><span class="qtag">' + q.tag + '</span><span class="qpts">[' + q.pts + '점]</span>';
    if (last) h += '<span class="qm ' + (good ? 'o">✓ 맞았어요' : !re ? 'x">✗ 틀렸어요' : same ? 'x">✗ 다시 풀기' : 'none">다시 골랐어요') + '</span>';
    h += '</div>';
    h += '<div class="qstem">' + q.stem + '</div>';
    if (q.bogi) h += '<div class="bogi"><div class="bogih">&lt;보 기&gt;</div><div class="bogit">' + esc(q.bogi) + '</div></div>';
    h += '<div class="opts">';
    q.opts.forEach(function (t, i) {
      var o = OPT[i], on = pick === o;
      h += '<button type="button" class="opt' + (m === 'pass' && o === q.ans ? ' ans' : on ? (good ? ' ans' : last && same ? ' bad' : ' sel') : '') + '"' + (lock ? ' disabled' : '') + ' data-q="' + q.id + '" data-o="' + o + '" aria-pressed="' + on + '">'
        + '<span class="oc">' + o + '</span><span class="ot">' + t + '</span></button>';
    });
    h += '</div>';
    if (last && !good && re) { var it = RES.item(q.no); h += '<div class="fbk"><i>💭 생각해 보기</i>' + esc(it && it.ask || '글에서 다시 찾아 골라 봐요.') + '</div>'; }
    if (last && !good && m === 'pass') h += '<div class="fbk"><b>정답은 ' + q.ans + '</b> ' + q.why + '</div>';
    return h + '</div>';
  }


  function shortPromptHtml(p) {
    return String(p).replace(/\((\d)점\)/g, '<span class="shpt">($1점)</span>');
  }

  function shortHtml(s) { // 서술형과 논술형 쓰기 문제
    var isS = SHORT.indexOf(s) >= 0, graded = gradeOf(s) !== null, done = mode() === 'pass' || isFull(s), idx = PADIDS.indexOf(s.id);
    var h = '<div class="card scard' + (isS ? ' shcard' : '') + '" id="card_' + s.id + '">';
    h += '<div class="qhead"><span class="qno ' + (isS ? 'sh' : 'sub') + '">' + s.no + '</span><span class="qtag ' + (isS && !s.tag ? 'sh">서술형 ' + s.idx : 'lit">' + s.tag) + '</span>'
      + '<span class="qpts">[' + s.pts + '점]</span>' + badgeHtml(s.id) + '</div>';
    if (s.seeds && s.seeds.length) {
      h += '<div class="seedbox" role="radiogroup" aria-label="사례 씨앗 고르기">'
        + '<div class="seedh"><b>🌱 사례 씨앗</b><small>이 글과 가장 닮은 사례 하나를 눌러 고르세요 · 자동 저장</small></div><div class="seeds">';
      s.seeds.forEach(function (t, i) {
        var on = ST.seedIdx === i;
        var lk = (s.seedLinks && s.seedLinks[i]) || '';
        h += '<div class="seedrow" role="presentation">'
          + '<button type="button" class="seedbtn' + (on ? ' on' : '') + '" data-seed="' + i + '"' + (done ? ' disabled' : '') + ' role="radio" aria-checked="' + (on ? 'true' : 'false') + '">'
          + '<span class="seedn">' + (i + 1) + '</span><span class="seedt">' + esc(t) + '</span>'
          + (on ? '<span class="seedchk">✓ 고름</span>' : '') + '</button>'
          + (lk ? '<a class="seedlnk" href="' + esc(lk) + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(t) + ' 관련 기사 새 창에서 열기">📰 기사 ↗</a>' : '')
          + '</div>';
      });
      h += '</div></div>';
    }
    h += '<div class="qstem sp">' + (isS ? shortPromptHtml(s.prompt) : s.prompt) + '</div>';
    if (graded) {
      s.rubric.forEach(function (r, i) {
        h += '<div class="fbel"><b>' + (i + 1) + '. ' + String(r.html).split(' — ')[0] + ' <small>[' + r.w + '점]</small></b>' + RES.padHtml(s.no + '-' + (i + 1), r.w) + '</div>';
      });
    } else if (s.tag) {
      h += '<div class="rubble"><div class="rbh"><span>📌 꼭 들어가야 할 것</span><small>' + s.pts + '점 · 부분마다 점수가 따로 있어요</small></div><ol class="rblist">';
      var lastG = '';
      s.rubric.forEach(function (r, i) {
        if (r.g && r.g !== lastG) { h += '<li class="rbgrp">' + r.g + '</li>'; lastG = r.g; }
        h += '<li><div class="rbrow1"><span class="rbi">' + (i + 1) + '</span><span class="rbt">' + r.html + '</span><span class="rbw">' + r.w + '점</span></div></li>';
      });
      h += '</ol></div>';
    }
    if (RES) h += RES.inkHtml(idx, done);
    if (!done) {
      h += '<div class="penwrap subjpen"><canvas id="cv_' + s.id + '" role="img" aria-label="' + s.no + '번 답안 칸"></canvas></div>';
      h += '<div class="pentools" data-tools="' + s.id + '">'
        + '<button type="button" data-act="pen" data-pad="' + s.id + '">✏️ 펜</button>'
        + '<button type="button" data-act="erase" data-pad="' + s.id + '">🧽 지우개</button>'
        + '<button type="button" data-act="undo" data-pad="' + s.id + '">↶ 되돌리기</button>'
        + '<button type="button" data-act="clear" data-pad="' + s.id + '">전체 지우기</button>'
        + penSizeChipsHtml()
        + '<span class="pstat" id="stat_' + s.id + '"></span>'
        + '</div>';
      h += '<div class="penhint">펜으로만 써져요 · 손가락으로는 위아래 스크롤</div>';
    }
    return h + oldInkHtml(s.id) + '</div>';
  }



  function bonusHtml() {
    var ok = mode() === 'pass';
    var h = '<div class="card scard bncard" id="card_bonus">';
    h += '<div class="qhead"><span class="qno bn">★</span><span class="qtag bn">보너스 · 학교나 집에서 본 장면</span><span class="qpts">최대 +3점</span>' + badgeHtml('bonus') + '</div>';
    h += '<div class="bnnote">선택 · 안 써도 감점 없음 (잘 쓰면 최대 +3점)</div>';
    h += '<div class="qstem sp">' + BONUS_PROMPT + '</div>';
    if (RES) h += RES.padHtml('bonus', 3) + RES.inkHtml(PADIDS.indexOf('bonus'), ok);
    if (!ok) {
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
    }
    return h + '</div>';
  }



  function submitHtml() {
    if (mode() === 'pass') return '';
    return '<div class="card fcard" id="rescard"><div class="ftitle">📤 제출하기</div>'
      + '<div class="fdesc">다 쓰면 제출해 주세요. 쓰기 점수와 통과는 채점한 뒤에 나와요. (' + PASS_LINE + '점이면 통과)</div>'
      + '<div class="fmiss" id="fmiss"></div><div id="expArea"></div>'
      + '<div class="fnote">답안은 이 기기에 자동저장돼요.</div></div>';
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
  // 이 지문(submitNo와 옛 별명)으로 올라온 줄 중 사진(img 행 번호)이 있는 가장 최신 한 줄을 고른다.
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
      delete SV.fail[r];
      return RetryFb.inkOnly('data:' + d.mime + ';base64,' + d.b64).then(function (u) { SV.cache[r] = u; });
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

    h += RES ? RES.topHtml(isSent()) : '';
    h += waitHtml();
    h += '<div class="sect"><span class="sectn">Section A</span><b>객관식 ' + MCQ.length + '문항 (' + mcqMax() + '점)</b><small>수능형 5지선다 — 각 5점</small></div>';
    MCQ.forEach(function (q) { h += mcqHtml(q); });

    h += '<div class="sect"><span class="sectn">Section B</span><b>서술형 ' + SHORT.length + '문항 (' + shortMax() + '점)</b><small>' + SHORT.map(function (s) { return s.pts; }).join(' + ') + '점 · 문제 안의 점수 부분을 넣어 펜으로 답 쓰기</small></div>';
    SHORT.forEach(function (s) { h += shortHtml(s); });

    h += '<div class="sect"><span class="sectn">Section C</span><b>논술형 ' + SUBJ.length + '문항 (' + subjMax() + '점)</b><small>' + SUBJ.map(function (s) { return s.pts; }).join(' + ') + '점</small></div>';
    SUBJ.forEach(function (s) { h += shortHtml(s); });

    h += '<div class="sect"><span class="sectn">선택 보너스</span><b>학교나 집에서 본 장면 (+3점 · 선택)</b><small>안 써도 감점 없음 · 잘 쓰면 최대 +3점 보너스</small></div>';
    h += bonusHtml();

    h += submitHtml();
    rt.innerHTML = h;

    // 선택지 버튼 (낸 뒤에는 잠기고, 채점 뒤 틀린 문제만 다시 열린다)
    rt.querySelectorAll('.opt').forEach(function (bt) {
      bt.onclick = function () {
        var qid = bt.getAttribute('data-q'), o = bt.getAttribute('data-o');
        if (!ST.first && lastPicks()) ST.first = lastPicks();
        ST.pick[qid] = (ST.pick[qid] === o) ? '' : o;
        save();
        renderRight();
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
    syncMode();
    SHORT.concat(SUBJ).forEach(function (s) { updatePadUI(s.id); });
    updatePadUI('bonus');
    updateProgress();
    if (RES) RES.paint();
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
    var b = document.getElementById('badge_' + id), v = badgeOf(id);
    if (b) { b.className = 'qm ' + v[0]; b.textContent = v[1]; }
  }




  function updateProgress() {
    var miss = missing(), n = TOTALQ - miss.length;
    var t = document.getElementById('progTxt'); if (t) t.textContent = n + ' / ' + TOTALQ + ' 완료';
    var f = document.getElementById('pfill'); if (f) f.style.width = Math.round(n / TOTALQ * 100) + '%';
    var m = document.getElementById('fmiss');
    if (m) m.textContent = miss.length ? ('남은 문제: ' + miss.join(', ')) : (TOTALQ + '문항 모두 풀었어요! 🎉');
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
  function buildCombinedPng(graded) { // graded: 제출할 때만 참. 제출 전 그림에는 맞고 틀림을 적지 않는다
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
        box.text = kept(sid) ? '지난번 답 그대로' : '아직 쓰지 않음';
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
      y += 22;
    }
    function addRetryStrokeBox(key, label) {
      var strokes = rewriteStrokes(key);
      addText(label, '19px ' + F, '#5a6577', 26, 2);
      var box = { t: 'box', x: PX, y: y, w: W - PX * 2, h: 110, strokes: [], text: '', line: '#c98f3a' }; // 테두리 색이 달라야 쓰기 칸 수에 들어가지 않는다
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
      var g = gradeOf(s);
      items.push({ t: 'head', text: (isShort ? '서술형 ' + s.idx + ' · ' + s.no + '번' : s.no + '번 · ' + s.tag) + '  [' + s.pts + '점' + (g !== null ? ' · 지난번 ' + g + '점' : '') + ']', y: y });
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
      addText('요소: ' + s.rubric.map(function (r, i) { return (i + 1) + ') ' + String(r.html).split(' — ')[0] + ' ' + r.w + '점'; }).join('  ·  '), '20px ' + F, '#5a6577', 27, 8);
      addStrokeBox(s.id);
      oldKeys(s.id).forEach(function (k) { addRetryStrokeBox(k, '전에 보완해서 쓴 글씨 (' + k.replace(/^.*?_(\d+)_.*$/, function (m, n) { return '요소 ' + (+n + 1); }) + ')'); });
    }
    function addBonusPad() {
      items.push({ t: 'head', text: '★ 보너스 · 학교나 집에서 본 장면  [최대 +3점 · 선택]', y: y });
      y += 42;
      var lines = wrapLines(scratch, BONUS_PROMPT, W - PX * 2, '23px ' + F);
      items.push({ t: 'text', lines: lines, font: '23px ' + F, color: '#33405a', lh: 33, y: y });
      y += lines.length * 33 + 10;
      addStrokeBox('bonus');
    }

    addText(T.pngTitle, 'bold 32px ' + F, '#1d2430', 44, 6);
    addText('내 손글씨 답안 (서술형 3~5번 · 논술형 6~8번 · 선택 보너스) · 기본 100점 + 보너스 3점 · ' + fmtNow(), '21px ' + F, '#5a6577', 30, 10);
    var last = lastPicks(), now = nowPicks(), re = !!last && (mode() === 'retry' || !!ST.sent);
    function pickLine(p, all) { return MCQ.map(function (q) { var v = p[q.id] || ''; return q.no + '번 ' + (v || '안 고름') + (all || (last && v === (last[q.id] || '')) ? (v === q.ans ? ' ✓' : ' ✗') : ''); }).join('  ·  '); }
    if (re) addText(graded || mode() !== 'retry' ? '■ 다시 제출' : '■ 다시 푸는 중', 'bold 25px ' + F, '#b0305a', 36, 4);
    addText((re ? '다시 고른 객관식: ' : '객관식: ') + pickLine(now, graded) + (graded || (last && mode() !== 'retry') ? '   → ' + mcqScore(now) + ' / ' + mcqMax() + '점' : ''), 'bold 23px ' + F, '#2d5bb8', 34, 4);
    if (re) addText('처음 고른 객관식: ' + pickLine(ST.first || last, true), '21px ' + F, '#5a6577', 30, 4);
    addText('쓰기 ' + (shortMax() + subjMax()) + '점 + 보너스 3점: 채점 대기 · ' + PASS_LINE + '점이면 통과', 'bold 23px ' + F, '#b0305a', 34, 16);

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
        ctx.strokeStyle = it.line || '#cfd6e3'; ctx.lineWidth = 2; ctx.strokeRect(it.x + 1, it.y + 1, it.w - 2, it.h - 2);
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
    if (!PADIDS.some(function (id) { return strokesOf(id).length; })) { alert('아직 손글씨로 쓴 답안이 없어요.'); return null; }
    return buildCombinedPng();
  }
  function expAreaHtml() {
    var no = T.submitNo, fname = pngFname(), at = subAt(no), re = mode() === 'retry', stat, err = subErr;
    if (subErrKey !== no) err = ''; 
    if (subBusy) stat = '<div class="substat busy" id="subStat">⏳ 보내는 중…</div>';
    else if (err) stat = '<div class="substat err" id="subStat">⚠️ 제출 실패: ' + esc(err) + ' · 잠시 뒤 다시 눌러 주세요.</div>';
    else if (re) stat = '<div class="substat" id="subStat">고친 뒤 다시 제출하기를 눌러 주세요.</div>';
    else if (isSent()) stat = '<div class="substat ok" id="subStat">✅ 제출 완료!' + (at ? ' (' + esc(at) + ')' : '') + ' · 객관식 ' + mcqScore(lastPicks()) + ' / ' + mcqMax() + '점 · 쓰기 ' + (shortMax() + subjMax()) + '점은 채점 기다리는 중</div>';
    else stat = '<div class="substat" id="subStat">아직 제출 전이에요. 다 풀면 눌러 주세요.</div>';
    var pngCtl = lastPngUrl
      ? '<a class="go dlbtn" id="dlPng" href="' + lastPngUrl + '" download="' + fname + '">⬇︎ PNG 저장 (' + fname + ')</a>'
      : '<button type="button" class="go dlbtn" id="dlPng">⬇︎ 내 답안 그림 저장</button>';
    return '<div class="expwrap">'
      + '<div class="expbar">'
      +   '<button type="button" class="go subbtn" id="btnSubmit"' + (subBusy ? ' disabled' : '') + '>' + (subBusy ? '⏳ 보내는 중…' : isSent() ? '📤 다시 제출하기' : '📤 제출하기') + '</button>'
      +   pngCtl
      + '</div>'
      + stat
      + (expImgShown && lastPngUrl
          ? '<img class="expimg" id="expImg" src="' + lastPngUrl + '" alt="손글씨 답안 합본">'
            + '<div class="penhint">아이패드에서는 이미지를 길게 눌러 ‘사진 앱에 저장’을 눌러도 돼요.</div>'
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
    finishPens();
    var miss = missing(), no = T.submitNo, dataUrl = '';
    if (miss.length && !confirm(miss.join(', ') + ' 문제를 안 풀었습니다. 그래도 제출할까요?')) return;
    subBusy = true; subErr = '';
    subErrKey = ''; 
    renderExpArea();
    var again = mode() === 'retry', before = lastPicks(), sentPick = nowPicks();
    try { dataUrl = canvasDataUrlForSubmit(buildCombinedPng(true)); } catch (e) { dataUrl = ''; }
    if (!dataUrl || dataUrl.indexOf('data:image/') !== 0) {
      subBusy = false; subErr = '이미지를 만들지 못했어요';
      subErrKey = no; 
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
        ST.sentTime = setSubAt(no);
        if (!ST.first) ST.first = before || sentPick;
        if (again) ST.sent = sentPick;
        save();
        autoNoteSubmitted(no); 
        subBusy = false; subErr = '';
        renderRight();
      })
      .catch(function (err) {
        subBusy = false;
        subErr = String(err && err.message ? err.message : (err || '네트워크 오류')).slice(0, 120);
        subErrKey = no; 
        renderExpArea();
      });
  }

  // ===== ☁️ 실시간 자동 업로드 (-진행임시) =====
  // 답 선택·필기 획이 바뀌면 6초 뒤 합본 PNG를 선생님 드라이브·시트에 '-진행임시'로 자동 전송한다.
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
    '.opt:disabled{opacity:1;color:#1d2430}.fbel{margin:6px 0 2px}.fbel>b{font-size:14px;color:#33405a}.fbel>b small{color:#7a8499;font-weight:800}.waitbox{margin:0 0 10px;padding:9px 12px;border-radius:11px;background:#fff8e6;border:1.5px solid #f0c36a;font-size:14.5px;font-weight:800;line-height:1.5;color:#7a4b00}.waitbox a{color:#2d5bb8}.qm.wait{background:#fff3d6;color:#7a5200}.oldink summary{font-size:13px;font-weight:800;color:#2d5bb8;padding:5px 0;cursor:pointer}.oldink img{display:block;width:100%;border:1px solid #e3c79a;border-radius:8px;margin:3px 0}',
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
    '.svcrop{position:relative;height:250px;margin-top:5px;border:1.5px solid #dde3ec;border-radius:10px;overflow:hidden;background:#fff;cursor:zoom-in}',
    '.svcrop::after{content:"";position:absolute;left:0;right:0;bottom:0;height:34px;background:linear-gradient(rgba(255,255,255,0),rgba(255,255,255,.92));pointer-events:none}',
    '.svcrop img{position:absolute;left:0;top:0;width:100%;height:auto;display:block;pointer-events:none}',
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
  RESULTS = {"국어아똥이1220-p1": {"s": "X", "t": "2026-12-20 22:25", "fb": {"at": "2026-12-20 22:25", "score": 40, "todo": "깎인 까닭은 아래 채점 결과 보기에서 볼 수 있어요.", "items": {"3-1": {"s": 2}, "3-2": {"s": 2}, "3-3": {"s": 0}, "4-1": {"s": 4}, "4-2": {"s": 4}, "4-3": {"s": 2}, "5-1": {"s": 0}, "5-2": {"s": 2}, "6-1": {"s": 7}, "6-2": {"s": 4}, "6-3": {"s": 3}}}}, "국어아똥이1220-p2": {"s": "X", "t": "2026-12-22 23:08", "fb": {"at": "2026-12-22 23:08", "score": 29, "todo": "깎인 까닭은 아래 채점 결과 보기에서 볼 수 있어요.", "items": {"1": {"s": 0, "pick": "⑤"}, "2": {"s": 0, "pick": "⑤"}, "3-1": {"s": 3}, "3-2": {"s": 2}, "3-3": {"s": 0}, "4-1": {"s": 2}, "4-2": {"s": 2}, "4-3": {"s": 0}, "5-1": {"s": 2}, "5-2": {"s": 0}, "6-1": {"s": 4}, "6-2": {"s": 4}, "6-3": {"s": 0}, "7-1": {"s": 3}, "7-2": {"s": 4}, "7-3": {"s": 3}}}}};
  loadTab(initIdx);
  if (queryTab != null) { try { localStorage.setItem(TABKEY, String(initIdx)); } catch (e) {} }
  skeleton();
  syncTabUI();
  renderRight();
  watchTab();
  if (RES) RES.load();
  document.addEventListener('sp-sync', function (ev) {
    var ks = (ev && ev.detail && ev.detail.keys) || [];
    if (!ks.length || !T || ks.indexOf(T.lsk) < 0) return;
    var tries = 0;
    (function go() {
      try {
        if (hasActivePen() && tries++ < 10) { setTimeout(go, 1200); return; }
        ST = loadState(T.lsk); renderRight();
      } catch (x) {}
    })();
  });
  autoBootTab();
})();
