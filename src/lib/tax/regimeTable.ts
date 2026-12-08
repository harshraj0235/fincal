// Old vs new regime for every salary from ₹4 lakh to ₹50 lakh: new-regime tax, old-regime tax at common deduction
// levels, and the deductions at which the old regime starts to win. Every figure comes from ./incomeTax.ts.
// Tests: growth/test/regime-table.test.mjs
import { computeIncomeTax } from './incomeTax.ts';
import { breakEven, OLD_REGIME_LEVELS } from './salaryScenarios.ts';

export const TABLE_LAKHS = [
  4, 5, 6, 7, 8, 9, 10, 11, 12, 12.75, 13, 14, 15, 16, 17, 18, 19, 20, 22, 24, 25, 27, 30, 35, 40, 45, 50,
];

export interface RegimeRow {
  lakh: number;
  salary: number;
  newTax: number;
  oldTax: number[]; // one per OLD_REGIME_LEVELS entry
  breakEven: number | null; // old-regime deductions (beyond the standard deduction) needed to match the new regime
}

export function regimeRow(lakh: number): RegimeRow {
  const salary = Math.round(lakh * 100000);
  return {
    lakh,
    salary,
    newTax: computeIncomeTax({ regime: 'new', salary }).totalTax,
    oldTax: OLD_REGIME_LEVELS.map((l) => computeIncomeTax({ regime: 'old', salary, deductions: l.amount }).totalTax),
    breakEven: breakEven(salary),
  };
}

export const regimeTable = () => TABLE_LAKHS.map(regimeRow);
export { OLD_REGIME_LEVELS };
