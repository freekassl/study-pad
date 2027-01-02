/* 단계별 해설 (접힌 단계를 1단계부터 하나씩 펼침. 1/1 재일님: 정답은 안 보여 주고 마지막 단계는 힌트만) + 화면에 펜으로 풀기.
   내용: window.STEP_SOL[세트][문제번호] = { cat, fig, steps:[{t,w,f,e,bad,ok,n,stop,fig}] }  (steps-0102.js, steps-0103.js, steps-1228.js)
   fig(문제 최상위)가 있으면 헤더 바로 아래·1단계 버튼 위에 늘 보이는 '그림 힌트' 카드로 그린다.
   단계 화면(upload-44991d3359b4452f.js)이 이 세트에서만 StepSol.build / StepSol.pen 을 부른다. */
(function () {
  'use strict';
  var css = document.createElement('style');
  css.textContent = [
    '.hintbox.ss{background:#fff;border:2px solid #cfd9f2;border-left:2px solid #cfd9f2;border-radius:14px;padding:12px 12px 14px;margin:12px 0 6px;white-space:normal;line-height:1.7;color:#1c2340;}',
    '.ss-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;}',
    '.ss-h{font-size:16px;font-weight:800;color:#2b3a9c;}',
    '.ss-all{border:0;background:#eef2fc;color:#3a4a86;border-radius:9px;padding:6px 11px;font-size:13px;font-weight:700;}',
    '.ss-s{border:1.5px solid #d9e2f5;border-radius:12px;margin-top:8px;overflow:hidden;background:#fff;}',
    '.ss-s.open{border-color:#8ea3e6;}',
    '.ss-b{display:flex;align-items:center;gap:10px;width:100%;text-align:left;border:0;background:#f3f6ff;padding:12px;font-size:16px;font-weight:700;color:#16204a;line-height:1.45;word-break:keep-all;}',
    '.ss-s.lock .ss-b{background:#f6f7fa;color:#9aa3b5;cursor:default;}',
    '.ss-n{flex:0 0 auto;width:27px;height:27px;border-radius:8px;background:#3a4cc0;color:#fff;font-size:15px;font-weight:800;display:flex;align-items:center;justify-content:center;}',
    '.ss-s.lock .ss-n{background:#c3c9d6;}',
    '.ss-t{flex:1 1 auto;min-width:0;}',
    '.ss-c{flex:0 0 auto;font-size:13px;color:#4a62d8;font-weight:800;white-space:nowrap;}',
    '.ss-s.lock .ss-c{color:#a9b1c1;}',
    '.ss-in{display:none;padding:12px 12px 14px;}',
    '.ss-s.open .ss-in{display:block;}',
    '.ss-w{font-size:16.5px;line-height:1.85;word-break:keep-all;overflow-wrap:break-word;}',
    '.ss-w .katex,.ss-note .katex,.ss-stop .katex,.ss-d .katex{font-size:1.1em;}',
    '.ss-f{margin-top:10px;background:#fff8e3;border:2px solid #f2cf73;border-radius:12px;padding:6px 8px 10px;}',
    '.ss-lab{display:inline-block;font-size:12.5px;font-weight:800;border-radius:6px;padding:1px 8px;line-height:1.6;}',
    '.ss-f .ss-lab{background:#ffe6a3;color:#7a5200;}',
    '.ss-m{text-align:center;overflow-x:auto;overflow-y:hidden;padding:4px 0;}',
    '.ss-m .katex-display{margin:0;}',
    '.ss-f .ss-m{font-size:21px;}',
    '.ss-e{margin-top:10px;background:#f7f9ff;border-radius:12px;padding:8px 8px 10px;}',
    '.ss-e .ss-m{font-size:19px;padding:6px 0;}',
    '.ss-cmp{margin-top:10px;display:grid;grid-template-columns:1fr 1fr;gap:8px;}',
    '@media (max-width:560px){.ss-cmp{grid-template-columns:1fr;}}',
    '.ss-x,.ss-o{border-radius:12px;padding:8px 10px 10px;min-width:0;}',
    '.ss-x{background:#fff1f1;border:1.5px solid #f0a9a9;}',
    '.ss-o{background:#ecf9f1;border:1.5px solid #9bd9b5;}',
    '.ss-x .ss-lab{background:#f9d2d2;color:#a52626;}',
    '.ss-o .ss-lab{background:#c8eed7;color:#13663a;}',
    '.ss-x .ss-m,.ss-o .ss-m{font-size:17.5px;}',
    '.ss-d{font-size:15px;line-height:1.75;word-break:keep-all;}',
    '.ss-stop{margin-top:10px;background:#fff4e6;border-radius:10px;padding:8px 11px;font-size:15px;line-height:1.75;color:#7a4300;word-break:keep-all;}',
    '.ss-note{margin-top:10px;background:#f2f4f8;border-radius:10px;padding:8px 11px;font-size:15px;line-height:1.8;color:#3a4456;word-break:keep-all;}',
    '.ss-fig{margin-top:12px;border:1.5px solid #e1e6f2;border-radius:12px;padding:8px;}',
    '.ss-fig svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto;}',
    '.ss-cap{font-size:14.5px;line-height:1.6;color:#4a5475;word-break:keep-all;}',
    '.ss-topfig{margin:0 0 10px;background:#f4f7ff;border:1.5px solid #d5def5;border-radius:12px;padding:8px 8px 10px;}',
    '.ss-topfig svg{display:block;width:100%;max-width:440px;height:auto;margin:0 auto;}',
    '.ss-topfig .ss-lab{background:#dbe5ff;color:#24408f;margin-bottom:4px;}',
    '.ss-topfig .ss-cap{margin-top:5px;}',
    '.ss-ans{margin-top:12px;background:#eaf2fd;border:1.5px solid #b9d0f2;color:#17406f;border-radius:12px;padding:10px 12px 11px;text-align:center;font-size:16px;font-weight:700;line-height:1.6;word-break:keep-all;}',
    '.ss-ans .ss-lab{background:#2c6099;color:#dcebff;}',
    '.ss-next{display:block;width:100%;margin-top:12px;border:0;border-radius:11px;background:#3b6fd8;color:#fff;font-size:16px;font-weight:700;padding:11px;}',
    '.ss-cat{display:inline-block;font-size:13px;font-weight:700;padding:3px 10px;border-radius:20px;margin-left:6px;}',
    '.ss-cat.w{background:#fdecea;color:#b42318;}.ss-cat.n{background:#fff3e0;color:#b45309;}',
    '.ss-pen{margin-top:10px;}',
    '.ss-pen .pp-box canvas{background-image:repeating-linear-gradient(to bottom,transparent 0,transparent calc(8.3333% - 1px),#e6ebf4 calc(8.3333% - 1px),#e6ebf4 8.3333%);}'
  ].join('\n');
  document.head.appendChild(css);

  function mk(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function big(s) { return String(s).replace(/\\frac(?![a-z])/g, '\\dfrac'); }
  // 글: $...$ 는 수식, <b> 는 굵게
  function rich(node, s) {
    String(s).split(/(\$[^$]*\$)/).forEach(function (p) {
      if (/^\$/.test(p)) { var sp = mk('span'); tex(sp, p.slice(1, -1), false); node.appendChild(sp); }
      else p.split(/(<b>.*?<\/b>)/).forEach(function (q) {
        var m = /^<b>(.*)<\/b>$/.exec(q);
        if (m) node.appendChild(mk('b', '', m[1])); else if (q) node.appendChild(document.createTextNode(q));
      });
    });
    return node;
  }
  function tex(node, s, disp) {
    s = big(s);
    try { window.katex.render(s, node, { displayMode: !!disp, throwOnError: false, strict: false }); } catch (e) { node.textContent = s; }
    return node;
  }
  function line(s) { return tex(mk('div', 'ss-m'), s, true); }
  function bolds(s) { // <b> 안에 수식이 섞여도 되게: 수식을 먼저 빼 두지 않고 굵은 글씨를 나눠 적는다
    return String(s).replace(/<b>([^<]*)<\/b>/g, function (_, t) { return t.split(/(\$[^$]*\$)/).map(function (x) { return /^\$/.test(x) || !x ? x : '<b>' + x + '</b>'; }).join(''); });
  }
  function para(c, s) { return rich(mk('div', c), bolds(s)); }

  // 좁은 화면에서 긴 식이 잘리지 않게 글씨를 줄인다
  function fit(box) {
    [].forEach.call(box.querySelectorAll('.ss-m'), function (m) {
      for (var i = 0; i < 8 && m.scrollWidth > m.clientWidth + 1; i++) m.style.fontSize = Math.max(10, parseFloat(getComputedStyle(m).fontSize) * m.clientWidth / m.scrollWidth * .98) + 'px';
    });
  }

  var seq = 0;
  function stepBody(s, last) {
    var b = mk('div', 'ss-in');
    b.appendChild(para('ss-w', s.w || ''));
    if (s.f) { var f = mk('div', 'ss-f'); f.appendChild(mk('span', 'ss-lab', '쓰는 공식')); s.f.forEach(function (x) { f.appendChild(line(x)); }); b.appendChild(f); }
    if (s.e) { var e = mk('div', 'ss-e'); s.e.forEach(function (x) { e.appendChild(line(x)); }); b.appendChild(e); }
    if (s.bad || s.ok) {
      var g = mk('div', 'ss-cmp');
      [['bad', 'ss-x', '✗ ' + (s.bl || '숙제에 쓴 줄')], ['ok', 'ss-o', '✓ 바른 줄']].forEach(function (k) {
        var v = s[k[0]]; if (!v) return;
        var d = mk('div', k[1]); d.appendChild(mk('span', 'ss-lab', k[2])); d.appendChild(line(v[0])); d.appendChild(para('ss-d', v[1])); g.appendChild(d);
      });
      b.appendChild(g);
    }
    if (s.stop) b.appendChild(para('ss-stop', '✋ ' + s.stop));
    if (s.n) b.appendChild(para('ss-note', s.n));
    if (s.fig) {
      var fg = mk('div', 'ss-fig'), sv = mk('div'), id = ++seq;
      sv.innerHTML = String(s.fig.svg).replace(/sp(ax|arr)/g, 'sp$1' + id); fg.appendChild(sv); fg.appendChild(mk('div', 'ss-cap', s.fig.cap)); b.appendChild(fg);
    }
    if (last) { var a = mk('div', 'ss-ans'); a.appendChild(mk('span', 'ss-lab', '마지막 힌트')); a.appendChild(mk('div', '', '여기서부터는 직접 계산해서 최종 답 칸에 써 봐.')); b.appendChild(a); }
    return b;
  }
  // 문제 맨 위 그림 힌트(d.fig): 단계를 열기 전부터 늘 보이는 카드. 1단계 버튼(.ss-s)보다 위에 둔다.
  function topFig(f) {
    var box = mk('div', 'ss-topfig'), sv = mk('div'), id = ++seq;
    box.appendChild(mk('span', 'ss-lab', '그림 힌트'));
    sv.innerHTML = String(f.svg).replace(/sp(ax|arr)/g, 'sp$1' + id);
    box.appendChild(sv);
    if (f.cap) box.appendChild(rich(mk('div', 'ss-cap'), f.cap));
    return box;
  }
  function build(d) {
    var root = mk('div', 'hintbox ss'), top = mk('div', 'ss-top'), all = mk('button', 'ss-all', '모두 접기'), N = d.steps.length, seen = 0, rows = [];
    all.type = 'button'; all.style.visibility = 'hidden';
    top.appendChild(mk('div', 'ss-h', '단계별 해설 (' + N + '단계)' + (d.redo ? ' · 1/1 시험지를 보고 새로 씀' : ''))); top.appendChild(all); root.appendChild(top);
    if (d.fig) root.appendChild(topFig(d.fig));
    d.steps.forEach(function (s, i) {
      var r = mk('div', 'ss-s'), b = mk('button', 'ss-b'), c = mk('span', 'ss-c');
      b.type = 'button';
      b.appendChild(mk('span', 'ss-n', String(i + 1))); b.appendChild(para('ss-t', s.t)); b.appendChild(c);
      r.appendChild(b); root.appendChild(r);
      var o = { r: r, b: b, c: c, open: false, made: false };
      rows.push(o);
      b.onclick = function () {
        if (i > seen) return;
        set(i, !o.open);
      };
    });
    function set(i, open) {
      var o = rows[i];
      if (open && !o.made) {
        o.made = true; o.body = stepBody(d.steps[i], i === N - 1);
        if (i < N - 1) {
          var nx = mk('button', 'ss-next', (i + 2) + '단계 펼치기 ▾'); nx.type = 'button';
          nx.onclick = function () { set(i + 1, true); rows[i + 1].b.focus && rows[i + 1].r.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); };
          o.next = nx; o.body.appendChild(nx);
        }
        o.r.appendChild(o.body);
      }
      o.open = open;
      if (open && i + 1 > seen) seen = i + 1;
      paint();
      if (open) { fit(o.body); if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (o.open) fit(o.body); }); }
    }
    function paint() {
      rows.forEach(function (o, i) {
        var lock = i > seen;
        o.r.className = 'ss-s' + (lock ? ' lock' : '') + (o.open ? ' open' : '');
        o.b.setAttribute('aria-expanded', o.open ? 'true' : 'false'); o.b.setAttribute('aria-disabled', lock ? 'true' : 'false');
        o.c.textContent = lock ? i + '단계 먼저' : (o.open ? '접기 ▴' : '펼치기 ▾');
        if (o.next) o.next.style.display = rows[i + 1] && rows[i + 1].open ? 'none' : 'block';
      });
      all.style.visibility = rows.some(function (o) { return o.open; }) ? 'visible' : 'hidden';
    }
    all.onclick = function () { rows.forEach(function (o) { o.open = false; }); paint(); };
    paint();
    return root;
  }
  function tag(d) { return mk('span', 'ss-cat ' + (d.cat === '틀림' ? 'w' : 'n'), d.cat === '틀림' ? '틀린 문제' : '못 푼 문제'); }

  // ===== 화면에 펜으로 풀기: 펜슬만 써지고(손가락 X) 쓰는 대로 이 기기에 저장. 풀이 사진 대신 낸다. =====
  function db(mode, fn) {
    return new Promise(function (res, rej) {
      var q = indexedDB.open('sp-drafts', 1);
      q.onupgradeneeded = function () { q.result.createObjectStore('photos'); };
      q.onerror = function () { rej(q.error); };
      q.onsuccess = function () {
        var tx = q.result.transaction('photos', mode), r = fn(tx.objectStore('photos')), out;
        if (r) r.onsuccess = function () { out = r.result; };
        tx.oncomplete = function () { res(out); q.result.close(); }; tx.onerror = tx.onabort = function () { rej(tx.error); };
      };
    });
  }
  function pen(slot, card, before, upload) {
    if (!window.PenPad || !window.indexedDB) return;
    var KEY = 'pen|' + slot.it.no, box = mk('div', 'ss-pen'), b = mk('button', 'btn gray', '✏️ 화면에 펜으로 풀기'), hold = mk('div'), pad = null, ink = '', tm = null;
    b.type = 'button'; hold.style.display = 'none'; hold.style.marginTop = '8px';
    box.appendChild(b); box.appendChild(hold); card.insertBefore(box, before); before.style.marginTop = '8px';
    function flat(src) {
      var c = document.createElement('canvas'); c.width = 1000; c.height = 840;
      var g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, 1000, 840); g.drawImage(src, 0, 0, 1000, 840);
      c.naturalWidth = 1000; c.naturalHeight = 840; return c;
    }
    function use() { slot.penUse = true; slot.img = flat(pad.canvas); }
    function changed() {
      if (pad.isEmpty()) { if (slot.penUse) { slot.img = null; slot.penUse = false; } clearTimeout(tm); ink = ''; db('readwrite', function (s) { return s.delete(KEY); }).catch(function () {}); return; }
      use(); ink = pad.toDataURL();
      db('readwrite', function (s) { return s.put({ ink: ink, use: true, t: Date.now() }, KEY); }).catch(function () {});
      clearTimeout(tm); tm = setTimeout(function () { if (slot.penUse && document.body.contains(box)) upload(slot, true); }, 6000);
    }
    function open() {
      if (!pad) pad = window.PenPad.create(hold, { w: 1000, h: 840, ink: ink, onChange: changed });
      hold.style.display = 'block'; b.textContent = '✏️ 펜 칸 접기';
    }
    b.onclick = function () { if (hold.style.display === 'none') open(); else { hold.style.display = 'none'; b.textContent = '✏️ 화면에 펜으로 풀기' + (ink ? ' (쓴 것 있음)' : ''); } };
    slot.penPhoto = function () { slot.penUse = false; clearTimeout(tm); if (ink) db('readwrite', function (s) { return s.put({ ink: ink, use: false, t: Date.now() }, KEY); }).catch(function () {}); };
    db('readonly', function (s) { return s.get(KEY); }).then(function (r) {
      if (!r || !r.ink || ink) return;
      ink = r.ink;
      var im = new Image();
      im.onload = function () { if (r.use && !slot.penUse) { slot.penUse = true; slot.img = flat(im); } if (!pad) open(); };
      im.src = ink;
    }).catch(function () {});
  }
  window.StepSol = { build: build, tag: tag, pen: pen, of: function (set, no) { var g = (window.STEP_SOL || {})[set]; return (g && g[no]) || null; } };
})();
