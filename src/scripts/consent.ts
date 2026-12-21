/**
 * Küpsisebänner (vanilla-cookieconsent) ja Google Consent Mode v2 nõusoleku muutused.
 * Google'i silt (GTM või GA4) laaditakse kohe <head>-is vaikimisi keelatud nõusolekuga (components/GoogleTag.astro);
 * siin ainult lubatakse või keelatakse analytics_storage. Microsoft Clarity laaditakse alles nõusoleku järel ja
 * ainult siis, kui PUBLIC_CLARITY_ID on olemas.
 */
import 'vanilla-cookieconsent/dist/cookieconsent.css';
import { acceptedCategory, run } from 'vanilla-cookieconsent';
import { PUBLIC_CLARITY_ID } from 'astro:env/client';
import type { ConsentTexts } from '../content/site.et';
import { gtag } from './analytics';

export type { ConsentTexts };

let clarityLoaded = false;

function loadScript(src: string): void {
  const script = document.createElement('script');
  script.async = true;
  script.src = src;
  document.head.append(script);
}

function enableAnalytics(): void {
  gtag('consent', 'update', { analytics_storage: 'granted' });
  if (clarityLoaded) return;
  clarityLoaded = true;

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
  // Google'i silt jääb, kuid salvestab küpsiseid uuesti alles nõusoleku järel. Juba laaditud Clarity jääb selle
  // lehe lõpuni; järgmisel lehelaadimisel seda enam ei laadita.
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
      analytics: {
        // Nõusoleku tagasivõtmisel kustutatakse oma domeeni analüütikaküpsised (vt /privaatsus, jaotis 4).
        // Microsofti domeenide küpsiseid (CLID, MUID jt) leht kustutada ei saa.
        autoClear: { cookies: [{ name: /^_ga/ }, { name: '_clck' }, { name: '_clsk' }] },
      },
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
