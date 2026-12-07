// Retirement corpus module (RetirementCalculator formula) and the /retirement/ pages.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { retirementPlan } from '../../src/lib/finance/retirement.ts';
import { allRetirementPages, parseRetirementSlug, buildRetirementScenario } from '../../src/lib/finance/retirementScenarios.ts';

const near = (a, b, tol = 1) => assert.ok(Math.abs(a - b) <= tol, `${a} vs ${b}`);
const base = { currentAge: 35, retirementAge: 60, lifeExpectancy: 85, monthlyExpenses: 50000, inflation: 6, postRetirementReturn: 8, preRetirementReturn: 12, existingCorpus: 0 };

test('corpus = first-year expense x annuity factor at the real return', () => {
  const p = retirementPlan(base);
  const annual = 50000 * 1.06 ** 25 * 12;
  const g = 1.08 / 1.06 - 1;
  near(p.futureMonthlyExpense, 50000 * 1.06 ** 25, 0.001);
  near(p.requiredCorpus, (annual * (1 - (1 + g) ** -25)) / g, 0.01);
});

test('real return of zero falls back to expense x years', () => {
  const p = retirementPlan({ ...base, inflation: 8 });
  near(p.requiredCorpus, 50000 * 1.08 ** 25 * 12 * 25, 0.01);
});

test('SIP builds exactly the shortfall (end-of-month payments)', () => {
  const p = retirementPlan({ ...base, existingCorpus: 500000 });
  const r = 0.01, n = 300;
  near(p.requiredSip * (((1 + r) ** n - 1) / r), p.shortfall, 0.01);
  near(p.shortfall, p.requiredCorpus - 500000 * 1.12 ** 25, 0.01);
  assert.equal(retirementPlan({ ...base, existingCorpus: 1e10 }).requiredSip, 0);
});

test('pages: at most 20, unique, parse; later starts need a bigger SIP', () => {
  const pages = allRetirementPages();
  assert.ok(pages.length <= 20);
  assert.equal(new Set(pages.map((p) => p.slug)).size, pages.length);
  for (const p of pages) assert.equal(parseRetirementSlug(p.slug)?.slug, p.slug);
  const s = buildRetirementScenario(50000);
  for (let i = 1; i < s.byAge.length; i++) assert.ok(s.byAge[i].requiredSip > s.byAge[i - 1].requiredSip);
  for (let i = 1; i < s.byInflation.length; i++) assert.ok(s.byInflation[i].requiredCorpus > s.byInflation[i - 1].requiredCorpus);
});
