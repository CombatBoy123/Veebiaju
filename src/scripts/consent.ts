/**
 * Küpsisebänner (vanilla-cookieconsent) ja Google Consent Mode v2.
 * Vaikimisi on kõik keelatud (Base.astro ja index.astro <head>). Google Tag Manager (või selle puudumisel GA4)
 * ja Microsoft Clarity laaditakse alles nõusoleku järel ja ainult siis, kui vastav ID on keskkonnamuutujas olemas.
 */
import 'vanilla-cookieconsent/dist/cookieconsent.css';
import { acceptedCategory, run } from 'vanilla-cookieconsent';
import { PUBLIC_CLARITY_ID, PUBLIC_GA4_ID, PUBLIC_GTM_ID } from 'astro:env/client';
import type { ConsentTexts } from '../content/site.et';
import { gtag } from './analytics';

export type { ConsentTexts };

let analyticsLoaded = false;

function loadScript(src: string): void {
  const script = document.createElement('script');
  script.async = true;
  script.src = src;
  document.head.append(script);
}

function enableAnalytics(): void {
  gtag('consent', 'update', { analytics_storage: 'granted' });
  if (analyticsLoaded) return;
  analyticsLoaded = true;

  if (PUBLIC_GTM_ID) {
    // Google Tag Manager (Google'i juhendi järgi: gtm.js + gtag('js')). GA4 jm sildid seadistatakse konteineris,
    // seepärast eraldi gtag.js-i ei laadita — lehel on ainult üks Google'i silt.
    gtag('js', new Date());
    loadScript(`https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(PUBLIC_GTM_ID)}`);
  } else if (PUBLIC_GA4_ID) {
    loadScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(PUBLIC_GA4_ID)}`);
    gtag('js', new Date());
    gtag('config', PUBLIC_GA4_ID);
  }

  if (PUBLIC_CLARITY_ID) {
    type Clarity = ((...args: unknown[]) => void) & { q?: unknown[] };
    const w = window as unknown as { clarity?: Clarity };
    const queue: Clarity = (...args) => {
      (queue.q = queue.q ?? []).push(args);
    };
    w.clarity = w.clarity ?? queue;
    loadScript(`https://www.clarity.ms/tag/${encodeURIComponent(PUBLIC_CLARITY_ID)}`);
  }
}

function disableAnalytics(): void {
  // Juba laaditud skriptid jäävad selle lehe lõpuni; järgmisel lehelaadimisel neid enam ei laadita.
  gtag('consent', 'update', { analytics_storage: 'denied' });
}

export function initConsent(texts: ConsentTexts): void {
  const description = `${texts.description} <a href="${texts.privacyLink.href}">${texts.privacyLink.label}</a>.`;

  void run({
    guiOptions: {
      consentModal: { layout: 'bar inline', position: 'bottom', equalWeightButtons: true, flipButtons: false },
      preferencesModal: { layout: 'box', equalWeightButtons: true, flipButtons: false },
    },
    categories: {
      necessary: { enabled: true, readOnly: true },
      analytics: {},
    },
    onConsent: () => {
      if (acceptedCategory('analytics')) enableAnalytics();
    },
    onChange: () => {
      if (acceptedCategory('analytics')) enableAnalytics();
      else disableAnalytics();
    },
    language: {
      default: 'et',
      translations: {
        et: {
          consentModal: {
            title: texts.title,
            description,
            acceptAllBtn: texts.acceptAll,
            acceptNecessaryBtn: texts.rejectAll,
            showPreferencesBtn: texts.settings,
          },
          preferencesModal: {
            title: texts.prefsTitle,
            acceptAllBtn: texts.acceptAll,
            acceptNecessaryBtn: texts.rejectAll,
            savePreferencesBtn: texts.save,
            closeIconLabel: texts.close,
            sections: [
              { title: texts.necessaryTitle, description: texts.necessaryText, linkedCategory: 'necessary' },
              { title: texts.analyticsTitle, description: texts.analyticsText, linkedCategory: 'analytics' },
            ],
          },
        },
      },
    },
  });
}
