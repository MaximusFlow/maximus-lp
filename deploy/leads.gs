// Receives the site forms and writes each lead to the "Leads" spreadsheet.
// Runs as a Google Apps Script bound to that spreadsheet (Extensions > Apps Script), deployed as a
// web app: execute as "Me", access "Anyone". Its /exec address goes in LEAD_URL, in assets/site.js.
// The address is public, so nothing that arrives is trusted: fields are picked by name, cut, and stored as text.

const MAX_PER_HOUR = 60;
const NOTIFY = 'marco.hartz@maximusflow.com';

// Tabs are found by id, so they can be renamed. Field order = column order in the tab;
// new columns go to the right of "Observações".
const TABS = {
  orcamento: { id: 369898025, label: 'Sistema sob medida', fields: ['nome', 'telefone', 'empresa', 'tipos', 'dor', 'origem', 'pagina', 'campanha', 'gclid'] },
  visita: { id: 1259702246, label: 'Agendar uma visita', fields: ['nome', 'telefone', 'empresa', 'origem', 'pagina', 'campanha', 'gclid'] },
  site: { id: 0, label: 'Quero meu site', fields: ['nome', 'telefone', 'empresa', 'pessoas', 'pagina', 'campanha', 'gclid'] }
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
  // The lead is already saved: a failed e-mail must not turn it into an error.
  try { notify(tab, text); } catch (err) { console.error(err); }
  return reply('ok');
}

const LABELS = {
  nome: 'Nome', telefone: 'WhatsApp', empresa: 'Empresa', pessoas: 'Pessoas na empresa', tipos: 'O que precisam',
  dor: 'O que o sistema precisa fazer', origem: 'Como conheceu', pagina: 'Página', campanha: 'Campanha'
};

function notify(tab, text) {
  const digits = text('telefone', 40).replace(/\D/g, '');
  const phone = digits.length === 10 || digits.length === 11 ? '55' + digits : digits;
  const lines = tab.fields.filter(name => LABELS[name] && text(name, 1)).map(name => LABELS[name] + ': ' + text(name, 3000));
  MailApp.sendEmail({
    to: NOTIFY,
    name: 'Leads do site',
    subject: ('Lead novo: ' + text('empresa', 80) + ' (' + tab.label + ')').replace(/\s+/g, ' '),
    body: lines.join('\n') + '\n\nChamar no WhatsApp: https://wa.me/' + phone +
      '\nPlanilha: ' + SpreadsheetApp.getActiveSpreadsheet().getUrl() + '#gid=' + tab.id
  });
}

// Run once in the editor: asks for the permission to send e-mail and sends an example. Writes nothing to the spreadsheet.
function testEmail() {
  const lead = { nome: 'Teste', telefone: '54 99999-0000', empresa: 'Empresa Teste', pessoas: '5 a 9', pagina: '/site/' };
  notify(TABS.site, (name, max) => (lead[name] || '').slice(0, max));
}

function reply(status) {
  return ContentService.createTextOutput(JSON.stringify({ status: status })).setMimeType(ContentService.MimeType.JSON);
}
