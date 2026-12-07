// /savings-schemes/<slug>/ pages: one computed page per scheme and amount, capped at 20 in all.
// Rates come only from src/data/rates/smallSavings.ts. Tests: growth/test/savings.test.mjs
import { rateOf } from '../../data/rates/smallSavings.ts';
import { mis, nsc, ppfMonthly, ppfStartOfYear, scss, ssy } from './savings.ts';

export const rupees = (n: number) => `₹${Math.round(n).toLocaleString('en-IN')}`;
export const lakhText = (lakh: number) => (lakh < 1 ? `₹${(lakh * 100000).toLocaleString('en-IN')}` : `₹${lakh} lakh`);
/** 0.5 -> '50000', 1.5 -> '1-5-lakh' */
const amountSlug = (lakh: number) => (lakh < 1 ? String(lakh * 100000) : `${String(lakh).replace('.', '-')}-lakh`);

export type SavingsKind = 'ppf' | 'ssy' | 'scss' | 'mis' | 'nsc';

/** Amounts in lakh: yearly deposit for PPF and SSY, one-time deposit for the others. */
export const AMOUNTS: Record<SavingsKind, number[]> = {
  ppf: [0.5, 1, 1.5],
  ssy: [0.5, 1, 1.5],
  scss: [5, 10, 15, 30],
  mis: [9, 15],
  nsc: [1, 5, 10],
};

export const slugFor = (kind: SavingsKind, lakh: number) =>
  ({
    ppf: `ppf-on-${amountSlug(lakh)}-per-year`,
    ssy: `sukanya-samriddhi-on-${amountSlug(lakh)}-per-year`,
    scss: `scss-interest-on-${amountSlug(lakh)}`,
    mis: `post-office-mis-on-${amountSlug(lakh)}`,
    nsc: `nsc-on-${amountSlug(lakh)}`,
  })[kind];

export type SavingsPage = { kind: SavingsKind; lakh: number; slug: string };

export const allSavingsPages = (): SavingsPage[] =>
  (Object.keys(AMOUNTS) as SavingsKind[]).flatMap((kind) => AMOUNTS[kind].map((lakh) => ({ kind, lakh, slug: slugFor(kind, lakh) })));

export const parseSavingsSlug = (slug: string) => allSavingsPages().find((p) => p.slug === slug);

/** Rates around the current one, to show how much the quarterly rate matters. */
const around = (r: number) => [r - 0.5, r, r + 0.5].map((x) => Math.round(x * 10) / 10);

export function buildPpf(lakh: number) {
  const yearly = lakh * 100000;
  const rate = rateOf('ppf');
  const rows = ppfStartOfYear(yearly, rate, 15);
  return {
    yearly,
    rate,
    rows,
    invested: yearly * 15,
    maturity: rows[14].balance,
    monthlyMaturity: ppfMonthly(yearly, rate, 15),
    extensions: [20, 25].map((y) => ({ years: y, value: ppfStartOfYear(yearly, rate, y)[y - 1].balance, invested: yearly * y })),
    byRate: around(rate).map((r) => ({ rate: r, value: ppfStartOfYear(yearly, r, 15)[14].balance })),
  };
}

export function buildSsy(lakh: number) {
  const yearly = lakh * 100000;
  const rate = rateOf('ssy');
  const rows = ssy(yearly, rate);
  return {
    yearly,
    rate,
    rows,
    invested: yearly * 15,
    at15: rows[14].balance,
    maturity: rows[20].balance,
    byRate: around(rate).map((r) => ({ rate: r, value: ssy(yearly, r)[20].balance })),
  };
}

export function buildScss(lakh: number) {
  const deposit = lakh * 100000;
  const rate = rateOf('scss');
  return { deposit, rate, ...scss(deposit, rate) };
}

export function buildMis(lakh: number) {
  const deposit = lakh * 100000;
  const rate = rateOf('mis');
  return { deposit, rate, ...mis(deposit, rate) };
}

export function buildNsc(lakh: number) {
  const deposit = lakh * 100000;
  const rate = rateOf('nsc');
  const rows = nsc(deposit, rate);
  return { deposit, rate, rows, maturity: rows[4].balance, interest: rows[4].balance - deposit };
}

/** Income tax on interest at each slab rate, with 4% cess (no surcharge; interest only). */
export const SLABS = [0, 5, 20, 30];
export const afterTax = (interest: number, slabPct: number) => interest - interest * (slabPct / 100) * 1.04;
