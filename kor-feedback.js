// 아똥이 국어 채점 결과 · 피드백 페이지 (kor-feedback.html?id=<제출ID>)
// 정적 데이터만 사용 — localStorage 저장/읽기 없음. 새 제출은 FEEDBACK_DATA에 항목을 추가하면 됨.
(function () {
  var FEEDBACK_DATA = {
    '국어아똥이1220-p1': {
      title: '아똥이 국어 · [지문 1] 기본권 충돌(노키즈존)',
      subtitle: '2026-12-20 22:25 제출본 채점 결과',
      imgRow: 145,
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
          myAnswer: '1번 ②\n2번 ④',
          rows: [
            { mark: '○', label: '1번 ②', pts: '+5점' },
            { mark: '○', label: '2번 ④', pts: '+5점' }
          ],
          praise: '둘 다 정확해요!'
        },
        {
          tag: '서술형', title: '서술 1 · 3번', score: 4, max: 12, tone: 'low',
          myAnswer: '자유권, 평등권, 참정권\n어린이가 자유롭게 놀아야하는데 부모가\n함부로 못 데려가니까 자유를 느끼지 못하고,\n아이가 있는 사람은 상관안하니까 내\n알바 아닌 이런식으로 그러기 때문입니다.',
          rows: [
            { mark: '△', label: '두 사람 권리', pts: '2/3', text: '자유권·평등권·참정권을 적었는데, **가게 주인의 자유 vs 어린이·부모의 자유·평등**으로 짝지어 쓰면 좋아요.' },
            { mark: '△', label: '갈등 이유', pts: '2/3', text: '아이·부모가 불편한 점은 잘 짚었는데 **두 권리가 서로 부딪혀서** 갈등이 난다는 말을 넣어 주세요.' },
            { mark: '×', label: '해결 태도', pts: '0/6', text: '*"서로 존중하고 이해하며 함께 방법을 찾는다"* 같은 **해결 태도** 한 문장을 덧붙여 주세요!' }
          ]
        },
        {
          tag: '서술형', title: '서술 2 · 4번', score: 10, max: 12, tone: 'good',
          myAnswer: '아이들의 자유권을 막고, 또한 가게 주인\n입장은 아이들이 안와 돈도 덜 벌집니다.\n이유는 노키즈존으로 아이가 입장 불가이기\n때문입니다.',
          rows: [
            { mark: '○', label: '글의 내용', pts: '4/4' },
            { mark: '○', label: '생길 문제', pts: '4/4', text: '아이 자유권 침해 + **가게 매출 감소**까지 현실적으로 아주 잘 썼어요!' },
            { mark: '△', label: '이유', pts: '2/4', text: '*"입장 불가여서"*를 한 단계 더 풀어 *"아이 자유권을 막으면 손님과 다툼이 늘고 손해도 커진다"*처럼 써 주세요.' }
          ]
        },
        {
          tag: '서술형', title: '서술 3 · 5번', score: 2, max: 6, tone: 'low',
          caseLine: '고른 사례: 도서관 열람실 조용히 하기 규칙',
          myAnswer: '1. 도서관 열람실 조용히 하기 규칙\n노키즈존 가지고 갈등이 일어나는것\n이유는 가게들은 어려서 충분히 자신을 케어\n하지 못한다고 기본 상식이 그렇게 돼있\n있기 때문입니다',
          rows: [
            { mark: '×', label: '닮은 점', pts: '0/3', text: '**도서관 규칙**과 노키즈존이 **어떤 점이 닮았는지**(예: *조용히 이용하려는 사람 vs 자유롭게 쓰려는 사람의 권리 충돌*)가 빠졌어요.' },
            { mark: '△', label: '주장과 이유', pts: '2/3', text: '아이들에 대한 고정관념 지적은 정말 좋아요! 맨 앞에 **내 주장(찬성 / 반대 / 조율)** 한 마디만 붙여 주세요.' }
          ]
        },
        {
          tag: '논술형', title: '논술 1 · 6번', score: 14, max: 20, tone: 'good',
          myAnswer: '가게 2층이면 됩니다. 그러야 모두가 평등권을 가질수\n있기 때문입니다. 그걸 해결하기 위해 1층부터 달라\n져야 합니다. 모든 엄마들은 노키즈존에 대해 기분이\n좋지는 않을것입니다. 그것을 그래도 조금 이해를 해줘\n야 합니다. 1층과 2층 무조건 똑같이 만들어야 합니다\n물론 크기가 다르거나 똑같진 않더라도 공평하게\n일주일은 이0',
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
    },
    '국어아똥이1220-p2': {
      title: '아똥이 국어 · [지문 2] 픽토그램(성 고정 관념)',
      subtitle: '2026-12-22 23:08 제출본 채점 결과',
      imgRow: 198,
      score: 29,
      max: 100,
      passScore: 95,
      breakdown: '객관식 0/10 · 서술형 11/30 · 논술형 18/60 · 보너스 +0/3',
      status: '통과 기준 95점 · 다시 도전 (8번 미작성 · 객관식 0/10)',
      statusTone: 'warn',
      backUrl: 'home.html?kid=2',
      retryUrl: 'kor-k2.html?p=2&v=18',
      retryLabel: '✏️ 지문 2 다시 쓰러 가기',
      items: [
        {
          tag: '객관식', title: '객관식 1·2번', score: 0, max: 10, tone: 'low',
          myAnswer: '1번 ⑤\n2번 ⑤',
          rows: [
            { mark: '×', label: '1번 ⑤ (정답 ④)', pts: '0/5', text: '**㉡ 동전의 양면**은 픽토그램에 *편리함*과 *고정 관념이 세지는 것*이 함께 들어 있다는 뜻이에요. ⑤는 글과 정반대예요 — 새 모양으로 바꿀수록 한눈에 알아보기 **더 어려워지고 불편해진다**고 했어요.' },
            { mark: '×', label: '2번 ⑤ (정답 ④)', pts: '0/5', text: '<보기>는 **남자아이 그림을 없애 고정 관념이 세지 않게** 했고, **다 같이 정한 단순한 모양**이라 누구나 한눈에 알아봤어요. 두 가지를 모두 지킨 ④가 정답!' }
          ],
          tip: '두 문제 모두 ⑤를 골랐어요. 지문에서 *"그러나~"* 뒤에 이어지는 **반대 입장**까지 읽고, *글과 반대되는 말*이 섞인 ⑤ 같은 선택지를 조심해요.'
        },
        {
          tag: '서술형', title: '서술 1 · 3번', score: 5, max: 12, tone: 'low',
          myAnswer: '픽토그램은 어떤 사람이든 이해할수있다. 하지만 단점은 예를 들면 여자 남자 차별 픽토그램이라고 오해해서 문제를 일으킬수 있다.',
          rows: [
            { mark: '○', label: '장점', pts: '3/3', text: '**"어떤 사람이든 이해할 수 있다"** — 누구나 쉽게 알아본다는 장점을 잘 짚었어요!' },
            { mark: '△', label: '단점', pts: '2/3', text: '**성 고정 관념·편견**이라는 말을 넣어 *"여자·남자 차별 픽토그램이라고 오해받아 고정 관념이 세질 수 있다"*처럼 쓰면 더 정확해요.' },
            { mark: '×', label: '글쓴이의 최종 생각', pts: '0/6', text: '*"따라서 누구나 알아보기 쉽게 하면서 고정 관념을 만들지 않는 픽토그램을 만들어야 한다"* — 글쓴이의 **최종 주장**이 빠졌어요. 마지막에 덧붙여 **한 문장**으로 써 보세요.' }
          ],
          praise: '장점은 이미 정확하게 잡았어요!',
          tip: '장점과 단점을 **한 문장** 안에 묶고, *"동전의 양면과 같지만 ~해야 한다"*로 끝을 맺으면 12점 만점!'
        },
        {
          tag: '서술형', title: '서술 2 · 4번', score: 4, max: 12, tone: 'low',
          myAnswer: '동네마다 픽토그램이 더 못생기거나 예쁘거나 하면 사람들이 “이 동네는 왜 이래?” 이렇게 생각해서 문제를 일으킬수있습니다.',
          rows: [
            { mark: '△', label: '글의 내용', pts: '2/4', text: '*"동네마다 모양이 전부 다르면"*이라는 조건은 맞게 가져왔어요. 그런데 *"못생기거나 예쁘거나"*처럼 **생김새** 문제로 넘어가 버렸어요 — 글의 내용은 **한눈에 남녀 화장실을 구별하기 어렵다**는 것이에요.' },
            { mark: '△', label: '생길 수 있는 문제', pts: '2/4', text: '**"사용자가 매우 불편하다"** · **"화장실을 잘못 찾을 수 있다"**처럼 구체적으로 적어 주세요.' },
            { mark: '×', label: '이유', pts: '0/4', text: '문제가 생기는 까닭 — *"한눈에 남녀 화장실을 구별하기 어렵기 때문이다"*를 붙이면 완성!' }
          ],
          praise: '사람들이 "이 동네는 왜 이래?" 하고 생각하는 장면을 떠올린 건 기발해요!',
          tip: '예: *"동네마다 화장실 픽토그램 모양이 다르면 사람들이 한눈에 남녀 화장실을 구별하기 어려워서 매우 불편할 것이다."*'
        },
        {
          tag: '서술형', title: '서술 3 · 5번', score: 2, max: 6, tone: 'low',
          caseLine: '고른 사례: 3. 장애인 주차 구역 그림',
          myAnswer: '3. 장애인 주차 구역 그림\n모두를 위해 잘될려고 만들었지만, 결국에는 누군가에게는 문제가 될수있었습니다.',
          rows: [
            { mark: '△', label: '닮은 점', pts: '2/3', text: '*"모두를 위해 만들었지만 누군가에게는 문제가 될 수 있다"* — **동전의 양면**과 닮았다는 점은 잡았어요! **장애인 주차 구역 그림**을 직접 언급하며 *"하나의 그림 모습이 장애인에 대한 고정 관념을 만들 수 있다"*처럼 이어 주세요.' },
            { mark: '×', label: '주장과 이유', pts: '0/3', text: '*"장애인을 한 가지 모습으로만 그리지 말고 여러 모습의 그림을 함께 쓰자"*처럼 **나의 주장**과 **이유**를 한 가지씩 써 보세요.' }
          ]
        },
        {
          tag: '논술형', title: '논술 1 · 6번', score: 8, max: 20, tone: 'low',
          myAnswer: '꼭 여자만 치마를 입는것이 아니니 치마를 입는 남자들에게 문제를 일으킬수 있습니다',
          rows: [
            { mark: '△', label: '따져 볼 부분', pts: '4/7', text: '*"꼭 여자만 치마를 입는 것은 아니다"* — **치마=여자**라는 고정 관념을 정확히 짚었어요! 여기에 *"그대로 쓸지 바꿀지"*(편리함 vs 고정 관념)를 분명히 적어 주세요.' },
            { mark: '△', label: '근거·이유 연결', pts: '4/7', text: '치마를 입는 남자에게 문제가 생긴다는 이유는 좋아요. **"익숙해서 한눈에 알아보기 편하다"**는 입장도 언급하고, *"그래도 고정 관념을 세게 만든다"*는 글의 내용을 근거로 이어 주세요.' },
            { mark: '×', label: '분명한 주장과 이유', pts: '0/6', text: '*"따라서 화장실 픽토그램은 바꾸되, 누구나 한눈에 알아볼 수 있는 단순한 모양으로 바꿔야 한다"*처럼 **내 주장**을 분명한 한 문장으로 써 보세요.' }
          ],
          praise: '"치마를 입는 남자"를 떠올린 시선이 정말 날카로워요!'
        },
        {
          tag: '논술형', title: '논술 2 · 7번', score: 10, max: 20, tone: 'mid',
          myAnswer: '치마를 입는 남자들이 오해하지 않게 화장실 픽토그램은 여자는 빨강 남자는 파랑으로 구분한다',
          rows: [
            { mark: '△', label: '지문 속 문제와 맞닿은 대안', pts: '3/6', text: '*"치마를 입는 남자들이 오해하지 않게"* — 옷차림으로 성별을 가르던 문제를 건드렸어요! 다만 **여자=빨강, 남자=파랑**도 지문에서 말한 고정 관념의 재료라는 점을 기억해요.' },
            { mark: '△', label: '새롭고 구체적인 아이디어', pts: '4/8', text: '**어떤 모양**인지가 빠졌어요. 예: *"남자·여자 구분 없이 두 사람이 나란히 선 단순한 그림 하나를 초록색 한 가지로 칠하고 점자 표시를 함께 붙인다"*처럼 **모양·색깔·방법**을 구체적으로!' },
            { mark: '△', label: '기대되는 효과·장점', pts: '3/6', text: '*"치마 입는 남자들이 오해하지 않는다"*는 효과는 썼어요. 거기에 **"누구나 한눈에 알아보기 쉽다"** 또는 **"고정 관념이 세지 않는다"**를 덧붙이면 6점!' }
          ],
          praise: '"치마를 입는 남자"에서 아이디어를 떠올린 건 정말 기발해요!',
          tip: '**모양·색깔·방법 → 왜 좋은지** 세 가지를 한두 문장씩 순서대로 채워 보세요.'
        },
        {
          tag: '논술형', title: '논술 3 · 8번', score: 0, max: 20, tone: 'todo',
          myAnswer: '“쓸까”',
          pending: '거의 쓰지 않음 ("쓸까"만)', pendingNote: '반대 입장 생각해 보기 10점 + 내 주장 보완하기 10점 — 다 쓰고 다시 제출하면 채점해 줄게요!'
        },
        {
          tag: '보너스', title: '★ 보너스 · 학교나 집에서 본 장면', score: 0, max: 3, plus: true, tone: 'todo',
          pending: '아직 쓰지 않음', pendingNote: '선택, 안 써도 감점 없음'
        }
      ]
    },
    '국어아똥이1227-p1': {
      title: '아똥이 국어 · 지구 온난화와 탄소 중립',
      subtitle: '2027-01-01 20:14 재제출본 채점 결과 (1차 75점 → 92점 통과)',
      imgRow: 312,
      score: 92,
      max: 100,
      passScore: 80,
      breakdown: '고르기 20/20 · 쓰기 72/80',
      status: '통과 기준 80점 · 통과 (1차 75점 → 92점)',
      statusTone: 'good',
      backUrl: 'home.html?kid=2',
      retryUrl: 'kor-tanso.html?v=1',
      retryLabel: '📖 문제 페이지 열기',
      items: [
        {
          tag: '객관식', title: '고르기 1~4번', score: 20, max: 20, tone: 'good',
          myAnswer: '1번 ②\n2번 ③\n3번 ④\n4번 ①',
          rows: [
            { mark: '○', label: '1번 ②', pts: '+5점' },
            { mark: '○', label: '2번 ③', pts: '+5점' },
            { mark: '○', label: '3번 ④', pts: '+5점' },
            { mark: '○', label: '4번 ①', pts: '+5점' }
          ],
          praise: '네 문제 모두 정확해요!'
        },
        {
          tag: '쓰기', title: '5번 · 에너지를 쓸 때와 지구가 뜨거워지는 까닭', score: 6, max: 8, tone: 'mid',
          myAnswer: '전기를 만들때 나쁜공기가 많이 나와서 지구가 뜨거워진다.',
          rows: [
            { mark: '△', label: '차례대로 쓴 까닭', pts: '6/8', text: "흐름은 좋아요! 다만 '나쁜 공기' 대신 지문 용어 **이산화 탄소(온실가스)**를 쓰고, '지구 밖으로 나가는 에너지를 막아서' 뜨거워진다는 원리까지 들어가면 만점이에요. (띄어쓰기: 만들 때, 나쁜 공기가)" }
          ],
          praise: '에너지를 쓰면 지구가 뜨거워진다는 흐름을 잡았어요.',
          tip: '예: *"전기를 만들 때 이산화 탄소가 나오는데, 이 기체가 지구 밖으로 나가는 에너지를 막아서 지구가 뜨거워진다."*'
        },
        {
          tag: '쓰기', title: '6번 · 지구가 뜨거워지면 생기는 어려움', score: 8, max: 8, tone: 'good',
          myAnswer: '너무 더워서 우리 모두가 활동하기 어렵고 특히 노숙자들은 너무 더워서 병에 걸리기 쉽습니다.',
          rows: [
            { mark: '○', label: '어려움과 누가 겪는지', pts: '8/8', text: "어려움과 **'누가'**(우리 모두, 특히 노숙자들)를 구체적으로 넣어 만점이에요!" }
          ],
          praise: "'누가 겪는지'를 넣으니 훨씬 구체적이에요!"
        },
        {
          tag: '쓰기', title: '7번 (1) · 내가 지킬 약속', score: 4, max: 4, tone: 'good',
          myAnswer: '교실불을 끄고 나가야 겠다 / 손 씻을때 물을 아껴서 써야겠다',
          rows: [
            { mark: '○', label: '구체적 약속 2가지', pts: '4/4', text: '구체적 약속 2가지 좋아요! (띄어쓰기: 교실 불, 나가야겠다, 씻을 때)' }
          ]
        },
        {
          tag: '쓰기', title: '7번 (2) · 약속이 탄소 중립에 도움이 되는 까닭', score: 4, max: 4, tone: 'good',
          myAnswer: '전기를 만들때 나오는 이산화탄소 줄일수 있으니까',
          rows: [
            { mark: '○', label: '까닭', pts: '4/4', text: '핵심 정확해요! (이산화 탄소를 줄일 수 있으니까)' }
          ]
        },
        {
          tag: '논술형', title: '8번 (1) · 내 주장과 본 일', score: 10, max: 10, tone: 'good',
          myAnswer: '우리반 선생님이 항상 불을끄고 나가시고, 텀블러를 사용한다.',
          rows: [
            { mark: '○', label: '관찰 사례 2가지', pts: '10/10', text: '주장에 딱 맞는 실제 관찰 사례 2가지 만점! (우리 반)' }
          ]
        },
        {
          tag: '논술형', title: '8번 (2) · 내 주장을 도와줄 까닭', score: 14, max: 14, tone: 'good',
          myAnswer: '아무리 나라가 이렇게 해라 해도 지키지 않는 사람이 꽤 많기 때문입니다.',
          rows: [
            { mark: '○', label: '까닭', pts: '14/14', text: "'없기'를 **'꽤 많기'**로 자연스럽게 고쳐 썼어요! 핵심을 정확히 짚었어요." }
          ],
          praise: "'꽤 많기 때문입니다'로 고친 것이 훨씬 설득력 있어요!"
        },
        {
          tag: '논술형', title: '8번 (3) · 생각이 다른 사람의 말에 내 대답', score: 12, max: 14, tone: 'mid',
          myAnswer: '찬성이라고 말하고 싶다. 그렇지만 우리의 작은 노력이 없으면 탄소 중립이 안되기 때문입니다',
          rows: [
            { mark: '△', label: '맞는 점 인정 + 내 주장', pts: '12/14', text: "**맞는 점을 인정하고 내 주장으로 이어 간 흐름이 아주 좋아요!** 다만 *'작은 노력이 없으면'*은 *'작은 노력이 있어야'*로 다듬으면 뜻이 더 분명해져요." }
          ],
          praise: "'찬성이라고 말하고 싶다. 그렇지만…'으로 받아 넘긴 것이 정말 좋아졌어요!",
          tip: "예: *\"우리의 작은 노력이 있어야 탄소 중립이 된다.\"*"
        },
        {
          tag: '논술형', title: '8번 (4) · 두세 문장으로 쓴 결론', score: 14, max: 18, tone: 'mid',
          myAnswer: '학교에서 예를들면 손씻을땐 물을 꺼 가면서 씻고, 교실을 마지막으로 나갈땐 불을 끄는 습관을 길러서 탄소 중립을 이뤄내야 합니다',
          rows: [
            { mark: '△', label: '두세 문장 결론', pts: '14/18', text: "**손 씻을 때 물을 잠그기, 교실을 마지막으로 나갈 때 불 끄기**처럼 구체적인 행동이 들어가 아주 좋아요! 아직 1문장이라, **나라의 도움과 기대되는 변화**(예: *'나라도 함께 도와주면 지구 온난화를 막을 수 있을 것이다'*)를 한 문장 더 붙이면 만점이에요." }
          ],
          praise: '학교에서 할 수 있는 일을 구체적으로 썼어요.',
          tip: "예: *\"학교에서 손 씻을 때는 물을 잠그고, 교실을 마지막으로 나갈 때는 불을 끈다. 나라도 함께 도와주면 지구 온난화를 막을 수 있을 것이다.\"*"
        }
      ]
    },
    '사회아똥이61-p1b': {
      title: '아똥이 사회 · 6-1 1단원 (2) 민주화 1차시',
      subtitle: '2027-01-01 20:08 제출본 채점 결과',
      imgRow: 310,
      score: 90,
      max: 100,
      passScore: 80,
      breakdown: '객관식 35/35 · 논술형 52/65 · 보너스 +3/3',
      status: '통과 기준 80점 · 통과 (기본 87 + 보너스 3)',
      statusTone: 'good',
      backUrl: 'home.html?kid=2',
      retryUrl: 'his-ajin-6-1.html?v=8',
      retryLabel: '📖 문제 페이지 열기',
      items: [
        {
          tag: '객관식', title: '객관식 1~7번', score: 35, max: 35, tone: 'good',
          myAnswer: '1번 ② 부정 선거에 화가 나서\n2번 “직선제”\n3번 4·19 혁명 → 5·18 민주화 운동 → 6월 민주 항쟁\n4번 ③ 부정 선거 → 시민이 거리로 나섬 → 대통령이 물러남\n5번 ④ 18세가 되면 대통령을 직접 뽑는다\n6번 ① “국민의 표를 속이다니, 그냥 둘 수 없어!”\n7번 ③ 대통령을 직접 뽑고 싶어서',
          rows: [
            { mark: '○', label: '1번 ②', pts: '+5점' },
            { mark: '○', label: '2번 직선제', pts: '+5점' },
            { mark: '○', label: '3번 순서 (4·19 → 5·18 → 6월 항쟁)', pts: '+5점' },
            { mark: '○', label: '4번 ③', pts: '+5점' },
            { mark: '○', label: '5번 ④', pts: '+5점' },
            { mark: '○', label: '6번 ①', pts: '+5점' },
            { mark: '○', label: '7번 ③', pts: '+5점' }
          ],
          praise: '일곱 문제 모두 정확해요!'
        },
        {
          tag: '논술형', title: '8번 (1) · 가장 소중한 것과 까닭', score: 9, max: 10, tone: 'good',
          caseLine: '고른 것: 내 생각을 자유롭게 말하기',
          myAnswer: '사람들의 눈치를 보지 않고, 당당하게 표현해야지 그게 공평하다고 생각되[기]',
          rows: [
            { mark: '△', label: '고른 것과 소중한 까닭', pts: '9/10', text: "고른 것과 까닭을 **당당하게 표현해야 한다**는 말로 잘 풀었어요! 마지막 *'생각되기 때문이다'*처럼 문장 끝만 살짝 다듬으면 만점이에요." }
          ],
          praise: "'눈치를 보지 않고 당당하게'라는 표현이 당당해요!"
        },
        {
          tag: '논술형', title: '8번 (2) · 사건 하나와 사람들이 한 일', score: 5, max: 15, tone: 'low',
          caseLine: '고른 사건: 5·18 민주화 운동',
          myAnswer: '군인들이 나서서 거리로 나와 민주주의를 지켜달라고 함.',
          rows: [
            { mark: '△', label: '사건 하나와 사람들이 한 일', pts: '5/15', text: "**5·18 민주화 운동**을 고른 것은 맞아요. 그런데 1980년 광주에서 **거리로 나와 민주주의를 외친 쪽은 시민들**이고, **무력으로 진압한 쪽이 군인(계엄군)**이에요. 주체를 바꿔 써야 해요." }
          ],
          tip: "예: *\"5·18 민주화 운동 때 시민들은 거리로 나와 민주주의를 지켜 달라고 외쳤다.\"* (군인·계엄군은 시민들을 막고 진압한 쪽이에요.)"
        },
        {
          tag: '논술형', title: '8번 (3) · 내가 할 수 있는 일', score: 10, max: 10, tone: 'good',
          myAnswer: '친구들의 의견도 소중히 여기고 내 의견도 당당히 말해야겠다',
          rows: [
            { mark: '○', label: '내가 할 수 있는 일', pts: '10/10', text: '친구 의견 존중 + 내 의견 표현, 둘 다 정확해요!' }
          ],
          praise: '민주 시민의 태도를 정확히 썼어요!'
        },
        {
          tag: '논술형', title: '9번 (1) · 기억하는 방법', score: 8, max: 10, tone: 'mid',
          myAnswer: '그것에 대해 더 공부하고, 잊지 않도록 [하겠다.]',
          rows: [
            { mark: '△', label: '기억하는 방법', pts: '8/10', text: "'더 공부하고 잊지 않도록' 하겠다는 마음이 좋아요. **기념관에 가기·기념일에 함께 기억하기·책이나 영상 보기**처럼 더 구체적인 방법을 하나 넣으면 만점이에요." }
          ],
          tip: "예: *\"나는 이분들을 기억하려고 5·18 기념관에 가서 이야기를 보고, 5월 18일에 함께 묵념하겠다.\"*"
        },
        {
          tag: '논술형', title: '9번 (2) · 의견을 잘 듣지 않은 일', score: 10, max: 10, tone: 'good',
          myAnswer: '모둠활동할때 잘하는 애들만 열심히 하고 못하는 애들은 구경만 하는 [일이다.]',
          rows: [
            { mark: '○', label: '의견을 잘 듣지 않은 일', pts: '10/10', text: '모둠 활동에서 잘하는 친구만 하고 못하는 친구는 구경만 하는 모습 — 아픈 지점을 정확히 찾았어요!' }
          ],
          praise: '친구들 입장을 잘 살펴봤어요!'
        },
        {
          tag: '논술형', title: '9번 (3) · 그 일을 바꾸는 방법', score: 10, max: 10, tone: 'good',
          myAnswer: '모두의 의견을 듣고 투표를 [하면 좋겠다.]',
          rows: [
            { mark: '○', label: '바꾸는 방법', pts: '10/10', text: '모두의 의견을 듣고 투표로 정하자 — 민주적인 방법이에요!' }
          ],
          praise: '바꾸는 방법까지 민주적으로 썼어요!'
        },
        {
          tag: '보너스', title: '★ 보너스 · 학교나 집에서 지킨 일', score: 3, max: 3, plus: true, tone: 'good',
          myAnswer: '학교에서 꼭 필요한 상황 아니면 폰 보지 않기',
          rows: [
            { mark: '○', label: '학교나 집에서 지킨 일', pts: '+3점', text: '수업에 꼭 필요할 때만 폰을 보겠다는 약속이 좋아요!' }
          ],
          praise: '스스로 정한 규칙을 실천하고 있어요!'
        }
      ]
    },
    '국어메시1220-p1': {
      title: '메시 국어 · 2019 평가원 중3 [24~26] 극지방 개발 vs 보존',
      subtitle: '2027-01-01 20:09 제출본 채점 결과 (자가채점 95점)',
      imgRow: 311,
      score: 43,
      max: 100,
      passScore: 95,
      breakdown: '객관식 10/15 · 서술형 18/30 · 논술형 15/55 · 보너스 +0/3',
      status: '통과 기준 95점 · 불통과 (자가채점 95점)',
      statusTone: 'warn',
      backUrl: 'home.html',
      retryUrl: 'kor-kice.html?v=23',
      retryLabel: '✏️ 다시 풀러 가기',
      items: [
        {
          tag: '객관식', title: '객관식 1~3번', score: 10, max: 15, tone: 'mid',
          myAnswer: '1번 ④\n2번 ⑤\n3번 ③',
          rows: [
            { mark: '○', label: '1번 ④', pts: '+5점' },
            { mark: '○', label: '2번 ⑤', pts: '+5점' },
            { mark: '×', label: '3번 ③ (정답 ④)', pts: '0/5', text: 'ⓓ “그 정도도 몰랐다니, 신문도 안 보시나 봐요.”는 **상대를 깎아내리는 말투**라서 ‘상대를 존중하며 잘못된 점을 지적하고 있다’는 평가가 맞지 않아요.' }
          ],
          praise: '1번(경제적 관점 vs 환경적 관점), 2번(송유관 사고)은 정확해요!'
        },
        {
          tag: '서술형', title: '서술 1 · 4번', score: 8, max: 12, tone: 'mid',
          myAnswer: '(가)의 핵심 주장은 극지방은 개발하자는 것이고 (나)의 핵심 주장은 극지방을 보존하자는 것이다.',
          rows: [
            { mark: '○', label: '(가)의 핵심 주장', pts: '3/3' },
            { mark: '○', label: '(나)의 핵심 주장', pts: '3/3' },
            { mark: '△', label: '두 글을 비교할 때 가장 큰 차이점', pts: '2/6', text: '두 주장만 옮겨 썼어요. 가장 큰 차이는 **관점**이에요 — (가)는 석유·수산 자원·뱃길 같은 **경제적 관점**, (나)는 빙하·생태계 파괴 같은 **환경적 관점**에서 봐요.' }
          ],
          praise: '두 글의 핵심 주장은 정확하게 짚었어요.',
          tip: '예: *“(가)는 경제적 이익(석유·뱃길)을 보고 개발하자고 하고, (나)는 환경 파괴(빙하·생태계)를 걱정하며 보존하자고 한다.”*'
        },
        {
          tag: '서술형', title: '서술 2 · 5번', score: 8, max: 12, tone: 'mid',
          myAnswer: '극지방은 개발하면 얻을수있지만 이득이있고 북극곰 따위는 별로 중요하지 않다 그리고 석유가 부족하기 때문에 위험을 감수할 필요가 있다',
          rows: [
            { mark: '△', label: '(가)의 근거', pts: '3/4', text: '석유가 부족하다는 흐름은 좋아요. (가)의 근거인 **전 세계 석유 매장량의 25%**, **뱃길로 열흘 단축·운송비 감소**를 곁들이면 만점이에요.' },
            { mark: '△', label: '반박할 내용', pts: '2/4', text: '“북극곰 따위는 별로 중요하지 않다”는 **감정적인 무시 표현**이라 설득력이 떨어져요. “북극곰과 크릴새우가 생존의 위협을 받더라도 개발해야 한다”처럼 상대 주장을 담담하게 반박해 보세요.' },
            { mark: '△', label: '그 이유', pts: '3/4', text: '위험을 감수할 만한 이유로 석유와 뱃길 이익을 이어 준 점이 좋아요. 지문 근거(석유 25%·열흘 단축)를 붙이면 만점이에요.' }
          ],
          tip: '예: *“환경을 지키자는 말도 일리 있다. 하지만 북극에는 전 세계 석유의 25%가 묻혀 있고, 뱃길이 열리면 동아시아에서 유럽까지 열흘이나 줄어든다. 에너지가 부족한 지금은 그 이익을 위해 개발할 필요가 있다.”*'
        },
        {
          tag: '서술형', title: '서술 3 · 6번', score: 2, max: 6, tone: 'low',
          caseLine: '고른 사례: 2. 바다 갯벌 간척·매립 개발 vs 생태 보존',
          myAnswer: '글에선 자연환경을 보존과 개발에 대해 글을 썼다 ②가 개발과 보존이 들어가니까 ②',
          rows: [
            { mark: '△', label: '닮은 점 연결', pts: '2/3', text: '‘개발과 보존이 들어가서’는 조금 추상적이에요. **갯벌을 매립해 항만·농지를 얻는 개발**과 **갯벌 생태계를 지키는 보존**이 (가)·(나)의 대립과 닮았다고 쓰면 좋아요.' },
            { mark: '×', label: '주장과 이유 1가지', pts: '0/3', text: '②번이 요구한 **그 사례에 대한 나의 주장과 이유 1가지**를 아예 쓰지 않았어요. “갯벌은 한 번 메우면 되돌리기 어렵다”처럼 이유를 한 가지만 보태도 점수가 붙어요.' }
          ],
          tip: '예: *“갯벌을 매립하면 산업 용지를 얻지만 수산 자원과 생태계가 사라지는 점이 (가)·(나)의 대립과 닮았다. 경제 이익도 중요하지만, 한 번 메우면 되돌릴 수 없으니 갯벌은 보존해야 한다.”*'
        },
        {
          tag: '논술형', title: '논술 1 · 7번', score: 8, max: 20, tone: 'low',
          myAnswer: '(나)다 왜냐하면 지금은 굳이 발전할 필요가 없다 그리고 발전보단 환경문제 심각하기문에 개발하면 안된다고 생각한다',
          rows: [
            { mark: '△', label: '따져 볼 부분 짚기', pts: '2/7', text: '(나) 쪽 입장은 분명하지만, (가)와 (나)에서 **따져 볼 부분**을 짚지 않았어요. ‘뱃길이 열리는 것 자체가 빙하가 녹고 있다는 증거’처럼 모순되는 지점을 잡아야 해요.' },
            { mark: '△', label: '근거·이유 연결', pts: '2/7', text: '“환경 문제가 심각하다”는 말만 있고 **지문 근거**가 없어요. 북극해 얼음이 30년 전의 25%밖에 안 남은 것, 크릴새우 감소, 이산화탄소·메탄 배출, 송유관 사고를 근거로 붙여 보세요.' },
            { mark: '△', label: '분명한 주장과 이유', pts: '4/6', text: '“(나)다”, “개발하면 안 된다”는 내 입장이 분명해요. 지문 근거를 붙이면 설득력이 커져요.' }
          ],
          tip: '예: *“(나)의 입장이 더 타당하다. 뱃길이 열린다는 것은 북극해 얼음이 30년 전의 25%밖에 남지 않을 만큼 녹고 있다는 뜻이다. 개발하면 이산화탄소와 메탄이 나와 온실 효과가 커지고, 송유관 사고로 토양이 오염될 수도 있다. 경제 이익보다 생태계를 먼저 지켜야 한다.”*'
        },
        {
          tag: '논술형', title: '논술 2 · 8번', score: 7, max: 15, tone: 'low',
          myAnswer: '일단 보존하고 다른 친환경에너지를 만들면 개발필요X 환경파괴도 없다',
          rows: [
            { mark: '△', label: '지문 속 문제와 맞닿은 대안', pts: '3/5', text: '“보존하면서 친환경 에너지를 만든다”는 방향은 좋아요. 다만 (가)가 걱정하는 **석유·수산 자원·뱃길 이익**을 어떻게 해결할지가 빠졌어요.' },
            { mark: '△', label: '새롭고 구체적인 아이디어', pts: '2/5', text: '“친환경 에너지를 만든다”는 **구체적인 방법·규칙**이 아니에요. 개발 구역과 보호 구역을 나누는 기준, 환경 보증금, 뱃길 통행료로 복원 기금을 모으는 규칙처럼 지문에 없는 장치를 하나 제안해 보세요.' },
            { mark: '△', label: '기대되는 효과·장점', pts: '2/5', text: '“환경파괴도 없다”는 효과는 썼지만, 그 규칙이 **왜 좋은지**, (가)의 경제 이익과 (나)의 환경 걱정을 어떻게 같이 줄이는지 설명해야 해요.' }
          ],
          tip: '예: *“개발해도 되는 구역과 꼭 보호할 구역을 나누고, 개발 허가를 받을 때 환경 보증금을 내며, 뱃길 통행료의 일부는 복원 기금으로 모으자. 그러면 석유·뱃길 이익은 얻으면서 사고로 생긴 오염을 되돌릴 돈도 마련할 수 있다.”*'
        },
        {
          tag: '논술형', title: '논술 3 · 9번', score: 0, max: 20, tone: 'todo',
          myAnswer: '문제 점이 없는것같다 완벽',
          rows: [
            { mark: '×', label: '반대 입장 ① 억울·걱정', pts: '0/5', text: '내가 보존을 주장하니, **개발을 지지하는 사람**이 가장 억울하거나 걱정하는 점을 써야 해요. 예: “석유와 뱃길로 얻을 경제 이익을 포기하면 에너지가 부족한 우리가 손해를 본다.”' },
            { mark: '×', label: '반대 입장 ② 달래는 첫마디', pts: '0/5', text: '상대를 나무라지 않고 “그 걱정도 맞습니다”처럼 **마음을 달래는 첫마디**를 쓰세요.' },
            { mark: '×', label: '주장 보완 ① 내 주장의 문제점', pts: '0/5', text: '스스로 반대 입장이 되어 “무조건 보존하면 (가)가 말한 경제 이익을 모두 잃는다” 같은 **내 주장의 문제점**을 찾아 쓰세요.' },
            { mark: '×', label: '주장 보완 ② 보완 방법', pts: '0/5', text: '그 문제점을 고칠 **현실적인 방법**(예: 꼭 필요한 개발은 환경 보증금·복원 기금과 함께 허용)을 쓰세요.' }
          ],
          tip: '예: *“개발 쪽 사람은 경제 이익을 포기하는 게 억울할 수 있다. 에너지가 부족한 현실도 이해한다. 보존만 고집하면 석유·뱃길 이익을 다 잃으니, 꼭 필요한 개발은 보호 구역 밖에서 환경 보증금을 내고 허용하자.”*'
        },
        {
          tag: '보너스', title: '★ 보너스 · 학교나 집에서 본 장면', score: 0, max: 3, plus: true, tone: 'todo',
          myAnswer: '안 쓸 건데',
          pending: '쓰지 않음 (선택)', pendingNote: '안 써도 감점 없음'
        }
      ]
    }
  };

  // 제출 원본 손글씨 사진 (읽기 전용 배포 — home-dash.js / stage.js 와 같은 API2)
  var API2 = 'https://script.google.com/macros/s/AKfycbz8HaUPKFXRrZ0OZKoX0hB1u_I_VtUnN4cDZztOqoRAzgO-KvjzowN3KOcXoLFbk7NS/exec';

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
    '.ansbox{margin-top:9px;background:#f3f7ff;border:1.5px solid #d7e3f7;border-radius:12px;padding:8px 12px 10px}',
    '.anslab{font-size:12.5px;font-weight:800;color:#2d5bb8;letter-spacing:.1px;margin-bottom:2px}',
    '.anstext{font-size:15.5px;line-height:1.55;color:#1d2430;font-weight:600;white-space:pre-line;overflow-wrap:anywhere}',
    '.card.todo .ansbox{background:#f5f7fb;border-color:#dde4ef}',
    '.card.todo .anslab{color:#5a6577}',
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
    '.orig{margin-top:14px;background:#fff;border:2px solid #d7e3f7;border-radius:18px;box-shadow:0 2px 10px rgba(20,30,60,.06);overflow:hidden}',
    '.orig-h{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;border:0;background:#f7faff;color:#1d2430;font-family:inherit;font-size:17px;font-weight:900;padding:14px 18px;cursor:pointer;text-align:left}',
    '.orig-h small{font-size:14px;font-weight:800;color:#2d5bb8;white-space:nowrap}',
    '.orig-body{display:none;padding:0 14px 14px}',
    '.orig.open .orig-body{display:block}',
    '.orig-msg{font-size:15px;font-weight:600;color:#5a6577;padding:14px 4px;text-align:center;line-height:1.5}',
    '.orig-retry{margin-left:6px;border:1.5px solid #b9cdf3;border-radius:10px;background:#fff;color:#2d5bb8;font-family:inherit;font-size:14px;font-weight:800;padding:6px 10px;cursor:pointer}',
    '.orig-img{display:block;width:100%;max-width:820px;height:auto;margin:0 auto;border:1.5px solid #dfe6f2;border-radius:12px;background:#fff;cursor:zoom-in}',
    '.orig-note{font-size:13.5px;font-weight:600;color:#5a6577;text-align:center;margin-top:8px}',
    '.lightbox{position:fixed;inset:0;z-index:1000;background:rgba(15,20,30,.92);overflow:auto;padding:14px;-webkit-overflow-scrolling:touch}',
    '.lightbox img{display:block;width:auto;max-width:none;height:auto;margin:0 auto;background:#fff;border-radius:8px}',
    '.lb-close{position:fixed;top:calc(10px + env(safe-area-inset-top));right:12px;z-index:1001;border:0;border-radius:999px;background:#fff;color:#1d2430;font-family:inherit;font-size:15px;font-weight:900;padding:10px 16px;box-shadow:0 3px 12px rgba(0,0,0,.35);cursor:pointer}',
    '.missing{background:#fff;border:2px solid #f6d3cd;border-radius:18px;padding:20px;text-align:center;font-size:17px;font-weight:700;color:#b42318}',
    '.missing a{color:#2d5bb8}',
    '@media(max-width:720px){',
    '  .cards{grid-template-columns:1fr}',
    '  .orig-h{font-size:15.5px;padding:12px 14px}',
    '  .orig-body{padding:0 10px 10px}',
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
    if (item.myAnswer) {
      h += '<div class="ansbox"><div class="anslab">✍️ 내가 쓴 답</div><div class="anstext">' + esc(item.myAnswer) + '</div></div>';
    }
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
    var d = FEEDBACK_DATA[id] || FEEDBACK_DATA[String(id || '').replace(/^국어아[가-힣](?=\d)/, '국어아똥이')]; // 예전 주소도 열림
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
    if (d.imgRow) {
      h += '<section class="orig" id="origCard">' +
        '<button type="button" class="orig-h" id="origToggle" aria-expanded="false">' +
          '<span>📸 내가 낸 원본 답안지 보기</span><small id="origChev">펼치기 ▾</small>' +
        '</button>' +
        '<div class="orig-body" id="origBody">' +
          '<div class="orig-msg" id="origMsg">원본 사진을 불러오는 중…</div>' +
          '<div id="origWrap"></div>' +
        '</div>' +
      '</section>';
    }
    h += '<div class="sec-title">📝 문항별 피드백 <small>' + d.items.length + '개 항목</small></div>';
    h += '<div class="cards">';
    d.items.forEach(function (it, i) { h += cardHtml(it, i); });
    h += '</div>';
    h += '<div class="footnav"><a class="back" href="' + esc(d.backUrl) + '">← 대시보드로 돌아가기</a>' +
      '<a class="retry" href="' + esc(d.retryUrl) + '">' + esc(d.retryLabel) + '</a></div>';
    h += '</div>';
    root.innerHTML = h;
    bindOrig(d);
  }
  function openLightbox(url) {
    closeLightbox();
    var lb = document.createElement('div');
    lb.className = 'lightbox';
    lb.id = 'lightbox';
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-label', '내가 낸 원본 답안지 크게 보기');
    var btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'lb-close'; btn.textContent = '✕ 닫기';
    var img = document.createElement('img');
    img.src = url; img.alt = '제출한 원본 답안지 손글씨';
    lb.appendChild(btn); lb.appendChild(img);
    lb.addEventListener('click', function (e) { if (e.target === lb || e.target === btn) closeLightbox(); });
    function onKey(e) { if (e.key === 'Escape') closeLightbox(); }
    lb._onKey = onKey;
    document.addEventListener('keydown', onKey);
    document.body.appendChild(lb);
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() {
    var lb = document.getElementById('lightbox');
    if (!lb) return;
    if (lb._onKey) document.removeEventListener('keydown', lb._onKey);
    lb.parentNode.removeChild(lb);
    document.body.style.overflow = '';
  }
  function bindOrig(d) {
    var card = document.getElementById('origCard');
    if (!card) return;
    var toggle = document.getElementById('origToggle');
    var chev = document.getElementById('origChev');
    var msg = document.getElementById('origMsg');
    var wrap = document.getElementById('origWrap');
    var loaded = false, loading = false;
    function load() {
      if (loaded || loading) return;
      loading = true;
      msg.style.display = '';
      msg.textContent = '원본 사진을 불러오는 중…';
      fetch(API2 + '?api=img&r=' + encodeURIComponent(d.imgRow) + '&t=' + Date.now(), { credentials: 'omit', redirect: 'follow' })
        .then(function (r) { return r.json(); })
        .then(function (res) {
          if (!res || !res.ok || !res.data || !res.data.b64) throw new Error('empty');
          var url = 'data:' + (res.data.mime || 'image/png') + ';base64,' + res.data.b64;
          loading = false; loaded = true;
          var img = document.createElement('img');
          img.className = 'orig-img';
          img.alt = '제출한 원본 답안지 손글씨';
          img.title = '누르면 크게 볼 수 있어요';
          img.src = url;
          img.addEventListener('click', function () { openLightbox(url); });
          wrap.innerHTML = '';
          wrap.appendChild(img);
          var note = document.createElement('div');
          note.className = 'orig-note';
          note.textContent = '제출한 원본 그대로예요. 사진을 누르면 크게 볼 수 있어요.';
          wrap.appendChild(note);
          msg.style.display = 'none';
        }, function () {
          loading = false;
          msg.innerHTML = '원본 사진을 불러오지 못했어요. <button type="button" class="orig-retry" id="origRetry">다시 불러오기</button>';
          msg.style.display = '';
          var rb = document.getElementById('origRetry');
          if (rb) rb.addEventListener('click', load);
        });
    }
    toggle.addEventListener('click', function () {
      var open = card.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      chev.textContent = open ? '접기 ▴' : '펼치기 ▾';
      if (open) load();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render);
  else render();
})();
