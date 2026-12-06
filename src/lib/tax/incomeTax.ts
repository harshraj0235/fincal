// Single source of truth for Indian individual income-tax computation (resident individuals).
// Every MoneyCal tax tool should import from here instead of hard-coding slabs.
//
// Sources (verify and update these when a Finance Act changes):
//  - FY 2025-26: Finance Act 2025, section 115BAC (new regime) and section 87A (rebate up to ₹12 lakh).
//  - FY 2026-27: Union Budget 2026 left the slabs and rates of both regimes unchanged; the Income-tax Act,
//    2025 applies from 1 April 2026. https://www.incometaxindia.gov.in
// Tests: growth/test/tax-module.test.mjs (run with `npm test --prefix growth`).
// Plain TypeScript (no enums, namespaces or imports) so Node can run the tests with type stripping.

export type Regime = 'new' | 'old';
export type AgeBand = 'below60' | '60to80' | 'above80';
export type TaxYear = 'FY 2025-26' | 'FY 2026-27';

export const DEFAULT_TAX_YEAR: TaxYear = 'FY 2026-27';
export const TAX_YEARS: TaxYear[] = ['FY 2026-27', 'FY 2025-26'];
export const RULES_AS_OF = '2026-02-01';

type Slab = [upTo: number, rate: number];

interface RegimeRules {
  slabs: (age: AgeBand) => Slab[];
  standardDeduction: number;
  rebate: { incomeLimit: number; maxRebate: number };
  surcharge: Slab[]; // [income above which the rate applies, rate] in ascending order
}

const NEW_REGIME: RegimeRules = {
  slabs: () => [
    [400000, 0], [800000, 0.05], [1200000, 0.1], [1600000, 0.15], [2000000, 0.2], [2400000, 0.25], [Infinity, 0.3],
  ],
  standardDeduction: 75000,
  rebate: { incomeLimit: 1200000, maxRebate: 60000 },
  surcharge: [[5000000, 0.1], [10000000, 0.15], [20000000, 0.25]], // capped at 25% in the new regime
};

const OLD_REGIME: RegimeRules = {
  slabs: (age) => {
    const exempt = age === 'above80' ? 500000 : age === '60to80' ? 300000 : 250000;
    return exempt >= 500000
      ? [[500000, 0], [1000000, 0.2], [Infinity, 0.3]]
      : [[exempt, 0], [500000, 0.05], [1000000, 0.2], [Infinity, 0.3]];
  },
  standardDeduction: 50000,
  rebate: { incomeLimit: 500000, maxRebate: 12500 },
  surcharge: [[5000000, 0.1], [10000000, 0.15], [20000000, 0.25], [50000000, 0.37]],
};

// FY 2026-27 rates are identical to FY 2025-26 (Budget 2026 made no change to slabs or rates).
const RULES: Record<TaxYear, Record<Regime, RegimeRules>> = {
  'FY 2025-26': { new: NEW_REGIME, old: OLD_REGIME },
  'FY 2026-27': { new: NEW_REGIME, old: OLD_REGIME },
};

export const CESS_RATE = 0.04;

export function getRules(year: TaxYear, regime: Regime) {
  return RULES[year][regime];
}

export function slabTax(income: number, slabs: Slab[]): number {
  let tax = 0;
  let lower = 0;
  for (const [upper, rate] of slabs) {
    if (income > lower) tax += (Math.min(income, upper) - lower) * rate;
    lower = upper;
  }
  return tax;
}

function surchargeRate(income: number, table: Slab[]): number {
  let rate = 0;
  for (const [above, r] of table) if (income > above) rate = r;
  return rate;
}

/** Tax after rebate, plus surcharge with marginal relief at each surcharge threshold. Excludes cess. */
function taxWithSurcharge(income: number, rules: RegimeRules, age: AgeBand): { base: number; surcharge: number; rebate: number } {
  const slabs = rules.slabs(age);
  const before = slabTax(income, slabs);
  let base = before;
  let rebate = 0;
  if (income <= rules.rebate.incomeLimit) {
    rebate = Math.min(before, rules.rebate.maxRebate);
    base = before - rebate;
  } else if (rules === NEW_REGIME) {
    // Marginal relief on the 87A rebate (new regime): tax cannot exceed income above ₹12 lakh.
    const capped = Math.min(before, income - rules.rebate.incomeLimit);
    rebate = before - capped;
    base = capped;
  }
  const rate = surchargeRate(income, rules.surcharge);
  let surcharge = base * rate;
  if (rate > 0) {
    // Marginal relief: tax + surcharge may not exceed tax + surcharge at the threshold plus the income above it.
    const threshold = [...rules.surcharge].reverse().find(([above]) => income > above)![0];
    const rateAtThreshold = surchargeRate(threshold, rules.surcharge);
    const atThreshold = slabTax(threshold, slabs) * (1 + rateAtThreshold);
    const maxTotal = atThreshold + (income - threshold);
    if (base + surcharge > maxTotal) surcharge = Math.max(0, maxTotal - base);
  }
  return { base, surcharge, rebate };
}

export interface TaxInput {
  year?: TaxYear;
  regime: Regime;
  age?: AgeBand;
  /** Gross salary or pension (the standard deduction applies only to this). */
  salary?: number;
  /** Other income taxed at slab rates (interest, rent after deductions, etc.). */
  otherIncome?: number;
  /** Old-regime deductions/exemptions already capped by the caller (80C, 80D, HRA, home-loan interest…). Ignored in the new regime except employer NPS. */
  deductions?: number;
  /** Employer NPS contribution u/s 80CCD(2), allowed in both regimes (caller applies the % of salary cap). */
  employerNps?: number;
}

export interface TaxResult {
  year: TaxYear;
  regime: Regime;
  grossIncome: number;
  standardDeduction: number;
  deductions: number;
  taxableIncome: number;
  slabTax: number;
  rebate87A: number;
  surcharge: number;
  cess: number;
  totalTax: number;
  effectiveRate: number;
}

export function computeIncomeTax(input: TaxInput): TaxResult {
  const year = input.year ?? DEFAULT_TAX_YEAR;
  const age = input.age ?? 'below60';
  const rules = getRules(year, input.regime);
  const salary = Math.max(0, input.salary ?? 0);
  const other = Math.max(0, input.otherIncome ?? 0);
  const gross = salary + other;
  const standardDeduction = Math.min(rules.standardDeduction, salary);
  const deductions = (input.regime === 'old' ? Math.max(0, input.deductions ?? 0) : 0) + Math.max(0, input.employerNps ?? 0);
  const taxable = Math.max(0, gross - standardDeduction - deductions);
  const { base, surcharge, rebate } = taxWithSurcharge(taxable, rules, age);
  const cess = (base + surcharge) * CESS_RATE;
  const totalTax = Math.round(base + surcharge + cess);
  return {
    year,
    regime: input.regime,
    grossIncome: gross,
    standardDeduction,
    deductions,
    taxableIncome: taxable,
    slabTax: Math.round(slabTax(taxable, rules.slabs(age))),
    rebate87A: Math.round(rebate),
    surcharge: Math.round(surcharge),
    cess: Math.round(cess),
    totalTax,
    effectiveRate: gross > 0 ? totalTax / gross : 0,
  };
}

/** Slab table for display, e.g. [{ from: 0, to: 400000, rate: 0 }, …]. */
export function slabTable(year: TaxYear, regime: Regime, age: AgeBand = 'below60') {
  let from = 0;
  return getRules(year, regime).slabs(age).map(([to, rate]) => {
    const row = { from, to, rate };
    from = to;
    return row;
  });
}

export const formatLakh = (n: number) => (n === Infinity ? 'above' : `₹${(n / 100000).toLocaleString('en-IN')}L`);

const lakhLabel = (n: number) => `${(n / 100000).toLocaleString('en-IN')}L`;

export interface SlabRow { label: string; amount: number; rate: number; tax: number }

/**
 * Tax on an already-computed taxable income (after standard deduction and deductions).
 * Returns a per-slab breakdown for display plus rebate, surcharge (with marginal relief) and cess.
 */
export function taxOnTaxableIncome(taxable: number, regime: Regime, age: AgeBand = 'below60', year: TaxYear = DEFAULT_TAX_YEAR) {
  const rules = getRules(year, regime);
  const income = Math.max(0, taxable);
  const slabs: SlabRow[] = [];
  let lower = 0;
  for (const [upper, rate] of rules.slabs(age)) {
    if (income <= lower) break;
    const amount = Math.min(income, upper) - lower;
    slabs.push({ label: upper === Infinity ? `Above ${lakhLabel(lower)}` : `${lakhLabel(lower)} - ${lakhLabel(upper)}`, amount, rate: Math.round(rate * 100), tax: amount * rate });
    lower = upper;
  }
  const { base, surcharge, rebate } = taxWithSurcharge(income, rules, age);
  const cess = (base + surcharge) * CESS_RATE;
  return { slabs, slabTax: slabTax(income, rules.slabs(age)), rebate, tax: base, surcharge, cess, totalTax: Math.round(base + surcharge + cess) };
}

export const STANDARD_DEDUCTION = { new: NEW_REGIME.standardDeduction, old: OLD_REGIME.standardDeduction } as const;
