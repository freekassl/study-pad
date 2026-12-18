/* 쓰던 답 자동 저장 (이 기기에만 저장. 정답은 들어 있지 않음)
   - 최종 답 칸: localStorage, 고른 풀이 사진: IndexedDB (줄여서 저장)
   - 단계 화면이면 보던 단계 탭도 기억
   - 채점/보내기가 성공한 문제만 저장한 것을 지움 */
(function () {
  var SET = (new URLSearchParams(location.search).get('set') || '').trim();
  if (!SET) return;
  var PFX = 'sp-draft|' + SET + '|';
  var TAB = 'sp-tab|' + SET;
  var DAYS = 21;
  var told = false, tabDone = false, restoredNos = {}, toastTimer = null;

  // ---------- localStorage (최종 답) ----------
  function lsGet(k) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : null; } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function lsDel(k) { try { localStorage.removeItem(k); } catch (e) {} }

  // ---------- IndexedDB (사진) ----------
  var dbP = null;
  function db() {
    if (dbP) return dbP;
    dbP = new Promise(function (res, rej) {
      if (!window.indexedDB) return rej(new Error('no idb'));
      var r = indexedDB.open('sp-drafts', 1);
      r.onupgradeneeded = function () { r.result.createObjectStore('photos'); };
      r.onsuccess = function () { res(r.result); };
      r.onerror = function () { rej(r.error); };
    });
    dbP.catch(function () {});
    return dbP;
  }
  function idb(mode, fn) {
    return db().then(function (d) {
      return new Promise(function (res, rej) {
        var tx = d.transaction('photos', mode), st = tx.objectStore('photos'), out;
        var q = fn(st);
        if (q) q.onsuccess = function () { out = q.result; };
        tx.oncomplete = function () { res(out); };
        tx.onerror = tx.onabort = function () { rej(tx.error); };
      });
    });
  }
  function photoPut(no, blob) { return idb('readwrite', function (st) { return st.put({ blob: blob, t: Date.now() }, PFX + no); }); }
  function photoGet(no) { return idb('readonly', function (st) { return st.get(PFX + no); }); }
  function photoDel(no) { return idb('readwrite', function (st) { return st.delete(PFX + no); }); }

  // 사진을 긴 변 2000px JPEG로 줄여서 저장
  function shrink(file) {
    return new Promise(function (res, rej) {
      var url = URL.createObjectURL(file), im = new Image();
      im.onload = function () {
        var k = Math.min(1, 2000 / Math.max(im.naturalWidth, im.naturalHeight));
        var c = document.createElement('canvas');
        c.width = Math.round(im.naturalWidth * k); c.height = Math.round(im.naturalHeight * k);
        c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        c.toBlob(function (b) { b ? res(b) : rej(new Error('toBlob')); }, 'image/jpeg', 0.85);
      };
      im.onerror = function () { URL.revokeObjectURL(url); rej(new Error('img')); };
      im.src = url;
    });
  }

  // ---------- 저장 / 지우기 ----------
  function saveAns(no, v) {
    var k = PFX + no;
    if (String(v).trim()) lsSet(k, { v: v, t: Date.now() }); else lsDel(k);
  }
  function clearNo(no) {
    lsDel(PFX + no);
    return photoDel(no).catch(function () {});
  }

  // 오래된 것 정리 (모든 세트)
  function sweep() {
    var lim = Date.now() - DAYS * 864e5;
    try {
      for (var i = localStorage.length - 1; i >= 0; i--) {
        var k = localStorage.key(i);
        if (!/^sp-(draft|tab)\|/.test(k)) continue;
        var v = lsGet(k);
        if (!v || !v.t || v.t < lim) lsDel(k);
      }
    } catch (e) {}
    db().then(function (d) {
      var tx = d.transaction('photos', 'readwrite'), st = tx.objectStore('photos');
      var cur = st.openCursor();
      cur.onsuccess = function () {
        var c = cur.result; if (!c) return;
        if (!c.value || !c.value.t || c.value.t < lim) c.delete();
        c.continue();
      };
    }).catch(function () {});
  }

  // ---------- 알림 ----------
  function toast(text) {
    var t = document.getElementById('sp-draft-toast');
    if (!t) {
      t = document.createElement('div'); t.id = 'sp-draft-toast';
      t.style.cssText = 'position:fixed;left:50%;top:14px;transform:translateX(-50%);z-index:60;background:#1d2430;color:#fff;' +
        'padding:10px 16px;border-radius:12px;font-size:15px;box-shadow:0 4px 16px rgba(0,0,0,.25);max-width:90%;text-align:center;';
      document.body.appendChild(t);
    }
    t.textContent = text; t.style.display = 'block';
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.style.display = 'none'; }, 4000);
  }
  function restored(no) {
    restoredNos[no] = 1;
    clearTimeout(restored.t);
    restored.t = setTimeout(function () {
      if (!told) { told = true; toast('저장된 답을 불러왔어 💾 (' + Object.keys(restoredNos).length + '문제)'); }
    }, 300);
  }

  // ---------- 문제 카드에 연결 ----------
  function wrapQ() {
    var orig = window.questionNode;
    if (typeof orig !== 'function' || orig.__draft) return;
    var f = function (it) {
      var n = orig.apply(this, arguments);
      try { if (n && n.setAttribute && it && it.no) n.setAttribute('data-draft-no', it.no); } catch (e) {}
      return n;
    };
    f.__draft = true;
    window.questionNode = f;
  }

  function hook(q) {
    if (q.__draftOn) return;
    var card = q.closest('.card');
    if (!card) return;
    var fin = card.querySelector('input.final, textarea.final');
    var file = card.querySelector('input[type=file]');
    if (!fin && !file) return; // 아직 칸이 안 붙었거나 끝난 문제
    q.__draftOn = true;
    var no = q.getAttribute('data-draft-no');

    if (fin) {
      var a = lsGet(PFX + no);
      if (a && a.v && !fin.value) { fin.value = a.v; restored(no); }
      fin.addEventListener('input', function () { saveAns(no, fin.value); });
      fin.addEventListener('change', function () { saveAns(no, fin.value); });
      // 보기 번호 버튼은 input 이벤트가 없어서 눌린 뒤에 저장
      card.addEventListener('click', function () { setTimeout(function () { saveAns(no, fin.value); }, 0); });
    }
    if (file) {
      file.addEventListener('change', function () {
        if (file.__draftRestoring) return;
        var f = file.files && file.files[0]; if (!f) return;
        shrink(f).then(function (b) { return photoPut(no, b); }).catch(function () {});
      });
      photoGet(no).then(function (rec) {
        if (!rec || !rec.blob || !document.body.contains(file)) return;
        if (card.querySelector('img.photo') && card.querySelector('img.photo').style.display === 'block') return;
        try {
          var dt = new DataTransfer();
          dt.items.add(new File([rec.blob], 'saved.jpg', { type: rec.blob.type || 'image/jpeg' }));
          file.__draftRestoring = true;
          file.files = dt.files;
          file.dispatchEvent(new Event('change'));
          file.__draftRestoring = false;
          restored(no);
        } catch (e) {
          file.__draftRestoring = false;
          if (!told) { told = true; toast('저장된 사진은 이 기기에서 못 불러왔어. 사진만 다시 올려 줘.'); }
        }
      }).catch(function () {});
    }
  }

  function scan() {
    var qs = document.querySelectorAll('[data-draft-no]');
    for (var i = 0; i < qs.length; i++) hook(qs[i]);
    // 단계 탭 기억
    var tabs = document.querySelectorAll('.tabs .tab');
    if (tabs.length) {
      var on = -1;
      for (var j = 0; j < tabs.length; j++) if (/\bon\b/.test(tabs[j].className)) on = j;
      if (!tabDone) {
        tabDone = true;
        var s = lsGet(TAB);
        if (s && s.v && s.v - 1 !== on && tabs[s.v - 1] && !/\block\b/.test(tabs[s.v - 1].className)) {
          tabs[s.v - 1].click();
          return;
        }
      }
      if (on >= 0) lsSet(TAB, { v: on + 1, t: Date.now() });
    }
  }

  // ---------- 채점/보내기 성공하면 그 문제들 지우기 ----------
  var ofetch = window.fetch;
  if (ofetch) {
    window.fetch = function (url, opt) {
      var p = ofetch.apply(window, arguments);
      var nos = null;
      try {
        if (opt && /post/i.test(opt.method || '') && /script\.google\.com/.test(String(url)) && typeof opt.body === 'string') {
          var b = JSON.parse(opt.body);
          if (b && b.answers && b.answers.length) nos = b.answers.map(function (x) { return x.no; });
        }
      } catch (e) { nos = null; }
      if (!nos) return p;
      return p.then(function (r) {
        return r.clone().json().then(function (j) {
          if (j && j.ok) return Promise.all(nos.map(clearNo)).then(function () { return r; }, function () { return r; });
          return r;
        }, function () { return r; });
      });
    };
  }

  function start() {
    wrapQ();
    var list = document.getElementById('list');
    if (list && window.MutationObserver) new MutationObserver(scan).observe(list, { childList: true, subtree: true });
    setTimeout(sweep, 3000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
