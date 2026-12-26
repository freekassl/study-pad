// 화면 점검용: 주소에 ?check=1 이 있을 때만 켜진다. 평소에는 아무 일도 하지 않는다.
// 켜지면 시트와 주고받지 않고(가짜 응답), 저장 칸을 따로 쓰고, 마우스를 펜으로 보고, 제출 그림을 화면 아래에 보여 준다.
(function () {
  if (!/[?&]check=1(&|$)/.test(location.search)) return;
  var P = 'chk:', S = Storage.prototype, g = S.getItem, s = S.setItem, r = S.removeItem;
  S.getItem = function (k) { return g.call(this, P + k); };
  S.setItem = function (k, v) { return s.call(this, P + k, v); };
  S.removeItem = function (k) { return r.call(this, P + k); };
  try { Object.defineProperty(PointerEvent.prototype, 'pointerType', { get: function () { return 'pen'; } }); } catch (e) {}
  function show(v) {
    if (typeof v === 'string') {
      if (v.length < 200) return;
      var img = new Image();
      img.onload = function () { img.style.cssText = 'display:block;width:760px;margin:8px auto;border:1px solid #999'; document.body.appendChild(img); };
      img.src = /^data:/.test(v) ? v : 'data:image/png;base64,' + v;
    } else if (v && typeof v === 'object') Object.keys(v).forEach(function (k) { show(v[k]); });
  }
  var real = window.fetch; // 읽기만 하는 채점 결과 조회는 진짜로 보낸다
  window.fetch = function (u, o) {
    if ((!o || !o.method || o.method === 'GET') && /[?&]api=(lesson|status|img)(&|$)/.test(String(u))) return real.call(window, u, o);
    var post = o && o.method === 'POST', b = {};
    if (post) {
      try { b = JSON.parse(o.body); } catch (e) {}
      if (b.answers && !/임시/.test(JSON.stringify(b.answers).slice(-300) + (b.answers[0] || {}).no)) { document.body.style.cssText += ';overflow:auto;height:auto'; show(b.answers); }
    }
    return Promise.resolve(new Response(JSON.stringify({ ok: true, n: 1, data: { rows: [] } }), { headers: { 'Content-Type': 'application/json' } }));
  };
  navigator.sendBeacon = function () { return true; };
  window.XMLHttpRequest = undefined;
  addEventListener('DOMContentLoaded', function () { document.title = '[점검] ' + document.title; });
})();
