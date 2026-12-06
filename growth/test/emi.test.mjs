// EMI module and loan scenario pages.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { emi, schedule } from '../../src/lib/finance/emi.ts';
import { allLoanPages, parseLoanSlug, buildLoanScenario, loanSlug } from '../../src/lib/finance/loanScenarios.ts';

const near = (a, b, tol = 0.5) => assert.ok(Math.abs(a - b) <= tol, `${a} vs ${b}`);

test('EMI matches standard published values', () => {
  near(emi(1000000, 10, 120), 13215.07, 0.01); // ₹10L, 10%, 10 years
  near(emi(5000000, 8.5, 240), 43391.16, 0.01); // ₹50L, 8.5%, 20 years
  near(emi(120000, 0, 12), 10000, 0.001);
});

test('schedule repays exactly the principal; interest = EMI x n - P', () => {
  const s = schedule(3000000, 9, 240);
  near(s.years.reduce((t, y) => t + y.principalPaid, 0), 3000000, 1);
  near(s.totalInterest, s.emi * 240 - 3000000, 1);
  assert.equal(s.months, 240);
  assert.equal(s.years.length, 20);
  near(s.years.at(-1).balance, 0, 1);
});

test('prepayment shortens the loan and saves interest', () => {
  const base = schedule(3000000, 8.5, 240);
  const pre = schedule(3000000, 8.5, 240, { amount: 300000, afterMonth: 12 });
  assert.ok(pre.months < 240);
  assert.ok(pre.totalInterest < base.totalInterest);
  near(pre.years.reduce((t, y) => t + y.principalPaid, 0), 3000000, 1);
});

test('loan pages: capped, unique, slugs parse', () => {
  const pages = allLoanPages();
  assert.ok(pages.length <= 20, `${pages.length} pages`);
  assert.equal(new Set(pages.map((p) => p.slug)).size, pages.length);
  for (const p of pages) { const q = parseLoanSlug(p.slug); assert.equal(q.kind, p.kind); assert.equal(q.lakh, p.lakh); }
  assert.equal(loanSlug('home', 100), 'emi-on-1-crore-home-loan');
  assert.equal(parseLoanSlug('emi-on-35-lakh-home-loan'), undefined);
  near(buildLoanScenario('home', 50).ref.emi, 43391.16, 0.01);
});
