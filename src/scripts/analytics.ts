/**
 * Analüütika sündmused (dataLayer). Kõik sündmused on koondatud siia.
 * Google'i silt (GTM) laaditakse kohe (components/GoogleTag.astro): enne nõusolekut lähevad sündmused Google'ile
 * küpsisevabalt (Consent Mode v2), nõusoleku järel tavaliselt. Microsoft Clarity laaditakse alles nõusoleku järel.
 */

type Params = Record<string, string | number | boolean>;

declare global {
  interface Window {
    dataLayer: unknown[];
  }
}

window.dataLayer = window.dataLayer || [];

/** gtag.js loeb dataLayer'ist ainult arguments-objekte, seepärast lükatakse just `arguments`. */
export function gtag(..._args: unknown[]): void {
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments);
}

export function track(event: string, params: Params = {}): void {
  gtag('event', event, params);
}

let bound = false;
let userInteracted = false;

/** Delegeeritud kuularid: cta_click, vsl_play, phone_click, email_click, faq_open. */
export function initAnalyticsEvents(): void {
  if (bound) return;
  bound = true;

  const markInteraction = () => {
    userInteracted = true;
  };
  document.addEventListener('pointerdown', markInteraction, { capture: true });
  document.addEventListener('keydown', markInteraction, { capture: true });

  document.addEventListener('click', (event) => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;

    const cta = target.closest<HTMLElement>('[data-cta-id]');
    if (cta) {
      track('cta_click', {
        cta_id: cta.dataset.ctaId ?? '',
        section: cta.closest<HTMLElement>('[data-section]')?.dataset.section ?? '',
      });
    }

    if (target.closest('[data-vsl-play]')) track('vsl_play');

    const href = target.closest('a[href]')?.getAttribute('href') ?? '';
    if (href.startsWith('tel:')) track('phone_click');
    else if (href.startsWith('mailto:')) track('email_click');
  });

  // toggle ei mullita, seepärast capture. Lehe laadimisel avatud KKK ei loe — ainult kasutaja avatud.
  document.addEventListener(
    'toggle',
    (event) => {
      const details = event.target;
      if (userInteracted && details instanceof HTMLDetailsElement && details.open && details.dataset.questionId) {
        track('faq_open', { question_id: details.dataset.questionId });
      }
    },
    { capture: true },
  );
}
