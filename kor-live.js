// 국어 실시간 진행 공유: 풀거나 쓰는 동안 시트 '제출'에 진행 줄(<key>-진행-…)을 자동으로 올려서
// 어느 기기에서 열어도(부모님 대시보드) 지금 어디까지 풀었는지 보이게 함. 정답·이름은 보내지 않고 숫자만 보냄.
// 사용: KorLive.report({ lesson, key, label, mcq:[푼,전체], short:[쓴,전체], subj:[쓴,전체], graded:true/false })
(function () {
  var API = 'https://script.google.com/macros/s/AKfycbyF7P3Kw9PEZ2T6ZIiDnwfsKZNc0z2Laru1H3K5RGd5ejFQWiLC7ZR1vFHxuiVNxIk4/exec';
  var cur = null, timer = null, busy = false, sigs = {};
  function live() { return location.hostname === 'freekassl.github.io' && !/test/.test(location.pathname); }
  function bodyOf(o) {
    return '-a' + o.mcq[0] + '-m' + o.mcq[1] + '-b' + o.short[0] + '-c' + o.short[1] + '-s' + o.subj[0] + '-u' + o.subj[1] + '-g' + (o.graded ? 1 : 0);
  }
  function png(text) {
    var c = document.createElement('canvas'); c.width = 600; c.height = 80;
    var x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 600, 80);
    x.fillStyle = '#1d2430'; x.font = '20px sans-serif'; x.fillText(text, 16, 46);
    return c.toDataURL('image/png');
  }
  function flush(unload) {
    timer = null;
    if (!cur || !live()) return;
    if (busy && !unload) { sched(); return; }
    var o = cur, body = bodyOf(o), no = o.key + '-진행' + body;
    if (sigs[o.key] === no) return;
    if (!o.mcq[0] && !o.short[0] && !o.subj[0]) return; // 아직 아무것도 안 했으면 보내지 않음
    var img; try { img = png('국어 진행 ' + o.label + body); } catch (e) { return; }
    busy = true;
    fetch(API, { method: 'POST', credentials: 'omit', redirect: 'follow', keepalive: !!unload,
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ lesson: o.lesson, note: '국어 진행 자동', answers: [{ no: no, data: img }] }) })
      .then(function (r) { return r.json(); })
      .then(function (res) { if (res && res.ok) sigs[o.key] = no; busy = false; })
      .catch(function () { busy = false; });
  }
  function sched() { if (!timer) timer = setTimeout(function () { flush(false); }, 1500); }
  window.KorLive = { report: function (o) { cur = o; sched(); } };
  setInterval(function () { flush(false); }, 20000);
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') flush(true); });
  window.addEventListener('pagehide', function () { flush(true); });
})();
