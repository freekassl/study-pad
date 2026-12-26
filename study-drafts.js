(function () {
  'use strict';

  var CONFIG = 'sp-family-drafts-v1';
  var ENDPOINT = /^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/;

  function read(key) {
    try { return JSON.parse(localStorage.getItem(key) || 'null'); } catch (err) { return null; }
  }

  function write(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch (err) { return false; }
  }

  function config() {
    var value = read(CONFIG);
    return value && ENDPOINT.test(value.url) && /^[\w-]{48,100}$/.test(value.key) ? value : null;
  }

  async function request(cfg, payload) {
    var timeout = new AbortController();
    var timer = setTimeout(function () { timeout.abort(); }, 18000);
    try {
      var body = JSON.stringify(Object.assign({ key: cfg.key }, payload));
      var response = await fetch(cfg.url, {
        method: 'POST', credentials: 'omit', redirect: 'follow',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: body, keepalive: document.hidden && new TextEncoder().encode(body).length < 60000,
        signal: timeout.signal
      });
      return await response.json();
    } finally {
      clearTimeout(timer);
    }
  }

  function node(tag, text) {
    var el = document.createElement(tag);
    if (text) el.textContent = text;
    return el;
  }

  function observe(options) {
    var cfg = config();
    if (!cfg) return null;
    var metaPrefix = 'sp-family-revision|' + cfg.url + '|';
    var metaKey = metaPrefix + options.id;
    var draftId = options.id, linkedLegacy = !options.legacyId;
    var meta = read(metaKey) || { rev: 0, pending: false };
    var loaded = false, stopped = false, blocked = false, busy = false, applying = false, timer = null;
    var pending = null, inFlight = null, conflict = null, retryAfter = 1700;
    var status = node('aside');
    status.setAttribute('aria-live', 'polite');
    status.style.cssText = 'position:fixed;bottom:10px;left:10px;z-index:130;padding:5px 9px;background:#1d2430;color:white;border-radius:8px;font:13px system-ui;max-width:calc(100% - 20px)';
    document.body.appendChild(status);

    function label(text) {
      status.textContent = text;
    }

    function setMeta(rev, dirty) {
      meta = { rev: rev, pending: dirty };
      write(metaKey, meta);
    }

    function getSnapshot() {
      return {
        data: JSON.stringify(options.read()),
        progress: options.progress()
      };
    }

    async function adopt(draft) {
      applying = true;
      try { await options.apply(JSON.parse(draft.data)); }
      finally { applying = false; }
      pending = null;
      inFlight = null;
      setMeta(draft.rev, false);
      label('서버 저장됨');
    }

    function showConflict(draft) {
      conflict = draft;
      inFlight = null;
      label('다른 기기에도 변경이 있어요. 이어 쓸 답안을 골라 주세요. ');
      var useServer = node('button', '다른 기기 답안');
      var keepHere = node('button', '이 기기 답안');
      useServer.type = keepHere.type = 'button';
      useServer.onclick = async function () {
        if (!confirm('이 기기에 쓰던 답안을 다른 기기 답안으로 바꿀까요?')) return;
        try { await adopt(conflict); conflict = null; }
        catch (err) { showConflict(conflict); }
      };
      keepHere.onclick = function () {
        if (!confirm('현재 이 기기 답안으로 서버 답안을 바꿀까요?')) return;
        setMeta(conflict.rev, true);
        conflict = null;
        pending = getSnapshot();
        label('서버에 저장 중…');
        queue(0);
      };
      status.append(useServer, keepHere);
    }

    async function tick(force) {
      var active = !options.active || options.active();
      status.hidden = !active;
      if (stopped || blocked || conflict || busy || (document.hidden && force !== true) || (!active && !pending && !inFlight)) return;
      busy = true;
      try {
        if (!linkedLegacy) {
          var listed = await request(cfg, { op: 'list' });
          if (!listed.ok) throw new Error(listed.error);
          var available = listed.items || [];
          var oldIds = available.filter(function (item) { return options.legacyId.test(item.id); });
          if (oldIds.length === 1 && !available.some(function (item) { return item.id === draftId; })) {
            draftId = oldIds[0].id;
            var oldMeta = read(metaPrefix + draftId);
            if (!meta.rev && oldMeta) {
              setMeta(oldMeta.rev, meta.pending || oldMeta.pending);
              if (oldMeta.pending && !pending && (!options.active || options.active())) pending = getSnapshot();
            }
          }
          linkedLegacy = true;
        }
        if (!loaded || (!pending && !inFlight)) {
          var res = await request(cfg, { op: 'get', id: draftId, rev: loaded ? meta.rev : -1 });
          if (!res.ok) throw new Error(res.error);
          if (stopped) return;
          active = !options.active || options.active();
          if (!active && !pending && !inFlight) return;
          var draft = res.draft;
          if (active && options.canApply && !options.canApply()) return;
          if (draft && draft.rev !== meta.rev) {
            var here = pending || getSnapshot();
            if (here.data === draft.data) {
              pending = null;
              setMeta(draft.rev, false);
            } else if (pending || meta.pending || (!loaded && !meta.rev && here.progress.done > 0)) {
              showConflict(draft);
              return;
            } else if (active) {
              await adopt(draft);
            }
          } else if (!loaded && !draft && !pending) {
            var local = getSnapshot();
            if (local.progress.done > 0) pending = local;
          }
          loaded = true;
          if (!pending && !inFlight) label('서버 연결됨');
        }
        if (!pending && !inFlight) return;
        if (!inFlight) {
          inFlight = Object.assign({}, pending, { rev: meta.rev, writeId: crypto.randomUUID() });
          pending = null;
          setMeta(meta.rev, true);
        }
        var put = await request(cfg, Object.assign({ op: 'put', id: draftId }, inFlight));
        if (stopped) return;
        if (!put.ok && put.error === 'conflict' && put.draft) {
          showConflict(put.draft);
          return;
        }
        if (!put.ok) throw new Error(put.error);
        inFlight = null;
        setMeta(put.rev, !!pending);
        retryAfter = 1700;
        label(pending ? '서버에 저장 중…' : '서버 저장됨');
      } catch (err) {
        blocked = err.message === 'access' || err.message === 'input' || err.message === 'request-size';
        label(blocked ? '서버 저장 확인 필요 · 기기 답안 보관 중' : '서버 연결을 다시 시도 중 · 기기 답안 보관 중');
        retryAfter = Math.min(retryAfter * 2, 20000);
      } finally {
        busy = false;
        if ((pending || inFlight) && !blocked && !conflict) queue(retryAfter);
      }
    }

    function queue(delay) {
      if (timer !== null) clearTimeout(timer);
      timer = setTimeout(function () { timer = null; tick(); }, delay);
    }

    function changed() {
      if (applying) return;
      pending = getSnapshot();
      setMeta(meta.rev, true);
      if (conflict || stopped) return;
      if (blocked) return;
      label('서버에 저장 중…');
      queue(850);
    }

    label('서버 연결 확인 중…');
    if (meta.pending) pending = getSnapshot();
    var poll = setInterval(tick, 7500);
    function onVisibility() {
      if (!document.hidden || pending || inFlight) tick(true);
    }
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('online', tick);
    window.addEventListener('focus', tick);
    tick();
    return {
      changed: changed,
      flush: tick,
      stop: function () {
        stopped = true;
        clearTimeout(timer);
        clearInterval(poll);
        document.removeEventListener('visibilitychange', onVisibility);
        window.removeEventListener('online', tick);
        window.removeEventListener('focus', tick);
        status.remove();
      }
    };
  }

  function lessonLink(id) {
    if (id === '1-history-history3-1') return ['역사 · 고조선', 'history3-1.html'];
    var hd = /^1-history-history3-1-(\d{4})(\d\d)(\d\d)$/.exec(id);
    if (hd) return ['역사 · 고조선 (' + (+hd[2]) + '/' + (+hd[3]) + ')', 'history3-1.html?d=' + hd[1] + hd[2] + hd[3]];
    if (id === '1-korean-kor-kice-polar-v2') return ['국어 · 극지방', 'kor-kice.html'];
    if (id === '1-korean-kor-kice-festival-v1') return ['국어 · 지역 축제', 'kor-kice-2.html'];
    if (/^2-korean-kor-(?:k2|[a-z]{4})-gwonri-v1$/.test(id)) return ['국어 · 지문 1', 'kor-k2.html?p=1'];
    if (/^2-korean-kor-(?:k2|[a-z]{4})-picto-v1$/.test(id)) return ['국어 · 지문 2', 'kor-k2.html?p=2'];
    if (id === '1-korean-kor-w1') return ['국어 · 주말 독해', 'kor.html'];
    return null;
  }

  function dashboard(holder, kid) {
    var cfg = config();
    var panel = node('details');
    panel.style.cssText = 'margin:12px auto;max-width:900px;padding:8px 12px;font:14px system-ui';
    var summary = node('summary', cfg ? '기기 간 풀이 진행' : '기기 간 자동저장 연결');
    panel.appendChild(summary);
    var list = node('div');
    panel.appendChild(list);
    var settings = node('details');
    settings.appendChild(node('summary', '연결 설정'));
    var form = node('form');
    var url = node('input'), key = node('input'), connect = node('button', '연결'), message = node('span');
    url.type = 'url'; url.required = true; url.placeholder = 'Apps Script 웹앱 주소'; url.setAttribute('aria-label', url.placeholder);
    key.type = 'password'; key.required = true; key.placeholder = '가족 연결 키'; key.setAttribute('aria-label', key.placeholder);
    form.append(url, key, connect, message);
    settings.appendChild(form);
    panel.appendChild(settings);
    holder.appendChild(panel);
    if (!cfg) settings.open = true;
    else panel.open = true;

    form.onsubmit = async function (event) {
      event.preventDefault();
      var candidate = { url: url.value.trim(), key: key.value.trim() };
      if (!ENDPOINT.test(candidate.url) || !/^[\w-]{48,100}$/.test(candidate.key)) {
        message.textContent = '웹앱 주소와 연결 키를 확인해 주세요.';
        return;
      }
      connect.disabled = true;
      message.textContent = '연결 확인 중…';
      try {
        var result = await request(candidate, { op: 'ping' });
        if (!result.ok || result.version !== 1 || !write(CONFIG, candidate)) throw new Error('connection');
        location.reload();
      } catch (err) {
        message.textContent = '서버에 연결하지 못했어요.';
        connect.disabled = false;
      }
    };

    var checking = false;
    async function refresh() {
      if (!cfg || !panel.open || document.hidden || checking) return;
      checking = true;
      try {
        var result = await request(cfg, { op: 'list' });
        if (!result.ok) throw new Error(result.error);
        var items = result.items.filter(function (item) { return item.id.startsWith(kid + '-') && lessonLink(item.id); });
        list.replaceChildren();
        if (!items.length) list.appendChild(node('p', '저장된 풀이가 아직 없어요.'));
        items.forEach(function (item) {
          var route = lessonLink(item.id);
          var link = node('a', route[0] + ' · ' + item.done + '/' + item.total + '문제' + (item.submitted ? ' · 제출 완료' : ''));
          link.href = route[1];
          list.appendChild(node('p')).appendChild(link);
        });
      } catch (err) {
        list.textContent = '풀이 진행을 불러오지 못했어요. 잠시 후 다시 확인할게요.';
      } finally {
        checking = false;
      }
    }
    panel.addEventListener('toggle', refresh);
    window.addEventListener('focus', refresh);
    refresh();
    setInterval(refresh, 7500);
  }

  window.StudyDrafts = { observe: observe, dashboard: dashboard, ready: function () { return !!config(); } };
})();
