// "EMI on ₹X loan" pages. Every figure comes from ./emi.ts. Rates are illustrative grid points, not lender quotes.
// Tests: growth/test/emi.test.mjs
import { emi, schedule } from './emi.ts';

export type LoanKind = 'home' | 'personal' | 'car';

export const LOAN_KINDS: Record<LoanKind, {
  name: string;
  lakhs: number[];
  rates: number[];
  tenureYears: number[];
  ref: { rate: number; years: number };
  calculator: { href: string; name: string };
}> = {
  home: {
    name: 'home loan',
    lakhs: [10, 15, 20, 25, 30, 40, 50, 60, 75, 100],
    rates: [7.5, 8, 8.5, 9, 9.5, 10],
    tenureYears: [10, 15, 20, 25, 30],
    ref: { rate: 8.5, years: 20 },
    calculator: { href: '/calculators/home-loan-calculator/', name: 'home loan calculator' },
  },
  personal: {
    name: 'personal loan',
    lakhs: [1, 2, 3, 5, 10],
    rates: [10.5, 12, 14, 16, 18],
    tenureYears: [1, 2, 3, 4, 5],
    ref: { rate: 12, years: 3 },
    calculator: { href: '/calculators/personal-loan-calculator/', name: 'personal loan calculator' },
  },
  car: {
    name: 'car loan',
    lakhs: [5, 8, 10, 15],
    rates: [8.5, 9, 9.5, 10, 11],
    tenureYears: [3, 5, 7],
    ref: { rate: 9, years: 5 },
    calculator: { href: '/calculators/car-loan-calculator/', name: 'car loan calculator' },
  },
};

export const amountText = (lakh: number) => (lakh >= 100 ? `₹${(lakh / 100).toLocaleString('en-IN')} crore` : `₹${lakh.toLocaleString('en-IN')} lakh`);
const amountSlug = (lakh: number) => (lakh >= 100 ? `${lakh / 100}-crore` : `${lakh}-lakh`);
export const loanSlug = (kind: LoanKind, lakh: number) => `emi-on-${amountSlug(lakh)}-${kind}-loan`;

export const allLoanPages = () =>
  (Object.keys(LOAN_KINDS) as LoanKind[]).flatMap((kind) => LOAN_KINDS[kind].lakhs.map((lakh) => ({ kind, lakh, slug: loanSlug(kind, lakh) })));

export function parseLoanSlug(slug: string): { kind: LoanKind; lakh: number } | undefined {
  return allLoanPages().find((p) => p.slug === slug);
}

export function buildLoanScenario(kind: LoanKind, lakh: number) {
  const k = LOAN_KINDS[kind];
  const principal = lakh * 100000;
  const refMonths = k.ref.years * 12;
  const ref = schedule(principal, k.ref.rate, refMonths);
  const grid = k.rates.map((rate) => ({ rate, cells: k.tenureYears.map((y) => ({ years: y, emi: emi(principal, rate, y * 12) })) }));
  const lower = schedule(principal, k.ref.rate - 0.5, refMonths);
  // Home loans: one prepayment of 10% of the loan after 12 months, EMI unchanged, tenure shortens.
  const prepay = kind === 'home' ? schedule(principal, k.ref.rate, refMonths, { amount: principal * 0.1, afterMonth: 12 }) : null;
  return {
    kind,
    lakh,
    principal,
    name: k.name,
    ref: { ...k.ref, emi: ref.emi, totalInterest: ref.totalInterest, totalPaid: ref.emi * refMonths, rows: ref.years },
    grid,
    tenureYears: k.tenureYears,
    halfPercentSaving: ref.totalInterest - lower.totalInterest,
    prepay: prepay && {
      amount: principal * 0.1,
      monthsSaved: refMonths - prepay.months,
      interestSaved: ref.totalInterest - prepay.totalInterest,
    },
    calculator: k.calculator,
  };
}
