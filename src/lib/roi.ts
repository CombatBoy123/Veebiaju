/**
 * B2B-lehe tasuvuskalkulaator: arvutus ja vormindus. Sama kood töötab serveris (algväärtused HTML-is,
 * ka ilma JS-ita) ja brauseris (liugurite muutmisel). Tekstid ja ühikud tulevad site.et.ts-ist parameetrina.
 */

export interface RoiValues {
  visitors: number;
  /** Päringute konversioonimäär, %. */
  conversion: number;
  /** Päringute sulgemismäär müügiks, %. */
  close: number;
  /** Keskmise kliendi väärtus, €. */
  deal: number;
  /** Oodatav konversiooni kasv, %. */
  lift: number;
}

export interface RoiResult {
  currentLeads: number;
  extraLeads: number;
  currentRevenue: number;
  monthlyGain: number;
  annualGain: number;
}

export interface RoiUnits {
  percent: string;
  currency: string;
  plus: string;
  perMonth: string;
}

export type RoiFormat = 'number' | 'percent' | 'euro' | 'lift';

export function computeRoi({ visitors, conversion, close, deal, lift }: RoiValues): RoiResult {
  const currentLeads = visitors * (conversion / 100);
  const extraLeads = currentLeads * (lift / 100);
  const currentRevenue = currentLeads * (close / 100) * deal;
  const monthlyGain = currentRevenue * (lift / 100);
  return { currentLeads, extraLeads, currentRevenue, monthlyGain, annualGain: monthlyGain * 12 };
}

const NBSP = ' ';

/** 22500 → „22 500“, 2 (1 kohta) → „2,0“ — tuhandete eraldaja mittemurduv tühik, kümnendkoma. */
export function formatNumber(value: number, decimals = 0): string {
  const [whole = '0', fraction] = value.toFixed(decimals).split('.');
  const grouped = whole.replace(/\B(?=(\d{3})+(?!\d))/g, NBSP);
  return fraction ? `${grouped},${fraction}` : grouped;
}

/** Liuguri väärtuse kuvamine: arv, protsent, eurod või kasv („+25%“). */
export function formatInput(value: number, format: RoiFormat, units: RoiUnits, decimals = 0): string {
  const number = formatNumber(value, decimals);
  switch (format) {
    case 'percent':
      return `${number}${units.percent}`;
    case 'euro':
      return `${number}${NBSP}${units.currency}`;
    case 'lift':
      return `${units.plus}${number}${units.percent}`;
    default:
      return number;
  }
}

/** Tulemuste kuvamine kalkulaatori paneelis. */
export function formatResults(result: RoiResult, units: RoiUnits): Record<keyof RoiResult, string> {
  const euro = (value: number) => `${formatNumber(value)}${NBSP}${units.currency}`;
  return {
    currentLeads: `${formatNumber(result.currentLeads)} ${units.perMonth}`,
    extraLeads: `${units.plus}${formatNumber(result.extraLeads)} ${units.perMonth}`,
    currentRevenue: euro(result.currentRevenue),
    monthlyGain: `${units.plus}${euro(result.monthlyGain)}`,
    annualGain: `${units.plus}${euro(result.annualGain)}`,
  };
}
