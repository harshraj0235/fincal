// Golden vectors for the FY 2025-26 new regime. Hand-computed; see docs/growth/formula-review-queue.md.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newRegimeTax } from '../reference/incomeTaxNewRegime.mjs';

const cases = [
  // gross salary, expected total tax incl. 4% cess
  [700000, 0],
  [1275000, 0],        // taxable 12,00,000 → slab tax 60,000 fully rebated u/s 87A
  [1300000, 26000],    // taxable 12,25,000 → marginal relief caps tax at 25,000 (+1,000 cess)
  [1600000, 113100],   // taxable 15,25,000 → 1,08,750 + 4,350 cess
  [2500000, 319800],   // taxable 24,25,000 → 3,07,500 + 12,300 cess
];

for (const [gross, expected] of cases) {
  test(`new regime FY 2025-26: gross ₹${gross.toLocaleString('en-IN')} → ₹${expected.toLocaleString('en-IN')}`, () => {
    assert.equal(newRegimeTax({ grossSalary: gross }).total, expected);
  });
}

test('marginal relief ends where slab tax equals the excess over ₹12 lakh', () => {
  const r = newRegimeTax({ grossSalary: 1345588 }); // taxable 12,70,588
  assert.ok(Math.abs(r.taxAfterRebate - 70588) <= 1);
});

test('refuses surcharge range instead of guessing', () => {
  assert.throws(() => newRegimeTax({ grossSalary: 6000000 }));
});
