/**
 * Veebiaju kodulehe kogu sisu: tekstid, lingid, hinnad, KKK ja ettevõtte andmed.
 * Komponentides kõvakodeeritud teksti ei ole — teksti või hinna muutmiseks muuda ainult seda faili.
 * `TODO(asutaja): …` tähistab puuduvat fakti, mis tuleb enne avaldamist asendada.
 * Faktid tulevad ainult claude-code-prompt.md jaotisest „Äriline sisu“ ja asutajate antud andmetest.
 */

/* ---------- Tüübid ---------- */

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

export interface Contact {
  name: string;
  email: string;
  /** Kuvatav kuju, nt „+372 5661 3384“. */
  phone: string;
  /** tel:-lingi kuju ilma tühikuteta, nt „+37256613384“. */
  phoneHref: string;
}

export interface Company {
  name: string;
  businessName: string;
  registryCode: string;
  address: string;
  contacts: Contact[];
}

/** Ikoonid, mida komponent Icon.astro oskab joonistada. */
export type IconName =
  | 'arrow-right'
  | 'check'
  | 'x'
  | 'plus'
  | 'chevron-down'
  | 'play'
  | 'gauge'
  | 'layout'
  | 'cart'
  | 'mail'
  | 'sparkles'
  | 'chart'
  | 'bolt'
  | 'clock';

/** Kontrollnimekirja rida: lihttekst või rasvase algusega tekst. */
export type CheckItem = string | { strong: string; text: string };

export interface SectionIntro {
  eyebrow: string;
  title: string;
  lead?: string;
}

/** Hinnavahemik eurodes, käibemaksuta. Sama väärtus läheb lehele ja JSON-LD-sse. */
export interface PriceRange {
  min: number;
  max: number;
}

export interface PricePackage {
  /** Püsiv tunnus (JSON-LD ja ankrud). */
  id: string;
  /** Silt kaardi kohal; esiletõstetud kaardil kuvatakse see violetse märgina. */
  label: string;
  featured?: boolean;
  title: string;
  price: PriceRange;
  unit: string;
  note?: string;
  points: string[];
  cta: Cta;
  /** true = oranž peamine CTA, muidu violetne tekstilink. */
  primary?: boolean;
  /** Kuutasu (püsileping) või ühekordne hind — JSON-LD jaoks. */
  billing?: 'once' | 'monthly';
}

export interface ComparisonCell {
  text: string;
  mark?: 'yes' | 'no';
}

export interface ComparisonTableData {
  caption: string;
  regionLabel: string;
  columns: { criterion: string; agency: string; freelancer: string; us: string; usBadge: string };
  rows: { label: string; agency: ComparisonCell; freelancer: ComparisonCell; us: ComparisonCell }[];
}

export interface VslContent {
  /** Loomi embed-aadress (https://www.loom.com/embed/…). */
  embedUrl: string;
  title: string;
  /** Ekraanilugejale nähtamatu eesliide nupu nimes, nt „Esita video:“ (nimi = eesliide + pealkiri). */
  playPrefix: string;
  posterNote: string;
  transcriptLabel: string;
  transcript: string;
}

export interface Founder {
  name: string;
  role: string;
  /** Faili nimi kaustas src/assets/founders/ ilma laiendita. */
  photo: string;
  bio: string;
}

/** Tulemuste sektsioon kuvatakse ainult kinnitatud (verified: true) juhtumitega. */
export interface ResultCase {
  verified: boolean;
  client: string;
  title: string;
  summary: string;
}

export interface FaqItem {
  /** Analüütika sündmuse faq_open parameeter question_id. */
  id: string;
  question: string;
  answer: string;
}

export interface FaqContent {
  intro: SectionIntro;
  contactLead: string;
  items: FaqItem[];
}

export interface HeroContent {
  badge: string;
  titleStart: string;
  titleAccent: string;
  titleEnd: string;
  lead: string;
  primaryCta: Cta;
  secondaryCta: Cta;
  benefitsLabel: string;
  benefits: string[];
  trust: { label: { strong: string; rest: string }; link: Cta };
  vsl: VslContent;
}

export interface ThanksContent {
  title: string;
  lead: string;
  responseTime: string;
  nextLabel: string;
  steps: string[];
  guarantee: Cta;
  home: Cta;
}

/** Vormisektsiooni tekstid, mis lehiti erinevad. Väljad, veateated ja kõne link on ühised (leadForm.form). */
export interface LeadFormVariant {
  intro: SectionIntro;
  points: string[];
  submit: { id: string; label: string };
  /** Peidetud väli „vorm“: n8n eristab sellega päringu allikat. Avalehe vormil puudub. */
  formId?: string;
}

/** B2B-lehe pakett: hinnavahemik või hinna asemel tekst (rätseplahendus), soovi korral kuutasu. */
export interface B2bPackage {
  id: string;
  label: string;
  featured?: boolean;
  title: string;
  price?: PriceRange;
  priceText?: string;
  unit?: string;
  /** Kuutasu rida hinna all; id ja title lähevad JSON-LD-sse. */
  monthly?: { id: string; title: string; price: PriceRange; text: string };
  note?: string;
  text?: string;
  points: CheckItem[];
  cta: Cta;
  /** true = oranž peamine CTA, muidu violetne tekstilink. */
  primary?: boolean;
}

/** Tasuvuskalkulaatori liugur. Arvutus: src/lib/roi.ts. */
export interface CalculatorInput {
  id: 'visitors' | 'conversion' | 'close' | 'deal' | 'lift';
  label: string;
  min: number;
  max: number;
  step: number;
  value: number;
  format: 'number' | 'percent' | 'euro' | 'lift';
  decimals?: number;
  badge?: string;
}

export interface B2bContent {
  page: PageMeta;
  nav: Link[];
  headerCta: Cta;
  hero: HeroContent;
  pillars: { intro: SectionIntro; items: { icon: IconName; title: string; text: string }[] };
  comparison: {
    intro: SectionIntro;
    them: { title: string; items: string[] };
    us: { badge: string; title: string; items: CheckItem[] };
    cta: Cta;
  };
  process: { intro: SectionIntro; steps: { days: string; title: string; text: string }[] };
  calculator: {
    intro: SectionIntro;
    inputs: CalculatorInput[];
    units: { percent: string; currency: string; plus: string; perMonth: string };
    results: {
      label: string;
      badge: string;
      currentLeads: string;
      extraLeads: string;
      currentRevenue: string;
      monthlyGain: string;
      annualGain: string;
    };
    note: string;
    cta: Cta;
  };
  guarantee: {
    intro: SectionIntro;
    performance: { label: string; stat: string; title: string; text: string };
    launch: { label: string; title: string; lead: string; items: string[] };
  };
  pricing: { intro: SectionIntro; packages: B2bPackage[] };
  faq: FaqContent;
  leadForm: LeadFormVariant & {
    formId: string;
    thanksHref: string;
    backHref: string;
    /** Avalehe etalon-auditi vormi väljade nimed serveri vealehel (JS-ita saatmine). */
    fieldLabels: { name: string; email: string; website: string; industry: string; adSpend: string; goal: string };
  };
  thanks: ThanksContent & { page: PageMeta };
}

export interface LeadFormContent {
  action: string;
  fields: {
    name: { label: string };
    email: { label: string };
    website: { label: string; placeholder: string };
    budget: { label: string; placeholder: string; options: { value: string; label: string }[] };
    phone: { label: string; optional: string };
  };
  honeypotLabel: string;
  submit: { id: string; label: string };
  privacyText: string;
  privacyLink: Link;
  privacyAfter: string;
  /** Sama tekst brauseri ja serveri valideerimisel (src/lib/lead.ts). */
  errors: {
    summaryTitle: string;
    required: string;
    email: string;
    website: string;
    budget: string;
    phone: string;
    tooLong: string;
  };
}

export interface PrivacySection {
  id: string;
  title: string;
  /** Vastutava töötleja lõik: nimi, asukoht ja registriandmed tulevad company-objektist. */
  controller?: { lead: string; addressLabel: string };
  paragraphs?: string[];
  items?: CheckItem[];
  bullets?: string[];
  afterText?: string;
  table?: { caption: string; headers: string[]; rows: string[][] };
  linkParagraph?: { before: string; link: Link; after: string };
  todos?: string[];
  /** Kuva asutajate kontaktid (company.contacts). */
  contacts?: boolean;
}

/** Küpsisebänneri tekstid (vanilla-cookieconsent). */
export interface ConsentTexts {
  title: string;
  description: string;
  privacyLink: Link;
  acceptAll: string;
  rejectAll: string;
  settings: string;
  prefsTitle: string;
  save: string;
  close: string;
  necessaryTitle: string;
  necessaryText: string;
  analyticsTitle: string;
  analyticsText: string;
}

export interface SiteContent {
  lang: string;
  /** Saidi absoluutne aadress: canonical, sitemap ja JSON-LD. */
  url: string;
  company: Company;
  ui: { skipLink: string; logoAlt: string; homeLabel: string };
  pages: { home: PageMeta; thanks: PageMeta; privacy: PageMeta; notFound: PageMeta };
  seo: {
    ogLocale: string;
    /** Tee kausta public/ (nt '/og.png'). TODO-väärtusega og:image jäetakse välja. */
    ogImage: string;
  };
  header: { navLabel: string; nav: Link[]; cta: Cta };
  hero: HeroContent;
  problem: { intro: SectionIntro; items: { label: string; icon: IconName; title: string; text: string }[] };
  comparison: { intro: SectionIntro; table: ComparisonTableData };
  system: {
    intro: SectionIntro;
    steps: { days: string; title: string; points: string[] }[];
    cycle: { label: string; title: string; flowLabel: string; flow: string[] };
  };
  dataDriven: {
    intro: SectionIntro;
    note: { label: string; text: string };
    benchmark: { label: string; title: string; text: string };
    behaviour: { label: string; title: string; points: string[] };
  };
  guarantee: {
    intro: SectionIntro;
    stat: { label: string; value: string; caption: string };
    example: { before: string; strong: string; after: string; todo: string };
    termsTitle: string;
    terms: string[];
  };
  fit: {
    intro: SectionIntro;
    yes: { title: string; items: CheckItem[]; signal: { strong: string; text: string } };
    no: { title: string; items: CheckItem[] };
    closing: { text: string; cta: Cta };
  };
  pricing: { intro: SectionIntro; packages: PricePackage[]; retainer: PricePackage };
  founders: { intro: SectionIntro; people: Founder[] };
  results: { intro: SectionIntro; cases: ResultCase[] };
  faq: FaqContent;
  leadForm: {
    intro: SectionIntro;
    points: string[];
    call: { lead: string; cta: Cta };
    form: LeadFormContent;
    /** Lihtsad vastuslehed JS-ita kasutajale (api/lead.ts). */
    serverPages: { errorTitle: string; errorLead: string; back: Link; failTitle: string; failLead: string };
  };
  thanks: ThanksContent;
  notFound: { badge: string; title: string; text: string; cta: Cta; linksLabel: string; links: Link[] };
  privacy: {
    draft: { label: string; note: string };
    title: string;
    updatedLabel: string;
    updated: string;
    tocLabel: string;
    sections: PrivacySection[];
  };
  consent: ConsentTexts;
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
  /** B2B- ja teenusettevõtete maandumisleht /b2b/ (asutajate B2B-prototüübi sisu, kinnitatud 2026-12-03). */
  b2b: B2bContent;
}

/* ---------- Abifunktsioonid ---------- */

/** Kas väärtus on veel asutaja täitmata kohatäide. */
export const isTodo = (value: string): boolean => value.startsWith('TODO(asutaja)');

/** 3000 → „3 000“ (tuhandete eraldaja on mittemurduv tühik). */
const formatNumber = (value: number): string => String(value).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

/** { min: 3000, max: 5000 } → „3 000–5 000 €“ */
export const formatPriceRange = ({ min, max }: PriceRange): string =>
  min === max ? `${formatNumber(min)} €` : `${formatNumber(min)}–${formatNumber(max)} €`;

/* ---------- Hinnad: üks allikas lehele ja JSON-LD-le ---------- */

const prices = {
  audit: { min: 500, max: 800 },
  cro: { min: 3000, max: 5000 },
  custom: { min: 5500, max: 10000 },
  retainer: { min: 300, max: 450 },
  /** B2B-lehe kasvuhalduse kuutasu (asutajate otsus 2026-12-03; avalehe püsileping on eraldi). */
  b2bCare: { min: 190, max: 190 },
} satisfies Record<string, PriceRange>;

/** Täisteenusagentuuride turuhind (võrdluseks, mitte meie hind). */
const agencyPrice: PriceRange = { min: 8000, max: 25000 };

const mainNav: Link[] = [
  { label: 'Kuidas see töötab', href: '/#kuidas' },
  { label: 'Garantii', href: '/#garantii' },
  { label: 'Hinnad', href: '/#hinnad' },
  { label: 'KKK', href: '/#kkk' },
];

const auditCta = (id: string): Cta => ({ id, label: 'Telli etalon-audit', href: '#audit' });

/** Usaldusrida hero all: päris asutajad + link garantii tingimustele (sama avalehel ja B2B-lehel). */
const founderTrust: HeroContent['trust'] = {
  label: { strong: 'Arti Tamm ja Kristen Plaado', rest: ', Veebiaju asutajad' },
  link: { id: 'hero_garantii', label: 'Garantii tingimused', href: '#garantii' },
};

const b2bNav: Link[] = [
  { label: 'Kuidas see töötab', href: '/#kuidas' },
  { label: 'Garantii', href: '/#garantii' },
  { label: 'Hinnad', href: '/#hinnad' },
  { label: 'KKK', href: '/#kkk' },
];

/** B2B-lehe CTA-d viivad sama lehe vormini (tasuta etalon-audit + videoülevaade). */
const b2bAuditCta = (id: string, label = 'Saa tasuta etalon-audit ja videoülevaade'): Cta => ({ id, label, href: '#audit' });

/* ---------- Sisu ---------- */

export const site: SiteContent = {
  lang: 'et',
  // TODO(asutaja): veebiaju.ee pole veel registreeritud — kinnita domeen enne avaldamist.
  url: 'https://veebiaju.ee',

  company: {
    name: 'Veebiaju',
    businessName: 'TODO(asutaja): ärinimi — plaanis „Veebiaju“, ettevõte pole veel registreeritud',
    registryCode: 'TODO(asutaja): registrikood — lisandub pärast ettevõtte registreerimist',
    address: 'Tartu',
    contacts: [
      { name: 'Kristen Plaado', email: 'kristen.plaado@gmail.com', phone: '+372 5661 3384', phoneHref: '+37256613384' },
      { name: 'Arti Tamm', email: 'artitamme45@gmail.com', phone: '+372 5688 4478', phoneHref: '+37256884478' },
    ],
  },

  ui: {
    skipLink: 'Liigu sisu juurde',
    logoAlt: 'Veebiaju',
    homeLabel: 'Veebiaju avaleht',
  },

  pages: {
    home: {
      title: 'veebiaju* — Andmepõhine CRO ja digikogemus B2B- ning teenusettevõtetele',
      description:
        'Tõstame B2B- ja teenusettevõtete veebilehe päringute konversiooni vähemalt 20% 60 päevaga — sama reklaamieelarvega. 14-päevane tarne ja andmepõhine Etalon-metoodika.',
    },
    thanks: {
      title: 'Aitäh — päring on kohale jõudnud | Veebiaju',
      description:
        'Teie etalon-auditi päring jõudis Veebiajuni. Vaatame teie veebilehe üle ja võtame ühendust 20-minutilise kõne kokkuleppimiseks.',
    },
    privacy: {
      title: 'Privaatsuspoliitika | Veebiaju',
      description:
        'Kuidas Veebiaju kogub, kasutab ja kaitseb päringuvormi ja analüütika andmeid ning millised on teie õigused.',
    },
    notFound: {
      title: 'Lehte ei leitud | Veebiaju',
      description:
        'Seda lehte ei leitud. Vaadake avalehelt, kuidas Veebiaju tõstab e-poe või kodulehe konversioonimäära.',
    },
  },

  seo: {
    ogLocale: 'et_EE',
    ogImage: 'TODO(asutaja): jagamispilt public/og.png (1200 × 630 px)',
  },

  header: {
    navLabel: 'Põhimenüü',
    nav: mainNav,
    cta: { id: 'header_audit', label: 'Telli audit', href: '/#audit-form' },
  },

  hero: {
    badge: 'Eesti e-poodidele ja B2B-teenustele',
    titleStart: 'Tõstame teie lehe konversiooni­määra ',
    titleAccent: 'vähemalt 20%',
    titleEnd: ' 60 päevaga',
    lead: 'Tõstame teie e-poe või kodulehe konversioonimäära vähemalt 20% järgmise 60 päevaga — ilma reklaamieelarvet eurotki suurendamata — rakendades 14 tööpäevaga meie Andmepõhist Etalon-Konversioonisüsteemi™. Kui tulemust ei tule, optimeerime teie lehte 0 € püsitasuga seni, kuni eesmärk on täidetud.',
    primaryCta: auditCta('hero_audit'),
    secondaryCta: { id: 'hero_kuidas', label: 'Vaata, kuidas süsteem töötab', href: '#kuidas' },
    benefitsLabel: 'Peamised kasud',
    benefits: ['14 tööpäeva tarne', '0 € lisakulu reklaamile', 'Tulemuse garantii'],
    trust: founderTrust,
    vsl: {
      embedUrl: 'TODO(asutaja): VSL-i Loomi embed-aadress',
      title: 'Kuidas süsteem teie lehel töötab',
      playPrefix: 'Esita video:',
      posterNote: 'TODO(asutaja): VSL-i kaanepilt ja kestus',
      transcriptLabel: 'Loe video transkriptsiooni',
      transcript: 'TODO(asutaja): VSL-i transkriptsioon',
    },
  },

  problem: {
    intro: {
      eyebrow: '01 — Probleem',
      title: 'Te maksate juba liikluse eest. Leht lihtsalt ei müü.',
      lead: 'Google Ads ja Meta toovad külastajad kohale. Kui maandumisleht on aeglane, segane või vormis on takistusi, lekib makstud liiklus enne päringut või ostu välja — ja suurem reklaamieelarve ainult kiirendab leket.',
    },
    items: [
      {
        label: 'Leke 1',
        icon: 'gauge',
        title: 'Aeglane mobiilileht',
        text: 'Kui leht laeb telefonis aeglaselt, näeb osa külastajatest ainult tühja ekraani. Klikk on makstud, pakkumine jääb nägemata.',
      },
      {
        label: 'Leke 2',
        icon: 'layout',
        title: 'Struktureerimata toote- või teenuseleht',
        text: 'Info on olemas, aga vales järjekorras: kasu, hind ja vastused vastuväidetele on peidus või puudu. Ostjal pole põhjust kohe otsustada.',
      },
      {
        label: 'Leke 3',
        icon: 'cart',
        title: 'Hõõrdumine vormis või ostukorvis',
        text: 'Liiga palju välju, ootamatud kulud, segane järgmine samm. Huvi on olemas, aga viimasel meetril ostja kaob.',
      },
    ],
  },

  comparison: {
    intro: {
      eyebrow: '02 — Võrdlus',
      title: 'Miks mitte agentuur või vabakutseline?',
      lead: `Täisteenusagentuuri projekt võtab 2–4 kuud ja maksab ${formatPriceRange(agencyPrice)}. Odaval lahendusel puudub müügipsühholoogia, mõõtmisloogika ja tehniline kvaliteet. Meie eelarve läheb müügiargumentidele, kasutusmugavusele ja mõõtmisele — mitte koodi käsitööle.`,
    },
    table: {
      caption: 'Veebiaju võrreldes täisteenusagentuuri ja vabakutselise või geneerilise lahendusega',
      regionLabel: 'Võrdlustabel, keritav',
      columns: {
        criterion: 'Kriteerium',
        agency: 'Täisteenus­agentuur',
        freelancer: 'Vabakutseline või geneeriline lahendus',
        us: 'Veebiaju',
        usBadge: 'Meie',
      },
      rows: [
        { label: 'Tarneaeg', agency: { text: '2–4 kuud' }, freelancer: { text: 'Sõltub tegijast' }, us: { text: '14 tööpäeva' } },
        {
          label: 'Hind',
          agency: { text: formatPriceRange(agencyPrice) },
          freelancer: { text: 'Odav' },
          us: { text: `${formatPriceRange(prices.cro)} + km` },
        },
        {
          label: 'Müügipsühholoogia ja tekstid',
          agency: { text: 'Jah', mark: 'yes' },
          freelancer: { text: 'Puudub', mark: 'no' },
          us: { text: 'Iga lehe alus', mark: 'yes' },
        },
        {
          label: 'Mõõtmisloogika',
          agency: { text: 'Jah', mark: 'yes' },
          freelancer: { text: 'Puudub', mark: 'no' },
          us: { text: 'GA4 + käitumisanalüütika enne avaldamist', mark: 'yes' },
        },
        {
          label: 'Tehniline kvaliteet',
          agency: { text: 'Jah', mark: 'yes' },
          freelancer: { text: 'Puudub', mark: 'no' },
          us: { text: 'Mobiilikiirus 90+, tehniline SEO', mark: 'yes' },
        },
        {
          label: 'Tulemuse garantii',
          agency: { text: '—' },
          freelancer: { text: '—' },
          us: { text: '+20% või jätkame 0 € püsitasuga', mark: 'yes' },
        },
      ],
    },
  },

  system: {
    intro: {
      eyebrow: '03 — Süsteem',
      title: 'Andmepõhine Etalon-Konversiooni­süsteem™',
      lead: 'Neli etappi 14 tööpäeva jooksul. Seejärel kord kvartalis CRO-tsükkel, mis hoiab lehe kasvamas.',
    },
    steps: [
      {
        days: 'Päevad 1–3',
        title: 'Ärianalüüs ja spetsifikatsioon',
        points: [
          '60-minutiline äriintervjuu: kõrgeima marginaaliga tooted, klientide vastuväited, müügitsükkel',
          'Olemasoleva analüütika audit',
          'CRO-struktuur, tekstid ja SEO-arhitektuur',
        ],
      },
      {
        days: 'Päevad 4–9',
        title: 'Arendus',
        points: ['Mobiil esikohal', 'Modulaarne ülesehitus', 'Sisuhaldus: muudate tekste ja hindu ise'],
      },
      {
        days: 'Päevad 10–12',
        title: 'Tehniline SEO, kvaliteet ja mõõtmine',
        points: [
          'Meta-andmed, Schema.org, 301-suunamised',
          'Mobiilikiirus 90+',
          'GA4 sündmused, käitumisanalüütika, küpsisehaldur',
        ],
      },
      {
        days: 'Päevad 13–14',
        title: 'Avaldamine ja baastase',
        points: ['Vormide ja maksete live-test', 'Koolitus teie meeskonnale', 'Baastaseme fikseerimine garantii mõõtmiseks'],
      },
    ],
    cycle: {
      label: 'Edasi kord kvartalis',
      title: 'CRO-tsükkel',
      flowLabel: 'CRO-tsükli sammud',
      flow: [
        'Andmed + 20–30 sessioonivideot + 15-minutiline kõne teie müügijuhiga',
        '1–2 suure mõjuga muudatust',
        'Üheleheküljeline rahalise mõju raport',
      ],
    },
  },

  dataDriven: {
    intro: {
      eyebrow: '04 — Andmepõhine',
      title: 'Mida „andmepõhine“ meie jaoks päriselt tähendab',
    },
    note: {
      label: 'Aus märkus',
      text: 'Enamikul Eesti VKE-del on 500–3 000 külastajat kuus. Sellise mahuga ei toimi klassikaline statistiline A/B-testimine — ja me ei hakka teesklema, et toimib. Seepärast tähendab andmepõhine meie jaoks kahte asja.',
    },
    benchmark: {
      label: '1 · Etalon',
      title: 'Võrdlus tipptegijatega',
      text: 'Võrdleme teie lehte rahvusvaheliste tipptegijate tõestatud müügistruktuuridega: mis järjekorras info tuleb, kuidas vastuväidetele vastatakse ja kus on järgmine samm.',
    },
    behaviour: {
      label: '2 · Käitumuslik analüütika',
      title: 'Mida külastajad päriselt teevad',
      points: ['Sessioonide salvestused', 'Klikikaardid', 'Vormide katkestamised', 'Müügilehtri andmed'],
    },
  },

  guarantee: {
    intro: {
      eyebrow: '05 — Garantii',
      title: 'Kui tulemust ei tule, töötame edasi 0 € püsitasuga',
    },
    stat: {
      label: 'Eesmärk 60 päevaga',
      value: '+20%',
      caption: 'konversioonimäära kasv võrreldes baastasemega',
    },
    example: {
      before: '+20% on ',
      strong: 'suhteline kasv',
      after: '. Näide: kui konversioonimäär on praegu 1,5%, on eesmärk vähemalt 1,8%.',
      todo: 'TODO(asutaja): kinnita see sõnastus',
    },
    termsTitle: 'Garantii tingimused',
    terms: [
      'Mõõdame konversioonimäära (või kvalifitseeritud päringute / ROAS-i) muutust 60 päeva jooksul võrreldes eelneva 60 päeva baastasemega.',
      'Baastase fikseeritakse avaldamise päeval.',
      'Garantii kehtib, kui liikluse maht ja kvaliteet, hinnastus ning toodete saadavus püsivad võrreldaval tasemel ja annate vajaliku sisendi tähtaegselt.',
      'Kui eesmärk pole 60 päevaga täidetud, jätkame analüüsi ja CRO-arendusi ilma igakuise püsitasuta kuni tulemuseni.',
    ],
  },

  fit: {
    intro: {
      eyebrow: '06 — Sobivus',
      title: 'Kas me sobime teile?',
    },
    yes: {
      title: 'Sobib, kui olete…',
      items: [
        {
          strong: 'E-kaubandus',
          text: 'aastakäibega 300 000 – 3 000 000 €, mis ostab aktiivselt tasulist liiklust.',
        },
        {
          strong: 'Kõrge tehinguväärtusega teenus või B2B',
          text: 'aastakäibega 300 000 €+: erakliinikud ja hambaravi, soojuspumbad, päikeseenergia ja ehitus, kinnisvaraarendajad, eksportivad tootjad.',
        },
      ],
      signal: {
        strong: 'Peamine tunnus:',
        text: 'kulutate juba Google Adsile või Meta reklaamile, aga liiklus maandub madala konversiooniga lehel.',
      },
    },
    no: {
      title: 'Ei sobi, kui…',
      items: ['teil puudub tasuline reklaam ja olemasolev liiklus;', 'otsite ainult kõige odavamat veebilehte ilma mõõtmiseta.'],
    },
    closing: {
      text: 'Tundsite end ära?',
      cta: auditCta('fit_audit'),
    },
  },

  pricing: {
    intro: {
      eyebrow: '07 — Hinnad',
      title: 'Selged hinnad. Alustage auditist.',
      lead: 'Etalon-auditi hind arvestatakse täisprojekti tellimisel maha. Kõik hinnad on käibemaksuta (+ km).',
    },
    packages: [
      {
        id: 'etalon-audit',
        label: 'Esimene samm',
        title: 'Etalon-võrdlusaudit + prototüüp',
        price: prices.audit,
        unit: '+ km',
        note: 'Arvestatakse täisprojekti tellimisel hinnast maha.',
        points: ['Teie lehe võrdlus etaloniga', 'Prototüüp parendatud ülesehitusega'],
        cta: auditCta('pricing_audit'),
        primary: true,
      },
      {
        id: 'cro-veebileht',
        label: 'Põhipakett',
        featured: true,
        title: 'Kasvule suunatud CRO-veebileht',
        price: prices.cro,
        unit: '+ km',
        note: '14 tööpäeva tarne + 60 päeva garantii.',
        points: [
          'Ärianalüüs, CRO-struktuur ja tekstid',
          'Mobiil esikohal, sisuhaldus',
          'Tehniline SEO ja mõõtmine',
          'Baastase ja +20% tulemuse garantii',
        ],
        cta: { id: 'pricing_cro', label: 'Küsi pakkumist', href: '#audit' },
      },
      {
        id: 'e-poe-umberehitus',
        label: 'Suurem projekt',
        title: 'E-poe ümberehitus / erilahendus',
        price: prices.custom,
        unit: '+ km',
        points: ['Shopify', 'Kalkulaatorid', 'CRM-integratsioonid'],
        cta: { id: 'pricing_custom', label: 'Küsi pakkumist', href: '#audit' },
      },
    ],
    retainer: {
      id: 'cro-pusileping',
      label: 'Pärast avaldamist',
      title: 'CRO ja andmehalduse püsileping',
      price: prices.retainer,
      unit: '/ kuu + km',
      billing: 'monthly',
      note: 'Tehniline haldus, monitooring, kord kvartalis analüüs ja CRO-arendused.',
      points: [],
      cta: { id: 'pricing_retainer', label: 'Küsi lisa', href: '#audit' },
    },
  },

  founders: {
    intro: {
      eyebrow: '08 — Kes me oleme',
      title: 'Kes vastutab teie tulemuse eest?',
      lead: 'See leht on ühtlasi meie tõestus: sama kiirus, mõõdetavus ja müügipsühholoogia, mida lubame teile.',
    },
    people: [
      {
        name: 'Arti Tamm',
        role: 'Kaasasutaja',
        photo: 'arti-tamm',
        bio: 'Arti Tamm hakkas ettevõtlusega tegelema juba koolis, kui asutas koos teistega õpilasfirma Metsapärl. Praegu töötab ta Kliendihaldur OÜ projektijuhina ja aitab hoida korras Tartu ja Tartumaa kinnisvara. Ettevõtte blogis jagab ta korteriühistutele ja kinnisvaraomanikele praktilisi nõuandeid.',
      },
      {
        name: 'Kristen Plaado',
        role: 'Kaasasutaja',
        photo: 'kristen-plaado',
        bio: 'Kristeni lugu algas uudishimust. Ta tahtis mõista, kuidas asjad töötavad, ja teha neid ise paremaks. See viis ta tehnoloogia juurde, kus ta ehitab oma projekte ja õpib igaühest midagi uut. Sellest kasvas välja soov luua oma ettevõte, mis aitab teistel ettevõtetel veebis paremini hakkama saada. Kristenile on oluline olla abiks ka väljaspool ekraani, seepärast on ta vabatahtlikuna valmis appi tulema siis, kui abi on kõige rohkem vaja.',
      },
    ],
  },

  results: {
    intro: {
      eyebrow: 'Tulemused',
      title: 'Kas see on kellelegi toiminud?',
    },
    // Lisa siia ainult päris ja kinnitatud juhtumid (verified: true). Väljamõeldud tulemusi ei näidata.
    cases: [],
  },

  faq: {
    intro: {
      eyebrow: '09 — KKK',
      title: 'Korduma kippuvad küsimused',
    },
    contactLead: 'Ei leidnud vastust? Kirjutage meile:',
    items: [
      {
        id: 'garantii',
        question: 'Kuidas garantii toimib?',
        answer:
          'Avaldamise päeval fikseerime baastaseme: teie konversioonimäära (või kvalifitseeritud päringute / ROAS-i) eelneva 60 päeva põhjal. Seejärel mõõdame muutust järgmise 60 päeva jooksul. Eesmärk on vähemalt +20% suhteline kasv — näiteks 1,5% → 1,8%. Garantii kehtib, kui liikluse maht ja kvaliteet, hinnastus ning toodete saadavus püsivad võrreldaval tasemel ja annate vajaliku sisendi tähtaegselt.',
      },
      {
        id: 'eesmark-ei-taitu',
        question: 'Mis saab siis, kui eesmärk ei täitu?',
        answer:
          'Kui eesmärk pole 60 päevaga täidetud, jätkame analüüsi ja CRO-arendusi ilma igakuise püsitasuta seni, kuni tulemus on käes.',
      },
      {
        id: 'platvorm',
        question: 'Kas peame platvormi vahetama?',
        answer:
          "E-poed ehitame Shopifys. Sisu- ja B2B-lehtede jaoks kasutame Next.js-i või Astrot koos headless CMS-iga (Sanity või Payload) või Webflow'd. Kui platvorm vahetub, suuname kõik vanad URL-id 301-ga ümber, et otsingumootorite nähtavus säiliks.",
      },
      {
        id: '14-paeva',
        question: 'Kuidas jõuate valmis 14 tööpäevaga?',
        answer:
          'Standardiseeritud protsess, valmiskomponendid ja kaasaegsed arendustööriistad, sealhulgas tehisintellekt. Inimene vastutab äriloogika ja kvaliteedi eest.',
      },
      {
        id: 'sisend',
        question: 'Mida teilt vaja on?',
        answer:
          '60-minutilist äriintervjuud, ligipääse (analüütika, reklaamikontod, praegune leht) ja vajalikku sisendit tähtaegselt.',
      },
      {
        id: 'sisuhaldus',
        question: 'Kas saame tekste ja hindu ise muuta?',
        answer: 'Jah. Sisuhaldus on osa igast projektist: muudate tekste ja hindu ise, ilma arendajata.',
      },
      {
        id: 'andmed',
        question: 'Kuidas te andmeid kasutate?',
        answer:
          'GDPR-i järgi. Analüütika töötab nõusolekurežiimis (Consent Mode v2); käitumisanalüütikaks kasutame Microsoft Clarityt või EL-i serveritel töötavat PostHogi. Projektide tulemused salvestame anonüümitud ja koondatud kujul (valdkond, muudatus, konversiooni muutus), et oma etaloni parandada. Konkreetse kliendi andmeid ei avaldata.',
      },
      {
        id: 'valjaspool-eestit',
        question: 'Kas töötate väljaspool Eestit?',
        answer: 'Praegu töötame ainult Eesti ettevõtetega.',
      },
      {
        id: 'etalon-audit',
        question: 'Mis on etalon-audit ja kuidas see projekti hinnast maha arvestatakse?',
        answer: `Etalon-audit võrdleb teie praegust lehte rahvusvaheliste tipptegijate tõestatud müügistruktuuridega ja sisaldab prototüüpi parendatud ülesehitusest. Hind on ${formatPriceRange(prices.audit)} + km. Kui tellite seejärel täisprojekti, arvestame auditi hinna projekti hinnast maha.`,
      },
    ],
  },

  leadForm: {
    intro: {
      eyebrow: '10 — Järgmine samm',
      title: 'Telli etalon-audit',
      lead: 'Võrdleme teie lehte etaloniga ja näitame prototüübiga, kuidas see võiks paremini müüa.',
    },
    points: [
      'Teie lehe võrdlus etaloniga',
      'Prototüüp parendatud ülesehitusega',
      `${formatPriceRange(prices.audit)} + km, arvestatakse täisprojekti hinnast maha`,
    ],
    call: {
      lead: 'Eelistate enne rääkida?',
      // Calendly ajabroneering avaneb popup-aknas alles klõpsul (src/scripts/calendly.ts).
      cta: {
        id: 'book_call',
        label: 'Broneeri 20-minutiline kõne',
        href: 'TODO(asutaja): Calendly ajabroneeringu link (nt https://calendly.com/veebiaju/20min)',
      },
    },
    form: {
      action: '/api/lead',
      fields: {
        name: { label: 'Nimi' },
        email: { label: 'Töö e-post' },
        website: { label: 'Ettevõtte veebileht', placeholder: 'nt teiefirma.ee' },
        budget: {
          label: 'Igakuine reklaamieelarve',
          placeholder: 'Valige vahemik',
          options: [
            { value: 'alla-500', label: 'Alla 500 €' },
            { value: '500-2000', label: '500–2 000 €' },
            { value: '2000-5000', label: '2 000–5 000 €' },
            { value: 'ule-5000', label: 'Üle 5 000 €' },
            { value: 'ei-kasuta', label: 'Ei kasuta tasulist reklaami' },
          ],
        },
        phone: { label: 'Telefon', optional: '(valikuline)' },
      },
      honeypotLabel: 'Ära täida seda välja',
      submit: { id: 'form_submit', label: 'Telli etalon-audit' },
      privacyText: 'Kasutame teie andmeid ainult päringule vastamiseks ja pakkumise koostamiseks. Loe lähemalt:',
      privacyLink: { label: 'privaatsuspoliitika', href: '/privaatsus' },
      privacyAfter: '.',
      errors: {
        summaryTitle: 'Palun parandage vormis järgmised väljad:',
        required: 'See väli on kohustuslik.',
        email: 'Sisestage korrektne e-posti aadress, nt nimi@firma.ee.',
        website: 'Sisestage ettevõtte veebilehe aadress, nt firma.ee.',
        budget: 'Valige igakuine reklaamieelarve.',
        phone: 'Telefoninumbris võivad olla ainult numbrid, tühikud ja + märk.',
        tooLong: 'Tekst on liiga pikk.',
      },
    },
    serverPages: {
      errorTitle: 'Vormis on vigu',
      errorLead: 'Palun parandage järgmised väljad ja saatke vorm uuesti:',
      back: { label: 'Tagasi vormi juurde', href: '/#audit-form' },
      failTitle: 'Päringu saatmine ebaõnnestus',
      failLead: 'Vabandame! Palun proovige mõne minuti pärast uuesti või kirjutage meile otse:',
    },
  },

  thanks: {
    title: 'Aitäh! Teie päring jõudis kohale.',
    lead: 'Vaatame teie veebilehe üle ja võtame ühendust, et leppida kokku 20-minutiline kõne.',
    responseTime: 'TODO(asutaja): mis aja jooksul vastate?',
    nextLabel: 'Mis edasi',
    steps: [
      'Vaatame teie veebilehe ja sisestatud andmed läbi.',
      'Võtame ühendust e-posti või telefoni teel, et leppida kokku 20-minutiline kõne.',
      'Kõnes räägime, kas etalon-audit on teile õige järgmine samm.',
    ],
    guarantee: { id: 'thanks_garantii', label: 'Loe, kuidas garantii toimib', href: '/#garantii' },
    home: { id: 'thanks_home', label: 'Tagasi avalehele', href: '/' },
  },

  notFound: {
    badge: 'Viga 404',
    title: 'Seda lehte ei leitud',
    text: 'Leht võib olla kolinud või aadressis on trükiviga. Kõik oluline on avalehel.',
    cta: { id: '404_home', label: 'Mine avalehele', href: '/' },
    linksLabel: 'Kasulikud lingid',
    links: mainNav,
  },

  privacy: {
    draft: {
      label: 'Mustand — vajab juristi ülevaatust',
      note: 'Puuduvad andmed on märgitud kujul TODO(asutaja).',
    },
    title: 'Privaatsuspoliitika',
    updatedLabel: 'Viimati uuendatud:',
    updated: 'TODO(asutaja): kuupäev',
    tocLabel: 'Sisukord',
    sections: [
      {
        id: 'vastutaja',
        title: '1. Kes vastutab teie andmete eest',
        controller: { lead: 'Teie isikuandmete eest vastutab', addressLabel: 'Asukoht:' },
      },
      {
        id: 'andmed',
        title: '2. Milliseid andmeid kogume',
        items: [
          {
            strong: 'Päringuvormi kaudu:',
            text: 'nimi, töö e-post, ettevõtte veebileht, valdkond ning soovi korral igakuise reklaamieelarve vahemik ja vabas vormis sõnum.',
          },
          {
            strong: 'Analüütika kaudu, ainult teie nõusolekul:',
            text: 'seadme ja brauseri üldandmed, liikumine lehel, klikid ja sessioonide salvestused.',
          },
          {
            strong: 'Enne nõusolekut, küpsisevabalt:',
            text: 'Google saab lehe avamise, nõusoleku oleku ja brauseri tehnilised andmed (nt IP-aadress päringu saatmisel), kuid ühtegi küpsist teie seadmesse ei salvestata.',
          },
          {
            strong: 'Serveri logides:',
            text: 'päringu tehnilised andmed (IP-aadress, aeg, brauser, avatud aadress), mida veebimajutus (Cloudflare) talletab turvalisuse ja vigade leidmise jaoks.',
          },
          { strong: 'Spämmikaitseks:', text: 'vormi täitmise aeg ja varjatud kontrollväli. CAPTCHA-t me ei kasuta.' },
          {
            strong: 'Video vaatamisel:',
            text: 'videoülevaade laaditakse Loomist alles siis, kui vajutate esitusnuppu. Seejärel kehtivad Loomi enda tingimused.',
          },
        ],
        afterText: 'Turundusnõusolekut me vormis ei küsi.',
      },
      {
        id: 'eesmark',
        title: '3. Milleks ja mis alusel andmeid kasutame',
        items: [
          {
            strong: 'Päringule vastamine ja pakkumise koostamine',
            text: '— lepingueelsed toimingud teie taotlusel (IKÜM art 6 lg 1 p b).',
          },
          {
            strong: 'Veebilehe kasutuse mõõtmine ja parendamine',
            text: '— teie nõusolek (IKÜM art 6 lg 1 p a). Nõusoleku saate igal ajal tagasi võtta.',
          },
          { strong: 'Spämmi tõrjumine', text: '— õigustatud huvi (IKÜM art 6 lg 1 p f).' },
          { strong: 'Veebilehe turvalisus ja tõrgete leidmine (serveri logid)', text: '— õigustatud huvi (IKÜM art 6 lg 1 p f).' },
        ],
      },
      {
        id: 'kupsised',
        title: '4. Küpsised ja analüütika',
        paragraphs: [
          'Vaikimisi on kõik analüütika- ja reklaamiküpsised välja lülitatud (Google Consent Mode v2). Google Tag Manager laaditakse iga lehega, kuid enne teie nõusolekut ei salvesta Google teie seadmesse küpsiseid ja saab ainult küpsisevabu signaale (nt lehe avamine ja teie nõusoleku olek). Google Analytics 4 küpsised ja Microsoft Clarity lülituvad sisse alles siis, kui olete valinud „Nõustun kõigiga“ või lubanud seadetes analüütika. Valikut saate igal ajal muuta jaluse lingist „Küpsiste seaded“.',
          'Kui võtate analüütikanõusoleku tagasi, kustutame veebiaju.ee küpsised _ga, _ga_*, _clck ja _clsk teie brauserist. Microsofti domeenide küpsiseid (CLID, MUID, MR, SM, ANONCHK) me kustutada ei saa: need saate eemaldada brauseri seadetest.',
          'Google Tag Manager ise küpsiseid ei salvesta. Reklaamiküpsiseid me ei kasuta ja reklaamisignaalid (ad_storage, ad_user_data, ad_personalization) on alati keelatud.',
        ],
        table: {
          caption: 'Kasutatavad küpsised',
          headers: ['Küpsis', 'Teenus ja domeen', 'Eesmärk', 'Kehtivus', 'Millal salvestatakse'],
          rows: [
            ['cc_cookie', 'Nõusolekuhaldur, veebiaju.ee', 'Teie küpsisevaliku meelespidamine', '182 päeva', 'Kui teete valiku (hädavajalik)'],
            ['_ga', 'Google Analytics 4, veebiaju.ee', 'Brauseri eristamine külastuste mõõtmiseks', '2 aastat', 'Ainult nõusolekul'],
            ['_ga_<ID>', 'Google Analytics 4, veebiaju.ee', 'Külastuse (sessiooni) oleku hoidmine', '2 aastat', 'Ainult nõusolekul'],
            ['_clck', 'Microsoft Clarity, veebiaju.ee', 'Clarity kasutaja-ID ja seaded selle lehe jaoks', '1 aasta', 'Ainult nõusolekul'],
            ['_clsk', 'Microsoft Clarity, veebiaju.ee', 'Mitme lehevaatamise sidumine üheks sessiooni salvestuseks', '1 päev', 'Ainult nõusolekul'],
            ['CLID', 'Microsoft Clarity, clarity.ms', 'Esimese Clarity-nägemise tuvastamine', '1 aasta', 'Ainult nõusolekul'],
            ['MUID', 'Microsoft, clarity.ms / bing.com', 'Brauseri tuvastamine Microsofti teenustes', '1 aasta', 'Ainult nõusolekul'],
            ['MR', 'Microsoft, clarity.ms / bing.com', 'MUID-i värskendamise vajadus', '7 päeva', 'Ainult nõusolekul'],
            ['SM', 'Microsoft, clarity.ms', 'MUID-i sünkroonimine Microsofti domeenide vahel', 'Sessioon', 'Ainult nõusolekul'],
            ['ANONCHK', 'Microsoft, clarity.ms', 'Tehniline kontroll (Clarity reklaamiks ei kasuta)', '10 minutit', 'Ainult nõusolekul'],
          ],
        },
        todos: [
          'TODO(asutaja): Microsoft ei avalda Clarity küpsiste kehtivusaegu; tabelis on kolmanda osapoole (CookieScript) andmed — kontrolli brauseris pärast nõusolekut.',
          'TODO(asutaja): kontrolli Cloudflare\'is, et Bot Fight Mode ja Turnstile on välja lülitatud; muidu lisandub küpsis __cf_bm (30 minutit, hädavajalik).',
          'TODO(asutaja): küpsisevabade Google’i signaalide (enne nõusolekut) õiguslik alus — kinnitada juristiga.',
        ],
      },
      {
        id: 'edastamine',
        title: '5. Kellele andmeid edastame',
        paragraphs: [
          'Me ei müü teie andmeid. Meie nimel töötlevad andmeid järgmised volitatud töötlejad. Mõni neist võib andmeid töödelda väljaspool Euroopa Majanduspiirkonda (eelkõige USA-s); sel juhul tugineme Euroopa Komisjoni lepingutüüptingimustele või ELi–USA andmekaitseraamistikule (Data Privacy Framework).',
        ],
        table: {
          caption: 'Volitatud töötlejad',
          headers: ['Töötleja', 'Teenus', 'Andmed', 'Asukoht ja kaitsemeede'],
          rows: [
            ['Cloudflare, Inc.', 'Veebimajutus, vormi vastuvõtt, turvalisus', 'Serveri logid, vormi sisu edastamisel', 'USA ja ülemaailmne võrk; DPF, lepingutüüptingimused'],
            ['Google Ireland Ltd (Google Workspace)', 'Vormi edastus e-kirjaks (Google Apps Script), e-post', 'Vormi andmed, kirjavahetus', 'EL/USA; DPF, lepingutüüptingimused'],
            ['Google Ireland Ltd (Google Tag Manager, Google Analytics 4)', 'Kasutuse mõõtmine', 'Küpsise-ID-d, kasutusandmed, IP-aadress (GA4 ei salvesta seda)', 'EL/USA; DPF, lepingutüüptingimused'],
            ['Microsoft Corporation (Clarity)', 'Klikikaardid ja sessioonide salvestused', 'Küpsise-ID-d, liikumine lehel, seadme andmed', 'USA; DPF, lepingutüüptingimused'],
            ['Loom, Inc. (Atlassian)', 'Videoülevaate esitamine (ainult klõpsul)', 'Vaatamise tehnilised andmed', 'USA; DPF, lepingutüüptingimused'],
          ],
        },
        todos: [
          'TODO(asutaja): juristiga kinnitada töötlejate juriidilised nimed, andmetöötluslepingud (DPA) ja EMP-välise edastuse alused; Google Workspace\'i ja Clarity puhul aktsepteeri andmetöötlustingimused vastavas halduspaneelis.',
        ],
      },
      {
        id: 'sailitamine',
        title: '6. Kui kaua andmeid säilitame',
        items: [
          {
            strong: 'Päringuvormi andmed:',
            text: 'TODO(asutaja): kinnita säilitusaeg (ettepanek: kuni 12 kuud viimasest suhtlusest, kui lepingut ei sõlmita; lepingu korral lepingu kestus ja raamatupidamise seaduse nõuded).',
          },
          { strong: 'Google Analytics 4:', text: 'TODO(asutaja): kinnita GA4 seadetes (Admin → Andmete säilitamine) — 2 või 14 kuud. Koondaruanded säilivad kauem, kuid ei sisalda kasutajatasandi andmeid.' },
          {
            strong: 'Microsoft Clarity:',
            text: 'sessioonide salvestused 30 päeva; klikiandmed, soojuskaardid ning märgistatud salvestused 9 kuud.',
          },
          { strong: 'Serveri logid (Cloudflare):', text: 'TODO(asutaja): kinnita Cloudflare\'i Workers Logs säilitusaeg (tavaliselt 3 päeva tasuta, 7 päeva tasulisel paketil).' },
          { strong: 'Küpsisevalik (cc_cookie):', text: '182 päeva. Seejärel küsime teie valikut uuesti.' },
        ],
      },
      {
        id: 'oigused',
        title: '7. Teie õigused',
        paragraphs: ['Teil on õigus:'],
        bullets: [
          'tutvuda oma andmetega;',
          'nõuda ebaõigete andmete parandamist;',
          'nõuda andmete kustutamist;',
          'piirata andmete töötlemist;',
          'esitada töötlemisele vastuväide;',
          'saada oma andmed masinloetaval kujul;',
          'võtta nõusolek igal ajal tagasi.',
        ],
        linkParagraph: {
          before: 'Kui leiate, et rikume teie õigusi, võite pöörduda Andmekaitse Inspektsiooni poole:',
          link: { label: 'www.aki.ee', href: 'https://www.aki.ee' },
          after: '.',
        },
      },
      {
        id: 'projektid',
        title: '8. Projektide andmed',
        paragraphs: [
          'Kliendiprojektide tulemused salvestame anonüümitud ja koondatud kujul (valdkond, muudatus, konversiooni muutus), et oma etaloni parandada. Konkreetse kliendi andmeid ei avaldata.',
        ],
      },
      {
        id: 'kontakt',
        title: '9. Kontakt',
        paragraphs: ['Andmekaitse küsimuste ja õiguste kasutamise korral võtke ühendust:'],
        contacts: true,
      },
    ],
  },

  consent: {
    title: 'Küpsised ja analüütika',
    description:
      'Analüütikaküpsiseid (Google Analytics 4, Microsoft Clarity) kasutame ainult teie nõusolekul, et mõista, kuidas lehte kasutatakse, ja seda paremaks teha. Ilma nõusolekuta saadab Google Tag Manager ainult küpsisevabu signaale.',
    privacyLink: { label: 'Loe lähemalt privaatsuspoliitikast', href: '/privaatsus' },
    acceptAll: 'Nõustun kõigiga',
    rejectAll: 'Keeldun',
    settings: 'Seaded',
    prefsTitle: 'Küpsiste seaded',
    save: 'Salvesta valik',
    close: 'Sulge',
    necessaryTitle: 'Hädavajalikud',
    necessaryText: 'Vajalikud lehe toimimiseks ja teie küpsisevaliku meelespidamiseks. Neid ei saa välja lülitada.',
    analyticsTitle: 'Analüütika',
    analyticsText:
      'Google Analytics 4 ja Microsoft Clarity aitavad mõista, kuidas lehte kasutatakse (külastused, klikid, sessioonide salvestused). Mõõtmiskoode haldame Google Tag Manageriga: see laaditakse iga lehega, kuid küpsised ja Clarity lülituvad sisse ainult teie nõusolekul.',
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

  // B2B-leht /b2b/: asutajate B2B-prototüübi sisu. Asutajate otsused (2026-12-03): tasuta 48 h videoaudit,
  // 190 € kuutasu ja kahetasandiline garantii erinevad avalehest teadlikult. Kontrollimata väited (pilveteenuse
  // nimi, töökindluse protsent, video kestus, sisemine tööjaotus) on välja jäetud.
  b2b: {
    page: {
      title: 'B2B CRO-veebilehed teenusettevõtetele | Veebiaju',
      description:
        'Tõstame B2B- ja teenusettevõtete veebilehe päringute konversiooni vähemalt 20% 60 päevaga, sama reklaamieelarvega. Tarne 14 tööpäevaga.',
    },
    nav: b2bNav,
    headerCta: { id: 'b2b_header_audit', label: 'Telli audit', href: '/b2b/#audit' },

    hero: {
      badge: 'Etalon-metoodika · B2B- ja teenusepakkujatele',
      titleStart: 'Tõstame teie veebilehe päringute konversiooni vähemalt ',
      titleAccent: '20% järgmise 60 päevaga',
      titleEnd: ' — sama reklaamieelarvega.',
      lead: 'Ehitame B2B- ja teenusettevõtetele 14 tööpäevaga kiire, andmepõhise veebikogemuse, mis muudab külastajad kvalifitseeritud päringuteks. Kui mõõdetud eesmärk jääb täitmata, jätkame optimeerimist 0 € kuutasuga.',
      primaryCta: b2bAuditCta('b2b_hero_audit'),
      secondaryCta: { id: 'b2b_hero_kuidas', label: 'Vaata, kuidas see käib', href: '#kuidas' },
      benefitsLabel: 'Tasuta etalon-audit',
      benefits: ['100% tasuta', 'Valmib 48 tunni jooksul', 'Ilma kohustusteta'],
      trust: founderTrust,
      vsl: {
        embedUrl: 'TODO(asutaja): B2B-ülevaate Loomi embed-aadress',
        title: 'Vaata ülevaadet: kuidas me päringuid kasvatame',
        playPrefix: 'Esita video:',
        posterNote: 'TODO(asutaja): B2B-video kaanepilt ja kestus',
        transcriptLabel: 'Loe video transkriptsiooni',
        transcript: 'TODO(asutaja): B2B-video transkriptsioon',
      },
    },

    pillars: {
      intro: {
        eyebrow: '01 — Etalon-metoodika 4 sammast',
        title: 'Rohkem kui ilus disain — kvaliteetsemad päringud',
      },
      items: [
        {
          icon: 'sparkles',
          title: 'Sujuv ja usaldust loov klienditeekond',
          text: 'Kujundame selge väärtuspakkumise ja takistusteta päringuteekonna nii mobiilis kui arvutis. Otsustaja mõistab sekunditega, miks valida just teid — ja jätab päringu või broneerib kohtumise ilma hõõrdumiseta.',
        },
        {
          icon: 'chart',
          title: 'Rahvusvaheliste teenusetippude tõestatud loogika',
          text: 'Võrdleme teie lehte rahvusvaheliste tipptasemel B2B- ja kõrge tehinguväärtusega teenusepakkujate konversioonistandarditega ning rakendame struktuure, mis maandavad vastuväited juba enne esimest kõnet.',
        },
        {
          icon: 'bolt',
          title: 'Välkkiire laadimine ja töökindel taristu',
          text: 'Iga lisasekund laadimisajas viib ära maksva reklaamikliki. Ehitame lahendused kaasaegsele pilvetaristule (Core Web Vitals 90+), et leht avaneks mobiilis silmapilkselt ja püsiks alati turvaline.',
        },
        {
          icon: 'clock',
          title: 'Valmis 14 tööpäevaga, mitte 4 kuuga',
          text: 'Keskendume B2B- ja teenusettevõtetele, mistõttu meie protsess on täpselt paigas. Tarnime tervikliku, ise hallatava veebilehe nädalatega — nii hakkab investeering kiiresti uusi päringuid tooma.',
        },
      ],
    },

    comparison: {
      intro: {
        eyebrow: '02 — Selge erinevus',
        title: 'Miks B2B CRO-partner, mitte tavaline veebiagentuur?',
      },
      them: {
        title: 'Tavaline veebiagentuur',
        items: [
          '2–4 kuud veniv arendus ja lõputud kooskõlastusringid.',
          'Disain maitse-eelistuste, mitte otsustaja käitumise põhjal.',
          'Analüütika jääb pealiskaudseks — puudub selgus, kus päringud kaovad.',
          'Aeglane tavamajutus ja rasked mallid, mis söövad mobiilikonversiooni.',
          'Vastutus lõpeb lehe üleandmisega — tulemus jääb teie riskiks.',
        ],
      },
      us: {
        badge: 'Meie',
        title: 'Veebiaju (B2B CRO ja digikogemus)',
        items: [
          { strong: '14 tööpäevaga valmis', text: '— kiire, struktureeritud teostus ilma venimiseta.' },
          { strong: 'Etalon-metoodika', text: '— müügiargumendid ja päringuvoog, mis toovad kvaliteetseid kliente.' },
          { strong: 'Täisanalüütika vaikimisi', text: '(GA4 sündmused, klikikaardid, sessioonid ja vormilehtrid).' },
          { strong: 'Tippkiirus mobiilis', text: '(Core Web Vitals 90+ ja turvaline pilvetaristu).' },
          { strong: 'Mõõdetav garantii ja igakuine nähtavus', text: '— seisame oma töö tulemuse taga.' },
        ],
      },
      cta: { id: 'b2b_vordlus_audit', label: 'Telli tasuta audit ja näe oma lehe kitsaskohti', href: '#audit' },
    },

    process: {
      intro: {
        eyebrow: '03 — Selge tegevuskava',
        title: 'Ideest toimiva lahenduseni 14 tööpäevaga',
      },
      steps: [
        {
          days: 'Päevad 1–3',
          title: 'Ärianalüüs ja etalon-võrdlus',
          text: '60-minutiline strateegiasessioon, kõrgeima marginaaliga teenuste ja klientide vastuväidete kaardistamine ning päringulehtri struktuur.',
        },
        {
          days: 'Päevad 4–9',
          title: 'Arhitektuur ja arendus',
          text: 'Ehitame uue, mobiilikeskse veebikogemuse, ühendame mugava sisuhalduse (CMS) ning seadistame päringuvormid ja CRM-liidestused.',
        },
        {
          days: 'Päevad 10–12',
          title: 'Kiirus, SEO ja analüütika',
          text: 'Seadistame kiire pilvetaristu, 301-suunamised, tehnilise SEO, Core Web Vitals 90+ jõudluse, GA4 ja käitumisanalüütika.',
        },
        {
          days: 'Päevad 13–14+',
          title: 'Avaldamine ja jätkuv kasv',
          text: 'Fikseerime baastaseme, koolitame tiimi ning alustame igakuiste terviseraportite ja kvartalipõhiste CRO-parendustega.',
        },
      ],
    },

    calculator: {
      intro: {
        eyebrow: '04 — Reaalajas B2B-arvutus',
        title: 'Kui palju lisakäivet toob parem päringukonversioon?',
      },
      inputs: [
        { id: 'visitors', label: 'Igakuine külastajate arv', min: 500, max: 25000, step: 250, value: 2500, format: 'number' },
        {
          id: 'conversion',
          label: 'Praegune päringute konversioonimäär (%)',
          min: 0.5,
          max: 8,
          step: 0.1,
          value: 2,
          format: 'percent',
          decimals: 1,
        },
        { id: 'close', label: 'Päringute sulgemismäär müügiks (%)', min: 10, max: 80, step: 5, value: 30, format: 'percent' },
        { id: 'deal', label: 'Keskmise kliendi või teenuse väärtus (€)', min: 200, max: 15000, step: 100, value: 1500, format: 'euro' },
        {
          id: 'lift',
          label: 'Oodatav konversiooni kasv (%)',
          min: 20,
          max: 60,
          step: 5,
          value: 25,
          format: 'lift',
          badge: 'Siht alates +20%',
        },
      ],
      units: { percent: '%', currency: '€', plus: '+', perMonth: '/ kuu' },
      results: {
        label: 'Prognoositav mõju',
        badge: '0 € lisakulu reklaamidele',
        currentLeads: 'Päringuid täna',
        extraLeads: 'Lisapäringud',
        currentRevenue: 'Praegune hinnanguline kuukäive veebist',
        monthlyGain: 'Lisakäive kuus',
        annualGain: 'Lisakäive aastas',
      },
      note: 'Hinnang põhineb teie sisestatud arvudel ega ole tulemuse lubadus.',
      cta: b2bAuditCta('b2b_kalkulaator_audit'),
    },

    guarantee: {
      intro: {
        eyebrow: '05 — Aus ja mõõdetav garantii',
        title: 'Seisame oma tulemuste taga — olenemata sellest, kas teil on täna analüütika korras või alustame nullist.',
      },
      performance: {
        label: '1 · Tulemusgarantii (60 päeva)',
        stat: '+20%',
        title: 'Kui konversioon ei tõuse 20%, peatame kuutasu.',
        text: 'Kehtib ettevõtetele, kellel on usaldusväärne GA4 baastase ja vähemalt 1 500 külastajat või 25 päringut kuus. Kui 60 päevaga ei kasva päringute konversioonimäär vähemalt 20% (samaväärse liikluse juures), optimeerime lehte 0 € kuutasuga kuni eesmärgi täitmiseni (kuni 90-päevase lisaperioodi jooksul).',
      },
      launch: {
        label: '2 · Sooritus- ja käivitamisgarantii',
        title: 'Varasem GA4 puudub või liiklus on väiksem?',
        lead: 'Siis garanteerime:',
        items: [
          '14 tööpäevaga tarne (alates sisendite laekumisest);',
          'mobiilse kiiruse Core Web Vitals 90+;',
          'täisanalüütika seadistuse;',
          'esimese 60 päeva andmepõhise optimeerimisringi 0 € lisatasuga, kui leht ei saavuta kokkulepitud mikrokonversioonide sihti.',
        ],
      },
    },

    pricing: {
      intro: {
        eyebrow: '06 — Läbipaistev koostöö',
        title: 'Selge pakett või teie ärile sobiv rätseplahendus',
      },
      packages: [
        {
          id: 'b2b-taislahendus',
          label: 'Põhipakett B2B- ja teenusettevõtetele',
          featured: true,
          title: 'Täislahendus ja kasvuhaldus',
          price: prices.cro,
          unit: 'ühekordne + km',
          monthly: {
            id: 'b2b-kasvuhaldus',
            title: 'Kasvuhaldus: igakuine raport, haldus ja kvartali CRO',
            price: prices.b2bCare,
            text: `+ ${formatPriceRange(prices.b2bCare)} / kuu — igakuine raport, haldus ja kvartali CRO`,
          },
          points: [
            { strong: '14 tööpäevaga valmis', text: 'B2B- või teenuse veebileht + mugav CMS' },
            'Tippkiirus (Core Web Vitals 90+), turvaline pilvetaristu ja tehniline SEO',
            'Täisanalüütika (GA4 päringusündmused, klikikaardid, sessioonid, Consent Mode v2)',
            {
              strong: `${formatPriceRange(prices.b2bCare)} / kuu sisaldab:`,
              text: 'igakuist üheleheküljelist tervise- ja päringuraportit, kuni 1 tunni väikemuudatusi kuus, pidevat monitooringut ja kord kvartalis süva-CRO optimeerimisringi',
            },
            '60 päeva tulemus- või sooritusgarantii',
          ],
          cta: b2bAuditCta('b2b_hinnad_audit', 'Alusta tasuta etalon-auditiga'),
          primary: true,
        },
        {
          id: 'b2b-ratseplahendus',
          label: 'Paindlik koostöö',
          title: 'Isikustatud pakkumine teie ärile',
          priceText: 'Rätseplahendus',
          note: 'Skoop, ajakava ja hinnastus vastavalt teie tegelikule vajadusele.',
          text: 'Oleme paindlikud — iga teenusäri on erinev. Kui te ei vaja täielikku uut veebilehte, vaid näiteks teravat kampaania maandumislehte, erikalkulaatorit, mitmekeelset lahendust või teistsugust koostöömudelit, võtke meiega ühendust ja koostame pakkumise, mis sobib just teie ärile.',
          points: [
            'Kõrge konversiooniga reklaami-maandumislehed (Google Ads / Meta)',
            'Interaktiivsed hinnakalkulaatorid, broneerimissüsteemid ja CRM-liidestused',
            'Paindlik maksegraafik ja skoop vastavalt ettevõtte kasvuetapile',
          ],
          cta: { id: 'b2b_hinnad_pakkumine', label: 'Võta ühendust ja küsi isikustatud pakkumist', href: '#audit' },
        },
      ],
    },

    faq: {
      intro: {
        eyebrow: '07 — Selged vastused',
        title: 'Korduma kippuvad küsimused',
      },
      contactLead: 'Ei leidnud vastust? Kirjutage meile:',
      items: [
        {
          id: 'b2b-14-paeva',
          question: 'Kuidas te suudate kvaliteetse lahenduse tarnida 14 tööpäevaga?',
          answer:
            'Keskendume B2B- ja teenusettevõtetele. Tuginedes Etalon-metoodikale kasutame läbiproovitud CRO-arhitektuuri, et kulutada aeg müügiloogikale ja teostusele, mitte nädalatepikkustele koosolekutele. 14 tööpäeva loendur algab vajalike sisendite ja ligipääsude kättesaamisest.',
        },
        {
          id: 'b2b-kuupakett',
          question: `Mida täpselt sisaldab ${formatPriceRange(prices.b2bCare)} / kuu püsipakett?`,
          answer:
            'Igal kuul saate üheleheküljelise tervise- ja päringuraporti (liiklus, päringute arv, konversioonimäär, mobiilne kiirus ja töökindlus), tehnilise halduse ja turvalisuse ning kuni 1 tunni väiksemaid sisu- või CTA-muudatusi. Kord kvartalis analüüsime 20–30 kasutajasessiooni, räägime teie müügijuhiga päringute kvaliteedist ja viime sisse 1–2 suure mõjuga CRO-parendust.',
        },
        {
          id: 'b2b-sisuhaldus',
          question: 'Kas saame lehel tekste, teenuseid ja hindu hiljem ise muuta?',
          answer:
            'Jah. Seome iga B2B- ja teenuselehe mugava ning kaasaegse sisuhaldusega (CMS), nii et teie meeskond saab tekste, pilte, teenusekirjeldusi, referentse ja kampaaniaid igal ajal ise uuendada.',
        },
        {
          id: 'b2b-garantii',
          question: 'Kuidas garantii töötab, kui meil pole täna korralikku GA4 analüütikat?',
          answer:
            'Kui varasem 60-päevane baastase on GA4-s olemas (vähemalt 1 500 külastajat või 25 päringut kuus), kehtib otsene +20% konversioonigarantii (0 € kuutasu kuni tulemuseni). Kui varasem mõõtmine puudub, kehtib sooritus- ja käivitamisgarantii: garanteerime 14 tööpäeva tarne, Core Web Vitals 90+ kiiruse, täisanalüütika ja esimese 60 päeva andmepõhise optimeerimisringi 0 € lisatasuga.',
        },
        {
          id: 'b2b-audit',
          question: 'Mida sisaldab tasuta etalon-audit ja videoülevaade?',
          answer:
            '48 tunni jooksul saadame teile 2–3 suurimat päringuleket teie praegusel veebilehel koos 90–120-sekundilise personaalse videoülevaatega. Kui näete ideedes väärtust ja soovite edasi liikuda, koostame järgmise sammuna ka uue avalehe visuaalse prototüübi.',
        },
      ],
    },

    leadForm: {
      intro: {
        eyebrow: '08 — Järgmine samm',
        title: 'Telli tasuta etalon-audit või küsi isikustatud pakkumist',
        lead: 'Näitame personaalses videos, kus teie veebileht täna päringuid kaotab ja kuidas sama reklaamieelarvega rohkem kliente saada.',
      },
      points: [
        '100% tasuta, valmib 48 tunni jooksul',
        '2–3 suurimat päringuleket teie praegusel veebilehel',
        '90–120-sekundiline personaalne videoülevaade',
        'Ilma kohustusteta',
      ],
      submit: { id: 'b2b_form_submit', label: 'Saa tasuta etalon-audit ja videoülevaade' },
      formId: 'b2b-etalon-audit',
      thanksHref: '/aitah',
      backHref: '/#audit-form',
      fieldLabels: {
        name: 'Nimi',
        email: 'Töö e-post',
        website: 'Veebilehe URL',
        industry: 'Valdkond',
        adSpend: 'Igakuine reklaamieelarve',
        goal: 'Peamine eesmärk või soov',
      },
    },

    thanks: {
      page: {
        title: 'Aitäh — auditi päring jõudis kohale | Veebiaju',
        description:
          'Teie tasuta etalon-auditi päring jõudis Veebiajuni. Saadame 48 tunni jooksul 2–3 suurimat päringuleket koos personaalse videoülevaatega.',
      },
      title: 'Aitäh! Teie päring jõudis kohale.',
      lead: 'Vaatame teie veebilehe üle ja saadame 48 tunni jooksul teie e-postile etalon-auditi ja personaalse videoülevaate.',
      responseTime: '48 tunni jooksul',
      nextLabel: 'Mis edasi',
      steps: [
        'Vaatame teie veebilehe ja sisestatud andmed läbi.',
        'Saadame 48 tunni jooksul 2–3 suurimat päringuleket koos 90–120-sekundilise videoülevaatega.',
        'Kui näete ideedes väärtust, koostame järgmise sammuna uue avalehe visuaalse prototüübi.',
      ],
      guarantee: { id: 'b2b_thanks_garantii', label: 'Loe, kuidas garantii toimib', href: '/b2b/#garantii' },
      home: { id: 'b2b_thanks_home', label: 'Tagasi avalehele', href: '/' },
    },
  },
};
