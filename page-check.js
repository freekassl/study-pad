// 화면 점검용: 주소에 ?check=1 이 있을 때만 켜진다. 평소에는 아무 일도 하지 않는다.
// 켜지면 시트와 주고받지 않고(가짜 응답), 저장 칸을 따로 쓰고, 마우스를 펜으로 보고, 제출 그림을 화면 아래에 보여 준다.
(function () {
  if (!/[?&]check=1(&|$)/.test(location.search)) return;
  var P = 'chk:', S = Storage.prototype, g = S.getItem, s = S.setItem, r = S.removeItem;
  S.getItem = function (k) { return g.call(this, P + k); };
  S.setItem = function (k, v) { return s.call(this, P + k, v); };
  S.removeItem = function (k) { return r.call(this, P + k); };
  try { Object.defineProperty(PointerEvent.prototype, 'pointerType', { get: function () { return 'pen'; } }); } catch (e) {}
  // &res=X (불통과) 또는 &res=O (통과): 시트 대신 꾸며 낸 채점 결과를 보여 준다. 그림은 이 화면에서 마지막으로 낸 것.
  var RES = (/[?&]res=([XO])(&|$)/.exec(location.search) || [])[1], PIC = 'chkpic';
  function kst(ms) { return new Date(ms + 9 * 3600000).toISOString().slice(0, 16).replace('T', ' '); }
  function fake(api) {
    var d = null; try { d = JSON.parse(g.call(localStorage, PIC) || 'null'); } catch (e) {}
    if (!d) return { items: [], rows: [] };
    if (api === 'img') return { mime: d.data.slice(5, d.data.indexOf(';')), b64: d.data.slice(d.data.indexOf(',') + 1) };
    if (api === 'status') return { rows: [{ no: d.no, t: d.t, img: 1 }] };
    var ok = { good: '점검용 잘한 점', why: '점검용 깎인 까닭', ask: '점검용 생각해 보기' };
    var f = { at: d.t, score: RES === 'O' ? 85 : 60, todo: '점검용 한 줄', items: { 5: { s: 8, good: ok.good }, 6: Object.assign({ s: 4 }, ok), '7-2': Object.assign({ s: 2 }, ok), '8-2': Object.assign({ s: 7 }, ok) } };
    if (/^국어(메시|아똥이)1220-/.test(d.no)) { // 시험형 국어: 번호가 문제-요소
      f.score = RES === 'O' ? 96 : 43; f.items = { 3: { s: 0, pick: '③', ask: ok.ask }, bonus: Object.assign({ s: 1 }, ok) };
      for (var n = 3; n < 10; n++) for (var i = 1; i < 5; i++) f.items[n + '-' + i] = n === 4 ? { s: 4, good: ok.good } : Object.assign({ s: 2 }, ok);
    }
    return { items: [{ no: d.no, kind: '사진확인', text: RES + ' ' + d.t, size: '점검용 이유' }, { no: d.no, kind: '채점피드백', text: JSON.stringify(f), size: '' }] };
  }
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
    var api = (/[?&]api=(lesson|status|img)(&|$)/.exec(String(u)) || [])[1];
    if (RES && api) return Promise.resolve(new Response(JSON.stringify({ ok: true, data: fake(api) }), { headers: { 'Content-Type': 'application/json' } }));
    if ((!o || !o.method || o.method === 'GET') && /[?&]api=(lesson|status|img)(&|$)/.test(String(u))) return real.call(window, u, o);
    var post = o && o.method === 'POST', b = {};
    if (post) {
      try { b = JSON.parse(o.body); } catch (e) {}
      if (b.answers && !/임시/.test(JSON.stringify(b.answers).slice(-300) + (b.answers[0] || {}).no)) { document.body.style.cssText += ';overflow:auto;height:auto'; show(b.answers); try { s.call(localStorage, PIC, JSON.stringify({ no: b.answers[0].no, data: b.answers[0].data, t: kst(Date.now()) })); } catch (e) {} }
    }
    return Promise.resolve(new Response(JSON.stringify({ ok: true, n: 1, data: { rows: [] } }), { headers: { 'Content-Type': 'application/json' } }));
  };
  navigator.sendBeacon = function () { return true; };
  window.XMLHttpRequest = undefined;
  addEventListener('DOMContentLoaded', function () { document.title = '[점검] ' + document.title; });
})();
