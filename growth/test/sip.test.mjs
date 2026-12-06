// SIP / lump-sum module and mutual fund scenario pages.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sipValue, stepUpSipValue, lumpsumValue, monthsToTarget } from '../../src/lib/finance/sip.ts';
import { allMfPages, parseMfSlug, buildSipScenario, buildLumpsumScenario } from '../../src/lib/finance/mfScenarios.ts';

const near = (a, b, tol = 1) => assert.ok(Math.abs(a - b) <= tol, `${a} vs ${b}`);

test('SIP matches the worked example on the SIP calculator page', () => {
  // ₹10,000 a month, 12%, 20 years -> ₹99,91,479 (SipCalculator.tsx example)
  near(sipValue(10000, 12, 240), 9991479);
  near(sipValue(1000, 0, 12), 12000, 0.001);
});

test('SIP equals the month-by-month loop used by the step-up calculator with 0% step-up', () => {
  near(stepUpSipValue(5000, 12, 20, 0).value, sipValue(5000, 12, 240), 0.01);
  const s = stepUpSipValue(5000, 12, 2, 10);
  assert.equal(s.invested, 5000 * 12 + 5500 * 12);
});

test('lump sum compounds yearly', () => {
  near(lumpsumValue(100000, 12, 10), 310584.82, 0.01);
  near(lumpsumValue(100000, 10, 1), 110000, 0.001);
});

test('months to target is the first month that reaches it', () => {
  const n = monthsToTarget(10000, 12, 1e7);
  assert.ok(sipValue(10000, 12, n) >= 1e7 && sipValue(10000, 12, n - 1) < 1e7);
});

test('pages: capped, unique, parse; lump-sum SIP equivalent reaches the same value', () => {
  const pages = allMfPages();
  assert.ok(pages.length <= 20);
  assert.equal(new Set(pages.map((p) => p.slug)).size, pages.length);
  for (const p of pages) assert.equal(parseMfSlug(p.slug).slug, p.slug);
  assert.equal(parseMfSlug('sip-of-7000-per-month'), undefined);
  const l = buildLumpsumScenario(5);
  near(sipValue(l.equivalentSip, 12, 240), l.value, 0.01);
  near(buildSipScenario(10000).value, 9991479);
});
