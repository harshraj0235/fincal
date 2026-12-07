// /retirement/<slug>/ pages: corpus needed for a given monthly expense today. Every figure comes from ./retirement.ts
// with the stated assumptions below. Tests: growth/test/retirement.test.mjs
import { retirementPlan } from './retirement.ts';

export const EXPENSES = [30000, 50000, 75000, 100000, 150000, 200000];
export const AGES = [25, 30, 35, 40, 45, 50];
export const RETIRE_AGES = [50, 55, 60];
export const INFLATIONS = [5, 6, 7];
export const REF = { retirementAge: 60, lifeExpectancy: 85, inflation: 6, postRetirementReturn: 8, preRetirementReturn: 12, currentAge: 35 } as const;

export const rupees = (n: number) => `₹${Math.round(n).toLocaleString('en-IN')}`;
/** ₹1.23 crore / ₹45.6 lakh, for large corpus figures. */
export const big = (n: number) => (n >= 1e7 ? `₹${(n / 1e7).toFixed(2)} crore` : `₹${(n / 1e5).toFixed(1)} lakh`);
export const expenseText = (e: number) => (e >= 100000 ? `₹${e / 100000} lakh` : rupees(e));

export const expenseSlug = (e: number) => `retirement-corpus-for-${e}-monthly-expenses`;
export const allRetirementPages = () => EXPENSES.map((e) => ({ expense: e, slug: expenseSlug(e) }));
export const parseRetirementSlug = (slug: string) => allRetirementPages().find((p) => p.slug === slug);

const plan = (expense: number, o: Partial<{ currentAge: number; retirementAge: number; inflation: number }> = {}) =>
  retirementPlan({
    currentAge: o.currentAge ?? REF.currentAge,
    retirementAge: o.retirementAge ?? REF.retirementAge,
    lifeExpectancy: REF.lifeExpectancy,
    monthlyExpenses: expense,
    inflation: o.inflation ?? REF.inflation,
    postRetirementReturn: REF.postRetirementReturn,
    preRetirementReturn: REF.preRetirementReturn,
    existingCorpus: 0,
  });

export function buildRetirementScenario(expense: number) {
  return {
    expense,
    ref: plan(expense),
    byAge: AGES.map((a) => ({ age: a, ...plan(expense, { currentAge: a }) })),
    byRetireAge: RETIRE_AGES.map((r) => ({ retirementAge: r, ...plan(expense, { retirementAge: r }) })),
    byInflation: INFLATIONS.map((inf) => ({ inflation: inf, ...plan(expense, { inflation: inf }) })),
  };
}
