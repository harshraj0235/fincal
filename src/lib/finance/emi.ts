// Loan EMI, amortisation and prepayment. Standard reducing-balance formula, the same as calculateEMI in
// src/utils/calculatorUtils.ts: EMI = P·r·(1+r)^n / ((1+r)^n − 1), r = annual rate / 12 / 100.
// Tests: growth/test/emi.test.mjs. Plain TypeScript so Node can run the tests with type stripping.

export function emi(principal: number, annualRatePct: number, months: number): number {
  if (months <= 0) return 0;
  const r = annualRatePct / 12 / 100;
  if (r === 0) return principal / months;
  const f = Math.pow(1 + r, months);
  return (principal * r * f) / (f - 1);
}

export interface YearRow { year: number; principalPaid: number; interestPaid: number; balance: number }

/** Year-by-year schedule for a loan repaid with a fixed EMI. Optional one-time prepayment after a given month. */
export function schedule(principal: number, annualRatePct: number, months: number, prepay?: { amount: number; afterMonth: number }) {
  const r = annualRatePct / 12 / 100;
  const pay = emi(principal, annualRatePct, months);
  const years: YearRow[] = [];
  let balance = principal;
  let totalInterest = 0;
  let m = 0;
  let row: YearRow = { year: 1, principalPaid: 0, interestPaid: 0, balance };
  while (balance > 0.005 && m < months * 2) {
    m++;
    const interest = balance * r;
    const towardsPrincipal = Math.min(balance, pay - interest);
    balance -= towardsPrincipal;
    totalInterest += interest;
    row.interestPaid += interest;
    row.principalPaid += towardsPrincipal;
    if (prepay && m === prepay.afterMonth) {
      const extra = Math.min(balance, prepay.amount);
      balance -= extra;
      row.principalPaid += extra;
    }
    if (m % 12 === 0 || balance <= 0.005) {
      row.balance = Math.max(0, balance);
      years.push(row);
      row = { year: row.year + 1, principalPaid: 0, interestPaid: 0, balance };
    }
  }
  return { emi: pay, months: m, totalInterest, years };
}
