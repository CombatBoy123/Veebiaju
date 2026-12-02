/**
 * Päringuvormi vastuvõtt (Netlify serverifunktsioon).
 * Tavaline POST → serveripoolne valideerimine → JSON n8n webhookile (LEAD_WEBHOOK_URL) → 303 /aitah.
 * Töötab ka ilma JavaScriptita. Spämmikaitse: meepott ja minimaalne täitmisaeg (3 s), CAPTCHA-t ei kasutata.
 */
import type { APIRoute } from 'astro';
import { LEAD_WEBHOOK_URL } from 'astro:env/server';
import { site } from '../../content/site.et';
import { validateLead, type LeadError, type LeadField, type LeadInput } from '../../lib/lead';

export const prerender = false;

const MIN_FILL_MS = 3000;
const { form, serverPages } = site.leadForm;

const labels: Record<LeadField, string> = {
  name: form.fields.name.label,
  email: form.fields.email.label,
  website: form.fields.website.label,
  budget: form.fields.budget.label,
  phone: form.fields.phone.label,
};

const escapeHtml = (value: string): string =>
  value.replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char] ?? char);

/** Lihtne vastusleht JS-ita kasutajale (vead või ebaõnnestunud saatmine). */
const page = (status: number, title: string, body: string): Response =>
  new Response(
    `<!doctype html><html lang="${site.lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>${escapeHtml(title)} | ${escapeHtml(site.company.name)}</title></head><body><main><h1>${escapeHtml(title)}</h1>${body}</main></body></html>`,
    { status, headers: { 'Content-Type': 'text/html; charset=utf-8' } },
  );

const errorPage = (errors: LeadError[]): Response =>
  page(
    400,
    serverPages.errorTitle,
    `<p>${escapeHtml(serverPages.errorLead)}</p><ul>${errors
      .map(({ field, message }) => `<li>${escapeHtml(labels[field])}: ${escapeHtml(message)}</li>`)
      .join('')}</ul><p><a href="${serverPages.back.href}">${escapeHtml(serverPages.back.label)}</a></p>`,
  );

const failPage = (): Response =>
  page(
    502,
    serverPages.failTitle,
    `<p>${escapeHtml(serverPages.failLead)}</p><ul>${site.company.contacts
      .map((contact) => `<li><a href="mailto:${escapeHtml(contact.email)}">${escapeHtml(contact.email)}</a></li>`)
      .join('')}</ul><p><a href="${serverPages.back.href}">${escapeHtml(serverPages.back.label)}</a></p>`,
  );

export const POST: APIRoute = async ({ request, redirect }) => {
  let data: FormData;
  try {
    data = await request.formData();
  } catch {
    return new Response(null, { status: 400 });
  }
  const value = (key: string): string => String(data.get(key) ?? '').trim();

  // Spämmikaitse: täidetud meepott või liiga kiire täitmine → näiline edu, andmeid edasi ei saadeta.
  if (value('firma') !== '') return redirect('/aitah', 303);
  const startedAt = Number(value('ts'));
  if (startedAt > 0 && Date.now() - startedAt < MIN_FILL_MS) return redirect('/aitah', 303);

  const input: LeadInput = {
    name: value('nimi'),
    email: value('email'),
    website: value('veebileht'),
    budget: value('eelarve'),
    phone: value('telefon'),
  };
  const budgetValues = form.fields.budget.options.map((option) => option.value);
  const errors = validateLead(input, form.errors, budgetValues);
  if (errors.length > 0) return errorPage(errors);

  const payload = { ...input, submittedAt: new Date().toISOString(), source: site.url };

  if (!LEAD_WEBHOOK_URL) {
    if (import.meta.env.DEV) {
      console.info('[lead] LEAD_WEBHOOK_URL puudub — päring logiti ainult konsooli:', payload);
      return redirect('/aitah', 303);
    }
    // Tootmises ei näidata näilist edu: külastaja näeb veateadet ja kontaktaadresse, päring ei kao märkamatult.
    console.error('[lead] LEAD_WEBHOOK_URL puudub — päringut ei edastatud.');
    return failPage();
  }

  try {
    const response = await fetch(LEAD_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!response.ok) throw new Error(`Webhook vastas staatusega ${response.status}`);
  } catch (error) {
    console.error('[lead] Päringu edastamine ebaõnnestus:', error);
    return failPage();
  }

  return redirect('/aitah', 303);
};
