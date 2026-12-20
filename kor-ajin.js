// 아진(초5) 국어 · 오늘 2지문 — [지문 1] 기본권 충돌(노키즈존) / [지문 2] 픽토그램(성 고정 관념)
// 지문마다 100점 시험형: 객관식 2문항(24점) + 서술형 2문항(16점) + 논술형 3문항(60점 · 필수 요소별 부분점수)
//   100점 시험형 루브릭(필수 요소별 부분점수 · 자가 체크 · ○/△/× 채점 · 피드백) + PNG 합본 저장
// 왼쪽: 지문(원문 그대로) · 오른쪽: 문제 · 위쪽 탭으로 지문 1 ↔ 지문 2 전환
// 새 유형 테스트 페이지: 기존 kor.html / kor-pen.js / 대시보드 / 구글 시트는 건드리지 않음.
(function () {
  if (!document.getElementById('korapp')) return;

  var TABKEY = 'kor-ajin-tab-v1';
  var root = document.getElementById('korapp');
  var OPT = ['①', '②', '③', '④', '⑤'];
  var TOTALQ = 7;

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
      lsk: 'kor-ajin-gwonri-v1',
      fileTag: '기본권충돌',
      pngTitle: '아진 국어 · [지문 1] 기본권 충돌(노키즈존)',
      sourceLine: '출처: 한국교육방송공사(EBS) 문해력 진단평가 초등 5학년 [10~12] 사회 · 지문 원문 그대로',
      passage: [
        '인간이 인간답게 살기 위해서 가장 필요한 것이 무엇일까? 여러 가지 필요한 것이 많지만 인간으로서 누릴 수 있는 권리를 법으로 지켜 주는 것이 무엇보다 중요하다. ‘기본권’은 헌법으로 지켜 주는 국민의 기본적인 권리이다. 기본권에는 모든 국민은 똑같이 법 앞에서 차별받지 않을 ‘평등권’과 직업이나 사는 곳을 자신이 원하는 대로 <span class="jm">ⓐ</span> 선택할 수 있는 ‘자유권’이 있다. 또 나라의 중요한 일을 정하거나 대표를 뽑는 데 참여할 수 있는 ‘참정권’도 있다.',
        '그런데 만약 사람들 사이에 권리가 <span class="jm">ⓑ</span> 충돌하는 경우에는 어떻게 해야 할까? 예를 들어, 어린이가 들어오지 못하게 막는 가게가 최근 늘면서 사람들 사이에 갈등이 벌어지는 상황을 생각해 볼 수 있다. 이런 경우 어린이의 가게 출입을 <span class="jm">ⓒ</span> 제한하는 것이 어린이와 부모의 자유를 해친다는 주장과, 그것은 가게 주인의 자유라는 주장이 맞서고 있다. 그러면 어린이 출입 제한은 어린이의 자유를 해치는 것일까? 아니면 가게 주인의 자유로운 영업 방법일까?',
        '이 문제에 대하여 경기 연구원은 2016년 경기도민 1,000명에게 설문 조사를 하였다. 그 결과 어린이의 출입을 막는 것이 ( ㉠ )고 생각하는 대답이 더 많았다. 하지만 국가 인권 위원회는 다른 의견을 나타내었다. 제주도의 한 식당이 9세 어린이와 그 부모가 가게에 들어오는 것을 막은 일이 있었다. 그러자 그 부모는 국가 인권 위원회에 가게 주인이 어린이를 차별한다는 주장을 하였다. 이에 국가 인권 위원회는 헌법의 평등권에 비추어 볼 때 어린이 출입 제한 구역이 어린이의 자유를 침해한다고 보고, 해당 식당에 이를 <span class="jm">ⓓ</span> 개선할 것을 요구하였다.',
        '모든 국민은 기본권을 가진다. 그런데 때로는 사람들 사이에 기본권이 충돌할 수 있으며, 그럴 때 누구의 권리가 우선할 것인지에 대해서는 서로 생각이 다를 수 있다. 따라서 그런 일이 일어날 때는 양쪽 모두의 권리를 존중할 수 있는 해결 방법을 찾고 서로 <span class="jm">ⓔ</span> 양보하는 태도가 필요하다.'
      ],
      mcq: [
        {
          id: 'q1', no: 1, tag: '내용 이해', pts: 12,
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
          id: 'q2', no: 2, tag: '<보기> 적용', pts: 12,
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
          id: 'b1', no: 3, idx: 1, pts: 8,
          prompt: '노키즈존에서 부딪히는 두 사람의 권리(2점)와 갈등이 생기는 이유(2점)를 넣어, 이 글이 말하는 해결 태도(4점)를 한 문장으로 쓰시오.',
          rubric: [
            { w: 2, html: '노키즈존에서 부딪히는 두 사람의 권리' },
            { w: 2, html: '갈등이 생기는 이유' },
            { w: 4, html: '이 글이 말하는 해결 태도' }
          ]
        },
        {
          id: 'b2', no: 4, idx: 2, pts: 8,
          prompt: '만약 어른이 “가게 주인 마음대로 해도 된다”며 어린이 출입을 무조건 막기만 하면 어떤 문제가 생길까요? 글의 내용(2점)을 바탕으로 생길 수 있는 문제(3점)와 이유(3점)를 쓰시오.',
          rubric: [
            { w: 2, html: '글의 내용' },
            { w: 3, html: '생길 수 있는 문제' },
            { w: 3, html: '이유' }
          ]
        }
      ],
      subj: [
        {
          id: 's3', no: 5, tag: '비판적 사고', sub: '빈틈 찾기', pts: 20,
          prompt: '“어린이는 시끄러우니까 무조건 가게에 못 들어오게 하자”고 말하는 사람이 있어요. 이 말에서 틀리거나 위험한 점은 무엇인지 내 말로 써 보세요.',
          rubric: [
            { w: 7, html: '어린이를 모두 같다고 몰아넣는 말이 왜 위험한지 썼나요?', plain: '어린이를 모두 같다고 몰아넣는 말이 왜 위험한지 썼나요?', ex: '“쉬는 시간에 떠든 친구 몇 명 때문에 아무도 말을 못 하게 하면, 조용히 책을 보던 친구까지 같이 벌을 받아서 억울해.”' },
            { w: 7, html: '어린이도 평등권과 자유권이 있다는 것을 넣어 썼나요?', plain: '어린이도 평등권과 자유권이 있다는 것을 넣어 썼나요?', ex: '“운동장은 누구나 뛰어놀 자유가 있어. ‘키가 작은 친구는 운동장에 못 들어와’라고 하면 그 친구의 자유를 빼앗는 거야.”' },
            { w: 6, html: '어린이나 부모가 왜 억울할지 썼나요?', plain: '어린이나 부모가 왜 억울할지 썼나요?', ex: '“나는 매일 조용히 밥을 먹는데, ‘너희 반은 시끄러우니까 급식실에 못 들어와’라고 하면 나는 정말 억울할 것 같아.”' }
          ],
          guide: '“어린이는 모두 시끄럽다”고 한꺼번에 몰아넣는 말은 틀렸어요. 어린이도 국민이니까 똑같이 차별받지 않을 평등권과, 가고 싶은 가게에 갈 자유권이 있어요. 가게 주인의 자유도 소중하지만 ‘무조건’ 막으면 조용한 어린이나 부모까지 같이 차별을 받아 억울해질 수 있다는 점을 쓰면 좋아요.'
        },
        {
          id: 's4', no: 6, tag: '창의적 해결', sub: '새 규칙 만들기', pts: 20,
          prompt: '가게 주인도 편하고 어린이 가족도 기뻐할 ‘우리만의 새로운 가게 규칙’을 하나 만들어 보세요.',
          rubric: [
            { w: 6, html: '‘무조건 안 돼’도 ‘무조건 돼’도 아닌 새 규칙을 하나 썼나요?', plain: '‘무조건 안 돼’도 ‘무조건 돼’도 아닌 새 규칙을 하나 썼나요?', ex: '“복도에서 뛰면 바로 혼내지 말고, 먼저 ‘천천히 걸어가자’고 한 번 알려 주는 규칙을 만들자.”' },
            { w: 8, html: '이 글에 없는 나만의 특별한 방법을 넣었나요?', plain: '이 글에 없는 나만의 특별한 방법을 넣었나요?', ex: '“모둠 발표 순서는 ‘운명의 룰렛’을 돌려서 정하면 누구도 싸우지 않을 것 같아.”' },
            { w: 6, html: '가게 주인과 손님, 둘 다 좋아할 이유를 썼나요?', plain: '가게 주인과 손님, 둘 다 좋아할 이유를 썼나요?', ex: '“TV 볼 시간을 동생은 30분, 나는 30분으로 나누면 동생은 만화를 보고 나는 축구를 볼 수 있어서 둘 다 좋아.”' }
          ],
          guide: '예를 들어 “조용히 밥을 먹는 어린이 손님에게는 아이스크림을 하나 더 주기”, “오후 3~5시는 어린이가 있는 손님도 반갑게 맞이하고 자리를 미리 비워 두기”처럼 주인과 손님이 함께 좋아하는 규칙을 만들어 보세요. 주인은 장사도 잘되고, 어린이 가족은 차별받지 않고 편하게 가게에 올 수 있어야 해요.'
        },
        {
          id: 's5', no: 7, tag: '대화·공감', sub: '', pts: 20,
          prompt: '가게 문 앞 ‘어린이 출입 금지’ 안내문을 보고 속상해하는 친구나 동생에게 해 줄 따뜻한 말을 써 보세요.',
          rubric: [
            { w: 6, html: '속상한 마음을 먼저 알아 주는 말을 썼나요?', plain: '속상한 마음을 먼저 알아 주는 말을 썼나요?', ex: '“네가 매번 먼저 청소해서 힘들었겠다. 나도 그런 기분 알아.”' },
            { w: 8, html: '가게 주인의 입장도 부드럽게 설명했나요?', plain: '가게 주인의 입장도 부드럽게 설명했나요?', ex: '“사서 선생님이 큰 소리로 떠들지 말라고 하신 건, 책을 읽는 다른 친구들도 있어서래.”' },
            { w: 6, html: '기분이 나아지게 하는 말로 마무리했나요?', plain: '기분이 나아지게 하는 말로 마무리했나요?', ex: '“그래도 우리 재밌는 거 보러 다른 데 가자! 내가 옆에 있어 줄게.”' }
          ],
          guide: '“못 들어가서 정말 속상했겠다”처럼 친구의 마음을 먼저 읽어 주세요. 그리고 “가게 주인도 조용히 쉬고 싶은 손님이 있을까 봐 그랬대”처럼 가게 주인의 입장도 부드럽게 들려주세요. 마지막으로 “우리랑 잘 맞는 다른 가게를 찾아보자”처럼 기분이 나아지는 말로 마무리하면 좋아요.'
        }
      ]
    },
    {
      id: 't2',
      tabLabel: '[지문 2] 픽토그램(성 고정 관념)',
      barTag: '[지문 2] 픽토그램(성 고정 관념) · 100점',
      bigTag: 'EBS 초등 문해력 · [1~3] 예술 · 픽토그램',
      headTitle: '[1~3] 다음 글을 읽고 물음에 답하시오.',
      lsk: 'kor-ajin-picto-v1',
      fileTag: '픽토그램',
      pngTitle: '아진 국어 · [지문 2] 픽토그램(성 고정 관념)',
      sourceLine: '출처: 한국교육방송공사(EBS) 문해력 진단평가 초등 5학년 [1~3] 예술 · 지문 원문 그대로',
      passage: [
        '픽토그램이란 어떤 물건이나 시설, 행동 등을 누가 보아도 쉽게 알 수 있도록 표현한 그림 문자이다. 픽토그램은 물건이나 시설, 행동의 핵심적인 요소를 ㉠ <span class="hl"><b class="sym">뽑아</b></span> 전형적이고 단순한 모양으로 표현한다. 또 약속된 모양을 사용해 많은 사람이 픽토그램의 내용을 쉽게 알아볼 수 있게 만든다.',
        '픽토그램은 중요한 정보를 쉽고 빠르게 전달할 수 있기 때문에 말이나 글자로 소통하기 어려운 장애인, 어린이, 외국인 등에게 유용하다. 또한 말이나 글자를 잘 이해할 수 있는 사람에게도 중요한 내용을 쉽게 전달하는 데 쓰인다. 예를 들어 교통 표지판에 사용되는 픽토그램은 운전자가 운전에 집중하면서도 꼭 필요한 정보를 빠르고 정확하게 파악할 수 있도록 한다. 그래서 공항이나 유명 관광지, 공공 장소 등에서는 중요한 장소를 표시하거나 행동 방식 등을 나타내기 위해 픽토그램을 사용한다.',
        '그러나 어떤 사람들은 픽토그램이 획일적으로 사용되는 것을 비판하기도 한다. 예를 들어 남자 화장실 픽토그램은 바지를 입은 파란색 사람으로, 여자 화장실 픽토그램은 치마를 입은 빨간색 사람으로 표시한다. 이는 화장실 픽토그램에서 사용하는 남성과 여성의 전형적인 옷차림과 색깔이다. 이러한 화장실 픽토그램은 성에 대한 사람들의 고정 관념이나 편견을 더 강하게 만든다. 그래서 성 고정 관념을 없앤 새로운 화장실 픽토그램을 제안하는 경우도 있다. 기존과 다른 모양과 색깔을 활용해 남녀 화장실을 표시하는 것이다. 그러나 화장실마다 제각각의 픽토그램을 사용한다면 사용자는 매우 불편할 것이다. 한눈에 남녀 화장실을 구별하기가 어려울 수 있기 때문이다.',
        '이처럼 픽토그램은 전형적인 모양을 사용해 편리함을 주는 동시에, 사람들의 고정 관념을 강하게 하기도 한다. 마치 <span class="hl"><b class="sym">㉡</b> 동전의 양면과 같은 특성을 가진 것이다.</span> 따라서 누구나 쉽게 정보를 이해할 수 있게 하면서도 사람들의 고정 관념이나 편견을 강하게 만들지 않는 픽토그램을 개발하기 위한 노력이 필요하다.'
      ],
      mcq: [
        {
          id: 'q1', no: 1, tag: '㉡ 이해', pts: 12,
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
          id: 'q2', no: 2, tag: '<보기> 적용', pts: 12,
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
          id: 'b1', no: 3, idx: 1, pts: 8,
          prompt: '이 글에 나온 픽토그램의 장점(2점)과 단점(2점)을 넣어, 글쓴이가 최종적으로 하고 싶은 말(4점)을 한 문장으로 쓰시오.',
          rubric: [
            { w: 2, html: '이 글에 나온 픽토그램의 장점' },
            { w: 2, html: '픽토그램의 단점' },
            { w: 4, html: '글쓴이가 최종적으로 하고 싶은 말' }
          ]
        },
        {
          id: 'b2', no: 4, idx: 2, pts: 8,
          prompt: '만약 동네마다 화장실 픽토그램 모양이 전부 다르면 어떤 일이 생길까요? 글의 내용(2점)을 바탕으로 생길 수 있는 문제(3점)와 이유(3점)를 한두 문장으로 쓰시오.',
          rubric: [
            { w: 2, html: '글의 내용' },
            { w: 3, html: '생길 수 있는 문제' },
            { w: 3, html: '이유' }
          ]
        }
      ],
      subj: [
        {
          id: 's3', no: 5, tag: '비판적 사고', sub: '고정 관념', pts: 20,
          prompt: '“바지 입은 파란색 사람, 치마 입은 빨간색 사람 그림이 제일 편해!” 하면서 지금 화장실 그림을 그대로 쓰자고 해요. 그냥 편하다는 이유만으로 이 그림을 계속 쓰면 왜 성 고정 관념이 더 세지고 공평하지 않게 될까요? 내 말로 써 보세요.',
          rubric: [
            { w: 7, html: '바지=남자, 치마=여자처럼 옷차림과 색깔이 성별을 딱 정해 놓는다는 점을 썼나요?', plain: '바지=남자, 치마=여자처럼 옷차림과 색깔이 성별을 딱 정해 놓는다는 점을 썼나요?', ex: '“파란색을 좋아하는 남자아이가 분홍색 필통을 쓰면 ‘여자 같다’고 놀리는 건, 색깔에 성별을 딱 붙여 놓은 거야.”' },
            { w: 7, html: '편리해도 그 그림이 성 고정 관념이나 편견을 더 세게 만든다는 것을 이 글과 이어서 설명했나요?', plain: '편리해도 그 그림이 성 고정 관념이나 편견을 더 세게 만든다는 것을 이 글과 이어서 설명했나요?', ex: '“학급 회의에서 ‘남자아이는 발표, 여자아이는 기록’으로 나누면 하기는 편해도, 여자아이도 발표하고 싶다는 생각을 못 하게 돼.”' },
            { w: 6, html: '성별을 옷차림과 색깔로만 정하면 그 틀에 맞지 않는 사람이 따돌려지거나 불편해진다는 점을 내 말로 썼나요?', plain: '성별을 옷차림과 색깔로만 정하면 그 틀에 맞지 않는 사람이 따돌려지거나 불편해진다는 점을 내 말로 썼나요?', ex: '“머리를 짧게 자른 여자아이에게 ‘남자 같다’고 놀리면, 그 아이는 하고 싶은 머리도 못 하고 속상해져.”' }
          ],
          guide: '이 글은 “화장실 픽토그램은 성에 대한 사람들의 고정 관념이나 편견을 더 강하게 만든다”고 했어요. 바지 입은 파란 사람과 치마 입은 빨간 사람을 계속 쓰면, ‘남자는 이래야 하고 여자는 저래야 한다’는 틀이 당연한 것처럼 굳어져요. 편리하다는 이유만으로 그 그림을 계속 쓰면, 그 틀에 맞지 않는 옷차림이나 색깔을 좋아하는 사람이 이상해 보이거나 따돌려질 수 있어서 공평하지 않아요.'
        },
        {
          id: 's4', no: 6, tag: '창의적 해결', sub: '새 픽토그램 만들기', pts: 20,
          prompt: '성 고정 관념이 없으면서도 누가 봐도 한눈에 알아볼 수 있는 ‘새로운 화장실 픽토그램’을 글로 만들어 보세요. 어떤 모양과 색깔을 쓸지 구체적으로 설명해 보세요.',
          rubric: [
            { w: 6, html: '누구나 한눈에 알아볼 수 있게 단순하고 다 같이 정한 모양과 색깔로 만들었나요?', plain: '누구나 한눈에 알아볼 수 있게 단순하고 다 같이 정한 모양과 색깔로 만들었나요?', ex: '“급식 줄은 ‘빨강 팀은 왼쪽, 파랑 팀은 오른쪽’처럼 한 가지 규칙으로 정해 두면, 누가 봐도 헷갈리지 않고 금방 줄을 설 수 있어.”' },
            { w: 8, html: '이 글에 없는 나만의 새로운 아이디어를 넣었나요? (색깔 대신 모양으로 나누기, 어느 성별과도 상관없는 그림 등)', plain: '이 글에 없는 나만의 새로운 아이디어를 넣었나요? (색깔 대신 모양으로 나누기, 어느 성별과도 상관없는 그림 등)', ex: '“모둠 자리를 매주 바꿀 때 내가 좋아하는 동물 스티커를 책상에 붙여 두면, 내 자리를 헷갈리지 않고 어디든 쉽게 찾을 수 있어.”' },
            { w: 6, html: '왜 이 그림이 성 고정 관념을 없애는지, 그리고 왜 쓰기 편한지 두 가지 이유를 설명했나요?', plain: '왜 이 그림이 성 고정 관념을 없애는지, 그리고 왜 쓰기 편한지 두 가지 이유를 설명했나요?', ex: '“남자아이도 요리를 배우게 하면 집에서 아빠가 바쁠 때 남자아이도 도와줄 수 있고, 여자아이도 부담이 줄어서 둘 다 편해져.”' }
          ],
          guide: '예를 들어 “치마·바지 대신 변기 그림 두 개를 모양만 다르게 그리기”, “성별과 상관없는 초록색 하나로 정하고 점자 표시를 함께 넣기”, “남자·여자가 함께 걷는 두 사람 그림”처럼 단순한 그림 하나로 만들어 보세요. 그리고 “다 같이 정한 모양이라 한눈에 알아보기 쉽고, 특정 성별을 떠올리게 하는 옷차림이나 색깔을 쓰지 않아 고정 관념이 세지지 않는다”는 두 가지 이유를 함께 설명하면 좋아요.'
        },
        {
          id: 's5', no: 7, tag: '대화·공감', sub: '', pts: 20,
          prompt: '친구가 “남자는 파랑, 여자는 분홍이 편한데 왜 바꿔?” 하면서 새 화장실 픽토그램을 싫어해요. 친구를 혼내지 않고 마음을 헤아려 주면서, 새 그림이 왜 필요한지 따뜻하게 설명해 보세요.',
          rubric: [
            { w: 6, html: '친구가 왜 편하다고 느끼는지 그 마음을 먼저 알아 줬나요? (혼내거나 놀리지 않기)', plain: '친구가 왜 편하다고 느끼는지 그 마음을 먼저 알아 줬나요? (혼내거나 놀리지 않기)', ex: '“내가 어렸을 때부터 파란색이 좋았는데, 갑자기 바뀌면 나도 헷갈릴 것 같아. 네 마음 이해돼.”' },
            { w: 8, html: '색깔과 옷차림이 성 고정 관념을 세게 만들 수 있다는 것과, 새 그림도 다 같이 정한 모양이라야 한눈에 알아볼 수 있다는 것을 부드럽게 설명했나요?', plain: '색깔과 옷차림이 성 고정 관념을 세게 만들 수 있다는 것과, 새 그림도 다 같이 정한 모양이라야 한눈에 알아볼 수 있다는 것을 부드럽게 설명했나요?', ex: '“선생님이 ‘남자아이는 파랑, 여자아이는 분홍’이라고 정해 두면, 분홍을 좋아하는 남자아이가 놀림받을 수 있어. 그런데 우리 반 모두가 아는 모양으로 만들면 누구나 쉽게 찾을 수 있지.”' },
            { w: 6, html: '친구 기분이 상하지 않게 따뜻하게 마무리했나요?', plain: '친구 기분이 상하지 않게 따뜻하게 마무리했나요?', ex: '“그래도 네가 좋아하는 파란색을 같이 넣어 보자! 우리 반 그림을 함께 만들면 더 좋을 것 같아.”' }
          ],
          guide: '“파랑·분홍이 익숙해서 편하다고 느끼는 마음은 알아”처럼 먼저 공감해 주세요. 그다음 “바지=남자, 치마=여자처럼 색깔과 옷차림이 성별을 정해 버린다고 느끼는 사람도 있어”, “새 그림도 다 같이 정한 모양으로 만들면 한눈에 알아볼 수 있어”처럼 이 글의 내용을 부드럽게 들려주고, “우리 같이 어떤 모양이 좋을지 골라 보자”처럼 따뜻하게 마무리하면 좋아요.'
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
      selfchk: {}, rubric: {}, feedback: {}
    };
    SHORT.forEach(function (s) {
      d.strokes[s.id] = [];
      d.rubric[s.id] = ['', '', ''];
    });
    SUBJ.forEach(function (s) {
      d.strokes[s.id] = [];
      d.selfchk[s.id] = [false, false, false];
      d.rubric[s.id] = ['', '', ''];
      d.feedback[s.id] = '';
    });
    return d;
  }
  function loadState(lsk) {
    var d = defaultState();
    var raw = null;
    try { raw = localStorage.getItem(lsk); } catch (e) {}
    var s = null;
    try { s = JSON.parse(raw || 'null'); } catch (e) {}
    if (!s || typeof s !== 'object') return d;
    if (typeof s.fs === 'number' && s.fs >= 15 && s.fs <= 24) d.fs = Math.round(s.fs);
    if (s.pick && typeof s.pick === 'object') {
      ['q1', 'q2'].forEach(function (k) { if (OPT.indexOf(s.pick[k]) >= 0) d.pick[k] = s.pick[k]; });
    }
    if (s.strokes && typeof s.strokes === 'object') {
      ['b1', 'b2', 's3', 's4', 's5'].forEach(function (id) {
        if (Array.isArray(s.strokes[id])) {
          d.strokes[id] = s.strokes[id].filter(function (st) {
            return st && st.kind === 'pen' && Array.isArray(st.pts) && st.pts.length;
          });
        }
      });
    }
    d.submitted = !!s.submitted;
    SUBJ.forEach(function (sq) {
      var id = sq.id;
      if (s.selfchk && Array.isArray(s.selfchk[id])) {
        for (var i = 0; i < 3; i++) d.selfchk[id][i] = !!s.selfchk[id][i];
      }
      if (s.rubric && Array.isArray(s.rubric[id])) {
        for (var j = 0; j < 3; j++) {
          var v = s.rubric[id][j];
          d.rubric[id][j] = (v === 'o' || v === 't' || v === 'x') ? v : '';
        }
      }
      if (s.feedback && typeof s.feedback[id] === 'string') d.feedback[id] = s.feedback[id].slice(0, 500);
    });
    SHORT.forEach(function (sq) {
      var id = sq.id;
      if (s.rubric && Array.isArray(s.rubric[id])) {
        for (var j = 0; j < 3; j++) {
          var v = s.rubric[id][j];
          d.rubric[id][j] = (v === 'o' || v === 't' || v === 'x') ? v : '';
        }
      }
    });
    return d;
  }
  function loadTab(i) {
    TAB_IDX = i;
    T = TABS[i];
    MCQ = T.mcq;
    SHORT = T.short;
    SUBJ = T.subj;
    TOTALQ = MCQ.length + SHORT.length + SUBJ.length;
    ST = loadState(T.lsk);
  }
  function save() { try { localStorage.setItem(T.lsk, JSON.stringify(ST)); } catch (e) {} }
  function strokesOf(id) {
    return (ST.strokes[id] || []).filter(function (s) { return s && s.kind === 'pen' && s.pts && s.pts.length; });
  }

  // ===== 시험형 루브릭 · 점수 계산 =====
  function selfVal(sid, i) { return !!(ST.selfchk[sid] && ST.selfchk[sid][i]); }
  function subjSelfCount(sid) {
    var a = ST.selfchk[sid] || [];
    var n = 0; for (var i = 0; i < 3; i++) if (a[i]) n++;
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
  function gradeLabel(w, v) {
    if (v === 'o') return '○ 충분 · ' + w + '/' + w + '점';
    if (v === 't') return '△ 보완 · ' + Math.round(w / 2) + '/' + w + '점';
    if (v === 'x') return '× 미포함 · 0/' + w + '점';
    return '대기';
  }

  // ===== 필기(펜 전용) 공통 =====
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
    var h = '<div class="kx mview-pass">'
      + '<div class="bar">'
      +   '<a class="home" href="home.html">← 주말 미션</a>'
      +   '<h1>📝 아진 국어 · 오늘 2지문</h1>'
      +   '<span class="tag" id="barTag">' + esc(T.barTag) + '</span>'
      +   '<span class="testnote">※ 새 유형 테스트 페이지 (기존 국어·대시보드는 변경 없음)</span>'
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
    if (i === TAB_IDX || !TABS[i]) return;
    var fs = ST.fs;
    save();
    loadTab(i);
    ST.fs = fs;
    save();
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
    MCQ.forEach(function (q) { if (ST.pick[q.id]) n++; });
    SHORT.forEach(function (s) { if (strokesOf(s.id).length) n++; });
    SUBJ.forEach(function (s) { if (strokesOf(s.id).length) n++; });
    return n;
  }

  function mcqHtml(q) {
    var pick = ST.pick[q.id] || '';
    var sub = !!ST.submitted;
    var good = pick && pick === q.ans;
    var h = '<div class="card qcard" id="card_' + q.id + '">';
    h += '<div class="qhead"><span class="qno">' + q.no + '</span><span class="qtag">' + q.tag + '</span><span class="qpts">[' + q.pts + '점]</span>';
    if (sub && pick) h += '<span class="qm ' + (good ? 'o\\\">✓ 정답 +' + q.pts + '점' : 'x\\\">✗ 오답 +0점') + '</span>';
    else if (sub) h += '<span class="qm none">안 고름 +0점</span>';
    h += '</div>';
    h += '<div class="qstem">' + q.stem + '</div>';
    if (q.bogi) h += '<div class="bogi"><div class="bogih">&lt;보 기&gt;</div><div class="bogit">' + esc(q.bogi) + '</div></div>';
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
      if (good) h += '<div class="expl eo"><b>⭕ 맞았어요! (+' + q.pts + '점)</b>' + q.why + '</div>';
      else if (pick) h += '<div class="expl ex"><b>✗ 다시 확인해 봐요 — 정답은 ' + q.ans + ' (+0점)</b>' + q.why + '</div>';
      else h += '<div class="expl ex"><b>✗ 안 고른 문제예요 — 정답은 ' + q.ans + ' (+0점)</b>' + q.why + '</div>';
    }
    h += '</div>';
    return h;
  }

  function subjHtml(s) {
    var n = strokesOf(s.id).length;
    var scN = subjSelfCount(s.id);
    var h = '<div class="card scard" id="card_' + s.id + '">';
    h += '<div class="qhead"><span class="qno sub">' + s.no + '</span><span class="qtag lit">' + s.tag + '</span>'
      + (s.sub ? '<span class="qtag">' + s.sub + '</span>' : '')
      + '<span class="qpts">[' + s.pts + '점]</span>'
      + '<span class="qms">'
      +   '<span class="qm sc' + (scN ? ' on' : '') + '" id="scbadge_' + s.id + '">자가 체크 ' + scN + '/3</span>'
      +   '<span class="qm ' + (n ? 'o' : 'none') + '" id="badge_' + s.id + '">' + (n ? '✍️ 작성 완료' : '아직 안 씀') + '</span>'
      + '</span></div>';
    h += '<div class="qstem sp">' + s.prompt + '</div>';
    // 꼭 넣어야 할 것 (필수 요소) — 요소마다 바로 아래에 쉬운 예시 문장
    h += '<div class="rubble"><div class="rbh"><span>📌 꼭 넣어야 할 것 (필수 요소)</span><small>' + s.pts + '점 · 요소마다 점수가 따로 있어요</small></div><ol class="rblist">';
    s.rubric.forEach(function (r, i) {
      h += '<li><div class="rbrow1"><span class="rbi">' + (i + 1) + '</span><span class="rbt">' + r.html + '</span><span class="rbw">' + r.w + '점</span></div>'
        + '<div class="rbex"><b>예)</b>' + esc(r.ex || '') + '</div></li>';
    });
    h += '</ol></div>';
    // 펜 전용 필기 칸
    h += '<div class="penwrap"><canvas id="cv_' + s.id + '" role="img" aria-label="' + s.no + '번 논술형 답안 칸"></canvas></div>';
    h += '<div class="pentools" data-tools="' + s.id + '">'
      + '<button type="button" data-act="pen" data-pad="' + s.id + '">✏️ 펜</button>'
      + '<button type="button" data-act="erase" data-pad="' + s.id + '">🧽 지우개</button>'
      + '<button type="button" data-act="undo" data-pad="' + s.id + '">↶ 되돌리기</button>'
      + '<button type="button" data-act="clear" data-pad="' + s.id + '">전체 지우기</button>'
      + '<span class="pstat" id="stat_' + s.id + '"></span>'
      + '</div>';
    h += '<div class="penhint">펜으로만 써져요 · 손가락으로는 위아래 스크롤</div>';
    // 제출 전 자가 체크 3칸
    h += '<div class="selfchk" data-sc="' + s.id + '">'
      + '<div class="sc-h"><b>제출 전 자가 체크</b><span id="scnt_' + s.id + '">자가 체크 ' + scN + '/3</span></div>';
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
    var h = '<div class="card scard shcard" id="card_' + s.id + '">';
    h += '<div class="qhead"><span class="qno sh">' + s.no + '</span><span class="qtag sh">서술형 ' + s.idx + '</span>'
      + '<span class="qpts">[' + s.pts + '점]</span>'
      + '<span class="qms">'
      +   '<span class="qm ' + (n ? 'o' : 'none') + '" id="badge_' + s.id + '">' + (n ? '✍️ 작성 완료' : '아직 안 씀') + '</span>'
      + '</span></div>';
    h += '<div class="qstem sp">' + shortPromptHtml(s.prompt) + '</div>';
    // 펜 전용 필기 칸 (루브릭·쓰는 법 상자 없이 문제와 답안 칸만)
    h += '<div class="penwrap"><canvas id="cv_' + s.id + '" role="img" aria-label="' + s.no + '번 서술형 답안 칸"></canvas></div>';
    h += '<div class="pentools" data-tools="' + s.id + '">'
      + '<button type="button" data-act="pen" data-pad="' + s.id + '">✏️ 펜</button>'
      + '<button type="button" data-act="erase" data-pad="' + s.id + '">🧽 지우개</button>'
      + '<button type="button" data-act="undo" data-pad="' + s.id + '">↶ 되돌리기</button>'
      + '<button type="button" data-act="clear" data-pad="' + s.id + '">전체 지우기</button>'
      + '<span class="pstat" id="stat_' + s.id + '"></span>'
      + '</div>';
    h += '<div class="penhint">펜으로만 써져요 · 손가락으로는 위아래 스크롤</div>';
    h += '</div>';
    return h;
  }

  function shortGradeHtml() {
    var h = '<div class="rbtable shtable" id="shtable">';
    h += '<div class="rbttl">✍️ 서술형 채점표 <small>(서술형 16점 · 문항당 8점)</small></div>';
    h += '<div class="rblegend">문제 안의 점수 부분마다 <b>○ 충분</b>(만점) / <b>△ 보완</b>(절반·반올림) / <b>× 미포함</b>(0점) · 같은 칩을 다시 누르면 <b>대기</b>로 돌아가요.</div>';
    SHORT.forEach(function (s) {
      var gN = subjScoredCount(s), gS = subjScore(s);
      h += '<div class="rbq" id="rbq_' + s.id + '">';
      h += '<div class="rbqh"><b>서술형 ' + s.idx + ' · ' + s.no + '번</b><span class="qpts">' + s.pts + '점</span>'
        + '<span class="rbsum" id="rbsum_' + s.id + '">' + (gN ? (gS + ' / ' + s.pts + '점') : ('채점 대기 / ' + s.pts + '점')) + '</span></div>';
      s.rubric.forEach(function (r, i) {
        var v = rubricVal(s.id, i);
        h += '<div class="rbrow" data-rq="' + s.id + '" data-ri="' + i + '">'
          + '<div class="rbe"><span class="rbi">' + (i + 1) + '</span><span class="rbt">' + r.html + '</span><span class="rbw">' + r.w + '점</span></div>'
          + '<div class="rbctl"><span class="rbchips">'
          + '<button type="button" data-rq="' + s.id + '" data-ri="' + i + '" data-v="o" title="○ 충분 (만점)" aria-label="○ 충분"' + (v === 'o' ? ' class="on"' : '') + '>○</button>'
          + '<button type="button" data-rq="' + s.id + '" data-ri="' + i + '" data-v="t" title="△ 보완 (절반·반올림)" aria-label="△ 보완"' + (v === 't' ? ' class="on"' : '') + '>△</button>'
          + '<button type="button" data-rq="' + s.id + '" data-ri="' + i + '" data-v="x" title="× 미포함 (0점)" aria-label="× 미포함"' + (v === 'x' ? ' class="on"' : '') + '>×</button>'
          + '</span><span class="rstate' + (v ? ' on' : '') + '" id="rbstate_' + s.id + '_' + i + '">' + gradeLabel(r.w, v) + '</span></div>'
          + '</div>';
      });
      h += '</div>';
    });
    h += '</div>';
    return h;
  }

  function rubricTableHtml() {
    var h = '<div class="rbtable" id="rbtable">';
    h += '<div class="rbttl">🧮 논술형 루브릭 채점표 <small>(논술형 60점 · 필수 요소별 부분점수)</small></div>';
    h += '<div class="rbguide">💡 필수 요소 1개 빠지면 부분감점 · 자가 체크 vs 실제 채점 비교</div>';
    h += '<div class="rblegend">채점 기준: <b>○ 충분</b>(만점) / <b>△ 보완</b>(절반·반올림) / <b>× 미포함</b>(0점) · 같은 칩을 다시 누르면 <b>대기</b>로 돌아가요.</div>';
    SUBJ.forEach(function (s) {
      var scN = subjSelfCount(s.id);
      var gN = subjScoredCount(s), gS = subjScore(s);
      h += '<div class="rbq" id="rbq_' + s.id + '">';
      h += '<div class="rbqh"><b>' + s.no + '번 · ' + s.tag + (s.sub ? ' (' + s.sub + ')' : '') + '</b><span class="qpts">' + s.pts + '점</span>'
        + '<span class="rbselfsum" id="rbselfsum_' + s.id + '">자가 체크 ' + scN + '/3</span>'
        + '<span class="rbsum" id="rbsum_' + s.id + '">' + (gN ? (gS + ' / ' + s.pts + '점') : ('채점 대기 / ' + s.pts + '점')) + '</span></div>';
      s.rubric.forEach(function (r, i) {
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
    h += '</div>';
    return h;
  }

  function resultHtml() {
    var subAny = anySubjScored(), shAny = anyShortScored();
    var sdone = SUBJ.filter(function (s) { return strokesOf(s.id).length > 0; }).length;
    var shdone = SHORT.filter(function (s) { return strokesOf(s.id).length > 0; }).length;
    var h = '<div class="result" id="result">';
    h += '<div class="scorebar">'
      + '<div class="sbox"><span>객관식</span><b id="scObj">' + mcqScore() + ' / 24점</b></div>'
      + '<div class="sbox"><span>서술형</span><b id="scShort">' + (shAny ? shortTotal() + ' / 16점' : '채점 대기 / 16점') + '</b></div>'
      + '<div class="sbox"><span>논술형</span><b id="scSub">' + (subAny ? subjTotal() + ' / 60점' : '채점 대기 / 60점') + '</b></div>'
      + '<div class="sbox tot"><span>총점</span><b id="scTot">' + ((subAny || shAny) ? (mcqScore() + shortTotal() + subjTotal()) + ' / 100점' : '채점 대기 / 100점') + '</b></div>'
      + '</div>';
    h += '<div class="tnote">※ 객관식 24점 + 서술형 16점 + 논술형 60점 = 총 100점 · ○ 만점 / △ 절반(반올림) / × 0점</div>';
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
      h += '<div class="rbig"><span>객관식 즉시 채점 결과</span><b class="' + (mcqScore() === 24 ? 'allok' : '') + '">' + mcqScore() + ' / 24점</b></div>';
      h += rows;
      h += '<div class="rexps">' + expls + '</div>';
      h += '<div class="rsubj">서술형: 2문항 중 <b>' + shdone + '문항</b> 작성 ✍️ · 논술형: 3문항 중 <b>' + sdone + '문항</b> 작성 ✍️ — 아래 채점표에서 ○ / △ / ×로 채점해 보세요.</div>';
    } else {
      h += '<div class="rpending">‘채점 · 결과 보기’를 누르면 객관식 정답과 문항별 해설이 열리고 결과가 저장돼요. 서술형·논술형은 아래 채점표에서 ○ / △ / ×로 바로 채점할 수 있어요. (현재 서술형 2문항 중 <b>' + shdone + '문항</b>, 논술형 3문항 중 <b>' + sdone + '문항</b> 작성 ✍️)</div>';
    }
    h += shortGradeHtml();
    h += rubricTableHtml();
    h += '</div>';
    return h;
  }

  function submitHtml() {
    var h = '<div class="card fcard" id="rescard">';
    h += '<div class="ftitle">📊 채점 · 피드백 결과 카드</div>';
    h += '<div class="fdesc">객관식 2문항(24점)은 고르는 즉시, 서술형 2문항(16점)과 논술형 3문항(60점)은 아래 채점표에서 ○ / △ / ×로 채점하면 바로 계산돼요.</div>';
    h += '<div class="fmiss" id="fmiss"></div>';
    h += '<button type="button" class="go" id="btnGrade">' + (ST.submitted ? '↻ 다시 채점 · 결과 새로 보기' : '채점 · 결과 보기') + '</button>';
    h += resultHtml();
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
    h += '<div class="rprog" id="rprog"><div class="rprogtop"><b>진행 · 자동 저장됨 · 총 100점</b><span id="progTxt">' + done + ' / ' + TOTALQ + ' 완료</span></div>'
      + '<div class="pbar"><i id="pfill" style="width:' + Math.round(done / TOTALQ * 100) + '%"></i></div></div>';

    h += '<div class="sect"><span class="sectn">Section A</span><b>객관식 2문항 (24점)</b><small>수능형 5지선다 — 각 12점</small></div>';
    MCQ.forEach(function (q) { h += mcqHtml(q); });

    h += '<div class="sect"><span class="sectn">Section B</span><b>서술형 2문항 (16점)</b><small>8점 + 8점 · 문제 안의 점수 부분을 넣어 펜으로 답 쓰기</small></div>';
    SHORT.forEach(function (s) { h += shortHtml(s); });

    h += '<div class="sect"><span class="sectn">Section C</span><b>논술형 3문항 (60점)</b><small>20점 × 3 · 필수 요소별 부분점수 — 비판 · 창의 · 공감</small></div>';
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
    SHORT.forEach(function (s) { initPad(s.id); });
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
    // 자가 체크 체크박스
    rt.querySelectorAll('.sck').forEach(function (bt) {
      bt.onclick = function () {
        var sid = bt.getAttribute('data-sc'), si = parseInt(bt.getAttribute('data-si'), 10);
        if (!ST.selfchk[sid]) ST.selfchk[sid] = [false, false, false];
        ST.selfchk[sid][si] = !ST.selfchk[sid][si];
        save();
        refreshSelfUI(sid);
      };
    });
    // 루브릭 ○ / △ / × 칩
    rt.querySelectorAll('.rbchips button').forEach(function (bt) {
      bt.onclick = function () {
        var sid = bt.getAttribute('data-rq'), ri = parseInt(bt.getAttribute('data-ri'), 10), v = bt.getAttribute('data-v');
        if (!ST.rubric[sid]) ST.rubric[sid] = ['', '', ''];
        ST.rubric[sid][ri] = (ST.rubric[sid][ri] === v) ? '' : v;
        save();
        refreshRubricUI(sid, ri);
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
    SHORT.forEach(function (s) { updatePadUI(s.id); });
    SUBJ.forEach(function (s) { updatePadUI(s.id); refreshSelfUI(s.id); });
    refreshScores();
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

  function refreshSelfUI(sid) {
    var arr = ST.selfchk[sid] || [false, false, false];
    var n = subjSelfCount(sid);
    document.querySelectorAll('.sck[data-sc="' + sid + '"]').forEach(function (bt) {
      var i = parseInt(bt.getAttribute('data-si'), 10);
      var on = !!arr[i];
      bt.classList.toggle('on', on);
      bt.setAttribute('aria-checked', on ? 'true' : 'false');
      var bx = bt.querySelector('.box'); if (bx) bx.textContent = on ? '☑' : '☐';
    });
    var b = document.getElementById('scbadge_' + sid);
    if (b) { b.textContent = '자가 체크 ' + n + '/3'; b.classList.toggle('on', n > 0); }
    var c = document.getElementById('scnt_' + sid);
    if (c) c.textContent = '자가 체크 ' + n + '/3';
    var cs = document.getElementById('rbselfsum_' + sid);
    if (cs) cs.textContent = '자가 체크 ' + n + '/3';
    for (var i = 0; i < 3; i++) {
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
    var subAny = anySubjScored(), shAny = anyShortScored();
    var o = document.getElementById('scObj'); if (o) o.textContent = mcqScore() + ' / 24점';
    var sh = document.getElementById('scShort');
    if (sh) sh.textContent = shAny ? (shortTotal() + ' / 16점') : '채점 대기 / 16점';
    var sb = document.getElementById('scSub');
    if (sb) sb.textContent = subAny ? (subjTotal() + ' / 60점') : '채점 대기 / 60점';
    var tt = document.getElementById('scTot');
    if (tt) tt.textContent = (subAny || shAny) ? ((mcqScore() + shortTotal() + subjTotal()) + ' / 100점') : '채점 대기 / 100점';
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
    function addPad(s, isShort) {
      var gN = subjScoredCount(s), gS = subjScore(s);
      var scLbl = gN ? (gS + ' / ' + s.pts + '점') : ('채점 대기 / ' + s.pts + '점');
      var headTxt = isShort ? ('서술형 ' + s.idx + ' · ' + s.no + '번  [' + scLbl + ']')
        : (s.no + '번 · ' + s.tag + (s.sub ? ' (' + s.sub + ')' : '') + '  [' + scLbl + ']');
      items.push({ t: 'head', text: headTxt, y: y });
      y += 42;
      var lines = wrapLines(scratch, s.prompt, W - PX * 2, '23px ' + F);
      items.push({ t: 'text', lines: lines, font: '23px ' + F, color: '#33405a', lh: 33, y: y });
      y += lines.length * 33 + 10;
      if (isShort) {
        // 서술형: 문제 안 점수 부분별 채점 결과
        s.rubric.forEach(function (r, i) {
          var v = rubricVal(s.id, i);
          var gl = v === 'o' ? ('○ 충분 (' + r.w + '/' + r.w + '점)')
            : v === 't' ? ('△ 보완 (' + Math.round(r.w / 2) + '/' + r.w + '점)')
            : v === 'x' ? ('× 미포함 (0/' + r.w + '점)') : '채점 대기';
          var lineTxt = '요소 ' + (i + 1) + ' [' + r.w + '점] ' + r.html + '  —  채점 ' + gl;
          var rl = wrapLines(scratch, lineTxt, W - PX * 2, '20px ' + F);
          var col = v === 'o' ? '#1e6b3a' : v === 't' ? '#8a5a00' : v === 'x' ? '#9c1f1f' : '#5a6577';
          items.push({ t: 'text', lines: rl, font: '20px ' + F, color: col, lh: 27, y: y });
          y += rl.length * 27 + 2;
        });
      } else {
        // 필수 요소별 배점 · 자가 체크 · 실제 채점
        s.rubric.forEach(function (r, i) {
          var v = rubricVal(s.id, i), sc = selfVal(s.id, i);
          var gl = v === 'o' ? ('○ 충분 (' + r.w + '/' + r.w + '점)')
            : v === 't' ? ('△ 보완 (' + Math.round(r.w / 2) + '/' + r.w + '점)')
            : v === 'x' ? ('× 미포함 (0/' + r.w + '점)') : '채점 대기';
          var lineTxt = '필수 요소 ' + (i + 1) + ' [' + r.w + '점] ' + r.plain + '  —  자가 ' + (sc ? '✓' : '—') + ' · 채점 ' + gl;
          var rl = wrapLines(scratch, lineTxt, W - PX * 2, '20px ' + F);
          var col = v === 'o' ? '#1e6b3a' : v === 't' ? '#8a5a00' : v === 'x' ? '#9c1f1f' : '#5a6577';
          items.push({ t: 'text', lines: rl, font: '20px ' + F, color: col, lh: 27, y: y });
          y += rl.length * 27 + 2;
        });
      }
      y += 8;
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
      y += box.h + 14;
      var fb = (ST.feedback[s.id] || '').trim();
      if (fb) {
        var fl = wrapLines(scratch, '피드백: ' + fb, W - PX * 2, '20px ' + F);
        items.push({ t: 'text', lines: fl, font: '20px ' + F, color: '#1e5b35', lh: 28, y: y });
        y += fl.length * 28 + 4;
      }
      y += 22;
    }

    addText(T.pngTitle, 'bold 32px ' + F, '#1d2430', 44, 6);
    addText('내 손글씨 답안 (서술형 3~4번 · 논술형 5~7번) · 100점 시험형 루브릭 · ' + fmtNow(), '21px ' + F, '#5a6577', 30, 10);
    var subAny = anySubjScored(), shAny = anyShortScored();
    addText('객관식 점수: ' + mcqScore() + ' / 24점   ·   서술형 점수: ' + (shAny ? (shortTotal() + ' / 16점') : '채점 대기 / 16점'), 'bold 24px ' + F, '#2d5bb8', 36, 0);
    addText('논술형 점수: ' + (subAny ? (subjTotal() + ' / 60점') : '채점 대기 / 60점')
      + '   ·   총점: ' + ((subAny || shAny) ? ((mcqScore() + shortTotal() + subjTotal()) + ' / 100점') : '채점 대기 / 100점'), 'bold 24px ' + F, '#2d5bb8', 36, 6);
    var objParts = [];
    MCQ.forEach(function (q) {
      var p = ST.pick[q.id] || '', g = p === q.ans;
      objParts.push(q.no + '번 ' + (p || '안 고름') + (g ? (' ✓ 정답 +' + q.pts + '점') : (' ✗ 정답 ' + q.ans + ' +0점')));
    });
    addText('객관식 2문항: ' + objParts.join('  ·  '), '21px ' + F, '#33405a', 32, 6);
    addText('시험형 루브릭 기준: ○ 충분 = 만점 · △ 보완 = 절반(반올림) · × 미포함 = 0점 · 필수 요소 1개 빠지면 부분감점', '19px ' + F, '#5a6577', 28, 16);

    SHORT.forEach(function (s) { addPad(s, true); });
    SUBJ.forEach(function (s) { addPad(s, false); });
    addText(T.sourceLine + ' · study-pad 테스트 페이지', '18px ' + F, '#7a8499', 26, 0);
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
    var anyStroke = SHORT.concat(SUBJ).some(function (s) { return strokesOf(s.id).length > 0; });
    if (!anyStroke) { alert('아직 손글씨로 쓴 답안이 없어요. 서술형 3~4번·논술형 5~7번 칸에 먼저 써 줘.'); return; }
    var c = buildCombinedPng();
    var fname = '국어_아진_' + T.fileTag + '_답안_' + ymd() + '.png';
    c.toBlob(function (blob) {
      if (!blob) { alert('이미지를 만들지 못했어요.'); return; }
      if (lastPngUrl) { try { URL.revokeObjectURL(lastPngUrl); } catch (e) {} }
      lastPngUrl = URL.createObjectURL(blob);
      area.innerHTML = '<div class="expwrap">'
        + '<div class="expbar"><a class="go dlbtn" id="dlPng" href="' + lastPngUrl + '" download="' + fname + '">⬇︎ PNG 저장 (' + fname + ')</a></div>'
        + '<img class="expimg" id="expImg" src="' + lastPngUrl + '" alt="서술형·논술형 손글씨 답안 합본">'
        + '<div class="penhint">아이패드에서는 이미지를 길게 눌러 ‘사진 앱에 저장’을 눌러도 돼요. 안 쓰고 비운 칸은 “아직 쓰지 않음”으로 들어가요.</div>'
        + '</div>';
      var wrap = document.getElementById('expArea');
      if (wrap && wrap.scrollIntoView) { try { wrap.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (e) {} }
    }, 'image/png');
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
    '.pentools{display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-top:6px}',
    '.pentools button{font:inherit;font-size:14px;font-weight:700;padding:7px 12px;border-radius:12px;border:2px solid #d2d9e5;background:#fff;color:#1d2430}',
    '.pentools button.on{border-color:#1d2430;background:#1d2430;color:#fff}',
    '.pstat{margin-left:auto;font-size:12.5px;font-weight:800;color:#2d5bb8;white-space:nowrap}',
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
    '.expwrap{margin-top:12px}',
    '.expbar{display:flex;align-items:center;gap:10px;flex-wrap:wrap}',
    'a.go.dlbtn{display:block;text-decoration:none;text-align:center;width:100%;padding:12px 16px;font-size:16px;margin-top:0;border-radius:14px;background:#2d5bb8;color:#fff;font-weight:800}',
    '.expimg{display:block;width:100%;height:auto;border-radius:12px;border:2px solid #cfd6e3;background:#fff;margin-top:10px}',
    '.fnote{margin-top:12px;font-size:12.5px;color:#7a8499;line-height:1.5;border-top:1px dashed #d2d9e5;padding-top:8px}',
    '@media (max-width:819px){',
    '  html,body{overflow-x:hidden}',
    '  .bar{padding:calc(6px + env(safe-area-inset-top)) 10px 6px;gap:6px}',
    '  .bar h1{font-size:16.5px;white-space:normal;margin:0;line-height:1.3}',
    '  .home{font-size:13px;padding:4px 2px;flex:0 0 auto}',
    '  .tag{font-size:11.5px;padding:2px 8px;white-space:normal;line-height:1.35}',
    '  .tag.big{font-size:12px}',
    '  .testnote{display:none}',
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
    '  .exview summary{padding:12px}',
    '  .rbfb textarea{font-size:15px;min-height:48px}',
    '  button.go{padding:14px;font-size:17px}',
    '  .sbox b{font-size:17px}',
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
    '}'
  ].join('\n');

  var st0 = document.createElement('style'); st0.textContent = CSS + '\n' + EXTRA_CSS; document.head.appendChild(st0);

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
      var savedTab = parseInt(localStorage.getItem(TABKEY), 10);
      if (savedTab === 0 || savedTab === 1) initIdx = savedTab;
    } catch (e) {}
  }
  loadTab(initIdx);
  if (queryTab != null) { try { localStorage.setItem(TABKEY, String(initIdx)); } catch (e) {} }
  skeleton();
  syncTabUI();
  renderRight();
})();
