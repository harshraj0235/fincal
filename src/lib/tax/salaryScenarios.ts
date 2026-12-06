// "Tax on ₹X lakh salary" scenario pages. Every figure is computed from the tested engine in ./incomeTax.ts.
// No hand-written numbers. Plain TypeScript so `npm test --prefix growth` can import it with Node's type stripping.
// Tests: growth/test/salary-scenarios.test.mjs
import { computeIncomeTax, taxOnTaxableIncome, STANDARD_DEDUCTION, DEFAULT_TAX_YEAR, RULES_AS_OF } from './incomeTax.ts';
import type { TaxResult } from './incomeTax.ts';

/** Gross annual salaries covered, in lakh. Capped at about 20 pages: each must carry its own computed table. */
export const SCENARIO_LAKHS = [5, 6, 7, 8, 9, 10, 11, 12, 12.75, 13, 14, 15, 16, 18, 20, 22, 25, 30, 40, 50];

/** Old-regime deduction levels shown on every page. Labels name the sections so readers can match their own case. */
export const OLD_REGIME_LEVELS = [
  { amount: 0, label: 'No deductions' },
  { amount: 150000, label: '80C only (₹1.5 lakh)' },
  { amount: 175000, label: '80C ₹1.5 lakh + 80D ₹25,000' },
  { amount: 425000, label: '80C + 80D + NPS 80CCD(1B) ₹50,000 + home-loan interest ₹2 lakh' },
];

export const scenarioSlug = (lakh: number) => `tax-on-${String(lakh).replace('.', '-')}-lakh-salary`;
export const lakhFromSlug = (slug: string) => {
  const m = /^tax-on-(\d+)(?:-(\d+))?-lakh-salary$/.exec(slug);
  if (!m) return undefined;
  const lakh = Number(m[2] ? `${m[1]}.${m[2]}` : m[1]);
  return SCENARIO_LAKHS.includes(lakh) ? lakh : undefined;
};
export const lakhText = (lakh: number) => `₹${lakh.toLocaleString('en-IN')} lakh`;

export interface Scenario {
  lakh: number;
  salary: number;
  slug: string;
  year: typeof DEFAULT_TAX_YEAR;
  rulesAsOf: string;
  newRegime: TaxResult;
  newSlabs: ReturnType<typeof taxOnTaxableIncome>['slabs'];
  old: { label: string; amount: number; result: TaxResult }[];
  /** Smallest old-regime deductions (to ₹1,000) at which the old regime costs no more than the new; null if never within salary. */
  breakEvenDeductions: number | null;
  /** Extra tax on the next ₹10,000 of salary in the new regime. */
  nextTenThousand: number;
  monthlyTds: number;
}

const tax = (regime: 'new' | 'old', salary: number, deductions = 0) => computeIncomeTax({ regime, salary, deductions });

export function breakEven(salary: number): number | null {
  const target = tax('new', salary).totalTax;
  for (let d = 0; d <= salary; d += 1000) if (tax('old', salary, d).totalTax <= target) return d;
  return null;
}

export function buildScenario(lakh: number): Scenario {
  const salary = Math.round(lakh * 100000);
  const newRegime = tax('new', salary);
  return {
    lakh,
    salary,
    slug: scenarioSlug(lakh),
    year: DEFAULT_TAX_YEAR,
    rulesAsOf: RULES_AS_OF,
    newRegime,
    newSlabs: taxOnTaxableIncome(newRegime.taxableIncome, 'new').slabs,
    old: OLD_REGIME_LEVELS.map((l) => ({ ...l, result: tax('old', salary, l.amount) })),
    breakEvenDeductions: breakEven(salary),
    nextTenThousand: tax('new', salary + 10000).totalTax - newRegime.totalTax,
    monthlyTds: Math.round(newRegime.totalTax / 12),
  };
}

export const allScenarios = () => SCENARIO_LAKHS.map(buildScenario);
export { STANDARD_DEDUCTION };
