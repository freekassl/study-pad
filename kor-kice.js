// 2019 평가원(한국교육과정평가원) 중3 국어 [24~26] 극지방 개발(가) vs 보존(나)
// 왼쪽: 지문 + <자료> (따로 스크롤) · 오른쪽: 객관식 3문항(15점) + 서술형 3문항(30점: 12+12+사례 고르기 6) + 논술형 3문항(55점: 20+15+20) + 선택 보너스(+3점)
//   채점표(요소별 부분점수 · 자가 체크 · ○/△/× 채점 · 선택 보너스 0/+1/+2/+3 · 피드백) + PNG 합본 저장
// 기존 kor.html / kor-pen.js / 대시보드 / 구글 시트는 건드리지 않음.
(function () {
  if (!document.getElementById('korapp')) return;

  var LSK = 'kor-kice-polar-v2';
  var LSK_OLD = 'kor-kice-polar-v1';
  var root = document.getElementById('korapp');
  var OPT = ['①', '②', '③', '④', '⑤'];
  var BONUS_PROMPT = '오늘 학교나 집에서 이 글과 비슷한 장면이 있었다면 간단히 써 보세요! (안 써도 괜찮아요 · 잘 쓰면 +3점 보너스!)';
  // 제출(구글 드라이브 · 시트 '제출') — 기존 study-pad Apps Script POST 주소 그대로
  var SUBMIT_API = 'https://script.google.com/macros/s/AKfycbyF7P3Kw9PEZ2T6ZIiDnwfsKZNc0z2Laru1H3K5RGd5ejFQWiLC7ZR1vFHxuiVNxIk4/exec';
  var SUBMIT_LESSON = '국어메시1220';
  var SUBMIT_NO = '국어메시1220-p1';
  var SUBMIT_NOTE = '메시 국어 지문1(극지방) 제출';

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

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

  // ===== Section A · 객관식 3문항 (총 15점: 5 + 5 + 5) — 원문 24~26번, 정답 24④ 25⑤ 26④ =====
  var MCQ = [
    {
      id: 'q1', no: 1, orig: '원문 24번', tag: '두 입장 비교', pts: 5,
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
      id: 'q2', no: 2, orig: '원문 25번', tag: '근거 찾기', pts: 5,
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
      id: 'q3', no: 3, orig: '원문 26번', tag: '올바른 글쓰기', pts: 5,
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

  // ===== Section B · 서술형 3문항 (총 30점: 12점(3·3·6) + 12점(4·4·4) + 비슷한 사례 고르기 6점(3+3) · 문제 안 점수 부분별 채점) =====
  var SHORT = [
    {
      id: 'b1', no: 4, idx: 1, pts: 12,
      prompt: '(가)의 핵심 주장(3점)과 (나)의 핵심 주장(3점)을 모두 넣어, 두 글을 비교할 때 가장 큰 차이점(6점)을 한 문장으로 쓰시오.',
      rubric: [
        { w: 3, html: '(가)의 핵심 주장' },
        { w: 3, html: '(나)의 핵심 주장' },
        { w: 6, html: '두 글을 비교할 때 가장 큰 차이점' }
      ]
    },
    {
      id: 'b2', no: 5, idx: 2, pts: 12,
      prompt: '(가) 글쓴이가 (나)의 ‘환경 보존’ 주장을 듣는다면 어떤 점을 반박할까요? (가)의 근거(4점)를 바탕으로 반박할 내용(4점)과 그 이유(4점)를 쓰시오.',
      rubric: [
        { w: 4, html: '(가)의 근거' },
        { w: 4, html: '반박할 내용' },
        { w: 4, html: '그 이유' }
      ]
    },
    {
      id: 's9', no: 6, idx: 3, tag: '서술 3', sub: '', pts: 6,
      seeds: [
        '국립공원 케이블카 설치 찬반',
        '바다 갯벌 간척·매립 개발 vs 생태 보존',
        '도시 숲·그린벨트 해제 vs 보존'
      ],
      seedLinks: [
        'https://www.fnnews.com/news/202303121000577182',
        'https://www.yna.co.kr/view/AKR20250328112700065',
        'https://www.sisajournal.com/news/articleView.html?idxno=385823'
      ],
      prompt: '위 3가지 사례 중 이 글과 가장 닮은 하나를 고르고, ① 어떤 점이 닮았는지(3점)와 ② 그 사례에 대한 나의 주장과 이유 1가지(3점)를 쓰시오.',
      rubric: [
        { w: 3, html: '닮은 점 연결 (3점) — 고른 사례가 이 글 (가)·(나)의 내용(경제적 개발 vs 환경 보존)과 어떤 점이 닮았는지 썼는가?', plain: '닮은 점 연결' },
        { w: 3, html: '주장과 이유 1가지 (3점) — 그 사례에 대한 나의 주장과 그 이유를 분명하게 썼는가?', plain: '주장과 이유 1가지' }
      ],
      guide: '(예: 바다 갯벌 간척·매립 개발 vs 생태 보존을 골랐다면) “갯벌을 매립하면 항만·농지·산업 용지를 얻을 수 있지만, 그 과정에서 갯벌 생태계가 파괴되고 수산 자원이 줄어든다는 점이 (가)와 (나)의 대립과 닮았습니다. 경제적 이익도 중요하지만, 한 번 훼손하면 되돌리기 어려운 생태계를 먼저 지켜야 한다고 생각합니다.”처럼 고른 사례와 두 관점의 대립을 연결하고, 그 사례에 대한 나의 주장과 이유를 분명하게 쓰면 좋아요.'
    }
  ];

  // ===== Section C · 논술형 3문항 (총 55점: 내 주장과 이유 20 + 해결 방법 제안 15 + 반대 입장 생각하고 보완하기 20 · 요소별 부분점수) =====
  var SUBJ = [
    {
      id: 's4', no: 7, tag: '논술 1', sub: '', pts: 20,
      prompt: '(가)는 극지방을 적극적으로 개발해야 한다고 하고, (나)는 환경 파괴를 이유로 보존해야 한다고 합니다. 두 입장 중 따져 볼 부분을 골라, 어느 쪽이 더 타당하다고 보는지 자신의 생각과 근거를 논리적으로 쓰시오.',
      rubric: [
        { w: 7, html: '따져 볼 부분 짚기 — (가)와 (나)에서 따져 볼 부분(예: 뱃길 이익의 이면에 있는 빙하 감소, 개발과 환경 파괴의 관계 등)을 정확히 짚었는가?', plain: '따져 볼 부분 짚기 — (가)와 (나)에서 따져 볼 부분을 정확히 짚었는가?' },
        { w: 7, html: '근거·이유 연결 — 지문의 근거·사실을 바탕으로 주장과 이유가 논리적으로 이어지는가?', plain: '근거·이유 연결 — 지문의 근거를 바탕으로 주장과 이유가 이어지는가?' },
        { w: 6, html: '분명한 주장과 이유 — 내 입장이 분명하게 드러나고 설득력 있게 정리했는가?', plain: '분명한 주장과 이유 — 내 입장이 분명하고 설득력 있게 정리했는가?' }
      ],
      guide: '예를 들어 “(가)는 뱃길로 운송 시간과 비용이 줄어드는 경제적 이익을 말하지만, (나)에서 보듯 그 뱃길이 열리는 것 자체가 빙하가 녹고 있다는 증거이므로 경제 이익의 바탕인 극지 환경을 무너뜨리는 모순이 있다”처럼 따져 볼 부분을 짚고, 지문의 근거를 붙여 자기 입장을 분명히 쓰면 좋아요.'
    },
    {
      id: 's5', no: 8, tag: '논술 2', sub: '', pts: 15,
      prompt: '‘무조건 개발’도 ‘무조건 보존’도 아닌, 극지방 문제를 해결할 새로운 방법이나 규칙을 하나 제안하시오. 왜 그것이 좋은지도 함께 쓰시오.',
      rubric: [
        { w: 5, html: '지문 속 문제와 맞닿은 대안 — 한쪽만 고집하지 않고 극지방의 개발·보존 문제를 해결하려는 방법인가?', plain: '지문 속 문제와 맞닿은 대안' },
        { w: 5, html: '새롭고 구체적인 아이디어 — 이 글에 없는 새롭고 구체적인 방법이나 규칙을 제시했는가?', plain: '새롭고 구체적인 아이디어' },
        { w: 5, html: '기대되는 효과·장점 — 그 아이디어가 왜 좋은지, 양쪽의 걱정을 어떻게 줄여 주는지 설명했는가?', plain: '기대되는 효과·장점' }
      ],
      guide: '개발 허가 전 환경 보증금을 내고 뱃길 통행료의 일부를 복원 기금으로 적립하는 규칙, 개발할 수 있는 구역과 보호할 구역을 나누는 기준처럼 지문에 없는 장치를 제안하고, 그 규칙이 (가)의 경제적 이익과 (나)의 환경 걱정을 각각 어떻게 줄여 주는지 설명하면 좋아요.'
    },
    {
      id: 's6', no: 9, tag: '논술 3', sub: '', pts: 20,
      prompt: '<div class="partlab">반대 입장 생각해 보기 · 10점</div>'
        + '<div>내 생각과 반대 입장에 서 있는 사람(내가 개발을 지지하면 환경 보존을 주장하는 쪽, 그 반대면 개발을 주장하는 쪽)의 입장에서 생각해 보시오. ① 그 사람이 가장 억울하거나 걱정되는 점 한 가지는 무엇인가? ② 그 마음을 달래며 내 생각을 받아들이게 하려면 어떤 말부터 꺼내면 좋을까?</div>'
        + '<div class="partlab">내 주장 보완하기 · 10점</div>'
        + '<div>이제 스스로 반대 입장이 되어 보시오. ① 앞에서 쓴 내 주장·대안의 문제점은 무엇인가? ② 그것을 보완할 방법을 쓰시오.</div>',
      rubric: [
        { w: 5, g: '반대 입장 생각해 보기 · 10점', html: '억울·걱정 — 반대 입장의 사람이 가장 억울하거나 걱정되는 점 1가지를 알맞게 짚었는가?', plain: '반대 입장 ① 억울·걱정' },
        { w: 5, g: '반대 입장 생각해 보기 · 10점', html: '달래는 첫마디 — 상대를 나무라지 않고 마음을 달래며 내 생각을 꺼내는 첫말을 썼는가?', plain: '반대 입장 ② 달래는 첫마디' },
        { w: 5, g: '내 주장 보완하기 · 10점', html: '내 주장의 문제점 — 스스로 반대 입장이 되어 앞에서 쓴 내 주장·대안의 문제점을 찾았는가?', plain: '주장 보완 ① 내 주장의 문제점' },
        { w: 5, g: '내 주장 보완하기 · 10점', html: '보완 방법 — 그 문제점을 줄이거나 고칠 현실적인 방법을 썼는가?', plain: '주장 보완 ② 보완 방법' }
      ],
      guide: '(예: 내가 (가)의 개발을 지지한다면) (나) 쪽 사람은 “북극곰과 크릴새우가 이미 생존의 위협을 받고 있는데, 경제 이익 때문에 생태계를 더 망가뜨릴 수 있다”고 걱정할 수 있어요. “환경이 걷잡을 수 없이 나빠질 수 있다는 걱정 충분히 이해합니다”처럼 먼저 달래고, 스스로 반대 입장이 되어 “개발하더라도 사고가 나면 환경 오염을 막기 어렵다”는 문제점을 찾아 “환경 보증금과 통행료 적립으로 복원 기금을 마련한다” 같은 보완책을 쓰면 좋아요.'
    }
  ];

  var TOTALQ = MCQ.length + SHORT.length + SUBJ.length;

  // ===== 상태 =====
  function defaultState() {
    var d = {
      v: 2, fs: 18, pick: {}, strokes: {}, submitted: false,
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
  function loadState() {
    var d = defaultState();
    var raw = null;
    try { raw = localStorage.getItem(LSK); } catch (e) {}
    if (!raw) { try { raw = localStorage.getItem(LSK_OLD); } catch (e) {} }
    var s = null;
    try { s = JSON.parse(raw || 'null'); } catch (e) {}
    if (!s || typeof s !== 'object') return d;
    if (typeof s.fs === 'number' && s.fs >= 15 && s.fs <= 24) d.fs = Math.round(s.fs);
    if (s.pick && typeof s.pick === 'object') {
      ['q1', 'q2', 'q3'].forEach(function (k) { if (OPT.indexOf(s.pick[k]) >= 0) d.pick[k] = s.pick[k]; });
    }
    if (s.strokes && typeof s.strokes === 'object') {
      ['b1', 'b2', 's4', 's5', 's6', 's9', 'bonus'].forEach(function (id) {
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
  var draftSync;
  // 쓴 것이 하나라도 있는가 (글자 크기 같은 설정은 빼고 본다)
  function hasWork(o, top) {
    if (!o || typeof o !== 'object') return !!o;
    return Object.keys(o).some(function (k) { return !(top && /^(v|fs|seedIdx)$/.test(k)) && hasWork(o[k]); });
  }
  function save() {
    var had = null; try { had = localStorage.getItem(LSK); } catch (e) {}
    if (!had && !hasWork(ST, true)) return; // 아무것도 안 쓴 기기는 빈 답을 저장하지 않는다 (다른 기기의 답을 덮지 않게)
    try { localStorage.setItem(LSK, JSON.stringify(ST)); } catch (e) {}
    if (draftSync) draftSync.changed();
  }
  function strokesOf(id) {
    return (ST.strokes[id] || []).filter(function (s) { return s && s.kind === 'pen' && s.pts && s.pts.length; });
  }

  var ST = loadState();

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
    fixMsg: '조금만 더 고치면 됩니다. 아래 친절한 힌트를 보고, 왜 아쉬웠는지와 고쳐 쓴 답을 펜으로 써 보세요.',
    hintLabel: '✍️ 친절 힌트 (선생님·학부모 작성 · 자동 저장)',
    hintPh: '예: 어디가 아쉬운지, 어떤 방향으로 고치면 좋을지 친절하게 적어 주세요',
    fixC1: '① 내가 틀린(아쉬운) 이유 쓰기',
    fixC2: '② 고쳐 쓴 맞는 답',
    doneBtn: '보완 완료(점수 반영)',
    doneTag: '✅ 보완 완료 · 점수 반영됨',
    keepNote: '원래 쓴 답은 지워지지 않습니다. 보완 완료를 누르면 이 요소가 ○ 만점으로 바뀌어 점수에 바로 반영됩니다.',
    doneNote: '보완한 답은 PNG 합본에도 함께 들어갑니다.',
    areaNote: '감점된 부분을 다시 써서 95점을 넘기면 최종 통과입니다!',
    retryHelp: '👉 재시험·보완으로 95점을 넘겨도 최종 통과입니다. 천천히 다시 해 보세요.',
    passNote: '한 번에 기준 95점을 넘겼습니다. 정말 잘했습니다! 🎉',
    retestPassNote: '다시 풀고 보완까지 마쳐 통과했습니다. 정말 잘했습니다! 🎉',
    progressNote: '모든 문항을 채점하면 통과 여부가 나옵니다. (통과 기준 95점)',
    mcRetryHelp: '틀린 문제는 <b>이 문제 다시 풀기</b>로 정답을 가리고 한 번 더 고를 수 있습니다. 맞히면 점수가 바로 올라갑니다.',
    mcActiveHelp: '위 문제 카드에서 정답을 다시 골라 보세요. (정답은 아직 가려 두었습니다)',
    mcActiveWrong: '🔄 아직 정답이 아닙니다 — 정답은 아직 가려 두었습니다. 다시 골라 보세요.',
    mcActiveFirst: '🔄 다시 풀기 — 정답을 가렸습니다. 다시 골라 보세요!',
    mcDoneMsg: '🎉 다시 풀어 맞혔습니다! (+{pts}점 · 재시험)',
    mcDoneNote: '다시 풀기로 맞혔습니다. 이제 이 문항 점수가 합계에 들어갔습니다.',
    hintDefault: function (nm) { return '‘' + nm + '’ 부분이 조금 아쉬워요. 내가 쓴 답에서 어떤 점을 보완하면 좋을지 생각하며 다시 써 보세요.'; }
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
    var area = document.getElementById('retryArea');
    if (!area) return;
    finishPens();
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

  // ===== 필기(애플펜슬 전용) 공통 =====
  var MODE = 'pen';                  // 'pen' | 'erase'
  var PEN_W = 2.8 / 260;             // 펜 굵기(칸 높이 1 기준)
  // ── 펜 굵기(가늘게/보통/굵게): 새 획에만 적용되고, 기존 획은 각자 저장된 sw로 그대로 그려짐 ──
  var SUBJ_PEN_W = 3.2 / 420;        // 논술형(.subjpen, 높이 420) 전용 기본 굵기(보통 ≈ 3.2~3.5px)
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
  var SUBJ_RULE_STEP = RULE_STEP * 0.7; // 서술형·논술형(.subjpen) 칸은 줄 간격 70% (52 → 36.4px)
  var ERASE_R = 14;                  // 지우개 반경(css px)
  var UNDO = {};                     // padId -> strokes 스냅샷 배열
  var PADS = {};                     // padId -> pad
  // 필기 칸은 펜(Apple Pencil / S-Pen) 전용 — 영어 단어(vocab) 필기와 같은 방식으로 손가락 터치를 막는다.
  function inPenPad(t) { if (t && t.nodeType !== 1) t = t.parentNode; return !!(t && t.closest && t.closest('.penwrap')); }
  document.addEventListener('touchstart', function (e) { if (inPenPad(e.target)) e.preventDefault(); }, { passive: false });
  document.addEventListener('touchmove', function (e) { if (inPenPad(e.target)) e.preventDefault(); }, { passive: false });
  document.addEventListener('selectstart', function (e) { if (inPenPad(e.target)) e.preventDefault(); });
  // 열린 펜 획을 어느 경로에서든 안전하게 정리(저장)한다. pointerup/pcancel/lostpointercapture/blur/화면숨김/재렌더링에서 모두 호출.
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
  window.addEventListener('pagehide', function () { finishPens(); });
  document.addEventListener('visibilitychange', function () { if (document.hidden) finishPens(); });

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
      +   '<h1>📝 극지방 개발 vs 보존</h1>'
      +   '<span class="tag">2019 평가원 중3 국어 · [24~26] 대립형 비문학 · 총 100점</span>'
      +   '<span class="hbadge">95점 통과 · 100점+3</span>'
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
      +       '<span class="srcmini">출처: 한국교육과정평가원(KICE) 2019년 국가수준 학업성취도 평가 중3 국어 24~26번</span>'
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
    var jt = document.getElementById('jtog');
    if (jt) jt.onclick = function () {
      var b = document.getElementById('jbody');
      var hid = b.style.display === 'none';
      b.style.display = hid ? '' : 'none';
      jt.textContent = hid ? '접기 ▴' : '펼치기 ▾';
      jt.setAttribute('aria-expanded', hid ? 'true' : 'false');
    };
    setFontSize(ST.fs, true);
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

  function setFontSize(v, quiet) {
    ST.fs = Math.max(15, Math.min(24, Math.round(v)));
    var ls = document.getElementById('lscroll');
    if (ls) ls.style.setProperty('--pfs', ST.fs + 'px');
    var fv = document.getElementById('fsVal');
    if (fv) fv.textContent = ST.fs + 'px';
    if (!quiet) save(); // 페이지를 열 때는 저장하지 않는다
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
    h += '<div class="penhint">애플펜슬(펜)으로만 써져요 · 손가락으로는 위아래 스크롤</div>';
    // 제출 전 자가 체크
    h += '<div class="selfchk" data-sc="' + s.id + '">'
      + '<div class="sc-h"><b>제출 전 자가 체크</b><span id="scnt_' + s.id + '">자가 체크 ' + scN + '/' + scM + '</span></div>';
    s.rubric.forEach(function (r, i) {
      var on = selfVal(s.id, i);
      h += '<button type="button" class="sck' + (on ? ' on' : '') + '" data-sc="' + s.id + '" data-si="' + i + '" role="checkbox" aria-checked="' + (on ? 'true' : 'false') + '">'
        + '<span class="box">' + (on ? '☑' : '☐') + '</span>'
        + '<span class="sct"><b>요소 ' + (i + 1) + ' 챙겼어요</b> · ' + r.html + ' <em>' + r.w + '점</em></span>'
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
          + '<span class="sct"><b>요소 ' + (i + 1) + ' 챙겼어요</b> · ' + r.html + ' <em>' + r.w + '점</em></span>'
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
    // 펜 전용 필기 칸 (루브릭·쓰는 법 상자 없이 문제와 답안 칸만 · 논술형과 같은 .subjpen)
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
    h += '<div class="penhint">애플펜슬(펜)으로만 써져요 · 손가락으로는 위아래 스크롤</div>';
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

  function renderRight() {
    var rt = document.getElementById('right');
    if (!rt) return;
    finishPens();
    var y = rt.scrollTop;
    var done = answeredCount();
    var h = '';
    h += '<div class="rprog" id="rprog"><div class="rprogtop"><b>진행 · 자동 저장됨 · 기본 100점 + 보너스 3점</b><span id="progTxt">' + done + ' / ' + TOTALQ + ' 완료</span></div>'
      + '<div class="pbar"><i id="pfill" style="width:' + Math.round(done / TOTALQ * 100) + '%"></i></div></div>';

    h += '<div class="sect"><span class="sectn">Section A</span><b>객관식 ' + MCQ.length + '문항 (' + mcqMax() + '점)</b><small>원문 그대로 — 두 입장 비교 · 근거 찾기 · 올바른 글쓰기 (각 5점)</small></div>';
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
    if (canvas._penPad) { PADS[id] = canvas._penPad; return; }
    var pad = { id: id, canvas: canvas, cw: 0, ch: 0, dpr: 1, pid: null, erasing: false, eraseChanged: false };
    canvas._penPad = pad;
    PADS[id] = pad;

    pad.redraw = function () {
      if (!canvas.width || !canvas.height) return;
      var ctx = canvas.getContext('2d');
      ctx.setTransform(pad.dpr, 0, 0, pad.dpr, 0, 0);
      ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, pad.cw, pad.ch);
      // 옅은 줄 노트 선 (서술형·논술형 .subjpen 칸은 70% 간격: 52 → 36.4px, 픽셀 경계에 맞춰 반올림)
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

    addText('2019 평가원 중3 국어 [24~26] 극지방 개발 vs 보존', 'bold 32px ' + F, '#1d2430', 44, 6);
    addText('내 손글씨 답안 (서술형 4~6번 · 논술형 7~9번 · 선택 보너스) · 기본 100점 + 보너스 3점 · ' + fmtNow(), '21px ' + F, '#5a6577', 30, 10);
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
    addText('출처: 한국교육과정평가원 2019년 국가수준 학업성취도 평가 중3 국어 [24~26] · study-pad', '18px ' + F, '#7a8499', 26, 0);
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
  function pngFname() { return '국어_극지방_답안_' + ymd() + '.png'; }
  // 제출 완료 시각은 기기에 저장 → 새로고침해도 ✅ 표시 유지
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
    if (!anyStroke) { alert('아직 손글씨로 쓴 답안이 없어요. 서술형 4~6번·논술형 7~9번·선택 보너스 칸에 먼저 써 줘.'); return null; }
    return buildCombinedPng();
  }
  function expAreaHtml() {
    var no = SUBMIT_NO, fname = pngFname(), at = subAt(no);
    var stat;
    if (subBusy) stat = '<div class="substat busy" id="subStat">⏳ 전송 중…</div>';
    else if (subErr) stat = '<div class="substat err" id="subStat">⚠️ 제출 실패: ' + esc(subErr) + ' — 잠시 뒤 다시 눌러 주세요.</div>';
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
    var no = SUBMIT_NO;
    subBusy = true; subErr = '';
    renderExpArea();
    var dataUrl = '';
    try { dataUrl = canvasDataUrlForSubmit(c); } catch (e) { dataUrl = ''; }
    if (!dataUrl || dataUrl.indexOf('data:image/') !== 0) {
      subBusy = false; subErr = '이미지를 만들지 못했어요';
      renderExpArea(); return;
    }
    fetch(SUBMIT_API, {
      method: 'POST', credentials: 'omit', redirect: 'follow',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ lesson: SUBMIT_LESSON, note: SUBMIT_NOTE, answers: [{ no: no, data: dataUrl }] })
    })
      .then(function (r) { return r.json(); })
      .then(function (res) {
        if (!res || !res.ok) throw new Error(res && res.error ? res.error : '알 수 없는 오류');
        ST.sentTime = setSubAt(no); save();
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
    '.rblist{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:4px}',
    '.rblist li{display:block;font-size:14px;line-height:1.5;font-weight:700;color:#243044;word-break:keep-all;padding:2px 0}',
    '.rbtop{display:flex;gap:7px;align-items:flex-start}',
    '.rbrow1{display:flex;gap:7px;align-items:flex-start}',
    '.rbi{flex:0 0 auto;display:inline-flex;align-items:center;justify-content:center;min-width:22px;height:22px;border-radius:50%;background:#eaf0fc;color:#2d5bb8;font-size:12px;font-weight:900}',
    '.rbt{flex:1;min-width:0}',
    '.rbw{flex:0 0 auto;font-size:12px;font-weight:900;background:#fff3d6;color:#7a4b00;border-radius:8px;padding:1px 6px;white-space:nowrap;margin-top:1px}',
    '.rbex{display:block;margin:4px 0 1px 29px;padding:6px 9px 6px 10px;border-radius:9px;background:#eaf3ff;border-left:3px solid #6f9ee6;font-size:13px;line-height:1.55;font-weight:600;color:#2c3a52;word-break:keep-all}',
    '.rbex .exlbl{font-weight:900;color:#2d5bb8;margin-right:2px}',
    '.rbex b{font-weight:900;color:#1f4f9e}',
    '.rbnote{margin-top:6px;font-size:12px;line-height:1.45;font-weight:700;color:#5a6577;word-break:keep-all}',
    '.exview{margin:8px 0 6px;border:1.5px dashed #c7d2e4;border-radius:12px;background:#fbfcff}',
    '.exview summary{cursor:pointer;list-style:none;padding:9px 12px;font-size:14px;font-weight:800;color:#2d5bb8;user-select:none;-webkit-user-select:none}',
    '.exview summary::-webkit-details-marker{display:none}',
    '.exview summary::after{content:" ▾";color:#7a8499}',
    '.exview[open] summary::after{content:" ▴"}',
    '.exbody{padding:0 12px 10px;border-top:1px dashed #d8e0ee}',
    '.extopic{font-size:12.5px;font-weight:900;color:#5a6577;margin:7px 0 3px}',
    '.extext{font-size:14px;line-height:1.6;color:#243044;background:#fff;border:1.5px solid #e3e9f2;border-radius:10px;padding:8px 10px;word-break:keep-all}',
    '.penwrap{position:relative;border:2px solid #cfd6e3;border-radius:12px;background:#fff;overflow:hidden;margin-top:6px;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}',
    '.penwrap canvas{display:block;width:100%;height:280px;background:#fff;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}',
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
'  .msw{display:none}',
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
'  .rbex{margin-left:0;font-size:13.5px;padding:7px 10px}',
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

  var st0 = document.createElement('style'); st0.textContent = CSS; document.head.appendChild(st0);
  skeleton();
  bindRightDelegation();
  renderRight();
  if (window.StudyDrafts) draftSync = StudyDrafts.observe({
    id: '1-korean-' + LSK,
    canApply: function () { return !hasActivePen(); },
    read: function () { return ST; },
    apply: function (draft) {
      localStorage.setItem(LSK, JSON.stringify(draft));
      ST = loadState();
      renderRight();
    },
    progress: function () { return { done: answeredCount(), total: TOTALQ, submitted: !!subAt(SUBMIT_NO) }; }
  });
  document.addEventListener('sp-sync', function (ev) {
    var ks = (ev && ev.detail && ev.detail.keys) || [];
    if (ks.indexOf(LSK) < 0) return;
    var tries = 0;
    (function go() {
      try {
        if (hasActivePen() && tries++ < 10) { setTimeout(go, 1200); return; }
        ST = loadState(); renderRight();
      } catch (x) {}
    })();
  });
  // 실시간 보기 (live-shot.js)
  if (window.LiveShot) LiveShot.use(function () { return { no: SUBMIT_NO, title: '국어 지문 1 극지방', img: buildCombinedPng() }; });
})();
