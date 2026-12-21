/* Deploy this as its own web app. Run setupStudyDrafts once from the editor. */
function setupStudyDrafts() {
  const properties = PropertiesService.getScriptProperties();
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    if (!properties.getProperty('DRAFT_FOLDER')) {
      const folder = Drive.Files.create({
        name: '공부관리 자동저장',
        mimeType: 'application/vnd.google-apps.folder'
      });
      properties.setProperty('DRAFT_FOLDER', folder.id);
    }
    if (!properties.getProperty('DRAFT_KEY')) {
      properties.setProperty('DRAFT_KEY', Utilities.getUuid() + Utilities.getUuid());
    }
  } finally {
    lock.releaseLock();
  }
}

function doPost(event) {
  const response = draftRequest_(event);
  return ContentService.createTextOutput(JSON.stringify(response))
    .setMimeType(ContentService.MimeType.JSON);
}

function draftRequest_(event) {
  try {
    const body = event && event.postData && event.postData.contents;
    if (!body || body.length > 8000000) return { ok: false, error: 'request-size' };
    const request = JSON.parse(body);
    const properties = PropertiesService.getScriptProperties();
    const key = properties.getProperty('DRAFT_KEY');
    if (!key || request.key !== key) return { ok: false, error: 'access' };
    if (request.op === 'ping') return { ok: true, version: 1 };
    if (request.op === 'list') {
      const items = Object.entries(properties.getProperties())
        .filter(([name]) => name.startsWith('DRAFT_INFO_'))
        .map(([, value]) => JSON.parse(value))
        .filter(item => item.total > 0 && item.done > 0)
        .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)).slice(0, 30);
      return { ok: true, items };
    }
    const id = request.id;
    if (typeof id !== 'string' || !/^[12]-(history|korean|math)-[a-zA-Z0-9_가-힣.-]{1,70}$/.test(id)) {
      return { ok: false, error: 'lesson' };
    }
    const folderId = properties.getProperty('DRAFT_FOLDER');
    const filename = id + '.json';
    function findDraft() {
      const matching = Drive.Files.list({
        q: "'" + folderId + "' in parents and name = '" + filename + "' and trashed = false",
        fields: 'files(id)',
        pageSize: 1
      });
      return matching.files && matching.files[0];
    }
    function readDraft(file) {
      if (!file) return null;
      const url = 'https://www.googleapis.com/drive/v3/files/' + encodeURIComponent(file.id) + '?alt=media';
      const response = UrlFetchApp.fetch(url, { headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken() } });
      return JSON.parse(response.getContentText());
    }
    if (request.op === 'get') {
      const file = findDraft();
      const draft = readDraft(file);
      return draft && draft.rev === request.rev ? { ok: true, unchanged: true } : { ok: true, draft };
    }
    if (request.op !== 'put' || typeof request.data !== 'string' || request.data.length > 7600000 ||
        typeof request.rev !== 'number' || !Number.isSafeInteger(request.rev) || !request.progress ||
        !/^[a-f0-9-]{36}$/.test(request.writeId)) return { ok: false, error: 'input' };
    const value = JSON.parse(request.data);
    if (!value || Array.isArray(value) || typeof value !== 'object') return { ok: false, error: 'input' };
    const total = Math.max(0, Math.min(500, Math.floor(Number(request.progress.total) || 0)));
    const done = Math.max(0, Math.min(total, Math.floor(Number(request.progress.done) || 0)));
    const progress = { id, total, done, submitted: request.progress.submitted === true };
    const lock = LockService.getScriptLock();
    if (!lock.tryLock(10000)) return { ok: false, error: 'busy' };
    try {
      const file = findDraft();
      const prior = readDraft(file);
      if (prior && prior.writeId === request.writeId) {
        properties.setProperty('DRAFT_INFO_' + id, JSON.stringify(prior.progress));
        return { ok: true, rev: prior.rev };
      }
      const rev = prior ? prior.rev : 0;
      if (request.rev !== rev) return { ok: false, error: 'conflict', draft: prior };
      progress.updatedAt = new Date().toISOString();
      const draft = { rev: rev + 1, writeId: request.writeId, data: request.data, progress };
      const encoded = JSON.stringify(draft);
      if (Utilities.newBlob(encoded).getBytes().length > 9000000) return { ok: false, error: 'request-size' };
      const content = Utilities.newBlob(encoded, 'application/json', filename);
      if (file) Drive.Files.update({}, file.id, content, { fields: 'id' });
      else Drive.Files.create({ name: filename, parents: [folderId] }, content, { fields: 'id' });
      properties.setProperty('DRAFT_INFO_' + id, JSON.stringify(progress));
      return { ok: true, rev: draft.rev };
    } finally {
      lock.releaseLock();
    }
  } catch (err) {
    return { ok: false, error: 'server' };
  }
}
