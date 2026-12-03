/**
 * Päringuvormi vastuvõtt (jookseb Cloudflare Workeris): avalehe etalon-auditi vorm.
 * POST → serveripoolne valideerimine → JSON webhookile (LEAD_WEBHOOK_URL), võtmega form: "b2b-etalon-audit".
 * Webhook on Google Apps Script (integrations/lead-to-email.gs), mis saadab kõik väljad e-kirjaga aadressile
 * arti@veebiaju.ee; vastus { ok: false } loetakse ebaõnnestunuks (Apps Script vastab vea korral ikka 200-ga).
 * Brauseri fetch (Accept: application/json) saab JSON-vastuse { ok, message }, et leht näitaks kinnitust kohe;
 * ilma JavaScriptita saadetud vorm suunatakse 303 lehele /aitah või saab lihtsa vealehe.
 * Spämmikaitse: meepott „firma“ ja minimaalne täitmisaeg 3 s (väli „kestus“), CAPTCHA-t ei kasutata.
 */
import type { APIRoute } from 'astro';
import { LEAD_WEBHOOK_URL } from 'astro:env/server';
import { site } from '../../content/site.et';
import { validateAuditRequest, type AuditError, type AuditRequest } from '../../lib/lead';

export const prerender = false;

const MIN_FILL_MS = 3000;
// Apps Scripti külmkäivitus ja kirja saatmine võivad võtta mitu sekundit.
const WEBHOOK_TIMEOUT_MS = 15000;
const { form, serverPages } = site.leadForm;
const auditForm = site.b2b.leadForm;

const escapeHtml = (value: string): string =>
  value.replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char] ?? char);

const contactEmails = site.company.contacts.map((contact) => contact.email);

/** Lihtne vastusleht JS-ita kasutajale (vead või ebaõnnestunud saatmine). */
const page = (status: number, title: string, body: string): Response =>
  new Response(
    `<!doctype html><html lang="${site.lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>${escapeHtml(title)} | ${escapeHtml(site.company.name)}</title></head><body><main><h1>${escapeHtml(title)}</h1>${body}<p><a href="${auditForm.backHref}">${escapeHtml(serverPages.back.label)}</a></p></main></body></html>`,
    { status, headers: { 'Content-Type': 'text/html; charset=utf-8' } },
  );

const json = (status: number, body: Record<string, unknown>): Response =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json; charset=utf-8' } });

export const POST: APIRoute = async ({ request, redirect }) => {
  const wantsJson = (request.headers.get('accept') ?? '').includes('application/json');
  const success = (): Response => (wantsJson ? json(200, { ok: true }) : redirect(auditForm.thanksHref, 303));
  const invalid = (errors: AuditError[]): Response =>
    wantsJson
      ? json(400, { ok: false, message: errors.map(({ field, message }) => `${auditForm.fieldLabels[field]}: ${message}`).join(' '), errors })
      : page(
          400,
          serverPages.errorTitle,
          `<p>${escapeHtml(serverPages.errorLead)}</p><ul>${errors
            .map(({ field, message }) => `<li>${escapeHtml(auditForm.fieldLabels[field])}: ${escapeHtml(message)}</li>`)
            .join('')}</ul>`,
        );
  const failed = (): Response =>
    wantsJson
      ? json(502, { ok: false, message: `${serverPages.failLead} ${contactEmails.join(', ')}` })
      : page(
          502,
          serverPages.failTitle,
          `<p>${escapeHtml(serverPages.failLead)}</p><ul>${contactEmails
            .map((email) => `<li><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></li>`)
            .join('')}</ul>`,
        );

  let data: FormData;
  try {
    data = await request.formData();
  } catch {
    return wantsJson ? json(400, { ok: false, message: serverPages.errorTitle }) : new Response(null, { status: 400 });
  }
  const value = (key: string): string => String(data.get(key) ?? '').trim();

  // Spämmikaitse: täidetud meepott või liiga kiire täitmine → näiline edu, andmeid edasi ei saadeta.
  // „kestus“ = vormil veedetud aeg millisekundites, mõõdetud brauseri enda kellaga (performance.now()); serveri
  // kellaga ei võrrelda, sest külastaja seadme kellaaeg võib olla vale. Puuduv väli (JS-ita vorm või vanem
  // vahemälus leht) ei blokeeri; olemasolev, kuid mitte-numbriline või liiga väike väärtus blokeerib.
  if (value('firma') !== '') return success();
  const fillTime = value('kestus');
  if (fillTime !== '' && !(Number(fillTime) >= MIN_FILL_MS)) return success();

  const input: AuditRequest = {
    name: value('nimi'),
    email: value('email'),
    website: value('veebileht'),
    industry: value('valdkond'),
    adSpend: value('reklaamieelarve'),
    goal: value('eesmark'),
  };
  const errors = validateAuditRequest(input, form.errors);
  if (errors.length > 0) return invalid(errors);

  const payload = { form: auditForm.formId, ...input, submittedAt: new Date().toISOString(), source: site.url };

  if (!LEAD_WEBHOOK_URL) {
    if (import.meta.env.DEV) {
      console.info('[lead] LEAD_WEBHOOK_URL puudub — päring logiti ainult konsooli:', payload);
      return success();
    }
    // Tootmises ei näidata näilist edu: külastaja näeb veateadet ja kontaktaadresse, päring ei kao märkamatult.
    console.error('[lead] LEAD_WEBHOOK_URL puudub — päringut ei edastatud.');
    return failed();
  }

  try {
    const response = await fetch(LEAD_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(WEBHOOK_TIMEOUT_MS),
    });
    if (!response.ok) throw new Error(`Webhook vastas staatusega ${response.status}`);
    // Apps Script annab saatmise tulemuse JSON-is; muu vastus (nt n8n tekst) loetakse eduks staatuse järgi.
    const reply: unknown = await response.json().catch(() => null);
    if (reply && typeof reply === 'object' && (reply as { ok?: unknown }).ok === false) {
      throw new Error(`Webhook teatas veast: ${JSON.stringify(reply)}`);
    }
  } catch (error) {
    console.error('[lead] Päringu edastamine ebaõnnestus:', error);
    return failed();
  }

  return success();
};
