/* Deploy this as its own web app. Run setupStudyDrafts once from the editor. */
function setupStudyDrafts() {
  const properties = PropertiesService.getScriptProperties();
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    if (!properties.getProperty('DRAFT_FOLDER')) {
      const folder = DriveApp.createFolder('공부관리 자동저장');
      properties.setProperty('DRAFT_FOLDER', folder.getId());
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
    if (typeof id !== 'string' || !/^[12]-(history|korean)-[a-zA-Z0-9_가-힣.-]{1,70}$/.test(id)) {
      return { ok: false, error: 'lesson' };
    }
    const folder = DriveApp.getFolderById(properties.getProperty('DRAFT_FOLDER'));
    const filename = id + '.json';
    function findDraft() {
      const matches = folder.getFilesByName(filename);
      return matches.hasNext() ? matches.next() : null;
    }
    function readDraft(file) {
      if (!file) return null;
      return JSON.parse(file.getBlob().getDataAsString('UTF-8'));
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
      if (file) file.setContent(encoded);
      else folder.createFile(filename, encoded, MimeType.PLAIN_TEXT);
      properties.setProperty('DRAFT_INFO_' + id, JSON.stringify(progress));
      return { ok: true, rev: draft.rev };
    } finally {
      lock.releaseLock();
    }
  } catch (err) {
    return { ok: false, error: 'server' };
  }
}
