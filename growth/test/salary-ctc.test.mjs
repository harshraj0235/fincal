// CTC math (shared by the CTC calculator and /salary/ pages) and the scenario page list.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { computeCtc } from '../../src/lib/salary/ctc.ts';
import { CTC_LAKHS, ctcSlug, lakhFromCtcSlug, buildCtcScenario, allCtcScenarios } from '../../src/lib/salary/ctcScenarios.ts';

test('10L CTC, calculator defaults with no variable pay (hand-checked)', () => {
  const r = computeCtc({ annualCtc: 1000000, variablePay: 0, basicPercent: 50, includeEmployerPf: true, includeGratuity: true, professionalTax: 200, tdsMode: 'new' });
  // gross = 10,00,000 / (1 + 0.5*0.12 + 0.5*0.0481) = 9,22,467; basic 4,61,234; PF 55,348
  assert.equal(r.annualGross, 922467);
  assert.equal(r.annualBasic, 461234);
  assert.equal(r.annualEmployerPf, 55348);
  assert.equal(r.annualTds, 0); // taxable 8,47,467 is within the ₹12L rebate
  assert.equal(r.annualInHand, 922467 - 55348 - 2400);
});

test('parts add back up to CTC', () => {
  for (const s of allCtcScenarios()) {
    const r = s.newRegime;
    const back = r.annualGross + r.annualEmployerPf + r.annualGratuity;
    assert.ok(Math.abs(back - s.annualCtc) <= 2, `${s.lakh}L: ${back}`);
    assert.equal(r.annualInHand, r.annualGross - r.annualEmployeePf - r.annualPt - r.annualTds);
  }
});

test('page list is capped and slugs round-trip', () => {
  assert.ok(CTC_LAKHS.length <= 20);
  for (const l of CTC_LAKHS) assert.equal(lakhFromCtcSlug(ctcSlug(l)), l);
  assert.equal(lakhFromCtcSlug('11-lakh-ctc-in-hand-salary'), undefined);
  assert.equal(buildCtcScenario(12).slug, '12-lakh-ctc-in-hand-salary');
});
