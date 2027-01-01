/* 1/2 수학 오답 합본 (오답0102합): 오답0102(평면좌표) 7문제 + 오답0103(두 원의 교점과 평행이동) 5문제 = 12문제.
   단계별 해설(steps-0102.js, steps-0103.js)과 문제 그림(wb0102.js, wb0103.js)은 원래 묶음 번호(오답0102-개4 …)로 들어 있으므로,
   합본 번호(오답0102합-개4 …)로도 찾을 수 있게 이어 준다. answer.html 이 오답0102합 세트를 열 때만 불러온다. */
(function () {
  var ID = '오답0102합';
  var SRC = {
    '오답0102': ['개4', '개25', '개47', '개58', '개23', '개38', '개40'],
    '오답0103': ['개219', '개226', '개228', '개248', '개227']
  };
  var S = window.STEP_SOL = window.STEP_SOL || {}, W = window.WB = window.WB || {}, sol = S[ID] = {};
  Object.keys(SRC).forEach(function (g) {
    SRC[g].forEach(function (suf) {
      var no = g + '-' + suf, newNo = ID + '-' + suf;
      if (S[g] && S[g][no]) sol[newNo] = S[g][no];
      if (W[no]) W[newNo] = W[no];
    });
  });
})();
