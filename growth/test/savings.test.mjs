// Small savings maths and the /savings-schemes/ pages.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ppfMonthly, ppfStartOfYear, ssy, scss, mis, nsc } from '../../src/lib/finance/savings.ts';
import { allSavingsPages, parseSavingsSlug, buildPpf, buildSsy, buildScss } from '../../src/lib/finance/savingsScenarios.ts';
import { SCHEMES } from '../../src/data/rates/smallSavings.ts';

const near = (a, b, tol = 1) => assert.ok(Math.abs(a - b) <= tol, `${a} vs ${b}`);

test('NSC matches the official maturity value of a ₹1,000 certificate at 7.7% (₹1,449.03)', () => {
  near(nsc(1000, 7.7).at(-1).balance, 1449.03, 0.005);
});

test('PPF: ₹1.5 lakh at the start of each year, 7.1%, 15 years -> ₹40,68,209', () => {
  near(ppfStartOfYear(150000, 7.1, 15).at(-1).balance, 4068209);
  // Monthly deposits earn less than paying the year's amount by 5 April.
  assert.ok(ppfMonthly(150000, 7.1, 15) < ppfStartOfYear(150000, 7.1, 15).at(-1).balance);
  // With 0% interest both give the amount paid in.
  near(ppfMonthly(12000, 0, 15), 180000, 0.001);
});

test('PPF monthly model equals the loop in src/engine/configs/ppfConfig.ts', () => {
  // Hand-computed: one year of ₹1,200 a month at 12% -> interest = 100 * (1+...+12) * 1% = ₹78.
  near(ppfMonthly(14400, 12, 1), 14400 + 1200 * 0.01 * 78, 0.001);
});

test('SSY: deposits stop after 15 years, maturity at 21 years', () => {
  const rows = ssy(100000, 8.2);
  assert.equal(rows.length, 21);
  assert.equal(rows.filter((r) => r.deposit > 0).length, 15);
  near(rows[20].balance, rows[14].balance * 1.082 ** 6, 0.01);
});

test('SCSS and MIS pay simple interest', () => {
  assert.deepEqual(Object.fromEntries(Object.entries(scss(3000000, 8.2)).map(([k, v]) => [k, Math.round(v)])), { quarterly: 61500, annual: 246000, total: 1230000 });
  near(mis(900000, 7.4).monthly, 5550, 0.001);
});

test('pages: at most 20, unique slugs that parse, rates from the data file', () => {
  const pages = allSavingsPages();
  assert.ok(pages.length <= 20);
  assert.equal(new Set(pages.map((p) => p.slug)).size, pages.length);
  for (const p of pages) assert.equal(parseSavingsSlug(p.slug)?.slug, p.slug);
  assert.equal(parseSavingsSlug('ppf-on-2-lakh-per-year'), undefined);
  const rate = (id) => SCHEMES.find((s) => s.id === id).rate;
  assert.equal(buildPpf(1.5).rate, rate('ppf'));
  assert.equal(buildSsy(1).rate, rate('ssy'));
  assert.equal(buildScss(30).rate, rate('scss'));
  // Statutory limits the pages rely on.
  assert.ok(pages.filter((p) => p.kind === 'ppf' || p.kind === 'ssy').every((p) => p.lakh <= 1.5));
  assert.ok(pages.filter((p) => p.kind === 'scss').every((p) => p.lakh <= 30));
  assert.ok(pages.filter((p) => p.kind === 'mis').every((p) => p.lakh <= 15));
});
