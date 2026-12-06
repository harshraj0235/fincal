// Golden vectors for src/lib/tax/incomeTax.ts (hand-computed; see docs/growth/formula-review-queue.md).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { computeIncomeTax } from '../../src/lib/tax/incomeTax.ts';

const cases = [
  // [label, input, expected total incl. cess]
  ['new 7L', { regime: 'new', salary: 700000 }, 0],
  ['new 12.75L (full 87A rebate)', { regime: 'new', salary: 1275000 }, 0],
  ['new 13L (87A marginal relief)', { regime: 'new', salary: 1300000 }, 26000],
  ['new 16L', { regime: 'new', salary: 1600000 }, 113100],
  ['new 25L', { regime: 'new', salary: 2500000 }, 319800],
  ['new 51L (surcharge marginal relief)', { regime: 'new', salary: 5100000 }, 1149200],
  ['new FY 2025-26 same as FY 2026-27', { regime: 'new', salary: 1600000, year: 'FY 2025-26' }, 113100],
  ['old 5.5L (87A rebate)', { regime: 'old', salary: 550000 }, 0],
  ['old 10L with 1.5L deductions', { regime: 'old', salary: 1000000, deductions: 150000 }, 75400],
  ['old senior 8.5L', { regime: 'old', salary: 850000, age: '60to80' }, 72800],
  ['old super-senior 8.5L', { regime: 'old', salary: 850000, age: 'above80' }, 62400],
  ['new other income only 13L (no std deduction; relief cap 1L not binding)', { regime: 'new', otherIncome: 1300000 }, 78000],
];

for (const [label, input, expected] of cases) {
  test(label, () => assert.equal(computeIncomeTax(input).totalTax, expected));
}

test('new regime surcharge capped at 25%', () => {
  const r = computeIncomeTax({ regime: 'new', salary: 60000000 });
  const base = r.slabTax - r.rebate87A;
  assert.ok(Math.abs(r.surcharge / base - 0.25) < 0.001);
});

test('old regime 37% surcharge above ₹5 crore', () => {
  const r = computeIncomeTax({ regime: 'old', salary: 60000000 });
  assert.ok(Math.abs(r.surcharge / r.slabTax - 0.37) < 0.001);
});

test('new regime ignores old-regime deductions but allows employer NPS', () => {
  assert.equal(computeIncomeTax({ regime: 'new', salary: 1600000, deductions: 500000 }).totalTax, 113100);
  assert.ok(computeIncomeTax({ regime: 'new', salary: 1600000, employerNps: 100000 }).totalTax < 113100);
});
