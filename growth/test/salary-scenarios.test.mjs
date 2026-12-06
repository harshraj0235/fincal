// Scenario pages (/income-tax/tax-on-X-lakh-salary/) must show the engine's numbers and stay within the page cap.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { computeIncomeTax } from '../../src/lib/tax/incomeTax.ts';
import { SCENARIO_LAKHS, allScenarios, buildScenario, scenarioSlug, lakhFromSlug } from '../../src/lib/tax/salaryScenarios.ts';

test('page count stays capped (no doorway pages)', () => {
  assert.ok(SCENARIO_LAKHS.length <= 20, `${SCENARIO_LAKHS.length} scenario pages`);
  assert.equal(new Set(SCENARIO_LAKHS).size, SCENARIO_LAKHS.length);
});

test('slugs round-trip and unknown amounts are rejected', () => {
  for (const l of SCENARIO_LAKHS) assert.equal(lakhFromSlug(scenarioSlug(l)), l);
  assert.equal(scenarioSlug(12.75), 'tax-on-12-75-lakh-salary');
  assert.equal(lakhFromSlug('tax-on-17-lakh-salary'), undefined);
});

test('hand-checked totals (FY 2026-27, salaried, below 60)', () => {
  // new 13L: taxable 12.25L, slab tax 63,750 capped by 87A marginal relief at 25,000, +4% cess
  assert.equal(buildScenario(13).newRegime.totalTax, 26000);
  assert.equal(buildScenario(12.75).newRegime.totalTax, 0);
  assert.equal(buildScenario(16).newRegime.totalTax, 113100);
  // old 6L, no deductions: taxable 5.5L -> 12,500 + 10,000, +4% cess
  assert.equal(buildScenario(6).old[0].result.totalTax, 23400);
});

test('break-even is the smallest deduction where the old regime costs no more', () => {
  for (const s of allScenarios()) {
    const be = s.breakEvenDeductions;
    if (be === null) continue;
    const newTax = s.newRegime.totalTax;
    assert.ok(computeIncomeTax({ regime: 'old', salary: s.salary, deductions: be }).totalTax <= newTax, `${s.lakh}L at ${be}`);
    if (be > 0) assert.ok(computeIncomeTax({ regime: 'old', salary: s.salary, deductions: be - 1000 }).totalTax > newTax, `${s.lakh}L below ${be}`);
  }
  // 12.75L: needs 7.25L deductions for old-regime taxable income of 5L (full rebate)
  assert.equal(buildScenario(12.75).breakEvenDeductions, 725000);
});
