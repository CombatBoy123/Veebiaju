/**
 * Veebiaju päringuvorm → e-kiri aadressile arti@veebiaju.ee (Google Apps Script veebirakendus).
 *
 * Worker (src/pages/api/lead.ts) saadab valideeritud päringu JSON-ina selle veebirakenduse aadressile
 * (Workeri saladus LEAD_WEBHOOK_URL). Skript saadab kõik vormi väljad e-kirjaga; „Vasta“ läheb otse kliendile.
 * Vastus { ok: true } tähendab, et kiri läks teele; { ok: false } korral näeb külastaja lehel veateadet.
 *
 * Paigaldus (ühe korra, veebiaju.ee Google Workspace'i kontoga):
 *  1. script.google.com → Uus projekt → asenda Code.gs sisu selle failiga → salvesta (nt „Veebiaju päringud“).
 *  2. Juuruta → Uus juurutus → tüüp „Veebirakendus“; Käivita kui: „Mina“; Juurdepääs: „Kõik“ → Juuruta.
 *  3. Luba ligipääs (Gmaili kaudu kirjade saatmine) → kopeeri veebirakenduse URL (lõpeb /exec).
 *  4. Cloudflare → Workers → veebiaju → Settings → Runtime variables and secrets → Add → tüüp Secret,
 *     nimi LEAD_WEBHOOK_URL, väärtus = see URL.
 * Muudatuse järel: Juuruta → Halda juurutusi → muuda olemasolevat → Versioon: uus (URL jääb samaks).
 */

var RECIPIENT = 'arti@veebiaju.ee';
var FORM_ID = 'b2b-etalon-audit';
var TIME_ZONE = 'Europe/Tallinn';

var FIELDS = [
  ['name', 'Nimi'],
  ['email', 'Töö e-post'],
  ['website', 'Ettevõtte veebileht'],
  ['industry', 'Valdkond'],
  ['adSpend', 'Igakuine reklaamieelarve'],
  ['goal', 'Eesmärk / sõnum'],
  ['submittedAt', 'Saadetud'],
  ['source', 'Leht'],
];

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    if (!data || data.form !== FORM_ID || !data.email) return json({ ok: false, error: 'invalid' });

    var rows = FIELDS.map(function (field) {
      return [field[1], displayValue(field[0], data[field[0]])];
    });
    var text = rows
      .map(function (row) {
        return row[0] + ': ' + row[1];
      })
      .join('\n');
    var html =
      '<table cellpadding="6" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">' +
      rows
        .map(function (row) {
          return (
            '<tr><th align="left" valign="top" style="color:#555;padding-right:16px">' +
            escapeHtml(row[0]) +
            '</th><td style="white-space:pre-wrap">' +
            escapeHtml(row[1]) +
            '</td></tr>'
          );
        })
        .join('') +
      '</table>';

    MailApp.sendEmail({
      to: RECIPIENT,
      replyTo: oneLine(data.email),
      name: 'Veebiaju koduleht',
      subject: oneLine('Uus etalon-auditi päring: ' + (data.name || data.email) + ' (' + (data.website || '—') + ')'),
      body: text,
      htmlBody: html,
    });
    return json({ ok: true });
  } catch (error) {
    console.error(error);
    return json({ ok: false, error: 'server' });
  }
}

function displayValue(key, value) {
  var text = value === undefined || value === null ? '' : String(value).trim();
  if (!text) return '—';
  if (key === 'submittedAt') {
    var date = new Date(text);
    if (!isNaN(date.getTime())) return Utilities.formatDate(date, TIME_ZONE, 'dd.MM.yyyy HH:mm');
  }
  return text;
}

function oneLine(value) {
  return String(value).replace(/[\r\n]+/g, ' ').trim();
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function json(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON);
}
