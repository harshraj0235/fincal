// "₹X SIP per month" and "₹X lump sum" pages. Every figure comes from ./sip.ts; returns are stated assumptions.
// Tests: growth/test/sip.test.mjs
import { sipValue, stepUpSipValue, lumpsumValue, realValue, monthsToTarget } from './sip.ts';

export const SIP_AMOUNTS = [500, 1000, 2000, 3000, 5000, 10000, 15000, 20000, 25000, 50000];
export const LUMPSUM_LAKHS = [1, 2, 5, 10, 25];
export const SIP_YEARS = [5, 10, 15, 20, 25, 30];
export const LUMPSUM_YEARS = [3, 5, 10, 15, 20, 25];
export const RETURNS = [8, 10, 12, 14];
export const REF = { returnPct: 12, years: 20, inflationPct: 6, stepUpPct: 10 } as const;

export const rupees = (n: number) => `₹${Math.round(n).toLocaleString('en-IN')}`;
export const lakhAmount = (lakh: number) => `₹${lakh} lakh`;

export const sipSlug = (amount: number) => `sip-of-${amount}-per-month`;
export const lumpsumSlug = (lakh: number) => `lumpsum-of-${lakh}-lakh`;

export type MfPage = { type: 'sip'; amount: number; slug: string } | { type: 'lumpsum'; lakh: number; slug: string };

export const allMfPages = (): MfPage[] => [
  ...SIP_AMOUNTS.map((amount) => ({ type: 'sip' as const, amount, slug: sipSlug(amount) })),
  ...LUMPSUM_LAKHS.map((lakh) => ({ type: 'lumpsum' as const, lakh, slug: lumpsumSlug(lakh) })),
];

export const parseMfSlug = (slug: string) => allMfPages().find((p) => p.slug === slug);

export function buildSipScenario(amount: number) {
  const months = REF.years * 12;
  const value = sipValue(amount, REF.returnPct, months);
  const invested = amount * months;
  const stepUp = stepUpSipValue(amount, REF.returnPct, REF.years, REF.stepUpPct);
  return {
    amount,
    invested,
    value,
    gain: value - invested,
    real: realValue(value, REF.inflationPct, REF.years),
    stepUp,
    grid: RETURNS.map((r) => ({ returnPct: r, cells: SIP_YEARS.map((y) => ({ years: y, value: sipValue(amount, r, y * 12), invested: amount * y * 12 })) })),
    milestones: [5, 10, 15, 20, 25, 30].map((y) => ({ years: y, invested: amount * y * 12, value: sipValue(amount, REF.returnPct, y * 12) })),
    monthsToCrore: monthsToTarget(amount, REF.returnPct, 1e7),
  };
}

export function buildLumpsumScenario(lakh: number) {
  const principal = lakh * 100000;
  const value = lumpsumValue(principal, REF.returnPct, REF.years);
  return {
    lakh,
    principal,
    value,
    real: realValue(value, REF.inflationPct, REF.years),
    grid: RETURNS.map((r) => ({ returnPct: r, cells: LUMPSUM_YEARS.map((y) => ({ years: y, value: lumpsumValue(principal, r, y) })) })),
    /** Years for the money to double at each return. */
    doubling: RETURNS.map((r) => ({ returnPct: r, years: Math.log(2) / Math.log(1 + r / 100) })),
    /** Monthly SIP over the same period that reaches the same value. */
    equivalentSip: value / sipValue(1, REF.returnPct, REF.years * 12),
  };
}
