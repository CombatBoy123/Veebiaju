/**
 * Veebiaju kodulehe kogu sisu: tekstid, lingid, hinnad, KKK ja ettevõtte andmed.
 * Komponentides kõvakodeeritud teksti ei ole — teksti või hinna muutmiseks muuda ainult seda faili.
 * `TODO(asutaja): …` tähistab puuduvat fakti, mis tuleb enne avaldamist asendada.
 * Faktid tulevad ainult claude-code-prompt.md jaotisest „Äriline sisu“ ja asutajate antud andmetest.
 */

export interface Link {
  label: string;
  href: string;
}

/** CTA kannab analüütika jaoks atribuuti data-cta-id. */
export interface Cta extends Link {
  id: string;
}

export interface PageMeta {
  /** Kuni 60 märki. */
  title: string;
  /** Kuni 155 märki. */
  description: string;
}

export interface Company {
  name: string;
  businessName: string;
  registryCode: string;
  address: string;
  email: string;
  phone: string;
}

export interface SiteContent {
  lang: string;
  /** Saidi absoluutne aadress: canonical, sitemap ja JSON-LD. */
  url: string;
  company: Company;
  ui: {
    skipLink: string;
    logoAlt: string;
    homeLabel: string;
  };
  pages: {
    home: PageMeta;
  };
  header: {
    navLabel: string;
    nav: Link[];
    cta: Cta;
  };
  hero: {
    badge: string;
    titleStart: string;
    titleAccent: string;
    titleEnd: string;
    lead: string;
    primaryCta: Cta;
    secondaryCta: Cta;
    benefits: string[];
  };
  footer: {
    tagline: string;
    navHeading: string;
    nav: Link[];
    dataHeading: string;
    privacy: Link;
    cookieSettings: string;
    contactHeading: string;
    copyright: (year: number) => string;
    vatNote: string;
  };
}

/** Kas väärtus on veel asutaja täitmata kohatäide. */
export const isTodo = (value: string): boolean => value.startsWith('TODO(asutaja)');

const mainNav: Link[] = [
  { label: 'Kuidas see töötab', href: '/#kuidas' },
  { label: 'Garantii', href: '/#garantii' },
  { label: 'Hinnad', href: '/#hinnad' },
  { label: 'KKK', href: '/#kkk' },
];

export const site: SiteContent = {
  lang: 'et',
  // TODO(asutaja): päris domeen kujul https://… — .invalid on reserveeritud kohatäide, mis ei kuulu kellelegi.
  url: 'https://veebiaju.invalid',

  company: {
    name: 'Veebiaju',
    businessName: 'TODO(asutaja): ärinimi',
    registryCode: 'TODO(asutaja): registrikood',
    address: 'TODO(asutaja): aadress',
    email: 'TODO(asutaja): e-post',
    phone: 'TODO(asutaja): telefon',
  },

  ui: {
    skipLink: 'Liigu sisu juurde',
    logoAlt: 'Veebiaju',
    homeLabel: 'Veebiaju avaleht',
  },

  pages: {
    home: {
      title: 'Veebiaju — CRO-kodulehed e-poodidele ja B2B-le',
      description:
        'Tõstame teie e-poe või kodulehe konversioonimäära vähemalt 20% 60 päevaga, ilma reklaamieelarvet suurendamata. Tarne 14 tööpäevaga, tulemuse garantii.',
    },
  },

  header: {
    navLabel: 'Põhimenüü',
    nav: mainNav,
    cta: { id: 'header_audit', label: 'Telli audit', href: '/#audit' },
  },

  hero: {
    badge: 'Eesti e-poodidele ja B2B-teenustele',
    titleStart: 'Tõstame teie lehe konversiooni­määra ',
    titleAccent: 'vähemalt 20%',
    titleEnd: ' 60 päevaga',
    lead: 'Tõstame teie e-poe või kodulehe konversioonimäära vähemalt 20% järgmise 60 päevaga — ilma reklaamieelarvet eurotki suurendamata — rakendades 14 tööpäevaga meie Andmepõhist Etalon-Konversioonisüsteemi™. Kui tulemust ei tule, optimeerime teie lehte 0 € püsitasuga seni, kuni eesmärk on täidetud.',
    primaryCta: { id: 'hero_audit', label: 'Telli etalon-audit', href: '#audit' },
    secondaryCta: { id: 'hero_kuidas', label: 'Vaata, kuidas süsteem töötab', href: '#kuidas' },
    benefits: ['14 tööpäeva tarne', '0 € lisakulu reklaamile', 'Tulemuse garantii'],
  },

  footer: {
    tagline: 'Konversioonile optimeeritud kodulehed Eesti e-poodidele ja B2B-teenustele.',
    navHeading: 'Leht',
    nav: mainNav,
    dataHeading: 'Andmed',
    privacy: { label: 'Privaatsuspoliitika', href: '/privaatsus' },
    cookieSettings: 'Küpsiste seaded',
    contactHeading: 'Kontakt',
    copyright: (year) => `© ${year} Veebiaju`,
    vatNote: 'Kõik hinnad on käibemaksuta (+ km).',
  },
};
