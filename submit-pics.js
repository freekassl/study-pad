// 낸 답 사진: 시트에 낸 그림을 제출 번호로 찾아 보여 준다 (읽기 전용 서버). 답을 푼 기기가 아니어도 보인다.
// 12/26 재일님: "통과해도 맞은 화면과 쓴 답이 보이게 해놔 없애지말고 들어가서 보게"
//   SubmitPics.rows(function (no) { return true/false }) → Promise<[{no, img, t}]> (새것이 먼저)
//   SubmitPics.put(칸, img번호)                          → 칸에 그림을 차례대로 불러 넣는다
//   SubmitPics.fold(제목, rows)                           → 누르면 펼쳐지는 사진 묶음
// 한계: 서버가 최근 제출 400줄만 알려 주므로, 오래된 제출은 푼 기기에서만 보인다.
(function () {
  if (window.SubmitPics) return;
  var API2 = 'https://script.google.com/macros/s/AKfycbz8HaUPKFXRrZ0OZKoX0hB1u_I_VtUnN4cDZztOqoRAzgO-KvjzowN3KOcXoLFbk7NS/exec?api=';
  var ST = null, PIC = {}, Q = [], run = 0;
  function get(q) {
    return fetch(API2 + q + '&t=' + Date.now(), { credentials: 'omit', redirect: 'follow' }).then(function (r) { return r.json(); })
      .then(function (r) { if (!r || !r.ok) throw new Error('x'); return r.data || {}; });
  }
  function rows(match) {
    if (!ST) { ST = get('status'); ST.catch(function () { ST = null; }); }
    return ST.then(function (d) {
      return (d.rows || []).filter(function (r) { return r.img && match(String(r.no)); }).map(function (r) { return { no: String(r.no), img: +r.img, t: String(r.t || '') }; })
        .sort(function (a, b) { return a.t < b.t ? 1 : a.t > b.t ? -1 : b.img - a.img; });
    });
  }
  function next() {
    while (run < 3 && Q.length) (function (f) { run++; f().then(function () { run--; next(); }); })(Q.shift());
  }
  function put(box, img) {
    if (PIC[img]) { show(box, PIC[img]); return; }
    box.textContent = '낸 답을 불러오는 중이야…'; box.className = 'spmsg';
    Q.push(function () {
      return (PIC[img] ? Promise.resolve() : get('img&r=' + img).then(function (d) { PIC[img] = 'data:' + d.mime + ';base64,' + d.b64; }))
        .then(function () { show(box, PIC[img]); }, function () { box.textContent = '낸 답을 불러오지 못했어. 새로고침해 줘.'; });
    });
    next();
  }
  function show(box, url) { var i = new Image(); i.alt = '낸 답'; i.src = url; box.textContent = ''; box.className = 'sppic'; box.appendChild(i); }
  function fold(title, list) {
    var d = document.createElement('details'), s = document.createElement('summary'), on = false; d.className = 'spfold'; s.textContent = title; d.appendChild(s);
    d.addEventListener('toggle', function () {
      if (!d.open || on) return; on = true;
      list.forEach(function (r) {
        var m = /(\d\d)-(\d\d) (\d\d:\d\d)/.exec(r.t) || [], c = document.createElement('div'), b = document.createElement('div');
        c.className = 'spcap'; c.textContent = m[1] ? (+m[1]) + '/' + (+m[2]) + ' ' + m[3] + '에 낸 답' : '낸 답'; d.appendChild(c); d.appendChild(b); put(b, r.img);
      });
    });
    return d;
  }
  var css = document.createElement('style');
  css.textContent = '.spmsg{color:#5a6577;font-size:14px;margin:6px 0}.sppic img{display:block;width:100%;border:1px solid #e4e8f0;border-radius:10px;background:#fff}.spcap{font-size:13px;font-weight:800;color:#5a6577;margin:8px 0 3px}.spfold summary{font-weight:800;color:#2d5bb8;padding:6px 0;cursor:pointer}'
    + '.vtop{padding:10px 13px;border-radius:12px;background:#e8f7ed;border:1.5px solid #9ad4ae;margin:0 0 12px;line-height:1.55;word-break:keep-all}.vtop b{display:block;font-size:17px}.vtop a{display:inline-block;margin-top:4px;font-weight:800;color:#2d5bb8}';
  document.head.appendChild(css);
  window.SubmitPics = { rows: rows, put: put, fold: fold };
})();
