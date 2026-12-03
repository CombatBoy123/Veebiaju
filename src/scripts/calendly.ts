/**
 * Calendly ajabroneering. Popup-aken ja Calendly skript laaditakse alles kasutaja klõpsul —
 * enne seda ühtegi päringut Calendlysse ei tehta. Ilma JavaScriptita avaneb sama link uues aknas.
 */
const WIDGET_CSS = 'https://assets.calendly.com/assets/external/widget.css';
const WIDGET_JS = 'https://assets.calendly.com/assets/external/widget.js';

declare global {
  interface Window {
    Calendly?: { initPopupWidget: (options: { url: string }) => void };
  }
}

let loader: Promise<void> | undefined;

function loadWidget(): Promise<void> {
  loader ??= new Promise<void>((resolve, reject) => {
    const style = document.createElement('link');
    style.rel = 'stylesheet';
    style.href = WIDGET_CSS;
    document.head.append(style);

    const script = document.createElement('script');
    script.src = WIDGET_JS;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Calendly vidin ei laadinud'));
    document.head.append(script);
  });
  return loader;
}

let bound = false;

/** Seob kõik lingid atribuudiga data-calendly Calendly popup-aknaga. */
export function initCalendlyLinks(): void {
  if (bound) return;
  bound = true;

  document.addEventListener('click', (event) => {
    const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[data-calendly]') : null;
    if (!link) return;
    event.preventDefault();
    const url = link.href;
    loadWidget()
      .then(() => {
        if (window.Calendly) window.Calendly.initPopupWidget({ url });
        else window.location.assign(url);
      })
      .catch(() => window.location.assign(url));
  });
}
