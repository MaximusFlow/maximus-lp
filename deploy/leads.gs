// Receives the site forms and writes each lead to the "Leads" spreadsheet.
// Runs as a Google Apps Script bound to that spreadsheet (Extensions > Apps Script), deployed as a
// web app: execute as "Me", access "Anyone". Its /exec address goes in LEAD_URL, in assets/site.js.
// The address is public, so nothing that arrives is trusted: fields are picked by name, cut, and stored as text.

const MAX_PER_HOUR = 60;

// Tabs are found by id, so they can be renamed. Field order = column order in the tab;
// new columns go to the right of "Observações".
const TABS = {
  orcamento: { id: 369898025, fields: ['nome', 'telefone', 'empresa', 'tipos', 'dor', 'origem', 'pagina', 'campanha', 'gclid'] },
  visita: { id: 1259702246, fields: ['nome', 'telefone', 'empresa', 'origem', 'pagina', 'campanha', 'gclid'] },
  site: { id: 0, fields: ['nome', 'telefone', 'empresa', 'pessoas', 'pagina', 'campanha', 'gclid'] }
};

function doPost(e) {
  let lead;
  try { lead = JSON.parse(e.postData.contents); } catch (err) { return reply('invalid'); }
  if (!lead || !Object.prototype.hasOwnProperty.call(TABS, lead.form)) return reply('invalid');
  const tab = TABS[lead.form];
  const text = (name, max) => (typeof lead[name] === 'string' ? lead[name].trim().slice(0, max) : '');
  if (!text('nome', 1) || !text('empresa', 1) || text('telefone', 40).replace(/\D/g, '').length < 8) return reply('invalid');

  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const cache = CacheService.getScriptCache();
    const key = 'leads-' + Math.floor(Date.now() / 3600000);
    const count = Number(cache.get(key) || 0);
    if (count >= MAX_PER_HOUR) return reply('busy');
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets().find(s => s.getSheetId() === tab.id);
    if (!sheet) throw new Error('Tab not found: ' + lead.form);
    // The leading apostrophe keeps the value as text: no formula runs and no phone becomes a number.
    const cells = tab.fields.map(name => {
      const value = text(name, name === 'dor' ? 3000 : 300);
      return value ? "'" + value : '';
    });
    sheet.appendRow([new Date()].concat(cells, 'Novo'));
    SpreadsheetApp.flush();
    cache.put(key, String(count + 1), 3600);
  } finally {
    lock.releaseLock();
  }
  return reply('ok');
}

function reply(status) {
  return ContentService.createTextOutput(JSON.stringify({ status: status })).setMimeType(ContentService.MimeType.JSON);
}
