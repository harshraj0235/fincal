import test from 'node:test';
import assert from 'node:assert/strict';
import { projectSwp } from '../../src/lib/finance/swp.ts';

test('SWP final balance matches the closed-form annuity formula', () => {
  const P = 5000000, W = 30000, r = 0.08 / 12, n = 120;
  const expected = P * (1 + r) ** n - W * (((1 + r) ** n - 1) / r);
  const res = projectSwp({ corpus: P, monthlyWithdrawal: W, annualReturnPct: 8, years: 10 });
  assert.ok(Math.abs(res.finalBalance - expected) <= 1, `${res.finalBalance} vs ${expected}`);
  assert.equal(res.totalWithdrawn, W * n);
  assert.equal(res.depletedAfterMonths, null);
  assert.equal(res.yearly.length, 10);
});

test('SWP at 0% return runs out exactly when withdrawals exhaust the corpus', () => {
  const res = projectSwp({ corpus: 1200000, monthlyWithdrawal: 20000, annualReturnPct: 0, years: 10 });
  assert.equal(res.depletedAfterMonths, 60);
  assert.equal(res.totalWithdrawn, 1200000);
  assert.equal(res.finalBalance, 0);
});

test('SWP step-up raises withdrawals once a year', () => {
  const res = projectSwp({ corpus: 10000000, monthlyWithdrawal: 10000, annualReturnPct: 0, years: 2, annualStepUpPct: 10 });
  assert.equal(res.yearly[0].withdrawn, 120000);
  assert.equal(res.yearly[1].withdrawn, 132000);
});
